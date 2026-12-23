#!/usr/bin/env python3
"""Prepare a reviewed legal archive/index patch in a clean, disposable checkout.

Never create a review, download from a publisher, modify a remote ref or infer
legal force. Only retained GitHub Actions bytes and committed reviews qualify.
"""
import argparse
import collections
import datetime as dt
import hashlib
import importlib.util
import json
import os
import pathlib
import re
import stat
import subprocess
import sys
import tempfile
import zipfile

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import legal_source_recopy as recopy
from reviewed_legal_registry import expected_extraction

ROOT = pathlib.Path(__file__).resolve().parents[2]
ARTIFACT = "legal-source-candidates"
WORKFLOW = ".github/workflows/legal-source-acquisition.yml"
ID = re.compile(r"[a-z0-9][a-z0-9-]{0,159}\Z")
NUMBER = re.compile(r"[0-9]+\Z")
HEX = re.compile(r"[0-9a-f]{64}\Z")
MAX_ZIP = 32 * 1024 * 1024
MAX_REPORT = 2 * 1024 * 1024
MAX_RAW = 16 * 1024 * 1024
MAX_SOURCES = 20
MAX_GROUPS = 20


def load_module(name, filename):
    spec = importlib.util.spec_from_file_location(name, pathlib.Path(__file__).with_name(filename))
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


def digest(data):
    return hashlib.sha256(data).hexdigest()


def require(condition, code):
    if not condition:
        raise ValueError(code)


def numeric(value):
    return str(value) if type(value) in (str, int) and NUMBER.fullmatch(str(value)) else None


def source_id(value):
    return value if isinstance(value, str) and ID.fullmatch(value) else None


def no_token_env():
    return {k: v for k, v in os.environ.items() if k not in {"GH_TOKEN", "GITHUB_TOKEN"}}


def run(args, *, capture=False, timeout=600):
    return subprocess.run(args, cwd=ROOT, env=no_token_env(), check=True,
                          stdout=subprocess.PIPE if capture else None,
                          timeout=timeout).stdout


def gh_json(endpoint):
    return json.loads(subprocess.check_output(["gh", "api", endpoint], timeout=60))


def group_key(manifest):
    run_id = numeric(manifest.get("runId"))
    artifact_id = numeric(manifest.get("artifactId"))
    require(run_id and artifact_id, "EXACT_ARTIFACT_REFERENCE_REQUIRED")
    require(manifest.get("schemaVersion") == "1.0.0" and
            manifest.get("artifactName") == ARTIFACT, "INVALID_REVIEW_MANIFEST")
    day = manifest.get("retrievedOn")
    require(isinstance(day, str) and dt.date.fromisoformat(day).isoformat() == day,
            "INVALID_RETRIEVAL_DATE")
    return run_id, artifact_id, day


def load_reviews(root):
    reviews, diagnostics = [], []
    for path in sorted((root / "docs").glob("legal-acquisition-reviewed-*.json")):
        ref = "docs/" + path.name
        try:
            require(path.is_file() and not path.is_symlink() and path.stat().st_size <= MAX_REPORT,
                    "INVALID_REVIEW_FILE")
            raw = path.read_bytes()
            manifest = json.loads(raw)
            require(isinstance(manifest, dict), "INVALID_REVIEW_MANIFEST")
            key = group_key(manifest)
            sources = manifest.get("sources")
            require(isinstance(sources, list) and 1 <= len(sources) <= MAX_SOURCES,
                    "INVALID_REVIEW_SOURCE_COUNT")
            require(all(isinstance(s, dict) and source_id(s.get("id")) for s in sources),
                    "INVALID_REVIEW_SOURCE_ID")
            require(len({s["id"] for s in sources}) == len(sources), "DUPLICATE_REVIEW_SOURCE_ID")
            for source in sources:
                reviews.append({"manifestPath": ref, "manifestSha256": digest(raw),
                                "key": key, "manifest": manifest, "source": source})
        except (OSError, ValueError, TypeError, KeyError) as error:
            diagnostics.append({"manifestPath": ref, "status": "REVIEW_MANIFEST_BLOCKED",
                                "reason": str(error) if isinstance(error, ValueError) and
                                re.fullmatch(r"[A-Z_]+", str(error)) else "INVALID_REVIEW_MANIFEST"})
    return reviews, diagnostics


