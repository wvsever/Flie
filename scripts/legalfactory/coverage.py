"""Source passage coverage, tracked independently of proposition review (ADR 0058 amendment).

Every archived passage is classified once, per source and overall:
  WITH_PROPOSITIONS   a proposition cites it as evidence, or a review result recorded YIELDED_CLAIMS for it;
  NO_RELEVANT_CLAIM   a review result recorded NO_RELEVANT_CLAIM or CONTEXT_ONLY and nothing yielded a claim;
  DUPLICATE_HISTORICAL a review result recorded DUPLICATE, the source's registry status is SUPERSEDED, or (only when
                      as_of is given) the passage's own version ended on or before as_of;
  BLOCKED             a review result could not read it (outcome BLOCKED) and nothing above applies;
  UNREVIEWED          none of the above.
First match wins in the order WITH_PROPOSITIONS, NO_RELEVANT_CLAIM, DUPLICATE_HISTORICAL, BLOCKED. "Reviewed" here
means a proposition or a review result touched the passage; it says nothing about whether the claims are right.

Also reported: missing sources (named by review results as unread or missing, registered with no archived copy,
cited by evidence but not registered), extraction failures from the registry, and unresolved interpretations
(CONFLICT or NEEDS_HUMAN dispositions on the current digest). Streams the passage files; no model calls."""
import collections
import json
import pathlib

CLASSES = ("WITH_PROPOSITIONS", "NO_RELEVANT_CLAIM", "DUPLICATE_HISTORICAL", "BLOCKED", "UNREVIEWED")
EXTRACTION_PROBLEMS = ("NO_COPY", "MANUAL_REVIEW", "EXTRACTED_WITH_GAPS")
PASSAGES = "docs/legal-knowledge/generated/passages"
SOURCES = "docs/legal-knowledge/generated/sources.jsonl"
COVERAGE = "docs/legal-knowledge/generated/coverage.json"


def read_registry(root):
    """[row] of sources.jsonl in file order, or None (unknown) when absent."""
    path = pathlib.Path(root) / SOURCES
    if not path.is_file():
        return None
    return [json.loads(line) for line in path.read_text(encoding="utf-8").splitlines() if line.strip()]


def stream_passages(root, source_id):
    """(passage id, kind, versionEnd) from one source's passage file, streaming."""
    path = pathlib.Path(root) / PASSAGES / f"{source_id}.jsonl"
    if not path.is_file():
        return
    with path.open(encoding="utf-8") as handle:
        for line in handle:
            if line.strip():
                row = json.loads(line)
                yield row["id"], row.get("kind", ""), row.get("versionEnd", "")


def outcome_index(results):
    """{passageId: set of outcomes} over every review result item."""
    out = collections.defaultdict(set)
    for result in results:
        for item in result["items"]:
            for passage in item["passages"]:
                out[passage["passageId"]].add(passage["outcome"])
    return out


def classify(passage_id, outcomes, cited, historical_source, version_end, as_of):
    seen = outcomes.get(passage_id, ())
    if passage_id in cited or "YIELDED_CLAIMS" in seen:
        return "WITH_PROPOSITIONS"
    if "NO_RELEVANT_CLAIM" in seen or "CONTEXT_ONLY" in seen:
        return "NO_RELEVANT_CLAIM"
    if "DUPLICATE" in seen or historical_source or (as_of and version_end and version_end <= as_of):
        return "DUPLICATE_HISTORICAL"
    if "BLOCKED" in seen:
        return "BLOCKED"
    return "UNREVIEWED"


def missing_sources(registry, props, results):
    """Missing source documents: named by results, registered without an archived copy, cited but unregistered."""
    registered = {r["id"] for r in registry or []}
    named = collections.defaultdict(set)  # distinct text -> propositions
    for result in results:
        for item in result["items"]:
            for text in item.get("unreadSources", []):
                named[text].add(item["propositionId"])
            for finding in item["findings"]:
                if finding.get("missingSource"):
                    named[finding["missingSource"]].add(item["propositionId"])
    cited = collections.defaultdict(set)
    for pid, prop in props.items():
        for e in prop.get("evidence") or []:
            if isinstance(e, dict) and e.get("sourceId") not in registered:
                cited[e.get("sourceId")].add(pid)
    return {
        "namedInResults": [{"text": t, "propositions": len(named[t])} for t in sorted(named)],
        "registeredWithoutArchivedCopy": sorted(r["id"] for r in registry or [] if r.get("extraction") == "NO_COPY"),
        "citedButNotRegistered": [{"sourceId": str(s), "propositions": len(cited[s])} for s in sorted(cited, key=str)],
    }


def unresolved_interpretations(results, digests):
    """Propositions with a CONFLICT or NEEDS_HUMAN disposition recorded on their current digest.

    digests: {propositionId: current digest}; None means unknown (the digest binding cannot be checked)."""
    if digests is None:
        return "unknown"
    by = {"CONFLICT": set(), "NEEDS_HUMAN": set()}
    for result in results:
        for item in result["items"]:
            if item["disposition"] in by and digests.get(item["propositionId"]) == item["inputSha256"]:
                by[item["disposition"]].add(item["propositionId"])
    return {"CONFLICT": sorted(by["CONFLICT"]), "NEEDS_HUMAN": sorted(by["NEEDS_HUMAN"]),
            "propositions": len(by["CONFLICT"] | by["NEEDS_HUMAN"])}


