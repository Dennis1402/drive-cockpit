"""What the page shows, read from TeslaMate's tables.

TeslaMate stores UTC in columns without a time zone and lengths in kilometres. The
page converts lengths, temperatures and pressures to the units set in TeslaMate.

Energy of a drive follows the usual estimate: range lost times the car's efficiency.
"""

from __future__ import annotations

import asyncio
from datetime import UTC, datetime
from decimal import Decimal
import math
from typing import Any

from .db import Database

# Names of charging networks, matched against the geofence and the address.
OPERATORS = (
    ("enbw", "EnBW"),
    ("ionity", "Ionity"),
    ("fastned", "Fastned"),
    ("allego", "Allego"),
    ("aral", "Aral pulse"),
    ("shell", "Shell Recharge"),
    ("electra", "Electra"),
    ("ewe go", "EWE Go"),
    ("e.on", "E.ON"),
    ("totalenergies", "TotalEnergies"),
    ("electrify america", "Electrify America"),
    ("chargepoint", "ChargePoint"),
    ("evgo", "EVgo"),
    ("lidl", "Lidl"),
    ("kaufland", "Kaufland"),
    ("aldi", "Aldi"),
)

# How many drives and charges the lists hold.
ENTRIES = 30

LOCAL = "(({c} AT TIME ZONE 'UTC') AT TIME ZONE $2::text)"


def _plain(value: Any) -> Any:
    if isinstance(value, Decimal):
        return float(value)
    if isinstance(value, datetime):
        return value.replace(tzinfo=UTC).isoformat()
    return value


def _rows(records: list[Any]) -> list[dict[str, Any]]:
    return [{k: _plain(v) for k, v in record.items()} for record in records]


async def settings(db: Database) -> dict[str, Any]:
    """Units and the range type chosen in TeslaMate."""
    rows = _rows(
        await db.fetch(
            "SELECT unit_of_length::text AS length, unit_of_temperature::text AS temperature,"
            " unit_of_pressure::text AS pressure, preferred_range::text AS range"
            " FROM settings ORDER BY id LIMIT 1"
        )
    )
    return rows[0] if rows else {"length": "km", "temperature": "C", "pressure": "bar", "range": "rated"}


async def cars(db: Database) -> list[dict[str, Any]]:
    """Every car TeslaMate knows."""
    return _rows(
        await db.fetch("SELECT id, name, model, marketing_name, trim_badging FROM cars ORDER BY display_priority, id")
    )


def _range(kind: str) -> str:
    """Column prefix for the range type. Never taken from outside."""
    return "ideal" if kind == "ideal" else "rated"


async def live(db: Database, car: int, kind: str) -> dict[str, Any]:
    """The car right now: the last values it reported and what it is doing."""
    rng = _range(kind)
    position, charge, activity = await asyncio.gather(
        db.fetch(
            f"""SELECT date, battery_level AS battery, {rng}_battery_range_km AS range, odometer,
                   outside_temp AS outside, inside_temp AS inside, is_climate_on AS climate,
                   tpms_pressure_fl AS fl, tpms_pressure_fr AS fr,
                   tpms_pressure_rl AS rl, tpms_pressure_rr AS rr
            FROM positions WHERE car_id = $1 AND ideal_battery_range_km IS NOT NULL
            ORDER BY date DESC LIMIT 1""",
            car,
        ),
        db.fetch(
            f"""SELECT c.date, c.battery_level AS battery, c.{rng}_battery_range_km AS range,
                   c.charger_power AS power, c.charge_energy_added AS added,
                   c.outside_temp AS outside, coalesce(c.fast_charger_present, false) AS fast,
                   p.end_date IS NULL AS open
            FROM charging_processes p JOIN LATERAL (
              SELECT * FROM charges x WHERE x.charging_process_id = p.id ORDER BY x.date DESC LIMIT 1) c ON true
            WHERE p.car_id = $1 ORDER BY p.start_date DESC LIMIT 1""",
            car,
        ),
        db.fetch(
            """SELECT
              (SELECT state::text FROM states WHERE car_id = $1 ORDER BY start_date DESC LIMIT 1) AS state,
              (SELECT id FROM drives WHERE car_id = $1 AND end_date IS NULL
                 AND start_date > (now() AT TIME ZONE 'UTC') - interval '1 day'
                 ORDER BY start_date DESC LIMIT 1) AS drive,
              EXISTS (SELECT 1 FROM updates WHERE car_id = $1 AND end_date IS NULL
                 AND start_date > (now() AT TIME ZONE 'UTC') - interval '1 day') AS updating,
              (SELECT split_part(version, ' ', 1) FROM updates WHERE car_id = $1
                 ORDER BY start_date DESC LIMIT 1) AS version,
              (now() AT TIME ZONE 'UTC') AS now""",
            car,
        ),
    )
    act = _rows(activity)[0]
    now = activity[0]["now"]
    out: dict[str, Any] = {"state": act["state"] or "offline", "version": act["version"]}
    if position:
        out |= _rows(position)[0]
        # Values the car has not sent stay out, so that the page can hide them.
        pressures = {k: out.pop(k) for k in ("fl", "fr", "rl", "rr")}
        out["tyres"] = pressures if any(pressures.values()) else None
    if charge:
        last = _rows(charge)[0]
        if not position or charge[0]["date"] > position[0]["date"]:
            out |= {k: last[k] for k in ("date", "battery", "range") if last[k] is not None}
            if last["outside"] is not None:
                out["outside"] = last["outside"]
        # A charge that was never closed stays open for ever, so its last value counts too.
        if last["open"] and (now - charge[0]["date"]).total_seconds() < 900:
            out |= {"state": "charging", "power": last["power"], "added": last["added"], "fast": last["fast"]}
    if act["updating"]:
        out["state"] = "updating"
    if act["drive"] is not None:
        out["state"] = "driving"
        speed = await db.fetch(
            "SELECT speed FROM positions WHERE drive_id = $1 ORDER BY date DESC LIMIT 1", act["drive"]
        )
        if speed:
            out["speed"] = speed[0]["speed"]
    return out


