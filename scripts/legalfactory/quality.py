"""LR7 multidimensional proposition quality (ADR 0061, docs/legal-knowledge/review/quality-dimensions.md).

Versioned quality assessments are separate, append-only records bound to a proposition digest and the digests of its
dependencies. They never change a proposition, a review result, the formal `review` decision or the readiness gate.
The projection combines machine-derived facts (readiness, evidence and graph verdicts, open findings, lifecycle,
legalValidity) with independent assessments on the current digest, keeps disagreement visible and turns stale or
unknown inputs into explicit UNKNOWN/STALE values. Pure functions over dictionaries; `load_assessments` is the only
file access. No clock (as-of dates are explicit), no network, no model calls."""
import collections
import datetime
import hashlib
import json
import pathlib
import re

from . import protocol

ASSESSMENT_VERSION = "1.0.0"
SUPPORTED_ASSESSMENT_VERSIONS = ("1.0.0",)
ASSESSMENTS = "docs/legal-knowledge/review/assessments"
DOMAINS_FILE = "docs/legal-knowledge/review/quality/product-domains.json"

DIMENSIONS = {
    "correctness": ("CORRECT", "INCORRECT", "PARTIALLY_CORRECT", "UNVERIFIED", "DISPUTED"),
    "contextCompleteness": ("COMPLETE", "PARTIAL", "MISSING", "UNKNOWN"),
    "evidenceCompleteness": ("COMPLETE", "PARTIAL", "MISSING", "CONTRADICTORY", "UNKNOWN"),
    "legalForce": ("IN_FORCE", "FUTURE", "REPEALED", "EXPIRED", "ANNULLED", "UNKNOWN"),
    "applicability": ("VERIFIED", "PARTIAL", "UNKNOWN", "NOT_APPLICABLE"),
    "atomicity": ("ATOMIC", "COMPOUND", "UNKNOWN"),
    "uniqueness": ("UNIQUE", "DUPLICATE", "OVERLAPPING", "UNKNOWN"),
    "logicalCompleteness": ("COMPLETE", "PARTIAL", "AMBIGUOUS", "UNKNOWN"),
}
UNKNOWN_OF = {"correctness": "UNVERIFIED"}  # every other dimension's unknown value is UNKNOWN
RELEVANCE = ("DIRECT", "CONDITIONAL", "INDIRECT", "CONTEXTUAL", "IRRELEVANT", "UNKNOWN")
REVIEW_STATUS = ("PENDING", "IN_REVIEW", "PASSED", "FAILED", "STALE", "BLOCKED")

# Structured subcodes and the existing primary finding codes each may be filed under. Older results stay valid.
SUBCODES = protocol.SUBCODES
# Remediation routes (quality-dimensions.md, "Findings and remediation").
REMEDIATIONS = ("NONE", "CORRECTION", "FULL_CONTEXT_REVIEW", "SOURCE_ACQUISITION", "HISTORICAL_VERIFICATION",
                "SEMANTIC_MERGE", "CONTEXT_CLASSIFICATION", "EXCLUDE", "DECISION_REASSESSMENT", "NEEDS_HUMAN")
# Actual reasons behind a legacy formal REJECTED decision. Relevance-only reasons are not legal defects.
REJECTION_CATEGORIES = {
    "OUTSIDE_PRODUCT_SCOPE": False,  # legally sound, of no use to the current product domain
    "ACTOR_OUTSIDE_DOMAIN": False,   # binds an authority, manufacturer, supplier or other actor, not the company
    "HISTORICAL_ONLY": False,        # past dates or a repealed text, kept as history
    "NON_SUBSTANTIVE": False,        # terminology, internal procedure of an authority, empowerment without duty
    "INCORRECT_INTERPRETATION": True,
    "EVIDENCE_DEFECT": True,         # quotation, extraction or missing source
    "DUPLICATE": False,
    "COMPOUND": True,
    "UNKNOWN": None,                 # reason could not be established; never read as legally correct or wrong
}
RETRIEVAL_MODES = ("ACTIONABLE", "CONTEXTUAL", "HISTORICAL", "RESTRICTED", "EXCLUDED")
BASIS = ("MACHINE", "REVIEW_RESULTS", "ASSESSMENT", "CONFLICT", "NONE")

