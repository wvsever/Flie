#!/usr/bin/env python3
"""Build bounded legal review packages and validate explicitly authored research propositions."""
import argparse
import collections
import datetime
import hashlib
import importlib.util
import json
import pathlib
import re
import sys
import subprocess

ROOT = pathlib.Path(__file__).resolve().parents[1]
SPEC = importlib.util.spec_from_file_location("legal_index", pathlib.Path(__file__).with_name("legal-index.py"))
index = importlib.util.module_from_spec(SPEC)
sys.modules[SPEC.name] = index
SPEC.loader.exec_module(index)
VERSION = "1.0.0"
# Propositions 1.1.0 add the version period of each quotation (ADR 0056). Review packages stay 1.0.0.
PROPOSITION_VERSION = "1.1.0"
# Propositions 1.2.0 add optional, revision-bound review structure (ADR 0058). 1.1.0 files stay valid.
PROPOSITION_VERSION_2 = "1.2.0"
PROPOSITION_VERSIONS = {PROPOSITION_VERSION, PROPOSITION_VERSION_2}
# The graph tooling's leaf checks are the one definition of a valid semantic expression; `validate` uses them too.
GRAPH_SPEC = importlib.util.spec_from_file_location("legalfactory_graph",
                                                    pathlib.Path(__file__).parent / "legalfactory" / "graph.py")
graph = importlib.util.module_from_spec(GRAPH_SPEC)
sys.modules[GRAPH_SPEC.name] = graph
GRAPH_SPEC.loader.exec_module(graph)
# Digest version 2 (see proposition_digest). Recorded as `digestVersion` by new review bindings.
DIGEST_VERSION = "2"
ENDS_SOON_DAYS = 60
KINDS = {"obligation", "prohibition", "exception", "definition", "deadline",
         "threshold", "financial", "amendment", "reference"}
HIGH = {"obligation", "prohibition", "deadline", "threshold", "financial", "exception"}
PROP_ID = re.compile(r"lk-[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}\Z")
CAND_ID = re.compile(r"k-[a-f0-9]{32}\Z")
PASSAGE_ID = re.compile(r"p-[a-f0-9]{24}\Z")
HEX = re.compile(r"[a-f0-9]{64}\Z")
REQUIRED = ["schemaVersion", "id", "kind", "title", "jurisdiction", "regulatoryIds", "evidence", "actor",
            "action", "conditions", "exceptions", "timing", "quantities", "limitations", "review"]
VERDICTS = {"OK", "CORRECTED", "NEEDS_HUMAN", "REJECT_RECOMMENDED"}
REPORT = re.compile(r"docs/legal-knowledge/research-results/[^#/]+\.md(#[a-z0-9-]+)?\Z")
RESULT = re.compile(r"docs/legal-knowledge/review/results/[^#/]+\.json\Z")
SESSION_ID = re.compile(r"[A-Za-z0-9_.:-]{4,128}\Z")
EVIDENCE_ID = re.compile(r"e[1-9]\d*\Z")
DATE_TIME = re.compile(r"\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?(Z|[+-]\d{2}:\d{2})\Z")
AMOUNT = re.compile(r"-?[0-9]+(\.[0-9]+)?\Z")
OPTIONAL_FIELDS = ["priority", "authorityType", "applicability", "legalValidity", "relationships",
                   "unresolvedReferences", "semanticClaims", "coverage", "lifecycle"]
JURISDICTIONS = {"BE", "BE-VLG", "BE-WAL", "BE-BRU", "EU", "UNKNOWN"}
RELATIONSHIPS = {"DEPENDS_ON", "EXCEPTION_TO", "DEFINES", "SUPERSEDES", "SPLIT_FROM", "MERGED_FROM",
                 "AMENDS", "CONFLICTS_WITH", "IMPLEMENTS"}
UNRESOLVED = {"DEPENDS_ON", "EXCEPTION_TO", "DEFINES", "AMENDS", "CONFLICTS_WITH", "IMPLEMENTS"}
AUTHORITY_TYPES = {"LEGISLATION", "CAO", "CASE_LAW", "PARLIAMENTARY", "INSTRUCTION", "SECONDARY",
                   "TECHNICAL_SPEC", "FORM", "MIXED", "UNKNOWN"}
LEGAL_DATES = ["publication", "entryIntoForce", "applicationFrom", "applicationUntil", "repeal"]
COVERAGE_ENTRIES = ["conditions", "exceptions", "dependencies", "annexes", "context"]
VALUE_KINDS = {"MONEY", "PERCENT", "DURATION", "COUNT", "NUMBER", "BOOLEAN", "DATE", "CODE"}
UNITS = {"DAY", "WEEK", "MONTH", "YEAR", "HOUR", "MINUTE", "KM", "KG", "TONNE", "M2", "M3", "LITRE",
         "PERSON", "PERCENT", "NONE"}
OPERATORS = {"LT", "LTE", "EQ", "NEQ", "GTE", "GT", "IS_TRUE", "IS_FALSE"}


def encoded(value):
    return (json.dumps(value, ensure_ascii=False, sort_keys=True, separators=(",", ":"), allow_nan=False) + "\n").encode()


def digest(raw):
    return hashlib.sha256(raw).hexdigest()


def unique_object(pairs):
    """JSON object keys must be unambiguous, including inside nested evidence."""
    obj = {}
    for key, value in pairs:
        if key in obj:
            raise ValueError(f"duplicate JSON key: {key}")
        obj[key] = value
    return obj


def reject_constant(value):
    raise ValueError(f"invalid JSON constant: {value}")


def read(path):
    return json.loads(path.read_bytes(), object_pairs_hook=unique_object, parse_constant=reject_constant)


def rows(path):
    with path.open(encoding="utf-8") as file:
        for line in file:
            if line.strip():
                yield json.loads(line)


def write(path, raw):
    path.parent.mkdir(parents=True, exist_ok=True)
    temp = path.with_suffix(path.suffix + ".tmp")
    temp.write_bytes(raw)
    temp.replace(path)


def priority(kinds, source):
    """Research order only; never severity, binding force or legal applicability."""
    if kinds & HIGH:
        return "ACTIONABLE_SIGNAL"
    if kinds & {"amendment", "definition"}:
        return "STRUCTURAL_SIGNAL"
    return "REFERENCE_ONLY"


