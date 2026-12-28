"""What the page asks Home Assistant for. Only signed-in users get here."""

from __future__ import annotations

from collections.abc import Awaitable, Callable
import logging
from typing import Any

from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback

from .compat import vol
from .const import CONF_REQUIRE_ADMIN, DOMAIN
from .data import CockpitData
from .db import DatabaseError
from .images import async_scene

_LOGGER = logging.getLogger(__name__)


@callback
def async_register_commands(hass: HomeAssistant) -> None:
    """Register every command."""
    for command in (ws_cars, ws_live, ws_stats, ws_tracks, ws_route, ws_charge):
        websocket_api.async_register_command(hass, command)


async def _answer(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    ask: Callable[[CockpitData], Awaitable[Any]],
) -> None:
    """Check the user, run the query and send the result or a readable error."""
    entries = hass.config_entries.async_loaded_entries(DOMAIN)
    if not entries:
        connection.send_error(msg["id"], "not_loaded", "Drive Cockpit is not set up")
        return
    entry = entries[0]
    if entry.options.get(CONF_REQUIRE_ADMIN, True) and not connection.user.is_admin:
        connection.send_error(msg["id"], websocket_api.ERR_UNAUTHORIZED, "Administrators only")
        return
    data: CockpitData = entry.runtime_data
    if "car_id" in msg and msg["car_id"] not in {car["id"] for car in data.cars}:
        connection.send_error(msg["id"], websocket_api.ERR_NOT_FOUND, "Unknown car")
        return
    try:
        result = await ask(data)
    except DatabaseError as err:
        _LOGGER.debug("Query failed: %s", err)
        connection.send_error(msg["id"], err.key, "The TeslaMate database did not answer")
        return
    connection.send_result(msg["id"], result)


@websocket_api.websocket_command({vol.Required("type"): "drive_cockpit/cars"})
@websocket_api.async_response
async def ws_cars(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """The cars, the units and the pictures."""

    async def ask(data: CockpitData) -> dict[str, Any]:
        await data.async_load()
        return {
            "units": data.settings,
            "cars": [
                car | {"scene": await async_scene(hass, car["id"], index == 0)} for index, car in enumerate(data.cars)
            ],
        }

    await _answer(hass, connection, msg, ask)


@websocket_api.websocket_command({vol.Required("type"): "drive_cockpit/live", vol.Required("car_id"): int})
@websocket_api.async_response
async def ws_live(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """The car right now."""
    await _answer(hass, connection, msg, lambda data: data.live(msg["car_id"]))


@websocket_api.websocket_command({vol.Required("type"): "drive_cockpit/stats", vol.Required("car_id"): int})
@websocket_api.async_response
async def ws_stats(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Sums and lists."""
    await _answer(hass, connection, msg, lambda data: data.stats(msg["car_id"]))


@websocket_api.websocket_command({vol.Required("type"): "drive_cockpit/tracks", vol.Required("car_id"): int})
@websocket_api.async_response
async def ws_tracks(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Every road driven, without coordinates."""
    await _answer(hass, connection, msg, lambda data: data.tracks(msg["car_id"]))


@websocket_api.websocket_command(
    {
        vol.Required("type"): "drive_cockpit/route",
        vol.Required("car_id"): int,
        vol.Required("drive_id"): int,
    }
)
@websocket_api.async_response
async def ws_route(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """One drive with its coordinates."""
    await _answer(hass, connection, msg, lambda data: data.route(msg["car_id"], msg["drive_id"]))


@websocket_api.websocket_command(
    {
        vol.Required("type"): "drive_cockpit/charge",
        vol.Required("car_id"): int,
        vol.Required("charge_id"): int,
    }
)
@websocket_api.async_response
async def ws_charge(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """The course of one charge."""
    await _answer(hass, connection, msg, lambda data: data.charge(msg["car_id"], msg["charge_id"]))
