"""Read-only performance projection for the existing cancellation diagnostics.
All timestamps UTC; half-open reporting windows. Missing evidence is never zero.
"""
import base64
import collections
import datetime as dt
import hashlib
import json
import math
import os
import re
import subprocess
import time
import urllib.error
import urllib.parse

PREFIX = "merge-queue/group/"
MARKER = "Flie merge group v1\n"
SHA = re.compile(r"[0-9a-f]{40}\Z")
PAGE_LIMIT = 10
TIMELINE_LIMIT = 150
LOG_LIMIT = 40
FACTORY_LIMIT = 80
CANCELLED_JOB_LIMIT = 30
EARLIER_ATTEMPT_LIMIT = 40
WORKFLOWS = {"CI", "Flie merge queue", "Flie merge queue wake-up",
             "LR7 legal quality pipeline", "Legal Factory requests"}


def instant(value):
    try:
        result = dt.datetime.fromisoformat(value.replace("Z", "+00:00"))
        return result if result.tzinfo else None
    except (AttributeError, TypeError, ValueError):
        return None


def seconds(start, end):
    a, b = instant(start), instant(end)
    return (b - a).total_seconds() if a and b and b >= a else None


def distribution(values):
    rows = sorted(v for v in values if v is not None and math.isfinite(v) and v >= 0)
    def percentile(p):
        return rows[max(0, math.ceil(len(rows) * p) - 1)] if rows else None
    return {"samples": len(rows), "p50": percentile(.5), "p95": percentile(.95),
            "max": rows[-1] if rows else None,
            "mean": round(sum(rows) / len(rows), 2) if rows else None}


def ratio(numerator, denominator):
    return round(numerator / denominator, 4) if denominator else None


def branch(pr):
    return (pr.get("head") or {}).get("ref", "")


def group_members(pr):
    """Validate the existing canonical manifest and branch identity, not PR title."""
    try:
        raw = pr["body"]
        if not raw.startswith(MARKER):
            return None
        data = json.loads(raw[len(MARKER):])
        base, members = data["base"], data["members"]
        if not SHA.fullmatch(base) or not 2 <= len(members) <= 8:
            return None
        if any(not isinstance(m, list) or len(m) != 2 or type(m[0]) is not int
               or m[0] <= 0 or not SHA.fullmatch(m[1]) or m[1] == base for m in members):
            return None
        if len({m[0] for m in members}) != len(members) or len({m[1] for m in members}) != len(members):
            return None
        canonical = MARKER + json.dumps({"base": base, "members": members},
                                        sort_keys=True, separators=(",", ":"))
        if raw != canonical or branch(pr) != PREFIX + hashlib.sha256(raw.encode()).hexdigest()[:32]:
            return None
        return members
    except (AttributeError, ValueError, KeyError, TypeError):
        return None


def verified_group(pr, head_commit, merge_commit):
    """Match the queue's existing bot, manifest and ordered Git parent contract.

    A PR description alone is not proof of actual source integration.
    """
    members = group_members(pr)
    if not members or (pr.get("user") or {}).get("login") != "github-actions[bot]":
        return False
    if (pr.get("base") or {}).get("ref") != "main":
        return False
    head = pr.get("head") or {}
    base_repo = ((pr.get("base") or {}).get("repo") or {}).get("full_name")
    if not base_repo or ((head.get("repo") or {}).get("full_name")) != base_repo:
        return False
    try:
        base = json.loads(pr["body"][len(MARKER):])["base"]
        return (head_commit["sha"] == head["sha"]
                and [item["sha"] for item in head_commit["parents"]] == [base] + [m[1] for m in members]
                and merge_commit["sha"] == pr["merge_commit_sha"]
                and [item["sha"] for item in merge_commit["parents"]] == [base, head["sha"]])
    except (KeyError, TypeError, ValueError):
        return False


def factory_record(request_raw, response_raw, request_id):
    """A stored response must be bound to the exact queue-session request bytes."""
    try:
        request, response = json.loads(request_raw), json.loads(response_raw)
        if any(obj.get("requestId") != request_id or obj.get("sessionId") != "flie-merge-queue"
               or obj.get("operation") != "publish.sync" for obj in (request, response)):
            return None
        if response.get("requestSha256") != hashlib.sha256(request_raw).hexdigest():
            return None
        execution = response["execution"]
        elapsed = seconds(request["createdAt"], execution["completedAt"])
        wait = seconds(request["createdAt"], execution["startedAt"])
        duration = seconds(execution["startedAt"], execution["completedAt"])
        if any(value is None for value in (elapsed, wait, duration)):
            return None
        return {"completedAt": execution["completedAt"], "elapsed": elapsed, "wait": wait,
                "execution": duration, "status": response.get("status"),
                "synchronized": response.get("status") == "OK"
                    and (response.get("result") or {}).get("merged") is True}
    except (KeyError, TypeError, ValueError, AttributeError):
        return None


def attempt_start(r):
    # Earlier attempts are separate executions, not a second run creation event.
    return instant(r.get("run_started_at") if (r.get("run_attempt") or 1) > 1 else r.get("created_at"))


def ready_since(events, at):
    """Most recent uninterrupted queue:ready membership, as of the merge/snapshot."""
    if events is None:
        return None
    current = None
    for event in sorted((e for e in events if instant(e.get("created_at"))),
                        key=lambda e: instant(e["created_at"])):
        if instant(event["created_at"]) > at:
            break
        if event.get("event") == "merged" and instant(event["created_at"]) == at:
            break  # timeline order distinguishes same-second post-merge label cleanup
        if (event.get("label") or {}).get("name") == "queue:ready":
            if event.get("event") == "labeled":
                current = current or event["created_at"]
            elif event.get("event") == "unlabeled":
                current = None
    return current


def unique_runs(runs):
    # Duplicate pages must not inflate metrics; distinct reruns remain distinct
    # only when actual attempt-specific data is available.
    return list({(r["id"], r.get("run_attempt") or 1): r for r in runs}.values())


def step_lines(log, command):
    """Select the actual Actions Run step, not a similarly named test script.

    GitHub closes the initial command header before the command's output.
    The next Run header, not endgroup, ends the selected step.
    """
    active = False
    for line in log.splitlines():
        if "##[group]Run " in line:
            active = bool(command.fullmatch(line.split("##[group]Run ", 1)[1].strip()))
            continue
        if active:
            yield line


def diagnostic_records(log, marker, limit=500):
    """Read bounded structured records, never arbitrary raw log messages."""
    records = []
    for line in log.splitlines():
        if marker not in line:
            continue
        try:
            raw = line.split(marker, 1)[1].strip()
            if len(raw) > 16000:
                continue
            data = json.loads(raw)
            if isinstance(data, dict):
                records.append(data)
                if len(records) >= limit:
                    break
        except (ValueError, TypeError):
            continue
    return records