def _place(row: dict[str, Any]) -> str:
    """One name per charging network, so that its sites count together."""
    text = f"{row['geofence'] or ''} {row['address'] or ''}".lower()
    for needle, name in OPERATORS:
        if needle in text:
            return name
    if row["tesla"]:
        return "Tesla Supercharger"
    if row["geofence"]:
        return row["geofence"]
    return "@fast" if row["dc"] else "@other"


# Where money is involved, the energy from the charger counts. TeslaMate works it out from what the car reports.
# If it is missing or smaller than what reached the battery, the energy in the battery takes its place.
# Losses only count where both values fit together. A gap in the recording looks like a loss of a third or more.
# A charge without recorded values counts as fast if it was faster than slow charging can be.
_CHARGE = """
  SELECT p.*, g.name AS geofence, a.name AS address, t.dc, t.tesla, t.peak,
         greatest(p.charge_energy_used, p.charge_energy_added) AS drawn,
         coalesce(p.charge_energy_added BETWEEN p.charge_energy_used * 0.7 AND p.charge_energy_used, false) AS metered
  FROM charging_processes p
  LEFT JOIN geofences g ON g.id = p.geofence_id
  LEFT JOIN addresses a ON a.id = p.address_id
  CROSS JOIN LATERAL (
    SELECT coalesce(bool_or(x.fast_charger_present),
                    p.charge_energy_added * 60 / nullif(p.duration_min, 0) > 30, false) AS dc,
           coalesce(bool_or(x.fast_charger_present AND x.fast_charger_brand = 'Tesla'), false) AS tesla,
           max(x.charger_power) AS peak
    FROM charges x WHERE x.charging_process_id = p.id) t
  WHERE p.car_id = $1 AND p.end_date IS NOT NULL AND p.charge_energy_added > 0
"""