def queue(shard_dir, coverage_path, index_dir, output, batch_size=20):
    if not 1 <= batch_size <= 50:
        raise ValueError("review batch size must be 1..50")
    coverage = read(coverage_path)
    if coverage["reviewStatus"] != "UNREVIEWED" or coverage["method"] != "LEXICAL_SIGNAL":
        raise ValueError("unexpected upstream coverage")
    source_rows = list(rows(index_dir / "sources.jsonl"))
    sources = {r["id"]: r for r in source_rows}
    if len(sources) != len(source_rows):
        raise ValueError("duplicate source")
    indexed = {}
    for p in index.read_passages(index_dir):
        if p["id"] in indexed:
            raise ValueError("duplicate index passage")
        indexed[p["id"]] = p
    if len(sources) != coverage["sourceCount"] or len(indexed) != coverage["passageCount"]:
        raise ValueError("coverage/index mismatch")
    folders = sorted(shard_dir.glob("legal-knowledge-shard-*"))
    if not folders:
        raise ValueError("no candidate shards")
    grouped, seen, by_kind = {}, set(), collections.Counter()
    seen_shards = set()
    for folder in folders:
        manifest = read(folder / "manifest.json")
        candidate_file = folder / "candidates.jsonl"
        shard, shards = manifest["shard"], manifest["shards"]
        if (shards != len(folders) or not 0 <= shard < shards or shard in seen_shards
                or folder.name != f"legal-knowledge-shard-{shard}"
                or manifest["candidateSha256"] != digest(candidate_file.read_bytes())):
            raise ValueError("invalid candidate shard")
        seen_shards.add(shard)
        count = 0
        for c in rows(candidate_file):
            sid, pid, cid = c["sourceId"], c["passageId"], c["id"]
            p = indexed.get(pid)
            if (not CAND_ID.fullmatch(cid) or cid in seen or not p or sid not in sources
                    or p["source"] != sid or p["sourceSha256"] != c["sourceSha256"]
                    or c["reviewStatus"] != "UNREVIEWED" or c["kind"] not in KINDS
                    or int(digest(sid.encode()), 16) % shards != shard):
                raise ValueError("candidate is stale, duplicate or unindexed")
            seen.add(cid)
            count += 1
            by_kind[c["kind"]] += 1
            group = grouped.setdefault(pid, {"passageId": pid, "sourceId": sid,
                "sourceSha256": p["sourceSha256"], "article": p["article"], "paragraph": p["paragraph"],
                "versionId": p["versionId"], "versionStart": p["versionStart"], "versionEnd": p["versionEnd"],
                "locator": p["locator"], "firstBlock": p["firstBlock"],
                "candidateIds": [], "signalsByKind": {}, "examples": {}})
            group["candidateIds"].append(cid)
            group["signalsByKind"][c["kind"]] = group["signalsByKind"].get(c["kind"], 0) + 1
            # One bounded example per category; every candidate ID remains accounted for.
            example = {"candidateId": cid, "signal": c["signal"], "context": c["context"]}
            group["examples"].setdefault(c["kind"], example)
        if count != manifest["candidateCount"]:
            raise ValueError("shard count mismatch")
    if len(seen) != coverage["candidateCount"] or len(grouped) != coverage["matchedPassages"] or dict(by_kind) != coverage["byKind"]:
        raise ValueError("candidate coverage mismatch")
    buckets = collections.defaultdict(list)
    for group in grouped.values():
        sid = group["sourceId"]
        group["candidateIds"].sort()
        tier = priority(set(group["signalsByKind"]), sources[sid])
        buckets[(sid, tier)].append(group)
    packages, package_ids = [], set()
    order = {"ACTIONABLE_SIGNAL": 0, "STRUCTURAL_SIGNAL": 1, "REFERENCE_ONLY": 2}
    for (sid, tier), passages in sorted(buckets.items(),
            key=lambda item: (order[item[0][1]], not bool(sources[item[0][0]]["topics"]), item[0][0])):
        passages.sort(key=lambda p: (p["firstBlock"], p["passageId"]))
        source = sources[sid]
        for offset in range(0, len(passages), batch_size):
            batch = passages[offset:offset + batch_size]
            pid = "rq-" + digest(encoded([VERSION, sid, tier, [p["passageId"] for p in batch]]))[:32]
            if pid in package_ids:
                raise ValueError("duplicate package ID")
            package_ids.add(pid)
            packages.append({"schemaVersion": VERSION, "packageId": pid, "priority": tier,
                "status": "UNREVIEWED", "sourceId": sid, "sourceSha256": source["sha256"],
                "authority": source["authority"], "sourceStatus": source["status"],
                "extractionStatus": source["extraction"], "regulatoryTopicHints": source["topics"],
                "passages": batch, "candidateCount": sum(len(p["candidateIds"]) for p in batch)})
    if sum(p["candidateCount"] for p in packages) != len(seen) or sum(len(p["passages"]) for p in packages) != len(grouped):
        raise ValueError("package coverage mismatch")
    counts = collections.Counter(p["priority"] for p in packages)
    report = {"schemaVersion": VERSION, "packageCount": len(packages),
              "matchedPassages": len(grouped), "candidateCount": len(seen),
              "sourceCount": len({p["sourceId"] for p in packages}),
              "registeredSourceCount": len(sources), "indexedPassageCount": len(indexed),
              "batchSize": batch_size, "packagesByPriority": dict(counts)}
    write(output / "packages.jsonl", b"".join(encoded(p) for p in packages))
    write(output / "coverage.json", encoded(report))
    lines = ["# Legal research review queue", "", "**Unreviewed research packages, not legal rules.**", "",
             f"- Packages: {len(packages)} (up to {batch_size} passages each)",
             f"- Passages with signals: {len(grouped)}",
             f"- Candidate IDs accounted for: {len(seen)}", "",
             "| Research priority | Packages |", "|---|---:|"]
    lines.extend(f"| {tier} | {counts[tier]} |" for tier in order)
    lines += ["", "Open the original version before writing a proposition. Topic hints are literal source links only. Review priority is not legal severity.", ""]
    write(output / "README.md", "\n".join(lines).encode())
    print("\n".join(lines))
    return report


def nonempty(value):
    return isinstance(value, str) and bool(value.strip())


def exact_keys(obj, keys):
    if not isinstance(obj, dict) or set(obj) != set(keys):
        raise ValueError("unexpected or missing fields")


