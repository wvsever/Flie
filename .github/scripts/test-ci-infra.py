"""Network-free tests for CI retry classification and the apt source restriction."""
import contextlib
import importlib.util
import io
import json
import re
import subprocess
import pathlib
import tempfile
import unittest

HERE = pathlib.Path(__file__).parent


def load(name, file):
    spec = importlib.util.spec_from_file_location(name, HERE / file)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


retry = load("ci_retry", "ci-retry.py")
apt = load("apt_sources", "apt-sources.py")

# The failing step of CI run 49164526632 (PR 268), abridged.
RUN_49164526632 = """\
Hit:2 http://us-east-1.ec2.archive.ubuntu.com/ubuntu noble InRelease
Err:6 https://packages.microsoft.com/ubuntu/24.04/prod noble InRelease
  403  Forbidden [IP: 13.107.246.40 443]
Reading package lists...
E: Failed to fetch https://packages.microsoft.com/ubuntu/24.04/prod/dists/noble/InRelease  403  Forbidden [IP: 13.107.246.40 443]
E: The repository 'https://packages.microsoft.com/ubuntu/24.04/prod noble InRelease' is no longer signed.
Failed to install browsers
Error: Installation process exited with code: 100
"""


class OwnerFactoryDispatch(unittest.TestCase):
    def event(self, body="/factory recovery"):
        return {
            "action": "created",
            "repository": {"full_name": "wvsever/Flie", "default_branch": "main", "owner": {"id": 123}},
            "issue": {"number": 904, "state": "open"},
            "comment": {"body": body, "author_association": "OWNER", "user": {"id": 123, "type": "User"}},
            "sender": {"id": 123, "type": "User"},
        }

    def test_factory_manual_recovery_jobs_require_literal_main_ref(self):
        workflow = (HERE.parent / "workflows" / "legal-factory-requests.yml").read_text()
        # Check the job-level predicate rather than comments or later step guards.
        jobs = dict(re.findall(r"(?ms)^  ([a-z-]+):\n(.*?)(?=^  [a-z-]+:\n|\Z)", workflow))
        for name in ("execute", "recover-read-only", "report", "publish",
                     "recover-publication-prs", "start-publication-ci"):
            with self.subTest(job=name):
                predicate = re.search(r"(?m)^    if: (.*(?:\n      [^\n]*)*)", jobs[name])
                self.assertIsNotNone(predicate)
                self.assertIn("github.ref == 'refs/heads/main'", predicate.group(1))
        for name in ("route", "read-only"):
            with self.subTest(job=name):
                predicate = re.search(r"(?m)^    if: (.*(?:\n      [^\n]*)*)", jobs[name])
                self.assertIsNotNone(predicate)
                self.assertIn("github.event_name == 'push'", predicate.group(1))

    def test_only_fixed_modes_and_endpoint(self):
        dispatch = load("owner_dispatch", "factory-owner-dispatch.py")
        for mode in ("recovery", "serialized", "publication"):
            calls = []
            dispatch.dispatch(self.event("/factory " + mode), "wvsever/Flie", "1",
                              run=lambda args, **kwargs: calls.append((args, kwargs)))
            self.assertEqual(len(calls), 1)
            args, kwargs = calls[0]
            self.assertEqual(args, ["gh", "api", "--method", "POST",
                                    "repos/wvsever/Flie/actions/workflows/legal-factory-requests.yml/dispatches",
                                    "--input", "-"])
            self.assertEqual(json.loads(kwargs["input"]), {"ref": "main", "inputs": {"mode": mode}})
            self.assertTrue(kwargs["check"])

    def test_rejects_nonowner_wrong_issue_edited_comment_and_injection(self):
        dispatch = load("owner_dispatch", "factory-owner-dispatch.py")
        for body in ("/factory recovery; echo injected", "/factory recovery\\n", "/factory other", "/Factory recovery"):
            self.assertIsNone(dispatch.dispatch_mode(self.event(body), "wvsever/Flie", "1"))
        for section, key, value in (
            ("sender", "id", 321), ("comment", "user", {"id": 321, "type": "User"}),
            ("comment", "author_association", "COLLABORATOR"),
            ("comment", "user", {"id": 123, "type": "Bot"}),
            ("issue", "number", 905), ("issue", "state", "closed"), ("issue", "pull_request", {}),
            ("repository", "default_branch", "other"),
        ):
            event = self.event()
            event[section][key] = value
            self.assertIsNone(dispatch.dispatch_mode(event, "wvsever/Flie", "1"))
        event = self.event()
        event["action"] = "edited"
        self.assertIsNone(dispatch.dispatch_mode(event, "wvsever/Flie", "1"))
        self.assertIsNone(dispatch.dispatch_mode(self.event(), "other/Flie", "1"))
        self.assertIsNone(dispatch.dispatch_mode(self.event(), "wvsever/Flie", "2"))
        self.assertIsNone(dispatch.dispatch_mode({}, "wvsever/Flie", "1"))


