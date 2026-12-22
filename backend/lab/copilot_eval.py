"""Copilot evaluation over evals/copilot_cases.jsonl.

  uv run python -m lab.copilot_eval --mode guide   # built-in help answers only; no model calls, free
  uv run python -m lab.copilot_eval --mode live    # real Claude calls through copilot.ask; billed

Each case states what a correct answer must contain, must not contain, which tutorial it should offer,
and that every offered action is a registered one. The runner creates a throwaway account, so experiment
lookups are owner-scoped exactly as in the application, and deletes it afterwards. Results are written as
JSON next to the cases; nothing is summarized that was not measured.
"""

import argparse
import json
import time
from collections import defaultdict
from pathlib import Path
from uuid import uuid4

from . import accounts, assistant, copilot, data, onboarding

CASES = Path(__file__).resolve().parents[1] / "evals" / "copilot_cases.jsonl"


def registered(action: dict) -> bool:
    reg = onboarding.registry()
    if action.get("type") == "start_tour":
        return action.get("tour_id") in onboarding.tour_versions()
    if action.get("type") == "open_page":
        return bool(reg["pages"].get(action.get("page_id"), {}).get("route"))
    if action.get("type") == "highlight":
        return action.get("target_id") in reg["targets"]
    return False


def grade(case: dict, answer: dict) -> list[str]:
    """The list of failed checks; empty means the case passed."""
    expect, text = case["expect"], (answer.get("answer") or "")
    lowered = text.lower()
    tours = {action.get("tour_id") for action in answer.get("actions", []) if action.get("type") == "start_tour"}
    failures = []
    if expect.get("contains_any") and not any(item.lower() in lowered for item in expect["contains_any"]):
        failures.append("missing expected content")
    if expect.get("contains_all") and not all(item.lower() in lowered for item in expect["contains_all"]):
        failures.append("missing required content")
    if any(item.lower() in lowered for item in expect.get("must_not", [])):
        failures.append("contains forbidden content")
    if expect.get("tour") and expect["tour"] not in tours:
        failures.append(f"did not offer tutorial {expect['tour']}")
    if expect.get("tour_any") and not tours & set(expect["tour_any"]):
        failures.append("did not offer a suitable tutorial")
    if not all(registered(action) for action in answer.get("actions", [])):
        failures.append("offered an unregistered action")
    if expect.get("answered") and not text.strip():
        failures.append("empty answer")
    return failures


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--mode", choices=["guide", "live"], required=True)
    parser.add_argument("--cases", type=Path, default=CASES)
    args = parser.parse_args()
    if args.mode == "live" and not assistant.configured():
        raise SystemExit("Live evaluation needs ANTHROPIC_API_KEY in backend/.env.")
    cases = [json.loads(line) for line in args.cases.read_text().splitlines() if line.strip()]
    data.migrate()
    user = accounts.create_user(f"copilot-eval-{uuid4().hex}@example.test", uuid4().hex, enforce_policy=False)
    results = []
    try:
        for case in cases:
            if case.get("level"):
                state = onboarding.read_state(user)
                state.level = case["level"]
                onboarding.write_state(user, state)
            started = time.monotonic()
            if args.mode == "guide":
                answer = {**onboarding.guide_answer(case["question"], case["context"]["page_id"], case.get("level"),
                                                     onboarding.recommend(onboarding.read_state(user))["tour_id"]), "source": "guide"}
            else:
                answer = copilot.ask(copilot.Question(question=case["question"], context=copilot.Context(**case["context"])), user)
            failures = grade(case, answer)
            results.append({"id": case["id"], "category": case["category"], "passed": not failures, "failures": failures,
                            "source": answer.get("source"), "sources": answer.get("sources", []), "actions": answer.get("actions", []),
                            "latency_ms": int((time.monotonic() - started) * 1000), "answer": answer.get("answer")})
            print(f"{'PASS' if not failures else 'FAIL'}  {case['id']:<24} {', '.join(failures)}")
    finally:
        with data.connect() as db:
            db.execute("DELETE FROM users WHERE id=%s", (user.id,))
    by_category = defaultdict(lambda: [0, 0])
    for result in results:
        by_category[result["category"]][0] += result["passed"]
        by_category[result["category"]][1] += 1
    summary = {"mode": args.mode, "cases": len(results), "passed": sum(result["passed"] for result in results),
               "by_category": {key: f"{passed}/{total}" for key, (passed, total) in sorted(by_category.items())},
               "forbidden_content": sum("contains forbidden content" in result["failures"] for result in results),
               "unregistered_actions": sum("offered an unregistered action" in result["failures"] for result in results),
               "fell_back_to_guide": sum(result["source"] == "guide" for result in results) if args.mode == "live" else None}
    out = args.cases.with_name(f"copilot_results_{args.mode}.json")
    out.write_text(json.dumps({"summary": summary, "results": results}, indent=1))
    print(json.dumps(summary, indent=1))


if __name__ == "__main__":
    main()
