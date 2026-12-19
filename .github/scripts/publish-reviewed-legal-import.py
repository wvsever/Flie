#!/usr/bin/env python3
"""Publish exact successful reviewed-import preparations as ordinary queue PRs.

No publisher requests, legal approval, main pushes, force pushes or review bypass.
Run only from trusted main; the artifact is data and its code is never executed.
"""
import argparse
import collections
import hashlib
import json
import os
import pathlib
import re
import stat
import subprocess
import tempfile
import urllib.parse
import zipfile

ROOT = pathlib.Path(__file__).resolve().parents[2]
WORKFLOW = ".github/workflows/legal-source-reviewed-import.yml"
ARTIFACT = "reviewed-legal-import-preparation"
PREFIX = "legal/reviewed-import/"
READY = "VALIDATED_PATCH_AWAITING_PUBLICATION"
SHA = re.compile(r"[0-9a-f]{40}\Z")
HEX = re.compile(r"[0-9a-f]{64}\Z")
ID = re.compile(r"[a-z0-9][a-z0-9-]{0,159}\Z")
MANIFEST = re.compile(r"docs/legal-acquisition-reviewed-[a-zA-Z0-9_.-]+\.json\Z")
GENERATED = re.compile(r"docs/legal-knowledge/generated/(?:README\.md|sources\.jsonl|coverage\.json|(?:sources|topics)/[a-z0-9-]+\.md|passages/[a-z0-9-]+\.jsonl)\Z")
MAX_PATCH = 128 * 1024 * 1024
MAX_REPORT = 4 * 1024 * 1024
MAX_RUNS = 10
BASE_FILES = {"scripts/legal-sources.ts", "docs/legal-sources.md"}


def require(condition, reason):
    if not condition:
        raise ValueError(reason)


def digest(raw):
    return hashlib.sha256(raw).hexdigest()


def git(*args):
    return subprocess.check_output(["git", "-c", "core.hooksPath=/dev/null", *args],
                                   cwd=ROOT, timeout=120)


def gh(*args):
    return subprocess.check_output(["gh", *args], cwd=ROOT, timeout=120)


def api(endpoint):
    return json.loads(gh("api", endpoint))


def main_tip(repo):
    result = api("repos/" + repo + "/git/ref/heads/main")["object"]
    require(result["type"] == "commit" and SHA.fullmatch(result["sha"]), "INVALID_MAIN_REF")
    return result["sha"]


def verify_run(run, repo, base):
    require(run.get("path") == WORKFLOW and run.get("head_branch") == "main" and
            (run.get("head_repository") or {}).get("full_name") == repo and
            run.get("status") == "completed" and run.get("conclusion") == "success" and
            run.get("event") in {"push", "schedule", "workflow_dispatch"} and
            run.get("head_sha") == base, "UNTRUSTED_OR_STALE_PREPARATION")


def choose_run(repo, base, run_id):
    prefix = "repos/" + repo + "/actions/"
    if run_id:
        require(run_id.isdecimal(), "INVALID_RUN_ID")
        run = api(prefix + "runs/" + run_id)
        verify_run(run, repo, base)
        return run
    # Schedule/manual recovery: only a recent successful run on the exact live main.
    try:
        runs = api(prefix + "workflows/legal-source-reviewed-import.yml/runs?branch=main&status=success&per_page=" + str(MAX_RUNS))
    except subprocess.CalledProcessError:
        print("Preparation workflow unavailable; no publication attempted.")
        return None
    for run in runs["workflow_runs"]:
        if run.get("head_sha") == base:
            verify_run(run, repo, base)
            return run
    return None


