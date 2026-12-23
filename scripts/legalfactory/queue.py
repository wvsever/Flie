"""Deterministic review queue: a read-only snapshot of the corpus and review packages built from it (ADR 0058).

No model calls, no network. The only subprocess is `git rev-parse HEAD`, and only when asked."""
import collections
import hashlib
import importlib.util
import json
import pathlib
import subprocess
import sys

from . import pilot, protocol, results as results_mod, start_dates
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
                # Preserve actual indexed verification status; never default missing status to VERIFIED.
                if "status" in row:
                    sources[row["id"]]["status"] = row["status"]
    return sources


def snapshot(root, graph_ok=None, evidence_ok=None, digest_fn=None, with_commit=False, validate=()):
    """Read propositions, the source registry and review results. Returns a dict:
    records {id: record}, sources, sourcesDigest, baseCommit, results (entries), resultErrors, raw {id: proposition}.

    graph_ok / evidence_ok: {id: bool}. An id without a verdict is NOT_VALIDATED and never factory-ready.
    validate: any of "graph", "evidence" to compute those verdicts here (see `validate_corpus`)."""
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
    if validate:
        computed_graph, computed_evidence = validate_corpus(root, raw, sources, digest_fn, tuple(validate))
        graph_ok = {**computed_graph, **(graph_ok or {})}
        evidence_ok = {**computed_evidence, **(evidence_ok or {})}
    records = _records(raw, sources, results_mod.plain(entries), digest_fn, graph_ok, evidence_ok)
    return {"records": records, "sources": sources,
            "sourcesDigest": sha(sorted([k, v["sha256"]] for k, v in sources.items())),
            "baseCommit": base_commit(root) if with_commit else None, "results": entries,
            "resultErrors": result_errors, "raw": raw, "digestFn": digest_fn}


def revalidate(snap, graph_ok=None, evidence_ok=None):
    """The same snapshot with readiness recomputed from the given verdicts; nothing is read again."""
    snap = dict(snap)
    snap["records"] = _records(snap["raw"], snap["sources"], results_mod.plain(snap["results"]), snap["digestFn"],
                               graph_ok, evidence_ok)
    return snap


# ---- explicit validation ---------------------------------------------------------------------------------------

EVIDENCE_CACHE = "docs/legal-knowledge/review/.cache/evidence-validation.json"
EVIDENCE_CACHE_VERSION = "2"


def validator_fingerprint(root):
    """Version of the per-proposition validator: hash of the scripts and register text it reads."""
    root = pathlib.Path(root)
    h = hashlib.sha256(EVIDENCE_CACHE_VERSION.encode())
    for name in ("scripts/legal-review.py", "scripts/legal-index.py", "scripts/legalfactory/graph.py",
                 "scripts/legal-sources.ts", "docs/regulations-details.md"):
        path = root / name
        h.update(path.read_bytes() if path.is_file() else b"-")
    return h.hexdigest()


def evidence_key(proposition, digest, source_hashes, fingerprint, reports):
    """Cache key: digest, the whole record (review fields are validated too), source hashes, validator version and
    whether the cited research reports exist."""
    return sha({"digest": digest, "record": sha(proposition), "sources": sorted(source_hashes),
                "validator": fingerprint, "reports": reports})


