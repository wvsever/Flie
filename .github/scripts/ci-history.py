"""Fetch only the complete Git histories required by CI routing and the history guard.

A shallow checkout of the exact tested tree is followed by a targeted, unshallow
fetch. Unlike checkout with fetch-depth: 0, this does not fetch every branch or
tag in the repository. Never run the guard on incomplete ancestry.
"""
import json
import os
import re
import subprocess
import sys


def git(*args):
    return subprocess.check_output(["git", *args], text=True).strip()


def event_base(event_name, event):
    if event_name == "pull_request":
        return event["pull_request"]["base"]["sha"]
    if event_name == "push":
        return event["before"]
    if event_name == "merge_group":
        return event["merge_group"]["base_sha"]
    return None


def require_sha(value):
    if not isinstance(value, str) or not re.fullmatch(r"[0-9a-f]{40}", value) or value == "0" * 40:
        raise ValueError("Invalid or missing commit SHA for history fetch")
    return value


def fetch_history(event_name, event):
    head = require_sha(git("rev-parse", "HEAD"))
    base = event_base(event_name, event)
    if base is not None:
        base = require_sha(base)
    refspecs = [
        f"+{head}:refs/ci/history/head",
        "+refs/heads/main:refs/remotes/origin/main",
    ]
    if base is not None and base != head:
        refspecs.append(f"+{base}:refs/ci/history/base")
    args = ["fetch", "--no-tags"]
    if git("rev-parse", "--is-shallow-repository") == "true":
        args.append("--unshallow")
    # Explicit refspecs override the clone's default wildcard refspec. Failure
    # stops CI rather than allowing a history guard on incomplete input.
    subprocess.run(["git", *args, "origin", *refspecs], check=True)
    if git("rev-parse", "--is-shallow-repository") != "false":
        raise RuntimeError("CI history remains shallow")
    if git("rev-parse", "HEAD") != head:
        raise RuntimeError("CI checkout changed during history fetch")
    if base is not None:
        git("cat-file", "-e", f"{base}^{{commit}}")
    git("rev-parse", "--verify", "origin/main^{commit}")


def main():
    with open(os.environ["GITHUB_EVENT_PATH"], encoding="utf-8") as file:
        event = json.load(file)
    fetch_history(os.environ["GITHUB_EVENT_NAME"], event)


if __name__ == "__main__":
    try:
        main()
    except (OSError, ValueError, KeyError, subprocess.SubprocessError, RuntimeError) as exc:
        print(f"CI history fetch failed: {exc}", file=sys.stderr)
        sys.exit(1)
