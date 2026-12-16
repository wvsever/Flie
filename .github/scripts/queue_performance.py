"""Read-only performance projection for the existing cancellation diagnostics.
All timestamps UTC; half-open reporting windows. Missing evidence is never zero.
"""
import collections
import datetime as dt
import hashlib
import json
import math
import os
import re
import subprocess
import urllib.parse
from pathlib import Path

PREFIX = "merge-queue/group/"
MARKER = "Flie merge group v1\n"
SHA = re.compile(r"[0-9a-f]{40}\Z")
PAGE_LIMIT = 10
TIMELINE_LIMIT = 150
LOG_LIMIT = 40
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


def ready_since(events, at):
    """Most recent uninterrupted queue:ready membership, as of the merge/snapshot."""
    if events is None:
        return None
    current = None
    for event in sorted((e for e in events if instant(e.get("created_at"))),
                        key=lambda e: instant(e["created_at"])):
        if instant(event["created_at"]) > at:
            break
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


def parse_log(log):
    """Only parse known queue notices from the reconcile step, never arbitrary log text."""
    result = {"rejections": [], "fallbacks": [], "created": {}, "factoryPending": {},
              "factoryCompleted": {}, "worker": None}
    active = False
    capacity = None
    for line in log.splitlines():
        if "##[group]Run python3 .github/scripts/merge-queue.py" in line:
            active = True
        if not active:
            continue
        if "##[group]Run " in line and "merge-queue.py" not in line:
            break
        match = re.search(r"\bBATCH_SIZE:\s*(\d+)\s*$", line)
        if match:
            capacity = int(match[1])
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
        match = re.fullmatch(r"Created merge group #(\d+) with (\d+) source PRs", message)
        if match:
            result["created"][int(match[1])] = capacity
        match = re.fullmatch(r"#\d+: queue:stale — Factory publish\.sync (fr-[0-9a-f-]+) pending for (\d+) min", message)
        if match:
            result["factoryPending"][match[1]] = max(int(match[2]) * 60,
                result["factoryPending"].get(match[1], 0))
        if message.startswith("Queue telemetry v1: "):
            try:
                obj = json.loads(message[len("Queue telemetry v1: "):])
                if isinstance(obj, dict):
                    result["worker"] = obj
            except ValueError:
                pass
    return result


