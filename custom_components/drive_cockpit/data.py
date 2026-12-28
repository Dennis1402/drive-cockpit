"""Holds the open database and reuses recent results."""

from __future__ import annotations

import asyncio
from collections.abc import Awaitable, Callable
from datetime import timedelta
import time
from typing import Any

from homeassistant.core import HomeAssistant

from . import queries
from .const import STATS_TTL, TRACKS_TTL
from .db import Database


class CockpitData:
    """One TeslaMate database."""

    def __init__(self, hass: HomeAssistant, database: Database) -> None:
        """Nothing is read until async_load."""
        self.hass = hass
        self.database = database
        self.settings: dict[str, Any] = {}
        self.cars: list[dict[str, Any]] = []
        self._results: dict[tuple[str, int], tuple[float, Any]] = {}
        self._locks: dict[tuple[str, int], asyncio.Lock] = {}

    async def async_load(self) -> None:
        """Read the units and the cars. Raises DatabaseError."""
        self.settings = await queries.settings(self.database)
        self.cars = await queries.cars(self.database)

    @property
    def _range(self) -> str:
        return self.settings.get("range") or "rated"

    async def _reuse(self, name: str, car: int, ttl: timedelta, load: Callable[[], Awaitable[Any]]) -> Any:
        """Return a recent result, and never run the same query twice at a time."""
        key = (name, car)
        async with self._locks.setdefault(key, asyncio.Lock()):
            hit = self._results.get(key)
            if hit and time.monotonic() - hit[0] < ttl.total_seconds():
                return hit[1]
            result = await load()
            self._results[key] = (time.monotonic(), result)
            return result

    async def live(self, car: int) -> dict[str, Any]:
        """Values that change by the minute."""
        return await self._reuse(
            "live", car, timedelta(seconds=10), lambda: queries.live(self.database, car, self._range)
        )

    async def stats(self, car: int) -> dict[str, Any]:
        """Sums and lists."""
        tz = self.hass.config.time_zone
        return await self._reuse("stats", car, STATS_TTL, lambda: queries.stats(self.database, car, self._range, tz))

    async def tracks(self, car: int) -> dict[str, Any]:
        """The picture of all roads."""
        return await self._reuse("tracks", car, TRACKS_TTL, lambda: queries.tracks(self.database, car))

    async def route(self, car: int, drive: int) -> dict[str, Any]:
        """One drive."""
        return await queries.route(self.database, car, drive)

    async def charge(self, car: int, process: int) -> dict[str, Any]:
        """One charge."""
        return await queries.charge(self.database, car, process)
