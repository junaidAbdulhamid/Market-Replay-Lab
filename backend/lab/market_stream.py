"""Capture bounded Alpaca stock market-data segments for deterministic paper replay."""

import argparse
import asyncio
import json
import os
from dataclasses import replace
from datetime import datetime, timezone
from decimal import Decimal

from websockets.asyncio.client import connect
from websockets.exceptions import ConnectionClosed

from . import accounts, data, provider


CHANNELS = {"q": "quotes", "t": "trades", "b": "bars"}


async def receive(socket, timeout):
    frame = json.loads(await asyncio.wait_for(socket.recv(), timeout), parse_float=Decimal)
    if not isinstance(frame, list):
        raise ValueError("Malformed market data stream frame")
    for message in frame:
        if message.get("T") == "error":
            raise ValueError(f"Market data stream refused request (code {message.get('code')})")
    return frame


async def capture(symbols, feed, seconds, max_events, owner=None):
    if feed not in ("iex", "sip", "delayed_sip") or not symbols or len(symbols) > 10 or not all(map(data.valid_symbol, symbols)):
        raise ValueError("Select a supported feed and up to ten uppercase symbols")
    if not 1 <= seconds <= 3600 or not 1 <= max_events <= 100_000:
        raise ValueError("Capture budget must be 1–3600 seconds and 1–100000 events")
    key, secret = os.getenv("ALPACA_KEY_ID"), os.getenv("ALPACA_SECRET_KEY")
    if not key or not secret:
        raise ValueError("Market stream requires server-side Alpaca credentials")
    loop = asyncio.get_running_loop()
    deadline = loop.time() + seconds
    count = 0
    segments = []
    for attempt in range(4):
        events = []
        end_reason = "budget"
        try:
            async with connect("wss://stream.data.alpaca.markets/v2/" + feed, open_timeout=8,
                               max_size=4_194_304, max_queue=8) as socket:
                if not any(m.get("msg") == "connected" for m in await receive(socket, 5)):
                    raise ValueError("Market data connection was not acknowledged")
                await socket.send(json.dumps({"action": "auth", "key": key, "secret": secret}))
                if not any(m.get("msg") == "authenticated" for m in await receive(socket, 5)):
                    raise ValueError("Market data authentication was not acknowledged")
                await socket.send(json.dumps({"action": "subscribe", **{k: symbols for k in CHANNELS.values()}}))
                subscribed = False
                while count < max_events and loop.time() < deadline:
                    for message in await receive(socket, min(30, deadline - loop.time())):
                        kind = message.get("T")
                        if kind == "subscription":
                            subscribed = all(set(symbols) == set(message.get(ch, [])) for ch in CHANNELS.values())
                            if not subscribed:
                                raise ValueError("Provider returned a partial subscription")
                        elif kind in CHANNELS:
                            if not subscribed or message.get("S") not in symbols:
                                raise ValueError("Received event outside acknowledged subscription")
                            event = provider.normalize(message["S"], CHANNELS[kind], message)
                            if not event.valid():
                                raise ValueError("Stream contained an unsupported market condition")
                            events.append(replace(event, receive_timestamp=datetime.now(timezone.utc).isoformat()))
                            count += 1
                            if count == max_events:
                                break
        except (ConnectionClosed, OSError, asyncio.TimeoutError):
            end_reason = "disconnected" if loop.time() < deadline else "budget"
        except (ValueError, KeyError, TypeError):
            end_reason = "unsupported frame"
            raise
        finally:
            if events:
                record = data.store(events, {"provider": "Alpaca", "mode": "stream capture",
                    "feed": feed, "delivery": "delayed" if feed == "delayed_sip" else "real-time",
                    "execution_fidelity": "top-of-book", "adjustment": "raw", "schema_version": 2,
                    "capture_end": datetime.now(timezone.utc).isoformat(), "segment_end": end_reason})
                segments.append(record["id"])
                if owner is not None:
                    accounts.grant_dataset(record["id"], owner)
                print(f"Registered replay dataset {record['id']}", flush=True)
        if end_reason == "budget" or count >= max_events or loop.time() >= deadline:
            return segments
        if attempt < 3:
            await asyncio.sleep(min(2 ** attempt, max(0, deadline - loop.time())))
    raise ConnectionError("Market stream disconnected repeatedly")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("symbols", nargs="+")
    parser.add_argument("--feed", choices=["iex", "sip", "delayed_sip"], default="iex")
    parser.add_argument("--seconds", type=int, default=60)
    parser.add_argument("--max-events", type=int, default=10000)
    parser.add_argument("--owner", required=True, help="Email of the account that receives the captured datasets")
    args = parser.parse_args()
    data.migrate()
    owner = accounts.user_by_email(args.owner)
    asyncio.run(capture(args.symbols, args.feed, args.seconds, args.max_events, owner))
