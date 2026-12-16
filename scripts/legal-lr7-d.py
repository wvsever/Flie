"""LR7-D: deterministic, read-only reconciliation and remediation routing.

No routing decision is a claim, legal correction, formal review or release.
"""
import argparse
import collections
import datetime
import importlib.util
import json
import pathlib
import subprocess

from legalfactory import finding_ledger, protocol, quality, queue, rejection_inventory

spec = importlib.util.spec_from_file_location("lr7c", pathlib.Path(__file__).with_name("legal-lr7-c.py"))
lr7c = importlib.util.module_from_spec(spec)
spec.loader.exec_module(lr7c)
PRIORITIES = ("P0", "P1", "P2", "P3", "UNKNOWN")
MATERIAL_RELEVANCE = ("DIRECT", "CONDITIONAL", "INDIRECT")
HISTORICAL = ("HISTORICAL", "SUPERSEDED", "SPLIT", "MERGED")


def baseline(path, commit):
    review = queue.review_module()
    rows = []
    for file in sorted(path.glob("lk-*.json")):
        p = json.loads(file.read_bytes())
        if p["id"] != file.stem:
            raise ValueError("baseline identity mismatch")
        if (p.get("review") or {}).get("decision") == "REJECTED":
            rows.append({"propositionId": p["id"], "baselineDigest": review.proposition_digest(p),
                         "priority": rejection_inventory.priority_of(p)[0],
                         "formalReview": p["review"], "regulatoryIds": sorted(p.get("regulatoryIds", [])),
                         "lifecycle": (p.get("lifecycle") or {}).get("state", "ACTIVE")})
    if not rows:
        raise ValueError("empty baseline rejected population")
    return {"baselineCommit": commit, "records": rows}


def route(row, q):
    # A missing or conflicted assessment is never an instruction to edit.
    if row["state"] not in ("ASSESSED", "PARTIAL") or row["conflicts"]:
        return "ASSESS_OR_RESOLVE_CONFLICT"
    relevance = row["productRelevance"]["construction"]
    other = [v for k, v in row["productRelevance"].items() if k != "construction"]
    # Future-domain UNKNOWN values must not suppress a verified construction finding.
    # The projection populates non-UNKNOWN relevance only from current assessments.
    if relevance == "UNKNOWN":
        return "ASSESS_CONSTRUCTION_RELEVANCE"
    if relevance in MATERIAL_RELEVANCE:
        if row["unreadOrMissingSources"] or row["sourceRegistryIssues"]:
            return "ACQUIRE_OR_VERIFY_SOURCE"
        if row["unresolvedDependencies"]:
            return "RESOLVE_DEPENDENCIES"
        if any(f["finding"] and f["finding"]["resolution"] == "OPEN"
               and f["finding"]["severity"] in protocol.BLOCKING for f in row["structuredFindingLinks"]):
            return "CLAIM_MATERIAL_REMEDIATION"
        core_unknown = [d for d in row["unknownDimensions"] if not d.startswith("productRelevance/")]
        core_missing = [d for d in row.get("missingDimensions", []) if not d.startswith("productRelevance/")]
        if core_unknown or core_missing:
            return "ASSESS_UNRESOLVED_DIMENSIONS"
        if q["existingFactoryReady"] is True and not q["existingGateReasons"]:
            return "EXISTING_GATE_READY"
        return "RECONCILE_RESTRICTIONS_AND_REVIEW"
    if relevance in ("CONTEXTUAL", "IRRELEVANT"):
        if row["unreadOrMissingSources"] or row["sourceRegistryIssues"]:
            return "ACQUIRE_OR_VERIFY_SOURCE"
        if row["unresolvedDependencies"]:
            return "RESOLVE_DEPENDENCIES"
        if any(f["finding"] and f["finding"]["resolution"] == "OPEN"
               and f["finding"]["severity"] in protocol.BLOCKING
               and f["finding"].get("code") != "RELEVANCE"
               and f.get("subcode") != "OUTSIDE_PRODUCT_SCOPE"
               for f in row["structuredFindingLinks"]):
            return "CLAIM_MATERIAL_REMEDIATION_RESTRICTED"
    if relevance == "CONTEXTUAL":
        return "CONTEXTUAL_REVIEW_RESTRICTED"
    if relevance == "IRRELEVANT" and any(v in MATERIAL_RELEVANCE or v == "CONTEXTUAL" for v in other):
        return "FUTURE_SECTOR_CANDIDATE_RESTRICTED"
    if relevance == "IRRELEVANT" and other and all(v == "IRRELEVANT" for v in other):
        return "EXCLUSION_CANDIDATE_RESTRICTED"
    return "DEFER_UNVERIFIED_SECTOR_SCOPE"


