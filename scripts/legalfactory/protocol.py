"""LR1 review protocol: vocabularies, review-result validation and the factory readiness gate (ADR 0058).

Pure functions over dictionaries. No model calls, no network, no file writes."""
import datetime
import re

from . import policy as policy_mod

PROTOCOL_VERSION = "1.0.0"  # the legacy version; existing result files and their package IDs stay valid
RESULT_VERSION = "1.0.0"
CURRENT_PROTOCOL_VERSION = "1.1.0"  # new packages and results (policy-bound, attested)
SUPPORTED_VERSIONS = ("1.0.0", "1.1.0")
LEGACY_POLICY = "1.0.0"  # results without policyVersion count as made under this policy
APPLICABILITY = ("CONFIRMED", "NOT_APPLICABLE", "NOT_CHECKED")
CHECK_KINDS = ("EVIDENCE", "GRAPH", "SCHEMA", "OTHER")
CHANGE_KINDS = ("SUBSTANTIVE", "NON_MATERIAL", "STALE_LIMITATION")
RESOLVED_STATES = ("RESOLVED", "BOUNDED", "DISMISSED")
DEPENDENCY_TYPES = ("DEPENDS_ON", "EXCEPTION_TO", "DEFINES")
DIGEST_VERSION = "2"
FINDING_CODES = ("EVIDENCE", "MODALITY", "ATOMICITY", "ACTOR", "SCOPE", "CONDITIONS", "EXCEPTIONS", "LOGIC",
                 "QUANTITY", "TIME", "AUTHORITY", "CURRENCY", "GRAPH", "RELEVANCE", "COVERAGE", "SELF_REVIEW")
SEVERITIES = ("CRITICAL", "MAJOR", "MINOR", "INFO")
BLOCKING = {"CRITICAL", "MAJOR"}
DISPOSITIONS = ("PASS", "CORRECT", "SPLIT", "MERGE", "SUPERSEDE", "INCOMPLETE", "CONFLICT", "REJECT", "NEEDS_HUMAN")
RESOLUTIONS = ("OPEN", "RESOLVED", "BOUNDED", "DISMISSED")
ROOT_CAUSES = ("MISREAD_TEXT", "MISSING_CONTEXT", "STALE_VERSION", "COMPOUND", "OVERGENERALISED", "TRANSLATION",
               "EXTRACTION", "GUIDANCE_AS_LAW", "STALE_NOTE", "OTHER")
PHASES = ("INITIAL_REVIEW", "IMPROVEMENT", "FINAL_REVIEW")
REVIEWER_FAMILIES = ("Fable", "Opus")  # protocol 1.0.0 reviewers (D-17105b00, D-9583b168); 1.1.0 follows the policy
FAMILIES = REVIEWER_FAMILIES + ("Sonnet", "Haiku", "GPT-6.2")  # GPT-6.2 reviewer eligibility is policy-bound; existing improvement results remain valid
OUTCOMES = ("YIELDED_CLAIMS", "NO_RELEVANT_CLAIM", "DUPLICATE", "BLOCKED", "CONTEXT_ONLY")
PRIORITIES = ("P0", "P1", "P2", "P3", "UNKNOWN")

PROP_ID = re.compile(r"lk-[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}\Z")
SHA = re.compile(r"[a-f0-9]{64}\Z")
COMMIT = re.compile(r"[a-f0-9]{40}\Z")
SESSION = re.compile(r"[A-Za-z0-9_.:-]{4,128}\Z")
PACKAGE = re.compile(r"lp-[a-f0-9]{24}\Z")
PASSAGE = re.compile(r"p-[a-f0-9]{24}\Z")
REGISTER = re.compile(r"(REG|Q|D|LEG)-[a-f0-9-]{36}\Z")


class ProtocolError(ValueError):
    pass


def _keys(obj, required, optional=(), where="object"):
    if not isinstance(obj, dict):
        raise ProtocolError(f"{where} must be an object")
    missing = set(required) - set(obj)
    extra = set(obj) - set(required) - set(optional)
    if missing or extra:
        raise ProtocolError(f"{where}: missing {sorted(missing)} unexpected {sorted(extra)}")


def _text(value, where, empty=False):
    if not isinstance(value, str) or (not empty and not value.strip()):
        raise ProtocolError(f"{where} must be a non-empty string")