def keys_within(obj, required, optional=()):
    """Every required key present, no key outside required + optional."""
    if not isinstance(obj, dict) or not set(required) <= set(obj) or not set(obj) <= set(required) | set(optional):
        raise ValueError("unexpected or missing fields")


def date(value):
    if not isinstance(value, str) or not re.fullmatch(r"\d{4}-\d{2}-\d{2}", value):
        raise ValueError("date must be YYYY-MM-DD")
    return datetime.date.fromisoformat(value)


def proposition_digest(proposal):
    """Digest version 2 (DIGEST_VERSION): SHA-256 of the canonical JSON of the claims.

    Excluded: schemaVersion, review, secondOpinions, priority, lifecycle and each evidence item's
    versionStart/versionEnd. Everything else is included, so any change to a claim, quotation, source
    hash, applicability, validity, relationship, semantic claim or coverage changes the digest. A review
    record, a second opinion, a relevance ranking, a superseded marker or a derived version date does not
    change what is claimed (ADR 0056, ADR 0058). For a record without the 1.2.0 fields this equals the
    legacy digest exactly, so migrating a file does not invalidate its review."""
    claims = {k: v for k, v in proposal.items()
              if k not in {"review", "secondOpinions", "schemaVersion", "priority", "lifecycle"}}
    claims["evidence"] = [{k: v for k, v in e.items() if k not in {"versionStart", "versionEnd"}}
                          for e in claims.get("evidence", [])]
    return digest(encoded(claims))


def day_of(value):
    """Publisher dates are YYYY-MM-DD or YYYY-MM-DDT00:00:00; keep the day, or '' when unknown."""
    value = str(value or "")[:10]
    return value if re.fullmatch(r"\d{4}-\d{2}-\d{2}", value) else ""


def row_dates(passage):
    return day_of(passage["versionStart"]), day_of(passage["versionEnd"])


def version_period(evidence):
    """The period in which every quoted text version applies, as the archive dates them.

    Start is the latest known start, end the earliest known end ('' = open or unknown). This is when the
    quoted wording is the archived version, never when a rule applies to a company."""
    starts = [e["versionStart"] for e in evidence if e["versionStart"]]
    ends = [e["versionEnd"] for e in evidence if e["versionEnd"]]
    return (max(starts) if starts else ""), (min(ends) if ends else "")


def version_status(start, end, today, soon=ENDS_SOON_DAYS):
    """UNDATED, NOT_YET_IN_FORCE, ENDED, ENDS_SOON, IN_FORCE or EMPTY (the quoted versions never overlap)."""
    if not start and not end:
        return "UNDATED"
    if start and end and start > end:
        return "EMPTY"
    if start and datetime.date.fromisoformat(start) > today:
        return "NOT_YET_IN_FORCE"
    if end:
        last = datetime.date.fromisoformat(end)
        if last < today:
            return "ENDED"
        if (last - today).days <= soon:
            return "ENDS_SOON"
    return "IN_FORCE"


def date_time(value):
    if not isinstance(value, str) or not DATE_TIME.fullmatch(value):
        raise ValueError("date-time must be RFC 3339")
    datetime.datetime.fromisoformat(value.replace("Z", "+00:00"))


def second_opinions(proposal, report_exists):
    """Advisory second readings (for example by Fable). They never change the review status.

    Schema 1.2.0 items may bind a revision (propositionSha256 with digestVersion and sessionId). A binding
    that differs from the current digest is stale: reported by `check`, never a failure."""
    opinions = proposal.get("secondOpinions", [])
    if not isinstance(opinions, list) or ("secondOpinions" in proposal and not opinions):
        raise ValueError("secondOpinions must be a non-empty array when present")
    new = proposal.get("schemaVersion") == PROPOSITION_VERSION_2
    previous = None
    for item in opinions:
        base = ["reviewer", "reviewedOn", "verdict", "report"]
        if new:
            keys_within(item, base, ["propositionSha256", "digestVersion", "sessionId", "reviewedAt", "result"])
            if "propositionSha256" in item and not {"digestVersion", "sessionId"} <= set(item):
                raise ValueError("a bound second opinion needs digestVersion and sessionId")
            if (("propositionSha256" in item and not (isinstance(item["propositionSha256"], str) and HEX.fullmatch(item["propositionSha256"])))
                    or ("digestVersion" in item and item["digestVersion"] != DIGEST_VERSION)
                    or ("sessionId" in item and not (isinstance(item["sessionId"], str) and SESSION_ID.fullmatch(item["sessionId"])))
                    or ("result" in item and not (isinstance(item["result"], str) and RESULT.fullmatch(item["result"])))):
                raise ValueError("invalid second opinion binding")
            if "reviewedAt" in item:
                date_time(item["reviewedAt"])
        else:
            exact_keys(item, base)
        day = date(item["reviewedOn"])
        report = item["report"]
        if (not nonempty(item["reviewer"]) or item["verdict"] not in VERDICTS or day > datetime.date.today()
                or (previous and day < previous) or not isinstance(report, str)
                or not REPORT.fullmatch(report) or not report_exists(report.split("#")[0])):
            raise ValueError("invalid second opinion")
        previous = day


def stale_second_opinions(proposal):
    """Number of second opinions bound to a digest other than the current one."""
    current = proposition_digest(proposal)
    return sum(1 for o in proposal.get("secondOpinions", [])
               if "propositionSha256" in o and o["propositionSha256"] != current)


