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
GROUP = re.compile(r"[a-z0-9][a-z0-9-]*\Z")


def rows(path):
    with path.open(encoding="utf-8") as file:
        for line in file:
            if line.strip():
                yield json.loads(line)


def digest(value):
    return hashlib.sha256(value).hexdigest()


def load_order(path, batch_size):
    """Validate the research order: frozen published batches and source relevance groups."""
    order = json.loads(path.read_bytes())
    if order.get("schemaVersion") != "1.0.0" or set(order["frozen"]) - set(TIERS.values()):
        raise ValueError("invalid research order")
    seen = set()
    for tier, batches in order["frozen"].items():
        for batch in batches:
            ids = batch["packageIds"]
            if (not 1 <= len(ids) <= batch_size or any(not PACKAGE.fullmatch(i) or i in seen for i in ids)
                    or batch["batchIdentity"] != "rb-" + digest("\n".join(ids).encode())[:24]):
                raise ValueError("invalid frozen research batch")
            seen.update(ids)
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


def arrange(tier, values, order, batch_size):
    """Frozen batches first, unchanged; then the rest by relevance group, keeping queue order within a group."""
    if order is None:
        return [(values[i:i + batch_size], None) for i in range(0, len(values), batch_size)]
    by_id = {p["packageId"]: p for p in values}
    batches, frozen = [], set()
    for batch in order["frozen"].get(tier, []):
        missing = [i for i in batch["packageIds"] if i not in by_id]
        if missing:
            raise ValueError(f"frozen batch {batch['batchIdentity']} no longer matches the queue: {missing[0]}; "
                             "refresh research-order.json deliberately")
        batches.append(([by_id[i] for i in batch["packageIds"]], None))
        frozen.update(batch["packageIds"])
    rest = sorted((p for p in values if p["packageId"] not in frozen),
                  key=lambda p: relevance(order, p["sourceId"])[0])
    for offset in range(0, len(rest), batch_size):
        batch = rest[offset:offset + batch_size]
        labels = list(dict.fromkeys(relevance(order, p["sourceId"])[1] for p in batch))
        batches.append((batch, labels))
    return batches


HISTORY = ROOT / "docs/legal-knowledge/research"
HISTORICAL_SECTION = re.compile(r"^## (rq-[a-f0-9]{32})$", re.M)
HISTORICAL_IDENTITY = re.compile(r"^Batch identity: `(rb-[a-f0-9]{24})`$", re.M)
HISTORICAL_SOURCE = re.compile(r"^- Source: \[([a-z0-9][a-z0-9-]*)\]\(", re.M)
HISTORICAL_HASH = re.compile(r"^- Archived SHA-256: `([a-f0-9]{64})`$", re.M)
HISTORICAL_PASSAGE = re.compile(r"^- `(p-[a-f0-9]{24})`$", re.M)
RETIRED_NOTE = "**Historical package — not in the current queue. Do not assign or treat as completed. See [reconciliation](reconciliation.md).**"
PRIORITY_FOR = {tier: kind for kind, tier in TIERS.items()}


def load_history(path, batch_size, order):
    """Treat all published numbered batches as immutable identity assignments.

    Parse only the generated identity and evidence fields, not free-text progress.
    A package missing from the current queue retains its old ID and evidence.
    """
    history = collections.defaultdict(list)
    seen = set()
    for page in sorted(path.glob("legal-research-p*.md")):
        if not BATCH.fullmatch(page.name):
            continue
        _, _, tier, number = page.stem.split("-")
        number = int(number)
        content = page.read_text(encoding="utf-8")
        identity = HISTORICAL_IDENTITY.findall(content)
        sections = list(HISTORICAL_SECTION.finditer(content))
        ids = [m.group(1) for m in sections]
        expected = "rb-" + digest("\n".join(ids).encode())[:24]
        if (identity != [expected] or not 1 <= len(ids) <= batch_size
                or len(set(ids)) != len(ids) or set(ids) & seen):
            raise ValueError(f"{page.name}: invalid historical assignment identity")
        seen.update(ids)
        entries = []
        for i, match in enumerate(sections):
            body = content[match.end():sections[i + 1].start() if i + 1 < len(sections) else len(content)]
            body = body.replace("\n" + RETIRED_NOTE + "\n", "\n").strip("\n")
            sid, sha = HISTORICAL_SOURCE.findall(body), HISTORICAL_HASH.findall(body)
            pids = HISTORICAL_PASSAGE.findall(body)
            if (len(sid) != 1 or len(sha) != 1 or not pids or len(set(pids)) != len(pids)):
                raise ValueError(f"{page.name}: invalid historical package evidence")
            key = json.dumps(["1.0.0", sid[0], PRIORITY_FOR[tier], pids],
                             ensure_ascii=False, sort_keys=True, separators=(",", ":")) + "\n"
            if match.group(1) != "rq-" + digest(key.encode())[:32]:
                raise ValueError(f"{page.name}: historical package ID does not bind to passages")
            entries.append({"packageId": match.group(1), "sourceId": sid[0], "sourceSha256": sha[0],
                            "passageIds": pids, "historicalBody": body})
        history[tier].append((number, expected, entries))
    for tier in TIERS.values():
        history[tier].sort(key=lambda batch: batch[0])
        if [b[0] for b in history[tier]] != list(range(1, len(history[tier]) + 1)):
            raise ValueError(f"{tier}: missing or duplicate historical batch number")
        if order is not None:
            for n, frozen in enumerate(order["frozen"].get(tier, [])):
                if n >= len(history[tier]) or history[tier][n][1] != frozen["batchIdentity"]:
                    raise ValueError(f"{tier}: frozen batch missing from published history")
    return history


