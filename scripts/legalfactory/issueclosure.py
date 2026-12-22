"""Recover missed GitHub issue closures from trusted, explicit COMPLETE registrations.

Run only from trusted main with the ordinary repository workflow token.
No agent request, PR text alone, or PARTIAL registration grants closure authority.
"""
import argparse
import base64
import datetime
import importlib.util
import json
import os
from pathlib import Path
import re

from . import claims, issueclaims

LEDGER_REF = "refs/heads/legal-factory/issue-claims"
SHA = re.compile(r"[0-9a-f]{40}")
MAX_EVENT_PAGES = 20
MAX_TARGET_PRS = 8
MAX_SYNC_COMMITS = 8
MAX_SYNC_PATHS = 1000
MAX_SYNC_OVERLAP = 64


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


def merge_parents(commit, expected):
    parents = commit.get("parents")
    if commit.get("sha") != expected or not isinstance(parents, list) or len(parents) != 2:
        return None
    ids = tuple(p.get("sha") for p in parents if isinstance(p, dict))
    if len(ids) != 2 or not all(valid_sha(p) for p in ids) or ids[0] == ids[1]:
        return None
    return ids


def ancestor(get, older, newer):
    if older == newer:
        return True
    result = get(f"compare/{older}...{newer}", {"per_page": 1})
    return (result.get("status") in ("ahead", "identical") and result.get("behind_by") == 0
            and (result.get("merge_base_commit") or {}).get("sha") == older)


def verified_synchronized_head(row, pr, get, replay):
    """Prove a bounded chain of clean GitHub update-branch merges, never a new fix.

    A signed bot identity or descendant relationship alone does not establish
    authorization. Require every exact merge tree to be independently replayed,
    every second parent to precede the actual main merge, and the original
    registered head to terminate the first-parent chain.
    """
    registered, head = row["headSha"], pr["head"]["sha"]
    merge = pr["merge_commit_sha"]
    final = merge_parents(get(f"commits/{merge}"), merge)
    if final is None or final[1] != head:
        return False
    main_before_merge = final[0]
    submitted, merged_at = timestamp(row["submittedAt"]), timestamp(pr["merged_at"])
    chain = []
    seen = set()
    while head != registered:
        if len(chain) >= MAX_SYNC_COMMITS or head in seen or not valid_sha(head):
            return False
        seen.add(head)
        commit = get(f"commits/{head}")
        parents = merge_parents(commit, head)
        detail = commit.get("commit") or {}
        verification = detail.get("verification") or {}
        author, committer = commit.get("author") or {}, commit.get("committer") or {}
        if (parents is None or author.get("login") != "github-actions[bot]"
                or author.get("id") != 41898282 or committer.get("login") != "web-flow"
                or verification.get("verified") is not True or verification.get("reason") != "valid"
                or detail.get("message") != f"Merge branch 'main' into {row['branch']}"):
            return False
        date = timestamp((detail.get("committer") or {}).get("date"))
        if not submitted <= date <= merged_at or not ancestor(get, parents[1], main_before_merge):
            return False
        chain.append((parents[0], parents[1], head))
        head = parents[0]
    return bool(chain) and all(replay(left, right, merged) for left, right, merged in reversed(chain))


def new_sync_store(remote, token):
    # Reuse the queue's isolated, pinned, bounded, checkout-free object reader.
    path = Path(__file__).resolve().parents[2] / ".github/scripts/merge-queue-git.py"
    spec = importlib.util.spec_from_file_location("factory_issue_sync_git", path)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    # GitHub's authenticated object API is independent of the partial-clone
    # promisor transport. Only the trusted production closure store uses it.
    def read_pinned_blob(sha):
        try:
            return issueclaims.github_get("git/blobs/" + sha)
        except (claims.LedgerError, claims.ConflictError) as error:
            raise ValueError("pinned blob read unavailable") from error

    return module.GitStore(remote, token, max_files=MAX_SYNC_PATHS, timeout=20,
                           pinned_blob_reader=read_pinned_blob
                           if remote == "https://github.com/wvsever/Flie.git" else None)


class SyncReplayUnavailable(ValueError):
    """Fixed diagnostic phase; never expose Git stderr, arguments or credentials."""

    def __init__(self, phase):
        self.phase = phase
        super().__init__("synchronized replay unavailable")


def sync_step(phase, operation, *args):
    try:
        return operation(*args)
    except ValueError as error:
        detail = getattr(error, "phase", None)
        if phase == "BLOBS" and detail in ("API_BOUND", "API_READ", "API_IDENTITY", "API_WRITE"):
            phase += ":" + detail
        raise SyncReplayUnavailable(phase) from error


def sync_attribute_blobs(store, commits, paths):
    """Materialize only pinned attributes needed by overlapping text merges.

    A blob-filtered store cannot rely on lazy Git fetching. Attribute lookup
    can read unchanged ancestor/directory .gitattributes blobs even though
    they are absent from both diffs. Walk only relevant directory prefixes,
    in the two input trees and the merge base; refuse unsupported entries.
    """
    prefixes = {()}
    for path in paths:
        parts = path.split("/")[:-1]
        if len(parts) > 32:
            return None
        prefixes.update(tuple(parts[:i]) for i in range(1, len(parts) + 1))
        if len(prefixes) > 1024:
            return None
    seen = {}
    blobs = set()
    for commit in dict.fromkeys(commits):
        trees = {(): store.tree(commit)}
        for prefix in sorted(prefixes, key=lambda p: (len(p), p)):
            if prefix:
                parent = trees.get(prefix[:-1])
                if parent is None:
                    continue
                entry = seen[parent].get(prefix[-1])
                if not entry or entry["type"] != "tree":
                    continue
                trees[prefix] = entry["sha"]
            tree = trees[prefix]
            if tree not in seen:
                if len(seen) >= 1024:
                    return None
                seen[tree] = store.entries(tree)
            attr = seen[tree].get(".gitattributes")
            if attr:
                if (attr["type"] != "blob" or attr["mode"] not in ("100644", "100755")
                        or not valid_sha(attr["sha"])):
                    return None
                blobs.add(attr["sha"])
    return blobs


