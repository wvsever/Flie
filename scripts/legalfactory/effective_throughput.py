"""Read-only, snapshot-conditioned LR7 progress metrics.

Reuse validated projections and the independent resolution ledger. Never turn
publication volume, a clean checklist or temporal attestation into approval.
"""
import collections
import datetime
import math

from . import protocol, quality

HOURS = (1, 6, 24, 168, 720)
UTC = datetime.timezone.utc
TEMPORAL_EVIDENCE_GAPS = frozenset(("TEMPORAL_COVERAGE_UNKNOWN", "TEMPORAL_VERIFICATION_UNKNOWN"))


def instant(value, anchor):
    try:
        at = protocol._when(value, "throughput timestamp").astimezone(UTC)
        return at if at <= anchor else None
    except (ValueError, TypeError, OverflowError):
        return None


def unique_rows(rows, field):
    indexed = {}
    for row in rows:
        key = row[field]
        if key in indexed:
            raise ValueError("duplicate throughput identity: " + key)
        indexed[key] = row
    return indexed


def latency_summary(samples, population):
    values = sorted(samples)
    def percentile(p):
        return round(values[math.ceil(p * len(values)) - 1], 3) if values else None
    return {"population": population, "measured": len(values),
            "unknown": population - len(values), "p50Hours": percentile(.5),
            "p95Hours": percentile(.95), "maxHours": percentile(1)}


def coverage_blockers(row, assessments, current, as_of):
    """Diagnostic opportunity, not a new predicate for restoration.

    Use the validator's emitted reasons, never strip them or invent evidence.
    Reasons are counted both per sidecar and per distinct proposition.
    """
    stale = [a for a in assessments if a["staleReasons"]]
    reason_counts = collections.Counter(reason for a in stale for reason in set(a["staleReasons"]))
    evidence_only = []
    for a in stale:
        reasons = set(a["staleReasons"])
        temporal = a.get("temporalValidity") or {}
        if (reasons <= TEMPORAL_EVIDENCE_GAPS
                and temporal.get("status") == "REASSESS"
                and temporal.get("evaluatedAsOf") == as_of
                and set(temporal.get("reasons", [])) == reasons):
            evidence_only.append(a["id"])
    structural_pass = row["evidenceValidation"] == "PASS" and row["graphValidation"] == "PASS"
    if current:
        state = ("CURRENT_CONFLICT" if row["conflicts"] else
                 "CURRENT_STRUCTURAL_CHECK_FAILED_OR_UNKNOWN" if not structural_pass else "CURRENT_ASSESSED")
    elif not assessments:
        state = "NO_VALIDATED_ASSESSMENT_HISTORY"
    elif not structural_pass or row["conflicts"]:
        state = "STRUCTURAL_OR_CONFLICT_BLOCKED"
    elif evidence_only:
        state = "TEMPORAL_EVIDENCE_ONLY_CANDIDATE"
    else:
        state = "OTHER_OR_UNKNOWN_INVALIDATION"
    return {"state": state, "staleFiles": len(stale), "staleReasons": dict(sorted(reason_counts.items())),
            "temporalEvidenceOnlySidecars": len(evidence_only)}


