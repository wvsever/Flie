"""Deterministic review queue: a read-only snapshot of the corpus and review packages built from it (ADR 0058).

No model calls, no network. The only subprocess is `git rev-parse HEAD`, and only when asked."""
import collections
import hashlib
import importlib.util
import json
import pathlib
import subprocess
import sys

from . import pilot, protocol, results as results_mod
from .priority import ORDER, gate_priority, priority_of

QUEUE_VERSION = "1.0.0"
SCRIPTS = pathlib.Path(__file__).resolve().parents[1]
PROP_DIR = "docs/legal-knowledge/propositions"
SOURCES = "docs/legal-knowledge/generated/sources.jsonl"
RESULTS = "docs/legal-knowledge/review/results"
_REVIEW = None
_KEEP = object()  # build_queue: use the snapshot's commit; an explicit None (even a stored one) stays None


def review_module():
    """scripts/legal-review.py, loaded the way it loads legal-index.py. Reuses its digest and JSON helpers."""
    global _REVIEW
    if _REVIEW is None:
        spec = importlib.util.spec_from_file_location("legal_review", SCRIPTS / "legal-review.py")
        module = importlib.util.module_from_spec(spec)
        sys.modules[spec.name] = module
        spec.loader.exec_module(module)
        _REVIEW = module
    return _REVIEW


def sha(value):
    return hashlib.sha256(review_module().encoded(value)).hexdigest()


def package_id(scope, members, protocol_version):
    """Same canonical form as the pilot (pilot.package_id)."""
    return pilot.package_id(scope, members, protocol_version)


def base_commit(root):
    try:
        out = subprocess.run(["git", "-C", str(root), "rev-parse", "HEAD"], capture_output=True, text=True, timeout=20)
    except (OSError, subprocess.SubprocessError):
        return None
    value = out.stdout.strip()
    return value if out.returncode == 0 and protocol.COMMIT.fullmatch(value) else None


def read_sources(root):
    """{sourceId: {sha256, authority}} from the source registry."""
    sources = {}
    path = pathlib.Path(root) / SOURCES
    if path.is_file():
        for line in path.read_text(encoding="utf-8").splitlines():
            if line.strip():
                row = json.loads(line)
                sources[row["id"]] = {"sha256": row.get("sha256", ""), "authority": row.get("authority", "UNKNOWN")}
    return sources


def snapshot(root, graph_ok=None, evidence_ok=None, digest_fn=None, with_commit=False):
    """Read propositions, the source registry and review results. Returns a dict:
    records {id: record}, sources, sourcesDigest, baseCommit, results (entries), resultErrors, raw {id: proposition}."""
    root = pathlib.Path(root)
    review = review_module()
    digest_fn = digest_fn or review.proposition_digest
    sources = read_sources(root)
    entries, result_errors = results_mod.load_results(root / RESULTS)
    raw = {}
    pdir = root / PROP_DIR
    for path in sorted(pdir.glob("lk-*.json")) if pdir.is_dir() else []:
        proposition = review.read(path)
        raw[proposition["id"]] = proposition
    records = _records(raw, sources, results_mod.plain(entries), digest_fn, graph_ok, evidence_ok)
    return {"records": records, "sources": sources,
            "sourcesDigest": sha(sorted([k, v["sha256"]] for k, v in sources.items())),
            "baseCommit": base_commit(root) if with_commit else None, "results": entries,
            "resultErrors": result_errors, "raw": raw}


def _records(raw, sources, results, digest_fn, graph_ok, evidence_ok):
    base = {}
    for pid in sorted(raw):
        p = raw[pid]
        level, _, _ = priority_of(p)
        hashes = sorted({(e["sourceId"], e["sourceSha256"]) for e in p.get("evidence", [])})
        drift = sorted({s for s, h in hashes if s not in sources or sources[s]["sha256"] != h})
        count = collections.Counter(e["sourceId"] for e in p.get("evidence", []))
        review = p.get("review")
        life = p.get("lifecycle") or {}
        base[pid] = {
            "id": pid, "digest": digest_fn(p), "priority": level, "gatePriority": gate_priority(p),
            "status": review["decision"] if review else "PROPOSED",
            "lifecycle": life.get("state", "ACTIVE"), "successorIds": sorted(life.get("successorIds", [])),
            "sourceIds": [{"sourceId": s, "sha256": h} for s, h in hashes],
            "sourceDrift": drift, "regulatoryIds": sorted(p.get("regulatoryIds", [])),
            "relationships": sorted(({"type": r["type"], "target": r["target"]} for r in p.get("relationships", [])),
                                    key=lambda r: (r["type"], r["target"])),
            "primarySource": min(count, key=lambda s: (-count[s], s)) if count else "",
            "authorities": sorted({sources[s]["authority"] for s in count if s in sources}),
            "secondOpinions": [{"reviewer": o.get("reviewer"), "digest": o.get("propositionSha256")}
                               for o in p.get("secondOpinions", [])],
        }
    evidence_ok = dict(evidence_ok or {})
    for pid, rec in base.items():
        if rec["sourceDrift"]:
            evidence_ok.setdefault(pid, False)
    ready = results_mod.package_readiness(base, results, graph_ok, evidence_ok)
    by_pid = results_mod.index_by_proposition(results)
    for pid, rec in base.items():
        rec.update(ready[pid])
        seen = {i["inputSha256"] for r in by_pid.get(pid, []) for i in r["items"] if i["propositionId"] == pid}
        rec["reviewed"] = bool(seen)
        rec["stale"] = bool(seen) and rec["digest"] not in seen
    return base


