"""Append-only temporal review sidecars (ADR 0061).

Diagnostic contract only until the fenced temporal submission protocol binds the
reviewer's actual attestation payload. Never authorizes assessment reuse or PASS.
"""
import pathlib

from . import policy, protocol, queue

DIRECTORY = "docs/legal-knowledge/review/temporal-attestations"
VERSION = "1.0.0"


def attestation_id(attestation):
    return "ta-" + queue.sha(attestation)


def exact_source_bindings(assessment, result):
    """Union of original and independent reviewed sources; conflicting hashes are invalid."""
    bindings = dict(assessment["sourceDigests"])
    for row in result.get("sourceSnapshot", []):
        sid, digest = row["sourceId"], row["sourceSha256"]
        if sid in bindings and bindings[sid] != digest:
            raise ValueError("conflicting source digest between original and independent review")
        bindings[sid] = digest
    return bindings


def require_fenced_bindings(att):
    """New submissions must explicitly bind source and policy contents."""
    if not {"sourceDigests", "policySha256"} <= att.keys():
        raise ValueError("fenced temporal submission requires sourceDigests and policySha256")


def validate(att, schema, assessment, indexed, registry, snapshots, policies, digests, as_of):
    """Validate immutable provenance and return operational blockers, not legal approval."""
    from . import quality as q

    q.validate_schema(att, schema)
    q.require(att["assessmentId"] == q.assessment_id(assessment), "assessment digest mismatch")
    q.require(att["assessmentSha256"] == queue.sha(assessment), "assessment hash mismatch")
    for field in ("propositionId", "propositionDigest", "digestVersion", "dependencyDigests",
                  "originalResultReference", "originalResultSha256"):
        original = {"originalResultReference": "resultReference",
                    "originalResultSha256": "resultSha256"}.get(field, field)
        q.require(att[field] == assessment[original], f"{field}: assessment binding mismatch")
    q.require(att["policyVersion"] == assessment["policyVersion"] and att["policyVersion"] in policies,
              "policy binding mismatch")
    pid, digest = att["propositionId"], att["propositionDigest"]
    dimensions = {**assessment["dimensions"],
                  **{"productRelevance/" + k: v for k, v in assessment["productRelevance"].items()}}
    for name, binding in att["dimensionDigests"].items():
        q.require(name in dimensions and binding == queue.sha(dimensions[name]), "dimension binding mismatch")
    q.require(att["dimensionDigests"], "no bound dimensions")
    original_result = indexed[assessment["resultReference"]]
    q.require(queue.sha(original_result) == att["originalResultSha256"], "original result digest mismatch")
    result = indexed[att["verificationResultReference"]]
    q.require(queue.sha(result) == att["verificationResultSha256"], "verification result digest mismatch")
    q.require(att["verificationResultReference"] != assessment["resultReference"], "original review is not independent temporal review")
    actor = result["actor"]
    session = att["reviewerSession"]
    q.require(result["phase"] != "IMPROVEMENT" and actor["role"] == "REVIEWER" and actor["sessionId"] == session,
              "not the linked reviewer")
    q.require(session != assessment["reviewerSession"] and
              session not in protocol.writers(indexed.values(), pid, digest), "temporal reviewer is not independent")
    q.require(protocol.result_policy(result) == att["policyVersion"] and
              actor["family"] in policies[att["policyVersion"]]["qualifyingFamilies"], "review policy mismatch")
    items = [i for i in result["items"] if i["propositionId"] == pid and i["inputSha256"] == digest]
    q.require(len(items) == 1, "verification result does not review exact proposition digest")
    item = items[0]
    reviewed = {p["passageId"] for p in item["passages"] if p["outcome"] != "BLOCKED"}
    result_sources = {s["sourceId"]: s["sourceSha256"] for s in result.get("sourceSnapshot", [])}
    original = q.day(assessment["asOf"])
    verified = q.day(att["verifiedOn"])
    through = q.day(att["verifiedThrough"])
    completed = protocol._instant(result["completedAt"]).date()
    q.require(original <= verified <= completed and original <= through <= verified,
              "verification freshness exceeds independent review date")
    q.require(q.day(att["verifiedOn"]) >= protocol._instant(indexed[assessment["resultReference"]]["completedAt"]).date(),
              "temporal review predates original assessment completion")
    expected = {pid, *att["dependencyDigests"]}
    q.require(set(att["epochs"]) <= expected, "epoch binds unrelated proposition")
    reasons = {"TEMPORAL_ATTESTATION_PUBLICATION_PROTOCOL_REQUIRED"}
    if "policySha256" in att or "sourceDigests" in att:
        require_fenced_bindings(att)
        q.require(att["sourceDigests"] == exact_source_bindings(assessment, result),
                  "source digest inventory mismatch")
        if att["policySha256"] != queue.sha(policies[att["policyVersion"]]):
            reasons.add("POLICY_CHANGED")
        for sid, source_digest in att["sourceDigests"].items():
            if (source_digest is None or registry.get(sid, {}).get("sha256") != source_digest
                    or registry.get(sid, {}).get("status") != "VERIFIED"):
                reasons.add("SOURCE_DIGEST_CHANGED_OR_MISSING")
        if set(att["dimensionDigests"]) != set(dimensions):
            reasons.add("TEMPORAL_DIMENSION_COVERAGE_INCOMPLETE")
    if item.get("disposition") == "CONFLICT":
        reasons.add("TEMPORAL_SOURCE_CONFLICT")
    if q.day(as_of) < completed:
        reasons.add("TEMPORAL_ATTESTATION_AFTER_PROJECTION_DATE")
    if q.day(as_of) > through:
        reasons.add("TEMPORAL_ATTESTATION_EXPIRED")
    if digests.get(pid) != digest:
        reasons.add("PROPOSITION_DIGEST_CHANGED")
    if any(digests.get(k) != h or h is None for k, h in att["dependencyDigests"].items()):
        reasons.add("DEPENDENCY_DIGEST_CHANGED_OR_MISSING")
    if att["policyVersion"] != policy.current(policies)["policyVersion"]:
        reasons.add("POLICY_CHANGED")
    if set(att["epochs"]) != expected:
        reasons.add("TEMPORAL_COVERAGE_UNKNOWN")
    if att["continuity"] != "CONFIRMED" or att["blockers"] or item.get("unreadSources"):
        reasons.add("TEMPORAL_COVERAGE_UNKNOWN")
    if att["continuity"] == "DISPUTED":
        reasons.add("TEMPORAL_SOURCE_CONFLICT")
    if att["continuity"] != "CONFIRMED":
        q.require(att["blockers"], "unknown continuity must name blockers")
    for k, h in assessment["sourceDigests"].items():
        if h is None or registry.get(k, {}).get("sha256") != h:
            reasons.add("SOURCE_DIGEST_CHANGED_OR_MISSING")
    for record_id, epochs in att["epochs"].items():
        compiled = []
        for epoch in epochs:
            start = q.day(epoch["from"])
            end = q.day(epoch["until"]) if epoch["until"] is not None else q.datetime.date.max
            q.require(start < end, "empty or reversed epoch")
            if record_id == pid:
                force = assessment["dimensions"].get("legalForce", {}).get("value")
                if force not in (None, "UNKNOWN", epoch["legalForce"]) and start <= through and original < end:
                    reasons.add("TEMPORAL_SOURCE_CONFLICT")
            supported = bool(epoch["evidence"])
            for binding in epoch["evidence"]:
                passage = binding["passageId"]
                sid, digest = binding["sourceId"], binding["sourceSha256"]
                q.require(passage in reviewed and result_sources.get(sid) == digest,
                          "epoch evidence not bound by independent result")
                row = snapshots.get(passage) or {}
                source = registry.get(sid, {})
                if not (row.get("id") == passage and row.get("source") == sid
                        and row.get("sourceSha256") == digest and row.get("versionId") == binding["versionId"]
                        and row.get("status") == "VERIFIED" and row.get("authority") == source.get("authority")
                        and source.get("authority") in q.INTERVAL_AUTHORITIES and source.get("status") == "VERIFIED"
                        and source.get("sha256") == digest):
                    supported = False
            compiled.append((start, end, epoch, supported, epoch["evidence"]))
        _, interval_reasons = q.interval_projection(compiled, original, q.day(as_of))
        reasons.update(interval_reasons)
    return sorted(reasons)


