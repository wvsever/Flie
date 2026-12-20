#!/usr/bin/env python3
"""Trusted-main receipts for deterministic subchecks, never GitHub check statuses."""
import argparse
import datetime
import hashlib
import io
import json
import os
from pathlib import Path
import re
import subprocess
import sys
import time
import zipfile
from zoneinfo import ZoneInfo, ZoneInfoNotFoundError

VERSION = 1
BROWSER_SUITES = tuple(f"browser-{project}-shard-{shard}"
                       for project in ("mobile-chromium", "desktop-chromium")
                       for shard in (1, 2, 3))
SUITES = ("frontend", "archive", "legal-fixtures", *BROWSER_SUITES)
# Match the browser job's explicit sparse checkout. Unknown paths remain included.
BROWSER_EXACT_EXCLUDES = {
    ".github/scripts/merge-queue.py", ".github/scripts/merge-queue-batch.py",
    ".github/scripts/merge-queue-git.py", ".github/scripts/merge-queue-recovery.py",
    ".github/scripts/test-merge-queue-recovery.py", ".github/scripts/queue_performance.py",
    ".github/scripts/test-merge-queue.py", ".github/scripts/test-merge-queue-batch.py",
    ".github/scripts/queue-cancellation-report.py", ".github/scripts/test-queue-cancellation-report.py",
    "scripts/legal-sources.ts", "scripts/download-vlarem-original.py",
    ".github/scripts/acquire-legal-sources.py",
    ".github/scripts/import-reviewed-legal-sources.py",
    ".github/scripts/legal-acquisition-attempts.py",
    ".github/scripts/legal-acquisition-backlog.py",
    ".github/scripts/legal-acquisition-review-queue.py",
    ".github/scripts/test-acquire-legal-sources-language.py",
    ".github/scripts/test-legal-acquisition-backlog.py",
    ".github/scripts/test-import-reviewed-legal-sources.py",
}
BROWSER_PREFIX_EXCLUDES = ("legal-sources/", "docs/legal-knowledge/", "scripts/legalfactory/")
BROWSER_LEGAL_SCRIPT = re.compile(r"scripts/(?:test-)?legal-[^/]+\.py")
SHA = re.compile(r"[0-9a-f]{40}")
RECORD = re.compile(
    r"docs/legal-knowledge/(?:propositions/lk-[0-9a-f-]+\.json|"
    r"review/assessments/qa-[0-9a-f]{64}\.json|"
    r"review/temporal-attestations/ta-[0-9a-f]{64}\.json|"
    r"review/results/[A-Za-z0-9_.-]+\.json|"
    r"review/runs/[A-Za-z0-9_.-]+\.jsonl)"
)
# Only authored data known to be absent from the isolated Factory fixture
# tests. Keep all schemas, policies, reports, source archive, register, code,
# fixtures and unknown paths in the key. A code/contract change always misses.
FIXTURE_RECORD = re.compile(
    r"docs/legal-knowledge/(?:propositions/lk-[0-9a-f]{8}-[0-9a-f]{4}-"
    r"4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}\.json|"
    r"review/assessments/qa-[0-9a-f]{64}\.json|"
    r"review/temporal-attestations/ta-[0-9a-f]{64}\.json|"
    r"review/results/lp-[0-9a-f]{24}-[A-Z_]+-[A-Za-z0-9_-]+\.json|"
    r"review/runs/[A-Za-z0-9_-]+\.jsonl)"
)
# The archive navigation and personal-data scans read the registry, archive,
# regulatory register and generated navigation, not authored research or
# review Markdown. Preserve every other input, including unknown paths.
ARCHIVE_REPORT = re.compile(r"docs/legal-knowledge/(?:research|review)/(?:[A-Za-z0-9_.-]+/)*[A-Za-z0-9_.-]+\.md")
LIMIT = 16384


def canonical(value):
    return json.dumps(value, sort_keys=True, separators=(",", ":"), ensure_ascii=True).encode()


def command(*args):
    return subprocess.check_output(args, stderr=subprocess.STDOUT, timeout=30)


