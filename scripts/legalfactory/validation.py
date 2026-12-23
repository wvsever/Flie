"""Deterministic, read-only validation with structured diagnostics (ADR 0060 amendment of 13 December 2026).

Answers the remote `validate.schema`, `validate.evidence`, `validate.proposition`, `validate.branch` and
`validate.history` operations. Every check runs this repository's own code from the executor's checkout (main); a
branch or an inline proposition contributes data only, read with git plumbing, and is never checked out or run.

A diagnostic is one finding: {severity, code, check, propositionId?, evidenceId?, sourceId?, passageId?, path?,
message, action}. Severity ERROR makes a record invalid; WARNING and INFO never do. The authoritative verdict of a
record is still the archive validator of `legal-review.py validate` (the rule `legal-review.py check` applies in
required CI): the structured checks only explain it, so a record the validator refuses is never reported valid, even
when no structured check names the reason (VALIDATOR_FAILED). Remote validation complements required CI; it does not
replace it.

Results are bound to what they were computed from: the main commit, the executor commit, the subject (inline
records, main, or a branch commit and its merge base), the validator fingerprint, the source registry digest and
every proposition digest. `bindingSha256` is the SHA-256 of that binding, so a session can tell whether a cached
answer still describes the state it is about to rely on."""
import hashlib
import json
import pathlib
import re
import subprocess

from . import guard, protocol, queue, results as results_mod
from .remotestore import git_env

ARCHIVE_PATHS = ("legal-sources/", "docs/legal-knowledge/generated/", "docs/regulations-details.md")
PROPS = queue.PROP_DIR + "/"
RESULTS = queue.RESULTS + "/"
PROP_FILE = re.compile(re.escape(PROPS) + r"(lk-[a-f0-9-]{36})\.json\Z")
SEVERITIES = ("ERROR", "WARNING", "INFO")
CHECKS = ("schema", "evidence", "graph")
HINT_CONTEXT = 60


def canonical(value):
    return json.dumps(value, ensure_ascii=False, sort_keys=True, separators=(",", ":")).encode("utf-8")


def sha256(value):
    return hashlib.sha256(value if isinstance(value, bytes) else canonical(value)).hexdigest()


def diag(severity, code, check, message, action, **where):
    out = {"severity": severity, "code": code, "check": check}
    out.update({k: v for k, v in where.items() if v is not None})
    out.update({"message": message[:1000], "action": action[:500]})
    return out


