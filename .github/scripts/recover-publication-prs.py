#!/usr/bin/env python3
"""Recover missing PRs for exactly bound Factory preparations (opt-in).

Only creates an ordinary unqueued PR; never opens a closed PR, changes refs,
labels, claims or legal results. A bot-created PR still needs owner approval.
"""
import base64
import hashlib
import json
import os
import re
import sys
import urllib.error
import urllib.parse
import urllib.request

PREFIX = "legal-factory/publish/"
RESPONSE_REF = "legal-factory/responses"
RID = re.compile(r"fr-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}")
SHA = re.compile(r"[0-9a-f]{40}")
MAX_CANDIDATES = 20
MAX_CREATIONS = 3
MAX_PR_PAGES = 20


def api(method, path, body=None):
    endpoint = os.environ.get("GITHUB_API_URL", "https://api.github.com")
    request = urllib.request.Request(endpoint + path, method=method,
        data=json.dumps(body).encode() if body is not None else None,
        headers={"Authorization": f"Bearer {os.environ['GITHUB_TOKEN']}",
                 "Accept": "application/vnd.github+json",
                 "X-GitHub-Api-Version": "2022-11-28"})
    with urllib.request.urlopen(request, timeout=30) as response:
        return json.load(response)


def ref_path(repo, branch):
    return f"/repos/{repo}/git/ref/heads/{urllib.parse.quote(branch, safe='/')}"


def tip(repo, branch):
    obj = api("GET", ref_path(repo, branch))["object"]
    if obj["type"] != "commit" or not SHA.fullmatch(obj["sha"]):
        raise ValueError("unverified commit ref")
    return obj["sha"]


def read_blob(repo, ref, path):
    try:
        row = api("GET", f"/repos/{repo}/contents/{path}?ref={ref}")
    except urllib.error.HTTPError as error:
        if error.code == 404:
            return None
        raise
    if row.get("type") != "file" or row.get("encoding") != "base64":
        raise ValueError("unverified checkpoint file")
    raw = base64.b64decode(row["content"], validate=False)
    if len(raw) != row["size"]:
        raise ValueError("truncated checkpoint file")
    return raw


def receipt(repo, ref, rid):
    raw = read_blob(repo, ref, f"responses/{rid}.json")
    return json.loads(raw) if raw is not None else None


def accepted(row, rid, operations):
    return (isinstance(row, dict) and row.get("requestId") == rid
            and row.get("operation") in operations and row.get("status") == "OK"
            and isinstance(row.get("result"), dict))


def legacy_submission_inventory(row, rid, message):
    """Recover the exact inventory from the original immutable marker manifest.

    Older successful preparations lack result.submissionRequestIds. Require the
    complete marker manifest and the independently bound commit trailer to agree.
    Never accept a malformed explicit inventory or infer IDs from a PR body.
    """
    files = row.get("files")
    if not isinstance(files, list) or not 1 <= len(files) <= 10:
        return None
    expected = rid.encode()
    digest = hashlib.sha256(expected).hexdigest()
    marker_ids = []
    for entry in files:
        if not isinstance(entry, dict):
            return None
        path = entry.get("path")
        if not isinstance(path, str) or not path.startswith("publications/"):
            return None
        submission = path[len("publications/"):]
        if (not RID.fullmatch(submission) or type(entry.get("bytes")) is not int
                or entry["bytes"] != len(expected) or entry.get("sha256") != digest):
            return None
        marker_ids.append(submission)
    trailers = [line[len("Submissions: "):] for line in message.splitlines()
                if line.startswith("Submissions: ")]
    if len(trailers) != 1:
        return None
    ordered = trailers[0].split(", ")
    if len(set(marker_ids)) != len(marker_ids) or len(ordered) != len(marker_ids) or set(ordered) != set(marker_ids):
        return None
    return ordered


def verified_preparation(repo, ref, rid, head):
    """Require the original successful prepare and exact commit, not a legacy
    replay or a later synchronized head. The existing CI gates remain mandatory."""
    row = receipt(repo, ref, rid)
    if not accepted(row, rid, {"publish.prepare"}):
        return None
    result = row["result"]
    base = result.get("baseCommit")
    submissions = result.get("submissionRequestIds")
    legacy = "submissionRequestIds" not in result
    checks, steps = result.get("checks"), result.get("steps")
    if (result.get("replayed") is not False or result.get("branch") != PREFIX + rid
            or result.get("commit") != head or not isinstance(base, str) or not SHA.fullmatch(base)
            or not isinstance(checks, list) or not checks or not isinstance(steps, list)
            or any(not isinstance(c, dict) or type(c.get("exitCode")) is not int
                   or c["exitCode"] != 0 for c in checks + steps)):
        return None
    commit = api("GET", f"/repos/{repo}/git/commits/{head}")
    if (commit.get("sha") != head or [p.get("sha") for p in commit.get("parents", [])] != [base]
            or not isinstance(commit.get("message"), str)
            or f"Published by the remote factory executor for request {rid}." not in commit["message"].splitlines()):
        return None
    if legacy:
        submissions = legacy_submission_inventory(row, rid, commit["message"])
    if (not isinstance(submissions, list) or not 1 <= len(submissions) <= 10
            or any(not isinstance(s, str) or not RID.fullmatch(s) for s in submissions)
            or len(set(submissions)) != len(submissions)
            or f"Submissions: {', '.join(submissions)}" not in commit["message"].splitlines()):
        return None
    for submission in submissions:
        if read_blob(repo, ref, f"publications/{submission}") != rid.encode():
            return None
        if not accepted(receipt(repo, ref, submission), submission, {"submit.result", "submit.temporal", "submit.reconciliation", "submit.repair"}):
            return None
    return base


