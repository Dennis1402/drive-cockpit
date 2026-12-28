"""Read-only access to the TeslaMate database."""

from __future__ import annotations

from collections.abc import Mapping
import secrets
from typing import Any

import asyncpg

from homeassistant.const import (
    CONF_HOST,
    CONF_NAME,
    CONF_PASSWORD,
    CONF_PORT,
    CONF_SSL,
    CONF_USERNAME,
)
from homeassistant.util.ssl import client_context_no_verify

from .const import TABLES

CONNECT_TIMEOUT = 10
QUERY_TIMEOUT = 90


class DatabaseError(Exception):
    """The database cannot be used. `key` names the message shown to the user."""

    def __init__(self, key: str, detail: str = "") -> None:
        """Keep the translation key and the original message."""
        super().__init__(detail or key)
        self.key = key


def _arguments(data: Mapping[str, Any]) -> dict[str, Any]:
    return {
        "host": data[CONF_HOST],
        "port": int(data[CONF_PORT]),
        "database": data[CONF_NAME],
        "user": data[CONF_USERNAME],
        "password": data[CONF_PASSWORD],
        "ssl": client_context_no_verify() if data.get(CONF_SSL) else False,
        "timeout": CONNECT_TIMEOUT,
    }


def _translate(err: Exception) -> DatabaseError:
    """Turn a driver error into one the user can act on."""
    if isinstance(
        err,
        (asyncpg.InvalidPasswordError, asyncpg.InvalidAuthorizationSpecificationError),
    ):
        return DatabaseError("invalid_auth", str(err))
    if isinstance(err, asyncpg.InvalidCatalogNameError):
        return DatabaseError("unknown_database", str(err))
    if isinstance(err, (asyncpg.InsufficientPrivilegeError, asyncpg.ReadOnlySQLTransactionError)):
        return DatabaseError("no_privilege", str(err))
    if isinstance(err, asyncpg.UndefinedTableError):
        return DatabaseError("not_teslamate", str(err))
    return DatabaseError("cannot_connect", str(err) or type(err).__name__)


_ERRORS = (asyncpg.PostgresError, asyncpg.InterfaceError, OSError, TimeoutError)


async def async_create_reader(admin: Mapping[str, Any]) -> tuple[str, str]:
    """Create a role that can only read, and return its name and password.

    `admin` is used for this one connection and is not stored anywhere. The role gets
    a name of its own, so a second Home Assistant on the same database keeps working.
    """
    name = f"drive_cockpit_{secrets.token_hex(3)}"
    # token_urlsafe has only letters, digits, "-" and "_", so quoting it is safe.
    password = secrets.token_urlsafe(24)
    try:
        conn = await asyncpg.connect(**_arguments(admin))
        try:
            found = {
                row["tablename"]
                for row in await conn.fetch("SELECT tablename FROM pg_tables WHERE schemaname = 'public'")
            }
            if not {"cars", "drives", "positions"} <= found:
                raise DatabaseError("not_teslamate")
            tables = ", ".join(f'public."{t}"' for t in TABLES if t in found)
            database = str(admin[CONF_NAME]).replace('"', '""')
            async with conn.transaction():
                await conn.execute(
                    f"CREATE ROLE {name} LOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE "
                    f"CONNECTION LIMIT 6 PASSWORD '{password}'"
                )
                await conn.execute(f"ALTER ROLE {name} SET default_transaction_read_only = on")
                await conn.execute(f'GRANT CONNECT ON DATABASE "{database}" TO {name}')
                await conn.execute(f"GRANT USAGE ON SCHEMA public TO {name}")
                await conn.execute(f"GRANT SELECT ON {tables} TO {name}")
        finally:
            await conn.close()
    except DatabaseError:
        raise
    except _ERRORS as err:
        raise _translate(err) from err
    return name, password


async def async_check(data: Mapping[str, Any]) -> None:
    """Raise DatabaseError unless `data` opens a readable TeslaMate database."""
    database = Database(data)
    try:
        await database.fetch("SELECT id FROM cars LIMIT 1")
        await database.fetch("SELECT id FROM positions LIMIT 1")
    finally:
        await database.close()


class Database:
    """A small connection pool. Every connection is read-only."""

    def __init__(self, data: Mapping[str, Any]) -> None:
        """Remember how to connect. The first query opens the pool."""
        self._data = data
        self._pool: asyncpg.Pool | None = None

    async def fetch(self, query: str, *args: Any) -> list[asyncpg.Record]:
        """Run one SELECT."""
        try:
            if self._pool is None:
                self._pool = await asyncpg.create_pool(
                    **_arguments(self._data),
                    min_size=0,
                    max_size=3,
                    command_timeout=QUERY_TIMEOUT,
                    max_inactive_connection_lifetime=120,
                    server_settings={
                        "application_name": "drive_cockpit",
                        "default_transaction_read_only": "on",
                        "timezone": "UTC",
                    },
                )
            return await self._pool.fetch(query, *args)
        except _ERRORS as err:
            raise _translate(err) from err

    async def close(self) -> None:
        """Close every connection."""
        if self._pool is not None:
            pool, self._pool = self._pool, None
            pool.terminate()
