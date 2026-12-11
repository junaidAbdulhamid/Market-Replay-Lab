"""Temporal control plane. Activities persist checkpoints outside workflow history."""

import asyncio
from datetime import timedelta

from temporalio import workflow
from temporalio.common import RetryPolicy


@workflow.defn
class OptimizationWorkflow:
    @workflow.run
    async def run(self, identifier: str) -> None:
        try:
            await workflow.execute_activity(
                "optimize_study", identifier, start_to_close_timeout=timedelta(minutes=30),
                heartbeat_timeout=timedelta(seconds=20),
                retry_policy=RetryPolicy(maximum_attempts=4),
                cancellation_type=workflow.ActivityCancellationType.WAIT_CANCELLATION_COMPLETED,
            )
        except asyncio.CancelledError:
            await workflow.execute_activity("finish_study", [identifier, "cancelled", None],
                                            start_to_close_timeout=timedelta(seconds=15))
            raise
        except Exception:
            await workflow.execute_activity("finish_study", [identifier, "failed", "Optimization worker failed after retries"],
                                            start_to_close_timeout=timedelta(seconds=15))
            raise