def audit_metrics(rows):
    """Report observations, not independent legal acceptance or dispatch authority."""
    def aggregate(group):
        improved = [r for r in group if r["currentRevisionChangeKinds"]]
        complete = [r for r in group if r["currentAssessments"] and not
                    (r["missingDimensions"] or r["unknownDimensions"] or r["conflicts"])]
        dates = collections.Counter()
        for r in improved:
            dates.update({h["completedAt"][:10] for h in r["publishedHistory"]
                          if h["phase"] == "IMPROVEMENT"
                          and h.get("item", {}).get("outputSha256") == r["propositionDigest"]
                          and h.get("item", {}).get("inputSha256") != r["propositionDigest"]})
        return {
            "population": len(group),
            "currentlyRejected": sum(r["currentlyRejected"] for r in group),
            "historicalAssessmentCoverage": sum(bool(r["assessmentHistory"]) for r in group),
            "historicalAssessmentCoverageOfRejected": sum(
                bool(r["assessmentHistory"]) and r["currentlyRejected"] for r in group),
            "currentAssessmentCoverage": sum(bool(r["currentAssessments"]) for r in group),
            "completeCurrentDimensionCoverage": len(complete),
            "incompleteOrAbsentCurrentDimensionCoverage": len(group) - len(complete),
            "currentConflicts": sum(bool(r["conflicts"]) for r in group),
            "currentRevisionImproved": len(improved),
            "improvedWithoutCurrentDigestFinalReview": sum(
                not r["currentDigestFinalReviewResults"] for r in improved),
            "improvedWithCurrentDigestFinalReview": sum(
                bool(r["currentDigestFinalReviewResults"]) for r in improved),
            "improvedWithExistingGateReady": sum(r["readinessVerifiedByExistingGate"] for r in improved),
            "improvementCompletionDateObservations": dict(sorted(dates.items())),
        }

    return {"total": aggregate(rows),
            "byPriority": {p: aggregate([r for r in rows if r["priority"] == p]) for p in PRIORITIES},
            "formalLR7Acceptance": "NOT_ATTESTED",
            "liveClaimEligibility": "NOT_EVALUATED",
            "notice": ("Counts of matching published current-revision records, not all historical "
                       "improvements, merge dates or verified LR7-D attribution. A final-review result "
                       "or existing-gate pass does not establish formal LR7 acceptance.")}


