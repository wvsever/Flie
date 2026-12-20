#!/usr/bin/env python3
"""Refresh active clean Factory request branches from trusted main.

No force push, no request mutation, no claim or response writes. The merge
commit uses main's exact tree outside the unchanged request subtree. Repository
rules and token permissions remain authoritative; refusals are reported.
"""
import argparse
import collections
import datetime
import json
import os
import pathlib
import re
import subprocess
import time

from legalfactory import claims, remote
from legalfactory.remotestore import git_env, push_failure_kind

ROOT = pathlib.Path(__file__).resolve().parents[1]
WORKFLOW = ".github/workflows/legal-factory-requests.yml"
SHA = re.compile(r"[0-9a-f]{40}\Z")
AUTOMATION_SESSIONS = {"flie-merge-queue", "flie-bulk-publication", remote.PREPARED_POOL_SESSION}
MAX_REFRESH = 20
ACTIVE_HOURS = 6


def git(repo, *args, data=None, check=True):
    done = subprocess.run(["git", *args], cwd=repo, input=data, capture_output=True,
                          env=git_env(), timeout=60)
    if check and done.returncode:
        raise ValueError(f"git {args[0]} failed")
    return done


def output(repo, *args, data=None):
    return git(repo, *args, data=data).stdout


def remote_tip(repo, remote_name, branch):
    rows = output(repo, "ls-remote", "--refs", remote_name, f"refs/heads/{branch}").splitlines()
    if not rows:
        return None
    if len(rows) != 1:
        raise ValueError("ambiguous remote ref")
    sha, ref = rows[0].decode("ascii").split("\t")
    if not SHA.fullmatch(sha) or ref != f"refs/heads/{branch}":
        raise ValueError("invalid remote ref")
    return sha


def entry(repo, commit, path):
    return output(repo, "ls-tree", "-z", commit, "--", path)


def live_sessions(ledger, now):
    return {c["session"] for c in ledger["claims"] if c.get("state") in claims.ACTIVE
            and isinstance(c.get("session"), str) and c.get("expiresAt")
            and datetime.datetime.fromisoformat(c["expiresAt"].replace("Z", "+00:00")) > now}


def active_request_heads(repo, remote_name, now, hours=ACTIVE_HOURS):
    prefix = f"refs/remotes/{remote_name}/{remote.REQUEST_PREFIX}"
    output(repo, "fetch", "--quiet", "--no-tags", "--prune", remote_name,
           f"+refs/heads/{remote.REQUEST_PREFIX}*:{prefix}*")
    _, ledger = claims.GitBackend(repo, remote_name, remote.CLAIMS_BRANCH).fetch()
    live = live_sessions(ledger, now)
    cutoff = now.timestamp() - hours * 3600
    rows = output(repo, "for-each-ref", "--format=%(objectname) %(committerdate:unix) %(refname)", prefix)
    candidates = []
    for line in rows.decode("utf-8").splitlines():
        sha, stamp, ref = line.split(" ", 2)
        session = ref[len(prefix):] if ref.startswith(prefix) else ""
        if not SHA.fullmatch(sha) or not remote.SESSION.fullmatch(session):
            raise ValueError("invalid request ref inventory")
        if session in AUTOMATION_SESSIONS:
            continue
        if session not in live and int(stamp) < cutoff:
            continue
        # A previous refresh alone must not make an inactive agent recent.
        last = output(repo, "log", "-1", "--format=%ct", sha, "--", remote.REQUEST_DIR).strip()
        if not last:
            continue
        activity = int(last)
        if session in live or activity >= cutoff:
            candidates.append((session in live, activity, remote.REQUEST_PREFIX + session, sha))
    return sorted(candidates, key=lambda row: (not row[0], -row[1], row[2]))


