"""Read-only, snapshot-bound impact analysis of temporal blocker provenance.

An impact is a review opportunity, never a validity verdict. All blocker records
of an assessment are conjunctive; different assessments remain separate.
"""
from collections import defaultdict, deque
import argparse
import hashlib
import json
from pathlib import Path
import re
import subprocess

from . import graph, queue, temporal_attestation

SHA = re.compile(r"[0-9a-f]{64}")
PRIORITIES = ("P0", "P1", "P2", "P3", "UNKNOWN")
BASELINE = {"pullRequest": 825, "workflowRun": 50489560217,
            "blockedBoundRecords": 1325, "staleAssessments": 1682,
            "currentlyValidAssessments": 3}


def stable(value):
    return json.dumps(value, sort_keys=True, ensure_ascii=False, indent=2) + "\n"


def valid_digest(value):
    return isinstance(value, str) and SHA.fullmatch(value) is not None


def adjacency(raw):
    """Match quality.dependencies' forward and conservative incoming edges."""
    edges = defaultdict(set)
    for pid, record in raw.items():
        for edge in record.get("relationships", []):
            target, kind = edge["target"], edge["type"]
            if kind in graph.DEPENDENCY:
                edges[pid].add(target)
            if kind in ("EXCEPTION_TO", "DEFINES", "AMENDS", "IMPLEMENTS"):
                edges[target].add(pid)
    return edges


def distances(edges, owner, bound):
    """Shortest path over the exact bound records; cycles/diamonds count once."""
    found = {owner: 0}
    todo = deque([owner])
    while todo:
        node = todo.popleft()
        for target in sorted(edges.get(node, ()) & bound if node in edges else ()):
            if target not in found:
                found[target] = found[node] + 1
                todo.append(target)
    return found


def evidence_leads(record, fields, sources):
    """Exact existing evidence identities, not proof of missing temporal facts.

    Explicit references are separate from other passages that may be useful.
    No unbound passage or source version can be treated as shared evidence.
    """
    lv = record.get("legalValidity") or {}
    refs = set()
    for field in fields:
        key = field.split(":")[0]
        if key == "intervals":
            for epoch in lv.get("intervals", []):
                refs.update(epoch.get("evidenceIds", []))
        elif isinstance(lv.get(key), dict):
            refs.update(lv[key].get("evidenceIds", []))
    leads = set()
    for e in record.get("evidence", []):
        sid, digest = e.get("sourceId"), e.get("sourceSha256")
        version, passage = e.get("versionId"), e.get("passageId")
        if (isinstance(sid, str) and valid_digest(digest) and sources.get(sid) == digest
                and isinstance(version, str) and isinstance(passage, str) and passage):
            leads.add((sid, digest, version, passage,
                       "EXPLICIT_FIELD_REFERENCE" if e["id"] in refs else "CONTEXT_LEAD"))
    return sorted(leads)


def validate_snapshot(report, digests, registry):
    """Reject stale or modified local data even when git HEAD is unchanged."""
    projected = {r["propositionId"]: r["propositionDigest"] for r in report["records"]}
    if (len(projected) != len(report["records"]) or projected != digests
            or queue.sha(sorted(digests.items())) != report["corpusDigest"]):
        raise ValueError("projection corpus binding mismatch")
    if queue.sha(sorted([k, v["sha256"]] for k, v in registry.items())) != report["sourceRegistryDigest"]:
        raise ValueError("projection source registry mismatch")