def browser_excluded(path):
    return (path in BROWSER_EXACT_EXCLUDES or path.startswith(BROWSER_PREFIX_EXCLUDES)
            or BROWSER_LEGAL_SCRIPT.fullmatch(path) is not None)


def verify_browser_sparse(raw):
    """Check that the actual sparse index agrees with the declared omissions."""
    if not raw or not raw.endswith(b"\0"):
        raise ValueError("incomplete sparse index")
    for item in raw[:-1].split(b"\0"):
        tag, name = item.split(b" ", 1)
        path = name.decode("utf-8")
        if tag not in (b"H", b"S") or (tag == b"S") != browser_excluded(path):
            raise ValueError("browser sparse index differs from dependency closure")
        if tag == b"S" and (Path(path).exists() or Path(path).is_symlink()):
            raise ValueError("excluded browser dependency is present in working tree")


def browser_bundle_digest(root):
    """Hash installed Chromium, headless shell and ffmpeg, not a cache key."""
    root = Path(root)
    dirs = sorted(p for p in root.iterdir()
                  if re.fullmatch(r"(?:chromium|chromium_headless_shell|ffmpeg)-[0-9]+", p.name))
    for prefix in ("chromium-", "chromium_headless_shell-", "ffmpeg-"):
        if not any(p.name.startswith(prefix) for p in dirs):
            raise ValueError("incomplete Playwright browser installation")
    h = hashlib.sha256()
    count = size = 0
    for directory in dirs:
        if directory.is_symlink() or not directory.is_dir():
            raise ValueError("unsupported browser directory")
        for path in sorted(directory.rglob("*")):
            if path.is_symlink():
                raise ValueError("unsupported browser symlink")
            if path.is_dir():
                continue
            if not path.is_file():
                raise ValueError("unsupported browser resource")
            count += 1
            info = path.stat()
            size += info.st_size
            if count > 10000 or size > 2 * 1024**3:
                raise ValueError("browser installation exceeds verification limit")
            h.update(canonical([path.relative_to(root).as_posix(), info.st_mode, info.st_size]))
            with path.open("rb") as f:
                h.update(hashlib.file_digest(f, "sha256").digest())
    if not count:
        raise ValueError("empty browser bundle")
    return h.hexdigest()


def browser_runtime_inventory():
    """Observational package/kernel inventory; never substitute for the full receipt identity."""
    raw = command("dpkg-query", "-W")
    if len(raw) > 1024 * 1024:
        raise ValueError("package inventory exceeds diagnostic bound")
    packages = {}
    for line in raw.decode("utf-8").splitlines():
        name, sep, version = line.partition("\t")
        if (not sep or not re.fullmatch(r"[a-z0-9][a-z0-9+.-]*(?::[a-z0-9-]+)?", name)
                or not re.fullmatch(r"[A-Za-z0-9.+:~_-]{1,200}", version) or name in packages):
            raise ValueError("unexpected package inventory format")
        packages[name] = version
    if not packages or len(packages) > 10000:
        raise ValueError("invalid package inventory size")
    kernel = command("uname", "-sr").decode().strip()
    if not re.fullmatch(r"Linux [A-Za-z0-9.+_-]{1,120}", kernel):
        raise ValueError("unexpected kernel version")
    return {"schemaVersion": 1, "kernel": kernel, "packages": packages,
            "systemPackagesDigest": hashlib.sha256(raw).hexdigest(),
            "kernelDigest": hashlib.sha256(canonical(kernel)).hexdigest()}


def capture_runtime_inventory(suite):
    if suite not in BROWSER_SUITES:
        return
    try:
        data = browser_runtime_inventory()
        path = Path(os.environ["RUNNER_TEMP"]) / f"ci-browser-runtime-{suite}.json"
        path.write_bytes(canonical(data))
        output(runtime_inventory=str(path))
    except ERRORS:
        print("Browser runtime inventory unavailable; receipt identity unchanged", flush=True)


