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
import re
import subprocess
import sys
import time
import urllib.request

from legalfactory import claims, remote
from legalfactory.remotestore import Store, git_env, prefetch_blobs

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


def inventory_ids(value):
    if (not isinstance(value, list) or not 1 <= len(value) <= remote.MAX_PUBLICATION_SUBMISSIONS
            or any(not isinstance(s, str) or not remote.REQUEST_ID.fullmatch(s) for s in value)
            or len(set(value)) != len(value)):
        return None
    return sorted(value)


def json_object(raw):
    try:
        value = json.loads(raw) if raw is not None else None
        return value if isinstance(value, dict) else None
    except (ValueError, UnicodeDecodeError):
        return None


def exact_git_read(store, *args):
    """Read immutable objects only; an unavailable object is not negative evidence."""
    try:
        done = subprocess.run(["git", *args], cwd=store.repo, env=git_env(),
                              capture_output=True, timeout=15, check=False)
        return done.stdout if done.returncode == 0 else None
    except (OSError, subprocess.TimeoutExpired):
        return None


def tree_blobs(store, commit, paths):
    """Resolve exact paths to blob IDs without hydrating file contents."""
    if not isinstance(commit, str) or not re.fullmatch(r"[0-9a-f]{40}", commit) or not paths:
        return {}
    raw = exact_git_read(store, "ls-tree", "-r", "-z", commit, "--", *sorted(set(paths)))
    if raw is None:
        return {}
    result = {}
    for entry in raw.split(b"\0"):
        if not entry:
            continue
        meta, path = entry.split(b"\t", 1)
        _, kind, sha = meta.split()
        if kind == b"blob":
            result[path.decode()] = sha.decode()
    return result


def prefetch_publication_evidence(store, heads):
    """Prehydrate marker/receipt/result objects before read-only reconstruction."""
    markers = store.blobs("publications")
    prefetch_blobs(store, markers.values())
    owners = set()
    for path in sorted(markers):
        raw = store.read(path)
        try:
            owner = raw.decode("ascii") if raw is not None else ""
        except UnicodeDecodeError:
            continue
        if remote.REQUEST_ID.fullmatch(owner):
            owners.add(owner)
    submissions = valid_ids(store.names("submissions"))
    publication_ids = set(heads) | owners
    response_blobs = store.blobs("responses")
    selected = {remote.response_path(rid) for rid in submissions | publication_ids}
    prefetch_blobs(store, (sha for path, sha in response_blobs.items() if path in selected))
    staged_blobs = store.blobs("submissions")
    # Include all staged files for markerless submissions, but only result
    # payloads for existing publication checkpoints.
    marked = {path.split("/")[-1] for path in markers}
    prefetch_blobs(store, (sha for path, sha in staged_blobs.items()
                          if path.endswith("/result.json") or path.split("/")[1] not in marked))
    exact_paths = collections.defaultdict(set)
    for rid in sorted(publication_ids):
        receipt = json_object(store.read(remote.response_path(rid)))
        result = receipt.get("result") if receipt else None
        if (not isinstance(result, dict) or receipt.get("requestId") != rid
                or receipt.get("status") != "OK" or receipt.get("operation") != "publish.prepare"
                or result.get("branch") != remote.PUBLISH_PREFIX + rid
                or "submissionRequestIds" in result):
            continue
        execution = receipt.get("execution")
        request_commit = execution.get("requestCommit") if isinstance(execution, dict) else None
        if isinstance(request_commit, str) and re.fullmatch(r"[0-9a-f]{40}", request_commit):
            exact_paths[request_commit].add(f"factory-requests/{rid}.json")
        commit = result.get("commit")
        if not isinstance(commit, str) or not re.fullmatch(r"[0-9a-f]{40}", commit):
            continue
        for entry in receipt.get("files") or []:
            path = entry.get("path") if isinstance(entry, dict) else None
            if not isinstance(path, str) or not path.startswith("publications/"):
                continue
            sid = path[len("publications/"):]
            if not remote.REQUEST_ID.fullmatch(sid):
                continue
            submitted = json_object(store.read(remote.response_path(sid)))
            payload = submitted.get("result") if submitted else None
            name = payload.get("resultFile") if isinstance(payload, dict) else None
            if isinstance(name, str) and re.fullmatch(r"[A-Za-z0-9_.-]+[.]json", name):
                exact_paths[commit].add(f"docs/legal-knowledge/review/results/{name}")
    objects = set()
    for commit, paths in sorted(exact_paths.items()):
        objects.update(tree_blobs(store, commit, paths).values())
    return prefetch_blobs(store, objects)


