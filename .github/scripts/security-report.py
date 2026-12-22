"""Report aggregate CodeQL metrics, never raw alerts, from trusted hosted CI."""

import datetime
import json
import os
import re
import subprocess
import sys
import unittest

STATES = ("open", "fixed", "dismissed", "closed", "unknown")
SEVERITIES = ("critical", "high", "medium", "low", "error", "warning", "note", "unknown")


class ReportError(Exception):
    pass


def summarize(pages):
    if not isinstance(pages, list) or not pages:
        raise ReportError("Invalid paginated alert response")
    states = dict.fromkeys(STATES, 0)
    open_severities = dict.fromkeys(SEVERITIES, 0)
    seen = set()
    for page in pages:
        if not isinstance(page, list):
            raise ReportError("Invalid alert page")
        for alert in page:
            if not isinstance(alert, dict):
                raise ReportError("Invalid alert record")
            number = alert.get("number")
            if type(number) is not int or number <= 0 or number in seen:
                raise ReportError("Missing or duplicate alert identity")
            seen.add(number)
            state = alert.get("state")
            state = state if state in STATES else "unknown"
            states[state] += 1
            if state == "open":
                rule = alert.get("rule")
                if not isinstance(rule, dict):
                    raise ReportError("Invalid open alert rule")
                severity = rule.get("security_severity_level") or rule.get("severity")
                severity = severity if severity in SEVERITIES else "unknown"
                open_severities[severity] += 1
    return {"total": len(seen), "states": states, "open_by_severity": open_severities}


def fetch_pages(repo):
    if not re.fullmatch(r"[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+", repo):
        raise ReportError("Invalid repository identity")
    endpoint = (
        f"repos/{repo}/code-scanning/alerts"
        "?ref=refs%2Fheads%2Fmain&tool_name=CodeQL&per_page=100"
    )
    try:
        # Capture both streams: raw API responses and failure bodies are never logged.
        result = subprocess.run(
            ["gh", "api", "--paginate", "--slurp", "-H",
             "X-GitHub-Api-Version: 2022-11-28", endpoint],
            capture_output=True, check=True, timeout=180,
        )
        return json.loads(result.stdout)
    except (OSError, subprocess.SubprocessError, ValueError):
        raise ReportError("Code scanning API retrieval failed; counts unavailable") from None


def main():
    run_id = os.environ.get("SOURCE_RUN_ID", "")
    sha = os.environ.get("SOURCE_SCAN_SHA", "")
    if (run_id and not re.fullmatch(r"[0-9]+", run_id)) or (
        sha and not re.fullmatch(r"[a-f0-9]{40}", sha)
    ) or bool(run_id) != bool(sha):
        raise ReportError("Invalid source scan identity")
    metrics = summarize(fetch_pages(os.environ.get("GITHUB_REPOSITORY", "")))
    report = {
        "schema_version": 1,
        "scope": "CodeQL alerts for refs/heads/main",
        "snapshot_at": datetime.datetime.now(datetime.timezone.utc).isoformat(),
        "source_scan_run_id": run_id or None,
        "source_scan_sha": sha or None,
        "snapshot_is_exact_commit_analysis": False,
        **metrics,
    }
    # The only public output is this explicitly constructed aggregate document.
    print("SECURITY_REPORT_JSON=" + json.dumps(report, sort_keys=True))
    summary = os.environ.get("GITHUB_STEP_SUMMARY")
    if summary:
        with open(summary, "a", encoding="utf-8") as file:
            file.write("## CodeQL alert snapshot (main)\n\n")
            file.write("Current API snapshot, not an exact-commit scan result.\n\n")
            file.write("| State | Count |\n| --- | ---: |\n")
            for key, value in metrics["states"].items():
                file.write(f"| {key} | {value} |\n")
            file.write("\n| Open severity | Count |\n| --- | ---: |\n")
            for key, value in metrics["open_by_severity"].items():
                file.write(f"| {key} | {value} |\n")


class ReportTests(unittest.TestCase):
    def test_empty(self):
        self.assertEqual(summarize([[]])["total"], 0)

    def test_multiple_pages_and_no_sensitive_fields(self):
        result = summarize([
            [{"number": 1, "state": "open", "rule": {
                "security_severity_level": "high", "severity": "error",
                "description": "sensitive-detail",
            }, "most_recent_instance": {"location": {"path": "sensitive-path"}}}],
            [{"number": 2, "state": "fixed"},
             {"number": 3, "state": "dismissed"},
             {"number": 4, "state": "open", "rule": {"severity": "warning"}},
             {"number": 5, "state": "open", "rule": {"severity": "future-value"}}],
        ])
        self.assertEqual(result["states"]["open"], 3)
        self.assertEqual(result["states"]["fixed"], 1)
        self.assertEqual(result["states"]["dismissed"], 1)
        self.assertEqual(result["open_by_severity"]["high"], 1)
        self.assertEqual(result["open_by_severity"]["warning"], 1)
        self.assertEqual(result["open_by_severity"]["unknown"], 1)
        self.assertNotIn("sensitive", json.dumps(result))
        self.assertNotIn("future-value", json.dumps(result))

    def test_invalid_or_duplicate_fails_closed(self):
        for pages in ([], {}, [{"message": "failure"}],
                      [[{"number": 1}], [{"number": 1}]],
                      [[{"state": "open"}]],
                      [[{"number": 1, "state": "open"}]]):
            with self.subTest(pages=pages), self.assertRaises(ReportError):
                summarize(pages)

    def test_unknown_state_is_counted(self):
        self.assertEqual(summarize([[{"number": 1, "state": "new-state"}]])
                         ["states"]["unknown"], 1)


if __name__ == "__main__":
    if sys.argv[1:] == ["--self-test"]:
        unittest.main(argv=[sys.argv[0]])
    else:
        try:
            main()
        except Exception:
            # Do not expose unexpected response contents or exception arguments.
            print("SECURITY_REPORT_UNAVAILABLE: retrieval or validation failed", file=sys.stderr)
            sys.exit(1)
