"""Legal relationship graph checks over proposition dicts (LR2-B).

Pure functions over {propositionId: proposition}. No file reads, no model calls,
no runtime-engine integration. Results are research diagnostics, never legal
conclusions. Missing optional fields are unknown, not errors.
"""
from __future__ import annotations

import re
from collections import defaultdict, deque

EDGE_TYPES = (
    "DEPENDS_ON", "EXCEPTION_TO", "DEFINES", "SUPERSEDES", "SPLIT_FROM",
    "MERGED_FROM", "AMENDS", "CONFLICTS_WITH", "IMPLEMENTS",
)
REPLACEMENT = ("SUPERSEDES", "SPLIT_FROM", "MERGED_FROM")
DEPENDENCY = ("DEPENDS_ON", "EXCEPTION_TO", "DEFINES", "AMENDS", "IMPLEMENTS")
SUCCESSOR_LIFECYCLE = {"SUPERSEDED": "SUPERSEDES", "SPLIT": "SPLIT_FROM", "MERGED": "MERGED_FROM"}

_DECIMAL = re.compile(r"^-?[0-9]+(\.[0-9]+)?$")  # same as the schema amount pattern
_COMPARISONS = {"LT", "LTE", "EQ", "NEQ", "GTE", "GT"}
_NO_VALUE = {"IS_TRUE", "IS_FALSE"}
_DAY_TYPES = {"CALENDAR", "WORKING", "UNKNOWN"}


def _edges(prop):
    rels = prop.get("relationships")
    return [r for r in rels if isinstance(r, dict)] if isinstance(rels, list) else []


def _lifecycle(prop):
    value = prop.get("lifecycle")
    state = value.get("state") if isinstance(value, dict) else None
    return state or "ACTIVE"


def _successors(prop):
    value = prop.get("lifecycle")
    ids = value.get("successorIds") if isinstance(value, dict) else None
    return list(ids) if isinstance(ids, list) else []


def _evidence_ids(prop):
    return {e.get("id") for e in prop.get("evidence") or [] if isinstance(e, dict)}


def _find_cycles(nodes, adjacency):
    """Strongly connected components containing a cycle (Tarjan, iterative), sorted."""
    index, low, on_stack, stack, result = {}, {}, set(), [], []
    counter = 0
    for root in sorted(nodes):
        if root in index:
            continue
        index[root] = low[root] = counter
        counter += 1
        stack.append(root)
        on_stack.add(root)
        work = [(root, iter(sorted(adjacency.get(root, ()))))]
        while work:
            node, it = work[-1]
            advanced = False
            for nxt in it:
                if nxt not in nodes:
                    continue
                if nxt not in index:
                    index[nxt] = low[nxt] = counter
                    counter += 1
                    stack.append(nxt)
                    on_stack.add(nxt)
                    work.append((nxt, iter(sorted(adjacency.get(nxt, ())))))
                    advanced = True
                    break
                if nxt in on_stack:
                    low[node] = min(low[node], index[nxt])
            if advanced:
                continue
            work.pop()
            if work:
                parent = work[-1][0]
                low[parent] = min(low[parent], low[node])
            if low[node] == index[node]:
                comp = []
                while True:
                    member = stack.pop()
                    on_stack.discard(member)
                    comp.append(member)
                    if member == node:
                        break
                if len(comp) > 1 or node in adjacency.get(node, ()):
                    result.append(sorted(comp))
    return sorted(result)


