"""LR7-E compact retrieval index and query filters (quality-dimensions.md, "Agent retrieval and metrics").

Built on the LR7-B projection (quality.build) for the query date: one compact row per proposition with ID, title,
actor, authority, jurisdiction, evidence-backed dates, per-domain relevance, quality and readiness, restrictions,
relationships and pointers to the original JSON and evidence. It never copies source text. Each row gets a computed
retrieval mode for the query's domain and as-of date:

- ACTIONABLE: active, factory-ready under the existing gate with evidence validated, in force at the as-of date, no
  negative or disputed assessment, direct or conditional assessed relevance and verified scoped applicability.
  Applicability to the user's scenario is never confirmed by retrieval and must still be checked.
- CONTEXTUAL: verified content whose relevance to the domain is indirect or contextual, whose relevance to a
  domain is not assessed, whose applicability is not verified for a recorded scenario, or that applies only
  after the as-of date: not a duty of the user.
- HISTORICAL: verified content that no longer applies (historical lifecycle, repeal or end date).
- RESTRICTED: everything else (rejected, unverified, disputed, incorrect, stale, blocked, split or superseded,
  legal force unknown); reviewer-only or diagnostic, never an affirmative answer.
- EXCLUDED: verified content assessed as irrelevant to the domain.

Under the existing gate REJECTED stays RESTRICTED. No mode is a compliance certification or permission to create an
executable rule (ADR 0025); search order never implies applicability. Deterministic; no clock (the as-of date is
explicit), no network, no model calls."""
import json
import pathlib
import re

from . import quality, queue

VERSION = "1.1.0"
MODES = ("ACTIONABLE", "CONTEXTUAL", "HISTORICAL", "RESTRICTED", "EXCLUDED")
DEFAULT_MODES = ("ACTIONABLE", "CONTEXTUAL", "HISTORICAL")
COMMITTED = ("construction",)  # domains quality-domains.json marks CURRENT; others are candidates
EVIDENCE_CACHE = ".cache/legal-quality/evidence-cache.json"
PRIORITIES = ("P0", "P1", "P2", "P3", "UNKNOWN")
# Assessment values that keep a record out of any affirmative mode, whichever assessment states them.
NEGATIVE = {"correctness": {"INCORRECT", "PARTIALLY_CORRECT", "DISPUTED"},
            "contextCompleteness": {"MISSING", "PARTIAL"},
            "evidenceCompleteness": {"MISSING", "PARTIAL", "CONTRADICTORY"},
            "logicalCompleteness": {"PARTIAL", "AMBIGUOUS"},
            "atomicity": {"COMPOUND"}, "uniqueness": {"DUPLICATE"}}
ENDED = {"REPEALED", "EXPIRED", "ANNULLED"}
NOTICE = ("Research only: no retrieval mode certifies compliance or permits an executable rule (ADR 0025); "
          "applicability to a scenario must still be confirmed; RESTRICTED records never support an affirmative answer.")


def _short(value, n):
    value = " ".join(str(value or "").split())
    return value if len(value) <= n else value[:n].rsplit(" ", 1)[0] + "…"


def _text(field):
    return field.get("text", "") if isinstance(field, dict) else field or ""


def _validity(p):
    """Evidence-backed dates only; anything else is reported by status, never as a date."""
    lv = p.get("legalValidity") or {}
    out = {}
    for key in ("entryIntoForce", "applicationFrom", "applicationUntil", "repeal"):
        d = lv.get(key) or {}
        if d.get("status") == "KNOWN" and d.get("evidenceIds"):
            out[key] = {"status": "KNOWN", "value": d["value"]}
        elif d.get("status"):
            out[key] = {"status": d["status"]}
    if lv.get("verifiedOn"):
        out["verifiedOn"] = lv["verifiedOn"]
    return out


