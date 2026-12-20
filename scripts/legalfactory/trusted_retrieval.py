"""Strict read-only legal retrieval on a freshly evidence-validated Factory projection.

Research modes are an upper bound, not an authorization. No caller-supplied
verdicts, fuzzy scenario matches, historical PASS promotion or governance writes.
"""
import collections

from . import finding_ledger, protocol, quality, queue, rejection_inventory, retrieval

VERSION = "1.1.0"
REQUIRED = {
    "correctness": "CORRECT", "contextCompleteness": "COMPLETE",
    "evidenceCompleteness": "COMPLETE", "logicalCompleteness": "COMPLETE",
    "atomicity": "ATOMIC", "uniqueness": "UNIQUE",
    "applicability": "VERIFIED", "legalForce": "IN_FORCE",
}


def _facts(values):
    return sorted(set(values))


def _history_blocks(report):
    """Only authenticated, current and unambiguous exact-target reconciliation counts."""
    blocks = collections.defaultdict(list)
    reconciliations = collections.defaultdict(list)
    for entry in report["historyReconciliations"]["entries"]:
        if entry["authenticated"] and entry["current"]:
            reconciliations[(entry["propositionId"], entry["phase"])].append(entry)
    for candidate in report["assessmentHistoryCandidates"]:
        pid = candidate["propositionId"]
        for group in candidate["groups"]:
            if not group["matchesCurrentDigest"]:
                continue
            phases = collections.defaultdict(set)
            for item in group["results"]:
                if item["completedAt"][:10] <= report["asOf"]:
                    phases[item["phase"]].add(item["disposition"])
            for phase, dispositions in sorted(phases.items()):
                if len(dispositions) < 2:
                    continue
                entries = reconciliations[(pid, phase)]
                # The report does not expose conclusion equivalence. Multiple
                # records cannot be assumed to agree, even with identical labels.
                if len(entries) != 1 or entries[0]["outcome"] not in (
                        "JUSTIFIED_DIFFERENCE", "VERIFIED_RECONCILIATION"):
                    blocks[pid].append("UNRECONCILED_HISTORY:" + phase)
    return blocks


def _finding_blocks(report, history):
    """A later clean result is not closure of any earlier material finding."""
    blocks = collections.defaultdict(list)
    for record in report["records"]:
        pid = record["propositionId"]
        visible = finding_ledger.visible(history.get(pid, []), report["asOf"])
        q = dict(record, assessments=[dict(a, propositionId=pid) for a in record["assessments"]])
        for h in visible:
            if h["phase"] == "IMPROVEMENT" or h["actor"].get("role") != "REVIEWER":
                continue
            item = h.get("item", {})
            for f in item.get("findings", []):
                if f["severity"] not in protocol.BLOCKING or f["resolution"] not in ("OPEN", "BOUNDED"):
                    continue
                oid = "lf-" + queue.sha([h["reference"], pid, f["id"]])
                obs = {"observationId": oid, "resultReference": h["reference"],
                       "resultSha256": h["resultSha256"], "finding": f,
                       "inputDigest": item["inputSha256"], "propositionId": pid}
                closures = finding_ledger.resolution_history(obs, q, visible, report["asOf"])
                current = [c for c in closures if c["currentEvidenceValid"]]
                if not current or not all(c["outcome"] == "RESOLVED" and not c["disputed"] for c in current):
                    blocks[pid].append("MATERIAL_FINDING_NOT_VERIFIED_CLOSED:" + oid)
    return blocks


def _current_assessments(record, as_of):
    return [a for a in record["assessments"]
            if a["propositionDigest"] == record["propositionDigest"]
            and a.get("temporalValidity", {}).get("status") == "VALID"
            and quality.assessment_current(a, as_of)]


