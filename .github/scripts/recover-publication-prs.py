#!/usr/bin/env python3
"""Recover missing PRs for exactly bound Factory preparations (opt-in).

Historical recovery creates ordinary unqueued PRs. Targeted bulk recovery may
admit a newly created, exactly verified bulk PR to the existing merge queue.
Never reopens closed PRs, changes refs, claims or legal results.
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
MAX_NEWEST = 10  # recovery slots that always go to the newest bulk requests
MAX_PR_PAGES = 20
MAX_PUBLICATION_SUBMISSIONS = 50
BULK_SESSION = "flie-bulk-publication"


def api(method, path, body=None):
    endpoint = os.environ.get("GITHUB_API_URL", "https://api.github.com")
    request = urllib.request.Request(endpoint + path, method=method,
        data=json.dumps(body).encode() if body is not None else None,
        headers={"Authorization": f"Bearer {os.environ['GITHUB_TOKEN']}",
                 "Accept": "application/vnd.github+json",
                 "X-GitHub-Api-Version": "2022-11-28"})
    with urllib.request.urlopen(request, timeout=30) as response:
        raw = response.read()
        return json.loads(raw) if raw else None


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


def retained_claims(repo):
    """Read the pinned ledger via the Git blob API (Contents caps base64 at 1 MiB)."""
    commit = tip(repo, "legal-factory/claims")
    entry = TreeReader(repo).file(commit, "claims.json")
    if not entry or entry[0] != "100644":
        raise ValueError("unverified claim ledger path")
    sha = entry[1]
    row = api("GET", f"/repos/{repo}/git/blobs/{sha}")
    if row.get("sha") != sha or row.get("encoding") != "base64":
        raise ValueError("unverified claim ledger blob")
    raw = base64.b64decode(row["content"])
    if (len(raw) != row.get("size")
            or hashlib.sha1(f"blob {len(raw)}".encode() + bytes([0]) + raw).hexdigest() != sha):
        raise ValueError("claim ledger blob mismatch")
    claims = json.loads(raw).get("claims")
    if not isinstance(claims, list) or any(not isinstance(c, dict) for c in claims):
        raise ValueError("invalid claim ledger inventory")
    return claims


def verified_review_submission(repo, ref, sid, submitted, claims):
    """Recover the fence from the immutable original request, not the summary.

    Successful submit.result already required the live claim. Its historical
    lease need not remain live when the accepted preparation is published.
    Verify retained claim membership, original request, and staged result bytes.
    """
    summary = submitted["result"]
    phase, session = summary.get("phase"), submitted.get("sessionId")
    if (submitted["operation"] != "submit.result"
            or phase not in {"INITIAL_REVIEW", "FINAL_REVIEW"}
            or summary.get("corrections") != [] or not isinstance(session, str) or not session):
        return False
    commit = (submitted.get("execution") or {}).get("requestCommit")
    if not isinstance(commit, str) or not SHA.fullmatch(commit):
        return False
    raw = read_blob(repo, commit, f"factory-requests/{sid}.json")
    if raw is None or hashlib.sha256(raw).hexdigest() != submitted.get("requestSha256"):
        return False
    request = json.loads(raw)
    params = request.get("parameters")
    if (request.get("requestId") != sid or request.get("sessionId") != session
            or request.get("operation") != "submit.result" or not isinstance(params, dict)):
        return False
    fence, reviewed = params.get("fence"), params.get("result")
    if type(fence) is not int or fence < 1 or not isinstance(reviewed, dict):
        return False
    if ("fence" in summary and summary["fence"] != fence
            or "reviewerSession" in summary and summary["reviewerSession"] != session):
        return False
    actor = reviewed.get("actor")
    package = summary.get("packageId")
    if (not isinstance(package, str) or not package or reviewed.get("packageId") != package
            or reviewed.get("phase") != phase or not isinstance(actor, dict)
            or actor.get("sessionId") != session or actor.get("role") != "REVIEWER"
            or reviewed.get("blocked") != [] or params.get("propositions")):
        return False
    path = f"submissions/{sid}/result.json"
    files = submitted.get("files")
    if not isinstance(files, list) or any(not isinstance(f, dict) for f in files):
        return False
    bound = [f for f in files if f.get("path") == path]
    staged = read_blob(repo, ref, path)
    if (len(bound) != 1 or staged is None or bound[0].get("bytes") != len(staged)
            or bound[0].get("sha256") != hashlib.sha256(staged).hexdigest()
            or json.loads(staged) != reviewed):
        return False
    matches = [c for c in claims if c.get("packageId") == package
               and c.get("session") == session and c.get("fence") == fence]
    if len(matches) != 1 or matches[0].get("role") != "REVIEWER":
        return False
    members = matches[0].get("members")
    assigned, items = reviewed.get("assigned"), reviewed.get("items")
    if (not isinstance(members, list) or not isinstance(assigned, list)
            or not isinstance(items, list) or not assigned
            or any(not isinstance(m, dict) for m in members + items)
            or any(not isinstance(i, str) for i in assigned)):
        return False
    expected = {m.get("id"): m.get("digest") for m in members}
    actual = {m.get("propositionId"): m.get("inputSha256") for m in items}
    return (len(expected) == len(members) == len(assigned) == len(items) == len(actual)
            and set(assigned) == set(expected) and actual == expected
            and all(isinstance(d, str) and re.fullmatch(r"[a-f0-9]{64}", d)
                    for d in expected.values()))


def verified_preparation(repo, ref, rid, head, bulk_only=False):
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
    if (not isinstance(submissions, list) or not 1 <= len(submissions) <= MAX_PUBLICATION_SUBMISSIONS
            or any(not isinstance(s, str) or not RID.fullmatch(s) for s in submissions)
            or len(set(submissions)) != len(submissions)
            or f"Submissions: {', '.join(submissions)}" not in commit["message"].splitlines()):
        return None
    if bulk_only:
        execution = row.get("execution") or {}
        request_commit = execution.get("requestCommit")
        if (legacy or row.get("sessionId") != BULK_SESSION
                or not isinstance(request_commit, str) or not SHA.fullmatch(request_commit)):
            return None
        raw = read_blob(repo, request_commit, f"factory-requests/{rid}.json")
        if raw is None or hashlib.sha256(raw).hexdigest() != row.get("requestSha256"):
            return None
        request = json.loads(raw)
        if (request.get("requestId") != rid or request.get("sessionId") != BULK_SESSION
                or request.get("operation") != "publish.prepare"
                or request.get("parameters", {}).get("submissionRequestIds") != submissions):
            return None
    claims = retained_claims(repo) if bulk_only else None
    for submission in submissions:
        if read_blob(repo, ref, f"publications/{submission}") != rid.encode():
            return None
        submitted = receipt(repo, ref, submission)
        if not accepted(submitted, submission, {"submit.result", "submit.temporal", "submit.reconciliation", "submit.repair"}):
            return None
        if bulk_only and not verified_review_submission(repo, ref, submission, submitted, claims):
            print(f"{rid}: retained review provenance mismatch for {submission}", file=sys.stderr)
            return None
    return base



def preparation_files(repo, ref, rid, base, head):
    """Bind the complete receipt inventory to the single prepared commit.

    The compare endpoint caps file inventories at 300. Refuse at the cap
    rather than misclassifying a truncated publication as a duplicate.
    """
    result = receipt(repo, ref, rid)["result"]
    paths = result.get("changedFiles")
    if (not isinstance(paths, list) or not 1 <= len(paths) < 300
            or any(not isinstance(p, str) or not p or
                   any(part in ("", ".", "..") for part in p.split("/"))
                   for p in paths) or len(set(paths)) != len(paths)):
        raise ValueError("unverified prepared file inventory")
    comparison = api("GET", f"/repos/{repo}/compare/{base}...{head}?per_page=1")
    files = comparison.get("files")
    if (comparison.get("status") != "ahead" or comparison.get("ahead_by") != 1
            or (comparison.get("merge_base_commit") or {}).get("sha") != base
            or not isinstance(files, list) or len(files) >= 300
            or len(files) != len(paths)
            or any(not isinstance(f, dict) or f.get("status") not in
                   ("added", "modified", "removed") for f in files)
            or {f.get("filename") for f in files} != set(paths)):
        raise ValueError("incomplete or inconsistent prepared file inventory")
    return sorted(paths)


class TreeReader:
    """Read immutable Git tree entries, including mode; never read branch code."""
    def __init__(self, repo):
        self.repo = repo
        self.commits = {}
        self.trees = {}

    def root(self, commit):
        if commit not in self.commits:
            row = api("GET", f"/repos/{self.repo}/git/commits/{commit}")
            tree = (row.get("tree") or {}).get("sha", "")
            if row.get("sha") != commit or not SHA.fullmatch(tree):
                raise ValueError("unverified commit tree")
            self.commits[commit] = tree
        return self.commits[commit]

    def entries(self, tree):
        if tree not in self.trees:
            row = api("GET", f"/repos/{self.repo}/git/trees/{tree}")
            entries = row.get("tree")
            if (row.get("sha") != tree or row.get("truncated") is not False
                    or not isinstance(entries, list)):
                raise ValueError("incomplete Git tree")
            indexed = {}
            for entry in entries:
                name, sha = entry.get("path"), entry.get("sha", "")
                if (not isinstance(name, str) or not name or "/" in name
                        or name in indexed or not SHA.fullmatch(sha)):
                    raise ValueError("invalid Git tree entry")
                indexed[name] = (entry.get("type"), entry.get("mode"), sha)
            self.trees[tree] = indexed
        return self.trees[tree]

    def file(self, commit, path):
        tree = self.root(commit)
        parts = path.split("/")
        for i, part in enumerate(parts):
            entry = self.entries(tree).get(part)
            if entry is None:
                return None
            kind, mode, sha = entry
            if i == len(parts) - 1:
                if kind != "blob" or mode not in ("100644", "100755"):
                    raise ValueError("unsupported publication file type")
                return mode, sha
            if kind != "tree" or mode != "040000":
                raise ValueError("non-directory publication ancestor")
            tree = sha
        raise ValueError("empty publication path")


def classify_content(base_files, prepared_files, main_files):
    """Classify exact tree entries; absence is distinct from a failed read."""
    if not base_files or not (base_files.keys() == prepared_files.keys() == main_files.keys()):
        raise ValueError("incomplete comparison")
    if any(base_files[p] == prepared_files[p] for p in base_files):
        raise ValueError("unchanged entry in prepared inventory")
    matched = sum(main_files[p] == prepared_files[p] for p in base_files)
    conflicts = sum(main_files[p] != base_files[p] and main_files[p] != prepared_files[p]
                    for p in base_files)
    if matched == len(base_files):
        return "DUPLICATE_CONTENT_UNRECONCILED", matched, conflicts
    if conflicts:
        return "CONFLICTING_CONTENT", matched, conflicts
    if matched:
        return "PARTIAL_DUPLICATE_CONTENT", matched, conflicts
    return "NEW_CONTENT", matched, conflicts


def publication_content(repo, ref, rid, base, head, main, reader):
    paths = preparation_files(repo, ref, rid, base, head)
    snapshots = [{p: reader.file(commit, p) for p in paths}
                 for commit in (base, head, main)]
    outcome, matched, conflicts = classify_content(*snapshots)
    if outcome == "DUPLICATE_CONTENT_UNRECONCILED":
        # Exact ancestry proves the original prepared commit, whose trailer and
        # accepted markers were checked by verified_preparation, reached main.
        # Squash/cherry-pick or independent identical content is NOT proof.
        comparison = api("GET", f"/repos/{repo}/compare/{head}...{main}?per_page=1")
        if (comparison.get("status") in ("ahead", "identical")
                and (comparison.get("merge_base_commit") or {}).get("sha") == head):
            outcome = "ALREADY_PUBLISHED"
    return outcome, matched, conflicts, len(paths)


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


def newest_bulk_requests(repo, request_tip):
    """Newest bulk request IDs first, from the append-only request branch. An ordering hint only."""
    rows = api("GET", f"/repos/{repo}/commits?sha={request_tip}&per_page={MAX_NEWEST}")
    if not isinstance(rows, list):
        raise ValueError("invalid bulk request history")
    ids = []
    for row in rows:
        subject, *body = ((row.get("commit") or {}).get("message") or "").splitlines() or [""]
        if subject.startswith("Bulk publication request "):
            ids.append(subject.rsplit(" ", 1)[1])
        elif subject.startswith("Bulk publication requests ("):  # one commit, one ID per body line
            ids += [line for line in body if RID.fullmatch(line)]
    return ids


def recovery_window(rows, offset, newest=()):
    """At most MAX_CANDIDATES rows: the newest requests first, then a rotating part of the others.

    Finished publications keep their branch, so rotation alone skipped a new publication in more and more runs.
    """
    heads = dict(rows)
    first = [(rid, heads[rid]) for rid in dict.fromkeys(newest) if rid in heads][:MAX_NEWEST]
    taken = {rid for rid, _ in first}
    rest = [row for row in rows if row[0] not in taken]
    if rest:
        offset %= len(rest)
        rest = rest[offset:] + rest[:offset]
    return first + rest[:MAX_CANDIDATES - len(first)]


def bulk_pr_matches(pull, repo, branch, head, rid):
    return (pull.get("state") == "open" and pull.get("draft") is False
            and (pull.get("user") or {}).get("login") == "github-actions[bot]"
            and (pull.get("head") or {}).get("ref") == branch
            and (pull.get("head") or {}).get("sha") == head
            and ((pull.get("head") or {}).get("repo") or {}).get("full_name", "").lower() == repo.lower()
            and (pull.get("base") or {}).get("ref") == "main"
            and ((pull.get("base") or {}).get("repo") or {}).get("full_name", "").lower() == repo.lower()
            and f"Automatic bulk publication request: {rid}" in (pull.get("body") or "").splitlines())


def bulk_queue_admission(repo, pull, branch, head, rid, main, apply):
    """Only initial admission, never re-enqueue an owner-withdrawn publication."""
    number = pull["number"]
    current = api("GET", f"/repos/{repo}/pulls/{number}")
    if not bulk_pr_matches(current, repo, branch, head, rid):
        return False
    labels = current.get("labels")
    if not isinstance(labels, list):
        return False
    names = {label["name"] for label in labels}
    if names & {"queue:ready", "queue:blocked"}:
        return False
    for page in range(1, 4):
        events = api("GET", f"/repos/{repo}/issues/{number}/events?per_page=100&page={page}")
        if not isinstance(events, list):
            raise ValueError("invalid bulk PR event inventory")
        if any(event.get("event") in {"labeled", "unlabeled"}
               and (event.get("label") or {}).get("name") == "queue:ready" for event in events):
            return False
        if len(events) < 100:
            break
    else:
        return False
    # Owner withdrawal/close, main movement and head changes fail closed.
    latest = api("GET", f"/repos/{repo}/pulls/{number}")
    if (not bulk_pr_matches(latest, repo, branch, head, rid)
            or not isinstance(latest.get("labels"), list)
            or {label["name"] for label in latest["labels"]} & {"queue:ready", "queue:blocked"}
            or tip(repo, branch) != head or tip(repo, "main") != main):
        return False
    print(f"{rid}: {'admitting' if apply else 'would admit'} verified bulk PR #{number}")
    if not apply:
        return False
    result = api("POST", f"/repos/{repo}/issues/{number}/labels", {"labels": ["queue:ready"]})
    if not isinstance(result, list) or not any(label.get("name") == "queue:ready" for label in result):
        raise ValueError("bulk queue admission not confirmed")
    return True


def bulk_pull_history(repo, branch):
    query = urllib.parse.urlencode({"state": "all", "head": repo.split("/")[0] + ":" + branch,
                                   "per_page": 2})
    rows = api("GET", f"/repos/{repo}/pulls?{query}")
    if not isinstance(rows, list) or len(rows) > 1:
        raise ValueError("ambiguous bulk PR inventory")
    return rows


def wake_bulk_queue(repo):
    rows = api("GET", f"/repos/{repo}/actions/workflows/merge-queue.yml/runs?per_page=100")["workflow_runs"]
    if not any(row.get("status") in {"queued", "pending", "requested", "waiting"} for row in rows):
        api("POST", f"/repos/{repo}/actions/workflows/merge-queue.yml/dispatches", {"ref": "main"})


def run(repo, apply=False, offset=0, bulk_only=False):
    ref = tip(repo, RESPONSE_REF)
    newest = []
    if bulk_only:
        # Restrict automatic recovery to retained bulk requests. Check exact
        # PR history rather than relying on an unbounded global pull listing.
        try:
            request_tip = tip(repo, "legal-factory/requests/" + BULK_SESSION)
        except urllib.error.HTTPError as error:
            if error.code == 404:
                return 0
            raise
        reader = TreeReader(repo)
        directory = reader.entries(reader.root(request_tip)).get("factory-requests")
        if not directory or directory[:2] != ("tree", "040000"):
            raise ValueError("invalid bulk request inventory")
        request_ids = {name[:-5] for name, entry in reader.entries(directory[2]).items()
                       if name.endswith(".json") and RID.fullmatch(name[:-5]) and entry[0] == "blob"}
        rows = [(rid, head) for rid, head in candidates(repo, set()) if rid in request_ids]
        newest = newest_bulk_requests(repo, request_tip)
    else:
        rows = candidates(repo, prior_publications(repo))
    rows = recovery_window(rows, offset, newest)
    created = failures = enqueued = 0
    outcomes = {}
    reader = TreeReader(repo)
    for rid, head in rows:
        if created >= MAX_CREATIONS:
            break
        branch = PREFIX + rid
        try:
            history = bulk_pull_history(repo, branch) if bulk_only else []
            if history:
                previous = history[0]
                if not bulk_pr_matches(previous, repo, branch, head, rid):
                    continue
                labels = previous.get("labels", [])
                if any(label.get("name") in {"queue:ready", "queue:blocked"} for label in labels):
                    continue
            base = (verified_preparation(repo, ref, rid, head, bulk_only=True) if bulk_only
                    else verified_preparation(repo, ref, rid, head))
            if not base:
                print(f"{rid}: not eligible for automatic PR recovery")
                continue
            main = tip(repo, "main")
            outcome, matched, conflicts, total = publication_content(
                repo, ref, rid, base, head, main, reader)
            outcomes[outcome] = outcomes.get(outcome, 0) + 1
            print(json.dumps({"requestId": rid, "outcome": outcome,
                              "preparedCommit": head, "mainCommit": main,
                              "responseCommit": ref, "matchedFiles": matched,
                              "conflictingFiles": conflicts, "totalFiles": total},
                             sort_keys=True))
            if outcome != "NEW_CONTENT":
                continue
            if history:
                enqueued += bulk_queue_admission(repo, history[0], branch, head, rid, main, apply)
                continue
            # Recheck live refs and PR history before making any mutation.
            if (tip(repo, branch) != head or historical_pr_exists(repo, branch)
                    or tip(repo, "main") != main):
                continue
            print(f"{rid}: verified original preparation at {head[:12]}")
            if not apply:
                continue
            pull = api("POST", f"/repos/{repo}/pulls", {
                "head": branch, "base": "main",
                "title": (f"Legal factory: bulk review publication {rid[:11]}" if bulk_only else
                          f"Legal factory: recover prepared publication {rid}"),
                "body": ((f"Automatic bulk publication request: {rid}\n\n" if bulk_only else "")
                         + f"Recovered from the immutable Factory prepare response {rid}.\n\n"
                         f"Prepared commit: {head}\nBase commit: {base}\n\n"
                         + ("Independent submitted review provenance and original preparation checks verified. "
                            "Normal queue synchronization and required CI remain mandatory." if bulk_only else
                            "This PR is unqueued. Owner review, normal synchronization and required CI remain mandatory.")),
                "draft": False})
            created += 1
            if (pull.get("head") or {}).get("sha") != head:
                print(f"{rid}: PR head changed during creation; manual reconciliation required", file=sys.stderr)
                failures += 1
            else:
                print(f"{rid}: created PR #{pull['number']}")
                if bulk_only:
                    enqueued += bulk_queue_admission(repo, pull, branch, head, rid, main, apply)
        except (OSError, ValueError, KeyError, TypeError) as error:
            failures += 1
            print(f"{rid}: recovery incomplete ({type(error).__name__})", file=sys.stderr)
            # Do not retry an ambiguous create inline. A later sweep reads all
            # PR history and the exact branch again, including closed PRs.
            if isinstance(error, urllib.error.HTTPError) and error.code in (401, 403, 429):
                break
    if enqueued and os.environ.get("QUEUE_ENABLED", "").lower() == "true":
        try:
            wake_bulk_queue(repo)
        except (OSError, ValueError, KeyError, TypeError) as error:
            failures += 1
            print(f"Bulk queue wake-up incomplete ({type(error).__name__}); durable labels remain", file=sys.stderr)
    print(json.dumps({"observedCandidates": len(rows), "created": created, "enqueued": enqueued, "failures": failures,
                      "apply": apply, "responseCommit": ref, "contentOutcomes": outcomes}, sort_keys=True))
    return int(bool(failures))


if __name__ == "__main__":
    sys.exit(run(os.environ["GITHUB_REPOSITORY"], "--apply" in sys.argv[1:],
                 int(os.environ.get("GITHUB_RUN_NUMBER", "0")) * MAX_CANDIDATES,
                 bulk_only="--bulk-only" in sys.argv[1:]))