def legal_force(row, as_of):
    """The assessed legal force when an assessment for the as-of date states it, otherwise the force mechanically
    derived from evidence-backed legalValidity dates (UNKNOWN without them; publisher dates are never used)."""
    if row["dimensions"]["legalForce"] != "UNKNOWN":
        return row["dimensions"]["legalForce"], "assessment"
    lv = row["legalValidity"]

    def known(key):
        return (lv.get(key) or {}).get("value")

    repeal, until, start = known("repeal"), known("applicationUntil"), known("applicationFrom") or known("entryIntoForce")
    if repeal and repeal <= as_of:
        return "REPEALED", "legalValidity"
    if until and until <= as_of:
        return "EXPIRED", "legalValidity"
    if start and start > as_of:
        return "FUTURE", "legalValidity"
    if start and (until or repeal or (lv.get("applicationUntil") or {}).get("status") == "OPEN_ENDED"):
        return "IN_FORCE", "legalValidity"
    return "UNKNOWN", "legalValidity"


def _negatives(root, record, as_of):
    """Negative dimension values stated by any current assessment dated on or before the as-of date."""
    out = []
    for entry in record["assessments"]:
        # Temporal uncertainty is not evidence that an adverse conclusion
        # on the unchanged revision has been resolved. Preserve these
        # restrictions until a separate, evidence-backed resolution exists.
        temporal = entry.get("temporalValidity", {})
        reasons = set(entry["staleReasons"])
        if reasons - set(temporal.get("reasons", [])):
            continue
        if temporal.get("reviewCompletedOn", entry["asOf"]) > as_of:
            continue
        a = json.loads((pathlib.Path(root) / quality.ASSESSMENTS / f"{entry['id']}.json").read_bytes())
        if a["asOf"] > as_of:
            continue
        for key, bad in NEGATIVE.items():
            value = (a["dimensions"].get(key) or {}).get("value")
            if value in bad:
                out.append({"assessment": entry["id"], "dimension": key, "value": value})
    return sorted(out, key=lambda x: (x["dimension"], x["value"], x["assessment"]))


def rows_from(root, report, raw, sources):
    """Compact rows from a quality.build report and the raw propositions."""
    out = []
    for r in report["records"]:
        pid = r["propositionId"]
        p = raw[pid]
        authorities = sorted({sources.get(e.get("sourceId"), {}).get("authority", "UNKNOWN") for e in p.get("evidence", [])})
        out.append({
            "id": pid, "digest": r["propositionDigest"], "kind": p.get("kind"), "title": _short(p.get("title"), 200),
            "actor": _short(_text(p.get("actor")), 160), "action": _short(_text(p.get("action")), 160),
            "jurisdiction": p.get("jurisdiction"), "authorityType": p.get("authorityType", "UNKNOWN"),
            "sourceAuthorities": authorities, "priority": r["priority"], "regulatoryIds": p.get("regulatoryIds", []),
            "formalStatus": r["formalStatus"], "lifecycle": r["lifecycle"],
            "successorIds": sorted((p.get("lifecycle") or {}).get("successorIds", [])),
            "reviewStatus": r["reviewStatus"], "factoryReady": r["existingFactoryReady"],
            "gateReasons": [_short(x, 120) for x in r["existingGateReasons"][:3]],
            "evidenceValidation": r["evidenceValidation"], "graphValidation": r["graphValidation"],
            "dimensions": r["dimensions"], "productRelevance": r["productRelevance"],
            "applicabilityScope": r.get("dimensionScopes", {}).get("applicability", {}).get("scenario"),
            "conflicts": sorted({c["dimension"] for c in r["conflicts"]}),
            "negativeAssessments": _negatives(root, r, report["asOf"]),
            "assessments": sorted(a["id"] for a in r["assessments"]),
            "legalValidity": _validity(p),
            "relationships": sorted(({"type": e["type"], "target": e["target"]} for e in p.get("relationships", [])),
                                    key=lambda e: (e["type"], e["target"])),
            "evidence": sorted({f"{e['sourceId']}#{e.get('passageId', '')}" for e in p.get("evidence", [])}),
            "file": f"{queue.PROP_DIR}/{pid}.json",
        })
    return out


