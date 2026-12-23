#!/usr/bin/env python3
"""Offline multilingual legal research candidates; never executable legal rules."""
import argparse
import collections
import hashlib
import importlib.util
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parents[1]
SPEC = importlib.util.spec_from_file_location("legal_index", pathlib.Path(__file__).with_name("legal-index.py"))
legal_index = importlib.util.module_from_spec(SPEC)
sys.modules[SPEC.name] = legal_index
SPEC.loader.exec_module(legal_index)
VERSION = "1.0.0"
HEX = re.compile(r"[0-9a-f]{64}\Z")
SOURCE_ID = re.compile(r"[a-z0-9][a-z0-9-]*\Z")
PASSAGE_ID = re.compile(r"p-[0-9a-f]{24}\Z")

# These are lexical signals, not semantic assertions. Preserve wording, negation,
# dates, and surrounding context; do not normalize values into executable rules.
PATTERNS = [
    ("obligation", "nl", r"\b(?:moet(?:en)?|is verplicht|zijn verplicht|dient|dienen|gehouden (?:is|zijn)|verplicht te)\b"),
    ("obligation", "fr", r"\b(?:doit|doivent|est tenu(?:e)?|sont tenu(?:e)?s|est obligatoire|sont obligatoires)\b"),
    ("obligation", "de", r"\b(?:muss|müssen|ist verpflichtet|sind verpflichtet|hat die Pflicht)\b"),
    ("obligation", "en", r"\b(?:must|shall|is required to|are required to|is obliged to)\b"),
    ("prohibition", "nl", r"\b(?:verboden|mag niet|mogen niet|niet toegestaan)\b"),
    ("prohibition", "fr", r"\b(?:interdit(?:e|s|es)?|ne peut pas|ne peuvent pas|ne doit pas)\b"),
    ("prohibition", "de", r"\b(?:verboten|darf nicht|dürfen nicht|nicht zulässig)\b"),
    ("prohibition", "en", r"\b(?:prohibited|must not|shall not|may not|not permitted)\b"),
    ("exception", "nl", r"\b(?:behoudens|tenzij|in afwijking van|met uitzondering van|vrijgesteld van|niet van toepassing)\b"),
    ("exception", "fr", r"\b(?:sauf|à moins que|par dérogation à|à l['’]exception de|dispensé(?:e)? de|ne s['’]applique pas)\b"),
    ("exception", "de", r"\b(?:es sei denn|abweichend von|mit Ausnahme von|befreit von|findet keine Anwendung)\b"),
    ("exception", "en", r"\b(?:unless|except(?:ion)?|by way of derogation|exempt from|does not apply|shall not apply)\b"),
    ("definition", "nl", r"\b(?:wordt verstaan onder|worden verstaan onder|wordt begrepen onder|voor de toepassing van .{1,100} verstaan)\b"),
    ("definition", "fr", r"\b(?:on entend par|il faut entendre par|aux fins de .{1,100} on entend)\b"),
    ("definition", "de", r"\b(?:im Sinne .{1,100} bezeichnet|versteht man unter|ist zu verstehen unter)\b"),
    ("definition", "en", r"\b(?:means|shall mean|for the purposes of .{1,100} means)\b"),
    ("deadline", "nl", r"\b(?:uiterlijk|ten laatste|binnen|vóór|voorafgaand aan)\s+(?:de\s+)?(?:\d[\d.,]*\s*(?:werkdagen|kalenderdagen|dagen|weken|maanden|jaren|uur|uren)|\d{1,2}\s+[a-zéû]+(?:\s+\d{4})?)\b"),
    ("deadline", "fr", r"\b(?:au plus tard|dans un délai de|dans les|avant)\s+(?:le\s+|les\s+)?(?:\d[\d.,]*\s*(?:jours ouvrables|jours|semaines|mois|ans|heures)|\d{1,2}\s+[a-zéû]+(?:\s+\d{4})?)\b"),
    ("deadline", "de", r"\b(?:spätestens|innerhalb von|innerhalb|vor)\s+(?:dem\s+)?\d[\d.,]*\s*(?:Werktagen|Tagen|Wochen|Monaten|Jahren|Stunden)\b"),
    ("deadline", "en", r"\b(?:within|no later than|at least)\s+\d[\d.,]*\s*(?:working days|calendar days|days|weeks|months|years|hours)\b"),
    ("threshold", "nl", r"\b(?:ten minste|minstens|ten hoogste|maximaal|minimaal|meer dan|minder dan|vanaf)\s+\d[\d., ]*(?:\s*(?:%|€|EUR|euro|uren|uur|dagen|werknemers|kg|m²|m2))?"),
    ("threshold", "fr", r"\b(?:au moins|au maximum|au minimum|plus de|moins de|à partir de)\s+\d[\d., ]*(?:\s*(?:%|€|EUR|euros?|heures|jours|travailleurs|kg|m²|m2))?"),
    ("threshold", "de", r"\b(?:mindestens|höchstens|mehr als|weniger als|ab)\s+\d[\d., ]*(?:\s*(?:%|€|EUR|Euro|Stunden|Tage|kg|m²|m2))?"),
    ("threshold", "en", r"\b(?:at least|at most|more than|less than|not exceeding|up to)\s+\d[\d., ]*(?:\s*(?:%|€|EUR|euros?|hours|days|workers|kg|m²|m2))?"),
    ("financial", "nl", r"\b(?:premie|subsidie|vermindering|vrijstelling|tegemoetkoming|belastingkrediet|aftrek)\b"),
    ("financial", "fr", r"\b(?:prime|subvention|réduction|exonération|dispense|crédit d['’]impôt|déduction)\b"),
    ("financial", "de", r"\b(?:Prämie|Zuschuss|Ermäßigung|Befreiung|Steuergutschrift|Abzug)\b"),
    ("financial", "en", r"\b(?:subsidy|grant|tax credit|exemption|deduction|rebate)\b"),
    ("amendment", "nl", r"\b(?:wordt vervangen door|worden vervangen door|wordt opgeheven|worden opgeheven|wordt ingevoegd|wordt gewijzigd)\b"),
    ("amendment", "fr", r"\b(?:est remplacé(?:e)? par|sont remplacé(?:e)?s par|est abrogé(?:e)?|est inséré(?:e)?|est modifié(?:e)?)\b"),
    ("amendment", "de", r"\b(?:wird ersetzt durch|wird aufgehoben|wird eingefügt|wird geändert)\b"),
    ("amendment", "en", r"\b(?:is replaced by|are replaced by|is repealed|is inserted|is amended)\b"),
    ("reference", "und", r"\b(?:art(?:ikel|icle)?\.?|Artikel)\s+(?:[IVXLCDM]+\.[0-9]+(?:[./:-][0-9]+)*[a-z]*|[0-9]+(?:[./:-][0-9]+)*[a-z]*|premier|eerste)(?=$|[\s.,:;§()\u2013-])"),
]
RULES = [(kind, language, re.compile(pattern, re.I)) for kind, language, pattern in PATTERNS]
KINDS = sorted({kind for kind, _, _ in RULES})