def _rank(rec):
    """Order of review work: stale or source-changed P0, unreviewed P0, partly reviewed P0, then P1 to UNKNOWN."""
    if rec["priority"] == "P0":
        if rec["stale"] or rec["sourceDrift"]:
            return 0
        return 1 if not rec["reviewed"] else 2
    return 3 + ORDER.index(rec["priority"]) - 1


def _key(rec):
    return (_rank(rec), min(rec["regulatoryIds"], default=""), rec["primarySource"], rec["id"])


def normalise_scope(scope):
    tokens = sorted({t.strip() for t in (scope or "all").split(",") if t.strip()} - {"all"})
    return ",".join(tokens) if tokens else "all"


def build_queue(snap, scope="all", size=20, max_size=25, protocol_version=protocol.PROTOCOL_VERSION, base=_KEEP,
                include_rejected=False):
    """Deterministic packages. scope: 'all' or a comma list of priorities (P0..UNKNOWN) and regulatory IDs.

    Formally REJECTED records are left out unless include_rejected: re-examining a rejection is a separate decision."""
    if not 1 <= size <= max_size:
        raise ValueError("size must be between 1 and max_size")
    scope = normalise_scope(scope)
    tokens = set() if scope == "all" else set(scope.split(","))
    records = snap["records"]
    chosen = {pid: r for pid, r in records.items()
              if r["lifecycle"] == "ACTIVE" and not r["ready"] and (include_rejected or r["status"] != "REJECTED")
              and (not tokens or r["priority"] in tokens or any(x in tokens for x in r["regulatoryIds"]))}
    parent = {pid: pid for pid in chosen}

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    for pid, r in chosen.items():
        for edge in r["relationships"]:
            if edge["target"] in chosen:
                parent[find(pid)] = find(edge["target"])
    groups = collections.defaultdict(list)
    for pid in chosen:
        groups[find(pid)].append(pid)
    components = []
    for ids in groups.values():
        ids.sort(key=lambda i: _key(chosen[i]))
        components.append((_key(chosen[ids[0]]), ids))
    components.sort()

    packs = []  # [rank, ids, reasons]
    current = None
    for key, ids in components:
        rank = key[0]
        if len(ids) > max_size:
            if current:
                packs.append(current)
                current = None
            for n in range(0, len(ids), size):
                packs.append([rank, ids[n:n + size], [
                    f"related group of {len(ids)} records exceeds the maximum of {max_size}; split along review "
                    f"order, relationships between packages are listed"]])
            continue
        if current and (current[0] != rank or len(current[1]) + len(ids) > size):
            packs.append(current)
            current = None
        if current is None:
            current = [rank, [], []]
        current[1].extend(ids)
        if len(ids) > size:
            current[2].append(f"related group of {len(ids)} records kept together above the target of {size}")
    if current:
        packs.append(current)

    def members_of(ids):
        return [{"id": i, "digest": chosen[i]["digest"]} for i in sorted(ids)]

    pack_ids = [package_id(scope, [(m["id"], m["digest"]) for m in members_of(ids)], protocol_version)
                for _, ids, _ in packs]
    where = {pid: n for n, (_, ids, _) in enumerate(packs) for pid in ids}
    packages = []
    for n, (rank, ids, reasons) in enumerate(packs):
        ids = sorted(ids)
        deps = []
        for i in ids:
            for edge in chosen[i]["relationships"]:
                t = edge["target"]
                if where.get(t) == n:
                    continue
                deps.append({"from": i, "type": edge["type"], "to": t,
                             "package": pack_ids[where[t]] if t in where else None, "outside": t not in chosen})
        packages.append({
            "packageId": pack_ids[n], "workId": "lw-" + sha({"scope": scope, "ids": ids})[:24],
            "scope": scope, "protocolVersion": protocol_version,
            "priority": min((chosen[i]["priority"] for i in ids), key=ORDER.index),
            "rank": rank, "members": members_of(ids), "size": len(ids), "reasons": reasons,
            "regulatoryIds": sorted({r for i in ids for r in chosen[i]["regulatoryIds"]}),
            "dependencies": sorted(deps, key=lambda d: (d["from"], d["type"], d["to"])),
        })
    life = collections.Counter(r["lifecycle"] for r in records.values())
    return {
        "queueVersion": QUEUE_VERSION, "protocolVersion": protocol_version, "scope": scope,
        "size": size, "maxSize": max_size,
        "includeRejected": include_rejected,
        "snapshot": {"baseCommit": snap["baseCommit"] if base is _KEEP else base,
                     "sourcesDigest": snap["sourcesDigest"], "propositions": len(records),
                     "counts": {"queued": len(chosen), "packages": len(packages),
                                "ready": sum(1 for r in records.values() if r["ready"]),
                                "notActive": sum(v for k, v in life.items() if k != "ACTIVE"),
                                "resultFiles": len(snap["results"]),
                                "invalidResultFiles": len(snap["resultErrors"])}},
        "packages": packages,
    }


def dump(queue):
    return (json.dumps(queue, ensure_ascii=False, sort_keys=True, indent=1) + "\n").encode()


def check(snap, stored_bytes):
    """Rebuild with the stored parameters and compare byte for byte. Returns (ok, message)."""
    stored = json.loads(stored_bytes)
    rebuilt = build_queue(snap, stored["scope"], stored["size"], stored["maxSize"], stored["protocolVersion"],
                          base=stored["snapshot"]["baseCommit"],
                          include_rejected=stored.get("includeRejected", False))
    ok = dump(rebuilt) == stored_bytes
    return ok, "queue reproduced byte for byte" if ok else "queue differs from the rebuilt queue"