def reconcile(inventory, projection, cohort, history, read_record):
    report = lr7c.reconcile(inventory, projection, cohort, read_record=read_record, priorities=PRIORITIES)
    inv = lr7c.index(inventory["records"])
    original = lr7c.index(cohort["records"])
    projected = lr7c.index(projection["records"])
    # Verify even records whose priority or formal decision changed.
    rejected = {p for p, q in projected.items() if q["formalStatus"] == "REJECTED"}
    if rejected != set(inv):
        raise ValueError("full rejected population mismatch")
    if set(original) | rejected != {r["propositionId"] for r in report["records"]}:
        raise ValueError("cohort membership mismatch")
    actions = collections.defaultdict(list)
    finding_counts = collections.Counter()
    finding_domains = collections.Counter()
    changes = collections.Counter()
    dispositions = collections.Counter()
    for row in report["records"]:
        pid = row["propositionId"]
        q = projected[pid]
        i, b = inv.get(pid, {}), original.get(pid, {})
        row["originalFormalReview"] = b.get("formalReview") or i.get("formalReview")
        row["currentFormalReview"] = i.get("formalReview")
        row["regulatoryIds"] = i.get("regulatoryIds", b.get("regulatoryIds", []))
        row["lifecycle"] = q["lifecycle"]
        row["currentlyRejected"] = pid in rejected
        row["existingFactoryReady"] = q["existingFactoryReady"]
        row["evidenceValidation"] = q["evidenceValidation"]
        row["graphValidation"] = q["graphValidation"]
        row["route"] = route(row, q)
        # Keep actual published improvement and review history distinct from routing.
        row["publishedHistory"] = history.get(pid, [])
        final = []
        current_changes = []
        current_dispositions = []
        for h in row["publishedHistory"]:
            item = h.get("item", {})
            if h["phase"] == "IMPROVEMENT" and item.get("outputSha256") == q["propositionDigest"] and item.get("inputSha256") != item.get("outputSha256"):
                current_changes.append(item.get("changeKind", "UNSPECIFIED"))
                current_dispositions.append(item["disposition"])
            if h["phase"] == "FINAL_REVIEW" and item.get("inputSha256") == q["propositionDigest"]:
                final.append(h)
        row["currentRevisionChangeKinds"] = sorted(set(current_changes))
        row["currentRevisionImprovementDispositions"] = sorted(set(current_dispositions))
        for disposition in row["currentRevisionImprovementDispositions"]:
            dispositions[disposition] += 1
        row["currentDigestFinalReviewResults"] = final
        for kind in row["currentRevisionChangeKinds"]:
            changes[kind] += 1
        # A final-review result is not necessarily a qualifying pass.
        row["readinessVerifiedByExistingGate"] = q["existingFactoryReady"] is True
        row["historicalLifecycle"] = q["lifecycle"] in HISTORICAL
        row["dispatchRequiresLiveClaimAndFence"] = True
        actions[row["route"]].append(pid)
        seen = set()
        for f in row["structuredFindingLinks"]:
            detail = f["finding"]
            if detail is None:
                raise ValueError("missing linked finding detail")
            key = (f["resultReference"], f["findingId"])
            if key in seen:
                continue
            seen.add(key)
            finding_counts[(detail["code"], detail["severity"], detail["resolution"])] += 1
            for reg in row["regulatoryIds"] or ["UNKNOWN"]:
                finding_domains[(reg, detail["code"], detail["severity"])] += 1
    s = report["summary"]
    s["currentlyRejected"] = s.pop("currentlyRejectedP0P1")
    s["noLongerRejected"] = s.pop("noLongerRejectedP0P1")
    s["routes"] = {k: len(v) for k, v in sorted(actions.items())}
    s["publishedCurrentRevisionChangeKinds"] = dict(sorted(changes.items()))
    s["publishedCurrentRevisionImprovementDispositions"] = dict(sorted(dispositions.items()))
    s["withCurrentDigestFinalReview"] = sum(bool(r["currentDigestFinalReviewResults"]) for r in report["records"])
    s["currentFactoryReadyVerified"] = sum(r["readinessVerifiedByExistingGate"] for r in report["records"])
    s["historicalLifecycle"] = sum(r["historicalLifecycle"] for r in report["records"])
    s["staleAssessments"] = sum(bool(a["staleReasons"]) for r in report["records"] for a in r["assessmentHistory"])
    s["findingsByCodeSeverityResolution"] = [{"code": c, "severity": v, "resolution": z, "count": n}
                                             for (c,v,z),n in sorted(finding_counts.items())]
    s["findingsByRegulatoryIdCodeSeverity"] = [{"regulatoryId": r, "code": c, "severity": v, "count": n}
                                              for (r,c,v),n in sorted(finding_domains.items())]
    report["routing"] = [{"route": k, "propositionIds": sorted(v)} for k,v in sorted(actions.items())]
    # Remove LR7-C's broad suggestion list; only this report's restricted routing is offered.
    report.pop("candidateRemediationPackages")
    s["auditMetrics"] = audit_metrics(report["records"])
    report["completion"] = "NOT_ATTESTED"
    return report


