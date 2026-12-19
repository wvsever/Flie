"""Deterministic, read-only applicability kernel. No runtime rule activation (ADR 0025).
Only a separately authorized, independently reviewed catalogue may supply executable rules.
"""
import datetime
import pathlib

from . import finding_ledger, quality, queue, rejection_inventory, retrieval, results

UNKNOWN = "UNKNOWN"
KINDS = {"OBLIGATION", "PROHIBITION", "PERMISSION", "EXEMPTION", "DEADLINE", "CONDITIONAL_REQUIREMENT"}
# Intentionally empty: research readiness is not semantic-equivalence approval.
# Entries require a separate owner-authorized ADR and independent review of the exact rule.
APPROVED_RULES = ()


def _date(value):
    if not isinstance(value, str):
        raise ValueError("not a date")
    day = datetime.date.fromisoformat(value)
    if day.isoformat() != value:
        raise ValueError("not a canonical date")
    return day


def _typed(value, kind):
    if kind == "boolean" and type(value) is bool:
        return value
    if kind == "integer" and type(value) is int:
        return value
    if kind == "text" and isinstance(value, str) and value and value != UNKNOWN:
        return value
    if kind == "date":
        return _date(value)
    raise ValueError("missing or invalid typed value")


def _validate(node, depth=0):
    """Validate the entire bounded expression before reading facts, including dead branches."""
    if depth > 24 or not isinstance(node, dict):
        raise ValueError("invalid expression")
    op = node.get("op")
    if op == "constant" and set(node) == {"op", "value"} and type(node["value"]) is bool:
        return
    if op in ("all", "any") and set(node) == {"op", "args"}:
        args = node["args"]
        if not isinstance(args, list) or not 1 <= len(args) <= 64:
            raise ValueError("invalid operands")
        for child in args:
            _validate(child, depth + 1)
        return
    if op == "not" and set(node) == {"op", "arg"}:
        _validate(node["arg"], depth + 1)
        return
    if op in ("eq", "lt", "le", "gt", "ge") and set(node) == {"op", "fact", "type", "value"}:
        if not isinstance(node["fact"], str) or not node["fact"] or len(node["fact"]) > 128:
            raise ValueError("invalid fact")
        if op != "eq" and node["type"] not in ("integer", "date"):
            raise ValueError("unordered type")
        _typed(node["value"], node["type"])
        return
    raise ValueError("unsupported expression")


def _truth(node, facts, trace):
    op = node["op"]
    if op == "constant":
        return node["value"]
    if op == "not":
        value = _truth(node["arg"], facts, trace)
        return UNKNOWN if value == UNKNOWN else not value
    if op in ("all", "any"):
        values = [_truth(child, facts, trace) for child in node["args"]]
        decisive = False if op == "all" else True
        if decisive in values:
            return decisive
        return UNKNOWN if UNKNOWN in values else not decisive
    key = node["fact"]
    try:
        actual = _typed(facts.get(key), node["type"])
        expected = _typed(node["value"], node["type"])
        if op == "eq":
            value = actual == expected
        elif op == "lt":
            value = actual < expected
        elif op == "le":
            value = actual <= expected
        elif op == "gt":
            value = actual > expected
        else:
            value = actual >= expected
    except (ValueError, TypeError):
        value = UNKNOWN
    trace.append({"fact": key, "operator": op, "result": value})
    return value


def _evaluate(rule, facts, as_of):
    """Pure kernel for a vetted rule body; also used with synthetic regression fixtures."""
    out = {"status": UNKNOWN, "kind": rule.get("kind"), "trace": [], "asOf": as_of,
           "compliance": UNKNOWN}
    try:
        day = _date(as_of)
        start = _date(rule["validFrom"])
        end = _date(rule["validUntil"])  # no implicit open end
        if start >= end or not start <= day < end:
            return dict(out, reason="RULE_PERIOD_NOT_VERIFIED")
        if rule["kind"] not in KINDS or not isinstance(rule["action"], str) or not rule["action"].strip():
            raise ValueError("invalid legal effect")
        _validate(rule["condition"])
        _validate(rule["exception"])
        if rule["kind"] == "DEADLINE" and "deadline" not in rule:
            raise ValueError("deadline missing")
        if "deadline" in rule:
            spec = rule["deadline"]
            if not isinstance(spec, dict) or set(spec) != {"eventFact", "calendarDays"}:
                raise ValueError("invalid deadline")
            if not isinstance(spec["eventFact"], str) or not spec["eventFact"]:
                raise ValueError("invalid deadline fact")
            if type(spec["calendarDays"]) is not int or not -36600 <= spec["calendarDays"] <= 36600:
                raise ValueError("invalid deadline offset")
        scope = _truth(rule["condition"], facts, out["trace"])
        exception = _truth(rule["exception"], facts, out["trace"])
        if scope is False:
            return dict(out, status="NOT_APPLICABLE", reason="CONDITION_FALSE")
        if scope == UNKNOWN or exception == UNKNOWN:
            return dict(out, reason="FACT_UNKNOWN")
        if exception is True:
            return dict(out, status="EXEMPT", reason="EXCEPTION_TRUE")
        deadline = None
        if "deadline" in rule:
            spec = rule["deadline"]
            try:
                deadline = (_date(facts.get(spec["eventFact"])) +
                            datetime.timedelta(days=spec["calendarDays"])).isoformat()
            except (ValueError, OverflowError, TypeError):
                return dict(out, reason="DEADLINE_FACT_UNKNOWN")
        return dict(out, status="APPLICABLE", reason="CONDITIONS_VERIFIED", action=rule["action"],
                    deadline=deadline)
    except (ValueError, KeyError, TypeError, RecursionError):
        return dict(out, reason="INVALID_RULE")


