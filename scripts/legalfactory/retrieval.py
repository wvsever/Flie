"""LR7-E compact retrieval index and query filters for agents (quality-dimensions.md, "Agent retrieval and metrics").

The index is one compact JSON object per proposition, built deterministically from the corpus, the review results,
the assessments and the projection (quality.py). It holds pointers to the original JSON and evidence, never source
text. Queries filter by domain, retrieval mode, actor, authority, jurisdiction, as-of date, priority, register,
source, dimension values and free text, and navigate relationships on demand. The retrieval mode is recomputed for
the query's as-of date. Search rank never implies applicability; no mode is a compliance certification or permission
to create an executable rule (ADR 0025). The index is generated on demand into .cache (not committed); it is keyed by
a fingerprint of everything it reads. No clock (as-of dates are explicit), no network, no model calls."""
import datetime
import hashlib
import json
import pathlib
import re
import sys

from . import quality

INDEX_VERSION = "1.0.0"
CACHE = ".cache/legal-quality/retrieval-index.jsonl"
PROP_DIR = "docs/legal-knowledge/propositions"
TEXT = 160


def _short(text, n=TEXT):
    text = " ".join(str(text or "").split())
    return text if len(text) <= n else text[:n].rsplit(" ", 1)[0] + "…"


def _validity(p):
    lv = p.get("legalValidity") or {}
    out = {}
    for key in ("entryIntoForce", "applicationFrom", "applicationUntil", "repeal"):
        d = lv.get(key) or {}
        if d.get("status") == "KNOWN" and d.get("evidenceIds"):
            out[key] = {"status": "KNOWN", "value": d["value"], "evidenceIds": d["evidenceIds"]}
        elif d.get("status"):
            out[key] = {"status": d["status"]}
    if lv.get("verifiedOn"):
        out["verifiedOn"] = lv["verifiedOn"]
    return out


def row(rec, p, q):
    """One compact index row. q: projection of the record (quality.project)."""
    return {
        "id": rec["id"], "digest": rec["digest"], "kind": p.get("kind"), "title": _short(p.get("title"), 200),
        "actor": _short((p.get("actor") or {}).get("text"), 120), "action": _short((p.get("action") or {}).get("text"), 120),
        "jurisdiction": p.get("jurisdiction"), "authorityType": p.get("authorityType", "UNKNOWN"),
        "authorities": rec["authorities"], "priority": rec["gatePriority"], "regulatoryIds": rec["regulatoryIds"],
        "status": rec["status"], "lifecycle": rec["lifecycle"], "successorIds": rec["successorIds"],
        "ready": rec["ready"], "readinessReasons": [_short(x, 100) for x in rec["reasons"][:2]], "structural": rec["structural"],
        "graph": rec["graph"], "legalValidity": _validity(p),
        # absent dimension = UNKNOWN (UNVERIFIED for correctness); absent domain = UNKNOWN
        "dimensions": {k: v["value"] for k, v in q["dimensions"].items()
                       if k != "legalForce" and v["value"] != quality.UNKNOWN_OF.get(k, "UNKNOWN")},
        "productRelevance": {k: v["value"] for k, v in q["productRelevance"].items() if v["value"] != "UNKNOWN"},
        "reviewStatus": q["reviewStatus"], "rejection": q["rejection"], "conflicts": bool(q["conflicts"]),
        "openMaterialFindings": q["openMaterialFindings"], "assessmentMaterialFindings": q["assessmentMaterialFindings"],
        "assessments": q["assessments"], "remediation": q["remediation"],
        "relationships": rec["relationships"],
        "evidence": sorted({f"{e['sourceId']}#{e.get('passageId', '')}" for e in p.get("evidence", [])}),
    }


def build(ctx):
    """Rows for every proposition, sorted by ID, from qualitycli.context()."""
    snap, proj = ctx["snap"], ctx["projection"]
    return [row(snap["records"][pid], snap["raw"][pid], proj[pid]) for pid in sorted(snap["records"])]


def file_of(pid):
    return f"{PROP_DIR}/{pid}.json"


def dims_of(r):
    return {k: r["dimensions"].get(k, quality.UNKNOWN_OF.get(k, "UNKNOWN")) for k in quality.DIMENSIONS if k != "legalForce"}


def dumps(rows):
    return "".join(json.dumps(r, ensure_ascii=False, sort_keys=True, separators=(",", ":")) + "\n" for r in rows).encode()


