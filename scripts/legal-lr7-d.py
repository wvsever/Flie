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

from legalfactory import effective_throughput, finding_ledger, protocol, quality, queue, rejection_inventory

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
        explicit = [h for h in finding_ledger.visible(row["publishedHistory"], projection["asOf"])
                    if h["phase"] == "IMPROVEMENT" and h.get("remediationClaim")
                    and h.get("item", {}).get("findingMappings")]
        row["remediationLifecycle"] = {
            "historicalResultReferences": sorted({h["reference"] for h in explicit}),
            "currentChangedResultReferences": sorted({h["reference"] for h in explicit
                if h["item"].get("outputSha256") == q["propositionDigest"]
                and h["item"].get("inputSha256") != q["propositionDigest"]}),
        }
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
    s["remediationLifecycle"] = {p: {
        "historicalPropositions": sum(bool(r["remediationLifecycle"]["historicalResultReferences"])
                                      for r in report["records"] if r["priority"] == p),
        "currentChangedPropositions": sum(bool(r["remediationLifecycle"]["currentChangedResultReferences"])
                                          for r in report["records"] if r["priority"] == p),
    } for p in PRIORITIES}
    report["completion"] = "NOT_ATTESTED"
    return report


def acceptance_diagnostics(report, ledger):
    """Conservative checklist for published, changed same-proposition revisions.

    It consumes existing validated projections and the explicit finding ledger.
    It cannot approve a proposition, authorize retrieval, or assess legal truth.
    A clean checklist only means no blocker was found by these recorded checks.
    """
    if (report["baseCommit"], report["asOf"]) != (ledger["baseCommit"], ledger["asOf"]):
        raise ValueError("acceptance inputs must share checkout and projection date")
    findings = collections.defaultdict(list)
    for observation in ledger["observations"]:
        findings[observation["propositionId"]].append(observation)
    diagnostics = []
    for row in sorted(report["records"], key=lambda r: r["propositionId"]):
        pid, digest = row["propositionId"], row["propositionDigest"]
        history = finding_ledger.visible(row["publishedHistory"], report["asOf"])
        changes = [h for h in history if h["phase"] == "IMPROVEMENT"
                   and h.get("item", {}).get("outputSha256") == digest
                   and h["item"]["inputSha256"] != digest]
        if not changes:
            continue
        last = max(protocol._instant(h["completedAt"]) for h in changes)
        writers = {h["actor"]["sessionId"] for h in changes}
        reviews = [h for h in history if h["phase"] == "FINAL_REVIEW"
                   and h.get("item", {}).get("inputSha256") == digest
                   and protocol._instant(h["completedAt"]) > last
                   and h["actor"]["role"] == "REVIEWER"
                   and h["actor"]["sessionId"] not in writers]
        passing = [h for h in reviews if h["item"]["disposition"] == "PASS"
                   and not h["item"].get("unreadSources")
                   and not any(f["severity"] in protocol.BLOCKING and f["resolution"] in ("OPEN", "BOUNDED")
                               for f in h["item"].get("findings", []))]
        current_refs = {a["resultReference"] for a in row["currentAssessments"]}
        assessed_passes = [h["reference"] for h in passing if h["reference"] in current_refs]
        # A later non-clean independent review must not be hidden by an older
        # clean pass, even if it carries no separately recorded material finding.
        latest_assessed_pass = max((protocol._instant(h["completedAt"]) for h in passing
                                    if h["reference"] in current_refs), default=None)
        adverse = sorted(h["reference"] for h in reviews if h not in passing
                         and (latest_assessed_pass is None
                              or protocol._instant(h["completedAt"]) >= latest_assessed_pass))
        unresolved = sorted(f["observationId"] for f in findings[pid] if not f["closureVerified"])
        reasons = []
        if not reviews:
            reasons.append("NO_SUBSEQUENT_INDEPENDENT_FINAL_REVIEW")
        elif not passing:
            reasons.append("NO_CLEAN_INDEPENDENT_FINAL_PASS")
        elif not assessed_passes:
            reasons.append("NO_CURRENT_ASSESSMENT_LINKED_TO_FINAL_PASS")
        if adverse:
            reasons.append("UNRESOLVED_ADVERSE_FINAL_REVIEW")
        if unresolved:
            reasons.append("MATERIAL_FINDING_CLOSURE_NOT_VERIFIED")
        if row["evidenceValidation"] != "PASS":
            reasons.append("EVIDENCE_NOT_VALIDATED")
        if row["graphValidation"] != "PASS":
            reasons.append("GRAPH_NOT_VALIDATED")
        if not row["readinessVerifiedByExistingGate"]:
            reasons.append("EXISTING_REVIEW_GATE_NOT_MET")
        if not row["currentAssessments"]:
            reasons.append("NO_CURRENT_ASSESSMENT")
        if row["conflicts"]:
            reasons.append("ASSESSMENT_CONFLICT")
        # Future domain uncertainty must remain visible, but does not itself
        # prevent checking a correction for the construction domain.
        required = lambda d: not d.startswith("productRelevance/") or d == "productRelevance/construction"
        incomplete = sorted({d for d in row["missingDimensions"] + row["unknownDimensions"] if required(d)})
        if incomplete:
            reasons.append("INCOMPLETE_CORE_OR_CONSTRUCTION_DIMENSIONS")
        if row["unreadOrMissingSources"] or row["sourceRegistryIssues"]:
            reasons.append("SOURCE_GAPS_REMAIN")
        if row["unresolvedDependencies"]:
            reasons.append("DEPENDENCIES_UNRESOLVED")
        if row["currentlyRejected"]:
            reasons.append("FORMAL_REJECTION_RETAINED")
        if row["lifecycle"] != "ACTIVE":
            reasons.append("NON_ACTIVE_LIFECYCLE")
        explicit_changes = [h for h in changes if h.get("remediationClaim") and h["item"].get("findingMappings")]
        acceptance_stage = row.get("reviewLifecycle", {}).get("stages", {}).get("INDEPENDENT_ACCEPTANCE", {})
        tagged = set(acceptance_stage.get("currentResultReferences", []))
        required_dimensions = {*quality.DIMENSIONS, "productRelevance/construction"}
        coverage = acceptance_stage.get("currentResultDimensionCoverage", {})
        tagged_passes = [h for h in passing if h["reference"] in tagged and h["reference"] in current_refs]
        missing_by_result = {h["reference"]: sorted(required_dimensions -
            set(coverage.get(h["reference"], {}).get("qualifiedDimensions", [])))
            for h in tagged_passes}
        explicit_passes = [h for h in tagged_passes if not missing_by_result[h["reference"]]]
        explicit_latest = max((protocol._instant(h["completedAt"]) for h in explicit_passes), default=None)
        explicit_blockers = list(reasons)
        if not explicit_changes:
            explicit_blockers.append("NO_EXPLICIT_REMEDIATION_RESULT")
        if not tagged_passes:
            explicit_blockers.append("NO_CURRENT_EXPLICIT_ACCEPTANCE_REVIEW")
        elif not explicit_passes:
            explicit_blockers.append("INCOMPLETE_EXPLICIT_ACCEPTANCE_REVIEW_DIMENSIONS")
        elif any(h not in passing and protocol._instant(h["completedAt"]) >= explicit_latest for h in reviews):
            explicit_blockers.append("ADVERSE_REVIEW_AFTER_EXPLICIT_ACCEPTANCE")
        diagnostics.append({"propositionId": pid, "propositionDigest": digest, "priority": row["priority"],
                            "explicitRemediationResults": sorted(h["reference"] for h in explicit_changes),
                            "explicitIndependentAcceptanceResults": sorted(h["reference"] for h in explicit_passes),
                            "explicitAcceptanceMissingDimensionsByResult": missing_by_result,
                            "independentAcceptanceBlockers": sorted(set(explicit_blockers)),
                            "independentAcceptanceStatus": "CHECKLIST_VERIFIED" if not explicit_blockers else "NOT_VERIFIED",
                            "improvementResults": sorted(h["reference"] for h in changes),
                            "independentFinalReviewResults": sorted(h["reference"] for h in reviews),
                            "cleanFinalPassResults": sorted(h["reference"] for h in passing),
                            "currentAssessmentLinkedFinalPassResults": sorted(assessed_passes),
                            "adverseFinalReviewResults": adverse,
                            "unverifiedMaterialObservationIds": unresolved,
                            "incompleteCoreOrConstructionDimensions": incomplete,
                            "blockers": sorted(reasons),
                            "status": "BLOCKERS_RECORDED" if reasons else "NO_RECORDED_CHECKLIST_BLOCKERS",
                            "formalAcceptance": "NOT_ATTESTED", "retrievalPromotionAuthorized": False})
    return {"scope": "CURRENT_CHANGED_REVISIONS_IN_LR7_D_RECONCILIATION",
            "baseCommit": report["baseCommit"], "asOf": report["asOf"],
            "formalAcceptance": "NOT_ATTESTED", "liveClaimEligibility": "NOT_EVALUATED",
            "summary": {"population": len(diagnostics),
                        "withRecordedBlockers": sum(bool(r["blockers"]) for r in diagnostics),
                        "withoutRecordedChecklistBlockers": sum(not r["blockers"] for r in diagnostics),
                        "explicitIndependentAcceptanceVerified": sum(r["independentAcceptanceStatus"] == "CHECKLIST_VERIFIED" for r in diagnostics),
                        "blockerCounts": dict(sorted(collections.Counter(
                            b for r in diagnostics for b in r["blockers"]).items()))},
            "records": diagnostics}