ASSESSMENT_ID = re.compile(r"qa-[a-f0-9]{24}\Z")
DATE = re.compile(r"\d{4}-\d{2}-\d{2}\Z")
DOMAIN = re.compile(r"[a-z][a-z0-9-]{1,40}\Z")
_EVID = re.compile(r"e[1-9]\d*\Z")


class AssessmentError(ValueError):
    pass


def _keys(obj, required, optional=(), where="object"):
    if not isinstance(obj, dict):
        raise AssessmentError(f"{where} must be an object")
    missing, extra = set(required) - set(obj), set(obj) - set(required) - set(optional)
    if missing or extra:
        raise AssessmentError(f"{where}: missing {sorted(missing)} unexpected {sorted(extra)}")


def _text(value, where):
    if not isinstance(value, str) or not value.strip():
        raise AssessmentError(f"{where} must be a non-empty string")


def _list(value, pattern, where):
    if (not isinstance(value, list) or len(set(map(str, value))) != len(value)
            or not all(isinstance(v, str) and pattern.fullmatch(v) for v in value)):
        raise AssessmentError(f"{where} must be a list of distinct identifiers")


def _date(value, where):
    if not isinstance(value, str) or not DATE.fullmatch(value):
        raise AssessmentError(f"{where} must be a date YYYY-MM-DD")
    try:
        datetime.date.fromisoformat(value)
    except ValueError:
        raise AssessmentError(f"{where} is not a calendar date") from None


def load_domains(root):
    """{domainId: {status, title}} from the product-domain registry. Construction is the only current domain."""
    path = pathlib.Path(root) / DOMAINS_FILE
    data = json.loads(path.read_bytes())
    domains = {}
    for d in data["domains"]:
        if not DOMAIN.fullmatch(d["id"]) or d["status"] not in ("CURRENT", "CANDIDATE"):
            raise AssessmentError(f"bad product domain {d!r}")
        domains[d["id"]] = d
    if [k for k, v in domains.items() if v["status"] == "CURRENT"] != ["construction"]:
        raise AssessmentError("construction must be the only CURRENT product domain (ADR 0061)")
    return domains


def validate_subcode(code, subcode, where="finding"):
    if subcode not in SUBCODES:
        raise AssessmentError(f"{where}: unknown subcode {subcode!r}")
    if code not in SUBCODES[subcode]:
        raise AssessmentError(f"{where}: subcode {subcode} belongs under {' or '.join(SUBCODES[subcode])}, not {code}")


def _judgement(value, allowed, where):
    _keys(value, ["value", "rationale"], ["evidenceIds", "passageIds", "missingSources"], where)
    if value["value"] not in allowed:
        raise AssessmentError(f"{where}: value must be one of {list(allowed)}")
    _text(value["rationale"], f"{where}.rationale")
    _list(value.get("evidenceIds", []), _EVID, f"{where}.evidenceIds")
    _list(value.get("passageIds", []), protocol.PASSAGE, f"{where}.passageIds")
    ms = value.get("missingSources", [])
    if not isinstance(ms, list) or not all(isinstance(m, str) and m.strip() for m in ms):
        raise AssessmentError(f"{where}.missingSources must list non-empty strings")
    if value["value"] in ("CORRECT", "COMPLETE", "VERIFIED", "IN_FORCE", "ATOMIC", "UNIQUE") and not (
            value.get("evidenceIds") or value.get("passageIds")):
        raise AssessmentError(f"{where}: a positive value ({value['value']}) cites evidence or passage IDs")
    if value["value"] in ("MISSING",) and not ms:
        raise AssessmentError(f"{where}: MISSING names the missing sources")


