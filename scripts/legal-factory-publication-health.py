#!/usr/bin/env python3
"""Read-only reconciliation of Factory publication checkpoints (ADR 0060).

Uses retained immutable submission/response markers, live publication refs and
the GitHub PR inventory. A PR state is operational metadata, not legal validity.
Never creates PRs, changes claims, dispatches CI or edits publication refs.
"""
import argparse
import collections
import datetime
import hashlib
import json
import os
import pathlib
import subprocess
import urllib.request

from legalfactory import claims, remote
from legalfactory.remotestore import Store, git_env

ROOT = pathlib.Path(__file__).resolve().parents[1]
MAX_PR_PAGES = 20
MARKER_SAMPLE_LIMIT = 100


def valid_ids(names):
    return {name for name in names if remote.REQUEST_ID.fullmatch(name)}


def publication_heads(repo, remote_name):
    result = subprocess.run(
        ["git", "ls-remote", "--heads", remote_name, "refs/heads/" + remote.PUBLISH_PREFIX + "*"],
        cwd=repo, env=git_env(), capture_output=True, check=True, text=True, timeout=60)
    prefix = "refs/heads/" + remote.PUBLISH_PREFIX
    heads = {}
    for line in result.stdout.splitlines():
        sha, ref = line.split("\t")
        if not ref.startswith(prefix) or not remote.REQUEST_ID.fullmatch(ref[len(prefix):]):
            raise ValueError("unexpected publication ref inventory")
        if ref[len(prefix):] in heads:
            raise ValueError("duplicate publication ref")
        heads[ref[len(prefix):]] = sha
    return heads


def pull_inventory(repository, token):
    """Bound API cost; never infer no PR when pagination is incomplete."""
    endpoint = os.environ.get("GITHUB_API_URL", "https://api.github.com")
    pulls = []
    for page in range(1, MAX_PR_PAGES + 1):
        url = f"{endpoint}/repos/{repository}/pulls?state=all&per_page=100&page={page}"
        request = urllib.request.Request(url, headers={
            "Authorization": f"Bearer {token}", "Accept": "application/vnd.github+json",
            "X-GitHub-Api-Version": "2022-11-28"})
        with urllib.request.urlopen(request, timeout=30) as response:
            batch = json.load(response)
        if not isinstance(batch, list):
            raise ValueError("unexpected pull inventory")
        pulls.extend(batch)
        if len(batch) < 100:
            return pulls, True
    return pulls, False


