"""LR7-B: independent, append-only assessments and diagnostic projections.

No model calls, proposition mutations, review-result changes or readiness promotion.
Schema and the primary-finding mapping are versioned independently of the review protocol.
"""
import collections
import datetime
import json
import os
import pathlib
import re

from . import claims, finding_ledger, graph, policy, protocol, queue, rejection_inventory, results, source_blockers, source_recheck, temporal_attestation, temporal_restoration

REVIEW = "docs/legal-knowledge/review"
ASSESSMENTS = REVIEW + "/assessments"
SCHEMA = REVIEW + "/quality-assessment.schema.json"
REGISTRY = REVIEW + "/quality-domains.json"
VERSION = "1.0.0"
DIMENSIONS = {"correctness":["CORRECT","INCORRECT","PARTIALLY_CORRECT","UNVERIFIED","DISPUTED"],"contextCompleteness":["COMPLETE","PARTIAL","MISSING","UNKNOWN"],"evidenceCompleteness":["COMPLETE","PARTIAL","MISSING","CONTRADICTORY","UNKNOWN"],"legalForce":["IN_FORCE","FUTURE","REPEALED","EXPIRED","ANNULLED","UNKNOWN"],"applicability":["VERIFIED","PARTIAL","UNKNOWN","NOT_APPLICABLE"],"atomicity":["ATOMIC","COMPOUND","UNKNOWN"],"uniqueness":["UNIQUE","DUPLICATE","OVERLAPPING","UNKNOWN"],"logicalCompleteness":["COMPLETE","PARTIAL","AMBIGUOUS","UNKNOWN"]}
RELEVANCE = ["DIRECT","CONDITIONAL","INDIRECT","CONTEXTUAL","IRRELEVANT","UNKNOWN"]
SUBCODES = {"MISSING_SOURCE":["EVIDENCE"],"INSUFFICIENT_EVIDENCE":["EVIDENCE"],"EXTRACTION_ERROR":["EVIDENCE"],"MISSING_CONTEXT":["COVERAGE"],"MISSING_DEFINITION":["COVERAGE"],"MISSING_EXCEPTION":["EXCEPTIONS"],"MISSING_CONDITION":["CONDITIONS"],"INCORRECT_INTERPRETATION":["MODALITY"],"OUTDATED_LEGISLATION":["CURRENCY"],"INCORRECT_LEGAL_FORCE":["CURRENCY"],"INCORRECT_ACTOR":["ACTOR"],"INCORRECT_SCOPE":["SCOPE"],"INCORRECT_QUANTITY":["QUANTITY"],"INCORRECT_TIMING":["TIME"],"AMBIGUOUS_LOGIC":["LOGIC"],"AUTHORITY_MISMATCH":["AUTHORITY"],"NON_ATOMIC":["ATOMICITY"],"DUPLICATE":["GRAPH"],"MISSING_DEPENDENCY":["GRAPH"],"OUTSIDE_PRODUCT_SCOPE":["RELEVANCE"],"CONTRADICTORY_SOURCES":["EVIDENCE","AUTHORITY"]}
SUBCODES.update(source_blockers.SEMANTIC_SUBCODES)
UNKNOWN = {k: "UNVERIFIED" if k == "correctness" else "UNKNOWN" for k in DIMENSIONS}
UNQUALIFIED = {"CORRECT", "COMPLETE", "IN_FORCE", "VERIFIED", "ATOMIC", "UNIQUE"}
CONTEXT_DEFECTS = {"COVERAGE", "EXCEPTIONS", "CONDITIONS"}
CORRECTNESS_DEFECTS = CONTEXT_DEFECTS | {"MODALITY", "ACTOR", "SCOPE", "QUANTITY", "TIME", "LOGIC", "AUTHORITY"}


def require(condition, message):
    if not condition:
        raise ValueError(message)


def day(value):
    require(isinstance(value, str) and re.fullmatch(r"\d{4}-\d{2}-\d{2}", value), "invalid ISO date")
    return datetime.date.fromisoformat(value)


def validate_schema(value, spec, where="$"):
    """Dependency-free validation of the deliberately small, closed v1 JSON Schema vocabulary."""
    if "const" in spec:
        require(value == spec["const"], f"{where}: unsupported value/version")
    if "enum" in spec:
        require(value in spec["enum"], f"{where}: invalid enum")
    kind = spec.get("type")
    types = kind if isinstance(kind, list) else [kind]
    if kind:
        require(any((t == "object" and isinstance(value, dict)) or
                    (t == "array" and isinstance(value, list)) or
                    (t == "string" and isinstance(value, str)) or
                    (t == "null" and value is None) for t in types), f"{where}: invalid type")
    if isinstance(value, str):
        require(len(value.strip()) >= spec.get("minLength", 0), f"{where}: empty string")
        if "pattern" in spec:
            require(re.fullmatch(spec["pattern"], value), f"{where}: invalid format")
        if spec.get("format") == "date":
            day(value)
    if isinstance(value, list):
        require(len(value) >= spec.get("minItems", 0), f"{where}: too few items")
        if spec.get("uniqueItems"):
            require(len({rejection_inventory.stable(v) for v in value}) == len(value), f"{where}: duplicate items")
        for i, item in enumerate(value):
            validate_schema(item, spec.get("items", {}), f"{where}/{i}")
    if isinstance(value, dict):
        props = spec.get("properties", {})
        require(set(spec.get("required", [])) <= value.keys(), f"{where}: missing required keys")
        for key, item in value.items():
            child = props.get(key, spec.get("additionalProperties", {}))
            require(child is not False, f"{where}/{key}: unexpected field")
            validate_schema(item, child if isinstance(child, dict) else {}, f"{where}/{key}")
    return value


def load_contract(root):
    root = pathlib.Path(root)
    schema = json.loads((root / SCHEMA).read_bytes())
    registry = json.loads((root / REGISTRY).read_bytes())
    require(registry["schemaVersion"] == VERSION and registry["geographicalScope"] == "BE", "unsupported domain registry")
    domains = registry["domains"]
    require(domains.get("construction") == "CURRENT" and
            all(v == "CANDIDATE" for k, v in domains.items() if k != "construction"),
            "only construction is a committed domain")
    return schema, domains


class PassageIndex(dict):
    """Source lookup with separately recorded contradictory shard metadata."""
    def __init__(self):
        super().__init__()
        self.binding_defects = {}


def index_passages(root, snapshot_bindings=None):
    """Keep the existing source lookup and exact rows for requested epoch evidence."""
    out = PassageIndex()
    registry = queue.read_sources(root)
    generated = pathlib.Path(root) / "docs/legal-knowledge/generated"
    sources = {}
    if snapshot_bindings:
        # ADR 0057: per-source rows omit source, sourceSha256, authority and status;
        # readers restore them from sources.jsonl (the file name gives the source).
        for line in (generated / "sources.jsonl").read_text(encoding="utf-8").splitlines():
            if line.strip():
                src = json.loads(line)
                sources[src["id"]] = src
    for path in sorted((generated / "passages").glob("*.jsonl")):
        for line in path.read_text(encoding="utf-8").splitlines():
            if line.strip():
                row = json.loads(line)
                pid = row["id"]
                require(pid not in out or out[pid] == path.stem, f"ambiguous passage {pid}")
                out[pid] = path.stem
                registered_digest = registry.get(path.stem, {}).get("sha256")
                if (row.get("source", path.stem) != path.stem or
                        (registered_digest and row.get("sourceSha256", registered_digest) != registered_digest)):
                    out.binding_defects[pid] = {
                        "code": "PASSAGE_SOURCE_BINDING_CHANGED", "passageId": pid,
                        "sourceId": path.stem, "actualSourceId": row.get("source", path.stem),
                        "expectedDigest": registered_digest,
                        "actualDigest": row.get("sourceSha256", registered_digest)}
                if snapshot_bindings is not None and pid in snapshot_bindings:
                    require(row.get("source", path.stem) == path.stem, f"passage source mismatch {pid}")
                    src = sources.get(path.stem)
                    require(src is not None, f"passage source not registered {pid}")
                    # Restore omitted shard metadata, but never mask a conflicting
                    # explicit value in the indexed row.
                    row = {"source": path.stem, "sourceSha256": src.get("sha256"),
                           "authority": src.get("authority"), "status": src.get("status"), **row}
                    prior = snapshot_bindings[pid]
                    require(prior is None or prior == row, f"ambiguous snapshot binding {pid}")
                    snapshot_bindings[pid] = row
    return out


def dependency_incoming(raw):
    """Reverse dependency edges for one immutable proposition snapshot."""
    incoming = collections.defaultdict(set)
    for ident, p in raw.items():
        for edge in p.get("relationships", []):
            if edge["type"] in ("EXCEPTION_TO", "DEFINES", "AMENDS", "IMPLEMENTS"):
                incoming[edge["target"]].add(ident)
    return incoming


def dependencies(raw, digests, pid, extra=(), *, incoming=None):
    """Conservative transitive graph binding, including incoming exceptions/definitions.
    Missing targets carry null. No inference of legal applicability from graph edges.
    Callers may reuse the reverse index only for the exact same raw snapshot.
    """
    if incoming is None:
        incoming = dependency_incoming(raw)
    seen, todo = {pid}, list(extra) + [pid]
    found = set(extra) - {pid}
    while todo:
        ident = todo.pop()
        targets = {e["target"] for e in raw.get(ident, {}).get("relationships", []) if e["type"] in graph.DEPENDENCY}
        targets.update(incoming.get(ident, ()))
        for target in targets - seen:
            seen.add(target)
            found.add(target)
            todo.append(target)
    return {i: digests.get(i) for i in sorted(found - {pid})}


def source_binding(raw, registry, ids, result, passage_ids, passages):
    expected = collections.defaultdict(set)
    for pid in ids:
        for e in raw.get(pid, {}).get("evidence", []):
            expected[e["sourceId"]].add(e["sourceSha256"])
    for s in result.get("sourceSnapshot", []):
        expected[s["sourceId"]].add(s["sourceSha256"])
    for p in passage_ids:
        require(p in passages, f"unknown passage {p}")
        expected[passages[p]]  # source of the reviewed passage, even if not in proposition evidence
    out = {}
    for sid, hashes in expected.items():
        current = registry.get(sid, {}).get("sha256")
        out[sid] = current if current and protocol.SHA.fullmatch(current) and hashes == {current} else None
    return out


def assessment_id(a):
    return "qa-" + queue.sha(a)


def check_validity(value, p, as_of):
    """Use existing evidence-backed dates where available; do not infer force from publisher dates."""
    validity = p.get("legalValidity", {})
    def known(key):
        d = validity.get(key, {})
        return day(d["value"]) if d.get("status") == "KNOWN" and d.get("evidenceIds") else None
    start, repeal, end = known("entryIntoForce"), known("repeal"), known("applicationUntil")
    # applicationUntil is exclusive, but applicationFrom is not the same as entry into force.
    if value == "IN_FORCE":
        require(not (start and as_of < start or repeal and as_of >= repeal or end and as_of >= end),
                "IN_FORCE contradicts evidence-backed legalValidity dates")
    if value == "FUTURE" and start:
        require(as_of < start, "FUTURE contradicts entryIntoForce")
    if value == "REPEALED" and repeal:
        require(as_of >= repeal, "REPEALED contradicts repeal date")
    if value == "EXPIRED" and end:
        require(as_of >= end, "EXPIRED contradicts applicationUntil")


TEMPORAL_KEYS = ("entryIntoForce", "applicationFrom", "applicationUntil", "repeal")


# Each epoch applies to the whole proposition, with source/version/passage evidence.
INTERVAL_AUTHORITIES = {"LEGISLATION", "CAO", "CASE_LAW"}


