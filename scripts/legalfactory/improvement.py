"""Conservative, read-only routing of improvement work. Never changes the review gate."""
from . import (claims, history_reconciliation, pilot, protocol, queue, quality, rejection_inventory, source_recheck,
               temporal_restoration)


# Dispositions of a completed review that ask for a correction, and those that leave the record unresolved.
CORRECTING = frozenset({"CORRECT", "SPLIT", "MERGE", "SUPERSEDE"})
UNRESOLVED = frozenset({"CONFLICT", "NEEDS_HUMAN", "INCOMPLETE", "REJECT"})
REMARKS = frozenset({"MINOR", "INFO"})  # severities that do not block acceptance


def superseding_corrections(blocked_at, corrections):
    """Completed reviews that asked for a correction after a review reported itself blocked.

    `corrections` holds (completedAt, result) of reviews of the same digest. This only lets
    a correction be planned: the blocked review stays an objection to that digest, and a
    corrected digest still needs its own independent final review. A later PASS never
    supersedes a block, and an undated or simultaneous review proves no order.
    """
    if not blocked_at:
        return []
    return sorted({name for at, name in corrections
                   if at and protocol._instant(at) > protocol._instant(blocked_at)})


def plan(snap, package, follow_up=()):
    """Partition a pinned package into edit, remarks-only, no-edit, recheck and excluded records.

    Use a fully validated snapshot, not an agent's list of findings. A missing review,
    stale revision or invalid check can never be treated as a clean record.
    """
    if snap.get("resultErrors"):
        raise ValueError("invalid review results; fix them before routing improvements")
    members = package["members"]
    ids = [m["id"] for m in members]
    if not ids or len(ids) != len(set(ids)):
        raise ValueError("package must contain distinct members")
    follow_up = set(follow_up)
    if follow_up - set(ids):
        raise ValueError("follow-up IDs must be members of the package")
    records, items = snap["records"], []
    by_id = {}
    for name, result in snap["results"]:
        if result["phase"] == "IMPROVEMENT":
            continue
        for item in result["items"]:
            by_id.setdefault(item["propositionId"], []).append((name, item, False, result.get("completedAt")))
        for item in result["blocked"]:
            by_id.setdefault(item["propositionId"], []).append((name, item, True, result.get("completedAt")))
    for member in members:
        pid = member["id"]
        pinned = member.get("digest", member.get("sha256"))
        if not isinstance(pinned, str) or not protocol.SHA.fullmatch(pinned):
            raise ValueError(f"{pid}: package member must bind a digest")
        rec = records.get(pid)
        digest = rec["digest"] if rec else None
        observations = []
        reviews = [row for row in by_id.get(pid, []) if row[1].get("inputSha256", digest) == digest]
        corrections = [(at, name) for name, item, blocked, at in reviews
                       if not blocked and item["disposition"] in CORRECTING and item.get("findings")]
        unresolved = [(at, name) for name, item, blocked, at in reviews
                      if not blocked and item["disposition"] in UNRESOLVED]
        for name, item, blocked, at in reviews:
            observation = {
                "result": name,
                "disposition": "BLOCKED" if blocked else item["disposition"],
                "findingIds": [f["id"] for f in item.get("findings", [])],
            }
            if blocked:
                observation["blockedReason"] = item.get("reason", "")
                # A review that is again unresolved after the block keeps the recheck route.
                observation["supersededBy"] = ([] if superseding_corrections(at, unresolved)
                                               else superseding_corrections(at, corrections))
            observations.append(observation)
        observations.sort(key=lambda o: o["result"])
        findings = any(o["findingIds"] for o in observations)
        # A finding without a severity is treated as material. A remark on a PASS asks for no edit by itself.
        material = any(f.get("severity") not in REMARKS for _, item, _, _ in reviews for f in item.get("findings", []))
        blocked = any(o["disposition"] == "BLOCKED" and not o["supersededBy"] for o in observations)
        nonpass = any(o["disposition"] != "PASS" for o in observations)
        if rec is None or digest != pinned:
            route, reason = "RECHECK", "missing or changed package revision"
        elif rec["lifecycle"] != "ACTIVE" or rec["status"] == "REJECTED":
            route, reason = "EXCLUDED", f"{rec['lifecycle']} / {rec['status']}; not an ordinary improvement"
        elif rec.get("structural") != "PASS" or rec.get("graph") != "PASS" or rec.get("sourceDrift"):
            route, reason = "RECHECK", "evidence, graph or source validation needs attention"
        elif blocked:
            route, reason = "RECHECK", "review recorded a blocker; resolve or escalate"
        elif material or (findings and nonpass) or pid in follow_up:
            route, reason = "IMPROVE", "review finding or explicit follow-up requires investigation"
        elif nonpass or not rec.get("ready") or not observations:
            route, reason = "RECHECK", "not a clean, independently reviewed current revision"
        elif findings:
            route, reason = "REMARKS", ("current gate met; only minor remarks. An edit needs new reviews, so name the "
                                        "record as a follow-up only if a remark could mislead about a duty")
        else:
            route, reason = "NO_EDIT", "current gate met and no review findings or follow-ups"
        items.append({"id": pid, "pinnedDigest": pinned, "currentDigest": digest, "route": route,
                      "reason": reason, "reviewResults": observations, "readinessReasons": rec["reasons"] if rec else []})
    edits = [{"id": i["id"], "digest": i["currentDigest"]} for i in items if i["route"] == "IMPROVE"]
    scope = "improvement:" + package["packageId"]
    version = protocol.CURRENT_PROTOCOL_VERSION
    packages = []
    if edits:
        packages.append({"packageId": pilot.package_id(scope, [(m["id"], m["digest"]) for m in edits], version),
                         "scope": scope, "protocolVersion": version, "members": edits})
    return {"schemaVersion": "1.0.0", "parentPackageId": package["packageId"],
            "baseCommit": snap.get("baseCommit"), "items": items, "packages": packages,
            "counts": {route: sum(i["route"] == route for i in items)
                       for route in ("IMPROVE", "REMARKS", "NO_EDIT", "RECHECK", "EXCLUDED")}}


