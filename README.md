# Drive Cockpit

[Deutsche Anleitung](README.de.md)

> This project is an unofficial community tool and is not affiliated with, endorsed by, or supported by the official TeslaMate project.

A page for your car in the Home Assistant sidebar, made from the data that you already
collect with TeslaMate. Four views:

- **Now:** the car with battery, range, temperatures and tyres, your average consumption
  over all drives and how far the battery gets you with it, the last drive and charge, and
  this month beside the one before.
- **Drives:** every road you have driven as a trail of light, each drive with a trail of
  its own, your consumption while driving and from the wall, months, and how much more the
  car needs in the cold.
- **Charging:** cost, how much energy came from the charger, how much reached the battery
  and how much was lost, price by place, each charge with its own curve, months, and
  your average at fast chargers.
- **Battery:** range on a full charge week by week, usable energy, loss while parked.

![The page on a computer](docs/desktop-en.webp)

![Five views on a phone](docs/phone-en.webp)

The pictures show made-up data.

Tap a drive to see its route on the map. Tap a charge to see its charging curve, by
battery level or by time, next to your fast-charging average, and what was lost on the
way to the battery. Tap a month to read its value. Tap the car for the light show.

It only reads. Nothing in the database is changed, except for one read-only login that
the set-up creates if you ask for it.

## Install

1. Copy `custom_components/drive_cockpit` into the `custom_components` folder of your
   Home Assistant configuration and restart Home Assistant.
2. Settings > Devices & services > Add integration > Drive Cockpit.
3. Choose "Create a read-only access" and enter the login that TeslaMate uses for its
   database. It is used once and not stored.

Tested with Home Assistant 2026.12.3 and PostgreSQL 16, on the table layout of TeslaMate 2.10.

## Access

The read-only login can read these tables and nothing else: addresses, cars, charges,
charging_processes, drives, geofences, positions, settings, states, updates. The access
tokens that TeslaMate keeps in the schema `private` stay closed to it.

The page is for administrators until you change that in the integration's options.

Removing the integration leaves the login in the database, because it cannot delete
itself. To remove it, run this as the database administrator with the name shown in
`\du`: `DROP OWNED BY drive_cockpit_xxxxxx; DROP ROLE drive_cockpit_xxxxxx;`

## Your own photo

Press "Photo" on the page and choose a picture of your car. Then:

1. Drag and enlarge it until the car sits well. A photo taken by day is darkened to
   match the page. A slider changes how much.
2. Tap the headlights and tail lights. They light up in the light show, while driving
   and while charging. If you like, tap where the temperatures and tyre pressures belong.
3. Save.

Only administrators can do this. The photo stays in your Home Assistant, in
`drive_cockpit/<car id>/upload` in the configuration folder. The browser draws it anew
before it is sent, so the location and date that the camera noted are gone. "Remove
photo" brings back what was there before.

Without a photo the page shows a drawn car.

### Pictures prepared by hand

If you edit pictures yourself, you can place them in `drive_cockpit` in the
configuration folder (or in `drive_cockpit/<car id>` for another car). An uploaded photo
comes first, and these files are never changed.

- `car.jpg`: the car with its lights off.
- `front.webp` and `tail.webp`, optional: the same picture, same size, with only those
  lights on and everything else see-through.
- `scene.json`, optional: where the labels stand, in percent of the picture, such as
  `{"pins": {"inside": [39, 27], "outside": [72, 18], "fl": [16, 75], "rl": [60, 81]}}`.
  Add `"fade": false` if the edges of the picture already run into the dark.

## Notes

- Consumption is the usual estimate from lost range and the car's efficiency value.
- The month view also gives your usual consumption with charging loss, and with loss and
  standby use: everything that came from the charger, divided by all kilometres of the
  finished months. That last value appears from 3,000 recorded kilometres. What a wallbox
  or cable loses before the car is not in it.
- The distance left at your own average goes down to 0 %. The average covers every season,
  so in winter you will likely get less. It appears after 100 recorded kilometres.
- A charge or drive that TeslaMate never closed is not counted.
- The price per kWh is based on the energy from the charger. TeslaMate works it out from
  what the car reports, so your bill may differ slightly. If the value is missing, the
  energy in the battery counts. Charges with gaps in the recording are left out of the
  losses.
- The trails contain no coordinates. The route of a single drive does, and is shown on
  Home Assistant's own map.

## Licence

AGPL-3.0-or-later, see `LICENSE`. The typeface Saira is under the SIL Open Font License,
see `custom_components/drive_cockpit/frontend/saira-OFL.txt`.

Not affiliated with or endorsed by Tesla or TeslaMate. Both names belong to their owners.