def fingerprint(root):
    """Hash of every input file the index reads (propositions, results, assessments, sources, policy, code)."""
    root = pathlib.Path(root)
    h = hashlib.sha256(INDEX_VERSION.encode())
    globs = [f"{PROP_DIR}/lk-*.json", "docs/legal-knowledge/review/results/*.json",
             f"{quality.ASSESSMENTS}/*.json", "docs/legal-knowledge/review/policy/*.json",
             "docs/legal-knowledge/generated/sources.jsonl", quality.DOMAINS_FILE, "scripts/legalfactory/*.py",
             "scripts/legal-review.py", "scripts/legal-index.py", "docs/regulations-details.md"]
    for pattern in globs:
        for path in sorted(root.glob(pattern)):
            h.update(str(path.relative_to(root)).encode())
            h.update(hashlib.sha256(path.read_bytes()).digest())
    return h.hexdigest()


def load_or_build(root, rebuild=False, snap=None):
    """Rows from the cached index when its fingerprint matches, else rebuilt (about a minute) and cached."""
    root = pathlib.Path(root)
    path = root / CACHE
    fp = fingerprint(root)
    if path.is_file() and not rebuild:
        lines = path.read_bytes().splitlines()
        if lines and json.loads(lines[0]).get("fingerprint") == fp:
            return [json.loads(x) for x in lines[1:]]
    from . import qualitycli
    rows = build(qualitycli.context(root, "2000-01-01", snap=snap() if snap else None))  # as-of only affects legalForce, recomputed per query
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_bytes(json.dumps({"indexVersion": INDEX_VERSION, "fingerprint": fp}).encode() + b"\n" + dumps(rows))
    return rows


def mode_at(r, as_of, domain="construction"):
    """Retrieval mode and reasons of an index row at `as_of` for `domain`."""
    force, why = quality.legal_force({"lifecycle": {"state": r["lifecycle"]}, "legalValidity": r["legalValidity"]}, as_of)
    q = {"dimensions": {**{k: {"value": v} for k, v in dims_of(r).items()}, "legalForce": {"value": force}},
         "productRelevance": {k: {"value": v} for k, v in r["productRelevance"].items()},
         "reviewStatus": r["reviewStatus"], "rejection": r["rejection"], "conflicts": [1] if r["conflicts"] else [],
         "openMaterialFindings": r["openMaterialFindings"], "assessmentMaterialFindings": r["assessmentMaterialFindings"]}
    rec = {"lifecycle": r["lifecycle"], "status": r["status"], "ready": r["ready"], "reasons": r["readinessReasons"],
           "successorIds": r["successorIds"]}
    mode, reasons = quality.retrieval_mode(rec, q, as_of, domain)
    return mode, reasons, force


def query(rows, as_of, domain="construction", modes=("ACTIONABLE", "CONTEXTUAL", "HISTORICAL"), text=None, actor=None,
          authority=None, jurisdiction=None, priorities=None, registers=None, source=None, where=None, ids=None,
          limit=50, force_unknown=False):
    """Filtered rows with their mode at as_of. `where`: {dimension: value}. Restricted and excluded records are only
    returned when their mode is asked for explicitly; they never support an affirmative answer."""
    terms = [t for t in re.split(r"\W+", (text or "").lower()) if t]
    out = []
    for r in rows:
        if ids and r["id"] not in ids:
            continue
        if priorities and r["priority"] not in priorities:
            continue
        if registers and not set(registers) & set(r["regulatoryIds"]):
            continue
        if authority and r["authorityType"] != authority and authority not in r["authorities"]:
            continue
        if jurisdiction and jurisdiction.lower() not in json.dumps(r["jurisdiction"]).lower():
            continue
        if actor and actor.lower() not in r["actor"].lower():
            continue
        if source and not any(e.split("#")[0] == source for e in r["evidence"]):
            continue
        if where and any((dims_of(r).get(k) or r["productRelevance"].get(k, "UNKNOWN")) != v for k, v in where.items()):
            continue
        hay = f"{r['title']} {r['actor']} {r['action']}".lower()
        if terms and not all(t in hay for t in terms):
            continue
        mode, reasons, force = mode_at(r, as_of, domain)
        force_only = mode == "RESTRICTED" and len(reasons) == 1 and reasons[0].startswith("legal force")
        if mode not in modes and not (force_unknown and force_only):
            continue
        out.append(dict(r, mode=mode, modeReasons=reasons, legalForce=force, asOf=as_of, domain=domain,
                        file=file_of(r["id"])))
    out.sort(key=lambda r: (("P0", "P1", "P2", "P3", "UNKNOWN").index(r["priority"]), r["title"].lower(), r["id"]))
    return out[:limit] if limit else out