def historical_inventory(store, rid, receipt, submissions, marker_owners):
    """Reconstruct diagnostic inventory, never authorize publication or legal reuse.

    The legacy executor atomically wrote the response's files manifest and
    one marker per requested submission. The original prepared commit, not
    the current (possibly synchronized) branch head, independently records
    the inventory. Verify retained staging and the exact prepared tree.
    """
    result = receipt["result"]
    candidates = set(s for s, owner in marker_owners.items() if owner == rid)
    errors = []
    conflicts = []
    manifest = receipt.get("files")
    declared = []
    owner_bytes = rid.encode("ascii")
    owner_digest = hashlib.sha256(owner_bytes).hexdigest()
    if receipt.get("schemaVersion") != "1.0.0" or not isinstance(manifest, list) or not manifest:
        errors.append("LEGACY_MARKER_MANIFEST_UNAVAILABLE")
    else:
        for entry in manifest:
            path = entry.get("path") if isinstance(entry, dict) else None
            if (not isinstance(path, str) or not path.startswith("publications/")
                    or not remote.REQUEST_ID.fullmatch(path[len("publications/"):])
                    or entry.get("bytes") != len(owner_bytes) or entry.get("sha256") != owner_digest):
                conflicts.append("INVALID_LEGACY_MARKER_MANIFEST")
                continue
            declared.append(path[len("publications/"):])
        candidates.update(declared)
        if inventory_ids(declared) is None:
            conflicts.append("INVALID_LEGACY_MARKER_INVENTORY")
        if candidates - set(declared):
            conflicts.append("UNDECLARED_PUBLICATION_MARKER")
    commit = result.get("commit")
    metadata = None
    if isinstance(commit, str) and re.fullmatch(r"[0-9a-f]{40}", commit):
        metadata = exact_git_read(store, "show", "-s", "--format=%H%n%P%n%T%n%B", commit)
    tree = None
    if metadata is None:
        errors.append("PREPARED_COMMIT_UNAVAILABLE")
    else:
        lines = metadata.decode("utf-8", errors="replace").splitlines()
        owner_line = f"Published by the remote factory executor for request {rid}."
        inventory_lines = [line[len("Submissions: "):] for line in lines[3:]
                           if line.startswith("Submissions: ")]
        commit_ids = inventory_ids(inventory_lines[0].split(", ")) if len(inventory_lines) == 1 else None
        if commit_ids:
            candidates.update(commit_ids)
        if (len(lines) < 4 or lines[0] != commit or not re.fullmatch(r"[0-9a-f]{40}", lines[1])
                or not re.fullmatch(r"[0-9a-f]{40}", lines[2])
                or lines[3:].count(owner_line) != 1 or commit_ids is None
                or ("baseCommit" in result and result["baseCommit"] != lines[1])):
            conflicts.append("PREPARED_COMMIT_METADATA_MISMATCH")
        else:
            tree = lines[2]
            if declared and commit_ids != inventory_ids(declared):
                conflicts.append("PREPARED_COMMIT_INVENTORY_MISMATCH")
    # The original request is an additional independent witness when retained.
    execution = receipt.get("execution")
    request_commit = execution.get("requestCommit") if isinstance(execution, dict) else None
    if isinstance(request_commit, str) and re.fullmatch(r"[0-9a-f]{40}", request_commit):
        request_raw = exact_git_read(store, "show", f"{request_commit}:factory-requests/{rid}.json")
        if request_raw is not None:
            request = json_object(request_raw)
            params = request.get("parameters") if request else None
            request_ids = inventory_ids(params.get("submissionRequestIds")) if isinstance(params, dict) else None
            if (hashlib.sha256(request_raw).hexdigest() != receipt.get("requestSha256")
                    or not request or request.get("requestId") != rid
                    or request.get("operation") != "publish.prepare"
                    or request.get("sessionId") != receipt.get("sessionId")
                    or request_ids is None or (declared and request_ids != inventory_ids(declared))):
                conflicts.append("ORIGINAL_REQUEST_MISMATCH")
            if request_ids:
                candidates.update(request_ids)
    # A missing marker or staged payload is a partial reconstruction, not
    # authority to synthesize the missing checkpoint.
    for sid in sorted(candidates):
        if marker_owners.get(sid) != rid:
            if sid in marker_owners:
                conflicts.append(f"FOREIGN_PUBLICATION_MARKER:{sid}")
            else:
                errors.append(f"PUBLICATION_MARKER_MISSING:{sid}")
        if sid not in submissions:
            errors.append(f"STAGED_SUBMISSION_MISSING:{sid}")
            continue
        submitted = json_object(store.read(remote.response_path(sid)))
        if submitted is None:
            errors.append(f"SUBMISSION_RECEIPT_UNAVAILABLE:{sid}")
            continue
        if submitted.get("requestId") != sid or submitted.get("status") != "OK":
            conflicts.append(f"SUBMISSION_RECEIPT_MISMATCH:{sid}")
            continue
        payload = submitted.get("result")
        if not isinstance(payload, dict):
            conflicts.append(f"SUBMISSION_RESULT_INVALID:{sid}")
            continue
        operation = submitted.get("operation")
        if operation == "submit.result":
            name = payload.get("resultFile")
            if not isinstance(name, str) or not re.fullmatch(r"[A-Za-z0-9_.-]+[.]json", name):
                conflicts.append(f"SUBMISSION_RESULT_NAME_INVALID:{sid}")
                continue
            paths = [(f"submissions/{sid}/result.json", f"docs/legal-knowledge/review/results/{name}")]
        else:
            # Older receipts without an explicit inventory are supported for
            # result submissions only. Other operations remain unresolved.
            errors.append(f"LEGACY_SUBMISSION_OPERATION_UNSUPPORTED:{sid}")
            continue
        files = submitted.get("files")
        for stage, target in paths:
            raw = store.read(stage)
            if raw is None:
                errors.append(f"STAGED_PAYLOAD_MISSING:{sid}")
                continue
            bindings = [entry for entry in files if isinstance(entry, dict) and entry.get("path") == stage] if isinstance(files, list) else []
            if (len(bindings) != 1 or bindings[0].get("bytes") != len(raw)
                    or bindings[0].get("sha256") != hashlib.sha256(raw).hexdigest()):
                conflicts.append(f"STAGED_PAYLOAD_BINDING_MISMATCH:{sid}")
                continue
            if tree is None:
                continue
            published = exact_git_read(store, "show", f"{tree}:{target}")
            if published is None:
                errors.append(f"PREPARED_TREE_PAYLOAD_UNAVAILABLE:{sid}")
                continue
            # Historical publication formatted JSON; compare the complete
            # parsed value, not presentation bytes or a proposition digest.
            staged_json, published_json = json_object(raw), json_object(published)
            if (staged_json is None or published_json is None
                    or json.dumps(staged_json, sort_keys=True) != json.dumps(published_json, sort_keys=True)):
                conflicts.append(f"PREPARED_TREE_PAYLOAD_MISMATCH:{sid}")
    status = ("CONTRADICTORY" if conflicts else "PARTIAL" if candidates and errors else
              "UNRECOVERABLE" if errors or not candidates else "VERIFIED_RECONSTRUCTED")
    return {"status": status, "source": "LEGACY_MANIFEST_AND_PREPARED_TREE",
            "candidateSubmissionRequestIds": sorted(candidates),
            "issues": sorted(set(errors + conflicts)), "preparedTree": tree}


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
    # Read every retained marker once so an extra owner marker cannot silently
    # contradict a reconstructed complete manifest. Sampling still bounds rows
    # for deleted publication branches.
    for rid in sorted(markers):
        raw = store.read(f"publications/{rid}")
        try:
            owner = raw.decode("ascii") if raw is not None else ""
        except UnicodeDecodeError:
            owner = ""
        if remote.REQUEST_ID.fullmatch(owner):
            marker_owners[rid] = owner
        else:
            if rid in sampled:
                malformed.append(rid)
    rows = []
    # Retain closed recovery PRs even when their branch was deleted or the
    # marker owner falls outside the ordinary deleted-branch sample.
    retained_owners = set(marker_owners.values())
    closed_recoveries = {rid for rid, pr_rows in by_publication.items()
                         if rid in retained_owners and any(p.get("state") == "closed" for p in pr_rows)
                         and not any(p.get("merged_at") for p in pr_rows)}
    for rid in sorted(set(heads) | closed_recoveries | {marker_owners[s] for s in sampled if s in marker_owners}):
        raw = store.read(remote.response_path(rid))
        try:
            receipt = json.loads(raw) if raw is not None else None
        except (ValueError, UnicodeDecodeError):
            receipt = None
        result = receipt.get("result") if isinstance(receipt, dict) else None
        bound = (isinstance(result, dict) and receipt.get("requestId") == rid
                 and receipt.get("operation") == "publish.prepare" and receipt.get("status") == "OK"
                 and result.get("branch") == remote.PUBLISH_PREFIX + rid)
        declared = inventory_ids(result.get("submissionRequestIds")) if bound else None
        inventory = {"status": "DECLARED" if declared is not None else "UNRECOVERABLE",
                     "source": "PREPARE_RESPONSE" if declared is not None else None,
                     "candidateSubmissionRequestIds": declared or [], "issues": [],
                     "preparedTree": None}
        if bound and "submissionRequestIds" not in result:
            inventory = historical_inventory(store, rid, receipt, submissions, marker_owners)
            if inventory["status"] == "VERIFIED_RECONSTRUCTED":
                declared = inventory["candidateSubmissionRequestIds"]
        elif bound and declared is None:
            inventory["status"] = "CONTRADICTORY"
            inventory["issues"] = ["INVALID_EXPLICIT_SUBMISSION_INVENTORY"]
        marker_mismatches = []
        if declared is not None:
            marker_mismatches = sorted({s for s in declared
                                        if s not in submissions or marker_owners.get(s) != rid}
                                       | {s for s, owner in marker_owners.items()
                                          if owner == rid and s not in declared})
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
                     "submissionRequestIds": declared, "submissionInventory": inventory,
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
            "submissionInventoryStates": dict(sorted(collections.Counter(
                row["submissionInventory"]["status"] for row in rows).items())),
            "publications": rows,
            "limitations": ["Retained store and exact prepared Git objects only; absent historical evidence remains unresolved.",
                            "Reconstructed inventories are diagnostic only and never authorize publication or legal validity.",
                            "PR merge metadata is not proof of main-tree inclusion or legal validity.",
                            "Missing branch owners beyond the marker sample are not classified.",
                            "Snapshots can change during collection; recheck before any repair."]}