def eligibility(row, record, report, history_blocks, finding_blocks, registry,
                domain, actor, jurisdiction, facts):
    as_of = report["asOf"]
    mode, why, _, _ = retrieval.mode(row, as_of, domain)
    reasons = []
    pid = row["id"]
    if (report.get("evidenceValidationPerformed") is not True
            or report["invalidAssessments"] or report["invalidResults"]
            or report["temporalAttestations"]["invalid"]
            or report["historyReconciliations"]["invalid"]):
        reasons.append("PROJECTION_NOT_VERIFIED")
    if mode != "ACTIONABLE":
        reasons.append("RESEARCH_MODE:" + mode)
    if row["lifecycle"] != "ACTIVE" or row["reviewStatus"] != "PASSED":
        reasons.append("ACTIVE_PASSED_REVIEW_REQUIRED")
    if report["domains"].get(domain) != "CURRENT":
        reasons.append("DOMAIN_NOT_COMMITTED")
    scope = row.get("applicabilityScope") or {}
    if (not actor or not jurisdiction or not facts or actor != scope.get("actor")
            or jurisdiction != scope.get("jurisdiction")
            or jurisdiction != row["jurisdiction"]
            or _facts(facts) != _facts(scope.get("facts") or [])):
        reasons.append("EXACT_ASSESSED_SCENARIO_REQUIRED")
    assessments = _current_assessments(record, as_of)
    by_id = {a["id"]: a for a in assessments}
    used = set()
    for name, value in {**REQUIRED, "productRelevance/" + domain: None}.items():
        refs = record.get("assessmentReferences", {}).get(name, [])
        actual = (row["productRelevance"].get(domain) if value is None
                  else row["dimensions"].get(name))
        if ((actual not in ("DIRECT", "CONDITIONAL") if value is None else actual != value)
                or not refs or not all(ref in by_id and name in by_id[ref]["qualifiedDimensions"] for ref in refs)):
            reasons.append("UNVERIFIED_DIMENSION:" + name)
        else:
            used.update(refs)
    provenance = []
    dependencies = set()
    authoritative_sources = set()
    for aid in sorted(used):
        a = by_id[aid]
        if a["policyVersion"] != report["policyVersion"]:
            reasons.append("ASSESSMENT_POLICY_CHANGED:" + aid)
        for sid, digest in a["sourceDigests"].items():
            source = registry.get(sid, {})
            if not digest or source.get("sha256") != digest or source.get("status") != "VERIFIED":
                reasons.append("SOURCE_BINDING_UNVERIFIED:" + sid)
            elif source.get("authority") in quality.INTERVAL_AUTHORITIES:
                authoritative_sources.add(sid)
        dependencies.update(a["dependencyDigests"])
        provenance.append({k: a[k] for k in (
            "id", "resultReference", "resultSha256", "propositionDigest",
            "sourceDigests", "dependencyDigests", "policyVersion", "temporalValidity")})
    digest_index = report.get("_trustedDigestIndex", {})
    for a in provenance:
        for dep, digest in a["dependencyDigests"].items():
            if not digest or digest_index.get(dep) != digest:
                reasons.append("DEPENDENCY_BINDING_UNVERIFIED:" + dep)
    for dep in sorted(dependencies | {pid}):
        reasons.extend(history_blocks.get(dep, []))
        reasons.extend(finding_blocks.get(dep, []))
    evidence = [e for e in row["evidence"] if e.split("#", 1)[0] in authoritative_sources
                and e.split("#", 1)[-1]]
    if not evidence:
        reasons.append("AUTHORITATIVE_PASSAGE_REQUIRED")
    reasons = sorted(set(reasons))
    if not reasons:
        classification = "VERIFIED_APPLICABLE_AS_OF"
    elif mode == "RESTRICTED":
        classification = "RESTRICTED"
    elif any(r.startswith(("MATERIAL_FINDING", "UNRECONCILED_HISTORY")) for r in reasons) or row["conflicts"]:
        classification = "UNRESOLVED"
    elif mode == "HISTORICAL":
        classification = "HISTORICAL_RESEARCH_ONLY"
    elif mode == "CONTEXTUAL":
        classification = "CONTEXTUAL_RESEARCH_ONLY"
    else:
        classification = "INSUFFICIENT_VERIFICATION"
    out = {"id": pid, "digest": row["digest"], "classification": classification,
           "authoritative": not reasons, "eligibilityReasons": reasons,
           "researchMode": mode, "researchModeReasons": why,
           "asOf": as_of, "domain": domain, "file": row["file"]}
    if not reasons:
        out.update(title=row["title"], applicabilityScope=scope, evidence=evidence,
                   assessments=provenance, regulatoryIds=row["regulatoryIds"])
    return out


def query(root, report, domain, actor, jurisdiction, facts, source=None, text=None,
          ids=None, limit=50, diagnostics=False):
    """Exact scenario retrieval, not a compliance determination. Diagnostics expose IDs only."""
    meta, rows = retrieval._from_fresh_report(root, report)
    entries, errors = rejection_inventory._load_results(root)
    quality.require(not errors, "invalid result inventory")
    quality.require(report["baseCommit"] == queue.base_commit(root), "checkout changed")
    history = rejection_inventory._index_results(entries)
    blocks = _history_blocks(report)
    findings = _finding_blocks(report, history)
    registry = queue.read_sources(root)
    records = {r["propositionId"]: r for r in report["records"]}
    report = dict(report, _trustedDigestIndex={pid: r["propositionDigest"] for pid, r in records.items()})
    candidates = retrieval.query(rows, report["asOf"], domain, retrieval.MODES,
                                 text=text, source=source, ids=ids, limit=0)
    from . import trusted_passages
    evaluated = [eligibility(row, records[row["id"]], report, blocks, findings, registry,
                             domain, actor, jurisdiction, facts) for row in candidates]
    trusted_passages.attach(root, evaluated, registry)
    quality.require(report["baseCommit"] == queue.base_commit(root), "checkout changed during retrieval")
    counts = collections.Counter(r["classification"] for r in evaluated)
    out = [r for r in evaluated if r["authoritative"] or diagnostics]
    out.sort(key=lambda r: (not r["authoritative"], r["id"]))
    return dict(meta, trustedRetrievalVersion=VERSION, classifications=dict(sorted(counts.items())),
                matchedCandidates=len(candidates), returned=min(len(out), limit),
                notice="Verified only for the exact recorded scenario and as-of date; not compliance certification."), out[:limit]


def distribution_eligibility(root, report, rows):
    """Evaluate the exact recorded scope once per candidate, not an arbitrary user scenario.

    The resulting authoritative classification is only for that recorded scope.
    A runtime scenario still needs an independently approved executable mapping.
    """
    entries, errors = rejection_inventory._load_results(root)
    quality.require(not errors, "invalid result inventory")
    quality.require(report["baseCommit"] == queue.base_commit(root), "checkout changed")
    history = rejection_inventory._index_results(entries)
    blocks = _history_blocks(report)
    findings = _finding_blocks(report, history)
    registry = queue.read_sources(root)
    records = {r["propositionId"]: r for r in report["records"]}
    report = dict(report, _trustedDigestIndex={pid: r["propositionDigest"] for pid, r in records.items()})
    results = {}
    for row in rows:
        if retrieval.mode(row, report["asOf"], "construction")[0] != "ACTIONABLE":
            continue
        scope = row.get("applicabilityScope") or {}
        result = eligibility(row, records[row["id"]], report, blocks, findings, registry,
                             "construction", scope.get("actor"), scope.get("jurisdiction"), scope.get("facts"))
        if result["authoritative"]:
            results[row["id"]] = result
    return results