def build(projection, reconciliation, acceptance, resolution, history, anchor):
    """Count each proposition once per snapshot; never reconstruct historical state.

    History is the existing validated result index. Timestamps are reviewer
    completion, not publication time or a measured claim-to-merge interval.
    """
    for source in (reconciliation, acceptance, resolution):
        if any(source[k] != projection[k] for k in ("baseCommit", "asOf")):
            raise ValueError("effective throughput snapshot mismatch")
    if not projection["evidenceValidationPerformed"]:
        raise ValueError("effective throughput requires evidence-validated projection")
    if projection["invalidAssessments"] or projection["invalidResults"]:
        raise ValueError("invalid assessment or result records")
    end = protocol._when(anchor, "report anchor").astimezone(UTC)
    if instant(resolution["anchor"], end) != end:
        raise ValueError("resolution throughput anchor mismatch")
    rows = unique_rows(projection["records"], "propositionId")
    reconciled = unique_rows(reconciliation["records"], "propositionId")
    checklist = unique_rows(acceptance["records"], "propositionId")
    if not set(checklist) <= set(reconciled) <= set(rows):
        raise ValueError("effective throughput population mismatch")
    for population in (reconciled, checklist):
        for pid, row in population.items():
            if row["propositionDigest"] != rows[pid]["propositionDigest"]:
                raise ValueError("effective throughput digest mismatch")
    data = {}
    for pid, row in sorted(rows.items()):
        digest = row["propositionDigest"]
        assessments = unique_rows(row["assessments"], "id")
        indexed = unique_rows([h for h in history.get(pid, []) if "item" in h], "reference")
        current = [a for a in assessments.values()
                   if quality.assessment_current(a, projection["asOf"])]
        qualified = []
        dates = []
        for a in current:
            result = indexed.get(a["resultReference"])
            if (not result or result["resultSha256"] != a["resultSha256"]
                    or result["item"]["inputSha256"] != digest
                    or result["actor"]["role"] != "REVIEWER"
                    or result["phase"] not in ("INITIAL_REVIEW", "FINAL_REVIEW")):
                raise ValueError("current assessment/result binding mismatch: " + pid)
            qualified.append(a)
            dates.append(instant(result["completedAt"], end))
        assessed = bool(qualified) and not row["conflicts"] and (
            row["evidenceValidation"] == "PASS" and row["graphValidation"] == "PASS")
        # A completed assessment can expose a genuine defect rather than verify
        # legal correctness. Report coverage and positive correctness separately.
        core = row["dimensions"]
        verified = assessed and all(core.get(k) == v for k, v in {
            "correctness": "CORRECT", "contextCompleteness": "COMPLETE",
            "evidenceCompleteness": "COMPLETE", "applicability": "VERIFIED",
            "atomicity": "ATOMIC", "uniqueness": "UNIQUE",
            "logicalCompleteness": "COMPLETE"}.items()) and (
                core.get("legalForce") in ("IN_FORCE", "FUTURE", "REPEALED", "EXPIRED", "ANNULLED"))
        persistent = assessed and any(
            a["asOf"] < projection["asOf"] and
            a.get("temporalValidity", {}).get("status") == "VALID"
            for a in qualified)
        # An older sidecar on an unrelated dimension cannot establish durable
        # correctness of the entire proposition. Use actual dimension references.
        older_ids = {a["id"] for a in qualified if a["asOf"] < projection["asOf"]
                     and a.get("temporalValidity", {}).get("status") == "VALID"}
        refs = row["assessmentReferences"]
        durable_core = verified and all(older_ids.intersection(refs.get(k, []))
                                        for k in quality.DIMENSIONS)
        complete_core = assessed and all(core.get(k) in quality.DIMENSIONS[k]
                                         and core[k] not in ("UNKNOWN", "UNVERIFIED", "DISPUTED")
                                         and refs.get(k) for k in quality.DIMENSIONS)
        first = min(dates) if assessed and dates and all(d is not None for d in dates) else None
        # The earliest partial assessment is not the time when every positive
        # dimension had support. Attribute only an explicitly named support
        # set from the current projection, without reconstructing past validity.
        dated = {a["id"]: d for a, d in zip(qualified, dates)}
        core_support_dates = []
        if verified:
            for k in quality.DIMENSIONS:
                support = refs.get(k, [])
                if not support or any(i not in dated or dated[i] is None for i in support):
                    break
                core_support_dates.append(min(dated[i] for i in support))
        verified_at = max(core_support_dates) if len(core_support_dates) == len(quality.DIMENSIONS) else None
        blockers = coverage_blockers(row, list(assessments.values()), current, projection["asOf"])
        # Conservative latency proxy: first earlier explicit same-digest REJECT
        # result to first currently qualifying assessment completion. Formal
        # status alone, session naming, and missing dates cannot supply a start.
        rejects = [instant(h["completedAt"], end) for h in indexed.values()
                   if h["phase"] in ("INITIAL_REVIEW", "FINAL_REVIEW")
                   and h["actor"]["role"] == "REVIEWER"
                   and h["item"]["inputSha256"] == digest
                   and h["item"]["disposition"] == "REJECT"]
        latency = None
        if assessed and dates and rejects and all(d is not None for d in dates + rejects):
            first_reject = min(rejects)
            after = [d for d in dates if d > first_reject]
            if after:
                latency = (min(after) - first_reject).total_seconds() / 3600
        candidate = checklist.get(pid)
        # Checklist is explicitly not formal LR7-D acceptance.
        ready = bool(assessed and candidate and not candidate["blockers"]
                     and candidate["status"] == "NO_RECORDED_CHECKLIST_BLOCKERS"
                     and candidate["currentAssessmentLinkedFinalPassResults"]
                     and "SUBSTANTIVE" in reconciled[pid]["currentRevisionChangeKinds"]
                     and row["existingFactoryReady"] is True)
        data[pid] = {"digest": digest, "priority": row["priority"],
                     "assessments": len(assessments), "current": len(current),
                     "currentResults": len({a["resultReference"] for a in current}),
                     "assessed": assessed, "verified": verified, "persistent": persistent,
                     "durableCore": durable_core, "completeCore": complete_core,
                     "first": first, "verifiedAt": verified_at, "latency": latency,
                     "candidate": ready, "blockers": blockers}
    def scope(members, closure):
        selected = [data[p] for p in sorted(members)]
        assessed = [r for r in selected if r["assessed"]]
        windows = {}
        def window(start, stop, hours):
            count = sum(r["first"] is not None and start < r["first"] <= stop for r in assessed)
            verified = sum(r["verifiedAt"] is not None and start < r["verifiedAt"] <= stop for r in assessed)
            return {"uniqueCurrentlyAssessedPropositionsByFirstQualifyingCompletion": count,
                    "perHour": round(count / hours, 6),
                    "currentlyVerifiedCorrectPropositionsByCoreSupportCompletion": verified,
                    "currentlyVerifiedCorrectPropositionsPerHour": round(verified / hours, 6)}
        for hours in HOURS:
            middle = end - datetime.timedelta(hours=hours)
            windows[str(hours)] = {"current": window(middle, end, hours),
                                   "previous": window(middle - datetime.timedelta(hours=hours), middle, hours)}
        by_priority = collections.defaultdict(collections.Counter)
        stale_file_reasons = collections.Counter()
        stale_prop_reasons = collections.Counter()
        for r in selected:
            b = r["blockers"]
            by_priority[r["priority"]][b["state"]] += 1
            stale_file_reasons.update(b["staleReasons"])
            stale_prop_reasons.update(b["staleReasons"].keys())
        return {"population": len(selected),
                "coverageBlockers": {
                    "propositionsByState": dict(sorted(collections.Counter(r["blockers"]["state"] for r in selected).items())),
                    "propositionsByPriorityAndState": {p: dict(sorted(v.items())) for p, v in sorted(by_priority.items())},
                    "staleAssessmentFiles": sum(r["blockers"]["staleFiles"] for r in selected),
                    "staleAssessmentFilesByReason": dict(sorted(stale_file_reasons.items())),
                    "distinctPropositionsWithStaleAssessmentByReason": dict(sorted(stale_prop_reasons.items())),
                    "temporalEvidenceOnlyCandidatePropositions": sum(
                        r["blockers"]["state"] == "TEMPORAL_EVIDENCE_ONLY_CANDIDATE" for r in selected),
                    "temporalEvidenceOnlySidecars": sum(r["blockers"]["temporalEvidenceOnlySidecars"] for r in selected)
                },
                "validatedAssessmentFiles": sum(r["assessments"] for r in selected),
                "currentAssessmentFiles": sum(r["current"] for r in selected),
                "uniquePropositionsWithCurrentAssessment": sum(r["current"] > 0 for r in selected),
                "additionalCurrentAssessmentFiles": sum(max(0, r["current"] - 1) for r in selected),
                "uniqueEvidenceValidatedNonconflictedAssessedPropositions": len(assessed),
                "uniqueVerifiedCorrectPropositions": sum(r["verified"] for r in selected),
                "uniqueCrossDateValidAssessedPropositions": sum(r["persistent"] for r in selected),
                "uniqueCrossDateValidVerifiedCorrectPropositions": sum(r["durableCore"] for r in selected),
                "uniqueCompleteCoreAssessedPropositions": sum(r["completeCore"] for r in selected),
                "uniqueCurrentAssessmentResultBindings": sum(r["currentResults"] for r in selected),
                "additionalSidecarsForSameCurrentResult": sum(r["current"] - r["currentResults"] for r in selected),
                "uniquePropositionsByPriority": dict(sorted(collections.Counter(r["priority"] for r in selected).items())),
                "assessedPropositionsWithoutUsableCompletion": sum(r["first"] is None for r in assessed),
                "verifiedCorrectPropositionsWithoutUsableCoreSupportCompletion": sum(
                    r["verified"] and r["verifiedAt"] is None for r in selected),
                "independentlyResolvedMaterialObservations": closure["currentlyVerifiedOriginObservations"],
                "distinctLegalDefectsResolved": None,
                "currentSubstantiveRemediationWithoutRecordedAcceptanceBlockers": sum(r["candidate"] for r in selected),
                "formallyAcceptedLR7DRemediation": None,
                "sameDigestRejectionToCurrentAssessmentLatency": latency_summary(
                    [r["latency"] for r in assessed if r["latency"] is not None], len(assessed)),
                "windows": windows}
    scopes = {"wholeCorpus": set(rows),
              "originalLR7DBaseline": {p for p, r in reconciled.items() if r["baselineMember"]},
              "currentlyRejected": {p for p, r in reconciled.items() if r["currentlyRejected"]}}
    # Compact identity-level state makes an explicit comparison of two pinned
    # artifacts possible. No dates or claims are reconstructed from counts.
    states = [{"propositionId": pid, "propositionDigest": r["digest"], "priority": r["priority"],
               "assessmentFiles": r["assessments"], "currentAssessmentFiles": r["current"],
               "currentResultBindings": r["currentResults"],
               "assessed": r["assessed"], "verifiedCorrect": r["verified"],
               "crossDateAssessed": r["persistent"], "crossDateVerifiedCorrect": r["durableCore"],
               "completeCore": r["completeCore"], "remediationCandidate": r["candidate"],
               "coverageBlockerState": r["blockers"]["state"],
               "staleReasons": sorted(r["blockers"]["staleReasons"])}
              for pid, r in sorted(data.items())]
    return {"schemaVersion": "1.1.0", "baseCommit": projection["baseCommit"],
            "asOf": projection["asOf"], "anchor": end.isoformat(),
            "policyVersion": projection["policyVersion"],
            "corpusDigest": projection["corpusDigest"], "sourceRegistryDigest": projection["sourceRegistryDigest"],
            "scope": "SNAPSHOT_CONDITIONED_NOT_HISTORICAL_NET_FLOW",
            "limitations": [
                "Additional assessment files are activity, not necessarily duplicate content or progress.",
                "Correctness is independently assessed coverage, not measured legal accuracy or retrieval authorization.",
                "Cross-date assessed coverage requires any older current sidecar; verified-correct coverage requires older current support for every core dimension.",
                "Assessment windows use first currently qualifying reviewer completion; verified-correct windows use the latest of the earliest current support completions for every core dimension. Neither reconstructs historical state.",
                "Temporal-evidence-only candidates have at least one sidecar blocked exclusively by the two missing temporal evidence reasons, with passing structural checks and no current assessment. Potential restoration is not verified restoration.",
                "Reason counts overlap; coverage blocker states partition propositions. Sidecar counts are not distinct propositions.",
                "Latency uses the earliest qualifying current assessment after the first same-digest rejection; not claim-to-merge latency.",
                "Resolved observations are not deduplicated semantic legal defects.",
                "Remediation candidates are limited to the LR7-D reconciliation population, even in whole-corpus scope.",
                "Formal LR7-D acceptance is not attested by the existing checklist; null means unknown."
            ],
            "propositionStates": states,
            "scopes": {name: scope(members, resolution["scopes"][name]) for name, members in scopes.items()}}


