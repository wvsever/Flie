"""LR7-C diagnostic reconciliation: never creates semantic assessments or edits corpus."""
import argparse
import collections
import functools
import json
import pathlib

from legalfactory import quality, queue, rejection_inventory

DIMENSIONS = rejection_inventory.DIMENSIONS
PRIORITIES = ("P0", "P1")
ACTIONS = {code: action for code, _, action in rejection_inventory.RULES}
ACTIONS.update({
    "MISSING_DEFINITION": "FULL_CONTEXT_REVIEW",
    "MISSING_DEPENDENCY": "RESOLVE_DEPENDENCIES",
    "INCORRECT_LEGAL_FORCE": "VERIFY_HISTORICAL_OR_SUCCESSOR",
    "CONTRADICTORY_SOURCES": "RESOLVE_SOURCE_CONFLICT",
    "OUTSIDE_PRODUCT_SCOPE": "REVIEW_PRODUCT_RELEVANCE",
    "EXTRACTION_ERROR": "ACQUIRE_OR_VERIFY_SOURCE",
    "AMBIGUOUS_LOGIC": "FULL_CONTEXT_REVIEW",
})


def index(rows):
    by_id = {row["propositionId"]: row for row in rows}
    if len(by_id) != len(rows):
        raise ValueError("duplicate proposition IDs")
    return by_id


def counts(values):
    return dict(sorted(collections.Counter(values).items()))