def reconcile(tier, values, order, batch_size, history):
    """Retain every published membership; append only unassigned current IDs."""
    by_id = {p["packageId"]: p for p in values}
    batches, used = [], set()
    frozen_count = len(order["frozen"].get(tier, [])) if order else 0
    for number, identity, entries in history[tier]:
        batch = []
        for old in entries:
            pid = old["packageId"]
            p = by_id.get(pid)
            if p is None:
                batch.append({**old, "retired": True})
            else:
                if (p["sourceId"] != old["sourceId"] or p["sourceSha256"] != old["sourceSha256"]
                        or [r["passageId"] for r in p["passages"]] != old["passageIds"]):
                    raise ValueError(f"{pid}: historical evidence differs for a current package")
                batch.append(p)
                used.add(pid)
        labels = (list(dict.fromkeys(relevance(order, p["sourceId"])[1] for p in batch))
                  if order is not None and number > frozen_count else None)
        batches.append((batch, labels))
    rest = [p for p in values if p["packageId"] not in used]
    if order is not None:
        rest.sort(key=lambda p: relevance(order, p["sourceId"])[0])
    for offset in range(0, len(rest), batch_size):
        batch = rest[offset:offset + batch_size]
        labels = (list(dict.fromkeys(relevance(order, p["sourceId"])[1] for p in batch))
                  if order is not None else None)
        batches.append((batch, labels))
    return batches


