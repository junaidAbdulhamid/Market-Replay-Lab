"""Run with uv run --extra optimization python -m lab.optimization_worker."""

import asyncio
import os
import logging
from concurrent.futures import ThreadPoolExecutor
from contextlib import suppress

import optuna
import ray
from temporalio import activity
from temporalio.client import Client
from temporalio.worker import Worker

from . import data, optimization
from .optimization_api import schedule
from .optimization_workflow import OptimizationWorkflow

logger = logging.getLogger(__name__)
evaluate_remote = ray.remote(num_cpus=1, max_retries=2)(optimization.evaluate)
TASK_QUEUE = "market-replay-optimization"


def candidate(config: optimization.StudyConfig, number: int, prior: list[dict]) -> dict:
    if config.search == "grid":
        return optimization.grid(config.space)[number]
    distributions = {key: optuna.distributions.CategoricalDistribution(values)
                     for key, values in sorted(config.space.items())}
    sampler = optuna.samplers.TPESampler(seed=(config.seed + number) % 2**32, n_startup_trials=4)
    study = optuna.create_study(direction="maximize", sampler=sampler)
    for trial in prior:
        study.add_trial(optuna.trial.create_trial(
            params=trial["params"], distributions=distributions, value=trial["result"]["score"]))
    suggestion = study.ask(distributions)
    return suggestion.params


def wait_for(ref, identifier: str):
    while True:
        activity.heartbeat()
        if optimization.read_status(identifier) != "running":
            ray.cancel(ref, force=True)
            return None
        ready, _ = ray.wait([ref], timeout=1)
        if ready:
            return ray.get(ref)


@activity.defn
def optimize_study(identifier: str) -> None:
    activity.heartbeat()
    optimization.transition(identifier, "running")
    study = optimization.read(identifier)
    if study["status"] != "running":
        return
    config = optimization.StudyConfig.model_validate(study["config"])
    base = config.base.model_dump()
    events = data.query(config.base.dataset_id, config.base.symbols, config.base.start_ms, config.base.end_ms, 100_001)
    try:
        if len(events) > 100_000:
            raise ValueError("Optimization is limited to 100,000 market events")
        ranges = optimization.windows(config, events)
    except ValueError as error:
        optimization.transition(identifier, "failed", error=str(error))
        return

    refs = []
    data_ref = ray.put(events)
    prior = {trial["number"]: trial for trial in study["trials"]}
    try:
        for first in range(0, config.trials, config.workers):
            activity.heartbeat()
            if optimization.read_status(identifier) != "running":
                return
            batch = range(first, min(first + config.workers, config.trials))
            history = [prior[index] for index in sorted(prior) if index < first]
            pending = []
            for number in batch:
                if number not in prior:
                    params = candidate(config, number, history)
                    ref = evaluate_remote.remote(base, params, data_ref, ranges["validation"], config.objective)
                    refs.append(ref)
                    pending.append((number, params, ref))
            optimization.active_trials(identifier, [number for number, _, _ in pending])
            for offset, (number, params, ref) in enumerate(pending):
                result = wait_for(ref, identifier)
                if result is None:
                    return
                optimization.persist_trial(identifier, number, params, result)
                prior[number] = {"number": number, "params": params, "result": result}
                optimization.active_trials(identifier, [index for index, _, _ in pending[offset + 1:]])
        winner = max(prior.values(), key=lambda trial: (trial["result"]["score"], -trial["number"]))
        ref = evaluate_remote.remote(base, winner["params"], data_ref, [ranges["holdout"]], config.objective)
        refs.append(ref)
        holdout = wait_for(ref, identifier)
        if holdout is None:
            return
        importance = parameter_importance(config, list(prior.values()))
        optimization.transition(identifier, "completed", {
            "winner": winner["number"], "windows": ranges, "holdout": holdout, "importance": importance,
            "task_runtime_ms": round(sum(trial["result"]["duration_ms"] for trial in prior.values()), 2),
            "trial_cpu_ms": round(sum(trial["result"].get("cpu_ms", 0) for trial in prior.values()), 2),
        })
    finally:
        for ref in refs:
            ray.cancel(ref, force=False)


def parameter_importance(config, trials):
    if len({trial["result"]["score"] for trial in trials}) < 2:
        return {}
    study = optuna.create_study(direction="maximize")
    distributions = {key: optuna.distributions.CategoricalDistribution(values) for key, values in config.space.items()}
    for trial in trials:
        study.add_trial(optuna.trial.create_trial(params=trial["params"], distributions=distributions,
                                                value=trial["result"]["score"]))
    try:
        return optuna.importance.get_param_importances(study, evaluator=optuna.importance.FanovaImportanceEvaluator(seed=config.seed))
    except (RuntimeError, ValueError):
        return {}


@activity.defn
def finish_study(args: list) -> None:
    identifier, status, error = args
    optimization.transition(identifier, status, error=error)


async def reconcile(temporal):
    while True:
        try:
            for identifier in await asyncio.to_thread(optimization.queued_ids):
                await schedule(temporal, identifier)
        except Exception:
            logger.exception("Optimization scheduling reconciliation failed")
        await asyncio.sleep(3)


async def main():
    address = os.environ.get("RAY_ADDRESS")
    ray.init(address=address, **({} if address else {"num_cpus": 4, "include_dashboard": False}))
    client = await Client.connect(os.environ.get("TEMPORAL_ADDRESS", "127.0.0.1:7233"))
    reconciliation = asyncio.create_task(reconcile(client))
    try:
        with ThreadPoolExecutor(max_workers=2) as executor:
            await Worker(client, task_queue=TASK_QUEUE, workflows=[OptimizationWorkflow],
                         activities=[optimize_study, finish_study], activity_executor=executor,
                         max_concurrent_activities=1).run()
    finally:
        reconciliation.cancel()
        with suppress(asyncio.CancelledError):
            await reconciliation
        ray.shutdown()


if __name__ == "__main__":
    asyncio.run(main())
