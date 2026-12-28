"""The pictures of the car, from <config>/drive_cockpit.

A photo that the owner uploads on the page is stored in drive_cockpit/<car id>/upload.
Pictures placed there by hand are never changed, and are used while there is no upload:
in drive_cockpit/<car id>, or for the first car in drive_cockpit itself.

car.jpg (or .png, .webp) is the car with its lights off. front.webp and tail.webp are
optional: the same picture with only those lights on, see-through everywhere else.
scene.json is optional and holds positions in percent of the picture, see clean_scene.
"""

from __future__ import annotations

from collections.abc import Mapping
from datetime import timedelta
from http import HTTPStatus
import json
import logging
import math
from pathlib import Path
from typing import Any

from aiohttp import web

from homeassistant.components.http import KEY_HASS, KEY_HASS_USER, HomeAssistantView
from homeassistant.components.http.auth import async_sign_path
from homeassistant.components.http.decorators import require_admin
from homeassistant.core import HomeAssistant

from .const import CONF_REQUIRE_ADMIN, DOMAIN, IMAGE_FOLDER

_LOGGER = logging.getLogger(__name__)
NAMES = ("car", "front", "tail")
TYPES = (".webp", ".jpg", ".jpeg", ".png")
PINS = ("inside", "outside", "fl", "fr", "rl", "rr")
LIGHTS = ("front", "tail")
UPLOAD = "upload"
MAX_PHOTO = 8 * 1024 * 1024
MAX_LIGHTS = 4


def _number(value: Any, low: float, high: float) -> float:
    """Return a number within its limits. Raises ValueError or TypeError for anything else."""
    number = float(value)
    if not math.isfinite(number):
        raise ValueError("not a number")
    return round(min(high, max(low, number)), 2)


def _point(value: Any) -> list[float]:
    x, y = value
    return [_number(x, 0, 100), _number(y, 0, 100)]


def clean_scene(told: Any) -> dict[str, Any]:
    """Keep what the page understands, within limits. Raises ValueError or TypeError.

    pins    where the labels stand: {"inside": [39, 27], "fl": [16, 75]}
    tips    true if the pins are the points that the labels point at
    lights  where lights are drawn: {"front": [[12, 60]], "tail": []}
    size    how large a drawn light is, in percent of the width
    dim     how much the picture is darkened, from 0 to 0.85
    fade    false keeps the edges of a picture that already runs into the dark
    """
    if not isinstance(told, Mapping):
        raise TypeError("not an object")
    pins, lights = told.get("pins") or {}, told.get("lights") or {}
    if not isinstance(pins, Mapping) or not isinstance(lights, Mapping):
        raise TypeError("not an object")
    return {
        "pins": {key: _point(pins[key]) for key in PINS if key in pins},
        "lights": {key: [_point(p) for p in list(lights.get(key) or [])[:MAX_LIGHTS]] for key in LIGHTS},
        "size": _number(told.get("size", 10), 2, 40),
        "dim": _number(told.get("dim", 0), 0, 0.85),
        "tips": told.get("tips") is True,
        "fade": told.get("fade") is not False,
    }


def _find(folder: Path, name: str) -> Path | None:
    return next((path for suffix in TYPES if (path := folder / f"{name}{suffix}").is_file()), None)


def _folder(root: Path, car: int, first: bool) -> Path | None:
    """Return the folder whose pictures count, or None without a picture."""
    folders = [root / str(car) / UPLOAD, root / str(car)] + ([root] if first else [])
    return next((folder for folder in folders if _find(folder, "car")), None)


def _scene(root: Path, car: int, first: bool) -> dict[str, Any] | None:
    folder = _folder(root, car, first)
    if folder is None:
        return None
    scene: dict[str, Any] = {}
    note = folder / "scene.json"
    if note.is_file():
        try:
            scene = clean_scene(json.loads(note.read_text(encoding="utf-8")))
        except (ValueError, TypeError) as err:
            _LOGGER.warning("Cannot read %s: %s", note, err)
    return scene | {"files": [name for name in NAMES if _find(folder, name)], "uploaded": folder.name == UPLOAD}