def recopy_allowed(source, candidate, registry):
    """A reviewed fresh copy may share the address of the one damaged copy it names, and nothing else.

    The damaged copy stays registered and archived. A second new copy of it, or a copy of a page
    that lost no characters, still needs reconciliation.
    """
    recopy_of = recopy.binding(source.get("recopyOf"))
    if recopy_of is None or candidate.get("recopyOf") != recopy_of:
        return False
    same_url = [r for r in registry if r.get("url") == source["url"]]
    return (len(same_url) == 1 and
            recopy.damaged_original(ROOT, same_url[0], recopy_of, source["url"]) is not None)


def plan(reviews, registry, candidates, identity, validate_review, preferred=None):
    """Do not resolve alternative manifestations or conflicting reviews automatically."""
    by_id = {r["id"]: r for r in registry}
    urls = {r.get("url") for r in registry}
    identities = {identity(r) for r in registry}
    hashes = {r.get("sha256") for r in registry if r.get("sha256")}
    approved = collections.defaultdict(list)
    for candidate in candidates:
        if candidate.get("mode") == "fetch" and candidate.get("authority") == "LEGISLATION":
            approved[candidate["id"]].append(candidate)
    counts = collections.Counter(r["source"]["id"] for r in reviews)
    ready = []
    diagnostics = []
    for item in reviews:
        source = item["source"]
        sid = source["id"]
        row = {"sourceId": sid, "manifestPath": item["manifestPath"],
               "manifestSha256": item["manifestSha256"], "runId": item["key"][0],
               "artifactId": item["key"][1], "rawSha256": source.get("rawSha256")}
        item["row"] = row
        diagnostics.append(row)
        if sid in by_id:
            row["status"] = "REGISTERED_ID_RECONCILIATION_REQUIRED"
            continue
        if counts[sid] != 1:
            row["status"] = "AMBIGUOUS_PUBLISHED_REVIEWS"
            continue
        matches = [c for c in approved[sid] if c.get("url") == source.get("url")]
        try:
            require(matches and len({identity(c) for c in matches}) == 1,
                    "NO_UNAMBIGUOUS_APPROVED_MANIFESTATION")
            key = identity(matches[0])
            require(source.get("authority") == "LEGISLATION", "NOT_PRIMARY_LEGISLATION")
            validate_review(item["manifest"], source, matches[0], item["key"][0])
            require(source.get("format") in {"html", "txt", "pdf"}, "UNSUPPORTED_FORMAT")
            require(type(source.get("rawBytes")) is int and 0 < source["rawBytes"] <= MAX_RAW and
                    isinstance(source.get("rawSha256"), str) and HEX.fullmatch(source["rawSha256"]),
                    "INVALID_REVIEWED_BYTE_BINDING")
        except (ValueError, KeyError, TypeError, AttributeError) as error:
            row["status"] = "REVIEW_CONTRACT_BLOCKED"
            row["reason"] = str(error) if re.fullmatch(r"[A-Z_]+", str(error)) else "REVIEW_CONTRACT_INVALID"
            continue
        if "recopyOf" in source and not recopy_allowed(source, matches[0], registry):
            row["status"] = "RECOPY_BINDING_INVALID"
            continue
        if (source["url"] in urls and "recopyOf" not in source or key in identities or
                source["rawSha256"] in hashes):
            row["status"] = "ARCHIVED_ALTERNATIVE_RECONCILIATION_REQUIRED"
            continue
        item["identity"] = key
        ready.append(item)
    # Different IDs for an equivalent manifestation, URL or exact raw bytes
    # are not a license to pick a winning review. Hold all affected records.
    by_manifestation = collections.Counter(r["identity"] for r in ready)
    by_url = collections.Counter(r["source"]["url"] for r in ready)
    by_hash = collections.Counter(r["source"]["rawSha256"] for r in ready)
    groups = collections.defaultdict(list)
    for item in ready:
        source = item["source"]
        if (by_manifestation[item["identity"]] != 1 or by_url[source["url"]] != 1 or
                by_hash[source["rawSha256"]] != 1):
            item["row"]["status"] = "AMBIGUOUS_MANIFESTATION"
            continue
        if preferred and source["id"] != preferred:
            item["row"]["status"] = "NOT_SELECTED"
            continue
        item["row"]["status"] = "PENDING_VALIDATION"
        groups[item["key"]].append(item)
    # Oldest review first; source ID tie-break and explicit bounded manual
    # targeting keep a blocked group from permanently hiding later work.
    ordered = sorted(groups.items(), key=lambda pair: (pair[0][2], pair[0][0], pair[0][1]))
    return ordered, diagnostics


