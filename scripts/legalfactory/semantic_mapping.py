"""Read-only semantic mapping proposals and independent review checks.

A candidate or a normal proposition PASS never authorizes a mapping. The hosted
executor authenticates the exact fenced review publication before evaluation.
"""
import json

from . import applicability as app, protocol, quality, queue, rejection_inventory, retrieval, trusted_retrieval

VERSION = "1.0.0"
REVIEW_DIMENSIONS = ("actor", "jurisdiction", "conditions", "exceptions", "transition",
                     "modality", "action", "timing", "evidence", "dependencies", "validity")


def inventory(root, report):
    """Reuse the strict retrieval blockers, including bounded findings and history disputes."""
    _, rows = retrieval._from_fresh_report(root, report)
    entries, errors = rejection_inventory._load_results(root)
    quality.require(not errors, "invalid result inventory")
    records = {r["propositionId"]: r for r in report["records"]}
    report = dict(report, _trustedDigestIndex={pid: r["propositionDigest"] for pid, r in records.items()})
    return (report, {r["id"]: r for r in rows}, records,
            trusted_retrieval._history_blocks(report),
            trusted_retrieval._finding_blocks(report, rejection_inventory._index_results(entries)),
            queue.read_sources(root))


def candidate(inputs, pid):
    report, rows, records, histories, findings, registry = inputs
    row, record = rows[pid], records[pid]
    scope = row.get("applicabilityScope") or {}
    trust = trusted_retrieval.eligibility(row, record, report, histories, findings, registry,
                                         "construction", scope.get("actor"), scope.get("jurisdiction"),
                                         scope.get("facts") or [])
    if not trust["authoritative"]:
        return {"propositionId": pid, "blockers": trust["eligibilityReasons"]}
    candidates = []
    for a in record["assessments"]:
        if (row["kind"] not in app.KINDS or a.get("policyVersion") != report["policyVersion"]
                or not app.eligible({"propositionDigest": row["digest"], "kind": row["kind"],
                                     "assessmentId": a["id"], "evidence": row["evidence"],
                                     "sourceDigests": a["sourceDigests"], "dependencyDigests": a["dependencyDigests"]},
                                    row, a, report["asOf"])):
            continue
        if not any(registry.get(e.split("#", 1)[0], {}).get("authority") in quality.INTERVAL_AUTHORITIES
                   for e in row["evidence"]):
            continue
        dependencies = a["dependencyDigests"]
        if any(not rows.get(dep) or rows[dep]["digest"] != digest
               or rows[dep]["factoryReady"] is not True or rows[dep]["reviewStatus"] != "PASSED"
               or rows[dep]["evidenceValidation"] != "PASS" or rows[dep]["graphValidation"] != "PASS"
               or rows[dep]["lifecycle"] != "ACTIVE" or rows[dep]["formalStatus"] == "REJECTED"
               or rows[dep]["conflicts"] or rows[dep]["negativeAssessments"]
               or retrieval.legal_force(rows[dep], report["asOf"])[0] != "IN_FORCE"
               or histories.get(dep) or findings.get(dep) for dep, digest in dependencies.items()):
            continue
        if any(registry.get(sid, {}).get("sha256") != digest
               or registry.get(sid, {}).get("status") != "VERIFIED"
               for sid, digest in a["sourceDigests"].items()):
            continue
        candidates.append({"assessmentId": a["id"], "assessmentResultDigest": a["resultSha256"],
                           "sourceDigests": a["sourceDigests"], "dependencyDigests": dependencies})
    if not candidates:
        return {"propositionId": pid, "blockers": ["NO_SINGLE_FULLY_QUALIFIED_ASSESSMENT_OR_DEPENDENCY_GATE"]}
    return {"propositionId": pid, "propositionDigest": row["digest"], "kind": row["kind"],
            "priority": row["priority"], "file": row["file"], "evidence": row["evidence"],
            "scope": scope, "assessments": sorted(candidates, key=lambda a: a["assessmentId"]), "blockers": []}