class Context:
    """Main's archive, loaded once per executor run and shared by every validation request of the run."""

    def __init__(self, root, validator=None, digest_fn=None):
        self.root = pathlib.Path(root)
        self._validator = validator
        self.digest_fn = digest_fn or queue.review_module().proposition_digest
        self._review = self._archive = self._indexed = self._topics = self._fingerprint = None

    @property
    def review(self):
        if self._review is None:
            self._review = queue.review_module()
        return self._review

    def archive(self):
        if self._archive is None:
            self._archive = self.review.Archive(self.root)
        return self._archive

    def indexed(self):
        if self._indexed is None:
            self._indexed = {}
            for passage in self.review.index.read_passages(self.root / "docs/legal-knowledge/generated"):
                if passage["id"] in self._indexed:
                    self._indexed = None
                    raise ValueError("duplicate passage ID")
                self._indexed[passage["id"]] = passage
        return self._indexed

    def topics(self):
        if self._topics is None:
            path = self.root / "docs/regulations-details.md"
            self._topics = set(self.review.index.REG.findall(path.read_text())) if path.is_file() else set()
        return self._topics

    def fingerprint(self):
        if self._fingerprint is None:
            self._fingerprint = queue.validator_fingerprint(self.root)
        return self._fingerprint

    # -- the content-addressed evidence-pass cache shared with queue.validate_evidence -------------------------------
    def _cache_key(self, proposition, digest):
        """The cache key of queue.validate_evidence, or None when a cited source is unknown or changed (such a record
        is never served from the cache)."""
        sources = self.sources()
        try:
            hashes = sorted({(e["sourceId"], e["sourceSha256"]) for e in proposition.get("evidence", [])})
            if not hashes or any(sid not in sources or sources[sid]["sha256"] != h for sid, h in hashes):
                return None
            if getattr(self, "_validation_inputs", None) is None:
                self._validation_inputs = self.review.ArchiveValidationInputs(
                    self.root, self.archive().registry, self.indexed(), self.topics())
            return self._validation_inputs.key(proposition)
        except (TypeError, KeyError, AttributeError, ValueError, OSError):
            return None

    def sources(self):
        if getattr(self, "_sources", None) is None:
            self._sources = queue.read_sources(self.root)
        return self._sources

    def _load_cache(self):
        if getattr(self, "_cache", None) is None:
            path = self.root / queue.EVIDENCE_CACHE
            try:
                data = json.loads(path.read_text(encoding="utf-8")) if path.is_file() else {}
            except (OSError, ValueError):
                data = {}
            self._cache, self._dirty = (data if isinstance(data, dict) else {}), False
        return self._cache

    def cached_pass(self, proposition, digest):
        """True when the archive validator passed this exact record, with these source hashes and this validator."""
        if self._validator is not None or digest is None:
            return False
        key = self._cache_key(proposition, digest)
        return key is not None and self._load_cache().get(proposition.get("id")) == key

    def remember_pass(self, proposition, digest):
        """Record a pass of a record of main (an inline record never enters the shared cache)."""
        if self._validator is not None or digest is None:
            return
        key = self._cache_key(proposition, digest)
        if key is not None:
            self._load_cache()[proposition["id"]] = key
            self._dirty = True

    def flush(self):
        if getattr(self, "_dirty", False):
            path = self.root / queue.EVIDENCE_CACHE
            try:
                path.parent.mkdir(parents=True, exist_ok=True)
                temp = path.with_suffix(".validation.tmp")
                temp.write_text(json.dumps(self._cache, sort_keys=True), encoding="utf-8")
                temp.replace(path)
                self._dirty = False
            except OSError:
                pass  # a cache that cannot be written only costs time

    def report_exists(self, path):
        return isinstance(path, str) and (self.root / path).is_file()

    def validate(self, proposition):
        """The authoritative archive validator; raises on any defect."""
        if self._validator is not None:
            return self._validator(proposition)
        archive = self.archive()
        return self.review.validate(proposition, archive.registry, self.indexed(), self.topics(), archive.quotable,
                                    self.report_exists, archive.dates)


# ---- per-record checks ---------------------------------------------------------------------------------------------

def _evidence_items(proposition):
    items = proposition.get("evidence") if isinstance(proposition, dict) else None
    return [e for e in items if isinstance(e, dict)] if isinstance(items, list) else []