def verify_metadata(repository, key, run_meta, artifacts, now):
    run_id, artifact_id, _ = key
    require(numeric(run_meta.get("id")) == run_id and run_meta.get("path") == WORKFLOW and
            run_meta.get("head_branch") == "main" and run_meta.get("conclusion") == "success" and
            (run_meta.get("head_repository") or {}).get("full_name") == repository and
            run_meta.get("event") in {"push", "schedule", "workflow_dispatch", "workflow_run"},
            "UNTRUSTED_ACQUISITION_RUN")
    matches = [a for a in artifacts if a.get("name") == ARTIFACT]
    require(len(matches) == 1 and numeric(matches[0].get("id")) == artifact_id,
            "ARTIFACT_MISSING_OR_AMBIGUOUS")
    artifact = matches[0]
    require(artifact.get("expired") is False and
            dt.datetime.fromisoformat(artifact["expires_at"].replace("Z", "+00:00")) > now,
            "ARTIFACT_EXPIRED")
    require(type(artifact.get("size_in_bytes")) is int and 0 < artifact["size_in_bytes"] <= MAX_ZIP,
            "ARTIFACT_SIZE_OUTSIDE_BOUND")
    value = artifact.get("digest")
    require(isinstance(value, str) and value.startswith("sha256:") and HEX.fullmatch(value[7:]),
            "ARTIFACT_DIGEST_UNAVAILABLE")
    return artifact


def fetch_zip(repository, key, destination):
    run_id, artifact_id, _ = key
    prefix = "repos/" + repository + "/actions/"
    run_meta = gh_json(prefix + "runs/" + run_id)
    artifacts = gh_json(prefix + "runs/" + run_id + "/artifacts?per_page=100")
    require(artifacts.get("total_count", 101) <= 100, "ARTIFACT_LIST_TRUNCATED")
    metadata = verify_metadata(repository, key, run_meta, artifacts["artifacts"],
                               dt.datetime.now(dt.timezone.utc))
    # gh uses the authenticated GitHub API, not a URL taken from a candidate.
    with destination.open("wb") as stream:
        subprocess.run(["gh", "api", prefix + "artifacts/" + artifact_id + "/zip"],
                       stdout=stream, check=True, timeout=120)
    require(destination.stat().st_size == metadata["size_in_bytes"], "ARTIFACT_SIZE_MISMATCH")
    with destination.open("rb") as stream:
        actual = hashlib.file_digest(stream, "sha256").hexdigest()
    require("sha256:" + actual == metadata["digest"], "ARTIFACT_DIGEST_MISMATCH")
    return actual