def planning_values(sidecars, name):
    """Known values of one dimension; UNKNOWN never establishes anything."""
    dimensions = [s["productRelevance"].get(name) if name == "construction" else s["dimensions"].get(name)
                  for s in sidecars]
    return {d["value"] for d in dimensions if d and d.get("value", "UNKNOWN") != "UNKNOWN"}


def source_blockers(sidecar, item, explained=False):
    """Classify explicit source gaps by their attested scope, never by guessed intent.

    Only gaps exclusively attributed to a future product domain are nonblocking
    for an otherwise independently authorized construction correction. A core,
    construction, unread or open-finding reference to the same source overrides
    that exception. Free-text gaps have no finer safe classification.

    The gaps of an explained review do not block planning, because reading those
    sources is part of the correction. They are marked `openForCorrection`: the
    improver must account for each one, and planning never records them as read.
    """
    refs = {}
    def add(source, category, scope, blocks):
        key = (source, category, scope)
        refs[key] = {"source": source, "category": category, "scope": scope,
                     "blocksConstructionCorrection": blocks,
                     "requiresIndependentReview": True}
    for scope, dimension in sidecar["dimensions"].items():
        for source in dimension["missingSources"]:
            add(source, "UNCLASSIFIED_CORE_SOURCE_GAP", scope, True)
    for scope, dimension in sidecar["productRelevance"].items():
        for source in dimension["missingSources"]:
            add(source, "MISSING_CONSTRUCTION_APPLICABILITY_EVIDENCE" if scope == "construction"
                else "MISSING_FUTURE_INDUSTRY_APPLICABILITY_EVIDENCE", scope, scope == "construction")
    for source in item.get("unreadSources", []):
        add(source, "UNREAD_SOURCE", "review", True)
    for finding in item["findings"]:
        if finding["resolution"] == "OPEN" and finding.get("missingSource"):
            add(finding["missingSource"], "OPEN_FINDING_SOURCE_GAP", finding["id"], True)
    blocking_sources = {v["source"] for v in refs.values() if v["blocksConstructionCorrection"]}
    for v in refs.values():
        v["blocksConstructionCorrection"] = v["source"] in blocking_sources and not explained
        if explained:
            v["openForCorrection"] = v["source"] in blocking_sources
    return [refs[k] for k in sorted(refs)]