class Transient(unittest.TestCase):
    def test_infrastructure_failures(self):
        for output in (RUN_49164526632,
                       "npm error code ECONNRESET\nnpm error network aborted",
                       "npm ERR! code E503\nnpm ERR! 503 Service Unavailable - GET https://registry.npmjs.org/x",
                       "npm error errno ETIMEDOUT",
                       "Err:1 http://archive.ubuntu.com noble InRelease\n  Temporary failure resolving 'archive'",
                       "E: Failed to fetch http://x/y.deb  Hash Sum mismatch",
                       "Error: Download failed: server returned code 503. URL: https://cdn.playwright.dev/x.zip",
                       "curl: (6) Could not resolve host: example.invalid"):
            self.assertIsNotNone(retry.transient(output), output)
        self.assertIn("403", retry.transient(RUN_49164526632))

    def test_validation_failures_are_not_retried(self):
        for output in ("npm error code EUSAGE\nnpm error `npm ci` can only install packages when your "
                       "package.json and package-lock.json are in sync",
                       "npm error code EINTEGRITY\nnpm error sha512-abc integrity checksum failed",
                       "E: Unable to locate package poppler-utilz",
                       "E: The repository 'https://x noble InRelease' is not signed.",
                       "1 failed\n  tests/e2e/shell.spec.ts:10 navigation",
                       "AssertionError: 403 != 200", ""):
            self.assertIsNone(retry.transient(output), output)


class Retry(unittest.TestCase):
    def run_main(self, results, attempts=3):
        calls, sleeps = [], []

        def run(command):
            calls.append(command)
            return results[len(calls) - 1]

        out = io.StringIO()
        with contextlib.redirect_stdout(out):
            code = retry.main(["--attempts", str(attempts), "--delay", "5", "--", "npm", "ci"], run, sleeps.append)
        return code, len(calls), sleeps, out.getvalue()

    def test_transient_then_success_backs_off_exponentially(self):
        code, calls, sleeps, out = self.run_main([(1, "ECONNRESET"), (1, "ETIMEDOUT"), (0, "")])
        self.assertEqual((code, calls, sleeps), (0, 3, [5, 10]))
        self.assertIn("Recovered after retry", out)

    def test_validation_failure_is_returned_at_once(self):
        code, calls, sleeps, out = self.run_main([(1, "npm error code EINTEGRITY")])
        self.assertEqual((code, calls, sleeps), (1, 1, []))
        self.assertNotIn(retry.INFRA_TITLE, out)

    def test_bounded_and_annotated_as_infrastructure(self):
        code, calls, sleeps, out = self.run_main([(100, RUN_49164526632)] * 3)
        self.assertEqual((code, calls, sleeps), (100, 3, [5, 10]))
        self.assertIn(f"::error title={retry.INFRA_TITLE}::", out)
        self.assertNotIn("\n", out.split(f"title={retry.INFRA_TITLE}::")[1].rstrip("\n"))

    def test_attempts_are_capped(self):
        code, calls, _, _ = self.run_main([(1, "ECONNRESET")] * 6, attempts=99)
        self.assertEqual((code, calls), (1, 6))

    def test_usage(self):
        with contextlib.redirect_stderr(io.StringIO()):
            self.assertEqual(retry.main(["--"]), 2)
            self.assertEqual(retry.main(["--bogus", "--", "true"]), 2)