def analyze(report, raw, cohort, registry=None):
    rows = {r["propositionId"]: r for r in report["records"]}
    if len(rows) != len(report["records"]) or set(rows) != set(raw):
        raise ValueError("projection and proposition inventory differ")
    original = {r["propositionId"]: r["priority"] for r in cohort["records"]
                if r["priority"] in ("P0", "P1")}
    edges = adjacency(raw)
    records, groups, sets = {}, {}, {}
    observations = []
    observed_records, current_owners, current_ids, stale_ids, seen = set(), set(), set(), set(), set()
    candidate_ids, candidate_owners = set(), set()
    unavailable, excluded = defaultdict(int), defaultdict(int)
    by_owner = defaultdict(set)

    for pid, row in sorted(rows.items()):
        for a in sorted(row["assessments"], key=lambda x: x["id"]):
            aid = a["id"]
            if aid in seen:
                raise ValueError("duplicate assessment identity")
            seen.add(aid)
            t = a.get("temporalValidity") or {}
            reasons = set(a["staleReasons"]) | set(t.get("reasons", []))
            same_date = t.get("evaluatedAsOf") == report["asOf"]
            if not reasons:
                if same_date and t.get("status") == "VALID":
                    current_ids.add(aid)
                    current_owners.add(pid)
                else:
                    unavailable["CURRENT_STATUS_UNAVAILABLE"] += 1
                continue
            stale_ids.add(aid)
            if not same_date or not isinstance(t.get("temporalBlockersByProposition"), dict):
                unavailable["BLOCKER_PROVENANCE_UNAVAILABLE"] += 1
                observations.append({"assessmentId": aid, "propositionId": pid,
                                     "status": "UNAVAILABLE",
                                     "reasons": ["BLOCKER_PROVENANCE_UNAVAILABLE"],
                                     "staleReasons": sorted(reasons)})
                continue
            attribution = t["temporalBlockersByProposition"]
            observed_records.update(attribution)
            bound = {**a.get("dependencyDigests", {}), pid: a.get("propositionDigest")}
            covered = {reason for item in attribution.values() for reason in item["reasons"]}
            residual = reasons - covered
            problems = set()
            if t.get("status") != "REASSESS" or not attribution or not covered or residual:
                problems.add("UNATTRIBUTED_OR_NON_TEMPORAL_BLOCKER")
            if reasons - temporal_attestation.RECOVERY_REASONS:
                problems.add("STRUCTURAL_OR_DATE_BLOCKER")
            if not covered <= reasons:
                problems.add("INCONSISTENT_ATTRIBUTION")
            if (not set(attribution) <= set(bound) or any(
                    not valid_digest(digest) or rows.get(ident, {}).get("propositionDigest") != digest
                    for ident, digest in bound.items())):
                problems.add("RECORD_BINDING_CHANGED_OR_MISSING")
            sources = a.get("sourceDigests", {})
            if not sources or any(not valid_digest(h) for h in sources.values()):
                problems.add("SOURCE_BINDING_MISSING")
            elif registry is not None and any(
                    registry.get(sid, {}).get("sha256") != h for sid, h in sources.items()):
                problems.add("SOURCE_BINDING_CHANGED_OR_MISSING")
            if any(not block["reasons"] for block in attribution.values()):
                problems.add("INCONSISTENT_ATTRIBUTION")
            if problems:
                for reason in problems:
                    excluded[reason] += 1
                observations.append({"assessmentId": aid, "propositionId": pid,
                                     "status": "EXCLUDED", "reasons": sorted(problems),
                                     "residualReasons": sorted(residual),
                                     "blockedRecordIds": sorted(attribution)})
                continue

            # Do not infer the result-only extra bindings' graph distance.
            path_lengths = distances(edges, pid, set(bound))
            candidate_ids.add(aid)
            candidate_owners.add(pid)
            task_set = []
            for ident, block in sorted(attribution.items()):
                digest = bound[ident]
                fields = tuple(sorted(set(block["fields"])))
                causes = tuple(sorted(set(block["reasons"])))
                task = (ident, digest, causes, fields)
                task_set.append(task)
                distance = path_lengths.get(ident)
                kind = ("SELF" if distance == 0 else "DIRECT" if distance == 1
                        else "TRANSITIVE" if distance is not None else "BOUND_ONLY")
                impact = records.setdefault((ident, digest), {
                    "propositionId": ident, "propositionDigest": digest,
                    "assessments": set(), "owners": set(), "soleBlockerAssessments": set(),
                    "soleBlockerOwners": set(), "byRelationship": defaultdict(set),
                    "originalP0": set(), "originalP1": set(), "fields": set(),
                    "reasons": set(), "evidenceLeads": set()})
                impact["assessments"].add(aid)
                impact["owners"].add(pid)
                impact["byRelationship"][kind].add(aid)
                if len(attribution) == 1:
                    impact["soleBlockerAssessments"].add(aid)
                    impact["soleBlockerOwners"].add(pid)
                if pid in original:
                    impact["original" + original[pid]].add(pid)
                impact["fields"].update(fields)
                impact["reasons"].update(causes)
                leads = evidence_leads(raw[ident], fields, sources)
                impact["evidenceLeads"].update(leads)
                for sid, sha, version, passage, role in leads:
                    group = groups.setdefault((sid, sha), {
                        "sourceId": sid, "sourceSha256": sha,
                        "records": set(), "assessments": set(), "owners": set(),
                        "originalP0": set(), "originalP1": set(), "passages": set()})
                    group["records"].add(ident)
                    group["assessments"].add(aid)
                    group["owners"].add(pid)
                    group["passages"].add((version, passage, role))
                    if pid in original:
                        group["original" + original[pid]].add(pid)
            signature = tuple(task_set)
            entry = sets.setdefault(signature, {"assessments": set(), "owners": set()})
            entry["assessments"].add(aid)
            entry["owners"].add(pid)
            by_owner[pid].add(signature)
            observations.append({"assessmentId": aid, "propositionId": pid,
                                 "status": "POTENTIAL_ONLY", "blockedRecordIds": sorted(attribution),
                                 "resultReference": a.get("resultReference"),
                                 "resultSha256": a.get("resultSha256"),
                                 "assessmentAsOf": a["asOf"]})

    def encode_lead(lead):
        sid, sha, version, passage, role = lead
        return {"sourceId": sid, "sourceSha256": sha, "versionId": version,
                "passageId": passage, "role": role}

    def task_row(task):
        ident, digest, reasons, fields = task
        return {"propositionId": ident, "propositionDigest": digest,
                "reasons": list(reasons), "fields": list(fields)}

    def rank(x):
        return (-len(x["originalP0"]), -len(x["originalP1"]),
                -len(x.get("soleBlockerOwners", ())), -len(x["owners"]),
                -len(x["assessments"]), x.get("propositionId", x.get("sourceId")),
                x.get("propositionDigest", x.get("sourceSha256")))

    ranked = []
    for item in sorted(records.values(), key=rank):
        ranked.append({**{k: sorted(v) if isinstance(v, set) else v for k, v in item.items()
                          if k not in ("byRelationship", "evidenceLeads")},
                       "byRelationship": {k: sorted(v) for k, v in sorted(item["byRelationship"].items())},
                       "evidenceLeads": [encode_lead(e) for e in sorted(item["evidenceLeads"])]})
    source_groups = []
    for item in sorted(groups.values(), key=rank):
        source_groups.append({**{k: sorted(v) if isinstance(v, set) else v for k, v in item.items()
                                 if k != "passages"},
                              "passages": [{"versionId": v, "passageId": p, "role": role}
                                           for v, p, role in sorted(item["passages"])]})
    signatures = sorted(sets)
    ids = {signature: "blockers-" + hashlib.sha256(
        stable([task_row(t) for t in signature]).encode()).hexdigest() for signature in signatures}
    packages = [{"id": ids[s], "tasks": [task_row(t) for t in s],
                 "assessmentIds": sorted(sets[s]["assessments"]),
                 "propositionIds": sorted(sets[s]["owners"])} for s in signatures]
    # Antichain only for the goal "at least one assessment may become reviewable".
    # Supersets remain in packages; no review scope or legal finding is superseded.
    minima = []
    for pid, options in sorted(by_owner.items()):
        minimal = []
        for option in sorted(options, key=lambda x: (len(x), x)):
            members = frozenset(option)
            if not any(previous <= members for previous in minimal):
                minimal.append(members)
        minima.append({"propositionId": pid, "originalPriority": original.get(pid),
                       "currentPriority": rows[pid].get("priority", "UNKNOWN"),
                       "minimalSetIds": sorted(ids[s] for s in options if frozenset(s) in minimal),
                       "allSetIds": sorted(ids[s] for s in options)})
    order = {p: i for i, p in enumerate(PRIORITIES)}
    minima.sort(key=lambda m: (order.get(m["originalPriority"], len(order)),
                              order.get(m["currentPriority"], len(order)), m["propositionId"]))
    return {"schemaVersion": "1.0.0", "purpose": "TEMPORAL_DEPENDENCY_IMPACT_ONLY",
            "semanticApproval": False, "claimEligibility": "NOT_EVALUATED",
            "baseCommit": report["baseCommit"], "asOf": report["asOf"],
            "corpusDigest": report["corpusDigest"], "sourceRegistryDigest": report["sourceRegistryDigest"],
            "policyVersion": report["policyVersion"],
            "evidenceValidationPerformed": report["evidenceValidationPerformed"],
            "historicalBaseline": BASELINE,
            "summary": {
                "staleAssessments": len(stale_ids), "observedBlockedRecords": len(observed_records),
                "currentlyValidAssessments": len(current_ids), "currentlyValidPropositions": len(current_owners),
                "potentialAssessments": len(candidate_ids), "potentialPropositions": len(candidate_owners),
                "staleAssessmentsWithAttribution": len(stale_ids) - unavailable.get("BLOCKER_PROVENANCE_UNAVAILABLE", 0),
                "staleAssessmentsWithoutAttribution": unavailable.get("BLOCKER_PROVENANCE_UNAVAILABLE", 0),
                "completePopulationPotentialAssessments": (
                    None if unavailable.get("BLOCKER_PROVENANCE_UNAVAILABLE", 0) else len(candidate_ids)),
                "potentialPropositionsWithoutCurrentAssessment": len(candidate_owners - current_owners),
                "potentialBlockedRecords": len(records), "distinctBlockerSets": len(packages),
                "sharedSourceVersions": len(source_groups),
                "potentialOriginalP0": len({p for p in candidate_owners if original.get(p) == "P0"}),
                "potentialOriginalP1": len({p for p in candidate_owners if original.get(p) == "P1"}),
                "newlyVerifiedRestorations": None,
                "provenanceStatus": "INCOMPLETE" if unavailable else "AVAILABLE",
                "unavailable": dict(sorted(unavailable.items())),
                "exclusions": dict(sorted(excluded.items()))},
            "recordImpact": ranked, "sharedEvidenceLeads": source_groups,
            "blockerSets": packages, "minimalSetsByProposition": minima,
            "assessmentObservations": sorted(observations, key=lambda x: x["assessmentId"])}


