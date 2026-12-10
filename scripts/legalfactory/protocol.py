"""LR1 review protocol: vocabularies, review-result validation and the factory readiness gate (ADR 0058).

Pure functions over dictionaries. No model calls, no network, no file writes."""
import datetime
import re

PROTOCOL_VERSION = "1.0.0"
RESULT_VERSION = "1.0.0"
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
REVIEWER_FAMILIES = ("Fable", "Opus")  # D-17105b00, D-9583b168
FAMILIES = REVIEWER_FAMILIES + ("Sonnet", "Haiku")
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


def _when(value, where):
    try:
        moment = datetime.datetime.fromisoformat(value.replace("Z", "+00:00"))
    except (AttributeError, ValueError):
        raise ProtocolError(f"{where} must be an ISO date-time") from None
    if moment.tzinfo is None:
        raise ProtocolError(f"{where} needs a time zone")
    return moment


def validate_finding(f, where):
    _keys(f, ["id", "code", "severity", "path", "explanation", "resolution"],
          ["evidenceIds", "missingSource", "proposedCorrection", "rootCause"], where)
    if not re.fullmatch(r"f[1-9]\d*", str(f["id"])):
        raise ProtocolError(f"{where}: bad finding id")
    if f["code"] not in FINDING_CODES or f["severity"] not in SEVERITIES or f["resolution"] not in RESOLUTIONS:
        raise ProtocolError(f"{where}: unknown code, severity or resolution")
    if not isinstance(f["path"], str) or not f["path"].startswith("/"):
        raise ProtocolError(f"{where}: path must be a JSON pointer")
    _text(f["explanation"], f"{where}.explanation")
    if "rootCause" in f and f["rootCause"] not in ROOT_CAUSES:
        raise ProtocolError(f"{where}: unknown root cause")
    ids = f.get("evidenceIds", [])
    if not isinstance(ids, list) or len(set(ids)) != len(ids) or not all(re.fullmatch(r"e[1-9]\d*", str(i)) for i in ids):
        raise ProtocolError(f"{where}: bad evidenceIds")
    if f["code"] == "EVIDENCE" and f["severity"] in BLOCKING and not ids and "missingSource" not in f:
        raise ProtocolError(f"{where}: a material evidence finding names the evidence or the missing source")


def validate_item(item, phase, where):
    _keys(item, ["propositionId", "inputSha256", "digestVersion", "disposition", "findings", "passages"],
          ["outputSha256", "successorIds", "unreadSources", "registerLinks", "notes"], where)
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
    for n, f in enumerate(item["findings"] if isinstance(item["findings"], list) else [None]):
        validate_finding(f, f"{where}.findings[{n}]")
        if f["id"] in seen:
            raise ProtocolError(f"{where}: duplicate finding id")
        seen.add(f["id"])
    open_blocking = [f for f in item["findings"] if f["severity"] in BLOCKING and f["resolution"] == "OPEN"]
    if item["disposition"] == "PASS" and open_blocking and phase != "IMPROVEMENT":
        raise ProtocolError(f"{where}: PASS with an open CRITICAL or MAJOR finding")
    successors = item.get("successorIds", [])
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
    if phase != "IMPROVEMENT" and not item["passages"] and item["disposition"] == "PASS":
        raise ProtocolError(f"{where}: a PASS names the passages that were read")
    for link in item.get("registerLinks", []):
        if not REGISTER.fullmatch(str(link)):
            raise ProtocolError(f"{where}: bad register link")