def retrieve(repo, run_id, folder):
    prefix = "repos/" + repo + "/actions/"
    data = api(prefix + f"runs/{run_id}/artifacts?per_page=100")
    require(data.get("total_count", 101) <= 100, "ARTIFACT_LIST_TRUNCATED")
    rows = [r for r in data["artifacts"] if r.get("name") == ARTIFACT]
    require(len(rows) == 1, "PREPARATION_ARTIFACT_MISSING_OR_AMBIGUOUS")
    artifact = rows[0]
    sha = artifact.get("digest", "")
    require(artifact.get("expired") is False and sha.startswith("sha256:") and
            HEX.fullmatch(sha[7:]) and type(artifact.get("size_in_bytes")) is int and
            0 < artifact["size_in_bytes"] <= MAX_PATCH + MAX_REPORT, "INVALID_PREPARATION_ARTIFACT")
    path = folder / "artifact.zip"
    with path.open("wb") as stream:
        subprocess.run(["gh", "api", prefix + f"artifacts/{artifact['id']}/zip"],
                       stdout=stream, check=True, timeout=120)
    require(path.stat().st_size == artifact["size_in_bytes"], "ARTIFACT_LENGTH_MISMATCH")
    with path.open("rb") as stream:
        require(hashlib.file_digest(stream, "sha256").hexdigest() == sha[7:], "ARTIFACT_DIGEST_MISMATCH")
    with zipfile.ZipFile(path) as archive:
        def read(name, limit, required=True):
            matches = [i for i in archive.infolist() if i.filename == name]
            if not matches and not required:
                return None
            require(len(matches) == 1, "ARTIFACT_MEMBER_MISSING_OR_AMBIGUOUS")
            info = matches[0]
            require(not info.is_dir() and not stat.S_ISLNK(info.external_attr >> 16) and
                    0 < info.file_size <= limit, "UNSAFE_ARTIFACT_MEMBER")
            with archive.open(info) as stream:
                raw = stream.read(limit + 1)
            require(len(raw) == info.file_size and len(raw) <= limit, "ARTIFACT_MEMBER_SIZE_MISMATCH")
            return raw
        report = json.loads(read("reviewed-import-report.json", MAX_REPORT))
        patch = read("reviewed-import.patch", MAX_PATCH, False)
    return report, patch, artifact["id"]


def validate_report(report, patch, base):
    require(report.get("schemaVersion") == "1.0.0" and report.get("baseCommit") == base and
            report.get("status") == READY and report.get("archivePublished") is False and
            report.get("legalForceVerified") is False and report.get("findingsClosed") == 0,
            "INVALID_PREPARATION_REPORT")
    require(isinstance(patch, bytes) and 0 < len(patch) <= MAX_PATCH and
            digest(patch) == report.get("patchSha256"), "PATCH_DIGEST_MISMATCH")
    rows = [r for r in report["sources"] if r.get("status") == READY]
    indexed = report["indexedSources"]
    require(1 <= len(rows) <= 20 and len(indexed) == len(rows), "INVALID_PREPARED_SOURCE_COUNT")
    by_id = {}
    for row in rows:
        sid = row.get("sourceId", "")
        require(ID.fullmatch(sid) and sid not in by_id and MANIFEST.fullmatch(row.get("manifestPath", "")) and
                all(HEX.fullmatch(row.get(k, "")) for k in ("manifestSha256", "artifactSha256", "rawSha256")),
                "INVALID_REVIEW_BINDING")
        by_id[sid] = row
    index = {}
    for row in indexed:
        sid = row.get("sourceId")
        require(sid in by_id and sid not in index and HEX.fullmatch(row.get("archiveSha256", "")) and
                type(row.get("passages")) is int and row["passages"] > 0, "INVALID_INDEX_BINDING")
        index[sid] = row
    require(set(index) == set(by_id), "INDEX_SOURCE_SET_MISMATCH")
    return by_id, index


