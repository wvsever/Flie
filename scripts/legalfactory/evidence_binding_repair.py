"""Controlled evidence binding repair: immutable proposals and independent review receipts.

A receipt records equivalence; it is not an assessment, finding closure or
temporal attestation. The normal fenced review and quality gates still apply.
"""
import argparse
import json
import pathlib

from . import policy, protocol, quality, queue, rejection_inventory

VERSION = "1.0.0"


def require(condition, message):
    if not condition:
        raise ValueError(message)


def review_item(result, pid, digest):
    matches = [i for i in result["items"]
               if i["propositionId"] == pid and i["inputSha256"] == digest]
    require(len(matches) == 1, "review must bind the exact proposition")
    return matches[0]


def source_snapshot(result):
    rows = result.get("sourceSnapshot", [])
    out = {s["sourceId"]: s["sourceSha256"] for s in rows}
    require(len(out) == len(rows), "ambiguous result source snapshot")
    return out


def material_blockers(item):
    return sorted({f["code"] for f in item.get("findings", [])
                   if f["severity"] in protocol.BLOCKING
                   and f["resolution"] in ("OPEN", "BOUNDED")
                   and f["code"] != "RELEVANCE"})


def prepare(assessment, indexed, raw, digests, registry, snapshots, policies):
    """Classify defects from a pinned, independently validated repository snapshot.

    Null or missing historical bindings are not inferred from present-day metadata.
    Candidate repairs are limited to independently recoverable, unchanged bindings.
    """
    pid, digest = assessment["propositionId"], assessment["propositionDigest"]
    original = indexed[assessment["resultReference"]]
    require(queue.sha(original) == assessment["resultSha256"], "original result digest mismatch")
    require(original["actor"]["sessionId"] == assessment["reviewerSession"]
            and original["actor"]["role"] == "REVIEWER"
            and original["phase"] != "IMPROVEMENT", "original reviewer mismatch")
    require(assessment["policyVersion"] == protocol.result_policy(original), "original policy mismatch")
    item = review_item(original, pid, digest)
    old_sources = source_snapshot(original)
    current_policy = policy.current(policies)
    technical, blockers = set(), set()
    if pid not in raw or digests.get(pid) != digest:
        blockers.add("PROPOSITION_CHANGED_OR_MISSING")
    if assessment["policyVersion"] != current_policy["policyVersion"]:
        blockers.add("POLICY_CHANGED")
    if assessment["digestVersion"] != protocol.DIGEST_VERSION:
        blockers.add("DIGEST_VERSION_CHANGED")
    extra = set(item.get("dependencyDigests", {})) | set(assessment["dependencyDigests"])
    canonical = assessment.get("dimensions", {}).get("uniqueness", {}).get("canonicalId")
    if canonical:
        extra.add(canonical)
    deps = quality.dependencies(raw, digests, pid, extra)
    if assessment["dependencyDigests"] != deps or any(not h for h in deps.values()):
        blockers.add("ASSESSMENT_DEPENDENCY_BINDING_CHANGED_OR_UNKNOWN")
    review_deps = item.get("dependencyDigests", {})
    if any(deps.get(k) != h for k, h in review_deps.items()):
        blockers.add("REVIEW_DEPENDENCY_BINDING_CHANGED")
    elif set(deps) - set(review_deps):
        technical.add("REVIEW_DEPENDENCY_BINDING_INCOMPLETE")
    if item.get("unreadSources") or item["disposition"] == "CONFLICT":
        blockers.add("ORIGINAL_REVIEW_EVIDENCE_INCOMPLETE_OR_CONTRADICTORY")
    blockers.update("ORIGINAL_FINDING:" + code for code in material_blockers(item))

    declared = {}
    evidence_rows = []
    for ident in sorted({pid, *deps}):
        record = raw.get(ident, {})
        if record.get("unresolvedReferences"):
            blockers.add("UNRESOLVED_LEGAL_REFERENCES:" + ident)
        for e in record.get("evidence", []):
            passage = e.get("passageId")
            evidence_rows.append({"propositionId": ident, "evidenceId": e["id"],
                                  "evidenceSha256": queue.sha(e), "passageId": passage})
            if not passage or not snapshots.get(passage):
                blockers.add("PASSAGE_SNAPSHOT_MISSING:" + str(passage))
                continue
            if not quality.exact_temporal_evidence(e, registry, snapshots):
                blockers.add("DECLARED_PASSAGE_BINDING_UNVERIFIED:" + passage)
                continue
            declared.setdefault(passage, set()).add(e["sourceId"])

    reviewed = {p["passageId"] for p in item.get("passages", []) if p["outcome"] != "BLOCKED"}
    if any(p["outcome"] == "BLOCKED" for p in item.get("passages", [])):
        blockers.add("ORIGINAL_REVIEW_PASSAGE_BLOCKED")
    bindings, sources = {}, {}
    for passage in sorted(reviewed | set(declared)):
        row = snapshots.get(passage)
        if not row:
            blockers.add("PASSAGE_SNAPSHOT_MISSING:" + passage)
            continue
        sid = row.get("source")
        h = row.get("sourceSha256")
        source = registry.get(sid, {})
        if not quality.exact_temporal_evidence(
                {"sourceId": sid, "sourceSha256": h, "passageId": passage,
                 "versionId": row.get("versionId")}, registry, snapshots):
            blockers.add("INDEXED_PASSAGE_UNVERIFIED:" + passage)
            continue
        if passage in declared and declared[passage] != {sid}:
            blockers.add("INCORRECT_SOURCE_ASSOCIATION:" + passage)
        # A reviewed-only passage cannot be retroactively associated with a source
        # unless the historical result itself recorded that exact archive hash.
        if passage in reviewed and passage not in declared and old_sources.get(sid) != h:
            blockers.add("HISTORICAL_PASSAGE_SOURCE_UNPROVEN:" + passage)
        bindings[passage] = {"sourceId": sid, "sourceSha256": h, "versionId": row["versionId"],
                             "indexedRowSha256": queue.sha(row)}
        sources[sid] = h
    if not bindings:
        blockers.add("NO_VERIFIED_PASSAGES")

    for sid, h in sorted(sources.items()):
        old_assessment = assessment["sourceDigests"].get(sid)
        old_review = old_sources.get(sid)
        if any(value is not None and value != h for value in (old_assessment, old_review)):
            blockers.add("HISTORICAL_SOURCE_DIGEST_CHANGED:" + sid)
        elif old_assessment is None and old_review != h:
            blockers.add("HISTORICAL_SOURCE_DIGEST_UNPROVEN:" + sid)
        else:
            if old_assessment is None:
                technical.add("ASSESSMENT_SOURCE_BINDING_MISSING:" + sid)
            if old_review is None:
                technical.add("REVIEW_SOURCE_SNAPSHOT_MISSING:" + sid)
    for sid in sorted(set(old_sources) | set(assessment["sourceDigests"])):
        if sid not in sources:
            blockers.add("UNRESOLVED_HISTORICAL_SOURCE_ASSOCIATION:" + sid)
    # Bind the original review and the exact proposed replacement metadata.
    return {"schemaVersion": VERSION, "assessmentId": quality.assessment_id(assessment),
            "assessmentSha256": queue.sha(assessment), "propositionId": pid,
            "propositionDigest": digest, "digestVersion": assessment["digestVersion"],
            "originalReviewerSession": assessment["reviewerSession"],
            "originalResultReference": assessment["resultReference"],
            "originalResultSha256": assessment["resultSha256"],
            "originalSourceDigests": assessment["sourceDigests"],
            "originalResultSourceSnapshot": old_sources,
            "originalDependencyDigests": assessment["dependencyDigests"],
            "originalReviewDependencyDigests": review_deps,
            "dependencyDigests": deps, "sourceDigests": sources,
            "passageBindings": bindings,
            "declaredEvidence": sorted(evidence_rows, key=lambda e: (e["propositionId"], e["evidenceId"])),
            "policyVersion": current_policy["policyVersion"], "policySha256": queue.sha(current_policy),
            "technicalDefects": sorted(technical), "evidenceBlockers": sorted(blockers)}


