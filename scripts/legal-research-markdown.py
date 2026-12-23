#!/usr/bin/env python3
"""Render compact, deterministic Markdown assignments from the legal review queue."""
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
TIERS = {"ACTIONABLE_SIGNAL": "p1", "STRUCTURAL_SIGNAL": "p2", "REFERENCE_ONLY": "p3"}
LABELS = {"p1": "Actionable signals", "p2": "Structural signals", "p3": "Article references"}
PACKAGE = re.compile(r"rq-[a-f0-9]{32}\Z")
PASSAGE = re.compile(r"p-[a-f0-9]{24}\Z")
SOURCE = re.compile(r"[a-z0-9][a-z0-9-]*\Z")
HASH = re.compile(r"[a-f0-9]{64}\Z")
CANDIDATE = re.compile(r"k-[a-f0-9]{32}\Z")
BATCH = re.compile(r"legal-research-p[123]-[0-9]{3,}\.md\Z")
ORDER = ROOT / "docs/legal-knowledge/research-order.json"
ORDER_VERSION = "1.1.0"
GROUP = re.compile(r"[a-z0-9][a-z0-9-]*\Z")


def rows(path):
    with path.open(encoding="utf-8") as file:
        for line in file:
            if line.strip():
                yield json.loads(line)


def digest(value):
    return hashlib.sha256(value).hexdigest()


def batch_identity(ids):
    return "rb-" + digest("\n".join(ids).encode())[:24]


def withdrawn_ids(batch):
    return batch.get("withdrawn", {}).get("packageIds", [])


def load_order(path, batch_size):
    """Validate the research order: frozen published batches and source relevance groups.

    A frozen batch keeps its number once published. Packages that left the queue for good (for example
    because their source was archived again) move from packageIds to withdrawn, with a note; the batch
    identity binds both lists, and a batch may be left with only withdrawn packages.
    """
    order = json.loads(path.read_bytes())
    if order.get("schemaVersion") != ORDER_VERSION or set(order["frozen"]) - set(TIERS.values()):
        raise ValueError("invalid research order")
    seen = set()
    for tier, batches in order["frozen"].items():
        for batch in batches:
            ids, gone = batch["packageIds"], withdrawn_ids(batch)
            if (set(batch) - {"batchIdentity", "packageIds", "relevanceOrdered", "withdrawn"}
                    or not isinstance(batch.get("relevanceOrdered", False), bool)
                    or ("withdrawn" in batch and (not gone or set(batch["withdrawn"]) != {"packageIds", "note"}
                                                  or not str(batch["withdrawn"]["note"]).strip()))
                    or not 1 <= len(ids) + len(gone) or len(ids) > batch_size
                    or any(not PACKAGE.fullmatch(i) or i in seen for i in ids + gone) or len(set(ids + gone)) != len(ids + gone)
                    or batch["batchIdentity"] != batch_identity(ids + gone)):
                raise ValueError("invalid frozen research batch")
            seen.update(ids + gone)
    groups = order["relevance"] + [order["unmatched"]]
    if (len({g["id"] for g in groups}) != len(groups) or any(not GROUP.fullmatch(g["id"]) or not g["label"] for g in groups)
            or any(not g["sourcePrefixes"] or any(not SOURCE.fullmatch(x) for x in g["sourcePrefixes"])
                   for g in order["relevance"])):
        raise ValueError("invalid relevance group")
    return order


def relevance(order, source_id):
    """Index and label of the first relevance group with a matching source ID prefix."""
    for rank, group in enumerate(order["relevance"]):
        if any(source_id.startswith(prefix) for prefix in group["sourcePrefixes"]):
            return rank, group["label"]
    return len(order["relevance"]), order["unmatched"]["label"]


def labels_for(order, batch):
    return list(dict.fromkeys(relevance(order, p["sourceId"])[1] for p in batch))


def arrange(tier, values, order, batch_size):
    """Frozen batches first, unchanged; then the rest by relevance group, keeping queue order within a group.

    Each batch is (packages, relevance labels or None, frozen order entry or None).
    """
    if order is None:
        return [(values[i:i + batch_size], None, None) for i in range(0, len(values), batch_size)]
    by_id = {p["packageId"]: p for p in values}
    batches, frozen = [], set()
    for batch in order["frozen"].get(tier, []):
        missing = [i for i in batch["packageIds"] if i not in by_id]
        if missing:
            raise ValueError(f"frozen batch {batch['batchIdentity']} no longer matches the queue: {missing[0]}; "
                             "refresh research-order.json deliberately")
        back = [i for i in withdrawn_ids(batch) if i in by_id]
        if back:
            raise ValueError(f"withdrawn package {back[0]} of frozen batch {batch['batchIdentity']} is in the queue again")
        packages = [by_id[i] for i in batch["packageIds"]]
        batches.append((packages, labels_for(order, packages) if batch.get("relevanceOrdered") else None, batch))
        frozen.update(batch["packageIds"])
    rest = sorted((p for p in values if p["packageId"] not in frozen),
                  key=lambda p: relevance(order, p["sourceId"])[0])
    for offset in range(0, len(rest), batch_size):
        batch = rest[offset:offset + batch_size]
        batches.append((batch, labels_for(order, batch), None))
    return batches



