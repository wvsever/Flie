"""Deterministic, advisory corpus-wide semantic candidate discovery.

No model calls, writes to the corpus, legal findings, or changes to retrieval.
Lexical screening is exact for its documented threshold, not semantic recall.
"""
from __future__ import annotations

import argparse
from collections import Counter, defaultdict
from decimal import Decimal, InvalidOperation
from difflib import SequenceMatcher
import hashlib
import json
from pathlib import Path
import re
import subprocess
import unicodedata

from . import queue
from .priority import ORDER, priority_of

VERSION = "1.1.1"
# Integer arithmetic: Jaccard >= 7/20. Retain negation, numbers and units.
NUM, DEN = 7, 20
STOP = frozenset("a an the of to in on by for with and or is are be that this "
                 "de het een van voor op en of in bij die dat le la les des du "
                 "un une et ou dans pour par".split())
SCOPE_FIELDS = ("actor", "jurisdiction", "conditions", "exceptions", "timing",
                "quantities", "limitations", "applicability", "legalValidity",
                "lifecycle", "authorityType", "semanticClaims", "unresolvedReferences")
WORD = re.compile(r"[^\W_]+(?:[.,][0-9]+)?", re.UNICODE)


def canonical(value):
    return json.dumps(value, ensure_ascii=False, sort_keys=True, separators=(",", ":"))


def sha(value):
    return hashlib.sha256(canonical(value).encode("utf-8")).hexdigest()


def text(value):
    if isinstance(value, dict):
        value = value.get("text", "")
    return value if isinstance(value, str) else ""


def normalized(value):
    return " ".join(unicodedata.normalize("NFKC", text(value)).casefold().split())


def tokens(value):
    return frozenset(w for w in WORD.findall(normalized(value)) if w not in STOP)


def without_evidence(value):
    """Retain all substantive fields; omit only local evidence references."""
    if isinstance(value, dict):
        return {k: without_evidence(v) for k, v in value.items()
                if k not in ("evidenceIds", "verifiedOn")}
    if isinstance(value, list):
        return [without_evidence(v) for v in value]
    return value


def scope_value(prop, field):
    value = prop.get(field)
    if field == "lifecycle" and value is None:
        return {"state": "ACTIVE"}
    if isinstance(value, dict) and "text" in value:
        return normalized(value)
    if isinstance(value, list) and all(isinstance(v, dict) and "text" in v for v in value):
        return sorted(normalized(v) for v in value)
    return without_evidence(value)


def scope_comparison(a, b):
    result = {}
    for field in SCOPE_FIELDS:
        left, right = scope_value(a, field), scope_value(b, field)
        if left is None or right is None or left == "" or right == "":
            result[field] = "UNKNOWN"
        elif left == right:
            result[field] = "SAME_RECORDED_VALUE"
        else:
            result[field] = "DIFFERENT_RECORDED_VALUE"
    return result


def direct_claims(prop):
    """Only direct CONSEQUENCE leaves: never flatten AND/OR/NOT or triggers."""
    out = defaultdict(list)
    for i, claim in enumerate(prop.get("semanticClaims") or []):
        expr = claim.get("expression") or {}
        if claim.get("role") == "CONSEQUENCE" and isinstance(expr.get("fact"), str):
            out[expr["fact"]].append((i, expr, claim.get("validation")))
    return out


def expression_facts(node):
    if not isinstance(node, dict):
        return set()
    if isinstance(node.get("fact"), str):
        return {node["fact"]}
    if node.get("op") == "NOT":
        return expression_facts(node.get("arg"))
    return set().union(*(expression_facts(v) for v in node.get("args", [])))


def facts(prop):
    return {(claim.get("role"), fact)
            for claim in prop.get("semanticClaims") or []
            for fact in expression_facts(claim.get("expression"))}