def validate_item(item, where, domains):
    _keys(item, ["propositionId", "propositionSha256", "digestVersion", "dependencyDigests", "dimensions",
                 "remediation", "passages"], ["rejection", "findings", "canonicalId", "notes", "adjudicates"], where)
    if "adjudicates" in item:
        adj = item["adjudicates"]
        _keys(adj, ["assessmentIds", "rationale"], [], f"{where}.adjudicates")
        _list(adj["assessmentIds"], ASSESSMENT_ID, f"{where}.adjudicates.assessmentIds")
        if not adj["assessmentIds"]:
            raise AssessmentError(f"{where}.adjudicates names the conflicting assessments")
        _text(adj["rationale"], f"{where}.adjudicates.rationale")
    if not protocol.PROP_ID.fullmatch(str(item["propositionId"])) or not protocol.SHA.fullmatch(
            str(item["propositionSha256"])):
        raise AssessmentError(f"{where}: bad proposition ID or digest")
    if item["digestVersion"] != protocol.DIGEST_VERSION:
        raise AssessmentError(f"{where}: digestVersion must be {protocol.DIGEST_VERSION}")
    deps = item["dependencyDigests"]
    if not isinstance(deps, dict) or not all(protocol.PROP_ID.fullmatch(str(k)) and protocol.SHA.fullmatch(str(v))
                                             for k, v in deps.items()):
        raise AssessmentError(f"{where}: dependencyDigests maps proposition IDs to digests")
    dims = item["dimensions"]
    if not isinstance(dims, dict) or not set(dims) <= set(DIMENSIONS) | {"productRelevance"}:
        raise AssessmentError(f"{where}: unknown dimension {sorted(set(dims or {}) - set(DIMENSIONS))}")
    if not dims:
        raise AssessmentError(f"{where}: assesses at least one dimension")
    for name, value in dims.items():
        if name == "productRelevance":
            if not isinstance(value, dict) or not value:
                raise AssessmentError(f"{where}.productRelevance maps domain IDs to judgements")
            for dom, judgement in value.items():
                if dom not in domains:
                    raise AssessmentError(f"{where}.productRelevance: unknown domain {dom!r}")
                _judgement(judgement, RELEVANCE, f"{where}.productRelevance.{dom}")
        else:
            _judgement(value, DIMENSIONS[name], f"{where}.dimensions.{name}")
    if dims.get("uniqueness", {}).get("value") == "DUPLICATE":
        if not protocol.PROP_ID.fullmatch(str(item.get("canonicalId", ""))) or item["canonicalId"] == item["propositionId"]:
            raise AssessmentError(f"{where}: a DUPLICATE names its canonicalId (another proposition)")
    elif "canonicalId" in item:
        raise AssessmentError(f"{where}: canonicalId is only for a DUPLICATE")
    if item["remediation"] not in REMEDIATIONS:
        raise AssessmentError(f"{where}: unknown remediation")
    _list(item["passages"], protocol.PASSAGE, f"{where}.passages")
    if "rejection" in item:
        rej = item["rejection"]
        _keys(rej, ["category", "rationale"], [], f"{where}.rejection")
        if rej["category"] not in REJECTION_CATEGORIES:
            raise AssessmentError(f"{where}.rejection: unknown category")
        _text(rej["rationale"], f"{where}.rejection.rationale")
    findings = item.get("findings", [])
    if not isinstance(findings, list):
        raise AssessmentError(f"{where}.findings must be an array")
    seen = set()
    for n, f in enumerate(findings):
        fw = f"{where}.findings[{n}]"
        _keys(f, ["id", "code", "severity", "path", "explanation"], ["subcode", "evidenceIds", "missingSource"], fw)
        if not re.fullmatch(r"f[1-9]\d*", str(f["id"])) or f["id"] in seen:
            raise AssessmentError(f"{fw}: bad or duplicate id")
        seen.add(f["id"])
        if f["code"] not in protocol.FINDING_CODES or f["severity"] not in protocol.SEVERITIES:
            raise AssessmentError(f"{fw}: unknown code or severity")
        if "subcode" in f:
            validate_subcode(f["code"], f["subcode"], fw)
        if not isinstance(f["path"], str) or not f["path"].startswith("/"):
            raise AssessmentError(f"{fw}: path must be a JSON pointer")
        _text(f["explanation"], f"{fw}.explanation")
        _list(f.get("evidenceIds", []), _EVID, f"{fw}.evidenceIds")
        if f["code"] == "RELEVANCE" and f["severity"] in protocol.BLOCKING:
            raise AssessmentError(f"{fw}: a relevance-only finding is not a legal defect; use MINOR or INFO")
    _optional = item.get("notes")
    if _optional is not None:
        _text(_optional, f"{where}.notes")


def assessment_id(assessment):
    """qa- and the first 24 hex characters of SHA-256 over the canonical record without its ID."""
    body = {k: v for k, v in assessment.items() if k != "assessmentId"}
    raw = json.dumps(body, sort_keys=True, ensure_ascii=False, separators=(",", ":")).encode()
    return "qa-" + hashlib.sha256(raw).hexdigest()[:24]


