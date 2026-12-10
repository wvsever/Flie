"""Deterministic, read-only quality report of the review factory (orchestration.md, "Results and coverage").

Pure functions over a queue snapshot and validated results. Graph and duplicate figures are passed in; None means
unknown. No timestamps except an explicit as_of."""
import collections
import json

from .priority import ORDER
from .protocol import BLOCKING, REVIEWER_FAMILIES

STATUSES = ("PROPOSED", "RESEARCH_REVIEWED", "REJECTED")
SPLIT_STATES = {"SPLIT", "MERGED", "SUPERSEDED"}


def _per_record(snap, results):
    """Own statistics per proposition from its results; coverage is resolved separately (split accounting)."""
    records = snap["records"]
    by_pid = collections.defaultdict(list)
    for r in results:
        for item in r["items"]:
            by_pid[item["propositionId"]].append((r, item))
    blocked = collections.defaultdict(list)
    for r in results:
        for b in r["blocked"]:
            blocked[b["propositionId"]].append((r, b))
    stats = {}
    for pid, rec in records.items():
        s = {"severity": collections.Counter(), "code": collections.Counter(), "rootCause": collections.Counter(),
             "resolution": collections.Counter(), "outcome": collections.Counter()}
        digest = rec["digest"]
        conflict = open_material = False
        for r, item in by_pid.get(pid, []):
            for f in item["findings"]:
                s["severity"][f["severity"]] += 1
                s["code"][f["code"]] += 1
                s["resolution"][f["resolution"]] += 1
                if "rootCause" in f:
                    s["rootCause"][f["rootCause"]] += 1
                if item["inputSha256"] == digest and f["severity"] in BLOCKING and f["resolution"] == "OPEN":
                    open_material = True
            for p in item["passages"]:
                s["outcome"][p["outcome"]] += 1
            if item["inputSha256"] == digest and item["disposition"] in {"CONFLICT", "NEEDS_HUMAN"}:
                conflict = True
        s["blocked"] = any(b.get("inputSha256", digest) == digest for _, b in blocked.get(pid, []))
        s["conflict"], s["openMaterial"] = conflict, open_material
        s["covered_own"] = bool(rec["families"])
        s["dual"] = rec.get("gatePriority", rec["priority"]) == "P0" and set(REVIEWER_FAMILIES) <= set(rec["families"])
        s["legacy"] = sum(1 for o in rec["secondOpinions"] if not o["digest"])
        s["recheck"] = rec["stale"] or bool(rec["sourceDrift"])
        stats[pid] = s
    return stats


def _coverage(records, stats):
    """Split accounting: an original is covered only if it and all its successors are (cycles count as not covered)."""
    memo = {}

    def covered(pid, seen=()):
        if pid in memo:
            return memo[pid]
        rec = records.get(pid)
        if rec is None or pid in seen:
            return False
        ok = stats[pid]["covered_own"]
        if rec["lifecycle"] in SPLIT_STATES:
            ok = ok and bool(rec["successorIds"]) and all(covered(s, seen + (pid,)) for s in rec["successorIds"])
        memo[pid] = ok
        return ok

    return {pid: covered(pid) for pid in sorted(records)}


def _sum(counters):
    total = collections.Counter()
    for c in counters:
        total.update(c)
    return {k: total[k] for k in sorted(total)}


def _group(ids, records, stats, cover):
    recs = [records[i] for i in ids]
    st = [stats[i] for i in ids]
    out = {"total": len(ids)}
    for status in STATUSES:
        out[status] = sum(1 for r in recs if r["status"] == status)
    out["factoryReady"] = sum(1 for r in recs if r["ready"])
    out["finalDigestReviewed"] = sum(1 for i in ids if cover[i])
    out["p0DualFamilyAgreement"] = sum(1 for s in st if s["dual"])
    out["legacySecondOpinions"] = sum(s["legacy"] for s in st)
    out["legacySecondOpinionIds"] = sum(1 for s in st if s["legacy"])
    out["stale"] = sum(1 for r in recs if r["stale"])
    out["blocked"] = sum(1 for s in st if s["blocked"])
    out["unresolvedConflicts"] = sum(1 for s in st if s["conflict"])
    out["openMaterialFindings"] = sum(1 for s in st if s["openMaterial"])
    out["recheckQueue"] = sum(1 for s in st if s["recheck"])
    out["findingsBySeverity"] = _sum(s["severity"] for s in st)
    out["findingsByCode"] = _sum(s["code"] for s in st)
    out["findingsByRootCause"] = _sum(s["rootCause"] for s in st)
    out["findingsByResolution"] = _sum(s["resolution"] for s in st)
    out["passageDispositions"] = _sum(s["outcome"] for s in st)
    return out


def _effort(results):
    having = [r["effort"] for r in results if r.get("effort")]
    out = {"resultsWithEffort": len(having), "results": len(results)}
    for key in ("wallSeconds", "tokens", "toolCalls"):
        values = [e[key] for e in having if key in e]
        out[key] = sum(values) if values else "unknown"
    return out


