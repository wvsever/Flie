"""Orchestration run log: measured agent cost, one JSON line per agent run (ADR 0058 amendment).

Files: docs/legal-knowledge/review/runs/*.jsonl. The orchestrator writes a record from the usage the platform reports
for each agent run; nothing here estimates tokens or time. A missing field is unknown, never zero.

Record fields (camelCase):
  runId (required, unique), packageId (required, lp-...), role (required REVIEWER or IMPROVER), family (required),
  model (required), source (required, "orchestrator"), sessionId (optional: the session ID of the result file the run
  produced), startedAt and completedAt (optional date-time), inputTokens, outputTokens, cacheReadTokens,
  cacheWriteTokens, totalTokens, toolUses, durationMs (optional non-negative integers; present only when measured),
  variant (optional: the name of the way the run was set up, such as "lean-1" in a cost trial; absent means the
  standard set-up), records (optional positive integer: propositions handed to the run), slot (optional: the run's
  place in its wave, such as "A" or "B" for the two blind reviewers, "FIX" for an improver or "FIN-A" for a final
  review; 1 to 16 letters, digits or hyphens).

`record_from_usage` builds a record from a usage report the platform produced, so the input, output, cache-read and
cache-write split is copied rather than typed: a Claude Code `--output-format json` result, an API message, a
transcript (JSON lines) or the `<usage>` block an Agent tool call returns. A report that carries only a total (the
Agent block) gives only totalTokens, toolUses and durationMs; the split then stays absent, which reads as unknown."""
import json
import pathlib
import re

from .protocol import FAMILIES, PACKAGE, SESSION, DATE_TIME

RUNS_DIR = "docs/legal-knowledge/review/runs"
ROLES = ("REVIEWER", "IMPROVER")
INTEGERS = ("inputTokens", "outputTokens", "cacheReadTokens", "cacheWriteTokens", "totalTokens", "toolUses", "durationMs")
REQUIRED = ("runId", "packageId", "role", "family", "model", "source")
OPTIONAL = ("sessionId", "startedAt", "completedAt", "variant", "records", "slot") + INTEGERS
SLOT = re.compile(r"[A-Za-z0-9][A-Za-z0-9-]{0,15}\Z")
VARIANT = re.compile(r"[a-z0-9][a-z0-9.-]{0,39}\Z")
STANDARD = "standard"  # summary label for runs without a variant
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
    if record["family"] == "GPT-6.2" and record["role"] != "IMPROVER":
        raise RunError("GPT-6.2 is accepted only as an improver")
    if not isinstance(record["model"], str) or not record["model"].strip():
        raise RunError("model must be a non-empty string")
    if record["source"] != "orchestrator":
        raise RunError('source must be "orchestrator": cost is recorded from measured usage, never estimated')
    if "slot" in record and (not isinstance(record["slot"], str) or not SLOT.match(record["slot"])):
        raise RunError("slot must be 1 to 16 letters, digits or hyphens, such as A, B or FIX")
    if "sessionId" in record and (not isinstance(record["sessionId"], str) or not SESSION.match(record["sessionId"])):
        raise RunError("sessionId must be a non-secret identifier of 4 to 128 characters")
    if "variant" in record and (not isinstance(record["variant"], str) or not VARIANT.match(record["variant"])
                                or record["variant"] == STANDARD):
        raise RunError(f"variant must be 1 to 40 lowercase letters, digits, dots and hyphens, not {STANDARD!r}")
    if "records" in record and (isinstance(record["records"], bool) or not isinstance(record["records"], int)
                                or record["records"] < 1):
        raise RunError("records must be a positive integer")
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


PARTS = (("inputTokens", "input_tokens", "inputTokens"), ("outputTokens", "output_tokens", "outputTokens"),
         ("cacheReadTokens", "cache_read_input_tokens", "cacheReadInputTokens"),
         ("cacheWriteTokens", "cache_creation_input_tokens", "cacheCreationInputTokens"))
AGENT_USAGE = re.compile(r"<usage>(.*?)</usage>", re.S)


def _count(value, what):
    if isinstance(value, bool) or not isinstance(value, int) or value < 0:
        raise RunError(f"usage report: {what} is not a non-negative integer")
    return value


def _split(usage, index, what):
    """The four token parts of one usage object; every part must be present."""
    out = {}
    for part in PARTS:
        name = part[index]
        if name not in usage:
            raise RunError(f"usage report: {what} has no {name}")
        out[part[0]] = _count(usage[name], f"{what} {name}")
    return out


def _add(total, parts):
    for key, value in parts.items():
        total[key] = total.get(key, 0) + value


def _with_total(measured):
    if all(part[0] in measured for part in PARTS):
        measured["totalTokens"] = sum(measured[part[0]] for part in PARTS)
    return measured


