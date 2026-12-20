"""LR7-A: deterministic, diagnostic-only rejection inventory. No corpus writes or model calls."""
import collections
import hashlib
import json
import pathlib
import re
import subprocess

from . import graph, protocol, queue, results
from .priority import ORDER, gate_priority, priority_of

VERSION = "1.0.0"
DOMAINS = ("construction", "cleaning", "maintenance", "logistics", "employment-agencies", "manufacturing")
DIMENSIONS = ("correctness", "contextCompleteness", "evidenceCompleteness", "legalForce", "applicability",
              "atomicity", "uniqueness", "logicalCompleteness")
# Deliberately conservative text triage. The matched text is preserved; none is a verified finding.
RULES = (
    ("OUTSIDE_PRODUCT_SCOPE", r"\b(?:not relevant|irrelevant|of no use|outside (?:the )?(?:scope|product)|no (?:duty|right) (?:or (?:duty|right) )?for|no (?:duty|right) or (?:duty|right)|binds [^.]{1,100} only|binds only|(?:a )?duty of [^.]{1,100} only|not a (?:company|contractor) (?:duty|obligation))\b", "REVIEW_PRODUCT_RELEVANCE"),
    ("OUTDATED_LEGISLATION", r"\b(?:superseded|repealed|no longer in force|historical (?:only|version)|obsolete|is spent|past deadline)\b", "VERIFY_HISTORICAL_OR_SUCCESSOR"),
    ("MISSING_SOURCE", r"\b(?:missing source|source (?:is )?(?:missing|unavailable|not archived)|not (?:read|archived|available))\b", "ACQUIRE_OR_VERIFY_SOURCE"),
    ("INSUFFICIENT_EVIDENCE", r"\b(?:insufficient evidence|not supported|unsupported|not substantiated|not demonstrated|not verified)\b", "REVIEW_PRIMARY_EVIDENCE"),
    ("MISSING_CONTEXT", r"\b(?:missing context|incomplete context|context missing|full context|out of context)\b", "FULL_CONTEXT_REVIEW"),
    ("MISSING_EXCEPTION", r"\b(?:missing|omits?|omitted|ignores?) (?:the |an? )?exceptions?\b", "FULL_CONTEXT_REVIEW"),
    ("MISSING_CONDITION", r"\b(?:missing|omits?|omitted|ignores?) (?:the |an? )?conditions?\b", "FULL_CONTEXT_REVIEW"),
    ("INCORRECT_INTERPRETATION", r"\b(?:incorrect interpretation|misinterpret(?:ed|ation)|misreads?|misstates?|incorrectly (?:states|claims))\b", "REVIEW_AND_CORRECT"),
    ("DUPLICATE", r"\b(?:duplicate|duplicates|duplicated|already covered)\b", "SEMANTIC_DUPLICATE_REVIEW"),
    ("NON_ATOMIC", r"\b(?:not atomic|non.atomic|compound proposition|multiple obligations)\b", "REVIEW_ATOMICITY"),
)
CODE_MAP = {
    "EVIDENCE": ("INSUFFICIENT_EVIDENCE", "REVIEW_PRIMARY_EVIDENCE"),
    "COVERAGE": ("MISSING_CONTEXT", "FULL_CONTEXT_REVIEW"),
    "EXCEPTIONS": ("MISSING_EXCEPTION", "FULL_CONTEXT_REVIEW"),
    "CONDITIONS": ("MISSING_CONDITION", "FULL_CONTEXT_REVIEW"),
    "MODALITY": ("INCORRECT_INTERPRETATION", "REVIEW_AND_CORRECT"),
    "CURRENCY": ("OUTDATED_LEGISLATION", "VERIFY_HISTORICAL_OR_SUCCESSOR"),
    "ACTOR": ("INCORRECT_ACTOR", "REVIEW_AND_CORRECT"),
    "SCOPE": ("INCORRECT_SCOPE", "REVIEW_AND_CORRECT"),
    "QUANTITY": ("INCORRECT_QUANTITY", "REVIEW_AND_CORRECT"),
    "TIME": ("INCORRECT_TIMING", "REVIEW_AND_CORRECT"),
    "LOGIC": ("AMBIGUOUS_LOGIC", "FULL_CONTEXT_REVIEW"),
    "AUTHORITY": ("AUTHORITY_MISMATCH", "REVIEW_PRIMARY_EVIDENCE"),
    "ATOMICITY": ("NON_ATOMIC", "REVIEW_ATOMICITY"),
    "RELEVANCE": ("OUTSIDE_PRODUCT_SCOPE", "REVIEW_PRODUCT_RELEVANCE"),
}
DOMAIN_PATTERNS = {
    "construction": r"\b(?:construction|contractors?|building site|immovable works|PC\s*124|CP\s*124)\b",
    "cleaning": r"\b(?:cleaning|cleaners?|PC\s*121|CP\s*121)\b",
    "maintenance": r"\bmaintenance\b",
    "logistics": r"\b(?:logistics|road transport|freight|warehousing)\b",
    "employment-agencies": r"\b(?:temporary agency|employment agenc(?:y|ies)|agency workers?)\b",
    "manufacturing": r"\b(?:manufacturing|manufacturers?|industrial production)\b",
}