def browser_runtime():
    if os.environ.get("PLAYWRIGHT_BROWSERS_PATH"):
        raise ValueError("nonstandard Playwright installation")
    return {
        "playwright": command("node", "-p", "require('playwright-core/package.json').version").decode().strip(),
        "browserBundle": browser_bundle_digest(Path.home() / ".cache/ms-playwright"),
        "systemPackages": hashlib.sha256(command("dpkg-query", "-W")).hexdigest(),
        "nodeRuntime": command("node", "-p", "JSON.stringify(process.versions)").decode().strip(),
        "parallelism": command("node", "-p", "require('node:os').availableParallelism()").decode().strip(),
        "kernel": command("uname", "-sr").decode().strip(),
        "environment": {k: os.environ.get(k, "") for k in (
            "E2E_WORKERS", "E2E_PORT", "CHECK_PORT_OFFSET", "E2E_REGRESSION", "E2E_SETTLE_AUDIT",
            "PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD", "PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH",
            "CI", "TZ", "LANG", "LC_ALL", "NODE_OPTIONS", "WRANGLER_SEND_METRICS",
            "HTTPS_PROXY", "HTTP_PROXY", "NO_PROXY")},
    }


def inventory(raw, suite):
    if suite not in SUITES or not raw or not raw.endswith(b"\0"):
        raise ValueError("incomplete inventory")
    entries, seen = [], set()
    for item in raw[:-1].split(b"\0"):
        meta, name = item.split(b"\t", 1)
        mode, kind, oid = meta.decode("ascii").split()
        path = name.decode("utf-8")
        if path in seen or mode not in ("100644", "100755") or kind != "blob" or not SHA.fullmatch(oid):
            raise ValueError("unsupported or duplicate tree entry")
        seen.add(path)
        # Frontend uses the existing sparse checkout. Archive scans do not read
        # authored propositions, assessments, results or review run records.
        # All other paths, including new/unknown paths and CI policy, invalidate.
        if suite == "frontend" and path.startswith(("legal-sources/", "docs/legal-knowledge/")):
            continue
        if suite == "archive" and (RECORD.fullmatch(path) or ARCHIVE_REPORT.fullmatch(path)):
            continue
        if suite == "legal-fixtures" and FIXTURE_RECORD.fullmatch(path):
            continue
        if suite in BROWSER_SUITES and browser_excluded(path):
            continue
        entries.append([path, mode, oid])
    if not entries:
        raise ValueError("empty input closure")
    return sorted(entries)


def identity(suite):
    if os.environ.get("CI_REUSE_DISABLED", "").lower() == "true":
        raise ValueError("explicit full validation")
    head = command("git", "rev-parse", "HEAD").decode().strip()
    tree = command("git", "rev-parse", "HEAD^{tree}").decode().strip()
    if not SHA.fullmatch(head) or not SHA.fullmatch(tree) or command("git", "status", "--porcelain", "--untracked-files=no"):
        raise ValueError("unverified checkout")
    env = {k: os.environ.get(k, "") for k in (
        "ImageOS", "ImageVersion", "RUNNER_OS", "RUNNER_ARCH", "LANG", "LC_ALL",
        "TZ", "CI", "WRANGLER_SEND_METRICS", "NODE_OPTIONS", "LEGAL_SOURCES_TODAY")}
    if not all(env[k] for k in ("ImageOS", "ImageVersion", "RUNNER_OS", "RUNNER_ARCH")):
        raise ValueError("runner identity unavailable")
    tools = [sys.version, command("git", "--version").decode(), command("node", "--version").decode(),
             command("npm", "--version").decode()]
    if suite in ("archive", "legal-fixtures"):
        tools.append(command("pdftotext", "-v").decode())
    if suite == "legal-fixtures":
        # The isolated remote/validation fixtures exercise real Git and use
        # PyYAML. Bind the actual Python package environment as well.
        tools.append(command(sys.executable, "-m", "pip", "list", "--format=json").decode())
    manifest = {"version": VERSION, "suite": suite, "env": env, "tools": tools,
                "date": datetime.datetime.now(datetime.timezone.utc).date().isoformat(),
                "inputs": inventory(command("git", "ls-tree", "-r", "-z", "--full-tree", "HEAD"), suite)}
    if suite in BROWSER_SUITES:
        if head != os.environ.get("GITHUB_SHA"):
            raise ValueError("browser checkout differs from the event commit")
        verify_browser_sparse(command("git", "ls-files", "-t", "-z"))
        manifest["browserRuntime"] = browser_runtime()
        # Browser checks use synthetic data and relative/current dates.
        manifest["belgianDate"] = datetime.datetime.now(ZoneInfo("Europe/Brussels")).date().isoformat()
    # Component digests diagnose invalidation without exposing environment values.
    components = {name: hashlib.sha256(canonical(value)).hexdigest()
                  for name, value in manifest.items()}
    if suite in BROWSER_SUITES:
        components.update({"browserRuntime." + name: hashlib.sha256(canonical(value)).hexdigest()
                           for name, value in manifest["browserRuntime"].items()})
    return {"head": head, "tree": tree, "key": hashlib.sha256(canonical(manifest)).hexdigest(),
            "components": components}