def replay_clean_sync(store, left, right, merged):
    """Reconstruct the clean merge and compare the entire Git tree identity.

    No branch code is checked out or executed. The existing GitStore suppresses
    hooks, external configuration and replace refs. Fetch only pinned objects;
    a conflict, unsupported shape, missing object or resource limit fails closed.
    """
    sync_step("MERGED_OBJECT", store.ensure, merged)
    a = sync_step("COMPARE", store.compare, right, left)
    b = sync_step("COMPARE", store.compare, left, right)
    if a["merge_base_commit"] != b["merge_base_commit"]:
        return False
    changes = {row["filename"]: row for row in a["files"]}
    other = {row["filename"]: row for row in b["files"]}
    common = changes.keys() & other.keys()
    if len(changes) + len(other) > MAX_SYNC_PATHS or len(common) > MAX_SYNC_OVERLAP:
        return False
    blobs = set()
    for path in common:
        for entry in (changes[path], other[path]):
            for mode, sha in ((entry["old_mode"], entry["old_sha"]), (entry["mode"], entry["sha"])):
                if mode == "000000" and sha == "0" * 40:
                    continue
                if mode not in ("100644", "100755") or not valid_sha(sha):
                    return False
                blobs.add(sha)
    attributes = sync_step("ATTRIBUTES", sync_attribute_blobs, store,
                           (left, right, a["merge_base_commit"]["sha"]), common)
    if attributes is None:
        return False
    sync_step("BLOBS", store.read_blobs, blobs | attributes)
    # Disabling rename heuristics bounds blob reads; any mismatch with GitHub's
    # merge algorithm defers rather than accepting a different tree.
    actual = sync_step("MERGE_TREE", store.run, "-c", "merge.renames=false",
                       "merge-tree", "--write-tree", left, right)
    expected = sync_step("EXPECTED_TREE", store.tree, merged)
    return actual == (expected + "\n").encode("ascii")


def reconcile_one(row, get, close, repo, enabled=True, replay=None):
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
    if (head.get("ref") != row["branch"] or not valid_sha(head.get("sha"))
            or (head.get("repo") or {}).get("full_name") != repo
            or base.get("ref") != "main" or (base.get("repo") or {}).get("full_name") != repo):
        return "MERGED_PR_BINDING_CHANGED"
    changed_head = head["sha"] != row["headSha"]
    if changed_head and replay is None:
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
    if changed_head and not verified_synchronized_head(row, pr, get, replay):
        return "MERGED_PR_BINDING_CHANGED"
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


def reconcile(data, get, close, repo, enabled=True, report=print, replay=None, pull_requests=None):
    """Reconcile all receipts for recovery, or only confirmed merge candidates."""
    targets = None if pull_requests is None else frozenset(pull_requests)
    if targets is not None and (not 1 <= len(targets) <= MAX_TARGET_PRS or
                                not all(positive(number) for number in targets)):
        raise ValueError("invalid targeted issue closure PR inventory")
    failures = 0
    for row in complete_rows(data):
        if targets is not None and row["pullRequest"] not in targets:
            continue
        try:
            outcome = reconcile_one(row, get, close, repo, enabled, replay)
        except (claims.LedgerError, claims.ConflictError, ValueError, TypeError, KeyError) as error:
            # Never include response bodies or tokens in Actions annotations.
            outcome = "RECONCILIATION_DEFERRED:" + type(error).__name__
            if isinstance(error, SyncReplayUnavailable):
                outcome += ":" + error.phase
            failures += 1
        report(f"::notice title=Factory issue closure::#{row['issue']} PR #{row['pullRequest']} fence {row['fence']}: {outcome}")
    return failures


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--pull-request", action="append", type=int,
                        help="restrict closure reconciliation to a recently merged PR (repeatable)")
    args = parser.parse_args(argv)
    if args.pull_request is not None and (len(args.pull_request) > MAX_TARGET_PRS or
                                          not all(positive(number) for number in args.pull_request)):
        parser.error("invalid targeted issue closure PR inventory")
    repo = os.environ.get("GITHUB_REPOSITORY")
    if repo != "wvsever/Flie" or os.environ.get("GITHUB_REF") != "refs/heads/main":
        raise SystemExit("issue closure requires trusted Flie main")
    enabled = os.environ.get("QUEUE_ENABLED", "").lower() == "true"
    data = read_ledger(issueclaims.github_get)
    store = None

    def replay(left, right, merged):
        nonlocal store
        if store is None:
            store = new_sync_store("https://github.com/" + repo + ".git", os.environ.get("GH_TOKEN", ""))
        return replay_clean_sync(store, left, right, merged)

    try:
        return int(bool(reconcile(data, issueclaims.github_get, issueclaims.github_close, repo, enabled,
                                  replay=replay, pull_requests=args.pull_request)))
    finally:
        if store is not None:
            store.close()


if __name__ == "__main__":
    raise SystemExit(main())
