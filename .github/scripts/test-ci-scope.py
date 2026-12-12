"""Regression tests for the conservative CI routing policy."""
import importlib.util
from pathlib import Path
import unittest
from unittest.mock import patch

spec = importlib.util.spec_from_file_location(
    "ci_scope", Path(__file__).with_name("ci-scope.py")
)
scope = importlib.util.module_from_spec(spec)
spec.loader.exec_module(scope)


class ScopeTests(unittest.TestCase):
    def test_markdown(self):
        self.assertEqual(scope.classify(["README.md", "docs/adr/example.md"]), "markdown")

    def test_legal_propositions(self):
        self.assertEqual(scope.classify([
            "docs/legal-knowledge/propositions/README.md",
            "docs/legal-knowledge/propositions/lk-79580889-f2a1-4f41-9581-ad14854a4f64.json",
        ]), "legal")

    def test_legal_factory_records(self):
        for path in (
            "docs/legal-knowledge/review/results/lp-example-IMPROVEMENT-run-example.json",
            "docs/legal-knowledge/review/runs/lr5-2026-12-10.jsonl",
            "docs/legal-knowledge/review/policy/review-policy-2.1.0.json",
            "docs/legal-knowledge/review/trials/2026-12-11/results/result.json",
            "docs/legal-knowledge/review/trials/2026-12-11/runs.jsonl",
        ):
            self.assertEqual(scope.classify([path]), "legal")
            self.assertEqual(scope.classify([path, "backend/src/index.ts"]), "full")
        self.assertEqual(scope.classify([
            "docs/legal-knowledge/review/review-result.schema.json"
        ]), "full")

    def test_push_scope(self):
        base, head = "a" * 40, "b" * 40
        event = {"before": base, "after": head, "forced": False}
        for path, expected in (
            ("docs/example.md", "markdown"),
            ("docs/legal-knowledge/review/runs/lr5.jsonl", "legal"),
            ("backend/src/index.ts", "full"),
        ):
            raw = b":100644 100644 abc def M\0" + path.encode() + b"\0"
            with patch.object(scope, "git", side_effect=[head.encode() + b"\n", b"", raw]):
                self.assertEqual(scope.push_mode(event), expected)
        self.assertEqual(scope.push_mode(dict(event, forced=True)), "full")
        self.assertEqual(scope.push_mode(dict(event, before="0" * 40)), "full")
        with patch.object(scope, "git", return_value=b"unexpected\n"):
            self.assertEqual(scope.push_mode(event), "full")

    def test_legal_metadata(self):
        for path in ("docs/legal-sources.md", "docs/regulations-details.md",
                     "docs/legal-knowledge/generated/README.md"):
            self.assertEqual(scope.classify([path]), "legal")

    def test_full_fallback(self):
        for path in (".github/workflows/ci.yml", "scripts/legal-review.py",
                     "frontend/src/app/app.ts", "frontend/README.md",
                     "docs/demo-guide.md", "package.json",
                     "docs/legal-knowledge/propositions/arbitrary.json",
                     "legal-sources/test.md", "docs/foo\nbar.md"):
            self.assertEqual(scope.classify(["README.md", path]), "full")
        self.assertEqual(scope.classify([]), "full")

    def test_raw_diff(self):
        event = {"pull_request": {"base": {"sha": "base"}, "head": {"sha": "head"}}}
        for raw, expected in (
            (b":100644 100644 abc def M\0docs/example.md\0", "markdown"),
            (b":100644 000000 abc 000 D\0frontend/app.ts\0"
             b":000000 100644 000 def A\0docs/example.md\0", "full"),
            (b":000000 120000 000 def A\0docs/example.md\0", "full"),
            (b":100644 100755 abc def M\0README.md\0", "full"),
        ):
            with patch.object(scope, "git", side_effect=[b"base head\n", raw]):
                self.assertEqual(scope.pr_mode(event), expected)
        with patch.object(scope, "git", return_value=b"unexpected head\n"):
            self.assertEqual(scope.pr_mode(event), "full")


if __name__ == "__main__":
    unittest.main()