def incompatible(a, b):
    """Conservative disjoint comparison patterns, not proposition-level logic."""
    op, other = a.get("operator"), b.get("operator")
    if {op, other} == {"IS_TRUE", "IS_FALSE"}:
        return True
    x, y = a.get("value"), b.get("value")
    if not isinstance(x, dict) or not isinstance(y, dict):
        return False
    if x.get("kind") == "DURATION" and (x.get("dayType") == "UNKNOWN" or y.get("dayType") == "UNKNOWN"):
        return False
    if x == y and {op, other} == {"EQ", "NEQ"}:
        return True
    if x.get("kind") != y.get("kind"):
        return False
    if op == other == "EQ" and x.get("kind") in ("BOOLEAN", "CODE", "DATE"):
        return x != y
    if x.get("kind") not in ("MONEY", "PERCENT", "DURATION", "COUNT", "NUMBER"):
        return False
    if {k: v for k, v in x.items() if k != "amount"} != {
            k: v for k, v in y.items() if k != "amount"}:
        return False
    if x.get("kind") == "DURATION" and x.get("dayType") == "UNKNOWN":
        return False
    try:
        n, m = Decimal(x["amount"]), Decimal(y["amount"])
        if not n.is_finite() or not m.is_finite():
            return False
    except (KeyError, InvalidOperation, TypeError):
        return False
    if op == other == "EQ":
        return n != m
    if {op, other} == {"EQ", "NEQ"}:
        return n == m
    if op == "EQ":
        return {"LT": n >= m, "LTE": n > m, "GT": n <= m, "GTE": n < m}.get(other, False)
    if other == "EQ":
        return incompatible(b, a)
    if op in ("LT", "LTE") and other in ("GT", "GTE"):
        return n < m or (n == m and (op == "LT" or other == "GT"))
    if other in ("LT", "LTE") and op in ("GT", "GTE"):
        return incompatible(b, a)
    return False


def evidence(prop):
    return sorted(
        ({k: e.get(k) for k in ("id", "sourceId", "sourceSha256", "passageId",
                                "versionId", "versionStart", "versionEnd")}
         for e in prop.get("evidence") or []),
        key=canonical,
    )


def passage_keys(prop):
    return {(e["sourceId"], e["passageId"]) for e in evidence(prop)
            if e["sourceId"] and e["passageId"]}


def similarity(a, b):
    common = len(a & b)
    union = len(a) + len(b) - common
    return common, union


def lexical_match(a, b):
    common, union = similarity(a, b)
    return union > 0 and DEN * common >= NUM * union


def prefix_length(size):
    # At Jaccard >= NUM/DEN, intersection >= ceil(NUM * size / DEN).
    return size - (NUM * size + DEN - 1) // DEN + 1 if size else 0


def length_compatible(a, b):
    """Necessary condition for a positive Jaccard match; no recall loss."""
    return min(a, b) > 0 and DEN * min(a, b) >= NUM * max(a, b)


NEGATION = frozenset(("not", "never", "no", "niet", "geen", "nooit", "pas", "jamais", "aucun"))


def action_signals(left, right, a, b):
    """Text-only hypotheses, never logical or legal conclusions."""
    common, union = similarity(a, b)
    # Exact shared ordered text and near copies get an explicit triage signal.
    left_text, right_text = normalized(left.get("action")), normalized(right.get("action"))
    exact = bool(left_text and left_text == right_text)
    near = bool(common >= 4 and 5 * common >= 4 * union
                and SequenceMatcher(None, left_text, right_text, autojunk=False).ratio() >= 0.85)
    left_neg, right_neg = a & NEGATION, b & NEGATION
    polarity = bool(bool(left_neg) != bool(right_neg) and a - NEGATION == b - NEGATION
                    and len(a - NEGATION) >= 3)
    left_numbers = {v for v in a if v[0].isdigit()}
    right_numbers = {v for v in b if v[0].isdigit()}
    number_variation = bool(left_numbers and right_numbers and left_numbers != right_numbers
                            and a - left_numbers == b - right_numbers
                            and len(a - left_numbers) >= 3)
    return {
        "exactActionText": exact,
        "nearActionText": near,
        "negationContrast": polarity,
        "numberTokenContrast": number_variation,
        "differentNumberTokens": left_numbers != right_numbers,
        "differentNegationTokens": left_neg != right_neg,
        "leftOnlyTokens": sorted(a - b),
        "rightOnlyTokens": sorted(b - a),
    }


def review_priority(a, b):
    """Use the canonical Factory priority resolver, including register fallback."""
    return min((priority_of(a)[0], priority_of(b)[0]), key=ORDER.index)


def file_sha256(path):
    digest = hashlib.sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def lexical_features(prop):
    # Action and combined title/action are separate channels. No cross-channel
    # comparisons or automatic translations; preserve source-language limits.
    action = text(prop.get("action"))
    return (tokens(action), tokens(text(prop.get("title")) + " " + action))