def exact_temporal_evidence(e, registry, snapshot_passages):
    """Match immutable indexed evidence; source metadata alone is not legal coverage."""
    source = (registry or {}).get(e.get("sourceId"), {})
    row = (snapshot_passages or {}).get(e.get("passageId")) or {}
    digest = e.get("sourceSha256")
    return (isinstance(e.get("versionId"), str)
            and row.get("versionId") == e["versionId"]
            and bool(e.get("passageId")) and row.get("id") == e["passageId"]
            and row.get("source") == e.get("sourceId")
            and isinstance(digest, str) and bool(protocol.SHA.fullmatch(digest))
            and row.get("sourceSha256") == digest == source.get("sha256")
            and row.get("authority") == source.get("authority")
            and source.get("authority") in INTERVAL_AUTHORITIES
            and row.get("status") == source.get("status") == "VERIFIED")


def compile_intervals(record, registry, snapshot_passages=None):
    evidence = {e["id"]: e for e in record.get("evidence", [])}
    compiled = []
    for interval in (record.get("legalValidity") or {}).get("intervals", []):
        start = day(interval["from"])
        end = day(interval["until"]) if interval["until"] is not None else datetime.date.max
        refs = interval["evidenceIds"]
        bindings = []
        supported = bool(refs) and start < end
        for ref in refs:
            e = evidence.get(ref, {})
            indexed_bound = exact_temporal_evidence(e, registry, snapshot_passages)
            if not indexed_bound:
                supported = False
            binding = {k: e.get(k) for k in ("id", "sourceId", "sourceSha256", "passageId", "versionId")}
            if indexed_bound:
                binding["bindingKind"] = ("INDEXED_ARCHIVE_SNAPSHOT" if e["versionId"] == ""
                                          else "INDEXED_PUBLISHER_VERSION")
            bindings.append(binding)
        compiled.append((start, end, interval, supported, bindings))
    return compiled


def interval_projection(compiled, applicable, evaluated):
    """Reuse only within a single uncontested, evidenced half-open epoch."""
    first, last = min(applicable, evaluated), max(applicable, evaluated)
    intersecting = [x for x in compiled if x[0] <= last and first < x[1]]
    active = [x for x in intersecting if x[0] <= evaluated < x[1]]
    overlapping = any(max(a[0], b[0], first) <= last and
                      max(a[0], b[0], first) < min(a[1], b[1])
                      for i, a in enumerate(intersecting) for b in intersecting[i+1:])
    reasons = set()
    if overlapping:
        reasons.add("TEMPORAL_SOURCE_CONFLICT")
    if len(active) != 1:
        reasons.add("TEMPORAL_COVERAGE_UNKNOWN")
    if len(intersecting) != 1 or not active or not (active[0][0] <= first and last < active[0][1]):
        if first != last:
            reasons.add("LEGAL_TRANSITION_CROSSED")
    if any(not x[3] for x in intersecting):
        reasons.add("TEMPORAL_EVIDENCE_UNVERIFIED")
    if any(x[2].get("condition") or x[2]["legalForce"] in ("UNKNOWN", "SUSPENDED")
           or x[2]["application"] == "UNKNOWN" for x in intersecting):
        reasons.add("TEMPORAL_COVERAGE_UNKNOWN")
    if any(x[2]["application"] == "APPLICABLE" and x[2]["legalForce"] != "IN_FORCE"
           for x in intersecting):
        reasons.add("TEMPORAL_SOURCE_CONFLICT")
    selected = None
    if len(active) == 1 and not reasons:
        x = active[0]
        selected = {**x[2], "sourceEvidence": x[4]}
    return selected, reasons


def temporal_validity(assessment, result, raw, as_of, registry=None, interval_cache=None, snapshot_passages=None):
    """Project immutable attestations against the checked-out legal timeline.

    Legacy assessments have no independent prospective validity attestation.
    Reuse across dates only when every bound record has an explicit supported
    interval, no ambiguous transition, and no crossed legal boundary.
    Unknown dates are not interpreted as an indefinite validity period.
    """
    evaluated = day(as_of)
    applicable = day(assessment["asOf"])
    completed = protocol._instant(result["completedAt"]).date()
    reasons, boundaries, verified, intervals = set(), [], {}, {}
    bound_records = {assessment["propositionId"], *assessment["dependencyDigests"]}
    future_boundaries = set()
    record_blockers = {}
    if evaluated < applicable:
        reasons.add("AFTER_PROJECTION_DATE")
    if evaluated < completed:
        reasons.add("REVIEW_AFTER_PROJECTION_DATE")
    for pid in sorted(bound_records):
        record_reasons, gaps = set(), set()
        record = raw.get(pid, {})
        lv = record.get("legalValidity") or {}
        verification = lv.get("verifiedOn")
        verified[pid] = verification
        evidence = {e["id"]: e for e in record.get("evidence", [])}
        known = {}
        exact_required = evaluated > applicable or "intervals" in lv
        for key in TEMPORAL_KEYS:
            field = lv.get(key) or {}
            refs = set(field.get("evidenceIds", []))
            if field.get("status") == "KNOWN" and refs and refs <= evidence.keys():
                if exact_required and not all(exact_temporal_evidence(evidence[ref], registry, snapshot_passages)
                                              for ref in refs):
                    record_reasons.add("TEMPORAL_EVIDENCE_UNVERIFIED")
                    gaps.add(key + ":indexedEvidence")
                when = day(field["value"])
                known[key] = when
                boundaries.append({"propositionId": pid, "kind": key, "date": when.isoformat()})
                if when > applicable:
                    future_boundaries.add(when)
                if applicable < when <= evaluated:
                    record_reasons.add("LEGAL_TRANSITION_CROSSED")
            elif field.get("status") == "KNOWN" and exact_required:
                record_reasons.add("TEMPORAL_EVIDENCE_UNVERIFIED")
                gaps.add(key + ":evidenceIds")
            elif field.get("status") == "OPEN_ENDED" and refs and exact_required:
                if not refs <= evidence.keys() or not all(
                        exact_temporal_evidence(evidence[ref], registry, snapshot_passages) for ref in refs):
                    record_reasons.add("TEMPORAL_EVIDENCE_UNVERIFIED")
                    gaps.add(key + ":indexedEvidence")
        if "intervals" in lv:
            if interval_cache is not None:
                if pid not in interval_cache:
                    interval_cache[pid] = compile_intervals(record, registry, snapshot_passages)
                compiled = interval_cache[pid]
            else:
                compiled = compile_intervals(record, registry, snapshot_passages)
            selected, interval_reasons = interval_projection(compiled, applicable, evaluated)
            record_reasons.update(interval_reasons)
            if interval_reasons:
                gaps.add("intervals")
            intervals[pid] = selected
            for start, end, interval, supported, _ in compiled:
                # A future competing epoch must terminate the reuse window
                # even if its own evidence cannot yet be verified.
                if start > applicable:
                    future_boundaries.add(start)
                if interval["until"] is not None and end > applicable:
                    future_boundaries.add(end)
                if supported:
                    boundaries.append({"propositionId": pid, "kind": interval["boundaryKind"], "date": start.isoformat()})
                    if interval["until"] is not None:
                        boundaries.append({"propositionId": pid, "kind": "INTERVAL_END", "date": end.isoformat()})
            if not verification or day(verification) > completed:
                record_reasons.add("TEMPORAL_VERIFICATION_UNKNOWN")
                gaps.add("verifiedOn")
            if selected:
                force = selected["legalForce"]
                if (force == "IN_FORCE" and
                        (("entryIntoForce" in known and evaluated < known["entryIntoForce"]) or
                         ("repeal" in known and evaluated >= known["repeal"]))):
                    record_reasons.add("TEMPORAL_SOURCE_CONFLICT")
                if selected["application"] == "APPLICABLE" and (
                        ("applicationFrom" in known and evaluated < known["applicationFrom"]) or
                        ("applicationUntil" in known and evaluated >= known["applicationUntil"])):
                    record_reasons.add("TEMPORAL_SOURCE_CONFLICT")
                if pid == assessment["propositionId"]:
                    asserted = assessment.get("dimensions", {}).get("legalForce", {}).get("value")
                    if asserted not in (None, "UNKNOWN", force):
                        record_reasons.add("TEMPORAL_SOURCE_CONFLICT")
            if lv.get("transitional"):
                record_reasons.add("TRANSITIONAL_PROVISIONS_REQUIRE_REASSESSMENT")
                gaps.add("transitional")
            if record_reasons:
                record_blockers[pid] = {"reasons": sorted(record_reasons), "fields": sorted(gaps)}
            reasons.update(record_reasons)
            continue
        if evaluated <= applicable:
            reasons.update(record_reasons)
            if record_reasons:
                record_blockers[pid] = {"reasons": sorted(record_reasons), "fields": sorted(gaps)}
            continue
        if not verification or day(verification) > completed:
            record_reasons.add("TEMPORAL_VERIFICATION_UNKNOWN")
            gaps.add("verifiedOn")
        # A known application start and explicit end/repeal coverage are
        # required; an omitted date is not equivalent to OPEN_ENDED.
        if not ("applicationFrom" in known or "entryIntoForce" in known):
            record_reasons.add("TEMPORAL_COVERAGE_UNKNOWN")
            gaps.add("applicationFromOrEntryIntoForce")
        for key in ("applicationUntil", "repeal"):
            if key not in known and (lv.get(key) or {}).get("status") != "OPEN_ENDED":
                record_reasons.add("TEMPORAL_COVERAGE_UNKNOWN")
                gaps.add(key)
        for key in TEMPORAL_KEYS:
            if (lv.get(key) or {}).get("status") == "UNKNOWN":
                record_reasons.add("TEMPORAL_COVERAGE_UNKNOWN")
                gaps.add(key)
        # Transitional clauses are structured text, not machine-verified dates.
        if lv.get("transitional"):
            record_reasons.add("TRANSITIONAL_PROVISIONS_REQUIRE_REASSESSMENT")
            gaps.add("transitional")
        if record_reasons:
            record_blockers[pid] = {"reasons": sorted(record_reasons), "fields": sorted(gaps)}
        reasons.update(record_reasons)
    # The window is a derived projection of persistent, independently
    # reviewed proposition epochs, not a new attestation or a cache key.
    # No window is advertised for legacy, incomplete or disputed coverage.
    reuse_window = None
    if not reasons and set(intervals) == bound_records and all(intervals.values()):
        end = min(future_boundaries) if future_boundaries else None
        start = max(applicable, completed)
        if end is None or start < end:
            reuse_window = {"from": start.isoformat(), "until": end.isoformat() if end else None}
    return {"legalApplicabilityDate": assessment["asOf"],
            "evidenceBoundReuseInterval": reuse_window,
            "reviewCompletedOn": completed.isoformat(),
            "sourceVerificationDate": None,
            "legalValidityVerifiedOnByProposition": verified,
            "verifiedIntervalsByProposition": intervals,
            "temporalBlockersByProposition": record_blockers,
            "evaluatedAsOf": as_of,
            "status": "REASSESS" if reasons else "VALID",
            "reasons": sorted(reasons),
            "boundaries": sorted(boundaries, key=lambda b: (b["date"], b["propositionId"], b["kind"]))}


def assessment_current(entry, as_of):
    """Shared consumer contract; legacy reports cannot authorize cross-date reuse."""
    a = entry.get("assessment", entry)
    temporal = entry.get("temporalValidity")
    if entry["staleReasons"]:
        return False
    if temporal is not None:
        return temporal["status"] == "VALID" and temporal["evaluatedAsOf"] == as_of
    return a["asOf"] == as_of


def bound_record_blocker_counts(entries):
    """Count unique blocked bound records, not repeated assessment publications."""
    reasons, fields, records = set(), set(), set()
    for entry in entries:
        for pid, blocker in entry["temporalValidity"]["temporalBlockersByProposition"].items():
            records.add(pid)
            reasons.update((pid, reason) for reason in blocker["reasons"])
            fields.update((pid, field) for field in blocker["fields"])
    return {"temporalBlockedBoundRecords": len(records),
            "temporalBoundRecordReasonCounts": dict(sorted(collections.Counter(
                reason for _, reason in reasons).items())),
            "temporalBoundRecordFieldCounts": dict(sorted(collections.Counter(
                field for _, field in fields).items()))}