def read_sidecars(root):
    """Read each file independently so malformed input is visible in the quality report."""
    import json
    rows, invalid = [], []
    for path in sorted((pathlib.Path(root) / DIRECTORY).rglob("*.json")):
        try:
            att = json.loads(path.read_bytes())
            if not isinstance(att, dict) or path.stem != attestation_id(att):
                raise ValueError("filename must be content-addressed attestation ID")
            rows.append((path, att))
        except (ValueError, TypeError) as exc:
            invalid.append({"file": str(path.relative_to(root)), "error": str(exc)})
    return rows, invalid


def contradictory(left, right, assessment):
    """Compare claims for the same exact assessment and stated scope, not unrelated scenarios."""
    from . import quality as q

    if (left["assessmentId"] != right["assessmentId"] or
            any(left[k] != right[k] for k in ("jurisdiction", "applicabilityScope"))):
        return False
    start = q.day(assessment["asOf"])
    through = min(q.day(left["verifiedThrough"]), q.day(right["verifiedThrough"]))
    if through < start:
        return False
    if {left["continuity"], right["continuity"]} == {"CONFIRMED", "DISPUTED"}:
        return True
    for pid in left["epochs"].keys() & right["epochs"].keys():
        for a in left["epochs"][pid]:
            for b in right["epochs"][pid]:
                lower = max(start, q.day(a["from"]), q.day(b["from"]))
                upper = min(q.day(a["until"]) if a["until"] else q.datetime.date.max,
                            q.day(b["until"]) if b["until"] else q.datetime.date.max)
                if lower <= through and lower < upper and any(
                        a[k] != b[k] and "UNKNOWN" not in (a[k], b[k])
                        for k in ("legalForce", "application")):
                    return True
    return False