def reconcile(store, heads, pulls, pulls_complete, repository, marker_limit=MARKER_SAMPLE_LIMIT):
    submissions = valid_ids(store.names("submissions"))
    markers = valid_ids(store.names("publications"))
    staged_without_marker = sorted(submissions - markers)
    marker_without_submission = sorted(markers - submissions)
    by_publication = collections.defaultdict(list)
    for pull in pulls:
        head = pull.get("head") or {}
        ref = head.get("ref", "")
        if ((head.get("repo") or {}).get("full_name", "").lower() == repository.lower()
                and ref.startswith(remote.PUBLISH_PREFIX)):
            rid = ref[len(remote.PUBLISH_PREFIX):]
            if remote.REQUEST_ID.fullmatch(rid):
                by_publication[rid].append(pull)
    # Live branches are covered in full. Retained marker owners whose branch
    # was deleted are sampled separately, to bound partial-clone blob reads.
    sampled = sorted(markers)[:marker_limit]
    marker_owners = {}
    malformed = []
    for rid in sampled:
        raw = store.read(f"publications/{rid}")
        try:
            owner = raw.decode("ascii") if raw is not None else ""
        except UnicodeDecodeError:
            owner = ""
        if remote.REQUEST_ID.fullmatch(owner):
            marker_owners[rid] = owner
        else:
            malformed.append(rid)
    rows = []
    for rid in sorted(set(heads) | set(marker_owners.values())):
        raw = store.read(remote.response_path(rid))
        try:
            receipt = json.loads(raw) if raw is not None else None
        except (ValueError, UnicodeDecodeError):
            receipt = None
        result = receipt.get("result") if isinstance(receipt, dict) else None
        bound = (isinstance(result, dict) and receipt.get("requestId") == rid
                 and receipt.get("operation") == "publish.prepare" and receipt.get("status") == "OK"
                 and result.get("branch") == remote.PUBLISH_PREFIX + rid)
        declared = result.get("submissionRequestIds") if bound else None
        if not isinstance(declared, list) or not declared or any(
                not isinstance(s, str) or not remote.REQUEST_ID.fullmatch(s) for s in declared):
            declared = None
        marker_mismatches = []
        if declared is not None:
            marker_mismatches = [s for s in sorted(set(declared))
                                 if s not in submissions or store.read(f"publications/{s}") != rid.encode()]
        pr_rows = by_publication.get(rid, [])
        open_prs = sorted(p["number"] for p in pr_rows if p.get("state") == "open")
        exact_open = sorted(p["number"] for p in pr_rows if p.get("state") == "open"
                            and rid in heads and (p.get("head") or {}).get("sha") == heads[rid])
        merged_prs = sorted(p["number"] for p in pr_rows if p.get("merged_at"))
        if not bound:
            state = "PREPARE_RECEIPT_MISSING_OR_INVALID"
        elif declared is None:
            state = "PREPARE_SUBMISSION_INVENTORY_UNKNOWN"
        elif marker_mismatches:
            state = "SUBMISSION_CHECKPOINT_MISMATCH"
        elif exact_open:
            state = "OPEN_PR_AT_OBSERVED_HEAD"
        elif open_prs:
            state = "OPEN_PR_HEAD_MISMATCH"
        elif merged_prs:
            state = "MERGED_PR_RECORDED"
        elif not pulls_complete:
            state = "PR_INVENTORY_INCOMPLETE"
        elif rid not in heads:
            state = "PREPARED_BRANCH_MISSING"
        elif pr_rows:
            state = "PREPARED_PR_CLOSED_WITHOUT_MERGE"
        else:
            state = "PREPARED_WITHOUT_PR"
        rows.append({"publicationRequestId": rid, "state": state,
                     "observedHead": heads.get(rid),
                     "preparedCommit": result.get("commit") if bound else None,
                     "submissionRequestIds": declared,
                     "markerMismatches": marker_mismatches,
                     "openPullRequests": open_prs, "mergedPullRequests": merged_prs})
    return {"schemaVersion": "1.0.0", "readOnly": True, "nonAtomicSnapshot": True,
            "responseCommit": store.tip, "pullInventoryComplete": pulls_complete,
            "livePublicationBranches": len(heads), "retainedSubmissionIds": len(submissions),
            "retainedPublicationMarkers": len(markers),
            "stagedWithoutMarkerCount": len(staged_without_marker),
            "stagedWithoutMarkerSample": staged_without_marker[:marker_limit],
            "markerWithoutSubmissionCount": len(marker_without_submission),
            "markerWithoutSubmissionSample": marker_without_submission[:marker_limit],
            "markerOwnerSampleSize": len(sampled), "markerOwnerSampleComplete": len(sampled) == len(markers),
            "malformedMarkerSample": malformed,
            "states": dict(sorted(collections.Counter(row["state"] for row in rows).items())),
            "publications": rows,
            "limitations": ["Retained store only; pruned records cannot be reconstructed here.",
                            "PR merge metadata is not proof of main-tree inclusion or legal validity.",
                            "Missing branch owners beyond the marker sample are not classified.",
                            "Snapshots can change during collection; recheck before any repair."]}



def json_object(raw):
    try:
        value = json.loads(raw) if raw is not None else None
        return value if isinstance(value, dict) else None
    except (ValueError, UnicodeDecodeError, TypeError):
        return None