def build_metrics(snap, results, graph=None, duplicates=None, as_of=None):
    """graph: {errors, warnings, ...} counts or None (unknown). duplicates: int or None (unknown)."""
    records = snap["records"]
    stats = _per_record(snap, results)
    cover = _coverage(records, stats)
    ids = sorted(records)
    known = set(records)
    groups = {"priority": collections.defaultdict(list), "topic": collections.defaultdict(list),
              "authority": collections.defaultdict(list), "lifecycle": collections.defaultdict(list)}
    for pid in ids:
        r = records[pid]
        groups["priority"][r["priority"]].append(pid)
        groups["lifecycle"][r["lifecycle"]].append(pid)
        for t in r["regulatoryIds"] or ["(none)"]:
            groups["topic"][t].append(pid)
        for a in r["authorities"] or ["UNKNOWN"]:
            groups["authority"][a].append(pid)
    order = {"priority": list(ORDER)}
    report = {
        "metricsVersion": "1.0.0", "asOf": as_of,
        "note": "topic and authority groups overlap: a proposition counts in every group it belongs to",
        "overall": _group(ids, records, stats, cover),
        "results": {"valid": len(results), "invalid": len(snap["resultErrors"]),
                    "forUnknownPropositions": len({i["propositionId"] for r in results for i in r["items"]} - known)},
        "graph": "unknown" if graph is None else graph,
        "duplicateCandidates": "unknown" if duplicates is None else duplicates,
        "effort": _effort(results),
        "splitAccounting": _split(records, cover),
    }
    for dim, buckets in groups.items():
        keys = sorted(buckets, key=lambda k: (order.get(dim, []).index(k) if k in order.get(dim, []) else 0, k))
        report["by" + dim.capitalize()] = {k: _group(sorted(buckets[k]), records, stats, cover) for k in keys}
    return report


def _split(records, cover):
    originals = [p for p, r in sorted(records.items()) if r["lifecycle"] in SPLIT_STATES]
    return {"originals": len(originals), "fullyAccounted": sum(1 for p in originals if cover[p]),
            "withoutSuccessors": sum(1 for p in originals if not records[p]["successorIds"])}


def dumps(report):
    return (json.dumps(report, ensure_ascii=False, sort_keys=True, indent=1) + "\n").encode()


COLUMNS = (("total", "Total"), ("PROPOSED", "Proposed"), ("RESEARCH_REVIEWED", "Reviewed"), ("REJECTED", "Rejected"),
           ("factoryReady", "Ready"), ("finalDigestReviewed", "Final-digest reviewed"),
           ("p0DualFamilyAgreement", "P0 dual"), ("legacySecondOpinionIds", "Legacy opinions"), ("stale", "Stale"),
           ("blocked", "Blocked"), ("unresolvedConflicts", "Conflicts"), ("recheckQueue", "Recheck"))


def _table(title, groups):
    lines = [f"## {title}", "", "| Group | " + " | ".join(h for _, h in COLUMNS) + " |",
             "|---|" + "---:|" * len(COLUMNS)]
    for name, g in groups.items():
        lines.append(f"| {name} | " + " | ".join(str(g[k]) for k, _ in COLUMNS) + " |")
    return lines + [""]


def _counts(title, mapping):
    lines = [f"## {title}", ""]
    lines += [f"- {k}: {v}" for k, v in mapping.items()] or ["- none recorded"]
    return lines + [""]


def markdown(report):
    o = report["overall"]
    lines = ["# Legal review factory metrics", ""]
    lines.append(f"As of: {report['asOf'] or 'not given'}. {report['note']}.")
    lines += ["", f"Result files: {report['results']['valid']} valid, {report['results']['invalid']} invalid. "
              f"Graph integrity: {_plain(report['graph'])}. Duplicate candidates: {report['duplicateCandidates']}. "
              f"Effort: {_plain(report['effort'])}. Split originals: {_plain(report['splitAccounting'])}.", ""]
    lines += _table("Overall", {"all": o})
    for key, title in (("byPriority", "By priority"), ("byAuthority", "By authority"),
                       ("byLifecycle", "By lifecycle"), ("byTopic", "By regulatory ID (topic)")):
        lines += _table(title, report[key])
    lines += _counts("Findings by severity", o["findingsBySeverity"]) + _counts("Findings by code", o["findingsByCode"])
    lines += _counts("Findings by root cause", o["findingsByRootCause"])
    lines += _counts("Findings by resolution", o["findingsByResolution"])
    lines += _counts("Passage dispositions", o["passageDispositions"])
    return "\n".join(lines) + "\n"


def _plain(value):
    if isinstance(value, dict):
        return ", ".join(f"{k} {v}" for k, v in sorted(value.items()))
    return str(value)
