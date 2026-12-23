"""Transcribe factory review results into the formal `review` and `secondOpinions` fields of propositions (ADR 0058).

Only a factory-ready proposition is touched, and only those two fields (plus the schemaVersion line of a 1.1.0 file,
migrated first). Claims, evidence, relationships, lifecycle and status are never edited. Every file is staged in
memory and validated before anything is written; any failure aborts the whole run. No model calls, no network."""
import datetime
import json
import pathlib
import re
import subprocess

from . import protocol, queue

PROP_DIR = queue.PROP_DIR
RESULTS = queue.RESULTS
REPORT_DIR = "docs/legal-knowledge/research-results"
APPLICABILITY = protocol.APPLICABILITY_TEXT  # legacy 1.0.0 free text; 1.1.0 results attest it structurally
FORMAL_FAMILIES = ("Fable", "Opus", "GPT-6.2")  # Owner authorization 2026-12-11; Sonnet remains gate-only
ANCHOR = re.compile(r"[a-z0-9-]+\Z")
SCHEMA_1_1 = re.compile(r'^(\s*"schemaVersion": ")1\.1\.0(")', re.M)
REVIEW_KEYS = ("decision", "reviewer", "reviewedOn", "registerId", "propositionSha256", "originalChecked",
               "applicabilityChecked", "notes", "digestVersion", "sessionId", "reviewedAt", "result")
HISTORY_LIMIT = 30


class RecordError(Exception):
    pass


# ---- text surgery: edit only the fields we own, keep the rest of the file byte for byte -------------------------

def _ws(raw, i):
    while i < len(raw) and raw[i] in " \t\r\n":
        i += 1
    return i


def members(raw):
    """Top-level members of a JSON object: ([{key, keyStart, ws, valueStart, valueEnd}], index of closing brace)."""
    dec = json.JSONDecoder()
    i = _ws(raw, 0)
    if raw[i] != "{":
        raise RecordError("a proposition must be a JSON object")
    i += 1
    out = []
    while True:
        ws_start = i
        i = _ws(raw, i)
        if raw[i] == "}":
            return out, i
        key, i2 = dec.raw_decode(raw, i)
        key_start = i
        i = _ws(raw, i2)
        i = _ws(raw, i + 1)  # past ':'
        _, end = dec.raw_decode(raw, i)
        out.append({"key": key, "keyStart": key_start, "ws": raw[ws_start:key_start], "valueStart": i,
                    "valueEnd": end})
        i = _ws(raw, end)
        if raw[i] == ",":
            i += 1
        elif raw[i] == "}":
            return out, i


def _array_spans(raw, start):
    dec = json.JSONDecoder()
    i = _ws(raw, start + 1)
    spans = []
    while raw[i] != "]":
        _, end = dec.raw_decode(raw, i)
        spans.append((i, end))
        i = _ws(raw, end)
        if raw[i] == ",":
            i = _ws(raw, i + 1)
    return spans


def _base_indent(ws):
    return ws.rsplit("\n", 1)[1] if "\n" in ws else None


def _ser(value, ws):
    base = _base_indent(ws)
    if base is None:
        return json.dumps(value, ensure_ascii=False)
    return json.dumps(value, indent=2, ensure_ascii=False).replace("\n", "\n" + base)


def _ordered(obj, order):
    return {k: obj[k] for k in order if k in obj} | {k: v for k, v in obj.items() if k not in order}


def _opinions_text(raw, member, current, new_items):
    """The secondOpinions array: existing element text untouched, new elements inserted in date order."""
    spans = _array_spans(raw, member["valueStart"])
    texts = [raw[s:e] for s, e in spans]
    base = _base_indent(member["ws"])
    inner = None if base is None else base + "  "
    dated = list(zip([o["reviewedOn"] for o in current], texts))
    for item in new_items:
        at = len(dated)
        while at > 0 and dated[at - 1][0] > item["reviewedOn"]:
            at -= 1
        text = json.dumps(item, ensure_ascii=False) if inner is None else \
            json.dumps(item, indent=2, ensure_ascii=False).replace("\n", "\n" + inner)
        dated.insert(at, (item["reviewedOn"], text))
    texts = [t for _, t in dated]
    if inner is None:
        return "[" + ",".join(texts) + "]"
    return "[\n" + ",\n".join(inner + t for t in texts) + "\n" + base + "]"


