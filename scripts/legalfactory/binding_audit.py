"""Read-only evidence-binding audit of one evidence-validated LR7 projection."""
import argparse
import collections
import json
import pathlib

from . import quality, queue, source_blockers

BASELINE = {"staleAssessments": 1682, "temporalBlockedBoundRecords": 1325}
CATEGORIES = ("MISSING_SOURCE", "INCORRECT_SOURCE", "MISSING_PASSAGE", "UNVERIFIED_PASSAGE",
              "MISSING_SNAPSHOT", "STALE_DIGEST", "INCOMPLETE_DEPENDENCY", "TEMPORAL_UNCERTAINTY",
              "POLICY_INCOMPATIBILITY", "HISTORICAL_MIGRATION_DEFECT", "UNKNOWN")
REASONS = {
    "PROPOSITION_DIGEST_CHANGED": "STALE_DIGEST",
    "POLICY_CHANGED": "POLICY_INCOMPATIBILITY",
    "DEPENDENCY_DIGEST_CHANGED_OR_MISSING": "INCOMPLETE_DEPENDENCY",
    "REVIEW_DEPENDENCY_BINDING_MISSING_OR_CHANGED": "INCOMPLETE_DEPENDENCY",
    "DEPENDENCY_UNKNOWN": "INCOMPLETE_DEPENDENCY",
    "PASSAGE_MISSING": "MISSING_PASSAGE",
    "SOURCE_DIGEST_CHANGED_OR_MISSING": "STALE_DIGEST",
    "SOURCE_UNKNOWN": "UNKNOWN",
    "RECHECK_SOURCE_PASSAGE_NOT_INDEXED": "MISSING_PASSAGE",
    "RECHECK_RESOLUTION_EVIDENCE_MISSING": "MISSING_PASSAGE",
    "TEMPORAL_EVIDENCE_UNVERIFIED": "UNVERIFIED_PASSAGE",
}
TEMPORAL = {"TEMPORAL_COVERAGE_UNKNOWN", "TEMPORAL_VERIFICATION_UNKNOWN",
            "TEMPORAL_SOURCE_CONFLICT", "LEGAL_TRANSITION_CROSSED",
            "TRANSITIONAL_PROVISIONS_REQUIRE_REASSESSMENT",
            "AFTER_PROJECTION_DATE", "REVIEW_AFTER_PROJECTION_DATE"}
PATHS = {
    "MISSING_SOURCE": "source_blockers.Catalog.archive_present",
    "INCORRECT_SOURCE": "quality.index_passages / quality.exact_temporal_evidence",
    "MISSING_PASSAGE": "quality.index_passages / quality.validate_assessment",
    "UNVERIFIED_PASSAGE": "quality.exact_temporal_evidence / source_recheck.validate_links",
    "MISSING_SNAPSHOT": "quality.source_binding / protocol result provenance",
    "STALE_DIGEST": "quality.validate_assessment / quality.source_binding",
    "INCOMPLETE_DEPENDENCY": "quality.dependencies / quality.validate_assessment",
    "TEMPORAL_UNCERTAINTY": "quality.temporal_validity / quality.interval_projection",
    "POLICY_INCOMPATIBILITY": "quality.validate_assessment",
    "HISTORICAL_MIGRATION_DEFECT": "historical schema/provenance investigation",
    "UNKNOWN": "independent investigation",
}
TECHNICAL = {"MISSING_PASSAGE", "MISSING_SNAPSHOT"}


def category(reason):
    return "TEMPORAL_UNCERTAINTY" if reason in TEMPORAL else REASONS.get(reason, "UNKNOWN")


def stable(value):
    return json.dumps(value, sort_keys=True, ensure_ascii=False)


