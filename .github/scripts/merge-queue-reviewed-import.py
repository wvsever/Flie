"""Verify the exact trusted reviewed-import patch before review-only App admission.

A bot identity, branch prefix, PR body, or queue label is never sufficient.
No source checkout, patched code execution, approval mutation or remote write.
"""
import collections
import hashlib
import importlib.util
import json
import os
from pathlib import Path
import re
import stat
import subprocess
import tempfile
import zipfile

PREFIX = "legal/reviewed-import/"
WORKFLOW = ".github/workflows/legal-source-reviewed-import.yml"
ARTIFACT = "reviewed-legal-import-preparation"
READY = "VALIDATED_PATCH_AWAITING_PUBLICATION"
SHA = re.compile(r"[a-f0-9]{40}\Z")
HEX = re.compile(r"[a-f0-9]{64}\Z")
ID = re.compile(r"[a-z0-9][a-z0-9-]{0,159}\Z")
MANIFEST = re.compile(r"docs/legal-acquisition-reviewed-[a-zA-Z0-9_.-]+\.json\Z")
GENERATED = re.compile(r"docs/legal-knowledge/generated/(?:README\.md|sources\.jsonl|coverage\.json|(?:sources|topics)/[a-z0-9-]+\.md|passages/[a-z0-9-]+\.jsonl)\Z")
BASE_FILES = {"scripts/legal-sources.ts", "docs/legal-sources.md"}
CHECKS = {"identity", "version", "language", "completeness", "provenance",
          "copyright", "privacy", "archiveSafety"}
MAX_PATCH = 128 * 1024 * 1024
MAX_REPORT = 4 * 1024 * 1024
MAX_PATHS = 300

_spec = importlib.util.spec_from_file_location("reviewed_import_git", Path(__file__).with_name("merge-queue-git.py"))
_git = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(_git)


def require(condition, reason):
    if not condition:
        raise ValueError(reason)


def candidate(pr, repo):
    """Cheap filter only; never authorizes a merge."""
    user = pr.get("user") or {}
    head = pr.get("head") or {}
    return (user.get("login") == "github-actions[bot]" and user.get("type") == "Bot"
            and user.get("id") == 41898282
            and ((head.get("repo") or {}).get("full_name") or "").lower() == repo.lower()
            and re.fullmatch(PREFIX + r"[a-f0-9]{40}-[a-f0-9]{24}", head.get("ref", "")) is not None
            and (pr.get("base") or {}).get("ref") == "main")


def bindings(pr, repo):
    require(candidate(pr, repo), "NOT_REVIEWED_IMPORT_BOT")
    body = pr.get("body") or ""
    require(isinstance(body, str) and len(body) <= 32768, "INVALID_IMPORT_BODY")
    def field(name, pattern):
        values = re.findall(r"^" + name + r": (" + pattern + r")$", body, re.M)
        require(len(values) == 1, "MISSING_OR_AMBIGUOUS_IMPORT_BINDING")
        return values[0]
    run = int(field("Preparation", re.escape("https://github.com/" + repo + "/actions/runs/") + r"[0-9]{1,20}").rsplit("/", 1)[1])
    artifact = int(field("Artifact", r"[0-9]{1,20}"))
    base = field("Base", r"[a-f0-9]{40}")
    tree = field("Tree", r"[a-f0-9]{40}")
    patch = field("Patch SHA-256", r"[a-f0-9]{64}")
    require(run > 0 and artifact > 0 and pr["head"]["ref"] == PREFIX + base + "-" + patch[:24],
            "IMPORT_BRANCH_BINDING_MISMATCH")
    return run, artifact, base, tree, patch


def verified_metadata(run, listing, repo, run_id, artifact_id, base):
    require(run.get("id") == run_id and run.get("path") == WORKFLOW
            and run.get("head_branch") == "main" and run.get("head_sha") == base
            and (run.get("head_repository") or {}).get("full_name") == repo
            and run.get("status") == "completed" and run.get("conclusion") == "success"
            and run.get("event") in {"push", "schedule", "workflow_dispatch"},
            "UNTRUSTED_PREPARATION_RUN")
    artifacts = listing.get("artifacts", [])
    require(type(listing.get("total_count")) is int and listing["total_count"] == len(artifacts) <= 100,
            "INCOMPLETE_ARTIFACT_INVENTORY")
    rows = [a for a in artifacts if a.get("name") == ARTIFACT]
    require(len(rows) == 1 and rows[0].get("id") == artifact_id, "ARTIFACT_ID_MISMATCH")
    artifact = rows[0]
    digest = artifact.get("digest") or ""
    require(artifact.get("expired") is False and digest.startswith("sha256:") and HEX.fullmatch(digest[7:])
            and type(artifact.get("size_in_bytes")) is int
            and 0 < artifact["size_in_bytes"] <= MAX_PATCH + MAX_REPORT,
            "INVALID_PREPARATION_ARTIFACT")
    return artifact


