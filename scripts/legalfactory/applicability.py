"""Deterministic, research-side legal rule evaluation. No runtime enforcement.

Only repository-reviewed catalog entries can be evaluated. A retrieval match is
necessary but insufficient: exact semantic mapping approval and fresh evidence
are separate gates. The initial production catalog is intentionally empty.
"""
import datetime
import hashlib
import json
import pathlib
import re

from . import quality, queue, rejection_inventory, retrieval, trusted_retrieval

VERSION = "1.2.0"
# Populate only through independent semantic review of the exact mapping digest.
# Never populate from narrative extraction, a retrieval response or scenario input.
APPROVED_RULES = {}
KINDS = {"OBLIGATION", "PROHIBITION", "PERMISSION", "EXEMPTION",
         "DEADLINE", "CONDITIONAL_REQUIREMENT"}
POSITIVE = {"correctness": "CORRECT", "contextCompleteness": "COMPLETE",
            "evidenceCompleteness": "COMPLETE", "legalForce": "IN_FORCE",
            "applicability": "VERIFIED", "atomicity": "ATOMIC",
            "uniqueness": "UNIQUE", "logicalCompleteness": "COMPLETE"}
FIELDS = {
    "jurisdiction": "text", "actor": "text", "employmentRelationship": "text",
    "subcontractingRelationship": "text", "activity": "text",
    "contractValueExclVatCents": "integer", "subcontractorCount": "integer",
    "worksiteValueExclVatCents": "integer", "eventDate": "date",
    "contractDate": "date", "workStartDate": "date",
    "exceptionApplies": "boolean", "transitionalProvisionApplies": "boolean",
}
OPS = {"eq", "ne", "lt", "lte", "gt", "gte"}
TRUE, FALSE, UNKNOWN = "TRUE", "FALSE", "UNKNOWN"


def digest(value):
    data = json.dumps(value, sort_keys=True, separators=(",", ":"), ensure_ascii=False,
                      allow_nan=False).encode("utf-8")
    return hashlib.sha256(data).hexdigest()


def is_digest(value):
    return isinstance(value, str) and re.fullmatch(r"[a-f0-9]{64}", value) is not None


def day(value):
    if not isinstance(value, str) or not re.fullmatch(r"\d{4}-\d{2}-\d{2}", value):
        raise ValueError("invalid ISO date")
    return datetime.date.fromisoformat(value)


def typed(value, kind):
    if kind == "text":
        return isinstance(value, str) and bool(value.strip()) and value != UNKNOWN
    if kind == "integer":
        return type(value) is int and value >= 0
    if kind == "boolean":
        return type(value) is bool
    if kind == "date":
        try:
            day(value)
            return True
        except ValueError:
            return False
    return False


def check_expr(expr, depth=0):
    """Closed expression language; validate the entire tree before evaluation."""
    if depth > 24 or not isinstance(expr, dict):
        raise ValueError("invalid expression")
    op = expr.get("op")
    if op in ("all", "any"):
        if set(expr) != {"op", "args"} or not isinstance(expr["args"], list) or not 1 <= len(expr["args"]) <= 64:
            raise ValueError("invalid operands")
        for arg in expr["args"]:
            check_expr(arg, depth + 1)
    elif op == "not":
        if set(expr) != {"op", "arg"}:
            raise ValueError("invalid negation")
        check_expr(expr["arg"], depth + 1)
    elif isinstance(op, str) and op in OPS:
        if set(expr) != {"op", "field", "value"} or not isinstance(expr["field"], str):
            raise ValueError("invalid comparison")
        kind = FIELDS.get(expr["field"])
        if not typed(expr["value"], kind) or (op not in ("eq", "ne") and kind not in ("date", "integer")):
            raise ValueError("invalid comparison type")
    else:
        raise ValueError("unsupported operation")