def gh(path, binary=False):
    data = subprocess.check_output(
        ["gh", "api", "--method", "GET", "repos/" + os.environ["GITHUB_REPOSITORY"] + "/" + path],
        stderr=subprocess.DEVNULL, timeout=15)
    return data if binary else json.loads(data)


def trusted_producer_identity(run, repo, rid):
    return (run.get("id") == rid and run.get("event") == "push" and run.get("head_branch") == "main"
            and run.get("path") in (".github/workflows/ci.yml", ".github/workflows/ci.yml@refs/heads/main")
            and (run.get("head_repository") or {}).get("full_name") == repo
            and (run.get("repository") or {}).get("full_name") == repo
            and isinstance(run.get("head_sha"), str) and SHA.fullmatch(run["head_sha"]))


def trusted(run, repo, rid):
    return (trusted_producer_identity(run, repo, rid) and run.get("status") == "completed"
            and run.get("conclusion") == "success")


def decode(data):
    if len(data) > LIMIT:
        raise ValueError("oversized artifact")
    with zipfile.ZipFile(io.BytesIO(data)) as archive:
        files = archive.infolist()
        if len(files) != 1 or files[0].filename != "receipt.json" or files[0].file_size > LIMIT:
            raise ValueError("invalid receipt archive")
        return json.loads(archive.read(files[0]))


def valid(receipt, run, suite, key, tree):
    seconds = receipt.get("seconds")
    return (receipt.get("version") == VERSION and receipt.get("suite") == suite
            and receipt.get("result") == "success" and receipt.get("key") == key
            and re.fullmatch(r"[0-9a-f]{64}", key) and SHA.fullmatch(tree)
            and receipt.get("head") == run["head_sha"] and receipt.get("tree") == tree
            and receipt.get("runId") == run["id"] and receipt.get("attempt") == run["run_attempt"]
            and type(seconds) is int and 0 <= seconds <= 1800)


def reuse_diagnostic(suite, reason, current=None, **details):
    data = dict(suite=suite, reason=reason, **details)
    if current:
        data.update(testedHead=current.get("head"), testedTree=current.get("tree"),
                    inputKey=current.get("key"), components=current.get("components", {}))
    line = "CI reuse diagnostic v1: " + json.dumps(data, sort_keys=True)
    print(line, flush=True)
    if os.environ.get("GITHUB_STEP_SUMMARY"):
        try:
            with open(os.environ["GITHUB_STEP_SUMMARY"], "a", encoding="utf-8") as summary:
                summary.write("\n" + line + "\n")
        except OSError:
            print("CI reuse summary unavailable; log retained", flush=True)