def resolution_throughput(projection, report, ledger, anchor):
    """Project existing independent resolution attestations, not distinct legal defects.

    The checkout commit time anchors reproducible UTC windows. Result completedAt
    is reviewer-provided, not merge time or a historical validity transition.
    """
    for source in (report, ledger):
        if any(source[k] != projection[k] for k in ("baseCommit", "asOf")):
            raise ValueError("resolution throughput snapshot mismatch")
    if not projection["evidenceValidationPerformed"]:
        raise ValueError("resolution throughput requires evidence-validated projection")
    end = protocol._when(anchor, "report anchor").astimezone(datetime.timezone.utc)
    baseline = {r["propositionId"] for r in report["records"] if r["baselineMember"]}
    rejected = {r["propositionId"] for r in report["records"] if r["currentlyRejected"]}
    observations = {}
    resolution_ids = {}
    for obs in ledger["observations"]:
        oid = obs["observationId"]
        if oid in observations:
            raise ValueError("duplicate material observation identity")
        observations[oid] = obs
        for att in obs["resolutionHistory"]:
            rid = att["resolutionId"]
            if rid in resolution_ids and resolution_ids[rid] != (oid, att):
                raise ValueError("conflicting resolution identity")
            resolution_ids[rid] = (oid, att)
    if sum(o["closureVerified"] for o in observations.values()) != ledger["summary"]["verifiedClosures"]:
        raise ValueError("closure summary mismatch")

    def completion(att):
        try:
            value = protocol._when(att.get("completedAt"), "resolution completion")
            return value.astimezone(datetime.timezone.utc) if value <= end else None
        except (ValueError, TypeError, OverflowError):
            return None

    def scope(members):
        selected = {oid: o for oid, o in observations.items()
                    if members is None or o["propositionId"] in members}
        attestations = [(oid, att, completion(att)) for oid, att in resolution_ids.values()
                        if oid in selected]
        valid = collections.defaultdict(list)
        for oid, att, at in attestations:
            if att["currentEvidenceValid"] and not att["disputed"] and att["outcome"] == "RESOLVED":
                valid[oid].append(at)
        closed = {oid for oid, o in selected.items() if o["closureVerified"]}
        # An origin observation is counted once, at its earliest currently
        # qualifying review completion. Unknown earlier dates prevent placement.
        dates = {}
        for oid in closed:
            candidates = valid[oid]
            if candidates and all(at is not None for at in candidates):
                dates[oid] = min(candidates)

        def window(start, stop, hours):
            count = sum(start < at <= stop for at in dates.values())
            events = [att for _, att, at in attestations if at is not None and start < at <= stop]
            return {"startExclusive": start.isoformat(), "endInclusive": stop.isoformat(),
                    "explicitResolutionAttestationObservations": len(events),
                    "attestationOutcomes": dict(sorted(collections.Counter(a["outcome"] for a in events).items())),
                    "currentlyVerifiedOriginObservationsByReviewCompletion": count,
                    "currentlyVerifiedOriginObservationsPerHour": round(count / hours, 6),
                    "verifiedDistinctLegalDefectsResolved": None,
                    "verifiedDistinctLegalDefectsResolvedPerHour": None}

        windows = {}
        for hours in (1, 6, 24, 168, 720):
            mid = end - datetime.timedelta(hours=hours)
            windows[str(hours)] = {"current": window(mid, end, hours),
                                   "previous": window(mid - datetime.timedelta(hours=hours), mid, hours)}
        return {"materialObservationPopulation": len(selected),
                "currentlyVerifiedOriginObservations": len(closed),
                "originObservationsWithExplicitResolutionHistory": sum(bool(o["resolutionHistory"]) for o in selected.values()),
                "resolutionAttestationObservations": len(attestations),
                "resolutionAttestationsWithMissingInvalidOrFutureCompletion": sum(at is None for _, _, at in attestations),
                "currentlyVerifiedOriginsWithoutUsableCompletion": len(closed) - len(dates),
                "states": dict(sorted(collections.Counter(o["state"] for o in selected.values()).items())),
                "windows": windows}

    return {"schemaVersion": "1.0.0", "baseCommit": projection["baseCommit"],
            "asOf": projection["asOf"], "anchor": end.isoformat(),
            "policyVersion": projection["policyVersion"], "corpusDigest": projection["corpusDigest"],
            "sourceRegistryDigest": projection["sourceRegistryDigest"],
            "ledgerProvided": projection["ledgerProvided"], "ledgerDigest": projection["ledgerDigest"],
            "closureVerificationStatus": ledger["summary"]["closureVerificationStatus"],
            "principalOutcome": {"verifiedDistinctLegalDefectsResolvedPerHour": None,
                                 "reason": "SEMANTIC_DEFECT_IDENTITY_AND_HISTORICAL_TRANSITIONS_NOT_ESTABLISHED"},
            "timestampProvenance": {"anchor": "checkout Git committer timestamp",
                                    "completion": "reviewer-provided result completedAt"},
            "notice": ("Counts are origin observations and explicit attestation observations in the pinned snapshot, "
                       "not distinct defects, publication timestamps, historical closure transitions or net flow. "
                       "Current validity is evaluated at asOf, not reconstructed for earlier windows."),
            "scopes": {"wholeCorpus": scope(None), "originalLR7DBaseline": scope(baseline),
                       "currentlyRejected": scope(rejected)}}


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
    lines += quality.lifecycle_markdown(s)
    if "remediationLifecycle" in s:
        lines += ["", "## Finding-bound remediation lifecycle", "",
                  "| Priority | Historical propositions | Current changed propositions |", "|---|---:|---:|"]
        for p, counts in s["remediationLifecycle"].items():
            lines.append(f"| {p} | {counts['historicalPropositions']} | {counts['currentChangedPropositions']} |")
    if "auditMetrics" in s:
        lines += ["", "## Audit metrics (observations, not formal acceptance)", "",
                  "| Priority | Rejected | Historical coverage (rejected) | Current coverage | Complete current dimensions | Improved | Awaiting final review | Existing gate ready (improved) |",
                  "|---|---:|---:|---:|---:|---:|---:|---:|"]
        for p, m in s["auditMetrics"]["byPriority"].items():
            lines.append(f"| {p} | {m['currentlyRejected']} | {m['historicalAssessmentCoverageOfRejected']} | {m['currentAssessmentCoverage']} | {m['completeCurrentDimensionCoverage']} | {m['currentRevisionImproved']} | {m['improvedWithoutCurrentDigestFinalReview']} | {m['improvedWithExistingGateReady']} |")
        lines += ["", s["auditMetrics"]["notice"]]
    if "acceptanceChecklist" in s:
        a = s["acceptanceChecklist"]
        lines += ["", "## Acceptance checklist (not acceptance)", "",
                  f"- Current changed revisions checked: {a['population']}",
                  f"- With recorded blockers: {a['withRecordedBlockers']}",
                  f"- Without recorded checklist blockers: {a['withoutRecordedChecklistBlockers']}",
                  f"- Explicit independent acceptance checklist verified: {a['explicitIndependentAcceptanceVerified']}",
                  "", "| Recorded blocker | Revisions |", "|---|---:|"]
        lines += [f"| {k} | {v} |" for k,v in a["blockerCounts"].items()]
        lines += ["", "See acceptance-checklist.json for exact review and finding observation references. "
                  "No formal acceptance or retrieval release is attested."]
    if "resolutionThroughput" in s:
        throughput = s["resolutionThroughput"]
        lines += ["", "## Independent material resolution activity (not distinct defects)", "",
                  "| Scope | Currently verified origin observations | Explicit attestation observations | 24h currently verified origins by review completion |",
                  "|---|---:|---:|---:|"]
        for name, metrics in throughput["scopes"].items():
            lines.append(f"| {name} | {metrics['currentlyVerifiedOriginObservations']} | "
                         f"{metrics['resolutionAttestationObservations']} | "
                         f"{metrics['windows']['24']['current']['currentlyVerifiedOriginObservationsByReviewCompletion']} |")
        lines += ["", "Verified distinct legal defects resolved per hour: UNKNOWN.",
                  "See resolution-throughput.json for adjacent UTC windows and timestamp limitations."]
    if "sameSnapshotDateFilterComparison" in s:
        lines += ["", "## Same-snapshot temporal selection comparison (diagnostic only)", "",
                  "| Cohort | Population | Legacy exact-date coverage | Current coverage | Existing gate ready |",
                  "|---|---:|---:|---:|---:|"]
        for k, v in sorted(s["sameSnapshotDateFilterComparison"].items()):
            lines.append(f"| {k} | {v['population']} | {v['legacyExactDateCoverage']} | {v['currentProjectionCoverage']} | {v['existingGateReady']} |")
    lines += ["", "See reconciliation.json for every ID, original review, linked findings, restrictions, missing sources and published result history.",
              "No route authorizes editing before live claim/fence validation and full source verification. No completion attested.", ""]
    return "\n".join(lines)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    for name in ("inventory", "projection", "baseline-dir", "output"):
        parser.add_argument("--" + name, required=True, type=pathlib.Path)
    parser.add_argument("--baseline-commit", required=True)
    parser.add_argument("--material-baseline-ledger", type=pathlib.Path)
    parser.add_argument("--material-baseline-commit")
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
    material_baseline = (json.loads(args.material_baseline_ledger.read_bytes())
                         if args.material_baseline_ledger else None)
    ledger["materialBaselineReconciliation"] = finding_ledger.compare_material_baseline(
        ledger, material_baseline, args.material_baseline_commit)
    report["summary"]["materialBaselineReconciliation"] = {
        k: v for k, v in ledger["materialBaselineReconciliation"].items()
        if not k.endswith("Ids") and k != "stateTransitions"}
    report["summary"]["materialFindingLedger"] = ledger["summary"]
    report["materialFindingLedgerFile"] = "finding-ledger.json"
    anchor = subprocess.check_output(["git", "show", "-s", "--format=%cI", report["baseCommit"]],
                                     cwd=root, text=True).strip()
    throughput = resolution_throughput(projection, report, ledger, anchor)
    report["summary"]["resolutionThroughput"] = {"principalOutcome": throughput["principalOutcome"],
        "scopes": {name: {**{k: v for k, v in metrics.items() if k != "windows"},
                         "windows": {"24": metrics["windows"]["24"]}}
                   for name, metrics in throughput["scopes"].items()}}
    report["resolutionThroughputFile"] = "resolution-throughput.json"
    acceptance = acceptance_diagnostics(report, ledger)
    report["summary"]["acceptanceChecklist"] = acceptance["summary"]
    report["acceptanceChecklistFile"] = "acceptance-checklist.json"
    effective = effective_throughput.build(projection, report, acceptance, throughput, history, anchor)
    report["effectiveThroughputFile"] = "effective-throughput.json"
    report["summary"]["effectiveThroughput"] = {name: {k: v for k, v in scope.items() if k != "windows"}
                                                 for name, scope in effective["scopes"].items()}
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
    output.mkdir(parents=True, exist_ok=True)
    (output / "reconciliation.json").write_text(rejection_inventory.stable(report), encoding="utf-8")
    (output / "reconciliation.md").write_text(markdown(report) + "\n" + finding_ledger.markdown(ledger) + "\n" + effective_throughput.markdown(effective), encoding="utf-8")
    (output / "finding-ledger.json").write_text(rejection_inventory.stable(ledger), encoding="utf-8")
    (output / "finding-ledger.md").write_text(finding_ledger.markdown(ledger), encoding="utf-8")
    (output / "acceptance-checklist.json").write_text(rejection_inventory.stable(acceptance), encoding="utf-8")
    (output / "resolution-throughput.json").write_text(rejection_inventory.stable(throughput), encoding="utf-8")
    (output / "effective-throughput.json").write_text(rejection_inventory.stable(effective), encoding="utf-8")


if __name__ == "__main__":
    main()
