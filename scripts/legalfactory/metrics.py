"""Deterministic, read-only quality report of the review factory (orchestration.md, "Results and coverage").

Pure functions over a queue snapshot and validated results. Graph and duplicate figures are passed in; None means
unknown. No timestamps except an explicit as_of."""
import collections
import json

from . import runs as runs_mod
from .priority import ORDER
from .protocol import BLOCKING, REVIEWER_FAMILIES

STATUSES = ("PROPOSED", "RESEARCH_REVIEWED", "REJECTED")
SPLIT_STATES = {"SPLIT", "MERGED", "SUPERSEDED"}
IMPROVEMENT_DISPOSITIONS = ("CORRECT", "SPLIT", "MERGE", "SUPERSEDE")
# Readiness fields that other parts of the factory add to a record; absent means unknown, never zero.
OPTIONAL_READINESS = ("structural", "graph", "applicability", "gatePolicy")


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
             "resolution": collections.Counter(), "outcome": collections.Counter(),
             "material": collections.Counter(), "improvement": collections.Counter()}
        digest = rec["digest"]
        conflict = open_material = False
        opinions = collections.defaultdict(dict)  # input digest -> {session: disposition}, read-only reviewers
        for r, item in by_pid.get(pid, []):
            if r["actor"]["role"] == "REVIEWER":
                opinions[item["inputSha256"]][r["actor"]["sessionId"]] = item["disposition"]
            elif item["disposition"] in IMPROVEMENT_DISPOSITIONS:
                s["improvement"][item["disposition"]] += 1
            for f in item["findings"]:
                if f["severity"] in BLOCKING:
                    s["material"][f["resolution"]] += 1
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
        comparable = [d for d in opinions.values() if len(d) >= 2]
        s["comparable"] = len(comparable)
        s["agree"] = sum(1 for d in comparable if len(set(d.values())) == 1)
        s["blocked"] = any(b.get("inputSha256", digest) == digest for _, b in blocked.get(pid, []))
        s["materialAny"] = sum(s["material"].values())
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
    out["pending"] = sum(1 for i in ids if records[i]["lifecycle"] == "ACTIVE" and not records[i]["ready"]
                         and not stats[i]["blocked"])
    material = _sum(s["material"] for s in st)
    out["materialDefects"] = {"detected": sum(material.values()), "resolved": material.get("RESOLVED", 0),
                              "open": material.get("OPEN", 0), "bounded": material.get("BOUNDED", 0),
                              "dismissed": material.get("DISMISSED", 0)}
    comparable = sum(s["comparable"] for s in st)
    out["reviewerAgreement"] = {"comparable": comparable, "agree": sum(s["agree"] for s in st),
                                "disagree": comparable - sum(s["agree"] for s in st)}
    out["improvements"] = _sum(s["improvement"] for s in st)
    out["audits"] = _audits(recs, st)
    return out


def _audits(recs, st):
    """Audit outcomes from the `auditSelected` readiness field; unknown when no record carries it."""
    if not any("auditSelected" in r for r in recs):
        return "unknown"
    audited = [s for r, s in zip(recs, st) if r.get("auditSelected") is True]
    return {"audited": len(audited), "withMaterialFindings": sum(1 for s in audited if s["materialAny"])}


def _readiness_fields(records):
    """Counts of optional readiness fields per value; "unknown" for a field no record carries."""
    out = {}
    for name in OPTIONAL_READINESS:
        if not any(name in r for r in records.values()):
            out[name] = "unknown"
            continue
        counts = collections.Counter("unknown" if name not in r else "none" if r[name] is None
                                     else r[name] if isinstance(r[name], str) else json.dumps(r[name], sort_keys=True)
                                     for r in records.values())
        out[name] = {k: counts[k] for k in sorted(counts)}
    return out


def _cost(runs, results, records):
    """Cost from the orchestration run log. Missing inputs read "unknown"; nothing is estimated.

    Per-million figures use only the packages named in the run log: propositions assigned to those packages that are
    factory-ready now, and material findings those packages' results raised, divided by the tokens the log recorded."""
    summary = runs_mod.summarize(runs)
    if summary == "unknown":
        return {"runLog": "unknown", "throughput": "unknown", "readyPerMillionTokens": "unknown",
                "materialDefectsPerMillionTokens": "unknown"}
    logged = {r["packageId"] for r in runs}
    assigned = {pid for res in results if res["packageId"] in logged for pid in res["assigned"]}
    ready = sum(1 for pid in assigned if pid in records and records[pid]["ready"])
    defects = sum(1 for res in results if res["packageId"] in logged for i in res["items"] for f in i["findings"]
                  if f["severity"] in BLOCKING)
    overall = summary["overall"]
    tokens = overall["totalTokens"] if summary["allRunsHaveTotalTokens"] else "unknown"
    wall = overall["wallSeconds"] if overall["durationMsRecorded"] == overall["runs"] else "unknown"

    def per(value, denominator, scale):
        if denominator == "unknown" or not denominator or not runs:
            return "unknown"
        return round(value * scale / denominator, 4)

    return {"runLog": summary,
            "loggedPackages": len(logged), "propositionsInLoggedPackages": len(assigned),
            "factoryReadyInLoggedPackages": ready, "materialDefectsInLoggedPackages": defects,
            "throughput": {"propositionsPerWallHour": per(len(assigned), wall, 3600),
                           "packagesPerWallHour": per(len(logged), wall, 3600)},
            "readyPerMillionTokens": per(ready, tokens, 1_000_000),
            "materialDefectsPerMillionTokens": per(defects, tokens, 1_000_000)}