def extract_reviewed(zip_path, sources, output, registry=()):
    """Only materialize exact root entries; never extractall or execute HTML/PDF."""
    with zipfile.ZipFile(zip_path) as archive:
        entries = collections.defaultdict(list)
        for info in archive.infolist():
            entries[info.filename].append(info)
        def read(name, limit):
            matches = entries[name]
            require(len(matches) == 1, "ZIP_MEMBER_MISSING_OR_AMBIGUOUS")
            info = matches[0]
            mode = (info.external_attr >> 16) & 0xFFFF
            require(not info.is_dir() and not stat.S_ISLNK(mode) and
                    0 < info.file_size <= limit, "UNSAFE_ZIP_MEMBER")
            with archive.open(info) as stream:
                data = stream.read(limit + 1)
            require(len(data) == info.file_size and len(data) <= limit, "ZIP_MEMBER_SIZE_MISMATCH")
            return data
        report_bytes = read("acquisition-report.json", MAX_REPORT)
        report = json.loads(report_bytes)
        require(report.get("status") == "UNREVIEWED_CANDIDATES_ONLY", "INVALID_ACQUISITION_REPORT")
        records = report["results"]
        require(isinstance(records, list), "INVALID_ACQUISITION_REPORT")
        record_map = {r["id"]: r for r in records}
        require(len(record_map) == len(records), "DUPLICATE_ACQUISITION_RECORD")
        (output / "acquisition-report.json").write_bytes(report_bytes)
        for source in sources:
            sid = source["id"]
            require(source_id(sid), "INVALID_REVIEW_SOURCE_ID")
            record = record_map[sid]
            name = record.get("file")
            require(record.get("outcome") == "DOWNLOADED_UNREVIEWED" and
                    name in {sid + ".html", sid + ".pdf"} and
                    record.get("url") == source["url"] and
                    record.get("authority") == source["authority"], "ACQUISITION_RECORD_MISMATCH")
            require(record.get("sha256") == source["rawSha256"] and
                    record.get("bytes") == source["rawBytes"], "ACQUISITION_BINDING_MISMATCH")
            raw = read(name, MAX_RAW)
            require(len(raw) == source["rawBytes"] and digest(raw) == source["rawSha256"],
                    "REVIEWED_RAW_BYTES_MISMATCH")
            if "recopyOf" in source:
                # Reproduce the comparison the reviewer saw; a copy that lost characters again is refused.
                rows = [r for r in registry if r["id"] == source["recopyOf"]["sourceId"]]
                result = recopy.compare_candidate(ROOT, rows, source, raw)
                require(result["status"] not in {"NEW_COPY_UNREADABLE", "ORIGINAL_UNAVAILABLE"}, "RECOPY_UNUSABLE")
                require(source.get("recopyStatus") == result["status"], "RECOPY_COMPARISON_MISMATCH")
            (output / name).write_bytes(raw)


def checked_index(rows, expected, extraction=None):
    by_id = collections.defaultdict(list)
    for row in rows:
        by_id[row["id"]].append(row)
    result = []
    for sid, expected_hash in sorted(expected.items()):
        records = by_id[sid]
        require(len(records) == 1, "INDEX_SOURCE_MISSING_OR_AMBIGUOUS")
        row = records[0]
        require(row.get("extraction") == (extraction or {}).get(sid, "EXTRACTED") and
                row.get("sha256") == expected_hash and
                type(row.get("passages")) is int and row["passages"] > 0,
                "INDEX_SOURCE_BINDING_INVALID")
        result.append({"sourceId": sid, "archiveSha256": expected_hash, "passages": row["passages"]})
    return result


def write_report(output, report):
    (output / "reviewed-import-report.json").write_text(json.dumps(report, indent=2, sort_keys=True) + "\n")
    counts = collections.Counter(row["status"] for row in report["sources"])
    lines = ["## Reviewed legal source import preparation", "",
             "No remote archive publication, independent legal-force decision or finding closure.", "",
             "| State | Count |", "|---|---:|"]
    lines.extend(f"| {state} | {count} |" for state, count in sorted(counts.items()))
    lines.extend(["", "Base commit: " + report["baseCommit"],
                  "Batch status: " + report["status"],
                  "Prepared indexed sources: " + str(len(report.get("indexedSources", []))), ""])
    markdown = "\n".join(lines)
    (output / "reviewed-import-report.md").write_text(markdown)
    if os.environ.get("GITHUB_STEP_SUMMARY"):
        with open(os.environ["GITHUB_STEP_SUMMARY"], "a") as stream:
            stream.write(markdown)