def discover(props, members, emit):
    """Stream two-member review groups. Every edge is an explicit pair; no
    transitive clustering, no silent bucket truncation, no mutation.
    """
    ids = sorted(props)
    features = {pid: lexical_features(props[pid]) for pid in ids}
    frequencies = [Counter(t for pid in ids for t in features[pid][i]) for i in range(2)]
    prefixes = {}
    for pid in ids:
        prefixes[pid] = tuple(
            sorted(ts, key=lambda t: (frequencies[i][t], t))[:prefix_length(len(ts))]
            for i, ts in enumerate(features[pid]))
    # Partition postings by token-set length. Jaccard cannot reach the
    # threshold when the shorter set is below the required length ratio.
    # Shared passage/fact/conflict channels remain independent.
    postings = [defaultdict(lambda: defaultdict(list)) for _ in range(2)]
    sizes = [sorted({len(features[pid][i]) for pid in ids}) for i in range(2)]
    allowed_sizes = [{n: frozenset(m for m in sizes[i] if length_compatible(n, m))
                      for n in sizes[i]} for i in range(2)]
    fact_index = defaultdict(list)
    passage_index = defaultdict(list)
    all_facts = {pid: facts(props[pid]) for pid in ids}
    priorities = {pid: priority_of(props[pid])[0] for pid in ids}
    passages = {pid: passage_keys(props[pid]) for pid in ids}
    leaves = {pid: direct_claims(props[pid]) for pid in ids}
    linked = defaultdict(set)
    relations = defaultdict(set)
    for pid in ids:
        for edge in props[pid].get("relationships") or []:
            target = edge.get("target")
            if target in props and target != pid:
                pair = tuple(sorted((pid, target)))
                relations[pair].add((pid, edge.get("type"), target))
                if edge.get("type") == "CONFLICTS_WITH":
                    linked[pid].add(target)
                    linked[target].add(pid)

    compared = 0
    candidate_counts = Counter()
    channel_counts = Counter()
    signal_counts = Counter()
    priority_counts = defaultdict(Counter)
    duplicate_review_count = 0
    length_filtered_hits = 0
    touched = set()
    screened_records = set()
    by_lifecycle = defaultdict(Counter)
    for pid in ids:
        prop = props[pid]
        lifecycle = (prop.get("lifecycle") or {}).get("state", "ACTIVE")
        by_lifecycle[lifecycle]["records"] += 1
        if any(features[pid]):
            by_lifecycle[lifecycle]["lexicalIndexed"] += 1
        if all_facts[pid]:
            by_lifecycle[lifecycle]["structuredIndexed"] += 1
        if passages[pid]:
            by_lifecycle[lifecycle]["passageIndexed"] += 1
        candidates = defaultdict(set)
        for i, prefix in enumerate(prefixes[pid]):
            size = len(features[pid][i])
            channel = "lexicalAction" if i == 0 else "lexicalTitleAction"
            compatible = allowed_sizes[i][size]
            for token in prefix:
                buckets = postings[i][token]
                for n, previous_ids in buckets.items():
                    if n not in compatible:
                        length_filtered_hits += len(previous_ids)
                    else:
                        for previous in previous_ids:
                            candidates[previous].add(channel)
                buckets[size].append(pid)
        for fact in sorted(all_facts[pid]):
            for previous in fact_index[fact]:
                candidates[previous].add("structuredFact")
            fact_index[fact].append(pid)
        for passage in sorted(passages[pid]):
            for previous in passage_index[passage]:
                candidates[previous].add("sharedPassage")
            passage_index[passage].append(pid)
        for previous in linked[pid]:
            if previous < pid:
                candidates[previous].add("declaredConflict")
        for previous in sorted(candidates):
            channels = candidates[previous]
            compared += 1
            screened_records.update((previous, pid))
            channel_counts.update(channels)
            other = props[previous]
            action_a, combined_a = features[previous]
            action_b, combined_b = features[pid]
            overlap, union = similarity(action_a, action_b)
            lexical = bool(union and DEN * overlap >= NUM * union) or lexical_match(combined_a, combined_b)
            shared_facts = sorted(all_facts[previous] & all_facts[pid]) if "structuredFact" in channels else []
            shared_passages = sorted(passages[previous] & passages[pid]) if "sharedPassage" in channels else []
            # Evidence alone is a navigation signal, not proof of overlap.
            # Same-passage pairs with lower but nonzero textual similarity
            # are retained at 1/5 action Jaccard.
            containment = bool(shared_passages and overlap >= 4
                               and 5 * overlap >= 4 * min(len(action_a), len(action_b)))
            passage_match = bool(shared_passages and union and (5 * overlap >= union or containment))
            declared = "declaredConflict" in channels
            if not (lexical or shared_facts or passage_match or declared):
                continue
            scope = scope_comparison(other, prop)
            differences = [k for k, v in scope.items() if v == "DIFFERENT_RECORDED_VALUE"]
            signals = action_signals(other, prop, action_a, action_b)
            duplicate_review = (signals["exactActionText"] or signals["nearActionText"]) and not (
                signals["differentNegationTokens"] or signals["differentNumberTokens"])
            priority = min((priorities[previous], priorities[pid]), key=ORDER.index)
            conflicts = []
            for fact in sorted(leaves[previous].keys() & leaves[pid].keys()):
                for i, a, va in leaves[previous][fact]:
                    for j, b, vb in leaves[pid][fact]:
                        if incompatible(a, b):
                            conflicts.append({"fact": fact, "leftPath": f"semanticClaims[{i}].expression",
                                              "rightPath": f"semanticClaims[{j}].expression",
                                              "left": a, "right": b,
                                              "leftValidation": va, "rightValidation": vb})
            kinds = {prop.get("kind"), other.get("kind")}
            opposite_kind = kinds == {"obligation", "prohibition"} and lexical
            if declared or conflicts or opposite_kind or signals["negationContrast"]:
                category = "POTENTIAL_CONTRADICTION"
            elif (lexical and prop.get("kind") == other.get("kind")
                  and duplicate_review and not differences
                  and scope["actor"] == scope["jurisdiction"] == "SAME_RECORDED_VALUE"):
                category = "POTENTIAL_DUPLICATE"
            else:
                category = "POTENTIAL_OVERLAP"
            pair = (previous, pid)
            group_members = [members[k] for k in pair]
            group = {
                "groupId": "sd-" + sha([[m["id"], m["digest"], m["fileSha256"]]
                                        for m in group_members]),
                "classification": category,
                "disposition": "UNREVIEWED_CANDIDATE",
                "members": group_members,
                "screeningChannels": sorted(channels),
                "actionJaccard": {"intersection": overlap, "union": union},
                "titleActionJaccard": dict(zip(("intersection", "union"),
                                               similarity(combined_a, combined_b))),
                "sharedPassages": shared_passages,
                "sharedRoleFacts": shared_facts,
                "scopeComparison": scope,
                "textSignals": signals,
                "sharedPassageContainment": containment,
                "duplicateReviewCandidate": duplicate_review and category != "POTENTIAL_CONTRADICTION",
                "reviewPriority": priority,
                "recordedRelationshipEdges": sorted(relations[pair]) if pair in relations else [],
                "oppositeObligationProhibition": opposite_kind,
                "incompatibleDirectConsequences": conflicts,
                "reviewRequired": True,
            }
            emit(group)
            candidate_counts[category] += 1
            priority_counts[priority][category] += 1
            signal_counts.update(k for k, v in signals.items() if isinstance(v, bool) and v)
            if containment:
                signal_counts["sharedPassageContainment"] += 1
            duplicate_review_count += int(group["duplicateReviewCandidate"])
            touched.update(pair)
    n = len(ids)
    possible = n * (n - 1) // 2
    for pid in touched:
        lifecycle = (props[pid].get("lifecycle") or {}).get("state", "ACTIVE")
        by_lifecycle[lifecycle]["withCandidate"] += 1
    return {
        "records": n,
        "recordsWithLexicalFeatures": sum(any(features[pid]) for pid in ids),
        "recordsWithStructuredFacts": sum(bool(all_facts[pid]) for pid in ids),
        "recordsWithPassages": sum(bool(passages[pid]) for pid in ids),
        "recordsWithNoSignals": [pid for pid in ids if not (
            any(features[pid]) or all_facts[pid] or passages[pid] or linked[pid])],
        "recordsInScreenedPairs": len(screened_records),
        "recordsWithCandidates": len(touched),
        "possiblePairs": possible,
        "screenedPairs": compared,
        "notScreenedPairs": possible - compared,
        "screeningChannelPairCounts": dict(sorted(channel_counts.items())),
        "candidateGroups": sum(candidate_counts.values()),
        "groupsByClassification": {k: candidate_counts[k] for k in (
            "POTENTIAL_DUPLICATE", "POTENTIAL_OVERLAP", "POTENTIAL_CONTRADICTION")},
        "byLifecycle": {k: {field: counts[field] for field in (
            "records", "lexicalIndexed", "structuredIndexed", "passageIndexed", "withCandidate")}
                        for k, counts in sorted(by_lifecycle.items())},
        "skippedBuckets": 0,
        "lengthFilteredPostingHits": length_filtered_hits,
        "textSignalCounts": dict(sorted(signal_counts.items())),
        "duplicateReviewCandidates": duplicate_review_count,
        "groupsByPriority": {k: dict(sorted(v.items())) for k, v in sorted(priority_counts.items())},
        "semanticRecall": "NOT_MEASURED",
        "legalVerification": "NOT_PERFORMED",
    }


