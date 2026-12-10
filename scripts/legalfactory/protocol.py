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
    _optional_text(f, "missingSource", where, empty=False)
    _optional_text(f, "proposedCorrection", where)
    if "rootCause" in f and f["rootCause"] not in ROOT_CAUSES:
        raise ProtocolError(f"{where}: unknown root cause")
    ids = f.get("evidenceIds", [])
    if not isinstance(ids, list) or len(set(map(str, ids))) != len(ids) or not all(re.fullmatch(r"e[1-9]\d*", str(i)) for i in ids):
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
    if not isinstance(item["findings"], list):
        raise ProtocolError(f"{where}: findings must be an array")
    for n, f in enumerate(item["findings"]):
        validate_finding(f, f"{where}.findings[{n}]")
        if f["id"] in seen:
            raise ProtocolError(f"{where}: duplicate finding id")
        seen.add(f["id"])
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
    if "assignedBy" in actor and not (isinstance(actor["assignedBy"], str) and SESSION.fullmatch(actor["assignedBy"])):
        raise ProtocolError("bad assignedBy identifier")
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
    assigned = result["assigned"]
    if (not isinstance(assigned, list) or not assigned or len(set(map(str, assigned))) != len(assigned)
            or not all(PROP_ID.fullmatch(str(a)) and isinstance(a, str) for a in assigned)):
        raise ProtocolError("assigned must list distinct propositions")
    for key in ("items", "blocked", "checks"):
        if not isinstance(result[key], list):
            raise ProtocolError(f"{key} must be an array")
    accounted = []
    for n, item in enumerate(result["items"]):
        validate_item(item, result["phase"], f"items[{n}]")
        accounted.append(item["propositionId"])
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
        _keys(c, ["command", "result"], ["seconds", "detail"], f"checks[{n}]")
        _text(c["command"], f"checks[{n}].command")
        if c["result"] not in {"PASS", "FAIL", "NOT_RUN"}:
            raise ProtocolError(f"checks[{n}]: unknown result")
        if "seconds" in c:
            _number(c["seconds"], f"checks[{n}].seconds")
        _optional_text(c, "detail", f"checks[{n}]")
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


def last_editor(results, pid, digest):
    """Session that last wrote `digest` for `pid` through a recorded improvement, or None if unrecorded."""
    editors = [(_instant(r["completedAt"]), r["actor"]["sessionId"]) for r in results if r["phase"] == "IMPROVEMENT"
               for i in r["items"] if i["propositionId"] == pid and i.get("outputSha256") == digest
               and i["outputSha256"] != i["inputSha256"]]
    return max(editors)[1] if editors else None


def readiness(pid, digest, priority, results, lifecycle="ACTIVE", graph_ok=True, evidence_ok=True, authors=()):
    """Factory readiness of one proposition at its current digest (ADR 0058, decision 4).

    results: validated review results. authors: sessions known to have authored the record.
    priority: the gate priority (priority.gate_priority), never a lowering explicit value.
    Returns (ready, reasons, passing_families)."""
    reasons = []
    if not evidence_ok:
        reasons.append("evidence check failed")
    if not graph_ok:
        reasons.append("graph check failed")
    if lifecycle != "ACTIVE":
        reasons.append(f"lifecycle {lifecycle}")
    excluded = set(authors) | writers(results, pid, digest)
    # observations: (when, session, family, clean, is_review_pass_candidate, label)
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
                                f"{family} {session}: improvement leaves {len(open_blocking)} open material finding(s)"))
            elif item["inputSha256"] == digest:
                clean = item["disposition"] == "PASS" and not open_blocking
                obs.append((when, session, family, clean, True,
                            f"{family} {session}: {item['disposition']}"
                            + (f" with {len(open_blocking)} open material finding(s)" if open_blocking else "")))
        for b in r["blocked"]:
            if b["propositionId"] == pid and b.get("inputSha256", digest) == digest:
                obs.append((when, session, family, False, False,
                            f"{family} {session}: blocked ({b['reason']})"))
    passes, objections, ignored = {}, [], []
    for when, session, family, clean, review, label in obs:
        if clean:
            if review:
                if session in excluded:
                    ignored.append(f"{family} {session} reviewed its own revision (not counted)")
                else:
                    passes.setdefault(family, set()).add(session)
            continue
        # a non-PASS stays unless the same session later passed this digest
        if not any(o[1] == session and o[3] and o[0] > when for o in obs):
            objections.append(label)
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