def preparation_status(raw, rid, request_sha):
    """Distinguish a bound pre-dispatch refusal from an invalid receipt."""
    if raw is None:
        return "UNANSWERED"
    receipt = json_object(raw)
    if (receipt is None or receipt.get("requestId") != rid
            or receipt.get("requestSha256") != request_sha):
        return "RECEIPT_BINDING_MISMATCH"
    status = receipt.get("status")
    if receipt.get("operation") == "publish.prepare" and status in remote.STATUSES:
        return status
    errors = receipt.get("errors")
    if (receipt.get("operation") is None and status == "INVALID"
            and isinstance(errors, list) and len(errors) == 1
            and isinstance(errors[0], dict) and errors[0].get("code") == "REQUEST_BRANCH_NOT_CLEAN"):
        return "INVALID"
    return "RECEIPT_BINDING_MISMATCH"


PUBLISHABLE_DIGEST_STATES = frozenset({"MATCH", "PARTIAL"})


def input_digest_diagnostic(result, main_read, digest_fn):
    """Match the same input proposition digest check as publish.prepare, not its full validation.

    PARTIAL: some records or dependencies changed, but an ordinary review still holds current items, so
    publish.prepare accepts it when it carries no quality assessments."""
    items = result.get("items") if isinstance(result, dict) else None
    if not isinstance(items, list) or not items:
        return {"state": "UNVERIFIED", "changed": [], "missing": []}
    changed, missing, seen, digests = [], [], set(), {}
    for item in items:
        if not isinstance(item, dict):
            return {"state": "UNVERIFIED", "changed": [], "missing": []}
        pid, expected = item.get("propositionId"), item.get("inputSha256")
        if (not isinstance(pid, str) or not re.fullmatch(r"lk-[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}", pid)
                or pid in seen or not isinstance(expected, str) or not re.fullmatch(r"[0-9a-f]{64}", expected)
                or item.get("digestVersion") != remote.protocol.DIGEST_VERSION):
            return {"state": "UNVERIFIED", "changed": [], "missing": []}
        seen.add(pid)
        raw = main_read(f"{remote.queue.PROP_DIR}/{pid}.json")
        current = json_object(raw)
        if current is None or current.get("id") != pid:
            missing.append(pid)
            continue
        try:
            actual = digest_fn(current)
        except (ValueError, TypeError, KeyError, AttributeError):
            missing.append(pid)
            continue
        digests[pid] = actual
        if actual != expected:
            changed.append(pid)
    outdated = [] if missing else changed_dependencies(result, main_read, digest_fn)
    partial = ((changed or outdated) and not missing and result.get("phase") in remote.REVIEW_PHASES
               and result.get("reviewPurpose") != "ADVERSARIAL"
               and remote.protocol.current_items(result, {**{target: digest for target, digest in bound_dependencies(result)
                                                             if target not in outdated}, **digests}))
    return {"state": ("PARTIAL" if partial else "CHANGED" if changed else "UNVERIFIED" if missing
                      else "DEPENDENCY_CHANGED" if outdated else "MATCH"),
            "changed": sorted(changed), "missing": sorted(missing), "checked": len(seen),
            **({"changedDependencies": outdated} if outdated else {})}


def bound_dependencies(result):
    """Dependency digests a review asserts, as publish.prepare enforces them (protocol 1.0.0 bound none)."""
    if (not isinstance(result, dict) or result.get("protocolVersion") == "1.0.0"
            or result.get("phase") == "IMPROVEMENT" or not isinstance(result.get("items"), list)):
        return []
    return sorted({(target, digest) for item in result["items"] if isinstance(item, dict)
                   and isinstance(item.get("dependencyDigests"), dict)
                   for target, digest in item["dependencyDigests"].items()
                   if re.fullmatch(r"lk-[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}", target)
                   and isinstance(digest, str)})


def changed_dependencies(result, main_read, digest_fn):
    """Dependencies that changed or disappeared on main after the review: publish.prepare refuses the whole batch."""
    outdated = set()
    for target, expected in bound_dependencies(result):
        current = json_object(main_read(f"{remote.queue.PROP_DIR}/{target}.json"))
        try:
            if current is None or digest_fn(current) != expected:
                outdated.add(target)
        except (ValueError, TypeError, KeyError, AttributeError):
            outdated.add(target)
    return sorted(outdated)


def review_only_inventory(receipt, payloads, result_raw):
    """Conservative shape check for ordinary review-only recovery triage.

    The normal Factory executor must still validate authoritative staging,
    independence, fresh evidence, dependencies and the exact publication tree.
    """
    result = receipt["result"]
    corrections = result.get("corrections", [])
    assessments = result.get("assessments", [])
    if not isinstance(corrections, list) or not isinstance(assessments, list):
        return "INVALID_ARTIFACT_INVENTORY"
    if corrections:
        return "CORRECTION_BEARING"
    if (not all(isinstance(a, str) and re.fullmatch(r"qa-[0-9a-f]{64}", a) for a in assessments)
            or len(assessments) != len(set(assessments))):
        return "INVALID_ARTIFACT_INVENTORY"
    prefix = f"submissions/{receipt['requestId']}/"
    expected = {prefix + "result.json"}
    expected.update(prefix + f"assessments/{a}.json" for a in assessments)
    if payloads != expected:
        return "INVALID_ARTIFACT_INVENTORY"
    staged = json_object(result_raw)
    actor = staged.get("actor") if staged else None
    if (not isinstance(actor, dict) or actor.get("role") != "REVIEWER"
            or actor.get("sessionId") != receipt.get("sessionId")
            or staged.get("packageId") != result.get("packageId")
            or staged.get("phase") not in remote.REVIEW_PHASES
            or staged.get("phase") != result.get("phase")
            or not isinstance(staged.get("items"), list) or not staged["items"]):
        return "REVIEW_BINDING_UNVERIFIED"
    return "REVIEW_ONLY"


def staged_recovery_triage(row):
    """Prioritize inspection; never authorize a prepare or imply legal validity."""
    blockers = []
    if row.get("operation") != "submit.result":
        blockers.append("SPECIALIZED_SUBMISSION_REQUIRES_PROTOCOL")
    if row.get("state") != "NO_PREPARE_REQUEST_OBSERVED":
        blockers.append(row.get("state", "SUBMISSION_STATE_UNKNOWN"))
    if row.get("preparationInventoryComplete") is not True:
        blockers.append("PREPARATION_HISTORY_INCOMPLETE")
    if row.get("stagedBytesVerified") is not True or row.get("originalRequestVerified") is not True:
        blockers.append("ACCEPTED_SUBMISSION_BINDING_UNVERIFIED")
    artifact = row.get("reviewOnlyInventory")
    if artifact != "REVIEW_ONLY":
        blockers.append(artifact or "REVIEW_ARTIFACT_INVENTORY_UNVERIFIED")
    if (row.get("claimState") != "QUEUED" or row.get("claimRole") != "REVIEWER"
            or row.get("claimLiveNow") is not False or row.get("laterClaimFences") != []):
        blockers.append("CLAIM_RECONCILIATION_REQUIRED")
    paths = row.get("mainPaths")
    if not paths or any(v != "ABSENT" for v in paths.values()):
        blockers.append("MAIN_PATH_RECONCILIATION_REQUIRED")
    digest = row.get("inputDigestCheck", {}).get("state")
    if digest not in PUBLISHABLE_DIGEST_STATES:
        blockers.append({"CHANGED": "INPUT_DIGEST_CHANGED", "DEPENDENCY_CHANGED": "REVIEW_DEPENDENCY_CHANGED"}.get(
            digest, "INPUT_DIGEST_UNVERIFIED"))
    return {"state": "REQUIRES_RECONCILIATION" if blockers else "CANDIDATE_FOR_PREPARE_CHECKS",
            "blockers": sorted(set(blockers))}