def markdown(report):
    s = report["summary"]
    lines = ["# LR7-D remediation reconciliation", "", "Read-only; no legal findings, claims, promotions or completion are inferred.",
             "", "Commit: " + report["baseCommit"], "Baseline: " + report["cohortBaselineCommit"],
             "As of: " + report["asOf"], "",
             f"- Baseline rejected: {s['baselinePopulation']}", f"- Current rejected: {s['currentlyRejected']}",
             f"- Accounted for: {s['accountedFor']}", f"- Current independent assessments: {s['currentIndependentAssessmentCoverage']}",
             f"- Current final-review results: {s['withCurrentDigestFinalReview']}",
             f"- Existing gate readiness verified: {s['currentFactoryReadyVerified']}",
             f"- Stale assessments: {s['staleAssessments']}", "", "## Routing (not claims)", "",
             "| Route | Count |", "|---|---:|"]
    lines += [f"| {k} | {v} |" for k,v in s["routes"].items()]
    if "auditMetrics" in s:
        lines += ["", "## Audit metrics (observations, not formal acceptance)", "",
                  "| Priority | Rejected | Historical coverage (rejected) | Current coverage | Complete current dimensions | Improved | Awaiting final review | Existing gate ready (improved) |",
                  "|---|---:|---:|---:|---:|---:|---:|---:|"]
        for p, m in s["auditMetrics"]["byPriority"].items():
            lines.append(f"| {p} | {m['currentlyRejected']} | {m['historicalAssessmentCoverageOfRejected']} | {m['currentAssessmentCoverage']} | {m['completeCurrentDimensionCoverage']} | {m['currentRevisionImproved']} | {m['improvedWithoutCurrentDigestFinalReview']} | {m['improvedWithExistingGateReady']} |")
        lines += ["", s["auditMetrics"]["notice"]]
    if "sameSnapshotDateFilterComparison" in s:
        lines += ["", "## Same-snapshot temporal selection comparison (diagnostic only)", "",
                  "| Cohort | Population | Legacy exact-date coverage | Current coverage | Existing gate ready |",
                  "|---|---:|---:|---:|---:|"]
        for k, v in sorted(s["sameSnapshotDateFilterComparison"].items()):
            lines.append(f"| {k} | {v['population']} | {v['legacyExactDateCoverage']} | {v['currentProjectionCoverage']} | {v['existingGateReady']} |")
    lines += ["", "See reconciliation.json for every ID, original review, linked findings, restrictions, missing sources and published result history.",
              "No route authorizes editing before live claim/fence validation and full source verification. No completion attested.", ""]
    return "\n".join(lines)


def operational_timestamp(value):
    """Only offset-aware timestamps are eligible for reporting windows."""
    if not isinstance(value, str):
        return None
    try:
        dt = datetime.datetime.fromisoformat(value.replace("Z", "+00:00"))
        return dt.astimezone(datetime.timezone.utc) if dt.tzinfo is not None else None
    except (ValueError, OverflowError):
        return None


