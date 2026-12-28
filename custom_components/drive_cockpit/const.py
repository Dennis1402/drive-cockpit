"""Constants for Drive Cockpit."""

from datetime import timedelta
from typing import Final

DOMAIN: Final = "drive_cockpit"

CONF_REQUIRE_ADMIN: Final = "require_admin"
CONF_TITLE: Final = "title"
DEFAULT_TITLE: Final = "Drive Cockpit"
DEFAULT_PORT: Final = 5432
DEFAULT_DATABASE: Final = "teslamate"

PANEL_PATH: Final = "drive-cockpit"
PANEL_ELEMENT: Final = "drive-cockpit-panel"
STATIC_URL: Final = "/drive_cockpit_static"
IMAGE_FOLDER: Final = "drive_cockpit"

# How long a result is reused before the database is asked again.
STATS_TTL: Final = timedelta(minutes=5)
TRACKS_TTL: Final = timedelta(hours=1)

# Only these tables are ever read, and only these are opened for the read-only role.
# TeslaMate keeps the car's access tokens in the schema "private", which stays closed.
TABLES: Final = (
    "addresses",
    "cars",
    "charges",
    "charging_processes",
    "drives",
    "geofences",
    "positions",
    "settings",
    "states",
    "updates",
)
