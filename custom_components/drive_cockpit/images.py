"""The owner's pictures of the car, from <config>/drive_cockpit.

car.jpg (or .png, .webp) is the car with its lights off. front.webp and tail.webp are
optional: the same picture with only those lights on, see-through everywhere else.
scene.json is optional and says where the labels point, in percent of the picture:
{"pins": {"inside": [39, 27], "fl": [16, 75]}, "fade": false}. "fade": false keeps the
edges of a picture that already runs into the dark.
These belong to the first car. Pictures of another car go into a folder named after its
id in TeslaMate, such as drive_cockpit/2.
"""

from __future__ import annotations

from datetime import timedelta
from http import HTTPStatus
import json
import logging
from pathlib import Path
from typing import Any

from aiohttp import web

from homeassistant.components.http import KEY_HASS, KEY_HASS_USER, HomeAssistantView
from homeassistant.components.http.auth import async_sign_path
from homeassistant.core import HomeAssistant

from .const import CONF_REQUIRE_ADMIN, DOMAIN, IMAGE_FOLDER

_LOGGER = logging.getLogger(__name__)
NAMES = ("car", "front", "tail")
TYPES = (".webp", ".jpg", ".jpeg", ".png")
PINS = ("inside", "outside", "fl", "fr", "rl", "rr")


def _find(root: Path, car: int, name: str, first: bool) -> Path | None:
    for folder in (root / str(car), root) if first else (root / str(car),):
        for suffix in TYPES:
            if (path := folder / f"{name}{suffix}").is_file():
                return path
    return None


def _scene(root: Path, car: int, first: bool) -> dict[str, Any] | None:
    base = _find(root, car, "car", first)
    if base is None:
        return None
    found = {name: _find(root, car, name, first) for name in NAMES}
    scene: dict[str, Any] = {"files": [n for n, path in found.items() if path and path.parent == base.parent]}
    note = base.parent / "scene.json"
    if note.is_file():
        try:
            told = json.loads(note.read_text(encoding="utf-8"))
            pins = told.get("pins", {})
            scene["fade"] = told.get("fade") is not False
            scene["pins"] = {key: [float(pins[key][0]), float(pins[key][1])] for key in PINS if key in pins}
        except (ValueError, TypeError, IndexError, AttributeError) as err:
            _LOGGER.warning("Cannot read %s: %s", note, err)
    return scene


async def async_scene(hass: HomeAssistant, car: int, first: bool) -> dict[str, Any] | None:
    """Addresses of the pictures, valid for a day, or None without a picture."""
    scene = await hass.async_add_executor_job(_scene, Path(hass.config.path(IMAGE_FOLDER)), car, first)
    if scene is None:
        return None
    for name in scene.pop("files"):
        scene[name] = async_sign_path(hass, f"/api/drive_cockpit/image/{car}/{name}", timedelta(days=1))
    return scene


class CarImageView(HomeAssistantView):
    """Serves the pictures to signed-in users only."""

    url = r"/api/drive_cockpit/image/{car:\d+}/{name:car|front|tail}"
    name = "api:drive_cockpit:image"

    async def get(self, request: web.Request, car: str, name: str) -> web.StreamResponse:
        """Send one picture."""
        hass = request.app[KEY_HASS]
        entries = hass.config_entries.async_loaded_entries(DOMAIN)
        if not entries:
            return web.Response(status=HTTPStatus.NOT_FOUND)
        if entries[0].options.get(CONF_REQUIRE_ADMIN, True) and not request[KEY_HASS_USER].is_admin:
            return web.Response(status=HTTPStatus.FORBIDDEN)
        cars = entries[0].runtime_data.cars
        first = bool(cars) and cars[0]["id"] == int(car)
        path = await hass.async_add_executor_job(_find, Path(hass.config.path(IMAGE_FOLDER)), int(car), name, first)
        if path is None:
            return web.Response(status=HTTPStatus.NOT_FOUND)
        return web.FileResponse(path, headers={"Cache-Control": "private, max-age=86400"})
