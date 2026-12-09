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

ROOT = pathlib.Path(__file__).resolve().parents[1]
SPEC = importlib.util.spec_from_file_location("legal_index", pathlib.Path(__file__).with_name("legal-index.py"))
index = importlib.util.module_from_spec(SPEC)
sys.modules[SPEC.name] = index
SPEC.loader.exec_module(index)
VERSION = "1.0.0"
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


def encoded(value):
    return (json.dumps(value, ensure_ascii=False, sort_keys=True, separators=(",", ":"), allow_nan=False) + "\n").encode()


def digest(raw):
    return hashlib.sha256(raw).hexdigest()


def read(path):
    return json.loads(path.read_bytes())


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
    for p in rows(index_dir / "search-index.jsonl"):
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


def date(value):
    if not isinstance(value, str) or not re.fullmatch(r"\d{4}-\d{2}-\d{2}", value):
        raise ValueError("date must be YYYY-MM-DD")
    return datetime.date.fromisoformat(value)


def proposition_digest(proposal):
    """Hash the claims only: a review record or a second opinion does not change what is claimed."""
    return digest(encoded({k: v for k, v in proposal.items() if k not in {"review", "secondOpinions"}}))


def second_opinions(proposal, report_exists):
    """Advisory second readings (for example by Fable). They never change the review status."""
    opinions = proposal.get("secondOpinions", [])
    if not isinstance(opinions, list) or ("secondOpinions" in proposal and not opinions):
        raise ValueError("secondOpinions must be a non-empty array when present")
    previous = None
    for item in opinions:
        exact_keys(item, ["reviewer", "reviewedOn", "verdict", "report"])
        day = date(item["reviewedOn"])
        report = item["report"]
        if (not nonempty(item["reviewer"]) or item["verdict"] not in VERDICTS or day > datetime.date.today()
                or (previous and day < previous) or not isinstance(report, str)
                or not REPORT.fullmatch(report) or not report_exists(report.split("#")[0])):
            raise ValueError("invalid second opinion")
        previous = day


def validate(proposal, registry, indexed, topics, load_text, report_exists=lambda path: True):
    """No automatic promotion. Verify quotation and metadata, not legal entailment."""
    exact_keys(proposal, REQUIRED + (["secondOpinions"] if "secondOpinions" in proposal else []))
    if (proposal["schemaVersion"] != VERSION or not PROP_ID.fullmatch(proposal["id"])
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
        exact_keys(e, ["id", "sourceId", "sourceSha256", "passageId", "versionId", "quote"])
        p, source = indexed.get(e["passageId"]), registry.get(e["sourceId"])
        if (not re.fullmatch(r"e[1-9]\d*", e["id"]) or e["id"] in evidence or not p or not source
                or not nonempty(e["quote"]) or not HEX.fullmatch(e["sourceSha256"])
                or p["source"] != e["sourceId"] or p["sourceSha256"] != e["sourceSha256"]
                or source.get("sha256") != e["sourceSha256"] or p["versionId"] != e["versionId"]):
            raise ValueError("stale or invalid evidence reference")
        if e["quote"] not in load_text(e["sourceId"], e["passageId"]):
            raise ValueError("quotation absent from extracted passage")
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
    if used != set(evidence):
        raise ValueError("unused evidence")
    if not isinstance(proposal["limitations"], list) or not proposal["limitations"] or not all(nonempty(x) for x in proposal["limitations"]):
        raise ValueError("limitations are required")
    second_opinions(proposal, report_exists)
    review = proposal["review"]
    if review is None:
        return "PROPOSED"
    exact_keys(review, ["decision", "reviewer", "reviewedOn", "registerId", "propositionSha256",
        "originalChecked", "applicabilityChecked", "notes"])
    if (review["decision"] not in {"RESEARCH_REVIEWED", "REJECTED"} or not nonempty(review["reviewer"])
            or date(review["reviewedOn"]) > datetime.date.today()
            or review["registerId"] not in reg or review["propositionSha256"] != proposition_digest(proposal)
            or not nonempty(review["notes"]) or type(review["originalChecked"]) is not bool
            or type(review["applicabilityChecked"]) is not bool):
        raise ValueError("invalid or stale manual review record")
    if review["decision"] == "RESEARCH_REVIEWED" and not (review["originalChecked"] and review["applicabilityChecked"]):
        raise ValueError("research review requires both checks")
    return review["decision"]


def check(root, output=None):
    registry = {s["id"]: s for s in index.manifest(root)}
    generated = root / "docs/legal-knowledge/generated"
    indexed = {}
    for p in rows(generated / "search-index.jsonl"):
        if p["id"] in indexed:
            raise ValueError("duplicate passage ID")
        indexed[p["id"]] = p
    topics = set(index.REG.findall((root / "docs/regulations-details.md").read_text()))
    cache = {}

    def text(sid, pid):
        if sid not in cache:
            source = registry[sid]
            blocks, _, _ = index.load_source(root, source)
            cache[sid] = {p["id"]: "\n".join(b.text for b in blocks[p["firstBlock"] - 1:p["lastBlock"]])
                          for p in index.passages(source, blocks)}
        if pid not in cache[sid]:
            raise ValueError("passage missing in original re-extraction")
        return cache[sid][pid]

    report, seen = [], set()
    folder = root / "docs/legal-knowledge/propositions"
    for path in sorted(folder.glob("*.json")):
        proposal = read(path)
        pid = proposal["id"]
        if pid != path.stem or pid in seen:
            raise ValueError("duplicate or misnamed proposition")
        seen.add(pid)
        try:
            state = validate(proposal, registry, indexed, topics, text, lambda path: (root / path).is_file())
        except (ValueError, KeyError, TypeError) as error:
            raise ValueError(f"{path.name}: {error}") from error
        report.append({"id": pid, "title": proposal["title"], "status": state,
                       "sha256": proposition_digest(proposal), "kind": proposal["kind"],
                       "regulatoryIds": proposal["regulatoryIds"],
                       "secondOpinions": [o["verdict"] for o in proposal.get("secondOpinions", [])],
                       "sourceIds": sorted({e["sourceId"] for e in proposal["evidence"]})})
    result = {"schemaVersion": VERSION, "propositionCount": len(report),
              "byStatus": dict(collections.Counter(p["status"] for p in report)), "propositions": report}
    if output:
        write(output / "propositions.json", encoded(result))
    print(json.dumps(result, ensure_ascii=False, sort_keys=True))
    return result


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
    args = parser.parse_args()
    if args.mode == "queue":
        queue(args.input, args.coverage, args.index, args.output, args.batch_size)
    else:
        check(ROOT, args.output)


if __name__ == "__main__":
    main()
