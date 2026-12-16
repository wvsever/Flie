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

    def test_audit_does_not_conflate_history_or_final_review_with_acceptance(self):
        r = {"priority": "P0", "currentlyRejected": True, "assessmentHistory": [{"id": "old"}],
             "currentAssessments": [], "missingDimensions": ["legalForce"], "unknownDimensions": ["legalForce"],
             "conflicts": [], "currentRevisionChangeKinds": ["SUBSTANTIVE"],
             "currentDigestFinalReviewResults": [{"phase": "FINAL_REVIEW"}],
             "readinessVerifiedByExistingGate": False, "propositionDigest": "new",
             "publishedHistory": [{"phase": "IMPROVEMENT", "completedAt": "2026-12-13T10:00:00Z",
                                   "item": {"inputSha256": "old", "outputSha256": "new"}}]}
        m = mod.audit_metrics([r])
        self.assertEqual(m["total"]["historicalAssessmentCoverageOfRejected"], 1)
        self.assertEqual(m["total"]["currentAssessmentCoverage"], 0)
        self.assertEqual(m["total"]["completeCurrentDimensionCoverage"], 0)
        self.assertEqual(m["total"]["improvedWithCurrentDigestFinalReview"], 1)
        self.assertEqual(m["total"]["improvedWithExistingGateReady"], 0)
        self.assertEqual(m["total"]["improvementCompletionDateObservations"], {"2026-12-13": 1})
        self.assertEqual(m["formalLR7Acceptance"], "NOT_ATTESTED")
        r["currentDigestFinalReviewResults"] = []
        self.assertEqual(mod.audit_metrics([r])["total"]["improvedWithoutCurrentDigestFinalReview"], 1)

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

    def test_scope_metrics_separate_rejected_cohort_and_other_corpus_records(self):
        import copy
        p, rows, history = self.make()
        rows[0]["currentlyRejected"] = True
        other = copy.deepcopy(p["records"][0])
        other.update(propositionId="lk-outside", priority="P2", assessments=[])
        p["records"].append(other)
        history["lk-outside"] = copy.deepcopy(history["lk-test"])
        report = mod.finding_ledger.build(p, rows, history)
        m = report["summary"]["scopeMetrics"]
        self.assertEqual(m["corpus"]["materialObservations"], 2)
        self.assertEqual(m["reconciliationCohort"]["materialObservations"], 1)
        self.assertEqual(m["currentlyRejected"]["affectedPropositions"], 1)
        self.assertEqual(m["outsideReconciliationCohort"]["validatedAssessmentLinkedObservations"], 0)
        self.assertEqual(m["sourceCandidatesByScope"]["SHARED"], 1)
        self.assertEqual(report["summary"]["closureVerificationStatus"], "NOT_IMPLEMENTED")
        self.assertEqual(report["summary"]["verifiedClosures"], 0)
        rows[0]["currentlyRejected"] = False
        m = mod.finding_ledger.build(p, rows, history)["summary"]["scopeMetrics"]
        self.assertEqual(m["currentlyRejected"]["materialObservations"], 0)
        self.assertEqual(m["reconciliationCohort"]["materialObservations"], 1)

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