def ci_record(data, routing=False, expected_suite=None):
    """Only retain bounded diagnostic fields, never arbitrary log payloads."""
    clean = {}
    code_fields = ("reason", "mode", "event", "errorType")
    hash_fields = ("testedHead", "testedTree", "comparisonBase", "inputKey")
    int_fields = ("browserShardsSelected", "changedCount", "formattingManifestBytes",
                  "fullPathCount", "sourceRun", "candidates", "pendingProducers", "waitSeconds")
    for key in code_fields:
        value = data.get(key)
        if isinstance(value, str) and re.fullmatch(r"[A-Za-z0-9_-]{1,60}", value):
            clean[key] = value
    for key in hash_fields:
        value = data.get(key)
        if isinstance(value, str) and re.fullmatch(r"[0-9a-f]{40}|[0-9a-f]{64}", value):
            clean[key] = value
    for key in int_fields:
        value = data.get(key)
        if type(value) is int and 0 <= value <= 10**15:
            clean[key] = value
    if "reason" not in clean:
        return None
    if routing:
        if clean.get("mode") not in {"markdown", "legal", "legal-tooling", "queue-tooling", "full"}:
            return None
        return clean
    if not expected_suite or data.get("suite") != expected_suite:
        return None
    clean["suite"] = expected_suite
    # Successful reuse must be bound to real checkout/receipt identifiers.
    if clean["reason"] == "HIT" and not all(k in clean for k in ("testedHead", "testedTree", "inputKey", "sourceRun")):
        return None
    fields = {"version", "suite", "env", "tools", "date", "inputs", "belgianDate", "browserRuntime",
              "browserRuntime.browserBundle", "browserRuntime.environment", "browserRuntime.kernel",
              "browserRuntime.nodeRuntime", "browserRuntime.parallelism", "browserRuntime.playwright",
              "browserRuntime.systemPackages"}
    components = data.get("components")
    if isinstance(components, dict):
        clean["components"] = {k: v for k, v in components.items()
                               if k in fields and isinstance(v, str) and re.fullmatch(r"[0-9a-f]{64}", v)}
    rejected = data.get("rejected")
    if isinstance(rejected, dict):
        clean["rejected"] = {k: v for k, v in rejected.items() if k in {"metadata", "producer", "receipt", "unavailable"}
                             and type(v) is int and 0 <= v <= 10}
    return clean


def production_ci_records(log, job_name):
    if job_name == "Classify changes and check documentation":
        scope = "\n".join(step_lines(log, re.compile(r"python3 \.github/scripts/ci-scope\.py")))
        routes = [ci_record(data, routing=True) for data in diagnostic_records(scope, "CI routing v1: ", 1)]
        return [data for data in routes if data], []
    browser = re.fullmatch(r"Browser tests \((mobile-chromium|desktop-chromium), shard ([123])/3\)", job_name)
    if browser:
        suite = f"browser-{browser[1]}-shard-{browser[2]}"
        arg = r'(?:"\$BROWSER_SUITE"|' + re.escape(suite) + r')'
    elif job_name == "Angular unit tests":
        suite, arg = "frontend", "frontend"
    elif job_name == "Legal knowledge index":
        result = []
        for legal_suite in ("archive", "legal-fixtures"):
            selected = "\n".join(step_lines(log, re.compile(
                r"python3 \.github/scripts/ci-validation-reuse\.py (?:prepare|record) " + legal_suite)))
            seen = set()
            for raw in diagnostic_records(selected, "CI reuse diagnostic v1: ", 20):
                data = ci_record(raw, expected_suite=legal_suite)
                if data:
                    category = "publication" if data["reason"] == "RECEIPT_READY" else "lookup"
                    if category not in seen:
                        seen.add(category)
                        result.append(data)
        return [], result
    else:
        return [], []
    selected = "\n".join(step_lines(log, re.compile(r"python3 \.github/scripts/ci-validation-reuse\.py (?:prepare|record) " + arg)))
    records = [ci_record(data, expected_suite=suite) for data in diagnostic_records(selected, "CI reuse diagnostic v1: ", 20)]
    # At most one lookup observation and one publication per job attempt.
    seen, result = set(), []
    for data in records:
        if data:
            category = "publication" if data["reason"] == "RECEIPT_READY" else "lookup"
            if category not in seen:
                seen.add(category)
                result.append(data)
    return [], result


def batch_record(data):
    """Bound and type-check queue diagnostics from the actual reconcile step."""
    events = {"rejected", "source_ci", "path_policy", "base_path_changed", "overlap", "workload_rejection",
              "scan", "validation", "created", "merged", "abandoned", "eligibility", "preparation_transition",
              "preparation_fallback", "preparation_progress", "abandon_requested", "validation_run",
              "validation_reservation_expired", "sync_observed", "queue_snapshot", "partial_admission_deferred",
              "negative_scan_skipped", "reserved_structural_shortfall"}
    if data.get("event") not in events:
        return None
    clean = {"event": data["event"]}
    for k in ("reason", "state", "mode", "workflow", "mergeableState", "stage", "status"):
        v = data.get(k)
        if isinstance(v, str) and re.fullmatch(r"[A-Za-z0-9_.-]{1,80}", v):
            clean[k] = v
    for k in ("base", "head", "tree"):
        v = data.get(k)
        if isinstance(v, str) and SHA.fullmatch(v):
            clean[k] = v
    for k in ("pr", "group", "candidates", "capacity", "estimatedSeconds", "fileCount", "pressure",
              "changedCount", "duplicateCount", "unsupportedCount", "count", "budgetSeconds", "fileCap",
              "independentSeconds", "previousEstimate", "marginal", "observedSeconds",
              "runId", "runAttempt", "ageSeconds", "limitMinutes", "ready", "waiting", "blocked",
              "currentMembers", "staleMembers", "attemptAgeSeconds", "runAgeSeconds", "idleSeconds",
              "jobCount", "activeJobs", "completedJobs", "elapsedSeconds"):
        v = data.get(k)
        if type(v) is int and 0 <= v <= 10**15:
            clean[k] = v
    for k in ("members", "selected", "deferred", "prepared", "current", "stale", "readyMembers", "preparingMembers"):
        v = data.get(k)
        if isinstance(v, list):
            clean[k] = [n for n in v[:20] if type(n) is int and 0 < n <= 10**15]
    for k in ("preparing", "mixed", "mergeable", "expired"):
        if k in data and (type(data[k]) is bool or data[k] is None):
            clean[k] = data[k]
    if isinstance(data.get("reasons"), list):
        clean["reasons"] = [v for v in data["reasons"][:20] if isinstance(v, str) and re.fullmatch(r"[A-Z_]{1,60}", v)]
    request_id = data.get("requestId")
    if isinstance(request_id, str) and re.fullmatch(r"fr-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}", request_id):
        clean["requestId"] = request_id
    # File paths are deliberately not copied from PR logs to shared reports.
    return clean


def ci_diagnostics(samples):
    routes, reuse = collections.Counter(), collections.Counter()
    browser = collections.Counter()
    for record in samples:
        for data in record.get("routing", []):
            reason = data.get("reason")
            if isinstance(reason, str) and re.fullmatch(r"[A-Z_]{1,60}", reason):
                routes[reason] += 1
        for data in record.get("reuse", []):
            reason, suite = data.get("reason"), data.get("suite")
            if reason == "RECEIPT_READY":
                continue
            if not isinstance(reason, str) or not re.fullmatch(r"[A-Z_]{1,60}", reason):
                continue
            reuse[reason] += 1
            if isinstance(suite, str) and re.fullmatch(r"browser-(?:mobile|desktop)-chromium-shard-[123]", suite):
                browser[reason] += 1
    # Deliberate fresh-main and explicit full runs are not cache lookup attempts.
    attempts = ("HIT", "NO_EXACT_KEY", "NO_TRUSTED_RECEIPT", "LOOKUP_ERROR")
    return {"sampledRuns": len(samples), "routingReasons": dict(routes), "reuseReasons": dict(reuse),
            "browserReuseReasons": dict(browser), "reuseRate": ratio(reuse["HIT"], sum(reuse[k] for k in attempts)),
            "browserReuseRate": ratio(browser["HIT"], sum(browser[k] for k in attempts))}