def _effort(results):
    having = [r["effort"] for r in results if r.get("effort")]
    out = {"resultsWithEffort": len(having), "results": len(results)}
    for key in ("wallSeconds", "tokens", "toolCalls"):
        values = [e[key] for e in having if key in e]
        out[key] = sum(values) if values else "unknown"
    return out


def build_metrics(snap, results, graph=None, duplicates=None, as_of=None, runs=None, passage_coverage=None,
                  register=None):
    """graph: {errors, warnings, ...} counts or None (unknown). duplicates: int or None (unknown).

    runs: validated orchestration run records or None (no log: cost unknown). passage_coverage: coverage.build_coverage
    report or None. register: register consistency summary or None."""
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
        "register": "unknown" if register is None else register,
        "passageCoverage": "unknown" if passage_coverage is None else {
            k: v for k, v in passage_coverage.items() if k not in ("sources", "byKind")},
        "readinessFields": _readiness_fields(records),
        "cost": _cost(runs, results, records),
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
    lines += _summary(report)
    lines += _counts("Findings by severity", o["findingsBySeverity"]) + _counts("Findings by code", o["findingsByCode"])
    lines += _counts("Findings by root cause", o["findingsByRootCause"])
    lines += _counts("Findings by resolution", o["findingsByResolution"])
    lines += _counts("Passage dispositions", o["passageDispositions"])
    return "\n".join(lines) + "\n"


def _summary(report):
    o = report["overall"]
    md, ag = o["materialDefects"], o["reviewerAgreement"]
    cov = report["passageCoverage"]
    cost = report["cost"]
    lines = ["## Summary", "",
             f"- propositions: {o['total']}; factory-ready: {o['factoryReady']}; pending: {o['pending']}; blocked: {o['blocked']}",
             f"- formal status: PROPOSED {o['PROPOSED']}, RESEARCH_REVIEWED {o['RESEARCH_REVIEWED']}, REJECTED {o['REJECTED']}",
             f"- material defects (CRITICAL or MAJOR): detected {md['detected']}, resolved {md['resolved']}, open {md['open']}, "
             f"bounded {md['bounded']}, dismissed {md['dismissed']}",
             f"- reviewer agreement on the same digest in separate sessions: {ag['agree']} agree, {ag['disagree']} disagree "
             f"of {ag['comparable']}",
             f"- improvements: {_plain(o['improvements']) or 'none'}; replaced originals: {_plain(report['splitAccounting'])}",
             f"- stale reviews: {o['stale']}; recheck queue: {o['recheckQueue']}; unresolved conflicts: {o['unresolvedConflicts']}",
             f"- relationship graph: {_plain(report['graph'])}; register consistency: {_plain(report['register'])}",
             f"- passage coverage: {'unknown' if cov == 'unknown' else _plain(cov['passages'])}",
             f"- audits: {_plain(o['audits'])}",
             f"- optional readiness fields: {_plain({k: 'unknown' if v == 'unknown' else 'present' for k, v in report['readinessFields'].items()})}",
             ""]
    lines += ["## Cost (orchestration run log)", ""]
    if cost["runLog"] == "unknown":
        lines += ["unknown: no run log in docs/legal-knowledge/review/runs/", ""]
    else:
        lines += [f"- overall: {_plain(cost['runLog']['overall'])}",
                  f"- per family: " + "; ".join(f"{k}: tokens {v['totalTokens']}, wall seconds {v['wallSeconds']}, runs {v['runs']}"
                                              for k, v in cost["runLog"]["byFamily"].items()),
                  f"- throughput: {_plain(cost['throughput'])}",
                  f"- factory-ready per million tokens: {cost['readyPerMillionTokens']}",
                  f"- material defects per million tokens: {cost['materialDefectsPerMillionTokens']}", ""]
    return lines


def _plain(value):
    if isinstance(value, dict):
        return ", ".join(f"{k} {v}" for k, v in sorted(value.items()))
    return str(value)