def edit_text(raw, review=None, new_opinions=()):
    """New file text with `review` replaced and `new_opinions` added; nothing else changes."""
    found, close = members(raw)
    by_key = {m["key"]: m for m in found}
    proposal = json.loads(raw)
    edits = []  # (start, end, text)
    appended = []  # members that do not exist yet, in file order
    if new_opinions:
        ordered = [_ordered(o, protocol_opinion_order()) for o in new_opinions]
        if "secondOpinions" in by_key:
            m = by_key["secondOpinions"]
            edits.append((m["valueStart"], m["valueEnd"],
                          _opinions_text(raw, m, proposal["secondOpinions"], ordered)))
        elif "review" in by_key:
            m = by_key["review"]
            edits.append((m["keyStart"], m["keyStart"],
                          f'"secondOpinions": {_ser(sorted(ordered, key=lambda o: o["reviewedOn"]), m["ws"])},{m["ws"]}'))
        else:
            appended.append(("secondOpinions", sorted(ordered, key=lambda o: o["reviewedOn"])))
    if review is not None:
        value = _ordered(review, REVIEW_KEYS)
        if "review" in by_key:
            m = by_key["review"]
            edits.append((m["valueStart"], m["valueEnd"], _ser(value, m["ws"])))
        else:
            appended.append(("review", value))
    if appended:
        last = found[-1]
        text = "".join(f',{last["ws"]}"{k}": {_ser(v, last["ws"])}' for k, v in appended)
        edits.append((last["valueEnd"], last["valueEnd"], text))
    for start, end, text in sorted(edits, key=lambda e: (e[0], e[1]), reverse=True):
        raw = raw[:start] + text + raw[end:]
    return raw


def protocol_opinion_order():
    return ("reviewer", "reviewedOn", "verdict", "report", "propositionSha256", "digestVersion", "sessionId",
            "reviewedAt", "result")


def migrate_text(raw):
    """schemaVersion 1.1.0 -> 1.2.0 by editing only that line, as `legal-review.py migrate` does."""
    text, count = SCHEMA_1_1.subn(r"\g<1>1.2.0\g<2>", raw, count=1)
    if count != 1 or json.loads(text) != dict(json.loads(raw), schemaVersion="1.2.0"):
        raise RecordError("could not change the version line without reformatting")
    return text


# ---- selection -------------------------------------------------------------------------------------------------

def github_anchor(heading):
    return re.sub(r"[^a-z0-9 _-]", "", heading.lower()).replace(" ", "-")


def _open_blocking(item):
    return [f for f in item["findings"] if f["severity"] in protocol.BLOCKING and f["resolution"] == "OPEN"]


def applicability_confirmed(item):
    """1.1.0: the attestation says CONFIRMED. 1.0.0: the notes say "Applicability checked: yes"."""
    return protocol._pass_facts(item)[1]


def passing(entries, pid, digest, prefer_family=None):
    """Clean PASS observations of `pid` on `digest` by sessions that did not write that digest, newest first within
    phase preference: [{name, result, item, sessionId, family, phase, completedAt}]. The first FINAL_REVIEW or newest is
    the formal reviewer; the rest give second opinions (any phase)."""
    results = [r for _, r in entries]
    excluded = protocol.writers(results, pid, digest)
    out = []
    for name, r in entries:
        session = r["actor"]["sessionId"]
        if (session in excluded or r["actor"]["family"] not in FORMAL_FAMILIES
                or r.get("reviewPurpose") == "ADVERSARIAL"):
            continue
        if r["actor"]["family"] == "GPT-6.2" and r["actor"]["role"] != "REVIEWER":
            continue  # GPT-6.2 formal reviews require a reviewer attestation, never an improvement result
        for item in r["items"]:
            if item["propositionId"] != pid or item["inputSha256"] != digest or item["disposition"] != "PASS":
                continue
            if _open_blocking(item):
                continue
            if r["phase"] == "IMPROVEMENT" and item.get("outputSha256") != item["inputSha256"]:
                continue
            out.append({"name": name, "item": item, "sessionId": session, "family": r["actor"]["family"],
                        "phase": r["phase"], "completedAt": r["completedAt"], "packageId": r["packageId"]})
    out.sort(key=lambda o: (prefer_family is not None and o["family"] != prefer_family, o["phase"] != "FINAL_REVIEW", _neg(o["completedAt"]), o["sessionId"], o["name"]))
    return out


