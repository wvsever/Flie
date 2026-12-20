"""Export CodeQL alerts to a fixed, verified private repository only."""

import base64
import datetime
import hashlib
import json
import os
from pathlib import Path
import re
import runpy
import subprocess
import sys
import unittest
from unittest.mock import patch

SOURCE = "wvsever/Flie"
DESTINATION = "wvsever/Flie-Security"
BRANCH = "main"
helper = runpy.run_path(str(Path(__file__).with_name("security-report.py")))
summarize = helper["summarize"]
fetch_pages = helper["fetch_pages"]


class ExportError(Exception):
    pass


def destination_api(token, endpoint, payload=None):
    if not token:
        raise ExportError("Destination token missing")
    # Never print API responses, payloads, commands, or exception arguments.
    env = dict(os.environ, GH_TOKEN=token, GH_DEBUG="")
    env.pop("DESTINATION_TOKEN", None)
    command = ["gh", "api", "-H", "X-GitHub-Api-Version: 2022-11-28", endpoint]
    if payload is not None:
        command += ["--method", "PUT", "--input", "-"]
    result = subprocess.run(
        command, input=None if payload is None else json.dumps(payload).encode(),
        capture_output=True, check=True, timeout=120, env=env,
    )
    return json.loads(result.stdout)


def verify_destination(token):
    repo = destination_api(token, f"repos/{DESTINATION}")
    if not isinstance(repo, dict) or (
        repo.get("full_name") != DESTINATION
        or repo.get("private") is not True
        or repo.get("visibility") != "private"
        or repo.get("default_branch") != BRANCH
        or repo.get("archived") is not False
        or repo.get("disabled") is not False
    ):
        raise ExportError("Destination identity, privacy, or branch not verified")
    return repo["id"]


def select_fields(value, fields):
    if not isinstance(value, dict):
        return {}
    return {key: value[key] for key in fields if key in value}


def project_alert(alert):
    record = select_fields(alert, (
        "number", "state", "created_at", "updated_at", "fixed_at",
        "dismissed_at", "dismissed_reason", "html_url",
    ))
    record["rule"] = select_fields(alert.get("rule"), (
        "id", "name", "description", "severity", "security_severity_level",
        "tags", "help_uri",
    ))
    instance = alert.get("most_recent_instance")
    record["most_recent_instance"] = select_fields(instance, (
        "ref", "commit_sha", "analysis_key", "category", "state", "classifications",
        "message",
    ))
    if isinstance(instance, dict):
        record["most_recent_instance"]["location"] = select_fields(
            instance.get("location"),
            ("path", "start_line", "end_line", "start_column", "end_column"),
        )
    return record


def build_report(pages, run_id, attempt, source_run, source_sha):
    for value in (run_id, attempt):
        if not re.fullmatch(r"[1-9][0-9]*", value):
            raise ExportError("Invalid export run identity")
    if bool(source_run) != bool(source_sha) or (
        source_run and not re.fullmatch(r"[1-9][0-9]*", source_run)
    ) or (source_sha and not re.fullmatch(r"[a-f0-9]{40}", source_sha)):
        raise ExportError("Invalid source scan identity")
    metrics = summarize(pages)
    alerts = sorted(
        (project_alert(alert) for page in pages for alert in page),
        key=lambda alert: alert["number"],
    )
    return {
        "schema_version": 1,
        "repository": SOURCE,
        "scope": "CodeQL alerts for refs/heads/main",
        "snapshot_at": datetime.datetime.now(datetime.timezone.utc).isoformat(),
        "snapshot_is_exact_commit_analysis": False,
        "source_scan_run_id": source_run or None,
        "source_scan_sha": source_sha or None,
        "export_run_id": run_id,
        "export_run_attempt": attempt,
        "metrics": metrics,
        "alerts": alerts,
    }