def encoded(obj):
    return (json.dumps(obj, ensure_ascii=False, sort_keys=True, separators=(",", ":"), allow_nan=False) + "\n").encode()


def digest(raw):
    return hashlib.sha256(raw).hexdigest()


def read_json(path):
    return json.loads(path.read_bytes())


def rows(path):
    with path.open(encoding="utf-8") as file:
        for line in file:
            if line.strip():
                yield json.loads(line)


def write(path, raw):
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_suffix(path.suffix + ".tmp")
    tmp.write_bytes(raw)
    tmp.replace(path)


def candidate_id(passage_id, kind, lang, start, end):
    return "k-" + digest(encoded([VERSION, passage_id, kind, lang, start, end]))[:32]


def signal_text(passage):
    """The text signals are matched on: the first extraction's where an HTML encoding was corrected since.

    Candidate and research package IDs bind these offsets, so published assignments do not change
    with the correction. Researchers read the corrected `text` of the passage."""
    return passage.get("historicalText", passage["text"])


def extract(document):
    """Emit exact Unicode-codepoint spans from the text signals are matched on."""
    for passage in document["passages"]:
        text = signal_text(passage)
        for kind, lang, pattern in RULES:
            for match in pattern.finditer(text):
                start, end = match.span()
                while end > start and text[end - 1].isspace():
                    end -= 1
                left, right = max(0, start - 100), min(len(text), end + 140)
                yield {
                    "schemaVersion": VERSION,
                    "id": candidate_id(passage["id"], kind, lang, start, end),
                    "kind": kind, "signalLanguage": lang, "reviewStatus": "UNREVIEWED",
                    "method": "LEXICAL_SIGNAL", "sourceId": document["documentId"],
                    "sourceSha256": passage["sourceSha256"], "passageId": passage["id"],
                    "authority": document["source"]["authority"], "sourceStatus": document["source"]["status"],
                    "extractionStatus": document["extraction"]["indexStatus"],
                    "article": passage["article"], "paragraph": passage["paragraph"],
                    "versionId": passage["versionId"], "versionStart": passage["versionStart"],
                    "versionEnd": passage["versionEnd"], "locator": passage["locator"],
                    "start": start, "end": end, "signal": text[start:end],
                    "contextStart": left, "contextEnd": right, "context": text[left:right],
                }


