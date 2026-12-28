"""Drive Cockpit: a page for the car, fed from a TeslaMate database."""

from __future__ import annotations

import hashlib
from pathlib import Path

from homeassistant.components.frontend import async_remove_panel
from homeassistant.components.http import StaticPathConfig
from homeassistant.components.panel_custom import async_register_panel
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import ConfigEntryAuthFailed, ConfigEntryNotReady
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers.typing import ConfigType

from .const import (
    CONF_REQUIRE_ADMIN,
    CONF_TITLE,
    DEFAULT_TITLE,
    DOMAIN,
    PANEL_ELEMENT,
    PANEL_PATH,
    STATIC_URL,
)
from .data import CockpitData
from .db import Database, DatabaseError
from .images import CarImageView, CarPhotoView
from .websocket import async_register_commands

type CockpitConfigEntry = ConfigEntry[CockpitData]

CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)
FRONTEND = Path(__file__).parent / "frontend"


def _fingerprint() -> str:
    """A new address for every change, so that no browser keeps an old page."""
    return hashlib.sha256((FRONTEND / f"{PANEL_ELEMENT}.js").read_bytes()).hexdigest()[:10]


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    """Register what stays for the whole run of Home Assistant."""
    await hass.http.async_register_static_paths([StaticPathConfig(STATIC_URL, str(FRONTEND), cache_headers=True)])
    hass.http.register_view(CarImageView())
    hass.http.register_view(CarPhotoView())
    async_register_commands(hass)
    return True


async def async_setup_entry(hass: HomeAssistant, entry: CockpitConfigEntry) -> bool:
    """Open the database and add the page to the sidebar."""
    database = Database(entry.data)
    data = CockpitData(hass, database)
    try:
        await data.async_load()
    except DatabaseError as err:
        await database.close()
        if err.key == "invalid_auth":
            raise ConfigEntryAuthFailed(str(err)) from err
        raise ConfigEntryNotReady(str(err)) from err

    entry.runtime_data = data
    version = await hass.async_add_executor_job(_fingerprint)
    await async_register_panel(
        hass,
        frontend_url_path=PANEL_PATH,
        webcomponent_name=PANEL_ELEMENT,
        module_url=f"{STATIC_URL}/{PANEL_ELEMENT}.js?v={version}",
        sidebar_title=entry.options.get(CONF_TITLE, DEFAULT_TITLE),
        sidebar_icon="mdi:car-electric",
        require_admin=entry.options.get(CONF_REQUIRE_ADMIN, True),
        config={"static": STATIC_URL},
    )
    return True


async def async_unload_entry(hass: HomeAssistant, entry: CockpitConfigEntry) -> bool:
    """Take the page away and close the database."""
    async_remove_panel(hass, PANEL_PATH, warn_if_unknown=False)
    await entry.runtime_data.database.close()
    return True