def lookup(suite, current):
    repo = os.environ["GITHUB_REPOSITORY"]
    name = artifact_name(suite, current)
    artifacts = gh(f"actions/artifacts?name={name}&per_page=10")["artifacts"][:10]
    rejected = {"metadata": 0, "producer": 0, "receipt": 0, "unavailable": 0}
    # Spend at most ten seconds waiting for an already-uploaded exact-key receipt
    # whose trusted main producer is finishing. Never wait for arbitrary PRs.
    remaining_polls = 2
    pending_producers = 0
    for artifact in artifacts:
        if (artifact.get("name") != name or artifact.get("expired")
                or not isinstance(artifact.get("size_in_bytes"), int)
                or not 0 < artifact["size_in_bytes"] <= LIMIT):
            rejected["metadata"] += 1
            continue
        rid, aid = (artifact.get("workflow_run") or {}).get("id"), artifact.get("id")
        if type(rid) is not int or type(aid) is not int:
            rejected["metadata"] += 1
            continue
        run = gh(f"actions/runs/{rid}")
        while (remaining_polls and trusted_producer_identity(run, repo, rid)
               and run.get("status") in ("queued", "in_progress", "pending")):
            remaining_polls -= 1
            time.sleep(5)
            run = gh(f"actions/runs/{rid}")
        if not trusted(run, repo, rid):
            if trusted_producer_identity(run, repo, rid) and run.get("status") != "completed":
                pending_producers += 1
            rejected["producer"] += 1
            continue
        try:
            receipt = decode(gh(f"actions/artifacts/{aid}/zip", binary=True))
            commit = gh(f"git/commits/{run['head_sha']}")
            if commit.get("sha") == run["head_sha"] and valid(
                    receipt, run, suite, current["key"], commit["tree"]["sha"]):
                reuse_diagnostic(suite, "HIT", current, sourceRun=rid, candidates=len(artifacts), rejected=rejected)
                return receipt
            rejected["receipt"] += 1
        except ERRORS:
            # One expired/corrupt artifact must not hide an older valid receipt.
            # Continue the bounded search; every candidate still requires full trust.
            rejected["unavailable"] += 1
    reuse_diagnostic(suite, "NO_EXACT_KEY" if not artifacts else "NO_TRUSTED_RECEIPT", current,
                     candidates=len(artifacts), rejected=rejected, pendingProducers=pending_producers,
                     waitSeconds=5 * (2 - remaining_polls))
    return None


def artifact_name(suite, current):
    return f"ci-verdict-v{VERSION}-{suite}-{current['key']}"


def state_path(suite):
    return Path(os.environ["RUNNER_TEMP"]) / f"ci-verdict-{suite}" / "state.json"


def receipt_path(suite):
    return state_path(suite).with_name("receipt.json")


def output(**values):
    with open(os.environ["GITHUB_OUTPUT"], "a", encoding="utf-8") as file:
        for name, value in values.items():
            file.write(f"{name}={value}\n")


def metric(suite, current, previous=None, seconds=0, lookup_seconds=0):
    data = dict(suite=suite, testedTree=current.get("tree"), inputKey=current.get("key"),
                avoidedValidations=int(previous is not None), validationSeconds=seconds,
                lookupSeconds=lookup_seconds,
                avoidedChecks=({"archive": 2, "legal-fixtures": 4}.get(suite, 1)) if previous else 0,
                avoidedWorkflowRuns=0,
                avoidedBrowserShards=int(previous is not None and suite in BROWSER_SUITES),
                estimatedAvoidedValidationSeconds=max(0, previous["seconds"] - lookup_seconds) if previous else 0,
                estimatedSavedRunnerSeconds=(max(0, previous["seconds"] - lookup_seconds)
                                             if previous and (suite == "frontend" or suite in BROWSER_SUITES) else None),
                sourceRun=previous["runId"] if previous else None,
                sourceTree=previous["tree"] if previous else None)
    line = "CI validation reuse: " + json.dumps(data, sort_keys=True)
    print(line, flush=True)
    if os.environ.get("GITHUB_STEP_SUMMARY"):
        with open(os.environ["GITHUB_STEP_SUMMARY"], "a", encoding="utf-8") as file:
            file.write("\n" + line + "\n")


ERRORS = (OSError, ValueError, KeyError, TypeError, AttributeError,
          zipfile.BadZipFile, subprocess.SubprocessError, ZoneInfoNotFoundError)