def build(root, as_of, validate_evidence=True, evidence_cache=None):
    """(report metadata, rows) for the as-of date. Without evidence validation nothing is factory-ready, so nothing
    is ACTIONABLE or HISTORICAL: readiness is not assumed."""
    root = pathlib.Path(root)
    cache = None
    if validate_evidence:
        cache = pathlib.Path(evidence_cache) if evidence_cache else root / EVIDENCE_CACHE
        cache.parent.mkdir(parents=True, exist_ok=True)
    report = quality.build(root, as_of, evidence_cache=cache)
    return _from_fresh_report(root, report)


def _from_fresh_report(root, report):
    """Internal conversion of a freshly computed in-process report, never a caller-supplied verdict file."""
    root = pathlib.Path(root)
    raw = {p.stem: json.loads(p.read_bytes()) for p in sorted((root / queue.PROP_DIR).glob("lk-*.json"))}
    rows = rows_from(root, report, raw, queue.read_sources(root))
    meta = {k: report[k] for k in ("schemaVersion", "baseCommit", "asOf", "policyVersion", "corpusDigest",
                                   "sourceRegistryDigest", "evidenceValidationPerformed", "domains")}
    committed = tuple(sorted(d for d, status in report["domains"].items() if status == "CURRENT"))
    return dict(meta, retrievalVersion=VERSION, committedDomains=list(committed)), rows


def counts_from_fresh_report(root, report):
    """CI diagnostic only: derive construction counts from the just-built evidence-validated report."""
    quality.require(report["evidenceValidationPerformed"] is True, "retrieval counts require evidence validation")
    meta, rows = _from_fresh_report(root, report)
    return dumps(dict(meta, **counts(rows, meta["asOf"], "construction", tuple(meta["committedDomains"]))))


def actionable_scope_gaps(row, domain):
    """Missing/limited assessed scope is not a legal defect or a scenario match."""
    gaps = []
    relevance = row["productRelevance"].get(domain, "UNKNOWN")
    if relevance not in ("DIRECT", "CONDITIONAL"):
        gaps.append("DOMAIN_RELEVANCE_" + relevance)
    applicability = row["dimensions"].get("applicability", "UNKNOWN")
    if applicability != "VERIFIED":
        gaps.append("APPLICABILITY_" + applicability)
    else:
        scenario = row.get("applicabilityScope") or {}
        if not (scenario.get("actor", "").strip() and scenario.get("jurisdiction") not in (None, "", "UNKNOWN")
                and scenario.get("facts") and all(isinstance(f, str) and f.strip() for f in scenario["facts"])):
            gaps.append("APPLICABILITY_SCOPE_MISSING")
    if not (row.get("actor") or "").strip():
        gaps.append("REGULATED_ACTOR_MISSING")
    return gaps