def check_graph(props):
    errors, warnings = [], []

    def err(pid, code, message):
        errors.append({"id": pid, "code": code, "message": message})

    replacement_adj = defaultdict(set)
    dependency_adj = defaultdict(set)
    edge_count = 0
    unresolved = 0
    stored = defaultdict(set)  # (record, edge type) -> targets

    for pid in sorted(props):
        prop = props[pid]
        seen = set()
        evidence = _evidence_ids(prop)
        for edge in _edges(prop):
            etype, target = edge.get("type"), edge.get("target")
            edge_count += 1
            if (etype, target) in seen:
                err(pid, "DUPLICATE_EDGE", f"{etype} to {target} is stored twice")
            seen.add((etype, target))
            if target == pid:
                err(pid, "SELF_EDGE", f"{etype} targets the record itself")
            elif target not in props:
                err(pid, "MISSING_TARGET", f"{etype} target {target} does not exist")
            bad = [e for e in edge.get("evidenceIds") or [] if e not in evidence]
            if bad:
                err(pid, "BAD_EVIDENCE", f"{etype} to {target} cites unknown evidence IDs {sorted(bad)}")
            stored[(pid, etype)].add(target)
            if target in props and target != pid:
                if etype in REPLACEMENT:
                    replacement_adj[pid].add(target)
                elif etype in DEPENDENCY:
                    dependency_adj[pid].add(target)
        refs = prop.get("unresolvedReferences")
        if isinstance(refs, list) and refs:
            unresolved += len(refs)
            warnings.append({"id": pid, "code": "UNRESOLVED_REFERENCES",
                             "message": f"{len(refs)} unresolved reference(s) are research gaps"})

    for comp in _find_cycles(set(props), replacement_adj):
        for member in comp:  # every member of the component, so no record in a cycle looks clean
            err(member, "REPLACEMENT_CYCLE", "replacement edges form a cycle: " + " -> ".join(comp))

    for pid in sorted(props):
        status = _lifecycle(props[pid])
        if status not in SUCCESSOR_LIFECYCLE:
            continue
        back = SUCCESSOR_LIFECYCLE[status]
        succ = _successors(props[pid])
        if not succ:
            err(pid, "LIFECYCLE_MISMATCH", f"{status} record lists no successorIds")
        if status == "SPLIT" and len(set(succ)) < 2:
            err(pid, "LIFECYCLE_MISMATCH", "SPLIT needs at least 2 successors")
        for sid in succ:
            if sid not in props:
                err(pid, "LIFECYCLE_MISMATCH", f"successor {sid} does not exist")
                continue
            if pid not in stored[(sid, back)]:
                err(pid, "LIFECYCLE_MISMATCH", f"successor {sid} lacks the {back} back-edge to this record")
            if status == "MERGED" and _lifecycle(props[sid]) != "ACTIVE":
                err(pid, "LIFECYCLE_MISMATCH", f"merged successor {sid} is not ACTIVE")

    for sid in sorted(props):  # every replacement edge, whatever the source's own lifecycle
        for etype in REPLACEMENT:
            state = next(s for s, back in SUCCESSOR_LIFECYCLE.items() if back == etype)
            for target in sorted(t for t in stored[(sid, etype)] if t in props and t != sid):
                if _lifecycle(props[target]) != state:
                    err(target, "LIFECYCLE_MISMATCH",
                        f"{etype} edge from {sid} requires this record to be {state}, it is {_lifecycle(props[target])}")
                elif sid not in _successors(props[target]):
                    err(target, "LIFECYCLE_MISMATCH", f"{etype} edge from {sid} is not listed in successorIds")

    for pid in sorted(props):
        if _lifecycle(props[pid]) in ("ACTIVE", "HISTORICAL") and _successors(props[pid]):
            err(pid, "LIFECYCLE_MISMATCH", f"{_lifecycle(props[pid])} record lists successorIds")

    cycles = _find_cycles(set(props), dependency_adj)
    for comp in cycles:
        warnings.append({"id": comp[0], "code": "DEPENDENCY_CYCLE",
                         "message": "dependency/reference cycle: " + " -> ".join(comp)})

    unresolved_dependencies = []
    for pid in sorted(props):  # edges declared on both ends and dependencies on records that are no longer ACTIVE
        for etype in sorted(EDGE_TYPES):
            if etype in REPLACEMENT or etype == "DEPENDS_ON":
                continue  # replacement and DEPENDS_ON loops are cycles, reported as such
            for target in sorted(t for t in stored[(pid, etype)] if t in props and t != pid):
                if pid not in stored[(target, etype)]:
                    continue
                if etype == "CONFLICTS_WITH":  # symmetric: the inverse view derives the other end
                    if pid < target:
                        err(pid, "DUPLICATE_EDGE", f"CONFLICTS_WITH {target} is declared on both ends; store it once")
                elif pid < target:
                    warnings.append({"id": pid, "code": "RECIPROCAL_EDGE",
                                     "message": f"{etype} is declared on both ends with {target}"})
        for etype in ("DEPENDS_ON", "EXCEPTION_TO", "IMPLEMENTS"):
            for target in sorted(t for t in stored[(pid, etype)] if t in props and t != pid):
                state = _lifecycle(props[target])
                if state == "ACTIVE":
                    continue
                succ = _successors(props[target])
                row = {"id": pid, "type": etype, "target": target, "targetLifecycle": state, "successorIds": succ}
                unresolved_dependencies.append(row)
                detail = (f"has successors {succ}" if succ else "has no successor")
                warnings.append({"id": pid, "code": "DEPENDENCY_ON_INACTIVE",
                                 "message": f"{etype} {target} is {state} and {detail}"})
    for pid in sorted(props):
        refs = props[pid].get("unresolvedReferences")
        for ref in refs if isinstance(refs, list) else []:
            ref = ref if isinstance(ref, dict) else {}
            unresolved_dependencies.append({"id": pid, "type": ref.get("type", "UNKNOWN"),
                                            "citation": ref.get("citation", "unknown"),
                                            "sourceId": ref.get("sourceId")})

    errors.sort(key=lambda e: (e["id"], e["code"], e["message"]))
    warnings.sort(key=lambda e: (e["id"], e["code"], e["message"]))
    return {
        "errors": errors,
        "warnings": warnings,
        "dependencyCycles": cycles,
        "unresolvedDependencies": unresolved_dependencies,
        "stats": {"records": len(props), "edges": edge_count, "errors": len(errors),
                  "warnings": len(warnings), "dependencyCycles": len(cycles),
                  "unresolvedReferences": unresolved,
                  "unresolvedDependencies": len(unresolved_dependencies)},
    }