def validate_assessment(a, domains):
    """Structural checks of one assessment record. Raises AssessmentError. Returns the record."""
    try:
        return _validate(a, domains)
    except AssessmentError:
        raise
    except (TypeError, KeyError, AttributeError, ValueError) as error:
        raise AssessmentError(f"malformed assessment ({type(error).__name__}: {error})") from None


def _validate(a, domains):
    _keys(a, ["schemaVersion", "assessmentId", "assessor", "baseCommit", "asOf", "policyVersion", "startedAt",
              "completedAt", "items"], ["notes"], "assessment")
    if a["schemaVersion"] not in SUPPORTED_ASSESSMENT_VERSIONS:
        raise AssessmentError("unsupported assessment schemaVersion")
    if not ASSESSMENT_ID.fullmatch(str(a["assessmentId"])) or a["assessmentId"] != assessment_id(a):
        raise AssessmentError("assessmentId must be qa- and the content hash (quality.assessment_id)")
    _keys(a["assessor"], ["family", "sessionId"], ["assignedBy"], "assessor")
    if a["assessor"]["family"] not in protocol.FAMILIES or not protocol.SESSION.fullmatch(str(a["assessor"]["sessionId"])):
        raise AssessmentError("assessor: unknown family or bad session")
    if not protocol.COMMIT.fullmatch(str(a["baseCommit"])):
        raise AssessmentError("bad baseCommit")
    _date(a["asOf"], "asOf")
    if not isinstance(a["policyVersion"], str) or not re.fullmatch(r"\d+\.\d+\.\d+", a["policyVersion"]):
        raise AssessmentError("policyVersion must be semver")
    if protocol._when(a["completedAt"], "completedAt") < protocol._when(a["startedAt"], "startedAt"):
        raise AssessmentError("completedAt precedes startedAt")
    if not isinstance(a["items"], list) or not a["items"]:
        raise AssessmentError("items must be a non-empty array")
    ids = [i.get("propositionId") if isinstance(i, dict) else None for i in a["items"]]
    if len(set(map(str, ids))) != len(ids):
        raise AssessmentError("a proposition appears at most once per assessment")
    for n, item in enumerate(a["items"]):
        validate_item(item, f"items[{n}]", domains)
    return a


def load_assessments(root, domains=None):
    """(entries, errors): [(file name, assessment)] and [{file, error}]. File name must be <assessmentId>.json."""
    root = pathlib.Path(root)
    domains = domains or load_domains(root)
    entries, errors = [], []
    directory = root / ASSESSMENTS
    for path in sorted(directory.glob("*.json")) if directory.is_dir() else []:
        try:
            a = validate_assessment(json.loads(path.read_bytes()), domains)
        except (AssessmentError, ValueError) as error:
            errors.append({"file": path.name, "error": str(error)})
            continue
        if path.name != f"{a['assessmentId']}.json":
            errors.append({"file": path.name, "error": f"file name must be {a['assessmentId']}.json"})
            continue
        entries.append((path.name, a))
    return entries, errors


def finalise(assessment):
    """Return the record with its content-derived assessmentId set."""
    out = dict(assessment)
    out["assessmentId"] = "qa-" + "0" * 24
    out["assessmentId"] = assessment_id(out)
    return out


# ---- machine-derived facts -------------------------------------------------------------------------------------

def legal_force(proposition, as_of):
    """(value, rationale) from evidence-backed legalValidity and lifecycle only; never from publisher dates."""
    life = (proposition.get("lifecycle") or {}).get("state", "ACTIVE")
    lv = proposition.get("legalValidity") or {}

    def known(key):
        d = lv.get(key) or {}
        return d.get("value") if d.get("status") == "KNOWN" and d.get("evidenceIds") else None

    repeal, until = known("repeal"), known("applicationUntil")
    start = known("applicationFrom") or known("entryIntoForce")
    if repeal and repeal <= as_of:
        return "REPEALED", f"legalValidity.repeal {repeal} (evidence-backed) on or before {as_of}"
    if until and until <= as_of:
        return "EXPIRED", f"legalValidity.applicationUntil {until} (exclusive, evidence-backed) on or before {as_of}"
    if life in ("HISTORICAL", "REPEALED"):
        return "UNKNOWN", f"lifecycle {life}; end date not evidence-backed in legalValidity"
    if start and start > as_of:
        return "FUTURE", f"applies from {start} (evidence-backed), after {as_of}"
    if start and start <= as_of:
        open_end = (lv.get("applicationUntil") or {}).get("status") in ("OPEN_ENDED", "KNOWN")
        if open_end:
            return "IN_FORCE", f"applies from {start}; end {'open-ended' if not until else until}; verified {lv.get('verifiedOn')}"
        return "UNKNOWN", f"applies from {start}; end date not recorded"
    return "UNKNOWN", "no evidence-backed legalValidity dates"