def build_coverage(root, props, results, digests=None, as_of=None):
    """Passage coverage report. results: plain validated result dicts. props: {id: proposition}."""
    registry = read_registry(root)
    if registry is None:
        return {"coverageVersion": "1.0.0", "asOf": as_of, "passages": "unknown", "sources": "unknown"}
    cited = {e["passageId"] for p in props.values() for e in p.get("evidence") or []
             if isinstance(e, dict) and e.get("passageId")}
    outcomes = outcome_index(results)
    overall = collections.Counter()
    by_kind = collections.defaultdict(collections.Counter)
    sources = {}
    for row in registry:
        sid = row["id"]
        counts = collections.Counter()
        historical = row.get("status") == "SUPERSEDED"
        for passage_id, kind, version_end in stream_passages(root, sid):
            cls = classify(passage_id, outcomes, cited, historical, version_end, as_of)
            counts[cls] += 1
            by_kind[kind or "(none)"][cls] += 1
        total = sum(counts.values())
        sources[sid] = {"passages": total, "registered": row.get("passages"), "extraction": row.get("extraction"),
                        "status": row.get("status"), **{c: counts[c] for c in CLASSES}}
        overall.update(counts)
    total = sum(overall.values())
    stored = None
    path = pathlib.Path(root) / COVERAGE
    if path.is_file():
        stored = json.loads(path.read_text(encoding="utf-8"))
    mismatch = []
    if stored is not None and stored.get("passages") != total:
        mismatch.append(f"coverage.json lists {stored.get('passages')} passages, the passage files hold {total}")
    mismatch += [f"{sid}: registry says {s['registered']} passages, file holds {s['passages']}"
                 for sid, s in sources.items() if s["registered"] is not None and s["registered"] != s["passages"]]
    extraction = {k: [r["id"] for r in registry if r.get("extraction") == k] for k in EXTRACTION_PROBLEMS}
    return {
        "coverageVersion": "1.0.0", "asOf": as_of,
        "passages": {"total": total, **{c: overall[c] for c in CLASSES},
                     "reviewedFraction": round((total - overall["UNREVIEWED"]) / total, 4) if total else "unknown"},
        "byKind": {k: {c: by_kind[k][c] for c in CLASSES} for k in sorted(by_kind)},
        "sourceCount": len(registry),
        "sourcesWithUnreviewed": sum(1 for s in sources.values() if s["UNREVIEWED"]),
        "sourcesFullyUnreviewed": sum(1 for s in sources.values() if s["passages"] and s["UNREVIEWED"] == s["passages"]),
        "missingSources": missing_sources(registry, props, results),
        "extractionFailures": {k: {"count": len(v), "sources": v} for k, v in extraction.items()},
        "unresolvedInterpretations": unresolved_interpretations(results, digests),
        "consistency": mismatch,
        "sources": sources,
    }


def dumps(report):
    return (json.dumps(report, ensure_ascii=False, sort_keys=True, indent=1) + "\n").encode()


def markdown(report):
    if report["passages"] == "unknown":
        return "# Passage coverage\n\nThe source registry is not available: coverage is unknown.\n"
    p = report["passages"]
    lines = ["# Passage coverage", "",
             f"As of: {report['asOf'] or 'not given'}. Passages: {p['total']} in {report['sourceCount']} sources. "
             "A passage counts as reviewed when a proposition cites it or a review result recorded an outcome for it; "
             "that is not a statement that its claims are correct.", "",
             "| Class | Passages |", "|---|---:|"]
    lines += [f"| {c} | {p[c]} |" for c in CLASSES]
    lines += ["", f"Touched by a proposition or review result: {p['reviewedFraction']}. Sources with an unreviewed "
              f"passage: {report['sourcesWithUnreviewed']}; sources with none reviewed: {report['sourcesFullyUnreviewed']}.", ""]
    lines += ["## Extraction problems", ""]
    for k, v in report["extractionFailures"].items():
        lines.append(f"- {k}: {v['count']}" + (f" ({', '.join(v['sources'])})" if v["sources"] else ""))
    ms = report["missingSources"]
    lines += ["", "## Missing sources", "",
              f"- named by review results as unread or missing: {len(ms['namedInResults'])} distinct texts",
              f"- registered without an archived copy: {len(ms['registeredWithoutArchivedCopy'])}",
              f"- cited by evidence but not registered: {len(ms['citedButNotRegistered'])}", ""]
    ui = report["unresolvedInterpretations"]
    lines += ["## Unresolved interpretations", "",
              "unknown" if ui == "unknown" else
              f"{ui['propositions']} proposition(s): {len(ui['CONFLICT'])} CONFLICT, {len(ui['NEEDS_HUMAN'])} NEEDS_HUMAN", ""]
    if report["consistency"]:
        lines += ["## Consistency problems", ""] + [f"- {m}" for m in report["consistency"][:50]] + [""]
    top = sorted(report["sources"].items(), key=lambda kv: (-kv[1]["UNREVIEWED"], kv[0]))[:25]
    lines += ["## Sources with most unreviewed passages", "", "| Source | Passages | Unreviewed | With propositions |",
              "|---|---:|---:|---:|"]
    lines += [f"| {sid} | {s['passages']} | {s['UNREVIEWED']} | {s['WITH_PROPOSITIONS']} |" for sid, s in top]
    return "\n".join(lines) + "\n"
