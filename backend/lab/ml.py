"""XGBoost signal models: bar features, chronological splits, evaluation evidence and a registry.

A model predicts whether an instrument's close `horizon` bars ahead will be above the current close.
Features are computed by one function, `features`, both when building training rows and when the
ml_signal strategy scores bars during a backtest, so training and replay cannot drift apart.
"""

import hashlib
import json
import logging
import math
import os
from pathlib import Path
from threading import Event, Thread

import duckdb
import numpy as np
from psycopg.types.json import Jsonb
from pydantic import BaseModel, Field, model_validator

from . import data

logger = logging.getLogger(__name__)

FEATURE_VERSION = "1"
LOOKBACK = 21  # bars of history a feature row needs, including the current bar
FEATURES = {
    "return_1": "Close-to-close return over the last bar",
    "return_5": "Return over the last 5 bars",
    "return_20": "Return over the last 20 bars",
    "volatility_20": "Standard deviation of 1-bar returns over 20 bars",
    "sma_ratio": "5-bar mean close over 20-bar mean close, minus 1",
    "range": "Current bar high minus low, over close",
    "volume_z": "Current volume's z-score against the prior 20 bars",
    "minute_of_day": "UTC minute of the bar's start, scaled to [0, 1)",
}
SPLITS = (0.6, 0.2, 0.2)
MIN_ROWS = 200
MAX_ROWS = 2_000_000
MAX_QUEUED = 8


class ModelConfig(BaseModel):
    name: str = Field(min_length=1, max_length=80)
    dataset_id: str = Field(pattern=r"^[a-f0-9]{64}$")
    symbols: list[str] = Field(min_length=1, max_length=10)
    start_ms: int = Field(ge=0)
    end_ms: int = Field(ge=0)
    horizon: int = Field(default=5, ge=1, le=240)
    n_estimators: int = Field(default=300, ge=10, le=2000)
    max_depth: int = Field(default=4, ge=1, le=10)
    learning_rate: float = Field(default=0.05, gt=0, le=1)

    @model_validator(mode="after")
    def validate_window(self):
        if self.end_ms <= self.start_ms:
            raise ValueError("End must follow start")
        if len(set(self.symbols)) != len(self.symbols) or not all(data.valid_symbol(s) for s in self.symbols):
            raise ValueError("Select distinct valid instruments")
        return self