def proposal_id(proposal):
    return "ebr-" + queue.sha(proposal)


def review_marker(proposal):
    return "Evidence binding repair " + proposal_id(proposal) + ": EQUIVALENT"


def verify(proposal, assessment, indexed, raw, digests, registry, snapshots, policies, reference):
    """Require an explicit independent review of the exact proposal, not merely a PASS.

    The caller must supply results from the normal fenced publication lifecycle.
    Never rewrites or authorizes reuse of an old assessment.
    """
    require(proposal == prepare(assessment, indexed, raw, digests, registry, snapshots, policies),
            "repair proposal no longer matches exact repository bindings")
    require(proposal["technicalDefects"] and not proposal["evidenceBlockers"],
            "repair requires a technical defect without unresolved evidence blockers")
    require(reference != proposal["originalResultReference"], "original review is not independent")
    result = indexed[reference]
    actor = result["actor"]
    pid, digest = proposal["propositionId"], proposal["propositionDigest"]
    require(actor["role"] == "REVIEWER" and result["phase"] != "IMPROVEMENT"
            and actor["sessionId"] != proposal["originalReviewerSession"]
            and actor["sessionId"] not in protocol.writers(indexed.values(), pid, digest),
            "repair reviewer is not independent")
    require(protocol.result_policy(result) == proposal["policyVersion"]
            and actor["family"] in policies[proposal["policyVersion"]]["qualifyingFamilies"],
            "repair review policy mismatch")
    original = indexed[proposal["originalResultReference"]]
    require(protocol._instant(result["completedAt"]) > protocol._instant(original["completedAt"]),
            "repair review must follow original review")
    item = review_item(result, pid, digest)
    require(item.get("notes", "").splitlines().count(review_marker(proposal)) == 1,
            "independent result does not attest exact repair proposal")
    require(not item.get("unreadSources") and item["disposition"] != "CONFLICT"
            and not material_blockers(item), "repair review has unresolved legal evidence")
    require(item.get("dependencyDigests", {}) == proposal["dependencyDigests"],
            "repair review lacks exact dependency bindings")
    require(source_snapshot(result) == proposal["sourceDigests"],
            "repair review lacks exact source snapshots")
    observed = {p["passageId"]: p["outcome"] for p in item["passages"]}
    require(len(observed) == len(item["passages"])
            and set(observed) == set(proposal["passageBindings"])
            and "BLOCKED" not in observed.values(), "repair review lacks exact passage coverage")
    receipt = {"schemaVersion": VERSION, "proposalId": proposal_id(proposal), "proposal": proposal,
               "verificationResultReference": reference, "verificationResultSha256": queue.sha(result),
               "verificationReviewerSession": actor["sessionId"],
               "verificationCompletedAt": result["completedAt"],
               "status": "INDEPENDENT_EQUIVALENCE_ATTESTED",
               "assessmentReuseAuthorized": False, "findingClosureAuthorized": False}
    return {**receipt, "repairId": "er-" + queue.sha(receipt)}


