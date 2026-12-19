"""Deterministic regression tests for advisory dependency impact."""
import copy
import unittest

from legalfactory import temporal_impact as impact

H = "a" * 64
J = "b" * 64
DATE = "2026-12-19"
COVER = "TEMPORAL_COVERAGE_UNKNOWN"
VERIFY = "TEMPORAL_VERIFICATION_UNKNOWN"


def assessment(aid, owner, deps=(), blockers=(), extra=()):
    return {"id": aid, "propositionDigest": H, "asOf": "2026-12-18",
            "dependencyDigests": {p: H for p in deps}, "sourceDigests": {"s": J},
            "staleReasons": sorted({COVER, VERIFY, *extra}) if blockers else list(extra),
            "temporalValidity": {"evaluatedAsOf": DATE,
                                 "status": "REASSESS" if blockers or extra else "VALID",
                                 "reasons": [COVER, VERIFY] if blockers else [],
                                 "temporalBlockersByProposition": {
                                     p: {"reasons": [COVER, VERIFY], "fields": ["verifiedOn", "applicationUntil"]}
                                     for p in blockers}}}


def fixture():
    raw = {p: {"relationships": [], "evidence": []} for p in "abcd"}
    raw["a"]["relationships"] = [{"type": "DEPENDS_ON", "target": "b"},
                                 {"type": "DEPENDS_ON", "target": "d"}]
    raw["b"]["relationships"] = [{"type": "DEPENDS_ON", "target": "c"}]
    raw["d"]["relationships"] = [{"type": "DEPENDS_ON", "target": "c"}]
    raw["c"]["relationships"] = [{"type": "DEPENDS_ON", "target": "b"}]
    raw["c"]["evidence"] = [{"id": "e", "sourceId": "s", "sourceSha256": J,
                             "versionId": "v", "passageId": "p"}]
    raw["c"]["legalValidity"] = {"applicationUntil": {"evidenceIds": ["e"]}}
    rows = [{"propositionId": p, "propositionDigest": H, "priority": "P3", "assessments": []}
            for p in raw]
    rows[0]["assessments"] = [assessment("a1", "a", "bcd", "c"),
                              assessment("a2", "a", "bcd", "bc")]
    rows[1]["assessments"] = [assessment("b1", "b", "c", "c")]
    rows[2]["assessments"] = [assessment("c1", "c", "b", "c")]
    report = {"records": rows, "asOf": DATE, "baseCommit": "commit",
              "corpusDigest": H, "sourceRegistryDigest": H, "policyVersion": "1",
              "evidenceValidationPerformed": True}
    return report, raw, {"records": [{"propositionId": "a", "priority": "P0"}]}