def build(queue, output, batch_size=10, index=None, check=False, order_path=None, history_path=None):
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
    history = load_history(history_path, batch_size, order) if history_path is not None else None
    files, summary, retired_rows, assigned = {}, [], [], set()
    current_by_passage = {r["passageId"]: p["packageId"] for group in grouped.values()
                          for p in group for r in p["passages"]}
    current_by_source = collections.defaultdict(list)
    for group in grouped.values():
        for p in group:
            current_by_source[p["sourceId"]].append(p["packageId"])
    for tier in TIERS.values():
        batches = (reconcile(tier, grouped[tier], order, batch_size, history)
                   if history is not None else arrange(tier, grouped[tier], order, batch_size))
        for number, (batch, labels) in enumerate(batches, 1):
            name = f"legal-research-{tier}-{number:03d}.md"
            fingerprint = digest("\n".join(p["packageId"] for p in batch).encode())[:24]
            lines = [f"# Legal research {tier.upper()} — batch {number:03d}", "",
                     "[Back to assignment index](README.md) · [Research protocol](../README.md)", "",
                     f"Batch identity: `rb-{fingerprint}`",
                     f"Packages: {len(batch)}. Research priority: {LABELS[tier]}.", ""]
            active = [p for p in batch if not p.get("retired")]
            retired = [p for p in batch if p.get("retired")]
            for p in active:
                if p["packageId"] in assigned:
                    raise ValueError("duplicate current assignment")
                assigned.add(p["packageId"])
            if retired:
                lines += [f"**Historical assignment: {len(active)} current packages; {len(retired)} retired IDs.**",
                          "Do not research retired IDs using the current source as if it were the old version. "
                          "See [reconciliation](reconciliation.md) and coordinate new assignments by current package ID. "
                          "Earlier progress remains historical and is not transferred automatically.", ""]
            if labels:
                lines += [f"Product relevance: {'; '.join(labels)}.", ""]
            lines += [
                     "Claim this batch through the orchestrator before working. Read the original source and surrounding provisions; "
                     "write evidence-backed propositions with review set to null. Report completion separately. "
                     "This is an unreviewed research assignment, not a legal conclusion.", ""]
            for p in batch:
                sid = p["sourceId"]
                if p.get("retired"):
                    overlaps = sorted({current_by_passage[x] for x in p["passageIds"] if x in current_by_passage})
                    retired_rows.append((name, p["packageId"], sid, overlaps, len(current_by_source[sid])))
                    lines += [f"## {p['packageId']}", "", RETIRED_NOTE, "", p["historicalBody"], ""]
                    continue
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
            relevance_cell = ("frozen (assigned before relevance ordering)" if order is not None and labels is None
                              else "; ".join(labels or []))
            summary.append((tier, name, fingerprint, len(active), sum(len(p["passages"]) for p in active),
                            sum(p["candidateCount"] for p in active), relevance_cell, len(retired)))
    if assigned != packages:
        raise ValueError("current package assignment coverage differs")
    if history is not None:
        reconciliation = ["# Research package reconciliation", "",
                          "[Back to assignment index](README.md)", "",
                          "Published batch numbers, package IDs and historical evidence are preserved. "
                          "A retired ID is absent from the current queue, not proof of completion or invalid law. "
                          "Exact passage overlap identifies possible current research packages, not legal successors. "
                          "If no exact overlap remains, the original source/version or extraction must be rechecked. "
                          "Never copy a completion or review to a different package ID.", "",
                          f"Current packages: {len(packages)}. Retired historical package IDs: {len(retired_rows)}.", "",
                          "| Historical batch | Retired package | Source | Current packages sharing exact passages | Current packages for source |",
                          "|---|---|---|---|---:|"]
        reconciliation += [f"| [{name}]({name}#{pid}) | {pid} | {sid} | "
                           f"{', '.join(overlaps) if overlaps else 'None'} | {source_count} |"
                           for name, pid, sid, overlaps, source_count in retired_rows]
        files["reconciliation.md"] = "\n".join(reconciliation + [""])
    lines = ["# Legal research assignments", "",
             "[Legal knowledge workflow](../README.md) · [Propositions](../propositions/README.md)", "",
             "Generated navigation snapshot. Do not edit these assignment pages to track progress.", "",
             f"- Packages: {len(packages)}",
             f"- Distinct passages: {len(passages)}",
             f"- Candidate signals: {len(candidates)}",
             f"- Assignment Markdown files: {len(summary)}",
             f"- Retired historical package IDs (excluded from current counts): {len(retired_rows)}",
             f"- Maximum packages per assignment: {batch_size}", "",
             "Process P1 first, then P2 and P3. Priorities are research signals, not legal severity. "
             "An assignment is not proof of applicability. Package IDs bind the archived passage versions; "
             "published batch ordinal names remain assigned when the corpus changes. Claim by current package ID, not filename.", "",
             "The orchestrator owns assignment coordination. Researchers must not self-approve; "
             "keep results in the proposition files and report completed, blocked and duplicate packages separately.", ""]
    if order is not None:
        frozen = {t: len(b) for t, b in order["frozen"].items() if b}
        kept = ", ".join(f"{t.upper()}-001 to {t.upper()}-{n:03d}" for t, n in frozen.items())
        lines += [f"Batches {kept} keep the order in which they were assigned. Every published batch retains its "
                  "number and package membership, including retired historical IDs. New batches follow "
                  "[the research order](../research-order.json): packages from sources in Flie's most needed "
                  "relevance group come first, then the next group, keeping queue order within a group. "
                  "Relevance follows the product's ticket priorities, not legal severity or applicability.", "",
                  "| Rank | Relevance group | Tickets |", "|---:|---|---|"]
        lines += [f"| {rank} | {g['label']} | {g['tickets']} |" for rank, g in enumerate(order["relevance"], 1)]
        lines += [f"| {len(order['relevance']) + 1} | {order['unmatched']['label']} | — |", ""]
    if history is not None:
        lines += ["[Reconciliation report](reconciliation.md): retired IDs and exact passage overlaps. "
                  "Current counts exclude retired IDs; a batch can contain zero current packages.", ""]
    for tier in TIERS.values():
        lines += [f"## {tier.upper()} — {LABELS[tier]}", ""]
        if order is None:
            lines += ["| Assignment | Batch identity | Packages | Passages | Signals |", "|---|---|---:|---:|---:|"]
            lines += [f"| [{name}]({name}) | `rb-{fingerprint}` | {n} | {np} | {nc} |"
                      for t, name, fingerprint, n, np, nc, _, _retired in summary if t == tier]
        else:
            lines += ["| Assignment | Batch identity | Current packages | Passages | Signals | Relevance | Retired IDs |",
                      "|---|---|---:|---:|---:|---|---:|"]
            lines += [f"| [{name}]({name}) | `rb-{fingerprint}` | {n} | {np} | {nc} | {rel} | {retired} |"
                      for t, name, fingerprint, n, np, nc, rel, retired in summary if t == tier]
        lines.append("")
    files["README.md"] = "\n".join(lines)
    existing = {p.name for p in output.glob("*.md") if p.name in {"README.md", "reconciliation.md"} or BATCH.fullmatch(p.name)}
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
          f"{len(passages)} passages, {len(candidates)} candidate signals, {len(retired_rows)} retired historical IDs")
    return len(summary)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--queue", type=pathlib.Path, required=True)
    parser.add_argument("--output", type=pathlib.Path, required=True)
    parser.add_argument("--index", type=pathlib.Path, default=ROOT / "docs/legal-knowledge/generated")
    parser.add_argument("--batch-size", type=int, default=10)
    parser.add_argument("--order", type=pathlib.Path, default=ORDER,
                        help="research order with frozen batches and relevance groups")
    parser.add_argument("--history", type=pathlib.Path, default=HISTORY,
                        help="published Markdown assignment directory; historical package IDs are retained")
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    build(args.queue, args.output, args.batch_size, args.index, args.check, args.order, args.history)


if __name__ == "__main__":
    main()