def markdown(report):
    lines = ["## Effective legal Factory throughput", "",
             "Pinned snapshot; counts are not approval or historical net flow.", "",
             "| Scope | Current assessment files | Unique assessed | Verified correct | Cross-date valid | Resolved observations | Remediation candidates |",
             "| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |"]
    for name, s in report["scopes"].items():
        keys = ("currentAssessmentFiles", "uniqueEvidenceValidatedNonconflictedAssessedPropositions",
                "uniqueVerifiedCorrectPropositions", "uniqueCrossDateValidAssessedPropositions",
                "independentlyResolvedMaterialObservations", "currentSubstantiveRemediationWithoutRecordedAcceptanceBlockers")
        lines.append("| " + name + " | " + " | ".join(str(s[k]) for k in keys) + " |")
    lines += ["", "### Current coverage blockers (whole corpus)", "",
              "| State | Unique propositions |", "| --- | ---: |"]
    for state, count in report["scopes"]["wholeCorpus"]["coverageBlockers"]["propositionsByState"].items():
        lines.append(f"| {state} | {count} |")
    lines += ["", "Temporal-evidence-only candidates are diagnostic opportunities, not verified restoration.",
              "", "Formal LR7-D acceptance and distinct legal defects resolved: unknown.",
              "See effective-throughput.json for adjacent windows, latency samples and limitations.", ""]
    return "\n".join(lines)