def optional_fields(proposal, evidence, used):
    """Validate the 1.2.0 optional fields by hand against proposition-1.2.0.schema.json.

    Evidence IDs must exist in the proposition and count as used. Relationship targets and lifecycle
    successors are only syntax-checked here; graph integrity is checked elsewhere."""
    def refs(value, minimum=0):
        if (not isinstance(value, list) or len(value) < minimum or len(set(map(str, value))) != len(value)
                or not all(isinstance(r, str) and EVIDENCE_ID.fullmatch(r) and r in evidence for r in value)):
            raise ValueError("invalid evidence IDs")
        used.update(value)

    def text(value):
        if not nonempty(value):
            raise ValueError("text must be non-empty")

    def choice(value, allowed):
        if not isinstance(value, str) or value not in allowed:
            raise ValueError("value outside the allowed set")

    def strings(value):
        if not isinstance(value, list) or len(set(map(str, value))) != len(value) or not all(nonempty(x) for x in value):
            raise ValueError("expected unique non-empty strings")

    def claim(item):
        keys_within(item, ["text", "evidenceIds"])
        text(item["text"])
        refs(item["evidenceIds"], 1)

    def legal_date(item):
        keys_within(item, ["status"], ["value", "evidenceIds", "note"])
        choice(item["status"], {"KNOWN", "UNKNOWN", "OPEN_ENDED"})
        if "evidenceIds" in item:
            refs(item["evidenceIds"])
        if "note" in item:
            text(item["note"])
        if item["status"] == "KNOWN":
            if "value" not in item or not item.get("evidenceIds"):
                raise ValueError("a KNOWN legal date needs a value and evidence")
            date(item["value"])
        elif "value" in item:
            raise ValueError("an UNKNOWN or OPEN_ENDED legal date has no value")

    def value_of(item):
        keys_within(item, ["kind"], ["amount", "currency", "vatBasis", "unit", "dayType", "boolean", "date", "code"])
        choice(item["kind"], VALUE_KINDS)
        if "amount" in item and not (isinstance(item["amount"], str) and AMOUNT.fullmatch(item["amount"])):
            raise ValueError("amount must be an exact decimal string")
        if "currency" in item:
            choice(item["currency"], {"EUR"})
        if "vatBasis" in item:
            choice(item["vatBasis"], {"EXCLUDING_VAT", "INCLUDING_VAT", "UNKNOWN"})
        if "unit" in item:
            choice(item["unit"], UNITS)
        if "dayType" in item:
            choice(item["dayType"], {"CALENDAR", "WORKING", "UNKNOWN"})
        if "boolean" in item and type(item["boolean"]) is not bool:
            raise ValueError("boolean must be a boolean")
        if "date" in item:
            date(item["date"])
        if "code" in item:
            text(item["code"])

    def expression(node):
        if not isinstance(node, dict):
            raise ValueError("expression must be an object")
        if "op" in node:
            if node["op"] in {"AND", "OR"}:
                keys_within(node, ["op", "args"])
                if not isinstance(node["args"], list) or len(node["args"]) < 2:
                    raise ValueError("AND/OR take two or more operands")
                for arg in node["args"]:
                    expression(arg)
            elif node["op"] == "NOT":
                keys_within(node, ["op", "arg"])
                expression(node["arg"])
            else:
                raise ValueError("unknown expression operator")
            return
        keys_within(node, ["fact", "operator", "evidenceIds"], ["value"])
        if not (isinstance(node["fact"], str) and re.fullmatch(r"[a-z][A-Za-z0-9]*", node["fact"])):
            raise ValueError("invalid fact name")
        choice(node["operator"], OPERATORS)
        refs(node["evidenceIds"], 1)
        if "value" in node:
            value_of(node["value"])

    def coverage_entry(item):
        keys_within(item, ["status", "justification"], ["passageIds"])
        choice(item["status"], {"COMPLETE", "PARTIAL", "UNKNOWN", "NOT_APPLICABLE"})
        text(item["justification"])
        if "passageIds" in item:
            ids = item["passageIds"]
            if (not isinstance(ids, list) or len(set(map(str, ids))) != len(ids)
                    or not all(isinstance(i, str) and PASSAGE_ID.fullmatch(i) for i in ids)):
                raise ValueError("invalid coverage passage IDs")

    def proposition_ids(value):
        if (not isinstance(value, list) or len(set(map(str, value))) != len(value)
                or not all(isinstance(i, str) and PROP_ID.fullmatch(i) for i in value)):
            raise ValueError("invalid proposition IDs")

    if "priority" in proposal:
        item = proposal["priority"]
        keys_within(item, ["level", "rationale"])
        choice(item["level"], {"P0", "P1", "P2", "P3", "UNKNOWN"})
        text(item["rationale"])
    if "authorityType" in proposal:
        choice(proposal["authorityType"], AUTHORITY_TYPES)
    if "applicability" in proposal:
        item = proposal["applicability"]
        keys_within(item, ["status"], ["jurisdiction", "sectors", "activities", "actors", "evidenceIds", "limits"])
        choice(item["status"], {"VERIFIED", "PARTIAL", "UNKNOWN"})
        if "jurisdiction" in item:
            choice(item["jurisdiction"], JURISDICTIONS)
        for key in ("sectors", "activities", "actors"):
            if key in item:
                strings(item[key])
        if "evidenceIds" in item:
            refs(item["evidenceIds"])
        if "limits" in item:
            text(item["limits"])
    if "legalValidity" in proposal:
        item = proposal["legalValidity"]
        keys_within(item, ["verifiedOn"], LEGAL_DATES + ["transitional", "intervals"])
        date(item["verifiedOn"])
        for key in LEGAL_DATES:
            if key in item:
                legal_date(item[key])
        if "transitional" in item:
            if not isinstance(item["transitional"], list):
                raise ValueError("transitional must be an array")
            for c in item["transitional"]:
                claim(c)
        if "intervals" in item:
            if not isinstance(item["intervals"], list) or not item["intervals"]:
                raise ValueError("legal validity intervals must be a non-empty array")
            for interval in item["intervals"]:
                keys_within(interval, ["from", "until", "legalForce", "application", "boundaryKind", "evidenceIds"],
                            ["condition"])
                start = date(interval["from"])
                if interval["until"] is not None and date(interval["until"]) <= start:
                    raise ValueError("legal validity interval must have a positive duration")
                choice(interval["legalForce"], ["IN_FORCE","FUTURE","REPEALED","EXPIRED","ANNULLED","SUSPENDED","UNKNOWN"])
                choice(interval["application"], ["APPLICABLE","NOT_APPLICABLE","UNKNOWN"])
                choice(interval["boundaryKind"], ["PUBLICATION","COMMENCEMENT","APPLICATION","PARTIAL_COMMENCEMENT","AMENDMENT","REPEAL","EXPIRATION","TRANSITION_START","TRANSITION_END","SUSPENSION","RESUMPTION","CONDITIONAL_COMMENCEMENT","HISTORICAL_VERSION"])
                refs(interval["evidenceIds"], 1)
                if "condition" in interval:
                    text(interval["condition"])
                    if interval["application"] != "UNKNOWN":
                        raise ValueError("unresolved commencement/transition condition requires UNKNOWN application")
                if interval["legalForce"] != "IN_FORCE" and interval["application"] == "APPLICABLE":
                    raise ValueError("legal force does not support unconditional application")
    if "relationships" in proposal:
        if not isinstance(proposal["relationships"], list):
            raise ValueError("relationships must be an array")
        for item in proposal["relationships"]:
            keys_within(item, ["type", "target", "evidenceIds", "note"])
            choice(item["type"], RELATIONSHIPS)
            if not (isinstance(item["target"], str) and PROP_ID.fullmatch(item["target"])):
                raise ValueError("invalid relationship target")
            refs(item["evidenceIds"])
            text(item["note"])
    if "unresolvedReferences" in proposal:
        if not isinstance(proposal["unresolvedReferences"], list):
            raise ValueError("unresolvedReferences must be an array")
        for item in proposal["unresolvedReferences"]:
            keys_within(item, ["type", "citation", "evidenceIds"], ["sourceId", "note"])
            choice(item["type"], UNRESOLVED)
            text(item["citation"])
            refs(item["evidenceIds"])
            for key in ("sourceId", "note"):
                if key in item:
                    text(item[key])
    if "semanticClaims" in proposal:
        if not isinstance(proposal["semanticClaims"], list):
            raise ValueError("semanticClaims must be an array")
        ids = set()
        for item in proposal["semanticClaims"]:
            keys_within(item, ["id", "role", "expression", "validation"], ["note"])
            if not isinstance(item["id"], str) or not re.fullmatch(r"s[1-9]\d*", item["id"]) or item["id"] in ids:
                raise ValueError("invalid or duplicate semantic claim ID")
            ids.add(item["id"])
            choice(item["role"], {"TRIGGER", "APPLICABILITY", "EXCEPTION", "CONSEQUENCE"})
            choice(item["validation"], {"UNVALIDATED", "REVIEWED", "REJECTED"})
            if "note" in item:
                text(item["note"])
            expression(item["expression"])
    if "coverage" in proposal:
        item = proposal["coverage"]
        keys_within(item, [], COVERAGE_ENTRIES)
        for key in COVERAGE_ENTRIES:
            if key in item:
                coverage_entry(item[key])
    if "lifecycle" in proposal:
        item = proposal["lifecycle"]
        keys_within(item, ["state", "reason"], ["successorIds"])
        choice(item["state"], {"ACTIVE", "HISTORICAL", "SUPERSEDED", "SPLIT", "MERGED"})
        text(item["reason"])
        if "successorIds" in item:
            proposition_ids(item["successorIds"])