def schema_diagnostics(ctx, proposition):
    """The proposition contract (fields, identity, claims, evidence references, limitations, review binding), checked
    by the archive validator itself against stand-ins that accept the record's own evidence. Archive binding is the
    evidence check's job, so a stale quotation is not a schema error."""
    pid = proposition.get("id") if isinstance(proposition, dict) else None
    out = []
    if not isinstance(proposition, dict):
        return [diag("ERROR", "NOT_AN_OBJECT", "schema", "a proposition must be a JSON object",
                     "send the proposition record itself")]
    if not isinstance(pid, str) or not protocol.PROP_ID.fullmatch(pid):
        out.append(diag("ERROR", "INVALID_ID", "schema", f"id {pid!r} is not lk- followed by a lowercase UUID v4",
                        "keep the record's existing id; new records take lk- and a fresh UUID v4", path="id"))
    required = getattr(ctx.review, "REQUIRED", [])
    missing = [k for k in required if k not in proposition]
    if missing:
        out.append(diag("ERROR", "MISSING_FIELDS", "schema", f"missing required fields: {', '.join(missing)}",
                        "add the fields the proposition schema requires", propositionId=pid))
    regs = proposition.get("regulatoryIds")
    if isinstance(regs, list):
        unknown = sorted(str(r) for r in regs if r not in ctx.topics())
        if unknown:
            out.append(diag("ERROR", "REGISTER_UNKNOWN", "schema", f"regulatoryIds not in the regulatory register: "
                            f"{', '.join(unknown[:5])}", "use an ID of docs/regulations-details.md",
                            propositionId=pid, path="regulatoryIds"))
    items = _evidence_items(proposition)
    by_passage = {}
    for e in items:
        by_passage.setdefault((e.get("sourceId"), e.get("passageId")), []).append(e)
    registry = {e.get("sourceId"): {"sha256": e.get("sourceSha256")} for e in items}
    indexed = {e.get("passageId"): {"source": e.get("sourceId"), "sourceSha256": e.get("sourceSha256"),
                                    "versionId": e.get("versionId")} for e in items}

    def text(sid, passage):
        return "\n".join(str(e.get("quote", "")) for e in by_passage.get((sid, passage), []))

    def dates(sid, passage, quote):
        for e in by_passage.get((sid, passage), []):
            if e.get("quote") == quote:
                return e.get("versionStart"), e.get("versionEnd")
        return "", ""

    review = proposition.get("review")
    if isinstance(review, dict) and isinstance(review.get("propositionSha256"), str):
        try:
            now = ctx.digest_fn(proposition)
        except Exception:  # noqa: BLE001 - reported by the digest check
            now = None
        if now is not None and review["propositionSha256"] != now:
            out.append(diag("ERROR", "REVIEW_STALE", "schema", f"the formal review binds digest "
                            f"{review['propositionSha256'][:12]}, but the record now has {now[:12]}",
                            "a corrected record carries no review bound to its previous digest: set review to null "
                            "(the review stays in the result history) and have the new revision reviewed",
                            propositionId=pid, path="review.propositionSha256"))
    try:
        ctx.review.validate(proposition, registry, indexed, ctx.topics(), text, ctx.report_exists, dates)
    except Exception as error:  # noqa: BLE001 - every refusal of the validator is a schema finding here
        message = str(error) if isinstance(error, ValueError) else f"{type(error).__name__}: {error}"
        named = {d["code"] for d in out}
        explained = (("MISSING_FIELDS" in named or "INVALID_ID" in named)
                     or ("REGISTER_UNKNOWN" in named and "regulatory" in message)
                     or ("REVIEW_STALE" in named and "manual review" in message))
        if not explained:  # a precheck above already names the defect the validator stopped at
            out.append(diag("ERROR", "SCHEMA_INVALID", "schema", message,
                            "correct the record against docs/legal-knowledge/proposition.schema.json and "
                            "legal-review.py validate", propositionId=pid))
    for d in out:
        d.setdefault("propositionId", pid)
    return out


def _quote_hint(quote, text):
    """Where an absent quotation stops matching: the longest prefix found in the passage and what follows it."""
    low, high = 0, len(quote)
    while low < high:  # longest prefix that occurs in the text (prefix occurrence is monotone)
        mid = (low + high + 1) // 2
        if quote[:mid] in text:
            low = mid
        else:
            high = mid - 1
    if low == 0:
        return "no part of the quotation's start occurs in the passage; check sourceId and passageId"
    at = text.find(quote[:low])
    follows = text[at + low:at + low + HINT_CONTEXT]
    return (f"the first {low} of {len(quote)} characters match; the quotation has "
            f"{quote[low:low + HINT_CONTEXT]!r} where the passage has {follows!r}")