LIFECYCLE_STAGES = ("CLASSIFICATION", "REASSESSMENT", "INDEPENDENT_ACCEPTANCE")


def lifecycle_coverage(assessments, as_of, required, conflicts=()):
    """Track review purpose without changing quality gates or inferring session intent."""
    by_result = collections.defaultdict(set)
    for a in assessments:
        if a.get("lifecycleStage") in LIFECYCLE_STAGES:
            by_result[a["resultReference"]].add(a["lifecycleStage"])
    ambiguous = {ref for ref, stages in by_result.items() if len(stages) > 1}
    out = {"legacyAssessmentIds": sorted(a["id"] for a in assessments if not a.get("lifecycleStage")),
           "ambiguousResultReferences": sorted(ambiguous), "stages": {}}
    for stage in LIFECYCLE_STAGES:
        history = [a for a in assessments if a.get("lifecycleStage") == stage]
        current = [a for a in history if a["resultReference"] not in ambiguous and assessment_current(a, as_of)]
        dimensions = {d for a in current for d in a.get("assessedDimensions", [])}
        missing = sorted(set(required) - dimensions)
        result_coverage = {}
        for ref in sorted({a["resultReference"] for a in current}):
            linked = [a for a in current if a["resultReference"] == ref]
            assessed = {d for a in linked for d in a.get("assessedDimensions", [])}
            # Unknown or missing evidence in any same-result sidecar cannot be
            # hidden by another sidecar. Older reports without these fields
            # conservatively provide no qualified dimension coverage.
            qualified = {d for a in linked for d in a.get("qualifiedDimensions", [])}
            unqualified = {d for a in linked for d in a.get("assessedDimensions", [])
                           if d not in a.get("qualifiedDimensions", [])}
            result_coverage[ref] = {
                "assessedDimensions": sorted(assessed),
                "qualifiedDimensions": sorted(qualified - unqualified),
            }
        out["stages"][stage] = {
            "historicalAssessmentIds": sorted({a["id"] for a in history}),
            "currentAssessmentIds": sorted({a["id"] for a in current}),
            "currentResultReferences": sorted({a["resultReference"] for a in current}),
            "missingDimensions": missing,
            "currentResultDimensionCoverage": result_coverage,
            "currentFullyAccounted": bool(current) and not missing and not conflicts,
        }
    return out


def lifecycle_summary(rows):
    return {stage: {
        "historicalPropositions": sum(bool(r["reviewLifecycle"]["stages"][stage]["historicalAssessmentIds"]) for r in rows),
        "currentPropositions": sum(bool(r["reviewLifecycle"]["stages"][stage]["currentAssessmentIds"]) for r in rows),
        "currentFullyAccounted": sum(r["reviewLifecycle"]["stages"][stage]["currentFullyAccounted"] for r in rows),
    } for stage in LIFECYCLE_STAGES}


def qualified_dimensions(assessment):
    """Known explicit values with no declared dimension-specific evidence gaps.

    This is accounting, not an independent legal conclusion or readiness gate.
    """
    dimensions = {**assessment["dimensions"],
                  **{"productRelevance/" + d: v for d, v in assessment["productRelevance"].items()}}
    return sorted(k for k, v in dimensions.items()
                  if v["value"] not in ("UNKNOWN", "UNVERIFIED", "MISSING", "DISPUTED")
                  and v["evidenceRefs"] and not v["missingSources"])


def lifecycle_markdown(summary):
    lines = ["", "## Explicit review lifecycle (not legal acceptance)", "",
             "| Stage | Historical propositions | Current propositions | Fully accounted current dimensions |",
             "|---|---:|---:|---:|"]
    for stage, counts in sorted(summary.get("reviewLifecycle", {}).items()):
        lines.append(f"| {stage} | {counts['historicalPropositions']} | "
                     f"{counts['currentPropositions']} | {counts['currentFullyAccounted']} |")
    lines += ["", f"Propositions with untagged historical assessments: {summary.get('legacyAssessmentPropositions', 0)}.",
              f"Propositions with conflicting stage tags: {summary.get('ambiguousLifecyclePropositions', 0)}.",
              "Explicit UNKNOWN values count as accounted, not as qualified or legally verified."]
    return lines


def validate_assessment(a, schema, domains, raw, digests, registry, indexed_results, policies, passages,
                        writers=None, *, incoming=None, blocker_details=None):
    """Return freshness reasons. Invalid records raise; stale history remains readable.
    A linked result establishes provenance, not truth. Positive dimensions need their own evidence and scope.
    """
    validate_schema(a, schema)
    pid, digest = a["propositionId"], a["propositionDigest"]
    require(pid in raw, "unknown proposition")
    require(a["digestVersion"] == protocol.DIGEST_VERSION, "unsupported digest version")
    require(a["policyVersion"] in policies, "unknown policy")
    require(a["resultReference"] in indexed_results, "unknown or invalid result reference")
    result = indexed_results[a["resultReference"]]
    require(queue.sha(result) == a["resultSha256"], "result digest mismatch")
    actor = result["actor"]
    require(actor["role"] == "REVIEWER" and actor["sessionId"] == a["reviewerSession"] and
            result["phase"] != "IMPROVEMENT", "not the linked reviewer session")
    require(protocol.result_policy(result) == a["policyVersion"] and
            actor["family"] in policies[a["policyVersion"]]["qualifyingFamilies"], "result policy/reviewer mismatch")
    relevant = [i for i in result["items"] if i["propositionId"] == pid and i["inputSha256"] == digest]
    require(len(relevant) == 1, "result does not review this proposition digest")
    item = relevant[0]
    if a.get("lifecycleStage") == "INDEPENDENT_ACCEPTANCE":
        require(result["phase"] == "FINAL_REVIEW" and item["disposition"] == "PASS",
                "independent acceptance requires a final PASS")
        require(not item.get("unreadSources") and not any(
            f["severity"] in protocol.BLOCKING and f["resolution"] in ("OPEN", "BOUNDED")
            for f in item["findings"]), "independent acceptance requires a clean final review")
    require(actor["sessionId"] not in (writers if writers is not None else
                                       protocol.writers(indexed_results.values(), pid, digest)),
            "self-review cannot establish semantic assessment")
    require(day(a["asOf"]) <= protocol._instant(result["completedAt"]).date(), "assessment date after review")
    require(set(a["productRelevance"]) <= domains.keys(), "unregistered domain")
    require(a["dimensions"] or a["productRelevance"] or a["findingSubcodes"], "empty assessment")
    require(all(protocol.PROP_ID.fullmatch(k) for k in a["dependencyDigests"]), "bad dependency identifier")
    require(all(k.strip() for k in a["sourceDigests"]), "bad source identifier")
    findings = {f["id"]: f for f in item["findings"]}
    seen = set()
    for f in a["findingSubcodes"]:
        fid, subcode = f["findingId"], f["subcode"]
        require(fid in findings and findings[fid]["code"] in SUBCODES[subcode], "subcode/primary finding mismatch")
        require((fid, subcode) not in seen, "duplicate finding subcode")
        seen.add((fid, subcode))
        if subcode in source_blockers.SEMANTIC_SUBCODES:
            require(findings[fid].get("missingSource") or findings[fid].get("evidenceIds"),
                    "specific source finding requires a named source or evidence")
        if subcode == "CONTRADICTORY_SOURCES":
            require(item["disposition"] == "CONFLICT", "contradictory sources require CONFLICT disposition")
    open_codes = {f["code"] for f in findings.values() if f["severity"] in protocol.BLOCKING and
                  f["resolution"] in ("OPEN", "BOUNDED")}
    evidence_ids = {e["id"] for e in raw[pid].get("evidence", [])}
    passage_ids = {p["passageId"] for p in item["passages"] if p["outcome"] != "BLOCKED"}
    referenced_passages = finding_ledger.validate_resolution_links(a, result, item, indexed_results)
    fresh_prop = digests[pid] == digest
    for name, d in list(a["dimensions"].items()) + list(a["productRelevance"].items()):
        v, refs, missing = d["value"], set(d["evidenceRefs"]), d["missingSources"]
        require(refs or missing, f"{name}: name evidence or missing sources")
        require(v not in UNQUALIFIED or (refs and not missing), f"{name}: unqualified value with missing evidence")
        require(v in ("UNKNOWN", "UNVERIFIED", "MISSING") or refs, f"{name}: semantic value needs evidence")
        for e in refs:
            if e.startswith("p-"):
                require(e in passage_ids, f"{name}: passage not read by linked reviewer")
                referenced_passages.add(e)
            elif fresh_prop:
                require(e in evidence_ids, f"{name}: unknown evidence ID")
        if name == "correctness" and v == "CORRECT":
            require(not (open_codes & CORRECTNESS_DEFECTS), "correctness conflicts with unresolved material finding")
            require(item["disposition"] != "CONFLICT", "unresolved conflict cannot establish CORRECT")
            require(not item.get("unreadSources"), "unqualified correctness with unread sources")
            require(not (fresh_prop and raw[pid].get("unresolvedReferences")), "unqualified correctness with unresolved references")
        if name == "contextCompleteness" and v == "COMPLETE":
            require(not (open_codes & CONTEXT_DEFECTS) and not item.get("unreadSources") and
                    not (fresh_prop and raw[pid].get("unresolvedReferences")), "context incomplete")
        if name == "evidenceCompleteness" and v == "COMPLETE":
            require(not (open_codes & {"EVIDENCE", "AUTHORITY"}) and not item.get("unreadSources"), "evidence incomplete")
        if name == "logicalCompleteness" and v == "COMPLETE":
            require(not (open_codes & (CONTEXT_DEFECTS | {"LOGIC"})), "logic incomplete")
        if name == "applicability" and v != "UNKNOWN":
            require("scenario" in d and d["scenario"]["facts"], "applicability needs actor, jurisdiction and facts")
            require(d["scenario"]["jurisdiction"] != "UNKNOWN", "assessed applicability needs known Belgian jurisdiction")
            require(not (v == "VERIFIED" and open_codes & {"ACTOR", "SCOPE", "CONDITIONS", "EXCEPTIONS"}),
                    "applicability conflicts with unresolved material finding")
        if name == "atomicity" and v == "ATOMIC":
            require("ATOMICITY" not in open_codes, "atomicity conflicts with unresolved finding")
        if name == "legalForce" and fresh_prop:
            check_validity(v, raw[pid], day(a["asOf"]))
            require(not (v == "IN_FORCE" and "CURRENCY" in open_codes), "legal force conflicts with unresolved finding")
        if name == "uniqueness" and v in ("DUPLICATE", "OVERLAPPING"):
            require(d.get("canonicalId") and d["canonicalId"] != pid, "semantic duplicate needs distinct canonical ID")
        if name == "uniqueness" and v == "UNIQUE":
            require(not any(s == "DUPLICATE" and findings[f]["resolution"] in ("OPEN", "BOUNDED") for f,s in seen),
                    "uniqueness conflicts with unresolved duplicate")
        if name == "uniqueness" and v not in ("DUPLICATE", "OVERLAPPING"):
            require("canonicalId" not in d, "canonical ID only for duplicate/overlap")
    # Optional extension for targeted adversarial reviews. Legacy attestations
    # remain unchanged; this extension alone never grants acceptance.
    for name, check in a.get("adversarialReview", {}).items():
        outcome = check["outcome"]
        refs = set(check["evidenceRefs"])
        missing = check["missingSources"]
        linked = set(check["findingIds"])
        require(refs or missing, f"{name}: challenge must name evidence or missing sources")
        require(linked <= findings.keys(), f"{name}: unknown linked finding")
        require(outcome not in ("SURVIVED", "NOT_APPLICABLE") or (refs and not missing),
                f"{name}: resolved challenge requires evidence without missing sources")
        if outcome == "DISPROVED":
            require(any(findings[f]["resolution"] in ("OPEN", "BOUNDED") for f in linked),
                    f"{name}: disproved interpretation requires an unresolved linked finding")
        if outcome == "UNRESOLVED":
            require(missing or any(findings[f]["resolution"] in ("OPEN", "BOUNDED") for f in linked),
                    f"{name}: unresolved challenge needs a missing source or unresolved finding")
        if outcome in ("DISPROVED", "UNRESOLVED"):
            require(item["disposition"] != "PASS", f"{name}: unresolved challenge cannot support PASS")
            require(a["dimensions"].get("correctness", {}).get("value") != "CORRECT",
                    f"{name}: unresolved challenge cannot establish unqualified correctness")
            require(set(missing) <= set(item.get("unreadSources", [])),
                    f"{name}: challenge source gaps must be present in linked review unreadSources")
        for e in refs:
            if e.startswith("p-"):
                require(e in passage_ids, f"{name}: challenge passage not read by linked reviewer")
                referenced_passages.add(e)
            elif fresh_prop:
                require(e in evidence_ids, f"{name}: unknown challenge evidence ID")
    # Missing/changed dependency evidence is not a successful freshness check.
    stale = []
    if not fresh_prop:
        stale.append("PROPOSITION_DIGEST_CHANGED")
    if a["policyVersion"] != policy.current(policies)["policyVersion"]:
        stale.append("POLICY_CHANGED")
    extra = [a["dimensions"].get("uniqueness", {}).get("canonicalId")]
    expected = dependencies(raw, digests, pid, [x for x in extra if x] + list(item.get("dependencyDigests", {})),
                            incoming=incoming)
    if a["dependencyDigests"] != expected:
        stale.append("DEPENDENCY_DIGEST_CHANGED_OR_MISSING")
    if fresh_prop:
        direct = {e["target"] for e in raw[pid].get("relationships", []) if e["type"] in protocol.DEPENDENCY_TYPES}
        bound = item.get("dependencyDigests", {})
        if any(t not in bound or bound[t] != a["dependencyDigests"].get(t) for t in direct):
            stale.append("REVIEW_DEPENDENCY_BINDING_MISSING_OR_CHANGED")
    if any(a["dependencyDigests"].get(t) != h for t,h in item.get("dependencyDigests", {}).items()):
        stale.append("REVIEW_DEPENDENCY_BINDING_MISSING_OR_CHANGED")
    if any(v is None for v in expected.values()) or any(v is None for v in a["dependencyDigests"].values()):
        stale.append("DEPENDENCY_UNKNOWN")
    # A formerly read passage may disappear; keep the history, but fail freshness closed.
    if referenced_passages - passages.keys():
        stale.append("PASSAGE_MISSING")
    else:
        expected_sources = source_binding(raw, registry, {pid, *expected}, result, referenced_passages, passages)
        if a["sourceDigests"] != expected_sources:
            stale.append("SOURCE_DIGEST_CHANGED_OR_MISSING")
        if any(v is None for v in expected_sources.values()) or any(v is None for v in a["sourceDigests"].values()):
            stale.append("SOURCE_UNKNOWN")
    stale.extend(source_recheck.validate_links(a, result, item, indexed_results, passages, raw))
    passage_defects = getattr(passages, "binding_defects", {})
    if referenced_passages & passage_defects.keys():
        stale.append("PASSAGE_SOURCE_BINDING_CHANGED")
    reasons = sorted(set(stale))
    if blocker_details is not None:
        def add(code, **fields):
            blocker_details.append({"code": code, "propositionId": pid, **fields})

        if not fresh_prop:
            add("PROPOSITION_DIGEST_CHANGED", expectedDigest=digests[pid], actualDigest=digest)
        if "POLICY_CHANGED" in reasons:
            add("POLICY_CHANGED", expectedPolicy=policy.current(policies)["policyVersion"],
                actualPolicy=a["policyVersion"])
        actual_dependencies = a["dependencyDigests"]
        for target in sorted(set(expected) | set(actual_dependencies)):
            wanted, bound = expected.get(target), actual_dependencies.get(target)
            if target not in expected or target not in actual_dependencies or wanted != bound:
                add("DEPENDENCY_DIGEST_CHANGED_OR_MISSING", dependencyId=target,
                    expectedDigest=wanted, actualDigest=bound)
            if (target in expected and wanted is None) or (target in actual_dependencies and bound is None):
                add("DEPENDENCY_UNKNOWN", dependencyId=target)
        if "REVIEW_DEPENDENCY_BINDING_MISSING_OR_CHANGED" in reasons:
            review_bound = item.get("dependencyDigests", {})
            targets = set(review_bound)
            if fresh_prop:
                targets.update(e["target"] for e in raw[pid].get("relationships", [])
                               if e["type"] in protocol.DEPENDENCY_TYPES)
            for target in sorted(targets):
                if target not in review_bound or review_bound[target] != actual_dependencies.get(target):
                    add("REVIEW_DEPENDENCY_BINDING_MISSING_OR_CHANGED", dependencyId=target,
                        expectedDigest=actual_dependencies.get(target), actualDigest=review_bound.get(target))
        for passage_id in sorted(referenced_passages - passages.keys()):
            add("PASSAGE_MISSING", passageId=passage_id)
        for passage_id in sorted(referenced_passages & passage_defects.keys()):
            blocker_details.append({"propositionId": pid, **passage_defects[passage_id]})
        if not referenced_passages - passages.keys():
            actual_sources = a["sourceDigests"]
            for sid in sorted(set(expected_sources) | set(actual_sources)):
                wanted, bound = expected_sources.get(sid), actual_sources.get(sid)
                if sid not in expected_sources or sid not in actual_sources or wanted != bound:
                    add("SOURCE_DIGEST_CHANGED_OR_MISSING", sourceId=sid,
                        expectedDigest=wanted, actualDigest=bound, registryDigest=registry.get(sid, {}).get("sha256"))
                if (sid in expected_sources and wanted is None) or (sid in actual_sources and bound is None):
                    add("SOURCE_UNKNOWN", sourceId=sid, registryDigest=registry.get(sid, {}).get("sha256"))
        for code in sorted(set(reasons) - {b["code"] for b in blocker_details}):
            add(code)
    return reasons