def prepare_refresh(repo, main, tip):
    """Return (outcome, merge commit or None), never modifying a ref."""
    current = entry(repo, main, WORKFLOW)
    if not current:
        raise ValueError("trusted main workflow absent")
    if entry(repo, tip, WORKFLOW) == current:
        return "CURRENT", None
    bases = output(repo, "merge-base", "--all", main, tip).decode("ascii").splitlines()
    if len(bases) != 1 or not SHA.fullmatch(bases[0]):
        return "UNSAFE_HISTORY", None
    base = bases[0]
    # The request namespace must not exist in trusted main or its merge base.
    if entry(repo, main, remote.REQUEST_DIR) or entry(repo, base, remote.REQUEST_DIR):
        return "UNSAFE_MAIN_REQUEST_NAMESPACE", None
    changed = output(repo, "diff", "--name-only", "--no-renames", "-z", base, tip).split(b"\0")
    paths = {p.decode("utf-8") for p in changed if p}
    if not paths or any(not remote.REQUEST_FILE.fullmatch(p)
                        or not remote.REQUEST_ID.fullmatch(pathlib.PurePosixPath(p).stem) for p in paths):
        return "UNSAFE_REQUEST_DELTA", None
    records = output(repo, "ls-tree", "-r", "-z", tip, "--", remote.REQUEST_DIR).split(b"\0")
    actual = set()
    for row in records:
        if not row:
            continue
        meta, name = row.split(b"\t", 1)
        mode, kind, oid = meta.decode("ascii").split()
        path = name.decode("utf-8")
        if (mode not in {"100644", "100755"} or kind != "blob" or not SHA.fullmatch(oid)
                or path not in paths or path in actual):
            return "UNSAFE_REQUEST_TREE", None
        actual.add(path)
    if actual != paths:
        return "UNSAFE_REQUEST_TREE", None
    subtree = entry(repo, tip, remote.REQUEST_DIR)
    if not re.fullmatch(rb"040000 tree [a-f0-9]{40}\tfactory-requests\0", subtree):
        return "UNSAFE_REQUEST_TREE", None
    # Tree plumbing retains the exact request subtree, including blob IDs and
    # regular file modes. It never checks out or executes agent branch code.
    root = output(repo, "ls-tree", "-z", main) + subtree
    tree = output(repo, "mktree", "-z", data=root).decode("ascii").strip()
    if not SHA.fullmatch(tree):
        raise ValueError("invalid refresh tree")
    commit = output(repo, "commit-tree", tree, "-p", tip, "-p", main, "-m",
                    "Refresh Factory request workflow from trusted main").decode("ascii").strip()
    if not SHA.fullmatch(commit):
        raise ValueError("invalid refresh commit")
    parents = output(repo, "rev-list", "--parents", "-n", "1", commit).decode("ascii").split()
    delta = output(repo, "diff", "--name-only", "--no-renames", "-z", main, commit)
    if (parents != [commit, tip, main] or entry(repo, commit, remote.REQUEST_DIR) != subtree
            or entry(repo, commit, WORKFLOW) != current
            or {p.decode("utf-8") for p in delta.split(b"\0") if p} != paths):
        raise ValueError("refresh exact-tree verification failed")
    return "PREPARED", commit


def push_refresh(repo, remote_name, main_branch, main, branch, tip, commit):
    if remote_tip(repo, remote_name, main_branch) != main:
        return "MAIN_ADVANCED"
    if remote_tip(repo, remote_name, branch) != tip:
        return "REQUEST_ADVANCED"
    # Never force. A concurrent agent append makes this non-fast-forward.
    done = git(repo, "push", "--porcelain", remote_name, f"{commit}:refs/heads/{branch}", check=False)
    if done.returncode:
        return push_failure_kind(done)
    if remote_tip(repo, remote_name, branch) != commit:
        return "REQUEST_ADVANCED_AFTER_PUSH"
    return "REFRESHED"


def refresh(repo, remote_name="origin", main_branch="main", apply=False, now=None, maximum=MAX_REFRESH):
    if not 1 <= maximum <= MAX_REFRESH:
        raise ValueError("refresh limit outside bound")
    now = now or datetime.datetime.now(datetime.timezone.utc)
    main = output(repo, "rev-parse", "HEAD").decode("ascii").strip()
    if not SHA.fullmatch(main) or remote_tip(repo, remote_name, main_branch) != main:
        return {"outcomes": {"MAIN_ADVANCED": 1}, "rows": [], "apply": apply}
    candidates = active_request_heads(repo, remote_name, now)
    outcomes = collections.Counter()
    rows = []
    started = time.monotonic()
    attempts = 0
    for live, activity, branch, tip in candidates:
        if attempts >= maximum or time.monotonic() - started > 180:
            outcomes["DEFERRED_BUDGET"] += 1
            continue
        outcome, commit = prepare_refresh(repo, main, tip)
        if commit:
            attempts += 1
            if apply:
                outcome = push_refresh(repo, remote_name, main_branch, main, branch, tip, commit)
        rows.append({"branch": branch, "oldHead": tip, "activeClaim": live,
                     "lastRequestEpoch": activity, "outcome": outcome, "newHead": commit})
        outcomes[outcome] += 1
        if outcome in {"MAIN_ADVANCED", "ACCESS_DENIED", "REPOSITORY_POLICY", "REMOTE_REJECTED"}:
            outcomes["DEFERRED_POLICY_OR_REF"] += len(candidates) - len(rows)
            break
    return {"main": main, "activeBranches": len(candidates), "attempted": attempts,
            "outcomes": dict(outcomes), "rows": rows, "apply": apply,
            "seconds": round(time.monotonic() - started, 2)}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--main", default="main")
    parser.add_argument("--remote", default="origin")
    parser.add_argument("--apply", action="store_true")
    args = parser.parse_args()
    if (not re.fullmatch(r"[A-Za-z0-9][A-Za-z0-9_.-]*", args.remote)
            or not re.fullmatch(r"[A-Za-z0-9][A-Za-z0-9_./-]*", args.main)):
        raise SystemExit("invalid remote or main")
    report = refresh(ROOT, args.remote, args.main, args.apply)
    print("Factory request workflow refresh: " + json.dumps(report, sort_keys=True))
    if os.environ.get("GITHUB_STEP_SUMMARY"):
        with open(os.environ["GITHUB_STEP_SUMMARY"], "a", encoding="utf-8") as out:
            out.write("\n### Active request workflow refresh\n\n" +
                      "\x60\x60\x60json\n" + json.dumps(report, indent=2, sort_keys=True) +
                      "\n\x60\x60\x60\n")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