def evidence_diagnostics(ctx, proposition):
    """Per evidence item: source registry, archive hash, passage index, quotation and version dates; then the claim
    references. Returns (diagnostics, evidence rows)."""
    pid = proposition.get("id") if isinstance(proposition, dict) else None
    out, rows, seen = [], [], set()
    archive = registry = None
    try:
        archive = ctx.archive()
        registry = archive.registry
    except Exception as error:  # noqa: BLE001 - an unreadable archive is an infrastructure finding
        out.append(diag("ERROR", "ARCHIVE_UNAVAILABLE", "evidence", f"{type(error).__name__}: {error}",
                        "retry later; the executor could not read the archive", propositionId=pid))
    indexed = ctx.indexed() if archive is not None else {}
    items = proposition.get("evidence") if isinstance(proposition, dict) else None
    if not isinstance(items, list) or not items:
        out.append(diag("ERROR", "NO_EVIDENCE", "evidence", "at least one evidence reference is required",
                        "quote the archived passage the claim stands on", propositionId=pid, path="evidence"))
        items = []
    for n, e in enumerate(items):
        if not isinstance(e, dict):
            out.append(diag("ERROR", "EVIDENCE_NOT_OBJECT", "evidence", f"evidence[{n}] is not an object",
                            "give id, sourceId, sourceSha256, passageId, versionId, versionStart, versionEnd and quote",
                            propositionId=pid, path=f"evidence[{n}]"))
            continue
        eid, sid, passage = e.get("id"), e.get("sourceId"), e.get("passageId")
        where = {"propositionId": pid, "evidenceId": eid, "sourceId": sid, "passageId": passage}
        found = []

        def add(code, message, action, severity="ERROR"):
            found.append(diag(severity, code, "evidence", message, action, **where))

        if not isinstance(eid, str) or not re.fullmatch(r"e[1-9]\d*", eid) or eid in seen:
            add("EVIDENCE_ID_INVALID", f"evidence id {eid!r} is malformed or repeated", "number evidence e1, e2, ...")
        seen.add(eid)
        if archive is None:
            rows.append({"evidenceId": eid, "sourceId": sid, "passageId": passage, "valid": None})
            continue
        source = registry.get(sid) if isinstance(sid, str) else None
        p = indexed.get(passage) if isinstance(passage, str) else None
        if source is None:
            add("SOURCE_UNKNOWN", f"source {sid!r} is not in the archived source registry",
                "cite an archived source (docs/legal-knowledge/generated/sources.jsonl) or acquire it first")
        elif source.get("sha256") != e.get("sourceSha256"):
            add("SOURCE_HASH_MISMATCH", f"sourceSha256 {str(e.get('sourceSha256'))[:12]} differs from the archived "
                f"{str(source.get('sha256'))[:12]}: the source changed since the quotation was taken",
                "re-read the passage in the current archive, re-quote it and update sourceSha256")
        if p is None:
            add("PASSAGE_UNKNOWN", f"passage {passage!r} is not in the passage index",
                "find the passage with source.search or source.context and cite its current passageId")
        else:
            if p.get("source") != sid:
                add("PASSAGE_SOURCE_MISMATCH", f"passage {passage} belongs to source {p.get('source')}, not {sid}",
                    f"cite sourceId {p.get('source')} or the passage of {sid} that holds the text")
            if source is not None and p.get("sourceSha256") != e.get("sourceSha256"):
                if source.get("sha256") == e.get("sourceSha256"):
                    add("PASSAGE_INDEX_STALE", "the passage index was built from another version of the source",
                        "regenerate the navigation index (legal-index.py) before relying on this passage")
            if p.get("versionId") != e.get("versionId"):
                add("VERSION_ID_MISMATCH", f"versionId {e.get('versionId')!r} differs from the archive's "
                    f"{p.get('versionId')!r}", "run python3 scripts/legal-review.py fill, or copy the archive's "
                    "versionId")
        quote = e.get("quote")
        if not isinstance(quote, str) or not quote.strip():
            add("QUOTE_EMPTY", "the quotation is empty", "quote the archived text verbatim")
        elif source is not None and p is not None and p.get("source") == sid:
            try:
                text = archive.text(sid, passage)
            except Exception as error:  # noqa: BLE001 - extraction failure is a finding, not a crash
                text = None
                add("PASSAGE_UNREADABLE", f"{type(error).__name__}: {error}",
                    "the archived passage could not be re-extracted; required CI reports the same")
            if text is not None and quote not in archive.quotable(sid, passage):
                add("QUOTE_NOT_IN_PASSAGE", "the quotation is not verbatim in the re-extracted passage",
                    _quote_hint(quote, text))
            elif text is not None:
                try:
                    expected = archive.dates(sid, passage, quote)
                    if (e.get("versionStart"), e.get("versionEnd")) != tuple(expected):
                        add("VERSION_DATES_MISMATCH", f"version dates {e.get('versionStart') or '?'}.."
                            f"{e.get('versionEnd') or '?'} differ from the archive's {expected[0] or '?'}.."
                            f"{expected[1] or '?'}", "run python3 scripts/legal-review.py fill")
                except Exception as error:  # noqa: BLE001
                    add("VERSION_DATES_UNKNOWN", f"{type(error).__name__}: {error}", "run legal-review.py fill")
        out += found
        rows.append({"evidenceId": eid, "sourceId": sid, "passageId": passage,
                     "valid": not any(d["severity"] == "ERROR" for d in found)})
    ids = {e.get("id") for e in items if isinstance(e, dict)}
    for field in ("actor", "action", "conditions", "exceptions", "timing", "quantities"):
        value = proposition.get(field) if isinstance(proposition, dict) else None
        claims = value if isinstance(value, list) else [value] if isinstance(value, dict) else []
        for n, claim in enumerate(claims):
            refs = claim.get("evidenceIds") if isinstance(claim, dict) else None
            if not isinstance(refs, list):
                continue
            unknown = sorted(str(r) for r in refs if r not in ids)
            if unknown:
                out.append(diag("ERROR", "EVIDENCE_REFERENCE_UNKNOWN", "evidence", f"{field} cites unknown evidence "
                                f"{', '.join(unknown)}", "cite an evidence id of this record", propositionId=pid,
                                path=field if isinstance(value, dict) else f"{field}[{n}]"))
    return out, rows