def mode(row, as_of, domain, committed=COMMITTED):
    """(mode, reasons, legal force, force basis) of a row for the domain at the as-of date."""
    force, basis = legal_force(row, as_of)
    life = row["lifecycle"]
    if life in ("SPLIT", "MERGED", "SUPERSEDED"):
        return "RESTRICTED", [f"lifecycle {life}: use successors"], force, basis
    reasons = []
    if row["formalStatus"] == "REJECTED":
        reasons.append("formal status REJECTED (restricted until a versioned policy decision on contextual release)")
    if row["evidenceValidation"] != "PASS":
        reasons.append(f"evidence validation {row['evidenceValidation']}")
    if row["graphValidation"] != "PASS":
        reasons.append(f"graph validation {row['graphValidation']}")
    if row["reviewStatus"] in ("STALE", "FAILED", "IN_REVIEW"):
        reasons.append(f"review status {row['reviewStatus']}")
    for n in row["negativeAssessments"]:
        reasons.append(f"{n['dimension']} {n['value']} ({n['assessment'][:15]})")
    if row["dimensions"]["correctness"] == "DISPUTED" or row["conflicts"]:
        reasons.append("unresolved assessment conflict: " + ", ".join(row["conflicts"] or ["correctness"]))
    lv = row["legalValidity"]
    # Entry into force and application are distinct. A current positive force
    # assessment cannot make an already ended duty actionable, nor advance its
    # evidence-backed application date.
    ended_dates = [lv.get(key, {}).get("value") for key in ("repeal", "applicationUntil")]
    if force == "IN_FORCE" and any(d and d <= as_of for d in ended_dates):
        reasons.append("assessment legal force conflicts with recorded end boundary")
    entry = lv.get("entryIntoForce", {}).get("value")
    if force == "IN_FORCE" and entry and entry > as_of:
        reasons.append("assessment legal force conflicts with recorded entry into force")
    historical = life == "HISTORICAL" or force in ENDED
    if not historical and row["factoryReady"] is not True:
        reasons.append("not factory-ready" + (": " + "; ".join(row["gateReasons"][:2]) if row["gateReasons"] else ""))
    if historical and row["formalStatus"] != "RESEARCH_REVIEWED" and row["factoryReady"] is not True:
        reasons.append("historical record without a passed review")
    if reasons:
        return "RESTRICTED", reasons, force, basis
    if historical:
        return "HISTORICAL", [f"lifecycle {life}" if life == "HISTORICAL" else f"legal force {force} at {as_of}"
                              ] + ([f"successors {', '.join(row['successorIds'])}"] if row["successorIds"] else []), force, basis
    if force not in ("IN_FORCE", "FUTURE"):
        return "RESTRICTED", [f"legal force {force} at {as_of}: actionable research needs verified force"], force, basis
    relevance = row["productRelevance"].get(domain, "UNKNOWN")
    if relevance == "IRRELEVANT":
        return "EXCLUDED", [f"assessed irrelevant to {domain}; legally verified content is kept as context for other domains"], force, basis
    if relevance in ("INDIRECT", "CONTEXTUAL"):
        return "CONTEXTUAL", [f"{domain} relevance {relevance}: context, not a duty of the user"], force, basis
    if force == "FUTURE":
        return "CONTEXTUAL", [f"applies after {as_of}"], force, basis
    application = lv.get("applicationFrom", {}).get("value")
    if application and application > as_of:
        return "CONTEXTUAL", [f"application begins after {as_of}; legal force is not application"], force, basis
    gaps = actionable_scope_gaps(row, domain)
    if gaps:
        detail = ("; candidate domain " + domain + " not assessed") if relevance == "UNKNOWN" and domain not in committed else ""
        return "CONTEXTUAL", ["actionable scope withheld: " + ", ".join(gaps) + detail +
                              "; context only, not a duty of the user"], force, basis
    return "ACTIONABLE", [f"factory-ready and in force at {as_of}; {domain} relevance {relevance}; "
                          "verified applicability is limited to the recorded scope; confirm applicability to the scenario"], force, basis


def query(rows, as_of, domain="construction", modes=DEFAULT_MODES, text=None, actor=None, authority=None,
          jurisdiction=None, priorities=None, registers=None, source=None, where=None, ids=None, limit=50,
          committed=COMMITTED):
    """Matching rows with their mode. RESTRICTED and EXCLUDED rows are returned only when asked for explicitly."""
    terms = [t for t in re.split(r"\W+", (text or "").lower()) if t]
    found = []
    for r in rows:
        if ids and r["id"] not in ids:
            continue
        if priorities and r["priority"] not in priorities:
            continue
        if registers and not set(registers) & set(r["regulatoryIds"]):
            continue
        if authority and authority != r["authorityType"] and authority not in r["sourceAuthorities"]:
            continue
        if jurisdiction and jurisdiction.lower() not in json.dumps(r["jurisdiction"]).lower():
            continue
        if actor and actor.lower() not in r["actor"].lower():
            continue
        if source and not any(e.split("#", 1)[0] == source for e in r["evidence"]):
            continue
        if where and any(r["dimensions"].get(k, r["productRelevance"].get(k)) != v for k, v in where.items()):
            continue
        if terms and not all(t in f"{r['title']} {r['actor']} {r['action']}".lower() for t in terms):
            continue
        m, reasons, force, basis = mode(r, as_of, domain, committed)
        if m not in modes:
            continue
        found.append(dict(r, mode=m, modeReasons=reasons, legalForceAtAsOf=force, legalForceBasis=basis,
                          asOf=as_of, domain=domain))
    found.sort(key=lambda r: (MODES.index(r["mode"]), PRIORITIES.index(r["priority"]) if r["priority"] in PRIORITIES
                              else len(PRIORITIES), r["title"].lower(), r["id"]))
    return found[:limit] if limit else found


