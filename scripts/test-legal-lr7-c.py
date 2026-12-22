"""Synthetic tests for the LR7-C diagnostic join."""
import copy
import importlib.util
import pathlib
import unittest
from unittest import mock

spec = importlib.util.spec_from_file_location("lr7c", pathlib.Path(__file__).with_name("legal-lr7-c.py"))
mod = importlib.util.module_from_spec(spec)
spec.loader.exec_module(mod)


def fixture():
    pid = "lk-test"
    i = {"propositionId": pid, "currentDigest": "x", "priority": "P0", "candidateReasons": [{"code": "OUTSIDE_PRODUCT_SCOPE"}],
         "sourceRegistryIssues": [], "unresolvedDependencies": []}
    q = {"propositionId": pid, "propositionDigest": "x", "priority": "P0", "formalStatus": "REJECTED",
         "reviewStatus": "FAILED", "dimensions": {d: "UNVERIFIED" if d == "correctness" else "UNKNOWN" for d in mod.DIMENSIONS},
         "productRelevance": {"construction": "UNKNOWN"}, "assessmentReferences": {}, "assessments": [],
         "conflicts": [], "existingGateReasons": ["REJECTED"]}
    inv = {"baseCommit": "a", "summary": {"invalidResultFiles": 0, "reconciled": True}, "records": [i]}
    proj = {"baseCommit": "a", "asOf": "2026-12-13", "domains": {"construction": {}}, "invalidResults": [],
            "invalidAssessments": [], "records": [q], "policyVersion": "2.1.0", "ledgerProvided": False,
            "evidenceValidationPerformed": False}
    cohort = {"baselineCommit": "a", "records": [{"propositionId": pid, "priority": "P0"}]}
    return inv, proj, cohort


class ReconcileTests(unittest.TestCase):
    def test_mechanical_not_semantic(self):
        r = mod.reconcile(*fixture())
        self.assertEqual(r["summary"]["accountedFor"], 1)
        self.assertEqual(r["summary"]["currentIndependentAssessmentCoverage"], 0)
        self.assertEqual(r["records"][0]["dimensions"]["correctness"], "UNVERIFIED")
        self.assertEqual(r["records"][0]["state"], "PENDING")
        self.assertEqual(r["candidateRemediationPackages"], [])
        self.assertEqual(r["completion"], "NOT_ATTESTED")

    def test_digest_mismatch_fails(self):
        i, p, c = fixture()
        p["records"][0]["propositionDigest"] = "changed"
        with self.assertRaises(ValueError):
            mod.reconcile(i, p, c)

    def test_formal_change_retains_cohort(self):
        i, p, c = fixture()
        i["records"] = []
        p["records"][0]["formalStatus"] = "RESEARCH_REVIEWED"
        r = mod.reconcile(i, p, c)
        self.assertEqual(r["summary"]["noLongerRejectedP0P1"], 1)
        self.assertEqual(r["summary"]["accountedFor"], 1)
        self.assertEqual(r["records"][0]["state"], "PENDING")

    def test_stale_not_current(self):
        i, p, c = fixture()
        p["records"][0]["assessments"] = [{"id": "qa-x", "asOf": p["asOf"], "staleReasons": ["SOURCE_CHANGED"],
                                          "resultReference": "result", "findingSubcodes": []}]
        self.assertEqual(mod.reconcile(i, p, c)["summary"]["currentIndependentAssessmentCoverage"], 0)

    def test_partial_and_findings(self):
        i, p, c = fixture()
        q = p["records"][0]
        q["assessments"] = [{"id": "qa-x", "asOf": p["asOf"], "staleReasons": [],
                             "resultReference": "result", "findingSubcodes": [{"findingId": "f1", "subcode": "MISSING_SOURCE"}]}]
        q["assessmentReferences"] = {"correctness": ["qa-x"]}
        r = mod.reconcile(i, p, c)
        self.assertEqual(r["records"][0]["state"], "PARTIAL")
        self.assertEqual(r["candidateRemediationPackages"][0]["action"], "ACQUIRE_OR_VERIFY_SOURCE")

    def test_baseline_digest_change_visible(self):
        i, p, c = fixture()
        c["records"][0]["baselineDigest"] = "previous"
        r = mod.reconcile(i, p, c)
        self.assertEqual(r["summary"]["changedBaselineDigests"], 1)
        self.assertEqual(r["records"][0]["state"], "PENDING")

    def test_shared_results_are_read_and_hashed_once_but_every_binding_is_checked(self):
        inv, proj, cohort = fixture()
        other = "lk-other"
        for doc in (inv, proj, cohort):
            row = copy.deepcopy(doc["records"][0])
            row["propositionId"] = other
            doc["records"].append(row)
        result = {"items": [{"propositionId": row["propositionId"], "inputSha256": "x",
                             "passages": [], "disposition": "REJECTED", "findings": []}
                            for row in proj["records"]]}
        records = {"shared-result": result}
        for row in proj["records"]:
            pid = row["propositionId"]
            sidecar = {"propositionId": pid, "propositionDigest": "x",
                       "resultReference": "shared-result", "resultSha256": mod.queue.sha(result),
                       "reviewerSession": "independent-session", "dimensions": {}, "productRelevance": {}}
            aid = mod.quality.assessment_id(sidecar)
            records[mod.quality.ASSESSMENTS + "/" + aid + ".json"] = sidecar
            row["assessments"] = [{"id": aid, "asOf": proj["asOf"], "staleReasons": [],
                                   "resultReference": "shared-result", "findingSubcodes": []}]
        reader = mock.Mock(side_effect=records.__getitem__)
        with mock.patch.object(mod.queue, "sha", wraps=mod.queue.sha) as digest:
            report = mod.reconcile(inv, proj, cohort, read_record=reader)
            self.assertEqual(report["summary"]["currentIndependentAssessmentCoverage"], 2)
            self.assertEqual(reader.call_args_list.count(mock.call("shared-result")), 1)
            self.assertEqual(digest.call_args_list.count(mock.call(result)), 1)
        # A new invocation must read the result again and detect changed content.
        records["shared-result"] = {**result, "changed": True}
        with self.assertRaisesRegex(ValueError, "assessment/result binding mismatch"):
            mod.reconcile(inv, proj, cohort, read_record=reader)
        self.assertEqual(reader.call_args_list.count(mock.call("shared-result")), 2)

    def test_deterministic(self):
        self.assertEqual(mod.markdown(mod.reconcile(*fixture())), mod.markdown(mod.reconcile(*fixture())))


if __name__ == "__main__":
    unittest.main()