def validate_evidence(root, raw, sources, digest_fn, validator=None, cache_path=None, topics=None):
    """Explicit evidence verdict for every record: {id: bool}. A record whose evidence points at a source that is
    missing or has changed fails without running the validator. Otherwise the real per-proposition validator
    (`record.default_validator`, the rules of `legal-review.py validate`) runs; passes are cached."""
    root = pathlib.Path(root)
    cache_file = pathlib.Path(cache_path) if cache_path else root / EVIDENCE_CACHE
    try:
        cache = json.loads(cache_file.read_text(encoding="utf-8")) if cache_file.is_file() else {}
        cache = cache if isinstance(cache, dict) else {}
    except (OSError, ValueError):
        cache = {}
    fingerprint = validator_fingerprint(root)
    out, fresh, dirty = {}, None, False
    inputs = None
    if validator is None:
        review = review_module()
        archive = review.Archive(root)
        indexed = {}
        for passage in review.index.read_passages(root / "docs/legal-knowledge/generated"):
            if passage["id"] in indexed:
                raise ValueError("duplicate passage ID")
            indexed[passage["id"]] = passage
        current_topics = set(review.index.REG.findall((root / "docs/regulations-details.md").read_text()))
        inputs = review.ArchiveValidationInputs(root, archive.registry, indexed, current_topics)
        def fresh(proposition, report_exists):
            return review.validate(proposition, archive.registry, indexed, current_topics,
                                   archive.quotable, report_exists, archive.dates)
    for pid in sorted(raw):
        p = raw[pid]
        hashes = sorted({(e["sourceId"], e["sourceSha256"]) for e in p.get("evidence", [])})
        if any(sid not in sources or sources[sid]["sha256"] != h for sid, h in hashes):
            out[pid] = False
            continue
        reports = sorted(o["report"].split("#")[0] for o in p.get("secondOpinions", []) if "report" in o)
        # Injected validators are a distinct cache domain; their synthetic
        # records must never authorize a real archive validation.
        key = (inputs.key(p) if inputs is not None else
               evidence_key(p, digest_fn(p), [h for _, h in hashes], "injected:" + fingerprint,
                            [[r, (root / r).is_file()] for r in reports]))
        if key is not None and cache.get(pid) == key:
            out[pid] = True
            continue
        if fresh is None:
            fresh = validator
        try:
            fresh(p, lambda path: (root / path).is_file())
            out[pid] = True
            if key is not None:
                cache[pid] = key
                dirty = True
        except Exception:  # any failure of the validator is a failed validation, never a pass
            out[pid] = False
            if pid in cache:
                del cache[pid]
                dirty = True
    cache = {k: v for k, v in cache.items() if k in raw}
    if dirty:
        try:
            cache_file.parent.mkdir(parents=True, exist_ok=True)
            temp = cache_file.with_suffix(".tmp")
            temp.write_text(json.dumps(cache, sort_keys=True), encoding="utf-8")
            temp.replace(cache_file)
        except OSError:
            pass  # a cache that cannot be written only costs time
    return out


def validate_graph(raw):
    """Explicit graph verdict for every record: False when `graph.check_graph` reports an error on it, else True.
    Returns (verdicts, summary) or (None, None) when graph.py is not available."""
    try:
        from . import graph
    except ImportError:
        return None, None
    checked = graph.check_graph(raw)
    bad = {e["id"] for e in checked["errors"]}
    summary = {"errors": len(checked["errors"]), "warnings": len(checked["warnings"]),
               "dependencyCycles": len(checked["dependencyCycles"]), "recordsWithErrors": len(bad)}
    return {pid: pid not in bad for pid in raw}, summary


def validate_corpus(root, raw, sources, digest_fn, which=("graph", "evidence")):
    """(graph_ok, evidence_ok): the requested verdicts for every record; the others are empty (not validated)."""
    graph_ok, evidence_ok = {}, {}
    if "graph" in which:
        graph_ok = validate_graph(raw)[0] or {}
    if "evidence" in which:
        evidence_ok = validate_evidence(root, raw, sources, digest_fn)
    return graph_ok, evidence_ok