def inverse(props):
    """Derived inverse navigation {targetId: [{type, source}]}; nothing is stored."""
    out = defaultdict(list)
    seen = set()
    for pid in sorted(props):
        for edge in _edges(props[pid]):
            etype, target = edge.get("type"), edge.get("target")
            if not isinstance(target, str):
                continue
            pairs = [(target, pid)]
            if etype == "CONFLICTS_WITH":
                pairs.append((pid, target))
            for tgt, src in pairs:
                if (tgt, etype, src) not in seen:
                    seen.add((tgt, etype, src))
                    out[tgt].append({"type": etype, "source": src})
    return {k: sorted(v, key=lambda x: (x["type"], x["source"])) for k, v in sorted(out.items())}


def impact(props, changed_ids):
    """Records affected, directly or transitively, by a change to changed_ids.

    via is the path of (type, from, to) steps from the affected record toward a
    changed record. Reasons only; no legal conclusion.
    """
    reverse = defaultdict(list)  # x -> [(record affected by x, step)]
    for pid in sorted(props):
        for edge in _edges(props[pid]):
            etype, target = edge.get("type"), edge.get("target")
            if target not in props or target == pid:
                continue
            reverse[target].append((pid, (etype, pid, target)))
            if etype in REPLACEMENT or etype == "CONFLICTS_WITH":
                reverse[pid].append((target, (etype, target, pid)))
    changed = sorted(set(changed_ids) & set(props))
    best = {c: (0, []) for c in changed}
    queue = deque(changed)
    while queue:
        cur = queue.popleft()
        depth, path = best[cur]
        for nxt, step in sorted(reverse[cur]):
            if nxt not in best:
                best[nxt] = (depth + 1, [step] + path)
                queue.append(nxt)
    result = [{"id": pid, "depth": d, "via": list(p)}
              for pid, (d, p) in best.items() if pid not in changed]
    result.sort(key=lambda r: (r["depth"], r["id"]))
    return result


BUCKET_PAIR_LIMIT = 5


def _norm_text(value):
    if isinstance(value, dict):
        value = value.get("text") or ""
    return " ".join(str(value or "").lower().split())