class ResourceDiagnostics(unittest.TestCase):
    def test_numeric_metrics_and_cache_states(self):
        resource = load("ci_resource", "ci-resource.py")
        self.assertEqual(resource.parse_metrics("Command exited with non-zero status 7\n1.2 0.3 4096 8 16\n"),
                         {"userSeconds": 1.2, "systemSeconds": 0.3, "peakRssKiB": 4096,
                          "fsInputBlocks": 8, "fsOutputBlocks": 16})
        self.assertIsNone(resource.parse_metrics("not measured"))
        self.assertEqual(resource.cache_state("true", "true"), "exact")
        self.assertEqual(resource.cache_state("false", "true"), "partial")
        self.assertEqual(resource.cache_state("false", "false"), "miss")
        self.assertEqual(resource.cache_state("", ""), "unknown")

    def test_profile_preserves_failure_and_redacts_command(self):
        import sys
        resource = load("ci_resource", "ci-resource.py")
        out = io.StringIO()
        with contextlib.redirect_stdout(out):
            code = resource.profile("unit-test", [sys.executable, "-c", "raise SystemExit(7)"])
        self.assertEqual(code, 7)
        row = json.loads(out.getvalue().split(": ", 1)[1])
        self.assertEqual(row["label"], "unit-test")
        self.assertEqual(row["exitCode"], 7)
        self.assertGreaterEqual(row["wallSeconds"], 0)
        self.assertNotIn("SystemExit", out.getvalue())

    def test_parallel_runner_still_fails_if_a_command_fails(self):
        result = subprocess.run(["bash", str(HERE / "run-parallel.sh"),
                                 "passing::true", "failing::exit 7"], capture_output=True, text=True)
        self.assertEqual(result.returncode, 1)
        self.assertIn("CI resource timing v1:", result.stdout)
        self.assertIn("failing failed (exit 7)", result.stdout)


class AptSources(unittest.TestCase):
    def test_ubuntu_only(self):
        self.assertTrue(apt.ubuntu_only("deb mirror+file:/etc/apt/apt-mirrors.txt noble main"))
        self.assertTrue(apt.ubuntu_only(
            "Types: deb\nURIs: http://azure.archive.ubuntu.com/ubuntu/\nSuites: noble noble-updates\n"
            "Signed-By: /usr/share/keyrings/ubuntu-archive-keyring.gpg\n"))
        self.assertTrue(apt.ubuntu_only("deb http://security.ubuntu.com/ubuntu noble-security main"))
        self.assertTrue(apt.ubuntu_only("# deb https://packages.microsoft.com/ubuntu/24.04/prod noble main\n"))
        self.assertFalse(apt.ubuntu_only(
            "deb [arch=amd64 signed-by=/usr/share/keyrings/microsoft.gpg] "
            "https://packages.microsoft.com/ubuntu/24.04/prod noble main"))
        self.assertFalse(apt.ubuntu_only("deb http://archive.ubuntu.com.evil.example.invalid/ubuntu noble main"))
        self.assertFalse(apt.ubuntu_only("deb mirror+file:/tmp/mirrors.txt noble main"))
        self.assertFalse(apt.ubuntu_only("deb https://ppa.launchpadcontent.net/git-core/ppa/ubuntu noble main"))

    def test_restrict_disables_only_foreign_files_and_keeps_keys(self):
        with tempfile.TemporaryDirectory() as root:
            base = pathlib.Path(root, "etc/apt")
            (base / "sources.list.d").mkdir(parents=True)
            (base / "apt.conf.d").mkdir()
            (base / "trusted.gpg.d").mkdir()
            (base / "trusted.gpg.d/microsoft.gpg").write_bytes(b"key")
            (base / "sources.list").write_text("deb mirror+file:/etc/apt/apt-mirrors.txt noble main\n")
            (base / "sources.list.d/ubuntu.sources").write_text("URIs: http://archive.ubuntu.com/ubuntu/\n")
            (base / "sources.list.d/microsoft-prod.list").write_text(
                "deb https://packages.microsoft.com/ubuntu/24.04/prod noble main\n")
            (base / "sources.list.d/notes.txt").write_text("https://packages.microsoft.com\n")
            self.assertEqual(apt.restrict(root), ["microsoft-prod.list"])
            self.assertEqual(sorted(p.name for p in (base / "sources.list.d").iterdir()),
                             ["notes.txt", "ubuntu.sources"])
            self.assertTrue((base / "sources.list.d.disabled/microsoft-prod.list").is_file())
            self.assertTrue((base / "trusted.gpg.d/microsoft.gpg").is_file())
            self.assertTrue((base / "sources.list").is_file())
            conf = (base / "apt.conf.d/80-ci-retries").read_text()
            self.assertIn("Acquire::Retries", conf)
            self.assertNotIn("AllowUnauthenticated", conf)
            self.assertNotIn("AllowInsecure", conf)
            # Idempotent.
            self.assertEqual(apt.restrict(root), [])