DATE_TIME = re.compile(r"\d{4}-\d{2}-\d{2}[Tt]\d{2}:\d{2}:\d{2}(\.\d+)?([Zz]|[+-]\d{2}:\d{2})\Z")


def _number(value, where, integer=False):
    ok = isinstance(value, int) if integer else isinstance(value, (int, float))
    if isinstance(value, bool) or not ok or value < 0 or value != value:
        raise ProtocolError(f"{where} must be a non-negative {'integer' if integer else 'number'}")


def _optional_text(obj, key, where, empty=True):
    if key in obj:
        _text(obj[key], f"{where}.{key}", empty=empty)


def _when(value, where):
    if not isinstance(value, str) or not DATE_TIME.fullmatch(value):
        raise ProtocolError(f"{where} must be an RFC 3339 date-time")
    try:
        moment = datetime.datetime.fromisoformat(value.replace("Z", "+00:00").replace("z", "+00:00").replace("t", "T"))
    except ValueError:
        raise ProtocolError(f"{where} must be an ISO date-time") from None
    if moment.tzinfo is None:
        raise ProtocolError(f"{where} needs a time zone")
    return moment


def validate_finding(f, where, ctx=None):
    new = bool(ctx and ctx["version"] != "1.0.0")
    _keys(f, ["id", "code", "severity", "path", "explanation", "resolution"],
          ["evidenceIds", "missingSource", "proposedCorrection", "rootCause"]
          + (["resolutionNote", "resolutionEvidence"] if new else []), where)
    if not re.fullmatch(r"f[1-9]\d*", str(f["id"])):
        raise ProtocolError(f"{where}: bad finding id")
    if f["code"] not in FINDING_CODES or f["severity"] not in SEVERITIES or f["resolution"] not in RESOLUTIONS:
        raise ProtocolError(f"{where}: unknown code, severity or resolution")
    if not isinstance(f["path"], str) or not f["path"].startswith("/"):
        raise ProtocolError(f"{where}: path must be a JSON pointer")
    _text(f["explanation"], f"{where}.explanation")
    _optional_text(f, "missingSource", where, empty=False)
    _optional_text(f, "proposedCorrection", where)
    if "rootCause" in f and f["rootCause"] not in ROOT_CAUSES:
        raise ProtocolError(f"{where}: unknown root cause")
    ids = f.get("evidenceIds", [])
    if not isinstance(ids, list) or len(set(map(str, ids))) != len(ids) or not all(re.fullmatch(r"e[1-9]\d*", str(i)) for i in ids):
        raise ProtocolError(f"{where}: bad evidenceIds")
    if f["code"] == "EVIDENCE" and f["severity"] in BLOCKING and not ids and "missingSource" not in f:
        raise ProtocolError(f"{where}: a material evidence finding names the evidence or the missing source")
    if new:
        _optional_text(f, "resolutionNote", where, empty=False)
        if "resolutionEvidence" in f:
            refs = f["resolutionEvidence"]
            if (not isinstance(refs, list) or len(set(map(str, refs))) != len(refs)
                    or not all(isinstance(r, str) and (re.fullmatch(r"e[1-9]\d*", r) or PASSAGE.fullmatch(r))
                               for r in refs)):
                raise ProtocolError(f"{where}: resolutionEvidence lists evidence IDs (e1) or passage IDs (p-...)")
        if (ctx["phase"] == "IMPROVEMENT" and f["severity"] in BLOCKING and f["resolution"] in RESOLVED_STATES
                and (not f.get("resolutionNote", "").strip() or not f.get("resolutionEvidence"))):
            raise ProtocolError(f"{where}: a {f['severity']} finding marked {f['resolution']} needs resolutionNote "
                                f"and resolutionEvidence")


def validate_attestation(a, item, ctx, where, passing=True):
    _keys(a, ["propositionSha256", "policyVersion", "evidenceRead", "contextRead", "applicability", "blind"],
          ["applicabilityBasis"], where)
    if a["propositionSha256"] != item["inputSha256"]:
        raise ProtocolError(f"{where}: attestation binds a different digest than the item")
    if a["policyVersion"] != ctx["policyVersion"]:
        raise ProtocolError(f"{where}: attestation policyVersion differs from the result's")
    for key in ("evidenceRead", "contextRead", "blind"):
        if not isinstance(a[key], bool):
            raise ProtocolError(f"{where}.{key} must be a boolean")
    if passing and not (a["evidenceRead"] and a["contextRead"]):
        raise ProtocolError(f"{where}: a PASS attests that evidence and context were read")
    if a["applicability"] not in APPLICABILITY:
        raise ProtocolError(f"{where}: unknown applicability")
    if a["applicability"] != "NOT_CHECKED":
        _text(a.get("applicabilityBasis"), f"{where}.applicabilityBasis")
    elif "applicabilityBasis" in a:
        _text(a["applicabilityBasis"], f"{where}.applicabilityBasis", empty=True)
    # blind means: made without seeing other sessions' conclusions on this digest. A final review of a new
    # revision can be blind too, and P0 under policy 2.0.0 requires it.