class SourceIdentityRecheckTests(unittest.TestCase):
    def test_all_indexed_discovery_recovers_missed_batches_without_regrouping(self):
        from legalfactory import source_recheck
        items = [{"id":"a", "recheckTargets":[{"sources":[{"sourceId":"first"}, {"sourceId":"second"}]}]},
                 {"id":"b", "recheckTargets":[{"sources":[{"sourceId":"third"}]}]},
                 {"id":"c", "recheckTargets":[]}]
        plan = {"baseCommit":"commit", "asOf":"2026-12-16", "items":items,
                "recheckPackages":[{"packageId":"original", "members":[{"id":"a"}]}]}
        all_work = source_recheck.discovery(plan)
        self.assertTrue(all_work["allIndexedSources"])
        self.assertEqual(all_work["matchedSourceIds"], ["first", "second", "third"])
        self.assertEqual([i["id"] for i in all_work["items"]], ["a", "b"])
        self.assertEqual(all_work["recheckPackages"], plan["recheckPackages"])
        one = source_recheck.discovery(plan, ["second"])
        self.assertFalse(one["allIndexedSources"])
        self.assertEqual(one["items"], [items[0]])
        self.assertEqual(one["recheckPackages"], plan["recheckPackages"])
        blocked = source_recheck.discovery(plan, ["third"])
        self.assertEqual(blocked["items"], [items[1]])
        self.assertEqual(blocked["recheckPackages"], [])
        missing = source_recheck.discovery(plan, ["not-indexed"])
        self.assertEqual(missing["items"], [])
        self.assertEqual(missing["recheckPackages"], [])
        self.assertEqual(missing["sourceIds"], ["not-indexed"])

    def test_issue_309_clp_acquisition_identity_replay(self):
        from legalfactory import source_recheck
        # Public historical source identities from merged PR #348 and the
        # explicit unread-source label in P1-004's published #307 review.
        originals = [
            ("eu-clp-amending-regulation-2024-2865",
             "Regulation (EU) 2024/2865 amending CLP, Dutch Official Journal original",
             "https://publications.europa.eu/resource/cellar/3de01583-a6e2-11ef-85f0-01aa75ed71a1.0017.03/DOC_1",
             "513bce29ffe262bc7c4b1f865d92de6d43f8479166fddb07eee3fc10cc8efe20"),
            ("eu-clp-application-dates-regulation-2025-2439",
             "Regulation (EU) 2025/2439 amending CLP application dates, Dutch Official Journal original",
             "https://publications.europa.eu/resource/cellar/1fba871a-cfea-11f0-8da2-01aa75ed71a1.0017.03/DOC_1",
             "20c47bd42c9e8aeb3e67ee94fd257f27025699752661dad99667579a019a445b"),
        ]
        sources = {}
        for sid, title, url, digest in originals:
            identity = source_recheck.registered_instrument({
                "authority":"LEGISLATION", "status":"VERIFIED", "title":title, "url":url})
            sources[sid] = {"sha256":digest, "instrumentId":identity, "registeredUrl":url}
        labels = ["Regulation (EU) 2024/2865 Article 1(24)(b),(d), Annex IV and Article 2(3),(5), "
                  "as amended by Regulation (EU) 2025/2439: official texts consulted via EUR-Lex, "
                  "standalone indexed archive source not found; acquire and bind exact passages "
                  "before correcting post-2026 applicability."]
        # Simulated index presence; the real archive/index files were published
        # by #348, but this fixture does not attest their operative legal content.
        indexed = {sid:"a"*64 for sid in sources}
        matches = source_recheck.candidate_sources(labels, {}, sources, indexed)
        self.assertEqual([m["sourceId"] for m in matches], sorted(sources))
        self.assertEqual({m["sourceId"]:m["sourceSha256"] for m in matches},
                         {sid:row["sha256"] for sid,row in sources.items()})
        self.assertEqual(source_recheck.candidate_sources(labels, {}, sources, {}), [])

    def test_explicit_instrument_labels_keep_all_candidate_manifestations(self):
        from legalfactory import source_recheck
        sources = {
            "belgian-act": {"sha256":"a"*64,"instrumentId":"BE:NUMAC:2023045404"},
            "eu-original": {"sha256":"b"*64,"instrumentId":"EU:CELEX:32024R2865"},
            "eu-consolidated": {"sha256":"c"*64,"instrumentId":"EU:CELEX:32024R2865"},
            "unrelated": {"sha256":"d"*64,"instrumentId":"EU:CELEX:32024R2866"},
        }
        indexed = {sid:"e"*64 for sid in sources}
        labels = ["NUMAC 2023045404 arts. 1–2", "Regulation (EU) 2024/2865 and later amendments"]
        found = source_recheck.candidate_sources(labels, {}, sources, indexed)
        self.assertEqual([x["sourceId"] for x in found], ["belgian-act","eu-consolidated","eu-original"])
        self.assertFalse(source_recheck.candidate_sources(["NUMAC 20230454040","unidentified regulation"], {}, sources, indexed))

    def test_cellar_title_must_start_with_exact_instrument(self):
        from legalfactory import source_recheck
        row = {"authority":"LEGISLATION","status":"VERIFIED",
               "url":"https://publications.europa.eu/resource/cellar/example",
               "title":"Regulation (EU) 2024/2865 amending Regulation (EC) No 1272/2008"}
        self.assertEqual(source_recheck.registered_instrument(row), "EU:CELEX:32024R2865")
        self.assertIsNone(source_recheck.registered_instrument(dict(row, title="Guide to Regulation (EU) 2024/2865")))
        self.assertIsNone(source_recheck.registered_instrument(dict(row, status="RELATED_DOCUMENT_FOUND")))

    def test_codex_explicit_numac_and_exact_url_hints(self):
        from legalfactory import source_recheck
        row = {"authority":"LEGISLATION","status":"VERIFIED",
               "url":"https://codex.vlaanderen.be/PrintDocument.ashx?geannoteerd=false&id=1037457",
               "title":"Flemish Government decree of 2 September 2022, NUMAC 2022033522, Dutch consolidation"}
        identity = source_recheck.registered_instrument(row)
        self.assertEqual(identity, "BE:NUMAC:2022033522")
        self.assertIsNone(source_recheck.registered_instrument(dict(row, title="Amending act with reference to NUMAC 2022033522")))
        self.assertIsNone(source_recheck.registered_instrument(dict(row, title=row["title"]+", NUMAC 2022033523")))
        sources = {"act":{"sha256":"a"*64,"instrumentId":identity,"registeredUrl":row["url"]}}
        indexed = {"act":"b"*64}
        self.assertEqual(len(source_recheck.candidate_sources(["NUMAC 2022033522"], {}, sources, indexed)), 1)
        self.assertEqual(len(source_recheck.candidate_sources(["Official copy ("+row["url"]+")"], {}, sources, indexed)), 1)
        self.assertFalse(source_recheck.candidate_sources([row["url"]+"0"], {}, sources, indexed))

    def test_catalog_requires_matching_archive_registry_and_extracted_index(self):
        import json
        import tempfile
        from legalfactory import source_recheck
        with tempfile.TemporaryDirectory() as d:
            root = pathlib.Path(d)
            generated = root / "docs/legal-knowledge/generated"
            (generated / "passages").mkdir(parents=True)
            (root / "legal-sources").mkdir()
            (root / "legal-sources/act.html").write_text("act")
            (generated / "passages/act.jsonl").write_text("{}\n")
            row = {"id":"act","sha256":"a"*64,"extraction":"EXTRACTED","passages":1}
            (generated / "sources.jsonl").write_text(json.dumps(row)+"\n")
            saved = dict(row, file="act.html", authority="LEGISLATION",status="VERIFIED",
                         url="https://www.ejustice.just.fgov.be/eli/besluit/2023/09/14/2023045404/justel")
            sources, indexed = source_recheck.indexed_catalog(root, {"act":{"sha256":"a"*64}}, [saved])
            self.assertEqual(sources["act"]["instrumentId"], "BE:NUMAC:2023045404")
            self.assertIn("act", indexed)
            self.assertEqual(source_recheck.indexed_catalog(root, {"act":{"sha256":"b"*64}}, [saved]), ({}, {}))
            row["extraction"] = "NO_TEXT"
            (generated / "sources.jsonl").write_text(json.dumps(row)+"\n")
            self.assertEqual(source_recheck.indexed_catalog(root, {"act":{"sha256":"a"*64}}, [saved]), ({}, {}))


if __name__ == "__main__":
    unittest.main()
