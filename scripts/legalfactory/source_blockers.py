"""Versioned, read-only LR7 source diagnostics. Never attest legal correctness or grant readiness."""
import collections
import json
import pathlib

VERSION = "1.0.0"
RESOLUTIONS = {
    "SOURCE_NOT_DOWNLOADED": "ACQUIRE_REGISTERED_ARCHIVE_CONTENT",
    "SOURCE_NOT_INDEXED": "BUILD_OR_REPAIR_PASSAGE_INDEX",
    "SOURCE_NOT_REVIEWED": "INDEPENDENT_SOURCE_CONTEXT_REVIEW",
    "SOURCE_VERSION_MISSING": "LOCATE_AND_BIND_REQUIRED_SOURCE_VERSION",
    "AMENDMENT_CHAIN_INCOMPLETE": "VERIFY_COMPLETE_AMENDMENT_CHAIN",
    "IMPLEMENTING_INSTRUMENT_MISSING": "IDENTIFY_AND_VERIFY_IMPLEMENTING_INSTRUMENT",
    "LEGAL_FORCE_UNVERIFIED": "VERIFY_LEGAL_FORCE_AND_TRANSITIONS",
    "EVIDENCE_NOT_LINKED": "REPAIR_EVIDENCE_BINDINGS",
    "SOURCE_IDENTITY_UNVERIFIED": "VERIFY_AUTHORITATIVE_SOURCE_IDENTITY",
    "SOURCE_CONFLICT": "INDEPENDENTLY_RESOLVE_SOURCE_CONFLICT",
    "UNKNOWN": "INVESTIGATE_WITHOUT_ASSUMING_ABSENCE",
}
# New, explicitly attested semantic subcodes. Physical archive absence is never
# derived from a reviewer subcode. The primary finding remains authoritative.
SEMANTIC_SUBCODES = {
    "AMENDMENT_CHAIN_INCOMPLETE": ["CURRENCY", "COVERAGE", "EVIDENCE"],
    "IMPLEMENTING_INSTRUMENT_MISSING": ["EVIDENCE", "COVERAGE"],
    "SOURCE_IDENTITY_UNVERIFIED": ["EVIDENCE", "AUTHORITY"],
}
LEGACY_SUBCODES = {"CONTRADICTORY_SOURCES": "SOURCE_CONFLICT",
                   "INCORRECT_LEGAL_FORCE": "LEGAL_FORCE_UNVERIFIED"}


def stable(value):
    return json.dumps(value, sort_keys=True, ensure_ascii=False)


class Catalog:
    """Source registration, local archive and generated passage index are separate facts."""

    def __init__(self, root):
        self.root = pathlib.Path(root)
        self.registry = {}
        self.registry_path = self.root / "docs/legal-knowledge/generated/sources.jsonl"
        self.index_dir = self.root / "docs/legal-knowledge/generated/passages"
        if self.registry_path.is_file():
            for line in self.registry_path.read_text(encoding="utf-8").splitlines():
                if line.strip():
                    entry = json.loads(line)
                    if entry["id"] in self.registry:
                        raise ValueError("ambiguous source identity: " + entry["id"])
                    self.registry[entry["id"]] = entry
        self._indexes = {}
        self._archive = {}

    def archive_present(self, sid):
        if sid not in self._archive:
            filename = self.registry.get(sid, {}).get("file")
            if not filename:
                self._archive[sid] = None
            else:
                base = (self.root / "legal-sources").resolve()
                path = (base / filename).resolve()
                self._archive[sid] = path.is_file() if path.is_relative_to(base) else None
        return self._archive[sid]

    def index(self, sid):
        if sid not in self._indexes:
            path = self.index_dir / (sid + ".jsonl")
            if not path.resolve().is_relative_to(self.index_dir.resolve()):
                return {}
            self._indexes[sid] = {
                entry["id"]: entry for entry in
                (json.loads(line) for line in path.read_text(encoding="utf-8").splitlines() if line.strip())
            } if path.is_file() else {}
        return self._indexes[sid]

    def provision(self, sid, passage):
        p = self.index(sid).get(passage, {}) if sid else {}
        return " ".join(x for x in (p.get("article"), p.get("paragraph")) if x) or p.get("heading") or p.get("locator") or None