def graph_findings(corpus):
    """{id: [diagnostics]} from one graph check of the whole corpus (overlaid with the records being validated)."""
    try:
        from . import graph
    except ImportError:
        return None
    checked = graph.check_graph(corpus)
    out = {}
    for e in checked["errors"]:
        out.setdefault(e.get("id"), []).append(diag(
            "ERROR", "GRAPH_" + str(e.get("code", "ERROR")).upper(), "graph", str(e.get("message", "")),
            "correct the relationship, lifecycle or dependency; see validate.graph", propositionId=e.get("id")))
    for w in checked["warnings"]:
        if isinstance(w, dict):
            out.setdefault(w.get("id"), []).append(diag(
                "WARNING", "GRAPH_" + str(w.get("code", "WARNING")).upper(), "graph", str(w.get("message", "")),
                "review the relationship", propositionId=w.get("id")))
    return out


def graph_diagnostics(corpus, pid, findings=None):
    findings = graph_findings(corpus) if findings is None else findings
    if findings is None:
        return [diag("WARNING", "GRAPH_NOT_VALIDATED", "graph", "graph.py is not available", "required CI checks the "
                     "graph", propositionId=pid)]
    return list(findings.get(pid, []))


def validate_records(ctx, items, corpus, checks=CHECKS, expected=None, remember=False):
    """Many records with one graph check: items [(proposition, current digest)], all overlaid on the corpus as one
    change set (as a pull request would merge them)."""
    expected = expected or {}
    findings = None
    if "graph" in checks:
        merged = dict(corpus)
        merged.update({p["id"]: p for p, _ in items if isinstance(p, dict) and isinstance(p.get("id"), str)})
        findings = graph_findings(merged)
    return [validate_record(ctx, p, corpus, checks, current, expected.get(p.get("id")) if isinstance(p, dict)
                            else None, remember, findings) for p, current in items]