def inspect_binding(evidence, catalog, passage_sources):
    """Observe exact snapshot mismatches, not legal correctness or repair eligibility."""
    sid, passage = evidence.get("sourceId"), evidence.get("passageId")
    digest, version = evidence.get("sourceSha256"), evidence.get("versionId")
    source = catalog.registry.get(sid)
    out = []
    if not sid or source is None:
        out.append(("MISSING_SOURCE", "SOURCE_ID_ABSENT_OR_NOT_REGISTERED"))
    elif catalog.archive_present(sid) is False:
        out.append(("MISSING_SOURCE", "REGISTERED_ARCHIVE_ABSENT"))
    if source and digest != source.get("sha256"):
        out.append(("STALE_DIGEST", "PROPOSITION_SOURCE_DIGEST_MISMATCH"))
    if not passage or passage not in passage_sources:
        out.append(("MISSING_PASSAGE", "PASSAGE_ID_ABSENT_OR_NOT_INDEXED"))
    elif passage_sources[passage] != sid:
        out.append(("INCORRECT_SOURCE", "PASSAGE_INDEX_OWNED_BY_DIFFERENT_SOURCE"))
    elif source:
        indexed = catalog.index(sid).get(passage, {})
        if indexed.get("versionId") != version:
            out.append(("UNVERIFIED_PASSAGE", "PASSAGE_VERSION_MISMATCH"))
        if source.get("status") != "VERIFIED":
            out.append(("UNVERIFIED_PASSAGE", "SOURCE_STATUS_NOT_VERIFIED"))
        if any(key in indexed and indexed[key] != expected for key, expected in
               (("source", sid), ("sourceSha256", digest))):
            out.append(("INCORRECT_SOURCE", "EXPLICIT_INDEX_METADATA_MISMATCH"))
    return out