def finding_targets(items):
    """Deduplicate observations, not underlying legal defects, across assessment subcodes."""
    targets = {}
    for item in items:
        if item["route"] != "IMPROVE":
            continue
        for f in item["findings"]:
            key = f["observationId"]
            target = targets.setdefault(key, {
                "propositionId": item["id"], "inputDigest": item["currentDigest"],
                "observationId": key, "originResultReference": f["resultReference"],
                "originResultSha256": f["resultSha256"], "originFindingId": f["findingId"],
                "originFindingSha256": f["findingSha256"], "finding": f["finding"],
                "assessmentIds": [], "subcodes": [],
                # Every gap of the record, so that the claim and its submission stay bound to it.
                **({"openSourceGaps": item["openSourceGaps"]} if item.get("openSourceGaps") else {}),
            })
            target["assessmentIds"].append(f["assessmentId"])
            target["subcodes"].append(f["subcode"])
    for target in targets.values():
        for key in ("assessmentIds", "subcodes"):
            target[key] = sorted(set(target[key]))
    return sorted(targets.values(), key=lambda t: (t["propositionId"], t["observationId"]))


def remediation_candidates(plan, records):
    """Expose the existing planner's eligible corrections, not claimable packages.

    The same complete gates decide IMPROVE in explicit and global planning.
    Consumers must still define a pinned package and run remediation.plan.
    """
    candidates = []
    for item in plan["items"]:
        if item["route"] != "IMPROVE":
            continue
        targets = finding_targets([item])
        candidates.append({
            "propositionId": item["id"],
            "propositionDigest": item["currentDigest"],
            "priority": records[item["id"]]["priority"],
            "constructionRelevance": item["constructionRelevance"],
            "findingTargetsSha256": queue.sha(targets),
            "findingObservationIds": [t["observationId"] for t in targets],
        })
    return sorted(candidates, key=lambda c: (c["priority"], c["propositionId"]))


def discovery_planning_packages(candidates, as_of):
    """Priority-ordered, bounded input pins; never claimable remediation packages."""
    ordered = sorted(candidates, key=lambda c: (c["priority"], c["propositionId"]))
    packages = []
    version = protocol.CURRENT_PROTOCOL_VERSION
    for start in range(0, len(ordered), 10):
        batch = ordered[start:start + 10]
        members = [{"id": c["propositionId"], "digest": c["propositionDigest"]} for c in batch]
        targets = {c["propositionId"]: c["findingTargetsSha256"] for c in batch}
        scope = "remediation-discovery-input:" + as_of + ":" + queue.sha(targets)
        packages.append({"packageId": pilot.package_id(scope, [(m["id"], m["digest"]) for m in members], version),
                         "scope": scope, "protocolVersion": version, "members": members,
                         "assessmentAsOf": as_of, "findingTargetHashes": targets})
    return packages


def validate_claim_mapping(result, claim):
    """Account for every authorized observation; a proposed disposition is not closure."""
    if "findingTargets" not in claim:
        if result.get("remediationClaim") or any(i.get("findingMappings") for i in result["items"]):
            raise ValueError("finding mappings require a finding-bound remediation claim")
        return
    targets = claim["findingTargets"]
    if result.get("remediationClaim") != {
            "fence": claim["fence"], "findingTargetsSha256": queue.sha(targets)}:
        raise ValueError("remediation claim fence or finding scope mismatch")
    by_pid = {}
    for t in targets:
        by_pid.setdefault(t["propositionId"], {})[t["observationId"]] = t
    for item in result["items"]:
        expected = by_pid.get(item["propositionId"], {})
        gaps = {gap for t in expected.values() for gap in t.get("openSourceGaps", [])}
        unaccounted = sorted(gap for gap in gaps - set(item.get("unreadSources", []))
                             if gap not in item.get("notes", ""))
        if unaccounted:
            raise ValueError("improvement must list every open source gap in unreadSources, or quote it in notes "
                             "with how it was read: " + "; ".join(unaccounted)[:1000])
        mappings = item.get("findingMappings", [])
        if len(mappings) != len(expected) or {m["observationId"] for m in mappings} != expected.keys():
            raise ValueError("improvement must map every authorized finding exactly once")
        for m in mappings:
            t = expected[m["observationId"]]
            if any(m[k] != t[k] for k in ("originResultReference", "originResultSha256",
                                         "originFindingId", "originFindingSha256")):
                raise ValueError("improvement finding provenance mismatch")
            if item["inputSha256"] != t["inputDigest"]:
                raise ValueError("improvement finding input digest mismatch")
            detail = next((f for f in item["findings"] if f["id"] == m["improvementFindingId"]), None)
            origin = t["finding"]
            if (not detail or detail["code"] != origin["code"] or detail["path"] != origin["path"] or
                    detail["severity"] not in protocol.BLOCKING or
                    origin["severity"] == "CRITICAL" and detail["severity"] != "CRITICAL"):
                raise ValueError("improvement finding classification mismatch")
            if not detail.get("resolutionNote", "").strip():
                raise ValueError("mapped finding requires an explicit disposition rationale")


