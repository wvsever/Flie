#!/usr/bin/env python3
"""Read-only Actions job timing report, aligned to durable Factory health windows.

The cohort is bounded by workflow-run creation, not request publication.
Job creation-to-start measures provider-recorded queue delay, not the entire
request's scheduling time. Allocated runner wall seconds are not CPU usage.
"""
import argparse
import collections
import datetime
import json
import os
import pathlib
import urllib.parse
import urllib.request

WORKFLOW = "legal-factory-requests.yml"
RUN_LIMIT = 12
PAGE_SIZE = 100


def instant(value):
    if not isinstance(value, str):
        return None
    try:
        dt = datetime.datetime.fromisoformat(value.replace("Z", "+00:00"))
        return dt.astimezone(datetime.timezone.utc) if dt.tzinfo is not None else None
    except (ValueError, OverflowError):
        return None


def distribution(values):
    values = sorted(values)
    def quantile(p):
        return round(values[(len(values) * p + 99) // 100 - 1], 3) if values else None
    return {"samples": len(values), "p50": quantile(50), "p95": quantile(95),
            "p99": quantile(99), "max": round(values[-1], 3) if values else None}


def api(path):
    endpoint = os.environ.get("GITHUB_API_URL", "https://api.github.com")
    request = urllib.request.Request(endpoint + path, headers={
        "Authorization": "Bearer " + os.environ["GITHUB_TOKEN"],
        "Accept": "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28"})
    with urllib.request.urlopen(request, timeout=15) as response:
        return json.load(response)


def failure(error):
    # No raw response bodies, credentials or arbitrary remote exception text.
    status = getattr(error, "code", None)
    return {"kind": type(error).__name__, "httpStatus": status if type(status) is int else None}


def seconds(start, end):
    return (end - start).total_seconds()


def summarize(jobs, start, end):
    seen = set()
    grouped = collections.defaultdict(list)
    malformed = 0
    outside = 0
    for job in jobs:
        ident = job.get("id")
        created = instant(job.get("created_at"))
        if type(ident) is not int or created is None or not isinstance(job.get("name"), str):
            malformed += 1
            continue
        if not start < created <= end:
            outside += 1
            continue
        if ident in seen:
            continue
        seen.add(ident)
        grouped[job["name"]].append(job)

    def stats(rows):
        delay, duration, allocated = [], [], []
        censored, unallocated, bad = 0, 0, 0
        for job in rows:
            created = instant(job["created_at"])
            began = instant(job.get("started_at"))
            finished = instant(job.get("completed_at"))
            # Skipped/cancelled jobs with no runner must not create zero delays.
            if job.get("conclusion") == "skipped" or not job.get("runner_id"):
                unallocated += 1
                continue
            if began is None or began > end:
                censored += 1
                continue
            if began < created or (finished is not None and finished < began):
                bad += 1
                continue
            delay.append(seconds(created, began))
            if finished is not None and finished <= end:
                duration.append(seconds(began, finished))
            # Observed allocation through the cutoff, not resource utilization.
            allocated.append(seconds(began, min(finished, end) if finished else end))
        return {"observedJobs": len(rows), "jobsWithoutObservedRunner": unallocated,
                "startAfterCutoffOrMissing": censored, "invalidTimestampJobs": bad,
                "jobCreationToRunnerStartSeconds": distribution(delay),
                "completedJobWallSeconds": distribution(duration),
                "allocatedRunnerWallSecondsThroughCutoff": round(sum(allocated), 3) if allocated else None}

    return {"uniqueJobs": len(seen), "invalidInventoryRows": malformed,
            "jobsOutsideWindow": outside,
            "allJobs": stats([job for rows in grouped.values() for job in rows]),
            "byJobName": {name: stats(rows) for name, rows in sorted(grouped.items())}}


def collect_window(fetch, repository, bounds, limit=RUN_LIMIT):
    start, end = instant(bounds["startExclusive"]), instant(bounds["endInclusive"])
    if start is None or end is None or start >= end:
        raise ValueError("invalid window bounds")
    # API timestamps use whole seconds. Filter exact boundaries again locally.
    query = urllib.parse.urlencode({"created": start.strftime("%Y-%m-%dT%H:%M:%SZ")
                                    + ".." + end.strftime("%Y-%m-%dT%H:%M:%SZ"),
                                    "per_page": PAGE_SIZE})
    root = "/repos/" + repository + "/actions"
    result = {"window": {k: bounds[k] for k in ("startExclusive", "endInclusive")},
              "selection": "MOST_RECENT_BOUNDED_WORKFLOW_RUN_CREATION_COHORT",
              "runLimit": limit, "runInventoryComplete": False, "runInventoryTotal": None,
              "selectedRuns": [], "jobInventoriesIncomplete": [], "apiFailures": []}
    try:
        inventory = fetch(root + "/workflows/" + WORKFLOW + "/runs?" + query)
        raw = inventory["workflow_runs"]
        if not isinstance(raw, list) or type(inventory["total_count"]) is not int:
            raise ValueError("invalid run inventory")
        result["runInventoryTotal"] = inventory["total_count"]
        result["runInventoryComplete"] = len(raw) == inventory["total_count"]
        candidates = {}
        for run in raw:
            created = instant(run.get("created_at"))
            ident = run.get("id")
            if created is None or type(ident) is not int:
                result["runInventoryComplete"] = False
                continue
            if start < created <= end:
                candidates[ident] = (created, run)
        selected = sorted(candidates.values(), key=lambda item: (item[0], item[1]["id"]), reverse=True)[:limit]
    except (OSError, ValueError, KeyError, TypeError, AttributeError) as error:
        result["apiFailures"].append(dict(failure(error), phase="runs"))
        return dict(result, measurement=None, completeCohort=False)

    jobs = []
    for _, run in selected:
        ident = run["id"]
        result["selectedRuns"].append({"runId": ident, "createdAt": run["created_at"],
                                       "event": run.get("event")})
        try:
            inventory = fetch(root + "/runs/" + str(ident) + "/jobs?filter=all&per_page=100")
            rows = inventory["jobs"]
            if not isinstance(rows, list) or type(inventory["total_count"]) is not int:
                raise ValueError("invalid job inventory")
            valid = [row for row in rows if isinstance(row, dict) and row.get("run_id") == ident]
            if len(rows) != inventory["total_count"] or len(rows) != len(valid):
                result["jobInventoriesIncomplete"].append(ident)
            jobs.extend(valid)
        except (OSError, ValueError, KeyError, TypeError, AttributeError) as error:
            result["apiFailures"].append(dict(failure(error), phase="jobs", runId=ident))
            if getattr(error, "code", None) in (401, 403, 429):
                break
    result["observedEligibleRunsOnPage"] = len(candidates)
    result["completeCohort"] = (result["runInventoryComplete"] and len(selected) == len(candidates)
                                and not result["apiFailures"] and not result["jobInventoriesIncomplete"])
    result["measurement"] = summarize(jobs, start, end)
    return result


def build(health, repository, fetch=api):
    current, previous = health["window"], health["previousWindow"]
    begin = instant(current["startExclusive"])
    finish = instant(current["endInclusive"])
    earlier = instant(previous["startExclusive"])
    boundary = instant(previous["endInclusive"])
    if None in (begin, finish, earlier, boundary) or boundary != begin or not earlier < begin < finish:
        raise ValueError("health windows must be adjacent")
    if finish - begin != begin - earlier:
        raise ValueError("health windows must have equal durations")
    return {"schemaVersion": "1.0.0", "sourceHealthSnapshotAt": health.get("snapshotAt"),
            "sourceHealthSchemaVersion": health.get("reportingSchemaVersion"),
            "workflow": WORKFLOW, "readOnly": True,
            "currentWindow": collect_window(fetch, repository, current),
            "previousWindow": collect_window(fetch, repository, previous),
            "actualCpuMemoryUtilization": None,
            "limitations": [
                "Bounded most-recent run cohort; not a random sample or a complete runner inventory.",
                "Job timestamps are from GitHub Actions, grouped by run creation and then job creation in the same window.",
                "Jobs from runs created before the window are excluded; historical run metadata is retrieved now.",
                "All visible attempts are requested; skipped or unallocated jobs do not contribute zero scheduling delays.",
                "Allocated runner wall seconds are observed job time, not CPU/memory utilization or percentage of fleet capacity.",
                "Request publication cohorts in the companion report are distinct; do not add or divide these populations."
            ]}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--health", type=pathlib.Path, required=True)
    args = parser.parse_args()
    report = build(json.loads(args.health.read_bytes()), os.environ["GITHUB_REPOSITORY"])
    print(json.dumps(report, indent=2, sort_keys=True, allow_nan=False))
    if os.environ.get("GITHUB_STEP_SUMMARY"):
        with open(os.environ["GITHUB_STEP_SUMMARY"], "a", encoding="utf-8") as out:
            out.write("\n### Factory Actions runner timing (bounded run cohort)\n\n")
            out.write("| Window | Jobs with delay | P50 seconds | P95 seconds | P99 seconds | Complete cohort |\n"
                      "| --- | ---: | ---: | ---: | ---: | --- |\n")
            for name in ("previousWindow", "currentWindow"):
                row = report[name]
                values = (row["measurement"] or {}).get("allJobs", {}).get("jobCreationToRunnerStartSeconds", {})
                def fmt(key):
                    value = values.get(key)
                    return str(value) if value is not None else "unknown"
                out.write("| " + " | ".join([name, fmt("samples"), fmt("p50"), fmt("p95"),
                                             fmt("p99"), str(row["completeCohort"])]) + " |\n")
            out.write("\nActual CPU and memory utilization: unknown. See the runner telemetry artifact for coverage and limitations.\n")


if __name__ == "__main__":
    main()
