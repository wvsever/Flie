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