def validate_candidate(candidate, document, passage):
    text = signal_text(passage)
    start, end = candidate["start"], candidate["end"]
    left, right = candidate["contextStart"], candidate["contextEnd"]
    if not 0 <= left <= start < end <= right <= len(text):
        raise ValueError("invalid evidence offsets")
    if (candidate["signal"] != text[start:end] or candidate["context"] != text[left:right]
            or candidate["passageId"] != passage["id"] or candidate["sourceId"] != document["documentId"]
            or candidate["sourceSha256"] != passage["sourceSha256"]
            or candidate["reviewStatus"] != "UNREVIEWED" or candidate["method"] != "LEXICAL_SIGNAL"
            or candidate["kind"] not in KINDS or candidate["schemaVersion"] != VERSION
            or candidate["id"] != candidate_id(passage["id"], candidate["kind"], candidate["signalLanguage"], start, end)):
        raise ValueError("candidate provenance or evidence mismatch")
    for field in ("article", "paragraph", "versionId", "versionStart", "versionEnd", "locator"):
        if candidate[field] != passage[field]:
            raise ValueError("candidate locator metadata mismatch")
    if (candidate["authority"] != document["source"]["authority"]
            or candidate["sourceStatus"] != document["source"]["status"]
            or candidate["extractionStatus"] != document["extraction"]["indexStatus"]):
        raise ValueError("candidate source metadata mismatch")