def validate_item(item, phase, where, ctx=None):
    ctx = ctx or {"version": "1.0.0", "phase": phase, "role": None, "policyVersion": None}
    new = ctx["version"] != "1.0.0"
    _keys(item, ["propositionId", "inputSha256", "digestVersion", "disposition", "findings", "passages"],
          ["outputSha256", "successorIds", "unreadSources", "registerLinks", "notes"]
          + (["attestation", "dependencyDigests", "changeKind", "findingMappings"] if new else []), where)
    if not PROP_ID.fullmatch(str(item["propositionId"])) or not SHA.fullmatch(str(item["inputSha256"])):
        raise ProtocolError(f"{where}: bad proposition ID or input digest")
    if item["digestVersion"] != DIGEST_VERSION:
        raise ProtocolError(f"{where}: digestVersion must be {DIGEST_VERSION}")
    if item["disposition"] not in DISPOSITIONS:
        raise ProtocolError(f"{where}: unknown disposition")
    if phase == "IMPROVEMENT":
        if not SHA.fullmatch(str(item.get("outputSha256", ""))):
            raise ProtocolError(f"{where}: an improvement records its output digest")
    elif "outputSha256" in item:
        raise ProtocolError(f"{where}: a review does not write a revision")
    seen = set()
    if not isinstance(item["findings"], list):
        raise ProtocolError(f"{where}: findings must be an array")
    for n, f in enumerate(item["findings"]):
        validate_finding(f, f"{where}.findings[{n}]", ctx)
        if f["id"] in seen:
            raise ProtocolError(f"{where}: duplicate finding id")
        seen.add(f["id"])
    if "findingMappings" in item:
        mappings = item["findingMappings"]
        if phase != "IMPROVEMENT" or not new or not isinstance(mappings, list) or not mappings:
            raise ProtocolError(f"{where}: findingMappings requires a 1.1.0 improvement")
        observations = set()
        for n, m in enumerate(mappings):
            loc = f"{where}.findingMappings[{n}]"
            _keys(m, ["observationId", "originResultReference", "originResultSha256",
                      "originFindingId", "originFindingSha256", "improvementFindingId"], (), loc)
            _text(m["originResultReference"], loc + ".originResultReference")
            if (not re.fullmatch(r"lf-[a-f0-9]{64}", str(m["observationId"])) or
                    not SHA.fullmatch(str(m["originResultSha256"])) or
                    not SHA.fullmatch(str(m["originFindingSha256"])) or
                    not re.fullmatch(r"f[1-9]\d*", str(m["originFindingId"])) or
                    m["improvementFindingId"] not in seen):
                raise ProtocolError(f"{loc}: invalid finding mapping")
            if m["observationId"] in observations:
                raise ProtocolError(f"{loc}: duplicate observation mapping")
            observations.add(m["observationId"])
    open_blocking = [f for f in item["findings"] if f["severity"] in BLOCKING and f["resolution"] == "OPEN"]
    if item["disposition"] == "PASS" and open_blocking and phase != "IMPROVEMENT":
        raise ProtocolError(f"{where}: PASS with an open CRITICAL or MAJOR finding")
    successors = item.get("successorIds", [])
    if not isinstance(successors, list):
        raise ProtocolError(f"{where}: successorIds must be an array")
    _optional_text(item, "notes", where)
    unread = item.get("unreadSources", [])
    if not isinstance(unread, list):
        raise ProtocolError(f"{where}: unreadSources must be an array")
    for n, u in enumerate(unread):
        _text(u, f"{where}.unreadSources[{n}]")
    links = item.get("registerLinks", [])
    if not isinstance(links, list) or len(set(map(str, links))) != len(links):
        raise ProtocolError(f"{where}: registerLinks must be a unique array")
    if item["disposition"] in {"SPLIT", "MERGE", "SUPERSEDE"} and phase == "IMPROVEMENT" and not successors:
        raise ProtocolError(f"{where}: {item['disposition']} names its successors")
    if not all(PROP_ID.fullmatch(str(s)) for s in successors) or len(set(successors)) != len(successors):
        raise ProtocolError(f"{where}: bad successor IDs")
    if not isinstance(item["passages"], list):
        raise ProtocolError(f"{where}: passages must be an array")
    for n, p in enumerate(item["passages"]):
        _keys(p, ["passageId", "outcome"], ["note"], f"{where}.passages[{n}]")
        if not PASSAGE.fullmatch(str(p["passageId"])) or p["outcome"] not in OUTCOMES:
            raise ProtocolError(f"{where}.passages[{n}]: bad passage or outcome")
        _optional_text(p, "note", f"{where}.passages[{n}]")
    if phase != "IMPROVEMENT" and not item["passages"] and item["disposition"] == "PASS":
        raise ProtocolError(f"{where}: a PASS names the passages that were read")
    for link in links:
        if not REGISTER.fullmatch(str(link)):
            raise ProtocolError(f"{where}: bad register link")
    if new:
        passing = item["disposition"] == "PASS" and ctx["role"] == "REVIEWER"
        if passing and "attestation" not in item:
            raise ProtocolError(f"{where}: a reviewer PASS carries an attestation")
        if "attestation" in item:
            if ctx["role"] != "REVIEWER":
                raise ProtocolError(f"{where}: only a reviewer item carries an attestation")
            validate_attestation(item["attestation"], item, ctx, f"{where}.attestation", passing)
        deps = item.get("dependencyDigests", {})
        if (not isinstance(deps, dict) or not all(isinstance(k, str) and PROP_ID.fullmatch(k) and isinstance(v, str)
                                                    and SHA.fullmatch(v) for k, v in deps.items())):
            raise ProtocolError(f"{where}: dependencyDigests maps proposition IDs to sha256 digests")
        if "changeKind" in item and item["changeKind"] not in CHANGE_KINDS:
            raise ProtocolError(f"{where}: unknown changeKind")
        if phase == "IMPROVEMENT":
            if item["outputSha256"] != item["inputSha256"] and "changeKind" not in item:
                raise ProtocolError(f"{where}: an edited item classifies its change (changeKind)")
        elif "changeKind" in item:
            raise ProtocolError(f"{where}: only an improvement classifies a change")