def report(rows, invalid, schema, assessments, indexed, registry, snapshots, policies, digests, as_of):
    entries, valid = [], {}

    for path, att in rows:
        try:
            assessment = assessments[att["assessmentId"]]
            reasons = validate(att, schema, assessment, indexed, registry, snapshots, policies, digests, as_of)
            valid[path.stem] = att
            entries.append({"id": path.stem, "assessmentId": att["assessmentId"],
                            "propositionId": att["propositionId"], "reasons": reasons,
                            "dimensions": sorted(att["dimensionDigests"]), "usable": False})
        except (ValueError, KeyError, TypeError, protocol.ProtocolError) as exc:
            invalid.append({"file": path.name, "error": str(exc)})
    groups = {}
    for ident, att in sorted(valid.items()):
        groups.setdefault(att["assessmentId"], []).append(ident)
    conflicts = []
    for aid, ids in sorted(groups.items()):
        for i, left in enumerate(ids):
            for right in ids[i + 1:]:
                if contradictory(valid[left], valid[right], assessments[aid]):
                    conflicts.append({"assessmentId": aid, "attestationIds": [left, right]})
    disputed = {ident for conflict in conflicts for ident in conflict["attestationIds"]}
    for entry in entries:
        reasons = set(entry["reasons"])
        if entry["id"] in disputed:
            reasons.add("TEMPORAL_ATTESTATION_CONTRADICTION")
        if not {"sourceDigests", "policySha256"} <= valid[entry["id"]].keys():
            reasons.add("TEMPORAL_EXACT_BINDING_REQUIRED")
        entry["reasons"] = sorted(reasons)
        # Main-only reports have no trusted executor acceptance receipt.
        entry["projection"] = ("AWAITING_PUBLICATION_PROVENANCE" if reasons ==
                               {"TEMPORAL_ATTESTATION_PUBLICATION_PROTOCOL_REQUIRED"}
                               else "BLOCKED")
    return {"schemaVersion": VERSION, "entries": sorted(entries, key=lambda e: e["id"]),
            "invalid": sorted(invalid, key=lambda e: (e["file"], e["error"])), "contradictions": conflicts}