def features(bars) -> list[float] | None:
    """Feature vector for the last bar in `bars` (oldest first), or None without LOOKBACK bars."""
    if len(bars) < LOOKBACK:
        return None
    window = bars[-LOOKBACK:]
    closes = [bar["close"] for bar in window]
    if min(closes) <= 0:
        return None
    last = window[-1]
    returns = [closes[i] / closes[i - 1] - 1 for i in range(1, LOOKBACK)]
    mean_return = sum(returns) / len(returns)
    volumes = [bar["size"] for bar in window[:-1]]
    volume_mean = sum(volumes) / len(volumes)
    volume_std = math.sqrt(sum((v - volume_mean) ** 2 for v in volumes) / len(volumes))
    return [
        returns[-1],
        closes[-1] / closes[-6] - 1,
        closes[-1] / closes[0] - 1,
        math.sqrt(sum((r - mean_return) ** 2 for r in returns) / len(returns)),
        (sum(closes[-5:]) / 5) / (sum(closes[-20:]) / 20) - 1,
        (last["high"] - last["low"]) / last["close"],
        (last["size"] - volume_mean) / volume_std if volume_std else 0.0,
        (last["time_ms"] // 60_000 % 1440) / 1440,
    ]


def _bars(config: ModelConfig) -> dict[str, list[dict]]:
    metadata = data.dataset(config.dataset_id)
    with duckdb.connect() as analytics:
        rows = analytics.execute("""
            SELECT symbol, time_ms, high, low, close, size FROM read_parquet(?)
            WHERE kind = 'bar' AND symbol = ANY(?) AND time_ms BETWEEN ? AND ? ORDER BY symbol, time_ms, sequence
        """, [str(data.ROOT / (metadata["id"] + ".parquet")), config.symbols, config.start_ms, config.end_ms]).fetchall()
    bars: dict[str, list[dict]] = {symbol: [] for symbol in config.symbols}
    for symbol, time_ms, high, low, close, size in rows:
        bars[symbol].append({"time_ms": time_ms, "high": high, "low": low, "close": close, "size": size})
    return bars


def dataset_rows(config: ModelConfig):
    """Feature matrix, labels, bar times and label times across instruments, ordered by bar time."""
    rows = []
    for symbol, series in _bars(config).items():
        for index in range(LOOKBACK - 1, len(series) - config.horizon):
            vector = features(series[index - LOOKBACK + 1:index + 1])
            if vector is None:
                continue
            ahead = series[index + config.horizon]
            rows.append((series[index]["time_ms"], ahead["time_ms"], vector, int(ahead["close"] > series[index]["close"])))
            if len(rows) > MAX_ROWS:
                raise ValueError(f"Training window exceeds {MAX_ROWS:,} feature rows. Shorten it.")
    rows.sort(key=lambda row: row[0])
    if not rows:
        return np.empty((0, len(FEATURES))), np.empty(0, dtype=int), np.empty(0, dtype=np.int64), np.empty(0, dtype=np.int64)
    times = np.array([row[0] for row in rows], dtype=np.int64)
    label_times = np.array([row[1] for row in rows], dtype=np.int64)
    matrix = np.array([row[2] for row in rows], dtype=float)
    labels = np.array([row[3] for row in rows], dtype=int)
    return matrix, labels, times, label_times


def chronological_split(times: np.ndarray, label_times: np.ndarray):
    """Train, validation and test masks split by time. A row whose label is observed at or after the
    next split's first bar is purged, so no training or validation label overlaps later evaluation."""
    first_validation = times[int(len(times) * SPLITS[0])]
    first_test = times[int(len(times) * (SPLITS[0] + SPLITS[1]))]
    train = (times < first_validation) & (label_times < first_validation)
    validation = (times >= first_validation) & (times < first_test) & (label_times < first_test)
    test = times >= first_test
    return train, validation, test


def _classification(labels: np.ndarray, probabilities: np.ndarray) -> dict:
    from sklearn.metrics import brier_score_loss, log_loss, roc_auc_score
    both = len(set(labels.tolist())) == 2
    clipped = np.clip(probabilities, 1e-6, 1 - 1e-6)
    return {
        "rows": int(len(labels)),
        "base_rate": float(labels.mean()),
        "accuracy": float(((probabilities >= 0.5) == labels).mean()),
        "auc": float(roc_auc_score(labels, probabilities)) if both else None,
        "log_loss": float(log_loss(labels, clipped, labels=[0, 1])),
        "brier": float(brier_score_loss(labels, probabilities)),
    }


def _calibration(labels, probabilities, bins: int = 10) -> list[dict]:
    edges = np.linspace(0, 1, bins + 1)
    result = []
    for low, high in zip(edges[:-1], edges[1:]):
        inside = (probabilities >= low) & ((probabilities < high) if high < 1 else (probabilities <= high))
        if inside.any():
            result.append({"low": float(low), "high": float(high), "count": int(inside.sum()),
                           "predicted": float(probabilities[inside].mean()), "observed": float(labels[inside].mean())})
    return result


def _psi(expected: np.ndarray, actual: np.ndarray, bins: int = 10) -> float | None:
    """Population stability index of `actual` against quantile bins of `expected`."""
    edges = np.unique(np.quantile(expected, np.linspace(0, 1, bins + 1)))
    if len(edges) < 3:
        return None
    edges[0], edges[-1] = -np.inf, np.inf
    share = lambda values: np.clip(np.histogram(values, edges)[0] / len(values), 1e-4, None)
    e, a = share(expected), share(actual)
    return float(np.sum((a - e) * np.log(a / e)))


def train(config: ModelConfig) -> tuple[object, dict]:
    from xgboost import XGBClassifier

    matrix, labels, times, label_times = dataset_rows(config)
    if len(labels) < MIN_ROWS:
        raise ValueError(f"Not enough bars: {len(labels):,} feature rows, at least {MIN_ROWS} required. Widen the window.")
    train_mask, validation_mask, test_mask = chronological_split(times, label_times)
    for name, mask in (("training", train_mask), ("validation", validation_mask), ("test", test_mask)):
        if mask.sum() < 30 or len(set(labels[mask].tolist())) < 2:
            raise ValueError(f"The {name} split needs at least 30 rows with both outcomes. Widen the window.")
    model = XGBClassifier(n_estimators=config.n_estimators, max_depth=config.max_depth,
                          learning_rate=config.learning_rate, subsample=1.0, colsample_bytree=1.0,
                          objective="binary:logistic", eval_metric="logloss", early_stopping_rounds=30,
                          tree_method="hist", n_jobs=2, random_state=7)
    model.fit(matrix[train_mask], labels[train_mask],
              eval_set=[(matrix[validation_mask], labels[validation_mask])], verbose=False)
    predict = lambda mask: model.predict_proba(matrix[mask])[:, 1]
    test_probabilities = predict(test_mask)
    gains = model.get_booster().get_score(importance_type="gain")
    total_gain = sum(gains.values()) or 1
    names = list(FEATURES)
    histogram, edges = np.histogram(test_probabilities, bins=20, range=(0, 1))
    split_range = lambda mask: {"rows": int(mask.sum()), "start_ms": int(times[mask].min()), "end_ms": int(times[mask].max())}
    evaluation = {
        "feature_version": FEATURE_VERSION,
        "features": names,
        "best_iteration": int(model.best_iteration),
        "splits": {"train": split_range(train_mask), "validation": split_range(validation_mask),
                   "test": split_range(test_mask),
                   "purged": int(len(labels) - train_mask.sum() - validation_mask.sum() - test_mask.sum())},
        "metrics": {"train": _classification(labels[train_mask], predict(train_mask)),
                    "validation": _classification(labels[validation_mask], predict(validation_mask)),
                    "test": _classification(labels[test_mask], test_probabilities)},
        "calibration": _calibration(labels[test_mask], test_probabilities),
        "importance": sorted(({"feature": names[int(key[1:])], "gain": value / total_gain}
                              for key, value in gains.items()), key=lambda item: -item["gain"]),
        "predictions": {"edges": [float(edge) for edge in edges], "counts": [int(count) for count in histogram]},
        "drift": [{"feature": name, "psi": _psi(matrix[train_mask][:, column], matrix[test_mask][:, column])}
                  for column, name in enumerate(names)],
    }
    return model, evaluation


# Registry ---------------------------------------------------------------------------------------

def root() -> Path:
    return Path(os.environ.get("MARKET_REPLAY_MODELS") or data.ROOT.parent / "models")


def artifact(model_id: str) -> Path:
    if len(model_id) != 64 or any(c not in "0123456789abcdef" for c in model_id):
        raise ValueError("Invalid model identifier")
    return root() / (model_id + ".ubj")


def _public(row: dict) -> dict:
    return {key: value for key, value in row.items() if key != "owner_id"}


def submit(config: ModelConfig, user) -> dict:
    metadata = data.dataset(config.dataset_id, user)
    if set(config.symbols) - set(metadata["symbols"]):
        raise ValueError("Selected instrument is unavailable in this dataset")
    if config.start_ms < metadata["start_ms"] or config.end_ms > metadata["end_ms"]:
        raise ValueError("Training window is outside dataset coverage")
    payload = config.model_dump(mode="json")
    model_id = hashlib.sha256(f"{user.id}:model:{json.dumps(payload, sort_keys=True)}".encode()).hexdigest()
    with data.connect() as db:
        db.execute("SELECT pg_advisory_xact_lock(14081)")
        existing = db.execute("SELECT * FROM models WHERE id=%s", (model_id,)).fetchone()
        if existing and existing["status"] not in ("failed", "cancelled"):
            return _public(existing)
        active = db.execute("SELECT count(*) AS n FROM models WHERE owner_id=%s AND status IN ('queued','training')",
                            (user.id,)).fetchone()["n"]
        if active >= MAX_QUEUED:
            raise ValueError("Model training queue is full")
        if existing:
            return _public(db.execute("""UPDATE models SET status='queued', error=NULL, evaluation=NULL, completed_at=NULL
                                         WHERE id=%s RETURNING *""", (model_id,)).fetchone())
        return _public(db.execute("""INSERT INTO models (id, owner_id, name, config, status)
                                     VALUES (%s, %s, %s, %s, 'queued') RETURNING *""",
                                  (model_id, user.id, config.name, Jsonb(payload))).fetchone())


def read(model_id: str, user) -> dict:
    with data.connect() as db:
        row = db.execute("SELECT * FROM models WHERE id=%s AND owner_id=%s", (model_id, user.id)).fetchone()
    if row is None:
        raise KeyError(model_id)
    return _public(row)


def list_models(user) -> list[dict]:
    with data.connect() as db:
        rows = db.execute("""SELECT id, name, config, status, error, created_at, completed_at,
                                    evaluation->'metrics'->'test' AS test
                             FROM models WHERE owner_id=%s ORDER BY created_at DESC LIMIT 200""", (user.id,)).fetchall()
    return rows


def cancel(model_id: str, user) -> dict:
    with data.connect() as db:
        db.execute("UPDATE models SET status='cancelled' WHERE id=%s AND owner_id=%s AND status IN ('queued','training')",
                   (model_id, user.id))
    return read(model_id, user)


def require_completed(model_id: str, user) -> dict:
    row = read(model_id, user)
    if row["status"] != "completed" or not artifact(model_id).exists():
        raise ValueError("The selected model has not finished training")
    return row


class Predictor:
    """Loaded model artifact used by the ml_signal strategy."""

    def __init__(self, model_id: str):
        from xgboost import Booster
        self.booster = Booster()
        self.booster.load_model(str(artifact(model_id)))

    def probability(self, vector: list[float]) -> float:
        from xgboost import DMatrix
        return float(self.booster.predict(DMatrix(np.array([vector], dtype=float)))[0])


def _process(row: dict) -> None:
    model_id = row["id"]
    try:
        config = ModelConfig.model_validate(row["config"])
        model, evaluation = train(config)
        root().mkdir(parents=True, exist_ok=True)
        staging = artifact(model_id).with_suffix(".staging.ubj")
        model.save_model(str(staging))
        os.replace(staging, artifact(model_id))
        with data.connect() as db:
            cursor = db.execute("""UPDATE models SET status='completed', evaluation=%s, completed_at=now()
                                   WHERE id=%s AND status='training'""", (Jsonb(evaluation), model_id))
            if cursor.rowcount != 1:
                artifact(model_id).unlink(missing_ok=True)
    except Exception as error:
        logger.exception("Model training failed (%s)", model_id)
        message = str(error) if isinstance(error, (ValueError, KeyError)) else "Model training failed"
        with data.connect() as db:
            db.execute("UPDATE models SET status='failed', error=%s WHERE id=%s AND status='training'", (message, model_id))


def _loop(shutdown: Event) -> None:
    while not shutdown.is_set():
        try:
            with data.connect() as owner:
                if not owner.execute("SELECT pg_try_advisory_lock(14082) AS ok").fetchone()["ok"]:
                    shutdown.wait(2)
                    continue
                owner.execute("UPDATE models SET status='queued' WHERE status='training'")
                owner.commit()
                while not shutdown.is_set():
                    row = owner.execute("""
                        UPDATE models SET status='training' WHERE id=(
                            SELECT id FROM models WHERE status='queued' ORDER BY created_at LIMIT 1
                            FOR UPDATE SKIP LOCKED) RETURNING *""").fetchone()
                    owner.commit()
                    if row is None:
                        shutdown.wait(1)
                        continue
                    _process(row)
        except Exception:
            logger.exception("Model worker error")
            shutdown.wait(2)


def start(shutdown: Event) -> Thread:
    worker = Thread(target=_loop, args=(shutdown,), daemon=True, name="model-trainer")
    worker.start()
    return worker