def expression(expr, facts):
    """Strong Kleene logic, with an explicit trace of every examined fact."""
    op = expr["op"]
    if op in ("all", "any", "not"):
        children = [expression(x, facts) for x in (expr["args"] if op != "not" else [expr["arg"]])]
        values = [c["value"] for c in children]
        if op == "all":
            value = FALSE if FALSE in values else UNKNOWN if UNKNOWN in values else TRUE
        elif op == "any":
            value = TRUE if TRUE in values else UNKNOWN if UNKNOWN in values else FALSE
        else:
            value = {TRUE: FALSE, FALSE: TRUE, UNKNOWN: UNKNOWN}[values[0]]
        return {"op": op, "value": value, "children": children}
    field = expr["field"]
    actual, expected = facts.get(field), expr["value"]
    if not typed(actual, FIELDS[field]):
        return {"op": op, "field": field, "expected": expected, "actual": None,
                "value": UNKNOWN, "reason": "MISSING_OR_INVALID_FACT"}
    if op == "eq":
        match = actual == expected
    elif op == "ne":
        match = actual != expected
    elif op == "lt":
        match = actual < expected
    elif op == "lte":
        match = actual <= expected
    elif op == "gt":
        match = actual > expected
    else:
        match = actual >= expected
    return {"op": op, "field": field, "expected": expected, "actual": actual,
            "value": TRUE if match else FALSE}


def assessment_ids(mapping):
    """The reviewed mapping identifies all supporting assessments, never a preferred subset."""
    if ("assessmentId" in mapping) == ("assessmentIds" in mapping):
        raise ValueError("specify exactly one assessment binding form")
    if "assessmentId" in mapping:
        if not typed(mapping["assessmentId"], "text"):
            raise ValueError("invalid assessment ID")
        return [mapping["assessmentId"]]
    ids = mapping["assessmentIds"]
    if (not isinstance(ids, list) or not 2 <= len(ids) <= 64
            or not all(typed(aid, "text") for aid in ids)
            or ids != sorted(set(ids))):
        raise ValueError("assessment IDs must be unique, sorted and bounded")
    return ids


def check_mapping(mapping):
    keys = {"propositionId", "propositionDigest", "kind", "condition",
            "exceptions", "transition", "action", "timing", "validFrom", "validUntil",
            "dependencyDigests", "sourceDigests", "evidence"}
    if not isinstance(mapping, dict) or set(mapping) not in (keys | {"assessmentId"}, keys | {"assessmentIds"}):
        raise ValueError("invalid mapping fields")
    assessment_ids(mapping)
    if mapping["kind"] not in KINDS or not is_digest(mapping["propositionDigest"]):
        raise ValueError("invalid kind or proposition digest")
    for key in ("propositionId", "action"):
        if not typed(mapping[key], "text"):
            raise ValueError("missing mapping identity or action")
    if day(mapping["validFrom"]) >= day(mapping["validUntil"]):
        raise ValueError("invalid validity interval")
    for name in ("condition", "exceptions", "transition"):
        if name == "condition" or mapping[name] is not None:
            check_expr(mapping[name])
    for key in ("dependencyDigests", "sourceDigests"):
        if not isinstance(mapping[key], dict) or not all(isinstance(k, str) and is_digest(v) for k, v in mapping[key].items()):
            raise ValueError("invalid digest binding")
    evidence = mapping["evidence"]
    if not mapping["sourceDigests"] or not isinstance(evidence, list) or not evidence or not all(
            isinstance(ref, str) and "#" in ref and ref.split("#", 1)[0] in mapping["sourceDigests"]
            and ref.split("#", 1)[1] for ref in evidence):
        raise ValueError("missing source passage binding")
    timing = mapping["timing"]
    if isinstance(timing, dict):
        if (mapping["kind"] != "DEADLINE" or set(timing) != {"eventField", "calendarDays"}
                or not isinstance(timing["eventField"], str) or FIELDS.get(timing["eventField"]) != "date"
                or type(timing["calendarDays"]) is not int or not -36600 <= timing["calendarDays"] <= 36600):
            raise ValueError("invalid reviewed calendar deadline")
    elif timing is not None and not typed(timing, "text"):
        raise ValueError("invalid reviewed timing")
    if mapping["kind"] == "DEADLINE" and timing is None:
        raise ValueError("deadline requires reviewed timing")


def unknown_fields(trace):
    """Observed missing/invalid inputs, not necessarily decision-blocking inputs."""
    if trace is None:
        return set()
    if "children" in trace:
        return {field for child in trace["children"] for field in unknown_fields(child)}
    return {trace["field"]} if trace["value"] == UNKNOWN else set()