async def stats(db: Database, car: int, kind: str, tz: str) -> dict[str, Any]:
    """Everything below the picture."""
    rng = _range(kind)
    used = f"(d.start_{rng}_range_km - d.end_{rng}_range_km) * c.efficiency"
    # Wh per km. A drive without range values (old TeslaMate data) has no energy, so its kilometres do not count either.
    average = f"sum({used}) * 1000 / nullif(sum(d.distance) FILTER (WHERE {used} IS NOT NULL), 0)"
    done = "FROM drives d JOIN cars c ON c.id = d.car_id WHERE d.car_id = $1 AND d.end_date IS NOT NULL"
    month_d = f"date_trunc('month', {LOCAL.format(c='d.start_date')})"
    month_p = f"date_trunc('month', {LOCAL.format(c='q.start_date')})"
    level = "coalesce(x.usable_battery_level, x.battery_level)"
    full = f"sum(x.{rng}_battery_range_km) / sum({level}) * 100"
    good = f"""FROM charges x JOIN charging_processes p ON p.id = x.charging_process_id
               WHERE p.car_id = $1 AND {level} >= 40 AND x.{rng}_battery_range_km IS NOT NULL"""

    (
        facts,
        energy,
        months_d,
        months_c,
        temps,
        curve,
        charges,
        weeks,
        battery,
        idle,
        drives,
    ) = await asyncio.gather(
        db.fetch(
            f"""SELECT count(*) AS drives, sum(d.distance) AS distance, sum(d.duration_min) / 60.0 AS hours,
                   max(d.speed_max) AS top_speed, max(d.distance) AS longest, sum(d.ascent) AS ascent,
                   min(d.outside_temp_avg) AS coldest, max(d.outside_temp_avg) AS hottest,
                   min({LOCAL.format(c="d.start_date")})::date::text AS since,
                   {average} AS consumption {done}""",
            car,
            tz,
        ),
        db.fetch(
            """SELECT count(*) AS charges, sum(charge_energy_added) AS energy, sum(cost) AS cost,
                   count(*) FILTER (WHERE cost IS NULL) AS unpriced
            FROM charging_processes WHERE car_id = $1 AND end_date IS NOT NULL AND charge_energy_added > 0""",
            car,
        ),
        db.fetch(
            f"""SELECT to_char({month_d}, 'YYYY-MM') AS month, sum(d.distance) AS distance, count(*) AS drives,
                   sum(d.distance) FILTER (WHERE {used} IS NOT NULL) AS counted,
                   {average} AS consumption {done} GROUP BY 1 ORDER BY 1""",
            car,
            tz,
        ),
        db.fetch(
            f"""SELECT to_char({month_p}, 'YYYY-MM') AS month, sum(q.cost) AS cost,
                   coalesce(sum(q.charge_energy_added) FILTER (WHERE NOT q.dc), 0) AS ac,
                   coalesce(sum(q.charge_energy_added) FILTER (WHERE q.dc), 0) AS dc,
                   coalesce(sum(q.drawn - q.charge_energy_added) FILTER (WHERE q.metered), 0) AS lost
            FROM ({_CHARGE}) q GROUP BY 1 ORDER BY 1""",
            car,
            tz,
        ),
        db.fetch(
            f"""SELECT (floor(d.outside_temp_avg / 5) * 5)::int AS temp, sum(d.distance) AS distance,
                   {average} AS consumption
            {done} AND d.outside_temp_avg IS NOT NULL GROUP BY 1 HAVING sum(d.distance) >= 30 ORDER BY 1""",
            car,
        ),
        db.fetch(
            """SELECT x.battery_level AS level, avg(x.charger_power) AS mean, max(x.charger_power) AS best
            FROM charges x JOIN charging_processes p ON p.id = x.charging_process_id
            WHERE p.car_id = $1 AND x.fast_charger_present AND x.charger_power > 0
              AND x.battery_level IS NOT NULL GROUP BY 1 ORDER BY 1""",
            car,
        ),
        db.fetch(
            f"""SELECT id, start_date AS date, geofence, address, dc, tesla, peak, charge_energy_added AS energy,
                   drawn, metered, start_battery_level AS from, end_battery_level AS to, duration_min AS minutes, cost
            FROM ({_CHARGE}) q ORDER BY start_date DESC""",
            car,
        ),
        db.fetch(
            f"SELECT date_trunc('week', x.date)::date::text AS week, {full} AS range {good} GROUP BY 1 ORDER BY 1",
            car,
        ),
        db.fetch(
            f"""WITH b AS (SELECT min(x.date) AS a, max(x.date) AS z {good})
            SELECT (SELECT {full} {good} AND x.date > b.z - interval '30 days') AS now,
                   (SELECT {full} {good} AND x.date < b.a + interval '30 days') AS start,
                   extract(epoch FROM b.z - b.a) / 86400 AS days,
                   (SELECT efficiency FROM cars WHERE id = $1) AS efficiency FROM b""",
            car,
        ),
        db.fetch(
            f"""WITH ev AS (
              SELECT start_date, end_date, start_{rng}_range_km AS r0, end_{rng}_range_km AS r1 FROM drives
                WHERE car_id = $1 AND end_date IS NOT NULL
              UNION ALL SELECT start_date, end_date, start_{rng}_range_km, end_{rng}_range_km FROM charging_processes
                WHERE car_id = $1 AND end_date IS NOT NULL
              UNION ALL (SELECT date, date, {rng}_battery_range_km, {rng}_battery_range_km FROM positions
                WHERE car_id = $1 AND ideal_battery_range_km IS NOT NULL ORDER BY date DESC LIMIT 1)),
            g AS (SELECT lag(r1) OVER w - r0 AS loss,
                    extract(epoch FROM start_date - lag(end_date) OVER w) / 86400 AS days
                  FROM ev WINDOW w AS (ORDER BY start_date))
            SELECT sum(loss) / nullif(sum(days), 0) AS loss FROM g
            WHERE days >= 0.25 AND loss > -5 AND loss / days < 100""",
            car,
        ),
        db.fetch(
            f"""SELECT d.id, d.start_date AS date, d.distance, d.duration_min AS minutes, d.speed_max AS top_speed,
                   d.outside_temp_avg AS temp,
                   CASE WHEN d.distance >= 1 AND {used} > 0 THEN {used} * 1000 / d.distance END AS consumption
            {done} AND d.distance >= 0.5 ORDER BY d.start_date DESC LIMIT {ENTRIES}""",
            car,
        ),
    )

    places: dict[str, dict[str, Any]] = {}
    log = []
    flow = {kind: {"drawn": 0.0, "added": 0.0} for kind in ("slow", "fast")}
    for row in _rows(charges):
        name = _place(row)
        entry = places.setdefault(
            name,
            {"name": name, "charges": 0, "energy": 0.0, "cost": 0.0, "priced": 0.0, "drawn": 0.0, "added": 0.0},
        )
        entry["charges"] += 1
        entry["energy"] += row["energy"]
        if row["cost"] is not None:
            entry["cost"] += row["cost"]
            entry["priced"] += row["drawn"]
        if row["metered"]:
            for total in (entry, flow["fast" if row["dc"] else "slow"]):
                total["drawn"] += row["drawn"]
                total["added"] += row["energy"]
        if len(log) < ENTRIES and row["energy"] >= 1:
            kept = ("id", "date", "energy", "drawn", "metered", "from", "to", "minutes", "cost", "dc")
            log.append({k: row[k] for k in kept} | {"name": name})

    months: dict[str, dict[str, Any]] = {}
    for row in (*_rows(months_d), *_rows(months_c)):
        months.setdefault(row["month"], {}).update(row)

    latest = _rows(drives)
    ways, powers = await asyncio.gather(
        _ways(db, car, [row["id"] for row in latest], min((row["date"] for row in drives), default=None)),
        _powers(db, [row["id"] for row in log]),
    )
    return {
        "facts": _rows(facts)[0] | _rows(energy)[0],
        "months": [months[key] for key in sorted(months)][-12:],
        "temps": _rows(temps),
        "curve": _rows(curve),
        "places": sorted(places.values(), key=lambda p: -p["energy"]),
        "flow": flow,
        "weeks": _rows(weeks),
        "battery": _rows(battery)[0] | _rows(idle)[0],
        "drives": [row | {"way": ways.get(row["id"], [])} for row in latest],
        "charges": [row | {"power": powers.get(row["id"], [])} for row in log],
    }