def index_review_blockers(results, selected):
    """Index adverse review rows once, preserving digest-less blocked observations."""
    selected = set(selected)
    by_id = {}
    for name, result in results:
        if result["phase"] == "IMPROVEMENT":
            continue
        ref = source_recheck.result_ref(name)
        for blocked in result["blocked"]:
            pid = blocked["propositionId"]
            if pid in selected:
                by_id.setdefault(pid, []).append((ref, blocked, "BLOCKED_REVIEW", result.get("completedAt")))
        for item in result["items"]:
            pid = item["propositionId"]
            if pid in selected and item["disposition"] in UNRESOLVED:
                by_id.setdefault(pid, []).append(
                    (ref, item, "UNRESOLVED_REVIEW_DISPOSITION", result.get("completedAt")))
    return by_id


def index_corrections(results, selected):
    """(completedAt, result) of every completed review that asks for a correction, per exact digest."""
    selected, index = set(selected), {}
    for name, result in results:
        if result["phase"] == "IMPROVEMENT":
            continue
        for item in result["items"]:
            if (item["propositionId"] in selected and item["disposition"] in CORRECTING and item.get("findings")):
                index.setdefault((item["propositionId"], item["inputSha256"]), []).append(
                    (result.get("completedAt"), source_recheck.result_ref(name)))
    return index


def superseded_blocked_reviews(index, corrections, pid, digest):
    """Blocked reviews of this digest that a later completed review answered with a correction.

    Unlike the ordinary route, later unresolved reviews need no check here: each one
    blocks remediation itself unless an authenticated reconciliation explains it.
    """
    out = {}
    for ref, row, reason, at in index.get(pid, []):
        if reason == "BLOCKED_REVIEW" and row.get("inputSha256", digest) == digest:
            later = superseding_corrections(at, corrections.get((pid, digest), []))
            if later:
                out[ref] = {"resultReference": ref, "blockedReason": row.get("reason", ""), "supersededBy": later}
    return out


def review_blocker_reasons(index, pid, digest, rechecked, explained=frozenset(), superseded=frozenset()):
    """An explanation clears only an explained REJECT or INCOMPLETE, never an escalation."""
    return {reason for ref, row, reason, _ in index.get(pid, [])
            if ref not in rechecked and row.get("inputSha256", digest) == digest
            and not (reason == "BLOCKED_REVIEW" and ref in superseded)
            and not (reason == "UNRESOLVED_REVIEW_DISPOSITION" and ref in explained
                     and row["disposition"] in EXPLAINABLE)}


# Dispositions that a verified reconciliation may explain for correction planning.
# CONFLICT and NEEDS_HUMAN always keep their own route.
EXPLAINABLE = frozenset({"REJECT", "INCOMPLETE"})


def explained_results(projection, read_record):
    """Map each proposition digest to the reviews whose disagreement is explained.

    Only authenticated, current and undisputed reconciliations count. Without
    publication authentication (offline and in CI) nothing is explained.
    """
    groups = {}
    for entry in projection.get("historyReconciliations", {}).get("entries", []):
        if entry["authenticated"] and entry["current"]:
            groups.setdefault(entry["targetSha256"], []).append(entry)
    explained = {}
    for entries in groups.values():
        records = [read_record(f"{history_reconciliation.DIRECTORY}/{e['id']}.json") for e in entries]
        if (len({(r["outcome"], r["conclusion"]) for r in records}) != 1
                or records[0]["outcome"] not in ("JUSTIFIED_DIFFERENCE", "VERIFIED_RECONCILIATION")):
            continue
        target = records[0]["target"]
        refs = explained.setdefault((target["propositionId"], target["propositionDigest"]), {})
        for result in target["results"]:
            refs.setdefault(result["reference"], set()).update(e["id"] for e in entries)
    return explained


