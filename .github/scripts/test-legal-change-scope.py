"""Tests of the LR7 pipeline's change routing: it may skip only work whose inputs did not change."""
import importlib.util
import pathlib
import unittest
from unittest.mock import patch

spec = importlib.util.spec_from_file_location("scope", pathlib.Path(__file__).with_name("legal-change-scope.py"))
scope = importlib.util.module_from_spec(spec)
spec.loader.exec_module(scope)

PROP = "docs/legal-knowledge/propositions/lk-0002198c-1858-4b39-aae4-e1b225b203d6.json"


class RoutingTest(unittest.TestCase):
    def route(self, *changes):
        return scope.decide(list(changes))

    def test_quotation_correction_reconciles_once_without_tests(self):
        r = self.route(("M", PROP))
        self.assertEqual(r, {"kinds": ["corrections"], "tests": False, "repeat": False, "reconcile": True})

    def test_new_research_and_review_results(self):
        r = self.route(("A", PROP), ("A", "docs/legal-knowledge/review/results/lp-x-FINAL_REVIEW-s.json"),
                       ("A", "docs/legal-knowledge/review/assessments/a.json"))
        self.assertEqual(r["kinds"], ["research", "results"])
        self.assertTrue(r["reconcile"])
        self.assertFalse(r["tests"] or r["repeat"])

    def test_append_only_temporal_attestation_reconciles_without_software_repeat(self):
        path = "docs/legal-knowledge/review/temporal-attestations/ta-" + "a" * 64 + ".json"
        self.assertEqual(self.route(("A", path)),
                         {"kinds": ["results"], "tests": False, "repeat": False, "reconcile": True})
        for status in ("M", "D"):
            self.assertTrue(self.route((status, path))["repeat"])
        self.assertTrue(self.route(("A", "docs/legal-knowledge/review/temporal-attestations/ta-bad.json"))["tests"])
        self.assertTrue(self.route(("M", "docs/legal-knowledge/review/temporal-attestation.schema.json"))["tests"])

    def test_source_changes_reconcile_the_full_corpus(self):
        for path in ("legal-sources/be/x.pdf", "docs/legal-knowledge/generated/sources.jsonl",
                     "docs/regulations-details.md"):
            r = self.route(("M", path))
            self.assertEqual(r["kinds"], ["sources"], path)
            self.assertTrue(r["reconcile"])

    def test_acquisition_data_reconciles_once_without_software_repeat(self):
        for path in ("docs/legal-acquisition-2026-12-16.json",
                     "docs/legal-acquisition-retry-2026-12-16.json",
                     "docs/legal-acquisition-reviewed-2026-12-16-child-labour.json",
                     "docs/texts-to-download.md"):
            self.assertEqual(self.route(("A", path)),
                             {"kinds": ["sources"], "tests": False, "repeat": False, "reconcile": True})
        for path in ("docs/legal-acquisition-reviewed-2026-12-16.schema.json",
                     "docs/legal-acquisition-config.json"):
            self.assertTrue(self.route(("M", path))["repeat"])

    def test_factory_changes_run_everything(self):
        for path in ("scripts/legalfactory/quality.py", "scripts/legal-lr7-d.py", ".github/workflows/legal-quality.yml",
                     "docs/legal-knowledge/review/lr7-c-cohort.json", "docs/legal-knowledge/review/policy/p.json",
                     "docs/legal-knowledge/proposition.schema.json"):
            r = self.route(("M", PROP), ("M", path))
            self.assertTrue(r["tests"] and r["repeat"] and r["reconcile"], path)

    def test_run_records_and_content_do_not_repeat_software_regressions(self):
        r = self.route(("M", PROP), ("M", "docs/legal-knowledge/review/runs/lr5-2026-12-16.jsonl"),
                       ("M", "docs/legal-knowledge/review/navigation/P1.md"),
                       ("M", "docs/regulations-details.md"))
        self.assertEqual(r["kinds"], ["corrections", "documentation", "results", "sources"])
        self.assertTrue(r["reconcile"])
        self.assertFalse(r["tests"] or r["repeat"])
        for path in ("docs/legal-knowledge/review/results/contract.schema.json",
                     "docs/legal-knowledge/review/runs/contract.schema.json",
                     "docs/legal-knowledge/review/runs/unknown.json"):
            self.assertTrue(self.route(("M", path))["repeat"], path)

    def test_verified_main_push_and_group_dispatch(self):
        base, head, member_a, member_b = "a" * 40, "b" * 40, "c" * 40, "d" * 40
        raw = b":100644 100644 abc def M\0" + PROP.encode() + b"\0"
        event = {"before": base, "after": head}
        with patch.object(scope, "git", side_effect=[b"", head.encode(), raw]):
            r = scope.route_event("push", event, {"GITHUB_REF": "refs/heads/main"})
        self.assertTrue(r["reconcile"])
        self.assertFalse(r["repeat"] or r["tests"])
        with self.assertRaises(ValueError):
            scope.push_changes(dict(event, forced=True))
        env = {"GITHUB_REF": "refs/heads/merge-queue/group/example", "GITHUB_SHA": head}
        with patch.object(scope, "git", side_effect=[f"{base} {member_a} {member_b}".encode(),
                                                     b"", base.encode(), head.encode(), raw]):
            r = scope.route_event("workflow_dispatch", {}, env)
        self.assertTrue(r["reconcile"])
        self.assertFalse(r["repeat"] or r["tests"])
        with self.assertRaises(ValueError):
            scope.dispatch_group_changes(dict(env, LR7_FULL="true"))
        with patch.object(scope, "git", side_effect=[f"{base} {member_a} {member_b}".encode(),
                                                     b"", member_a.encode()]):
            with self.assertRaises(ValueError):
                scope.dispatch_group_changes(env)
        self.assertEqual(scope.route_event("schedule", {}, {}), scope.EVERYTHING)

    def test_diff_modes_and_head_mismatch_fail_closed(self):
        base, head = "a" * 40, "b" * 40
        for raw in (b":100644 100755 abc def M\0" + PROP.encode() + b"\0",
                    b":000000 120000 000 def A\0" + PROP.encode() + b"\0",
                    b"truncated"):
            with patch.object(scope, "git", side_effect=[head.encode(), raw]):
                with self.assertRaises(ValueError):
                    scope.verified_diff(base, head)
        with patch.object(scope, "git", return_value=base.encode()):
            with self.assertRaises(ValueError):
                scope.verified_diff(base, head)

    def test_documentation_only_runs_nothing(self):
        r = self.route(("M", "docs/legal-knowledge/review/remote-execution.md"))
        self.assertEqual(r, {"kinds": ["documentation"], "tests": False, "repeat": False, "reconcile": False})

    def test_unknown_or_empty_changes_run_everything(self):
        self.assertEqual(self.route(), scope.EVERYTHING)
        r = self.route(("M", PROP), ("M", "package.json"))
        self.assertTrue(r["tests"] and r["repeat"] and r["reconcile"])
        r = self.route(("M", "docs/legal-knowledge/propositions/not-a-record.json"))
        self.assertTrue(r["tests"])


if __name__ == "__main__":
    unittest.main()
