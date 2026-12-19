"""Advisory workload scheduling for already-admitted Factory execution cohorts.

This module never grants a claim, establishes dependency readiness or authorizes
publication. Resource weights are conservative proxies, not CPU measurements.
"""
import concurrent.futures
import json
import time
from dataclasses import dataclass

from . import remote

# Only pinned validation reads may overtake each other. In particular,
# source.acquire has side effects despite its legacy routing classification.
PINNED_READS = frozenset({"validate.digests", "validate.schema", "validate.evidence",
                          "validate.proposition", "validate.propositions", "validate.graph"})
MAX_BYPASSES = 2
LOOKAHEAD = 4


@dataclass(frozen=True)
class Workload:
    operation: str
    units: int
    dependencies: int
    contention: str
    weight: int
    seconds: float

    @property
    def key(self):
        # Fixed-size history buckets, never a request-controlled key.
        return (self.operation, self.weight)


def classify(rows, dependencies):
    """Estimate cost using only bounded, untrusted request data; unknown is heavy."""
    operations = set()
    units = 0
    dep_count = 0
    for _, _, raw in rows:
        try:
            body = json.loads(raw) if len(raw) <= remote.MAX_REQUEST_BYTES else {}
            op = body.get("operation")
            p = body.get("parameters", {})
            if not isinstance(op, str) or op not in remote.OPERATIONS or not isinstance(p, dict):
                raise ValueError("unknown workload")
            operations.add(op)
            dep_count += len(dependencies(raw))
            # Size and explicit item/reference counts are cost hints, not schema validation.
            sizes = [len(p[k]) for k in ("submissionRequestIds", "propositionIds", "ids", "propositions",
                                        "records", "expectedDigests") if isinstance(p.get(k), (list, dict))]
            units += max(1, max(sizes, default=0), (len(raw) + 16383) // 16384)
        except (ValueError, TypeError, AttributeError, UnicodeDecodeError):
            return Workload("unknown", 1, 0, "unknown", 3, 120)
    op = next(iter(operations)) if len(operations) == 1 else "mixed"
    if op in remote.PUBLICATION:
        weight = 1 if units <= 2 else 2 if units <= 5 else 3
        return Workload(op, units, dep_count, "publication", weight, 30 + 8 * min(units, 50))
    if op in remote.SERIALIZED:
        return Workload(op, units, dep_count, "ledger", 3, 120)
    if op == "validate.digests":
        return Workload(op, units, dep_count, "pinned-read", 1, 1 + min(units, 200) / 20)
    if op == "validate.schema":
        return Workload(op, units, dep_count, "pinned-read", 1 if units <= 10 else 2, 3 + min(units, 200) / 5)
    if op in PINNED_READS:
        return Workload(op, units, dep_count, "pinned-read", 3, 15 + min(units, 200))
    return Workload(op, units, dep_count, "unknown", 3, 120)


class Admission:
    """Bounded lookahead, capacity and overtakes per older job.

    A preferred first item cannot be overtaken. Once an older item has been
    bypassed twice, reserve capacity for it rather than admit more later work.
    No new arrivals are inserted into an already admitted snapshot.
    """

    def __init__(self, workloads, capacity, *, reorder=True, preferred=None, history=None):
        self.workloads = workloads
        self.capacity = capacity
        self.pending = list(range(len(workloads)))
        self.bypasses = [0] * len(workloads)
        self.reorder = reorder
        self.preferred = preferred
        self.history = history if history is not None else {}

    def weight(self, i):
        return min(self.capacity, self.workloads[i].weight)

    def estimate(self, i):
        workload = self.workloads[i]
        # Observed completed executions in this runner only; no agent-supplied timings.
        return self.history.get(workload.key, workload.seconds)

    def pick(self, used):
        if not self.pending:
            return None
        candidates = []
        for pos, i in enumerate(self.pending[:LOOKAHEAD]):
            if self.weight(i) + used <= self.capacity:
                candidates.append((pos, i))
            if not self.reorder or i == self.preferred or self.bypasses[i] >= MAX_BYPASSES:
                break
        if not candidates:
            return None
        pos, i = min(candidates, key=lambda pair: (self.estimate(pair[1]), pair[0]))
        # Earlier positions may include a non-fitting heavy job; each bypass counts.
        for earlier in self.pending[:pos]:
            self.bypasses[earlier] += 1
        self.pending.pop(pos)
        return i

    def observe(self, i, elapsed):
        key = self.workloads[i].key
        elapsed = max(0.001, elapsed)
        previous = self.history.get(key)
        self.history[key] = elapsed if previous is None else 0.75 * previous + 0.25 * elapsed


def prioritize_pinned_reads(rows, dependencies):
    """Keep ambiguous, dependent, mixed and duplicate-ID snapshots in original order."""
    ids = [path.rsplit("/", 1)[-1] for _, path, _ in rows]
    if len(set(ids)) != len(ids):
        return rows
    workloads = [classify([row], dependencies) for row in rows]
    if any(w.operation not in PINNED_READS or w.dependencies for w in workloads):
        return rows
    admission = Admission(workloads, 3)
    return [rows[admission.pick(0)] for _ in rows]


def run_publications(jobs, workloads, workers, execute, collect, *, reorder, preferred=None, history=None,
                     clock=time.monotonic):
    """Refill a bounded pool only when both worker and cost capacity are available.

    No executor/worktree is allocated for queued jobs. The caller supplies only
    the existing parallel-safe cohort and retains its own response/CAS logic.
    """
    capacity = max(1, workers * 2)
    admission = Admission(workloads, capacity, reorder=reorder, preferred=preferred, history=history)
    started = last = clock()
    running = {}
    used = peak = peak_weight = stalls = 0
    weighted_seconds = worker_seconds = 0.0
    waits = []

    def advance():
        nonlocal last, weighted_seconds, worker_seconds
        now = clock()
        weighted_seconds += (now - last) * used
        worker_seconds += (now - last) * len(running)
        last = now

    def timed(i):
        before = clock()
        result = execute(jobs[i])
        return result, max(0, clock() - before)

    with concurrent.futures.ThreadPoolExecutor(max_workers=workers) as pool:
        while admission.pending or running:
            while admission.pending and len(running) < workers:
                i = admission.pick(used)
                if i is None:
                    stalls += 1
                    break
                advance()
                waits.append(last - started)
                running[pool.submit(timed, i)] = i
                used += admission.weight(i)
                peak = max(peak, len(running))
                peak_weight = max(peak_weight, used)
            if not running:
                break
            done, _ = concurrent.futures.wait(running, return_when=concurrent.futures.FIRST_COMPLETED)
            advance()
            for future in sorted(done, key=lambda f: running[f]):
                i = running.pop(future)
                used -= admission.weight(i)
                outcome, elapsed = future.result()
                admission.observe(i, elapsed)
                collect(outcome)
    elapsed = max(0, clock() - started)
    return {"jobs": len(jobs), "completedJobs": len(waits), "workerLimit": workers, "peakWorkers": peak,
            "costCapacity": capacity, "peakCostWeight": peak_weight, "capacityStalls": stalls,
            "overtakes": sum(admission.bypasses),
            "meanQueueSeconds": round(sum(waits) / max(1, len(waits)), 3),
            "maxQueueSeconds": round(max(waits, default=0), 3),
            "elapsedSeconds": round(elapsed, 3),
            "jobsPerMinute": round(len(waits) * 60 / elapsed, 3) if elapsed else None,
            "workerOccupancy": round(worker_seconds / (elapsed * workers), 3) if elapsed else None,
            "weightedOccupancy": round(weighted_seconds / (elapsed * capacity), 3) if elapsed else None}