def _open_findings(results, pid, digest):
    out = []
    for r in results:
        for item in r["items"]:
            if item["propositionId"] != pid:
                continue
            if r["phase"] == "IMPROVEMENT" and item.get("outputSha256") != digest:
                continue
            if r["phase"] != "IMPROVEMENT" and item["inputSha256"] != digest:
                continue
            for f in item["findings"]:
                if f["severity"] in protocol.BLOCKING and f["resolution"] == "OPEN":
                    out.append(dict(f, session=r["actor"]["sessionId"]))
    return out


def _attested(results, pid, digest):
    """(attestation or None, unreadSources) of independent reviewer passes on `digest` (writers excluded)."""
    out = []
    excluded = protocol.writers(results, pid, digest)
    for r in results:
        if r["phase"] == "IMPROVEMENT" or r["actor"]["sessionId"] in excluded:
            continue
        for item in r["items"]:
            if item["propositionId"] == pid and item["inputSha256"] == digest and item["disposition"] == "PASS":
                out.append((item.get("attestation"), item.get("unreadSources", [])))
    return out


def review_status(rec, open_findings, conflict, in_review):
    """Computed, never stored as an editable claim."""
    if rec["ready"]:
        return "PASSED"
    if rec.get("stale"):
        return "STALE"
    if conflict or any("blocked" in r for r in rec["reasons"]):
        return "BLOCKED"
    if open_findings or rec["status"] == "REJECTED":
        return "FAILED"
    if in_review:
        return "IN_REVIEW"
    return "PENDING"


def _d(value, basis, rationale, sources=()):
    return {"value": value, "basis": basis, "rationale": rationale, "sources": list(sources)}