def git(root, *args):
    return subprocess.check_output(["git", "-C", str(root), *args])


def require_clean(root, commit):
    if git(root, "rev-parse", "HEAD").decode().strip() != commit:
        raise ValueError("HEAD moved during discovery")
    if git(root, "status", "--porcelain", "--untracked-files=all", "--", queue.PROP_DIR):
        raise ValueError("proposition working tree differs from the pinned commit")


def load(root):
    commit = git(root, "rev-parse", "HEAD").decode().strip()
    require_clean(root, commit)
    paths = sorted(p.decode() for p in git(
        root, "ls-tree", "-r", "--name-only", "-z", commit, "--", queue.PROP_DIR
    ).split(b"\0") if p.endswith(b".json"))
    if not paths:
        raise ValueError("empty proposition corpus")
    props, members = {}, {}
    review = queue.review_module()
    for path in paths:
        file = root / path
        raw = file.read_bytes()
        prop = json.loads(raw)
        pid = prop["id"]
        if file.is_symlink() or file.name != pid + ".json" or pid in props:
            raise ValueError(f"invalid or duplicate proposition path: {path}")
        props[pid] = prop
        priority, rationale, derived = priority_of(prop)
        members[pid] = {"id": pid, "digest": review.proposition_digest(prop),
                        "fileSha256": hashlib.sha256(raw).hexdigest(),
                        "path": path, "title": prop.get("title"),
                        "kind": prop.get("kind"), "priority": priority,
                        "priorityBinding": {"level": priority, "rationale": rationale, "derived": derived},
                        "evidence": evidence(prop)}
    require_clean(root, commit)
    return commit, props, members


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", required=True, type=Path,
                        help="new report directory outside the repository")
    args = parser.parse_args()
    root = Path(__file__).resolve().parents[2]
    output = args.output.resolve()
    if output == root or root in output.parents:
        parser.error("output must be outside the repository")
    commit, props, members = load(root)
    output.mkdir(parents=True, exist_ok=False)
    with (output / "candidate-groups.jsonl").open("x", encoding="utf-8") as file:
        summary = discover(props, members, lambda group: file.write(canonical(group) + "\n"))
    require_clean(root, commit)
    manifest = [members[pid] for pid in sorted(members)]
    with (output / "corpus-manifest.jsonl").open("x", encoding="utf-8") as file:
        for member in manifest:
            file.write(canonical(member) + "\n")
    report = {"algorithmVersion": VERSION, "baseCommit": commit,
              "manifestSha256": file_sha256(output / "corpus-manifest.jsonl"),
              "groupsSha256": file_sha256(output / "candidate-groups.jsonl"),
              "lexicalThreshold": {"numerator": NUM, "denominator": DEN},
              "sharedPassageActionThreshold": {"numerator": 1, "denominator": 5},
              "sharedPassageContainmentThreshold": {"numerator": 4, "denominator": 5, "minSharedTokens": 4},
              "summary": summary}
    (output / "coverage.json").write_text(canonical(report) + "\n", encoding="utf-8")
    print(canonical(report))


if __name__ == "__main__":
    main()