def prepare(suite):
    path = state_path(suite)
    path.parent.mkdir(parents=True, exist_ok=True)
    path.unlink(missing_ok=True)
    receipt_path(suite).unlink(missing_ok=True)
    start = time.monotonic()
    if suite in BROWSER_SUITES and os.environ.get("GITHUB_EVENT_NAME") == "push" and os.environ.get("GITHUB_REF") == "refs/heads/main":
        capture_runtime_inventory(suite)
    try:
        current = identity(suite)
    except ERRORS as exc:
        known = {"explicit full validation": "EXPLICIT_FULL",
                 "unverified checkout": "UNVERIFIED_CHECKOUT",
                 "runner identity unavailable": "RUNNER_IDENTITY_UNAVAILABLE",
                 "browser checkout differs from the event commit": "EVENT_HEAD_MISMATCH",
                 "browser sparse index differs from dependency closure": "SPARSE_CLOSURE_MISMATCH",
                 "excluded browser dependency is present in working tree": "SPARSE_FILE_PRESENT",
                 "incomplete Playwright browser installation": "INCOMPLETE_BROWSER_BUNDLE",
                 "unsupported browser symlink": "BROWSER_SYMLINK"}
        reuse_diagnostic(suite, known.get(str(exc), "IDENTITY_ERROR"), errorType=type(exc).__name__)
        print(f"CI reuse disabled: {type(exc).__name__}", flush=True)
        output(hit="false")
        return
    try:
        # Keep main push browser tests fresh for deployment and continuous verification.
        main_push = os.environ.get("GITHUB_EVENT_NAME") == "push" and os.environ.get("GITHUB_REF") == "refs/heads/main"
        if suite in BROWSER_SUITES and main_push:
            reuse_diagnostic(suite, "MAIN_FRESH_POLICY", current)
            previous = None
        else:
            previous = lookup(suite, current)
    except ERRORS as exc:
        reuse_diagnostic(suite, "LOOKUP_ERROR", current, errorType=type(exc).__name__)
        print(f"CI reuse lookup unavailable: {type(exc).__name__}", flush=True)
        previous = None
    elapsed = round(time.monotonic() - start)
    if previous:
        metric(suite, current, previous=previous, lookup_seconds=elapsed)
        output(hit="true")
        return
    path.write_bytes(canonical(dict(identity=current, started=time.monotonic(), lookupSeconds=elapsed)))
    output(hit="false")


def begin(suite):
    path = state_path(suite)
    if path.is_file():
        state = json.loads(path.read_bytes())
        state["started"] = time.monotonic()
        path.write_bytes(canonical(state))


def record(suite):
    prefix = "fixtures_" if suite == "legal-fixtures" else ""
    output(**{prefix + "publish": "false"})
    path = state_path(suite)
    if not path.is_file():
        return
    state = json.loads(path.read_bytes())
    current = state["identity"]
    seconds = round(time.monotonic() - state["started"])
    metric(suite, current, seconds=seconds, lookup_seconds=state["lookupSeconds"])
    # Do not publish from PR/dispatch runs. The reader also requires the whole
    # trusted push workflow to have succeeded, not just this individual step.
    if os.environ.get("GITHUB_EVENT_NAME") != "push" or os.environ.get("GITHUB_REF") != "refs/heads/main":
        return
    try:
        if identity(suite) != current or current["head"] != os.environ["GITHUB_SHA"] or not 0 <= seconds <= 1800:
            return
        receipt = dict(current, version=VERSION, suite=suite, result="success",
                       seconds=seconds, runId=int(os.environ["GITHUB_RUN_ID"]),
                       attempt=int(os.environ["GITHUB_RUN_ATTEMPT"]))
        receipt_path(suite).write_bytes(canonical(receipt))
        output(**{prefix + "publish": "true", prefix + "key": artifact_name(suite, current)})
        reuse_diagnostic(suite, "RECEIPT_READY", current, sourceRun=int(os.environ["GITHUB_RUN_ID"]))
    except ERRORS:
        print("CI verdict publication unavailable; no result stored", flush=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("phase", choices=("prepare", "begin", "record"))
    parser.add_argument("suite", choices=SUITES)
    args = parser.parse_args()
    {"prepare": prepare, "begin": begin, "record": record}[args.phase](args.suite)


if __name__ == "__main__":
    main()