def machine_dimensions(rec, proposition, results, as_of, duplicate_ids=frozenset()):
    """Dimensions derived from deterministic facts and recorded review results on the current digest."""
    pid, digest = rec["id"], rec["digest"]
    findings = _open_findings(results, pid, digest)
    codes = collections.Counter(f["code"] for f in findings)
    subs = {f.get("subcode") for f in findings}
    passed = _attested(results, pid, digest)
    dims = {}
    life = rec["lifecycle"]
    # correctness
    if any(c in codes for c in ("MODALITY", "ACTOR", "QUANTITY", "TIME", "LOGIC", "AUTHORITY", "CURRENCY", "SCOPE")):
        dims["correctness"] = _d("INCORRECT", "REVIEW_RESULTS", f"open material findings {sorted(codes)} on this digest")
    elif any(c in codes for c in ("CONDITIONS", "EXCEPTIONS", "COVERAGE", "EVIDENCE")):
        dims["correctness"] = _d("PARTIALLY_CORRECT", "REVIEW_RESULTS", f"open material findings {sorted(codes)}")
    elif rec["ready"]:
        dims["correctness"] = _d("CORRECT", "REVIEW_RESULTS",
                                 f"independent passes met policy {rec.get('gatePolicy')} on this digest (reviewed scope only)")
    else:
        dims["correctness"] = _d("UNVERIFIED", "NONE", "no gate-meeting independent review on this digest")
    # evidence
    if rec["structural"] == "FAIL":
        dims["evidenceCompleteness"] = _d("PARTIAL", "MACHINE", "exact evidence validation failed or a source changed")
    elif "CONTRADICTORY_SOURCES" in subs:
        dims["evidenceCompleteness"] = _d("CONTRADICTORY", "REVIEW_RESULTS", "open CONTRADICTORY_SOURCES finding")
    elif "MISSING_SOURCE" in subs or any(f["code"] == "EVIDENCE" and f.get("missingSource") for f in findings):
        dims["evidenceCompleteness"] = _d("MISSING", "REVIEW_RESULTS", "open finding names a missing source")
    elif "EVIDENCE" in codes:
        dims["evidenceCompleteness"] = _d("PARTIAL", "REVIEW_RESULTS", "open material evidence finding")
    elif rec["ready"] and rec["structural"] == "PASS" and passed and all(
            a and a.get("evidenceRead") and not unread for a, unread in passed):
        dims["evidenceCompleteness"] = _d("COMPLETE", "REVIEW_RESULTS",
                                          "exact evidence check passed and every counted pass attests evidence read "
                                          "with no unread source (reviewed scope only)")
    else:
        dims["evidenceCompleteness"] = _d("UNKNOWN", "NONE",
                                          "exact quotation validation alone is not sufficient" if rec["structural"] == "PASS"
                                          else "evidence not validated")
    # context
    if codes.get("COVERAGE") or codes.get("EXCEPTIONS") or codes.get("CONDITIONS"):
        missing = subs & {"MISSING_CONTEXT", "MISSING_DEFINITION", "MISSING_EXCEPTION", "MISSING_CONDITION"}
        dims["contextCompleteness"] = _d("PARTIAL", "REVIEW_RESULTS",
                                         f"open findings on context {sorted(missing) or sorted(codes)}")
    elif rec["ready"] and passed and all(a and a.get("contextRead") for a, _ in passed):
        dims["contextCompleteness"] = _d("COMPLETE", "REVIEW_RESULTS",
                                         "every counted pass attests the context was read (reviewed scope only)")
    else:
        dims["contextCompleteness"] = _d("UNKNOWN", "NONE", "no attested full-context review on this digest")
    # legal force
    value, why = legal_force(proposition, as_of)
    dims["legalForce"] = _d(value, "MACHINE" if value != "UNKNOWN" else "NONE", why)
    # applicability (legal, not product relevance)
    if rec.get("applicability") == "VERIFIED":
        dims["applicability"] = _d("VERIFIED", "REVIEW_RESULTS", "a counted pass confirmed applicability for the stated facts")
    else:
        dims["applicability"] = _d("UNKNOWN", "NONE", "applicability not confirmed by a counted pass")
    # atomicity
    if life == "SPLIT" or codes.get("ATOMICITY"):
        dims["atomicity"] = _d("COMPOUND", "MACHINE" if life == "SPLIT" else "REVIEW_RESULTS",
                               "lifecycle SPLIT" if life == "SPLIT" else "open ATOMICITY finding")
    elif rec["ready"]:
        dims["atomicity"] = _d("ATOMIC", "REVIEW_RESULTS", "passed the ATOMICITY checklist item on this digest")
    else:
        dims["atomicity"] = _d("UNKNOWN", "NONE", "not assessed")
    # uniqueness: duplicate candidates are advisory and never prove a duplicate
    if life == "MERGED":
        dims["uniqueness"] = _d("DUPLICATE", "MACHINE", "lifecycle MERGED")
    else:
        why = "advisory duplicate candidate; semantic review required" if pid in duplicate_ids else "not assessed"
        dims["uniqueness"] = _d("UNKNOWN", "NONE", why)
    # logic
    if codes.get("LOGIC"):
        dims["logicalCompleteness"] = _d("AMBIGUOUS", "REVIEW_RESULTS", "open LOGIC finding")
    elif rec["ready"]:
        dims["logicalCompleteness"] = _d("COMPLETE", "REVIEW_RESULTS", "passed the LOGIC checklist item (reviewed scope)")
    else:
        dims["logicalCompleteness"] = _d("UNKNOWN", "NONE", "not assessed")
    return dims, findings


# ---- assessments on the current state ---------------------------------------------------------------------------

def _usable(entries, pid, digest, digests, excluded):
    """Assessment items for pid split into (current, stale). An item from an excluded (authoring) session is ignored."""
    current, stale = [], []
    for _, a in entries:
        for item in a["items"]:
            if item["propositionId"] != pid:
                continue
            if a["assessor"]["sessionId"] in excluded:
                continue
            row = (a, item)
            deps_ok = all(digests.get(t) == d for t, d in item["dependencyDigests"].items())
            (current if item["propositionSha256"] == digest and deps_ok else stale).append(row)
    return current, stale


def combine(values, dim):
    """One value from independent assessments: agreement wins, disagreement is a visible conflict."""
    distinct = sorted({v for v in values})
    if len(distinct) == 1:
        return distinct[0], False
    return ("DISPUTED" if dim == "correctness" else "UNKNOWN"), True