class DeploymentGate(unittest.TestCase):
    def test_workflows_require_full_ci_from_one_trusted_suite(self):
        # Exercise the actual jq expressions, not a separately implemented predicate.
        predicates = []
        for filename in ("demo-refresh.yml", "deploy.yml"):
            workflow = (HERE.parent / "workflows" / filename).read_text()
            predicates.extend(re.findall(r"--jq '([^'\n]*group_by\(\.check_suite\.id\)[^'\n]*)'", workflow))
        # demo-refresh: trigger suite, candidate commit, merged PR head of a reused verdict; deploy: revision.
        self.assertEqual(len(predicates), 4)
        self.assertEqual(len(set(predicates)), 1)
        names = ("Lint, test, build, smoke and browser tests",
                 "Static and repository checks", "Build, smoke and operational rehearsals")

        def check(name, suite=1, app=15368, conclusion="success"):
            return {"name": name, "app": {"id": app}, "conclusion": conclusion,
                    "check_suite": {"id": suite}}

        good = [check(name) for name in names]
        cases = [
            (good, "success"),
            (good[:2] + [check(names[2], conclusion="skipped")], "missing"),
            (good[:2] + [check(names[2], suite=2)], "missing"),
            (good[:2] + [check(names[2], app=999)], "missing"),
            (good[:2] + [check(names[2], conclusion="failure")], "missing"),
            ([], "missing"),
        ]
        for predicate in predicates:
            for checks, expected in cases:
                actual = subprocess.check_output(
                    ["jq", "-r", predicate], input=json.dumps({"check_runs": checks}), text=True).strip()
                self.assertEqual(actual, expected)

    def test_demo_refresh_accepts_reused_verdict_only_with_marker(self):
        workflow = (HERE.parent / "workflows" / "demo-refresh.yml").read_text()
        reused = re.findall(r"REUSED_CI='([^'\n]*)'", workflow)
        self.assertEqual(len(reused), 1)
        self.assertIn('.parents[1].sha', workflow)

        def check(name, suite=1, app=15368, conclusion="success"):
            return {"name": name, "app": {"id": app}, "conclusion": conclusion,
                    "check_suite": {"id": suite}}

        aggregate, marker = "Lint, test, build, smoke and browser tests", "Reuse merge-queue CI result"
        cases = [
            ([check(aggregate), check(marker)], "reused"),
            ([check(aggregate)], "missing"),
            ([check(marker)], "missing"),
            ([check(aggregate), check(marker, suite=2)], "missing"),
            ([check(aggregate), check(marker, app=999)], "missing"),
            ([check(aggregate), check(marker, conclusion="skipped")], "missing"),
        ]
        for checks, expected in cases:
            actual = subprocess.check_output(
                ["jq", "-r", reused[0]], input=json.dumps({"check_runs": checks}), text=True).strip()
            self.assertEqual(actual, expected)


if __name__ == "__main__":
    unittest.main()