def parse_log(log):
    """Only parse known queue notices from the reconcile step, never arbitrary log text."""
    result = {"rejections": [], "fallbacks": [], "actualFallbacks": [], "created": {}, "factoryPending": {},
              "factoryIds": set(), "worker": None, "reconcileStarted": False}
    active = False
    capacity = None
    for line in log.splitlines():
        if "##[group]Run python3 .github/scripts/merge-queue.py" in line:
            active = True
            result["reconcileStarted"] = True
        if not active:
            continue
        if "##[group]Run " in line and "merge-queue.py" not in line:
            break
        match = re.search(r"\bBATCH_SIZE:\s*(\d+)\s*$", line)
        if match:
            capacity = max(1, min(8, int(match[1])))
        if "##[notice]" not in line:
            continue
        message = line.split("##[notice]", 1)[1].strip()
        match = re.fullmatch(r"#(\d+): not batching \((.{1,300})\)", message)
        if match:
            # Error details can contain URLs or arbitrary server content; retain
            # stable reason families, never copy raw logs into reports.
            reason = match[2].lower()
            family = next((name for pattern, name in [
                ("ci", "source-ci"), ("budget", "workload-budget"),
                ("overlap", "overlapping-paths"), ("conflict", "conflict"),
                ("unsupported", "unsupported-paths"), ("behind", "source-behind"),
                ("review", "review"), ("factory", "factory-sync"),
                ("eligible", "source-ineligible"), ("compare", "comparison"),
                ("403", "http-403"), ("422", "http-422")]
                if pattern in reason), "other")
            result["rejections"].append((int(match[1]), family))
        match = re.fullmatch(r"#(\d+): batch fairness fence; ordinary queue gets its turn", message)
        if match:
            result["fallbacks"].append(int(match[1]))
        match = re.fullmatch(r"Batch fallback merged #(\d+)", message)
        if match:
            result["actualFallbacks"].append(int(match[1]))
        match = re.fullmatch(r"Created merge group #(\d+) with (\d+) source PRs", message)
        if match:
            result["created"][int(match[1])] = capacity
        match = re.fullmatch(r"#\d+: queue:stale — Factory publish\.sync (fr-[0-9a-f-]+) pending for (\d+) min", message)
        if match:
            result["factoryPending"][match[1]] = max(int(match[2]) * 60,
                result["factoryPending"].get(match[1], 0))
        for request_id in re.findall(r"(?:Factory publish\.sync |Factory sync request filed )(fr-[0-9a-f-]{36})", message):
            result["factoryIds"].add(request_id)
        if message.startswith("Queue telemetry v1: "):
            try:
                obj = json.loads(message[len("Queue telemetry v1: "):])
                if isinstance(obj, dict):
                    result["worker"] = obj
            except ValueError:
                pass
    scoped = "\n".join(step_lines(log, re.compile(r"python3 \.github/scripts/merge-queue\.py")))
    result["batchDiagnostics"] = [data for data in
        (batch_record(raw) for raw in diagnostic_records(scoped, "##[notice]Queue batch diagnostic v1: "))
        if data]
    worker = result["worker"]
    if worker and type(worker.get("batchSize")) is int:
        result["created"] = {n: worker["batchSize"] for n in result["created"]}
    return result


def api_family_totals(workers):
    families = collections.Counter()
    allowed = {"merge", "update_branch", "reviews", "pr_files", "pr_detail", "pr_listing",
               "workflow_runs", "actions_other", "comparison", "refs", "git_objects", "contents",
               "required_checks", "label_writes", "issues", "graphql", "other"}
    for worker in workers:
        data = worker.get("apiFamilies")
        if not isinstance(data, dict):
            continue
        for key, count in data.items():
            method, _, family = key.partition(":")
            if method in {"GET", "POST", "PUT", "PATCH", "DELETE"} and family in allowed and type(count) is int and 0 <= count <= 10**9:
                families[key] += count
    return dict(sorted(families.items()))



def worker_timing_totals(workers, field):
    """Only retain known bounded numeric counters; old logs remain unmeasured."""
    allowed_phases = {"recovery_cleanup", "policy_reload", "batch_reconcile", "poll_wait",
                      "ordinary_sweep", "speculative_sync", "reserved_head_poll"}
    allowed_families = {"merge", "update_branch", "reviews", "pr_files", "pr_detail", "pr_listing",
                        "workflow_runs", "actions_other", "comparison", "refs", "git_objects", "contents",
                        "required_checks", "label_writes", "issues", "graphql", "other"}
    totals = {}
    samples = 0
    for worker in workers:
        data = worker.get(field)
        if field == "gitTimings" and isinstance(data, dict):
            data = data.get("operations")
        if not isinstance(data, dict):
            continue
        samples += 1
        for key, row in data.items():
            method, _, family = key.partition(":")
            if field == "apiTimings":
                if method not in {"GET", "POST", "PUT", "PATCH", "DELETE"} or family not in allowed_families:
                    continue
            elif field == "gitTimings":
                if key not in {"compare", "read_blobs", "combined_tree"} and not re.fullmatch(
                        r"command:(?:init|config|fetch|cat-file|rev-parse|ls-tree|diff-tree|merge-base|rev-list|"
                        r"read-tree|hash-object|update-index|write-tree|other)", key):
                    continue
            elif key not in allowed_phases:
                continue
            if not isinstance(row, dict):
                continue
            n, elapsed, maximum = (row.get(k) for k in ("calls", "seconds", "maxSeconds"))
            if type(n) is not int or not 1 <= n <= 10**9:
                continue
            if any(type(x) not in (int, float) or not 0 <= x <= 10**9 for x in (elapsed, maximum)):
                continue
            if maximum > elapsed:
                continue
            outcomes = row.get("outcomes")
            if field in {"apiTimings", "gitTimings"}:
                allowed_outcome = (r"success|failure" if field == "gitTimings" else
                                   r"success|transport_error|response_error|http_(?:[1-5]\d\d|other)")
                if not isinstance(outcomes, dict) or any(
                        not re.fullmatch(allowed_outcome, k)
                        or type(v) is not int or not 0 <= v <= n for k, v in outcomes.items()):
                    continue
                if sum(outcomes.values()) != n:
                    continue
            total = totals.setdefault(key, {"calls": 0, "seconds": 0.0, "maxSeconds": 0.0,
                                            "outcomes": collections.Counter()})
            total["calls"] += n
            total["seconds"] += elapsed
            total["maxSeconds"] = max(total["maxSeconds"], maximum)
            if field in {"apiTimings", "gitTimings"}:
                total["outcomes"].update(outcomes)
    for row in totals.values():
        row["meanSeconds"] = round(row["seconds"] / row["calls"], 3)
        row["seconds"] = round(row["seconds"], 3)
        row["outcomes"] = dict(sorted(row["outcomes"].items()))
    return {"workerSamples": samples, "families": dict(sorted(totals.items()))}