def planning_assessment(entry, as_of, explained):
    """Accept an explained older assessment as a reason to correct, never as a current legal conclusion.

    Missing legal dates may be its only stale reason. A changed proposition,
    source, dependency or policy and a passed legal date still exclude it.
    """
    reasons = set(entry["staleReasons"]) | set((entry.get("temporalValidity") or {}).get("reasons", []))
    return (entry["resultReference"] in explained and entry["asOf"] <= as_of
            and bool(reasons) and reasons <= temporal_restoration.REPAIRABLE)


class ReviewResultIndex:
    """One immutable review-result view per remediation plan, never across checkouts."""

    def __init__(self, read_record):
        self.read_record = read_record
        self.results = {}
        self.digests = {}
        self.items = {}

    def result(self, ref):
        if ref not in self.results:
            self.results[ref] = self.read_record(ref)
        return self.results[ref]

    def digest(self, ref):
        if ref not in self.digests:
            self.digests[ref] = queue.sha(self.result(ref))
        return self.digests[ref]

    def item(self, ref, proposition_id, digest):
        if ref not in self.items:
            index = {}
            for item in self.result(ref)["items"]:
                # Preserve the old first-match semantics; validation of duplicate
                # or malformed records remains the responsibility of the existing gate.
                index.setdefault((item["propositionId"], item["inputSha256"]), item)
            self.items[ref] = index
        try:
            return self.items[ref][(proposition_id, digest)]
        except KeyError:
            raise StopIteration from None