def approved_sources(rows, index, read_base):
    """Match the exact original reviews in the unchanged base, not artifact-supplied approvals."""
    sources = {}
    for sid, row in rows.items():
        raw = read_base(row["manifestPath"])
        require(digest(raw) == row["manifestSha256"], "REVIEW_MANIFEST_DIGEST_MISMATCH")
        manifest = json.loads(raw)
        require(manifest.get("schemaVersion") == "1.0.0" and
                manifest.get("artifactName") == "legal-source-candidates" and
                str(manifest.get("runId")) == str(row["runId"]) and
                str(manifest.get("artifactId")) == str(row["artifactId"]), "REVIEW_PROVENANCE_MISMATCH")
        matches = [s for s in manifest["sources"] if s.get("id") == sid]
        require(len(matches) == 1, "AMBIGUOUS_REVIEW")
        source = matches[0]
        review = source.get("review", {})
        checks = review.get("checks", {})
        require(source.get("authority") == "LEGISLATION" and source.get("status") in {"VERIFIED", "SECONDARY_SOURCE"} and
                source.get("legalForce") == "UNVERIFIED" and source.get("format") in {"html", "txt", "pdf"} and
                source.get("rawSha256") == row["rawSha256"] == review.get("reviewedSha256") and
                review.get("decision") == "APPROVE_ARCHIVE" and
                set(checks) == {"identity", "version", "language", "completeness", "provenance", "copyright", "privacy", "archiveSafety"} and
                all(v == "PASS" for v in checks.values()), "INDEPENDENT_REVIEW_REQUIRED")
        if source["format"] != "txt":
            require(index[sid]["archiveSha256"] == source["rawSha256"], "ARCHIVE_RAW_DIGEST_MISMATCH")
        sources[sid] = source
    return sources


def validate_paths(changes, declared, sources):
    """No executable changes except the mechanically generated registry insertion."""
    expected = BASE_FILES | {"legal-sources/" + sid + "." + s["format"] for sid, s in sources.items()}
    require(set(changes) == set(declared) and len(declared) == len(set(declared)) and expected <= set(changes),
            "PATCH_PATH_SET_MISMATCH")
    for path, state in changes.items():
        require(path in expected or GENERATED.fullmatch(path), "UNEXPECTED_PATCH_PATH")
        if path.startswith("legal-sources/"):
            require(state == "A", "EXISTING_ARCHIVE_MUTATION")
        else:
            require(state in {"A", "M"}, "UNEXPECTED_PATCH_OPERATION")
    require(all(changes[p] == "M" for p in BASE_FILES), "REGISTRY_OR_DOCS_NOT_MODIFIED")


def ts_string(value):
    require(isinstance(value, str) and not re.search(r"[\x00-\x1f\x7f\u2028\u2029|]", value), "UNSAFE_REGISTRY_FIELD")
    return "'" + value.replace("\\", "\\\\").replace("'", "\\'") + "'"


def verify_registry(before, after, sources, index):
    marker = b"  // Sources without a copy:"
    require(before.count(marker) == after.count(marker) == 1, "REGISTRY_MARKER_MISMATCH")
    prefix, suffix = before.split(marker)
    require(after.startswith(prefix) and after.endswith(marker + suffix), "EXISTING_REGISTRY_MUTATION")
    added = after[len(prefix):len(after) - len(marker + suffix)]
    entries = []
    for sid, source in sources.items():
        lines = ["  {", "    id: " + ts_string(sid) + ",",
                 "    title: " + ts_string(source["title"]) + ",",
                 "    url: " + ts_string(source["url"]) + ",",
                 "    how: 'browser',", "    authority: 'LEGISLATION',",
                 "    status: " + ts_string(source["status"]) + ","]
        if source["format"] in {"html", "pdf"}:
            lines.append("    ext: " + ts_string(source["format"]) + ",")
        lines.extend(["    sha256: '" + index[sid]["archiveSha256"] + "',", "  },"])
        entries.append(("\n".join(lines) + "\n").encode())
    # Order can differ according to preparation's acquisition grouping.
    while added:
        matches = [e for e in entries if added.startswith(e)]
        require(len(matches) == 1, "UNEXPECTED_REGISTRY_INSERTION")
        entries.remove(matches[0])
        added = added[len(matches[0]):]
    require(not entries, "REGISTRY_SOURCE_MISSING")


def verify_index(raw, index):
    rows = collections.defaultdict(list)
    for line in raw.splitlines():
        if line.strip():
            row = json.loads(line)
            if row["id"] in index:
                rows[row["id"]].append(row)
    for sid, expected in index.items():
        require(len(rows[sid]) == 1, "INDEX_SOURCE_MISSING_OR_AMBIGUOUS")
        row = rows[sid][0]
        require(row.get("sha256") == expected["archiveSha256"] and row.get("extraction") == "EXTRACTED" and
                row.get("passages") == expected["passages"], "INDEX_BINDING_MISMATCH")


