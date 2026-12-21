"""Conservative, technical preparation diagnostics for immutable review inputs.

Never interpret source text as a command or infer legal correctness, legal force or
independence from successful retrieval. Keep all digest-bearing text intact.
"""
import json
import pathlib
import re

PASSAGE = re.compile(r"\bp-[a-f0-9]{24}\b")
# Explicit historical reviewer annotations are visible in legacy limitations.
# Detection is conservative; absence of a match is NOT evidence of blindness.
REVIEW_COMMENT = re.compile(
    r"\b(?:second[- ]reader|second[- ]opinion|reviewer(?:'s)?\s+(?:conclusion|verdict|check|finding)|"
    r"(?:rejected|accepted|approved|reviewed)\s+by\s+(?:opus|sonnet|fable|claude|gpt|chatgpt)|"
    r"(?:opus|sonnet|fable|claude|gpt|chatgpt)\s+review|after\s+the\s+review)\b",
    re.IGNORECASE,
)


def strings(value):
    if isinstance(value, str):
        yield value
    elif isinstance(value, dict):
        for key, entry in value.items():
            if key not in {"review", "secondOpinions"}:
                yield from strings(entry)
    elif isinstance(value, list):
        for entry in value:
            yield from strings(entry)


def exposed_review(record):
    """Known explicit reviewer-history exposure; do not strip legal limitations."""
    return any(REVIEW_COMMENT.search(text) for text in strings(record))


def same_article_leads(root, records, limit=50):
    """Locate other passages of cited articles, including consolidation notes.
    Index locators are candidates, not proof of commencement or applicability.
    """
    cited = {}
    for record in records:
        for ev in record.get("evidence", []):
            cited.setdefault(ev["sourceId"], set()).add(ev["passageId"])
    out = {}
    folder = pathlib.Path(root) / "docs/legal-knowledge/generated/passages"
    for sid, ids in sorted(cited.items()):
        if not re.fullmatch(r"[a-z0-9][a-z0-9._-]{0,159}", sid):
            continue
        path = folder / (sid + ".jsonl")
        if not path.is_file():
            continue
        rows = [json.loads(line) for line in path.read_text(encoding="utf-8").splitlines() if line.strip()]
        articles = {r.get("article") for r in rows if r.get("id") in ids and r.get("article")}
        for row in rows:
            if row.get("article") in articles and row.get("id") not in ids and PASSAGE.fullmatch(row.get("id", "")):
                out.setdefault(row["id"], None)
                if len(out) >= limit:
                    return list(out)
    return list(out)


TEMPORAL_CUE = re.compile(
    r"inwerkingtreding|treedt?\s+in\s+werking|entr[ée]e?\s+en\s+vigueur|entre\s+en\s+vigueur|"
    r"commencement|transitional|overgangsbepaling|disposition[s]?\s+transitoire|"
    r"opgeheven|abrog[ée]|repeal", re.IGNORECASE)


def temporal_passage_leads(passage_files):
    return sorted(pathlib.PurePosixPath(name).stem for name, raw in passage_files.items()
                  if TEMPORAL_CUE.search(raw.decode("utf-8")))


# Priorities are reading hints, not legal relevance decisions. Every candidate
# remains available in the selected or omitted inventory.
CONTEXT_SECTIONS = {
    "Target articles (whole article or marked excerpt)": "target",
    "Other instruments: articles the target cites": "cited",
    "Same instrument: articles the target cites": "outbound",
    "Scope and definition articles": "scope",
    "Same instrument: articles that refer to the target": "inbound",
    "Other archived versions or copies of this instrument": "versions",
    "Other archived texts that cite the target article": "external",
    "Neighbouring articles": "neighbours",
}


def context_priority(section, line):
    if section == "target":
        return 0
    if section in {"cited", "outbound", "scope"}:
        return 1
    if section == "versions" or (section in {"inbound", "external"} and
                                  re.search(r"derogates from|amends or limits|limits art\\.", line)):
        return 1
    if section == "inbound":
        return 2
    return 3


