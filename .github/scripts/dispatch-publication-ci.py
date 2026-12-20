"""Start CI on legal factory publication branches whose head has no usable CI run or only recoverable cancellations.

The factory workflow pushes legal-factory/publish/* branches with the workflow token. GitHub holds pull_request runs
triggered by that token for a maintainer's approval (conclusion action_required), so the check the main ruleset
requires never appears on the head. A workflow_dispatch run of ci.yml on the branch is allowed for that token, runs
the same jobs on the branch head and reports the required check there. When the enabled merge queue owns an
eligible ready PR, it alone starts or approves CI after synchronizing that PR to main. Nothing is merged or
approved here.

Standard library only. Reads GITHUB_TOKEN, GITHUB_REPOSITORY and GITHUB_API_URL; --dry-run only prints.
"""
import base64
import datetime
import hashlib
import re
import json
import os
import sys
import urllib.error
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


MAX_DISPATCH_ATTEMPTS = 3
CANCELLATION_GRACE_SECONDS = 120


def needs_ci(runs, now=None):
    """Recover only held or cancelled runs, never retry a semantic CI failure.

    The exact-head workflow inventory is the durable retry budget. Count
    explicit dispatch runs, including cancellations, and wait before
    retrying a cancellation to allow GitHub's run inventory to settle.
    """
    if any(run.get("conclusion") not in HELD | {"cancelled"} for run in runs):
        return False
    if sum(run.get("event") == "workflow_dispatch" for run in runs) >= MAX_DISPATCH_ATTEMPTS:
        return False
    cancelled = [run for run in runs if run.get("conclusion") == "cancelled"]
    if not cancelled:
        return True
    now = now or datetime.datetime.now(datetime.timezone.utc)
    for run in cancelled:
        try:
            updated = datetime.datetime.fromisoformat(run["updated_at"].replace("Z", "+00:00"))
            if (now - updated).total_seconds() < CANCELLATION_GRACE_SECONDS:
                return False
        except (KeyError, ValueError, TypeError, AttributeError):
            return False
    return True


def global_api_blocker(error):
    # Permission, authentication and rate-limit errors may affect all
    # candidates. Do not spend the remaining API budget on them.
    return isinstance(error, urllib.error.HTTPError) and error.code in (401, 403, 429)


def exact_head_runs(repo, sha):
    result = api("GET", f"/repos/{repo}/actions/workflows/{WORKFLOW}/runs?head_sha={sha}&per_page=100")
    runs = result["workflow_runs"]
    # Do not infer absence from an incomplete or mismatched inventory.
    if (result.get("total_count") != len(runs)
            or any(run.get("head_sha") != sha for run in runs)):
        raise ValueError("incomplete or mismatched exact-head CI inventory")
    return runs


def known_legacy_no_dispatch(repo, sha):
    """Recognize the exact old repository event block, not arbitrary YAML.

    A historical publication head can predate workflow_dispatch. Do not edit
    that immutable head or declare its CI successful. Unknown workflow syntax
    still uses normal dispatch/error handling.
    """
    row = api("GET", f"/repos/{repo}/contents/.github/workflows/{WORKFLOW}?ref={sha}")
    if row.get("type") != "file" or row.get("encoding") != "base64":
        raise ValueError("unverified exact-head CI workflow")
    raw = base64.b64decode("".join(row["content"].split()), validate=True)
    blob = hashlib.sha1(f"blob {len(raw)}\0".encode() + raw).hexdigest()
    if row.get("size") != len(raw) or row.get("sha") != blob:
        raise ValueError("incomplete exact-head CI workflow")
    content = raw.decode("utf-8")
    return ("workflow_dispatch" not in content
            and len(re.findall(r"(?m)^on:", content)) == 1
            and bool(re.search(r"(?m)^on:\n  pull_request:\n  push:\n    branches: \[main\]\n\npermissions:", content)))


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
    started = failed = deferred = 0
    attempted = set()
    for pull in pulls:
        if queue_owns_ci(pull, enabled):
            continue
        for branch, sha in candidates([pull], repo):
            key = (branch, sha)
            if key in attempted:
                continue
            attempted.add(key)
            try:
                if not needs_ci(exact_head_runs(repo, sha)):
                    continue
                # A PR can become queued, close or move while the inventory
                # is being read. Recheck ownership and head before dispatch.
                latest = api("GET", f"/repos/{repo}/pulls/{pull['number']}")
                if (latest.get("state") != "open" or queue_owns_ci(latest, enabled)
                        or candidates([latest], repo) != [(branch, sha)]):
                    continue
                if not needs_ci(exact_head_runs(repo, sha)):
                    continue
                if known_legacy_no_dispatch(repo, sha):
                    deferred += 1
                    print(f"{branch}: CI_BLOCKED_LEGACY_WORKFLOW_NO_DISPATCH at {sha}; "
                          "required CI remains pending; independent review and normal queue synchronization required")
                    continue
                print(f"{'would start' if dry else 'starting'} CI on {branch} at {sha[:12]}")
                if not dry:
                    # Dispatch is not idempotent and GitHub accepts a branch
                    # ref, not a head CAS. Never blindly retry an ambiguous POST;
                    # the next scheduled recovery inspects the actual run inventory.
                    api("POST", f"/repos/{repo}/actions/workflows/{WORKFLOW}/dispatches", {"ref": branch})
                    started += 1
            except (OSError, ValueError, KeyError, TypeError) as error:
                failed += 1
                print(f"{branch}: CI dispatch/reconciliation incomplete ({type(error).__name__}); "
                      "recover on a later sweep", file=sys.stderr)
                if global_api_blocker(error):
                    print("Stopping dispatch sweep: repository API access or rate limit", file=sys.stderr)
                    print(f"CI started on {started} publication branch(es); {failed} failure(s); "
                      f"{deferred} legacy workflow blocker(s)")
                    return 1
    print(f"CI started on {started} publication branch(es); {failed} failure(s); "
                      f"{deferred} legacy workflow blocker(s)")
    return int(bool(failed))


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