def _thin(points: list[Any], most: int) -> list[Any]:
    """Leave out points evenly, but never the last one."""
    step = max(1, -(-len(points) // most))
    return points[::step] + ([points[-1]] if (len(points) - 1) % step else [])


async def _ways(db: Database, car: int, drives: list[int], since: datetime | None) -> dict[int, list[list[int]]]:
    """The shape and speed of each drive in a square of 100 by 100, without saying where it is."""
    if not drives:
        return {}
    rows = await db.fetch(
        """SELECT drive_id AS id, latitude::float8 AS lat, longitude::float8 AS lon, coalesce(speed, 0) AS speed
        FROM positions
        WHERE car_id = $1 AND ideal_battery_range_km IS NOT NULL AND date >= $2 AND drive_id = ANY($3::int[])
        ORDER BY drive_id, date""",
        car,
        since,
        drives,
    )
    ways: dict[int, list[tuple[float, float, int]]] = {}
    for row in rows:
        ways.setdefault(row["id"], []).append(
            (row["lon"] * math.cos(math.radians(row["lat"])), -row["lat"], row["speed"])
        )
    shapes = {}
    for drive, points in ways.items():
        left, top = min(p[0] for p in points), min(p[1] for p in points)
        width, height = max(p[0] for p in points) - left, max(p[1] for p in points) - top
        scale = 100 / max(width, height, 1e-6)
        # Centred, because most drives are wider than high or the other way round.
        left, top = left - (100 / scale - width) / 2, top - (100 / scale - height) / 2
        shapes[drive] = [
            [round((x - left) * scale), round((y - top) * scale), speed] for x, y, speed in _thin(points, 60)
        ]
    return shapes


async def _powers(db: Database, charges: list[int]) -> dict[int, list[list[int]]]:
    """The power of each charge by battery level."""
    if not charges:
        return {}
    rows = await db.fetch(
        """SELECT charging_process_id AS id, battery_level AS level, round(avg(charger_power))::int AS power
        FROM charges WHERE charging_process_id = ANY($1::int[]) AND charger_power > 0 AND battery_level IS NOT NULL
        GROUP BY 1, 2 ORDER BY 1, 2""",
        charges,
    )
    powers: dict[int, list[list[int]]] = {}
    for row in rows:
        powers.setdefault(row["id"], []).append([row["level"], row["power"]])
    return {charge: _thin(points, 40) for charge, points in powers.items()}


async def tracks(db: Database, car: int) -> dict[str, Any]:
    """Every road driven, as short lines on a grid without coordinates.

    The grid starts at the middle of all drives, so neither the lines nor the numbers
    say where they are. Only positions with a range are read: TeslaMate stores one every
    15 seconds or so and has an index for them. The streamed ones in between would make
    this take many times as long for the same picture.
    """
    rows = await db.fetch(
        """WITH p AS MATERIALIZED (
          SELECT drive_id, date, latitude::float8 AS la, longitude::float8 AS lo FROM positions
          WHERE car_id = $1 AND drive_id IS NOT NULL AND ideal_battery_range_km IS NOT NULL),
        m AS (SELECT avg(la) AS lat, avg(lo) AS lon,
                least(400.0, 1600.0 / greatest(max(la) - min(la), max(lo) - min(lo), 0.05))::float8 AS cells FROM p),
        q AS (SELECT drive_id, date, round((lo - lon) * cells * cos(radians(lat)))::int AS x,
                     round((lat - la) * cells)::int AS y FROM p, m),
        e AS (SELECT x, y, lag(x) OVER w AS x0, lag(y) OVER w AS y0 FROM q
              WINDOW w AS (PARTITION BY drive_id ORDER BY date)),
        u AS (SELECT CASE WHEN (x0, y0) < (x, y) THEN ARRAY[x0, y0, x, y] ELSE ARRAY[x, y, x0, y0] END AS l FROM e
              WHERE x0 IS NOT NULL AND (x0, y0) <> (x, y) AND abs(x - x0) + abs(y - y0) <= 14)
        SELECT l, count(*) AS n FROM u GROUP BY 1 ORDER BY 2""",
        car,
    )
    return {"lines": [[*row["l"], row["n"]] for row in rows]}


async def route(db: Database, car: int, drive: int) -> dict[str, Any]:
    """The way one drive took, at most 800 points."""
    rows = await db.fetch(
        """SELECT p.latitude::float8 AS lat, p.longitude::float8 AS lon, p.speed, p.elevation,
               extract(epoch FROM p.date)::bigint AS time
        FROM positions p JOIN drives d ON d.id = p.drive_id
        WHERE p.drive_id = $1 AND d.car_id = $2 ORDER BY p.date""",
        drive,
        car,
    )
    step = max(1, len(rows) // 800)
    picked = rows[::step] + ([rows[-1]] if rows and len(rows) % step != 1 else [])
    return {"points": [[r["lat"], r["lon"], r["speed"], r["elevation"], r["time"]] for r in picked]}


async def charge(db: Database, car: int, process: int) -> dict[str, Any]:
    """The course of one charge, at most 600 points: seconds, level, power, energy and range."""
    rows = await db.fetch(
        """SELECT extract(epoch FROM c.date - min(c.date) OVER ())::int AS seconds, c.battery_level AS level,
               c.charger_power AS power, c.charge_energy_added::float8 AS energy,
               c.rated_battery_range_km::float8 AS rated, c.ideal_battery_range_km::float8 AS ideal,
               c.outside_temp::float8 AS temp
        FROM charges c JOIN charging_processes p ON p.id = c.charging_process_id
        WHERE p.id = $1 AND p.car_id = $2 AND c.charger_power IS NOT NULL AND c.battery_level IS NOT NULL
        ORDER BY c.date""",
        process,
        car,
    )
    step = max(1, -(-len(rows) // 600))
    picked = rows[::step] + ([rows[-1]] if rows and (len(rows) - 1) % step else [])
    return {"points": _rows(picked)}