def summarize(prs, timelines, runs, logs, start, end, snapshot=False,
              verified_groups=None, factory_records=None, worker_jobs=None):
    """Project successful source integrations once, independently of Actions attempts."""
    by_number = {p["number"]: p for p in prs}
    groups, invalid, failed, integrated = [], [], [], {}
    verified_groups = verified_groups or set()
    factory_records = factory_records or {}
    worker_jobs = worker_jobs or {}
    group_source_numbers = set()
    verified_source_numbers = set()
    merged = [p for p in by_number.values() if instant(p.get("merged_at"))
              and start <= instant(p["merged_at"]) < end]
    # Attribute a source to a verified merged group even across adjacent window boundaries.
    for p in by_number.values():
        if not branch(p).startswith(PREFIX) or not instant(p.get("merged_at")):
            continue
        members = group_members(p)
        group_source_numbers.update(n for n, _ in members or [])
        in_period = start <= instant(p["merged_at"]) < end
        if members is None or p["number"] not in verified_groups:
            if in_period:
                invalid.append(p["number"])
            continue
        verified_source_numbers.update(n for n, _ in members)
        if not in_period:
            continue
        groups.append((p, members))
        for number, head in members:
            integrated.setdefault(number, (p["merged_at"], head, "batch"))
    for p in merged:
        if branch(p).startswith(PREFIX):
            continue
        number = p["number"]
        if number not in integrated and number not in verified_source_numbers:
            kind = "unattributed" if number in group_source_numbers else "direct"
            integrated[number] = (p["merged_at"], (p.get("head") or {}).get("sha"), kind)
    for p in by_number.values():
        closed = instant(p.get("closed_at"))
        if branch(p).startswith(PREFIX) and not p.get("merged_at") and closed and start <= closed < end:
            failed.append(p["number"])
    queued, unknown = {}, []
    for n, (at, head, kind) in integrated.items():
        ready = ready_since(timelines.get(n), instant(at))
        if ready or kind == "batch":
            queued[n] = (at, head, kind, ready)
        elif timelines.get(n) is None:
            unknown.append(n)
    queue_latency = distribution(seconds(ready, at) for at, _, _, ready in queued.values())
    open_queue = [p for p in by_number.values() if p.get("state") == "open" and not p.get("draft")
                  and not branch(p).startswith(PREFIX) and (p.get("base") or {}).get("ref") == "main"
                  and any(l.get("name") == "queue:ready" for l in p.get("labels", []))]
    age = distribution(seconds(ready_since(timelines.get(p["number"]), end), end.isoformat())
                       for p in open_queue) if snapshot else None
    runs = unique_runs(runs)
    in_window = [r for r in runs if attempt_start(r) and start <= attempt_start(r) < end]
    scheduling = distribution(seconds(r.get("created_at"), r.get("run_started_at"))
                              for r in in_window if (r.get("run_attempt") or 1) == 1
                              and r.get("name") in WORKFLOWS)
    def validation(at, head, ref):
        # Latest successful exact-head, exact-branch CI before confirmed merge.
        candidates = [r for r in runs if head and r.get("head_sha") == head and r.get("head_branch") == ref
                      and r.get("name") == "CI" and r.get("conclusion") == "success"
                      and instant(r.get("updated_at")) and instant(r["updated_at"]) <= instant(at)]
        if not candidates:
            return None
        r = max(candidates, key=lambda x: instant(x["updated_at"]))
        return seconds(r.get("run_started_at"), r.get("updated_at"))
    worker_scheduling = distribution(
        seconds(r.get("created_at"), worker_jobs.get((r["id"], r.get("run_attempt") or 1), {}).get("started_at"))
        for r in in_window if r.get("name") == "Flie merge queue" and (r.get("run_attempt") or 1) == 1)
    source_ci = distribution(validation(at, head, branch(by_number.get(n, {})))
                             for n, (at, head, _, _) in queued.items())
    combined_ci = distribution(validation(p["merged_at"], (p.get("head") or {}).get("sha"), branch(p))
                               for p, _ in groups)
    reasons = collections.Counter()
    fallback_candidates, actual_fallbacks, capacities, pending = set(), set(), {}, {}
    workers = []
    batch_events, unique_rejections = collections.Counter(), set()
    abandonment_requests, confirmed_abandonments = set(), set()
    batch_examples = []
    for r in in_window:
        observation = logs.get((r["id"], r.get("run_attempt") or 1))
        if observation is None:
            continue
        reasons.update(reason for _, reason in observation["rejections"])
        for event in observation.get("batchDiagnostics", []):
            kind, reason = event.get("event"), event.get("reason")
            if isinstance(kind, str) and re.fullmatch(r"[a-z_]{1,40}", kind):
                batch_events[kind] += 1
                if len(batch_examples) < 100 and kind != "validation":
                    example = dict(event)
                    if "runId" in example:
                        example["ciRunId"] = example.pop("runId")
                    batch_examples.append(dict(example, runId=r["id"], attempt=r.get("run_attempt") or 1))
            if kind in {"abandon_requested", "abandoned"} and type(event.get("group")) is int:
                if isinstance(reason, str) and re.fullmatch(r"[A-Z0-9_]{1,80}", reason):
                    target = abandonment_requests if kind == "abandon_requested" else confirmed_abandonments
                    target.add((event["group"], reason))
            if (kind == "rejected" and type(event.get("pr")) is int and isinstance(reason, str)
                    and re.fullmatch(r"[A-Z0-9_]{1,60}", reason)):
                unique_rejections.add((event["pr"], str(event.get("head")), str(event.get("base")), reason))
        fallback_candidates.update(observation["fallbacks"])
        actual_fallbacks.update(observation.get("actualFallbacks", []))
        capacities.update(observation["created"])
        for rid, duration in observation["factoryPending"].items():
            pending[rid] = max(pending.get(rid, 0), duration)
        if observation["worker"] is not None:
            workers.append(observation["worker"])
    factory = [record for record in factory_records.values()
               if start <= instant(record["completedAt"]) < end]
    factory_duration = distribution(record["elapsed"] for record in factory)
    sizes = [len(m) for _, m in groups]
    utilized = [(len(m), capacities[p["number"]]) for p, m in groups
                if isinstance(capacities.get(p["number"]), int) and capacities[p["number"]] >= len(m)]
    singles = {n for n, (_, _, kind, _) in queued.items() if kind == "direct"}
    fallback = singles & actual_fallbacks
    inferred_fallback = singles & fallback_candidates
    phases = {"sourceValidation": source_ci, "combinedValidation": combined_ci,
              "actionsScheduling": scheduling, "queueWorkerStartDelay": worker_scheduling,
              "factorySynchronization": factory_duration}
    measured = [(name, d["p50"]) for name, d in phases.items() if d["samples"]]
    dominant = max(measured, key=lambda x: x[1])[0] if measured else None
    hours = (end - start).total_seconds() / 3600
    return {
        "start": start.isoformat(), "end": end.isoformat(), "windowHours": hours,
        "repositoryIntegratedSourcePRs": len(integrated),
        "confirmedQueuedSourcePRs": len(queued), "sourcePRsPerHour": round(len(queued) / hours, 3),
        "unknownQueueMembership": unknown, "successfulIntegrationPRs": len(groups) + len(invalid),
        "successfulMultiMergeBatches": len(groups), "failedOrAbandonedIntegrationPRs": failed,
        "unverifiedMergedGroups": invalid, "actualBatchSize": distribution(sizes),
        "batchUtilization": ratio(sum(a for a, _ in utilized), sum(b for _, b in utilized)),
        "batchUtilizationSamples": len(utilized), "individualQueuedMerges": len(singles),
        "individualMergeShare": ratio(len(singles), len(singles) + len(groups)),
        "confirmedBatchFallbackMerges": len(fallback),
        "confirmedBatchFallbackShareOfSingleMerges": ratio(len(fallback), len(singles)),
        "inferredFairnessFallbackMerges": len(inferred_fallback - fallback),
        "observedFallbackCoverage": len(fallback | inferred_fallback),
        "admissionRejectionObservations": dict(sorted(reasons.items())),
        "batchDiagnosticEvents": dict(sorted(batch_events.items())),
        "batchDiagnosticExamples": batch_examples,
        "groupAbandonmentRequestReasons": dict(collections.Counter(reason for _, reason in abandonment_requests)),
        "groupAbandonmentObservedReasons": dict(collections.Counter(reason for _, reason in confirmed_abandonments)),
        "uniqueBatchRejections": dict(collections.Counter(reason for _, _, _, reason in unique_rejections)),
        "admissionRejectionLogSamples": sum((r["id"], r.get("run_attempt") or 1) in logs for r in in_window),
        "unattributedQueuedMerges": sum(kind == "unattributed" for _, _, kind, _ in queued.values()),
        "queueDepth": len(open_queue) if snapshot else None, "oldestQueuedAgeSeconds": age["max"] if age else None,
        "queueAgeSamples": age["samples"] if age else None, "queueLatencySeconds": queue_latency,
        "actionsSchedulingDelaySeconds": scheduling, "sourceValidationSeconds": source_ci,
        "combinedValidationSeconds": combined_ci, "queueWorkerStartDelaySeconds": worker_scheduling,
        "factoryPendingLowerBoundSeconds": distribution(pending.values()),
        "factorySynchronizationDurationSeconds": factory_duration,
        "factoryQueueWaitSeconds": distribution(record["wait"] for record in factory),
        "factoryExecutionSeconds": distribution(record["execution"] for record in factory),
        "factoryResponsesObserved": len(factory),
        "factorySuccessfulSynchronizations": sum(record["synchronized"] for record in factory),
        "factoryResponseStatuses": dict(collections.Counter(record["status"] or "unknown" for record in factory)),
        "queueWorkerApiCalls": sum(w["apiCalls"] for w in workers) if workers and
            all(type(w.get("apiCalls")) is int for w in workers) else None,
        "queueWorkerRateLimitFailures": sum(w["rateLimitFailures"] for w in workers) if workers and
            all(type(w.get("rateLimitFailures")) is int for w in workers) else None,
        "workerCounterSamples": len(workers),
        "queueWorkerApiFamilySamples": sum(isinstance(w.get("apiFamilies"), dict) for w in workers),
        "queueWorkerApiFamilies": api_family_totals(workers),
        "queueWorkerApiTimings": worker_timing_totals(workers, "apiTimings"),
        "queueWorkerPhaseTimings": worker_timing_totals(workers, "reconcilePhases"),
        "queueWorkerGitTimings": worker_timing_totals(workers, "gitTimings"),
        "speculativeValidationSuccessRate": None, "speculativeValidationInvalidationRate": None,
        "validationCacheReuseRate": None,
        "dominantMeasuredPhase": dominant, "phaseComparison": phases,
        "theoreticalThroughput": None,
        "workflowAttemptsObserved": len(in_window),
        "queueLogAttemptsObserved": sum((r["id"], r.get("run_attempt") or 1) in logs for r in in_window),
    }