def load_inputs_many(root, assessment_ids, *, snap=None, errors=None):
    """Share pinned inputs; optionally isolate malformed historical assessment records.

    Without an error collector this remains strict (CLI and receipt verification).
    Shared registry, policy, corpus or passage-index failures always propagate.
    """
    require(1 <= len(assessment_ids) <= 10 and len(set(assessment_ids)) == len(assessment_ids),
            "select one to ten distinct assessment IDs")
    schema, _ = quality.load_contract(root)
    snap = queue.snapshot(root) if snap is None else snap
    raw = snap["raw"]
    digests = {pid: queue.review_module().proposition_digest(p) for pid, p in raw.items()}
    entries, _ = rejection_inventory._load_results(root)
    indexed = {f"{queue.RESULTS}/{name}": result for name, result in entries}
    policies = policy.load(root / quality.REVIEW / "policy")
    incoming = quality.dependency_incoming(raw)
    assessments, snapshots = {}, {}
    for assessment_id in sorted(assessment_ids):
        try:
            require(assessment_id.startswith("qa-") and protocol.SHA.fullmatch(assessment_id[3:]),
                    "invalid assessment ID")
            assessment = json.loads((root / quality.ASSESSMENTS / (assessment_id + ".json")).read_bytes())
            require(quality.assessment_id(assessment) == assessment_id, "assessment filename digest mismatch")
            quality.validate_schema(assessment, schema)
            original = indexed[assessment["resultReference"]]
            pid = assessment["propositionId"]
            item = review_item(original, pid, assessment["propositionDigest"])
            extra = set(assessment["dependencyDigests"]) | set(item.get("dependencyDigests", {}))
            canonical = assessment.get("dimensions", {}).get("uniqueness", {}).get("canonicalId")
            if canonical:
                extra.add(canonical)
            deps = quality.dependencies(raw, digests, pid, extra, incoming=incoming)
            # Do not let a failed assessment contaminate the shared passage selection.
            selected = {p["passageId"]: None for p in item.get("passages", [])}
            selected.update({e["passageId"]: None for ident in {pid, *deps}
                             for e in raw.get(ident, {}).get("evidence", []) if e.get("passageId")})
            snapshots.update(selected)
            assessments[assessment_id] = assessment
        except (ValueError, KeyError, TypeError, FileNotFoundError) as error:
            if errors is None:
                raise ValueError(f"{assessment_id}: {error}") from None
            errors[assessment_id] = {
                "code": "ASSESSMENT_NOT_FOUND" if isinstance(error, FileNotFoundError) else "ASSESSMENT_INVALID",
                "message": str(error)[:1500],
            }
    if assessments:
        quality.index_passages(root, snapshots)
    return {ident: (assessment, indexed, raw, digests, snap["sources"], snapshots, policies)
            for ident, assessment in assessments.items()}


def load_inputs(root, assessment_id):
    return load_inputs_many(root, [assessment_id])[assessment_id]

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=pathlib.Path, default=pathlib.Path.cwd())
    parser.add_argument("--assessment", required=True)
    parser.add_argument("--proposal", type=pathlib.Path)
    parser.add_argument("--verification-result")
    args = parser.parse_args()
    require(bool(args.proposal) == bool(args.verification_result),
            "verification requires both proposal and verification result")
    inputs = load_inputs(args.root, args.assessment)
    if args.proposal:
        output = verify(json.loads(args.proposal.read_bytes()), *inputs, args.verification_result)
    else:
        output = prepare(*inputs)
    print(json.dumps(output, sort_keys=True, indent=2))


if __name__ == "__main__":
    main()
