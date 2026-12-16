"""Append-only temporal review sidecars (ADR 0061).

Diagnostic contract only until the fenced temporal submission protocol binds the
reviewer's actual attestation payload. Never authorizes assessment reuse or PASS.
"""
import pathlib

from . import policy, protocol, queue

DIRECTORY = "docs/legal-knowledge/review/temporal-attestations"
VERSION = "1.0.0"


def attestation_id(attestation):
    return "ta-" + queue.sha(attestation)


def validate(att, schema, assessment, indexed, registry, snapshots, policies, digests, as_of):
    """Validate immutable provenance and return operational blockers, not legal approval."""
    from . import quality as q

    q.validate_schema(att, schema)
    q.require(att["assessmentId"] == q.assessment_id(assessment), "assessment digest mismatch")
    q.require(att["assessmentSha256"] == queue.sha(assessment), "assessment hash mismatch")
    for field in ("propositionId", "propositionDigest", "digestVersion", "dependencyDigests",
                  "originalResultReference", "originalResultSha256"):
        original = {"originalResultReference": "resultReference",
                    "originalResultSha256": "resultSha256"}.get(field, field)
        q.require(att[field] == assessment[original], f"{field}: assessment binding mismatch")
    q.require(att["policyVersion"] == assessment["policyVersion"] and att["policyVersion"] in policies,
              "policy binding mismatch")
    pid, digest = att["propositionId"], att["propositionDigest"]
    dimensions = {**assessment["dimensions"],
                  **{"productRelevance/" + k: v for k, v in assessment["productRelevance"].items()}}
    for name, binding in att["dimensionDigests"].items():
        q.require(name in dimensions and binding == queue.sha(dimensions[name]), "dimension binding mismatch")
    q.require(att["dimensionDigests"], "no bound dimensions")
    result = indexed[att["verificationResultReference"]]
    q.require(queue.sha(result) == att["verificationResultSha256"], "verification result digest mismatch")
    q.require(att["verificationResultReference"] != assessment["resultReference"], "original review is not independent temporal review")
    actor = result["actor"]
    session = att["reviewerSession"]
    q.require(result["phase"] != "IMPROVEMENT" and actor["role"] == "REVIEWER" and actor["sessionId"] == session,
              "not the linked reviewer")
    q.require(session != assessment["reviewerSession"] and
              session not in protocol.writers(indexed.values(), pid, digest), "temporal reviewer is not independent")
    q.require(protocol.result_policy(result) == att["policyVersion"] and
              actor["family"] in policies[att["policyVersion"]]["qualifyingFamilies"], "review policy mismatch")
    items = [i for i in result["items"] if i["propositionId"] == pid and i["inputSha256"] == digest]
    q.require(len(items) == 1, "verification result does not review exact proposition digest")
    item = items[0]
    reviewed = {p["passageId"] for p in item["passages"] if p["outcome"] != "BLOCKED"}
    result_sources = {s["sourceId"]: s["sourceSha256"] for s in result.get("sourceSnapshot", [])}
    original = q.day(assessment["asOf"])
    verified = q.day(att["verifiedOn"])
    through = q.day(att["verifiedThrough"])
    completed = protocol._instant(result["completedAt"]).date()
    q.require(original <= verified <= completed and original <= through <= verified,
              "verification freshness exceeds independent review date")
    q.require(q.day(att["verifiedOn"]) >= protocol._instant(indexed[assessment["resultReference"]]["completedAt"]).date(),
              "temporal review predates original assessment completion")
    expected = {pid, *att["dependencyDigests"]}
    q.require(set(att["epochs"]) <= expected, "epoch binds unrelated proposition")
    reasons = {"TEMPORAL_ATTESTATION_PUBLICATION_PROTOCOL_REQUIRED"}
    if q.day(as_of) < completed:
        reasons.add("TEMPORAL_ATTESTATION_AFTER_PROJECTION_DATE")
    if q.day(as_of) > through:
        reasons.add("TEMPORAL_ATTESTATION_EXPIRED")
    if digests.get(pid) != digest:
        reasons.add("PROPOSITION_DIGEST_CHANGED")
    if any(digests.get(k) != h or h is None for k, h in att["dependencyDigests"].items()):
        reasons.add("DEPENDENCY_DIGEST_CHANGED_OR_MISSING")
    if att["policyVersion"] != policy.current(policies)["policyVersion"]:
        reasons.add("POLICY_CHANGED")
    if set(att["epochs"]) != expected:
        reasons.add("TEMPORAL_COVERAGE_UNKNOWN")
    if att["continuity"] != "CONFIRMED" or att["blockers"] or item.get("unreadSources"):
        reasons.add("TEMPORAL_COVERAGE_UNKNOWN")
    if att["continuity"] == "DISPUTED":
        reasons.add("TEMPORAL_SOURCE_CONFLICT")
    if att["continuity"] != "CONFIRMED":
        q.require(att["blockers"], "unknown continuity must name blockers")
    for k, h in assessment["sourceDigests"].items():
        if h is None or registry.get(k, {}).get("sha256") != h:
            reasons.add("SOURCE_DIGEST_CHANGED_OR_MISSING")
    for record_id, epochs in att["epochs"].items():
        compiled = []
        for epoch in epochs:
            start = q.day(epoch["from"])
            end = q.day(epoch["until"]) if epoch["until"] is not None else q.datetime.date.max
            q.require(start < end, "empty or reversed epoch")
            supported = True
            for binding in epoch["evidence"]:
                passage = binding["passageId"]
                sid, digest = binding["sourceId"], binding["sourceSha256"]
                q.require(passage in reviewed and result_sources.get(sid) == digest,
                          "epoch evidence not bound by independent result")
                row = snapshots.get(passage) or {}
                source = registry.get(sid, {})
                if not (row.get("id") == passage and row.get("source") == sid
                        and row.get("sourceSha256") == digest and row.get("versionId") == binding["versionId"]
                        and row.get("status") == "VERIFIED" and row.get("authority") == source.get("authority")
                        and source.get("authority") in q.INTERVAL_AUTHORITIES and source.get("status") == "VERIFIED"
                        and source.get("sha256") == digest):
                    supported = False
            compiled.append((start, end, epoch, supported, epoch["evidence"]))
        _, interval_reasons = q.interval_projection(compiled, original, q.day(as_of))
        reasons.update(interval_reasons)
    return sorted(reasons)