def _save(root: Path, car: int, photo: bytes | None, scene: dict[str, Any]) -> bool:
    """Store an upload. Without a photo only the positions change. False if there is none."""
    folder = root / str(car) / UPLOAD
    if photo is None and not _find(folder, "car"):
        return False
    folder.mkdir(parents=True, exist_ok=True)
    files = {"scene.json": json.dumps(scene, indent=2).encode()}
    if photo is not None:
        files["car.jpg"] = photo
    for name, content in files.items():
        # Write beside it first, so that a full disk never leaves half a picture.
        part = folder / f"{name}.part"
        part.write_bytes(content)
        part.replace(folder / name)
    return True


def _remove(root: Path, car: int) -> None:
    """Delete an upload. Only the files that _save writes."""
    folder = root / str(car) / UPLOAD
    for name in ("car.jpg", "scene.json", "car.jpg.part", "scene.json.part"):
        (folder / name).unlink(missing_ok=True)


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

        def find() -> Path | None:
            folder = _folder(Path(hass.config.path(IMAGE_FOLDER)), int(car), first)
            return _find(folder, name) if folder else None

        path = await hass.async_add_executor_job(find)
        if path is None:
            return web.Response(status=HTTPStatus.NOT_FOUND)
        return web.FileResponse(
            path, headers={"Cache-Control": "private, max-age=86400", "X-Content-Type-Options": "nosniff"}
        )


class CarPhotoView(HomeAssistantView):
    """Takes the photo that an administrator uploads on the page."""

    url = r"/api/drive_cockpit/photo/{car:\d+}"
    name = "api:drive_cockpit:photo"

    @require_admin
    async def post(self, request: web.Request, car: str) -> web.Response:
        """Store a photo with its positions, or only the positions."""
        hass = request.app[KEY_HASS]
        if not self._known(hass, int(car)):
            return self.json_message("Unknown car", HTTPStatus.NOT_FOUND)
        try:
            photo, scene = await self._read(hass, request)
        except (KeyError, ValueError, TypeError) as err:
            return self.json_message(f"Not accepted: {err}", HTTPStatus.BAD_REQUEST)
        root = Path(hass.config.path(IMAGE_FOLDER))
        if not await hass.async_add_executor_job(_save, root, int(car), photo, scene):
            return self.json_message("There is no uploaded photo", HTTPStatus.BAD_REQUEST)
        return self.json({"ok": True})

    @staticmethod
    async def _read(hass: HomeAssistant, request: web.Request) -> tuple[bytes | None, dict[str, Any]]:
        """Return the photo, if there is one, and the positions. Raises for anything unexpected."""
        if (request.content_length or 0) > MAX_PHOTO + 65536:
            raise ValueError("the photo is too large")
        form = await request.post()
        scene = clean_scene(json.loads(str(form["scene"])))
        field = form.get("photo")
        if field is None:
            return None, scene
        if not isinstance(field, web.FileField):
            raise TypeError("the photo is not a file")
        photo = await hass.async_add_executor_job(field.file.read, MAX_PHOTO + 1)
        if len(photo) > MAX_PHOTO:
            raise ValueError("the photo is too large")
        # The page always sends a JPEG that it has drawn itself.
        if not photo.startswith(b"\xff\xd8\xff"):
            raise ValueError("the photo is not a JPEG")
        return photo, scene

    @require_admin
    async def delete(self, request: web.Request, car: str) -> web.Response:
        """Delete the uploaded photo."""
        hass = request.app[KEY_HASS]
        if not self._known(hass, int(car)):
            return self.json_message("Unknown car", HTTPStatus.NOT_FOUND)
        await hass.async_add_executor_job(_remove, Path(hass.config.path(IMAGE_FOLDER)), int(car))
        return self.json({"ok": True})

    @staticmethod
    def _known(hass: HomeAssistant, car: int) -> bool:
        entries = hass.config_entries.async_loaded_entries(DOMAIN)
        return bool(entries) and car in {known["id"] for known in entries[0].runtime_data.cars}