def operational_throughput(projection, ledger, report, end, hours=(1, 6, 24, 168, 720)):
    """Current-snapshot cohorts by review completion time, not historical closure events.

    The ledger attests to current observation closure, not semantic equivalence between
    observations or the instant closure was first published. Do not invent either.
    """
    if any(x["baseCommit"] != projection["baseCommit"] or x["asOf"] != projection["asOf"]
           for x in (ledger, report)):
        raise ValueError("operational report snapshot mismatch")
    if end.tzinfo is None or any(h <= 0 for h in hours):
        raise ValueError("invalid operational window")
    end = end.astimezone(datetime.timezone.utc)
    observations = ledger["observations"]
    if len({o["observationId"] for o in observations}) != len(observations):
        raise ValueError("duplicate material finding observation")
    evidence_validated = projection.get("evidenceValidationPerformed") is True
    closed = [o for o in observations if o["closureVerified"]]
    if len(closed) != ledger["summary"]["verifiedClosures"]:
        raise ValueError("material finding closure count mismatch")
    dated = []
    missing = 0
    future = 0
    # One unit per explicitly closed origin observation; multiple attestations never
    # create extra closed units. Any missing candidate time makes the earliest unknown.
    for o in closed:
        valid = [r for r in o["resolutionHistory"] if r["currentEvidenceValid"]
                 and r["outcome"] == "RESOLVED" and not r["disputed"]]
        times = [operational_timestamp(r.get("completedAt")) for r in valid]
        if not times or any(t is None for t in times):
            missing += 1
        elif any(t > end for t in times):
            future += 1
        else:
            dated.append(min(times))

    def window(start, stop):
        count = sum(start < t <= stop for t in dated) if evidence_validated else None
        return {"startExclusive": start.isoformat(), "endInclusive": stop.isoformat(),
                "currentVerifiedObservationClosuresByReviewCompletion": count,
                "observedPerHour": round(count / ((stop - start).total_seconds() / 3600), 6)
                if count is not None else None,
                "distinctVerifiedLegalDefectsResolved": None,
                "distinctVerifiedLegalDefectsResolvedPerHour": None}

    windows = {}
    for h in hours:
        boundary = end - datetime.timedelta(hours=h)
        current = window(boundary, end)
        previous = window(boundary - datetime.timedelta(hours=h), boundary)
        windows[str(h)] = {"current": current, "preceding": previous}
    totals = report["summary"]["auditMetrics"]["total"]
    return {
        "schemaVersion": "1.0.0", "baseCommit": projection["baseCommit"],
        "asOf": projection["asOf"], "policyVersion": projection["policyVersion"],
        "corpusDigest": projection["corpusDigest"],
        "sourceRegistryDigest": projection["sourceRegistryDigest"],
        "ledgerDigest": projection.get("ledgerDigest"),
        "windowEnd": end.isoformat(), "windowEndSource": "CHECKOUT_GIT_COMMITTER_TIMESTAMP",
        "eventTimestampSource": "REVIEW_RESULT_COMPLETED_AT_AGENT_REPORTED",
        "evidenceValidationPerformed": evidence_validated,
        "closureVerificationStatus": ledger["summary"]["closureVerificationStatus"],
        "materialFindingObservations": len(observations),
        "currentlyVerifiedClosureObservations": len(closed) if evidence_validated else None,
        "verifiedClosureObservationTimestampCoverage": {
            "dated": len(dated) if evidence_validated else None,
            "missingOrInvalid": missing if evidence_validated else None,
            "afterSnapshot": future if evidence_validated else None},
        "distinctUnderlyingDefectCount": None,
        "distinctLegalClosureThroughputStatus": "UNKNOWN_SEMANTIC_DEDUPLICATION_AND_PUBLICATION_HISTORY",
        "historicalGrossAndNetClosureThroughputStatus": "UNKNOWN_NO_HISTORICAL_VALIDITY_SNAPSHOTS",
        "currentQualityPopulation": {k: projection["summary"].get(k) for k in (
            "propositions", "validAssessments", "currentlyValidAssessments", "staleAssessments",
            "crossDateValidAssessments", "publishedTemporalAttestations", "currentlyUsableTemporalAttestations",
            "publishedAdversarialAssessments", "currentAdversarialAssessments", "currentOpenMaterialFindings")},
        "currentRemediationCohort": {k: totals[k] for k in (
            "population", "currentlyRejected", "currentRevisionImproved",
            "improvedWithoutCurrentDigestFinalReview", "improvedWithCurrentDigestFinalReview",
            "improvedWithExistingGateReady")},
        "formalLR7Acceptance": report["summary"]["auditMetrics"]["formalLR7Acceptance"],
        "findingObservationStates": ledger["summary"]["states"],
        "windowsHours": windows,
        "limitations": [
            "All windows retrospectively filter one current evidence-validated snapshot, not historical snapshots.",
            "Completion timestamps are reviewer-reported, not first publication or first closure timestamps.",
            "Multiple origin observations can concern one legal defect; semantic match candidates are not equivalence.",
            "No inference of restored validity, reopened events, review quorum or legal acceptance from current counts.",
            "No live claim or executor history is included in this projection."
        ]}