def prepare(args):
    output = args.output.resolve()
    require(not output.is_relative_to(ROOT), "OUTPUT_MUST_BE_OUTSIDE_REPOSITORY")
    require(not run(["git", "status", "--porcelain"], capture=True).strip(), "CHECKOUT_NOT_CLEAN")
    output.mkdir(parents=True, exist_ok=True)
    require(not (output / "reviewed-import.patch").exists(), "OUTPUT_PATCH_ALREADY_EXISTS")
    base = run(["git", "rev-parse", "HEAD"], capture=True).decode().strip()
    report = {"schemaVersion": "1.0.0", "baseCommit": base, "status": "PREPARATION_IN_PROGRESS",
              "sources": [], "manifestDiagnostics": [], "indexedSources": [],
              "archivePublished": False, "legalForceVerified": False, "findingsClosed": 0}
    try:
        backlog = load_module("acquisition_backlog", "legal-acquisition-backlog.py")
        importer = load_module("reviewed_import", "import-reviewed-legal-sources.py")
        registry = json.loads(run(["node", "scripts/legal-sources.ts", "manifest"], capture=True))
        candidates = [s for path in backlog.manifest_paths(ROOT)
                      for s in json.loads(path.read_text())["sources"]]
        reviews, invalid = load_reviews(ROOT)
        groups, rows = plan(reviews, registry, candidates, backlog.identity,
                            importer.validate_review, args.source_id)
        report["sources"], report["manifestDiagnostics"] = rows, invalid
        imported, extraction = {}, {}
        attempts = 0
        with tempfile.TemporaryDirectory() as temp:
            temp = pathlib.Path(temp)
            for key, items in groups:
                if attempts >= MAX_GROUPS or len(imported) >= MAX_SOURCES:
                    for item in items:
                        item["row"]["status"] = "BATCH_LIMIT_DEFERRED"
                    continue
                chosen = items[:MAX_SOURCES - len(imported)]
                for item in items[len(chosen):]:
                    item["row"]["status"] = "BATCH_LIMIT_DEFERRED"
                attempts += 1
                folder = temp / str(attempts)
                folder.mkdir()
                try:
                    zip_path = folder / "artifact.zip"
                    zip_hash = fetch_zip(args.repository, key, zip_path)
                except (OSError, ValueError, KeyError, TypeError, subprocess.SubprocessError) as error:
                    for item in chosen:
                        item["row"]["status"] = "ARTIFACT_VALIDATION_BLOCKED"
                        item["row"]["reason"] = str(error) if re.fullmatch(r"[A-Z_]+", str(error)) else "ARTIFACT_UNAVAILABLE"
                    continue
                # Preflight each reviewed source independently, so a defective
                # member cannot consume the entire retained artifact's capacity.
                valid = []
                for item in chosen:
                    source = item["source"]
                    staging = folder / ("source-" + source["id"])
                    staging.mkdir()
                    manifest_path = staging / "review.json"
                    manifest = dict(item["manifest"], sources=[source])
                    manifest_path.write_text(json.dumps(manifest))
                    try:
                        extract_reviewed(zip_path, [source], staging, registry)
                        run([sys.executable, ".github/scripts/import-reviewed-legal-sources.py",
                             str(staging), "--manifest", str(manifest_path), "--run-id", key[0]])
                    except (OSError, ValueError, KeyError, TypeError, AttributeError, zipfile.BadZipFile,
                            RuntimeError, subprocess.SubprocessError) as error:
                        item["row"]["status"] = "SOURCE_PREFLIGHT_BLOCKED"
                        item["row"]["reason"] = str(error) if re.fullmatch(r"[A-Z_]+", str(error)) else "IMPORTER_OR_BYTES_REJECTED"
                        continue
                    item["row"]["artifactSha256"] = zip_hash
                    valid.append(item)
                if not valid:
                    continue
                # One apply per original acquisition run/date to avoid repeated
                # registry headings. Only unchanged, already-reviewed source
                # objects are copied into the temporary subset manifest.
                staging = folder / "apply"
                staging.mkdir()
                sources = [item["source"] for item in valid]
                extract_reviewed(zip_path, sources, staging, registry)
                manifest_path = staging / "review.json"
                manifest_path.write_text(json.dumps(dict(valid[0]["manifest"], sources=sources)))
                # Any write-phase failure aborts the entire prepared patch.
                run([sys.executable, ".github/scripts/import-reviewed-legal-sources.py",
                     str(staging), "--manifest", str(manifest_path), "--run-id", key[0], "--apply"])
                for item in valid:
                    source = item["source"]
                    path = ROOT / "legal-sources" / (source["id"] + "." + source["format"])
                    imported[source["id"]] = digest(path.read_bytes())
                    extraction[source["id"]] = expected_extraction(source)
                    item["row"]["status"] = "PREPARED_AWAITING_INDEX_VALIDATION"
        if not imported:
            report["status"] = "NO_VALIDATED_IMPORTS"
            return
        # Fail before retaining a patch if the exact registry would fail required CI.
        run(["node_modules/.bin/prettier", "--check", "scripts/legal-sources.ts"])
        run(["node", "scripts/legal-sources.ts", "verify"])
        run([sys.executable, "scripts/legal-personal-data.py", "--check"])
        run([sys.executable, "scripts/legal-index.py", "--build"])
        run([sys.executable, "scripts/legal-index.py", "--check"])
        index = [json.loads(line) for line in
                 (ROOT / "docs/legal-knowledge/generated/sources.jsonl").read_text().splitlines() if line.strip()]
        report["indexedSources"] = checked_index(index, imported, extraction)
        expected_paths = {"scripts/legal-sources.ts", "docs/legal-sources.md"} | {
            "legal-sources/" + item["source"]["id"] + "." + item["source"]["format"]
            for item in reviews if item["source"]["id"] in imported}
        run(["git", "add", "-N", "--", "legal-sources", "docs/legal-knowledge/generated"])
        changed = set(run(["git", "diff", "--name-only", "-z", "HEAD"], capture=True).decode().split("\0")) - {""}
        require(expected_paths <= changed and
                all(path in expected_paths or path.startswith("docs/legal-knowledge/generated/")
                    for path in changed), "UNEXPECTED_PATCH_PATHS")
        patch = run(["git", "diff", "--binary", "HEAD", "--"], capture=True)
        require(bool(patch), "EMPTY_IMPORT_PATCH")
        (output / "reviewed-import.patch").write_bytes(patch)
        report["patchSha256"] = digest(patch)
        report["changedPaths"] = sorted(changed)
        report["status"] = "VALIDATED_PATCH_AWAITING_PUBLICATION"
        for row in rows:
            if row["status"] == "PREPARED_AWAITING_INDEX_VALIDATION":
                row["status"] = "VALIDATED_PATCH_AWAITING_PUBLICATION"
    except Exception:
        report["status"] = "PREPARATION_FAILED_NO_PUBLISHABLE_PATCH"
        report["indexedSources"] = []
        (output / "reviewed-import.patch").unlink(missing_ok=True)
        for row in report["sources"]:
            if row["status"] == "PREPARED_AWAITING_INDEX_VALIDATION":
                row["status"] = "BATCH_VALIDATION_FAILED"
        raise
    finally:
        write_report(output, report)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--repository", required=True)
    parser.add_argument("--output", type=pathlib.Path, required=True)
    parser.add_argument("--source-id", default="")
    args = parser.parse_args()
    require(re.fullmatch(r"[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+", args.repository), "INVALID_REPOSITORY")
    require(not args.source_id or source_id(args.source_id), "INVALID_REVIEW_SOURCE_ID")
    prepare(args)


if __name__ == "__main__":
    main()