def action_timing_sample(runs, lo, hi, load_jobs, limit=24, per_workflow=4):
    """Bounded, round-robin metadata sample; never read job output or environments."""
    grouped = collections.defaultdict(list)
    for run in unique_runs(runs):
        at = attempt_start(run)
        if run.get("status") == "completed" and at and lo <= at < hi:
            grouped[run.get("name") or "(unnamed)"].append(run)
    for rows in grouped.values():
        rows.sort(key=lambda r: (attempt_start(r), r["id"], r.get("run_attempt") or 1), reverse=True)
    chosen = []
    for index in range(per_workflow):
        for name in sorted(grouped):
            if len(chosen) >= limit:
                break
            if index < len(grouped[name]):
                chosen.append(grouped[name][index])
    records, missing = [], []
    for run in chosen:
        attempt = run.get("run_attempt") or 1
        jobs = load_jobs(run["id"], attempt)
        if jobs is None:
            missing.append({"runId": run["id"], "attempt": attempt, "workflow": run.get("name")})
            continue
        rows = []
        seen_jobs = set()
        for job in jobs:
            if job.get("id") in seen_jobs:
                continue
            seen_jobs.add(job.get("id"))
            steps = []
            for step in job.get("steps") or []:
                steps.append({"number": step.get("number"), "name": step.get("name"),
                              "conclusion": step.get("conclusion"),
                              "seconds": seconds(step.get("started_at"), step.get("completed_at"))
                              if step.get("conclusion") != "skipped" else None})
            rows.append({"jobId": job.get("id"), "name": job.get("name"),
                         "conclusion": job.get("conclusion"),
                         "seconds": seconds(job.get("started_at"), job.get("completed_at"))
                         if job.get("conclusion") != "skipped" else None, "steps": steps})
        records.append({"runId": run["id"], "attempt": attempt, "workflow": run.get("name"),
                        "event": run.get("event"), "headSha": run.get("head_sha"),
                        "conclusion": run.get("conclusion"), "jobs": rows})
    buckets = collections.defaultdict(list)
    unknown = collections.Counter()
    for run in records:
        for job in run["jobs"]:
            for kind, name, value, conclusion in [
                    ("job", job["name"], job["seconds"], job["conclusion"])] + [
                    ("step", step["name"], step["seconds"], step["conclusion"]) for step in job["steps"]]:
                key = (run["workflow"] or "(unnamed)", job["name"] or "(unnamed)",
                       kind, name or "(unnamed)")
                if conclusion == "skipped":
                    continue
                if value is None:
                    unknown[key] += 1
                else:
                    buckets[key].append(value)
    aggregates = [{"workflow": key[0], "job": key[1], "kind": key[2], "name": key[3],
                   "totalObservedSeconds": round(sum(buckets[key]), 2),
                   "duration": distribution(buckets[key]), "unknownTimings": unknown[key]}
                  for key in sorted(set(buckets) | set(unknown))]
    aggregates.sort(key=lambda row: (-row["totalObservedSeconds"], row["workflow"], row["job"],
                                     row["kind"], row["name"]))
    return {"schemaVersion": 1, "eligibleObservedAttempts": sum(map(len, grouped.values())),
            "selectedAttempts": len(chosen), "sampledAttempts": len(records),
            "eligibleByWorkflow": {name: len(rows) for name, rows in sorted(grouped.items())},
            "sampledByWorkflow": dict(collections.Counter(r["workflow"] or "(unnamed)" for r in records)),
            "unavailableAttempts": missing, "attempts": records, "aggregates": aggregates}