def lease_live(claim, now):
    """Whether a ledger claim holds an unexpired lease; None if its expiry is unreadable."""
    try:
        return claim.get("state") in claims.ACTIVE and claims._parse(claim["expiresAt"]) > now
    except (ValueError, TypeError, KeyError):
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
        row["claimLiveNow"] = lease_live(claim, now)
        later = [c for c in ledger if c.get("packageId") == package
                 and type(c.get("fence")) is int and c["fence"] > fence]
        row["laterClaimFences"] = sorted(c["fence"] for c in later)
        # Unreadable expiry counts as live: only a lease known to be over stops holding publication back.
        row["laterLiveClaimFences"] = sorted(c["fence"] for c in later if lease_live(c, now) is not False)
        # Blindness also holds for an earlier claim: never publish while another session's lease on
        # the package is live, so that reviewer cannot read this verdict on main before submitting.
        row["otherLiveClaimFences"] = sorted(
            c["fence"] for c in ledger if c.get("packageId") == package and type(c.get("fence")) is int
            and c.get("session") != receipt["sessionId"] and lease_live(c, now) is not False)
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
    if operation == "submit.result":
        row["reviewOnlyInventory"] = review_only_inventory(receipt, payloads, bound[prefix + "result.json"])
        row["inputDigestCheck"] = input_digest_diagnostic(
            json_object(bound[prefix + "result.json"]), main_read, remote.queue.review_module().proposition_digest)
        if row["inputDigestCheck"]["state"] == "PARTIAL" and len(targets) > 1:
            row["inputDigestCheck"]["state"] = "CHANGED"  # with quality assessments a review stays all or nothing
    # Advisory aggregation only: preserve the entire accepted review package. A later claim on the same
    # package (such as the independent second review) defers it while that lease is live, so it is not
    # published under an ongoing blind review; a finished one does not undo this accepted submission.
    if (operation == "submit.result" and row.get("claimRole") == "REVIEWER"
            and not row.get("laterLiveClaimFences") and row.get("otherLiveClaimFences") == []):
        reviewed = json_object(bound[prefix + "result.json"])
        if (reviewed and reviewed.get("phase") in remote.REVIEW_PHASES
                and row.get("reviewOnlyInventory") == "REVIEW_ONLY"
                and not result.get("corrections") and reviewed.get("blocked") == []
                and row["inputDigestCheck"]["state"] in PUBLISHABLE_DIGEST_STATES):
            members = sorted(item["propositionId"] for item in reviewed["items"])
            if sorted(reviewed.get("assigned", [])) == members:
                try:
                    accepted_at = claims._parse(execution["completedAt"])
                    if accepted_at <= now:
                        row["reviewPropositionIds"] = members
                        row["acceptedAt"] = remote.stamp(accepted_at)
                        row["reviewFileCount"] = len(targets)
                        row["reviewTargetPaths"] = sorted(targets)
                except (KeyError, ValueError, TypeError, AttributeError):
                    pass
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
    # Hydrate request files before git grep: otherwise each missing blob can
    # initiate its own promisor fetch across hundreds of request tips.
    request_objects = set()
    for head in heads:
        request_objects.update(tree_blobs(store, head, [remote.REQUEST_DIR + "/"]).values())
    prefetch_blobs(store, request_objects)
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
                receipt_raw = store.read(remote.response_path(rid))
                receipt = json_object(receipt_raw)
                status = preparation_status(receipt_raw, rid, identity[1])
                if status == "RECEIPT_BINDING_MISMATCH":
                    complete = False
                for submission in set(submissions) & set(ids):
                    history[submission].append({"requestId": rid, "status": status,
                                                "sessionId": request.get("sessionId"),
                                                "submissionCount": len(submissions),
                                                "errors": [e.get("code") for e in (receipt or {}).get("errors", [])
                                                           if isinstance(e, dict)]})
    main_paths = set(git("ls-tree", "-r", "--name-only", "-z", main_commit, "--",
                         "docs/legal-knowledge/review/", remote.queue.PROP_DIR + "/").stdout.decode().split("\0"))
    # Hydrate only proposition blobs referenced by sampled immutable result files.
    proposition_paths = set()
    for rid in ids:
        result = json_object(store.read(f"submissions/{rid}/result.json"))
        items = result.get("items") if result else None
        proposition_paths.update(f"{remote.queue.PROP_DIR}/{target}.json" for target, _ in bound_dependencies(result))
        if isinstance(items, list):
            for item in items:
                pid = item.get("propositionId") if isinstance(item, dict) else None
                if isinstance(pid, str) and re.fullmatch(r"lk-[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}", pid):
                    proposition_paths.add(f"{remote.queue.PROP_DIR}/{pid}.json")
    if proposition_paths:
        prefetch_blobs(store, tree_blobs(store, main_commit, sorted(proposition_paths)).values())
    main_cache = {}
    def main_read(path):
        if path not in main_cache:
            main_cache[path] = git("cat-file", "blob", f"{main_commit}:{path}").stdout if path in main_paths else None
        return main_cache[path]
    now = datetime.datetime.now(datetime.timezone.utc)
    rows = [staged_diagnostic(store, rid, ledger["claims"], request_read, main_read,
                              sorted(history[rid], key=lambda p: p["requestId"]), complete, now) for rid in ids]
    for row in rows:
        row["recoveryTriage"] = staged_recovery_triage(row)
    candidate_ids = sorted(row["submissionRequestId"] for row in rows
                           if row["recoveryTriage"]["state"] == "CANDIDATE_FOR_PREPARE_CHECKS")
    return {"mainCommit": main_commit, "claimCommit": claim_commit, "requestTipCount": len(heads),
            "preparationInventoryCompleteForRetainedTips": complete, "classified": len(rows),
            "states": dict(sorted(collections.Counter(row["state"] for row in rows).items())),
            "inputDigestStates": dict(sorted(collections.Counter(
                row.get("inputDigestCheck", {}).get("state", "NOT_CHECKED") for row in rows).items())),
            "recoveryTriage": {"candidateSubmissionRequestIds": candidate_ids,
                               "candidateCount": len(candidate_ids),
                               "states": dict(sorted(collections.Counter(
                                   row["recoveryTriage"]["state"] for row in rows).items())),
                               "blockers": dict(sorted(collections.Counter(
                                   blocker for row in rows for blocker in row["recoveryTriage"]["blockers"]).items()))},
            "rows": rows, "recovered": 0,
            "limitations": ["Retained request tips only; deleted branches and pruned records are not reconstructed.",
                            "Claim state is current, not a reconstruction of historical lease validity.",
                            "Candidate IDs are inspection priorities, not authorization or proof of eligibility.",
                            "No semantic freshness, independence or publication eligibility is asserted."]}