def staged_diagnostic(store, rid, ledger, request_read, main_read, preparations, history_complete, now):
    """Report observations only; never authorize a new preparation or claim transition."""
    receipt = json_object(store.read(remote.response_path(rid)))
    row = {"submissionRequestId": rid, "state": "SUBMISSION_RECEIPT_INVALID",
           "publicationEligibility": "NOT_EVALUATED", "preparations": preparations,
           "preparationInventoryComplete": history_complete}
    if not receipt or receipt.get("requestId") != rid:
        return row
    operation = receipt.get("operation")
    row.update(operation=operation, submissionStatus=receipt.get("status"), sessionId=receipt.get("sessionId"))
    if receipt.get("status") != "OK":
        row["state"] = "SUBMISSION_NOT_ACCEPTED"
        return row
    result = receipt.get("result")
    if operation not in {"submit.result", "submit.temporal", "submit.reconciliation", "submit.repair"} or not isinstance(result, dict):
        return row
    # Compare the complete staged subtree and all receipt-declared bytes, including write-once markers.
    prefix = f"submissions/{rid}/"
    files = receipt.get("files")
    if not isinstance(files, list) or not files:
        return row
    bound = {}
    for entry in files:
        if not isinstance(entry, dict) or not isinstance(entry.get("path"), str):
            return row
        path = entry["path"]
        if path in bound or not (path.startswith(prefix) or path.startswith(
                ("staged-names/", "staged-temporal/", "staged-reconciliation/", "reconciliation-claims/", "staged-repair/"))):
            return row
        if ".." in pathlib.PurePosixPath(path).parts:
            return row
        blob = store.read(path)
        if blob is None or entry.get("bytes") != len(blob) or entry.get("sha256") != hashlib.sha256(blob).hexdigest():
            row["state"] = "STAGED_BYTES_MISMATCH"
            row["mismatchedPath"] = path
            return row
        bound[path] = blob
    payloads = {path for path in bound if path.startswith(prefix)}
    if not payloads or payloads != set(store.list(prefix.rstrip("/"))):
        row["state"] = "STAGED_INVENTORY_MISMATCH"
        return row
    row["stagedBytesVerified"] = True

    # Legacy receipts may omit a fence; recover its value only from the digest-bound original request.
    execution = receipt.get("execution") or {}
    commit = execution.get("requestCommit")
    raw = request_read(commit, rid)
    original = json_object(raw)
    if (original is None or hashlib.sha256(raw).hexdigest() != receipt.get("requestSha256")
            or original.get("requestId") != rid or original.get("sessionId") != receipt.get("sessionId")
            or original.get("operation") != operation or not isinstance(original.get("parameters"), dict)):
        row["state"] = "ORIGINAL_REQUEST_UNAVAILABLE_OR_MISMATCH"
        return row
    row["originalRequestVerified"] = True
    params = original["parameters"]
    fence = params.get("fence")
    package = result.get("packageId")
    row.update(packageId=package, fence=fence)
    if operation != "submit.repair":
        if type(fence) is not int or fence < 1 or ("fence" in result and result["fence"] != fence):
            row["state"] = "FENCE_BINDING_MISMATCH"
            return row
        matching = [c for c in ledger if c.get("packageId") == package and c.get("session") == receipt["sessionId"]
                    and c.get("fence") == fence]
        if len(matching) != 1:
            row["state"] = "CLAIM_BINDING_NOT_FOUND"
            return row
        claim = matching[0]
        row["claimState"] = claim.get("state")
        row["claimExpiresAt"] = claim.get("expiresAt")
        row["claimRole"] = claim.get("role")
        try:
            row["claimLiveNow"] = (claim.get("state") in claims.ACTIVE and claims._parse(claim["expiresAt"]) > now)
        except (ValueError, TypeError, KeyError):
            row["claimLiveNow"] = None
        row["laterClaimFences"] = sorted(c["fence"] for c in ledger if c.get("packageId") == package
                                         and type(c.get("fence")) is int and c["fence"] > fence)
    else:
        row["claimState"] = "REPAIR_VERIFICATION_RECEIPT_REQUIRES_PROTOCOL_CHECK"

    # Check append-only publication paths on pinned main. A name collision is not proof of equivalence.
    targets = {}
    if operation == "submit.result":
        name = result.get("resultFile")
        if not isinstance(name, str) or not remote.RESULT_FILE.fullmatch(name) or prefix + "result.json" not in bound:
            row["state"] = "RESULT_PATH_INVALID"
            return row
        targets[f"{remote.queue.RESULTS}/{name}"] = bound[prefix + "result.json"]
        for path in payloads:
            if path.startswith(prefix + "assessments/"):
                targets["docs/legal-knowledge/review/assessments/" + pathlib.PurePosixPath(path).name] = bound[path]
    else:
        subdir, directory = {
            "submit.temporal": ("temporal", remote.temporal_attestation.DIRECTORY),
            "submit.reconciliation": ("reconciliation", remote.history_reconciliation.DIRECTORY),
            "submit.repair": ("repair", remote.repair_publication.DIRECTORY),
        }[operation]
        targets = {f"{directory}/{pathlib.PurePosixPath(path).name}": bound[path]
                   for path in payloads if path.startswith(prefix + subdir + "/")}
    if not targets:
        row["state"] = "RESULT_PATH_INVALID"
        return row
    main_paths = {}
    for path, staged in sorted(targets.items()):
        current = main_read(path)
        main_paths[path] = "ABSENT" if current is None else "EXACT_BYTES" if current == staged else "NAME_OCCUPIED"
    row["mainPaths"] = main_paths
    if any(p["status"] == "OK" for p in preparations):
        row["state"] = "PREPARE_OK_WITHOUT_MARKER"
    elif any(p["status"] == "UNANSWERED" for p in preparations):
        row["state"] = "PREPARE_REQUEST_UNANSWERED"
    elif any(v != "ABSENT" for v in main_paths.values()):
        row["state"] = "MAIN_PATH_OCCUPIED"
    elif preparations:
        row["state"] = "PREPARE_NON_OK_RECORDED"
    elif not history_complete:
        row["state"] = "PREPARATION_INVENTORY_INCOMPLETE"
    else:
        row["state"] = "NO_PREPARE_REQUEST_OBSERVED"
    return row