def download(repo, artifact, folder):
    """Read only the authenticated GitHub artifact; never extract a ZIP to disk."""
    zip_path = folder / "preparation.zip"
    # The privileged review-only App token is deliberately absent.
    env = {k: os.environ[k] for k in ("PATH", "HOME", "GH_TOKEN") if k in os.environ}
    env["GH_PROMPT_DISABLED"] = "1"
    with zip_path.open("wb") as stream:
        subprocess.run(["gh", "api", f"repos/{repo}/actions/artifacts/{artifact['id']}/zip"],
                       stdout=stream, stderr=subprocess.DEVNULL, env=env, check=True, timeout=90)
    require(zip_path.stat().st_size == artifact["size_in_bytes"], "ARTIFACT_LENGTH_MISMATCH")
    with zip_path.open("rb") as stream:
        require("sha256:" + hashlib.file_digest(stream, "sha256").hexdigest() == artifact["digest"],
                "ARTIFACT_DIGEST_MISMATCH")
    with zipfile.ZipFile(zip_path) as archive:
        def member(name, limit):
            matches = [i for i in archive.infolist() if i.filename == name]
            require(len(matches) == 1, "ARTIFACT_MEMBER_MISSING_OR_AMBIGUOUS")
            info = matches[0]
            require(not info.is_dir() and not stat.S_ISLNK(info.external_attr >> 16)
                    and 0 < info.file_size <= limit, "UNSAFE_ARTIFACT_MEMBER")
            with archive.open(info) as stream:
                raw = stream.read(limit + 1)
            require(len(raw) == info.file_size <= limit, "ARTIFACT_MEMBER_LENGTH_MISMATCH")
            return raw
        report = json.loads(member("reviewed-import-report.json", MAX_REPORT))
        patch = member("reviewed-import.patch", MAX_PATCH)
    return report, patch


def review_bindings(report, patch, base, patch_hash, current_base, read_file):
    require(report.get("schemaVersion") == "1.0.0" and report.get("status") == READY
            and report.get("baseCommit") == base and report.get("patchSha256") == patch_hash
            and report.get("archivePublished") is False and report.get("legalForceVerified") is False
            and type(report.get("findingsClosed")) is int and report["findingsClosed"] == 0
            and hashlib.sha256(patch).hexdigest() == patch_hash, "INVALID_PREPARATION_REPORT")
    rows = [row for row in report["sources"] if row.get("status") == READY]
    index = report["indexedSources"]
    require(1 <= len(rows) == len(index) <= 20, "INVALID_IMPORT_SOURCE_COUNT")
    indexed = {}
    for item in index:
        sid = item.get("sourceId", "")
        require(ID.fullmatch(sid) and sid not in indexed and HEX.fullmatch(item.get("archiveSha256", ""))
                and type(item.get("passages")) is int and item["passages"] > 0, "INVALID_INDEX_BINDING")
        indexed[sid] = item
    formats, manifests = {}, {}
    for row in rows:
        sid, path = row.get("sourceId", ""), row.get("manifestPath", "")
        require(sid in indexed and sid not in formats and MANIFEST.fullmatch(path)
                and all(HEX.fullmatch(row.get(k, "")) for k in ("manifestSha256", "artifactSha256", "rawSha256")),
                "INVALID_REVIEW_BINDING")
        if path not in manifests:
            raw = read_file(path, current_base)
            require(isinstance(raw, bytes) and len(raw) <= MAX_REPORT, "REVIEW_MANIFEST_UNAVAILABLE")
            manifests[path] = (hashlib.sha256(raw).hexdigest(), json.loads(raw))
        sha, manifest = manifests[path]
        require(sha == row["manifestSha256"] and manifest.get("schemaVersion") == "1.0.0"
                and manifest.get("artifactName") == "legal-source-candidates"
                and str(manifest.get("runId")) == str(row["runId"])
                and str(manifest.get("artifactId")) == str(row["artifactId"]), "REVIEW_MANIFEST_CHANGED")
        matches = [s for s in manifest["sources"] if s.get("id") == sid]
        require(len(matches) == 1, "AMBIGUOUS_SOURCE_REVIEW")
        source = matches[0]
        review = source.get("review") or {}
        checks = review.get("checks") or {}
        fmt = source.get("format")
        require(fmt in {"html", "txt", "pdf"} and source.get("authority") == "LEGISLATION"
                and source.get("legalForce") == "UNVERIFIED" and source.get("status") in {"VERIFIED", "SECONDARY_SOURCE"}
                and source.get("rawSha256") == row["rawSha256"] == review.get("reviewedSha256")
                and review.get("decision") == "APPROVE_ARCHIVE" and isinstance(review.get("reviewer"), str)
                and bool(review["reviewer"].strip()) and set(checks) == CHECKS
                and all(value == "PASS" for value in checks.values()), "INDEPENDENT_REVIEW_REQUIRED")
        require(fmt == "txt" or indexed[sid]["archiveSha256"] == row["rawSha256"],
                "ARCHIVE_DIGEST_MISMATCH")
        formats[sid] = fmt
    return formats


