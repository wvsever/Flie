"""Start CI on legal factory publication branches whose head has no usable CI run.

The factory workflow pushes legal-factory/publish/* branches with the workflow token. GitHub holds pull_request runs
triggered by that token for a maintainer's approval (conclusion action_required), so the check the main ruleset
requires never appears on the head. A workflow_dispatch run of ci.yml on the branch is allowed for that token, runs
the same jobs on the branch head and reports the required check there. When the enabled merge queue owns an
eligible ready PR, it alone starts or approves CI after synchronizing that PR to main. Nothing is merged or
approved here.

Standard library only. Reads GITHUB_TOKEN, GITHUB_REPOSITORY and GITHUB_API_URL; --dry-run only prints.
"""
import json
import os
import sys
import urllib.parse
import urllib.request

PREFIX = "legal-factory/publish/"
WORKFLOW = "ci.yml"
HELD = {"action_required"}  # a run waiting for approval does not count as CI on the head


def api(method, path, body=None):
    url = os.environ.get("GITHUB_API_URL", "https://api.github.com") + path
    data = None if body is None else json.dumps(body).encode()
    request = urllib.request.Request(url, data=data, method=method, headers={
        "Authorization": f"Bearer {os.environ['GITHUB_TOKEN']}",
        "Accept": "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28"})
    with urllib.request.urlopen(request, timeout=30) as response:
        raw = response.read()
    return json.loads(raw) if raw else None


def needs_ci(runs):
    """True when no CI run on this head is queued, running or finished other than held for approval."""
    return not any(run.get("conclusion") not in HELD for run in runs)


def candidates(pulls, repository):
    """(branch, head sha) of open publication pull requests from this repository."""
    return [(p["head"]["ref"], p["head"]["sha"]) for p in pulls
            if p["head"]["ref"].startswith(PREFIX)
            and ((p["head"].get("repo") or {}).get("full_name") or "").lower() == repository.lower()]


def queue_owns_ci(pull, enabled):
    """Delegate only open, ready, non-draft, non-blocked main PRs to an enabled queue."""
    names = {label["name"] for label in pull.get("labels", [])}
    return (enabled and pull.get("state") == "open" and not pull.get("draft", True)
            and pull.get("base", {}).get("ref") == "main"
            and "queue:ready" in names and "queue:blocked" not in names)


def main(argv):
    dry = "--dry-run" in argv
    repo = os.environ["GITHUB_REPOSITORY"]
    pulls, page = [], 1
    while True:
        batch = api("GET", f"/repos/{repo}/pulls?state=open&per_page=100&page={page}")
        pulls += batch
        if len(batch) < 100:
            break
        page += 1
    enabled = os.environ.get("QUEUE_ENABLED", "").lower() == "true"
    started = 0
    for branch, sha in candidates([p for p in pulls if not queue_owns_ci(p, enabled)], repo):
        runs = api("GET", f"/repos/{repo}/actions/workflows/{WORKFLOW}/runs?head_sha={sha}&per_page=100")
        if not needs_ci(runs["workflow_runs"]):
            continue
        print(f"{'would start' if dry else 'starting'} CI on {branch} at {sha[:12]}")
        if not dry:
            api("POST", f"/repos/{repo}/actions/workflows/{WORKFLOW}/dispatches", {"ref": branch})
            started += 1
    print(f"CI started on {started} publication branch(es)")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
