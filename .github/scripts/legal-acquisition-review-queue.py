"""Project the outstanding review handoff without accepting any document.

Artifact expiry is expected, not a live availability guarantee. The archive
registry is authoritative; candidate metadata is never legal-force evidence.
"""
import argparse
import collections
import datetime as dt
import json
import importlib.util
import pathlib
import re


ROOT = pathlib.Path(__file__).resolve().parents[2]


def reviewed_manifests(root):
    """Read published review records, not acquisition manifests or legacy approvals."""
    out, diagnostics = [], []
    for path in sorted((root / "docs").glob("legal-acquisition-reviewed-*.json")):
        try:
            manifest = json.loads(path.read_text(encoding="utf-8"))
            if not isinstance(manifest, dict) or manifest.get("schemaVersion") != "1.0.0":
                diagnostics.append({"path": path.name, "status": "LEGACY_OR_UNSUPPORTED_REVIEW_SCHEMA"})
                continue
            if not isinstance(manifest.get("sources"), list):
                raise ValueError("review sources must be a list")
            out.append((path.name, manifest))
        except (OSError, ValueError, TypeError):
            diagnostics.append({"path": path.name, "status": "INVALID_REVIEW_MANIFEST"})
    return out, diagnostics


def published_reviews(manifests, artifact, candidate):
    """Exact transport binding plus the existing reviewed importer contract.

    This is a read-only handoff. The actual artifact bytes, reviewer provenance,
    extraction, privacy and all archive/index checks remain mandatory at import.
    """
    if not artifact or not candidate:
        return []
    run_id = artifact.get("runId")
    if (not isinstance(run_id, str) or not re.fullmatch(r"[0-9]+", run_id)
            or artifact.get("artifactName") != "legal-source-candidates"
            or type(artifact.get("bytes")) is not int or artifact["bytes"] <= 0):
        return []
    spec = importlib.util.spec_from_file_location(
        "reviewed_import_contract", pathlib.Path(__file__).with_name("import-reviewed-legal-sources.py"))
    importer = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(importer)
    matches = []
    for path, manifest in manifests:
        if manifest.get("runId") != run_id or manifest.get("artifactName") != artifact["artifactName"]:
            continue
        if artifact.get("artifactId") and str(manifest.get("artifactId")) != str(artifact["artifactId"]):
            continue
        records = [s for s in manifest["sources"] if isinstance(s, dict) and s.get("id") == artifact["sourceId"]]
        if len(records) != 1:
            continue
        source = records[0]
        if (source.get("rawSha256") != artifact["sha256"]
                or type(source.get("rawBytes")) is not int or source["rawBytes"] != artifact["bytes"]):
            continue
        try:
            importer.validate_review(manifest, source, candidate, run_id)
        except (ValueError, KeyError, TypeError, AttributeError):
            continue
        matches.append({"path": "docs/" + path, "sourceId": source["id"], "runId": run_id,
                        "sha256": source["rawSha256"], "rawBytes": source["rawBytes"],
                        "reviewer": source["review"]["reviewer"]})
    return matches