BULK_SESSION = "flie-bulk-publication"
BULK_MAX_FILES = 280
BULK_SPLIT_ERRORS = {"PUBLICATION_CHECKS_FAILED", "DIGEST_CHANGED", "PUBLICATION_EVIDENCE_BINDING_INVALID",
                     "DUPLICATE_SUBMISSION", "RESULT_SUBMISSION_NOT_BOUND"}


# A bulk preparation refused because a session explicitly published some of its submissions meanwhile stored
# nothing for the others: they were never published and become ordinary candidates again. Bounded per submission,
# so a race that keeps recurring for an unexplained reason ends in quarantine rather than an endless retry.
BULK_RACE_ERRORS = {"ALREADY_STORED", "ALREADY_PUBLISHED"}
BULK_RACE_RETRY_LIMIT = 3
# One run admits at most this many batches; publish.prepare answers each in about 60-90 s.
BULK_MAX_BATCHES_PER_RUN = 4
BULK_ADMITTED_TRIGGERS = frozenset({"TARGET_REACHED", "SUBMISSION_LIMIT", "AGE_LIMIT", "SPLIT_RETRY"})


BULK_DEFAULT_TARGET = 100
BULK_DEFAULT_MAXIMUM = 100
BULK_DEFAULT_MAX_AGE_SECONDS = 3600


def bulk_publication_settings(env=None):
    """Use one validated policy for admission and read-only health reporting.

    Empty repository variables use defaults. An invalid explicit setting
    fails closed rather than silently admitting a differently sized batch.
    Explicit publication requests retain their protocol limits.
    """
    env = os.environ if env is None else env

    def integer(name, default, low, high):
        raw = env.get(name, "")
        if raw == "":
            return default
        if not isinstance(raw, str) or not re.fullmatch(r"[0-9]{1,6}", raw):
            raise ValueError(f"{name} must be an integer in {low}..{high}")
        value = int(raw)
        if not low <= value <= high:
            raise ValueError(f"{name} must be in {low}..{high}")
        return value

    maximum = integer("FLIE_FACTORY_BULK_MAX_PROPOSITIONS", BULK_DEFAULT_MAXIMUM,
                      25, remote.MAX_EXPANDED_PUBLICATION_RECORDS)
    target = integer("FLIE_FACTORY_BULK_TARGET_PROPOSITIONS", BULK_DEFAULT_TARGET,
                     1, maximum)
    if target > maximum:
        raise ValueError("bulk target cannot exceed maximum propositions")
    max_age = integer("FLIE_FACTORY_BULK_MAX_AGE_SECONDS", BULK_DEFAULT_MAX_AGE_SECONDS,
                      60, 86400)
    return {"target": target, "maximum": maximum, "max_age_seconds": max_age}