def parse_usage(text):
    """Measured fields from one usage report: (fields, models). Nothing is estimated; a field the report lacks is
    left out. Accepts, in this order of detection:
      - the `<usage>` block of an Agent tool result (total_tokens or subagent_tokens, tool_uses, duration_ms);
      - a JSON object: a Claude Code `--output-format json` result (its modelUsage, which includes subagents, else
        its usage) or an API message (usage, model);
      - JSON lines of a transcript: the usage of each assistant message, counted once per message id."""
    block = AGENT_USAGE.search(text)
    if block:
        fields = dict(re.findall(r"([a-z_]+):\s*(\d+)", block.group(1)))
        measured = {}
        for key, names in (("totalTokens", ("total_tokens", "subagent_tokens")), ("toolUses", ("tool_uses",)),
                           ("durationMs", ("duration_ms",))):
            for name in names:
                if name in fields:
                    measured[key] = int(fields[name])
                    break
        if "totalTokens" not in measured:
            raise RunError("usage report: the <usage> block has no token count")
        return measured, []
    stripped = text.strip()
    try:
        whole = json.loads(stripped)
    except ValueError:
        whole = None
    if isinstance(whole, dict):
        measured = {}
        if isinstance(whole.get("modelUsage"), dict) and whole["modelUsage"]:
            for model, usage in sorted(whole["modelUsage"].items()):
                if not isinstance(usage, dict):
                    raise RunError(f"usage report: modelUsage {model} is not an object")
                _add(measured, _split(usage, 2, f"modelUsage {model}"))
            models = sorted(whole["modelUsage"])
        elif isinstance(whole.get("usage"), dict):
            measured = _split(whole["usage"], 1, "usage")
            models = [whole["model"]] if isinstance(whole.get("model"), str) and whole["model"].strip() else []
        else:
            raise RunError("usage report: a JSON object needs usage or modelUsage")
        if "duration_ms" in whole:
            measured["durationMs"] = _count(whole["duration_ms"], "duration_ms")
        return _with_total(measured), models
    messages = {}
    for n, line in enumerate(stripped.splitlines(), 1):
        if not line.strip():
            continue
        try:
            entry = json.loads(line)
        except ValueError:
            raise RunError(f"usage report: line {n} is neither JSON nor a <usage> block") from None
        message = entry.get("message") if isinstance(entry, dict) else None
        if not isinstance(message, dict) or message.get("role") != "assistant" or not isinstance(message.get("usage"), dict):
            continue
        key = message.get("id") or f"line-{n}"
        messages[key] = message  # a streamed message repeats its id; its last line carries the final usage
    if not messages:
        raise RunError("usage report: no assistant message with usage")
    measured, models, tools = {}, set(), 0
    for key, message in messages.items():
        _add(measured, _split(message["usage"], 1, f"message {key}"))
        if isinstance(message.get("model"), str) and message["model"].strip():
            models.add(message["model"])
        content = message.get("content")
        tools += sum(1 for c in content if isinstance(c, dict) and c.get("type") == "tool_use") if isinstance(content, list) else 0
    measured["toolUses"] = tools
    return _with_total(measured), sorted(models)


def record_from_usage(text, **fields):
    """A validated run record: the given identifying fields (runId, packageId, role, family, slot, ...) plus what the
    usage report measured. model comes from fields or, when the report names exactly one, from the report; a given
    model the report contradicts is an error."""
    measured, models = parse_usage(text)
    record = {k: v for k, v in fields.items() if v is not None}
    if "model" in record:
        if models and record["model"] not in models:
            raise RunError(f"model {record['model']!r} is not in the usage report ({', '.join(models)})")
    elif len(models) == 1:
        record["model"] = models[0]
    else:
        raise RunError("give --model: the usage report names " + (", ".join(models) if models else "no model"))
    record["source"] = "orchestrator"
    record.update(measured)
    return validate_run(record)


def append_run(log, record):
    """Append one validated record to the log file, refusing a runId already recorded anywhere in its directory."""
    log = pathlib.Path(log)
    existing, errors = load_runs(log.parent)
    if errors:
        raise RunError(f"the run log has invalid lines; fix them first ({errors[0]['file']}: {errors[0]['error']})")
    if any(r["runId"] == record["runId"] for r in existing):
        raise RunError(f"runId {record['runId']} is already recorded")
    validate_run(record)
    log.parent.mkdir(parents=True, exist_ok=True)
    prefix = "" if not log.exists() or log.read_bytes().endswith(b"\n") or not log.read_bytes() else "\n"
    with log.open("a", encoding="utf-8") as out:
        out.write(prefix + json.dumps(record, separators=(",", ":"), ensure_ascii=False) + "\n")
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


def _per_record(row, runs):
    """The row plus tokens per handed-over record, over the runs that recorded both totalTokens and records."""
    both = [(total_tokens(r), r["records"]) for r in runs if total_tokens(r) is not None and "records" in r]
    row = dict(row)
    row["recordsRecorded"] = len(both)
    row["tokensPerRecord"] = round(sum(t for t, _ in both) / sum(n for _, n in both)) if both else "unknown"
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
    by_variant = {}
    for value in sorted({r.get("variant", STANDARD) for r in runs}):
        group = [r for r in runs if r.get("variant", STANDARD) == value]
        by_variant[value] = {role: _per_record(_row([r for r in group if r["role"] == role]),
                                               [r for r in group if r["role"] == role])
                             for role in sorted({r["role"] for r in group})}
    by_slot = {slot: _row([r for r in runs if r.get("slot") == slot]) for slot in sorted({r["slot"] for r in runs
                                                                                          if "slot" in r})}
    return {"overall": _row(runs), "byFamily": by_family, "byRole": by_role, "byPackage": by_package,
            "byVariant": by_variant, "bySlot": by_slot,
            "allRunsHaveTotalTokens": bool(runs) and all(total_tokens(r) is not None for r in runs)}