def queue_drift(grouped, order):
    """Report every discrepancy without changing the published assignment order."""
    if order is None:
        return []
    problems = []
    for tier in TIERS.values():
        current = {p["packageId"] for p in grouped[tier]}
        for number, batch in enumerate(order["frozen"].get(tier, []), 1):
            missing = [pid for pid in batch["packageIds"] if pid not in current]
            returned = [pid for pid in withdrawn_ids(batch) if pid in current]
            if missing or returned:
                problems.append({"tier": tier, "batchNumber": number,
                                 "batchIdentity": batch["batchIdentity"],
                                 "missingPackageIds": missing, "returnedPackageIds": returned})
    return problems


def require_current_order(grouped, order, report_path=None):
    """Write all drift findings, then fail closed; never infer legal successors."""
    problems = queue_drift(grouped, order)
    if report_path is not None:
        report_path.parent.mkdir(parents=True, exist_ok=True)
        report = {"schemaVersion": "1.0.0", "affectedBatchCount": len(problems),
                  "missingPackageCount": sum(len(p["missingPackageIds"]) for p in problems),
                  "returnedPackageCount": sum(len(p["returnedPackageIds"]) for p in problems),
                  "batches": problems}
        report_path.write_text(json.dumps(report, indent=2, sort_keys=True) + "\n", encoding="utf-8")
    if problems:
        lines = ["frozen batch drift: refresh research-order.json deliberately; "
                 "no completion or review transfers to a replacement package"]
        for p in problems:
            label = f"{p['tier'].upper()}-{p['batchNumber']:03d} ({p['batchIdentity']})"
            if p["missingPackageIds"]:
                lines.append(f"{label}: missing {', '.join(p['missingPackageIds'])}")
            if p["returnedPackageIds"]:
                lines.append(f"{label}: withdrawn package in the queue again: {', '.join(p['returnedPackageIds'])}")
        raise ValueError("\n".join(lines))


def freeze(order, arranged):
    """Freeze every rendered batch, so that a later queue only adds batches after the last published one."""
    frozen = {}
    for tier, batches in arranged.items():
        entries = []
        for packages, _, entry in batches:
            if entry is None:
                ids = [p["packageId"] for p in packages]
                entry = {"batchIdentity": batch_identity(ids), "packageIds": ids, "relevanceOrdered": True}
            entries.append(entry)
        if entries:
            frozen[tier] = entries
    return {**order, "frozen": frozen}