def validate(proposal, registry, indexed, topics, load_text, report_exists=lambda path: True,
             quote_dates=None):
    """No automatic promotion. Verify quotation and metadata, not legal entailment.

    quote_dates(sourceId, passageId, quote) gives the version dates of the archived lines the quotation
    stands on; without it the passage's indexed dates are used."""
    version = proposal.get("schemaVersion") if isinstance(proposal, dict) else None
    if version == PROPOSITION_VERSION_2:
        keys_within(proposal, REQUIRED, ["secondOpinions"] + OPTIONAL_FIELDS)
    else:
        exact_keys(proposal, REQUIRED + (["secondOpinions"] if "secondOpinions" in proposal else []))
    if version == VERSION:
        raise ValueError("schemaVersion 1.0.0 lacks version dates: run `python3 scripts/legal-review.py fill`")
    if (version not in PROPOSITION_VERSIONS or not PROP_ID.fullmatch(proposal["id"])
            or proposal["kind"] not in KINDS or not nonempty(proposal["title"])
            or proposal["jurisdiction"] not in {"BE", "BE-VLG", "BE-WAL", "BE-BRU", "EU", "UNKNOWN"}):
        raise ValueError("invalid proposition identity")
    reg = proposal["regulatoryIds"]
    if not isinstance(reg, list) or len(set(reg)) != len(reg) or any(t not in topics for t in reg):
        raise ValueError("unknown or duplicate regulatory ID")
    evidence = {}
    if not isinstance(proposal["evidence"], list) or not proposal["evidence"]:
        raise ValueError("at least one evidence reference required")
    for e in proposal["evidence"]:
        exact_keys(e, ["id", "sourceId", "sourceSha256", "passageId", "versionId", "versionStart", "versionEnd", "quote"])
        p, source = indexed.get(e["passageId"]), registry.get(e["sourceId"])
        if (not re.fullmatch(r"e[1-9]\d*", e["id"]) or e["id"] in evidence or not p or not source
                or not nonempty(e["quote"]) or not HEX.fullmatch(e["sourceSha256"])
                or p["source"] != e["sourceId"] or p["sourceSha256"] != e["sourceSha256"]
                or source.get("sha256") != e["sourceSha256"] or p["versionId"] != e["versionId"]):
            raise ValueError("stale or invalid evidence reference")
        if e["quote"] not in load_text(e["sourceId"], e["passageId"]):
            raise ValueError("quotation absent from extracted passage")
        expected = quote_dates(e["sourceId"], e["passageId"], e["quote"]) if quote_dates else row_dates(p)
        if (e["versionStart"], e["versionEnd"]) != expected:
            raise ValueError(f"evidence {e['id']} version dates {e['versionStart'] or '?'}..{e['versionEnd'] or '?'} differ "
                             f"from the archive's {expected[0] or '?'}..{expected[1] or '?'}: run `python3 scripts/legal-review.py fill`")
        evidence[e["id"]] = e
    used = set()

    def claim(item):
        exact_keys(item, ["text", "evidenceIds"])
        refs = item["evidenceIds"]
        if not nonempty(item["text"]) or not isinstance(refs, list) or not refs or len(set(refs)) != len(refs) or not set(refs) <= set(evidence):
            raise ValueError("claim without valid evidence")
        used.update(refs)

    claim(proposal["actor"])
    claim(proposal["action"])
    for field in ("conditions", "exceptions", "timing", "quantities"):
        if not isinstance(proposal[field], list):
            raise ValueError("claim collection must be an array")
        for item in proposal[field]:
            claim(item)
    if version == PROPOSITION_VERSION_2:
        optional_fields(proposal, evidence, used)
        problems = graph.validate_semantics(proposal)
        if problems:
            raise ValueError(f"semantic claim {problems[0]['path']}: {problems[0]['message']}")
    if used != set(evidence):
        raise ValueError("unused evidence")
    if not isinstance(proposal["limitations"], list) or not proposal["limitations"] or not all(nonempty(x) for x in proposal["limitations"]):
        raise ValueError("limitations are required")
    second_opinions(proposal, report_exists)
    review = proposal["review"]
    if review is None:
        return "PROPOSED"
    required_review = ["decision", "reviewer", "reviewedOn", "registerId", "propositionSha256",
                       "originalChecked", "applicabilityChecked", "notes"]
    if version == PROPOSITION_VERSION_2:
        keys_within(review, required_review, ["digestVersion", "sessionId", "reviewedAt", "result"])
        if "reviewedAt" in review:
            date_time(review["reviewedAt"])
        if (("digestVersion" in review and review["digestVersion"] != DIGEST_VERSION)
                or ("sessionId" in review and not (isinstance(review["sessionId"], str) and SESSION_ID.fullmatch(review["sessionId"])))
                or ("result" in review and not (isinstance(review["result"], str) and RESULT.fullmatch(review["result"])))):
            raise ValueError("invalid review binding")
    else:
        exact_keys(review, required_review)
    if (review["decision"] not in {"RESEARCH_REVIEWED", "REJECTED"} or not nonempty(review["reviewer"])
            or date(review["reviewedOn"]) > datetime.date.today()
            or review["registerId"] not in reg or review["propositionSha256"] != proposition_digest(proposal)
            or not nonempty(review["notes"]) or type(review["originalChecked"]) is not bool
            or type(review["applicabilityChecked"]) is not bool):
        raise ValueError("invalid or stale manual review record")
    if review["decision"] == "RESEARCH_REVIEWED" and not (review["originalChecked"] and review["applicabilityChecked"]):
        raise ValueError("research review requires both checks")
    return review["decision"]