def duplicate_candidates(props):
    """Advisory pairs only; never merges. Hash-bucketed, linear in record count."""
    pairs = defaultdict(set)
    evid_buckets = defaultdict(list)
    text_buckets = defaultdict(list)
    for pid in sorted(props):
        prop = props[pid]
        ev = [e for e in prop.get("evidence") or [] if isinstance(e, dict)]
        quotes = frozenset((e.get("sourceId"), e.get("passageId"), e.get("quote")) for e in ev)
        if quotes:
            evid_buckets[(prop.get("kind"), quotes)].append(pid)
        text = _norm_text(prop.get("action"))
        if text:
            text_buckets[(text, frozenset(e.get("sourceId") for e in ev))].append(pid)
    out = []
    bucketed = defaultdict(set)
    for basis, buckets in (("identical kind and evidence", evid_buckets),
                           ("identical action text and sources", text_buckets)):
        for ids in buckets.values():
            if len(ids) < 2:
                continue
            if len(ids) > BUCKET_PAIR_LIMIT:
                bucketed[tuple(ids)].add(basis)
                continue
            for i, a in enumerate(ids):
                for b in ids[i + 1:]:
                    pairs[(a, b)].add(basis)
    out = [{"ids": list(k), "basis": sorted(v), "advisory": True} for k, v in pairs.items()]
    out += [{"ids": list(k), "basis": sorted(v), "advisory": True, "bucket": True}
            for k, v in bucketed.items()]
    return sorted(out, key=lambda x: (x["ids"], x.get("bucket", False)))


_KINDS = {"MONEY", "PERCENT", "DURATION", "COUNT", "NUMBER", "BOOLEAN", "DATE", "CODE"}


def _walk_expr(node, path, evidence, problems):
    def bad(msg):
        problems.append({"path": path, "message": msg})

    if not isinstance(node, dict):
        bad("expression must be an object")
        return
    op = node.get("op")
    if op in ("AND", "OR"):
        args = node.get("args")
        if not isinstance(args, list) or len(args) < 2:
            bad(f"{op} needs at least 2 args")
        for i, child in enumerate(args if isinstance(args, list) else []):
            _walk_expr(child, f"{path}.args[{i}]", evidence, problems)
        return
    if op == "NOT":
        if "arg" not in node:
            bad("NOT needs arg")
        else:
            _walk_expr(node["arg"], f"{path}.arg", evidence, problems)
        return
    if "fact" not in node:
        bad("node is neither AND/OR/NOT nor a leaf with fact")
        return
    ids = node.get("evidenceIds")
    if not isinstance(ids, list) or not ids:
        bad("leaf has no evidenceIds")
    else:
        unknown = [e for e in ids if e not in evidence]
        if unknown:
            bad(f"leaf cites unknown evidence IDs {sorted(unknown)}")
    operator = node.get("operator")
    if operator not in _COMPARISONS | _NO_VALUE:
        bad(f"unknown operator {operator!r}")
    value = node.get("value")
    if value is None:
        if operator in _COMPARISONS:
            bad(f"operator {operator} needs a value")
        return
    if not isinstance(value, dict):
        bad("value must be an object with kind")
        return
    kind = value.get("kind")
    if kind not in _KINDS:
        bad(f"unknown value kind {kind!r}")
        return
    if kind in ("MONEY", "PERCENT", "DURATION", "COUNT", "NUMBER"):
        amount = value.get("amount")
        if not isinstance(amount, str) or not _DECIMAL.match(amount):
            bad(f"{kind} amount must be an exact decimal string")
    if kind == "MONEY" and value.get("currency") != "EUR":
        bad("MONEY requires currency EUR")
    if kind == "DURATION":
        if not value.get("unit"):
            bad("DURATION requires a unit")
        if value.get("dayType") not in _DAY_TYPES:
            bad("DURATION requires dayType CALENDAR, WORKING or UNKNOWN")
    if kind == "BOOLEAN" and not isinstance(value.get("boolean"), bool):
        bad("BOOLEAN requires a boolean")
    if kind == "DATE" and not re.match(r"^[0-9]{4}-[0-9]{2}-[0-9]{2}$", str(value.get("date", ""))):
        bad("DATE requires date YYYY-MM-DD")
    if kind == "CODE" and not value.get("code"):
        bad("CODE requires a code")


def validate_semantics(prop):
    """Structural checks of 1.2.0 semanticClaims. Never evaluates anything."""
    problems = []
    claims = prop.get("semanticClaims")
    if not isinstance(claims, list):
        return problems
    evidence = _evidence_ids(prop)
    for i, claim in enumerate(claims):
        if isinstance(claim, dict) and "expression" in claim:
            _walk_expr(claim["expression"], f"semanticClaims[{i}].expression", evidence, problems)
    return problems


# --- source-change impact (ADR 0058 amendment) ---------------------------------------------------------------