def stable(value):
    return json.dumps(value, ensure_ascii=False, sort_keys=True, indent=2, allow_nan=False) + "\n"


def _file_reference(root, ref):
    if not ref:
        return None
    path = ref.split("#", 1)[0]
    p = pathlib.PurePosixPath(path)
    exists = not p.is_absolute() and ".." not in p.parts and (root / path).is_file()
    return {"reference": ref, "exists": exists}


def _load_results(root):
    """Use the existing protocol validator, with no wall-clock filter: historical files are observations.
    A malformed file stays visible in diagnostics, not silently counted as a valid result."""
    entries, errors = [], []
    for path in sorted((root / queue.RESULTS).glob("*.json")):
        try:
            r = protocol.validate_result(json.loads(path.read_bytes()))
            expected = results.RESULT_NAME.format(package=r["packageId"], phase=r["phase"],
                                                  session=r["actor"]["sessionId"])
            if path.name != expected:
                raise ValueError(f"file name must be {expected}")
        except (ValueError, KeyError, TypeError, protocol.ProtocolError) as e:
            errors.append({"file": path.name, "error": str(e)})
            continue
        entries.append((path.name, r))
    return entries, errors


def _index_results(entries):
    by_id = collections.defaultdict(list)
    for name, result in entries:
        base = {"reference": f"{queue.RESULTS}/{name}", "resultSha256": queue.sha(result),
                "actor": result["actor"], "phase": result["phase"],
                "protocolVersion": result["protocolVersion"], "schemaVersion": result["schemaVersion"],
                "policyVersion": result.get("policyVersion", "UNKNOWN"), "completedAt": result["completedAt"]}
        if "remediationClaim" in result:
            base["remediationClaim"] = result["remediationClaim"]
        for item in result["items"]:
            by_id[item["propositionId"]].append({**base, "item": item})
        for item in result["blocked"]:
            by_id[item["propositionId"]].append({**base, "blocked": item})
    return by_id