def historical_pr_exists(repo, branch):
    # A branch with any previous PR (including a closed PR) is not recoverable
    # here. The exact head filter avoids relying on eventual full-list paging.
    query = urllib.parse.urlencode({"state": "all", "head": repo.split("/")[0] + ":" + branch,
                                   "per_page": 1})
    rows = api("GET", f"/repos/{repo}/pulls?{query}")
    if not isinstance(rows, list):
        raise ValueError("incomplete PR inventory")
    return bool(rows)


def prior_publications(repo):
    seen = set()
    for page in range(1, MAX_PR_PAGES + 1):
        rows = api("GET", f"/repos/{repo}/pulls?state=all&per_page=100&page={page}")
        if not isinstance(rows, list):
            raise ValueError("invalid PR inventory")
        for row in rows:
            head = row.get("head") or {}
            if (head.get("repo") or {}).get("full_name", "").lower() == repo.lower():
                seen.add(head.get("ref"))
        if len(rows) < 100:
            return seen
    raise ValueError("PR inventory exceeded recovery budget")


def candidates(repo, seen):
    prefix = "refs/heads/" + PREFIX
    rows = api("GET", f"/repos/{repo}/git/matching-refs/heads/{PREFIX}")
    if not isinstance(rows, list):
        raise ValueError("invalid publication ref inventory")
    result = {}
    for row in rows:
        ref, obj = row.get("ref", ""), row.get("object") or {}
        rid = ref[len(prefix):] if ref.startswith(prefix) else ""
        if RID.fullmatch(rid) and PREFIX + rid not in seen:
            if obj.get("type") != "commit" or not SHA.fullmatch(obj.get("sha", "")) or rid in result:
                raise ValueError("ambiguous publication ref inventory")
            result[rid] = obj["sha"]
    return sorted(result.items())


def run(repo, apply=False, offset=0):
    ref = tip(repo, RESPONSE_REF)
    rows = candidates(repo, prior_publications(repo))
    if rows:
        offset %= len(rows)
        rows = (rows[offset:] + rows[:offset])[:MAX_CANDIDATES]
    created = failures = 0
    for rid, head in rows:
        if created >= MAX_CREATIONS:
            break
        branch = PREFIX + rid
        try:
            base = verified_preparation(repo, ref, rid, head)
            if not base:
                print(f"{rid}: not eligible for automatic PR recovery")
                continue
            # Recheck the live branch and absence of any historical PR.
            if tip(repo, branch) != head or historical_pr_exists(repo, branch):
                continue
            print(f"{rid}: verified original preparation at {head[:12]}")
            if not apply:
                continue
            pull = api("POST", f"/repos/{repo}/pulls", {
                "head": branch, "base": "main", "title": f"Legal factory: recover prepared publication {rid}",
                "body": (f"Recovered from the immutable Factory prepare response {rid}.\n\n"
                         f"Prepared commit: {head}\nBase commit: {base}\n\n"
                         "This PR is unqueued. Owner review, normal synchronization and required CI remain mandatory."),
                "draft": False})
            created += 1
            if (pull.get("head") or {}).get("sha") != head:
                print(f"{rid}: PR head changed during creation; manual reconciliation required", file=sys.stderr)
                failures += 1
            else:
                print(f"{rid}: created unqueued PR #{pull['number']}")
        except (OSError, ValueError, KeyError, TypeError) as error:
            failures += 1
            print(f"{rid}: recovery incomplete ({type(error).__name__})", file=sys.stderr)
            # Do not retry an ambiguous create inline. A later sweep reads all
            # PR history and the exact branch again, including closed PRs.
            if isinstance(error, urllib.error.HTTPError) and error.code in (401, 403, 429):
                break
    print(json.dumps({"observedCandidates": len(rows), "created": created, "failures": failures,
                      "apply": apply, "responseCommit": ref}, sort_keys=True))
    return int(bool(failures))


if __name__ == "__main__":
    sys.exit(run(os.environ["GITHUB_REPOSITORY"], "--apply" in sys.argv[1:],
                 int(os.environ.get("GITHUB_RUN_NUMBER", "0")) * MAX_CANDIDATES))