def remediation_plan(snap, package, selected, projection, inventory, read_record, ledger, now, indexed_sources=None):
    """Explicit LR7-D handoff; read-only, never changes a rejection or grants a lease.

    The projection and inventory must be derived by the executor from the same
    checkout, not supplied by an agent. The existing IMPROVER fence and final
    review remain mandatory.
    """
    if (snap.get("resultErrors") or projection["invalidAssessments"] or projection["invalidResults"]
            or inventory["summary"]["invalidResultFiles"] or not inventory["summary"]["reconciled"]):
        raise ValueError("invalid review or assessment data")
    if snap["baseCommit"] != projection["baseCommit"] or snap["baseCommit"] != inventory["baseCommit"]:
        raise ValueError("snapshot, projection and inventory must share a checkout")
    # Discovery has no caller-owned package. Pin the active rejected cohort from
    # the authoritative snapshot; explicit improvement planning remains strict.
    discovery = package is None and selected is None
    if discovery:
        members = [{"id": pid, "digest": rec["digest"]}
                   for pid, rec in sorted(snap["records"].items())
                   if rec["lifecycle"] == "ACTIVE" and rec["status"] == "REJECTED"]
        package = {"members": members, "packageId": pilot.package_id(
            "remediation-discovery", [(m["id"], m["digest"]) for m in members],
            protocol.CURRENT_PROTOCOL_VERSION)}
        selected = [m["id"] for m in members]
    elif package is None or selected is None:
        raise ValueError("package and selected IDs must be supplied together")
    pins = {m["id"]: m.get("digest", m.get("sha256")) for m in package["members"]}
    if (len(pins) != len(package["members"]) or (not selected and not discovery) or len(selected) != len(set(selected))
            or set(selected) - pins.keys()):
        raise ValueError("select distinct IDs explicitly from the pinned package")
    projected = {r["propositionId"]: r for r in projection["records"]}
    rejected = {r["propositionId"]: r for r in inventory["records"]}
    active = {m["id"] for c in ledger["claims"] if c["state"] in claims.ACTIVE
              and protocol._instant(c["expiresAt"]) > now for m in c["members"]}
    blocked_claims = {m["id"] for c in ledger["claims"] if c["state"] == "BLOCKED"
                      for m in c["members"] if snap["records"].get(m["id"], {}).get("digest") == m["digest"]}
    indexed_sources = indexed_sources or {}
    candidate_index = source_recheck.CandidateIndex(snap.get("sources", {}), indexed_sources)
    result_index = ReviewResultIndex(read_record)
    review_blockers = index_review_blockers(snap["results"], selected)
    corrections = index_corrections(snap["results"], selected)
    explanations = explained_results(projection, read_record)
    items = []
    for pid in sorted(selected):
        rec, q, inv = snap["records"].get(pid), projected.get(pid), rejected.get(pid)
        digest = rec["digest"] if rec else None
        reasons, findings, blockers, targets = [], [], [], []
        explained = explanations.get((pid, digest), {})
        planning = []
        superseded = superseded_blocked_reviews(review_blockers, corrections, pid, digest)
        if not rec or not q or digest != pins[pid] or q["propositionDigest"] != digest:
            reasons.append("STALE_OR_MISSING_REVISION")
        elif rec["lifecycle"] != "ACTIVE" or rec["status"] != "REJECTED" or not inv:
            reasons.append("NOT_ACTIVE_REJECTED")
        elif inv["currentDigest"] != digest:
            reasons.append("STALE_INVENTORY")
        else:
            if rec["structural"] != "PASS" or rec["graph"] != "PASS" or rec.get("sourceDrift"):
                reasons.append("EVIDENCE_GRAPH_OR_SOURCE_CHECK_FAILED")
            if inv["sourceRegistryIssues"] or inv["unresolvedDependencies"] or inv["missingEvidence"]["noEvidenceRecorded"]:
                reasons.append("UNRESOLVED_SOURCE_OR_DEPENDENCY")
            if snap["raw"][pid].get("unresolvedReferences"):
                reasons.append("UNRESOLVED_REFERENCES")
            if q["conflicts"] or q["dimensions"]["correctness"] == "DISPUTED":
                reasons.append("ASSESSMENT_CONFLICT")
            current = [a for a in q["assessments"] if quality.assessment_current(a, projection["asOf"])]
            planning = [a for a in q["assessments"] if a not in current
                        and planning_assessment(a, projection["asOf"], explained)]
            unexplained = [a for a in current if a["resultReference"] not in explained]
            current += planning
            if not current:
                reasons.append("NO_CURRENT_ASSESSMENT")
            sidecars = {a["id"]: read_record(quality.ASSESSMENTS + "/" + a["id"] + ".json") for a in current}
            if planning and unexplained and len(planning_values(sidecars.values(), "correctness")) > 1:
                reasons.append("ASSESSMENT_CONFLICT")
            if (q["productRelevance"]["construction"] == "UNKNOWN"
                    and not planning_values([sidecars[a["id"]] for a in planning], "construction")):
                reasons.append("CONSTRUCTION_RELEVANCE_NOT_ESTABLISHED")
            verified_links = [link for sidecar in sidecars.values() for link in sidecar.get("sourceRechecks", [])]
            rechecked = set()
            for link in verified_links:
                # A result-level recheck must not hide a distinct sidecar-only blocker.
                old_sidecars = [read_record(quality.ASSESSMENTS + "/" + a["id"] + ".json")
                                for a in q["assessments"] if a["resultReference"] == link["resultReference"]]
                if all(source_recheck.missing_labels({}, old) <= set(link["reviewedBlockers"])
                       for old in old_sidecars):
                    rechecked.add(link["resultReference"])
            for a in current:
                sidecar = sidecars[a["id"]]
                result_ref = a["resultReference"]
                if (quality.assessment_id(sidecar) != a["id"] or sidecar["propositionId"] != pid
                        or sidecar["propositionDigest"] != digest or sidecar["resultReference"] != a["resultReference"]
                        or result_index.digest(result_ref) != sidecar["resultSha256"]):
                    raise ValueError("assessment/result binding mismatch: " + pid)
                item = result_index.item(result_ref, pid, digest)
                if a["resultReference"] in rechecked:
                    continue  # explicit independent recheck accounts for all old material findings
                gaps = source_blockers(sidecar, item, explained=result_ref in explained)
                blockers.extend(dict(g, assessmentId=a["id"]) for g in gaps)
                if any(g["blocksConstructionCorrection"] for g in gaps):
                    reasons.append("MISSING_OR_UNREAD_SOURCE")
                if (item["disposition"] in UNRESOLVED
                        and not (result_ref in explained and item["disposition"] in EXPLAINABLE)):
                    reasons.append("UNRESOLVED_REVIEW_DISPOSITION")
                if item["disposition"] not in CORRECTING:
                    continue
                for f in a["findingSubcodes"]:
                    detail = next(x for x in item["findings"] if x["id"] == f["findingId"])
                    if (detail["severity"] in protocol.BLOCKING and detail["resolution"] == "OPEN"
                            and f["subcode"] != "OUTSIDE_PRODUCT_SCOPE" and detail["code"] != "RELEVANCE"):
                        findings.append({"assessmentId": a["id"], "resultReference": a["resultReference"],
                                         "findingId": f["findingId"], "subcode": f["subcode"],
                                         "observationId": "lf-" + queue.sha([a["resultReference"], pid, f["findingId"]]),
                                         "resultSha256": sidecar["resultSha256"],
                                         "findingSha256": queue.sha(detail), "finding": detail})
            # Also respect current blockers and disputed reviews not linked by a sidecar.
            reasons.extend(sorted(review_blocker_reasons(
                review_blockers, pid, digest, rechecked, explained, superseded)))
            if not findings:
                reasons.append("NO_LINKED_MATERIAL_REMEDIATION_FINDING")
            # Historical sidecars may be stale precisely because their sources changed.
            for a in q["assessments"]:
                if a["resultReference"] in rechecked:
                    continue
                sidecar = read_record(quality.ASSESSMENTS + "/" + a["id"] + ".json")
                if sidecar["propositionDigest"] != digest:
                    continue
                item = result_index.item(a["resultReference"], pid, digest)
                labels = source_recheck.missing_labels(item, sidecar)
                if not labels:
                    continue
                candidates = candidate_index.candidates(labels, sidecar.get("sourceDigests", {}))
                if candidates:
                    targets.append({"assessmentId": a["id"], "resultReference": a["resultReference"],
                                    "resultSha256": sidecar["resultSha256"],
                                    "missingSourceLabels": sorted(labels), "sources": candidates})
        if pid in active or pid in blocked_claims:
            reasons.append("LIVE_OR_BLOCKED_CLAIM")
        for finding in findings:
            finding["remediationEligible"] = not reasons
            finding["blockingReasons"] = sorted(set(reasons))
        items.append({"id": pid, "pinnedDigest": pins[pid], "currentDigest": digest,
                      "route": "RECHECK" if reasons else "IMPROVE",
                      "reasons": sorted(set(reasons)), "findings": findings,
                      "constructionRelevance": q["productRelevance"]["construction"] if q else "UNKNOWN",
                      "retrievalPromotionAuthorized": False,
                      "planningOnlyAssessments": sorted(a["id"] for a in planning),
                      "historyReconciliations": sorted(set().union(*explained.values())),
                      "supersededBlockedReviews": [superseded[ref] for ref in sorted(superseded)],
                      "openSourceGaps": sorted({b["source"] for b in blockers if b.get("openForCorrection")}),
                      "recheckTargets": sorted(targets, key=lambda x: x["assessmentId"]),
                      "sourceBlockers": sorted(blockers, key=lambda b: (b["assessmentId"], b["source"],
                                                                        b["category"], b["scope"]))})
    edits = [] if discovery else [{"id": i["id"], "digest": i["currentDigest"]}
                                  for i in items if i["route"] == "IMPROVE"]
    for i in items:
        q = projected.get(i["id"], {})
        # Do not publish diagnostics for a different revision than the pinned item.
        i["sourceBlockerDiagnostics"] = (q.get("sourceBlockerDiagnostics", [])
                                         if i["currentDigest"] == i["pinnedDigest"] == q.get("propositionDigest") else [])
    scope = "remediation:" + package["packageId"] + ":" + projection["asOf"]
    version = protocol.CURRENT_PROTOCOL_VERSION
    packages = []
    for start in range(0, len(edits), 10):
        batch = edits[start:start + 10]
        ids = {m["id"] for m in batch}
        targets = finding_targets([i for i in items if i["id"] in ids])
        bound_scope = scope + ":findings:" + queue.sha(targets)
        packages.append({"packageId": pilot.package_id(bound_scope, [(m["id"], m["digest"]) for m in batch], version),
                         "scope": bound_scope, "protocolVersion": version, "members": batch,
                         "assessmentAsOf": projection["asOf"], "findingTargets": targets})
    recheck_items = [i for i in items if i["route"] == "RECHECK" and i["recheckTargets"]
                     and not set(i["reasons"]) & {"LIVE_OR_BLOCKED_CLAIM", "ASSESSMENT_CONFLICT",
                                                "STALE_OR_MISSING_REVISION", "NOT_ACTIVE_REJECTED", "STALE_INVENTORY"}]
    # A stable per-proposition recheck key prevents regrouping the same work
    # into another package after completion or across simultaneous discoveries.
    rechecks = [p for i in recheck_items for p in source_recheck.packages([i], "source-recheck", projection["asOf"])]
    completed = {c.get("packageId") for c in ledger["claims"] if c["state"] == "COMPLETE"}
    rechecks = [p for p in rechecks if p["packageId"] not in completed]
    return {"schemaVersion": "1.0.0", "parentPackageId": package["packageId"],
            "baseCommit": snap["baseCommit"], "asOf": projection["asOf"], "items": items, "packages": packages,
            "recheckPackages": rechecks,
            "counts": {route: sum(i["route"] == route for i in items) for route in ("IMPROVE", "RECHECK")}}