def validate_result(result):
    """Structural and protocol checks of one review result. Raises ProtocolError, and only ProtocolError,
    for any malformed input."""
    try:
        return _validate_result(result)
    except ProtocolError:
        raise
    except (TypeError, KeyError, AttributeError, ValueError, IndexError) as error:
        raise ProtocolError(f"malformed result ({type(error).__name__}: {error})") from None


def _validate_result(result):
    version = result.get("protocolVersion") if isinstance(result, dict) else None
    _keys(result, ["schemaVersion", "protocolVersion", "packageId", "phase", "actor", "baseCommit", "startedAt",
                   "completedAt", "assigned", "items", "blocked", "checks"]
          + (["policyVersion"] if version == "1.1.0" else []),
          ["finalCommit", "sourceSnapshot", "effort", "notes", "remediationClaim", "reviewPurpose"], "result")
    if version not in SUPPORTED_VERSIONS or result["schemaVersion"] != version:
        raise ProtocolError("unsupported result or protocol version")
    qualifying = REVIEWER_FAMILIES
    if version == "1.1.0":
        policies = policy_mod.load()
        if result["policyVersion"] not in policies:
            raise ProtocolError(f"unknown policyVersion {result['policyVersion']!r}")
        qualifying = policies[result["policyVersion"]]["qualifyingFamilies"]
    if not PACKAGE.fullmatch(str(result["packageId"])) or result["phase"] not in PHASES:
        raise ProtocolError("bad package ID or phase")
    actor = result["actor"]
    _keys(actor, ["role", "family", "sessionId"], ["assignedBy"], "actor")
    if actor["family"] not in FAMILIES or not SESSION.fullmatch(str(actor["sessionId"])):
        raise ProtocolError("unknown model family or bad session identifier")
    if "assignedBy" in actor and not (isinstance(actor["assignedBy"], str) and SESSION.fullmatch(actor["assignedBy"])):
        raise ProtocolError("bad assignedBy identifier")
    if result["phase"] == "IMPROVEMENT":
        if actor["role"] != "IMPROVER":
            raise ProtocolError("an improvement is made by an IMPROVER")
    elif actor["role"] != "REVIEWER" or actor["family"] not in qualifying:
        raise ProtocolError(f"a review is made as REVIEWER by {' or '.join(qualifying)}")
    for key in ("baseCommit", "finalCommit"):
        if key in result and not COMMIT.fullmatch(str(result[key])):
            raise ProtocolError(f"bad {key}")
    if _when(result["completedAt"], "completedAt") < _when(result["startedAt"], "startedAt"):
        raise ProtocolError("completedAt precedes startedAt")
    _optional_text(result, "notes", "result")
    for n, s in enumerate(result.get("sourceSnapshot", []) if isinstance(result.get("sourceSnapshot", []), list)
                          else [None]):
        _keys(s, ["sourceId", "sourceSha256"], (), f"sourceSnapshot[{n}]")
        _text(s["sourceId"], f"sourceSnapshot[{n}].sourceId")
        if not SHA.fullmatch(str(s["sourceSha256"])):
            raise ProtocolError(f"sourceSnapshot[{n}]: bad sourceSha256")
    if "effort" in result:
        effort = result["effort"]
        _keys(effort, [], ["wallSeconds", "tokens", "toolCalls"], "effort")
        if "wallSeconds" in effort:
            _number(effort["wallSeconds"], "effort.wallSeconds")
        for key in ("tokens", "toolCalls"):
            if key in effort:
                _number(effort[key], f"effort.{key}", integer=True)
    if "reviewPurpose" in result:
        if (result["reviewPurpose"] != "ADVERSARIAL" or version != "1.1.0"
                or result["phase"] != "INITIAL_REVIEW"):
            raise ProtocolError("ADVERSARIAL purpose requires a 1.1.0 independent INITIAL_REVIEW")
    if "remediationClaim" in result:
        binding = result["remediationClaim"]
        if version != "1.1.0" or result["phase"] != "IMPROVEMENT":
            raise ProtocolError("remediationClaim requires a 1.1.0 improvement")
        _keys(binding, ["fence", "findingTargetsSha256"], (), "remediationClaim")
        _number(binding["fence"], "remediationClaim.fence", integer=True)
        if binding["fence"] < 1 or not SHA.fullmatch(str(binding["findingTargetsSha256"])):
            raise ProtocolError("invalid remediation claim binding")
    assigned = result["assigned"]
    if (not isinstance(assigned, list) or not assigned or len(set(map(str, assigned))) != len(assigned)
            or not all(PROP_ID.fullmatch(str(a)) and isinstance(a, str) for a in assigned)):
        raise ProtocolError("assigned must list distinct propositions")
    for key in ("items", "blocked", "checks"):
        if not isinstance(result[key], list):
            raise ProtocolError(f"{key} must be an array")
    accounted = []
    for n, item in enumerate(result["items"]):
        validate_item(item, result["phase"], f"items[{n}]",
                      {"version": version, "phase": result["phase"], "role": actor["role"],
                       "policyVersion": result.get("policyVersion")})
        accounted.append(item["propositionId"])
    if any("findingMappings" in i for i in result["items"]) and "remediationClaim" not in result:
        raise ProtocolError("findingMappings requires remediationClaim binding")
    for n, b in enumerate(result["blocked"]):
        _keys(b, ["propositionId", "reason"], ["inputSha256"], f"blocked[{n}]")
        _text(b["reason"], f"blocked[{n}].reason")
        if not (isinstance(b["propositionId"], str) and PROP_ID.fullmatch(b["propositionId"])):
            raise ProtocolError(f"blocked[{n}]: bad proposition ID")
        if "inputSha256" in b and not (isinstance(b["inputSha256"], str) and SHA.fullmatch(b["inputSha256"])):
            raise ProtocolError(f"blocked[{n}]: bad inputSha256")
        accounted.append(b["propositionId"])
    if sorted(accounted) != sorted(assigned):
        raise ProtocolError("every assigned proposition appears exactly once in items or blocked")
    for n, c in enumerate(result["checks"]):
        _keys(c, ["command", "result"], ["seconds", "detail"] + (["kind"] if version == "1.1.0" else []),
              f"checks[{n}]")
        if "kind" in c and c["kind"] not in CHECK_KINDS:
            raise ProtocolError(f"checks[{n}]: unknown kind")
        _text(c["command"], f"checks[{n}].command")
        if c["result"] not in {"PASS", "FAIL", "NOT_RUN"}:
            raise ProtocolError(f"checks[{n}]: unknown result")
        if "seconds" in c:
            _number(c["seconds"], f"checks[{n}].seconds")
        _optional_text(c, "detail", f"checks[{n}]")
    if version == "1.1.0" and any(i["disposition"] == "PASS" for i in result["items"]):
        for kind in ("EVIDENCE", "GRAPH"):
            if not any(c.get("kind") == kind and c["result"] == "PASS" for c in result["checks"]):
                raise ProtocolError(f"a result with a PASS item records a passing {kind} check (kind {kind})")
    return result