def action_timing_markdown(current, previous):
    def safe(value):
        # Names are metadata from workflows, not trusted Markdown/HTML.
        return str(value).replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;").replace(
            "|", "&#124;").replace("\r", " ").replace("\n", " ")[:160]

    lines = ["", "### Actions job and step timing (sampled)", "",
             "Elapsed seconds, not billed runner minutes or critical-path attribution. "
             "Skipped steps are excluded; absent or invalid timestamps are unknown.", ""]
    for label, sample in (("Current", current), ("Previous", previous)):
        lines += [f"**{label}:** {sample['sampledAttempts']} sampled / "
                  f"{sample['selectedAttempts']} selected / {sample['eligibleObservedAttempts']} observed completed attempts.",
                  "", "| Workflow | Job | Step | Samples | P50 (s) | P95 (s) | Total (s) |",
                  "| --- | --- | --- | ---: | ---: | ---: | ---: |"]
        steps = [row for row in sample["aggregates"] if row["kind"] == "step"
                 and row["duration"]["samples"]][:15]
        for row in steps:
            d = row["duration"]
            lines.append(f"| {safe(row['workflow'])} | {safe(row['job'])} | {safe(row['name'])} | "
                         f"{d['samples']} | {d['p50']} | {d['p95']} | {row['totalObservedSeconds']} |")
        lines.append("")
    return lines


