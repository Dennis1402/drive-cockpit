"""Home Assistant moved from voluptuous to probatio in 2026. Both read the same here."""

try:
    import probatio as vol
except ImportError:  # Home Assistant before the move
    import voluptuous as vol  # type: ignore[no-redef]

__all__ = ["vol"]