def operational_markdown(report):
    count = report["currentlyVerifiedClosureObservations"]
    lines = ["## Operational throughput: current-snapshot closure observations", "",
             "Distinct independently verified legal defects resolved per hour: **UNKNOWN**.", "",
             "Current verified finding observation closures: " + ("UNKNOWN" if count is None else str(count)),
             "", "Window end (UTC): " + report["windowEnd"], "",
             "| Hours | Current window | Preceding window |", "| ---: | ---: | ---: |"]
    for hours, comparison in report["windowsHours"].items():
        def display(w):
            n = w["currentVerifiedObservationClosuresByReviewCompletion"]
            return "UNKNOWN" if n is None else str(n)
        lines.append(f"| {hours} | {display(comparison['current'])} | {display(comparison['preceding'])} |")
    lines += ["", "Counts use currently verified observations and review completion timestamps, not publication events.",
              "The preceding window is not a historical snapshot; no distinct-defect throughput or net closure is inferred.",
              ""]
    return "\n".join(lines)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    for name in ("inventory", "projection", "baseline-dir", "output"):
        parser.add_argument("--" + name, required=True, type=pathlib.Path)
    parser.add_argument("--baseline-commit", required=True)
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
    entries, errors = rejection_inventory._load_results(root)
    if errors:
        raise ValueError("invalid review results")
    projection = json.loads(args.projection.read_bytes())
    history = rejection_inventory._index_results(entries)
    report = reconcile(json.loads(args.inventory.read_bytes()), projection,
                       baseline(args.baseline_dir, args.baseline_commit), history, read_record)
    ledger = finding_ledger.build(projection, report["records"], history, queue.read_sources(root),
                                  (root / "docs/texts-to-download.md").read_text(encoding="utf-8"))
    report["summary"]["materialFindingLedger"] = ledger["summary"]
    report["materialFindingLedgerFile"] = "finding-ledger.json"
    pinned = json.loads((root / "docs/legal-knowledge/review/lr7-c-cohort.json").read_bytes())
    pinned_ids = {r["propositionId"] for r in pinned["records"]}
    if len(pinned_ids) != 96:
        raise ValueError("mandatory LR7-C cohort must contain 96 distinct IDs")
    by_id = {r["propositionId"]:r for r in report["records"]}
    if not pinned_ids <= by_id.keys():
        raise ValueError("mandatory cohort not fully reconciled")
    comparison = {}
    for label, ids in [("P0_P1_PINNED", pinned_ids)] + [(p, {r["propositionId"] for r in report["records"]
                                                if r["priority"] == p}) for p in ("P2","P3","UNKNOWN")]:
        rr = [by_id[pid] for pid in sorted(ids)]
        comparison[label] = {"population":len(rr),
            "legacyExactDateCoverage":sum(any(a["asOf"] == projection["asOf"] and not
                (set(a["staleReasons"]) - set(a.get("temporalValidity", {}).get("reasons", [])))
                for a in r["assessmentHistory"]) for r in rr),
            "currentProjectionCoverage":sum(bool(r["currentAssessments"]) for r in rr),
            "existingGateReady":sum(r["readinessVerifiedByExistingGate"] for r in rr)}
    report["summary"]["sameSnapshotDateFilterComparison"] = comparison
    # Anchor to the checkout, not wall-clock time, preserving deterministic LR7 reruns.
    end = operational_timestamp(subprocess.check_output(
        ["git", "show", "-s", "--format=%cI", projection["baseCommit"]], cwd=root, text=True).strip())
    if end is None:
        raise ValueError("missing checkout committer timestamp")
    operational = operational_throughput(projection, ledger, report, end)
    report["summary"]["operationalThroughput"] = operational
    output.mkdir(parents=True, exist_ok=True)
    (output / "reconciliation.json").write_text(rejection_inventory.stable(report), encoding="utf-8")
    (output / "reconciliation.md").write_text(
        markdown(report) + "\n" + finding_ledger.markdown(ledger) + "\n" + operational_markdown(operational),
        encoding="utf-8")
    (output / "operational-throughput.json").write_text(rejection_inventory.stable(operational), encoding="utf-8")
    (output / "finding-ledger.json").write_text(rejection_inventory.stable(ledger), encoding="utf-8")
    (output / "finding-ledger.md").write_text(finding_ledger.markdown(ledger), encoding="utf-8")


if __name__ == "__main__":
    main()