def project(rec, proposition, results, entries, digests, as_of, domains, authors=(), duplicate_ids=frozenset(),
            claimed=frozenset()):
    """Quality projection of one record. Never authoritative over evidence or review results."""
    pid, digest = rec["id"], rec["digest"]
    dims, findings = machine_dimensions(rec, proposition, results, as_of, duplicate_ids)
    excluded = set(authors) | protocol.writers(results, pid, digest)
    current, stale = _usable(entries, pid, digest, digests, excluded)
    conflicts = []
    assessed = collections.defaultdict(list)
    relevance = collections.defaultdict(list)
    rejection = []
    remediation = []
    a_findings = []
    # Adjudication: an independent later session that names conflicting assessments replaces their values for
    # exactly the keys it states itself. It cannot adjudicate its own assessment; earlier files stay unchanged.
    sessions = {a["assessmentId"]: a["assessor"]["sessionId"] for a, _ in current}
    suppressed = collections.defaultdict(set)
    adjudications = []
    for a, item in current:
        adj = item.get("adjudicates")
        if not adj:
            continue
        named = [i for i in adj["assessmentIds"] if i in sessions and sessions[i] != a["assessor"]["sessionId"]]
        # A party to the conflict is no adjudicator: it must name at least two assessments of two other sessions.
        if len({sessions[i] for i in named}) < 2:
            named = []
        keys = {k for k in item["dimensions"] if k != "productRelevance"}
        keys |= {f"productRelevance.{d}" for d in item["dimensions"].get("productRelevance", {})}
        keys |= {"rejection"} if "rejection" in item else set()
        for i in named:
            suppressed[i] |= keys
        if named:
            adjudications.append({"assessment": a["assessmentId"], "adjudicated": sorted(named), "keys": sorted(keys)})
    for a, item in current:
        off = suppressed.get(a["assessmentId"], set())
        for name, j in item["dimensions"].items():
            if name == "productRelevance":
                for dom, rj in j.items():
                    if f"productRelevance.{dom}" not in off:
                        relevance[dom].append((rj["value"], a["assessmentId"]))
            elif name not in off:
                assessed[name].append((j["value"], a["assessmentId"], j["rationale"]))
        if "rejection" in item and "rejection" not in off:
            rejection.append((item["rejection"]["category"], a["assessmentId"]))
        remediation.append(item["remediation"])
        a_findings += [dict(f, assessment=a["assessmentId"]) for f in item.get("findings", [])]
    for name, rows in assessed.items():
        value, conflict = combine([v for v, _, _ in rows], name)
        machine = dims.get(name, {}).get("value")
        # A machine fact that shows a defect is never overridden by a positive assessment.
        if machine in ("INCORRECT", "PARTIAL", "MISSING", "CONTRADICTORY", "COMPOUND", "AMBIGUOUS", "REPEALED",
                       "EXPIRED") and value != machine:
            conflict = True
            value = "DISPUTED" if name == "correctness" else machine
        if conflict:
            conflicts.append({"dimension": name, "values": sorted({v for v, _, _ in rows} | ({machine} if machine else set())),
                              "assessments": sorted({i for _, i, _ in rows})})
        dims[name] = _d(value, "CONFLICT" if conflict else "ASSESSMENT",
                        "; ".join(sorted({r for _, _, r in rows}))[:500], sorted({i for _, i, _ in rows}))
    rel = {}
    for dom in sorted(domains):
        rows = relevance.get(dom, [])
        if not rows:
            rel[dom] = {"value": "UNKNOWN", "basis": "NONE", "sources": []}
            continue
        values = sorted({v for v, _ in rows})
        conflict = len(values) > 1
        if conflict:
            conflicts.append({"dimension": f"productRelevance.{dom}", "values": values,
                              "assessments": sorted({i for _, i in rows})})
        rel[dom] = {"value": "UNKNOWN" if conflict else values[0], "basis": "CONFLICT" if conflict else "ASSESSMENT",
                    "sources": sorted({i for _, i in rows})}
    cats = sorted({c for c, _ in rejection})
    rej = None
    if rec["status"] == "REJECTED":
        if len(cats) == 1:
            rej = {"category": cats[0], "verified": True, "legalDefect": REJECTION_CATEGORIES[cats[0]],
                   "sources": sorted({i for _, i in rejection})}
        else:
            # Assessors who disagree on the category may still agree that it is (not) a legal defect.
            defects = {REJECTION_CATEGORIES[c] for c in cats}
            rej = {"category": "UNKNOWN", "verified": False,
                   "legalDefect": defects.pop() if len(defects) == 1 else None,
                   "sources": sorted({i for _, i in rejection}),
                   **({"conflict": cats} if cats else {})}
            if cats:
                conflicts.append({"dimension": "rejection", "values": cats, "assessments": rej["sources"]})
    conflict_disposition = any("CONFLICT" in r or "NEEDS_HUMAN" in r for r in rec["reasons"])
    status = review_status(rec, findings, conflict_disposition, pid in claimed)
    material = [f for f in a_findings if f["severity"] in protocol.BLOCKING]
    out = {
        "id": pid, "digest": digest, "dimensions": {k: dims[k] for k in DIMENSIONS}, "productRelevance": rel,
        "reviewStatus": status, "rejection": rej, "conflicts": conflicts,
        "openMaterialFindings": len(findings), "assessmentMaterialFindings": len(material),
        "assessments": sorted({a["assessmentId"] for a, _ in current}),
        "staleAssessments": sorted({a["assessmentId"] for a, _ in stale}),
        "remediation": sorted(set(remediation)) or [], "adjudications": adjudications,
    }
    out["mode"], out["modeReasons"] = retrieval_mode(rec, out, as_of)
    return out