def build(input_dir, output_dir):
    manifest = read_json(input_dir / "manifest.json")
    if manifest["schemaVersion"] != "1.0.0":
        raise ValueError("unsupported structured document schema")
    shard, shards = manifest["shard"], manifest["shards"]
    if not 0 <= shard < shards:
        raise ValueError("invalid shard")
    output_dir.mkdir(parents=True, exist_ok=True)
    output = output_dir / "candidates.jsonl"
    temp = output.with_suffix(".tmp")
    counts, records, seen = collections.Counter(), [], set()
    passage_total = 0
    with temp.open("wb") as file:
        for record in manifest["documents"]:
            sid = record["documentId"]
            if (not SOURCE_ID.fullmatch(sid) or sid in seen or int(digest(sid.encode()), 16) % shards != shard
                    or record["path"] != f"documents/{sid}.json"):
                raise ValueError("invalid or duplicate document in shard")
            seen.add(sid)
            raw = (input_dir / record["path"]).read_bytes()
            if digest(raw) != record["sha256"]:
                raise ValueError("structured document checksum differs")
            document = json.loads(raw)
            if (document["schemaVersion"] != "1.0.0" or document["documentId"] != sid
                    or document["source"]["id"] != sid or document["source"].get("sha256") != record["sourceSha256"]
                    or document["extraction"]["indexStatus"] != record["indexStatus"]
                    or document["extraction"]["reviewStatus"] != "UNREVIEWED"):
                raise ValueError("structured document manifest mismatch")
            by_id = {p["id"]: p for p in document["passages"]}
            if (len(by_id) != len(document["passages"]) or len(by_id) != record["passages"]
                    or any(not PASSAGE_ID.fullmatch(p["id"]) or p["source"] != sid
                           or p["sourceSha256"] != record["sourceSha256"] for p in document["passages"])):
                raise ValueError("invalid document passages")
            local, candidate_ids, matched = collections.Counter(), set(), set()
            for candidate in extract(document):
                validate_candidate(candidate, document, by_id[candidate["passageId"]])
                if candidate["id"] in candidate_ids:
                    raise ValueError("duplicate candidate ID")
                candidate_ids.add(candidate["id"])
                matched.add(candidate["passageId"])
                local[candidate["kind"]] += 1
                file.write(encoded(candidate))
            counts.update(local)
            passage_total += len(by_id)
            records.append({"documentId": sid, "sourceSha256": record["sourceSha256"],
                            "documentSha256": record["sha256"], "extractionStatus": record["indexStatus"],
                            "passages": len(by_id), "matchedPassages": len(matched),
                            "candidates": sum(local.values()), "byKind": dict(local)})
    if len(records) != manifest["sourceCount"] or passage_total != manifest["passageCount"]:
        raise ValueError("input shard coverage mismatch")
    temp.replace(output)
    result = {"schemaVersion": VERSION, "shard": shard, "shards": shards, "documents": records,
              "sourceCount": len(records), "passageCount": passage_total, "candidateCount": sum(counts.values()),
              "byKind": dict(counts), "candidateSha256": digest(output.read_bytes()),
              "extractorSha256": digest(pathlib.Path(__file__).read_bytes())}
    write(output_dir / "manifest.json", encoded(result))
    print(f"Knowledge shard {shard}/{shards}: {len(records)} sources, {passage_total} passages, {result['candidateCount']} candidates")
    return result