def evaluate_mapping(mapping, facts, as_of):
    """Internal logic only, never an authorization or public entry point."""
    check_mapping(mapping)
    day(as_of)
    if not isinstance(facts, dict):
        raise ValueError("scenario facts must be an object")
    if not mapping["validFrom"] <= as_of < mapping["validUntil"]:
        return {"state": UNKNOWN, "reason": "OUTSIDE_REVIEWED_INTERVAL", "compliance": UNKNOWN}
    condition = expression(mapping["condition"], facts)
    exception = expression(mapping["exceptions"], facts) if mapping["exceptions"] is not None else None
    transition = expression(mapping["transition"], facts) if mapping["transition"] is not None else None
    # A transition is an additional applicability condition, not a guessed override.
    values = [condition["value"]]
    if transition is not None:
        values.append(transition["value"])
    if exception is not None:
        values.append({TRUE: FALSE, FALSE: TRUE, UNKNOWN: UNKNOWN}[exception["value"]])
    state = "NOT_APPLICABLE" if FALSE in values else UNKNOWN if UNKNOWN in values else "APPLIES"
    result = {"state": state, "kind": mapping["kind"], "compliance": UNKNOWN,
              "trace": {"condition": condition, "exception": exception, "transition": transition},
              "unknownFacts": sorted(unknown_fields(condition) | unknown_fields(exception) | unknown_fields(transition))}
    if state == "APPLIES":
        timing = mapping["timing"]
        if isinstance(timing, dict):
            try:
                due = (day(facts.get(timing["eventField"])) +
                       datetime.timedelta(days=timing["calendarDays"])).isoformat()
            except (ValueError, OverflowError, TypeError):
                return dict(result, state=UNKNOWN, reason="DEADLINE_FACT_UNKNOWN",
                            unknownFacts=sorted(set(result["unknownFacts"]) | {timing["eventField"]}))
            result["deadline"] = due
        result.update(action=mapping["action"], timing=timing)
    return result


def dependency_in_force(row, as_of):
    """Positive force assessment cannot override a recorded application boundary."""
    if retrieval.legal_force(row, as_of)[0] != "IN_FORCE":
        return False
    for key in ("entryIntoForce", "applicationFrom", "applicationUntil", "repeal"):
        value = row["legalValidity"].get(key, {}).get("value")
        if value is not None:
            date = day(value)
            if (date > day(as_of) if key in ("entryIntoForce", "applicationFrom")
                    else date <= day(as_of)):
                return False
    return True


def assessment_bindings(mapping, row, record, assessments, as_of, policy_version):
    """Return exact supporting records or None. Every projected reference is required."""
    ids = assessment_ids(mapping)
    required = {*POSITIVE, "productRelevance/construction"}
    if row["digest"] != mapping["propositionDigest"] or str(row["kind"]).upper() != mapping["kind"]:
        return None
    if retrieval.mode(row, as_of, "construction")[0] != "ACTIONABLE":
        return None
    if row["lifecycle"] != "ACTIVE" or row["reviewStatus"] != "PASSED" or any(
            row["dimensions"].get(k) != v for k, v in POSITIVE.items()):
        return None
    if set(mapping["evidence"]) != set(row["evidence"]):
        return None
    by_id = {a["id"]: a for a in assessments}
    if len(by_id) != len(assessments) or set(by_id) != set(ids):
        return None
    references = record.get("assessmentReferences", {})
    used = set()
    for name in sorted(required):
        refs = references.get(name)
        if (not isinstance(refs, list) or not refs or len(refs) != len(set(refs))
                or not all(ref in by_id and name in by_id[ref]["qualifiedDimensions"] for ref in refs)):
            return None
        used.update(refs)
    if used != set(ids):
        return None
    # Merge only exact, non-conflicting bindings. No last-writer precedence.
    sources, dependencies = {}, {}
    for aid in ids:
        a = by_id[aid]
        if (a["policyVersion"] != policy_version or a["propositionDigest"] != mapping["propositionDigest"]
                or a.get("temporalValidity", {}).get("status") != "VALID"
                or a["staleReasons"] or not quality.assessment_current(a, as_of)
                or not is_digest(a["resultSha256"]) or not typed(a["resultReference"], "text")):
            return None
        for key, target in (("sourceDigests", sources), ("dependencyDigests", dependencies)):
            for identifier, value in a[key].items():
                if not is_digest(value) or (identifier in target and target[identifier] != value):
                    return None
                target[identifier] = value
    if sources != mapping["sourceDigests"] or dependencies != mapping["dependencyDigests"]:
        return None
    return [by_id[aid] for aid in ids]