def validate_record(ctx, proposition, corpus, checks=CHECKS, current=None, expected=None, remember=False,
                    graph=None):
    """One record: {propositionId, digest, currentDigest, valid, diagnostics, evidence, evidenceCache}.

    A record the archive validator already passed with identical content, source hashes and validator (the
    content-addressed cache of queue.validate_evidence) is not re-extracted: schema and evidence pass, and
    evidenceCache is HIT. Any other record runs every requested check. remember: store a fresh pass in the cache (only
    for records of main)."""
    pid = proposition.get("id") if isinstance(proposition, dict) else None
    diagnostics, evidence = [], []
    try:
        digest = ctx.digest_fn(proposition)
    except Exception as error:  # noqa: BLE001
        digest = None
        diagnostics.append(diag("ERROR", "DIGEST_FAILED", "schema", f"{type(error).__name__}: {error}",
                                "the record is too malformed to digest; send the full proposition", propositionId=pid))
    hit = ("evidence" in checks and isinstance(proposition, dict) and digest is not None
           and ctx.cached_pass(proposition, digest))
    if hit:
        evidence = [{"evidenceId": e.get("id"), "sourceId": e.get("sourceId"), "passageId": e.get("passageId"),
                     "valid": True} for e in _evidence_items(proposition)]
    else:
        if "schema" in checks:
            diagnostics += schema_diagnostics(ctx, proposition)
        if "evidence" in checks and isinstance(proposition, dict):
            found, evidence = evidence_diagnostics(ctx, proposition)
            diagnostics += found
    if "graph" in checks and isinstance(proposition, dict) and isinstance(pid, str):
        if graph is None:
            diagnostics += graph_diagnostics({**corpus, pid: proposition}, pid)
        else:
            diagnostics += graph_diagnostics(None, pid, graph)
    if not hit and "evidence" in checks and isinstance(proposition, dict):
        try:  # the authoritative verdict: never report valid what legal-review.py check refuses
            ctx.validate(proposition)
            if remember and not any(d["severity"] == "ERROR" for d in diagnostics):
                ctx.remember_pass(proposition, digest)
        except Exception as error:  # noqa: BLE001
            if not any(d["severity"] == "ERROR" and d["check"] in ("schema", "evidence") for d in diagnostics):
                diagnostics.append(diag("ERROR", "VALIDATOR_FAILED", "evidence", f"{error}"[:1000],
                                        "run legal-review.py validate on the record; the structured checks did not "
                                        "name this defect", propositionId=pid))
    if expected is not None and expected != current:
        # expectedDigests are the digests of main's records the session read; a correction is pinned to the
        # revision it started from, never to its own new digest
        diagnostics.append(diag("ERROR", "STALE_DIGEST", "binding", f"expected main's digest {expected[:12]}, but main "
                                + (f"now has {current[:12]}" if current else "holds no such record"),
                                "read the current record on main again and start from it", propositionId=pid))
    if current is not None and digest is not None and current != digest:
        diagnostics.append(diag("INFO", "DIFFERS_FROM_MAIN", "binding", f"main holds digest {current[:12]}; this "
                                f"record has {digest[:12]}", "a correction must start from main's revision "
                                "(guard rule c)", propositionId=pid))
    for d in diagnostics:
        d.setdefault("propositionId", pid)
    return {"propositionId": pid, "digest": digest, "currentDigest": current,
            "valid": not any(d["severity"] == "ERROR" for d in diagnostics),
            "diagnostics": diagnostics, "evidence": evidence,
            "evidenceCache": ("HIT" if hit else "MISS") if "evidence" in checks else None}


def summary(rows, extra=()):
    diagnostics = [d for r in rows for d in r["diagnostics"]] + list(extra)
    counts = {s: sum(1 for d in diagnostics if d["severity"] == s) for s in SEVERITIES}
    codes = {}
    for d in diagnostics:
        codes[d["code"]] = codes.get(d["code"], 0) + 1
    return {"records": len(rows), "valid": sum(1 for r in rows if r["valid"]),
            "invalid": sum(1 for r in rows if not r["valid"]), "bySeverity": counts,
            "byCode": dict(sorted(codes.items()))}


def binding(ctx, main_commit, executor_commit, subject, rows, sources_digest, extra=None):
    value = {"mainCommit": main_commit, "executorCommit": executor_commit, "subject": subject,
             "validatorFingerprint": ctx.fingerprint(), "sourcesDigest": sources_digest,
             "digestVersion": protocol.DIGEST_VERSION,
             "propositionDigests": {r["propositionId"]: r["digest"] for r in rows if isinstance(r["propositionId"], str)}}
    if extra:
        value.update(extra)
    return {**value, "bindingSha256": sha256(value)}


# ---- branch and history ----------------------------------------------------------------------------------------

def _git(root, *args, input=None, check=True):
    done = subprocess.run(["git", *args], cwd=root, capture_output=True, input=input, env=git_env())
    if check and done.returncode:
        raise RuntimeError(f"git {args[0]} failed: {done.stderr.decode(errors='replace').strip()[:300]}")
    return done.stdout