def _instant(value):
    try:
        return _when(value, "completedAt")
    except ProtocolError:
        return datetime.datetime.min.replace(tzinfo=datetime.timezone.utc)


def _clean(item):
    return not [f for f in item["findings"] if f["severity"] in BLOCKING and f["resolution"] == "OPEN"]


def writers(results, pid, digest):
    """Sessions that may not count as independent on `digest` of `pid`: whoever wrote that digest through a
    recorded improvement (at any time), and whoever named `pid` as a successor in an improvement (ADR 0058)."""
    out = set()
    for r in results:
        if r["phase"] != "IMPROVEMENT":
            continue
        for i in r["items"]:
            if (i["propositionId"] == pid and i.get("outputSha256") == digest
                    and i["outputSha256"] != i["inputSha256"]) or pid in i.get("successorIds", []):
                out.add(r["actor"]["sessionId"])
    return out


def writer_index(results):
    """Exact independence index for a pinned, validated result population.
    A successor is attributed to its writer for every digest, like writers()."""
    by_digest, successors = {}, {}
    for result in results:
        if result["phase"] != "IMPROVEMENT":
            continue
        actor = result["actor"]["sessionId"]
        for item in result["items"]:
            output = item.get("outputSha256")
            if output is not None and output != item["inputSha256"]:
                by_digest.setdefault((item["propositionId"], output), set()).add(actor)
            for successor in item.get("successorIds", []):
                successors.setdefault(successor, set()).add(actor)
    return by_digest, successors


