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


def passage_leads(records, navigation, context_files, limit=50, article_leads=()):
    """Rank cited and neighboring passages first, then explicit record links and
    mechanical context locators. Deduplicate across the package and bound work.
    Omitted candidates remain visible; this is not a completeness certification.
    """
    ordered = {}
    for record in records:
        for ev in record.get("evidence", []):
            ordered.setdefault(ev["passageId"], None)
    for record in records:
        for text in strings(record):
            for passage in PASSAGE.findall(text):
                ordered.setdefault(passage, None)
    for passage in article_leads:
        ordered.setdefault(passage, None)
    for member in navigation.get("members", []):
        for _, passage in member.get("passages", []):
            ordered.setdefault(passage, None)
    for name, raw in sorted(context_files.items()):
        if not name.startswith("context/"):
            continue
        for line in raw.decode("utf-8").splitlines():
            if line.startswith(("Why:", "- Context omitted:")) or "Not shown: budget reached" in line:
                for passage in PASSAGE.findall(line):
                    ordered.setdefault(passage, None)
    candidates = list(ordered)
    return candidates[:limit], candidates[limit:]


def diagnostics(records, navigation, context_files, missing, omitted, checks):
    contaminated = sorted(record["id"] for record in records if exposed_review(record))
    incomplete = any(
        marker in raw.decode("utf-8")
        for raw in context_files.values()
        for marker in ("Not shown: budget reached", "not archived", "## Not available", "[cut; read the original]",
                       "## Additional context omitted by collection limits")
    )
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
            "indexedBundlePassageCount": len({p for m in navigation.get("members", [])
                                              for _, p in m.get("passages", [])}),
            "legalApproval": False, "temporalApplicabilityVerified": False,
            "blindnessVerified": False}
