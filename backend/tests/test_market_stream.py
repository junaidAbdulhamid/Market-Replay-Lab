import json
import os
from unittest import IsolatedAsyncioTestCase
from unittest.mock import AsyncMock, MagicMock, patch

from lab.market_stream import capture


class CaptureTests(IsolatedAsyncioTestCase):
    @patch.dict(os.environ, {"ALPACA_KEY_ID": "test", "ALPACA_SECRET_KEY": "test"})
    @patch("lab.market_stream.data.store")
    @patch("lab.market_stream.connect")
    async def test_requires_ack_and_registers_bounded_segment(self, connection, store):
        socket = AsyncMock()
        socket.recv.side_effect = [json.dumps([item]) for item in (
            {"T": "success", "msg": "connected"}, {"T": "success", "msg": "authenticated"},
            {"T": "subscription", "quotes": ["SIM"], "bars": ["SIM"], "trades": ["SIM"]},
            {"T": "q", "S": "SIM", "t": "2026-12-11T16:00:00.123456789Z",
             "ap": 10, "bp": 9, "as": 80, "bs": 70})]
        connection.return_value = MagicMock()
        connection.return_value.__aenter__.return_value = socket
        store.return_value = {"id": "recorded-segment"}
        self.assertEqual(await capture(["SIM"], "iex", 5, 1), ["recorded-segment"])
        events, provenance = store.call_args.args
        self.assertEqual(events[0].bid_size, 70)
        self.assertEqual(provenance["feed"], "iex")
