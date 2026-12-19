"""Evidence-bound legislative event inventory (ADR 0061).

Structural validation and navigation only. No temporal attestation, legal-force
determination, assessment reuse, or retrieval eligibility is produced here.
"""
import datetime
import re

from . import queue

VERSION = "1.0.0"
KINDS = frozenset({"PUBLICATION", "COMMENCEMENT", "APPLICATION", "AMENDMENT",
                   "SUSPENSION", "REPEAL", "TRANSITIONAL", "IMPLEMENTING"})
AUTHORITIES = frozenset({"LEGISLATION", "CAO"})
SCOPES = frozenset({"INSTRUMENT", "PROVISION", "ACTOR"})
SINGLE_BOUNDARIES = frozenset({"PUBLICATION", "COMMENCEMENT", "APPLICATION", "REPEAL"})


def require(ok, message):
    if not ok:
        raise ValueError(message)


def fields(obj, names):
    require(isinstance(obj, dict) and set(obj) == set(names.split()),
            "unexpected or missing fields: " + names)


def nonempty(value):
    return isinstance(value, str) and bool(value.strip()) and value == value.strip()


def sha(value):
    return isinstance(value, str) and re.fullmatch(r"[a-f0-9]{64}", value) is not None


def day(value):
    require(isinstance(value, str) and re.fullmatch(r"\d{4}-\d{2}-\d{2}", value),
            "invalid date")
    return datetime.date.fromisoformat(value)


def binding(row):
    """Build an identity from a metadata-restored quality.index_passages row.

    An empty publisher version is permitted, not a missing version. The indexed
    row digest binds the provision locator as well as the actual passage.
    """
    return {"sourceId": row["source"], "sourceSha256": row["sourceSha256"],
            "versionId": row["versionId"], "passageId": row["id"],
            "article": row.get("article"), "locator": row.get("locator"),
            "indexedRowSha256": queue.sha(row)}


def verify_binding(ref, registry, snapshots):
    fields(ref, "sourceId sourceSha256 versionId passageId article locator indexedRowSha256")
    require(nonempty(ref["sourceId"]) and nonempty(ref["passageId"])
            and isinstance(ref["versionId"], str) and sha(ref["sourceSha256"])
            and sha(ref["indexedRowSha256"]), "invalid source identity")
    source = registry.get(ref["sourceId"], {})
    row = snapshots.get(ref["passageId"]) or {}
    require(source.get("authority") in AUTHORITIES and source.get("status") == "VERIFIED"
            and source.get("sha256") == ref["sourceSha256"], "unverified source")
    require(row.get("id") == ref["passageId"] and row.get("source") == ref["sourceId"]
            and row.get("sourceSha256") == ref["sourceSha256"]
            and row.get("versionId") == ref["versionId"]
            and row.get("authority") == source["authority"] and row.get("status") == "VERIFIED"
            and binding(row) == ref, "indexed passage binding mismatch")


def validate_scope(scope, registry, snapshots):
    fields(scope, "level instrumentId target actor conditions")
    require(isinstance(scope["level"], str) and scope["level"] in SCOPES
            and nonempty(scope["instrumentId"]), "invalid scope")
    verify_binding(scope["target"], registry, snapshots)
    # Instrument identity is the registered archive source ID, not a title alias.
    require(scope["instrumentId"] == scope["target"]["sourceId"], "instrument mismatch")
    if scope["level"] != "INSTRUMENT":
        require(nonempty(scope["target"]["article"]) and nonempty(scope["target"]["locator"]),
                "missing exact provision locator")
    if scope["level"] == "ACTOR":
        require(nonempty(scope["actor"]) and nonempty(scope["conditions"]),
                "actor and explicit conditions required")
    else:
        require(scope["actor"] is None and scope["conditions"] is None,
                "actor or conditions require actor-specific scope")


def validate_event(event, registry, snapshots):
    fields(event, "kind date until evidence related uncertainty rationale")
    require(isinstance(event["kind"], str) and event["kind"] in KINDS
            and nonempty(event["rationale"]), "invalid event")
    start = day(event["date"]) if event["date"] is not None else None
    end = day(event["until"]) if event["until"] is not None else None
    require(end is None or (start is not None and start < end), "invalid event interval")
    require(end is None or event["kind"] in {"SUSPENSION", "TRANSITIONAL", "APPLICATION"},
            "unexpected interval on point event")
    require(event["uncertainty"] is None or nonempty(event["uncertainty"]), "invalid uncertainty")
    require(start is not None or nonempty(event["uncertainty"]), "unknown date must be explicit")
    # Null interval end is not a verified open-ended period.
    if event["kind"] in {"SUSPENSION", "TRANSITIONAL"} and end is None:
        require(nonempty(event["uncertainty"]), "unknown interval end must be explicit")
    require(isinstance(event["evidence"], list) and event["evidence"], "event lacks evidence")
    for ref in event["evidence"]:
        verify_binding(ref, registry, snapshots)
    require(len({queue.sha(ref) for ref in event["evidence"]}) == len(event["evidence"]),
            "duplicate evidence")
    if event["related"] is not None:
        verify_binding(event["related"], registry, snapshots)
    require(event["kind"] not in {"AMENDMENT", "IMPLEMENTING"} or event["related"] is not None,
            "related instrument/version required")