def _suggestions(p, history, digest, drift, dependencies):
    candidates = []
    def add(code, action, origin, detail):
        candidates.append({"code": code, "action": action, "origin": origin,
                           "detail": detail, "classification": "MECHANICALLY_SUGGESTED"})
    notes = p["review"].get("notes", "")
    for code, pattern, action in RULES:
        matched = re.search(pattern, notes, re.I)
        if matched:
            add(code, action, "FORMAL_REVIEW_NOTES", matched.group())
    if (p.get("lifecycle") or {}).get("state") == "SUPERSEDED":
        add("OUTDATED_LEGISLATION", "VERIFY_HISTORICAL_OR_SUCCESSOR", "LIFECYCLE", "SUPERSEDED")
    if p["review"].get("propositionSha256") != digest:
        add("STALE_REVIEW", "REVIEW_CURRENT_DIGEST", "FORMAL_REVIEW_DIGEST", "digest differs or absent")
    for h in history:
        item = h.get("item", {})
        # Never project stale or resolved findings as current defects.
        if item.get("inputSha256") != digest:
            continue
        for f in item.get("findings", []):
            if f.get("resolution") not in ("OPEN", "UNRESOLVED", "CONFLICT"):
                continue
            mapped = CODE_MAP.get(f.get("code"))
            if mapped:
                add(*mapped, "HISTORICAL_RESULT_FINDING", {"reference": h["reference"], "findingId": f.get("id")})
    if not p.get("evidence") or drift:
        add("MISSING_SOURCE" if not p.get("evidence") or any(d["status"] == "MISSING" for d in drift)
            else "INSUFFICIENT_EVIDENCE", "REVIEW_PRIMARY_EVIDENCE", "SOURCE_REGISTRY", drift)
    if dependencies:
        add("MISSING_DEPENDENCY", "RESOLVE_DEPENDENCIES", "GRAPH", dependencies)
    if not any(c["origin"] in ("FORMAL_REVIEW_NOTES", "LIFECYCLE", "HISTORICAL_RESULT_FINDING") for c in candidates):
        add("UNKNOWN", "INDEPENDENT_TRIAGE", "NO_UNAMBIGUOUS_MATCH", "No conservative classification from available data")
    return sorted(candidates, key=stable)


def _domain_signals(p):
    text = " ".join([p.get("title", ""), (p.get("actor") or {}).get("text", ""),
                     (p.get("action") or {}).get("text", "")])
    return {d: {"value": "UNKNOWN", "signals": sorted(set(m.group() for m in re.finditer(DOMAIN_PATTERNS[d], text, re.I))),
                "provenance": "KEYWORD_HINT_ONLY_NOT_APPLICABILITY"} for d in DOMAINS}


