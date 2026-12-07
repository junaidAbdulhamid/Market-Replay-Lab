import json
from datetime import datetime, timezone
from io import BytesIO
from unittest import TestCase
from unittest.mock import patch
from urllib.parse import parse_qs, urlparse

from lab.provider import ingest


class ProviderTests(TestCase):
    @patch.dict("os.environ", {"ALPACA_KEY_ID": "test", "ALPACA_SECRET_KEY": "test"})
    @patch("lab.provider.store")
    @patch("lab.provider.urlopen")
    def test_normalizes_and_follows_next_page(self, urlopen, store):
        def page(request, **_):
            url = urlparse(request.full_url)
            kind = url.path.split("/")[-1]
            time = "2025-01-02T15:00:00.123456789Z"
            if kind == "quotes" and "page_token" not in parse_qs(url.query):
                payload = {"quotes": {"SIM": [{"t": time, "bp": 49.99, "ap": 50.01, "bs": 20, "as": 10}]},
                           "next_page_token": "next"}
            elif kind == "trades":
                payload = {"trades": {"SIM": [{"t": time, "p": 50.005, "s": 4, "i": 42}]}}
            elif kind == "bars":
                payload = {"bars": {"SIM": [{"t": "2025-01-02T15:00:00Z", "o": 50, "h": 51,
                                            "l": 49, "c": 50, "v": 100}, {"malformed": True}]}}
            else:
                payload = {"quotes": {}}
            return BytesIO(json.dumps(payload).encode())

        urlopen.side_effect = page
        start = datetime(2025, 1, 2, 14, tzinfo=timezone.utc)
        end = datetime(2025, 1, 2, 16, tzinfo=timezone.utc)
        ingest(["SIM"], start, end, "iex")
        events, provenance, malformed = store.call_args.args
        quote, trade, bar = events
        self.assertEqual((quote.ask, quote.ask_size), (5001, 10))
        self.assertEqual(trade.close, 5001)
        self.assertEqual(bar.time_ms - quote.time_ms, 59_877)
        self.assertEqual(provenance["provider"], "Alpaca")
        self.assertEqual(malformed, 1)
        self.assertEqual(urlopen.call_count, 4)
