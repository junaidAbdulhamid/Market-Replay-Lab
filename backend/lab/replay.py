"""Deterministic simulated clock and event queue."""

from dataclasses import dataclass, field
from enum import IntEnum
from heapq import heappop, heappush
from itertools import count
from typing import Any, Callable, Iterable, Iterator


class Priority(IntEnum):
    STOP = -1
    MARKET = 0
    CONTROL = 1
    ARRIVAL = 2
    FINAL = 3


@dataclass(frozen=True, order=True)
class Event:
    time: int
    priority: Priority
    sequence: int
    kind: str = field(compare=False)
    data: Any = field(compare=False)


class Replay:
    """Simulated clock over a heap ordered by (time, priority, sequence).

    Market data can be fed lazily from a time-ordered iterator, so arbitrarily long windows run in
    bounded memory. Fed events take sequence numbers below anything scheduled during the run, which
    preserves the original rule that market events precede same-time, same-priority control events.
    """

    _SCHEDULED_BASE = 1 << 40

    def __init__(self) -> None:
        self.time = 0
        self._sequence = count(self._SCHEDULED_BASE)
        self._fed = count()
        self._queue: list[Event] = []
        self._current: Event | None = None
        self._source: Iterator[Any] | None = None
        self._classify: Callable[[Any], tuple[int, Priority, str]] | None = None
        self._peek: Any = None

    def schedule(self, time: int, priority: Priority, kind: str, data: Any) -> None:
        if time < self.time or (
            time == self.time and self._current and priority < self._current.priority
        ):
            raise ValueError("Cannot schedule before the current event")
        heappush(self._queue, Event(time, priority, next(self._sequence), kind, data))

    def feed(self, source: Iterable[Any], classify: Callable[[Any], tuple[int, Priority, str]]) -> None:
        """Lazily schedule a time-ordered source. classify(item) returns (time, priority, kind)."""
        if self._source is not None:
            raise ValueError("A replay accepts one market source")
        self._source = iter(source)
        self._classify = classify
        self._peek = next(self._source, None)

    def _load_due(self) -> None:
        previous = None
        while self._peek is not None:
            time, priority, kind = self._classify(self._peek)
            if self._queue and time > self._queue[0].time:
                return
            if time < self.time or (previous is not None and time < previous):
                raise ValueError("Market source must be ordered by time")
            heappush(self._queue, Event(time, priority, next(self._fed), kind, self._peek))
            previous = time
            self._peek = next(self._source, None)

    def __iter__(self) -> Iterator[Event]:
        while True:
            self._load_due()
            if not self._queue:
                return
            self._current = heappop(self._queue)
            self.time = self._current.time
            yield self._current