def project(backlog, attempts, day, manifests=(), manifest_diagnostics=()):
    items = []
    resolved = {"SOURCE_NOT_INDEXED", "SOURCE_NOT_REVIEWED", "ARCHIVED_INDEXED_REVIEW_REFERENCED"}
    for row in backlog["rows"]:
        key = row["key"]
        old = attempts.get(key, {})
        if old.get("outcome") != "DOWNLOADED_UNREVIEWED" or row["status"] in resolved:
            continue
        artifact = old.get("candidateArtifact")
        status = "REVIEW_ARTIFACT_REFERENCE_MISSING"
        if artifact:
            if (artifact.get("sourceId") not in row["sourceIds"]
                    or artifact.get("sha256") != old.get("sha256")
                    or not re.fullmatch(r"[a-f0-9]{64}", artifact.get("sha256", ""))):
                status = "REVIEW_ARTIFACT_METADATA_CONFLICT"
            elif artifact.get("expectedExpiryDay", "") <= day:
                status = "REVIEW_ARTIFACT_EXPECTED_EXPIRED"
            elif not re.fullmatch(r"[0-9]+", artifact.get("runId") or ""):
                status = "REVIEW_ARTIFACT_REFERENCE_MISSING"
            else:
                status = "AWAITING_INDEPENDENT_SOURCE_REVIEW"
        # A registered same-ID alternative is not an ordinary import candidate.
        # Keep the byte-level handoff and require explicit manifestation reconciliation.
        artifact_status = status
        alternatives = row.get("otherManifestations", [])
        if row["status"] == "ARCHIVED_DIFFERENT_MANIFESTATION_REVIEW":
            status = "ARCHIVED_DIFFERENT_MANIFESTATION_REVIEW"
        candidate = None
        if artifact:
            matches = [r for r in row.get("candidates", [])
                       if r["id"] == artifact.get("sourceId") and r.get("url") == old.get("url")]
            if len(matches) == 1:
                r = matches[0]
                candidate = {k: r[k] for k in ("id", "title", "url", "authority", "group", "note",
                                               "language", "version", "instrumentDate") if k in r}
        reviews = published_reviews(manifests, artifact, candidate)
        if (reviews and artifact_status == "AWAITING_INDEPENDENT_SOURCE_REVIEW"
                and row["status"] == "CANDIDATE_AWAITING_REVIEW"
                and status != "ARCHIVED_DIFFERENT_MANIFESTATION_REVIEW"):
            status = "REVIEWED_IMPORT_PENDING_VALIDATION"
        items.append({"key": key, "identity": row["identity"], "sourceIds": row["sourceIds"],
                      "status": status, "artifactStatus": artifact_status, "artifact": artifact,
                      "candidate": candidate, "acquisitionUrl": old.get("url"),
                      "archiveAlternatives": alternatives,
                      "archiveApprovalGranted": False,
                      "publishedReviewManifests": reviews,
                      "recoveryStatus": old.get("recoveryStatus"),
                      "lastAttemptDay": old.get("lastAttemptDay"),
                      "constructionFindingCount": row["constructionFindingCount"],
                      "historicalP0P1ConstructionLeadCount": row.get("historicalP0P1ConstructionLeadCount", 0),
                      "propositionIds": row["propositionIds"],
                      "historicalAffectedPropositionIds": row.get("historicalAffectedPropositionIds", []),
                      "historicalP0P1ConstructionLeadIds": row.get("historicalP0P1ConstructionLeadIds", []),
                      "checklistLines": row.get("checklistLines", []),
                      "reviewRequired": ["identity", "version", "language", "completeness",
                                         "provenance", "copyright", "privacy"],
                      "legalForce": "UNVERIFIED"})
    return {"schemaVersion": "1.0.0", "asOf": day,
            "status": "UNREVIEWED_HANDOFF_ONLY",
            "counts": dict(collections.Counter(r["status"] for r in items)),
            "artifactCounts": dict(collections.Counter(r["artifactStatus"] for r in items)),
            "reviewManifestDiagnostics": list(manifest_diagnostics),
            "items": items}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("backlog", type=pathlib.Path)
    parser.add_argument("attempts", type=pathlib.Path)
    parser.add_argument("output", type=pathlib.Path)
    parser.add_argument("--day", default=dt.date.today().isoformat())
    args = parser.parse_args()
    dt.date.fromisoformat(args.day)
    manifests, diagnostics = reviewed_manifests(ROOT)
    result = project(json.loads(args.backlog.read_text()), json.loads(args.attempts.read_text()), args.day,
                     manifests, diagnostics)
    args.output.write_text(json.dumps(result, indent=2, ensure_ascii=False) + "\n")
    summary = ["## Independent source review handoffs", "",
               "Read-only handoff; published review references require actual import preflight, not automatic approval.", "",
               "| Review routing state | Count |", "|---|---:|"]
    summary.extend(f"| {state} | {count} |" for state, count in sorted(result["counts"].items()))
    summary.extend(["", "REVIEWED_IMPORT_PENDING_VALIDATION requires retained bytes, independent review provenance and archive/index gates.",
                    "Same-ID archived alternatives require explicit manifestation reconciliation.",
                    "Historical affected proposition IDs are prioritization leads, not verified legal impact.", ""])
    markdown = "\n".join(summary)
    args.output.with_suffix(".md").write_text(markdown)
    import os
    if os.environ.get("GITHUB_STEP_SUMMARY"):
        with open(os.environ["GITHUB_STEP_SUMMARY"], "a") as stream:
            stream.write(markdown)
    print(json.dumps(result["counts"]))


if __name__ == "__main__":
    main()
