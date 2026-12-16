"""Read-only, bounded Actions cancellation diagnostics. No cancellations or retries are performed."""
import collections
from pathlib import Path
import queue_performance
import datetime as dt
import json
import os
import urllib.request

WORKFLOWS = {"Flie merge queue", "Flie merge queue wake-up", "CI", "LR7 legal quality pipeline"}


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
    runs = queue_performance.unique_runs(runs)
    counts = collections.defaultdict(collections.Counter)
    records = []
    for run in runs:
        if run["name"] not in WORKFLOWS:
            continue
        counts[run["name"]][run.get("conclusion") or run["status"]] += 1
        if run.get("conclusion") != "cancelled":
            continue
        attempt = run.get("run_attempt") or 1
        jobs = jobs_by_run.get((run["id"], attempt), jobs_by_run.get(run["id"]))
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
            if any(j.get("conclusion") != "skipped" and
                   ((j.get("started_at") and not j.get("completed_at")) or
                    (j.get("conclusion") in {"success", "failure", "timed_out"} and not j.get("started_at")))
                   for j in jobs):
                reason, seconds = "JOB_TIMING_INCOMPLETE", None
            elif not started:
                reason = "NO_JOB_STARTED"
            elif successor:
                reason = "SUPERSEDED_HEAD_LIKELY"
            else:
                reason = "CANCELLATION_CAUSE_UNKNOWN"
        records.append({"runId": run["id"], "runAttempt": attempt, "workflow": run["name"], "branch": run.get("head_branch"),
                        "headSha": run.get("head_sha"), "reason": reason, "jobSeconds": seconds})
    return {"counts": {name: dict(values) for name, values in sorted(counts.items())},
            "cancelled": records,
            "measuredCancelledRunJobMinutes": round(sum(r["jobSeconds"] or 0 for r in records) / 60, 2),
            "unsampledCancelledRuns": sum(r["jobSeconds"] is None for r in records),
            "likelySupersededCancelledRunJobMinutes": round(sum(r["jobSeconds"] or 0 for r in records
                if r["reason"] == "SUPERSEDED_HEAD_LIKELY") / 60, 2)}


def main():
    now = dt.datetime.now(dt.timezone.utc)
    performance = queue_performance.Collector(api).collect(now, summarize)
    report = dict(performance["current"]["cancellations"])
    report.update(windowHours=24, sampledRuns=performance["current"]["workflowAttemptsObserved"],
                  truncated=bool(performance["coverage"]["gaps"]), cutoff=performance["current"]["start"],
                  performance=performance)
    output = Path(os.environ.get("METRICS_OUTPUT_DIR", "merge-queue-metrics"))
    output.mkdir(parents=True, exist_ok=True)
    (output / "metrics.json").write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")
    lines = ["## Actions cancellation diagnostics", "",
             f"Sample: {report['sampledRuns']} observed attempts; "
             f"{report['unsampledCancelledRuns']} cancelled attempts lack complete job timings.", "",
             "| Workflow | Cancelled | All observed attempts |", "| --- | ---: | ---: |"]
    for name, counts in report["counts"].items():
        lines.append(f"| {name} | {counts.get('cancelled', 0)} | {sum(counts.values())} |")
    lines += ["", f"Measured job-minutes on cancelled attempts: **{report['measuredCancelledRunJobMinutes']}**. "
              "Elapsed job time is not billed minutes or proof of wasted computation. "
              "Supersession is inferred, not a GitHub-provided cause.", "",
              "| Run / attempt | Reason | Job seconds |", "| --- | --- | ---: |"]
    for row in report["cancelled"]:
        seconds = row["jobSeconds"] if row["jobSeconds"] is not None else "unknown"
        lines.append(f"| {row['runId']} / {row['runAttempt']} | {row['reason']} | {seconds} |")
    markdown = queue_performance.markdown(performance) + "\n" + "\n".join(lines) + "\n"
    (output / "metrics.md").write_text(markdown, encoding="utf-8")
    print(json.dumps(report, indent=2))
    if os.environ.get("GITHUB_STEP_SUMMARY"):
        with open(os.environ["GITHUB_STEP_SUMMARY"], "a", encoding="utf-8") as file:
            file.write(markdown)


if __name__ == "__main__":
    main()