class RunReports:
    """Bounded reuse of checkout-only reports in a single pinned executor run.

    Never cache the ledger, time, claim eligibility, source recheck catalog or
    plan. The executor owns the immutable main checkout; publication uses
    separate worktrees. A different checkout requires a new executor.
    """
    def __init__(self):
        self._key = None
        self._inventory = None
        self._projection = None
        self._as_of = None

    def get(self, root, snap, as_of, authenticate_reconciliation=None):
        root = root.resolve()
        base = snap["baseCommit"]
        if not base or queue.base_commit(root) != base:
            raise ValueError("remediation report checkout no longer matches pinned snapshot")
        key = (root, base)
        if self._key is not None and key != self._key:
            raise ValueError("remediation report cache cannot cross executor checkouts")
        if self._inventory is None:
            inventory = rejection_inventory.build(root, base)
            if inventory["baseCommit"] != base:
                raise ValueError("rejection inventory checkout mismatch")
            self._inventory = inventory
            self._key = key
        if self._projection is None or self._as_of != as_of:
            projection = quality.build(root, as_of, authenticate_reconciliation=authenticate_reconciliation)
            if projection["baseCommit"] != base or projection["asOf"] != as_of:
                raise ValueError("quality projection checkout or date mismatch")
            self._projection = projection
            self._as_of = as_of
        return self._projection, self._inventory