# A temporal-only stale assessment is a lead for independent review, not
# a finding closure, a claimable package, or an authorization to reuse it.
RECOVERY_REASONS = frozenset({
    "TEMPORAL_COVERAGE_UNKNOWN", "TEMPORAL_VERIFICATION_UNKNOWN",
    "TEMPORAL_EVIDENCE_UNVERIFIED", "TEMPORAL_SOURCE_CONFLICT",
    "LEGAL_TRANSITION_CROSSED", "TRANSITIONAL_PROVISIONS_REQUIRE_REASSESSMENT",
})
RECOVERY_PRIORITIES = ("P0", "P1", "P2", "P3", "UNKNOWN")


def recovery_backlog(rows, as_of):
    """Distinguish temporal-only work from structural drift on the same snapshot.

    Preserve every candidate assessment ID: a newer review does not supersede
    earlier conflicting or distinct-scope assessments. Source groups overlap.
    """
    from . import quality as q

    evaluated = q.day(as_of)
    candidates, source_groups = [], {}
    counts = dict.fromkeys(("persistentAssessments", "persistentPropositions",
                            "openEndedPersistentAssessments", "temporalOnlyAssessments",
                            "temporalOnlyPropositions", "mixedBlockerAssessments",
                            "otherStaleAssessments", "missingProjectionAssessments"), 0)
    priority_counts = dict.fromkeys(RECOVERY_PRIORITIES, 0)
    for row in sorted(rows, key=lambda x: x["propositionId"]):
        persistent = False
        leads = []
        for a in sorted(row["assessments"], key=lambda x: x["id"]):
            temporal = a.get("temporalValidity")
            if not temporal or temporal.get("evaluatedAsOf") != as_of:
                counts["missingProjectionAssessments"] += 1
                continue
            reasons = set(a["staleReasons"]) | set(temporal["reasons"])
            window = temporal.get("evidenceBoundReuseInterval")
            if not reasons and q.assessment_current(a, as_of):
                if window and q.day(window["from"]) <= evaluated and (
                        window["until"] is None or evaluated < q.day(window["until"])):
                    persistent = True
                    counts["persistentAssessments"] += 1
                    counts["openEndedPersistentAssessments"] += window["until"] is None
                continue
            temporal_reasons = reasons & RECOVERY_REASONS
            if (not temporal_reasons or q.day(a["asOf"]) >= evaluated
                    or "REVIEW_AFTER_PROJECTION_DATE" in reasons):
                counts["otherStaleAssessments"] += 1
                continue
            # Recheck the exact proposition digest even if a malformed or
            # legacy report failed to include a structural staleness reason.
            structural = reasons - RECOVERY_REASONS
            if a.get("propositionDigest") != row["propositionDigest"]:
                structural.add("PROPOSITION_DIGEST_CHANGED")
            if (not a.get("sourceDigests") or any(not h for h in a["sourceDigests"].values())
                    or any(not h for h in a.get("dependencyDigests", {}).values())):
                structural.add("SOURCE_OR_DEPENDENCY_BINDING_UNKNOWN")
            if structural:
                counts["mixedBlockerAssessments"] += 1
                continue
            leads.append({"assessmentId": a["id"], "asOf": a["asOf"],
                          "resultReference": a["resultReference"],
                          "sourceIds": sorted(a["sourceDigests"]),
                          "reasons": sorted(temporal_reasons)})
        counts["persistentPropositions"] += persistent
        if not leads:
            continue
        priority = row["priority"] if row["priority"] in priority_counts else "UNKNOWN"
        priority_counts[priority] += 1
        counts["temporalOnlyAssessments"] += len(leads)
        counts["temporalOnlyPropositions"] += 1
        pid = row["propositionId"]
        source_ids = sorted({sid for lead in leads for sid in lead["sourceIds"]})
        candidates.append({"propositionId": pid, "propositionDigest": row["propositionDigest"],
                           "priority": priority, "assessments": leads, "sourceIds": source_ids,
                           "reviewStatus": row.get("reviewStatus")})
        for sid in source_ids:
            source_groups.setdefault(sid, []).append(pid)
    candidates.sort(key=lambda x: (RECOVERY_PRIORITIES.index(x["priority"]), x["propositionId"]))
    return {"schemaVersion": VERSION, "asOf": as_of, "purpose": "TEMPORAL_REVIEW_DISCOVERY_ONLY",
            "semanticApproval": False, "claimEligibility": "NOT_EVALUATED",
            "counts": counts, "propositionsByPriority": priority_counts,
            "sourceGroups": [{"sourceId": sid, "propositionIds": sorted(pids)}
                             for sid, pids in sorted(source_groups.items())],
            "candidates": candidates}