def normalize(timeline, registry, snapshots):
    """Validate a candidate timeline and return a canonical immutable payload.

    Exact target and event passage bindings are checked mechanically. Rationale,
    instrument relationships, date interpretation and completeness still require
    independent legal review through the existing Factory protocol.
    """
    fields(timeline, "schemaVersion scope events")
    require(timeline["schemaVersion"] == VERSION, "unsupported timeline version")
    validate_scope(timeline["scope"], registry, snapshots)
    require(isinstance(timeline["events"], list) and timeline["events"], "empty timeline")
    events = []
    for event in timeline["events"]:
        validate_event(event, registry, snapshots)
        events.append({**event, "evidence": sorted(event["evidence"], key=queue.sha)})
    require(len({queue.sha(event) for event in events}) == len(events), "duplicate event")
    return {"schemaVersion": VERSION, "scope": timeline["scope"],
            "events": sorted(events, key=lambda e: (e["date"] or "", e["kind"], queue.sha(e)))}


def project(timeline, scope, registry, snapshots, start, end):
    """Read-only event boundaries for an exact scope, not a legal validity interval.

    Even a matching timeline without known crossed boundaries is not proof of
    continuity: incoming instruments, facts, exceptions and review may be missing.
    Never match instrument-wide evidence to a provision or actor implicitly.
    """
    first, last = day(start), day(end)
    require(first <= last, "reversed query")
    canonical = normalize(timeline, registry, snapshots)
    validate_scope(scope, registry, snapshots)
    exact = scope == canonical["scope"]
    events = canonical["events"] if exact else []
    reasons = {"INDEPENDENT_TEMPORAL_REVIEW_REQUIRED", "DEPENDENCY_COMPLETENESS_NOT_ESTABLISHED"}
    if not exact:
        reasons.add("SCOPE_EQUIVALENCE_UNVERIFIED")
    boundaries, unknown, single = set(), [], {}
    for event in events:
        if event["date"] is None or event["uncertainty"] is not None:
            unknown.append(queue.sha(event))
            reasons.add("UNRESOLVED_EVENT")
        if event["kind"] in SINGLE_BOUNDARIES and event["date"] is not None:
            single.setdefault(event["kind"], set()).add(event["date"])
        for value in (event["date"], event["until"]):
            if value is not None and first < day(value) <= last:
                boundaries.add(value)
    if any(len(dates) > 1 for dates in single.values()):
        reasons.add("CONFLICTING_BOUNDARY_CANDIDATES")
    if boundaries:
        reasons.add("LEGAL_BOUNDARY_CANDIDATE_CROSSED")
    return {"schemaVersion": VERSION, "timelineId": "pt-" + queue.sha(canonical),
            "exactScope": exact, "events": events, "crossedBoundaries": sorted(boundaries),
            "unresolvedEventDigests": sorted(unknown), "reasons": sorted(reasons),
            "legalApplicability": "UNKNOWN", "assessmentReuseAuthorized": False}


def catalog(timelines, registry, snapshots):
    """Deduplicate canonical candidates without selecting a legal winner.

    Return detached, content-addressed payloads. Competing candidates for the
    same exact scope are preserved rather than silently merged or superseded.
    """
    import copy

    by_id, by_scope = {}, {}
    for item in timelines:
        canonical = normalize(item, registry, snapshots)
        ident = "pt-" + queue.sha(canonical)
        by_id[ident] = copy.deepcopy(canonical)
        scope_id = queue.sha(canonical["scope"])
        by_scope.setdefault(scope_id, set()).add(ident)
    payload = {"schemaVersion": VERSION,
               "timelines": {k: by_id[k] for k in sorted(by_id)},
               "scopes": {k: sorted(v) for k, v in sorted(by_scope.items())},
               "competingScopes": sorted(k for k, v in by_scope.items() if len(v) > 1)}
    return {**payload, "catalogSha256": queue.sha(payload)}