def _gate(rule, row, record, report, observations, as_of, domain):
    """An independently approved catalogue entry is necessary but never sufficient."""
    if report.get("asOf") != as_of or report.get("evidenceValidationPerformed") is not True:
        return "PROJECTION_NOT_VERIFIED"
    if report.get("invalidAssessments") or report.get("invalidResults"):
        return "INVALID_REVIEW_HISTORY"
    if domain not in retrieval.COMMITTED or report.get("domains", {}).get(domain) != "CURRENT":
        return "DOMAIN_NOT_AUTHORIZED"
    if retrieval.mode(row, as_of, domain)[0] != "ACTIONABLE":
        return "RETRIEVAL_RESTRICTED"
    binding = rule["binding"]
    if (binding["propositionDigest"] != row["digest"] or binding["propositionId"] != row["id"]
            or binding["policyVersion"] != report["policyVersion"]
            or binding["sourceRegistryDigest"] != report["sourceRegistryDigest"]
            or binding["corpusDigest"] != report["corpusDigest"]
            or binding["evidence"] != row["evidence"]):
        return "BINDING_CHANGED"
    if not row["evidence"] or not set(row["sourceAuthorities"]) & {"LEGISLATION", "CAO", "CASE_LAW"}:
        return "AUTHORITATIVE_EVIDENCE_MISSING"
    if any(not e.split("#", 1)[-1] or "#" not in e for e in row["evidence"]):
        return "PASSAGE_MISSING"
    required = {"correctness": "CORRECT", "contextCompleteness": "COMPLETE",
                "evidenceCompleteness": "COMPLETE", "legalForce": "IN_FORCE",
                "applicability": "VERIFIED", "atomicity": "ATOMIC",
                "uniqueness": "UNIQUE", "logicalCompleteness": "COMPLETE"}
    if any(row["dimensions"].get(k) != v for k, v in required.items()):
        return "QUALITY_INCOMPLETE"
    current = [a for a in record["assessments"] if quality.assessment_current(a, as_of)
               and a.get("lifecycleStage") == "INDEPENDENT_ACCEPTANCE"
               and a.get("propositionDigest") == row["digest"]]
    if not current or sorted(a["id"] for a in current) != binding["assessmentIds"]:
        return "INDEPENDENT_ACCEPTANCE_CHANGED"
    if any(o["propositionId"] == row["id"] and o["closureVerified"] is not True for o in observations):
        return "UNRESOLVED_MATERIAL_FINDING"
    if rule["kind"] != row["kind"]:
        return "MODALITY_CHANGED"
    return None


def evaluate(root, rule_id, facts, as_of, domain="construction"):
    """Read-only evaluation from the repository, not a caller-supplied rule or verdict.
    No fact or result writes, no filing, no compliance certification, no automatic rule promotion.
    """
    unknown = {"status": UNKNOWN, "compliance": UNKNOWN, "ruleId": rule_id, "asOf": as_of}
    matches = [r for r in APPROVED_RULES if r["id"] == rule_id]
    if len(matches) != 1:
        return dict(unknown, reason="NO_AUTHORIZED_RULE")
    rule = matches[0]
    try:
        _date(as_of)
        root = pathlib.Path(root)
        cache = root / retrieval.EVIDENCE_CACHE
        cache.parent.mkdir(parents=True, exist_ok=True)
        report = quality.build(root, as_of, evidence_cache=cache)
        _, rows = retrieval._from_fresh_report(root, report)
        pid = rule["binding"]["propositionId"]
        row = next(r for r in rows if r["id"] == pid)
        record = next(r for r in report["records"] if r["propositionId"] == pid)
        entries, errors = results.load_results(root / queue.RESULTS)
        if errors:
            return dict(unknown, reason="INVALID_REVIEW_HISTORY")
        history = rejection_inventory._index_results(entries)
        observations = finding_ledger.build(report, [], history)["observations"]
        reason = _gate(rule, row, record, report, observations, as_of, domain)
        if reason:
            return dict(unknown, reason=reason)
        return dict(_evaluate(rule, facts, as_of), ruleId=rule_id, ruleDigest=queue.sha(rule),
                    provenance=rule["binding"], baseCommit=report["baseCommit"])
    except (ValueError, KeyError, TypeError, StopIteration, OSError):
        return dict(unknown, reason="VERIFICATION_UNAVAILABLE")