def build(root, base_commit):
    root = pathlib.Path(root)
    review = queue.review_module()
    props = {}
    manifest = []
    for path in sorted((root / queue.PROP_DIR).glob("*.json")):
        raw = path.read_bytes()
        p = json.loads(raw)
        pid = p["id"]
        if pid != path.stem or pid in props:
            raise ValueError(f"Duplicate ID or filename mismatch: {path.name}")
        props[pid] = p
        manifest.append([pid, hashlib.sha256(raw).hexdigest()])
    if not props:
        raise ValueError("No proposition corpus found")
    digests = {pid: review.proposition_digest(p) for pid, p in props.items()}
    sources = queue.read_sources(root)
    entries, errors = _load_results(root)
    by_id = _index_results(entries)
    gr = graph.check_graph(props)
    register = graph.check_register(props, graph.load_register(root))
    dependencies = collections.defaultdict(list)
    graph_issues = collections.defaultdict(list)
    register_issues = collections.defaultdict(list)
    for d in gr["unresolvedDependencies"]:
        dependencies[d["id"]].append(d)
    for d in gr["errors"] + gr["warnings"]:
        graph_issues[d["id"]].append(d)
    for d in register["errors"] + register["warnings"]:
        register_issues[d["id"]].append(d)
    rejected = {pid for pid, p in props.items() if (p.get("review") or {}).get("decision") == "REJECTED"}
    rows = []
    for pid in sorted(rejected):
        p = props[pid]
        formal = p["review"]
        digest = digests[pid]
        history = [{**h, "digestMatch": ("CURRENT" if h["item"]["inputSha256"] == digest else "STALE")
                    if "item" in h else "UNKNOWN",
                    "outputDigestMatch": ("CURRENT" if h["item"]["outputSha256"] == digest else "STALE")
                    if h.get("item", {}).get("outputSha256") else "UNKNOWN"} for h in by_id[pid]]
        drift = []
        for e in p.get("evidence", []):
            sid, sha = e["sourceId"], e["sourceSha256"]
            registered = sources.get(sid, {}).get("sha256")
            if registered != sha:
                drift.append({"evidenceId": e["id"], "sourceId": sid, "expectedSha256": sha,
                              "registeredSha256": registered, "status": "MISSING" if sid not in sources else "HASH_MISMATCH"})
        edge_state = []
        unresolved = list(dependencies[pid])
        for edge in p.get("relationships", []):
            target = edge["target"]
            state = (props.get(target, {}).get("lifecycle") or {}).get("state", "ACTIVE") if target in props else "UNKNOWN"
            decision = (props.get(target, {}).get("review") or {}).get("decision", "PROPOSED") if target in props else "UNKNOWN"
            d = {"type": edge["type"], "target": target, "digest": digests.get(target),
                 "lifecycle": state, "formalStatus": decision}
            edge_state.append(d)
            if edge["type"] in graph.DEPENDENCY and (target not in props or state != "ACTIVE" or decision == "REJECTED"):
                unresolved.append(d)
        unresolved = sorted({stable(d): d for d in unresolved}.values(), key=stable)
        references = [r for r in [_file_reference(root, formal.get("result"))] if r is not None]
        references += [_file_reference(root, o.get("report")) for o in p.get("secondOpinions", []) if o.get("report")]
        refs = sorted({stable(r): r for r in references}.values(), key=stable)
        priority, rationale, derived = priority_of(p)
        rows.append({
            "propositionId": pid, "title": p.get("title"), "currentDigest": digest, "digestVersion": review.DIGEST_VERSION,
            "schemaVersion": p["schemaVersion"], "priority": priority, "priorityRationale": rationale,
            "priorityDerived": derived, "gatePriority": gate_priority(p),
            "lifecycle": (p.get("lifecycle") or {}).get("state", "ACTIVE"),
            "lifecycleRecord": p.get("lifecycle"), "formalStatus": "REJECTED", "formalReview": formal,
            "formalReviewDigestMatch": "CURRENT" if formal.get("propositionSha256") == digest else "STALE",
            "secondOpinions": p.get("secondOpinions", []), "reportReferences": refs,
            "historicalResults": history, "regulatoryIds": sorted(p.get("regulatoryIds", [])),
            "registerIssues": register_issues[pid], "graphIssues": graph_issues[pid],
            "dependencyDigests": sorted(edge_state, key=stable),
            "unresolvedDependencies": unresolved,
            "evidenceReferences": [{k: e[k] for k in ("id", "sourceId", "sourceSha256", "passageId") if k in e}
                                   for e in p.get("evidence", [])],
            "sourceRegistryIssues": sorted(drift, key=stable),
            "missingEvidence": {"noEvidenceRecorded": not bool(p.get("evidence")), "sourceRegistryIssues": drift,
                                "semanticCompleteness": "UNKNOWN", "quotationValidation": "NOT_PERFORMED",
                                "reviewerUnreadSources": [u for h in history for u in h.get("item", {}).get("unreadSources", [])]},
            "context": {"coverage": p.get("coverage"), "limitations": p.get("limitations", []),
                        "applicability": p.get("applicability"), "legalValidity": p.get("legalValidity"),
                        "semanticCompleteness": "UNKNOWN"},
            "candidateReasons": _suggestions(p, history, digest, drift, unresolved),
            "productRelevance": _domain_signals(p),
            "qualityDimensions": {d: "UNVERIFIED" if d == "correctness" else "UNKNOWN" for d in DIMENSIONS},
            "independentAssessment": "NOT_PERFORMED", "retrievalMode": "RESTRICTED",
        })
    ids = {r["propositionId"] for r in rows}
    if ids != rejected or len(ids) != len(rows):
        raise ValueError("Rejected corpus reconciliation failed")
    priority_counts = collections.Counter(r["priority"] for r in rows)
    reason_counts = collections.Counter(c for r in rows for c in {s["code"] for s in r["candidateReasons"]})
    nav = root / queue.PROP_DIR / "README.md"
    nav_diff = "UNKNOWN"
    if nav.is_file():
        indexed = set(re.findall(r"^\| \[(lk-[^]]+)\]\([^)]+\) \|.*\| REJECTED \|", nav.read_text(encoding="utf-8"), re.M))
        nav_diff = {"missingFromIndex": sorted(rejected - indexed), "extraInIndex": sorted(indexed - rejected)}
    return {"schemaVersion": VERSION, "baseCommit": base_commit,
            "corpusDigest": queue.sha(manifest), "sourcesDigest": queue.sha(sorted([k, v["sha256"]] for k, v in sources.items())),
            "digestVersion": review.DIGEST_VERSION, "classificationMethod": "CONSERVATIVE_RULES_V1",
            "summary": {"propositions": len(props), "rejected": len(rows),
                        "priority": {k: priority_counts[k] for k in ORDER},
                        "lifecycle": dict(collections.Counter(r["lifecycle"] for r in rows)),
                        "schemaVersions": dict(collections.Counter(r["schemaVersion"] for r in rows)),
                        "candidateReasonCounts": dict(reason_counts),
                        "unknownReasons": reason_counts["UNKNOWN"], "independentAssessments": 0,
                        "staleFormalReviews": sum(r["formalReviewDigestMatch"] == "STALE" for r in rows),
                        "withHistoricalResults": sum(bool(r["historicalResults"]) for r in rows),
                        "withUnresolvedDependencies": sum(bool(r["unresolvedDependencies"]) for r in rows),
                        "withSourceRegistryIssues": sum(bool(r["sourceRegistryIssues"]) for r in rows),
                        "validResultFiles": len(entries), "invalidResultFiles": len(errors),
                        "register": register["stats"], "navigationIndexReconciliation": nav_diff,
                        "reconciled": True},
            "resultErrors": errors, "records": rows}