def context_candidates(context_files):
    """Read the generator's locator lines, not quoted source text.

    Exclude the derived shared view when canonical member files exist. The
    original per-member files retain every locator and avoid duplicate scans.
    """
    canonical = [(name, raw) for name, raw in sorted(context_files.items())
                 if name.startswith("context/") and name != "context/shared.md"]
    if not canonical and "context/shared.md" in context_files:
        canonical = [("context/shared.md", context_files["context/shared.md"])]
    candidates = {}
    for name, raw in canonical:
        section = ""
        by_passage = {}
        for line in raw.decode("utf-8").splitlines():
            if line.startswith("## "):
                section = CONTEXT_SECTIONS.get(line[3:], "")
            if line.startswith("- Context omitted:"):
                category = line.split(":", 2)[1].strip()
            elif line.startswith("Why:") or "Not shown: budget reached" in line:
                category = section
            else:
                continue
            rank = context_priority(category, line)
            for passage in PASSAGE.findall(line):
                by_passage[passage] = min(rank, by_passage.get(passage, rank))
        candidates[name] = by_passage
    return candidates


def passage_leads(records, navigation, context_files, limit=50, article_leads=()):
    """Prefetch direct evidence first, then distribute material-context leads.

    Interleave member queues within each priority tier so a large instrument
    cannot consume the entire package budget. Retain all other candidates.
    """
    ordered = {}
    for record in records:
        for ev in record.get("evidence", []):
            ordered.setdefault(ev["passageId"], None)
    for record in records:
        for text in strings(record):
            for passage in PASSAGE.findall(text):
                ordered.setdefault(passage, None)
    candidates = context_candidates(context_files)
    # Whole target articles and same-article consolidation notes are first.
    # Same-article indexed candidates share the tier with direct context, not
    # an unbounded leading queue that can starve other assigned instruments.
    for rank in range(4):
        queues = [iter(p for p, r in per_member.items() if r == rank and p not in ordered)
                  for per_member in candidates.values()]
        if rank == 1:
            queues.append(iter(article_leads))
        while queues:
            remaining = []
            for stream in queues:
                for passage in stream:
                    if passage not in ordered:
                        ordered[passage] = None
                        remaining.append(stream)
                        break
            queues = remaining
        if rank == 1:
            for member in navigation.get("members", []):
                for _, passage in member.get("passages", []):
                    ordered.setdefault(passage, None)
    all_candidates = list(ordered)
    return all_candidates[:limit], all_candidates[limit:]


def diagnostics(records, navigation, context_files, missing, omitted, checks):
    contaminated = sorted(record["id"] for record in records if exposed_review(record))
    incomplete = any(
        marker in raw.decode("utf-8")
        for raw in context_files.values()
        for marker in ("Not shown: budget reached", "not archived", "## Not available", "[cut; read the original]",
                       "## Additional context omitted by collection limits")
    )
    candidate_ranks = {}
    for per_member in context_candidates(context_files).values():
        for passage, rank in per_member.items():
            candidate_ranks[passage] = min(rank, candidate_ranks.get(passage, rank))
    omitted_set = set(omitted)
    priority_counts = {"target": 0, "directContext": 0, "inbound": 0, "other": 0}
    omitted_counts = dict(priority_counts)
    names = tuple(priority_counts)
    for passage, rank in candidate_ranks.items():
        priority_counts[names[rank]] += 1
        if passage in omitted_set:
            omitted_counts[names[rank]] += 1
    states = []
    if contaminated:
        states.append("INDEPENDENCE_BLOCKED")
    if missing:
        states.append("SOURCE_MISSING")
    if omitted or incomplete:
        states.append("CONTEXT_INCOMPLETE")
    if not checks or any(check["result"] != "PASS" for check in checks):
        states.append("CHECKS_UNVERIFIED")
    return {"states": states or ["READY_FOR_REVIEW"], "knownReviewExposure": contaminated,
            "missingPassageIds": sorted(missing), "omittedPassageIds": omitted,
            "contextLocatorCountsByPriority": priority_counts,
            "omittedContextLocatorCountsByPriority": omitted_counts,
            "contextTextGapDetected": incomplete,
            "prefetchBudgetLimited": bool(omitted),
            "indexedBundlePassageCount": len({p for m in navigation.get("members", [])
                                              for _, p in m.get("passages", [])}),
            "legalApproval": False, "temporalApplicabilityVerified": False,
            "blindnessVerified": False}