def reconcile(inventory, projection, cohort, read_record=None, priorities=PRIORITIES):
    if inventory["baseCommit"] != projection["baseCommit"]:
        raise ValueError("inventory and projection must use the same checkout")
    if inventory["summary"]["invalidResultFiles"] or projection["invalidResults"] or projection["invalidAssessments"]:
        raise ValueError("invalid result or assessment records")
    if not inventory["summary"]["reconciled"]:
        raise ValueError("inventory reconciliation failed")
    inv = index(inventory["records"])
    projected = index(projection["records"])
    original = index(cohort["records"])
    current = {pid for pid, row in inv.items() if row["priority"] in priorities}
    for pid in original:
        if original[pid]["priority"] not in priorities:
            raise ValueError("invalid cohort priority")
    if not (current | set(original)) <= set(projected):
        raise ValueError("cohort or current rejection absent from projection")
    domains = sorted(projection["domains"])
    required = list(DIMENSIONS) + ["productRelevance/" + d for d in domains]
    # Results are immutable inputs to this reconciliation, often shared by a batch.
    # Bound memory and never reuse a result across reconciliation invocations.
    @functools.lru_cache(maxsize=32)
    def load_result(ref):
        result = read_record(ref)
        return result, queue.sha(result)

    rows = []
    for pid in sorted(current | set(original)):
        q = projected[pid]
        i = inv.get(pid)
        if i and (i["currentDigest"] != q["propositionDigest"] or
                  i["priority"] != q["priority"] or q["formalStatus"] != "REJECTED"):
            raise ValueError("inventory/projection mismatch: " + pid)
        if not i and q["formalStatus"] == "REJECTED":
            raise ValueError("rejected record absent from inventory: " + pid)
        values = {**q["dimensions"], **{"productRelevance/" + d: q["productRelevance"][d] for d in domains}}
        refs = q["assessmentReferences"]
        current_assessments = [a for a in q["assessments"]
                               if quality.assessment_current(a, projection["asOf"])]
        missing = [k for k in required if not refs.get(k)]
        unknown = [k for k in required if values[k] in ("UNKNOWN", "UNVERIFIED")]
        findings, details, dispositions, unread = [], [], [], set()
        for a in current_assessments:
            item, sidecar = None, None
            if read_record is not None:
                sidecar = read_record(quality.ASSESSMENTS + "/" + a["id"] + ".json")
                result, result_sha = load_result(a["resultReference"])
                if (quality.assessment_id(sidecar) != a["id"] or
                    sidecar["propositionDigest"] != q["propositionDigest"] or
                    sidecar["propositionId"] != pid or
                    sidecar["resultReference"] != a["resultReference"] or
                    result_sha != sidecar["resultSha256"]):
                    raise ValueError("assessment/result binding mismatch: " + pid)
                item = next(i for i in result["items"] if i["propositionId"] == pid)
                if item["inputSha256"] != q["propositionDigest"]:
                    raise ValueError("review digest mismatch: " + pid)
                details.append({"assessmentId": a["id"], "reviewerSession": sidecar["reviewerSession"],
                                "dimensions": sidecar["dimensions"], "productRelevance": sidecar["productRelevance"],
                                "resultReference": a["resultReference"], "readPassages": item["passages"]})
                dispositions.append({"assessmentId": a["id"], "disposition": item["disposition"],
                                     "notes": item.get("notes")})
                unread.update(item.get("unreadSources", []))
                for dimension in list(sidecar["dimensions"].values()) + list(sidecar["productRelevance"].values()):
                    unread.update(dimension["missingSources"])
            for f in a["findingSubcodes"]:
                detail = next(x for x in item["findings"] if x["id"] == f["findingId"]) if item else None
                if detail and detail.get("missingSource"):
                    unread.add(detail["missingSource"])
                findings.append({"assessmentId": a["id"], "resultReference": a["resultReference"],
                                 **f, "finding": detail,
                                 "suggestedAction": ACTIONS.get(f["subcode"], "REVIEW_AND_CORRECT")})
        state = ("PENDING" if not current_assessments else
                 "PARTIAL" if missing or q["conflicts"] else "ASSESSED")
        blockers = []
        if not current_assessments:
            blockers.append("NO_CURRENT_INDEPENDENT_ASSESSMENT")
        if missing:
            blockers.append("MISSING_DIMENSION_ASSESSMENTS")
        if unknown:
            blockers.append("UNRESOLVED_OR_UNASSESSED_DIMENSIONS")
        if q["conflicts"]:
            blockers.append("ASSESSMENT_CONFLICT_OR_DISTINCT_SCOPES")
        if i and i["sourceRegistryIssues"]:
            blockers.append("SOURCE_REGISTRY_ISSUES")
        if i and i["unresolvedDependencies"]:
            blockers.append("UNRESOLVED_DEPENDENCIES")
        rows.append({
            "propositionId": pid, "propositionDigest": q["propositionDigest"], "priority": q["priority"],
            "baselineMember": pid in original, "currentlyRejected": pid in current,
            "baselineDigest": original.get(pid, {}).get("baselineDigest"),
            "digestChangedSinceBaseline": (original[pid]["baselineDigest"] != q["propositionDigest"]
                                           if pid in original and "baselineDigest" in original[pid] else None),
            "formalStatus": q["formalStatus"], "reviewStatus": q["reviewStatus"],
            "state": state, "blockers": blockers, "missingDimensions": missing, "unknownDimensions": unknown,
            "dimensions": q["dimensions"], "productRelevance": q["productRelevance"],
            "assessmentReferences": refs, "currentAssessments": current_assessments,
            "reviewLifecycle": quality.lifecycle_coverage(q["assessments"], projection["asOf"], required, q["conflicts"]),
            "conflicts": q["conflicts"], "structuredFindingLinks": sorted(findings, key=rejection_inventory.stable),
            "independentAssessmentDetails": details, "reviewDispositions": dispositions,
            "unreadOrMissingSources": sorted(unread), "assessmentHistory": q["assessments"],
            "sourceBlockerDiagnostics": q.get("sourceBlockerDiagnostics", []),
            "originalFormalReview": i.get("formalReview") if i else None,
            "mechanicalCandidateReasons": i["candidateReasons"] if i else [],
            "sourceRegistryIssues": i["sourceRegistryIssues"] if i else [],
            "unresolvedDependencies": i["unresolvedDependencies"] if i else [],
            "existingGateReasons": q["existingGateReasons"],
            "rejectionJustification": "NOT_RECONCILED_BY_THIS_DIAGNOSTIC",
        })
    # These are routing suggestions based on linked independent findings, not corrections or approvals.
    remediation = collections.defaultdict(set)
    for row in rows:
        for f in row["structuredFindingLinks"]:
            if f["finding"] is None or f["finding"]["resolution"] == "OPEN":
                remediation[(row["priority"], f["suggestedAction"])].add(row["propositionId"])
    summary = {
        "baselinePopulation": len(original), "currentlyRejectedP0P1": len(current), "accountedFor": len(rows),
        "newlyRejectedSinceBaseline": len(current - set(original)),
        "noLongerRejectedP0P1": len(set(original) - current),
        "changedBaselineDigests": sum(r["digestChangedSinceBaseline"] is True for r in rows),
        "withUnreadOrMissingSources": sum(bool(r["unreadOrMissingSources"]) for r in rows),
        "sourceBlockerCounts": counts(b["code"] for r in rows for b in r["sourceBlockerDiagnostics"]),
        "reviewDispositions": counts(d["disposition"] for r in rows for d in r["reviewDispositions"]),
        "findingSeverity": counts(f["finding"]["severity"] for r in rows for f in r["structuredFindingLinks"] if f["finding"]),
        "states": counts(r["state"] for r in rows),
        "reviewLifecycle": quality.lifecycle_summary(rows),
        "reviewLifecycleByPriority": {p: quality.lifecycle_summary([r for r in rows if r["priority"] == p])
                                      for p in priorities},
        "legacyAssessmentPropositions": sum(bool(r["reviewLifecycle"]["legacyAssessmentIds"]) for r in rows),
        "ambiguousLifecyclePropositions": sum(bool(r["reviewLifecycle"]["ambiguousResultReferences"]) for r in rows),
        "currentIndependentAssessmentCoverage": sum(bool(r["currentAssessments"]) for r in rows),
        "dimensions": {k: counts(r["dimensions"][k] for r in rows) for k in DIMENSIONS},
        "productRelevance": {d: counts(r["productRelevance"][d] for r in rows) for d in domains},
        "reviewStatus": counts(r["reviewStatus"] for r in rows),
        "mechanicalCandidateReasons": counts(c for r in rows for c in {s["code"] for s in r["mechanicalCandidateReasons"]}),
        "structuredFindingSubcodes": counts(f["subcode"] for r in rows for f in r["structuredFindingLinks"]),
        "blockers": counts(b for r in rows for b in r["blockers"]),
    }
    return {
        "schemaVersion": "1.0.0", "baseCommit": inventory["baseCommit"],
        "cohortBaselineCommit": cohort["baselineCommit"], "asOf": projection["asOf"],
        "policyVersion": projection["policyVersion"], "ledgerProvided": projection["ledgerProvided"],
        "evidenceValidationPerformed": projection["evidenceValidationPerformed"],
        "summary": summary, "records": rows,
        "candidateRemediationPackages": [
            {"priority": p, "action": a, "propositionIds": sorted(v)}
            for (p, a), v in sorted(remediation.items())
        ],
        "completion": "NOT_ATTESTED",
    }