def project(pid, raw, catalog, entries, indexed, *, historical=False):
    """Project direct evidence and current assessment-bound dependency/source gaps.

    Current entries must already have passed the caller's assessment-current check.
    Historical mode emits review-reported observations only, never current archive
    or dependency assertions. Legacy free-text missingSources never prove absence.
    """
    rows = []
    p = raw[pid]

    def add(code, sid=None, reference=None, provision=None, evidence=(), severity="MAJOR",
            scope="proposition", dependency=None, basis="SNAPSHOT_OBSERVATION"):
        rows.append({"code": code, "propositionId": pid, "sourceId": sid,
                     "sourceReference": reference, "legalProvision": provision,
                     "dependencyPropositionId": dependency, "scope": scope,
                     "supportingEvidence": list(evidence), "severity": severity,
                     "recommendedResolution": RESOLUTIONS[code], "classificationBasis": basis})

    def inspect(sid, evidence, provision=None, dependency=None, expected_hash=None, passage=None, version=None):
        reg = catalog.registry.get(sid)
        fields = dict(sid=sid, reference=sid, provision=provision, evidence=evidence, dependency=dependency)
        if reg is None:
            fields["evidence"] = [*evidence, {"kind": "SOURCE_REGISTRY_LOOKUP", "sourceId": sid,
                                             "registered": False,
                                             "registryPresent": catalog.registry_path.is_file()}]
            add("SOURCE_IDENTITY_UNVERIFIED", **fields)
            return
        present = catalog.archive_present(sid)
        index = catalog.index(sid)
        fields["evidence"] = [*evidence, {
            "kind": "SOURCE_SNAPSHOT", "registryPath": "docs/legal-knowledge/generated/sources.jsonl",
            "sourceId": sid, "registeredSha256": reg.get("sha256"), "archiveFile": reg.get("file"),
            "archivePresent": present, "indexPath": "docs/legal-knowledge/generated/passages/" + sid + ".jsonl",
            "indexedPassages": len(index), "requestedPassage": passage,
            "requestedPassagePresent": passage in index if passage else None,
            "requestedVersion": version, "requestedSha256": expected_hash,
        }]
        if present is False:
            add("SOURCE_NOT_DOWNLOADED", **fields)
        elif present is True and not index:
            add("SOURCE_NOT_INDEXED", **fields)
        if expected_hash and reg.get("sha256") != expected_hash:
            # The required version is absent from this identity's registered snapshot,
            # not necessarily absent from every archive or public source.
            add("SOURCE_VERSION_MISSING", **fields)
        if version and index and not any(x.get("versionId") == version for x in index.values()):
            add("SOURCE_VERSION_MISSING", **fields)
        if index and passage and (passage not in index or
                                 (version and index[passage].get("versionId") != version)):
            add("EVIDENCE_NOT_LINKED", **fields)

    def bindings(subject, dependency=None):
        prop = raw.get(subject, {})
        for e in prop.get("evidence", []):
            sid, passage = e.get("sourceId"), e.get("passageId")
            proof = [{"kind": "PROPOSITION_EVIDENCE", "propositionId": subject,
                      "evidenceId": e.get("id"), "passageId": passage,
                      "expectedSha256": e.get("sourceSha256"), "versionId": e.get("versionId")}]
            provision = catalog.provision(sid, passage)
            if not sid or not passage:
                add("EVIDENCE_NOT_LINKED", sid=sid, provision=provision, evidence=proof, dependency=dependency)
            if sid:
                inspect(sid, proof, provision, dependency, e.get("sourceSha256"), passage, e.get("versionId"))
        if subject in raw and not prop.get("evidence"):
            add("EVIDENCE_NOT_LINKED", evidence=[{"kind": "PROPOSITION_FIELD", "propositionId": subject,
                                                  "path": "/evidence", "observed": "EMPTY_OR_ABSENT"}],
                dependency=dependency)

    if not historical:
        bindings(pid)
        for dependency in sorted({d for entry in entries for d in entry["assessment"].get("dependencyDigests", {})}):
            if dependency != pid:
                bindings(dependency, dependency)
    for entry in entries:
        a = entry["assessment"]
        result = indexed[a["resultReference"]]
        item = next(i for i in result["items"] if i["propositionId"] == pid and i["inputSha256"] == a["propositionDigest"])
        provenance = {"kind": "INDEPENDENT_REVIEW", "assessmentId": entry["id"],
                      "resultReference": a["resultReference"], "reviewerSession": a["reviewerSession"]}
        known = {e["id"]: e for e in p.get("evidence", [])}

        def review_gap(code, reference, detail, scope, severity="MAJOR", refs=()):
            # Exact registered identity only: do not fuzzy-match titles or citations.
            sid = reference if reference in catalog.registry else None
            related = [known[r] for r in refs if r in known]
            if not reference and len({e["sourceId"] for e in related}) == 1:
                sid = related[0]["sourceId"]
            provisions = sorted({v for e in related if e.get("sourceId") == sid
                                 if (v := catalog.provision(sid, e.get("passageId")))})
            evidence = [{**provenance, **detail, "evidenceRefs": list(refs),
                         "relatedSourceIds": sorted({e["sourceId"] for e in related})}]
            add(code, sid=sid, reference=reference, provision="; ".join(provisions) or None,
                evidence=evidence, scope=scope, severity=severity, basis="REVIEW_REPORTED")
            if reference and not sid:
                add("SOURCE_IDENTITY_UNVERIFIED", reference=reference, evidence=evidence, scope=scope,
                    severity=severity, basis="REVIEW_REPORTED")
            if sid and not historical:
                inspect(sid, evidence, "; ".join(provisions) or None)

        for reference in item.get("unreadSources", []):
            review_gap("SOURCE_NOT_REVIEWED", reference, {"path": "/unreadSources"}, "review")
        for group in ("dimensions", "productRelevance"):
            for name, dimension in a[group].items():
                scope = group + "/" + name
                for reference in dimension["missingSources"]:
                    review_gap("UNKNOWN", reference, {"path": "/" + scope + "/missingSources"},
                               scope, refs=dimension["evidenceRefs"])
                if group == "dimensions" and name == "legalForce" and dimension["value"] == "UNKNOWN":
                    review_gap("LEGAL_FORCE_UNVERIFIED", None, {"path": "/dimensions/legalForce", "value": "UNKNOWN"},
                               scope, refs=dimension["evidenceRefs"])
                if group == "dimensions" and name == "evidenceCompleteness" and dimension["value"] == "CONTRADICTORY":
                    review_gap("SOURCE_CONFLICT", None, {"path": "/dimensions/evidenceCompleteness", "value": "CONTRADICTORY"},
                               scope, refs=dimension["evidenceRefs"])
        subcodes = collections.defaultdict(set)
        for link in a["findingSubcodes"]:
            subcodes[link["findingId"]].add(link["subcode"])
        for f in item["findings"]:
            if f["resolution"] not in ("OPEN", "BOUNDED"):
                continue
            codes = {s for s in subcodes[f["id"]] if s in SEMANTIC_SUBCODES}
            codes |= {LEGACY_SUBCODES[s] for s in subcodes[f["id"]] if s in LEGACY_SUBCODES}
            if f.get("missingSource") and not codes:
                codes.add("UNKNOWN")
            for code in sorted(codes):
                review_gap(code, f.get("missingSource"), {"findingId": f["id"], "path": f["path"],
                           "explanation": f["explanation"]}, "finding", f["severity"], f.get("evidenceIds", []))
        # Explicit source bindings may refer to a source outside direct evidence.
        if not historical:
            for sid, digest in sorted(a.get("sourceDigests", {}).items()):
                inspect(sid, [{**provenance, "path": "/sourceDigests", "expectedSha256": digest}], expected_hash=digest)
    return [v for _, v in sorted({stable(r): r for r in rows}.items())]


