"""Compact diagnostic discovery of historical same-digest temporal review candidates."""

from collections import Counter

PRIORITIES = ("P0", "P1", "P2", "P3", "UNKNOWN")
GAPS = frozenset({"TEMPORAL_COVERAGE_UNKNOWN", "TEMPORAL_VERIFICATION_UNKNOWN"})


def discover(report):
    """Select evidence-checked coverage gaps, never authorize a claim or reuse."""
    as_of = report["asOf"]
    if not report["evidenceValidationPerformed"]:
        raise ValueError("temporal candidate discovery requires evidence validation")
    candidates = []
    excluded = Counter()
    for row in report["records"]:
        selected = []
        for a in row["assessments"]:
            reasons = set(a["staleReasons"])
            temporal = a["temporalValidity"]
            if a["propositionDigest"] != row["propositionDigest"]:
                excluded["DIGEST_CHANGED"] += 1
            elif a["policyVersion"] != report["policyVersion"]:
                excluded["POLICY_CHANGED"] += 1
            elif a["asOf"] >= as_of or not reasons:
                excluded["NOT_HISTORICAL_STALE"] += 1
            elif row["evidenceValidation"] != "PASS" or row["graphValidation"] != "PASS":
                excluded["EVIDENCE_OR_GRAPH_NOT_VERIFIED"] += 1
            elif (not reasons <= GAPS or set(temporal["reasons"]) != reasons
                  or temporal["status"] != "REASSESS"
                  or temporal["evaluatedAsOf"] != as_of
                  or temporal["reviewCompletedOn"] > as_of):
                excluded["OTHER_OR_INCONSISTENT_BLOCKERS"] += 1
            elif row["priority"] not in PRIORITIES:
                excluded["UNKNOWN_PRIORITY_ENCODING"] += 1
            else:
                selected.append({"assessmentId": a["id"], "asOf": a["asOf"],
                                 "sourceIds": sorted(a["sourceDigests"]),
                                 "reasons": sorted(reasons)})
        if selected:
            # Keep alternatives visible; temporal.define permits only one per proposition.
            selected.sort(key=lambda a: a["assessmentId"])
            selected.sort(key=lambda a: a["asOf"], reverse=True)
            candidates.append({"propositionId": row["propositionId"],
                               "propositionDigest": row["propositionDigest"],
                               "priority": row["priority"],
                               "sourceIds": sorted({s for a in selected for s in a["sourceIds"]}),
                               "assessments": selected})
    candidates.sort(key=lambda r: (PRIORITIES.index(r["priority"]), r["sourceIds"],
                                   r["propositionId"]))
    return {"schemaVersion": "1.0.0", "purpose": "TEMPORAL_REVIEW_DISCOVERY_ONLY",
            "baseCommit": report["baseCommit"], "asOf": as_of,
            "policyVersion": report["policyVersion"],
            "corpusDigest": report["corpusDigest"],
            "sourceRegistryDigest": report["sourceRegistryDigest"],
            "evidenceValidationPerformed": True,
            "liveClaimsChecked": False, "openPrsChecked": False, "semanticApproval": False,
            "candidatePropositions": len(candidates),
            "candidateAssessments": sum(len(r["assessments"]) for r in candidates),
            "candidatePropositionsByPriority": {p: sum(r["priority"] == p for r in candidates)
                                                for p in PRIORITIES},
            "excludedAssessments": dict(sorted(excluded.items())),
            "invalidAssessments": len(report["invalidAssessments"]),
            "candidates": candidates}
