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

VERSION = 1
SUITES = ("frontend", "archive")
SHA = re.compile(r"[0-9a-f]{40}")
RECORD = re.compile(
    r"docs/legal-knowledge/(?:propositions/lk-[0-9a-f-]+\.json|"
    r"review/assessments/qa-[0-9a-f]{64}\.json|"
    r"review/results/[A-Za-z0-9_.-]+\.json|"
    r"review/runs/[A-Za-z0-9_.-]+\.jsonl)"
)
LIMIT = 16384


def canonical(value):
    return json.dumps(value, sort_keys=True, separators=(",", ":"), ensure_ascii=True).encode()


def command(*args):
    return subprocess.check_output(args, stderr=subprocess.STDOUT, timeout=30)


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
        if suite == "archive" and RECORD.fullmatch(path):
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
    if suite == "archive":
        tools.append(command("pdftotext", "-v").decode())
    manifest = {"version": VERSION, "suite": suite, "env": env, "tools": tools,
                "date": datetime.datetime.now(datetime.timezone.utc).date().isoformat(),
                "inputs": inventory(command("git", "ls-tree", "-r", "-z", "--full-tree", "HEAD"), suite)}
    return {"head": head, "tree": tree, "key": hashlib.sha256(canonical(manifest)).hexdigest()}


def gh(path, binary=False):
    data = subprocess.check_output(
        ["gh", "api", "--method", "GET", "repos/" + os.environ["GITHUB_REPOSITORY"] + "/" + path],
        stderr=subprocess.DEVNULL, timeout=15)
    return data if binary else json.loads(data)


def trusted(run, repo, rid):
    return (run.get("id") == rid and run.get("event") == "push" and run.get("head_branch") == "main"
            and run.get("status") == "completed" and run.get("conclusion") == "success"
            and run.get("path") in (".github/workflows/ci.yml", ".github/workflows/ci.yml@refs/heads/main")
            and (run.get("head_repository") or {}).get("full_name") == repo
            and (run.get("repository") or {}).get("full_name") == repo
            and isinstance(run.get("head_sha"), str) and SHA.fullmatch(run["head_sha"]))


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


def lookup(suite, current):
    repo = os.environ["GITHUB_REPOSITORY"]
    name = artifact_name(suite, current)
    for artifact in gh(f"actions/artifacts?name={name}&per_page=10")["artifacts"][:10]:
        if (artifact.get("name") != name or artifact.get("expired")
                or not isinstance(artifact.get("size_in_bytes"), int)
                or not 0 < artifact["size_in_bytes"] <= LIMIT):
            continue
        rid, aid = (artifact.get("workflow_run") or {}).get("id"), artifact.get("id")
        if type(rid) is not int or type(aid) is not int:
            continue
        run = gh(f"actions/runs/{rid}")
        if not trusted(run, repo, rid):
            continue
        receipt = decode(gh(f"actions/artifacts/{aid}/zip", binary=True))
        commit = gh(f"git/commits/{run['head_sha']}")
        if commit.get("sha") == run["head_sha"] and valid(
                receipt, run, suite, current["key"], commit["tree"]["sha"]):
            return receipt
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
                avoidedChecks=(2 if suite == "archive" else 1) if previous else 0,
                avoidedWorkflowRuns=0,
                estimatedAvoidedValidationSeconds=max(0, previous["seconds"] - lookup_seconds) if previous else 0,
                estimatedSavedRunnerSeconds=(max(0, previous["seconds"] - lookup_seconds)
                                             if previous and suite == "frontend" else None),
                sourceRun=previous["runId"] if previous else None,
                sourceTree=previous["tree"] if previous else None)
    line = "CI validation reuse: " + json.dumps(data, sort_keys=True)
    print(line, flush=True)
    if os.environ.get("GITHUB_STEP_SUMMARY"):
        with open(os.environ["GITHUB_STEP_SUMMARY"], "a", encoding="utf-8") as file:
            file.write("\n" + line + "\n")


ERRORS = (OSError, ValueError, KeyError, TypeError, AttributeError,
          zipfile.BadZipFile, subprocess.SubprocessError)


def prepare(suite):
    path = state_path(suite)
    path.parent.mkdir(parents=True, exist_ok=True)
    path.unlink(missing_ok=True)
    receipt_path(suite).unlink(missing_ok=True)
    start = time.monotonic()
    try:
        current = identity(suite)
    except ERRORS as exc:
        print(f"CI reuse disabled: {type(exc).__name__}", flush=True)
        output(hit="false")
        return
    try:
        previous = lookup(suite, current)
    except ERRORS as exc:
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
    output(publish="false")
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
        output(publish="true", key=artifact_name(suite, current))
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