def publish(token, destination_id, report):
    # Recheck immediately before the only mutation. Refuse all public destinations.
    if verify_destination(token) != destination_id:
        raise ExportError("Destination repository identity changed")
    run_id = report["export_run_id"]
    attempt = report["export_run_attempt"]
    if not all(re.fullmatch(r"[1-9][0-9]*", x) for x in (run_id, attempt)):
        raise ExportError("Invalid export run identity")
    path = f"reports/codeql/{run_id}-{attempt}.json"
    data = (json.dumps(report, sort_keys=True, indent=2, ensure_ascii=True) + "\n").encode()
    if len(data) > 10 * 1024 * 1024:
        raise ExportError("Snapshot exceeds bounded export size")
    # A unique run/attempt path and no existing blob SHA prevent replacement.
    result = destination_api(token, f"repos/{DESTINATION}/contents/{path}", {
        "message": f"Record CodeQL snapshot {run_id}-{attempt}",
        "content": base64.b64encode(data).decode("ascii"),
        "branch": BRANCH,
    })
    if not isinstance(result, dict):
        raise ExportError("Missing publication receipt")
    receipt = result.get("content") or {}
    expected = hashlib.sha1(f"blob {len(data)}\0".encode() + data).hexdigest()
    if receipt.get("path") != path or receipt.get("sha") != expected:
        raise ExportError("Private publication receipt mismatch")


def main():
    if os.environ.get("GITHUB_REPOSITORY") != SOURCE:
        raise ExportError("Unexpected source repository")
    if os.environ.get("GITHUB_REF") != "refs/heads/main":
        raise ExportError("Unexpected source ref")
    token = os.environ.pop("DESTINATION_TOKEN", "")
    destination_id = verify_destination(token)
    pages = fetch_pages(SOURCE)
    report = build_report(
        pages, os.environ.get("GITHUB_RUN_ID", ""),
        os.environ.get("GITHUB_RUN_ATTEMPT", ""),
        os.environ.get("SOURCE_RUN_ID", ""), os.environ.get("SOURCE_SCAN_SHA", ""),
    )
    publish(token, destination_id, report)
    print("CONFIDENTIAL_SECURITY_EXPORT_OK")


class ExportTests(unittest.TestCase):
    def private_repo(self):
        return {"id": 123, "full_name": DESTINATION, "private": True,
                "visibility": "private", "default_branch": BRANCH,
                "archived": False, "disabled": False}

    def test_reject_unverified_destination(self):
        for changes in ({"private": False}, {"visibility": "public"},
                        {"full_name": "other/repo"}, {"default_branch": "other"},
                        {"archived": True}, {"disabled": True}):
            with self.subTest(changes=changes):
                with patch(__name__ + ".destination_api",
                           return_value=self.private_repo() | changes):
                    with self.assertRaises(ExportError):
                        verify_destination("synthetic-token")

    def test_projection_and_metrics(self):
        report = build_report([[{
            "number": 7, "state": "open", "dismissed_comment": "not exported",
            "rule": {"id": "test/rule", "security_severity_level": "high"},
            "most_recent_instance": {"location": {"path": "example.ts", "start_line": 4}},
        }]], "1", "1", "2", "a" * 40)
        self.assertEqual(report["metrics"]["open_by_severity"]["high"], 1)
        self.assertEqual(report["alerts"][0]["most_recent_instance"]["location"]["path"],
                         "example.ts")
        self.assertNotIn("dismissed_comment", report["alerts"][0])
        self.assertFalse(report["snapshot_is_exact_commit_analysis"])

    def test_duplicate_and_invalid_run_rejected(self):
        for pages, run in (([[{"number": 1}, {"number": 1}]], "1"), ([[]], "../x")):
            with self.assertRaises(Exception):
                build_report(pages, run, "1", "", "")

    def test_publish_checks_identity_and_receipt(self):
        report = build_report([[]], "1", "2", "", "")
        with patch(__name__ + ".verify_destination", return_value=456):
            with patch(__name__ + ".destination_api") as api:
                with self.assertRaises(ExportError):
                    publish("synthetic", 123, report)
                api.assert_not_called()
        def receipt(token, endpoint, payload):
            self.assertEqual(endpoint, f"repos/{DESTINATION}/contents/reports/codeql/1-2.json")
            self.assertNotIn("sha", payload)
            data = base64.b64decode(payload["content"])
            sha = hashlib.sha1(f"blob {len(data)}\0".encode() + data).hexdigest()
            return {"content": {"path": "reports/codeql/1-2.json", "sha": sha}}
        with patch(__name__ + ".verify_destination", return_value=123):
            with patch(__name__ + ".destination_api", side_effect=receipt):
                publish("synthetic", 123, report)


if __name__ == "__main__":
    if sys.argv[1:] == ["--self-test"]:
        unittest.main(argv=[sys.argv[0]])
    else:
        try:
            main()
        except Exception:
            # Never include alert contents, destination API errors, or credentials.
            print("CONFIDENTIAL_SECURITY_EXPORT_FAILED", file=sys.stderr)
            sys.exit(1)