def review_attachment(manifest, timelines, registry, raw_passages):
    """Attach reusable candidates to an existing temporal.define manifest.

    The caller supplies raw index rows keyed by passage ID, with source
    metadata restored separately from the checked-out registry. The original
    manifest hashes raw rows; candidate references hash restored rows.
    Neither hash is a review signature or an authorization to reuse.
    """
    require(isinstance(manifest, dict), "invalid manifest")
    payload = {k: v for k, v in manifest.items() if k != "manifestSha256"}
    require(manifest.get("manifestSha256") == queue.sha(payload)
            and manifest.get("purpose") == "EVIDENCE_LEADS_ONLY"
            and manifest.get("semanticApproval") is False,
            "invalid temporal review manifest")
    require(manifest["sourcesDigest"] == queue.sha(sorted([k, v["sha256"]] for k, v in registry.items())),
            "review manifest source registry changed")
    snapshots = {}
    for pid, row in raw_passages.items():
        # Input is (source shard ID, original unmodified indexed row).
        sid, raw = row
        source = registry.get(sid, {})
        require(raw.get("id") == pid and raw.get("source", sid) == sid,
                "passage source/identity mismatch")
        restored = {"source": sid, "sourceSha256": source.get("sha256"),
                    "authority": source.get("authority"), "status": source.get("status"), **raw}
        snapshots[pid] = restored
    inventory = catalog(timelines, registry, snapshots)
    by_passage = {}
    for ident, timeline in inventory["timelines"].items():
        scope = timeline["scope"]
        # Never attach instrument-wide dates as provision evidence.
        if scope["level"] != "INSTRUMENT":
            by_passage.setdefault(scope["target"]["passageId"], []).append(ident)
    assessments = []
    seen = set()
    for assessment in sorted(manifest["assessments"], key=lambda a: a["assessmentId"]):
        aid = assessment["assessmentId"]
        require(aid not in seen and sha(assessment["assessmentSha256"]),
                "duplicate or invalid assessment binding")
        seen.add(aid)
        pid = assessment["propositionId"]
        expected = {**assessment["dependencyDigests"], pid: assessment["propositionDigest"]}
        require(pid not in assessment["dependencyDigests"]
                and set(assessment["records"]) == set(expected), "record coverage mismatch")
        records = []
        for record_id, record in sorted(assessment["records"].items()):
            require(record["digest"] == expected[record_id], "record digest mismatch")
            leads, blockers = set(), set()
            if not record["recordPresent"] or not sha(record["digest"]):
                blockers.add("RECORD_MISSING_OR_UNBOUND")
            for evidence in record["evidence"]:
                passage_id = evidence.get("passageId")
                sid = evidence.get("sourceId")
                row = snapshots.get(passage_id, {})
                raw = raw_passages.get(passage_id)
                declared = manifest["passages"].get(passage_id) or {}
                if not raw or not declared or raw[0] != sid:
                    blockers.add("PASSAGE_MISSING")
                    continue
                source = registry.get(sid, {})
                if not (declared.get("metadataConsistent") is True
                        and declared.get("authoritativeVerifiedCandidate") is True
                        and declared.get("indexedRowSha256") == queue.sha(raw[1])
                        and declared.get("sourceId") == sid
                        and declared.get("passageId") == passage_id
                        and source.get("status") == "VERIFIED"
                        and source.get("authority") in AUTHORITIES
                        and manifest["sources"].get(sid) == source
                        and assessment["sourceDigests"].get(sid) == source.get("sha256")
                        and all(evidence.get(k) == declared.get(k) for k in
                                ("sourceId", "sourceSha256", "versionId"))
                        and row.get("sourceSha256") == source.get("sha256")
                        and row.get("authority") == source.get("authority")
                        and row.get("status") == source.get("status")
                        and row.get("versionId") == declared.get("versionId")):
                    blockers.add("PASSAGE_BINDING_UNVERIFIED")
                    continue
                ids = by_passage.get(passage_id, [])
                if not ids:
                    blockers.add("NO_EXACT_PROVISION_TIMELINE_CANDIDATE")
                for ident in ids:
                    leads.add(ident)
                    scope = inventory["timelines"][ident]["scope"]
                    if queue.sha(scope) in inventory["competingScopes"]:
                        blockers.add("COMPETING_TIMELINE_CANDIDATES")
                    if scope["level"] == "ACTOR":
                        blockers.add("ACTOR_SCOPE_EQUIVALENCE_UNVERIFIED")
            if not record["evidence"]:
                blockers.add("NO_RECORDED_EVIDENCE")
            records.append({"propositionId": record_id, "digest": record["digest"],
                            "timelineIds": sorted(leads), "blockers": sorted(blockers),
                            "applicability": "UNKNOWN"})
        assessments.append({"assessmentId": aid, "assessmentSha256": assessment["assessmentSha256"],
                            "records": records, "preparationBlockers": assessment["preparationBlockers"],
                            "assessmentReuseAuthorized": False})
    attachment = {"schemaVersion": VERSION, "purpose": "TIMELINE_REVIEW_LEADS_ONLY",
                  "manifestSha256": manifest["manifestSha256"], "packageId": manifest["packageId"],
                  "baseCommit": manifest["baseCommit"], "requestedAsOf": manifest["requestedAsOf"],
                  "catalogSha256": inventory["catalogSha256"], "assessments": assessments,
                  "semanticApproval": False, "assessmentReuseAuthorized": False}
    return {**attachment, "attachmentSha256": queue.sha(attachment)}
