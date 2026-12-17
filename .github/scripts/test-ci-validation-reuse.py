"""Network-free regressions for CI receipt trust and invalidation."""
import importlib.util
import io
import json
from pathlib import Path
import unittest
import tempfile
from unittest.mock import patch
import zipfile

spec = importlib.util.spec_from_file_location("reuse", Path(__file__).with_name("ci-validation-reuse.py"))
reuse = importlib.util.module_from_spec(spec)
spec.loader.exec_module(reuse)

A, B, C = "a" * 40, "b" * 40, "c" * 40
KEY = "d" * 64
REPO = "wvsever/Flie"


def row(path, oid=A, mode="100644", kind="blob"):
    return f"{mode} {kind} {oid}\t{path}\0".encode()


def run(**changes):
    return dict({"id": 123, "event": "push", "head_branch": "main",
                 "status": "completed", "conclusion": "success",
                 "path": ".github/workflows/ci.yml", "head_sha": A,
                 "head_repository": {"full_name": REPO},
                 "repository": {"full_name": REPO}, "run_attempt": 2}, **changes)


def receipt(**changes):
    return dict({"version": reuse.VERSION, "suite": "archive", "key": KEY,
                 "result": "success", "head": A, "tree": B, "runId": 123,
                 "attempt": 2, "seconds": 20}, **changes)


def archive(data, name="receipt.json"):
    buf = io.BytesIO()
    with zipfile.ZipFile(buf, "w") as file:
        file.writestr(name, json.dumps(data))
    return buf.getvalue()


