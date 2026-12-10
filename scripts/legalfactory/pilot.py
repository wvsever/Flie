"""LR4-A: deterministic stratified pilot selection and reviewer packets (implementation-plan.md, "Pilot selection").

Selection is reproducible from the seed, the proposition files and the source registry. Within each stratum the
order is sha256(seed + ID). Known cases named by the plan are taken first, then one record for each feature the
stratum would otherwise lack, then hash order. Every selected ID records why it was selected."""
import collections
import hashlib
import json
import pathlib

from legalfactory.priority import priority_of

SEED = "flie-lr4-pilot-2026-12-10"
STRATA = [
    ("attendance-declaration", "Attendance and declaration of works", 25,
     {"REG-2c4bad74-a7af-4510-89b3-81d0c6065a48", "REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"}),
    ("withholding", "RSZ/RSVZ/fiscal withholding", 25, {"REG-d2071c64-671b-403c-ba2f-cf46b0781181"}),
    ("employment", "Employment, PC 124 and working time", 20, {"REG-f8914123-76ae-408a-ad42-755998d8c635"}),
    ("safety-liability", "Construction safety and liability", 15,
     {"REG-1f24a830-60a9-4314-9290-4bfaa728e3d2", "REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740",
      "REG-600e2dda-9c52-4d23-9743-554e20fddcca", "REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"}),
    ("environment", "Environment, waste and inspections", 15,
     {"REG-21d350fa-36ce-433c-9ee8-9e67afa27362", "REG-1cc2f949-a294-424f-92f2-1da01744e317",
      "REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a", "REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c",
      "REG-a72cab9c-7b96-411c-93f5-a0770ae45bca"}),
]
# The plan names these cases without IDs; these are the closest records on main at selection time.
KNOWN = {
    "lk-7b78e4c8-993a-43ce-ab81-306a5f8158ea": "known case: historical declaration-of-works threshold (EUR 25,000, first publication)",
    "lk-c64ce158-f637-4f6e-b2b1-ab5153bdd601": "known case: RSVZ withholding start ambiguity (statutory latest date)",
    "lk-2927c93f-04ea-4a12-93be-570ac89d159b": "known case: RSVZ withholding start ambiguity (guidance date)",
    "lk-470a2ac8-80f7-47d5-8d50-a412f135d245": "known case: waste transport actor distinction",
    "lk-6fdadc6a-677f-4814-8051-e6d010cd6126": "known case: tank inspection compound proposition",
}
GUIDANCE = {"INSTRUCTION", "SECONDARY", "FORM", "PARLIAMENTARY"}
FEATURES = ["guidance", "versionEnded", "versionFuture", "undated", "datedInForce", "withSecondOpinion",
            "withoutSecondOpinion", "proposed", "compound", "duplicateCandidate", "multiSource"]


def order_key(pid, seed=SEED):
    return hashlib.sha256(f"{seed}:{pid}".encode()).hexdigest()


def status_of(p):
    return (p.get("review") or {}).get("decision", "PROPOSED")


def features(p, authority, dup_keys):
    starts = [e.get("versionStart") for e in p["evidence"] if e.get("versionStart")]
    ends = [e.get("versionEnd") for e in p["evidence"] if e.get("versionEnd")]
    start, end = (max(starts) if starts else ""), (min(ends) if ends else "")
    auths = {authority.get(e["sourceId"], "UNKNOWN") for e in p["evidence"]}
    passages = {e["passageId"] for e in p["evidence"]}
    f = {
        "guidance": bool(auths & GUIDANCE),
        "versionEnded": bool(end),
        "versionFuture": bool(start and start > "2026-12-10"),
        "undated": not start and not end,
        "datedInForce": bool(start) and not end and start <= "2026-12-10",
        "withSecondOpinion": bool(p.get("secondOpinions")),
        "withoutSecondOpinion": not p.get("secondOpinions"),
        "proposed": status_of(p) == "PROPOSED",
        "compound": len(p["evidence"]) >= 8 or len(passages) >= 3,
        "duplicateCandidate": dup_keys[dup_key(p)] > 1,
        "multiSource": len({e["sourceId"] for e in p["evidence"]}) >= 2,
    }
    return f, sorted(auths)


