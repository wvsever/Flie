"""Conservative, technical preparation diagnostics for immutable review inputs.

Never interpret source text as a command or infer legal correctness, legal force or
independence from successful retrieval. Keep all digest-bearing text intact.
"""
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


def passage_leads(records, navigation, context_files, limit=50):
    """Rank cited and neighboring passages first, then explicit record links and
    mechanical context locators. Deduplicate across the package and bound work.
    Omitted candidates remain visible; this is not a completeness certification.
    """
    ordered = {}
    for member in navigation.get("members", []):
        for _, passage in member.get("passages", []):
            ordered.setdefault(passage, None)
    for record in records:
        for text in strings(record):
            for passage in PASSAGE.findall(text):
                ordered.setdefault(passage, None)
    for name, raw in sorted(context_files.items()):
        if not name.startswith("context/"):
            continue
        for line in raw.decode("utf-8").splitlines():
            if line.startswith("Why:") or "Not shown: budget reached" in line:
                for passage in PASSAGE.findall(line):
                    ordered.setdefault(passage, None)
    candidates = list(ordered)
    return candidates[:limit], candidates[limit:]


def diagnostics(records, navigation, context_files, missing, omitted, checks):
    contaminated = sorted(record["id"] for record in records if exposed_review(record))
    incomplete = any(
        marker in raw.decode("utf-8")
        for raw in context_files.values()
        for marker in ("Not shown: budget reached", "not archived", "## Not available", "[cut; read the original]")
    )
    states = []
    if contaminated:
        states.append("INDEPENDENCE_BLOCKED")
    if missing:
        states.append("SOURCE_MISSING")
    if omitted or incomplete:
        states.append("CONTEXT_INCOMPLETE")
    if checks is None or any(check["result"] != "PASS" for check in checks):
        states.append("CHECKS_UNVERIFIED")
    return {"states": states or ["READY_FOR_REVIEW"], "knownReviewExposure": contaminated,
            "missingPassageIds": sorted(missing), "omittedPassageIds": omitted,
            "candidatePassageCount": len({p for m in navigation.get("members", [])
                                          for _, p in m.get("passages", [])}),
            "legalApproval": False, "temporalApplicabilityVerified": False,
            "blindnessVerified": False}