def discover(inputs, limit):
    report, rows, *_ = inputs
    counts, eligible = {}, []
    for pid in sorted(rows):
        c = candidate(inputs, pid)
        if c["blockers"]:
            for reason in c["blockers"]:
                key = reason.split(":", 1)[0]
                counts[key] = counts.get(key, 0) + 1
        else:
            eligible.append(c)
    eligible.sort(key=lambda c: (retrieval.PRIORITIES.index(c["priority"]), c["propositionId"]))
    return {"asOf": report["asOf"], "baseCommit": report["baseCommit"], "propositions": len(rows),
            "candidateCount": len(eligible), "blockerCounts": dict(sorted(counts.items())),
            "candidates": eligible[:limit], "semanticApproval": False}


def check_candidate(inputs, mapping):
    app.check_mapping(mapping)
    c = candidate(inputs, mapping["propositionId"])
    quality.require(not c["blockers"], "mapping candidate blocked: " + ", ".join(c["blockers"]))
    quality.require(c["propositionDigest"] == mapping["propositionDigest"] and c["kind"] == mapping["kind"]
                    and sorted(c["evidence"]) == sorted(mapping["evidence"]), "mapping binding changed")
    matching = [a for a in c["assessments"] if a["assessmentId"] == mapping["assessmentId"]
                and a["sourceDigests"] == mapping["sourceDigests"]
                and a["dependencyDigests"] == mapping["dependencyDigests"]]
    quality.require(len(matching) == 1, "assessment/source/dependency binding changed")
    return matching[0]


def proposal(inputs, mapping, author):
    report = inputs[0]
    a = check_candidate(inputs, mapping)
    quality.require(mapping["validFrom"] <= report["asOf"] < mapping["validUntil"], "proposal outside mapping interval")
    return {"schemaVersion": VERSION, "mapping": mapping, "mappingDigest": app.digest(mapping),
            "authorSession": author, "assessmentResultDigest": a["assessmentResultDigest"],
            "policyVersion": report["policyVersion"], "preparedAsOf": report["asOf"],
            "baseCommit": report["baseCommit"]}


def review(proposal, result, reviewer, prepared_at, as_of):
    """Bind the reviewer statement to a proposal, not just a proposition or mapping text."""
    mapping = proposal["mapping"]
    quality.require(proposal["mappingDigest"] == app.digest(mapping), "mapping digest mismatch")
    quality.require(reviewer != proposal["authorSession"] and result["actor"]["sessionId"] == reviewer
                    and result["actor"]["role"] == "REVIEWER", "reviewer must be independent of mapping author")
    quality.require(result["protocolVersion"] == protocol.CURRENT_PROTOCOL_VERSION
                    and result["phase"] in ("INITIAL_REVIEW", "FINAL_REVIEW")
                    and result["policyVersion"] == proposal["policyVersion"], "review policy or purpose mismatch")
    quality.require(protocol._instant(result["startedAt"]) >= protocol._instant(prepared_at)
                    and protocol._instant(result["completedAt"]).date() <= app.day(as_of),
                    "review predates proposal or evaluation predates review")
    quality.require(result["assigned"] == [mapping["propositionId"]] and len(result["items"]) == 1,
                    "semantic review must be for exactly one proposition")
    item = result["items"][0]
    att = item.get("attestation", {})
    quality.require(item["propositionId"] == mapping["propositionId"]
                    and item["inputSha256"] == mapping["propositionDigest"] and item["disposition"] == "PASS"
                    and att.get("evidenceRead") is True and att.get("contextRead") is True
                    and att.get("applicability") == "CONFIRMED"
                    and not item.get("unreadSources") and item.get("dependencyDigests", {}) == mapping["dependencyDigests"],
                    "review does not explicitly confirm exact proposition, dependencies and applicability")
    quality.require(not any(f["severity"] in protocol.BLOCKING for f in item["findings"]),
                    "semantic review has material findings")
    quality.require({e.split("#", 1)[1] for e in mapping["evidence"]} <=
                    {p["passageId"] for p in item["passages"]}, "review omitted mapped evidence passages")
    command = "semantic-mapping:" + app.digest(proposal)
    checks = [c for c in result["checks"] if c.get("command") == command]
    quality.require(len(checks) == 1 and checks[0].get("kind") == "OTHER"
                    and checks[0].get("result") == "PASS", "missing exact semantic-equivalence attestation")
    detail = json.loads(checks[0]["detail"])
    quality.require(isinstance(detail, dict) and set(detail) == set(REVIEW_DIMENSIONS)
                    and all(isinstance(v, str) and v.strip() for v in detail.values()),
                    "independent reasoning required for each semantic dimension")
    return detail