class ImpactTests(unittest.TestCase):
    def test_diamond_cycle_and_original_cohort(self):
        r = impact.analyze(*fixture())
        self.assertEqual(r["summary"]["potentialAssessments"], 4)
        self.assertEqual(r["summary"]["potentialPropositions"], 3)
        self.assertEqual(r["summary"]["potentialOriginalP0"], 1)
        c = r["recordImpact"][0]
        self.assertEqual(c["propositionId"], "c")
        self.assertEqual(c["byRelationship"], {"DIRECT": ["b1"], "SELF": ["c1"],
                                               "TRANSITIVE": ["a1", "a2"]})
        self.assertEqual(c["soleBlockerAssessments"], ["a1", "b1", "c1"])
        self.assertEqual(r["sharedEvidenceLeads"][0]["passages"][0]["role"], "EXPLICIT_FIELD_REFERENCE")
        self.assertIsNone(r["summary"]["newlyVerifiedRestorations"])

    def test_minimal_conjunctions_keep_distinct_assessments(self):
        r = impact.analyze(*fixture())
        a = r["minimalSetsByProposition"][0]
        self.assertEqual(a["propositionId"], "a")
        self.assertEqual(len(a["minimalSetIds"]), 1)
        self.assertEqual(len(a["allSetIds"]), 2)
        self.assertEqual(len(r["blockerSets"]), 2)
        self.assertFalse(r["semanticApproval"])

    def test_missing_provenance_structural_drift_and_residual(self):
        report, raw, cohort = fixture()
        a1, a2 = report["records"][0]["assessments"]
        del a1["temporalValidity"]["temporalBlockersByProposition"]
        a2["staleReasons"].append("SOURCE_DIGEST_CHANGED")
        report["records"][1]["assessments"][0]["dependencyDigests"]["c"] = J
        report["records"][2]["assessments"][0]["temporalValidity"]["reasons"].append("REVIEW_AFTER_PROJECTION_DATE")
        r = impact.analyze(report, raw, cohort)
        self.assertEqual(r["summary"]["potentialAssessments"], 0)
        self.assertEqual(r["summary"]["staleAssessments"], 4)
        self.assertEqual(r["summary"]["unavailable"]["BLOCKER_PROVENANCE_UNAVAILABLE"], 1)
        self.assertEqual(r["summary"]["exclusions"]["RECORD_BINDING_CHANGED_OR_MISSING"], 1)
        self.assertEqual(r["summary"]["provenanceStatus"], "INCOMPLETE")
        self.assertEqual(r["summary"]["staleAssessmentsWithAttribution"], 3)
        self.assertEqual(r["summary"]["staleAssessmentsWithoutAttribution"], 1)
        self.assertIsNone(r["summary"]["completePopulationPotentialAssessments"])
        self.assertIn("Full-population potential is unavailable", impact.markdown(r))
        self.assertIn("a1", [a["assessmentId"] for a in r["assessmentObservations"]
                             if a["status"] == "UNAVAILABLE"])

    def test_snapshot_and_source_binding_mismatch(self):
        report, raw, cohort = fixture()
        digests = {p: H for p in raw}
        registry = {"s": {"sha256": J}}
        report["corpusDigest"] = impact.queue.sha(sorted(digests.items()))
        report["sourceRegistryDigest"] = impact.queue.sha([["s", J]])
        impact.validate_snapshot(report, digests, registry)
        r = impact.analyze(report, raw, cohort, registry)
        self.assertEqual(r["summary"]["completePopulationPotentialAssessments"], 4)
        self.assertEqual(r["summary"]["provenanceStatus"], "AVAILABLE")
        with self.assertRaisesRegex(ValueError, "corpus binding"):
            impact.validate_snapshot(report, {**digests, "a": J}, registry)
        with self.assertRaisesRegex(ValueError, "source registry"):
            impact.validate_snapshot(report, digests, {"s": {"sha256": H}})
        drift = impact.analyze(report, raw, cohort, {"s": {"sha256": H}})
        self.assertEqual(drift["summary"]["potentialAssessments"], 0)
        self.assertEqual(drift["summary"]["exclusions"]["SOURCE_BINDING_CHANGED_OR_MISSING"], 4)

    def test_determinism_and_unbound_source(self):
        report, raw, cohort = fixture()
        expected = impact.stable(impact.analyze(report, raw, cohort))
        reordered = copy.deepcopy(report)
        reordered["records"].reverse()
        for row in reordered["records"]:
            row["assessments"].reverse()
            for a in row["assessments"]:
                b = a["temporalValidity"]["temporalBlockersByProposition"]
                a["temporalValidity"]["temporalBlockersByProposition"] = dict(reversed(list(b.items())))
        self.assertEqual(expected, impact.stable(impact.analyze(reordered, dict(reversed(list(raw.items()))), cohort)))
        raw["c"]["evidence"][0]["sourceSha256"] = H
        self.assertEqual(impact.analyze(report, raw, cohort)["sharedEvidenceLeads"], [])

    def test_bound_only_not_transitive_and_current_not_restoration(self):
        report, raw, cohort = fixture()
        raw["a"]["relationships"] = []
        report["records"][0]["assessments"].append(assessment("current", "a"))
        r = impact.analyze(report, raw, cohort)
        self.assertEqual(r["recordImpact"][0]["byRelationship"]["BOUND_ONLY"], ["a1", "a2"])
        self.assertEqual(r["summary"]["currentlyValidAssessments"], 1)
        self.assertEqual(r["summary"]["potentialPropositionsWithoutCurrentAssessment"], 2)

    def test_missing_inventory_and_duplicate_assessments_rejected(self):
        report, raw, cohort = fixture()
        with self.assertRaises(ValueError):
            impact.analyze(report, {"a": raw["a"]}, cohort)
        report["records"][0]["assessments"] *= 2
        with self.assertRaises(ValueError):
            impact.analyze(report, raw, cohort)


if __name__ == "__main__":
    unittest.main()
