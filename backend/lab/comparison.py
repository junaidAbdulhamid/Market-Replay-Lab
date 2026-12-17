"""Align reproducible runs by their stable market-event and order identifiers."""

from . import run_log


def compare(a: dict, b: dict) -> dict:
    left = a["result"]
    right = b["result"]
    if left is None or right is None:
        raise ValueError("Both runs must be completed")
    a_orders = {order["id"]: order for order in left["orders"]}
    b_orders = {order["id"]: order for order in right["orders"]}

    positions = run_log.decision_positions(a["id"]), run_log.decision_positions(b["id"])

    def by_time(order_id):
        submitted = min(order["submitted_ms"] for order in (a_orders.get(order_id), b_orders.get(order_id)) if order)
        # The identifier suffix is the dataset sequence. Lexical ordering would place :10 before :2.
        sequence = order_id.rpartition(":")[2]
        if sequence.isdecimal():
            return submitted, int(sequence), order_id
        return submitted, min((position[order_id] for position in positions if order_id in position), default=0), order_id

    aligned = sorted(a_orders.keys() | b_orders.keys(), key=by_time)
    shared_dataset = a["config"]["dataset_id"] == b["config"]["dataset_id"]
    decision = order_difference = None
    for order_id in aligned if shared_dataset else []:
        first, second = a_orders.get(order_id), b_orders.get(order_id)
        if first == second:
            continue
        if decision is None and (
            first is None or second is None or (first["side"], first["quantity"]) != (second["side"], second["quantity"])
        ):
            decision = {"id": order_id, "a": first, "b": second}
        if order_difference is None:
            def evidence(run, order):
                return run_log.evidence(run["id"], order_id, order["symbol"]) if order else []
            order_difference = {"id": order_id, "a": first, "b": second,
                                "evidence_a": evidence(a, first), "evidence_b": evidence(b, second)}
    return {
        "alignment": "dataset event sequence" if shared_dataset else "different dataset versions",
        "config_changes": {key: {"a": a["config"].get(key), "b": b["config"].get(key)}
                           for key in a["config"].keys() | b["config"].keys()
                           if a["config"].get(key) != b["config"].get(key)},
        "metric_changes": {key: {"a": value, "b": right["metrics"].get(key)}
                           for key, value in left["metrics"].items()
                           if not isinstance(value, list) and value != right["metrics"].get(key)},
        "first_decision": decision,
        "first_order": order_difference,
    }
