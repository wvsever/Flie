#!/usr/bin/env python3
"""Read-only reconciliation of Factory publication checkpoints (ADR 0060).

Uses retained immutable submission/response markers, live publication refs and
the GitHub PR inventory. A PR state is operational metadata, not legal validity.
Never creates PRs, changes claims, dispatches CI or edits publication refs.
"""
import argparse
import collections
import json
import os
import pathlib
import subprocess
import urllib.request

from legalfactory import remote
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
    print(json.dumps(report, indent=2, sort_keys=True))
    if os.environ.get("GITHUB_STEP_SUMMARY"):
        # Keep the summary compact; the runner log contains the detailed rows.
        summary = {k: v for k, v in report.items() if k != "publications"}
        with open(os.environ["GITHUB_STEP_SUMMARY"], "a", encoding="utf-8") as out:
            out.write("\n### Factory publication checkpoints (read-only)\n\n```json\n")
            out.write(json.dumps(summary, indent=2, sort_keys=True))
            out.write("\n```\n")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