def indexed_writers(index, pid, digest):
    by_digest, successors = index
    return by_digest.get((pid, digest), set()) | successors.get(pid, set())


def last_editor(results, pid, digest):
    """Session that last wrote `digest` for `pid` through a recorded improvement, or None if unrecorded."""
    editors = [(_instant(r["completedAt"]), r["actor"]["sessionId"]) for r in results if r["phase"] == "IMPROVEMENT"
               for i in r["items"] if i["propositionId"] == pid and i.get("outputSha256") == digest
               and i["outputSha256"] != i["inputSha256"]]
    return max(editors)[1] if editors else None


APPLICABILITY_TEXT = re.compile(r"applicability checked:\s*yes", re.I)  # legacy 1.0.0 free-text confirmation


def result_policy(result):
    """Policy version a result was made under; 1.0.0 results name none and count as the legacy policy."""
    return result.get("policyVersion", LEGACY_POLICY)


def _pass_facts(item):
    """(blind, applicability confirmed) of one reviewer PASS item."""
    att = item.get("attestation")
    if att:
        return bool(att["blind"]), att["applicability"] == "CONFIRMED"
    return False, bool(APPLICABILITY_TEXT.search(item.get("notes", "")))


def _dependency_problems(item, needed, digests, version, undated=None):
    """Reasons a 1.1.0 pass does not bind the current digests of the targets it depends on (none for legacy).
    undated: {id: digest before a start date was added}; a dependency that only gained a start date still matches."""
    if version == "1.0.0" or not needed:
        return []
    bound = item.get("dependencyDigests", {})
    out = []
    if any(t not in bound for t in needed):
        out.append("dependency digests not bound")
    for target in sorted(needed):
        if target in bound and bound[target] != digests.get(target) and bound[target] != (undated or {}).get(target):
            out.append(f"stale: dependency {target} changed")
    return out