def neighbours(rows, pid):
    """Outgoing and incoming relationships and successors of one record, with each neighbour's title and status."""
    by = {r["id"]: r for r in rows}
    if pid not in by:
        return None
    me = by[pid]

    def brief(i):
        r = by.get(i)
        return {"id": i, "title": r["title"], "status": r["status"], "lifecycle": r["lifecycle"]} if r else {"id": i, "missing": True}

    incoming = [{"type": e["type"], "from": brief(r["id"])} for r in rows for e in r["relationships"] if e["target"] == pid]
    return {"id": pid, "file": file_of(pid),
            "evidence": [dict(zip(("sourceId", "passageId"), e.split("#", 1))) for e in me["evidence"]],
            "outgoing": [{"type": e["type"], "to": brief(e["target"])} for e in me["relationships"]],
            "incoming": incoming, "successors": [brief(s) for s in me["successorIds"]],
            "predecessors": [brief(r["id"]) for r in rows if pid in r["successorIds"]]}


def compact(r):
    """What an agent needs first; follow `file`, `evidence` and `navigate` for more."""
    keys = ("id", "title", "actor", "priority", "status", "lifecycle", "mode", "modeReasons", "legalForce",
            "productRelevance", "dimensions", "reviewStatus", "rejection", "regulatoryIds", "file")
    out = {k: r[k] for k in keys if k in r}
    out["productRelevance"] = r["productRelevance"] or "UNKNOWN"
    return out


def cmd_index(root, args):
    rows = load_or_build(root, rebuild=True)
    print(f"indexed {len(rows)} propositions into {CACHE}")
    return 0


def cmd_retrieve(root, args):
    rows = load_or_build(root)
    if args.navigate:
        n = neighbours(rows, args.navigate)
        if n is None:
            sys.exit(f"unknown proposition {args.navigate}")
        print(json.dumps(n, ensure_ascii=False, indent=1))
        return 0
    modes = tuple(args.mode) if args.mode else ("ACTIONABLE", "CONTEXTUAL", "HISTORICAL")
    where = dict(w.split("=", 1) for w in args.where or [])
    found = query(rows, args.as_of or datetime.date.today().isoformat(), args.domain, modes, args.text, args.actor,
                  args.authority, args.jurisdiction, args.priority, args.register, args.source, where, args.id,
                  args.limit, args.include_force_unknown)
    for r in found:
        print(json.dumps(r if args.full else compact(r), ensure_ascii=False, sort_keys=True))
    print(f"{len(found)} result(s); modes {list(modes)}; domain {args.domain}. Research only: no mode certifies "
          f"compliance; restricted records never support an affirmative answer.", file=sys.stderr)
    return 0


def register(add, bind):
    s = add("retrieval-index", bind(cmd_index), help="rebuild the LR7 retrieval index cache")
    s = add("retrieve", bind(cmd_retrieve), help="query propositions by domain, mode, actor, date, authority, quality")
    s.add_argument("--domain", default="construction")
    s.add_argument("--mode", nargs="+", choices=quality.RETRIEVAL_MODES,
                   help="default ACTIONABLE CONTEXTUAL HISTORICAL; RESTRICTED and EXCLUDED only when asked")
    s.add_argument("--as-of", help="query date (default today)")
    s.add_argument("--text", help="all words must occur in title, actor or action")
    s.add_argument("--actor")
    s.add_argument("--authority", help="authority type (LEGISLATION, GUIDANCE, ...) of the record or its sources")
    s.add_argument("--jurisdiction")
    s.add_argument("--priority", nargs="+")
    s.add_argument("--register", nargs="+")
    s.add_argument("--source", help="source ID cited as evidence")
    s.add_argument("--where", nargs="+", metavar="DIMENSION=VALUE", help="for example correctness=CORRECT construction=DIRECT")
    s.add_argument("--id", nargs="+")
    s.add_argument("--navigate", metavar="ID", help="relationships, successors and evidence pointers of one record")
    s.add_argument("--limit", type=int, default=50)
    s.add_argument("--full", action="store_true", help="print full index rows")
    s.add_argument("--include-force-unknown", action="store_true",
                   help="also list factory-ready records restricted only because legal force is not verified (labelled)")