def dup_key(p):
    return (p["kind"], tuple(sorted({e["passageId"] for e in p["evidence"]})))


def stratum_of(p):
    for key, _, _, regs in STRATA:
        if regs & set(p["regulatoryIds"]):
            return key
    return None


def select(props, authority, seed=SEED):
    """props: {id: proposition}. Returns the manifest entries (unsorted by stratum order) and per-stratum stats."""
    dup = collections.Counter(dup_key(p) for p in props.values())
    pools = collections.defaultdict(list)
    for pid, p in props.items():
        s = stratum_of(p)
        if s and (status_of(p) != "REJECTED" or pid in KNOWN):
            pools[s].append(pid)
    chosen, stats = [], {}
    for key, label, quota, _ in STRATA:
        pool = sorted(pools[key], key=lambda i: order_key(i, seed))
        feats = {i: features(props[i], authority, dup)[0] for i in pool}
        picked = [(i, KNOWN[i]) for i in pool if i in KNOWN]
        for feat in FEATURES:
            if len(picked) >= quota:
                break
            if not any(feats[i][feat] for i, _ in picked):
                hit = next((i for i in pool if feats[i][feat] and i not in dict(picked)), None)
                if hit:
                    picked.append((hit, f"feature slot: {feat}"))
        for i in pool:
            if len(picked) >= quota:
                break
            if i not in dict(picked):
                picked.append((i, "hash order"))
        stats[key] = {"label": label, "quota": quota, "pool": len(pool), "selected": len(picked),
                      "shortfall": max(0, quota - len(picked))}
        for i, why in picked:
            f, auths = features(props[i], authority, dup)
            level, rationale, derived = priority_of(props[i])
            chosen.append({"id": i, "stratum": key, "reason": why, "status": status_of(props[i]),
                           "priority": level, "priorityDerived": derived, "kind": props[i]["kind"],
                           "authorities": auths, "features": sorted(k for k, v in f.items() if v),
                           "orderKey": order_key(i, seed)})
    return chosen, stats


def load(root):
    root = pathlib.Path(root)
    props = {}
    for path in sorted((root / "docs/legal-knowledge/propositions").glob("*.json")):
        p = json.loads(path.read_bytes())
        props[p["id"]] = p
    authority = {}
    with (root / "docs/legal-knowledge/generated/sources.jsonl").open(encoding="utf-8") as f:
        for line in f:
            if line.strip():
                r = json.loads(line)
                authority[r["id"]] = r.get("authority", "UNKNOWN")
    return props, authority


def package_id(scope, members, protocol_version="1.0.0"):
    """lp- + 24 hex of sha256 over canonical JSON of protocol version, scope and sorted (ID, digest) pairs."""
    body = {"members": sorted([m[0], m[1]] for m in members), "protocolVersion": protocol_version, "scope": scope}
    raw = json.dumps(body, ensure_ascii=False, sort_keys=True, separators=(",", ":")).encode()
    return "lp-" + hashlib.sha256(raw).hexdigest()[:24]


def packages(manifest, props, size=13):
    """Split each stratum into packages of at most `size`, grouped by primary source then ID."""
    out = []
    for key, label, _, _ in STRATA:
        rows = [c for c in manifest["propositions"] if c["stratum"] == key]
        rows.sort(key=lambda c: (sorted(e["sourceId"] for e in props[c["id"]]["evidence"])[0], c["id"]))
        chunks = max(1, -(-len(rows) // size))
        per = -(-len(rows) // chunks)
        for n in range(chunks):
            part = rows[n * per:(n + 1) * per]
            members = [(c["id"], c["sha256"]) for c in part]
            p0 = any(c["priority"] == "P0" for c in part)
            out.append({"packageId": package_id(f"pilot-LR4:{key}", members), "stratum": key, "label": label,
                        "requiresBothFamilies": p0,
                        "members": [{"id": c["id"], "sha256": c["sha256"], "priority": c["priority"]} for c in part]})
    return out