def _verdict(value):
    return "NOT_VALIDATED" if value is None else ("PASS" if value else "FAIL")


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
        undated = start_dates.without_start_date(p)
        base[pid] = {
            "id": pid, "digest": digest_fn(p), "undatedDigest": digest_fn(undated) if undated else None, "priority": level, "gatePriority": gate_priority(p),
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
    graph_ok, evidence_ok = dict(graph_ok or {}), dict(evidence_ok or {})
    for pid, rec in base.items():
        if rec["sourceDrift"]:
            evidence_ok[pid] = False  # a changed or missing source always fails the evidence, whatever was passed
    ready = results_mod.package_readiness(base, results, graph_ok, evidence_ok)
    by_pid = results_mod.index_by_proposition(results)
    for pid, rec in base.items():
        r = ready[pid]
        rec.update({"ready": r["ready"], "reasons": r["reasons"], "families": r["families"]})
        rec.update({"warnings": r["warnings"], "structural": _verdict(evidence_ok.get(pid)),
                    "graph": _verdict(graph_ok.get(pid)), "formalStatus": rec["status"],
                    "applicability": r["applicability"], "factoryReady": r["ready"], "gatePolicy": r["gatePolicy"],
                    "auditSelected": r["auditSelected"]})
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


def eligible_records(snap, scope="all", include_rejected=False, exclude_ids=()):
    """The queue's exact membership predicate, without grouping or deriving package IDs."""
    scope = normalise_scope(scope)
    tokens = set() if scope == "all" else set(scope.split(","))
    excluded = set(exclude_ids)
    return {pid: r for pid, r in snap["records"].items()
            if pid not in excluded and r["lifecycle"] == "ACTIVE" and not r["ready"]
            and (include_rejected or r["status"] != "REJECTED")
            and (not tokens or r["priority"] in tokens or any(x in tokens for x in r["regulatoryIds"]))}


def build_queue(snap, scope="all", size=20, max_size=25, protocol_version=protocol.PROTOCOL_VERSION, base=_KEEP,
                include_rejected=False, exclude_ids=()):
    """Deterministic packages. scope: 'all' or a comma list of priorities (P0..UNKNOWN) and regulatory IDs.

    Formally REJECTED records are left out unless include_rejected: re-examining a rejection is a separate decision."""
    if not 1 <= size <= max_size:
        raise ValueError("size must be between 1 and max_size")
    scope = normalise_scope(scope)
    records = snap["records"]
    chosen = eligible_records(snap, scope, include_rejected, exclude_ids)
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


def final_review_finding_targets(pid, digest, entries, improvements):
    """Explicit published mapping targets; legacy text matches are advisory only."""
    from . import finding_ledger
    indexed = {RESULTS + "/" + name: r for name, r in entries}
    targets = []
    for name, result in improvements:
        ref = RESULTS + "/" + name
        edit = next(i for i in result["items"] if i["propositionId"] == pid and i.get("outputSha256") == digest)
        if edit.get("changeKind") != "SUBSTANTIVE" or edit["disposition"] != "CORRECT" or edit.get("successorIds"):
            continue
        for origin_ref, origin in sorted(indexed.items()):
            if origin["phase"] == "IMPROVEMENT" or protocol._instant(origin["completedAt"]) >= protocol._instant(result["completedAt"]):
                continue
            for old in origin["items"]:
                if old["propositionId"] != pid or old["inputSha256"] != edit["inputSha256"]:
                    continue
                for f in old["findings"]:
                    if f["resolution"] != "OPEN" or f["severity"] not in protocol.BLOCKING:
                        continue
                    oid = "lf-" + sha([origin_ref, pid, f["id"]])
                    for g in edit["findings"]:
                        if (g["resolution"] not in ("RESOLVED", "BOUNDED") or not g.get("resolutionEvidence")
                                or not g.get("resolutionNote") or f["code"] != g["code"] or f["path"] != g["path"]
                                or g["severity"] not in protocol.BLOCKING
                                or f["severity"] == "CRITICAL" and g["severity"] != "CRITICAL"):
                            continue
                        mapping = {"observationId": oid, "originResultReference": origin_ref,
                                   "originResultSha256": sha(origin), "originFindingId": f["id"],
                                   "originFindingSha256": sha(f), "improvementFindingId": g["id"]}
                        explicit = mapping in edit.get("findingMappings", [])
                        if not explicit and (edit.get("findingMappings") or
                                finding_ledger.signature(pid, f) != finding_ledger.signature(pid, g)):
                            continue
                        targets.append({**mapping, "improvementResultReference": ref,
                                        "improvementResultSha256": sha(result),
                                        "originInputDigest": old["inputSha256"], "outputDigest": digest,
                                        "mappingBasis": "EXPLICIT_IMPROVEMENT_MAPPING" if explicit else "LEGACY_MATCH_CANDIDATE",
                                        "originFinding": f, "improvementFinding": g})
    return sorted(targets, key=lambda x: (x["observationId"], x["improvementResultReference"], x["improvementFindingId"]))


def final_review_work(snap, wanted, session, occupied=()):
    """Discovery only: a changed, published digest without a subsequent independent final review.
    A recorded non-PASS is an observation, not acceptance; it belongs to existing remediation routing.
    One stable package per revision prevents unrelated records from changing its identity.
    """
    if snap.get("resultErrors"):
        raise ValueError("invalid published result files")
    indexed = collections.defaultdict(list)
    for name, result in snap["results"]:
        for pid in {i["propositionId"] for i in result["items"]} | {
                s for i in result["items"] for s in i.get("successorIds", [])}:
            indexed[pid].append((name, result))
    packages, rows = [], []
    for pid in sorted(wanted, key=lambda i: (ORDER.index(snap["records"][i]["priority"]), i)):
        record = snap["records"][pid]
        digest = record["digest"]
        entries = indexed.get(pid, [])
        improvements = [(name, r) for name, r in entries if r["phase"] == "IMPROVEMENT"
                        and any(i["propositionId"] == pid and i.get("outputSha256") == digest
                                and i["inputSha256"] != digest for i in r["items"])]
        if not improvements or record["lifecycle"] != "ACTIVE":
            continue
        latest = max(protocol._instant(r["completedAt"]) for _, r in improvements)
        writers = protocol.writers([r for _, r in entries], pid, digest)
        observations = [name for name, r in entries if r["phase"] == "FINAL_REVIEW"
                        and r["actor"]["sessionId"] not in writers
                        and protocol._instant(r["completedAt"]) >= latest
                        and any(i["propositionId"] == pid and i["inputSha256"] == digest for i in r["items"])]
        targets = [{"resultReference": RESULTS + "/" + name, "resultSha256": sha(r)}
                   for name, r in sorted(improvements, key=lambda pair: pair[0])]
        resolution_targets = final_review_finding_targets(pid, digest, entries, improvements)
        reasons = []
        if observations:
            reasons.append("FINAL_REVIEW_OBSERVED")
        if session in writers:
            reasons.append("SELF_REVIEW")
        if pid in occupied:
            reasons.append("LIVE_OR_BLOCKED_CLAIM")
        if record["structural"] != "PASS" or record["graph"] != "PASS" or record["sourceDrift"]:
            reasons.append("EVIDENCE_GRAPH_OR_SOURCE_CHECK_FAILED")
        row = {"id": pid, "digest": digest, "priority": record["priority"], "formalStatus": record["status"],
               "improvements": targets, "finalReviewResults": sorted(observations), "reasons": reasons,
               "factoryReady": record["ready"], "findingResolutionTargets": resolution_targets}
        rows.append(row)
        if reasons:
            continue
        scope = "final-review:" + sha([targets, resolution_targets] if resolution_targets else targets)
        version = protocol.CURRENT_PROTOCOL_VERSION
        packages.append({"packageId": package_id(scope, [(pid, digest)], version), "scope": scope,
                         "protocolVersion": version, "priority": record["priority"], "size": 1,
                         "members": [{"id": pid, "digest": digest}], "improvements": targets,
                         "findingResolutionTargets": resolution_targets})
    return {"baseCommit": snap["baseCommit"], "packages": packages, "items": rows}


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