def historical_project(pid, raw, catalog, entries, indexed, *, current_digest, as_of):
    """Retain stale review-reported source leads for the same proposition revision.

    Entries are structurally validated by the quality projection. A stale
    observation is not a current blocker, source verification or claim input.
    Exclude future reviews and different proposition digests. Do not infer
    physical archive absence or replay snapshot observations from stale data.
    """
    rows = []
    for entry in entries:
        a = entry["assessment"]
        reasons = sorted(set(entry.get("staleReasons", [])))
        if not reasons or a["propositionDigest"] != current_digest or a["asOf"] > as_of:
            continue
        temporal = entry.get("temporalValidity", {})
        if (temporal.get("reviewCompletedOn", "9999-12-31") > as_of
                or {"AFTER_PROJECTION_DATE", "REVIEW_AFTER_PROJECTION_DATE"} & set(reasons)):
            continue
        for row in project(pid, raw, catalog, [entry], indexed, historical=True):
            rows.append({**row, "classificationBasis": "HISTORICAL_REVIEW_REPORTED",
                         "assessmentId": entry["id"], "assessmentAsOf": a["asOf"],
                         "assessmentStaleReasons": reasons,
                         "currentBlockerConfirmed": False,
                         "remediationAuthorized": False})
    return [v for _, v in sorted({stable(r): r for r in rows}.items())]


def counts(rows, field="sourceBlockerDiagnostics"):
    return dict(sorted(collections.Counter(b["code"] for r in rows for b in r.get(field, [])).items()))