class Collector:
    def __init__(self, api):
        self.api = api
        self.gaps = []
        self.calls = 0
        self.deadline = time.monotonic() + 14 * 60
        self.rate_limited = False
        self.timing_job_cache = {}

    def get(self, path):
        if self.rate_limited or time.monotonic() >= self.deadline:
            raise OSError("collector deadline or rate limit")
        self.calls += 1
        try:
            return self.api(path)
        except urllib.error.HTTPError as error:
            if error.code == 429 or (error.code == 403 and error.headers and
                    (error.headers.get("X-RateLimit-Remaining") == "0" or error.headers.get("Retry-After"))):
                self.rate_limited = True
                self.gaps.append("collector-rate-limit")
            raise

    def pages(self, path, key=None, stop=None):
        rows = []
        sep = "&" if "?" in path else "?"
        for page in range(1, PAGE_LIMIT + 1):
            try:
                response = self.get(f"{path}{sep}per_page=100&page={page}")
                batch = response[key] if key else response
                rows.extend(batch)
                if len(batch) < 100 or (stop and batch and stop(batch[-1])):
                    if key == "jobs" and "/attempts/" in path:
                        self.timing_job_cache[path] = rows
                    return rows, True
            except (OSError, ValueError, KeyError, TypeError):
                self.gaps.append(path.split("?")[0])
                return rows, False
        self.gaps.append(path.split("?")[0] + ":page-limit")
        return rows, False

    def file_bytes(self, path, ref):
        item = self.get("/contents/" + path + "?ref=" + urllib.parse.quote(ref, safe=""))
        if item.get("encoding") != "base64" or item.get("type") != "file":
            raise ValueError("not a stored Factory file")
        return base64.b64decode(item["content"])

    def collect(self, now, cancellation_summary):
        start = now - dt.timedelta(hours=24)
        before = start - dt.timedelta(hours=24)
        closed, closed_complete = self.pages("/pulls?state=closed&base=main&sort=updated&direction=desc",
            stop=lambda p: instant(p.get("updated_at")) is not None and instant(p["updated_at"]) < before)
        opened, open_complete = self.pages("/pulls?state=open&base=main")
        prs = {p["number"]: p for p in closed + opened}
        # Only relevant PRs need timeline reads; preserve current open membership first.
        relevant = {p["number"] for p in opened if any(l.get("name") == "queue:ready" for l in p.get("labels", []))}
        for p in closed:
            merged = instant(p.get("merged_at"))
            if merged and before <= merged < now:
                if branch(p).startswith(PREFIX):
                    relevant.update(n for n, _ in group_members(p) or [])
                else:
                    relevant.add(p["number"])
        ordered = sorted(relevant, key=lambda n: (prs.get(n, {}).get("state") != "open", -n))
        timelines = {}
        for n in ordered[:TIMELINE_LIMIT]:
            rows, complete = self.pages(f"/issues/{n}/timeline")
            if complete:
                timelines[n] = rows
            if n not in prs:
                try:
                    prs[n] = self.get(f"/pulls/{n}")
                except (OSError, ValueError, KeyError):
                    self.gaps.append(f"/pulls/{n}")
        if len(ordered) > TIMELINE_LIMIT:
            self.gaps.append("timeline-limit")
        verified = set()
        for pr in prs.values():
            if not group_members(pr) or not instant(pr.get("merged_at")) or not pr.get("merge_commit_sha"):
                continue
            try:
                head = self.get("/git/commits/" + pr["head"]["sha"])
                merge = self.get("/git/commits/" + pr["merge_commit_sha"])
                if verified_group(pr, head, merge):
                    verified.add(pr["number"])
                else:
                    self.gaps.append("group-ancestry-mismatch")
            except (OSError, ValueError, KeyError, TypeError):
                self.gaps.append("group-ancestry-unavailable")
        runs = []
        for lo, hi in [(before - dt.timedelta(hours=6), before), (before, start), (start, now)]:
            # The extra preceding window covers CI starting before a merge window.
            query = urllib.parse.urlencode({"created": lo.strftime("%Y-%m-%dT%H:%M:%SZ") + ".." +
                                            hi.strftime("%Y-%m-%dT%H:%M:%SZ")})
            rows, _ = self.pages("/actions/runs?" + query, "workflow_runs")
            runs.extend(rows)
        # Independently retrieve worker runs so heavy CI traffic cannot crowd them out.
        query = urllib.parse.urlencode({"created": before.strftime("%Y-%m-%dT%H:%M:%SZ") + ".." +
                                        now.strftime("%Y-%m-%dT%H:%M:%SZ")})
        worker_runs, _ = self.pages("/actions/workflows/merge-queue.yml/runs?" + query, "workflow_runs")
        runs = unique_runs(runs + worker_runs)
        earlier = [(r, attempt) for r in runs if r.get("name") in WORKFLOWS
                   for attempt in range(1, r.get("run_attempt") or 1)]
        if len(earlier) > EARLIER_ATTEMPT_LIMIT:
            self.gaps.append("earlier-attempt-sample-limit")
        for r, attempt in earlier[:EARLIER_ATTEMPT_LIMIT]:
            try:
                row = self.get(f"/actions/runs/{r['id']}/attempts/{attempt}")
                if row.get("id") != r["id"] or row.get("run_attempt") != attempt:
                    raise ValueError("attempt identity mismatch")
                runs.append(row)
            except (OSError, ValueError, KeyError, TypeError):
                self.gaps.append("earlier-attempt-unavailable")
        runs = unique_runs(runs)
        logs, worker_jobs, cancelled_jobs = {}, {}, {}
        # Balance both windows; only completed attempts with retrievable jobs/logs.
        for lo, hi in [(before, start), (start, now)]:
            candidates = sorted((r for r in runs if r.get("name") == "Flie merge queue"
                                 and r.get("status") == "completed" and attempt_start(r)
                                 and lo <= attempt_start(r) < hi), key=attempt_start, reverse=True)
            if len(candidates) > LOG_LIMIT:
                self.gaps.append("worker-log-sample-limit")
            for r in candidates[:LOG_LIMIT]:
                attempt = r.get("run_attempt") or 1
                jobs, complete = self.pages(f"/actions/runs/{r['id']}/attempts/{attempt}/jobs", "jobs")
                if not complete:
                    continue
                job = next((j for j in jobs if j.get("name") == "reconcile"), None)
                if not job:
                    continue
                worker_jobs[(r["id"], attempt)] = job
                if r.get("conclusion") == "cancelled":
                    cancelled_jobs[(r["id"], attempt)] = jobs
                if self.rate_limited or time.monotonic() >= self.deadline:
                    self.gaps.append("worker-log-budget-exhausted")
                    break
                try:
                    # gh handles the signed log redirect; never print raw logs.
                    self.calls += 1
                    result = subprocess.run(["gh", "api", f"repos/{os.environ['GITHUB_REPOSITORY']}/actions/jobs/{job['id']}/logs"],
                                            capture_output=True, timeout=30, check=True)
                    if len(result.stdout) > 8 * 1024 * 1024:
                        raise ValueError("log too large")
                    parsed = parse_log(result.stdout.decode("utf-8", errors="replace"))
                    if parsed["reconcileStarted"]:
                        logs[(r["id"], attempt)] = parsed
                    else:
                        self.gaps.append("reconcile-step-not-observed")
                except (OSError, ValueError, subprocess.SubprocessError):
                    self.gaps.append("worker-log-unavailable")
        # Reuse the established cancellation projection for both windows.
        cancellation_reports = []
        for lo, hi in [(before, start), (start, now)]:
            cohort = [r for r in runs if attempt_start(r) and lo <= attempt_start(r) < hi]
            cancelled = sorted((r for r in cohort if r.get("name") in WORKFLOWS
                                and r.get("conclusion") == "cancelled"),
                               key=lambda r: (r.get("name") not in {"CI", "LR7 legal quality pipeline"},
                                              -attempt_start(r).timestamp()))
            for r in cancelled[:CANCELLED_JOB_LIMIT]:
                key = (r["id"], r.get("run_attempt") or 1)
                if key not in cancelled_jobs:
                    jobs, complete = self.pages(f"/actions/runs/{key[0]}/attempts/{key[1]}/jobs", "jobs")
                    if complete:
                        cancelled_jobs[key] = jobs
            cancellation_reports.append(cancellation_summary(cohort, cancelled_jobs))
        ids = sorted({rid for observation in logs.values() for rid in observation["factoryIds"]})
        if len(ids) > FACTORY_LIMIT:
            self.gaps.append("factory-request-sample-limit")
        factory_records = {}
        for rid in ids[:FACTORY_LIMIT]:
            try:
                raw = self.file_bytes("factory-requests/" + rid + ".json", "legal-factory/requests/flie-merge-queue")
                response = self.file_bytes("responses/" + rid + ".json", "legal-factory/responses")
                record = factory_record(raw, response, rid)
                if record is None:
                    self.gaps.append("factory-response-binding-invalid")
                else:
                    factory_records[rid] = record
            except (OSError, ValueError, KeyError, TypeError):
                self.gaps.append("factory-response-or-request-unavailable")
        current = summarize(list(prs.values()), timelines, runs, logs, start, now, True,
                            verified, factory_records, worker_jobs)
        previous = summarize(list(prs.values()), timelines, runs, logs, before, start, False,
                             verified, factory_records, worker_jobs)
        current["cancellations"] = cancellation_reports[1]
        previous["cancellations"] = cancellation_reports[0]
        # Bound diagnostics to six completed CI attempts per window.
        for window, lo, hi in [(current, start, now), (previous, before, start)]:
            ci_runs = sorted((r for r in runs if r.get("name") == "CI" and r.get("status") == "completed"
                              and attempt_start(r) and lo <= attempt_start(r) < hi),
                             key=attempt_start, reverse=True)
            samples = []
            if len(ci_runs) > 6:
                self.gaps.append("ci-diagnostic-sample-limit")
            for run in ci_runs[:6]:
                attempt = run.get("run_attempt") or 1
                jobs, complete = self.pages(f"/actions/runs/{run['id']}/attempts/{attempt}/jobs", "jobs")
                if not complete:
                    continue
                sample = {"runId": run["id"], "attempt": attempt, "headBranch": run.get("head_branch"),
                          "headSha": run.get("head_sha"), "routing": [], "reuse": []}
                for job in jobs:
                    name = job.get("name", "")
                    if job.get("conclusion") == "skipped" or not (name == "Classify changes and check documentation"
                            or name.startswith("Browser tests (") or name in ("Angular unit tests", "Legal knowledge index")):
                        continue
                    if self.rate_limited or time.monotonic() >= self.deadline:
                        self.gaps.append("ci-diagnostic-budget-exhausted")
                        break
                    try:
                        self.calls += 1
                        result = subprocess.run(["gh", "api", f"repos/{os.environ['GITHUB_REPOSITORY']}/actions/jobs/{job['id']}/logs"],
                                                capture_output=True, timeout=30, check=True)
                        if len(result.stdout) > 8 * 1024 * 1024:
                            raise ValueError("log too large")
                        log = result.stdout.decode("utf-8", errors="replace")
                        routing, reuse = production_ci_records(log, name)
                        sample["routing"].extend(routing)
                        sample["reuse"].extend(reuse)
                    except (OSError, ValueError, subprocess.SubprocessError):
                        self.gaps.append("ci-diagnostic-log-unavailable")
                if sample["routing"] or sample["reuse"]:
                    samples.append(sample)
            window["ciDiagnostics"] = ci_diagnostics(samples)
            # Keep bounded identifiers, reason codes and component hashes for investigation.
            # Compare only observed component fingerprints, not presumed equivalent trees.
            window["ciDiagnosticSamples"] = samples
            window["validationCacheReuseRate"] = window["ciDiagnostics"]["reuseRate"]
        # Reuse completed job metadata already fetched by the collector. Limit additional
        # requests to a single page per selected attempt; incomplete pages are not measured.
        def load_timing_jobs(run_id, attempt):
            path = f"/actions/runs/{run_id}/attempts/{attempt}/jobs"
            if path in self.timing_job_cache:
                return self.timing_job_cache[path]
            try:
                response = self.get(path + "?per_page=100&page=1")
                jobs = response["jobs"]
                if not isinstance(jobs, list) or response.get("total_count", 101) != len(jobs):
                    self.gaps.append("action-timing-job-page-incomplete")
                    return None
                return jobs
            except (OSError, ValueError, KeyError, TypeError):
                self.gaps.append("action-timing-job-metadata-unavailable")
                return None

        for window, lo, hi in [(current, start, now), (previous, before, start)]:
            window["actionTiming"] = action_timing_sample(runs, lo, hi, load_timing_jobs)
        return {"schemaVersion": 1, "units": "seconds unless otherwise stated",
                "current": current, "previous": previous,
                "coverage": {"closedPRInventoryComplete": closed_complete, "openPRInventoryComplete": open_complete,
                             "timelinesComplete": len(timelines), "timelinesRequested": len(relevant),
                             "gaps": dict(collections.Counter(self.gaps)), "collectorApiCalls": self.calls,
                             "factoryRequestIdsObserved": len(ids), "factoryResponsesVerified": len(factory_records),
                             "runAttempts": "latest and bounded sample of earlier attempt records; unobserved reruns excluded"},
                "configuredCapacity": {"currentBatchSize": max(1, min(8, int(os.environ.get("METRICS_BATCH_SIZE", "4"))))
                                       if os.environ.get("METRICS_BATCH_SIZE", "4").isdigit() else 1,
                                       "historicalCapacity": "only when evidenced by the worker log"},
                "limitations": [
                    "Throughput is confirmed queue membership or verified merged integration manifest; missing histories undercount.",
                    "PR merge time is authoritative; batch attribution also verifies same-repository bot identity and exact Git ancestry. Failed groups and duplicate workflow attempts do not create throughput.",
                    "Admission counts are observations (including repeated polls), not unique rejected PRs.",
                    "Confirmed batch fallback uses post-success worker notices; older fairness-fence notices are a distinct inferred subset. Ordinary single merges are reported separately.",
                    "Validation duration uses successful exact-head CI run start to last update, a wall-clock proxy; not runner minutes.",
                    "Scheduling excludes reruns because their original creation timestamp is not their attempt enqueue time.",
                    "Factory duration uses digest-bound stored request creation and response completion; pending age remains a lower bound. Only observed request IDs are sampled.",
                    "Missing worker counters, speculation and validation-cache data remain unknown; immutable API cache is not validation reuse.",
                    "Dominant measured phase is the largest observed median, not a causal critical-path attribution.",
                    "Current queue depth is a snapshot; prior queue depth is unknown.",
                    "Cancellation minutes measure elapsed job time on cancelled attempts; they are not billed minutes or proof of useless work. Supersession is inferred."
                ]}