def exact_delta(changes, declared, formats):
    """Reject every added executable, deleted file, mode change or archive replacement."""
    require(isinstance(declared, list) and 0 < len(declared) <= MAX_PATHS
            and all(isinstance(p, str) for p in declared), "INVALID_DECLARED_PATHS")
    expected = BASE_FILES | {"legal-sources/" + sid + "." + fmt for sid, fmt in formats.items()}
    files = {c["filename"]: c for c in changes}
    require(len(files) == len(changes) == len(declared) == len(set(declared))
            and set(files) == set(declared) and expected <= set(files), "PATCH_PATH_SET_MISMATCH")
    for path, c in files.items():
        require(path in expected or GENERATED.fullmatch(path), "UNEXPECTED_PATCH_PATH")
        require(c["mode"] == "100644" and SHA.fullmatch(c["sha"]) and SHA.fullmatch(c["old_sha"])
                and c["status"] in {"added", "modified"}, "UNSAFE_PATCH_MODE_OR_OPERATION")
        if c["status"] == "added":
            require(c["old_mode"] == "000000" and c["old_sha"] == "0" * 40, "UNSAFE_ADDITION")
        else:
            require(c["old_mode"] == "100644", "UNSAFE_MODIFICATION")
        if path.startswith("legal-sources/"):
            require(c["status"] == "added", "EXISTING_ARCHIVE_MUTATION")
    require(all(files[p]["status"] == "modified" for p in BASE_FILES), "REGISTRY_OR_DOCS_NOT_MODIFIED")
    return files


def verify_tree(store, original_base, prepared_tree, current_base, head, patch, declared, formats):
    """Replay only the validated artifact in an isolated bare index.

    A synchronized head is admitted only if its entire delta, including old and
    new blob identities, equals the original patch. Disjoint main changes are
    safe; overlapping edits, formatting repairs and all extra changes require
    a new independently prepared patch. No untrusted checkout or execution.
    """
    for sha in (original_base, current_base, head):
        store.ensure(sha)
    store.run("merge-base", "--is-ancestor", original_base, current_base)
    store.run("merge-base", "--is-ancestor", current_base, head)
    original = exact_delta(store.diff(original_base, prepared_tree), declared, formats)
    current = exact_delta(store.diff(current_base, head), declared, formats)
    require(original == current, "CURRENT_HEAD_DIFFERS_FROM_PREPARED_PATCH")
    # Hydrate exactly the old blobs touched by the patch (bounded by GitStore).
    store.read_blobs(c["old_sha"] for c in original.values() if c["status"] == "modified")
    with tempfile.TemporaryDirectory(dir=store.root) as temp:
        folder = Path(temp)
        index = folder / "index"
        patch_file = folder / "import.patch"
        patch_file.write_bytes(patch)
        store.run("read-tree", original_base, index=index)
        store.run("apply", "--cached", "--binary", "--whitespace=nowarn", str(patch_file), index=index)
        rebuilt = store.run("write-tree", "--missing-ok", index=index).decode().strip()
    require(rebuilt == prepared_tree, "PREPARED_TREE_REPLAY_MISMATCH")


def overwritten_paths(store, original_base, prepared_tree, current_base):
    """Files of the prepared patch that main changed since the preparation.

    verify_tree compares old and new blob identities, so one such file makes the
    proof fail on every later main, however often the branch is synchronized.
    """
    for sha in (original_base, current_base):
        store.ensure(sha)
    prepared = {c["filename"] for c in store.diff(original_base, prepared_tree)}
    return sorted(prepared & {c["filename"] for c in store.diff(original_base, current_base)})


def superseded(pr, base, repo):
    """Negative-only: a non-empty result means the import needs a fresh preparation."""
    _, _, original, tree, _ = bindings(pr, repo)
    head = pr["head"]["sha"]
    require(SHA.fullmatch(base) and SHA.fullmatch(head), "INVALID_LIVE_HEAD_OR_BASE")
    # Main's own changes since the preparation can exceed the patch's file limit.
    store = _git.GitStore("https://github.com/" + repo + ".git", os.environ.get("GH_TOKEN", ""))
    try:
        store.ensure(head)  # the prepared tree is reachable only from the import branch
        return overwritten_paths(store, original, tree, base)
    finally:
        store.close()


def verify(pr, base, repo, api, read_file):
    """Return only after immutable artifact, current review and exact tree checks."""
    run_id, artifact_id, original, tree, patch_hash = bindings(pr, repo)
    head = pr["head"]["sha"]
    require(SHA.fullmatch(base) and SHA.fullmatch(head), "INVALID_LIVE_HEAD_OR_BASE")
    run = api("GET", f"/actions/runs/{run_id}")
    artifacts = api("GET", f"/actions/runs/{run_id}/artifacts?per_page=100")
    artifact = verified_metadata(run, artifacts, repo, run_id, artifact_id, original)
    with tempfile.TemporaryDirectory(prefix="flie-reviewed-import-") as temp:
        report, patch = download(repo, artifact, Path(temp))
        formats = review_bindings(report, patch, original, patch_hash, base, read_file)
        store = _git.GitStore("https://github.com/" + repo + ".git", os.environ.get("GH_TOKEN", ""),
                              max_files=MAX_PATHS)
        try:
            verify_tree(store, original, tree, base, head, patch, report["changedPaths"], formats)
        finally:
            store.close()
    return True