def package_binding_blockers(root, members):
    """Advisory preflight, limited to package evidence and its source shards.

    Missing legal evidence is a reason to investigate a record, not a reason to
    prevent a reviewer from claiming it. Never grant validity from this check.
    """
    root = pathlib.Path(root)
    registry = queue.read_sources(root)
    evidence = []
    for member in sorted(members, key=lambda m: m["id"]):
        pid = member["id"]
        path = root / queue.PROP_DIR / f"{pid}.json"
        if path.is_file():
            for e in json.loads(path.read_bytes()).get("evidence", []):
                evidence.append((pid, e))
    wanted = collections.defaultdict(set)
    for _, e in evidence:
        if e.get("passageId"):
            wanted[e["sourceId"]].add(e["passageId"])
    rows = {}
    for sid, ids in sorted(wanted.items()):
        # Source IDs are used as shard names by the generator. Never follow
        # an unexpected path supplied by a malformed proposition.
        if pathlib.PurePath(sid).name != sid or sid in (".", ".."):
            continue
        path = root / "docs/legal-knowledge/generated/passages" / f"{sid}.jsonl"
        if path.is_file():
            with path.open(encoding="utf-8") as source:
                for line in source:
                    if line.strip():
                        row = json.loads(line)
                        if row["id"] in ids:
                            rows[(sid, row["id"])] = row
    blockers = []
    for pid, e in evidence:
        sid, passage_id = e["sourceId"], e.get("passageId")
        common = {"propositionId": pid, "evidenceId": e["id"], "sourceId": sid}
        src = registry.get(sid, {})
        digest = src.get("sha256")
        if not digest:
            blockers.append({"code": "SOURCE_NOT_REGISTERED", **common})
        elif digest != e["sourceSha256"]:
            blockers.append({"code": "SOURCE_DIGEST_CHANGED_OR_MISSING", **common,
                             "expectedDigest": digest, "actualDigest": e["sourceSha256"]})
        if passage_id:
            row = rows.get((sid, passage_id))
            if row is None:
                blockers.append({"code": "PASSAGE_MISSING_FROM_SOURCE", **common, "passageId": passage_id})
            elif row.get("source", sid) != sid or row.get("sourceSha256", digest) != digest:
                blockers.append({"code": "PASSAGE_SOURCE_BINDING_CHANGED", **common, "passageId": passage_id,
                                 "actualSourceId": row.get("source", sid),
                                 "actualDigest": row.get("sourceSha256", digest), "expectedDigest": digest})
            elif row.get("status", src.get("status")) not in (None, "VERIFIED"):
                blockers.append({"code": "PASSAGE_UNVERIFIED", **common, "passageId": passage_id})
    return blockers


def declared_result_blockers(result, raw, digests, registry, passages, *, partial=False):
    """Check asserted bindings, not the legal disposition or a reported source gap.

    The legacy result protocol did not require these passage bindings. Preserve
    historical compatibility while enforcing explicit snapshots in both versions.

    `partial` is for publishing an accepted ordinary review of which some records, or records they depend on, changed
    since. While it still holds a current item, its outdated items are not checked: the gate ignores them. A review
    without any current item keeps the complete check.
    """
    current = (protocol.current_items(result, digests)
               if partial and result["phase"] != "IMPROVEMENT" and result.get("reviewPurpose") != "ADVERSARIAL" else set())
    blockers = []
    snapshots = collections.defaultdict(set)
    for row in result.get("sourceSnapshot", []):
        snapshots[row["sourceId"]].add(row["sourceSha256"])
    for sid, hashes in sorted(snapshots.items()):
        current = registry.get(sid, {}).get("sha256")
        if not current or hashes != {current}:
            blockers.append({"code": "SOURCE_SNAPSHOT_DIGEST_CHANGED" if current else "SOURCE_NOT_REGISTERED",
                             "sourceId": sid, "expectedDigest": current, "actualDigests": sorted(hashes)})
    if result["protocolVersion"] == "1.0.0" or result["phase"] == "IMPROVEMENT":
        return blockers
    for item in result["items"]:
        pid = item["propositionId"]
        if current and pid not in current:
            continue
        bound = item.get("dependencyDigests", {})
        for target, digest in sorted(bound.items()):
            if digests.get(target) != digest and not current:  # a current objection outlives its dependencies
                blockers.append({"code": "REVIEW_DEPENDENCY_BINDING_MISSING_OR_CHANGED",
                                 "propositionId": pid, "dependencyId": target,
                                 "expectedDigest": digests.get(target), "actualDigest": digest})
        if item["disposition"] == "PASS":
            for target in sorted({e["target"] for e in raw.get(pid, {}).get("relationships", [])
                                  if e["type"] in protocol.DEPENDENCY_TYPES} - bound.keys()):
                blockers.append({"code": "REVIEW_DEPENDENCY_BINDING_MISSING_OR_CHANGED",
                                 "propositionId": pid, "dependencyId": target,
                                 "expectedDigest": digests.get(target), "actualDigest": None})
        evidence_sources = collections.defaultdict(set)
        for ident in {pid, *bound}:
            for e in raw.get(ident, {}).get("evidence", []):
                evidence_sources[e["sourceId"]].add(e["sourceSha256"])
        for passage_id in sorted({p["passageId"] for p in item["passages"] if p["outcome"] != "BLOCKED"}):
            sid = passages.get(passage_id)
            defect = getattr(passages, "binding_defects", {}).get(passage_id)
            if defect:
                blockers.append({"propositionId": pid, **defect})
            if sid is None:
                blockers.append({"code": "PASSAGE_MISSING", "propositionId": pid, "passageId": passage_id})
                continue
            current = registry.get(sid, {}).get("sha256")
            # A reviewer may explicitly read a newer source to document a
            # stale proposition. The result's asserted current snapshot then
            # binds that read; the assessment remains subject to stricter
            # proposition/dependency freshness checks.
            hashes = snapshots[sid] or evidence_sources[sid]
            if not current or hashes != {current}:
                code = ("SOURCE_NOT_REGISTERED" if not current else
                        "SOURCE_SNAPSHOT_MISSING" if not hashes else "SOURCE_DIGEST_CHANGED_OR_MISSING")
                blockers.append({"code": code, "propositionId": pid, "passageId": passage_id,
                                 "sourceId": sid, "expectedDigest": current, "actualDigests": sorted(hashes)})
    return blockers


