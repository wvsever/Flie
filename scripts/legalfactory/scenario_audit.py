"""LR7-G scenario audit: a reproducible sample, bounded defect rates and retrieval scenarios (quality-dimensions.md).

Read-only and diagnostic. It holds a person's or session's recorded audit judgments against the exact revisions they
read and reports rates with their denominator and a Wilson interval; it never judges a legal text itself, and nothing
here is a review result, an attestation, an approval or a retrieval release. Retrieval scenarios are of two kinds:

- SAFETY: a record must not appear in a mode that would mislead (an ended rule as current, a construction duty as a
  duty of another sector). A miss is a failure.
- COVERAGE: a reviewed record a reader needs at that date should be found by a default query. A miss is a reported
  gap, not a failure: closing it needs reviewed evidence, never a looser mode.

Deterministic; no clock, no network, no model calls."""
import collections
import hashlib
import math

from . import retrieval
from .quality import day, require

VERSION = "1.0.0"
OUTCOMES = ("NO_MATERIAL_DEFECT", "MATERIAL_CANDIDATE", "MATERIAL_CONFIRMED")
KINDS = ("POSITIVE", "NEGATIVE", "UNKNOWN", "TRANSITION", "SECTOR", "CONFLICT")
Z = 1.959963984540054  # 95%


def order(seed, pid):
    return hashlib.sha256(f"{seed}:{pid}".encode()).hexdigest()


def population(rows, priority):
    """Records a reader may take as accepted: active, not rejected and ready under the existing gate."""
    return sorted(r["id"] for r in rows if r["priority"] == priority and r["lifecycle"] == "ACTIVE"
                  and r["factoryReady"] is True and r["formalStatus"] != "REJECTED")


def sample(rows, priority, seed, size):
    """Simple random sample fixed by the seed, so nobody can pick convenient records."""
    ids = population(rows, priority)
    require(0 < size <= len(ids), f"sample size {size} needs 1 to {len(ids)} records")
    digests = {r["id"]: r["digest"] for r in rows}
    chosen = sorted(ids, key=lambda pid: order(seed, pid))[:size]
    return {"priority": priority, "seed": seed, "populationSize": len(ids),
            "populationSha256": hashlib.sha256("\n".join(ids).encode()).hexdigest(),
            "records": [{"id": pid, "digest": digests[pid]} for pid in chosen]}


def wilson(hits, total):
    """95% Wilson interval of a proportion."""
    require(total > 0 and 0 <= hits <= total, "a rate needs 0 <= hits <= total and a denominator")
    p, z2 = hits / total, Z * Z
    middle = (p + z2 / (2 * total)) / (1 + z2 / total)
    half = Z * math.sqrt(p * (1 - p) / total + z2 / (4 * total * total)) / (1 + z2 / total)
    return {"count": hits, "denominator": total, "rate": round(p, 4),
            "low": round(max(0.0, middle - half), 4), "high": round(min(1.0, middle + half), 4)}


def audit_report(audit, rows):
    """Rates of a recorded audit. Confirmed defects give the lower reading, all candidates the upper one."""
    drawn, judged = audit["sample"], audit["judgments"]
    ids = [r["id"] for r in drawn["records"]]
    require(len(set(ids)) == len(ids), "the sample repeats a record")
    require(ids == sorted(ids, key=lambda pid: order(drawn["seed"], pid)), "the sample is not in seed order")
    require([j["id"] for j in judged] == ids, "every sampled record needs exactly one judgment, in sample order")
    require(drawn["populationSize"] >= len(ids), "the sample is larger than its population")
    for j in judged:
        require(j["outcome"] in OUTCOMES, f"{j['id']}: unknown outcome {j['outcome']}")
        require(j["outcome"] == "NO_MATERIAL_DEFECT" or (j.get("code") and j.get("explanation") and j.get("evidence")),
                f"{j['id']}: a defect needs a code, an explanation and evidence")
    current = {r["id"]: r["digest"] for r in rows}
    count = collections.Counter(j["outcome"] for j in judged)
    confirmed = count["MATERIAL_CONFIRMED"]
    return {"asOf": audit["asOf"], "baseCommit": audit["baseCommit"], "sampleSize": len(ids),
            "populationSize": drawn["populationSize"], "outcomes": {o: count[o] for o in OUTCOMES},
            "confirmed": wilson(confirmed, len(ids)),
            "confirmedOrCandidate": wilson(confirmed + count["MATERIAL_CANDIDATE"], len(ids)),
            "changedSinceAudit": sorted(r["id"] for r in drawn["records"] if current.get(r["id"]) != r["digest"])}