def review_publication_plan(staged, now, target=BULK_DEFAULT_TARGET,
                            maximum=BULK_DEFAULT_MAXIMUM, max_age_seconds=BULK_DEFAULT_MAX_AGE_SECONDS,
                            exclude=(), reserved=None):
    """Plan authenticated ordinary reviews, never transfer claims.

    Only deterministic automatic refusals can be retried in strictly smaller
    groups. Unanswered, successful, manual or ambiguous attempts are excluded.
    A bulk refusal that only lost a publication race is no attempt at all for
    the submissions it did not publish. ``exclude`` names submissions already
    planned in this run; ``reserved`` is their (propositions, paths) union, so
    a later batch obeys the same overlap rule as a member of the earlier one.
    """
    plan = {"advisoryOnly": True, "targetPropositions": target,
            "maximumPropositions": maximum, "maxAgeSeconds": max_age_seconds,
            "submissionRequestIds": [], "propositionCount": 0, "fileCount": 0,
            "oldestAgeSeconds": None, "trigger": "WAIT",
            "overlappingSubmissions": [], "deferredSubmissions": [],
            "quarantinedSubmissions": []}
    if not staged.get("sampleComplete") or not staged.get("preparationInventoryCompleteForRetainedTips"):
        plan["trigger"] = "INVENTORY_INCOMPLETE"
        return plan
    candidates, retries = [], {}
    exclude = set(exclude)
    for row in staged["rows"]:
        rid = row["submissionRequestId"]
        if rid in exclude or not row.get("reviewPropositionIds") or not row.get("acceptedAt"):
            continue
        files = row.get("reviewFileCount")
        if type(files) is not int or not 1 <= files <= BULK_MAX_FILES:
            plan["deferredSubmissions"].append(rid)
            continue
        candidate = (claims._parse(row["acceptedAt"]), rid, set(row["reviewPropositionIds"]), files,
                     frozenset(row.get("reviewTargetPaths") or ()))
        if row.get("state") == "NO_PREPARE_REQUEST_OBSERVED":
            candidates.append(candidate)
        elif row.get("state") == "PREPARE_NON_OK_RECORDED":
            attempts = row.get("preparations", [])
            races = [p for p in attempts if p.get("sessionId") == BULK_SESSION and p.get("status") == "CONFLICT"
                     and p.get("errors") and set(p["errors"]) <= BULK_RACE_ERRORS]
            if races:
                if len(races) >= BULK_RACE_RETRY_LIMIT:
                    plan["quarantinedSubmissions"].append(rid)
                    continue
                attempts = [p for p in attempts if p not in races]
                if not attempts:
                    candidates.append(candidate)
                    continue
            if (not attempts or any(p.get("sessionId") != BULK_SESSION
                    or p.get("status") not in {"FAILED", "STALE", "CONFLICT"}
                    or not p.get("errors") or not set(p["errors"]) <= BULK_SPLIT_ERRORS
                    or type(p.get("submissionCount")) is not int
                    or p["submissionCount"] < 2 for p in attempts)):
                plan["quarantinedSubmissions"].append(rid)
                continue
            smallest = min(attempts, key=lambda p: (p["submissionCount"], p["requestId"]))
            retries.setdefault((smallest["submissionCount"] // 2, smallest["requestId"]), []).append(candidate)
    def select(group, limit):
        # Independent reviews of the same propositions (the policy's A/B pair) may share a batch:
        # both bind the same unchanged input digests and write distinct append-only files, so one
        # PR lands a complete package. Overlap is refused only when the staged paths collide
        # (or are unknown), and the record budget counts every submission's propositions.
        picked, overlaps, deferred = [], [], []
        members, files, records, paths = set(), 0, 0, set()
        held_members, held_paths = reserved or (set(), set())
        for accepted_at, rid, ids, count, targets in sorted(group, key=lambda c: (c[0], c[1])):
            if ((members & ids and (not targets or paths & targets))
                    or (held_members & ids and (not targets or held_paths & targets))):
                overlaps.append(rid)
                continue
            if (len(members | ids) > maximum or len(picked) >= limit or files + count > BULK_MAX_FILES
                    or records + len(ids) > remote.MAX_EXPANDED_PUBLICATION_RECORDS):
                deferred.append(rid)
                continue
            picked.append((accepted_at, rid))
            members.update(ids)
            paths.update(targets)
            files += count
            records += len(ids)
        return picked, members, files, overlaps, deferred
    picked, members, files, overlaps, deferred = select(candidates, remote.MAX_PUBLICATION_SUBMISSIONS)
    age = int((now - picked[0][0]).total_seconds()) if picked else None
    trigger = "WAIT"
    if len(members) >= target:
        trigger = "TARGET_REACHED"
    elif len(picked) >= remote.MAX_PUBLICATION_SUBMISSIONS:
        trigger = "SUBMISSION_LIMIT"
    elif picked and age >= max_age_seconds:
        trigger = "AGE_LIMIT"
    # Oldest first across both groups: a steady flow of new reviews must not keep retries waiting. Retries stay
    # bounded, because every refusal at least halves the batch and a refused single review is quarantined.
    if retries and (trigger == "WAIT" or min(c[0] for group in retries.values() for c in group) < picked[0][0]):
        limit, parent = min(retries, key=lambda k: (min(c[0] for c in retries[k]), k))
        picked, members, files, overlaps, deferred = select(retries[(limit, parent)], limit)
        age = int((now - picked[0][0]).total_seconds()) if picked else None
        if picked:
            trigger = "SPLIT_RETRY"
            plan["splitParentRequestId"] = parent
    plan.update(submissionRequestIds=[rid for _, rid in picked],
                propositionCount=len(members), fileCount=files,
                oldestAgeSeconds=age, trigger=trigger, overlappingSubmissions=overlaps)
    # Name what the other group still holds too: a follow-up run starts only while something is deferred.
    settled = set(plan["submissionRequestIds"]) | set(overlaps) | set(deferred)
    waiting = [c for group in [candidates, *retries.values()] for c in group if c[1] not in settled]
    plan["deferredSubmissions"].extend(deferred + [c[1] for c in sorted(waiting, key=lambda c: (c[0], c[1]))])
    return plan


def review_publication_plans(staged, now, target=BULK_DEFAULT_TARGET, maximum=BULK_DEFAULT_MAXIMUM,
                             max_age_seconds=BULK_DEFAULT_MAX_AGE_SECONDS, batches=BULK_MAX_BATCHES_PER_RUN):
    """Plan up to ``batches`` disjoint batches from one staged snapshot.

    Returns (admitted plans, residual plan). The first plan is exactly
    review_publication_plan's. Each further batch is planned from the same rows
    without the submissions already picked, under every rule of a single plan,
    and is admitted only when it triggers by itself: small leftovers still wait
    for the age rule. The residual plan names what the run leaves waiting.
    """
    plans, picked, members, paths = [], set(), set(), set()
    rows = {row["submissionRequestId"]: row for row in staged.get("rows", [])}
    while True:
        plan = review_publication_plan(staged, now, target, maximum, max_age_seconds,
                                       exclude=picked, reserved=(members, paths) if plans else None)
        if (len(plans) >= batches or plan["trigger"] not in BULK_ADMITTED_TRIGGERS
                or not plan["submissionRequestIds"]):
            return plans, plan
        plans.append(plan)
        for rid in plan["submissionRequestIds"]:
            picked.add(rid)
            members.update(rows[rid]["reviewPropositionIds"])
            targets = rows[rid].get("reviewTargetPaths")
            paths.update(targets or ())


def exact_tree_entries(store, commit, paths):
    """Return mode/type/object identity at exact literal paths; None on unreadable tree."""
    raw = exact_git_read(store, "--literal-pathspecs", "ls-tree", "-r", "-z", commit,
                         "--", *sorted(paths))
    if raw is None:
        return None
    entries = {}
    for entry in raw.split(b"\0"):
        if not entry:
            continue
        metadata, path = entry.split(b"\t", 1)
        path = path.decode("utf-8")
        if path not in paths or path in entries:
            raise ValueError("unexpected exact-tree path")
        entries[path] = metadata.decode("ascii")
    return entries


def prepared_path_inventory(store, row):
    """Independently bind the receipt's path inventory to its original commit."""
    rid = row["publicationRequestId"]
    receipt = json_object(store.read(remote.response_path(rid)))
    result = receipt.get("result") if receipt else None
    if (not isinstance(result, dict) or receipt.get("requestId") != rid
            or receipt.get("operation") != "publish.prepare" or receipt.get("status") != "OK"
            or result.get("branch") != remote.PUBLISH_PREFIX + rid):
        return None, "PREPARE_RECEIPT_INVALID"
    commit, base, paths = result.get("commit"), result.get("baseCommit"), result.get("changedFiles")
    if (not all(isinstance(x, str) and re.fullmatch(r"[0-9a-f]{40}", x) for x in (commit, base))
            or commit != row.get("preparedCommit") or not isinstance(paths, list) or not paths
            or not all(isinstance(p, str) and p and not p.startswith("/")
                       and "\0" not in p and str(pathlib.PurePosixPath(p)) == p
                       and not {"..", "."} & set(pathlib.PurePosixPath(p).parts) for p in paths)
            or len(paths) != len(set(paths))):
        return None, "PREPARE_PATH_INVENTORY_INVALID"
    metadata = exact_git_read(store, "show", "-s", "--format=%H%n%P%n%B", commit)
    changed = exact_git_read(store, "diff-tree", "--no-commit-id", "--name-only", "-r", "-z",
                             "--no-renames", base, commit)
    if metadata is None or changed is None:
        return None, "PREPARED_OBJECT_UNAVAILABLE"
    lines = metadata.decode("utf-8", errors="replace").splitlines()
    trailer = [line[len("Submissions: "):] for line in lines[2:] if line.startswith("Submissions: ")]
    if (len(lines) < 3 or lines[:2] != [commit, base]
            or lines[2:].count(f"Published by the remote factory executor for request {rid}.") != 1
            or len(trailer) != 1 or inventory_ids(trailer[0].split(", ")) != row.get("submissionRequestIds")):
        return None, "PREPARED_COMMIT_BINDING_MISMATCH"
    actual = {p.decode("utf-8") for p in changed.split(b"\0") if p}
    if set(paths) != actual:
        return None, "PREPARED_PATH_INVENTORY_MISMATCH"
    entries = exact_tree_entries(store, commit, actual)
    if entries is None:
        return None, "PREPARED_OBJECT_UNAVAILABLE"
    return (actual, entries), None


def merged_tree_reconciliation(store, publications, pulls, main_commit):
    """Verify recorded merges against immutable trees, never mutate ledger or infer legal validity.

    Compare the original prepared paths at the recorded merge and current main.
    A legitimate synchronized revision may differ; differences are evidence for
    follow-up, not a finding of failed publication.
    """
    ancestry = exact_git_read(store, "rev-list", main_commit)
    ancestors = set(ancestry.decode("ascii").splitlines()) if ancestry is not None else None
    by_number = {p["number"]: p for p in pulls if type(p.get("number")) is int}
    candidates = []
    all_paths = set()
    for row in publications:
        if row["state"] != "MERGED_PR_RECORDED":
            continue
        evidence = {"publicationRequestId": row["publicationRequestId"],
                    "mergedPullRequests": row["mergedPullRequests"], "state": "MERGE_PROVENANCE_UNKNOWN"}
        candidates.append((evidence, None, None))
        if len(row["mergedPullRequests"]) != 1:
            evidence["state"] = "MERGE_PROVENANCE_AMBIGUOUS"
            continue
        pull = by_number.get(row["mergedPullRequests"][0], {})
        merge = pull.get("merge_commit_sha")
        if not isinstance(merge, str) or not re.fullmatch(r"[0-9a-f]{40}", merge) or ancestors is None:
            continue
        evidence["mergeCommit"] = merge
        if merge not in ancestors:
            evidence["state"] = "MERGE_NOT_IN_PINNED_MAIN"
            continue
        inventory, issue = prepared_path_inventory(store, row)
        if issue:
            evidence["state"] = issue
            continue
        paths, prepared = inventory
        all_paths.update(paths)
        candidates[-1] = (evidence, paths, prepared)
    # Resolve current main once, in bounded literal-path batches; no file content is loaded.
    main_entries = {}
    main_available = True
    ordered = sorted(all_paths)
    for start in range(0, len(ordered), 128):
        entries = exact_tree_entries(store, main_commit, set(ordered[start:start + 128]))
        if entries is None:
            main_available = False
            break
        main_entries.update(entries)
    for evidence, paths, prepared in candidates:
        if paths is None:
            continue
        merged = exact_tree_entries(store, evidence["mergeCommit"], paths)
        if merged is None or not main_available:
            evidence["state"] = "TREE_EVIDENCE_UNAVAILABLE"
            continue
        merge_differences = sorted(p for p in paths if prepared.get(p) != merged.get(p))
        main_differences = sorted(p for p in paths if prepared.get(p) != main_entries.get(p))
        evidence.update(pathCount=len(paths), mergeDifferencePaths=merge_differences,
                        mainDifferencePaths=main_differences)
        if merge_differences:
            evidence["state"] = "PREPARED_PATHS_DIFFER_AT_MERGE"
        elif main_differences:
            evidence["state"] = "PREPARED_PATHS_PRESENT_AT_MERGE_MAIN_DIVERGED"
        else:
            evidence["state"] = "PREPARED_PATHS_PRESENT_AT_MERGE_AND_MAIN"
    rows = [evidence for evidence, _, _ in candidates]
    return {"mainCommit": main_commit, "classified": len(rows),
            "states": dict(sorted(collections.Counter(row["state"] for row in rows).items())),
            "rows": rows,
            "limitations": ["Prepared-path identity only; not a complete merge or synchronized-tree equivalence proof.",
                            "Differences may reflect legitimate synchronization or later changes.",
                            "No ledger synchronization, claim transition or legal validity inferred."]}


def original_claim_observation(store, sid, ledger, now):
    """Report a historical fence without transitioning it or inferring completion."""
    out = {"submissionRequestId": sid, "state": "CLAIM_BINDING_UNKNOWN"}
    receipt = json_object(store.read(remote.response_path(sid)))
    if (not receipt or receipt.get("requestId") != sid or receipt.get("operation") != "submit.result"
            or receipt.get("status") != "OK" or not isinstance(receipt.get("result"), dict)):
        return out
    summary = receipt["result"]
    commit = (receipt.get("execution") or {}).get("requestCommit")
    if not isinstance(commit, str) or not re.fullmatch(r"[0-9a-f]{40}", commit):
        return out
    raw = exact_git_read(store, "show", f"{commit}:{remote.REQUEST_DIR}/{sid}.json")
    request = json_object(raw)
    if (not request or hashlib.sha256(raw).hexdigest() != receipt.get("requestSha256")
            or request.get("requestId") != sid or request.get("operation") != "submit.result"
            or request.get("sessionId") != receipt.get("sessionId")
            or not isinstance(request.get("parameters"), dict)):
        return out
    params = request["parameters"]
    fence, package, session = params.get("fence"), summary.get("packageId"), receipt.get("sessionId")
    if (type(fence) is not int or fence < 1 or not isinstance(package, str)
            or not isinstance(session, str) or ("fence" in summary and summary["fence"] != fence)):
        return out
    result = params.get("result")
    staged_path = f"submissions/{sid}/result.json"
    staged = store.read(staged_path)
    files = receipt.get("files")
    bindings = [f for f in files if isinstance(f, dict) and f.get("path") == staged_path] if isinstance(files, list) else []
    if (not isinstance(result, dict) or result.get("packageId") != package
            or not isinstance(result.get("actor"), dict) or result["actor"].get("sessionId") != session
            or result["actor"].get("role") != "REVIEWER" or staged is None or len(bindings) != 1
            or bindings[0].get("sha256") != hashlib.sha256(staged).hexdigest()
            or bindings[0].get("bytes") != len(staged) or json_object(staged) != result):
        return out
    out.update(packageId=package, fence=fence, sessionId=session)
    matches = [c for c in ledger if c.get("packageId") == package and c.get("session") == session
               and c.get("fence") == fence and c.get("role") == "REVIEWER"]
    if len(matches) != 1:
        return out
    claim = matches[0]
    out.update(claimState=claim.get("state"), completion=claim.get("completion"), expiresAt=claim.get("expiresAt"))
    expired = any(h.get("actor") == "ledger" and h.get("to") == "QUEUED"
                  and h.get("reason") == "lease expired" for h in claim.get("history", []))
    if claim.get("state") in claims.ACTIVE:
        try:
            expired = claims._parse(claim["expiresAt"]) <= now
        except (ValueError, KeyError, TypeError):
            return out
    if expired and claim.get("state") != "COMPLETE":
        out.update(state="EXPIRED_FENCE", completionTransition="NO_SUPPORTED_EXPIRED_FENCE_COMPLETION")
    elif claim.get("state") == "COMPLETE":
        out["state"] = "COMPLETE_RECORDED"
    elif claim.get("state") in claims.ACTIVE:
        out.update(state="LIVE_FENCE", completionTransition="ORIGINAL_LIVE_OWNER_REQUIRED")
    else:
        out["state"] = "NON_LIVE_FENCE"
    return out


def historical_content_reconciliation(store, publications, pulls, main_commit, ledger, now):
    """Compare verified append-only result additions, not legal validity or claim completion."""
    # PR pagination is independent of immutable Git tree evidence. Retain the
    # incomplete publication state, but still reconcile the exact result paths.
    eligible = {"PREPARED_PR_CLOSED_WITHOUT_MERGE", "PREPARED_BRANCH_MISSING",
                "PREPARED_WITHOUT_PR", "OPEN_PR_AT_OBSERVED_HEAD", "OPEN_PR_HEAD_MISMATCH",
                "PR_INVENTORY_INCOMPLETE"}
    rows, candidates, paths_all = [], [], set()
    merged_pulls = collections.defaultdict(list)
    for pull in pulls:
        if pull.get("merged_at") and (pull.get("base") or {}).get("ref") == "main":
            merged_pulls[pull.get("merge_commit_sha")].append(pull.get("number"))
    for row in publications:
        if row["state"] not in eligible or row.get("markerMismatches") or not row.get("submissionRequestIds"):
            continue
        evidence = {"publicationRequestId": row["publicationRequestId"],
                    "publicationState": row["state"], "state": "PREPARED_INVENTORY_UNKNOWN",
                    "attribution": "NOT_ESTABLISHED"}
        rows.append(evidence)
        inventory, issue = prepared_path_inventory(store, row)
        if issue:
            evidence["state"] = issue
            continue
        paths, prepared = inventory
        if (not paths or set(prepared) != paths
                or any(not p.startswith(remote.queue.RESULTS + "/") or not p.endswith(".json")
                       or not prepared[p].startswith("100644 blob ") for p in paths)):
            evidence["state"] = "NOT_IMMUTABLE_RESULT_ONLY"
            continue
        receipt = json_object(store.read(remote.response_path(row["publicationRequestId"])))
        base_entries = exact_tree_entries(store, receipt["result"]["baseCommit"], paths)
        if base_entries is None:
            evidence["state"] = "PREPARED_OBJECT_UNAVAILABLE"
            continue
        if base_entries:
            evidence["state"] = "NOT_APPEND_ONLY_ADDITION"
            continue
        paths_all.update(paths)
        candidates.append((row, evidence, paths, prepared))
    main_entries = {}
    ordered = sorted(paths_all)
    for start in range(0, len(ordered), 128):
        entries = exact_tree_entries(store, main_commit, set(ordered[start:start + 128]))
        if entries is None:
            for _, evidence, _, _ in candidates:
                evidence["state"] = "MAIN_TREE_UNAVAILABLE"
            break
        main_entries.update(entries)
    else:
        for row, evidence, paths, prepared in candidates:
            matched = sum(main_entries.get(p) == prepared[p] for p in paths)
            evidence.update(pathCount=len(paths), matchedPathCount=matched)
            if matched != len(paths):
                evidence["state"] = "PARTIAL_OR_ABSENT_IN_MAIN"
                continue
            evidence["state"] = "EXACT_CONTENT_IN_MAIN"
            evidence["claims"] = [original_claim_observation(store, sid, ledger, now)
                                  for sid in row["submissionRequestIds"]]
            evidence["recoveryDisposition"] = "DO_NOT_REPUBLISH_IDENTICAL_CONTENT"
            # Locate the actual first-parent introduction, never a later no-op.
            history = exact_git_read(store, "--literal-pathspecs", "log", "--first-parent",
                                     "--format=%H", "--max-count=20", main_commit, "--", min(paths))
            evidence["historicalMergeState"] = "HISTORY_UNAVAILABLE" if history is None else "NOT_LOCATED_IN_BOUNDED_HISTORY"
            if history is None:
                continue
            for line in history.decode("ascii").splitlines():
                if not re.fullmatch(r"[0-9a-f]{40}", line):
                    continue
                metadata = exact_git_read(store, "show", "-s", "--format=%H%n%P%n%B", line)
                if metadata is None:
                    continue
                lines = metadata.decode("utf-8", errors="replace").splitlines()
                if len(lines) < 2 or lines[0] != line or not lines[1].split():
                    continue
                before = exact_tree_entries(store, lines[1].split()[0], paths)
                after = exact_tree_entries(store, line, paths)
                if before is None or after is None or after != prepared or before:
                    continue
                evidence.update(historicalMergeState="EXACT_INTRODUCTION_LOCATED",
                                introductionCommit=line, mergedPullRequests=sorted(
                                    n for n in merged_pulls.get(line, []) if type(n) is int))
                rid = row["publicationRequestId"]
                owners = [s for s in lines[2:] if s.startswith("Published by the remote factory executor for request ")]
                submissions = [s[len("Submissions: "):] for s in lines[2:] if s.startswith("Submissions: ")]
                wanted = f"Published by the remote factory executor for request {rid}."
                if owners == [wanted] and len(submissions) == 1 and inventory_ids(
                        submissions[0].split(", ")) == row["submissionRequestIds"]:
                    evidence["attribution"] = "EXACT_COMMIT_TRAILERS"
                else:
                    ancestor = exact_git_read(store, "merge-base", row["preparedCommit"], line)
                    if ancestor is not None and ancestor.decode("ascii").strip() == row["preparedCommit"]:
                        evidence["attribution"] = "ORIGINAL_PREPARED_COMMIT_ANCESTRY"
                    elif owners or submissions:
                        evidence["attribution"] = "DIFFERENT_OR_AMBIGUOUS_TRAILERS"
                    else:
                        evidence["attribution"] = "EXACT_CONTENT_ONLY"
                break
    return {"mainCommit": main_commit, "classified": len(rows),
            "states": dict(sorted(collections.Counter(r["state"] for r in rows).items())),
            "rows": rows, "limitations": [
                "Only verified append-only result additions and bounded first-parent history are compared.",
                "Exact content, commit attribution and claim lifecycle are distinct observations.",
                "Incomplete PR inventory does not establish PR absence; listed merge PRs may be incomplete.",
                "An expired fence cannot be completed by the existing claims.complete operation.",
                "No ledger changes, claim completions, legal validity or finding closure inferred."]}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--remote", default="origin")
    args = parser.parse_args()
    repository = os.environ["GITHUB_REPOSITORY"]
    store = Store(ROOT, args.remote, remote.RESPONSE_BRANCH)
    store.refresh()
    heads = publication_heads(ROOT, args.remote)
    pulls, complete = pull_inventory(repository, os.environ["GITHUB_TOKEN"])
    started = time.monotonic()
    prefetch_publication_evidence(store, heads)
    print(f"Publication evidence prefetched in {time.monotonic() - started:.1f}s", file=sys.stderr, flush=True)
    phase = time.monotonic()
    report = reconcile(store, heads, pulls, complete, repository)
    print(f"Publication inventories reconciled in {time.monotonic() - phase:.1f}s",
          file=sys.stderr, flush=True)
    phase = time.monotonic()
    main_commit = subprocess.run(["git", "rev-parse", "HEAD"], cwd=ROOT, env=git_env(),
                                 check=True, capture_output=True, text=True).stdout.strip()
    report["mergedTreeReconciliation"] = merged_tree_reconciliation(store, report["publications"], pulls, main_commit)
    print(f"Merged publication trees reconciled in {time.monotonic() - phase:.1f}s", file=sys.stderr, flush=True)
    phase = time.monotonic()
    claim_commit, ledger = claims.GitBackend(ROOT, args.remote, remote.CLAIMS_BRANCH).fetch()
    report["historicalContentReconciliation"] = historical_content_reconciliation(
        store, report["publications"], pulls, main_commit, ledger["claims"], datetime.datetime.now(datetime.timezone.utc))
    report["historicalContentReconciliation"]["claimCommit"] = claim_commit
    report["stagedReconciliation"] = staged_report(store, ROOT, args.remote, main_commit,
                                                   report["stagedWithoutMarkerSample"])
    report["stagedReconciliation"]["sampleComplete"] = (
        report["stagedWithoutMarkerCount"] == report["stagedReconciliation"]["classified"])
    print(f"Staged submissions reconciled in {time.monotonic() - phase:.1f}s", file=sys.stderr, flush=True)
    report["reviewPublicationPlan"] = review_publication_plan(
        report["stagedReconciliation"], datetime.datetime.now(datetime.timezone.utc),
        **bulk_publication_settings())
    print(json.dumps(report, indent=2, sort_keys=True))
    if os.environ.get("GITHUB_STEP_SUMMARY"):
        # Keep the summary compact; the runner log contains the detailed rows.
        summary = {k: v for k, v in report.items() if k not in ("publications", "stagedReconciliation")}
        summary["stagedReconciliation"] = {k: v for k, v in report["stagedReconciliation"].items() if k != "rows"}
        summary["mergedTreeReconciliation"] = {k: v for k, v in report["mergedTreeReconciliation"].items()
                                                if k != "rows"}
        summary["historicalContentReconciliation"] = {
            k: v for k, v in report["historicalContentReconciliation"].items() if k != "rows"}
        with open(os.environ["GITHUB_STEP_SUMMARY"], "a", encoding="utf-8") as out:
            out.write("\n### Factory publication checkpoints (read-only)\n\n```json\n")
            out.write(json.dumps(summary, indent=2, sort_keys=True))
            out.write("\n```\n")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
