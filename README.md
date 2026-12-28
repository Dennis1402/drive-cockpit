# Drive Cockpit

[Deutsche Anleitung](README.de.md)

A page for your car in the Home Assistant sidebar. It shows data that you already
collect with TeslaMate: battery and range, roads as trails of light, consumption by
temperature, months, charging prices, charging curve, battery wear, and the last drives
and charges.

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

## Your own picture

Put `car.jpg` into a folder named `drive_cockpit` in your configuration folder. Optional:

- `front.webp` and `tail.webp`: the same picture, same size, with only those lights on
  and everything else see-through. They make the light show.
- `scene.json`: where the labels point, in percent of the picture:
  `{"pins": {"inside": [39, 27], "outside": [72, 18], "fl": [16, 75], "rl": [60, 81]}}`.
  Add `"fade": false` if the edges of the picture already run into the dark.

Without a picture the page shows a drawn car. Pictures of a second car go into
`drive_cockpit/<id>`, with the car's id from TeslaMate.

## Notes

- Consumption is the usual estimate from lost range and the car's efficiency value.
- A charge or drive that TeslaMate never closed is not counted.
- The trails contain no coordinates. The route of a single drive does, and is shown on
  Home Assistant's own map.

## Licence

AGPL-3.0-or-later, see `LICENSE`. The typeface Saira is under the SIL Open Font License,
see `custom_components/drive_cockpit/frontend/saira-OFL.txt`.

Not affiliated with or endorsed by Tesla or TeslaMate. Both names belong to their owners.