def markdown(result):
    s = result["summary"]
    lines = ["# Temporal dependency impact (advisory)", "",
             "No validity or restoration is established by this report. All counts overlap unless stated.",
             "Newly verified restoration is not measured without a comparable prior snapshot.", ""]
    if s["staleAssessmentsWithoutAttribution"]:
        lines += ["**Incomplete blocker provenance.** Observed impact counts are partial, "
                  "not a zero-impact conclusion. Full-population potential is unavailable.", ""]
    lines += [f"- {k}: {'unavailable' if v is None else v}" for k, v in s.items() if not isinstance(v, dict)]
    lines += [f"- unavailable/{k}: {v}" for k, v in s["unavailable"].items()]
    lines += [f"- exclusions/{k}: {v}" for k, v in s["exclusions"].items()]
    lines += ["", "| Blocked record | Affected propositions | Assessments | Sole blocker | Original P0/P1 |",
              "|---|---:|---:|---:|---:|"]
    for row in result["recordImpact"][:20]:
        lines.append(f"| {row['propositionId']} | {len(row['owners'])} | {len(row['assessments'])} | "
                     f"{len(row['soleBlockerAssessments'])} | {len(row['originalP0'])}/{len(row['originalP1'])} |")
    return "\n".join(lines) + "\n"


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, default=Path("."))
    parser.add_argument("--projection", type=Path, required=True)
    parser.add_argument("--output", type=Path, required=True)
    args = parser.parse_args()
    root, output = args.root.resolve(), args.output.resolve()
    if output.is_relative_to(root):
        raise ValueError("output must be outside repository")
    report = json.loads(args.projection.read_bytes())
    head = subprocess.check_output(["git", "rev-parse", "HEAD"], cwd=root, text=True).strip()
    if report["baseCommit"] != head or not report["evidenceValidationPerformed"]:
        raise ValueError("require the evidence-validated projection of this checkout")
    if report["invalidAssessments"] or report["invalidResults"]:
        raise ValueError("invalid input projection")
    raw = {}
    for p in sorted((root / "docs/legal-knowledge/propositions").glob("lk-*.json")):
        record = json.loads(p.read_bytes())
        if record["id"] != p.stem:
            raise ValueError("record identity differs from filename")
        raw[p.stem] = record
    cohort = json.loads((root / "docs/legal-knowledge/review/lr7-c-cohort.json").read_bytes())
    review = queue.review_module()
    digests = {pid: review.proposition_digest(record) for pid, record in raw.items()}
    registry = queue.read_sources(root)
    validate_snapshot(report, digests, registry)
    result = analyze(report, raw, cohort, registry)
    output.mkdir(parents=True, exist_ok=True)
    (output / "temporal-impact.json").write_text(stable(result), encoding="utf-8")
    (output / "temporal-impact.md").write_text(markdown(result), encoding="utf-8")


if __name__ == "__main__":
    main()
