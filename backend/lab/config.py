from typing import Literal

from pydantic import BaseModel, Field, model_validator


class StrategyParameters(BaseModel):
    short: int = Field(default=5, ge=1, le=200)
    long: int = Field(default=15, ge=2, le=500)
    threshold_bps: int = Field(default=20, ge=0, le=10_000)
    quantity: int = Field(default=10, ge=1, le=100_000)

    @model_validator(mode="after")
    def validate_windows(self):
        if self.short >= self.long:
            raise ValueError("Short window must be below long window")
        return self


class BacktestConfig(StrategyParameters):
    engine_version: Literal["1", "2"] = "2"
    dataset_id: str = Field(pattern=r"^[a-f0-9]{64}$")
    symbols: list[str] = Field(min_length=1, max_length=10)
    start_ms: int = Field(ge=0)
    end_ms: int = Field(ge=0)
    strategy: Literal["moving_average", "momentum", "mean_reversion", "ml_signal"] = "moving_average"
    strategy_version: Literal["1"] = "1"
    # Registered model scored by ml_signal; threshold_bps is then the probability margin around 0.5.
    model_id: str | None = Field(default=None, pattern=r"^[a-f0-9]{64}$")
    capital_cents: int = Field(default=10_000_000, ge=1, le=10**12)
    latency_ms: int = Field(default=0, ge=0, le=3_600_000)
    fee_cents: int = Field(default=0, ge=0, le=100_000)
    slippage_cents: int = Field(default=0, ge=0, le=100_000)
    max_order_quantity: int = Field(default=1000, ge=1)
    max_order_value_cents: int = Field(default=1_000_000, ge=1)
    max_position_quantity: int = Field(default=1000, ge=1)
    max_exposure_bps: int = Field(default=10_000, ge=1, le=10_000)
    daily_loss_bps: int = Field(default=1000, ge=1, le=10_000)
    drawdown_bps: int = Field(default=2000, ge=1, le=10_000)
    stale_ms: int = Field(default=120_000, ge=1)
    benchmark: str | None = None
    stop_at_ms: int | None = Field(default=None, ge=0)

    @model_validator(mode="after")
    def validate_config(self):
        if self.end_ms <= self.start_ms:
            raise ValueError("End must follow start")
        if len(set(self.symbols)) != len(self.symbols):
            raise ValueError("Duplicate instruments")
        if self.benchmark is not None and self.benchmark not in self.symbols:
            raise ValueError("Benchmark must be one of the selected instruments")
        if self.stop_at_ms is not None and not self.start_ms <= self.stop_at_ms <= self.end_ms:
            raise ValueError("Stop time must be inside the run interval")
        if (self.strategy == "ml_signal") != (self.model_id is not None):
            raise ValueError("Select a trained model for the ML signal strategy, and only for it")
        if self.strategy == "ml_signal" and self.threshold_bps >= 5000:
            raise ValueError("Probability margin must be below 5,000 bps")
        return self