def run_scenarios(document, rows, committed=retrieval.COMMITTED):
    by_id = {r["id"]: r for r in rows}
    out = []
    require(len({s["id"] for s in document["scenarios"]}) == len(document["scenarios"]), "scenario IDs repeat")
    for s in document["scenarios"]:
        require(s["kind"] in KINDS and s["requirement"] in ("SAFETY", "COVERAGE"), f"{s['id']}: unknown kind or requirement")
        require(s["propositionIds"] and s["allowedModes"] and set(s["allowedModes"]) <= set(retrieval.MODES),
                f"{s['id']}: needs records and known modes")
        day(s["asOf"])
        misses = []
        for pid in s["propositionIds"]:
            if pid not in by_id:
                misses.append({"id": pid, "mode": "MISSING", "reason": "no such record"})
                continue
            mode, reasons, _, _ = retrieval.mode(by_id[pid], s["asOf"], s["domain"], committed)
            if mode not in s["allowedModes"]:
                misses.append({"id": pid, "mode": mode, "reason": reasons[0]})
        out.append({"id": s["id"], "kind": s["kind"], "requirement": s["requirement"], "question": s["question"],
                    "asOf": s["asOf"], "domain": s["domain"], "records": len(s["propositionIds"]), "misses": misses,
                    "result": "PASS" if not misses else "FAIL" if s["requirement"] == "SAFETY" else "GAP"})
    return out


def invariants(rows, dates, domains, committed=retrieval.COMMITTED):
    """Whole-corpus safety rules: how often a default query would show a record it must not show."""
    broken = collections.Counter()
    checked = 0
    for row in rows:
        for date in dates:
            for domain in domains:
                checked += 1
                mode = retrieval.mode(row, date, domain, committed)[0]
                if mode not in retrieval.DEFAULT_MODES:
                    continue
                if row["formalStatus"] == "REJECTED":
                    broken["REJECTED_SHOWN"] += 1
                if row["lifecycle"] in ("SPLIT", "MERGED", "SUPERSEDED"):
                    broken["REPLACED_RECORD_SHOWN"] += 1
                if row["conflicts"] or row["negativeAssessments"]:
                    broken["DISPUTED_OR_NEGATIVE_SHOWN"] += 1
                if mode == "ACTIONABLE" and retrieval.actionable_scope_gaps(row, domain):
                    broken["ACTIONABLE_WITH_UNKNOWN_SCOPE"] += 1
                if mode == "ACTIONABLE" and any((row["legalValidity"].get(k) or {}).get("value", "9999") <= date
                                                for k in ("applicationUntil", "repeal")):
                    broken["ENDED_RULE_ACTIONABLE"] += 1
    return {"checked": checked, "dates": list(dates), "domains": list(domains), "violations": dict(sorted(broken.items()))}


def report(meta, rows, audit, scenarios):
    committed = tuple(meta["committedDomains"])
    results = run_scenarios(scenarios, rows, committed)
    rules = invariants(rows, scenarios["invariantDates"], sorted(meta["domains"]), committed)
    return {"auditVersion": VERSION, "baseCommit": meta["baseCommit"], "corpusDigest": meta["corpusDigest"],
            "retrievalVersion": meta["retrievalVersion"], "propositions": len(rows),
            "audit": audit_report(audit, rows), "scenarios": results,
            "scenarioResults": dict(sorted(collections.Counter(s["result"] for s in results).items())),
            "invariants": rules, "safe": not rules["violations"] and all(s["result"] != "FAIL" for s in results)}
