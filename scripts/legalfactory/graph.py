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

    errors.sort(key=lambda e: (e["id"], e["code"], e["message"]))
    warnings.sort(key=lambda e: (e["id"], e["code"], e["message"]))
    return {
        "errors": errors,
        "warnings": warnings,
        "dependencyCycles": cycles,
        "stats": {"records": len(props), "edges": edge_count, "errors": len(errors),
                  "warnings": len(warnings), "dependencyCycles": len(cycles),
                  "unresolvedReferences": unresolved},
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
