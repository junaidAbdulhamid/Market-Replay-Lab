"""Deterministic simulated clock and event queue."""

from dataclasses import dataclass, field
from enum import IntEnum
from heapq import heappop, heappush
from itertools import count
from typing import Any, Iterator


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
    def __init__(self) -> None:
        self.time = 0
        self._sequence = count()
        self._queue: list[Event] = []
        self._current: Event | None = None

    def schedule(self, time: int, priority: Priority, kind: str, data: Any) -> None:
        if time < self.time or (
            time == self.time and self._current and priority < self._current.priority
        ):
            raise ValueError("Cannot schedule before the current event")
        heappush(self._queue, Event(time, priority, next(self._sequence), kind, data))

    def __iter__(self) -> Iterator[Event]:
        while self._queue:
            self._current = heappop(self._queue)
            self.time = self._current.time
            yield self._current
