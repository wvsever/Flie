#!/usr/bin/env python3
"""Render compact, deterministic Markdown assignments from the legal review queue."""
import argparse
import collections
import hashlib
import json
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parents[1]
TIERS = {"ACTIONABLE_SIGNAL": "p1", "STRUCTURAL_SIGNAL": "p2", "REFERENCE_ONLY": "p3"}
LABELS = {"p1": "Actionable signals", "p2": "Structural signals", "p3": "Article references"}
PACKAGE = re.compile(r"rq-[a-f0-9]{32}\Z")
PASSAGE = re.compile(r"p-[a-f0-9]{24}\Z")
SOURCE = re.compile(r"[a-z0-9][a-z0-9-]*\Z")
HASH = re.compile(r"[a-f0-9]{64}\Z")
CANDIDATE = re.compile(r"k-[a-f0-9]{32}\Z")
BATCH = re.compile(r"legal-research-p[123]-[0-9]{3,}\.md\Z")


def rows(path):
    with path.open(encoding="utf-8") as file:
        for line in file:
            if line.strip():
                yield json.loads(line)


def digest(value):
    return hashlib.sha256(value).hexdigest()


def build(queue, output, batch_size=10, index=None, check=False):
    if not 1 <= batch_size <= 25:
        raise ValueError("batch size must be 1..25")
    coverage = json.loads((queue / "coverage.json").read_bytes())
    grouped = collections.defaultdict(list)
    packages, passages, candidates = set(), set(), set()
    indexed = None
    if index is not None:
        indexed = {p["id"]: p for p in rows(index / "search-index.jsonl")}
        if len(indexed) != coverage["indexedPassageCount"]:
            raise ValueError("stale corpus passage count")
        sources = {p["id"]: p for p in rows(index / "sources.jsonl")}
        if len(sources) != coverage["registeredSourceCount"]:
            raise ValueError("stale corpus source count")
    for p in rows(queue / "packages.jsonl"):
        pid, sid = p["packageId"], p["sourceId"]
        if (p["schemaVersion"] != "1.0.0" or p["status"] != "UNREVIEWED"
                or not PACKAGE.fullmatch(pid) or pid in packages or not SOURCE.fullmatch(sid)
                or not HASH.fullmatch(p["sourceSha256"]) or p["priority"] not in TIERS
                or not 1 <= len(p["passages"]) <= coverage["batchSize"]):
            raise ValueError("invalid or duplicate review package")
        package_passages = [r["passageId"] for r in p["passages"]]
        identity = json.dumps(["1.0.0", sid, p["priority"], package_passages],
                              ensure_ascii=False, sort_keys=True, separators=(",", ":")) + "\n"
        if pid != "rq-" + digest(identity.encode())[:32]:
            raise ValueError("package ID does not bind to its passages")
        if indexed is not None and (sid not in sources or sources[sid]["sha256"] != p["sourceSha256"]):
            raise ValueError("stale source hash")
        local_count = 0
        for r in p["passages"]:
            rid = r["passageId"]
            if (not PASSAGE.fullmatch(rid) or rid in passages or r["sourceId"] != sid
                    or r["sourceSha256"] != p["sourceSha256"]):
                raise ValueError("invalid or duplicate passage")
            if indexed is not None and (rid not in indexed or indexed[rid]["source"] != sid
                                        or indexed[rid]["sourceSha256"] != p["sourceSha256"]):
                raise ValueError("stale indexed passage")
            passages.add(rid)
            for cid in r["candidateIds"]:
                if not CANDIDATE.fullmatch(cid) or cid in candidates:
                    raise ValueError("invalid or duplicate candidate")
                candidates.add(cid)
                local_count += 1
        if local_count != p["candidateCount"]:
            raise ValueError("package candidate count differs")
        packages.add(pid)
        grouped[TIERS[p["priority"]]].append(p)
    counts = {key: len(grouped[tier]) for key, tier in TIERS.items() if grouped[tier]}
    if (len(packages) != coverage["packageCount"] or len(passages) != coverage["matchedPassages"]
            or len(candidates) != coverage["candidateCount"] or counts != coverage["packagesByPriority"]):
        raise ValueError("incomplete review queue")
    files, summary = {}, []
    for tier in TIERS.values():
        values = grouped[tier]
        for offset in range(0, len(values), batch_size):
            batch = values[offset:offset + batch_size]
            name = f"legal-research-{tier}-{offset // batch_size + 1:03d}.md"
            fingerprint = digest("\n".join(p["packageId"] for p in batch).encode())[:24]
            lines = [f"# Legal research {tier.upper()} — batch {offset // batch_size + 1:03d}", "",
                     "[Back to assignment index](README.md) · [Research protocol](../README.md)", "",
                     f"Batch identity: `rb-{fingerprint}`",
                     f"Packages: {len(batch)}. Research priority: {LABELS[tier]}.", "",
                     "Claim this batch through the orchestrator before working. Read the original source and surrounding provisions; "
                     "write evidence-backed propositions with review set to null. Report completion separately. "
                     "This is an unreviewed research assignment, not a legal conclusion.", ""]
            for p in batch:
                sid = p["sourceId"]
                lines += [f"## {p['packageId']}", "",
                          f"- Source: [{sid}](../generated/sources/{sid}.md)",
                          f"- Archived SHA-256: `{p['sourceSha256']}`",
                          f"- Authority: {p['authority']}; extraction: {p['extractionStatus']}",
                          f"- Passages: {len(p['passages'])}; candidate signals: {p['candidateCount']}", ""]
                if p["regulatoryTopicHints"]:
                    lines += ["Topic hints: " + ", ".join(sorted(p["regulatoryTopicHints"])) + ".", ""]
                lines += ["Exact passage IDs (open the source navigation page or retrieve with legal-index.py):", ""]
                lines += [f"- `{r['passageId']}`" for r in p["passages"]]
                lines.append("")
            files[name] = "\n".join(lines)
            summary.append((tier, name, fingerprint, len(batch), sum(len(p["passages"]) for p in batch),
                            sum(p["candidateCount"] for p in batch)))
    lines = ["# Legal research assignments", "",
             "[Legal knowledge workflow](../README.md) · [Propositions](../propositions/README.md)", "",
             "Generated navigation snapshot. Do not edit these assignment pages to track progress.", "",
             f"- Packages: {len(packages)}",
             f"- Distinct passages: {len(passages)}",
             f"- Candidate signals: {len(candidates)}",
             f"- Assignment Markdown files: {len(summary)}",
             f"- Maximum packages per assignment: {batch_size}", "",
             "Process P1 first, then P2 and P3. Priorities are research signals, not legal severity. "
             "An assignment is not proof of applicability. Package IDs bind the archived passage versions; "
             "batch ordinal names may change when the corpus changes. Claim by package ID, not filename.", "",
             "The orchestrator owns assignment coordination. Researchers must not self-approve; "
             "keep results in the proposition files and report completed, blocked and duplicate packages separately.", ""]
    for tier in TIERS.values():
        lines += [f"## {tier.upper()} — {LABELS[tier]}", "",
                  "| Assignment | Batch identity | Packages | Passages | Signals |",
                  "|---|---|---:|---:|---:|"]
        lines += [f"| [{name}]({name}) | `rb-{fingerprint}` | {n} | {np} | {nc} |"
                  for t, name, fingerprint, n, np, nc in summary if t == tier]
        lines.append("")
    files["README.md"] = "\n".join(lines)
    existing = {p.name for p in output.glob("*.md") if p.name == "README.md" or BATCH.fullmatch(p.name)}
    if check:
        if existing != set(files) or any((output / name).read_bytes() != content.encode() for name, content in files.items()):
            raise ValueError("research assignment snapshot differs")
    else:
        output.mkdir(parents=True, exist_ok=True)
        for name, content in files.items():
            (output / name).write_bytes(content.encode())
        for name in existing - set(files):
            (output / name).unlink()
    print(f"Research assignments: {len(summary)} Markdown batches, {len(packages)} packages, "
          f"{len(passages)} passages, {len(candidates)} candidate signals")
    return len(summary)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--queue", type=pathlib.Path, required=True)
    parser.add_argument("--output", type=pathlib.Path, required=True)
    parser.add_argument("--index", type=pathlib.Path, default=ROOT / "docs/legal-knowledge/generated")
    parser.add_argument("--batch-size", type=int, default=10)
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    build(args.queue, args.output, args.batch_size, args.index, args.check)


if __name__ == "__main__":
    main()