def audit(report, raw, catalog, passage_sources, results):
    """Retain separate populations: observed gaps, actual invalidations, historical leads."""
    if not report.get("evidenceValidationPerformed"):
        raise ValueError("evidence-validated projection required")
    rows = {r["propositionId"]: r for r in report["records"]}
    if len(rows) != len(report["records"]) or set(rows) != set(raw):
        raise ValueError("projection/corpus identity mismatch")
    findings, packages = [], {}
    stale, blocked = set(), set()
    owners = set()
    seen_assessments = set()
    historical = collections.Counter()
    legacy = set()
    direct = collections.defaultdict(list)
    for pid, p in sorted(raw.items()):
        for e in p.get("evidence", []):
            binding = {k: e.get(k) for k in ("id", "sourceId", "sourceSha256", "passageId", "versionId")}
            for kind, reason in inspect_binding(e, catalog, passage_sources):
                direct[pid].append((kind, reason, binding))

    def emit(kind, reason, basis, owner, bound, a=None, field=None, binding=None):
        binding = binding or {}
        finding = {"category": kind, "reason": reason, "basis": basis,
                   "ownerPropositionId": owner, "boundPropositionId": bound,
                   "ownerPropositionDigest": rows[owner]["propositionDigest"],
                   "boundPropositionDigest": rows.get(bound, {}).get("propositionDigest"),
                   "assessmentId": a["id"] if a else None,
                   "assessmentPropositionDigest": a["propositionDigest"] if a else None,
                   "resultReference": a["resultReference"] if a else None,
                   "resultSha256": a["resultSha256"] if a else None,
                   "policyVersion": a["policyVersion"] if a else report["policyVersion"],
                   "field": field, "binding": binding, "codePath": PATHS[kind],
                   "repairRoute": ("TECHNICAL_CANDIDATE_REQUIRES_EQUIVALENCE" if kind in TECHNICAL
                                   else "INDEPENDENT_EVIDENCE_OR_LEGAL_REVIEW_REQUIRED"),
                   "restorationAuthorized": False}
        findings.append(finding)

    for pid, row in sorted(rows.items()):
        for kind, reason, binding in direct[pid]:
            emit(kind, reason, "CURRENT_CORPUS_OBSERVATION", pid, pid, binding=binding)
        for lead in row.get("historicalSourceBlockerObservations", []):
            historical[lead["code"]] += 1
        for a in row["assessments"]:
            aid = a["id"]
            if aid in seen_assessments:
                raise ValueError("duplicate assessment ID")
            seen_assessments.add(aid)
            if not a["staleReasons"]:
                continue
            stale.add(aid)
            owners.add(pid)
            temporal = a["temporalValidity"]
            attributed = set()
            for bound, blocker in sorted(temporal["temporalBlockersByProposition"].items()):
                blocked.add(bound)
                for reason in blocker["reasons"]:
                    attributed.add(reason)
                    # Fields and reasons are independent sets in the upstream projection.
                    emit(category(reason), reason, "VALIDATOR_BOUND_RECORD", pid, bound, a,
                         field={"reportedFields": sorted(blocker["fields"])})
                if "legalValidity" not in raw.get(bound, {}):
                    legacy.add(bound)  # Absence is not proof of a historical migration defect.
            for reason in sorted(set(a["staleReasons"]) - attributed):
                emit(category(reason), reason, "VALIDATOR_ASSESSMENT", pid, None, a)
            for bound in sorted({pid, *a["dependencyDigests"]}):
                for kind, reason, binding in direct[bound]:
                    emit(kind, reason, "BOUND_CORPUS_OBSERVATION_NOT_CAUSAL_PROOF", pid, bound, a,
                         binding=binding)
            result = results[a["resultReference"]]
            snapshots = {s["sourceId"]: s["sourceSha256"] for s in result.get("sourceSnapshot", [])}
            items = [i for i in result["items"] if i["propositionId"] == pid
                     and i["inputSha256"] == a["propositionDigest"]]
            if len(items) != 1:
                raise ValueError("projection/result identity mismatch")
            item = items[0]
            for p in item.get("passages", []):
                passage = p["passageId"]
                if p["outcome"] == "BLOCKED":
                    continue
                sid = passage_sources.get(passage)
                if sid is not None and sid not in snapshots:
                    emit("MISSING_SNAPSHOT", "READ_PASSAGE_SOURCE_NOT_IN_RESULT_SNAPSHOT",
                         "RESULT_OBSERVATION_NOT_CAUSAL_PROOF", pid, pid, a,
                         binding={"sourceId": sid, "passageId": passage})
            for sid, digest in sorted(a["sourceDigests"].items()):
                current = catalog.registry.get(sid, {}).get("sha256")
                if current is None:
                    emit("MISSING_SOURCE", "ASSESSMENT_SOURCE_NOT_IN_REGISTRY",
                         "RESULT_OBSERVATION_NOT_CAUSAL_PROOF", pid, None, a,
                         binding={"sourceId": sid, "sourceSha256": digest})
                elif digest != current:
                    emit("STALE_DIGEST", "ASSESSMENT_SOURCE_DIGEST_DIFFERS",
                         "RESULT_OBSERVATION_NOT_CAUSAL_PROOF", pid, None, a,
                         binding={"sourceId": sid, "sourceSha256": digest})

    if len(stale) != report["summary"]["staleAssessments"] or len(blocked) != report["summary"]["temporalBlockedBoundRecords"]:
        raise ValueError("baseline reconciliation failed: upstream attribution incomplete")
    findings = [v for _, v in sorted({stable(f): f for f in findings}.items())]
    stats = {}
    for kind in CATEGORIES:
        observed = [f for f in findings if f["category"] == kind]
        actual = [f for f in observed if f["basis"].startswith("VALIDATOR_")]
        stats[kind] = {"confirmedInvalidationAssessments": len({f["assessmentId"] for f in actual}),
                       "confirmedInvalidationOwnerPropositions": len({f["ownerPropositionId"] for f in actual}),
                       "confirmedBlockedBoundRecords": len({f["boundPropositionId"] for f in actual
                                                           if f["boundPropositionId"]}),
                       "observedPropositions": len({f["ownerPropositionId"] for f in observed}),
                       "observations": len(observed)}
    # Exact shared source identity (never fuzzy source titles); temporal-only
    # packages use candidate source bindings, not verified legal date evidence.
    for f in findings:
        bound = f["boundPropositionId"]
        if f["basis"] == "VALIDATOR_BOUND_RECORD":
            keys = sorted({(e.get("sourceId") or "", e.get("sourceSha256") or "",
                            e.get("versionId") or "") for e in raw.get(bound, {}).get("evidence", [])})
        else:
            b = f["binding"]
            keys = [(b.get("sourceId") or "", b.get("sourceSha256") or "", b.get("versionId") or "")]
        for key in keys or [("", "", "")]:
            if not key[0]:
                # Never merge unrelated unattributed gaps into a shared-source package.
                key = (*key, bound or f["ownerPropositionId"])
            group = (f["category"], *key)
            p = packages.setdefault(group, {"category": f["category"], "sourceId": key[0] or None,
                "sourceSha256": key[1] or None, "versionId": key[2] if key[0] else None,
                "unattributedRecord": key[3] if len(key) == 4 else None,
                "ownerPropositionIds": set(), "boundPropositionIds": set(),
                "assessmentIds": set(), "reasons": set(), "pinnedHighPriorityOwners": set()})
            p["ownerPropositionIds"].add(f["ownerPropositionId"])
            if rows[f["ownerPropositionId"]]["priority"] in ("P0", "P1"):
                p["pinnedHighPriorityOwners"].add(f["ownerPropositionId"])
            if bound:
                p["boundPropositionIds"].add(bound)
            if f["assessmentId"]:
                p["assessmentIds"].add(f["assessmentId"])
            p["reasons"].add(f["reason"])
    ordered = [{k: sorted(v) if isinstance(v, set) else v for k, v in p.items()} for p in packages.values()]
    ordered.sort(key=lambda p: (-len(p["pinnedHighPriorityOwners"]), -len(p["assessmentIds"]),
                               -len(p["boundPropositionIds"]), stable(p)))
    return {"schemaVersion": "1.0.0", "diagnosticOnly": True,
            "restorationAuthorized": False, "baseCommit": report["baseCommit"], "asOf": report["asOf"],
            "corpusDigest": report["corpusDigest"], "sourceRegistryDigest": report["sourceRegistryDigest"],
            "policyVersion": report["policyVersion"], "historicalBaseline": BASELINE,
            "counts": {"corpusPropositions": len(rows), "staleAssessments": len(stale),
                       "staleAssessmentOwnerPropositions": len(owners), "temporalBlockedBoundRecords": len(blocked),
                       "legacyWithoutLegalValidityRecords": len(legacy),
                       "confirmedHistoricalMigrationDefects": 0,
                       "invalidAssessmentFilesExcluded": len(report.get("invalidAssessments", []))},
            "baselineDelta": {"staleAssessments": len(stale) - BASELINE["staleAssessments"],
                              "temporalBlockedBoundRecords": len(blocked) - BASELINE["temporalBlockedBoundRecords"]},
            "byCategory": stats, "historicalReviewReportedObservationCounts": dict(sorted(historical.items())),
            "findings": findings, "repairPackages": ordered}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=pathlib.Path, default=pathlib.Path("."))
    parser.add_argument("--projection", type=pathlib.Path, required=True)
    parser.add_argument("--output", type=pathlib.Path, required=True)
    args = parser.parse_args()
    root, output = args.root.resolve(), args.output.resolve()
    if output.is_relative_to(root):
        raise ValueError("output must be outside repository")
    report = json.loads(args.projection.read_bytes())
    if report["baseCommit"] != queue.base_commit(root):
        raise ValueError("projection does not belong to checked-out commit")
    raw = {p.stem: json.loads(p.read_bytes()) for p in sorted((root / queue.PROP_DIR).glob("lk-*.json"))}
    digests = {pid: queue.review_module().proposition_digest(p) for pid, p in raw.items()}
    if report["corpusDigest"] != queue.sha(sorted(digests.items())):
        raise ValueError("corpus digest mismatch")
    registry = queue.read_sources(root)
    if report["sourceRegistryDigest"] != queue.sha(sorted([k, v["sha256"]] for k, v in registry.items())):
        raise ValueError("source registry digest mismatch")
    refs = {a["resultReference"]: a["resultSha256"] for row in report["records"]
            for a in row["assessments"] if a["staleReasons"]}
    results = {}
    for ref, digest in sorted(refs.items()):
        path = (root / ref).resolve()
        if not path.is_relative_to((root / queue.RESULTS).resolve()):
            raise ValueError("invalid result path")
        result = json.loads(path.read_bytes())
        if queue.sha(result) != digest:
            raise ValueError("result digest mismatch")
        results[ref] = result
    result = audit(report, raw, source_blockers.Catalog(root), quality.index_passages(root), results)
    output.mkdir(parents=True, exist_ok=True)
    (output / "evidence-binding-audit.json").write_text(json.dumps(result, indent=2, sort_keys=True) + "\n",
                                                       encoding="utf-8")
    print(json.dumps({k: result[k] for k in ("baseCommit", "asOf", "counts", "baselineDelta", "byCategory")},
                     sort_keys=True))


if __name__ == "__main__":
    main()