def is_objection(item):
    """Whether a completed review item keeps its digest from being accepted."""
    return (item["disposition"] != "PASS"
            or any(f["severity"] in BLOCKING and f["resolution"] == "OPEN" for f in item["findings"]))


def current_items(result, digests):
    """Propositions of a review that still say something about the current records.

    A PASS counts while its record and every dependency it bound are unchanged. An objection counts while its record is
    unchanged, because `_evaluate` keeps it whatever happens to a dependency. Protocol 1.0.0 bound no dependencies.
    """
    binds = result.get("protocolVersion") != "1.0.0"
    return {item["propositionId"] for item in result["items"]
            if item["inputSha256"] == digests.get(item["propositionId"])
            and (not binds or is_objection(item)
                 or all(digests.get(target) == digest for target, digest in item.get("dependencyDigests", {}).items()))}


def _evaluate(pid, digest, priority, results, lifecycle="ACTIVE", graph_ok=None, evidence_ok=None, authors=(),
             policies=None, relationships=(), digests=None, undated=None):
    """The gate on exactly one digest; `evaluate` documents the arguments and the result."""
    policies = policies or policy_mod.load()
    current = policy_mod.current(policies)
    cur_version = current["policyVersion"]
    digests = digests or {}
    needed = {r["target"] for r in relationships if r["type"] in DEPENDENCY_TYPES}
    reasons, warnings = [], []
    if evidence_ok is None:
        reasons.append("evidence not validated")
    elif not evidence_ok:
        reasons.append("evidence check failed")
    if graph_ok is None:
        reasons.append("graph not validated")
    elif not graph_ok:
        reasons.append("graph check failed")
    if lifecycle != "ACTIVE":
        reasons.append(f"lifecycle {lifecycle}")
    excluded = set(authors) | writers(results, pid, digest)
    # observations: (when, session, family, clean, is_review_pass_candidate, label, result, item)
    obs = []
    for r in results:
        session, family, when = r["actor"]["sessionId"], r["actor"]["family"], _instant(r["completedAt"])
        for item in r["items"]:
            if item["propositionId"] != pid:
                continue
            open_blocking = [f for f in item["findings"] if f["severity"] in BLOCKING and f["resolution"] == "OPEN"]
            if r["phase"] == "IMPROVEMENT":
                if item.get("outputSha256") == digest:
                    obs.append((when, session, family, not open_blocking, False,
                                f"{family} {session}: improvement leaves {len(open_blocking)} open material finding(s)",
                                r, item))
            elif item["inputSha256"] == digest:
                clean = item["disposition"] == "PASS" and not open_blocking
                obs.append((when, session, family, clean, True,
                            f"{family} {session}: {item['disposition']}"
                            + (f" with {len(open_blocking)} open material finding(s)" if open_blocking else ""),
                            r, item))
        for b in r["blocked"]:
            if b["propositionId"] == pid and b.get("inputSha256", digest) == digest:
                obs.append((when, session, family, False, False, f"{family} {session}: blocked ({b['reason']})", r, b))
    passes, objections, ignored, dep_reasons = [], [], [], []
    for when, session, family, clean, review, label, r, item in obs:
        if clean:
            if review and r.get("reviewPurpose") != "ADVERSARIAL":
                if session in excluded:
                    ignored.append(f"{family} {session} reviewed its own revision (not counted)")
                else:
                    blind, confirmed = _pass_facts(item)
                    problems = _dependency_problems(item, needed, digests, r["protocolVersion"], undated)
                    passes.append({"session": session, "family": family, "blind": blind, "applicability": confirmed,
                                   "policyVersion": result_policy(r), "legacy": r["protocolVersion"] == "1.0.0", "when": when,
                                   "problems": problems})
                    dep_reasons += [f"{family} {session}: {p}" for p in problems]
            continue
        # a non-PASS stays unless the same session later passed this digest
        if not any(o[1] == session and o[3] and o[0] > when
                   and o[6].get("reviewPurpose") == r.get("reviewPurpose") for o in obs):
            objections.append(label)
    reasons.extend(objections)
    usable = [p for p in passes if not p["problems"]]
    candidates = [(current, policy_mod.accepted(policies, cur_version))]
    candidates += [(policies[h], [h]) for h in policy_mod.honoured(policies, cur_version)]
    gate_policy, first_missing = None, []
    for pol, accept in candidates:
        met, missing = policy_mod.gate(pol, priority, pid, usable, accept)
        if met:
            gate_policy = pol["policyVersion"]
            break
        first_missing += missing if pol is current else [f"{m} [policy {pol['policyVersion']}, honoured]" for m in missing]
    if gate_policy is None:
        reasons.extend(first_missing)
        reasons.extend(sorted(set(dep_reasons)))
    elif needed and any(p["legacy"] for p in usable):
        warnings.append("dependencies not bound (legacy)")
    if reasons:
        reasons.extend(ignored)
    quals = set().union(*(set(p["qualifyingFamilies"]) for p in policies.values()))
    families = sorted({p["family"] for p in passes if p["family"] in quals})
    return {"ready": not reasons, "reasons": reasons, "warnings": sorted(set(warnings)), "families": families,
            "gatePolicy": gate_policy if not reasons else None,
            "auditSelected": policy_mod.audit_selected(current, priority, pid),
            "applicability": "VERIFIED" if any(p["applicability"] for p in usable) else "UNVERIFIED",
            "sessions": sorted({p["session"] for p in passes})}


