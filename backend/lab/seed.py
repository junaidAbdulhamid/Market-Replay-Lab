"""Test tooling: give an existing account the labelled synthetic dataset.

The synthetic dataset is never created or shown automatically. Browser tests call this after
signing up a throwaway account so they have deterministic market data to work with.
"""

import argparse

from . import accounts, data


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("command", choices=["synthetic"])
    parser.add_argument("--email", required=True)
    args = parser.parse_args()
    data.migrate()
    user = accounts.user_by_email(args.email)
    dataset = data.synthetic()
    accounts.grant_dataset(dataset["id"], user)
    print(dataset["id"])


if __name__ == "__main__":
    main()