def _neg(value):
    return -protocol._instant(value).timestamp()


def previous_register_id(root, pid, valid):
    """registerId of the last formal review of `pid` found in git history, if it is still a valid link."""
    path = f"{PROP_DIR}/{pid}.json"
    try:
        log = subprocess.run(["git", "-C", str(root), "log", f"-n{HISTORY_LIMIT}", "--format=%H", "--", path],
                             capture_output=True, text=True, timeout=60)
        if log.returncode != 0:
            return None
        for commit in log.stdout.split():
            shown = subprocess.run(["git", "-C", str(root), "show", f"{commit}:{path}"], capture_output=True,
                                   text=True, timeout=60)
            if shown.returncode != 0:
                continue
            try:
                review = json.loads(shown.stdout).get("review")
            except ValueError:
                continue
            if isinstance(review, dict) and review.get("registerId") in valid:
                return review["registerId"]
    except (OSError, subprocess.SubprocessError):
        return None
    return None


def choose_register(root, proposition, topics):
    links = [r for r in proposition.get("regulatoryIds", []) if r in topics]
    if not links:
        return None
    previous = previous_register_id(root, proposition["id"], set(links))
    return previous or links[0]


# ---- report ----------------------------------------------------------------------------------------------------

def _split_sections(text):
    head, sections, name, buf = [], {}, None, []
    for line in text.splitlines():
        if line.startswith("## "):
            if name is not None:
                sections[name] = buf
            name, buf = line[3:].strip(), []
        elif name is None:
            head.append(line)
        else:
            buf.append(line)
    if name is not None:
        sections[name] = buf
    return head, sections


def _parse_section(lines):
    data = {"family": "", "phase": set(), "package": set(), "result": set(), "ids": set()}
    for line in lines:
        m = re.match(r"- (Family|Phase|Package|Result): (.*)\Z", line)
        if m:
            key = m.group(1).lower()
            if key == "family":
                data["family"] = m.group(2).strip()
            else:
                data[key] |= {p.strip().strip("`") for p in m.group(2).split(",") if p.strip()}
        m = re.match(r"\s+- (lk-[a-f0-9-]{36})\s*\Z", line)
        if m:
            data["ids"].add(m.group(1))
    return data


def _render_section(session, data):
    lines = [f"## {session}", "", f"- Family: {data['family']}", f"- Phase: {', '.join(sorted(data['phase']))}",
             f"- Package: {', '.join(sorted(data['package']))}",
             f"- Result: {', '.join('`' + r + '`' for r in sorted(data['result']))}", "- Propositions passed:"]
    lines += [f"  - {i}" for i in sorted(data["ids"])]
    return lines


def build_report(existing, sessions):
    """sessions: {sessionId: {family, phase:set, package:set, result:set, ids:set}} to add. Returns the file text."""
    if existing:
        head, sections = _split_sections(existing)
    else:
        head = ["# Factory review sessions", "",
                "Sessions whose review results were transcribed as second opinions by `scripts/legal-factory.py "
                "record`. Each section lists the session, its result files and the propositions it passed. The "
                "result files hold the findings.", ""]
        sections = {}
    for session, data in sorted(sessions.items()):
        merged = _parse_section(sections.get(session, []))
        merged["family"] = data["family"]
        for key in ("phase", "package", "result", "ids"):
            merged[key] |= data[key]
        sections[session] = _render_section(session, merged)[2:] + [""]
    out = list(head)
    for session in sections:
        out += [f"## {session}", ""] + [l for l in sections[session]]
        if out[-1] != "":
            out.append("")
    return "\n".join(out).rstrip("\n") + "\n"


# ---- checks ----------------------------------------------------------------------------------------------------

