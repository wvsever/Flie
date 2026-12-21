"""Recover missed GitHub issue closures from trusted, explicit COMPLETE registrations.

Run only from trusted main with the ordinary repository workflow token.
No agent request, PR text alone, or PARTIAL registration grants closure authority.
"""
import base64
import datetime
import json
import os
import re

from . import claims, issueclaims

LEDGER_REF = "refs/heads/legal-factory/issue-claims"
SHA = re.compile(r"[0-9a-f]{40}")
MAX_EVENT_PAGES = 20


def valid_sha(value):
    return isinstance(value, str) and SHA.fullmatch(value) is not None


def positive(value):
    return type(value) is int and value > 0


def timestamp(value):
    if not isinstance(value, str):
        raise ValueError("missing timestamp")
    parsed = datetime.datetime.fromisoformat(value.replace("Z", "+00:00"))
    if parsed.tzinfo is None:
        raise ValueError("missing timestamp offset")
    return parsed


def read_ledger(get):
    """Pin the ledger ref once and read its immutable tree/blob, not agent files."""
    try:
        ref = get("git/ref/heads/legal-factory/issue-claims")
    except claims.ConflictError:
        return {}
    obj = ref.get("object", {})
    if ref.get("ref") != LEDGER_REF or obj.get("type") != "commit" or not valid_sha(obj.get("sha")):
        raise ValueError("invalid issue ledger ref")
    commit = get("git/commits/" + obj["sha"])
    tree_sha = commit.get("tree", {}).get("sha")
    if commit.get("sha") != obj["sha"] or not valid_sha(tree_sha):
        raise ValueError("invalid issue ledger commit")
    tree = get("git/trees/" + tree_sha)
    if tree.get("sha") != tree_sha or tree.get("truncated") is not False:
        raise ValueError("incomplete issue ledger tree")
    entries = [e for e in tree["tree"] if e.get("path") == "claims.json"]
    if (len(entries) != 1 or entries[0].get("type") != "blob"
            or entries[0].get("mode") != "100644" or not valid_sha(entries[0].get("sha"))):
        raise ValueError("invalid issue ledger file")
    blob = get("git/blobs/" + entries[0]["sha"])
    if blob.get("sha") != entries[0]["sha"] or blob.get("encoding") != "base64":
        raise ValueError("invalid issue ledger blob")
    raw = base64.b64decode("".join(blob["content"].split()), validate=True)
    if len(raw) != blob.get("size") or len(raw) > 8 * 1024 * 1024:
        raise ValueError("issue ledger size mismatch")
    data = json.loads(raw)
    if not isinstance(data.get("issues", {}), dict) or not isinstance(data.get("issueReceipts", {}), dict):
        raise ValueError("invalid issue ledger")
    return data


def submitted_rows(data):
    """Require the current fenced row to equal a durable accepted submission receipt."""
    receipts = data.get("issueReceipts", {})
    accepted = set()
    for entry in receipts.values():
        if isinstance(entry, dict) and isinstance(entry.get("digest"), str):
            result = entry.get("result")
            if isinstance(result, dict) and isinstance(result.get("claim"), dict):
                accepted.add(json.dumps(result["claim"], sort_keys=True))
    for key, row in data.get("issues", {}).items():
        if not isinstance(row, dict):
            continue
        issue, fence, pr = (row.get(k) for k in ("issue", "fence", "pullRequest"))
        resolution = row.get("resolution")
        if (row.get("state") == "SUBMITTED" and resolution in ("COMPLETE", "PARTIAL")
                and positive(issue) and positive(fence) and positive(pr)
                and key == str(issue) and row.get("closureDirective") == issueclaims.directives(issue)[resolution]
                and row.get("branch") == f"legal-factory/fix/issue-{issue}-{fence}"
                and isinstance(row.get("session"), str) and row["session"]
                and valid_sha(row.get("headSha"))
                and json.dumps(row, sort_keys=True) in accepted):
            yield row


def complete_rows(data):
    return (row for row in submitted_rows(data) if row["resolution"] == "COMPLETE")