OUTCOMES = ("assessed", "completeCore", "verifiedCorrect", "crossDateAssessed",
            "crossDateVerifiedCorrect", "remediationCandidate")


def compare(previous, current):
    """Compare two explicit pinned artifacts, not inferred historical events.

    Same-digest transitions are separated from revision/population changes.
    Count changes in coverage, not newly discovered legal facts or causal effects.
    """
    for report in (previous, current):
        if report.get("schemaVersion") != "1.1.0" or report.get("scope") != "SNAPSHOT_CONDITIONED_NOT_HISTORICAL_NET_FLOW":
            raise ValueError("comparison requires version 1.1.0 pinned throughput reports")
    if previous["policyVersion"] != current["policyVersion"]:
        raise ValueError("comparison requires the same review policy")
    start = protocol._when(previous["anchor"], "previous anchor").astimezone(UTC)
    end = protocol._when(current["anchor"], "current anchor").astimezone(UTC)
    if start >= end or previous["asOf"] > current["asOf"]:
        raise ValueError("comparison requires chronological snapshots")
    before = unique_rows(previous["propositionStates"], "propositionId")
    after = unique_rows(current["propositionStates"], "propositionId")
    for report, states in ((previous, before), (current, after)):
        if len(states) != report["scopes"]["wholeCorpus"]["population"]:
            raise ValueError("comparison population mismatch")
        for r in states.values():
            if any(type(r[k]) is not bool for k in OUTCOMES):
                raise ValueError("invalid outcome state")
            counts = [r[k] for k in ("assessmentFiles", "currentAssessmentFiles", "currentResultBindings")]
            if any(type(n) is not int or n < 0 for n in counts) or not counts[0] >= counts[1] >= counts[2]:
                raise ValueError("invalid assessment counts")
    common = before.keys() & after.keys()
    unchanged = {pid for pid in common if before[pid]["propositionDigest"] == after[pid]["propositionDigest"]}
    revised = common - unchanged
    added, removed = after.keys() - before.keys(), before.keys() - after.keys()
    def outcomes(ids):
        return {key: {"gained": sorted(pid for pid in ids if not before[pid][key] and after[pid][key]),
                      "lost": sorted(pid for pid in ids if before[pid][key] and not after[pid][key]),
                      "retained": sum(before[pid][key] and after[pid][key] for pid in ids)}
                for key in OUTCOMES}
    stable = outcomes(unchanged)
    for result in stable.values():
        result["net"] = len(result["gained"]) - len(result["lost"])
    def counts(states, ids):
        return {key: sum(states[pid][key] for pid in ids) for key in OUTCOMES}
    def activity_only(pid):
        return (after[pid]["assessmentFiles"] > before[pid]["assessmentFiles"] and
                all(before[pid][k] == after[pid][k] for k in OUTCOMES))
    return {"schemaVersion": "1.0.0", "previousCommit": previous["baseCommit"],
            "currentCommit": current["baseCommit"], "previousAnchor": start.isoformat(),
            "currentAnchor": end.isoformat(), "elapsedHours": (end - start).total_seconds() / 3600,
            "policyVersion": current["policyVersion"],
            "sourceRegistryChanged": previous["sourceRegistryDigest"] != current["sourceRegistryDigest"],
            "sameDigestPopulation": len(unchanged), "revisedPropositions": sorted(revised),
            "addedPropositions": sorted(added), "removedPropositions": sorted(removed),
            "sameDigestOutcomeTransitions": stable,
            "sameDigestAdditionalPublicationWithoutOutcomeChange": sorted(pid for pid in unchanged if activity_only(pid)),
            "changedDigestOutcomesBefore": counts(before, revised),
            "changedDigestOutcomesAfter": counts(after, revised),
            "addedPropositionOutcomes": counts(after, added),
            "removedPropositionOutcomes": counts(before, removed),
            "notice": "Observed snapshot transitions only; ancestry, intermediate states, legal causation and distinct defects are not established."}


def main():
    import argparse
    import json
    import pathlib
    parser = argparse.ArgumentParser(description="Compare two pinned effective throughput artifacts")
    parser.add_argument("previous", type=pathlib.Path)
    parser.add_argument("current", type=pathlib.Path)
    args = parser.parse_args()
    print(json.dumps(compare(json.loads(args.previous.read_bytes()), json.loads(args.current.read_bytes())),
                     sort_keys=True, indent=2, allow_nan=False))


if __name__ == "__main__":
    main()