def read_sidecars(root):
    """Read each file independently so malformed input is visible in the quality report."""
    import json
    rows, invalid = [], []
    for path in sorted((pathlib.Path(root) / DIRECTORY).rglob("*.json")):
        try:
            att = json.loads(path.read_bytes())
            if not isinstance(att, dict) or path.stem != attestation_id(att):
                raise ValueError("filename must be content-addressed attestation ID")
            rows.append((path, att))
        except (ValueError, TypeError) as exc:
            invalid.append({"file": str(path.relative_to(root)), "error": str(exc)})
    return rows, invalid


def report(rows, invalid, schema, assessments, indexed, registry, snapshots, policies, digests, as_of):
    entries = []
    for path, att in rows:
        try:
            assessment = assessments[att["assessmentId"]]
            reasons = validate(att, schema, assessment, indexed, registry, snapshots, policies, digests, as_of)
            entries.append({"id": path.stem, "assessmentId": att["assessmentId"],
                            "propositionId": att["propositionId"], "reasons": reasons,
                            "dimensions": sorted(att["dimensionDigests"]), "usable": False})
        except (ValueError, KeyError, TypeError, protocol.ProtocolError) as exc:
            invalid.append({"file": path.name, "error": str(exc)})
    return {"schemaVersion": VERSION, "entries": entries, "invalid": invalid}
