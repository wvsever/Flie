"""Read-only, deterministic source recheck routing."""
import re

from . import protocol, queue, pilot


def missing_labels(item, sidecar=None):
    labels = set(item.get("unreadSources", []))
    labels.update(f["missingSource"] for f in item.get("findings", [])
                  if f.get("missingSource") and f["resolution"] == "OPEN")
    if sidecar:
        for d in list(sidecar["dimensions"].values()) + list(sidecar["productRelevance"].values()):
            labels.update(d["missingSources"])
    return labels


def result_ref(name):
    return name if "/" in name else queue.RESULTS + "/" + name


def validate_links(a, result, item, indexed, passages, raw):
    """Only independent, evidence-backed explicit dispositions supersede blockers."""
    reasons, seen = [], set()
    for link in a.get("sourceRechecks", []):
        ref = link["resultReference"]
        if ref in seen or ref == a["resultReference"] or ref not in indexed:
            raise ValueError("invalid or duplicate source recheck reference")
        seen.add(ref)
        old = indexed[ref]
        if (queue.sha(old) != link["resultSha256"] or old["phase"] == "IMPROVEMENT"
                or old["actor"]["sessionId"] == result["actor"]["sessionId"]
                or protocol._instant(old["completedAt"]) >= protocol._instant(result["completedAt"])):
            raise ValueError("source recheck must link an earlier independent review")
        prior = [i for i in old["items"] if i["propositionId"] == a["propositionId"]
                 and i["inputSha256"] == a["propositionDigest"]]
        if len(prior) != 1 or not missing_labels(prior[0]):
            raise ValueError("source recheck must link a source-blocked review of this digest")
        previous = prior[0]
        if previous["disposition"] in ("CONFLICT", "NEEDS_HUMAN"):
            raise ValueError("source recheck cannot clear conflicts or human escalation")
        if missing_labels(item, a) or item["disposition"] not in ("PASS", "CORRECT", "SPLIT", "MERGE", "SUPERSEDE"):
            raise ValueError("source recheck must explicitly complete the source review")
        if set(link["reviewedBlockers"]) != missing_labels(previous):
            raise ValueError("source recheck must account for every previous source blocker")
        read = {p["passageId"] for p in item["passages"] if p["outcome"] != "BLOCKED"}
        snapshot = {s["sourceId"]: s["sourceSha256"] for s in result["sourceSnapshot"]}
        if not link["sourceIds"]:
            raise ValueError("source recheck requires reviewed sources")
        for sid in link["sourceIds"]:
            if not snapshot.get(sid) or a["sourceDigests"].get(sid) != snapshot[sid]:
                raise ValueError("source recheck source must bind reviewed digest")
            if not any(passages.get(p) == sid for p in read):
                reasons.append("RECHECK_SOURCE_PASSAGE_NOT_INDEXED")
        old_findings = {f["id"]: f for f in previous["findings"]
                        if f["severity"] in protocol.BLOCKING and f["resolution"] in ("OPEN", "BOUNDED")}
        new_findings = {f["id"]: f for f in item["findings"]}
        mapping = link["findingMap"]
        if set(mapping) != set(old_findings) or len(set(mapping.values())) != len(mapping):
            raise ValueError("source recheck must account for every old material finding individually")
        evidence = {e["id"] for e in raw.get(a["propositionId"], {}).get("evidence", [])}
        for old_id, new_id in mapping.items():
            f, g = old_findings[old_id], new_findings.get(new_id)
            if (not g or g["code"] != f["code"] or g["path"] != f["path"]
                    or g["severity"] not in protocol.BLOCKING
                    or f["severity"] == "CRITICAL" and g["severity"] != "CRITICAL"):
                raise ValueError("source recheck material finding identity/severity mismatch")
            if g["resolution"] == "OPEN" and not any(s["findingId"] == new_id for s in a["findingSubcodes"]):
                raise ValueError("carried open finding must retain a structured finding link")
            if g["resolution"] != "OPEN":
                refs = set(g.get("resolutionEvidence", []))
                if not g.get("resolutionNote", "").strip() or not refs:
                    raise ValueError("non-open recheck finding needs evidence and justification")
                if not refs <= read | evidence:
                    reasons.append("RECHECK_RESOLUTION_EVIDENCE_MISSING")
    return reasons


def candidate_sources(labels, bindings, sources, indexed):
    """Exact identifiers only; availability never establishes legal correctness."""
    candidates = {}
    for sid in indexed:
        source = sources.get(sid, {})
        digest = source.get("sha256")
        if sid not in indexed or not isinstance(digest, str) or not protocol.SHA.fullmatch(digest):
            continue
        if not (sid in bindings and bindings[sid] != digest or any(
                re.search(r"(?<![A-Za-z0-9_-])" + re.escape(sid) + r"(?![A-Za-z0-9_-])", label)
                for label in labels)):
            continue
        candidates[sid] = {"sourceId": sid, "sourceSha256": digest, "indexSha256": indexed[sid]}
    return [candidates[k] for k in sorted(candidates)]


def packages(items, kind, as_of=None):
    """Stable content-bound packages of at most ten, independent of caller."""
    out = []
    for start in range(0, len(items), 10):
        batch = items[start:start + 10]
        members = [{"id": i["id"], "digest": i["currentDigest"]} for i in batch]
        work = [{"id": i["id"], "targets": i["recheckTargets"]} for i in batch]
        scope = kind + ":" + queue.sha(work)
        version = protocol.CURRENT_PROTOCOL_VERSION
        out.append({"packageId": pilot.package_id(scope, [(m["id"], m["digest"]) for m in members], version),
                    "scope": scope, "protocolVersion": version, "members": members,
                    "assessmentAsOf": as_of, "recheckTargets": work})
    return out
