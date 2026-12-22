"""Conservative, read-only restoration of immutable LR7 assessments.

Only the trusted Factory executor may supply publication provenance. An offline
checkout, a sidecar filename, or an independent semantic result alone is not proof.
"""
from collections import defaultdict
from datetime import date, timedelta

from . import protocol, queue

REPAIRABLE = frozenset({"TEMPORAL_COVERAGE_UNKNOWN", "TEMPORAL_VERIFICATION_UNKNOWN"})
PUBLICATION_REQUIRED = "TEMPORAL_ATTESTATION_PUBLICATION_PROTOCOL_REQUIRED"
TEMPORAL_FINDINGS = frozenset({"CURRENCY", "TIME", "SCOPE", "ACTOR", "CONDITIONS",
                               "EXCEPTIONS", "AUTHORITY", "EVIDENCE", "COVERAGE", "GRAPH"})


def dimensions(a):
    return {**a["dimensions"], **{"productRelevance/" + k: v for k, v in a["productRelevance"].items()}}


def scope_binding(a):
    """Machine-comparable scope, including the original actor, jurisdiction and facts."""
    return "sha256:" + queue.sha({k: {f: d[f] for f in ("reviewedScope", "scenario", "canonicalId") if f in d}
                                  for k, d in dimensions(a).items()})


def candidate(a, temporal, att, indexed, raw, records, as_of, policies, registry):
    """Called only after structural freshness, sidecar validation and publication proof.

    An entire assessment is restored or none of it is. Partial sidecars cannot
    silently renew uncovered dimensions or findings. Dates remain half-open.
    """
    from . import quality as q

    original, evaluated = q.day(a["asOf"]), q.day(as_of)
    bound = {a["propositionId"], *a["dependencyDigests"]}
    if att["dimensionDigests"] != {k: queue.sha(v) for k, v in dimensions(a).items()}:
        return None
    if not att["dimensionDigests"] or att["applicabilityScope"] != scope_binding(a):
        return None
    scenario = a["dimensions"].get("applicability", {}).get("scenario", {})
    if att["jurisdiction"] == "UNKNOWN" or (scenario and scenario.get("jurisdiction") != att["jurisdiction"]):
        return None
    if set(att["epochs"]) != bound or any(records.get(pid, {}).get("structural") != "PASS"
                                          or records.get(pid, {}).get("graph") != "PASS" for pid in bound):
        return None
    verification = indexed[att["verificationResultReference"]]
    item = next(i for i in verification["items"] if i["propositionId"] == a["propositionId"]
                and i["inputSha256"] == a["propositionDigest"])
    if (item.get("dependencyDigests", {}) != a["dependencyDigests"]
            or item.get("disposition") == "CONFLICT" or item.get("unreadSources")
            or any(f["code"] in TEMPORAL_FINDINGS and f["severity"] in protocol.BLOCKING
                   and f["resolution"] in ("OPEN", "BOUNDED") for f in item.get("findings", []))):
        return None
    reviewed_sources = {s["sourceId"]: s["sourceSha256"] for s in verification.get("sourceSnapshot", [])}
    if not a["sourceDigests"] or any(not h or reviewed_sources.get(s) != h for s, h in a["sourceDigests"].items()):
        return None
    # Match the exact-binding contract introduced by PR #833. Legacy sidecars
    # without explicit source and policy content digests remain diagnostic.
    expected_sources = {**a["sourceDigests"], **reviewed_sources}
    if (att.get("sourceDigests") != expected_sources
            or att.get("policySha256") != queue.sha(policies[a["policyVersion"]])
            or any(not h or registry.get(s, {}).get("sha256") != h
                   or registry.get(s, {}).get("status") != "VERIFIED"
                   for s, h in expected_sources.items())):
        return None
    through = q.day(att["verifiedThrough"])
    if through < evaluated or evaluated <= original:
        return None
    ends = [through + timedelta(days=1)] if through < date.max else []
    # Respect all known boundaries even if the historical engine lacked coverage.
    for boundary in temporal.get("boundaries", []):
        when = q.day(boundary["date"])
        if original < when <= evaluated:
            return None
        if when > evaluated:
            ends.append(when)
    selected = {}
    for pid in sorted(bound):
        epochs = att["epochs"][pid]
        compiled = [(q.day(e["from"]), q.day(e["until"]) if e["until"] else date.max,
                     e, True, e["evidence"]) for e in epochs]
        epoch, reasons = q.interval_projection(compiled, original, evaluated)
        if reasons or epoch is None:
            return None
        # Independently verified evidence must cover the individual record, not
        # just some other dependency in the same attestation.
        evidence_sources = {(e["sourceId"], e["sourceSha256"]) for e in epoch["evidence"]}
        record_sources = {(e["sourceId"], e["sourceSha256"]) for e in raw[pid].get("evidence", [])}
        if not record_sources or not record_sources & evidence_sources:
            return None
        known = temporal.get("verifiedIntervalsByProposition", {}).get(pid)
        if known and any(known.get(k) != epoch[k] for k in ("legalForce", "application", "condition")):
            return None
        lv = raw[pid].get("legalValidity") or {}
        if lv.get("transitional"):
            return None
        for key in q.TEMPORAL_KEYS:
            field = lv.get(key) or {}
            if field.get("status") != "KNOWN":
                continue
            when = q.day(field["value"])
            if original < when <= evaluated:
                return None
            if when > evaluated:
                ends.append(when)
            if ((key == "entryIntoForce" and evaluated < when or key == "repeal" and evaluated >= when)
                    and epoch["legalForce"] == "IN_FORCE"):
                return None
            if ((key == "applicationFrom" and evaluated < when or key == "applicationUntil" and evaluated >= when)
                    and epoch["application"] == "APPLICABLE"):
                return None
        if pid == a["propositionId"]:
            force = a["dimensions"].get("legalForce", {}).get("value")
            applicability = a["dimensions"].get("applicability", {}).get("value")
            if force not in (None, "UNKNOWN", epoch["legalForce"]):
                return None
            if (applicability == "VERIFIED" and epoch["application"] != "APPLICABLE"
                    or applicability == "NOT_APPLICABLE" and epoch["application"] != "NOT_APPLICABLE"):
                return None
        for start, end, e, _, _ in compiled:
            if start > evaluated:
                ends.append(start)
            if e["until"] is not None and end > evaluated:
                ends.append(end)
        selected[pid] = epoch
    # Freshness is inclusive but never open-ended for a temporal sidecar.
    until = min(ends) if ends else date.max
    if until <= evaluated:
        return None
    start = max(original, protocol._instant(verification["completedAt"]).date())
    if not start <= evaluated:
        return None
    return {"from": start.isoformat(), "until": until.isoformat()}, selected


