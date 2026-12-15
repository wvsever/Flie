"""LR7-D routing safety fixtures."""
import importlib.util
import pathlib
import unittest

spec = importlib.util.spec_from_file_location("lr7d", pathlib.Path(__file__).with_name("legal-lr7-d.py"))
mod = importlib.util.module_from_spec(spec)
spec.loader.exec_module(mod)


def row():
    return {"state":"ASSESSED", "conflicts":[], "productRelevance":{"construction":"DIRECT","logistics":"UNKNOWN"},
            "unreadOrMissingSources":[], "sourceRegistryIssues":[], "unresolvedDependencies":[],
            "structuredFindingLinks":[], "unknownDimensions":[]}


class RoutingTests(unittest.TestCase):
    def test_unknown_never_dispatches(self):
        r = row()
        r["state"] = "PENDING"
        self.assertEqual(mod.route(r, {}), "ASSESS_OR_RESOLVE_CONFLICT")

    def test_missing_source_precedes_edit(self):
        r = row()
        r["unreadOrMissingSources"] = ["source"]
        self.assertEqual(mod.route(r, {}), "ACQUIRE_OR_VERIFY_SOURCE")

    def test_material_open_finding(self):
        r = row()
        r["structuredFindingLinks"] = [{"finding":{"resolution":"OPEN","severity":"MAJOR"}}]
        self.assertEqual(mod.route(r, {}), "CLAIM_MATERIAL_REMEDIATION")

    def test_partial_future_unknown_does_not_block_material_finding(self):
        r = row()
        r["state"] = "PARTIAL"
        r["unknownDimensions"] = ["productRelevance/logistics"]
        r["missingDimensions"] = ["productRelevance/logistics"]
        r["structuredFindingLinks"] = [{"finding":{"resolution":"OPEN","severity":"MAJOR"}}]
        self.assertEqual(mod.route(r, {}), "CLAIM_MATERIAL_REMEDIATION")

    def test_partial_core_unknown_does_not_imply_ready(self):
        r = row()
        r["state"] = "PARTIAL"
        r["missingDimensions"] = ["legalForce"]
        self.assertEqual(mod.route(r, {"existingFactoryReady":True,"existingGateReasons":[]}), "ASSESS_UNRESOLVED_DIMENSIONS")

    def test_partial_unknown_construction_never_dispatches(self):
        r = row()
        r["state"] = "PARTIAL"
        r["productRelevance"]["construction"] = "UNKNOWN"
        r["structuredFindingLinks"] = [{"finding":{"resolution":"OPEN","severity":"MAJOR"}}]
        self.assertEqual(mod.route(r, {}), "ASSESS_CONSTRUCTION_RELEVANCE")

    def test_conflict_blocks(self):
        r = row()
        r["conflicts"] = ["scope"]
        self.assertEqual(mod.route(r, {}), "ASSESS_OR_RESOLVE_CONFLICT")

    def test_restricted_legal_defect_routes(self):
        r = row()
        r["productRelevance"]["construction"] = "CONTEXTUAL"
        r["structuredFindingLinks"] = [{"finding":{"resolution":"OPEN","severity":"MAJOR","code":"MODALITY"}}]
        self.assertEqual(mod.route(r, {}), "CLAIM_MATERIAL_REMEDIATION_RESTRICTED")

    def test_future_restricted(self):
        r = row()
        r["productRelevance"] = {"construction":"IRRELEVANT","logistics":"DIRECT"}
        self.assertEqual(mod.route(r, {}), "FUTURE_SECTOR_CANDIDATE_RESTRICTED")

    def test_unknown_sector_is_not_excluded(self):
        r = row()
        r["productRelevance"] = {"construction":"IRRELEVANT","logistics":"UNKNOWN"}
        self.assertEqual(mod.route(r, {}), "DEFER_UNVERIFIED_SECTOR_SCOPE")

    def test_not_ready_without_existing_gate(self):
        self.assertEqual(mod.route(row(), {"existingFactoryReady":None}), "RECONCILE_RESTRICTIONS_AND_REVIEW")

    def test_all_priorities_and_retained_baseline(self):
        i = {"propositionId":"lk-test","currentDigest":"x","priority":"P3","candidateReasons":[],
             "sourceRegistryIssues":[],"unresolvedDependencies":[]}
        q = {"propositionId":"lk-test","propositionDigest":"x","priority":"P3","formalStatus":"REJECTED",
             "reviewStatus":"FAILED","dimensions":{d:"UNVERIFIED" if d=="correctness" else "UNKNOWN" for d in mod.lr7c.DIMENSIONS},
             "productRelevance":{"construction":"UNKNOWN"}, "assessmentReferences":{}, "assessments":[],
             "conflicts":[], "existingGateReasons":["REJECTED"],"existingFactoryReady":False,
             "lifecycle":"ACTIVE","evidenceValidation":"PASS","graphValidation":"PASS"}
        inv = {"baseCommit":"a","summary":{"invalidResultFiles":0,"reconciled":True},"records":[i]}
        proj = {"baseCommit":"a","asOf":"2026-12-13","domains":{"construction":{}},
                "invalidResults":[],"invalidAssessments":[],"records":[q],"policyVersion":"2.1.0",
                "ledgerProvided":False,"evidenceValidationPerformed":True}
        cohort = {"baselineCommit":"a","records":[{"propositionId":"lk-test","priority":"P3","baselineDigest":"x"}]}
        report = mod.reconcile(inv, proj, cohort, {}, lambda ref: None)
        self.assertEqual(report["summary"]["accountedFor"],1)
        self.assertEqual(report["summary"]["currentlyRejected"],1)
        self.assertEqual(report["completion"],"NOT_ATTESTED")
        inv["records"] = []
        q["formalStatus"] = "PROPOSED"
        self.assertEqual(mod.reconcile(inv,proj,cohort,{},lambda ref:None)["summary"]["accountedFor"],1)


if __name__ == "__main__":
    unittest.main()