def structural_check(proposal, digest_fn, topics, report_exists, today):
    """Checks that hold for every record this module writes, independent of the archive."""
    review = proposal.get("review")
    if review is not None:
        if (review.get("propositionSha256") != digest_fn(proposal) or review.get("registerId") not in
                proposal.get("regulatoryIds", []) or review.get("registerId") not in topics
                or review.get("decision") not in {"RESEARCH_REVIEWED", "REJECTED"}
                or not protocol.SHA.fullmatch(str(review.get("propositionSha256")))
                or ("result" in review and not re.fullmatch(r"docs/legal-knowledge/review/results/[^#/]+\.json",
                                                            str(review["result"])))):
            raise RecordError("review record is not bound to the current digest or register link")
        if datetime.date.fromisoformat(review["reviewedOn"]) > today:
            raise RecordError("reviewedOn is in the future")
    previous = ""
    for o in proposal.get("secondOpinions", []):
        if not re.fullmatch(r"docs/legal-knowledge/research-results/[^#/]+\.md(#[a-z0-9-]+)?", o.get("report", "")):
            raise RecordError("second opinion report path is invalid")
        if not report_exists(o["report"].split("#")[0]):
            raise RecordError(f"second opinion report {o['report']} does not exist")
        if o["reviewedOn"] < previous or datetime.date.fromisoformat(o["reviewedOn"]) > today:
            raise RecordError("second opinions must be dated in order and not in the future")
        previous = o["reviewedOn"]


def default_validator(root):
    """legal-review.py validate over the archive, as `legal-review.py check` builds it."""
    review = queue.review_module()
    archive = review.Archive(root)
    indexed = {}
    for p in review.index.read_passages(root / "docs/legal-knowledge/generated"):
        indexed[p["id"]] = p
    topics = set(review.index.REG.findall((root / "docs/regulations-details.md").read_text()))

    def validate(proposal, report_exists):
        return review.validate(proposal, archive.registry, indexed, topics, archive.quotable, report_exists,
                               archive.dates)

    return validate, topics


# ---- main ------------------------------------------------------------------------------------------------------