def drift(props, registry):
    """Sources whose evidence hash no longer matches the registry. registry: {sourceId: sha256}.

    Returns {sourceId: {registry, evidence: [hashes], ids: [propositionIds]}} for drifted or unregistered sources."""
    seen = defaultdict(lambda: {"hashes": set(), "ids": set()})
    for pid in sorted(props):
        for e in props[pid].get("evidence") or []:
            if isinstance(e, dict) and e.get("sourceId") is not None:
                row = seen[e["sourceId"]]
                row["hashes"].add(e.get("sourceSha256"))
                row["ids"].add(pid)
    out = {}
    for sid in sorted(seen):
        current = registry.get(sid)
        if current is None or seen[sid]["hashes"] != {current}:
            out[sid] = {"registry": current, "evidence": sorted(h or "" for h in seen[sid]["hashes"]),
                        "ids": sorted(seen[sid]["ids"])}
    return out


def source_impact(props, source_ids):
    """Propositions needing renewed review after the given sources changed.

    Direct: evidence cites a changed source. Dependent: reaches a direct record through inverse DEPENDS_ON,
    EXCEPTION_TO, DEFINES, IMPLEMENTS (and the other edge types, replacement predecessors included, as in impact()).
    Rows: {id, depth, direct, sources, via, lifecycle}; a reason for review, never a legal conclusion."""
    changed = set(source_ids)
    direct = {}
    for pid in sorted(props):
        hit = sorted({e.get("sourceId") for e in props[pid].get("evidence") or []
                      if isinstance(e, dict) and e.get("sourceId") in changed})
        if hit:
            direct[pid] = hit
    rows = [{"id": pid, "depth": 0, "direct": True, "sources": src, "via": [], "lifecycle": _lifecycle(props[pid])}
            for pid, src in direct.items()]
    for row in impact(props, sorted(direct)):
        rows.append({"id": row["id"], "depth": row["depth"], "direct": False, "sources": [],
                     "via": row["via"], "lifecycle": _lifecycle(props[row["id"]])})
    rows.sort(key=lambda r: (r["depth"], r["id"]))
    return rows


# --- duplicate candidates by similarity ------------------------------------------------------------------------

SIMILARITY_BUCKET_LIMIT = 80
_WORD = re.compile(r"\w+", re.UNICODE)


def _text_of(prop):
    action = prop.get("action")
    action = action.get("text", "") if isinstance(action, dict) else str(action or "")
    return f"{prop.get('title') or ''} {action}"


def shingles(text, size=3):
    words = _WORD.findall(text.lower())
    if len(words) < size:
        return frozenset([" ".join(words)]) if words else frozenset()
    return frozenset(" ".join(words[i:i + size]) for i in range(len(words) - size + 1))


def jaccard(a, b):
    if not a or not b:
        return 0.0
    return len(a & b) / len(a | b)


def similarity_candidates(props, threshold=0.5, passage_threshold=0.5, loose=0.3):
    """Advisory duplicate pairs by claim-text shingle Jaccard among records that share a source passage.

    A pair qualifies when its text score reaches `threshold`, or its passage overlap reaches `passage_threshold`
    and its text score reaches `loose`. Records already linked by an edge are not suggested. Nothing is merged;
    different periods, parties and exceptions are not duplicates, so every pair needs a reviewer's decision.
    Returns {pairs: [{ids, textScore, passageOverlap}], skippedBuckets: n}."""
    sh, passages = {}, {}
    buckets = defaultdict(list)
    for pid in sorted(props):
        prop = props[pid]
        sh[pid] = shingles(_text_of(prop))
        keys = frozenset((e.get("sourceId"), e.get("passageId")) for e in prop.get("evidence") or []
                         if isinstance(e, dict) and e.get("passageId"))
        passages[pid] = keys
        for key in keys:
            buckets[key].append(pid)
    linked = set()
    for pid, prop in props.items():
        for edge in _edges(prop):
            if isinstance(edge.get("target"), str):
                linked.add(frozenset((pid, edge["target"])))
    skipped, pairs = 0, set()
    for key in sorted(buckets, key=str):
        ids = buckets[key]
        if len(ids) < 2:
            continue
        if len(ids) > SIMILARITY_BUCKET_LIMIT:
            skipped += 1
            continue
        for i, a in enumerate(ids):
            for b in ids[i + 1:]:
                if frozenset((a, b)) not in linked:
                    pairs.add((a, b))
    out = []
    for a, b in sorted(pairs):
        text = jaccard(sh[a], sh[b])
        overlap = jaccard(passages[a], passages[b])
        if text >= threshold or (overlap >= passage_threshold and text >= loose):
            out.append({"ids": [a, b], "textScore": round(text, 4), "passageOverlap": round(overlap, 4)})
    out.sort(key=lambda r: (-r["textScore"], r["ids"]))
    return {"pairs": out, "skippedBuckets": skipped}


