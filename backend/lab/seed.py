"""Test tooling: give an existing account a labelled synthetic dataset.

Synthetic datasets are never created or shown automatically. Browser tests call this after signing
up a throwaway account so they have deterministic market data to work with. Every dataset made here
is marked mode "synthetic" in its provenance, which the interface shows wherever the dataset appears.

  synthetic  3 hours of a two-instrument triangle wave (fast backtests)
  walk       1,500 minutes of a seeded two-instrument random walk (enough bars to train a model)
"""

import argparse
import random

from . import accounts, data


def walk() -> dict:
    generator = random.Random(11)
    events = []
    for symbol, price in (("WALK", 5000), ("STEP", 8000)):
        previous = price
        for minute in range(1500):
            price = max(100, price + generator.choice((-6, -3, -1, 1, 3, 6)) + (2 if minute % 90 < 45 else -2))
            time_ms = 1_735_754_400_000 + minute * 60_000
            size = 20 + generator.randrange(40)
            events += [data.MarketEvent(time_ms, symbol, "quote", bid=price - 1, ask=price + 1, bid_size=size, ask_size=size),
                       data.MarketEvent(time_ms, symbol, "trade", close=price, size=size),
                       data.MarketEvent(time_ms, symbol, "bar", previous, max(previous, price) + 1,
                                        min(previous, price) - 1, price, size)]
            previous = price
    return data.store(events, {"provider": "Market Replay Lab", "mode": "synthetic", "interval": "1Min",
                               "generator": "random-walk-1"})


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("command", choices=["synthetic", "walk"])
    parser.add_argument("--email", required=True)
    args = parser.parse_args()
    data.migrate()
    user = accounts.user_by_email(args.email)
    dataset = data.synthetic() if args.command == "synthetic" else walk()
    accounts.grant_dataset(dataset["id"], user)
    print(dataset["id"])


if __name__ == "__main__":
    main()