def restriction_diagnostics(row, force, domain):
    """Independent observed restriction-related conditions, not a gate or causal attribution."""
    codes = set()
    if row["lifecycle"] in ("SPLIT", "MERGED", "SUPERSEDED"):
        codes.add("SUCCESSOR_LIFECYCLE")
    if row["formalStatus"] == "REJECTED":
        codes.add("FORMAL_REJECTION")
    if row["evidenceValidation"] != "PASS":
        codes.add("EVIDENCE_NOT_PASS")
    if row["graphValidation"] != "PASS":
        codes.add("GRAPH_NOT_PASS")
    if row["reviewStatus"] in ("STALE", "FAILED", "IN_REVIEW", "BLOCKED", "PENDING"):
        codes.add("REVIEW_" + row["reviewStatus"])
    if row["factoryReady"] is not True:
        codes.add("EXISTING_GATE_NOT_READY" if row["factoryReady"] is False else "EXISTING_GATE_UNVERIFIED")
    if row["negativeAssessments"]:
        codes.add("ADVERSE_ASSESSMENT")
    if row["dimensions"]["correctness"] == "DISPUTED" or row["conflicts"]:
        codes.add("ASSESSMENT_CONFLICT")
    if force == "UNKNOWN":
        codes.add("LEGAL_FORCE_UNKNOWN")
    if row["productRelevance"].get(domain, "UNKNOWN") == "UNKNOWN":
        codes.add("DOMAIN_RELEVANCE_UNKNOWN")
    if row["dimensions"].get("applicability", "UNKNOWN") == "UNKNOWN":
        codes.add("APPLICABILITY_UNKNOWN")
    return codes