def summarize(prs, timelines, runs, logs, start, end, snapshot=False):
    """Project successful source integrations once, independently of Actions attempts."""
    by_number = {p["number"]: p for p in prs}
    groups, invalid, failed, integrated = [], [], [], {}
    direct = set()
    merged = [p for p in by_number.values() if instant(p.get("merged_at"))
              and start <= instant(p["merged_at"]) < end]
    for p in merged:
        if not branch(p).startswith(PREFIX):
            continue
        members = group_members(p)
        if members is None:
            invalid.append(p["number"])
            continue
        groups.append((p, members))
        for number, head in members:
            integrated.setdefault(number, (p["merged_at"], head, "batch"))
    for p in merged:
        if branch(p).startswith(PREFIX):
            continue
        number = p["number"]
        if number not in integrated:
            integrated[number] = (p["merged_at"], (p.get("head") or {}).get("sha"), "direct")
            direct.add(number)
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
    in_window = [r for r in runs if instant(r.get("created_at")) and start <= instant(r["created_at"]) < end]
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
    source_ci = distribution(validation(at, head, branch(by_number.get(n, {})))
                             for n, (at, head, _, _) in queued.items())
    combined_ci = distribution(validation(p["merged_at"], (p.get("head") or {}).get("sha"), branch(p))
                               for p, _ in groups)
    reasons = collections.Counter()
    fallback_candidates, capacities, pending = set(), {}, {}
    workers = []
    for r in in_window:
        observation = logs.get((r["id"], r.get("run_attempt") or 1))
        if observation is None:
            continue
        reasons.update(reason for _, reason in observation["rejections"])
        fallback_candidates.update(observation["fallbacks"])
        capacities.update(observation["created"])
        for rid, duration in observation["factoryPending"].items():
            pending[rid] = max(pending.get(rid, 0), duration)
        if observation["worker"] is not None:
            workers.append(observation["worker"])
    sizes = [len(m) for _, m in groups]
    utilized = [(len(m), capacities[p["number"]]) for p, m in groups
                if isinstance(capacities.get(p["number"]), int) and capacities[p["number"]] >= len(m)]
    singles = {n for n, (_, _, kind, _) in queued.items() if kind == "direct"}
    fallback = singles & fallback_candidates
    phases = {"sourceValidation": source_ci, "combinedValidation": combined_ci,
              "actionsScheduling": scheduling}
    measured = [(name, d["p50"]) for name, d in phases.items() if d["samples"]]
    dominant = max(measured, key=lambda x: x[1])[0] if measured else None
    hours = (end - start).total_seconds() / 3600
    return {
        "start": start.isoformat(), "end": end.isoformat(), "windowHours": hours,
        "repositoryIntegratedSourcePRs": len(integrated),
        "confirmedQueuedSourcePRs": len(queued), "sourcePRsPerHour": round(len(queued) / hours, 3),
        "unknownQueueMembership": unknown, "successfulIntegrationPRs": len(groups) + len(invalid),
        "successfulMultiMergeBatches": len(groups), "failedOrAbandonedIntegrationPRs": failed,
        "invalidMergedManifests": invalid, "actualBatchSize": distribution(sizes),
        "batchUtilization": ratio(sum(a for a, _ in utilized), sum(b for _, b in utilized)),
        "batchUtilizationSamples": len(utilized), "individualQueuedMerges": len(singles),
        "individualMergeShare": ratio(len(singles), len(singles) + len(groups)),
        "confirmedFairnessFallbacks": len(fallback), "observedFairnessFallbackShare": ratio(len(fallback), len(singles)),
        "admissionRejectionObservations": dict(sorted(reasons.items())),
        "queueDepth": len(open_queue) if snapshot else None, "oldestQueuedAgeSeconds": age["max"] if age else None,
        "queueAgeSamples": age["samples"] if age else None, "queueLatencySeconds": queue_latency,
        "actionsSchedulingDelaySeconds": scheduling, "sourceValidationSeconds": source_ci,
        "combinedValidationSeconds": combined_ci,
        "factoryPendingLowerBoundSeconds": distribution(pending.values()),
        "factorySynchronizationDurationSeconds": None,
        "queueWorkerApiCalls": sum(w["apiCalls"] for w in workers) if workers and
            all(type(w.get("apiCalls")) is int for w in workers) else None,
        "queueWorkerRateLimitFailures": sum(w["rateLimitFailures"] for w in workers) if workers and
            all(type(w.get("rateLimitFailures")) is int for w in workers) else None,
        "workerCounterSamples": len(workers),
        "speculativeValidationSuccessRate": None, "speculativeValidationInvalidationRate": None,
        "validationCacheReuseRate": None,
        "dominantMeasuredPhase": dominant, "phaseComparison": phases,
        "theoreticalThroughput": None,
        "workflowAttemptsObserved": len(in_window),
        "queueLogAttemptsObserved": sum((r["id"], r.get("run_attempt") or 1) in logs for r in in_window),
    }