def _needs_result_binding_check(path):
    try:
        result = json.loads(path.read_bytes())
        return (result.get("protocolVersion") != "1.0.0" or bool(result.get("sourceSnapshot")))
    except (OSError, ValueError, AttributeError):
        return True


def fresh_publication_blockers(root, paths, result_paths=()):
    """Check only newly published assessment sidecars, against one exact tree.

    Historical stale sidecars are deliberately not checked here. The normal
    projection still validates history and does not infer legal truth or temporal
    validity from a fresh structural binding.
    """
    paths = sorted(set(paths))
    result_paths = sorted(set(result_paths))
    if not paths and not result_paths:
        return []
    root = pathlib.Path(root)
    # Legacy results without an asserted snapshot introduce no new binding
    # requirement. Their protocol/filename checks remain in the existing guard.
    result_paths = [rel for rel in result_paths if _needs_result_binding_check(root / rel)]
    if not paths and not result_paths:
        return []
    snap = queue.snapshot(root)
    schema, domains = load_contract(root) if paths else (None, None)
    policies = policy.load(root / REVIEW / "policy") if paths else None
    passages = index_passages(root)
    raw = snap["raw"]
    digests = {pid: record["digest"] for pid, record in snap["records"].items()}
    indexed = {f"{queue.RESULTS}/{name}": result for name, result in snap["results"]}
    incoming = dependency_incoming(raw)
    writers_index = protocol.writer_index(indexed.values())
    # A review published with quality assessments stays all or nothing: those bind the same records.
    assessed = set()
    for rel in paths:
        try:
            assessed.add(json.loads((root / rel).read_bytes()).get("resultReference"))
        except (OSError, ValueError, AttributeError):
            continue  # reported as ASSESSMENT_INVALID below
    blockers = []
    for rel in result_paths:
        result = indexed.get(rel)
        if result is None:
            blockers.append({"code": "RESULT_INVALID", "resultPath": rel})
            continue
        blockers.extend({"resultPath": rel, **detail} for detail in
                        declared_result_blockers(result, raw, digests, snap["sources"], passages,
                                                 partial=rel not in assessed))
    for rel in paths:
        details = []
        try:
            a = json.loads((root / rel).read_bytes())
            require(pathlib.Path(rel).stem == assessment_id(a), "filename must be content-addressed assessment ID")
            writers = protocol.indexed_writers(writers_index, a["propositionId"], a["propositionDigest"])
            validate_assessment(a, schema, domains, raw, digests, snap["sources"], indexed, policies,
                                passages, writers=writers, incoming=incoming, blocker_details=details)
        except (OSError, ValueError, KeyError, TypeError, protocol.ProtocolError) as error:
            details.append({"code": "ASSESSMENT_INVALID", "message": str(error)})
        blockers.extend({"assessmentPath": rel, **detail} for detail in details)
    return blockers


def review_status(record, observations, live=False, blocked=False):
    """Mechanical projection only; formal decisions remain separate."""
    if record["formalStatus"] == "REJECTED":
        return "FAILED"
    if record["sourceDrift"] or record["stale"] or any("stale: dependency " in r for r in record.get("reasons", [])):
        return "STALE"
    if record["lifecycle"] != "ACTIVE" or blocked or record["structural"] == "FAIL" or record["graph"] == "FAIL":
        return "BLOCKED"
    if record["factoryReady"]:
        return "PASSED"
    if live:
        return "IN_REVIEW"
    if any(i.get("disposition") not in (None, "PASS") for i in observations):
        # The existing gate clears objections only through its own same-session rules.
        # The diagnostic projection does not add a failure if the gate no longer reports that objection.
        dispositions = {i["disposition"] for i in observations if i.get("disposition") not in (None, "PASS")}
        if "reasons" not in record or any(any(f": {d}" in reason for d in dispositions) for reason in record["reasons"]):
            return "FAILED"
    if record["structural"] == "NOT_VALIDATED" and observations:
        return "BLOCKED"
    return "PENDING"


def assessment_history_candidates(pid, digest, entries, history, as_of):
    """Diagnostic leads only; never infer legal disagreement or resolution from labels."""
    groups = collections.defaultdict(lambda: {"assessments": [], "results": [], "dimensions": []})
    values = collections.defaultdict(lambda: collections.defaultdict(list))
    for entry in sorted(entries, key=lambda e: e["id"]):
        a = entry["assessment"]
        group = groups[a["propositionDigest"]]
        group["assessments"].append({
            "id": entry["id"], "asOf": a["asOf"],
            "current": assessment_current(entry, as_of),
            "staleReasons": sorted(entry["staleReasons"]),
            "resultReference": a["resultReference"], "resultSha256": a["resultSha256"],
        })
        dimensions = {**a["dimensions"], **{"productRelevance/" + k: v
                                             for k, v in a["productRelevance"].items()}}
        for name, d in dimensions.items():
            if d["value"] == UNKNOWN.get(name, "UNKNOWN"):
                continue
            scope = {k: d[k] for k in ("reviewedScope", "scenario", "canonicalId") if k in d}
            values[a["propositionDigest"]][name].append({
                "assessmentId": entry["id"], "asOf": a["asOf"], "value": d["value"], "scope": scope,
            })
    for h in history:
        if h["phase"] not in ("INITIAL_REVIEW", "FINAL_REVIEW") or "item" not in h:
            continue
        item = h["item"]
        groups[item["inputSha256"]]["results"].append({
            "reference": h["reference"], "resultSha256": h["resultSha256"],
            "completedAt": h["completedAt"], "phase": h["phase"],
            "disposition": item["disposition"],
        })
    signals = set()
    all_dispositions = set()
    for sha, group in sorted(groups.items()):
        group["results"].sort(key=lambda r: (r["reference"], r["resultSha256"]))
        dispositions = {r["disposition"] for r in group["results"]}
        all_dispositions.update(dispositions)
        if len(dispositions) > 1:
            signals.add("SAME_DIGEST_MIXED_DISPOSITIONS")
        for name, observations in sorted(values[sha].items()):
            if len({o["value"] for o in observations}) < 2:
                continue
            scopes = collections.defaultdict(set)
            for o in observations:
                scopes[rejection_inventory.stable(o["scope"])].add(o["value"])
            reasons = []
            if any(len(v) > 1 for v in scopes.values()):
                reasons.append("SAME_RECORDED_SCOPE_DIFFERENT_VALUES")
            if len(scopes) > 1:
                reasons.append("DISTINCT_RECORDED_SCOPES")
            if len({o["asOf"] for o in observations}) > 1:
                reasons.append("DIFFERENT_AS_OF_DATES")
            signals.update(reasons)
            group["dimensions"].append({"dimension": name, "signals": reasons,
                                        "observations": observations})
    if len(all_dispositions) > 1 and len([g for g in groups.values() if g["results"]]) > 1:
        signals.add("CROSS_DIGEST_MIXED_DISPOSITIONS")
    if not signals:
        return None
    return {"propositionId": pid, "currentDigest": digest, "signals": sorted(signals),
            "resolution": "UNVERIFIED", "groups": [
                {"propositionDigest": sha, "matchesCurrentDigest": sha == digest, **group}
                for sha, group in sorted(groups.items())]}


def history_report_files(report):
    """Bounded discovery shards containing exact observations, not legal verdicts."""
    rows = report["assessmentHistoryCandidates"]
    files, shards = {}, []
    batch, size = [], 2
    byte_budget = 256 * 1024

    def flush():
        if not batch:
            return
        name = f"assessment-history-{len(shards) + 1:04d}.json"
        data = b"[\n" + b",\n".join(batch) + b"\n]\n"
        files[name] = data
        shards.append({"path": name, "count": len(batch), "bytes": len(data)})
        batch.clear()

    for row in rows:
        encoded = json.dumps(row, ensure_ascii=False, sort_keys=True,
                             separators=(",", ":"), allow_nan=False).encode()
        # Exceptionally large histories remain retrievable by their canonical
        # records. Do not lose the candidate or silently truncate its observations.
        if len(encoded) + 5 > byte_budget:
            encoded = json.dumps({
                "propositionId": row["propositionId"], "currentDigest": row["currentDigest"],
                "signals": row["signals"], "resolution": row["resolution"],
                "requiresCanonicalRetrieval": True,
                "digests": [g["propositionDigest"] for g in row["groups"]],
            }, ensure_ascii=False, sort_keys=True, separators=(",", ":"), allow_nan=False).encode()
        if batch and (len(batch) == 100 or size + len(encoded) + 4 > byte_budget):
            flush()
            size = 2
        batch.append(encoded)
        size += len(encoded) + 2
    flush()
    files["assessment-history-index.json"] = rejection_inventory.stable({
        "schemaVersion": "1.0.0", "baseCommit": report["baseCommit"], "asOf": report["asOf"],
        "evidenceValidationPerformed": report["evidenceValidationPerformed"],
        "diagnosticOnly": True, "liveClaimsChecked": report["ledgerProvided"],
        "invalidAssessments": len(report["invalidAssessments"]),
        "invalidResults": len(report["invalidResults"]),
        "candidateCount": len(rows), "shards": shards,
        "signalCounts": dict(collections.Counter(s for row in rows for s in row["signals"])),
    }).encode()
    return files


def project(pid, entries, domains, as_of):
    """No latest-writer wins. Different scopes are not conflated into a global conclusion."""
    out, conflicts, references, scope_by_dimension = {}, [], {}, {}
    current_entries = [e for e in entries if assessment_current(e, as_of)]
    for key, unknown in {**UNKNOWN, **{f"productRelevance/{d}": "UNKNOWN" for d in domains}}.items():
        candidates = []
        for entry in entries:
            a = entry["assessment"]
            d = (a["productRelevance"].get(key.split("/", 1)[1]) if key.startswith("productRelevance/")
                 else a["dimensions"].get(key))
            if d and assessment_current(entry, as_of):
                # Supersede only the source-blocked dimension with an explicitly
                # rechecked dimension of identical scope. All other attestations remain.
                def replaced_by(other):
                    newer = other["assessment"]
                    replacement = (newer["productRelevance"].get(key.split("/", 1)[1])
                                   if key.startswith("productRelevance/") else newer["dimensions"].get(key))
                    return (newer.get("sourceRechecks") and replacement and replacement["value"] != unknown and replacement["evidenceRefs"]
                            and not replacement["missingSources"] and d["missingSources"]
                            and all(d.get(k) == replacement.get(k) for k in ("reviewedScope", "scenario", "canonicalId"))
                            and any(link["resultReference"] == a["resultReference"]
                                    and set(d["missingSources"]) <= set(link["reviewedBlockers"])
                                    for link in newer.get("sourceRechecks", [])))
                if not any(replaced_by(other) for other in current_entries):
                    candidates.append((entry["id"], d))
        known = [(i,d) for i,d in candidates if d["value"] != unknown]
        values = {d["value"] for _,d in known}
        scopes = {rejection_inventory.stable({k:d[k] for k in ("reviewedScope","scenario","canonicalId") if k in d}) for _,d in known}
        if len(values) > 1 or len(scopes) > 1:
            same_scope_conflict = len(values) > 1 and len(scopes) == 1
            conflicts.append({"dimension": key, "assessments": sorted(i for i,_ in known),
                              "values": sorted(values), "reason": "DISAGREEMENT" if same_scope_conflict else "DISTINCT_SCOPES"})
            value = "DISPUTED" if key == "correctness" and same_scope_conflict else unknown
        elif known and len(known) == len(candidates):
            value = known[0][1]["value"]
            scope_by_dimension[key] = {k:known[0][1][k] for k in ("reviewedScope","scenario","canonicalId") if k in known[0][1]}
        else:
            value = unknown
        out[key] = value
        references[key] = sorted(i for i,_ in candidates)
    return {"propositionId": pid, "dimensions": {k:out[k] for k in DIMENSIONS},
            "productRelevance": {d:out[f"productRelevance/{d}"] for d in domains},
            "assessmentReferences": {k:v for k,v in references.items() if v},
            "dimensionScopes": scope_by_dimension, "conflicts": conflicts}