def changes(root, base, head):
    """[(status, path)] from base to head (no renames), read from trees only."""
    parts = _git(root, "diff", "--name-status", "--no-renames", "-z", base, head).decode().split("\0")
    return [(parts[i][:1], parts[i + 1]) for i in range(0, len(parts) - 1, 2)]


def classify(paths):
    """Change kinds for routing and reporting: propositions, results, assessments, archive, factory, other."""
    kinds = set()
    for path in paths:
        if path.startswith(PROPS):
            kinds.add("propositions")
        elif path.startswith(RESULTS):
            kinds.add("results")
        elif path.startswith("docs/legal-knowledge/review/assessments/"):
            kinds.add("assessments")
        elif path.startswith(ARCHIVE_PATHS) or path == queue.SOURCES:
            kinds.add("archive")
        elif path.startswith(("scripts/", ".github/")):
            kinds.add("factory")
        else:
            kinds.add("other")
    return sorted(kinds)


def branch_view(root, main_ref, commit, corpus):
    """What a branch commit changes against its merge base with main, and the corpus as the merge would hold it.
    Returns a dict: mergeBase, changed [(status, path)], records {id: proposition|None (deleted)}, corpus,
    mainAlsoChanged [paths], unreadable [paths]."""
    base = _git(root, "merge-base", main_ref, commit, check=False).decode().strip()
    if not base:
        raise ValueError("the branch shares no history with main")
    changed = changes(root, base, commit)
    main_changed = {p for _, p in changes(root, base, main_ref)}
    unsafe = sorted(p for _, p in changed if "\n" in p or "\r" in p)
    changed = [(s, p) for s, p in changed if p not in unsafe]
    misnamed = sorted(p for s, p in changed if s != "D" and p.startswith(PROPS) and p.endswith(".json")
                      and not PROP_FILE.fullmatch(p))
    reader = guard.Reader(root, commit)
    wanted = [p for s, p in changed if PROP_FILE.fullmatch(p) and s != "D"]
    raw = reader.read_many(wanted)
    records, unreadable = {}, []
    merged = dict(corpus)
    for status, path in changed:
        match = PROP_FILE.fullmatch(path)
        if not match:
            continue
        pid = match.group(1)
        if status == "D":
            records[pid] = None
            merged.pop(pid, None)
            continue
        try:
            record = json.loads(raw[path])
        except (TypeError, ValueError):
            unreadable.append(path)
            continue
        if not isinstance(record, dict):
            unreadable.append(path)
            continue
        if record.get("id") != pid:
            misnamed.append(path)
        records[pid] = record
        merged[pid] = record
    return {"mergeBase": base, "changed": changed, "records": records, "corpus": merged, "unreadable": unreadable,
            "misnamed": sorted(misnamed), "unsafe": unsafe,
            "mainAlsoChanged": sorted(p for _, p in changed if p in main_changed)}


def changed_results(root, commit, changed):
    """Validate added or modified result files of the branch with main's protocol code."""
    paths = [p for s, p in changed if p.startswith(RESULTS) and p.endswith(".json") and s != "D"]
    raw = guard.Reader(root, commit).read_many(paths)
    out = []
    for path in paths:
        name = path.rsplit("/", 1)[1]
        try:
            result = protocol.validate_result(json.loads(raw[path]))
            expected = results_mod.RESULT_NAME.format(package=result["packageId"], phase=result["phase"],
                                                      session=result["actor"]["sessionId"])
            if name != expected:
                raise ValueError(f"file name must be {expected}")
            if results_mod._future(result):
                raise ValueError("startedAt or completedAt lies in the future; record real times")
            out.append({"path": path, "valid": True, "diagnostics": []})
        except (protocol.ProtocolError, ValueError, TypeError, KeyError) as error:
            out.append({"path": path, "valid": False, "diagnostics": [
                diag("ERROR", "RESULT_INVALID", "results", str(error), "correct the result file against "
                     "docs/legal-knowledge/review/result.schema.json; results are append-only", path=path)]})
    return out