# --- regulatory register consistency ---------------------------------------------------------------------------

_REG = r"REG-[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}"
_DETAIL_HEADING = re.compile(rf"^#{{1,6}}\s+({_REG})\s*$", re.M)
_INDEX_ROW = re.compile(rf"^\|\s*\[({_REG})\]", re.M)
_PROP_REF = re.compile(r"lk-[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}")


def parse_register(index_text, details_text):
    """{index: set of IDs, details: set of IDs, sections: {ID: text}} from regulations.md and the details file."""
    heads = list(_DETAIL_HEADING.finditer(details_text))
    sections = {}
    for n, m in enumerate(heads):
        end = heads[n + 1].start() if n + 1 < len(heads) else len(details_text)
        sections[m.group(1)] = details_text[m.end():end]
    return {"index": set(_INDEX_ROW.findall(index_text)), "details": set(sections), "sections": sections}


def load_register(root):
    """Parsed register of a repository root, or None (unknown) when the files are absent."""
    import pathlib
    root = pathlib.Path(root)
    index, details = root / "docs/regulations.md", root / "docs/regulations-details.md"
    if not (index.is_file() and details.is_file()):
        return None
    return parse_register(index.read_text(encoding="utf-8"), details.read_text(encoding="utf-8"))


def check_register(props, register):
    """Register consistency. register None means the register files are unavailable: the result is unknown.

    Errors: regulatoryIds without a details heading; index rows without a details heading and the reverse;
    review.registerId not among the record's regulatoryIds. Warnings (best effort): a register section that names a
    proposition ID that no longer exists or is no longer ACTIVE."""
    if register is None:
        return {"errors": [], "warnings": [], "stats": "unknown"}
    errors, warnings = [], []
    details, index = register["details"], register["index"]
    for rid in sorted(index - details):
        errors.append({"id": rid, "code": "REGISTER_NO_DETAILS",
                       "message": "listed in regulations.md without a details heading"})
    for rid in sorted(details - index):
        errors.append({"id": rid, "code": "REGISTER_NO_INDEX",
                       "message": "details heading is not listed in regulations.md"})
    for pid in sorted(props):
        prop = props[pid]
        ids = [r for r in prop.get("regulatoryIds") or [] if isinstance(r, str)]
        for rid in sorted(set(ids) - details):
            errors.append({"id": pid, "code": "REGISTER_ID_UNKNOWN",
                           "message": f"regulatoryId {rid} has no heading in regulations-details.md"})
        review = prop.get("review")
        reg = review.get("registerId") if isinstance(review, dict) else None
        if reg is not None and reg not in ids:
            errors.append({"id": pid, "code": "REVIEW_REGISTER_MISMATCH",
                           "message": f"review.registerId {reg} is not among regulatoryIds {sorted(ids)}"})
    for rid in sorted(register["sections"]):
        for ref in sorted(set(_PROP_REF.findall(register["sections"][rid]))):
            if ref not in props:
                warnings.append({"id": ref, "code": "REGISTER_NAMES_UNKNOWN",
                                 "message": f"{rid} names a proposition that does not exist"})
            elif _lifecycle(props[ref]) != "ACTIVE":
                succ = _successors(props[ref])
                warnings.append({"id": ref, "code": "REGISTER_NAMES_REPLACED",
                                 "message": f"{rid} names a {_lifecycle(props[ref])} proposition; "
                                            f"successors: {succ or 'none'}"})
    errors.sort(key=lambda e: (e["id"], e["code"], e["message"]))
    warnings.sort(key=lambda e: (e["id"], e["code"], e["message"]))
    return {"errors": errors, "warnings": warnings,
            "stats": {"indexRows": len(index), "detailHeadings": len(details),
                      "errors": len(errors), "warnings": len(warnings)}}