def build(queue, output, batch_size=10, index=None, check=False, order_path=None, freeze_order=False, drift_report=None):
    if not 1 <= batch_size <= 25:
        raise ValueError("batch size must be 1..25")
    coverage = json.loads((queue / "coverage.json").read_bytes())
    order = load_order(order_path, batch_size) if order_path is not None else None
    grouped = collections.defaultdict(list)
    packages, passages, candidates = set(), set(), set()
    indexed = None
    if index is not None:
        indexed = {p["id"]: p for p in legal_index.read_passages(index)}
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
    require_current_order(grouped, order, drift_report)
    # A new copy of a damaged page repeats law that is already assigned under the old copy.
    recopies = {sid for sid, s in sources.items() if s.get("recopyOf")} if indexed is not None else set()
    held = [p["packageId"] for tier in grouped for p in grouped[tier] if p["sourceId"] in recopies]
    grouped = collections.defaultdict(list, {tier: [p for p in ps if p["sourceId"] not in recopies]
                                             for tier, ps in grouped.items()})
    arranged = {tier: arrange(tier, grouped[tier], order, batch_size) for tier in TIERS.values()}
    if freeze_order:
        if order is None or check:
            raise ValueError("freezing needs a research order and cannot be combined with --check")
        order = freeze(order, arranged)
        arranged = {tier: arrange(tier, grouped[tier], order, batch_size) for tier in TIERS.values()}
    files, summary = {}, []
    for tier in TIERS.values():
        for number, (batch, labels, entry) in enumerate(arranged[tier], 1):
            name = f"legal-research-{tier}-{number:03d}.md"
            gone = withdrawn_ids(entry) if entry else []
            fingerprint = batch_identity([p["packageId"] for p in batch] + gone)[3:]
            withdrawn_note = f" Withdrawn: {len(gone)}." if gone else ""
            lines = [f"# Legal research {tier.upper()} — batch {number:03d}", "",
                     "[Back to assignment index](README.md) · [Research protocol](../README.md)", "",
                     f"Batch identity: `rb-{fingerprint}`",
                     f"Packages: {len(batch)}.{withdrawn_note} Research priority: {LABELS[tier]}.", ""]
            if labels:
                lines += [f"Product relevance: {'; '.join(labels)}.", ""]
            if not batch:
                lines += ["Nothing to claim: every package of this batch was withdrawn. See the note below.", ""]
            else:
                lines += [
                     "Claim this batch through the orchestrator before working. Before writing, run "
                     "`python3 scripts/legal-context.py --package <package ID>` and read the bundle: the whole article, "
                     "its neighbours, scope and definition articles, and the articles and other archived texts that refer "
                     "to it, amend it or derogate from it. Read the original source and surrounding provisions; "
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
            if gone:
                lines += ["## Withdrawn packages", "", entry["withdrawn"]["note"].strip(), ""]
                lines += [f"- `{i}`" for i in gone]
                lines.append("")
            files[name] = "\n".join(lines)
            relevance_cell = ("frozen (assigned before relevance ordering)" if order is not None and labels is None
                              else "; ".join(labels or []))
            if gone:
                relevance_cell = "; ".join(x for x in [relevance_cell, f"{len(gone)} withdrawn"] if x)
            summary.append((tier, name, fingerprint, len(batch), sum(len(p["passages"]) for p in batch),
                            sum(p["candidateCount"] for p in batch), relevance_cell))
    lines = ["# Legal research assignments", "",
             "[Legal knowledge workflow](../README.md) · [Propositions](../propositions/README.md)", "",
             "Generated navigation snapshot. Do not edit these assignment pages to track progress.", "",
             f"- Packages: {len(packages)}",
             f"- Distinct passages: {len(passages)}",
             f"- Candidate signals: {len(candidates)}",
             f"- Assignment Markdown files: {len(summary)}",
             f"- Maximum packages per assignment: {batch_size}",
             *([f"- Packages not assigned because their source is a new copy of a damaged page: {len(held)}"] if held else []), "",
             "Process P1 first, then P2 and P3. Priorities are research signals, not legal severity. "
             "An assignment is not proof of applicability. Package IDs bind the archived passage versions. "
             "A published batch keeps its number: new packages go into new batches after the last one. "
             "Claim by package ID, not filename.", "",
             "The orchestrator owns assignment coordination. Researchers must not self-approve; "
             "keep results in the proposition files and report completed, blocked and duplicate packages separately.", ""]
    if order is not None:
        def ranges(batches):
            parts = [f"{t.upper()}-001 to {t.upper()}-{len(b):03d}" for t, b in batches.items() if b]
            return ", ".join(parts[:-1]) + " and " + parts[-1] if len(parts) > 1 else "".join(parts)

        early = {t: [b for b in bs if not b.get("relevanceOrdered")] for t, bs in order["frozen"].items()}
        kept = ranges(order["frozen"])
        if kept:
            lines += [f"Batches {kept} are frozen in [the research order](../research-order.json): they keep their "
                      "number, package membership and order. A package that has left the queue for good is listed "
                      "on its page as withdrawn.", ""]
        if ranges(early):
            lines += [f"Batches {ranges(early)} were assigned before relevance ordering."
                      " Every other batch follows the relevance order below.", ""]
        lines += ["Packages are placed by relevance group: packages from sources in Flie's most needed "
                  "relevance group come first, then the next group, keeping queue order within a group. "
                  "Relevance follows the product's ticket priorities, not legal severity or applicability. "
                  "New packages are ordered among themselves and follow the last frozen batch.", "",
                  "| Rank | Relevance group | Tickets |", "|---:|---|---|"]
        lines += [f"| {rank} | {g['label']} | {g['tickets']} |" for rank, g in enumerate(order["relevance"], 1)]
        lines += [f"| {len(order['relevance']) + 1} | {order['unmatched']['label']} | — |", ""]
    for tier in TIERS.values():
        lines += [f"## {tier.upper()} — {LABELS[tier]}", ""]
        if order is None:
            lines += ["| Assignment | Batch identity | Packages | Passages | Signals |", "|---|---|---:|---:|---:|"]
            lines += [f"| [{name}]({name}) | `rb-{fingerprint}` | {n} | {np} | {nc} |"
                      for t, name, fingerprint, n, np, nc, _ in summary if t == tier]
        else:
            lines += ["| Assignment | Batch identity | Packages | Passages | Signals | Relevance |",
                      "|---|---|---:|---:|---:|---|"]
            lines += [f"| [{name}]({name}) | `rb-{fingerprint}` | {n} | {np} | {nc} | {rel} |"
                      for t, name, fingerprint, n, np, nc, rel in summary if t == tier]
        lines.append("")
    files["README.md"] = "\n".join(lines)
    if freeze_order:
        order_path.write_text(json.dumps(order, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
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
    parser.add_argument("--order", type=pathlib.Path, default=ORDER,
                        help="research order with frozen batches and relevance groups")
    parser.add_argument("--drift-report", type=pathlib.Path,
                        help="write all frozen assignment discrepancies as JSON before failing closed")
    parser.add_argument("--check", action="store_true")
    parser.add_argument("--freeze", action="store_true",
                        help="after a deliberate refresh, freeze every rendered batch in the research order")
    args = parser.parse_args()
    build(args.queue, args.output, args.batch_size, args.index, args.check, args.order, args.freeze, args.drift_report)


if __name__ == "__main__":
    main()