def retrieval_mode(rec, q, as_of, domain="construction"):
    """Computed retrieval mode for the domain (quality-dimensions.md, "Agent retrieval and metrics").

    No mode is a compliance certification or permission to create an executable rule (ADR 0025)."""
    d = {k: v["value"] for k, v in q["dimensions"].items()}
    reasons = []
    life = rec["lifecycle"]
    if life in ("HISTORICAL", "REPEALED") or d["legalForce"] in ("REPEALED", "EXPIRED", "ANNULLED"):
        if rec["ready"] or rec["status"] == "RESEARCH_REVIEWED":
            return "HISTORICAL", [f"lifecycle {life}" if life != "ACTIVE" else f"legal force {d['legalForce']} at {as_of}"]
    if life in ("SPLIT", "MERGED", "SUPERSEDED"):
        return "RESTRICTED", [f"lifecycle {life}: use successors {rec['successorIds']}"]
    if rec["status"] == "REJECTED":
        rej = q["rejection"] or {}
        if rej.get("verified") and rej.get("category") in ("NON_SUBSTANTIVE",) and q["productRelevance"].get(
                domain, {}).get("value") == "IRRELEVANT":
            return "EXCLUDED", ["verified non-substantive and irrelevant; formal REJECTED kept"]
        reasons.append("formal status REJECTED (stays restricted until a versioned policy decision on contextual release)")
    if not rec["ready"]:
        reasons.append("not factory-ready: " + "; ".join(rec["reasons"][:3]))
    if q["reviewStatus"] in ("STALE", "BLOCKED", "FAILED"):
        reasons.append(f"review status {q['reviewStatus']}")
    if d["correctness"] in ("INCORRECT", "DISPUTED", "PARTIALLY_CORRECT"):
        reasons.append(f"correctness {d['correctness']}")
    if q["conflicts"]:
        reasons.append("unresolved assessment conflict")
    if q["openMaterialFindings"] or q["assessmentMaterialFindings"]:
        reasons.append("open material findings")
    if reasons:
        return "RESTRICTED", reasons
    rel = q["productRelevance"].get(domain, {}).get("value", "UNKNOWN")
    if rel in ("CONTEXTUAL", "INDIRECT"):
        return "CONTEXTUAL", [f"{domain} relevance {rel}: legally verified context, not a duty of the user"]
    if rel == "IRRELEVANT":
        return "CONTEXTUAL", [f"{domain} relevance IRRELEVANT; verified content kept as context"]
    if d["legalForce"] == "FUTURE":
        return "CONTEXTUAL", [f"applies after {as_of}"]
    if d["legalForce"] != "IN_FORCE":
        return "RESTRICTED", [f"legal force {d['legalForce']} at {as_of}: actionable research requires verified force"]
    return "ACTIONABLE", ["factory-ready, in force at the as-of date; applicability must still be confirmed for the scenario"]


def project_corpus(snap, results, entries, as_of, domains, duplicate_ids=frozenset(), claimed=frozenset()):
    digests = {i: r["digest"] for i, r in snap["records"].items()}
    out = {}
    for pid in sorted(snap["records"]):
        rec = snap["records"][pid]
        out[pid] = project(rec, snap["raw"][pid], results, entries, digests, as_of, domains,
                           duplicate_ids=duplicate_ids, claimed=claimed)
    return out