REVIEW_PACKAGE_VERSION = "1.0.0"
REVIEW_QUESTIONS = (
    "publication and authentic text/version",
    "entry into force, including partial or conditional commencement",
    "application dates and applicability conditions",
    "amendments, replacements, suspension, expiry and repeal",
    "transitional provisions, exceptions and implementing instruments",
    "continuity of each bound dimension across the requested interval",
)


def prepare_review(root, snap, package, selected, context):
    """Produce evidence leads only; never construct or submit a temporal attestation.

    The existing temporal.define validation establishes structural freshness. The
    original semantic record, its dates and all archived evidence remain immutable.
    """
    from . import quality
    import json

    _, _, indexed, registry, _, policies, _, passage_sources = context
    wanted, source_ids, entries = set(), set(), []
    for a in sorted(selected, key=quality.assessment_id):
        pid = a["propositionId"]
        original = indexed[a["resultReference"]]
        item = next(i for i in original["items"]
                    if i["propositionId"] == pid and i["inputSha256"] == a["propositionDigest"])
        records = {}
        for ident, digest in sorted({pid: a["propositionDigest"], **a["dependencyDigests"]}.items()):
            record = snap["raw"].get(ident)
            evidence = [] if record is None else record.get("evidence", [])
            for e in evidence:
                if e.get("passageId"):
                    wanted.add(e["passageId"])
                if e.get("sourceId"):
                    source_ids.add(e["sourceId"])
            records[ident] = {
                "digest": digest,
                "recordPresent": record is not None,
                "declaredLegalValidity": None if record is None else record.get("legalValidity"),
                "relationships": [] if record is None else record.get("relationships", []),
                "evidence": evidence,
            }
        reviewed = item.get("passages", [])
        wanted.update(p["passageId"] for p in reviewed)
        source_ids.update(a["sourceDigests"])
        source_ids.update(s["sourceId"] for s in original.get("sourceSnapshot", []))
        dimensions = {**a["dimensions"],
                      **{"productRelevance/" + k: v for k, v in a["productRelevance"].items()}}
        entries.append({
            "assessmentId": quality.assessment_id(a),
            "assessmentSha256": queue.sha(a),
            "propositionId": pid,
            "propositionDigest": a["propositionDigest"],
            "digestVersion": a["digestVersion"],
            "dependencyDigests": a["dependencyDigests"],
            "sourceDigests": a["sourceDigests"],
            "policyVersion": a["policyVersion"],
            "policySha256": queue.sha(policies[a["policyVersion"]]),
            "originalAsOf": a["asOf"],
            "originalReviewerSession": a["reviewerSession"],
            "originalResultReference": a["resultReference"],
            "originalResultSha256": a["resultSha256"],
            "originalResultSourceSnapshot": original.get("sourceSnapshot", []),
            "dimensionDigests": {name: queue.sha(value) for name, value in sorted(dimensions.items())},
            "records": records,
            "originalReviewedPassages": reviewed,
            "originalUnreadSources": item.get("unreadSources", []),
            "originalFindings": item.get("findings", []),
        })

    # Reuse the validated global passage-to-source lookup. Read only the
    # relevant per-source shards, not the full corpus again.
    source_ids.update(passage_sources[p] for p in wanted if p in passage_sources)
    rows = {}
    generated = pathlib.Path(root) / "docs/legal-knowledge/generated/passages"
    selected_sources = {passage_sources[p] for p in wanted if p in passage_sources}
    for path in sorted(generated.glob("*.jsonl")):
        if path.stem not in selected_sources:
            continue
        with path.open(encoding="utf-8") as stream:
            for line in stream:
                if not line.strip():
                    continue
                row = json.loads(line)
                passage_id = row["id"]
                if passage_id not in wanted:
                    continue
                quality.require(passage_sources.get(passage_id) == path.stem and
                                row.get("source", path.stem) == path.stem,
                                f"passage source mismatch {passage_id}")
                source = registry.get(path.stem, {})
                binding = {
                    "passageId": passage_id,
                    "sourceId": path.stem,
                    "sourceSha256": source.get("sha256"),
                    "versionId": row.get("versionId"),
                    "authority": source.get("authority"),
                    "status": source.get("status"),
                    "indexedRowSha256": queue.sha(row),
                    "indexPath": str(path.relative_to(root)),
                }
                # Legacy rows can carry source metadata; do not silently
                # override conflicting declarations with the registry.
                binding["metadataConsistent"] = all(
                    k not in row or row[k] == v for k, v in (
                        ("sourceSha256", source.get("sha256")),
                        ("authority", source.get("authority")),
                        ("status", source.get("status")),
                    ))
                binding["authoritativeVerifiedCandidate"] = (
                    binding["metadataConsistent"] and source.get("status") == "VERIFIED"
                    and source.get("authority") in quality.INTERVAL_AUTHORITIES
                    and bool(protocol.SHA.fullmatch(source.get("sha256") or ""))
                    and isinstance(binding["versionId"], str)
                )
                quality.require(passage_id not in rows or rows[passage_id] == binding,
                                f"ambiguous snapshot binding {passage_id}")
                rows[passage_id] = binding

    for entry in entries:
        blockers = []
        for sid, expected in sorted(entry["sourceDigests"].items()):
            if not expected or registry.get(sid, {}).get("sha256") != expected:
                blockers.append({"code": "SOURCE_DIGEST_CHANGED_OR_MISSING", "sourceId": sid})
            elif registry[sid].get("status") != "VERIFIED":
                blockers.append({"code": "SOURCE_NOT_VERIFIED", "sourceId": sid})
        for ident, record in entry["records"].items():
            if not record["recordPresent"] or record["digest"] is None:
                blockers.append({"code": "DEPENDENCY_MISSING", "propositionId": ident})
            for e in record["evidence"]:
                passage_id = e.get("passageId")
                binding = rows.get(passage_id, {})
                if not passage_id or not binding:
                    blockers.append({"code": "PASSAGE_MISSING", "propositionId": ident,
                                     "evidenceId": e.get("id"), "passageId": passage_id})
                elif (not binding["metadataConsistent"] or binding["sourceId"] != e.get("sourceId")
                      or binding["sourceSha256"] != e.get("sourceSha256")
                      or binding["versionId"] != e.get("versionId")):
                    blockers.append({"code": "PASSAGE_BINDING_MISMATCH", "propositionId": ident,
                                     "evidenceId": e.get("id"), "passageId": passage_id})
                elif binding["status"] != "VERIFIED":
                    blockers.append({"code": "SOURCE_NOT_VERIFIED", "sourceId": binding["sourceId"],
                                     "passageId": passage_id})
        review_sources = {s["sourceId"]: s["sourceSha256"] for s in entry["originalResultSourceSnapshot"]}
        for passage in entry["originalReviewedPassages"]:
            passage_id = passage["passageId"]
            if passage_id not in rows:
                blockers.append({"code": "REVIEW_PASSAGE_MISSING", "passageId": passage_id})
            else:
                binding = rows[passage_id]
                if (not binding["metadataConsistent"] or
                        review_sources.get(binding["sourceId"]) != binding["sourceSha256"] or
                        not binding["sourceSha256"]):
                    blockers.append({"code": "REVIEW_PASSAGE_BINDING_UNVERIFIED", "passageId": passage_id})
        entry["preparationBlockers"] = blockers
        entry["reviewStatus"] = "INDEPENDENT_TEMPORAL_REVIEW_REQUIRED"

    payload = {
        "schemaVersion": REVIEW_PACKAGE_VERSION,
        "packageId": package["packageId"],
        "baseCommit": package["baseCommit"],
        "requestedAsOf": package["asOf"],
        "sourcesDigest": snap["sourcesDigest"],
        "purpose": "EVIDENCE_LEADS_ONLY",
        "semanticApproval": False,
        "questions": list(REVIEW_QUESTIONS),
        "assessments": entries,
        "sources": {sid: registry.get(sid) for sid in sorted(source_ids)},
        "passages": {pid: rows.get(pid) for pid in sorted(wanted)},
    }
    return {**payload, "manifestSha256": queue.sha(payload)}


