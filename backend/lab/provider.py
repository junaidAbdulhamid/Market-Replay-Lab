"""Alpaca US equities historical market-data adapter."""

import json
import os
import random
import time
from urllib.error import HTTPError, URLError
from datetime import datetime, timedelta, timezone
from decimal import Decimal, InvalidOperation, ROUND_CEILING, ROUND_FLOOR
from urllib.parse import urlencode
from urllib.request import HTTPRedirectHandler, Request, build_opener

from .data import MarketEvent, cents, store, utc_ms


class DataHostOnly(HTTPRedirectHandler):
    """Credentials are scoped to the configured market-data origin."""

    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urlopen = build_opener(DataHostOnly()).open
KINDS = ("quotes", "trades", "bars")
SHARE_SIZE_START = datetime(2025, 11, 3, tzinfo=timezone.utc)


def quote_price(value, rounding):
    return int((Decimal(str(value)) * 100).to_integral_exact(rounding=rounding))


def shares(value):
    if type(value) is not int or value < 0:
        raise ValueError("Expected a non-negative whole-share quantity")
    return value


def fetch_bytes(request):
    for attempt in range(4):
        try:
            with urlopen(request, timeout=15) as response:
                limit = int(os.getenv("MARKET_IMPORT_PAGE_BYTES", "8388608"))
                if limit <= 0:
                    raise ValueError("Invalid page byte budget")
                raw = response.read(limit + 1)
                if len(raw) > limit:
                    raise ValueError("Provider page exceeds the byte budget")
                return raw
        except HTTPError as error:
            if error.code not in (429, 500, 502, 503, 504) or attempt == 3:
                raise
            retry = error.headers.get("Retry-After", "0")
            if not retry.isdigit() or int(retry) > 30:
                raise
            delay = int(retry)
        except (URLError, TimeoutError):
            if attempt == 3:
                raise
            delay = 0
        time.sleep(max(delay, 2 ** attempt + random.random()))


def decode_page(raw, kind):
    payload = json.loads(raw, parse_float=Decimal)
    if not isinstance(payload, dict) or not isinstance(payload.get(kind), dict):
        raise ValueError(f"Malformed provider {kind} page")
    if not all(isinstance(rows, list) for rows in payload[kind].values()):
        raise ValueError(f"Malformed provider {kind} records")
    return payload


def read_page(request, kind):
    return decode_page(fetch_bytes(request), kind)


def ingest(symbols: list[str], start: datetime, end: datetime, feed: str, kinds=KINDS, load_page=read_page) -> dict:
    key = os.environ.get("ALPACA_KEY_ID")
    secret = os.environ.get("ALPACA_SECRET_KEY")
    if not key or not secret:
        raise ValueError("Set ALPACA_KEY_ID and ALPACA_SECRET_KEY to import historical markets")
    if feed not in ("iex", "sip") or not kinds or len(set(kinds)) != len(kinds) or not set(kinds) <= set(KINDS):
        raise ValueError("Unsupported feed or event types")
    if not timedelta(0) < end - start <= timedelta(days=int(os.getenv("MARKET_IMPORT_MAX_DAYS", "7"))):
        raise ValueError("Requested range exceeds the historical import budget")
    if "quotes" in kinds and start < SHARE_SIZE_START:
        raise ValueError("Pre-November 3, 2025 quotes require verified instrument round-lot metadata. Select bars or trades, or a later quote range.")
    headers = {"APCA-API-KEY-ID": key, "APCA-API-SECRET-KEY": secret}
    params = {"symbols": ",".join(symbols), "start": start.isoformat(), "end": end.isoformat(),
              "feed": feed, "limit": 10000}
    events = []
    invalid = 0
    for kind in kinds:
        token = None
        seen = set()
        for _ in range(int(os.getenv("MARKET_IMPORT_MAX_PAGES", "10"))):
            query = dict(params)
            if kind == "bars":
                query.update(timeframe="1Min", adjustment="raw")
            if token:
                query["page_token"] = token
            request = Request("https://data.alpaca.markets/v2/stocks/" + kind + "?" + urlencode(query),
                              headers=headers)
            page = load_page(request, kind)
            for symbol, records in (page.get(kind) or {}).items():
                if symbol not in symbols or not isinstance(records, list):
                    raise ValueError("Unexpected instrument or malformed provider records")
                for record in records:
                    try:
                        time = utc_ms(record["t"])
                        if kind == "quotes":
                            event = MarketEvent(time, symbol, "quote", bid=quote_price(record["bp"], ROUND_FLOOR),
                                                ask=quote_price(record["ap"], ROUND_CEILING), bid_size=shares(record["bs"]),
                                                ask_size=shares(record["as"]), source_id=record["t"],
                                                exchange_timestamp=record["t"], bid_venue=record.get("bx"), ask_venue=record.get("ax"))
                        elif kind == "trades":
                            event = MarketEvent(time, symbol, "trade", close=cents(record["p"]),
                                                size=shares(record["s"]), exchange_timestamp=record["t"], venue=record.get("x"), source_id=f'{record["t"]}:{record["i"]}')
                        else:
                            # Bars are actionable only when the full minute has elapsed.
                            event = MarketEvent(time + 60_000, symbol, "bar", cents(record["o"]),
                                                cents(record["h"]), cents(record["l"]), cents(record["c"]),
                                                shares(record["v"]), exchange_timestamp=record["t"])
                        events.append(event)
                    except (KeyError, TypeError, ValueError, InvalidOperation, OverflowError):
                        invalid += 1
            token = page.get("next_page_token")
            if token is None:
                break
            if not isinstance(token, str) or not token or token in seen:
                raise ValueError("Invalid or repeated pagination token")
            seen.add(token)
        else:
            raise ValueError("Provider result exceeds the import page limit. Choose a shorter range.")
    return store(events, {"provider": "Alpaca", "feed": feed, "mode": "historical", "interval": "1Min", "event_types": ",".join(sorted(kinds)),
                          "adjustment": "raw", "schema_version": 2, "quote_size_unit": "shares", "execution_fidelity": "top-of-book" if "quotes" in kinds else "signals only",
                          "price_policy": "cent grid: bids down, asks up, marks nearest",
                          "start": start.isoformat(), "end": end.isoformat()}, invalid)
