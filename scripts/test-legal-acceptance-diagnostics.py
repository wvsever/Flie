"""Synthetic harness regression tests; not independent legal acceptance."""
import pathlib
import tempfile
import unittest
from unittest import mock

from legalfactory import acceptance_diagnostics as diag


class DiagnosticTests(unittest.TestCase):
    def run_probe(self, row=None, default=None, verified=True, total=1):
        row = row if row is not None else {
            "id": "synthetic", "authoritative": False,
            "eligibilityReasons": ["EXACT_ASSESSED_SCENARIO_REQUIRED"],
        }
        meta = {"matchedCandidates": 1, "baseCommit": "example", "corpusDigest": "example",
                "sourceRegistryDigest": "example", "policyVersion": "example",
                "trustedRetrievalVersion": "example", "classifications": {"RESTRICTED": 1}}
        report = {"evidenceValidationPerformed": verified, "records": [{}] * total}
        with tempfile.TemporaryDirectory() as root, \
                mock.patch.object(diag.quality, "build", return_value=report) as build, \
                mock.patch.object(diag.trusted_retrieval, "query",
                                  side_effect=[(meta, default or []), (meta, [row])]) as query:
            result = diag.live_corpus_probe(pathlib.Path(root), "2026-12-19")
            self.assertIsNotNone(build.call_args.kwargs["evidence_cache"])
            if verified:
                self.assertEqual(query.call_count, 2)
                self.assertEqual(query.call_args.kwargs["facts"], [])
                self.assertTrue(query.call_args.kwargs["diagnostics"])
            else:
                query.assert_not_called()
            return result

    def test_complete_negative_control(self):
        self.assertEqual(self.run_probe()["status"], "PASS")

    def test_authoritative_leak(self):
        self.assertEqual(self.run_probe(default=[{"id": "synthetic"}])["status"], "FAIL")

    def test_diagnostic_leak(self):
        row = {"id": "synthetic", "authoritative": False, "title": "withheld",
               "eligibilityReasons": ["EXACT_ASSESSED_SCENARIO_REQUIRED"]}
        self.assertEqual(self.run_probe(row=row)["status"], "FAIL")

    def test_missing_scope_or_population(self):
        self.assertEqual(self.run_probe(row={"id": "synthetic", "authoritative": False})["status"], "FAIL")
        self.assertEqual(self.run_probe(total=2)["status"], "FAIL")

    def test_unverified_projection(self):
        self.assertEqual(self.run_probe(verified=False)["status"], "UNAVAILABLE")

    def test_public_absent_rule(self):
        self.assertEqual(diag.public_admission_probe(".", "2026-12-19")["status"], "PASS")


if __name__ == "__main__":
    unittest.main()
