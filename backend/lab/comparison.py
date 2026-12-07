"""Align reproducible runs by their stable market-event and order identifiers."""


def compare(a: dict, b: dict) -> dict:
    left = a["result"]
    right = b["result"]
    if left is None or right is None:
        raise ValueError("Both runs must be completed")
    a_orders = {order["id"]: order for order in left["orders"]}
    b_orders = {order["id"]: order for order in right["orders"]}

    def by_time(order_id):
        return min(order["submitted_ms"] for order in (a_orders.get(order_id), b_orders.get(order_id)) if order), order_id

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
            def evidence(result, order):
                if not order:
                    return []
                event_list = result["events"]
                order_events = [event for event in event_list if event.get("order_id") == order_id]
                end = max((event["time_ms"] for event in order_events), default=order["submitted_ms"])
                quotes = [event for event in event_list if event["kind"] == "quote"
                          and event.get("symbol") == order["symbol"] and event["time_ms"] <= end]
                return sorted(quotes[-5:] + order_events, key=lambda event: event["time_ms"])
            order_difference = {"id": order_id, "a": first, "b": second,
                                "evidence_a": evidence(left, first), "evidence_b": evidence(right, second)}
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
