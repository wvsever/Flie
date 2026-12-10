"""Orchestration run log: measured agent cost, one JSON line per agent run (ADR 0058 amendment).

Files: docs/legal-knowledge/review/runs/*.jsonl. The orchestrator writes a record from the usage the platform reports
for each agent run; nothing here estimates tokens or time. A missing field is unknown, never zero.

Record fields (camelCase):
  runId (required, unique), packageId (required, lp-...), role (required REVIEWER or IMPROVER), family (required),
  model (required), source (required, "orchestrator"), sessionId (optional: the session ID of the result file the run
  produced), startedAt and completedAt (optional date-time), inputTokens, outputTokens, cacheReadTokens,
  cacheWriteTokens, totalTokens, toolUses, durationMs (optional non-negative integers; present only when measured)."""
import json
import pathlib
import re

from .protocol import FAMILIES, PACKAGE, SESSION, DATE_TIME

RUNS_DIR = "docs/legal-knowledge/review/runs"
ROLES = ("REVIEWER", "IMPROVER")
INTEGERS = ("inputTokens", "outputTokens", "cacheReadTokens", "cacheWriteTokens", "totalTokens", "toolUses", "durationMs")
REQUIRED = ("runId", "packageId", "role", "family", "model", "source")
OPTIONAL = ("sessionId", "startedAt", "completedAt") + INTEGERS
RUN_ID = re.compile(r"[A-Za-z0-9_.:-]{4,128}\Z")


class RunError(ValueError):
    pass


def validate_run(record):
    """Return the record or raise RunError."""
    if not isinstance(record, dict):
        raise RunError("a run record must be an object")
    unknown = sorted(set(record) - set(REQUIRED) - set(OPTIONAL))
    if unknown:
        raise RunError(f"unknown field(s) {unknown}")
    missing = [k for k in REQUIRED if k not in record]
    if missing:
        raise RunError(f"missing field(s) {missing}")
    if not isinstance(record["runId"], str) or not RUN_ID.match(record["runId"]):
        raise RunError("runId must be 4 to 128 characters of letters, digits and _ . : -")
    if not isinstance(record["packageId"], str) or not PACKAGE.match(record["packageId"]):
        raise RunError("packageId must be lp- followed by 24 hex digits")
    if record["role"] not in ROLES:
        raise RunError(f"role must be one of {ROLES}")
    if record["family"] not in FAMILIES:
        raise RunError(f"family must be one of {FAMILIES}")
    if not isinstance(record["model"], str) or not record["model"].strip():
        raise RunError("model must be a non-empty string")
    if record["source"] != "orchestrator":
        raise RunError('source must be "orchestrator": cost is recorded from measured usage, never estimated')
    if "sessionId" in record and (not isinstance(record["sessionId"], str) or not SESSION.match(record["sessionId"])):
        raise RunError("sessionId must be a non-secret identifier of 4 to 128 characters")
    for key in ("startedAt", "completedAt"):
        if key in record and (not isinstance(record[key], str) or not DATE_TIME.match(record[key])):
            raise RunError(f"{key} must be an RFC 3339 date-time")
    for key in INTEGERS:
        if key in record:
            value = record[key]
            if isinstance(value, bool) or not isinstance(value, int) or value < 0:
                raise RunError(f"{key} must be a non-negative integer")
    parts = [record.get(k) for k in ("inputTokens", "outputTokens", "cacheReadTokens", "cacheWriteTokens")]
    if "totalTokens" in record and all(p is not None for p in parts) and record["totalTokens"] < sum(parts):
        raise RunError("totalTokens is smaller than the sum of its parts")
    return record


def load_runs(directory):
    """(runs, errors) from every *.jsonl file, sorted by file then line. A duplicate runId is an error."""
    runs, errors, seen = [], [], {}
    directory = pathlib.Path(directory)
    if not directory.is_dir():
        return runs, errors
    for path in sorted(directory.glob("*.jsonl")):
        for n, line in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
            if not line.strip():
                continue
            where = f"{path.name}:{n}"
            try:
                record = validate_run(json.loads(line))
            except (ValueError, RunError) as error:
                errors.append({"file": where, "error": str(error)})
                continue
            if record["runId"] in seen:
                errors.append({"file": where, "error": f"runId {record['runId']} already recorded at {seen[record['runId']]}"})
                continue
            seen[record["runId"]] = where
            runs.append(record)
    return runs, errors


def total_tokens(run):
    """Measured total of one run, or None (unknown): totalTokens, else the four parts when all are present."""
    if "totalTokens" in run:
        return run["totalTokens"]
    parts = [run.get(k) for k in ("inputTokens", "outputTokens", "cacheReadTokens", "cacheWriteTokens")]
    return sum(parts) if all(p is not None for p in parts) else None


def _sum(runs, key):
    values = [r[key] for r in runs if key in r]
    return sum(values) if values else "unknown"


def _row(runs):
    row = {"runs": len(runs)}
    for key in ("inputTokens", "outputTokens", "cacheReadTokens", "cacheWriteTokens", "toolUses", "durationMs"):
        row[key] = _sum(runs, key)
        row[key + "Recorded"] = sum(1 for r in runs if key in r)
    totals = [total_tokens(r) for r in runs]
    row["totalTokens"] = sum(t for t in totals if t is not None) if any(t is not None for t in totals) else "unknown"
    row["totalTokensRecorded"] = sum(1 for t in totals if t is not None)
    row["wallSeconds"] = row["durationMs"] / 1000 if row["durationMs"] != "unknown" else "unknown"
    return row


def summarize(runs):
    """Cost totals overall, per family (agent) and per package. runs None means no log: everything unknown.

    A total covers only the runs that recorded the field; `*Recorded` counts say how many did."""
    if runs is None:
        return "unknown"
    by_family, by_package, by_role = {}, {}, {}
    for key, store in (("family", by_family), ("packageId", by_package), ("role", by_role)):
        for value in sorted({r[key] for r in runs}):
            store[value] = _row([r for r in runs if r[key] == value])
    return {"overall": _row(runs), "byFamily": by_family, "byRole": by_role, "byPackage": by_package,
            "allRunsHaveTotalTokens": bool(runs) and all(total_tokens(r) is not None for r in runs)}