def ledger_observations(data, digests, instant):
    live, blocked = set(), set()
    if data is None:
        return live, blocked
    require(data.get("ledgerVersion") == claims.LEDGER_VERSION, "unsupported ledger snapshot")
    require(instant is not None, "ledger snapshot needs explicit --ledger-at")
    now = protocol._instant(instant)
    for c in data["claims"]:
        members = {m["id"] for m in c["members"] if digests.get(m["id"]) == m["digest"]}
        if c["state"] in claims.ACTIVE and protocol._instant(c["expiresAt"]) > now:
            live |= members
        if c["state"] == "BLOCKED":
            blocked |= members
    return live, blocked


def adversarial_candidates(rows, raw, live=(), blocked=(), ledger_provided=False):
    """Read-only targeted discovery. Signals are observations, never a legal risk verdict or assignment.

    This report may consume prior assessments; it is NOT a blind reviewer bundle.
    Unknown scope, readiness and missing ledger data stay explicit.
    """
    live, blocked = set(live), set(blocked)
    candidates = []
    for row in rows:
        if row["priority"] not in ("P0", "P1") or row["lifecycle"] != "ACTIVE":
            continue
        if row["formalStatus"] == "REJECTED":
            continue
        ready = row["existingFactoryReady"]
        if ready is not True and row["formalStatus"] != "RESEARCH_REVIEWED":
            continue
        pid = row["propositionId"]
        prop = raw[pid]
        relevance = row["productRelevance"].get("construction", "UNKNOWN")
        scope = prop.get("applicability") or {}
        sectors = {v.strip().casefold() for v in scope.get("sectors", [])}
        recorded_construction = (scope.get("status") == "VERIFIED" and
                                 bool(sectors & {"construction", "bouw", "construction sector", "bouwsector"}))
        current = [a for a in row["assessments"] if a.get("adversarialReview") and
                   not a["staleReasons"] and a["temporalValidity"]["status"] == "VALID"]
        historical = sum(bool(a.get("adversarialReview")) for a in row["assessments"])
        signals = []
        if prop.get("kind") in ("financial", "deadline", "threshold", "prohibition", "obligation"):
            signals.append("REGULATORY_CONSEQUENCE_KIND")
        if prop.get("conditions"):
            signals.append("EXPLICIT_CONDITIONS")
        if prop.get("exceptions"):
            signals.append("EXPLICIT_EXCEPTIONS")
        if prop.get("quantities") or prop.get("timing"):
            signals.append("NUMERICAL_OR_TEMPORAL_BOUNDARY")
        if prop.get("relationships") or prop.get("unresolvedReferences"):
            signals.append("RECORDED_DEPENDENCY")
        if (prop.get("legalValidity") or {}).get("transitional"):
            signals.append("RECORDED_TRANSITION")
        if row.get("conflicts"):
            signals.append("PROJECTED_ASSESSMENT_DISAGREEMENT")
        if row.get("sourceBlockerDiagnostics"):
            signals.append("CURRENT_SOURCE_BLOCKER_OBSERVATION")
        if historical and not current:
            signals.append("HISTORICAL_ONLY_ADVERSARIAL_COVERAGE")
        # Score measures the number of observable challenge patterns, not severity or legal risk.
        scope_basis = ("INDEPENDENT_DIRECT" if relevance == "DIRECT" else
                       "RECORDED_VERIFIED_SECTOR" if relevance == "UNKNOWN" and recorded_construction else
                       "UNKNOWN" if relevance == "UNKNOWN" else "OTHER_RELEVANCE")
        reasons = []
        if ready is not True:
            reasons.append("READINESS_NOT_VERIFIED")
        if scope_basis not in ("INDEPENDENT_DIRECT", "RECORDED_VERIFIED_SECTOR"):
            reasons.append("CONSTRUCTION_SCOPE_UNKNOWN" if scope_basis == "UNKNOWN" else "NOT_DIRECT_CONSTRUCTION")
        if current:
            reasons.append("CURRENT_ADVERSARIAL_COVERAGE")
        if not ledger_provided:
            reasons.append("LIVE_CLAIMS_NOT_CHECKED")
        elif pid in live or pid in blocked:
            reasons.append("LIVE_OR_BLOCKED_CLAIM")
        candidates.append({"propositionId": pid, "propositionDigest": row["propositionDigest"],
                           "priority": row["priority"], "factoryReady": ready,
                           "constructionRelevance": relevance, "constructionScopeBasis": scope_basis,
                           "riskSignals": sorted(signals), "signalCount": len(signals), "legalRisk": "UNKNOWN",
                           "historicalAdversarialAssessments": historical,
                           "currentAdversarialAssessments": len(current),
                           "eligibleForTargetedDiscovery": not reasons, "reasons": reasons})
    return sorted(candidates, key=lambda x: (not x["eligibleForTargetedDiscovery"],
                                              x["priority"], -x["signalCount"], x["propositionId"]))


def adversarial_binding(snap, pid, policy_document, as_of):
    """Exact proposition, transitive dependency, archived source and policy bindings; no historical findings."""
    raw, records = snap["raw"], snap["records"]
    digests = {i: r["digest"] for i, r in records.items()}
    deps = dependencies(raw, digests, pid)
    sources = source_binding(raw, snap["sources"], {pid, *deps}, {}, (), {})
    if any(v is None for v in deps.values()) or not sources or any(v is None for v in sources.values()):
        raise ValueError("unbound adversarial dependency or source")
    priority = records[pid]["gatePriority"]
    requirements = policy_document["tiers"][priority]["requirements"]
    families = sorted({family for rule in requirements for family in rule["families"]})
    return {"asOf": as_of, "propositionId": pid, "propositionDigest": digests[pid],
            "dependencyDigests": deps, "sourceDigests": sources,
            "policyVersion": policy_document["policyVersion"], "policySha256": queue.sha(policy_document),
            "eligibleFamilies": families, "requiresBlind": any(rule.get("blind", False) for rule in requirements)}


def adversarial_packages(rows, snap, policy_document, as_of, session, limit=10, known=None):
    """One stable member per package; unrelated candidate changes do not change package identity.
    Public package metadata intentionally omits ranking rationale and historical conclusions.
    """
    known = results.plain(snap["results"]) if known is None else known
    packages = []
    for row in rows:
        if not row["eligibleForTargetedDiscovery"]:
            continue
        pid, digest = row["propositionId"], row["propositionDigest"]
        if session in protocol.writers(known, pid, digest):
            continue
        if any(r["actor"]["sessionId"] == session and any(
                i["propositionId"] == pid and i["inputSha256"] == digest for i in r["items"]) for r in known):
            continue
        try:
            binding = adversarial_binding(snap, pid, policy_document, as_of)
        except ValueError:
            continue
        if binding["propositionDigest"] != digest:
            continue
        scope = "adversarial:" + queue.sha(binding)
        version = protocol.CURRENT_PROTOCOL_VERSION
        packages.append({"packageId": queue.package_id(scope, [(pid, digest)], version), "scope": scope,
                         "protocolVersion": version, "size": 1, "members": [{"id": pid, "digest": digest}],
                         "adversarialBinding": binding})
        if len(packages) >= limit:
            break
    return packages


def require_adversarial_sidecars(result, assessments):
    """Exactly one structured adversarial assessment per actually reviewed item; blocked work stays explicit."""
    expected = {i["propositionId"] for i in result["items"]}
    found = [a.get("propositionId") for a in assessments if a.get("adversarialReview")]
    if len(found) != len(expected) or set(found) != expected or len(assessments) != len(found):
        raise ValueError("targeted review requires exactly one eight-dimensional assessment per reviewed item")


class AssessmentValidationCache:
    """Process-local positive receipts. Never deserialize receipts from branches or disk.

    Only the diagnostic projection may reuse these; submission and required CI
    continue to call validate_assessment directly. A changed input is a miss.
    Temporal validity is always recomputed, even for an equivalent receipt.
    """
    LIMIT = 20000

    def __init__(self):
        self.passes = {}

    def remember(self, ident, key):
        if len(self.passes) >= self.LIMIT and ident not in self.passes:
            self.passes.pop(next(iter(self.passes)))
        self.passes[ident] = key


class AssessmentValidationInputs:
    """Exact inputs of the structural validator, scoped to one projection.

    Bind only the source rows and passage mappings reachable from the reviewed
    item, dependency closure and assessment. Unrelated source or result additions
    do not invalidate an otherwise equivalent receipt.
    """

    def __init__(self, schema, domains, raw, digests, registry, indexed, policies, passages, incoming):
        self.raw, self.digests, self.indexed, self.incoming = raw, digests, indexed, incoming
        self.contract = queue.sha([schema, domains, policies])
        self.registry, self.passages = registry, passages
        self.records, self.results, self.sources = {}, {}, {}

    def record(self, pid):
        if pid not in self.records:
            self.records[pid] = queue.sha(self.raw[pid]) if pid in self.raw else None
        return [self.digests.get(pid), self.records[pid]]

    def result(self, ref):
        if ref not in self.results:
            self.results[ref] = queue.sha(self.indexed[ref])
        return self.results[ref]

    def source(self, sid):
        if sid not in self.sources:
            self.sources[sid] = queue.sha(self.registry[sid]) if sid in self.registry else None
        return self.sources[sid]

    def key(self, a, writers):
        try:
            pid = a["propositionId"]
            ref = a["resultReference"]
            result = self.indexed[ref]
            item, = [i for i in result["items"] if i["propositionId"] == pid
                     and i["inputSha256"] == a["propositionDigest"]]
            canonical = a["dimensions"].get("uniqueness", {}).get("canonicalId")
            expected = dependencies(self.raw, self.digests, pid,
                                    ([canonical] if canonical else []) + list(item.get("dependencyDigests", {})),
                                    incoming=self.incoming)
            if writers is None or any(v is None for v in expected.values()):
                return None
            references = {ref}
            for link in a.get("findingResolutions", []):
                references.update((link["originResultReference"], link["improvementResultReference"]))
            references.update(link["resultReference"] for link in a.get("sourceRechecks", []))
            # Every passage used by validate_assessment or a linked finding/recheck
            # is read by this item. Include blocked passages and missing mappings too.
            passage_ids = {p["passageId"] for p in item["passages"]}
            passage_bindings = {p: self.passages.get(p) for p in sorted(passage_ids)}
            passage_defects = {p: getattr(self.passages, "binding_defects", {}).get(p)
                               for p in sorted(passage_ids)}
            source_ids = set(a["sourceDigests"])
            source_ids.update(s["sourceId"] for s in result.get("sourceSnapshot", []))
            source_ids.update(s for s in passage_bindings.values() if s is not None)
            for ident in {pid, *expected}:
                source_ids.update(e["sourceId"] for e in self.raw[ident].get("evidence", []))
            return queue.sha({"assessment": assessment_id(a), "contract": self.contract,
                              "records": {i: self.record(i) for i in sorted({pid, *expected})},
                              "dependencies": expected, "results": {r: self.result(r) for r in sorted(references)},
                              "sources": {s: self.source(s) for s in sorted(source_ids)},
                              "passages": passage_bindings, "passageDefects": passage_defects,
                              "writers": sorted(writers)})
        except (ValueError, KeyError, TypeError, AttributeError, protocol.ProtocolError):
            return None