def validate_result(result):
    """Structural and protocol checks of one review result. Raises ProtocolError."""
    _keys(result, ["schemaVersion", "protocolVersion", "packageId", "phase", "actor", "baseCommit", "startedAt",
                   "completedAt", "assigned", "items", "blocked", "checks"],
          ["finalCommit", "sourceSnapshot", "effort", "notes"], "result")
    if result["schemaVersion"] != RESULT_VERSION or result["protocolVersion"] != PROTOCOL_VERSION:
        raise ProtocolError("unsupported result or protocol version")
    if not PACKAGE.fullmatch(str(result["packageId"])) or result["phase"] not in PHASES:
        raise ProtocolError("bad package ID or phase")
    actor = result["actor"]
    _keys(actor, ["role", "family", "sessionId"], ["assignedBy"], "actor")
    if actor["family"] not in FAMILIES or not SESSION.fullmatch(str(actor["sessionId"])):
        raise ProtocolError("unknown model family or bad session identifier")
    if result["phase"] == "IMPROVEMENT":
        if actor["role"] != "IMPROVER":
            raise ProtocolError("an improvement is made by an IMPROVER")
    elif actor["role"] != "REVIEWER" or actor["family"] not in REVIEWER_FAMILIES:
        raise ProtocolError("a review is made by Fable or Opus as REVIEWER")
    for key in ("baseCommit", "finalCommit"):
        if key in result and not COMMIT.fullmatch(str(result[key])):
            raise ProtocolError(f"bad {key}")
    if _when(result["completedAt"], "completedAt") < _when(result["startedAt"], "startedAt"):
        raise ProtocolError("completedAt precedes startedAt")
    assigned = result["assigned"]
    if not isinstance(assigned, list) or not assigned or len(set(assigned)) != len(assigned):
        raise ProtocolError("assigned must list distinct propositions")
    accounted = []
    for n, item in enumerate(result["items"]):
        validate_item(item, result["phase"], f"items[{n}]")
        accounted.append(item["propositionId"])
    for n, b in enumerate(result["blocked"]):
        _keys(b, ["propositionId", "reason"], ["inputSha256"], f"blocked[{n}]")
        _text(b["reason"], f"blocked[{n}].reason")
        accounted.append(b["propositionId"])
    if sorted(accounted) != sorted(assigned):
        raise ProtocolError("every assigned proposition appears exactly once in items or blocked")
    for n, c in enumerate(result["checks"]):
        _keys(c, ["command", "result"], ["seconds", "detail"], f"checks[{n}]")
        if c["result"] not in {"PASS", "FAIL", "NOT_RUN"}:
            raise ProtocolError(f"checks[{n}]: unknown result")
    return result


def last_editor(results, pid, digest):
    """Session that last wrote `digest` for `pid` through a recorded improvement, or None if unrecorded."""
    editors = [(r["completedAt"], r["actor"]["sessionId"]) for r in results if r["phase"] == "IMPROVEMENT"
               for i in r["items"] if i["propositionId"] == pid and i.get("outputSha256") == digest
               and i["outputSha256"] != i["inputSha256"]]
    return max(editors)[1] if editors else None


def readiness(pid, digest, priority, results, lifecycle="ACTIVE", graph_ok=True, evidence_ok=True, authors=()):
    """Factory readiness of one proposition at its current digest (ADR 0058, decision 4).

    results: validated review results. authors: sessions known to have authored the record.
    Returns (ready, reasons, passing_families)."""
    reasons = []
    if not evidence_ok:
        reasons.append("evidence check failed")
    if not graph_ok:
        reasons.append("graph check failed")
    if lifecycle != "ACTIVE":
        reasons.append(f"lifecycle {lifecycle}")
    editor = last_editor(results, pid, digest)
    excluded = set(authors) | ({editor} if editor else set())
    passes, objections, ignored = {}, [], []
    for r in results:
        if r["phase"] == "IMPROVEMENT":
            continue
        for item in r["items"]:
            if item["propositionId"] != pid or item["inputSha256"] != digest:
                continue
            session, family = r["actor"]["sessionId"], r["actor"]["family"]
            open_blocking = [f for f in item["findings"] if f["severity"] in BLOCKING and f["resolution"] == "OPEN"]
            if item["disposition"] != "PASS" or open_blocking:
                objections.append(f"{family} {session}: {item['disposition']}"
                                  + (f" with {len(open_blocking)} open material finding(s)" if open_blocking else ""))
            elif session in excluded:
                ignored.append(f"{family} {session} reviewed its own revision (not counted)")
            else:
                passes.setdefault(family, set()).add(session)
        for b in r["blocked"]:
            if b["propositionId"] == pid and b.get("inputSha256", digest) == digest:
                objections.append(f"{r['actor']['family']} {r['actor']['sessionId']}: blocked ({b['reason']})")
    reasons.extend(objections)
    needed = set(REVIEWER_FAMILIES) if priority == "P0" else None
    families = set(passes)
    if needed:
        missing = needed - families
        if missing:
            reasons.append("P0 needs an independent PASS on this digest from " + " and ".join(sorted(missing)))
        elif len(set().union(*passes.values())) < 2:
            reasons.append("P0 needs two separate sessions")
    elif not families:
        reasons.append("needs an independent PASS on this digest from Fable or Opus")
    if reasons:
        reasons.extend(ignored)
    return not reasons, reasons, sorted(families)