class Collector:
    def __init__(self, api):
        self.api = api
        self.gaps = []
        self.calls = 0

    def get(self, path):
        self.calls += 1
        return self.api(path)

    def pages(self, path, key=None, stop=None):
        rows = []
        sep = "&" if "?" in path else "?"
        for page in range(1, PAGE_LIMIT + 1):
            try:
                response = self.get(f"{path}{sep}per_page=100&page={page}")
                batch = response[key] if key else response
                rows.extend(batch)
                if len(batch) < 100 or (stop and batch and stop(batch[-1])):
                    return rows, True
            except (OSError, ValueError, KeyError, TypeError):
                self.gaps.append(path.split("?")[0])
                return rows, False
        self.gaps.append(path.split("?")[0] + ":page-limit")
        return rows, False

    def collect(self, now):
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
        logs = {}
        # Balance both windows; only completed attempts with retrievable jobs/logs.
        for lo, hi in [(before, start), (start, now)]:
            candidates = sorted((r for r in worker_runs if r.get("status") == "completed"
                                 and instant(r.get("created_at")) and lo <= instant(r["created_at"]) < hi),
                                key=lambda r: instant(r["created_at"]), reverse=True)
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
                try:
                    # gh handles the signed log redirect; never print raw logs.
                    self.calls += 1
                    result = subprocess.run(["gh", "api", f"repos/{os.environ['GITHUB_REPOSITORY']}/actions/jobs/{job['id']}/logs"],
                                            capture_output=True, timeout=30, check=True)
                    if len(result.stdout) > 8 * 1024 * 1024:
                        raise ValueError("log too large")
                    logs[(r["id"], attempt)] = parse_log(result.stdout.decode("utf-8", errors="replace"))
                except (OSError, ValueError, subprocess.SubprocessError):
                    self.gaps.append("worker-log-unavailable")
        return {"schemaVersion": 1, "units": "seconds unless otherwise stated",
                "current": summarize(list(prs.values()), timelines, runs, logs, start, now, True),
                "previous": summarize(list(prs.values()), timelines, runs, logs, before, start),
                "coverage": {"closedPRInventoryComplete": closed_complete, "openPRInventoryComplete": open_complete,
                             "timelinesComplete": len(timelines), "timelinesRequested": len(relevant),
                             "gaps": dict(collections.Counter(self.gaps)), "collectorApiCalls": self.calls,
                             "runAttempts": "latest observed attempt per run; earlier reruns may be unavailable"},
                "configuredCapacity": {"currentBatchSize": int(os.environ.get("METRICS_BATCH_SIZE", "4"))
                                       if os.environ.get("METRICS_BATCH_SIZE", "4").isdigit() else None,
                                       "historicalCapacity": "only when evidenced by the worker log"},
                "limitations": [
                    "Throughput is confirmed queue membership or verified merged integration manifest; missing histories undercount.",
                    "PR merge time is authoritative; merge attempts, failed groups and duplicate workflow attempts do not create throughput.",
                    "Admission counts are observations (including repeated polls), not unique rejected PRs.",
                    "Fairness fallback is a conservative observed subset; ordinary single merges are reported separately.",
                    "Validation duration uses successful exact-head CI run start to last update, a wall-clock proxy; not runner minutes.",
                    "Scheduling excludes reruns because their original creation timestamp is not their attempt enqueue time.",
                    "Factory pending age is a lower bound, not completed synchronization duration.",
                    "Missing worker counters, speculation and validation-cache data remain unknown; immutable API cache is not validation reuse.",
                    "Dominant measured phase is the largest observed median, not a causal critical-path attribution.",
                    "Current queue depth is a snapshot; prior queue depth is unknown."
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
        ("Batch utilization (fraction)", "batchUtilization"), ("Individual queue merges", "individualQueuedMerges"),
        ("Observed fairness fallbacks", "confirmedFairnessFallbacks"), ("Queue depth", "queueDepth"),
        ("Oldest queued age (s)", "oldestQueuedAgeSeconds"), ("Queue worker API calls (sampled)", "queueWorkerApiCalls"),
        ("Rate-limit failures (sampled)", "queueWorkerRateLimitFailures"),
        ("Dominant measured phase", "dominantMeasuredPhase")]:
        lines.append(f"| {title} | {fmt(a[field])} | {fmt(b[field])} |")
    for title, field in [("Batch size", "actualBatchSize"), ("Queue latency (s)", "queueLatencySeconds"),
                         ("Actions scheduling (s)", "actionsSchedulingDelaySeconds"),
                         ("Source CI (s)", "sourceValidationSeconds"), ("Combined CI (s)", "combinedValidationSeconds"),
                         ("Factory pending lower bound (s)", "factoryPendingLowerBoundSeconds")]:
        for stat in ("samples", "mean", "p50", "p95", "max"):
            lines.append(f"| {title} {stat} | {fmt(a[field][stat])} | {fmt(b[field][stat])} |")
    lines += ["", "### Admission rejection observations", "", "| Reason | Current | Previous |", "| --- | ---: | ---: |"]
    for reason in sorted(set(a["admissionRejectionObservations"]) | set(b["admissionRejectionObservations"])):
        lines.append(f"| {reason} | {a['admissionRejectionObservations'].get(reason, 0)} | {b['admissionRejectionObservations'].get(reason, 0)} |")
    lines += ["", "### Coverage and interpretation", "",
              f"Configured current batch size: {fmt(report['configuredCapacity']['currentBatchSize'])}; theoretical throughput: unknown.",
              "", "Coverage: " + json.dumps(report["coverage"], sort_keys=True), ""]
    lines += ["- " + item for item in report["limitations"]]
    return "\n".join(lines) + "\n"