def build(root, as_of, ledger=None, ledger_at=None, evidence_cache=None, assessment_cache=None, *,
          authenticate_temporal=None, authenticate_reconciliation=None):
    root = pathlib.Path(root)
    day(as_of)
    schema, domains = load_contract(root)
    review = queue.review_module()
    raw = {}
    for p in sorted((root / queue.PROP_DIR).glob("lk-*.json")):
        item = json.loads(p.read_bytes())
        require(item["id"] == p.stem and p.stem not in raw, "duplicate or mismatched proposition ID")
        raw[p.stem] = item
    require(raw, "no proposition corpus")
    digests = {pid:review.proposition_digest(p) for pid,p in raw.items()}
    source_registry = queue.read_sources(root)
    results_entries, errors = rejection_inventory._load_results(root)
    indexed = {f"{queue.RESULTS}/{name}":r for name,r in results_entries}
    policies = policy.load(root / REVIEW / "policy")
    graph_ok, _ = queue.validate_graph(raw)
    evidence_ok = (queue.validate_evidence(root, raw, source_registry, review.proposition_digest, cache_path=evidence_cache)
                   if evidence_cache is not None else None)
    records = queue._records(raw, source_registry, results.plain(results_entries), review.proposition_digest, graph_ok, evidence_ok)
    live, blocked = ledger_observations(ledger, digests, ledger_at)
    by_pid = collections.defaultdict(list)
    invalid = []
    paths = sorted((root / ASSESSMENTS).glob("*.json"))
    # Retain exact indexed rows for all evidence explicitly cited by an
    # epoch; legacy records without epochs remain conservative.
    snapshot_passages = {}
    attestation_rows, invalid_attestations = temporal_attestation.read_sidecars(root)
    for _, att in attestation_rows:
        # Untrusted shape: collect candidate IDs without accepting the record.
        epochs = att.get("epochs")
        if isinstance(epochs, dict):
            for group in epochs.values():
                if isinstance(group, list):
                    for epoch in group:
                        if isinstance(epoch, dict) and isinstance(epoch.get("evidence"), list):
                            for binding in epoch["evidence"]:
                                if isinstance(binding, dict) and isinstance(binding.get("passageId"), str):
                                    snapshot_passages[binding["passageId"]] = None
    if paths:
        for p in raw.values():
            validity = p.get("legalValidity") or {}
            refs = {ref for epoch in validity.get("intervals", []) for ref in epoch["evidenceIds"]}
            refs.update(ref for key in TEMPORAL_KEYS
                        for ref in (validity.get(key) or {}).get("evidenceIds", []))
            for e in p.get("evidence", []):
                if e["id"] in refs and e.get("passageId"):
                    snapshot_passages[e["passageId"]] = None
    passages = index_passages(root, snapshot_passages) if paths or attestation_rows else {}
    interval_cache = {}  # One compilation per proposition per immutable corpus snapshot.
    incoming = dependency_incoming(raw) if paths else None
    writers_index = protocol.writer_index(indexed.values()) if paths else None
    # Do not fingerprint the contract or walk the dependency graph for receipts
    # that cannot be used. Most historical assessments may be temporally stale.
    assessment_inputs = None
    assessment_work = {"assessmentValidationReused": 0, "assessmentValidationExecuted": 0,
                       "assessmentValidationKeyAttempts": 0, "assessmentValidationKeySkipped": 0}

    def receipt_key(a, writers):
        nonlocal assessment_inputs
        if assessment_inputs is None:
            assessment_inputs = AssessmentValidationInputs(schema, domains, raw, digests, source_registry,
                                                           indexed, policies, passages, incoming)
        assessment_work["assessmentValidationKeyAttempts"] += 1
        return assessment_inputs.key(a, writers)

    for path in paths:
        try:
            a = json.loads(path.read_bytes())
            require(path.stem == assessment_id(a), "filename must be content-addressed assessment ID")
            pid = a.get("propositionId") if isinstance(a, dict) else None
            digest = a.get("propositionDigest") if isinstance(a, dict) else None
            writers = (protocol.indexed_writers(writers_index, pid, digest)
                       if isinstance(pid, str) and isinstance(digest, str) else None)
            key = None
            attempted_key = False
            temporal = None
            reused = False
            if assessment_cache is not None and path.stem in assessment_cache.passes:
                # A warm candidate must still establish exact equivalence before
                # any validator work can be avoided.
                attempted_key = True
                key = receipt_key(a, writers)
                if key is not None and assessment_cache.passes.get(path.stem) == key:
                    temporal = temporal_validity(a, indexed[a["resultReference"]], raw, as_of, source_registry,
                                                 interval_cache, snapshot_passages)
                    reused = temporal["status"] == "VALID" and not temporal["reasons"]
            if reused:
                assessment_work["assessmentValidationReused"] += 1
                reasons = []
            else:
                assessment_work["assessmentValidationExecuted"] += 1
                reasons = validate_assessment(a, schema, domains, raw, digests, source_registry, indexed, policies,
                                              passages, writers=writers, incoming=incoming)
                if temporal is None:
                    temporal = temporal_validity(a, indexed[a["resultReference"]], raw, as_of, source_registry,
                                                 interval_cache, snapshot_passages)
                if assessment_cache is not None:
                    if not reasons and temporal["status"] == "VALID" and not temporal["reasons"]:
                        if not attempted_key:
                            attempted_key = True
                            key = receipt_key(a, writers)
                        if key is not None:
                            assessment_cache.remember(path.stem, key)
                        else:
                            assessment_cache.passes.pop(path.stem, None)
                    else:
                        assessment_cache.passes.pop(path.stem, None)
            if assessment_cache is not None and not attempted_key:
                assessment_work["assessmentValidationKeySkipped"] += 1
            reasons = sorted(set(reasons) | set(temporal["reasons"]))
            if reasons:
                temporal["evidenceBoundReuseInterval"] = None
            by_pid[a["propositionId"]].append({"id":path.stem, "assessment":a, "staleReasons":reasons,
                                              "temporalValidity":temporal})
        except (ValueError, KeyError, TypeError, protocol.ProtocolError) as e:
            if assessment_cache is not None:
                assessment_cache.passes.pop(path.stem, None)
            invalid.append({"file":path.name, "error":str(e)})
    # Catch direct publication that omits the sidecars, as well as remote staging omissions.
    for reference, result in indexed.items():
        if result.get("reviewPurpose") == "ADVERSARIAL":
            linked = [e["assessment"] for pid in result["assigned"] for e in by_pid[pid]
                      if e["assessment"]["resultReference"] == reference]
            try:
                require_adversarial_sidecars(result, linked)
            except ValueError as error:
                invalid.append({"file": reference, "error": str(error)})
    temporal_report = temporal_attestation.report(
        attestation_rows, invalid_attestations,
        json.loads((root / REVIEW / "temporal-attestation.schema.json").read_bytes()) if attestation_rows else {},
        {e["id"]: e["assessment"] for entries in by_pid.values() for e in entries}, indexed,
        source_registry, snapshot_passages, policies, digests, as_of)
    restored_assessments, restored_propositions = temporal_restoration.restore(
        by_pid, temporal_report, attestation_rows, indexed, raw, records, as_of,
        authenticate=authenticate_temporal if evidence_cache is not None and not invalid and not errors
        and not temporal_report["invalid"] else None, policies=policies, registry=source_registry)
    history = rejection_inventory._index_results(results_entries)
    source_catalog = source_blockers.Catalog(root)
    rows = []
    for pid, record in records.items():
        row = project(pid, by_pid[pid], domains, as_of)
        observations = [h["item"] for h in history[pid] if "item" in h and h["phase"] != "IMPROVEMENT"
                        and h["item"]["inputSha256"] == digests[pid]]
        result_block = any("blocked" in h and h["blocked"].get("inputSha256", digests[pid]) == digests[pid] for h in history[pid])
        row.update({"propositionDigest":digests[pid], "priority":record["priority"], "formalStatus":record["formalStatus"],
                    "lifecycle":record["lifecycle"], "reviewStatus":review_status(record, observations, pid in live, pid in blocked or result_block),
                    "existingFactoryReady":record["factoryReady"] if record["structural"] != "NOT_VALIDATED" else None,
                    "existingGateReasons":record["reasons"], "evidenceValidation":record["structural"],
                    "graphValidation":record["graph"],
                    "assessments":[{"id":e["id"], "asOf":e["assessment"]["asOf"], "staleReasons":e["staleReasons"],
                                    "temporalValidity":e["temporalValidity"],
                                    "resultReference":e["assessment"]["resultReference"],
                                    "resultSha256":e["assessment"]["resultSha256"],
                                    "propositionDigest":e["assessment"]["propositionDigest"],
                                    "lifecycleStage":e["assessment"].get("lifecycleStage"),
                                    "assessedDimensions":sorted([*e["assessment"]["dimensions"],
                                        *("productRelevance/" + d for d in e["assessment"]["productRelevance"])]),
                                    "qualifiedDimensions":qualified_dimensions(e["assessment"]),
                                    "sourceDigests":e["assessment"]["sourceDigests"],
                                    "dependencyDigests":e["assessment"]["dependencyDigests"],
                                    "policyVersion":e["assessment"]["policyVersion"],
                                    "findingResolutions":e["assessment"].get("findingResolutions", []),
                                    "adversarialReview":{k:v["outcome"] for k,v in
                                                         e["assessment"].get("adversarialReview", {}).items()},
                                    "findingSubcodes":e["assessment"]["findingSubcodes"]} for e in by_pid[pid]]})
        row["reviewLifecycle"] = lifecycle_coverage(row["assessments"], as_of,
            [*DIMENSIONS, *("productRelevance/" + d for d in domains)], row["conflicts"])
        row["sourceBlockerDiagnostics"] = source_blockers.project(
            pid, raw, source_catalog, [e for e in by_pid[pid] if assessment_current(e, as_of)], indexed)
        row["historicalSourceBlockerObservations"] = source_blockers.historical_project(
            pid, raw, source_catalog, by_pid[pid], indexed, current_digest=digests[pid], as_of=as_of)
        rows.append(row)
    finding_links = {(e["assessment"]["resultReference"], f["findingId"], f["subcode"], e["assessment"]["propositionId"])
                     for entries in by_pid.values() for e in entries if assessment_current(e, as_of)
                     for f in e["assessment"]["findingSubcodes"]}
    open_material = set()
    for ref, fid, subcode, pid in finding_links:
        item = next(i for i in indexed[ref]["items"] if i["propositionId"] == pid)
        finding = next(f for f in item["findings"] if f["id"] == fid)
        if finding["severity"] in protocol.BLOCKING and finding["resolution"] == "OPEN":
            open_material.add((ref, pid, fid))
    summary = {"propositions":len(rows), "assessmentFiles":len(paths),
               "validAssessments":sum(len(v) for v in by_pid.values()), "invalidAssessments":len(invalid),
               "staleAssessments":sum(bool(e["staleReasons"]) for v in by_pid.values() for e in v),
               "currentlyValidAssessments":sum(assessment_current(e, as_of) for v in by_pid.values() for e in v),
               "crossDateValidAssessments":sum(assessment_current(e, as_of) and e["assessment"]["asOf"] != as_of
                                               for v in by_pid.values() for e in v),
               "assessmentInvalidationReasons":dict(collections.Counter(
                   reason for v in by_pid.values() for e in v for reason in e["staleReasons"])),
               "publishedAdversarialAssessments":sum("adversarialReview" in e["assessment"]
                                                     for v in by_pid.values() for e in v),
               "currentAdversarialAssessments":sum("adversarialReview" in e["assessment"] and
                                                   assessment_current(e, as_of) for v in by_pid.values() for e in v),
               "currentAdversarialChallengeOutcomes":dict(collections.Counter(
                   check["outcome"] for v in by_pid.values() for e in v if assessment_current(e, as_of)
                   for check in e["assessment"].get("adversarialReview", {}).values())),
               "conflictingPropositions":sum(bool(r["conflicts"]) for r in rows),
               "rejected":sum(r["formalStatus"] == "REJECTED" for r in rows),
               "resultFiles":len(results_entries), "invalidResultFiles":len(errors),
               "existingFactoryReadyWithProvidedChecks":sum(r["existingFactoryReady"] is True for r in rows),
               "existingReadinessNotValidated":sum(r["existingFactoryReady"] is None for r in rows),
               "currentStructuredFindings":len({(ref,pid,fid) for ref,fid,_,pid in finding_links}),
               "currentOpenMaterialFindings":len(open_material),
               "findingSubcodes":dict(collections.Counter(sc for _,_,sc,_ in finding_links)),
               "dimensions":{k:dict(collections.Counter(r["dimensions"][k] for r in rows)) for k in DIMENSIONS},
               "productRelevance":{d:dict(collections.Counter(r["productRelevance"][d] for r in rows)) for d in domains},
               "reviewStatus":dict(collections.Counter(r["reviewStatus"] for r in rows))}
    summary["reviewLifecycle"] = lifecycle_summary(rows)
    summary["reviewLifecycleByPriority"] = {p: lifecycle_summary([r for r in rows if r["priority"] == p])
                                            for p in sorted({r["priority"] for r in rows})}
    summary["legacyAssessmentPropositions"] = sum(bool(r["reviewLifecycle"]["legacyAssessmentIds"]) for r in rows)
    summary["ambiguousLifecyclePropositions"] = sum(bool(r["reviewLifecycle"]["ambiguousResultReferences"]) for r in rows)
    summary.update(assessment_work)
    summary.update(bound_record_blocker_counts(e for entries in by_pid.values() for e in entries))
    summary["publishedTemporalAttestations"] = len(temporal_report["entries"]) + len(temporal_report["invalid"])
    summary["structurallyValidTemporalAttestations"] = len(temporal_report["entries"])
    summary["invalidTemporalAttestations"] = len(temporal_report["invalid"])
    summary["currentlyUsableTemporalAttestations"] = sum(bool(e["usable"]) for e in temporal_report["entries"])
    summary["restoredTemporalAssessments"] = len(restored_assessments)
    summary["restoredTemporalPropositions"] = len(restored_propositions)
    temporal_report["restoredAssessmentIds"] = sorted(restored_assessments)
    temporal_report["restoredPropositionIds"] = sorted(restored_propositions)
    summary["temporalAttestationBlockerCounts"] = dict(collections.Counter(
        reason for entry in temporal_report["entries"] for reason in entry["reasons"]))
    # Live overlap is by proposition identity, even when a lease refers to an earlier digest.
    active_ids = {m["id"] for c in (ledger or {}).get("claims", []) for m in c["members"]
                  if c["state"] in claims.ACTIVE and protocol._instant(c["expiresAt"]) > protocol._instant(ledger_at)}
    targeted = adversarial_candidates(rows, raw, active_ids, blocked, ledger is not None)
    summary["adversarialDiscoveryPopulation"] = len(targeted)
    summary["adversarialDiscoveryEligible"] = sum(x["eligibleForTargetedDiscovery"] for x in targeted)
    summary["adversarialDiscoveryClaimConflicts"] = sum("LIVE_OR_BLOCKED_CLAIM" in x["reasons"] for x in targeted)
    summary["adversarialDiscoveryScopeUnknown"] = sum("CONSTRUCTION_SCOPE_UNKNOWN" in x["reasons"] for x in targeted)
    summary["adversarialDiscoveryReadinessUnverified"] = sum("READINESS_NOT_VERIFIED" in x["reasons"] for x in targeted)
    summary["crossDateValidAdversarialAssessments"] = sum(
        "adversarialReview" in e["assessment"] and assessment_current(e, as_of) and e["assessment"]["asOf"] != as_of
        for v in by_pid.values() for e in v)
    summary["sourceBlockerCounts"] = source_blockers.counts(rows)
    summary["propositionsWithSourceBlockers"] = sum(bool(r["sourceBlockerDiagnostics"]) for r in rows)
    summary["historicalSourceBlockerObservationCounts"] = source_blockers.counts(rows, "historicalSourceBlockerObservations")
    summary["propositionsWithHistoricalSourceBlockerObservations"] = sum(
        bool(r["historicalSourceBlockerObservations"]) for r in rows)
    temporal_recovery = temporal_attestation.recovery_backlog(rows, as_of)
    summary["persistentTemporalAssessments"] = temporal_recovery["counts"]["persistentAssessments"]
    summary["persistentTemporalPropositions"] = temporal_recovery["counts"]["persistentPropositions"]
    summary["temporalOnlyRecoveryPropositions"] = temporal_recovery["counts"]["temporalOnlyPropositions"]
    summary["temporalOnlyRecoveryAssessments"] = temporal_recovery["counts"]["temporalOnlyAssessments"]
    historical_candidates = [candidate for pid in sorted(raw)
                             if (candidate := assessment_history_candidates(pid, digests[pid], by_pid[pid],
                                                                           history[pid], as_of)) is not None]
    summary["assessmentHistoryCandidatePropositions"] = len(historical_candidates)
    from . import history_reconciliation
    reconciliation_report = history_reconciliation.report(
        root, {"raw": raw, "records": records, "results": results_entries}, as_of, authenticate_reconciliation)
    summary.update(reconciliation_report["counts"])
    same_phase_targets = sum(
        len({r["phase"] for r in group["results"]
             if len({other["disposition"] for other in group["results"]
                     if other["phase"] == r["phase"]}) > 1})
        for candidate in historical_candidates for group in candidate["groups"] if group["matchesCurrentDigest"])
    summary["currentSamePhaseDisagreementTargets"] = same_phase_targets
    summary["remainingUnreconciledSamePhaseTargets"] = max(
        0, same_phase_targets - summary["justifiedHistoryDifferences"] - summary["verifiedHistoryReconciliations"])
    return {"assessmentHistoryCandidates": historical_candidates,
            "historyReconciliations": reconciliation_report,
            "schemaVersion":VERSION, "sourceBlockerSchemaVersion":source_blockers.VERSION, "geographicalScope":"BE", "domains":domains,
            "baseCommit":queue.base_commit(root), "asOf":as_of, "policyVersion":policy.current(policies)["policyVersion"],
            "ledgerProvided":ledger is not None, "ledgerAt":ledger_at, "ledgerDigest":queue.sha(ledger) if ledger is not None else None,
            "sourceRegistryDigest":queue.sha(sorted([k,v["sha256"]] for k,v in source_registry.items())),
            "corpusDigest":queue.sha(sorted(digests.items())),
            "evidenceValidationPerformed":evidence_cache is not None,
            "summary":summary, "invalidAssessments":invalid, "invalidResults":errors, "records":rows,
            "temporalAttestations":temporal_report,
            "temporalRecovery":temporal_recovery,
            "adversarialDiscovery":targeted}