def reopened_or_closed_since_merge(get, issue, merged_at):
    """Do not undo an explicit reopen or repeat an already completed closure."""
    for page in range(1, MAX_EVENT_PAGES + 1):
        events = get(f"issues/{issue}/events", {"per_page": 100, "page": page})
        if not isinstance(events, list) or len(events) > 100:
            raise ValueError("incomplete issue event inventory")
        for event in events:
            if event.get("event") in ("closed", "reopened"):
                if timestamp(event.get("created_at")) >= merged_at:
                    return True
        if len(events) < 100:
            return False
    raise ValueError("issue event inventory exceeded limit")


def reconcile_one(row, get, close, repo, enabled=True):
    issue, number = row["issue"], row["pullRequest"]
    info = get(f"issues/{issue}")
    if info.get("number") != issue or "pull_request" in info:
        return "ISSUE_IDENTITY_MISMATCH"
    if info.get("state") == "closed":
        return "ALREADY_CLOSED"
    if info.get("state") != "open":
        return "ISSUE_STATE_UNKNOWN"
    pr = get(f"pulls/{number}")
    if pr.get("number") != number or pr.get("state") != "closed" or pr.get("merged") is not True:
        return "AWAITING_CONFIRMED_MERGE"
    head, base = pr.get("head") or {}, pr.get("base") or {}
    if (head.get("ref") != row["branch"] or head.get("sha") != row["headSha"]
            or (head.get("repo") or {}).get("full_name") != repo
            or base.get("ref") != "main" or (base.get("repo") or {}).get("full_name") != repo):
        return "MERGED_PR_BINDING_CHANGED"
    merged_at = timestamp(pr.get("merged_at"))
    if merged_at < timestamp(row.get("submittedAt")):
        return "MERGE_PREDATES_REGISTRATION"
    try:
        issueclaims.validate_resolution(pr, issue, "COMPLETE", repo)
    except claims.ConflictError:
        return "CLOSURE_DIRECTIVE_CHANGED"
    merge = pr.get("merge_commit_sha")
    if not valid_sha(merge):
        return "MERGE_COMMIT_UNKNOWN"
    ancestry = get(f"compare/{merge}...main", {"per_page": 1})
    if (ancestry.get("status") not in ("ahead", "identical")
            or ancestry.get("behind_by") != 0
            or (ancestry.get("merge_base_commit") or {}).get("sha") != merge):
        return "MERGE_NOT_REACHABLE_FROM_MAIN"
    if reopened_or_closed_since_merge(get, issue, merged_at):
        return "CLOSURE_OR_REOPEN_EVENT_PRESENT"
    # Last live read narrows the race with a concurrent human close/reopen.
    # GitHub has no atomic conditional issue-state PATCH; do not retry an
    # ambiguous write here. A later sweep repeats the event-history check.
    current = get(f"issues/{issue}")
    if current.get("number") != issue or current.get("state") != "open" or "pull_request" in current:
        return "ISSUE_STATE_CHANGED"
    if current.get("updated_at") != info.get("updated_at"):
        return "ISSUE_UPDATED_DURING_RECONCILIATION"
    if not enabled:
        return "WOULD_CLOSE"
    result = close(issue)
    if result.get("number") != issue or result.get("state") != "closed":
        raise ValueError("issue closure response not confirmed")
    return "CLOSED"


def reconcile(data, get, close, repo, enabled=True, report=print):
    failures = 0
    for row in complete_rows(data):
        try:
            outcome = reconcile_one(row, get, close, repo, enabled)
        except (claims.LedgerError, claims.ConflictError, ValueError, TypeError, KeyError) as error:
            # Never include response bodies or tokens in Actions annotations.
            outcome = "RECONCILIATION_DEFERRED:" + type(error).__name__
            failures += 1
        report(f"::notice title=Factory issue closure::#{row['issue']} PR #{row['pullRequest']} fence {row['fence']}: {outcome}")
    return failures


def main():
    repo = os.environ.get("GITHUB_REPOSITORY")
    if repo != "wvsever/Flie" or os.environ.get("GITHUB_REF") != "refs/heads/main":
        raise SystemExit("issue closure requires trusted Flie main")
    enabled = os.environ.get("QUEUE_ENABLED", "").lower() == "true"
    data = read_ledger(issueclaims.github_get)
    return int(bool(reconcile(data, issueclaims.github_get, issueclaims.github_close, repo, enabled)))


if __name__ == "__main__":
    raise SystemExit(main())
