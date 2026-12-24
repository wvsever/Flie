"""Read-only, deterministic source recheck routing."""
import re
import hashlib
import json
from urllib.parse import urlsplit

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
        # Labels named only in the earlier assessment sidecar may be added. Remediation
        # planning clears that review only once every sidecar label is listed here too.
        if not missing_labels(previous) <= set(link["reviewedBlockers"]):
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


def instrument_labels(labels):
    """Explicit statutory identifiers are review leads, not proof of legal version."""
    out = set()
    for label in labels:
        out.update("BE:NUMAC:" + x.upper() for x in re.findall(
            r"\bNUMAC\s*[:=]?\s*(\d{4}[A-Za-z0-9]\d{5})\b", label, re.I))
        out.update("EU:CELEX:" + x.upper() for x in re.findall(
            r"\bCELEX\s*[:=]?\s*(3\d{4}[RLD]\d{4})\b", label, re.I))
        for kind, year, number in re.findall(
                r"\b(Regulation|Directive|Decision|Verordening|Richtlijn|Règlement)\s*\((?:EU|UE)\)\s*(\d{4})/(\d{1,4})\b",
                label, re.I):
            letter = {"regulation":"R", "directive":"L", "decision":"D",
                      "verordening":"R", "richtlijn":"L", "règlement":"R"}[kind.casefold()]
            out.add(f"EU:CELEX:3{year}{letter}{int(number):04d}")
    return out


def registered_instrument(row):
    from . import sourcecoverage
    if row.get("status") not in sourcecoverage.AUTHORITATIVE or row.get("authority") not in {"LEGISLATION", "CAO"}:
        return None
    explicit = sourcecoverage.instrument(row)
    if explicit:
        return explicit
    # Official Cellar manifestation URLs use UUIDs instead of CELEX. Only use
    # a leading, exact instrument citation in the approved register title;
    # never use later citations to amended acts or fuzzy title similarity.
    url = urlsplit(row.get("url") or "")
    title = row.get("title", "")
    if url.scheme == "https" and url.hostname == "codex.vlaanderen.be":
        # Codex document IDs are not NUMACs. A reviewed register entry can
        # explicitly identify its own instrument with a single delimited NUMAC.
        # This is a reassessment lead only, not manifestation equivalence.
        ids = re.findall(r", NUMAC (\d{4}[A-Za-z0-9]\d{5})(?=,|$)", title, re.I)
        return "BE:NUMAC:" + ids[0].upper() if len(ids) == 1 else None
    if url.hostname != "publications.europa.eu" or not url.path.startswith("/resource/cellar/"):
        return None
    match = re.match(r"^(?:(?:Commission|Council)\s+)?(?:(?:Implementing|Delegated)\s+)?"
                     r"(Regulation|Directive|Decision)\s*\(EU\)\s*(\d{4})/(\d{1,4})(?!\d)", title, re.I)
    keys = instrument_labels([match.group(0)]) if match else set()
    return next(iter(keys)) if len(keys) == 1 else None


def indexed_catalog(root, snapshot_sources, manifest_rows=None):
    """Bind available recheck candidates to the existing registry and extracted index."""
    from . import sourcecoverage
    from pathlib import Path
    root = Path(root)
    registry = root / queue.SOURCES
    if not registry.is_file():
        return {}, {}
    if manifest_rows is None:
        manifest_rows = sourcecoverage.manifest(root) if (root / "scripts/legal-sources.ts").is_file() else []
    listed = {row["id"]: row for row in manifest_rows}
    sources, indexed = {}, {}
    for line in registry.read_text(encoding="utf-8").splitlines():
        if not line.strip():
            continue
        row = json.loads(line)
        sid = row["id"]
        saved = listed.get(sid, {})
        digest = snapshot_sources.get(sid, {}).get("sha256")
        if (not digest or row.get("sha256") != digest or saved.get("sha256") != digest
                or row.get("extraction") != "EXTRACTED" or not row.get("passages")):
            continue
        file = saved.get("file")
        if (not file or Path(file).name != file or not (root / "legal-sources" / file).is_file()
                or (root / "legal-sources" / file).is_symlink()):
            continue
        index = root / "docs/legal-knowledge/generated/passages" / (sid + ".jsonl")
        if not index.is_file() or index.is_symlink() or not index.stat().st_size:
            continue
        sources[sid] = dict(snapshot_sources[sid], instrumentId=registered_instrument(saved),
                            registeredUrl=saved.get("url"))
        with index.open("rb") as stream:
            indexed[sid] = hashlib.file_digest(stream, "sha256").hexdigest()
    return sources, indexed


