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


class FindingLedgerTests(unittest.TestCase):
    def make(self):
        pid = "lk-test"
        ref = "review/result.json"
        finding = {"id":"f1","code":"MODALITY","path":"/action","explanation":"Synthetic incorrect duty",
                   "severity":"MAJOR","resolution":"OPEN","missingSource":"source-a"}
        h = {"reference":ref,"actor":{"role":"REVIEWER","sessionId":"reviewer-a"},
             "phase":"INITIAL_REVIEW","completedAt":"2026-12-13T10:00:00Z",
             "item":{"inputSha256":"a","disposition":"CORRECT","findings":[finding]}}
        q = {"propositionId":pid,"propositionDigest":"a","priority":"P1","conflicts":[],
             "assessments":[{"id":"qa1","asOf":"2026-12-13","resultReference":ref,"staleReasons":[]}]}
        p = {"baseCommit":"commit","asOf":"2026-12-13","records":[q]}
        r = {"propositionId":pid,"propositionDigest":"a","route":"ACQUIRE_OR_VERIFY_SOURCE"}
        return p, [r], {pid:[h]}

    def test_findings_preserved_across_date_and_digest_change(self):
        p, rows, history = self.make()
        first = mod.finding_ledger.build(p, rows, history)
        p["asOf"] = "2026-12-15"
        q = p["records"][0]
        q["propositionDigest"] = "b"
        q["assessments"][0]["staleReasons"] = ["PROPOSITION_DIGEST_CHANGED"]
        after = mod.finding_ledger.build(p, rows, history)
        self.assertEqual(first["observations"][0]["observationId"],after["observations"][0]["observationId"])
        self.assertEqual(after["observations"][0]["state"],"REASSESS_REQUIRED")
        self.assertFalse(after["observations"][0]["closureVerified"])
        self.assertEqual(after["summary"]["validatedOpenObservationsBySeverity"],{"MAJOR":1})

    def test_duplicate_reviewer_finding_remains_separate_observation(self):
        import copy
        p, rows, history = self.make()
        second = copy.deepcopy(history["lk-test"][0])
        second["reference"] = "review/second.json"
        second["actor"]["sessionId"] = "reviewer-b"
        history["lk-test"].append(second)
        report = mod.finding_ledger.build(p, rows, history)
        self.assertEqual(len(report["observations"]),2)
        self.assertEqual(len(report["exactMatchCandidates"]),1)
        self.assertEqual(len(report["exactMatchCandidates"][0]["observationIds"]),2)

    def test_source_index_does_not_close_finding(self):
        p, rows, history = self.make()
        ledger = mod.finding_ledger.build(p, rows, history, {"source-a":{"sha256":"a"*64}}, "- [ ] Save \x60source-a\x60")
        self.assertEqual(ledger["sourceCandidates"][0]["acquisitionState"],"INDEXED_NEEDS_INDEPENDENT_REVIEW")
        self.assertEqual(ledger["sourceCandidates"][0]["materialFindingImpact"],1)
        self.assertFalse(ledger["observations"][0]["closureVerified"])

    def test_correction_candidate_requires_evidence_and_never_closes(self):
        import copy
        p, rows, history = self.make()
        h = copy.deepcopy(history["lk-test"][0])
        h.update(reference="review/improvement.json",phase="IMPROVEMENT",completedAt="2026-12-13T11:00:00Z",
                 actor={"role":"IMPROVER","sessionId":"writer"})
        h["item"]["outputSha256"] = "b"
        h["item"]["findings"][0].update(resolution="RESOLVED",resolutionNote="Synthetic note",resolutionEvidence=["e1"])
        history["lk-test"].append(h)
        p["records"][0]["propositionDigest"] = "b"
        result = mod.finding_ledger.build(p, rows, history)["observations"][0]
        self.assertEqual(result["state"],"CORRECTED_UNVERIFIED_CANDIDATE")
        self.assertFalse(result["closureVerified"])
        del h["item"]["findings"][0]["resolutionEvidence"]
        self.assertEqual(mod.finding_ledger.build(p, rows, history)["observations"][0]["correctionCandidates"],[])

    def test_projection_excludes_future_observations(self):
        p, rows, history = self.make()
        p["asOf"] = "2026-12-12"
        self.assertEqual(mod.finding_ledger.build(p, rows, history)["observations"],[])


if __name__ == "__main__":
    unittest.main()