def staged_changes():
    parts = git("diff", "--cached", "--name-status", "--no-renames", "-z", "HEAD").decode().split("\0")
    require(parts.pop() == "" and len(parts) % 2 == 0, "INVALID_STAGED_CHANGES")
    result = {}
    for state, path in zip(parts[::2], parts[1::2]):
        require(path not in result, "DUPLICATE_PATCH_PATH")
        result[path] = state
    return result


def stage_and_verify(report, patch, base, folder):
    rows, index = validate_report(report, patch, base)
    sources = approved_sources(rows, index, lambda p: git("show", base + ":" + p))
    patch_path = folder / "validated.patch"
    patch_path.write_bytes(patch)
    git("apply", "--check", "--index", "--binary", str(patch_path))
    git("apply", "--index", "--binary", str(patch_path))
    changes = staged_changes()
    validate_paths(changes, report["changedPaths"], sources)
    for path in changes:
        record = git("ls-files", "--stage", "--", path).decode()
        require(record.startswith("100644 ") and record.endswith("\t" + path + "\n") and
                record.count("\n") == 1, "UNSAFE_PATCH_FILE_MODE")
    def staged(p):
        return git("show", ":" + p)
    verify_registry(git("show", base + ":scripts/legal-sources.ts"),
                    staged("scripts/legal-sources.ts"), sources, index)
    before_docs = git("show", base + ":docs/legal-sources.md")
    require(staged("docs/legal-sources.md").startswith(before_docs.rstrip() + b"\n"), "EXISTING_SOURCE_DOCS_MUTATION")
    for sid, source in sources.items():
        path = "legal-sources/" + sid + "." + source["format"]
        require(digest(staged(path)) == index[sid]["archiveSha256"], "ARCHIVE_DIGEST_MISMATCH")
    verify_index(staged("docs/legal-knowledge/generated/sources.jsonl"), index)
    return git("write-tree").decode().strip(), sorted(sources)


def previous_pr(repo, branch):
    query = urllib.parse.urlencode({"state": "all", "per_page": 1, "head": repo.split("/")[0] + ":" + branch})
    rows = api("repos/" + repo + "/pulls?" + query)
    require(isinstance(rows, list), "INVALID_PR_LOOKUP")
    return bool(rows)


def open_import_pr(repo):
    for page in range(1, 11):
        rows = api("repos/" + repo + f"/pulls?state=open&per_page=100&page={page}")
        require(isinstance(rows, list), "INVALID_OPEN_PR_INVENTORY")
        if any((r.get("head") or {}).get("ref", "").startswith(PREFIX) for r in rows):
            return True
        if len(rows) < 100:
            return False
    raise ValueError("OPEN_PR_INVENTORY_TRUNCATED")


def existing_branch(repo, branch):
    # ls-remote returns empty on a missing exact ref; transport failure is not absence.
    raw = git("ls-remote", "--refs", "origin", "refs/heads/" + branch).decode().strip()
    if not raw:
        return None
    fields = raw.split()
    require(len(fields) == 2 and fields[1] == "refs/heads/" + branch and SHA.fullmatch(fields[0]),
            "INVALID_PUBLICATION_REF")
    commit = api("repos/" + repo + "/git/commits/" + fields[0])
    return commit