def history_diagnostics(root, main_ref, commit):
    """The review-history guard (append-only results, no deleted propositions, improvement chains, kept reviews and
    relationships) on a branch commit against its merge base with main. Reads git objects only."""
    problems, count = guard.run(root, main_ref, head=commit)
    codes = {"a": "RESULT_HISTORY_CHANGED", "b": "PROPOSITION_DELETED", "c": "STALE_OVERWRITE",
             "d": "RELATIONSHIP_REMOVED", "e": "REVIEW_HISTORY_CHANGED"}
    actions = {"a": "add a new result file instead of changing an existing one",
               "b": "retire the record with lifecycle instead of deleting it",
               "c": "start from main's current revision and add the IMPROVEMENT result that reads it",
               "d": "keep successorIds and replacement relationships", "e": "keep the formal review and second "
               "opinions that still bind the record"}
    out = []
    for problem in problems:
        rule = problem[1:2] if problem.startswith("(") else ""
        pid = re.search(r"lk-[a-f0-9-]{36}", problem)
        out.append(diag("ERROR", codes.get(rule, "HISTORY_GUARD"), "history", problem,
                        actions.get(rule, "see legal-factory.py guard"), propositionId=pid.group(0) if pid else None))
    return out, count


def record_history(before, after, results, current):
    """Guard rules (b) to (e) for one proposed revision of a record against main's revision, before it is
    committed anywhere. Rule (c) cannot be decided without the IMPROVEMENT result that will carry the change, so a
    digest change of a reviewed record is a WARNING naming the inputSha256 that result must read."""
    pid = after.get("id")
    diagnostics = []
    review = queue.review_module()
    digest = review.proposition_digest(after)
    if before is None:
        return {"propositionId": pid, "digest": digest, "currentDigest": None, "valid": True, "evidence": [],
                "diagnostics": [diag("INFO", "NEW_RECORD", "history", "main holds no record with this id",
                                     "a new record needs no history chain", propositionId=pid)]}
    old = review.proposition_digest(before)
    lost = sorted(guard._successors(before) - guard._successors(after))
    if lost:
        diagnostics.append(diag("ERROR", "RELATIONSHIP_REMOVED", "history", f"successorIds removed: {', '.join(lost)}",
                                "keep the existing successorIds", propositionId=pid, path="lifecycle.successorIds"))
    lost = sorted(guard._replacement_edges(before) - guard._replacement_edges(after))
    if lost:
        diagnostics.append(diag("ERROR", "RELATIONSHIP_REMOVED", "history", "replacement relationship removed: "
                                + ", ".join(f"{t} {x}" for t, x in lost), "keep SUPERSEDES, SPLIT_FROM and "
                                "MERGED_FROM relationships", propositionId=pid, path="relationships"))
    ra, rb = before.get("review"), after.get("review")
    if ra is not None and ra.get("propositionSha256") == digest and rb != ra:
        diagnostics.append(diag("ERROR", "REVIEW_HISTORY_CHANGED", "history", "the formal review was removed or "
                                "replaced while it still binds the record", "keep the formal review",
                                propositionId=pid, path="review"))
    for opinion in before.get("secondOpinions") or []:
        if opinion not in (after.get("secondOpinions") or []):
            diagnostics.append(diag("ERROR", "REVIEW_HISTORY_CHANGED", "history", f"a second opinion by "
                                    f"{opinion.get('reviewer')} was removed or altered", "keep every second opinion",
                                    propositionId=pid, path="secondOpinions"))
    referenced = guard._referenced(results_mod.plain(results) if results and isinstance(results[0], tuple)
                                   else results or [])
    if digest != old and pid in referenced:
        diagnostics.append(diag("WARNING", "IMPROVEMENT_CHAIN_REQUIRED", "history", f"the record has factory results "
                                f"and its digest changes {old[:12]} -> {digest[:12]}",
                                f"publish it with an IMPROVEMENT result item whose inputSha256 is {old} and "
                                f"outputSha256 is {digest} (submit.result does this)", propositionId=pid))
    return {"propositionId": pid, "digest": digest, "currentDigest": current, "evidence": [],
            "valid": not any(d["severity"] == "ERROR" for d in diagnostics), "diagnostics": diagnostics}
