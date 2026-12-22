"""Bounded Linux executor resource observations; never whole-runner utilization."""
import sys
import time

SCOPE = "LINUX_EXECUTOR_PROCESS_WINDOW_V1"
METRICS = (
    "threadCpuNanoseconds",
    "processCpuNanoseconds",
    "waitedChildCpuNanoseconds",
    "processPeakRssBytes",
    "waitedChildPeakRssBytes",
)
MAX_VALUE = (1 << 63) - 1
MEASUREMENT = {
    "threadCpuNanoseconds": "CPU delta on the calling thread only",
    "processCpuNanoseconds": "CPU delta across the executor process, including concurrent threads",
    "waitedChildCpuNanoseconds": "CPU delta for children reaped by the process during the window; may include work outside it",
    "processPeakRssBytes": "executor process lifetime high-water RSS at window end",
    "waitedChildPeakRssBytes": "largest waited child lifetime high-water RSS at window end",
}


def snapshot():
    """Linux ru_maxrss is KiB; other platforms are deliberately unmeasured."""
    if sys.platform != "linux":
        return None
    try:
        import resource
        own = resource.getrusage(resource.RUSAGE_SELF)
        children = resource.getrusage(resource.RUSAGE_CHILDREN)
        return {
            "threadCpuNanoseconds": time.thread_time_ns(),
            "processCpuNanoseconds": time.process_time_ns(),
            "waitedChildCpuNanoseconds": round((children.ru_utime + children.ru_stime) * 1_000_000_000),
            "processPeakRssBytes": own.ru_maxrss * 1024,
            "waitedChildPeakRssBytes": children.ru_maxrss * 1024,
        }
    except (ImportError, AttributeError, OSError, ValueError, OverflowError):
        return None


def valid_value(value):
    return type(value) is int and 0 <= value <= MAX_VALUE


def finish(before):
    """CPU deltas and lifetime peak observations; never subtract high-water RSS."""
    if before is None:
        return None
    after = snapshot()
    if after is None:
        return None
    values = {}
    for key in METRICS:
        end = after.get(key)
        start = before.get(key)
        if not valid_value(end):
            continue
        if key.endswith("Nanoseconds"):
            if valid_value(start) and end >= start:
                values[key] = end - start
        elif end > 0:
            values[key] = end
    return {"scope": SCOPE, **values} if values else None


def observed_metrics(value):
    """Historical, unknown-version and malformed values cannot become zero samples."""
    if not isinstance(value, dict) or value.get("scope") != SCOPE:
        return {}
    return {key: value[key] for key in METRICS
            if valid_value(value.get(key)) and (not key.endswith("Bytes") or value[key] > 0)}
