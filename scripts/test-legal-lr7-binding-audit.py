#!/usr/bin/env python3
"""Regression tests for read-only evidence binding diagnostics."""
import copy
import unittest

from legalfactory import binding_audit as ba


class Catalog:
    registry = {"s": {"sha256": "hash", "status": "VERIFIED"}}

    def archive_present(self, sid):
        return True

    def index(self, sid):
        return {"passage": {"versionId": "v"}}


class BindingAuditTests(unittest.TestCase):
    def setUp(self):
        self.raw = {"owner": {"evidence": []}, "dependency": {"evidence": [
            {"id": "e", "sourceId": "s", "sourceSha256": "hash", "passageId": "passage", "versionId": "v"}]}}
        self.a = {"id": "a", "propositionDigest": "d", "resultReference": "r", "resultSha256": "h",
                  "policyVersion": "p", "sourceDigests": {"s": "hash"}, "dependencyDigests": {"dependency": "x"},
                  "staleReasons": ["TEMPORAL_COVERAGE_UNKNOWN", "DEPENDENCY_DIGEST_CHANGED_OR_MISSING"],
                  "temporalValidity": {"temporalBlockersByProposition": {"dependency": {
                      "reasons": ["TEMPORAL_COVERAGE_UNKNOWN"], "fields": ["repeal"]}}}}
        self.report = {"evidenceValidationPerformed": True, "baseCommit": "c", "asOf": "2026-12-19",
                       "corpusDigest": "cd", "sourceRegistryDigest": "sd", "policyVersion": "p",
                       "summary": {"staleAssessments": 1, "temporalBlockedBoundRecords": 1},
                       "records": [
                           {"propositionId": "owner", "propositionDigest": "d", "priority": "P0",
                            "assessments": [self.a]},
                           {"propositionId": "dependency", "propositionDigest": "x", "priority": "P3",
                            "assessments": []}]}
        self.results = {"r": {"sourceSnapshot": [{"sourceId": "s", "sourceSha256": "hash"}],
                              "items": [{"propositionId": "owner", "inputSha256": "d",
                                         "passages": [{"passageId": "passage", "outcome": "READ"}]}]}}
        self.passage_sources = {"passage": "s"}

    def audit(self):
        return ba.audit(self.report, self.raw, Catalog(), self.passage_sources, self.results)

    def test_temporal_and_dependency_do_not_conflate_owner_and_bound_record(self):
        result = self.audit()
        self.assertEqual(result["counts"]["staleAssessments"], 1)
        self.assertEqual(result["counts"]["temporalBlockedBoundRecords"], 1)
        self.assertEqual(result["byCategory"]["TEMPORAL_UNCERTAINTY"]["confirmedBlockedBoundRecords"], 1)
        self.assertEqual(result["byCategory"]["INCOMPLETE_DEPENDENCY"]["confirmedBlockedBoundRecords"], 0)
        self.assertEqual(result["counts"]["confirmedHistoricalMigrationDefects"], 0)
        self.assertFalse(result["restorationAuthorized"])
        self.assertTrue(all(not f["restorationAuthorized"] for f in result["findings"]))

    def test_observed_wrong_source_and_stale_digest_not_invalidation(self):
        self.passage_sources["passage"] = "other"
        self.raw["dependency"]["evidence"][0]["sourceSha256"] = "old"
        result = self.audit()
        for kind in ("INCORRECT_SOURCE", "STALE_DIGEST"):
            self.assertGreater(result["byCategory"][kind]["observations"], 0)
            self.assertEqual(result["byCategory"][kind]["confirmedInvalidationAssessments"], 0)

    def test_missing_passage_and_snapshot_are_distinct(self):
        self.results["r"]["sourceSnapshot"] = []
        self.assertGreater(self.audit()["byCategory"]["MISSING_SNAPSHOT"]["observations"], 0)
        self.passage_sources.clear()
        result = self.audit()
        self.assertEqual(result["byCategory"]["MISSING_SNAPSHOT"]["observations"], 0)
        self.assertGreater(result["byCategory"]["MISSING_PASSAGE"]["observations"], 0)

    def test_unverified_passage_and_missing_source(self):
        e = self.raw["dependency"]["evidence"][0]
        e["versionId"] = "other"
        self.assertGreater(self.audit()["byCategory"]["UNVERIFIED_PASSAGE"]["observations"], 0)
        e["sourceId"] = "unknown"
        self.assertGreater(self.audit()["byCategory"]["MISSING_SOURCE"]["observations"], 0)

    def test_shared_dependency_deduplicated_and_order_independent(self):
        second = copy.deepcopy(self.a)
        second["id"] = "b"
        self.report["records"][0]["assessments"].append(second)
        self.report["summary"]["staleAssessments"] = 2
        expected = self.audit()
        self.report["records"].reverse()
        self.report["records"][1]["assessments"].reverse()
        self.assertEqual(expected, self.audit())
        self.assertEqual(expected["counts"]["staleAssessments"], 2)
        self.assertEqual(expected["counts"]["temporalBlockedBoundRecords"], 1)
        self.assertEqual(expected["byCategory"]["TEMPORAL_UNCERTAINTY"]["confirmedInvalidationOwnerPropositions"], 1)

    def test_reject_unvalidated_or_inconsistent_projection(self):
        self.report["evidenceValidationPerformed"] = False
        with self.assertRaises(ValueError):
            self.audit()
        self.report["evidenceValidationPerformed"] = True
        self.report["summary"]["temporalBlockedBoundRecords"] = 0
        with self.assertRaises(ValueError):
            self.audit()


if __name__ == "__main__":
    unittest.main()