class CandidateIndex:
    """Request-local inverted index of the exact digest-bound candidate catalog."""
    def __init__(self, sources, indexed):
        self.rows = {}
        self.instruments = {}
        self.urls = {}
        self.unusual = {}
        for sid, index_digest in indexed.items():
            source = sources.get(sid, {})
            digest = source.get("sha256")
            if not isinstance(digest, str) or not protocol.SHA.fullmatch(digest):
                continue
            self.rows[sid] = {"sourceId": sid, "sourceSha256": digest, "indexSha256": index_digest}
            if source.get("instrumentId"):
                self.instruments.setdefault(source["instrumentId"], set()).add(sid)
            if source.get("registeredUrl"):
                self.urls.setdefault(source["registeredUrl"], set()).add(sid)
            if not re.fullmatch(r"[A-Za-z0-9_-]+", sid):
                # Preserve the original boundary rule even for unusual catalog IDs.
                self.unusual[sid] = re.compile(r"(?<![A-Za-z0-9_-])" + re.escape(sid) + r"(?![A-Za-z0-9_-])")

    def candidates(self, labels, bindings):
        """Exact identifiers only; availability never establishes legal correctness."""
        labels = tuple(labels)
        hits = {sid for sid, digest in bindings.items()
                if sid in self.rows and self.rows[sid]["sourceSha256"] != digest}
        for instrument in instrument_labels(labels):
            hits.update(self.instruments.get(instrument, ()))
        for label in labels:
            for url in re.findall(r'https://[^\s<>"\']+', label):
                hits.update(self.urls.get(url.rstrip(".,;:)]"), ()))
            # The original negative lookaround requires an entire ASCII ID token.
            hits.update(token for token in re.findall(r"[A-Za-z0-9_-]+", label) if token in self.rows)
            hits.update(sid for sid, pattern in self.unusual.items() if pattern.search(label))
        # Return fresh dictionaries so callers cannot mutate the request-local index.
        return [dict(self.rows[sid]) for sid in sorted(hits)]


def candidate_sources(labels, bindings, sources, indexed):
    """Compatibility entry point; repeated callers should reuse a CandidateIndex."""
    return CandidateIndex(sources, indexed).candidates(labels, bindings)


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

def discovery(plan, source_ids=None):
    """Filter the existing planner's source-bound rechecks, without changing package identity.

    None means all matching indexed sources, including older acquisitions that an
    agent may have missed. Explicit IDs restrict selection, not the package's
    complete evidence context.
    """
    selected = None if source_ids is None else set(source_ids)
    items = []
    matched = set()
    for item in plan["items"]:
        ids = {s["sourceId"] for t in item["recheckTargets"] for s in t["sources"]}
        hits = ids if selected is None else ids & selected
        if hits:
            items.append(item)
            matched.update(hits)
    affected = {i["id"] for i in items}
    packages = [p for p in plan["recheckPackages"] if any(m["id"] in affected for m in p["members"])]
    dispatchable = affected & {m["id"] for p in packages for m in p["members"]}
    return {"dispatchablePropositionIds": sorted(dispatchable),
            "nonDispatchablePropositionIds": sorted(affected - dispatchable),
            "baseCommit": plan["baseCommit"], "asOf": plan["asOf"],
            "sourceIds": sorted(matched if selected is None else selected),
            "matchedSourceIds": sorted(matched), "allIndexedSources": selected is None,
            "items": items, "packages": [], "recheckPackages": packages}