def markdown(report):
    lines = ["## Merge queue performance", "", "Two adjacent 24-hour UTC windows. Unknown = not measured.", "",
             "| Metric | Current | Previous |", "| --- | ---: | ---: |"]
    a, b = report["current"], report["previous"]
    def fmt(x):
        return "unknown" if x is None else str(x)
    for title, field in [
        ("Confirmed source PRs", "confirmedQueuedSourcePRs"), ("Source PRs/hour", "sourcePRsPerHour"),
        ("All repository integrated source PRs", "repositoryIntegratedSourcePRs"),
        ("Successful integration PRs", "successfulIntegrationPRs"),
        ("Successful multi-merge batches", "successfulMultiMergeBatches"),
        ("Batch utilization (fraction)", "batchUtilization"), ("Batch utilization samples", "batchUtilizationSamples"),
        ("Individual queue merges", "individualQueuedMerges"), ("Individual merge share", "individualMergeShare"),
        ("Confirmed batch fallback merges", "confirmedBatchFallbackMerges"),
        ("Confirmed fallback share of singles", "confirmedBatchFallbackShareOfSingleMerges"),
        ("Inferred historical fairness fallbacks", "inferredFairnessFallbackMerges"), ("Queue depth", "queueDepth"),
        ("Oldest queued age (s)", "oldestQueuedAgeSeconds"), ("Queue worker API calls (sampled)", "queueWorkerApiCalls"),
        ("Rate-limit failures (sampled)", "queueWorkerRateLimitFailures"),
        ("Completed Factory responses", "factoryResponsesObserved"),
        ("Successful Factory synchronizations", "factorySuccessfulSynchronizations"),
        ("Speculative validation success rate", "speculativeValidationSuccessRate"),
        ("Speculative validation invalidation rate", "speculativeValidationInvalidationRate"),
        ("Validation cache reuse rate", "validationCacheReuseRate"),
        ("Dominant measured phase", "dominantMeasuredPhase")]:
        lines.append(f"| {title} | {fmt(a[field])} | {fmt(b[field])} |")
    for title, field in [("Batch size", "actualBatchSize"), ("Queue latency (s)", "queueLatencySeconds"),
                         ("Actions scheduling (s)", "actionsSchedulingDelaySeconds"),
                         ("Source CI (s)", "sourceValidationSeconds"), ("Combined CI (s)", "combinedValidationSeconds"),
                         ("Queue worker start delay (s)", "queueWorkerStartDelaySeconds"),
                         ("Factory synchronization (s)", "factorySynchronizationDurationSeconds"),
                         ("Factory wait (s)", "factoryQueueWaitSeconds"),
                         ("Factory execution (s)", "factoryExecutionSeconds"),
                         ("Factory pending lower bound (s)", "factoryPendingLowerBoundSeconds")]:
        for stat in ("samples", "mean", "p50", "p95", "max"):
            lines.append(f"| {title} {stat} | {fmt(a[field][stat])} | {fmt(b[field][stat])} |")
    for title, field in [("Cancelled attempts", "cancelled"), ("Measured cancelled job minutes", "measuredCancelledRunJobMinutes"),
                         ("Unsampled cancelled attempts", "unsampledCancelledRuns"),
                         ("Likely superseded cancelled job minutes", "likelySupersededCancelledRunJobMinutes")]:
        def value(window):
            x = window["cancellations"][field]
            return len(x) if isinstance(x, list) else x
        lines.append(f"| {title} | {fmt(value(a))} | {fmt(value(b))} |")
    for field, title in (("queueWorkerApiTimings", "Queue API attempt timing"),
                         ("queueWorkerPhaseTimings", "Reconciliation phase timing"),
                         ("queueWorkerGitTimings", "Local Git operation timing")):
        lines += ["", "### " + title, "", "Sampled worker summaries only; unknown is not zero. "
                  "API and Git time overlap reconciliation phase time; Git commands also nest within high-level Git operations. Do not add them together.", "",
                  "| Window | Family / phase | Calls | Total (s) | Mean (s) | Max (s) | Non-success attempts |",
                  "| --- | --- | ---: | ---: | ---: | ---: | ---: |"]
        for label, window in (("Current", a), ("Previous", b)):
            sample = window.get(field, {})
            for name, row in sorted(sample.get("families", {}).items(), key=lambda item: (-item[1]["seconds"], item[0])):
                failures = row["calls"] - row["outcomes"].get("success", 0) if field in {"queueWorkerApiTimings", "queueWorkerGitTimings"} else "—"
                lines.append(f"| {label} | {name} | {row['calls']} | {row['seconds']} | "
                             f"{row['meanSeconds']} | {row['maxSeconds']} | {failures} |")
            lines.append(f"| {label}: {sample.get('workerSamples', 0)} worker summaries | — | — | — | — | — | — |")
    lines += ["", "### Admission rejection observations", "", "| Reason | Current | Previous |", "| --- | ---: | ---: |"]
    for reason in sorted(set(a["admissionRejectionObservations"]) | set(b["admissionRejectionObservations"])):
        lines.append(f"| {reason} | {a['admissionRejectionObservations'].get(reason, 0)} | {b['admissionRejectionObservations'].get(reason, 0)} |")
    lines += ["", "### Structured diagnostics (bounded observed samples)", ""]
    for label, window in (("Current", a), ("Previous", b)):
        lines += [f"- {label} unique admission rejections: " + json.dumps(window.get("uniqueBatchRejections", {}), sort_keys=True),
                  f"- {label} batch lifecycle events: " + json.dumps(window.get("batchDiagnosticEvents", {}), sort_keys=True),
                  f"- {label} group abandonment requests: " + json.dumps(window.get("groupAbandonmentRequestReasons", {}), sort_keys=True),
                  f"- {label} group abandonment observations: " + json.dumps(window.get("groupAbandonmentObservedReasons", {}), sort_keys=True),
                  f"- {label} CI routing and reuse: " + json.dumps(window.get("ciDiagnostics", {}), sort_keys=True)]
    if "actionTiming" in a and "actionTiming" in b:
        lines += action_timing_markdown(a["actionTiming"], b["actionTiming"])
    lines += ["", "### Coverage and interpretation", "",
              f"Configured current batch size: {fmt(report['configuredCapacity']['currentBatchSize'])}; theoretical throughput: unknown.",
              "", "Coverage: " + json.dumps(report["coverage"], sort_keys=True), ""]
    lines += ["- " + item for item in report["limitations"]]
    return "\n".join(lines) + "\n"