def counts(rows, as_of, domain="construction", committed=COMMITTED):
    """Preserve first reasons; add overlapping diagnostic counts and explicit denominators."""
    by_mode, reasons = {m: 0 for m in MODES}, {}
    by_priority = {p: {m: 0 for m in MODES} for p in PRIORITIES}
    conditions = {}
    conditions_by_priority = {p: {} for p in PRIORITIES}
    gate_ready = {m: 0 for m in MODES}
    actionable_unknown = {"domainRelevance": 0, "applicability": 0}
    scope_withheld, scope_conditions = [], {}
    scope_by_priority = dict.fromkeys(PRIORITIES, 0)
    restricted_rejected = 0
    restricted_ready_force_unknown = 0
    for r in rows:
        m, why, force, _ = mode(r, as_of, domain, committed)
        priority = r["priority"] if r["priority"] in PRIORITIES else "UNKNOWN"
        by_mode[m] += 1
        by_priority[priority][m] += 1
        if r["factoryReady"] is True:
            gate_ready[m] += 1
        if m == "ACTIONABLE":
            actionable_unknown["domainRelevance"] += r["productRelevance"].get(domain, "UNKNOWN") == "UNKNOWN"
            actionable_unknown["applicability"] += r["dimensions"].get("applicability", "UNKNOWN") == "UNKNOWN"
        if m == "CONTEXTUAL" and why[0].startswith("actionable scope withheld:"):
            gaps = actionable_scope_gaps(r, domain)
            scope_withheld.append({"id": r["id"], "digest": r["digest"], "priority": priority, "conditions": gaps})
            scope_by_priority[priority] += 1
            for gap in gaps:
                scope_conditions[gap] = scope_conditions.get(gap, 0) + 1
        if m == "RESTRICTED":
            key = re.sub(r"\s*[:(].*", "", why[0])
            reasons[key] = reasons.get(key, 0) + 1
            restricted_rejected += r["formalStatus"] == "REJECTED"
            restricted_ready_force_unknown += r["factoryReady"] is True and force == "UNKNOWN"
            for code in restriction_diagnostics(r, force, domain):
                conditions[code] = conditions.get(code, 0) + 1
                bucket = conditions_by_priority[priority]
                bucket[code] = bucket.get(code, 0) + 1
    return {"asOf": as_of, "domain": domain, "propositions": len(rows), "modes": by_mode,
            "restrictedFirstReason": dict(sorted(reasons.items(), key=lambda kv: (-kv[1], kv[0]))),
            "restrictionDiagnostics": {
                "schemaVersion": "1.0.0",
                "modesByPriority": by_priority,
                "restrictedPopulation": by_mode["RESTRICTED"],
                "restrictedObservedConditions": dict(sorted(conditions.items())),
                "restrictedObservedConditionsByPriority": {
                    p: dict(sorted(v.items())) for p, v in conditions_by_priority.items()},
                "existingGateReadyByMode": gate_ready,
                "restrictedFormalRejections": restricted_rejected,
                "restrictedGateReadyWithUnknownLegalForce": restricted_ready_force_unknown,
                "actionableUnknownDimensions": actionable_unknown,
                "contextualActionableScopeWithheld": {
                    "population": len(scope_withheld),
                    "conditions": dict(sorted(scope_conditions.items())),
                    "byPriority": scope_by_priority,
                    "records": sorted(scope_withheld, key=lambda x: (PRIORITIES.index(x["priority"]), x["id"]))[:250],
                    "recordsTruncated": len(scope_withheld) > 250,
                },
                "notice": ("Observed conditions overlap and may not independently determine the mode. "
                           "Unknown relevance/applicability are not established legal defects. "
                           "Counts do not authorize remediation, confirm scenario applicability or change retrieval gates.")
            }}


def neighbours(rows, pid):
    """Relationships in both directions, successors, predecessors and evidence pointers of one record."""
    by = {r["id"]: r for r in rows}
    if pid not in by:
        return None
    me = by[pid]

    def brief(i):
        r = by.get(i)
        return ({"id": i, "title": r["title"], "formalStatus": r["formalStatus"], "lifecycle": r["lifecycle"]}
                if r else {"id": i, "missing": True})

    return {"id": pid, "file": me["file"],
            "evidence": [dict(zip(("sourceId", "passageId"), e.split("#", 1))) for e in me["evidence"]],
            "outgoing": [{"type": e["type"], "to": brief(e["target"])} for e in me["relationships"]],
            "incoming": [{"type": e["type"], "from": brief(r["id"])} for r in rows for e in r["relationships"]
                         if e["target"] == pid],
            "successors": [brief(s) for s in me["successorIds"]],
            "predecessors": [brief(r["id"]) for r in rows if pid in r["successorIds"]]}


COMPACT = ("id", "title", "actor", "priority", "formalStatus", "lifecycle", "mode", "modeReasons", "legalForceAtAsOf",
           "legalForceBasis", "productRelevance", "applicabilityScope", "reviewStatus", "regulatoryIds", "file")


def compact(r):
    """What an agent reads first; follow `file`, `evidence` and neighbours for more."""
    out = {k: r[k] for k in COMPACT if k in r}
    out["productRelevance"] = {k: v for k, v in r["productRelevance"].items() if v != "UNKNOWN"}
    out["dimensions"] = {k: v for k, v in r["dimensions"].items() if v != quality.UNKNOWN[k]}
    return out


def dumps(value):
    return (json.dumps(value, ensure_ascii=False, sort_keys=True, indent=1) + "\n").encode()


def jsonl(rows):
    return "".join(json.dumps(r, ensure_ascii=False, sort_keys=True, separators=(",", ":")) + "\n" for r in rows).encode()