def markdown(report):
    s = report["summary"]
    lines = ["# LR7-B quality baseline", "", f"Commit: {report['baseCommit']} · as of {report['asOf']}",
             "", "Diagnostic only; unknown is not false or complete. No semantic conclusions from legacy decisions.", ""]
    history = report.get("historyReconciliations", {})
    if history.get("publicationAuthenticationPerformed") is True:
        lines += ["Assessment history publication authentication was performed. Authenticated noncurrent records are not verified current outcomes.", ""]
    else:
        lines += ["Assessment history publication authentication was NOT performed. Zero verified outcomes here do not establish an authentication failure; use hosted Factory quality.report.", ""]
    for k,v in s.items():
        if isinstance(v,int):
            lines.append(f"- {k}: {v}")
    lines += lifecycle_markdown(s)
    lines += ["", "Temporal restoration requires verified fenced publication provenance and complete evidence; offline projections remain fail-closed.",
              "", "| Temporal attestation blocker | Count |", "|---|---:|"]
    for reason, count in sorted(s.get("temporalAttestationBlockerCounts", {}).items()):
        lines.append(f"| {reason} | {count} |")
    lines += ["", "Temporal-only recovery is diagnostic discovery, not a claim or a validity extension.",
              "", "| Priority | Distinct temporal-only recovery propositions |", "|---|---:|"]
    for priority, count in report.get("temporalRecovery", {}).get("propositionsByPriority", {}).items():
        lines.append(f"| {priority} | {count} |")
    lines += ["", "| Assessment invalidation reason | Count |", "|---|---:|"]
    for reason, count in sorted(s["assessmentInvalidationReasons"].items()):
        lines.append(f"| {reason} | {count} |")
    lines += ["", "| Temporal blocker field | Distinct bound records |", "|---|---:|"]
    for field, count in sorted(s.get("temporalBoundRecordFieldCounts", {}).items()):
        lines.append(f"| {field} | {count} |")
    lines += ["", "Historical source-blocker observations are leads for independent reassessment, not current blockers or remediation authorization.",
              "", "| Historical source-blocker observation | Count |", "|---|---:|"]
    for code, count in sorted(s.get("historicalSourceBlockerObservationCounts", {}).items()):
        lines.append(f"| {code} | {count} |")
    lines += ["", "| Current adversarial challenge outcome | Count |", "|---|---:|"]
    for outcome, count in sorted(s.get("currentAdversarialChallengeOutcomes", {}).items()):
        lines.append(f"| {outcome} | {count} |")
    lines += ["", "Adversarial discovery is a diagnostic triage list, not a blind challenge package or legal risk verdict.",
              "", "| Priority | Proposition | Signals | Discovery blockers |", "|---|---|---:|---|"]
    for row in report.get("adversarialDiscovery", [])[:10]:
        lines.append(f"| {row['priority']} | {row['propositionId']} | {row['signalCount']} | "
                     f"{', '.join(row['reasons']) or 'none'} |")
    if not report["evidenceValidationPerformed"]:
        lines += ["", "Full quotation/evidence validation was not run; readiness without that check is not a measured corpus readiness rate."]
    if not report["ledgerProvided"]:
        lines += ["", "No live ledger snapshot supplied; IN_REVIEW cannot be inferred."]
    lines += ["", "| Dimension | State | Count | Denominator |", "|---|---|---:|---:|"]
    for k,counts in sorted({**s["dimensions"], **{"productRelevance/"+k:v for k,v in s["productRelevance"].items()},
                            "reviewStatus":s["reviewStatus"]}.items()):
        for value,count in sorted(counts.items()):
            lines.append(f"| {k} | {value} | {count} | {s['propositions']} |")
    return "\n".join(lines)+"\n"


def run(root, output, as_of, ledger=None, ledger_at=None, validate_evidence=False, retrieval_counts=False):
    root, output = pathlib.Path(root).resolve(), pathlib.Path(output).resolve()
    require(not output.is_relative_to(root), "output must be outside repository")
    output.mkdir(parents=True, exist_ok=True)
    require(not retrieval_counts or (validate_evidence and not ledger and not ledger_at),
            "combined retrieval counts require evidence validation without a claims ledger")
    if retrieval_counts:
        # A failed rerun must not leave a previous successful diagnostic in place.
        (output / "retrieval-counts.json").unlink(missing_ok=True)
        (output / "distribution-metrics.json").unlink(missing_ok=True)
    data = json.loads(pathlib.Path(ledger).read_bytes()) if ledger else None
    report = build(root, as_of, data, ledger_at, output / "evidence-cache.json" if validate_evidence else None)
    (output / "quality-projection.json").write_text(rejection_inventory.stable(report), encoding="utf-8")
    (output / "quality-baseline.md").write_text(markdown(report), encoding="utf-8")
    for name, content in history_report_files(report).items():
        (output / name).write_bytes(content)
    print(markdown(report))
    invalid = report["invalidAssessments"] or report["invalidResults"] or report["temporalAttestations"]["invalid"]
    if invalid:
        return 1
    if retrieval_counts:
        from . import retrieval
        (output / "retrieval-counts.json").write_bytes(retrieval.counts_from_fresh_report(root, report))
        if os.environ.get("LR7_CI_DISTRIBUTION_METRICS") == "true":
            from . import distribution
            target = output / "distribution-metrics.json"
            target.unlink(missing_ok=True)
            try:
                metrics = distribution.measure(root, report)
            except ValueError as error:
                # A blocked export is diagnostic, not authorization or a successful release.
                metrics = {"status": "BLOCKED", "baseCommit": report["baseCommit"],
                           "asOf": as_of, "reason": str(error)}
            target.write_bytes(distribution.encode(metrics) + b"\n")
    return 0