def markdown(report):
    s = report["summary"]
    lines = ["# LR7-C reconciliation", "", "Diagnostic only; no automatic semantic judgments, approvals or completion.",
             "", "Commit: " + report["baseCommit"], "As of: " + report["asOf"], "",
             f"- Baseline population: {s['baselinePopulation']}",
             f"- Current rejected P0/P1: {s['currentlyRejectedP0P1']}",
             f"- IDs accounted for: {s['accountedFor']}",
             f"- IDs with current independent assessment: {s['currentIndependentAssessmentCoverage']}",
             "- State counts: " + ", ".join(f"{k}: {v}" for k, v in s["states"].items()), "",
             "## Dimensions", "", "| Dimension | State | Count |", "|---|---|---:|"]
    for k, v in sorted({**s["dimensions"], **{"productRelevance/" + k: v for k, v in s["productRelevance"].items()},
                        "reviewStatus": s["reviewStatus"]}.items()):
        for value, n in v.items():
            lines.append(f"| {k} | {value} | {n} |")
    lines += quality.lifecycle_markdown(s)
    lines += ["", "## All cohort and currently rejected IDs", "",
              "| Proposition | Priority | Assessment state | Blockers |", "|---|---|---|---|"]
    for row in report["records"]:
        lines.append(f"| {row['propositionId']} | {row['priority']} | {row['state']} | "
                     + ", ".join(row["blockers"]) + " |")
    lines += ["", "See reconciliation.json for linked findings, mechanically suggested reasons, dimensions and remediation routing.",
              "The report does not confirm rejection justification without independent legal review.", ""]
    return "\n".join(lines)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    for name in ("inventory", "projection", "cohort", "output"):
        parser.add_argument("--" + name, required=True, type=pathlib.Path)
    args = parser.parse_args()
    root = pathlib.Path(__file__).resolve().parents[1]
    output = args.output.resolve()
    if output.is_relative_to(root):
        raise ValueError("output must be outside repository")
    def read_record(ref):
        path = (root / ref).resolve()
        if not path.is_relative_to(root / quality.REVIEW):
            raise ValueError("unsafe assessment/result reference")
        return json.loads(path.read_bytes())
    report = reconcile(*(json.loads(p.read_bytes()) for p in (args.inventory, args.projection, args.cohort)),
                       read_record=read_record)
    output.mkdir(parents=True, exist_ok=True)
    (output / "reconciliation.json").write_text(rejection_inventory.stable(report), encoding="utf-8")
    (output / "reconciliation.md").write_text(markdown(report), encoding="utf-8")


if __name__ == "__main__":
    main()