def markdown(report):
    s = report["summary"]
    lines = ["# LR7-A rejection inventory", "", f"Baseline: {report['baseCommit']}",
             f"Corpus digest: {report['corpusDigest']}", "",
             "Diagnostic only; no independent legal assessments or approvals. All records remain restricted.", "",
             f"- Propositions: {s['propositions']}",
             f"- Rejected: {s['rejected']}",
             f"- Priority: {', '.join(f'{k} {v}' for k, v in s['priority'].items())}",
             f"- Unclassified reasons: {s['unknownReasons']}",
             f"- Stale formal reviews: {s['staleFormalReviews']}",
             f"- With historical results: {s['withHistoricalResults']}",
             f"- With unresolved dependencies: {s['withUnresolvedDependencies']}",
             f"- With source registry issues: {s['withSourceRegistryIssues']}",
             f"- Historical result files: {s['validResultFiles']} valid, {s['invalidResultFiles']} invalid",
             "- Independently assessed by LR7-A: 0", "",
             "## Candidate reasons (non-exclusive, mechanical)", ""]
    lines += [f"- {k}: {v}" for k, v in sorted(s["candidateReasonCounts"].items())]
    lines += ["", "## Every rejected ID", "", "| Proposition ID | Priority | Lifecycle | Digest | Suggested reasons |",
              "|---|---|---|---|---|"]
    for row in report["records"]:
        reasons = ", ".join(sorted({r["code"] for r in row["candidateReasons"]}))
        lines.append(f"| {row['propositionId']} | {row['priority']} | {row['lifecycle']} | {row['currentDigest']} | {reasons} |")
    lines += ["", "See rejection-inventory.json for original notes, evidence, historical result references and unknowns.", ""]
    return "\n".join(lines)


def run(root, output):
    root = pathlib.Path(root).resolve()
    output = pathlib.Path(output).resolve()
    # Report generation is the only permitted write; never write inside the input corpus.
    if output == root or root in output.parents:
        raise ValueError("Output must be outside the repository")
    commit = queue.base_commit(root)
    if not commit:
        raise ValueError("A Git checkout with a known commit is required")
    status = subprocess.run(["git", "-C", str(root), "status", "--porcelain", "--untracked-files=all", "--",
                             queue.PROP_DIR, queue.SOURCES, queue.RESULTS, "docs/regulations.md",
                             "docs/regulations-details.md"], check=True, capture_output=True, text=True)
    if status.stdout:
        raise ValueError("Corpus inputs are dirty; use a pinned clean checkout")
    report = build(root, commit)
    output.mkdir(parents=True, exist_ok=True)
    (output / "rejection-inventory.json").write_text(stable(report), encoding="utf-8")
    (output / "rejection-inventory.md").write_text(markdown(report), encoding="utf-8")
    print(stable(report["summary"]), end="")
    return 0