def restore(by_pid, report, sidecars, indexed, raw, records, as_of, authenticate=None, *, policies, registry):
    """Project verified reuse without mutating immutable assessment/result objects.

    Authentication is an executor-internal capability, never a request parameter.
    Reports with no provenance provider retain the previous fail-closed behavior.
    """
    from . import quality as q

    restored, propositions = set(), set()
    if authenticate is None or report["invalid"]:
        return restored, propositions
    by_id = defaultdict(list)
    paths = defaultdict(list)
    for path, att in sidecars:
        paths[path.stem].append((path, att))
    for diagnostic in report["entries"]:
        ident = diagnostic["id"]
        matches = paths[ident]
        if len(matches) != 1:
            continue
        path, att = matches[0]
        if not authenticate(path, att):
            continue
        diagnostic["reasons"] = sorted(set(diagnostic["reasons"]) - {PUBLICATION_REQUIRED})
        diagnostic["publicationVerified"] = True
        diagnostic["projection"] = "BLOCKED"
        by_id[diagnostic["assessmentId"]].append((diagnostic, att))
    for pid, entries in sorted(by_pid.items()):
        for entry in entries:
            a, temporal = entry["assessment"], entry["temporalValidity"]
            reasons = set(entry["staleReasons"])
            # No structural drift, crossed boundary, uncertain evidence or
            # original/future review may be overridden by restoration.
            if (not reasons or not reasons <= REPAIRABLE
                    or reasons != set(temporal["reasons"]) or temporal["evaluatedAsOf"] != as_of):
                continue
            alternatives = []
            contested = False
            for diagnostic, att in sorted(by_id[entry["id"]], key=lambda x: x[0]["id"]):
                blockers = set(diagnostic["reasons"])
                if "TEMPORAL_ATTESTATION_AFTER_PROJECTION_DATE" in blockers:
                    continue
                if blockers == {"TEMPORAL_ATTESTATION_EXPIRED"}:
                    continue
                if blockers:
                    contested = True
                    continue
                projection = candidate(a, temporal, att, indexed, raw, records, as_of, policies, registry)
                if projection is None:
                    contested = True
                    diagnostic["reasons"].append("TEMPORAL_RESTORATION_BINDING_INCOMPLETE")
                    continue
                alternatives.append((diagnostic, att, projection))
            if not alternatives:
                continue
            # Different current authenticated epoch payloads/scopes are not
            # resolved by recency, by unioning partial reviews, or by voting.
            signatures = {queue.sha({"epochs": att["epochs"], "jurisdiction": att["jurisdiction"],
                                     "scope": att["applicabilityScope"]}) for _, att, _ in alternatives}
            if contested or len(signatures) != 1:
                for diagnostic, _, _ in alternatives:
                    diagnostic["reasons"].append("TEMPORAL_RESTORATION_CONTESTED")
                continue
            window = {"from": max(p[0]["from"] for _, _, p in alternatives),
                      "until": min(p[0]["until"] for _, _, p in alternatives)}
            entry["staleReasons"] = []
            entry["temporalValidity"] = {**temporal, "status": "VALID", "reasons": [],
                                          "evidenceBoundReuseInterval": window,
                                          "verifiedIntervalsByProposition": alternatives[0][2][1],
                                          "restoredFromAttestations": [d["id"] for d, _, _ in alternatives],
                                          "temporalAttestationVerifiedThrough": min(
                                              att["verifiedThrough"] for _, att, _ in alternatives)}
            if q.assessment_current(entry, as_of):
                restored.add(entry["id"])
                propositions.add(pid)
                for diagnostic, _, _ in alternatives:
                    diagnostic["usable"] = True
                    diagnostic["projection"] = "RESTORED"
    return restored, propositions