TEMPORAL_LEAD_KINDS = frozenset({
    "AMENDS", "REPLACES", "REPEALS", "IMPLEMENTS", "COMMENCEMENT", "APPLICATION",
    "TRANSITIONAL", "DELEGATED_ACT", "IMPLEMENTING_ACT", "EXCEPTION",
})


def prepare_source_leads(root, manifest, limit=10):
    """Bounded, opt-in extraction from already registered sources, never a validity verdict."""
    from . import source_dependencies

    if type(limit) is not int or not 1 <= limit <= 10:
        raise ValueError("source lead limit must be 1 through 10")
    eligible = []
    skipped = []
    for sid, source in sorted(manifest["sources"].items()):
        if not source or not source.get("sha256"):
            skipped.append({"sourceId": sid, "reason": "SOURCE_DIGEST_MISSING"})
        elif source.get("authority") not in source_dependencies.AUTHORITIES:
            skipped.append({"sourceId": sid, "reason": "SOURCE_AUTHORITY_OUTSIDE_SCANNER_SCOPE"})
        elif source.get("status") != "VERIFIED":
            skipped.append({"sourceId": sid, "reason": "SOURCE_NOT_VERIFIED"})
        else:
            eligible.append(sid)
    selected, deferred = eligible[:limit], eligible[limit:]
    skipped.extend({"sourceId": sid, "reason": "SOURCE_SCAN_LIMIT"} for sid in deferred)
    proposition_ids = sorted({pid for a in manifest["assessments"]
                              for pid, row in a["records"].items() if row["recordPresent"]})
    report = None
    if selected:
        report = source_dependencies.discover(root, selected, proposition_ids)
        # Cache hit counters depend on execution history, not evidence.
        report = {k: v for k, v in report.items() if k != "processing"}
        # Reject inconsistent origin snapshots; target resolution is still just a lead.
        for edge in report["edges"]:
            origin = edge["from"]
            sid = origin["sourceId"]
            if sid not in selected or origin["sourceSha256"] != manifest["sources"][sid]["sha256"]:
                raise ValueError("source lead origin differs from the prepared source binding")
        kept = [edge for edge in report["edges"] if edge["relationship"] in TEMPORAL_LEAD_KINDS]
        ids = {edge["id"] for edge in kept}
        report["edges"] = kept
        report["propositions"] = [
            {**p, "candidates": [c for c in p["candidates"] if c["edgeId"] in ids]}
            for p in report["propositions"]
        ]
        report["diagnostics"] = [d for d in report["diagnostics"]
                                 if "edgeId" not in d or d["edgeId"] in ids]
    payload = {
        "schemaVersion": "1.0.0",
        "manifestSha256": manifest["manifestSha256"],
        "packageId": manifest["packageId"],
        "baseCommit": manifest["baseCommit"],
        "requestedAsOf": manifest["requestedAsOf"],
        "purpose": "TEMPORAL_SOURCE_LEADS_ONLY",
        "semanticApproval": False,
        "scope": "BOUND_SOURCES_ONLY",
        "inboundAmendmentCoverage": "NOT_ESTABLISHED",
        "scannedSourceIds": selected,
        "skippedSources": skipped,
        "sourceDigests": {sid: manifest["sources"][sid]["sha256"] for sid in selected},
        "report": report,
    }
    return {**payload, "leadSha256": queue.sha(payload)}
