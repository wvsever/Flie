#!/usr/bin/env python3
"""Dispatch a fixed Factory mode from an authenticated owner issue comment."""
import json
import os
import subprocess
import sys

REPOSITORY = "wvsever/Flie"
CONTROL_ISSUE = 904
COMMANDS = {"/factory recovery": "recovery",
            "/factory serialized": "serialized",
            "/factory publication": "publication"}


def dispatch_mode(event, repository, attempt):
    """Treat the event as data; deny anything outside the exact control channel."""
    try:
        repo, issue, comment = event["repository"], event["issue"], event["comment"]
        owner_id = repo["owner"]["id"]
        if (repository != REPOSITORY or repo["full_name"] != REPOSITORY
                or repo["default_branch"] != "main" or event["action"] != "created"
                or attempt != "1" or type(owner_id) is not int or owner_id <= 0
                or issue["number"] != CONTROL_ISSUE or "pull_request" in issue
                or issue["state"] != "open" or comment["author_association"] != "OWNER"
                or comment["user"]["id"] != owner_id or event["sender"]["id"] != owner_id
                or comment["user"]["type"] != "User" or event["sender"]["type"] != "User"):
            return None
        return COMMANDS.get(comment["body"])
    except (KeyError, TypeError, AttributeError):
        return None


def dispatch(event, repository, attempt, run=subprocess.run):
    mode = dispatch_mode(event, repository, attempt)
    if mode is None:
        print("No authorized Factory dispatch command.")
        return 0
    payload = json.dumps({"ref": "main", "inputs": {"mode": mode}})
    # No shell, no user-controlled endpoint or arguments, and no retry of an
    # ambiguous POST. A fresh owner comment explicitly requests another run.
    run(["gh", "api", "--method", "POST",
         f"repos/{REPOSITORY}/actions/workflows/legal-factory-requests.yml/dispatches",
         "--input", "-"], input=payload, text=True, check=True)
    print(f"Requested Factory workflow on main in {mode} mode.")
    return 0


if __name__ == "__main__":
    with open(os.environ["GITHUB_EVENT_PATH"], encoding="utf-8") as source:
        sys.exit(dispatch(json.load(source), os.environ["GITHUB_REPOSITORY"],
                          os.environ["GITHUB_RUN_ATTEMPT"]))
