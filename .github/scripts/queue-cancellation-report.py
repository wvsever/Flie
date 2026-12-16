"""Read-only, bounded Actions cancellation diagnostics. No cancellations or retries are performed."""
import collections
from pathlib import Path
import queue_performance
import datetime as dt
import json
import os
import urllib.parse
import urllib.request

WORKFLOWS = {"Flie merge queue", "Flie merge queue wake-up", "CI", "LR7 legal quality pipeline"}
LIMIT = 500
JOB_LIMIT = 60


def stamp(value):
    return dt.datetime.fromisoformat(value.replace("Z", "+00:00"))


def api(path):
    root = os.environ.get("GITHUB_API_URL", "https://api.github.com")
    repo = os.environ["GITHUB_REPOSITORY"]
    request = urllib.request.Request(root + "/repos/" + repo + path, headers={
        "Authorization": "Bearer " + os.environ["GH_TOKEN"],
        "Accept": "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
    })
    with urllib.request.urlopen(request, timeout=30) as response:
        return json.load(response)


def summarize(runs, jobs_by_run):
    counts = collections.defaultdict(collections.Counter)
    records = []
    for run in runs:
        if run["name"] not in WORKFLOWS:
            continue
        counts[run["name"]][run.get("conclusion") or run["status"]] += 1
        if run.get("conclusion") != "cancelled":
            continue
        jobs = jobs_by_run.get(run["id"])
        successor = any(other["id"] != run["id"] and other["name"] == run["name"]
                        and other.get("head_branch") == run.get("head_branch")
                        and other.get("head_sha") != run.get("head_sha")
                        and stamp(run["created_at"]) <= stamp(other["created_at"]) <= stamp(run["updated_at"])
                        for other in runs)
        if jobs is None:
            reason, seconds = "JOB_DETAILS_NOT_SAMPLED", None
        else:
            started = [j for j in jobs if j.get("started_at") and j.get("completed_at")
                       and j.get("conclusion") != "skipped"]
            seconds = sum(max(0, (stamp(j["completed_at"]) - stamp(j["started_at"])).total_seconds())
                          for j in started)
            if not jobs:
                reason = "NO_JOB_STARTED"
            elif successor:
                reason = "SUPERSEDED_HEAD_LIKELY"
            else:
                reason = "CANCELLATION_CAUSE_UNKNOWN"
        records.append({"runId": run["id"], "workflow": run["name"], "branch": run.get("head_branch"),
                        "headSha": run.get("head_sha"), "reason": reason, "jobSeconds": seconds})
    return {"counts": {name: dict(values) for name, values in sorted(counts.items())},
            "cancelled": records,
            "measuredCancelledRunJobMinutes": round(sum(r["jobSeconds"] or 0 for r in records) / 60, 2),
            "unsampledCancelledRuns": sum(r["jobSeconds"] is None for r in records)}


def main():
    cutoff = dt.datetime.now(dt.timezone.utc) - dt.timedelta(hours=24)
    query = urllib.parse.urlencode({"created": ">=" + cutoff.strftime("%Y-%m-%dT%H:%M:%SZ"), "per_page": 100})
    runs = []
    truncated = False
    for page in range(1, LIMIT // 100 + 1):
        response = api(f"/actions/runs?{query}&page={page}")
        rows = response["workflow_runs"]
        runs.extend(rows)
        if len(rows) < 100:
            break
        if page == LIMIT // 100:
            truncated = response["total_count"] > len(runs)
    cancelled = [r for r in runs if r["name"] in WORKFLOWS and r.get("conclusion") == "cancelled"]
    # Prefer expensive CI/LR7 runs over pending router cancellations when sampling job detail.
    cancelled.sort(key=lambda r: r["name"] not in {"CI", "LR7 legal quality pipeline"})
    details = {}
    for run in cancelled[:JOB_LIMIT]:
        try:
            response = api(f"/actions/runs/{run['id']}/jobs?filter=latest&per_page=100")
            if response["total_count"] <= len(response["jobs"]):
                details[run["id"]] = response["jobs"]
        except (OSError, ValueError, KeyError) as error:
            print(f"Job detail unavailable for {run['id']}: {error}")
    report = summarize(runs, details)
    report.update(windowHours=24, sampledRuns=len(runs), truncated=truncated, cutoff=cutoff.isoformat())
    performance = queue_performance.Collector(api).collect(cutoff + dt.timedelta(hours=24))
    report['performance'] = performance
    output = Path(os.environ.get('METRICS_OUTPUT_DIR', 'merge-queue-metrics'))
    output.mkdir(parents=True, exist_ok=True)
    (output / 'metrics.json').write_text(json.dumps(report, indent=2) + '\n', encoding='utf-8')
    performance_md = queue_performance.markdown(performance)
    cancellation_md = ('\n## Cancellation diagnostics\n\n' +
        f"Measured cancelled-job minutes: {report['measuredCancelledRunJobMinutes']}; " +
        f"unsampled cancelled runs: {report['unsampledCancelledRuns']}; truncated: {truncated}.\n")
    (output / 'metrics.md').write_text(performance_md + cancellation_md, encoding='utf-8')
    print(json.dumps(report, indent=2))
    if os.environ.get("GITHUB_STEP_SUMMARY"):
        with open(os.environ["GITHUB_STEP_SUMMARY"], "a", encoding="utf-8") as file:
            file.write(performance_md + "\n")
            file.write("## Actions cancellation diagnostics\n\n")
            file.write(f"Sample: {len(runs)} runs, truncated: {truncated}; "
                       f"{report['unsampledCancelledRuns']} cancelled runs lack job details.\n\n")
            file.write("| Workflow | Cancelled | All observed runs |\n| --- | ---: | ---: |\n")
            for name, counts in report["counts"].items():
                file.write(f"| {name} | {counts.get('cancelled', 0)} | {sum(counts.values())} |\n")
            file.write(f"\nMeasured job-minutes on cancelled runs: **{report['measuredCancelledRunJobMinutes']}**. "
                       "Elapsed job time is not billed minutes or proof of wasted computation. "
                       "Supersession is inferred, not a GitHub-provided cause.\n\n")
            file.write("| Run | Reason | Job seconds |\n| --- | --- | ---: |\n")
            for row in report["cancelled"]:
                seconds = row["jobSeconds"] if row["jobSeconds"] is not None else "unknown"
                file.write(f"| {row['runId']} | {row['reason']} | {seconds} |\n")


if __name__ == "__main__":
    main()