class Archive:
    """Re-extracts archived sources on demand: passage text and the version dates of quoted lines."""

    def __init__(self, root):
        self.root = root
        self.registry = {s["id"]: s for s in index.manifest(root)}
        self.cache = {}

    def passage(self, sid, pid):
        if sid not in self.cache:
            source = self.registry[sid]
            blocks, _, _ = index.load_source(self.root, source)
            self.cache[sid] = {p["id"]: blocks[p["firstBlock"] - 1:p["lastBlock"]]
                               for p in index.passages(source, blocks)}
        if pid not in self.cache[sid]:
            raise ValueError("passage missing in original re-extraction")
        return self.cache[sid][pid]

    def text(self, sid, pid):
        return "\n".join(b.text for b in self.passage(sid, pid))

    def quotable(self, sid, pid):
        """What a quotation may match: the text, then, for quotations recorded before HTML encodings were
        corrected, the historical extraction with its replacement characters. NUL keeps the two apart."""
        blocks = self.passage(sid, pid)
        text, historical = self.text(sid, pid), "\n".join(b.historical or b.text for b in blocks)
        return text if historical == text else text + "\n\0\n" + historical

    def corrected(self, sid, pid, quote):
        """The correctly decoded wording of a quotation recorded with replacement characters."""
        text = self.text(sid, pid)
        if quote in text or "\ufffd" not in quote:
            return quote
        parts = [re.escape(part) for part in re.split(r"\s*\ufffd[\s\ufffd]*", quote)]
        found = re.search(r"\s*[^\x00-\x7f]*\s*".join(parts), text)
        return found.group(0) if found else quote

    def dates(self, sid, pid, quote):
        """Dates of the blocks the first occurrence of the quotation spans; ('', '') if they differ."""
        blocks = self.passage(sid, pid)
        texts = [b.text for b in blocks]
        at = "\n".join(texts).find(quote)
        if at < 0:
            texts = [b.historical or b.text for b in blocks]
            at = "\n".join(texts).find(quote)
        if at < 0:
            raise ValueError("quotation absent from extracted passage")
        found, offset = set(), 0
        for block, value in zip(blocks, texts):
            end = offset + len(value)
            if offset < at + len(quote) and end > at:
                found.add((day_of(block.start), day_of(block.end)))
            offset = end + 1
        return found.pop() if len(found) == 1 else ("", "")


def fill(root):
    """Write each quotation's archived version dates into the propositions (and the 1.1.0 schema version).

    Only schemaVersion and the evidence date fields change; claims, quotes and reviews stay as they are."""
    archive, changed = Archive(root), 0
    for path in sorted((root / "docs/legal-knowledge/propositions").glob("*.json")):
        proposal = read(path)
        before = proposition_digest(proposal)
        updated = {}
        for key, value in proposal.items():
            if key == "evidence":
                value = [fill_evidence(e, archive) for e in value]
            updated[key] = (value if value == PROPOSITION_VERSION_2 else PROPOSITION_VERSION) if key == "schemaVersion" else value
        if proposition_digest(updated) != before:
            raise ValueError(f"{path.name}: fill would change the claims")
        if updated != proposal:
            write(path, patched(path.read_text(encoding="utf-8"), updated, path.name))
            changed += 1
    print(f"filled {changed} proposition(s)")
    return changed


DATE_LINE = re.compile(r'^\s*"version(Start|End)": "[^"]*",\n', re.M)
ID_LINE = re.compile(r'^(\s*)"versionId": (.*),\n', re.M)


def patched(raw, updated, name):
    """Edit the file's own text so its formatting stays as authored; verify the result parses to `updated`."""
    raw = DATE_LINE.sub("", raw)
    raw = re.sub(r'"schemaVersion": "[^"]*"', f'"schemaVersion": "{updated["schemaVersion"]}"', raw, count=1)
    evidence = iter(updated["evidence"])

    def insert(match):
        e = next(evidence)
        pad = match.group(1)
        return (match.group(0) + f'{pad}"versionStart": {json.dumps(e["versionStart"])},\n'
                f'{pad}"versionEnd": {json.dumps(e["versionEnd"])},\n')
    raw = ID_LINE.sub(insert, raw)
    if json.loads(raw) != updated:
        raise ValueError(f"{name}: could not add version dates without reformatting; edit it by hand")
    return raw.encode()


def fill_evidence(e, archive):
    start, end = archive.dates(e["sourceId"], e["passageId"], e["quote"])
    result = {}
    for key, value in e.items():
        if key in {"versionStart", "versionEnd"}:
            continue
        result[key] = value
        if key == "versionId":
            result["versionStart"], result["versionEnd"] = start, end
    return result


SCHEMA_LINE = re.compile(r'^(\s*"schemaVersion": ")1\.1\.0(")', re.M)


