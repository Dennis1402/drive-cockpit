"""Set-up in the user interface."""

from __future__ import annotations

from collections.abc import Mapping
import logging
from typing import Any

from homeassistant.config_entries import (
    ConfigEntry,
    ConfigFlow,
    ConfigFlowResult,
    OptionsFlowWithReload,
)
from homeassistant.const import (
    CONF_HOST,
    CONF_NAME,
    CONF_PASSWORD,
    CONF_PORT,
    CONF_SSL,
    CONF_USERNAME,
)
from homeassistant.core import callback
from homeassistant.helpers.selector import (
    BooleanSelector,
    NumberSelector,
    NumberSelectorConfig,
    NumberSelectorMode,
    TextSelector,
    TextSelectorConfig,
    TextSelectorType,
)

from .compat import vol
from .const import (
    CONF_REQUIRE_ADMIN,
    CONF_TITLE,
    DEFAULT_DATABASE,
    DEFAULT_PORT,
    DEFAULT_TITLE,
    DOMAIN,
)
from .db import DatabaseError, async_check, async_create_reader

_LOGGER = logging.getLogger(__name__)
_PASSWORD = TextSelector(TextSelectorConfig(type=TextSelectorType.PASSWORD))


def _schema(username: str) -> vol.Schema:
    return vol.Schema(
        {
            vol.Required(CONF_HOST): TextSelector(),
            vol.Required(CONF_PORT, default=DEFAULT_PORT): NumberSelector(
                NumberSelectorConfig(min=1, max=65535, step=1, mode=NumberSelectorMode.BOX)
            ),
            vol.Required(CONF_NAME, default=DEFAULT_DATABASE): TextSelector(),
            vol.Required(CONF_USERNAME, default=username): TextSelector(),
            vol.Required(CONF_PASSWORD): _PASSWORD,
            vol.Required(CONF_SSL, default=False): BooleanSelector(),
        }
    )


def _clean(user_input: dict[str, Any]) -> dict[str, Any]:
    return user_input | {
        CONF_HOST: user_input[CONF_HOST].strip(),
        CONF_PORT: int(user_input[CONF_PORT]),
        CONF_NAME: user_input[CONF_NAME].strip(),
        CONF_USERNAME: user_input[CONF_USERNAME].strip(),
    }


class DriveCockpitConfigFlow(ConfigFlow, domain=DOMAIN):
    """Ask for the TeslaMate database."""

    VERSION = 1

    @staticmethod
    @callback
    def async_get_options_flow(config_entry: ConfigEntry) -> DriveCockpitOptionsFlow:
        """Return the options."""
        return DriveCockpitOptionsFlow()

    async def async_step_user(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """Choose how the read-only access comes about."""
        return self.async_show_menu(step_id="user", menu_options=["create", "existing"])

    async def async_step_create(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """Create the access with the administrator's login, used once and not stored."""
        errors: dict[str, str] = {}
        if user_input is not None:
            data = _clean(user_input)
            try:
                name, password = await async_create_reader(data)
                data |= {CONF_USERNAME: name, CONF_PASSWORD: password}
                await async_check(data)
            except DatabaseError as err:
                _LOGGER.debug("Creating the access failed: %s", err)
                errors["base"] = err.key
            else:
                return self.async_create_entry(title=DEFAULT_TITLE, data=data)
        return self._form("create", _schema("postgres"), user_input, errors)

    async def async_step_existing(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """Use an access that exists."""
        errors: dict[str, str] = {}
        if user_input is not None:
            data = _clean(user_input)
            if not (errors := await self._check(data)):
                return self.async_create_entry(title=DEFAULT_TITLE, data=data)
        return self._form("existing", _schema(""), user_input, errors)

    async def async_step_reconfigure(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """Change the address or the login."""
        entry = self._get_reconfigure_entry()
        errors: dict[str, str] = {}
        if user_input is not None:
            data, errors = await self._reader(_clean(user_input))
            if not errors:
                return self.async_update_reload_and_abort(entry, data=data)
        shown = user_input or {k: v for k, v in entry.data.items() if k != CONF_USERNAME}
        return self._form("reconfigure", _schema("postgres"), shown, errors)

    async def async_step_reauth(self, entry_data: Mapping[str, Any]) -> ConfigFlowResult:
        """The database refused the login."""
        return await self.async_step_reauth_confirm()

    async def async_step_reauth_confirm(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """Ask for the login again."""
        entry = self._get_reauth_entry()
        errors: dict[str, str] = {}
        if user_input is not None:
            data, errors = await self._reader({**entry.data, **user_input})
            if not errors:
                return self.async_update_reload_and_abort(entry, data=data)
        schema = vol.Schema(
            {vol.Required(CONF_USERNAME, default="postgres"): TextSelector(), vol.Required(CONF_PASSWORD): _PASSWORD}
        )
        return self._form("reauth_confirm", schema, user_input, errors)

    async def _reader(self, data: dict[str, Any]) -> tuple[dict[str, Any], dict[str, str]]:
        """Turn an administrator's login into a new read-only one, so that it is never stored.

        A login that may not create others is taken as the read-only one itself.
        """
        try:
            name, password = await async_create_reader(data)
            data = data | {CONF_USERNAME: name, CONF_PASSWORD: password}
        except DatabaseError as err:
            if err.key != "no_privilege":
                _LOGGER.debug("Creating the access failed: %s", err)
                return data, {"base": err.key}
        return data, await self._check(data)

    async def _check(self, data: Mapping[str, Any]) -> dict[str, str]:
        try:
            await async_check(data)
        except DatabaseError as err:
            _LOGGER.debug("The database cannot be used: %s", err)
            return {"base": err.key}
        return {}

    def _form(
        self, step: str, schema: vol.Schema, shown: Mapping[str, Any] | None, errors: dict[str, str]
    ) -> ConfigFlowResult:
        """Show a form with what was typed before, except the password."""
        kept = {k: v for k, v in (shown or {}).items() if k != CONF_PASSWORD}
        return self.async_show_form(
            step_id=step, data_schema=self.add_suggested_values_to_schema(schema, kept), errors=errors
        )


class DriveCockpitOptionsFlow(OptionsFlowWithReload):
    """Name in the sidebar and who may see the page."""

    async def async_step_init(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """Show the only page."""
        if user_input is not None:
            return self.async_create_entry(data=user_input)
        options = self.config_entry.options
        return self.async_show_form(
            step_id="init",
            data_schema=vol.Schema(
                {
                    vol.Required(CONF_TITLE, default=options.get(CONF_TITLE, DEFAULT_TITLE)): TextSelector(),
                    vol.Required(CONF_REQUIRE_ADMIN, default=options.get(CONF_REQUIRE_ADMIN, True)): BooleanSelector(),
                }
            ),
        )