def eligible(mapping, row, record, assessment, as_of, policy_version):
    """Compatibility entry point for exact single- or multi-assessment admission."""
    assessments = assessment if isinstance(assessment, list) else [assessment]
    return assessment_bindings(mapping, row, record, assessments, as_of, policy_version) is not None


def prepare(root, rule_id, as_of, projection=None):
    """Admission shared by research evaluation and immutable distribution; no caller approvals.

    projection is an internal, freshly built (report, meta, rows) tuple, not a wire input.
    """
    result = {"engineVersion": VERSION, "ruleId": rule_id, "asOf": as_of,
              "state": UNKNOWN, "reason": "NO_INDEPENDENTLY_APPROVED_MAPPING", "compliance": UNKNOWN}
    try:
        day(as_of)
        entry = APPROVED_RULES.get(rule_id)
        if entry is None:
            return result
        mapping, approval = entry["mapping"], entry["approval"]
        check_mapping(mapping)
        if (approval["mappingDigest"] != digest(mapping) or not typed(approval["reviewer"], "text")
                or not typed(approval["author"], "text") or approval["reviewer"] == approval["author"]
                or not typed(approval["reviewReference"], "text") or day(approval["reviewedOn"]) > day(as_of)):
            return dict(result, reason="SEMANTIC_APPROVAL_MISMATCH")
        root = pathlib.Path(root)
        if projection is None:
            cache = root / retrieval.EVIDENCE_CACHE
            cache.parent.mkdir(parents=True, exist_ok=True)
            report = quality.build(root, as_of, evidence_cache=cache)
            meta, rows = retrieval._from_fresh_report(root, report)
        else:
            report, meta, rows = projection
            if report["asOf"] != as_of:
                return dict(result, reason="FACTORY_PROJECTION_UNVERIFIED")
        if (meta["evidenceValidationPerformed"] is not True or report["invalidResults"]
                or report["invalidAssessments"] or report["temporalAttestations"]["invalid"]
                or report["historyReconciliations"]["invalid"]
                or report["asOf"] != as_of or report["domains"].get("construction") != "CURRENT"
                or meta["policyVersion"] != approval["policyVersion"]
                or not meta["baseCommit"] or meta["baseCommit"] != queue.base_commit(root)):
            return dict(result, reason="FACTORY_PROJECTION_UNVERIFIED")
        pid = mapping["propositionId"]
        row_map = {row["id"]: row for row in rows}
        record_map = {rec["propositionId"]: rec for rec in report["records"]}
        row = row_map[pid]
        ids = assessment_ids(mapping)
        assessments = [a for a in record_map[pid]["assessments"] if a["id"] in ids]
        assessments = assessment_bindings(mapping, row, record_map[pid], assessments, as_of, meta["policyVersion"])
        if assessments is None:
            return dict(result, reason="PROPOSITION_NOT_ELIGIBLE")
        registry = queue.read_sources(root)
        # Every bound source must still be verified, and at least one exact
        # cited passage must come from an authoritative legislative source.
        if queue.sha(sorted([sid, source["sha256"]] for sid, source in registry.items())) != meta["sourceRegistryDigest"]:
            return dict(result, reason="SOURCE_REGISTRY_CHANGED")
        for sid, expected in mapping["sourceDigests"].items():
            source = registry.get(sid, {})
            if source.get("status") != "VERIFIED" or source.get("sha256") != expected:
                return dict(result, reason="SOURCE_BINDING_UNVERIFIED")
        authoritative = [ref for ref in mapping["evidence"]
                         if registry[ref.split("#", 1)[0]]["authority"] in quality.INTERVAL_AUTHORITIES]
        if not authoritative:
            return dict(result, reason="AUTHORITATIVE_PASSAGE_REQUIRED")
        for dep, expected in mapping["dependencyDigests"].items():
            dependency = row_map.get(dep)
            if (not dependency or dependency["digest"] != expected or dependency["factoryReady"] is not True
                    or dependency["evidenceValidation"] != "PASS" or dependency["graphValidation"] != "PASS"
                    or dependency["reviewStatus"] != "PASSED" or dependency["conflicts"]
                    or dependency["negativeAssessments"] or dependency["lifecycle"] != "ACTIVE"
                    or dependency["formalStatus"] == "REJECTED"
                    or not dependency_in_force(dependency, as_of)):
                return dict(result, reason="DEPENDENCY_NOT_VERIFIED")
        entries, errors = rejection_inventory._load_results(root)
        if errors:
            return dict(result, reason="FINDING_HISTORY_UNVERIFIED")
        history = rejection_inventory._index_results(entries)
        bound = {pid, *mapping["dependencyDigests"]}
        history_blocks = trusted_retrieval._history_blocks(report)
        finding_blocks = trusted_retrieval._finding_blocks(report, history)
        # Use the same strict OPEN/BOUNDED finding and authenticated history
        # checks as trusted retrieval. Never treat a later PASS as closure.
        for blocks, reason in ((history_blocks, "UNRECONCILED_ASSESSMENT_HISTORY"),
                               (finding_blocks, "UNRESOLVED_MATERIAL_FINDING")):
            details = sorted({detail for key in bound for detail in blocks.get(key, [])})
            if details:
                return dict(result, reason=reason, blockers=details)
        if queue.base_commit(root) != meta["baseCommit"]:
            return dict(result, reason="FACTORY_PROJECTION_UNVERIFIED")
        provenance = {"baseCommit": meta["baseCommit"], "policyVersion": meta["policyVersion"],
                      "corpusDigest": meta["corpusDigest"], "sourceRegistryDigest": meta["sourceRegistryDigest"],
                      "propositionId": pid, "propositionDigest": mapping["propositionDigest"],
                      "assessmentIds": ids,
                      "assessments": [{"assessmentId": a["id"], "resultDigest": a["resultSha256"],
                                       "resultReference": a["resultReference"],
                                       "sourceDigests": a["sourceDigests"], "dependencyDigests": a["dependencyDigests"]}
                                      for a in assessments],
                      "assessmentReferences": {name: sorted(record_map[pid]["assessmentReferences"][name])
                                               for name in sorted({*POSITIVE, "productRelevance/construction"})},
                      "dependencyDigests": mapping["dependencyDigests"], "sourceDigests": mapping["sourceDigests"],
                      "evidence": mapping["evidence"], "authoritativeEvidence": authoritative,
                      "mappingDigest": approval["mappingDigest"],
                      "semanticReviewReference": approval["reviewReference"]}
        if len(assessments) == 1:
            provenance.update(assessmentId=ids[0], assessmentResultDigest=assessments[0]["resultSha256"],
                              assessmentResultReference=assessments[0]["resultReference"])
        return {"engineVersion": VERSION, "ruleId": rule_id, "asOf": as_of,
                "provenance": provenance, "mapping": mapping}
    except (ValueError, KeyError, TypeError, OSError, AttributeError):
        return dict(result, reason="INVALID_OR_UNAVAILABLE_EVALUATION_INPUT")


def evaluate(root, rule_id, facts, as_of):
    """Public research-only entry point: trusted checkout, explicit date, no caller approvals."""
    prepared = prepare(root, rule_id, as_of)
    if "mapping" not in prepared:
        return prepared
    mapping = prepared.pop("mapping")
    try:
        return dict(prepared, **evaluate_mapping(mapping, facts, as_of))
    except (ValueError, KeyError, TypeError, OSError, AttributeError):
        return {"engineVersion": VERSION, "ruleId": rule_id, "asOf": as_of,
                "state": UNKNOWN, "reason": "INVALID_OR_UNAVAILABLE_EVALUATION_INPUT"}
