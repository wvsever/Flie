"""Tests of the LR7 pipeline's change routing: it may skip only work whose inputs did not change."""
import importlib.util
import pathlib
import unittest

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

    def test_source_changes_reconcile_the_full_corpus(self):
        for path in ("legal-sources/be/x.pdf", "docs/legal-knowledge/generated/sources.jsonl",
                     "docs/regulations-details.md"):
            r = self.route(("M", path))
            self.assertEqual(r["kinds"], ["sources"], path)
            self.assertTrue(r["reconcile"])

    def test_factory_changes_run_everything(self):
        for path in ("scripts/legalfactory/quality.py", "scripts/legal-lr7-d.py", ".github/workflows/legal-quality.yml",
                     "docs/legal-knowledge/review/lr7-c-cohort.json", "docs/legal-knowledge/review/policy/p.json",
                     "docs/legal-knowledge/proposition.schema.json"):
            r = self.route(("M", PROP), ("M", path))
            self.assertTrue(r["tests"] and r["repeat"] and r["reconcile"], path)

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
