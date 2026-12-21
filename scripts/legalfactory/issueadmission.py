"""Admit exact fenced issue submissions; never automatically restore a withdrawal."""
import collections
import os
import sys

from . import claims, defect_intake, issueclaims, issueclosure

READY = "queue:ready"
BLOCKING = {READY, "queue:blocked"}
MAX_PAGES = 20


def labels(pr):
    entries = pr.get("labels")
    if not isinstance(entries, list) or any(
            not isinstance(entry, dict) or not isinstance(entry.get("name"), str)
            for entry in entries):
        raise ValueError("incomplete PR labels")
    return {entry["name"] for entry in entries}


def binding(pr, row, repo):
    head, base = pr.get("head") or {}, pr.get("base") or {}
    return (pr.get("number") == row["pullRequest"] and pr.get("state") == "open"
            and pr.get("draft") is False
            and head.get("ref") == row["branch"] and head.get("sha") == row["headSha"]
            and (head.get("repo") or {}).get("full_name") == repo
            and base.get("ref") == "main" and (base.get("repo") or {}).get("full_name") == repo)


def previously_queued(get, number):
    # Any historical ready-label event prevents automatic re-admission.
    for page in range(1, MAX_PAGES + 1):
        events = get(f"issues/{number}/events", {"per_page": 100, "page": page})
        if not isinstance(events, list) or len(events) > 100:
            raise ValueError("incomplete PR event inventory")
        for event in events:
            if not isinstance(event, dict) or not isinstance(event.get("event"), str):
                raise ValueError("invalid PR event")
            if event["event"] in ("labeled", "unlabeled"):
                label = event.get("label") or {}
                if not isinstance(label.get("name"), str):
                    raise ValueError("incomplete label event")
                if label["name"] == READY:
                    return True
        if len(events) < 100:
            return False
    raise ValueError("PR event inventory exceeded limit")


def admit_one(row, read_ledger, get, add, repo, enabled=True):
    # Re-read the current ledger rather than authorizing a stale replay.
    if not any(current == row for current in issueclosure.submitted_rows(read_ledger())):
        return "RECEIPT_NOT_CURRENT"
    issue, number = row["issue"], row["pullRequest"]
    pr = get(f"pulls/{number}")
    if not binding(pr, row, repo):
        return "PR_BINDING_CHANGED_OR_NOT_READY"
    current_labels = labels(pr)
    if READY in current_labels:
        return "ALREADY_QUEUED"
    if BLOCKING & current_labels:
        return "BLOCKED"
    info = get(f"issues/{issue}")
    if info.get("number") != issue or info.get("state") != "open" or "pull_request" in info:
        return "ISSUE_NOT_OPEN"
    try:
        issueclaims.validate_resolution(pr, issue, row["resolution"], repo)
    except claims.ConflictError:
        return "RESOLUTION_CHANGED"
    if previously_queued(get, number):
        return "PREVIOUS_QUEUE_ACTIVITY"
    # GitHub has no atomic expected-head label API. Recheck the live PR and
    # history; ordinary queue CI and merge gates remain authoritative.
    latest = get(f"pulls/{number}")
    if (not binding(latest, row, repo) or latest.get("updated_at") != pr.get("updated_at")
            or latest.get("body") != pr.get("body") or latest.get("title") != pr.get("title")
            or BLOCKING & labels(latest)):
        return "PR_CHANGED_DURING_ADMISSION"
    if previously_queued(get, number):
        return "PREVIOUS_QUEUE_ACTIVITY"
    if not enabled:
        return "WOULD_ADMIT"
    result = add(number)
    if READY not in labels({"labels": result}):
        raise ValueError("queue admission not confirmed")
    return "ADMITTED"


def add_ready(number):
    if not issueclosure.positive(number):
        raise ValueError("invalid PR number")
    api = defect_intake.GitHub(os.environ.get("GITHUB_REPOSITORY"), os.environ.get("GH_TOKEN"))
    return api.call(f"/issues/{number}/labels", {"labels": [READY]})


def attempt(row, read_ledger, get, add, repo, enabled=True, report=print):
    try:
        outcome = admit_one(row, read_ledger, get, add, repo, enabled)
    except defect_intake.IntakeError as error:
        # Status alone distinguishes permission/rate-limit/transport failures.
        # Never log the upstream response body, headers, request or credentials.
        # A POST may already have succeeded. Never retry blindly.
        outcome = "DEFERRED:IntakeError"
        if error.http_status is not None:
            outcome += f":HTTP_{error.http_status}"
    except (claims.LedgerError, claims.ConflictError, ValueError, TypeError, KeyError) as error:
        outcome = "DEFERRED:" + type(error).__name__
    report(f"::notice title=Factory issue admission::#{row['issue']} PR #{row['pullRequest']} "
           f"fence {row['fence']}: {outcome}")
    return outcome


def reconcile(read_ledger, get, add, repo, enabled=True, report=print):
    # Avoid a separate API request for every historical completed issue.
    numbers = set()
    for page in range(1, MAX_PAGES + 1):
        prs = get("pulls", {"state": "open", "base": "main", "per_page": 100, "page": page})
        if not isinstance(prs, list) or len(prs) > 100:
            raise ValueError("incomplete open PR inventory")
        for pr in prs:
            if not issueclosure.positive(pr.get("number")):
                raise ValueError("invalid PR inventory")
            numbers.add(pr["number"])
        if len(prs) < 100:
            break
    else:
        raise ValueError("open PR inventory exceeded limit")
    counts = collections.Counter()
    for row in issueclosure.submitted_rows(read_ledger()):
        if row["pullRequest"] in numbers:
            counts[attempt(row, read_ledger, get, add, repo, enabled, report)] += 1
    report("Factory issue admission outcomes: " + ", ".join(
        f"{key}={value}" for key, value in sorted(counts.items())))
    return sum(value for key, value in counts.items() if key.startswith("DEFERRED:"))


def after_submit(row, read_ledger):
    # Hosted serialized executor only. A durable receipt is never rolled
    # back when the side effect fails; trusted main recovery retries it.
    repo = os.environ.get("GITHUB_REPOSITORY")
    if (os.environ.get("GITHUB_ACTIONS") == "true" and repo == "wvsever/Flie"
            and os.environ.get("QUEUE_ENABLED", "").lower() == "true"):
        attempt(row, read_ledger, issueclaims.github_get, add_ready, repo,
                report=lambda message: print(message, file=sys.stderr))


def main():
    repo = os.environ.get("GITHUB_REPOSITORY")
    if repo != "wvsever/Flie" or os.environ.get("GITHUB_REF") != "refs/heads/main":
        raise SystemExit("issue admission requires trusted Flie main")
    enabled = os.environ.get("QUEUE_ENABLED", "").lower() == "true"
    return int(bool(reconcile(lambda: issueclosure.read_ledger(issueclaims.github_get),
                              issueclaims.github_get, add_ready, repo, enabled)))


if __name__ == "__main__":
    raise SystemExit(main())