def package_ids(data):
    """Proposition IDs of a package file: propositionIds, members[].id or packages[].members[].id."""
    if not isinstance(data, dict):
        raise ValueError("package file must be a JSON object")
    found, ids = False, []
    if "propositionIds" in data:
        found = True
        if not isinstance(data["propositionIds"], list):
            raise ValueError("propositionIds must be an array")
        ids += data["propositionIds"]
    groups = [data.get("members")] if "members" in data else []
    if "packages" in data:
        if not isinstance(data["packages"], list) or not all(isinstance(p, dict) for p in data["packages"]):
            raise ValueError("packages must be an array of objects")
        groups += [p.get("members") for p in data["packages"] if "members" in p]
    for members in groups:
        found = True
        if not isinstance(members, list) or not all(isinstance(m, dict) and "id" in m for m in members):
            raise ValueError("members must be an array of objects with an id")
        ids += [m["id"] for m in members]
    if not found:
        raise ValueError("package file needs propositionIds, members or packages[].members")
    return ids


def migrate(root, ids=(), package=None, everything=False, dry_run=False):
    """Set schemaVersion to 1.2.0 in the selected propositions by editing only that line of the text.

    Adds no field and no legal content; a second run changes nothing. Files are migrated when touched,
    so `everything` must be requested explicitly (ADR 0058)."""
    folder = root / "docs/legal-knowledge/propositions"
    selected = list(ids)
    if package:
        selected += package_ids(read(package))
    if everything:
        paths = sorted(folder.glob("*.json"))
    elif selected:
        if not all(isinstance(i, str) and PROP_ID.fullmatch(i) for i in selected):
            raise ValueError("invalid proposition ID")
        paths = [folder / f"{i}.json" for i in dict.fromkeys(selected)]
        missing = [p.name for p in paths if not p.is_file()]
        if missing:
            raise ValueError(f"no such proposition: {', '.join(missing)}")
    else:
        raise ValueError("select propositions with --ids, --package or --all")
    pending = []  # validate every selected file first, then write: a refusal leaves the corpus untouched
    for path in paths:
        raw = path.read_bytes().decode("utf-8")  # bytes, so CRLF and other line endings survive the rewrite
        proposal = json.loads(raw)
        if not isinstance(proposal, dict):
            raise ValueError(f"{path.name}: a proposition must be a JSON object")
        version = proposal.get("schemaVersion")
        if version == PROPOSITION_VERSION_2:
            continue
        if version != PROPOSITION_VERSION:
            raise ValueError(f"{path.name}: schemaVersion {version} cannot be migrated; run `fill` first")
        text, count = SCHEMA_LINE.subn(r"\g<1>" + PROPOSITION_VERSION_2 + r"\g<2>", raw, count=1)
        if count != 1 or json.loads(text) != dict(proposal, schemaVersion=PROPOSITION_VERSION_2):
            raise ValueError(f"{path.name}: could not change the version line without reformatting; edit it by hand")
        pending.append((path, text.encode("utf-8")))
    changed = [path for path, _ in pending]
    if not dry_run:
        for path, data in pending:
            write(path, data)
    for path in changed:
        print(path.relative_to(root).as_posix())
    print(f"{'would migrate' if dry_run else 'migrated'} {len(changed)} of {len(paths)} proposition(s) to {PROPOSITION_VERSION_2}")
    return changed


class ArchiveValidationInputs:
    """Identity of the exact inputs of the local authoritative record validator.

    Global graph/readiness, temporal projections and history are deliberately not
    part of a cached verdict. The caller still evaluates them over current data.
    Hash each referenced archive file once in this immutable validation context.
    """

    def __init__(self, root, registry, indexed, topics):
        self.root, self.registry, self.indexed = pathlib.Path(root), registry, indexed
        self.topics = sorted(topics)
        self.sources = {}
        h = hashlib.sha256(b"archive-validation-inputs-v2\0" + sys.version.encode())
        for path in (pathlib.Path(__file__), pathlib.Path(index.__file__),
                     pathlib.Path(graph.__file__), self.root / "scripts/legal-sources.ts"):
            h.update(encoded([path.name, digest(path.read_bytes()) if path.is_file() else None]))
        self.fingerprint = h.hexdigest()
        self.topic_digest = digest(encoded(self.topics))

    def source_key(self, sid):
        if sid not in self.sources:
            row = self.registry[sid]
            name = row["file"]
            if not isinstance(name, str) or pathlib.Path(name).name != name or pathlib.Path(name).stem != sid:
                raise ValueError("invalid archive dependency")
            path = self.root / "legal-sources" / name
            actual = digest(path.read_bytes())
            if actual != row.get("sha256"):
                raise ValueError("archive dependency hash differs")
            tool = index.pdftotext_version().hex() if path.suffix.lower() == ".pdf" else None
            self.sources[sid] = digest(encoded([row, actual, tool]))
        return self.sources[sid]

    def key(self, proposal):
        """Return None if an input is unknown, malformed or currently unverifiable."""
        try:
            bindings = []
            evidence = proposal["evidence"]
            if not isinstance(evidence, list) or not evidence:
                return None
            for item in evidence:
                sid, pid = item["sourceId"], item["passageId"]
                row = self.registry[sid]
                passage = self.indexed[pid]
                if row["sha256"] != item["sourceSha256"] or passage["source"] != sid:
                    return None
                bindings.append([sid, self.source_key(sid), pid, digest(encoded(passage))])
            opinions = proposal.get("secondOpinions", [])
            reports = []
            reviewed = list(opinions)
            if proposal.get("review") is not None:
                reviewed.append(proposal["review"])
            # The validator's only wall-clock predicate is reviewedOn <= today.
            # Recheck it on every hit, even on a clock rollback; do not make a new
            # date alone invalidate unchanged successful evidence validation.
            if any(date(r["reviewedOn"]) > datetime.date.today() for r in reviewed):
                return None
            for opinion in opinions:
                report = opinion["report"]
                if not isinstance(report, str) or not REPORT.fullmatch(report):
                    return None
                name = report.split("#")[0]
                reports.append([name, (self.root / name).is_file()])
            return digest(encoded({"validator": self.fingerprint, "record": proposal,
                                   "topics": self.topic_digest, "evidence": bindings, "reports": reports}))
        except (ValueError, KeyError, TypeError, AttributeError, OSError, subprocess.SubprocessError):
            return None


def load_validation_passes(path):
    if path is None:
        return {}
    try:
        data = read(pathlib.Path(path))
        return data if isinstance(data, dict) else {}
    except (OSError, ValueError, TypeError):
        return {}