def publish(repo, base, tree, report, sources, run_id, artifact_id, apply):
    branch = PREFIX + base + "-" + report["patchSha256"][:24]
    require(main_tip(repo) == base, "MAIN_MOVED_BEFORE_PUBLICATION")
    if previous_pr(repo, branch):
        print("Publication already has PR history; will not reopen or relabel.")
        return
    if open_import_pr(repo):
        print("Another automated reviewed import PR is open; defer publication.")
        return
    if not apply:
        print("Dry run: verified tree", tree, "for", len(sources), "sources; no remote writes.")
        return
    gh("auth", "setup-git")
    commit = existing_branch(repo, branch)
    if commit:
        require((commit.get("tree") or {}).get("sha") == tree and
                [p.get("sha") for p in commit.get("parents", [])] == [base], "EXISTING_BRANCH_CONFLICT")
        head = commit["sha"]
    else:
        git("-c", "user.name=Flie reviewed import", "-c", "user.email=41898282+github-actions[bot]@users.noreply.github.com",
            "commit", "-m", "Import independently reviewed legal sources",
            "-m", "Preparation run: " + str(run_id) + "\nPatch SHA-256: " + report["patchSha256"])
        head = git("rev-parse", "HEAD").decode().strip()
        require(main_tip(repo) == base, "MAIN_MOVED_BEFORE_PUSH")
        # A concurrent creation must fail; no update, force push or main ref write.
        require(existing_branch(repo, branch) is None, "PUBLICATION_BRANCH_ALREADY_EXISTS")
        git("push", "origin", head + ":refs/heads/" + branch)
    require(main_tip(repo) == base and not previous_pr(repo, branch), "PUBLICATION_BASE_OR_HISTORY_CHANGED")
    live = existing_branch(repo, branch)
    require(live and live.get("sha") == head, "PUBLICATION_HEAD_CHANGED")
    body = ("Validated retained reviewed-import preparation.\n\n"
            f"Preparation: https://github.com/{repo}/actions/runs/{run_id}\n"
            f"Artifact: {artifact_id}\nBase: {base}\nTree: {tree}\n"
            f"Patch SHA-256: {report['patchSha256']}\n\nSources:\n" +
            "\n".join("- " + sid for sid in sources) +
            "\n\nArchive/index preparation only. Owner approval where required and exact-head CI remain mandatory. "
            "No legal-force determination, validity restoration or finding closure.")
    # Do not retry an ambiguous create. Historical PR lookup on the next sweep
    # prevents duplication and preserves intentional withdrawal/closure.
    pull = json.loads(gh("api", "--method", "POST", "repos/" + repo + "/pulls",
                         "-f", "head=" + branch, "-f", "base=main",
                         "-f", "title=Import independently reviewed legal sources",
                         "-f", "body=" + body))
    require(pull.get("state") == "open" and (pull.get("head") or {}).get("sha") == head and
            (pull.get("base") or {}).get("sha") == base, "PR_CREATED_BUT_BINDING_CHANGED_MANUAL_REVIEW")
    number = pull["number"]
    require(type(number) is int and number > 0, "INVALID_CREATED_PR_NUMBER")
    labels = json.loads(gh("api", "--method", "POST", f"repos/{repo}/issues/{number}/labels", "-f", "labels[]=queue:ready"))
    require(isinstance(labels, list) and any(label.get("name") == "queue:ready" for label in labels),
            "PR_CREATED_BUT_QUEUE_LABEL_UNCONFIRMED")
    print(f"Published queue:ready PR #{number}; approval and CI remain mandatory.")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--run-id", default="")
    parser.add_argument("--apply", action="store_true")
    args = parser.parse_args()
    repo = os.environ["GITHUB_REPOSITORY"]
    require(re.fullmatch(r"[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+", repo), "INVALID_REPOSITORY")
    require(not git("status", "--porcelain").strip(), "CHECKOUT_NOT_CLEAN")
    base = git("rev-parse", "HEAD").decode().strip()
    require(SHA.fullmatch(base) and main_tip(repo) == base, "CHECKOUT_NOT_LIVE_MAIN")
    try:
        run = choose_run(repo, base, args.run_id)
    except ValueError as error:
        if str(error) == "UNTRUSTED_OR_STALE_PREPARATION":
            print("Preparation is stale or untrusted; no publication attempted.")
            return
        raise
    if run is None:
        print("No successful preparation on live main; await fresh preparation.")
        return
    run_id = run["id"]
    with tempfile.TemporaryDirectory() as temp:
        folder = pathlib.Path(temp)
        report, patch, artifact_id = retrieve(repo, run_id, folder)
        if report.get("status") == "NO_VALIDATED_IMPORTS" and patch is None:
            print("No validated imports in this preparation.")
            return
        tree, sources = stage_and_verify(report, patch, base, folder)
        publish(repo, base, tree, report, sources, run_id, artifact_id, args.apply)


if __name__ == "__main__":
    main()