class ReuseTests(unittest.TestCase):
    def test_selective_invalidation(self):
        prop = "docs/legal-knowledge/propositions/lk-123.json"
        assessment = "docs/legal-knowledge/review/assessments/qa-" + "a" * 64 + ".json"
        base = row("scripts/legal-index.py") + row("legal-sources/a.pdf") + row("package-lock.json")
        old = reuse.inventory(base + row(prop) + row(assessment), "archive")
        self.assertEqual(old, reuse.inventory(base + row(prop, B) + row(assessment, C), "archive"))
        for path in ("legal-sources/a.pdf", "scripts/legal-index.py", "package-lock.json",
                     ".github/workflows/ci.yml", "docs/legal-knowledge/generated/sources.jsonl",
                     "docs/legal-knowledge/new-policy.json"):
            self.assertNotEqual(old, reuse.inventory(base.replace(row(path), b"") + row(path, B)
                                                    + row(prop), "archive"), path)

    def test_legal_fixtures_reuse_only_authored_content_changes(self):
        suite = "legal-fixtures"
        base = row("scripts/test-legal-factory-remote.py") + row("scripts/legalfactory/quality.py")
        records = [
            "docs/legal-knowledge/propositions/lk-0002198c-1858-4b39-aae4-e1b225b203d6.json",
            "docs/legal-knowledge/review/assessments/qa-" + "a" * 64 + ".json",
            "docs/legal-knowledge/review/temporal-attestations/ta-" + "b" * 64 + ".json",
            "docs/legal-knowledge/review/results/lp-" + "a" * 24 + "-INITIAL_REVIEW-agent-20261216.json",
            "docs/legal-knowledge/review/runs/lr5-2026-12-16.jsonl",
        ]
        baseline = reuse.inventory(base, suite)
        for path in records:
            self.assertEqual(baseline, reuse.inventory(base + row(path), suite), path)
            self.assertEqual(baseline, reuse.inventory(base + row(path, B), suite), path)
        for path in ("scripts/legalfactory/quality.py", "scripts/test-legal-factory-remote.py",
                     "docs/legal-knowledge/review/quality-assessment.schema.json",
                     "docs/legal-knowledge/review/remote/request.schema.json",
                     "docs/legal-knowledge/review/results/new.schema.json",
                     "docs/legal-knowledge/review/policy/review-policy-2.1.0.json",
                     "docs/legal-knowledge/review/lr7-c-cohort.json",
                     "docs/legal-knowledge/review/notes.md", "docs/regulations-details.md",
                     ".github/workflows/legal-quality.yml", "scripts/legal-sources.ts",
                     "legal-sources/a.pdf", "unknown-new-file"):
            self.assertNotEqual(baseline, reuse.inventory(base.replace(row(path), b"") + row(path, B), suite), path)
        with self.assertRaises(ValueError):
            reuse.inventory(base + row(records[0], mode="120000"), suite)

    def test_archive_report_changes_do_not_invalidate_source_scans(self):
        base = row("scripts/legal-index.py") + row("legal-sources/a.pdf")
        old = reuse.inventory(base, "archive")
        for path in ("docs/legal-knowledge/review/navigation/P1.md",
                     "docs/legal-knowledge/research/legal-research-p1-002.md"):
            self.assertEqual(old, reuse.inventory(base + row(path, B), "archive"))
        for path in ("docs/regulations-details.md", "docs/legal-sources.md",
                     "docs/legal-knowledge/generated/sources/a.md", "scripts/lib.ts",
                     "scripts/legal-sources.ts"):
            self.assertNotEqual(old, reuse.inventory(base + row(path, B), "archive"))

    def test_temporal_attestation_reuse_preserves_contract_and_unknown_paths(self):
        path = "docs/legal-knowledge/review/temporal-attestations/ta-" + "a" * 64 + ".json"
        base = row("scripts/legal-index.py") + row("legal-sources/a.pdf")
        for suite in ("archive", "legal-fixtures"):
            original = reuse.inventory(base, suite)
            self.assertEqual(original, reuse.inventory(base + row(path, B), suite))
            for invalid in ("docs/legal-knowledge/review/temporal-attestation.schema.json",
                            "docs/legal-knowledge/review/temporal-attestations/ta-invalid.json"):
                self.assertNotEqual(original, reuse.inventory(base + row(invalid, B), suite))
            with self.assertRaises(ValueError):
                reuse.inventory(base + row(path, mode="120000"), suite)

    def test_frontend_sparse_closure_and_mode(self):
        base = row("frontend/src/a.ts") + row("package-lock.json")
        self.assertEqual(reuse.inventory(base, "frontend"),
                         reuse.inventory(base + row("legal-sources/a.pdf")
                                         + row("docs/legal-knowledge/a.json"), "frontend"))
        self.assertNotEqual(reuse.inventory(base, "frontend"),
                            reuse.inventory(base.replace(row("frontend/src/a.ts"),
                                                         row("frontend/src/a.ts", mode="100755")), "frontend"))
        self.assertNotEqual(reuse.inventory(base, "frontend"),
                            reuse.inventory(base + row("new-config.json"), "frontend"))

    def test_invalid_inventory(self):
        for raw in (b"", row("a")[:-1], row("a") + row("a"),
                    row("a", mode="120000"), row("a", mode="160000", kind="commit"),
                    row("a", oid="bad")):
            with self.subTest(raw=raw), self.assertRaises(ValueError):
                reuse.inventory(raw, "archive")

    def test_trust_boundary(self):
        self.assertTrue(reuse.trusted(run(), REPO, 123))
        for change in ({"event": "pull_request"}, {"event": "workflow_dispatch"},
                       {"head_branch": "other"}, {"conclusion": "failure"},
                       {"status": "in_progress"}, {"path": ".github/workflows/other.yml"},
                       {"head_repository": {"full_name": "fork/Flie"}},
                       {"repository": {"full_name": "fork/Flie"}}, {"id": 124}):
            self.assertFalse(reuse.trusted(run(**change), REPO, 123), change)

    def test_receipt_identity(self):
        self.assertTrue(reuse.valid(receipt(), run(), "archive", KEY, B))
        for change in ({"result": "failure"}, {"key": "e" * 64}, {"tree": C},
                       {"head": C}, {"attempt": 1}, {"runId": 124}, {"version": 999},
                       {"suite": "frontend"}, {"seconds": -1}, {"seconds": True}):
            self.assertFalse(reuse.valid(receipt(**change), run(), "archive", KEY, B), change)

    def test_zip_limits(self):
        self.assertEqual(reuse.decode(archive(receipt())), receipt())
        for data in (archive(receipt(), "../receipt.json"), b"x" * (reuse.LIMIT + 1),
                     archive({"x": "a" * (reuse.LIMIT + 1)})):
            with self.assertRaises(ValueError):
                reuse.decode(data)

    def test_lookup_rejects_untrusted_producer_and_accepts_main(self):
        name = reuse.artifact_name("archive", {"key": KEY})
        listing = {"artifacts": [
            {"id": 1, "name": name, "size_in_bytes": 100, "workflow_run": {"id": 124}},
            {"id": 2, "name": name, "size_in_bytes": 100, "workflow_run": {"id": 123}}]}
        responses = {
            f"actions/artifacts?name={name}&per_page=10": listing,
            "actions/runs/124": run(id=124, event="pull_request"),
            "actions/runs/123": run(), "actions/artifacts/2/zip": archive(receipt()),
            f"git/commits/{A}": {"sha": A, "tree": {"sha": B}}}
        with patch.dict(reuse.os.environ, {"GITHUB_REPOSITORY": REPO}), \
                patch.object(reuse, "gh", side_effect=lambda path, **kw: responses[path]):
            self.assertEqual(reuse.lookup("archive", {"key": KEY}), receipt())
            responses["actions/runs/123"] = run(conclusion="failure")
            self.assertIsNone(reuse.lookup("archive", {"key": KEY}))

    def test_lookup_logs_miss_without_weakening_trust(self):
        with patch.dict(reuse.os.environ, {"GITHUB_REPOSITORY": REPO}), patch.object(
                reuse, "gh", return_value={"artifacts": []}), patch.object(reuse, "reuse_diagnostic") as diagnostic:
            self.assertIsNone(reuse.lookup("archive", {"key": KEY}))
            self.assertEqual(diagnostic.call_args.args[1], "NO_EXACT_KEY")
            self.assertEqual(diagnostic.call_args.kwargs["candidates"], 0)

    def test_exact_key_waits_only_for_trusted_main_producer(self):
        name = reuse.artifact_name("archive", {"key": KEY})
        listing = {"artifacts": [{"id": 2, "name": name, "size_in_bytes": 100,
                                 "workflow_run": {"id": 123}}]}
        responses = [listing, run(status="in_progress", conclusion=None), run(),
                     archive(receipt()), {"sha": A, "tree": {"sha": B}}]
        with patch.dict(reuse.os.environ, {"GITHUB_REPOSITORY": REPO}), patch.object(
                reuse, "gh", side_effect=responses), patch.object(reuse.time, "sleep") as sleep:
            self.assertEqual(reuse.lookup("archive", {"key": KEY}), receipt())
            sleep.assert_called_once_with(5)
        with patch.dict(reuse.os.environ, {"GITHUB_REPOSITORY": REPO}), patch.object(
                reuse, "gh", side_effect=[listing, run(event="pull_request", status="in_progress")]), patch.object(
                reuse.time, "sleep") as sleep:
            self.assertIsNone(reuse.lookup("archive", {"key": KEY}))
            sleep.assert_not_called()

    def test_corrupt_newest_receipt_does_not_hide_older_trusted_receipt(self):
        name = reuse.artifact_name("archive", {"key": KEY})
        listing = {"artifacts": [
            {"id": 1, "name": name, "size_in_bytes": 100, "workflow_run": {"id": 123}},
            {"id": 2, "name": name, "size_in_bytes": 100, "workflow_run": {"id": 123}}]}
        responses = [listing, run(), b"broken zip", run(), archive(receipt()),
                     {"sha": A, "tree": {"sha": B}}]
        with patch.dict(reuse.os.environ, {"GITHUB_REPOSITORY": REPO}), patch.object(
                reuse, "gh", side_effect=responses):
            self.assertEqual(reuse.lookup("archive", {"key": KEY}), receipt())

    def test_runtime_inventory_records_versions_without_changing_identity(self):
        raw = b"libc6:amd64\t2.39-0ubuntu8.1\nlinux-image-azure\t6.14.0.1\n"
        with patch.object(reuse, "command", side_effect=[raw, b"Linux 6.14.0-azure\n"]):
            result = reuse.browser_runtime_inventory()
        self.assertEqual(result["packages"]["libc6:amd64"], "2.39-0ubuntu8.1")
        self.assertEqual(result["kernel"], "Linux 6.14.0-azure")
        self.assertEqual(result["systemPackagesDigest"], reuse.hashlib.sha256(raw).hexdigest())
        for invalid in (b"secret invalid line", b"a\t1\na\t2\n"):
            with patch.object(reuse, "command", return_value=invalid), self.assertRaises(ValueError):
                reuse.browser_runtime_inventory()

    def test_toolchain_and_environment_invalidation(self):
        env = {"ImageOS": "ubuntu24", "ImageVersion": "20261216.1",
               "RUNNER_OS": "Linux", "RUNNER_ARCH": "X64", "CI_REUSE_DISABLED": ""}
        calls = {("git", "rev-parse", "HEAD"): A.encode(),
                 ("git", "rev-parse", "HEAD^{tree}"): B.encode(),
                 ("git", "status", "--porcelain", "--untracked-files=no"): b"",
                 ("git", "--version"): b"git 2.50", ("node", "--version"): b"v24.15",
                 ("npm", "--version"): b"11.21", ("pdftotext", "-v"): b"poppler 24",
                 ("git", "ls-tree", "-r", "-z", "--full-tree", "HEAD"): row("package-lock.json")}
        with patch.dict(reuse.os.environ, env, clear=True), \
                patch.object(reuse, "command", side_effect=lambda *args: calls[args]):
            old = reuse.identity("archive")
            calls[("git", "rev-parse", "HEAD")] = C.encode()
            calls[("git", "rev-parse", "HEAD^{tree}")] = C.encode()
            self.assertEqual(old["key"], reuse.identity("archive")["key"])
            calls[("pdftotext", "-v")] = b"poppler 25"
            self.assertNotEqual(old["key"], reuse.identity("archive")["key"])
            calls[("pdftotext", "-v")] = b"poppler 24"
            reuse.os.environ["ImageVersion"] = "20261216.2"
            self.assertNotEqual(old["key"], reuse.identity("archive")["key"])

    def test_browser_inputs_include_application_and_test_dependencies(self):
        suite = "browser-mobile-chromium-shard-1"
        paths = ["frontend/src/main.ts", "backend/src/worker/index.ts", "contracts/api.yaml",
                 "database/migrations/0001.sql", "database/seed/demo.sql", "assets/icon.svg",
                 "tests/e2e/fixtures.ts", "tests/e2e/new.spec.ts", "playwright.config.ts",
                 "scripts/e2e-server.ts", "scripts/local-d1.ts", "package-lock.json",
                 ".nvmrc", ".github/workflows/ci.yml", ".github/scripts/install-chromium.sh",
                 ".github/rulesets/protect-main.json", ".github/scripts/ci-resource.py",
                 ".github/scripts/ci-scope.py", ".github/scripts/merge-queue-unknown.py", "new-unknown-config"]
        original = b"".join(row(path) for path in paths)
        baseline = reuse.inventory(original, suite)
        for path in paths:
            with self.subTest(path=path):
                self.assertNotEqual(baseline, reuse.inventory(original.replace(row(path), row(path, B)), suite))
                self.assertNotEqual(baseline, reuse.inventory(original.replace(row(path), b""), suite))
        excluded = ["legal-sources/a.pdf", "docs/legal-knowledge/a.json",
                    "scripts/legalfactory/quality.py", "scripts/legal-review.py",
                    "scripts/test-legal-review.py", "scripts/legal-sources.ts",
                    ".github/scripts/merge-queue.py", ".github/scripts/test-merge-queue-batch.py",
                    ".github/scripts/merge-queue-git.py", ".github/scripts/merge-queue-recovery.py",
                    ".github/scripts/test-merge-queue-recovery.py", ".github/scripts/queue_performance.py"]
        for path in excluded:
            with self.subTest(path=path):
                self.assertEqual(baseline, reuse.inventory(original + row(path, B), suite))
        self.assertNotEqual(baseline, reuse.inventory(original + row("scripts/new-helper.ts"), suite))
        with self.assertRaises(ValueError):
            reuse.inventory(original + row(excluded[0], mode="120000"), suite)

    def test_browser_sparse_closure_must_match_checkout(self):
        with patch.object(reuse.Path, "exists", return_value=False), \
                patch.object(reuse.Path, "is_symlink", return_value=False):
            reuse.verify_browser_sparse(b"H frontend/src/main.ts\0S legal-sources/a.pdf\0")
            for raw in (b"H legal-sources/a.pdf\0", b"S frontend/src/main.ts\0",
                        b"H frontend/src/main.ts", b"M frontend/src/main.ts\0"):
                with self.subTest(raw=raw), self.assertRaises(ValueError):
                    reuse.verify_browser_sparse(raw)
        with patch.object(reuse.Path, "exists", return_value=True):
            with self.assertRaises(ValueError):
                reuse.verify_browser_sparse(b"S legal-sources/a.pdf\0")

    def test_browser_bundle_hash_changes_with_actual_resources(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            for name in ("chromium-1", "chromium_headless_shell-1", "ffmpeg-1"):
                (root / name).mkdir()
                (root / name / "binary").write_bytes(b"fixture")
            original = reuse.browser_bundle_digest(root)
            (root / "chromium-1/binary").write_bytes(b"changed")
            self.assertNotEqual(original, reuse.browser_bundle_digest(root))
            (root / "ffmpeg-1/binary").unlink()
            (root / "ffmpeg-1").rmdir()
            with self.assertRaises(ValueError):
                reuse.browser_bundle_digest(root)

    def test_browser_shards_and_runtime_have_distinct_keys(self):
        env = {"ImageOS": "ubuntu24", "ImageVersion": "20261216.1",
               "RUNNER_OS": "Linux", "RUNNER_ARCH": "X64", "GITHUB_SHA": A}
        calls = {("git", "rev-parse", "HEAD"): A.encode(),
                 ("git", "rev-parse", "HEAD^{tree}"): B.encode(),
                 ("git", "status", "--porcelain", "--untracked-files=no"): b"",
                 ("git", "--version"): b"git 2.50", ("node", "--version"): b"v24.15",
                 ("npm", "--version"): b"11.21",
                 ("git", "ls-tree", "-r", "-z", "--full-tree", "HEAD"): row("package-lock.json"),
                 ("git", "ls-files", "-t", "-z"): b"H package-lock.json\0"}
        with patch.dict(reuse.os.environ, env, clear=True), \
                patch.object(reuse, "command", side_effect=lambda *args: calls[args]), \
                patch.object(reuse, "browser_runtime", return_value={"bundle": "v1"}) as runtime:
            keys = {reuse.identity(suite)["key"] for suite in reuse.BROWSER_SUITES}
            self.assertEqual(len(keys), 6)
            suite = reuse.BROWSER_SUITES[0]
            identity = reuse.identity(suite)
            key = identity["key"]
            self.assertIn("browserRuntime.bundle", identity["components"])
            runtime.return_value = {"bundle": "v2"}
            self.assertNotEqual(key, reuse.identity(suite)["key"])
            reuse.os.environ["GITHUB_SHA"] = C
            with self.assertRaises(ValueError):
                reuse.identity(suite)

    def test_browser_receipt_not_transferable_to_other_shards(self):
        suite = reuse.BROWSER_SUITES[0]
        self.assertTrue(reuse.valid(receipt(suite=suite), run(), suite, KEY, B))
        for other in reuse.BROWSER_SUITES[1:]:
            self.assertFalse(reuse.valid(receipt(suite=suite), run(), other, KEY, B))

    def test_explicit_full_never_reuses(self):
        with patch.dict(reuse.os.environ, {"CI_REUSE_DISABLED": "true"}), \
                patch.object(reuse, "command") as command:
            with self.assertRaises(ValueError):
                reuse.identity("archive")
            command.assert_not_called()


if __name__ == "__main__":
    unittest.main()