def run(root, snap, topics, validator=None, ids=None, report=None, dry_run=False, digest_fn=None, today=None,
        prefer_family=None):
    """Stage, validate and (unless dry_run) write. Returns the summary dict. Raises RecordError and writes nothing
    on any failure."""
    root = pathlib.Path(root)
    digest_fn = digest_fn or queue.review_module().proposition_digest
    today = today or datetime.date.today()
    records, raw = snap["records"], snap["raw"]
    selected = sorted(raw) if not ids else list(dict.fromkeys(ids))
    unknown = [i for i in selected if i not in raw]
    if unknown:
        raise RecordError(f"no such proposition: {', '.join(unknown)}")
    if report is not None and not re.fullmatch(r"docs/legal-knowledge/research-results/[^#/]+\.md", report):
        raise RecordError(f"--report must be docs/legal-knowledge/research-results/<name>.md, not {report}")

    summary = {"dryRun": dry_run, "reviewsWritten": [], "secondOpinionsAdded": [], "alreadyRecorded": [],
               "readyNotRecorded": [], "notReady": [], "resultFileProblems": snap.get("resultErrors", [])}
    staged = {}  # path -> new text
    sessions = {}  # sessionId -> report data
    needs_report = False

    for pid in selected:
        rec, proposition = records[pid], raw[pid]
        if not rec["ready"]:
            summary["notReady"].append({"id": pid, "reasons": rec["reasons"]})
            continue
        digest = rec["digest"]
        review = proposition.get("review")
        fresh = review is not None and review.get("propositionSha256") == digest
        if review is not None and not fresh and review.get("decision") == "REJECTED":
            summary["readyNotRecorded"].append({"id": pid, "reason": "formally rejected review is not replaced"})
            continue
        passes = passing(snap["results"], pid, digest, prefer_family)
        formal_session = review.get("sessionId") if fresh else None
        new_review = None
        if not fresh:
            chosen = next((p for p in passes if applicability_confirmed(p["item"])), None)
            if chosen is None:
                summary["readyNotRecorded"].append({"id": pid, "reason": "ready, applicability not checked" if passes else
                                                    "ready, but no Fable, Opus or GPT-6.2 pass to record as the formal review"})
                continue
            register = choose_register(root, proposition, topics)
            if register is None:
                summary["readyNotRecorded"].append({"id": pid, "reason": "no register link that exists in the register"})
                continue
            formal_session = chosen["sessionId"]
            new_review = {"decision": "RESEARCH_REVIEWED", "reviewer": chosen["family"],
                          "reviewedOn": chosen["completedAt"][:10], "registerId": register,
                          "propositionSha256": digest, "originalChecked": True, "applicabilityChecked": True,
                          "notes": chosen["item"].get("notes") or chosen["item"]["attestation"]["applicabilityBasis"],
                          "digestVersion": protocol.DIGEST_VERSION,
                          "sessionId": formal_session, "reviewedAt": chosen["completedAt"],
                          "result": f"{RESULTS}/{chosen['name']}"}
        have = {o.get("sessionId") for o in proposition.get("secondOpinions", [])}
        added, seen = [], set()
        for p in passes:
            if p["sessionId"] == formal_session or p["sessionId"] in have or p["sessionId"] in seen:
                continue
            seen.add(p["sessionId"])
            added.append(p)
        if new_review is None and not added:
            summary["alreadyRecorded"].append(pid)
            continue
        if added and report is None:
            raise RecordError("--report is required: second opinions would be written")
        opinions = []
        for p in added:
            anchor = github_anchor(p["sessionId"])
            opinions.append({"reviewer": p["family"], "reviewedOn": p["completedAt"][:10], "verdict": "OK",
                             "report": f"{report}#{anchor}" if ANCHOR.fullmatch(anchor) else report,
                             "propositionSha256": digest, "digestVersion": protocol.DIGEST_VERSION,
                             "sessionId": p["sessionId"], "reviewedAt": p["completedAt"],
                             "result": f"{RESULTS}/{p['name']}"})
            data = sessions.setdefault(p["sessionId"], {"family": p["family"], "phase": set(), "package": set(),
                                                        "result": set(), "ids": set()})
            data["phase"].add(p["phase"])
            data["package"].add(p["packageId"])
            data["result"].add(f"{RESULTS}/{p['name']}")
            data["ids"].add(pid)
            needs_report = True
        path = f"{PROP_DIR}/{pid}.json"
        text = (root / path).read_bytes().decode("utf-8")
        if proposition.get("schemaVersion") == "1.1.0":
            text = migrate_text(text)
        elif proposition.get("schemaVersion") != "1.2.0":
            raise RecordError(f"{pid}: schemaVersion {proposition.get('schemaVersion')} cannot hold a review binding")
        staged[path] = edit_text(text, new_review, opinions)
        if new_review is not None:
            summary["reviewsWritten"].append(pid)
        for p in added:
            summary["secondOpinionsAdded"].append({"id": pid, "sessionId": p["sessionId"], "reviewer": p["family"]})

    # a section's anchor must be unique, or GitHub numbers the later one and the link would point elsewhere
    if needs_report:
        existing_path = root / report
        existing = existing_path.read_text(encoding="utf-8") if existing_path.is_file() else ""
        staged[report] = build_report(existing, sessions)
        _head, final_sections = _split_sections(staged[report])
        anchors = [github_anchor(s) for s in final_sections]
        if len(set(anchors)) != len(anchors):
            raise RecordError("two sessions share a heading anchor in the report")

    # validate every staged proposition before any write
    for path, text in staged.items():
        if not path.startswith(PROP_DIR):
            continue
        proposal = json.loads(text)
        original = raw[proposal["id"]]
        if digest_fn(proposal) != digest_fn(original):
            raise RecordError(f"{path}: the claim digest would change")
        exists = lambda p: p in staged or (root / p).is_file()  # noqa: E731
        try:
            structural_check(proposal, digest_fn, topics, exists, today)
            if validator is not None:
                validator(proposal, exists)
        except (RecordError, ValueError, KeyError, TypeError) as error:
            raise RecordError(f"{path}: {error}") from error

    if not dry_run:
        for path, text in staged.items():
            target = root / path
            target.parent.mkdir(parents=True, exist_ok=True)
            temp = target.with_suffix(target.suffix + ".tmp")
            temp.write_bytes(text.encode("utf-8"))
            temp.replace(target)
    summary["counts"] = {"selected": len(selected), "reviewsWritten": len(summary["reviewsWritten"]),
                         "secondOpinionsAdded": len(summary["secondOpinionsAdded"]),
                         "alreadyRecorded": len(summary["alreadyRecorded"]),
                         "readyNotRecorded": len(summary["readyNotRecorded"]),
                         "notReady": len(summary["notReady"])}
    if not ids:  # corpus-wide: IDs only; the reasons of a named selection stay
        summary["notReady"] = [n["id"] for n in summary["notReady"]]
    return summary