def save_validation_passes(path, passes):
    if path is None:
        return
    try:
        write(pathlib.Path(path), encoded(passes))
    except OSError:
        pass  # a cache write failure only costs validation time next run


def check(root, output=None, today=None, soon=ENDS_SOON_DAYS, blind=False, cache_path=None):
    archive = Archive(root)
    registry = archive.registry
    today = today or datetime.date.today()
    generated = root / "docs/legal-knowledge/generated"
    indexed = {}
    for p in index.read_passages(generated):
        if p["id"] in indexed:
            raise ValueError("duplicate passage ID")
        indexed[p["id"]] = p
    topics = set(index.REG.findall((root / "docs/regulations-details.md").read_text()))
    text = archive.quotable
    inputs = ArchiveValidationInputs(root, registry, indexed, topics) if cache_path else None
    cached = load_validation_passes(cache_path)
    passes, hits, misses = {}, 0, 0

    report, seen, errors = [], set(), []
    folder = root / "docs/legal-knowledge/propositions"
    for path in sorted(folder.glob("*.json")):
        try:
            proposal = read(path)
            if not isinstance(proposal, dict):
                raise ValueError("proposition must be a JSON object")
            pid = proposal["id"]
            if pid != path.stem or pid in seen:
                raise ValueError("duplicate or misnamed proposition")
            seen.add(pid)
            key = inputs.key(proposal) if inputs is not None else None
            if key is not None and cached.get(pid) == key:
                state = proposal["review"]["decision"] if proposal["review"] is not None else "PROPOSED"
                hits += 1
            else:
                state = validate(proposal, registry, indexed, topics, text, lambda path: (root / path).is_file(),
                                 archive.dates)
                misses += 1
            if key is not None:
                passes[pid] = key
        except (ValueError, KeyError, TypeError, OSError) as error:
            errors.append(f"{path.name}: {error}")
            continue
        start, end = version_period(proposal["evidence"])
        report.append({"id": pid, "title": proposal["title"], "status": state,
                       "versionStart": start, "versionEnd": end,
                       "versionStatus": version_status(start, end, today, soon),
                       "sha256": proposition_digest(proposal), "kind": proposal["kind"],
                       "regulatoryIds": proposal["regulatoryIds"],
                       "secondOpinions": [o["verdict"] for o in proposal.get("secondOpinions", [])],
                       "schemaVersion": proposal["schemaVersion"], "digestVersion": DIGEST_VERSION,
                       "lifecycle": proposal.get("lifecycle", {}).get("state", "ACTIVE"),
                       "staleSecondOpinions": stale_second_opinions(proposal),
                       "sourceIds": sorted({e["sourceId"] for e in proposal["evidence"]})})
    if errors:
        # Never publish a partial corpus as a successful validation snapshot.
        raise ValueError(f"{len(errors)} invalid proposition(s); {len(report)} valid:\n" + "\n".join(errors))
    result = {"schemaVersion": PROPOSITION_VERSION, "propositionCount": len(report), "checkedOn": today.isoformat(),
              "byStatus": dict(collections.Counter(p["status"] for p in report)),
              "byVersionStatus": dict(collections.Counter(p["versionStatus"] for p in report)),
              "bySchemaVersion": dict(collections.Counter(p["schemaVersion"] for p in report)),
              "propositions": report}
    for p in report:
        if p["versionStatus"] in {"ENDED", "ENDS_SOON", "NOT_YET_IN_FORCE", "EMPTY"}:
            print(f"warning: {p['id']} {p['versionStatus']} (quoted version "
                  f"{p['versionStart'] or '?'} to {p['versionEnd'] or '?'}): {p['title'][:100]}", file=sys.stderr)
    if output:
        write(output / "propositions.json", encoded(result))
    if cache_path:
        save_validation_passes(cache_path, passes)
        print(f"Evidence validation: {hits} cache hit(s), {misses} full validation(s)", file=sys.stderr)
    print(json.dumps(shown_check(result, blind), ensure_ascii=False, sort_keys=True))
    return result


def shown_check(result, blind):
    """What `check` prints: with --blind only the totals, since the per-proposition list carries
    second-opinion verdicts that a blind reviewer must not see (ADR 0058 amendment)."""
    return {k: v for k, v in result.items() if k != "propositions"} if blind else result


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    modes = parser.add_subparsers(dest="mode", required=True)
    q = modes.add_parser("queue")
    q.add_argument("--input", type=pathlib.Path, required=True)
    q.add_argument("--coverage", type=pathlib.Path, required=True)
    q.add_argument("--output", type=pathlib.Path, required=True)
    q.add_argument("--batch-size", type=int, default=20)
    q.add_argument("--index", type=pathlib.Path, default=ROOT / "docs/legal-knowledge/generated")
    c = modes.add_parser("check")
    c.add_argument("--output", type=pathlib.Path)
    c.add_argument("--today", type=datetime.date.fromisoformat, help="date to judge version periods on (YYYY-MM-DD)")
    c.add_argument("--ends-soon-days", type=int, default=ENDS_SOON_DAYS)
    c.add_argument("--blind", action="store_true", help="print totals only, without per-proposition review data")
    c.add_argument("--validation-cache", type=pathlib.Path, help="trusted cache of exact-input successful validations")
    modes.add_parser("fill", help="write each quotation's archived version dates into the propositions")
    m = modes.add_parser("migrate", help="set schemaVersion 1.2.0 in selected propositions (only that line changes)")
    m.add_argument("--ids", nargs="+", metavar="ID", default=[])
    m.add_argument("--package", type=pathlib.Path, help="JSON file with propositionIds, members[].id or packages[].members[].id")
    m.add_argument("--all", action="store_true", help="every proposition; must be explicit")
    m.add_argument("--dry-run", action="store_true")
    args = parser.parse_args()
    if args.mode == "migrate":
        if not (args.ids or args.package or args.all):
            parser.error("migrate needs --ids, --package or --all")
        try:
            migrate(ROOT, args.ids, args.package, args.all, args.dry_run)
        except (ValueError, OSError) as error:
            sys.exit(f"migrate: {error}")
        return
    if args.mode == "queue":
        queue(args.input, args.coverage, args.index, args.output, args.batch_size)
    elif args.mode == "fill":
        fill(ROOT)
    else:
        check(ROOT, args.output, args.today, args.ends_soon_days, args.blind, args.validation_cache)


if __name__ == "__main__":
    main()