def start_date_policies(policies):
    """The current policy with one separate Opus pass at every priority, for a revision that only added a start date."""
    current = policy_mod.current(policies)
    tier = {"requirements": [{"families": ["Opus"], "sessions": 1}], "audit": None}
    return {**policies, current["policyVersion"]: dict(current, tiers={p: tier for p in current["tiers"]})}


def evaluate(pid, digest, priority, results, lifecycle="ACTIVE", graph_ok=None, evidence_ok=None, authors=(),
             policies=None, relationships=(), digests=None, undated=None):
    """Factory readiness of one proposition at its current digest (ADR 0058, versioned policy).

    results: validated review results of any protocol version. authors: sessions known to have authored the record.
    priority: the gate priority (priority.gate_priority), never a lowering explicit value.
    graph_ok / evidence_ok: True, False, or None for *not validated* (never success).
    relationships: [{type, target}] of the record; digests: {id: current digest} for dependency binding.
    undated: {id: digest before a start date was added}, from start_dates.without_start_date, for records whose only
    possible difference from an earlier revision is an added, sourced start date (ADR 0058, start-date amendment).
    Returns a dict: ready, reasons, warnings, families, gatePolicy (policy version whose gate was met, or None),
    auditSelected (under the current policy), applicability (VERIFIED or UNVERIFIED), sessions."""
    policies = policies or policy_mod.load()
    more = {"relationships": relationships, "digests": digests, "undated": undated}
    out = _evaluate(pid, digest, priority, results, lifecycle, graph_ok, evidence_ok, authors, policies, **more)
    before = (undated or {}).get(pid)
    if out["ready"] or before is None:
        return out
    full = _evaluate(pid, before, priority, results, lifecycle, graph_ok, evidence_ok, authors, policies, **more)
    if not full["ready"]:
        return out
    # The reviewed text is unchanged. One Opus session that neither wrote nor reviewed it must pass the dated revision.
    involved = set(authors) | set(full["sessions"]) | writers(results, pid, before)
    dated = _evaluate(pid, digest, priority, results, lifecycle, graph_ok, evidence_ok, involved,
                      start_date_policies(policies), **more)
    dated["auditSelected"] = full["auditSelected"]
    if not dated["ready"]:
        dated["reasons"].append("only a start date was added to a revision that met the full gate: one separate Opus "
                                "review of the dated revision is enough")
        return dated
    return dict(dated, gatePolicy=full["gatePolicy"], families=sorted({*full["families"], *dated["families"]}),
                sessions=sorted({*full["sessions"], *dated["sessions"]}),
                applicability="VERIFIED" if "VERIFIED" in (full["applicability"], dated["applicability"])
                else "UNVERIFIED",
                warnings=sorted({*full["warnings"], *dated["warnings"],
                                 "start date added after the full review and checked by one separate session"}))


def readiness(pid, digest, priority, results, lifecycle="ACTIVE", graph_ok=True, evidence_ok=True, authors=(),
              **more):
    """Compatibility wrapper over `evaluate`: returns (ready, reasons, families). Unlike `evaluate`, an omitted
    graph or evidence verdict counts as passed here; callers that read the corpus must pass explicit verdicts."""
    out = evaluate(pid, digest, priority, results, lifecycle, graph_ok, evidence_ok, authors, **more)
    return out["ready"], out["reasons"], out["families"]
