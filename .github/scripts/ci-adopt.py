#!/usr/bin/env python3
"""Reuse a merge's already-passed CI verdict on main instead of repeating it.

Every merge to main lands a tree that the merge queue already tested: required CI must succeed on the exact PR
head before the queue merges it. Main push CI then repeats the same application jobs on identical bytes. This step
lets a main push skip the heavy jobs only when all of the following hold, and fails closed (no reuse) otherwise:

- the event is an ordinary, unforced push to main whose checked-out commit is the pushed commit;
- that commit is a two-parent merge whose first parent is the previous main tip and whose tree is byte-for-byte the
  tree of its second parent (the PR head);
- the previous main tip is an ancestor of the PR head, so any earlier PR base was too, and the PR's synthetic merge
  commit (or a dispatched run's checkout) tested exactly that tree;
- a completed, successful run of this same workflow file, from this repository, exists for that exact head SHA,
  triggered by pull_request or by a branch workflow_dispatch (the Factory's publication CI), and in it every job
  this main push would skip concluded success (not skipped).

The jobs that record trusted-main reuse receipts and caches (Angular unit tests, Legal knowledge index) still run on
main. Static checks, backend, operations, demo rehearsals and browser shards are the jobs that may be reused.

Usage (scope job): ci-adopt.py decide  -> writes adopted=true|false and adopted_run to GITHUB_OUTPUT.
Standard library plus the gh CLI (GH_TOKEN, actions: read).
"""
import json
import os
import re
import subprocess
import sys

WORKFLOW = ".github/workflows/ci.yml"
SHA = re.compile(r"[0-9a-f]{40}")
# Check-run names of the jobs a main push may reuse, by CI mode (see the job `if:` conditions in ci.yml).
REUSABLE = {
    "full": ("Static and repository checks", "Backend tests and cost workload",
             "Build, smoke and operational rehearsals", "Demo rehearsal (guide)", "Demo rehearsal (export)"),
    "legal-tooling": ("Static and repository checks",),
}
BROWSER = tuple(f"Browser tests ({project}, shard {shard}/3)"
                for project in ("mobile-chromium", "desktop-chromium") for shard in (1, 2, 3))
AGGREGATE = "Lint, test, build, smoke and browser tests"
ADOPTED_EVENTS = ("pull_request", "workflow_dispatch")


def git(*args):
    return subprocess.check_output(["git", *args], stderr=subprocess.DEVNULL, timeout=60).decode().strip()


def gh(path):
    data = subprocess.check_output(
        ["gh", "api", "--method", "GET", "repos/" + os.environ["GITHUB_REPOSITORY"] + "/" + path],
        stderr=subprocess.DEVNULL, timeout=20)
    return json.loads(data)


def required_jobs(mode, browser_required):
    jobs = list(REUSABLE.get(mode, ()))
    if jobs and browser_required:
        jobs += BROWSER
    return jobs


def merge_identity(event, git=git):
    """Return the PR head SHA whose tested tree is the pushed tree, or (None, reason)."""
    before, after = event.get("before"), event.get("after")
    if event.get("forced") or not all(isinstance(s, str) and SHA.fullmatch(s) for s in (before, after)):
        return None, "PUSH_FORCED_OR_INVALID"
    if before == "0" * 40 or git("rev-parse", "HEAD") != after:
        return None, "PUSH_NEW_OR_HEAD_MISMATCH"
    parents = git("show", "-s", "--format=%P", after).split()
    if len(parents) != 2 or parents[0] != before:
        return None, "NOT_A_MERGE_ONTO_PREVIOUS_MAIN"
    head = parents[1]
    if git("rev-parse", after + "^{tree}") != git("rev-parse", head + "^{tree}"):
        return None, "TREE_DIFFERS_FROM_PR_HEAD"
    try:
        git("merge-base", "--is-ancestor", before, head)
    except subprocess.SubprocessError:
        return None, "PR_HEAD_DID_NOT_CONTAIN_MAIN"
    return head, "VERIFIED_MERGE"


def trusted_run(run, repo, head):
    return (isinstance(run, dict) and run.get("head_sha") == head
            and run.get("path") in (WORKFLOW, WORKFLOW + "@refs/heads/main")
            and run.get("event") in ADOPTED_EVENTS
            and (run.get("event") != "workflow_dispatch" or run.get("head_branch") not in (None, "", "main"))
            and (run.get("head_repository") or {}).get("full_name") == repo
            and (run.get("repository") or {}).get("full_name") == repo
            and run.get("status") == "completed" and run.get("conclusion") == "success"
            and isinstance(run.get("id"), int))


def run_satisfies(jobs, required):
    """Every reusable job and the aggregate must have run and succeeded in the source run."""
    latest = {}
    for job in jobs:
        if isinstance(job, dict) and isinstance(job.get("name"), str):
            # A re-run attempt replaces earlier attempts of the same job.
            if job["name"] not in latest or (job.get("run_attempt") or 0) >= (latest[job["name"]].get("run_attempt") or 0):
                latest[job["name"]] = job
    return all((latest.get(name) or {}).get("conclusion") == "success" for name in (*required, AGGREGATE))


def decide(event, mode, browser_required, repo, git=git, gh=gh):
    required = required_jobs(mode, browser_required)
    if not required:
        return None, "NOTHING_TO_REUSE"
    head, reason = merge_identity(event, git)
    if head is None:
        return None, reason
    runs = gh(f"actions/workflows/ci.yml/runs?head_sha={head}&status=completed&per_page=20").get("workflow_runs")
    if not isinstance(runs, list):
        return None, "RUN_INVENTORY_INVALID"
    for run in sorted((r for r in runs if trusted_run(r, repo, head)), key=lambda r: -r["id"]):
        jobs = gh(f"actions/runs/{run['id']}/jobs?filter=latest&per_page=100").get("jobs")
        if isinstance(jobs, list) and run_satisfies(jobs, required):
            return run["id"], "ADOPTED"
    return None, "NO_PASSING_RUN_FOR_PR_HEAD"


def main():
    if sys.argv[1:] != ["decide"]:
        raise SystemExit(__doc__)
    adopted, reason = None, "NOT_A_MAIN_PUSH"
    if os.environ.get("GITHUB_EVENT_NAME") == "push" and os.environ.get("GITHUB_REF") == "refs/heads/main":
        try:
            with open(os.environ["GITHUB_EVENT_PATH"], encoding="utf-8") as file:
                event = json.load(file)
            adopted, reason = decide(event, os.environ.get("CI_MODE", ""),
                                     os.environ.get("BROWSER_REQUIRED") == "true", os.environ["GITHUB_REPOSITORY"])
        except (OSError, ValueError, KeyError, TypeError, subprocess.SubprocessError) as error:
            adopted, reason = None, "ERROR_" + type(error).__name__
    line = "CI adoption v1: " + json.dumps({"adopted": adopted is not None, "reason": reason,
                                             "sourceRun": adopted}, sort_keys=True)
    print(line, flush=True)
    if os.environ.get("GITHUB_STEP_SUMMARY"):
        with open(os.environ["GITHUB_STEP_SUMMARY"], "a", encoding="utf-8") as summary:
            summary.write("\n" + line + "\n")
    with open(os.environ["GITHUB_OUTPUT"], "a", encoding="utf-8") as output:
        output.write(f"adopted={'true' if adopted else 'false'}\nadopted_run={adopted or ''}\n")


if __name__ == "__main__":
    main()