def aggregate(input_dir, output_dir, index_dir, shards):
    source_rows = list(rows(index_dir / "sources.jsonl"))
    sources = {r["id"]: r for r in source_rows}
    if len(sources) != len(source_rows):
        raise ValueError("duplicate index source")
    passage_rows = {}
    for p in legal_index.read_passages(index_dir):
        if p["id"] in passage_rows:
            raise ValueError("duplicate index passage")
        passage_rows[p["id"]] = p
    counts, extraction, documents, candidate_ids = collections.Counter(), collections.Counter(), {}, set()
    for shard in range(shards):
        folder = input_dir / f"legal-knowledge-shard-{shard}"
        manifest = read_json(folder / "manifest.json")
        candidate_file = folder / "candidates.jsonl"
        if (manifest["schemaVersion"] != VERSION or manifest["shard"] != shard or manifest["shards"] != shards
                or manifest["extractorSha256"] != digest(pathlib.Path(__file__).read_bytes())
                or manifest["candidateSha256"] != digest(candidate_file.read_bytes())):
            raise ValueError("candidate shard checksum or version mismatch")
        local_docs, local_counts, matched = {}, collections.Counter(), collections.defaultdict(set)
        for record in manifest["documents"]:
            sid = record["documentId"]
            if sid in documents or sid not in sources or int(digest(sid.encode()), 16) % shards != shard:
                raise ValueError("duplicate or misplaced document")
            src = sources[sid]
            if (record["sourceSha256"] != src["sha256"] or record["passages"] != src["passages"]
                    or record["extractionStatus"] != src["extraction"]):
                raise ValueError("source index mismatch")
            documents[sid] = record
            local_docs[sid] = record
            extraction[record["extractionStatus"]] += 1
        by_source = collections.defaultdict(collections.Counter)
        for c in rows(candidate_file):
            sid, pid = c["sourceId"], c["passageId"]
            p = passage_rows.get(pid)
            if (sid not in local_docs or not p or p["source"] != sid or c["id"] in candidate_ids
                    or c["sourceSha256"] != p["sourceSha256"] or c["reviewStatus"] != "UNREVIEWED"
                    or c["schemaVersion"] != VERSION or c["method"] != "LEXICAL_SIGNAL"
                    or c["kind"] not in KINDS or c["authority"] != p["authority"]
                    or c["sourceStatus"] != p["status"] or c["extractionStatus"] != sources[sid]["extraction"]
                    or c["id"] != candidate_id(pid, c["kind"], c["signalLanguage"], c["start"], c["end"])):
                raise ValueError("candidate index mismatch")
            if any(c[field] != p[field] for field in ("article", "paragraph", "versionId", "versionStart", "versionEnd", "locator")):
                raise ValueError("candidate locator mismatch")
            candidate_ids.add(c["id"])
            local_counts[c["kind"]] += 1
            by_source[sid][c["kind"]] += 1
            matched[sid].add(pid)
        for sid, record in local_docs.items():
            if (record["byKind"] != dict(by_source[sid]) or record["candidates"] != sum(by_source[sid].values())
                    or record["matchedPassages"] != len(matched[sid])):
                raise ValueError("candidate document counts differ")
        if (manifest["byKind"] != dict(local_counts) or manifest["candidateCount"] != sum(local_counts.values())
                or manifest["sourceCount"] != len(local_docs)
                or manifest["passageCount"] != sum(r["passages"] for r in local_docs.values())):
            raise ValueError("candidate shard counts differ")
        counts.update(local_counts)
    if set(documents) != set(sources) or sum(r["passages"] for r in documents.values()) != len(passage_rows):
        raise ValueError("incomplete corpus coverage")
    result = {"schemaVersion": VERSION, "sourceCount": len(documents), "passageCount": len(passage_rows),
              "matchedPassages": sum(r["matchedPassages"] for r in documents.values()),
              "candidateCount": sum(counts.values()), "byKind": dict(counts), "extraction": dict(extraction),
              "documents": [documents[sid] for sid in sorted(documents)],
              "reviewStatus": "UNREVIEWED", "method": "LEXICAL_SIGNAL"}
    write(output_dir / "coverage.json", encoded(result))
    summary = ["# Legal knowledge candidate coverage", "",
               "**Unreviewed lexical signals — not legal conclusions or executable rules.**", "",
               f"- Registered sources: {result['sourceCount']}",
               f"- Indexed passages scanned: {result['passageCount']}",
               f"- Passages with at least one signal: {result['matchedPassages']}",
               f"- Candidate signals (not distinct legal obligations): {result['candidateCount']}", "",
               "| Kind | Candidates |", "|---|---:|"]
    summary += [f"| {kind} | {counts[kind]} |" for kind in KINDS]
    summary += ["", "Missing texts, scans, false positives and false negatives require review. Absence of a signal is not evidence that no legal obligation exists.", ""]
    write(output_dir / "README.md", "\n".join(summary).encode())
    print("\n".join(summary))
    return result


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    modes = parser.add_subparsers(dest="mode", required=True)
    extract_parser = modes.add_parser("extract")
    extract_parser.add_argument("--input", type=pathlib.Path, required=True)
    extract_parser.add_argument("--output", type=pathlib.Path, required=True)
    aggregate_parser = modes.add_parser("aggregate")
    aggregate_parser.add_argument("--input", type=pathlib.Path, required=True)
    aggregate_parser.add_argument("--output", type=pathlib.Path, required=True)
    aggregate_parser.add_argument("--index", type=pathlib.Path, default=ROOT / "docs/legal-knowledge/generated")
    aggregate_parser.add_argument("--shards", type=int, default=6)
    args = parser.parse_args()
    if args.mode == "extract":
        build(args.input, args.output)
    else:
        if args.shards < 1:
            parser.error("--shards must be positive")
        aggregate(args.input, args.output, args.index, args.shards)


if __name__ == "__main__":
    main()