def staged_report(store, repo, remote_name, main_commit, ids):
    """Bounded diagnostic on immutable snapshots. Git reads only, no request dispatch."""
    def git(*args, check=True):
        return subprocess.run(["git", *args], cwd=repo, env=git_env(), capture_output=True,
                              check=check, timeout=120)

    claim_commit, ledger = claims.GitBackend(repo, remote_name, remote.CLAIMS_BRANCH).fetch()
    def request_read(commit, rid):
        if not isinstance(commit, str) or len(commit) != 40 or any(c not in "0123456789abcdef" for c in commit):
            return None
        obj = f"{commit}:{remote.REQUEST_DIR}/{rid}.json"
        size = git("cat-file", "-s", obj, check=False)
        if size.returncode or not size.stdout.strip().isdigit() or int(size.stdout) > remote.MAX_REQUEST_BYTES:
            return None
        return git("cat-file", "blob", obj).stdout

    # Pin all request refs in one transport. Include failed and pending preparations, not only successful receipts.
    tracking = f"refs/remotes/{remote_name}/{remote.REQUEST_PREFIX}"
    git("fetch", "--quiet", "--no-tags", "--prune", remote_name,
        f"+refs/heads/{remote.REQUEST_PREFIX}*:{tracking}*")
    heads = sorted(set(git("for-each-ref", "--format=%(objectname)", tracking).stdout.decode().splitlines()))
    history = collections.defaultdict(list)
    complete = True
    seen = set()
    if ids and heads:
        # --all-match requires both expressions somewhere in the same file.
        matches = git("grep", "-l", "-E", "--all-match", "-e", "publish[.]prepare", "-e", "|".join(ids),
                      *heads, "--", remote.REQUEST_DIR + "/", check=False)
        complete = matches.returncode in (0, 1)
        if complete:
            for line in matches.stdout.decode().splitlines():
                commit, path = line.split(":", 1)
                match = remote.REQUEST_FILE.fullmatch(path)
                if not match:
                    continue
                rid = match.group(1)
                body = request_read(commit, rid)
                request = json_object(body)
                if request is None:
                    complete = False
                    continue
                identity = (rid, hashlib.sha256(body).hexdigest())
                if identity in seen:
                    continue
                seen.add(identity)
                if request.get("operation") != "publish.prepare" or request.get("requestId") != rid:
                    continue
                parameters = request.get("parameters")
                submissions = parameters.get("submissionRequestIds") if isinstance(parameters, dict) else None
                if not isinstance(submissions, list) or not all(isinstance(s, str) for s in submissions):
                    complete = False
                    continue
                receipt = json_object(store.read(remote.response_path(rid)))
                status = "UNANSWERED" if receipt is None else receipt.get("status")
                if receipt is not None and (receipt.get("requestId") != rid or receipt.get("requestSha256") != identity[1]
                                            or receipt.get("operation") != "publish.prepare"):
                    status = "RECEIPT_BINDING_MISMATCH"
                    complete = False
                for submission in set(submissions) & set(ids):
                    history[submission].append({"requestId": rid, "status": status,
                                                "errors": [e.get("code") for e in (receipt or {}).get("errors", [])
                                                           if isinstance(e, dict)]})
    main_paths = set(git("ls-tree", "-r", "--name-only", "-z", main_commit, "--",
                         "docs/legal-knowledge/review/").stdout.decode().split("\0"))
    def main_read(path):
        return git("cat-file", "blob", f"{main_commit}:{path}").stdout if path in main_paths else None
    now = datetime.datetime.now(datetime.timezone.utc)
    rows = [staged_diagnostic(store, rid, ledger["claims"], request_read, main_read,
                              sorted(history[rid], key=lambda p: p["requestId"]), complete, now) for rid in ids]
    return {"mainCommit": main_commit, "claimCommit": claim_commit, "requestTipCount": len(heads),
            "preparationInventoryCompleteForRetainedTips": complete, "classified": len(rows),
            "states": dict(sorted(collections.Counter(row["state"] for row in rows).items())),
            "rows": rows, "recovered": 0,
            "limitations": ["Retained request tips only; deleted branches and pruned records are not reconstructed.",
                            "Claim state is current, not a reconstruction of historical lease validity.",
                            "No semantic freshness, independence or publication eligibility is asserted."]}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--remote", default="origin")
    args = parser.parse_args()
    repository = os.environ["GITHUB_REPOSITORY"]
    store = Store(ROOT, args.remote, remote.RESPONSE_BRANCH)
    store.refresh()
    heads = publication_heads(ROOT, args.remote)
    pulls, complete = pull_inventory(repository, os.environ["GITHUB_TOKEN"])
    report = reconcile(store, heads, pulls, complete, repository)
    main_commit = subprocess.run(["git", "rev-parse", "HEAD"], cwd=ROOT, env=git_env(),
                                 check=True, capture_output=True, text=True).stdout.strip()
    report["stagedReconciliation"] = staged_report(store, ROOT, args.remote, main_commit,
                                                   report["stagedWithoutMarkerSample"])
    report["stagedReconciliation"]["sampleComplete"] = (
        report["stagedWithoutMarkerCount"] == report["stagedReconciliation"]["classified"])
    print(json.dumps(report, indent=2, sort_keys=True))
    if os.environ.get("GITHUB_STEP_SUMMARY"):
        # Keep the summary compact; the runner log contains the detailed rows.
        summary = {k: v for k, v in report.items() if k not in ("publications", "stagedReconciliation")}
        summary["stagedReconciliation"] = {k: v for k, v in report["stagedReconciliation"].items() if k != "rows"}
        with open(os.environ["GITHUB_STEP_SUMMARY"], "a", encoding="utf-8") as out:
            out.write("\n### Factory publication checkpoints (read-only)\n\n```json\n")
            out.write(json.dumps(summary, indent=2, sort_keys=True))
            out.write("\n```\n")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
