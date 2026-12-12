"""Provider contract used by durable historical imports."""

from datetime import datetime
from typing import Callable, Protocol
from urllib.request import Request

from . import provider

PageLoader = Callable[[Request, str], dict]


class HistoricalSource(Protocol):
    def ingest(self, symbols: list[str], start: datetime, end: datetime, feed: str,
               kinds: list[str], load_page: PageLoader, publish: Callable) -> dict: ...


sources: dict[str, HistoricalSource] = {"alpaca": provider}
