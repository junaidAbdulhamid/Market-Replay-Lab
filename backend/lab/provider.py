"""Alpaca US equities historical market-data adapter."""

import json
import os
from datetime import datetime
from decimal import Decimal, InvalidOperation
from urllib.parse import urlencode
from urllib.request import Request, urlopen

from .data import MarketEvent, cents, store, utc_ms


def ingest(symbols: list[str], start: datetime, end: datetime, feed: str) -> dict:
    key = os.environ.get("ALPACA_KEY_ID")
    secret = os.environ.get("ALPACA_SECRET_KEY")
    if not key or not secret:
        raise ValueError("Set ALPACA_KEY_ID and ALPACA_SECRET_KEY to import historical markets")
    headers = {"APCA-API-KEY-ID": key, "APCA-API-SECRET-KEY": secret}
    params = {"symbols": ",".join(symbols), "start": start.isoformat(), "end": end.isoformat(),
              "feed": feed, "limit": 10000}
    events = []
    invalid = 0
    for kind in ("quotes", "trades", "bars"):
        token = None
        for _ in range(10):
            query = dict(params)
            if kind == "bars":
                query["timeframe"] = "1Min"
            if token:
                query["page_token"] = token
            request = Request("https://data.alpaca.markets/v2/stocks/" + kind + "?" + urlencode(query),
                              headers=headers)
            with urlopen(request, timeout=15) as response:
                page = json.load(response, parse_float=Decimal)
            for symbol, records in (page.get(kind) or {}).items():
                for record in records:
                    try:
                        time = utc_ms(record["t"])
                        if kind == "quotes":
                            event = MarketEvent(time, symbol, "quote", bid=cents(record["bp"]),
                                                ask=cents(record["ap"]), bid_size=int(record["bs"]),
                                                ask_size=int(record["as"]), source_id=record["t"])
                        elif kind == "trades":
                            event = MarketEvent(time, symbol, "trade", close=cents(record["p"]),
                                                size=int(record["s"]), source_id=f'{record["t"]}:{record["i"]}')
                        else:
                            # Bars are actionable only when the full minute has elapsed.
                            event = MarketEvent(time + 60_000, symbol, "bar", cents(record["o"]),
                                                cents(record["h"]), cents(record["l"]), cents(record["c"]),
                                                int(record["v"]))
                        events.append(event)
                    except (KeyError, TypeError, ValueError, InvalidOperation, OverflowError):
                        invalid += 1
            token = page.get("next_page_token")
            if not token:
                break
        else:
            raise ValueError("Provider result exceeds the import page limit. Choose a shorter range.")
    return store(events, {"provider": "Alpaca", "feed": feed, "mode": "historical", "interval": "1Min",
                          "start": start.isoformat(), "end": end.isoformat()}, invalid)