def plan_rejected(root, snap, package, selected, as_of, ledger, now, *, run_reports=None,
                  authenticate_reconciliation=None):
    """Build authoritative inputs; do not accept caller-supplied assessments."""
    if run_reports is None:
        projection = quality.build(root, as_of, authenticate_reconciliation=authenticate_reconciliation)
        inventory = rejection_inventory.build(root, snap["baseCommit"])
    else:
        projection, inventory = run_reports.get(root, snap, as_of, authenticate_reconciliation)
    return plan_from_reports(root, snap, package, selected, projection, inventory, ledger, now)


def plan_from_reports(root, snap, package, selected, projection, inventory, ledger, now):
    """Shared planner adapter; remote calls build their own reports, CI reuses its local reports."""
    from functools import lru_cache

    @lru_cache(maxsize=None)
    def read_record(ref):
        import json
        path = (root / ref).resolve()
        if not path.is_relative_to(root / quality.REVIEW):
            raise ValueError("unsafe assessment/result reference")
        return json.loads(path.read_bytes())

    catalog, indexed_sources = source_recheck.indexed_catalog(root, snap.get("sources", {}))
    # Keep the canonical snapshot and all existing checks unchanged. Only the
    # source discovery view gains exact, version-bound statutory identity hints.
    routing_snapshot = dict(snap, sources=catalog)
    return remediation_plan(routing_snapshot, package, selected, projection, inventory, read_record, ledger, now, indexed_sources)
