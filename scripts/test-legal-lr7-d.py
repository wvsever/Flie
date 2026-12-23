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


class RunReportsTests(unittest.TestCase):
    def test_reuses_only_pinned_checkout_reports_and_rebuilds_on_date_change(self):
        from unittest import mock
        from legalfactory import improvement
        root = pathlib.Path(__file__).resolve().parent
        snap = {"baseCommit":"a" * 40}
        reports = improvement.RunReports()
        def projection(path, day, **_):
            return {"baseCommit":snap["baseCommit"], "asOf":day}
        with mock.patch.object(improvement.queue, "base_commit", return_value=snap["baseCommit"]) as head, \
             mock.patch.object(improvement.quality, "build", side_effect=projection) as quality_build, \
             mock.patch.object(improvement.rejection_inventory, "build", return_value=snap.copy()) as inventory_build:
            first = reports.get(root, snap, "2026-12-17")
            repeat = reports.get(root, snap, "2026-12-17")
            self.assertIs(first[0], repeat[0])
            self.assertIs(first[1], repeat[1])
            second = reports.get(root, snap, "2026-12-18")
            self.assertIsNot(first[0], second[0])
            self.assertIs(first[1], second[1])
            self.assertEqual(quality_build.call_count, 2)
            self.assertEqual(inventory_build.call_count, 1)
            head.return_value = "b" * 40
            with self.assertRaises(ValueError):
                reports.get(root, snap, "2026-12-18")
            with self.assertRaises(ValueError):
                reports.get(root, {"baseCommit":"b" * 40}, "2026-12-18")
            self.assertEqual(quality_build.call_count, 2)

    def test_planner_reuses_reports_but_passes_fresh_claims_and_time(self):
        from unittest import mock
        from legalfactory import improvement
        root = pathlib.Path(__file__).resolve().parent
        snap = {"baseCommit":"a" * 40}
        cache = mock.Mock()
        cache.get.return_value = ({"projection":1}, {"inventory":1})
        first, second = {"claims":[]}, {"claims":[{"state":"ACTIVE"}]}
        with mock.patch.object(improvement, "plan_from_reports") as planner:
            improvement.plan_rejected(root, snap, None, None, "2026-12-17", first, "first", run_reports=cache)
            improvement.plan_rejected(root, snap, None, None, "2026-12-17", second, "second", run_reports=cache)
            self.assertEqual(planner.call_count, 2)
            self.assertEqual(planner.call_args_list[0].args[-2:], (first, "first"))
            self.assertEqual(planner.call_args_list[1].args[-2:], (second, "second"))


class ReviewResultIndexTests(unittest.TestCase):
    def test_hash_and_read_once_per_reference_and_exact_digest_lookup(self):
        from unittest.mock import Mock, patch
        from legalfactory import improvement
        first = {"propositionId": "p1", "inputSha256": "a", "marker": "first"}
        second = {"propositionId": "p2", "inputSha256": "b"}
        duplicate = dict(first, marker="duplicate")
        records = {"r1": {"items": [first, second, duplicate]},
                   "r2": {"items": [dict(first, inputSha256="b")]}}
        reader = Mock(side_effect=records.__getitem__)
        index = improvement.ReviewResultIndex(reader)
        with patch.object(improvement.queue, "sha", wraps=improvement.queue.sha) as digest:
            self.assertEqual(index.digest("r1"), index.digest("r1"))
            self.assertIs(index.item("r1", "p1", "a"), first)
            self.assertIs(index.item("r1", "p2", "b"), second)
            with self.assertRaises(StopIteration):
                index.item("r1", "p1", "b")
            self.assertNotEqual(index.digest("r1"), index.digest("r2"))
            self.assertEqual(index.item("r2", "p1", "b")["inputSha256"], "b")
            self.assertEqual(digest.call_count, 2)
            self.assertEqual(reader.call_count, 2)


class ReviewBlockerIndexTests(unittest.TestCase):
    def test_index_preserves_digest_and_recheck_fences(self):
        from legalfactory import improvement
        entries = [
            ("current.json", {"phase":"INITIAL_REVIEW",
                              "blocked":[{"propositionId":"a","inputSha256":"new"}],
                              "items":[{"propositionId":"a","inputSha256":"new","disposition":"CONFLICT"},
                                       {"propositionId":"b","inputSha256":"new","disposition":"PASS"},
                                       {"propositionId":"outside","inputSha256":"new","disposition":"REJECT"}]}),
            ("legacy.json", {"phase":"FINAL_REVIEW",
                             "blocked":[{"propositionId":"a"}, {"propositionId":"b","inputSha256":"old"}],
                             "items":[{"propositionId":"b","inputSha256":"old","disposition":"NEEDS_HUMAN"}]}),
            ("improvement.json", {"phase":"IMPROVEMENT",
                                  "blocked":[{"propositionId":"b"}], "items":[]}),
            ("final.json", {"phase":"FINAL_REVIEW", "blocked":[],
                            "items":[{"propositionId":"c","inputSha256":"new","disposition":"INCOMPLETE"},
                                     {"propositionId":"d","inputSha256":"new","disposition":"REJECT"}]}),
        ]
        index = improvement.index_review_blockers(iter(entries), ["a", "b", "c", "d"])
        self.assertNotIn("outside", index)
        self.assertNotIn("absent", index)
        # Compare against the previous exhaustive algorithm, including stale
        # and digest-less blockers, independent rechecks, and other phases.
        for pid in ("a", "b", "c", "d", "absent"):
            for digest in ("new", "old", "unseen"):
                for rechecked in (set(), {improvement.source_recheck.result_ref("current.json")},
                                  {improvement.source_recheck.result_ref("legacy.json")}):
                    expected = set()
                    for name, result in entries:
                        if result["phase"] == "IMPROVEMENT" or improvement.source_recheck.result_ref(name) in rechecked:
                            continue
                        if any(b["propositionId"] == pid and b.get("inputSha256", digest) == digest
                               for b in result["blocked"]):
                            expected.add("BLOCKED_REVIEW")
                        if any(i["propositionId"] == pid and i["inputSha256"] == digest
                               and i["disposition"] in ("CONFLICT", "NEEDS_HUMAN", "INCOMPLETE", "REJECT")
                               for i in result["items"]):
                            expected.add("UNRESOLVED_REVIEW_DISPOSITION")
                    with self.subTest(pid=pid, digest=digest, rechecked=rechecked):
                        self.assertEqual(improvement.review_blocker_reasons(index, pid, digest, rechecked), expected)


class RemediationCandidateDiscoveryTests(unittest.TestCase):
    def test_planning_pins_are_bounded_deterministic_and_target_bound(self):
        from legalfactory import improvement
        candidates = [{"propositionId": f"p{i:02}", "propositionDigest": f"d{i}",
                       "priority": "P0" if i < 10 else "P1",
                       "findingTargetsSha256": f"f{i}"} for i in range(23)]
        pins = improvement.discovery_planning_packages(candidates, "2026-12-17")
        self.assertEqual([len(p["members"]) for p in pins], [10, 10, 3])
        self.assertEqual(pins, improvement.discovery_planning_packages(list(reversed(candidates)), "2026-12-17"))
        self.assertEqual([m["id"] for p in pins for m in p["members"]],
                         [c["propositionId"] for c in candidates])
        self.assertTrue(all(p["scope"].startswith("remediation-discovery-input:") for p in pins))
        candidates[0]["findingTargetsSha256"] = "changed"
        changed = improvement.discovery_planning_packages(candidates, "2026-12-17")
        self.assertNotEqual(pins[0]["packageId"], changed[0]["packageId"])
        self.assertEqual(pins[1:], changed[1:])
        self.assertNotEqual(pins[1]["packageId"],
                            improvement.discovery_planning_packages(candidates, "2026-12-18")[1]["packageId"])
        self.assertEqual(improvement.discovery_planning_packages([], "2026-12-17"), [])

    def test_only_eligible_corrections_are_reported_with_stable_identity(self):
        from legalfactory import improvement
        finding = {"observationId":"lf-1", "resultReference":"review.json",
                   "resultSha256":"result", "findingId":"f1", "findingSha256":"finding",
                   "finding":{"severity":"MAJOR", "resolution":"OPEN"},
                   "assessmentId":"a1", "subcode":"INCORRECT_MODALITY"}

        def item(pid, route):
            return {"id":pid, "route":route, "currentDigest":"digest-" + pid,
                    "constructionRelevance":"DIRECT", "findings":[finding]}

        eligible = item("a", "IMPROVE")
        eligible["findings"].append(dict(finding, assessmentId="a2"))
        second = item("b", "IMPROVE")
        blocked = item("c", "RECHECK")
        plan = {"items":[second, blocked, eligible], "packages":[]}
        records = {"a":{"priority":"P0"}, "b":{"priority":"P1"}, "c":{"priority":"P0"}}
        result = improvement.remediation_candidates(plan, records)
        self.assertEqual([r["propositionId"] for r in result], ["a", "b"])
        self.assertEqual(result[0]["findingObservationIds"], ["lf-1"])
        self.assertEqual(result[0]["propositionDigest"], "digest-a")
        self.assertEqual(result[0]["findingTargetsSha256"],
                         improvement.queue.sha(improvement.finding_targets([eligible])))
        plan["items"].reverse()
        self.assertEqual(result, improvement.remediation_candidates(plan, records))
        self.assertEqual(plan["packages"], [])
        eligible["route"] = "RECHECK"
        self.assertEqual([r["propositionId"] for r in improvement.remediation_candidates(plan, records)], ["b"])
        second["route"] = "RECHECK"
        self.assertEqual(improvement.remediation_candidates(plan, records), [])


class RoutingTests(unittest.TestCase):
    def test_resolution_throughput_keeps_observations_distinct_from_defects(self):
        projection = {"baseCommit": "commit", "asOf": "2026-12-17", "evidenceValidationPerformed": True,
                      "policyVersion": "1", "corpusDigest": "corpus", "sourceRegistryDigest": "sources",
                      "ledgerProvided": False, "ledgerDigest": None}
        report = {"baseCommit": "commit", "asOf": "2026-12-17",
                  "records": [{"propositionId": "p1", "baselineMember": True, "currentlyRejected": True},
                              {"propositionId": "p2", "baselineMember": False, "currentlyRejected": True}]}

        def att(rid, at, outcome="RESOLVED", fresh=True, disputed=False):
            return {"resolutionId": rid, "completedAt": at, "outcome": outcome,
                    "currentEvidenceValid": fresh, "disputed": disputed}

        def obs(oid, pid, closed, history):
            return {"observationId": oid, "propositionId": pid, "closureVerified": closed,
                    "state": "INDEPENDENTLY_VERIFIED_RESOLUTION" if closed else "REASSESS_REQUIRED",
                    "resolutionHistory": history}

        a = att("r1", "2026-12-16T10:00:00Z")
        ledger = {"baseCommit": "commit", "asOf": "2026-12-17",
                  "summary": {"verifiedClosures": 3, "closureVerificationStatus": "EXPLICIT"},
                  "observations": [
                      obs("o1", "p1", True, [a, a, att("r2", "2026-12-17T09:00:00Z")]),
                      obs("o2", "p2", True, [att("r3", "2026-12-17T10:00:00Z")]),
                      obs("o3", "p3", True, [att("r4", None), att("r5", "2026-12-17T09:00:00Z")]),
                      obs("o4", "p1", False, [att("r6", "2026-12-17T09:30:00Z", fresh=False),
                                             att("r7", "2026-12-17T09:40:00Z", disputed=True)]),
                      obs("o5", "p2", False, [att("r8", "2026-12-17T11:00:00Z", outcome="BOUNDED")]),
                  ]}
        anchor = "2026-12-17T10:00:00Z"
        result = mod.resolution_throughput(projection, report, ledger, anchor)
        whole = result["scopes"]["wholeCorpus"]
        self.assertEqual(whole["currentlyVerifiedOriginObservations"], 3)
        self.assertEqual(whole["resolutionAttestationObservations"], 8)
        self.assertEqual(whole["currentlyVerifiedOriginsWithoutUsableCompletion"], 1)
        self.assertEqual(whole["resolutionAttestationsWithMissingInvalidOrFutureCompletion"], 2)
        current, previous = (whole["windows"]["24"][k] for k in ("current", "previous"))
        self.assertEqual(current["currentlyVerifiedOriginObservationsByReviewCompletion"], 1)
        self.assertEqual(previous["currentlyVerifiedOriginObservationsByReviewCompletion"], 1)
        self.assertEqual(current["explicitResolutionAttestationObservations"], 5)
        self.assertEqual(result["scopes"]["originalLR7DBaseline"]["currentlyVerifiedOriginObservations"], 1)
        self.assertEqual(result["scopes"]["currentlyRejected"]["currentlyVerifiedOriginObservations"], 2)
        self.assertIsNone(current["verifiedDistinctLegalDefectsResolvedPerHour"])
        self.assertIsNone(result["principalOutcome"]["verifiedDistinctLegalDefectsResolvedPerHour"])
        ledger["observations"][1]["resolutionHistory"].append(a)
        with self.assertRaises(ValueError):
            mod.resolution_throughput(projection, report, ledger, anchor)
        ledger["observations"][1]["resolutionHistory"].pop()
        ledger["asOf"] = "2026-12-16"
        with self.assertRaises(ValueError):
            mod.resolution_throughput(projection, report, ledger, anchor)

    def test_resolution_throughput_empty_attestation_history_is_not_zero_distinct_defects(self):
        projection = {"baseCommit": "c", "asOf": "2026-12-17", "evidenceValidationPerformed": True,
                      "policyVersion": "1", "corpusDigest": "c", "sourceRegistryDigest": "s",
                      "ledgerProvided": False, "ledgerDigest": None}
        report = {"baseCommit": "c", "asOf": "2026-12-17", "records": []}
        ledger = {"baseCommit": "c", "asOf": "2026-12-17", "observations": [],
                  "summary": {"verifiedClosures": 0, "closureVerificationStatus": "EXPLICIT"}}
        result = mod.resolution_throughput(projection, report, ledger, "2026-12-17T10:00:00Z")
        window = result["scopes"]["wholeCorpus"]["windows"]["24"]["current"]
        self.assertEqual(window["explicitResolutionAttestationObservations"], 0)
        self.assertIsNone(window["verifiedDistinctLegalDefectsResolved"])
        projection["evidenceValidationPerformed"] = False
        with self.assertRaises(ValueError):
            mod.resolution_throughput(projection, report, ledger, "2026-12-17T10:00:00Z")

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

    def test_acceptance_checklist_separates_review_observation_and_verified_closure(self):
        # Actual published #311 correction identifiers/timestamp; the review
        # and finding observations below are synthetic negative/positive cases.
        pid = "lk-0aa1060a-f6ac-4a46-8091-78a2a691e91c"
        old = "661440f209b053cc2d50956ea0b96f7acb0e1a6931417de4d63ba6601d7db7af"
        digest = "dd1d2dffb0d366cab579c416b2ed5c0d9843e96ce05b11280c32c0c85aa6fe09"
        writer = "chatgpt-p1-008-20261212-b"
        improvement = {"phase":"IMPROVEMENT", "reference":"published-311",
                       "actor":{"role":"IMPROVER","sessionId":writer},
                       "completedAt":"2026-12-13T18:28:46Z",
                       "item":{"inputSha256":old,"outputSha256":digest}}
        review = {"phase":"FINAL_REVIEW","reference":"synthetic-final",
                  "actor":{"role":"REVIEWER","sessionId":writer},
                  "completedAt":"2026-12-14T10:00:00Z",
                  "item":{"inputSha256":digest,"disposition":"PASS","findings":[]}}
        row = {"propositionId":pid,"propositionDigest":digest,"priority":"P1",
               "publishedHistory":[improvement, review],"currentAssessments":[{"resultReference":"synthetic-final"}],
               "evidenceValidation":"PASS","graphValidation":"PASS","readinessVerifiedByExistingGate":True,
               "conflicts":[],"missingDimensions":[],"unknownDimensions":["productRelevance/logistics"],
               "unreadOrMissingSources":[],"sourceRegistryIssues":[],"unresolvedDependencies":[],
               "currentlyRejected":True,"lifecycle":"ACTIVE"}
        report = {"baseCommit":"commit","asOf":"2026-12-16","records":[row]}
        observation = {"propositionId":pid,"observationId":"finding-original","closureVerified":False}
        ledger = {"baseCommit":"commit","asOf":"2026-12-16","observations":[observation]}

        def result():
            return mod.acceptance_diagnostics(report, ledger)["records"][0]

        self.assertIn("NO_SUBSEQUENT_INDEPENDENT_FINAL_REVIEW", result()["blockers"])
        review["actor"]["sessionId"] = "independent-reviewer"
        review["item"]["disposition"] = "CORRECT"
        self.assertIn("NO_CLEAN_INDEPENDENT_FINAL_PASS", result()["blockers"])
        review["item"]["disposition"] = "PASS"
        review["completedAt"] = "2026-12-17T10:00:00Z"
        self.assertIn("NO_SUBSEQUENT_INDEPENDENT_FINAL_REVIEW", result()["blockers"])
        review["completedAt"] = "2026-12-14T10:00:00Z"
        row["currentAssessments"] = []
        self.assertIn("NO_CURRENT_ASSESSMENT_LINKED_TO_FINAL_PASS", result()["blockers"])
        row["currentAssessments"] = [{"resultReference":"synthetic-final"}]
        self.assertEqual(result()["unverifiedMaterialObservationIds"], ["finding-original"])
        self.assertIn("MATERIAL_FINDING_CLOSURE_NOT_VERIFIED", result()["blockers"])
        observation["closureVerified"] = True
        self.assertEqual(result()["blockers"], ["FORMAL_REJECTION_RETAINED"])
        row["currentlyRejected"] = False
        row["readinessVerifiedByExistingGate"] = False
        self.assertIn("EXISTING_REVIEW_GATE_NOT_MET", result()["blockers"])
        row["readinessVerifiedByExistingGate"] = True
        self.assertEqual(result()["status"], "NO_RECORDED_CHECKLIST_BLOCKERS")
        self.assertEqual(result()["formalAcceptance"], "NOT_ATTESTED")
        self.assertFalse(result()["retrievalPromotionAuthorized"])
        self.assertEqual(result()["independentAcceptanceStatus"], "NOT_VERIFIED")
        improvement["remediationClaim"] = {"fence": 1, "findingTargetsSha256": "a" * 64}
        improvement["item"]["findingMappings"] = [{"observationId": "finding-original"}]
        self.assertIn("NO_CURRENT_EXPLICIT_ACCEPTANCE_REVIEW", result()["independentAcceptanceBlockers"])
        row["reviewLifecycle"] = {"stages": {"INDEPENDENT_ACCEPTANCE": {
            "currentResultReferences": ["synthetic-final"]}}}
        self.assertIn("INCOMPLETE_EXPLICIT_ACCEPTANCE_REVIEW_DIMENSIONS", result()["independentAcceptanceBlockers"])
        coverage = {"synthetic-final": {"qualifiedDimensions": ["correctness"]}}
        row["reviewLifecycle"]["stages"]["INDEPENDENT_ACCEPTANCE"]["currentResultDimensionCoverage"] = coverage
        self.assertIn("atomicity", result()["explicitAcceptanceMissingDimensionsByResult"]["synthetic-final"])
        coverage["synthetic-final"]["qualifiedDimensions"] = [*mod.quality.DIMENSIONS, "productRelevance/construction"]
        self.assertEqual(result()["independentAcceptanceStatus"], "CHECKLIST_VERIFIED")
        review["item"]["findings"] = [{"severity": "MAJOR", "resolution": "BOUNDED"}]
        self.assertEqual(result()["independentAcceptanceStatus"], "NOT_VERIFIED")
        review["item"]["findings"] = []
        row["readinessVerifiedByExistingGate"] = False
        self.assertEqual(result()["independentAcceptanceStatus"], "NOT_VERIFIED")
        row["readinessVerifiedByExistingGate"] = True
        adverse = {**review, "reference":"later-review", "completedAt":"2026-12-15T10:00:00Z",
                   "item":{**review["item"], "disposition":"NEEDS_HUMAN"}}
        row["publishedHistory"].append(adverse)
        self.assertIn("UNRESOLVED_ADVERSE_FINAL_REVIEW", result()["blockers"])
        self.assertEqual(result()["adverseFinalReviewResults"], ["later-review"])
        self.assertEqual(result()["independentAcceptanceStatus"], "NOT_VERIFIED")
        adverse["item"]["disposition"] = "PASS"
        adverse["item"]["unreadSources"] = ["missing-source"]
        self.assertIn("UNRESOLVED_ADVERSE_FINAL_REVIEW", result()["blockers"])
        adverse["completedAt"] = "2026-12-17T10:00:00Z"
        self.assertNotIn("UNRESOLVED_ADVERSE_FINAL_REVIEW", result()["blockers"])
        ledger["asOf"] = "2026-12-15"
        with self.assertRaises(ValueError):
            mod.acceptance_diagnostics(report, ledger)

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
        self.assertEqual(report["summary"]["closureVerificationStatus"], "EXPLICIT_SAME_PROPOSITION_ATTESTATIONS_ONLY")
        self.assertEqual(report["summary"]["verifiedClosures"], 0)
        rows[0]["currentlyRejected"] = False
        m = mod.finding_ledger.build(p, rows, history)["summary"]["scopeMetrics"]
        self.assertEqual(m["currentlyRejected"]["materialObservations"], 0)
        self.assertEqual(m["reconciliationCohort"]["materialObservations"], 1)

    def test_unresolved_successor_transition_leads_preserve_origin_and_never_close(self):
        import copy
        p, rows, history = self.make()
        pid = "lk-test"
        origin = history[pid][0]
        origin["resultSha256"] = "1" * 64
        origin["item"]["inputSha256"] = "a" * 64
        p["records"][0]["propositionDigest"] = "b" * 64
        p["asOf"] = "2026-12-15"
        successor = copy.deepcopy(p["records"][0])
        successor.update(propositionId="lk-successor", propositionDigest="c" * 64,
                         lifecycle="ACTIVE", assessments=[], evidenceValidation="PASS", graphValidation="PASS")
        p["records"].append(successor)
        transition = {"reference":"review/transition.json","resultSha256":"2" * 64,
                      "actor":{"role":"IMPROVER","sessionId":"improver-a"},
                      "phase":"IMPROVEMENT","completedAt":"2026-12-14T10:00:00Z",
                      "item":{"inputSha256":"a" * 64,"outputSha256":"b" * 64,
                              "disposition":"SUPERSEDE","changeKind":"SUBSTANTIVE",
                              "successorIds":["lk-successor"],"findings":[]}}
        history[pid].append(transition)

        def report():
            return mod.finding_ledger.build(p, rows, history)

        for disposition in ("SPLIT", "MERGE", "SUPERSEDE"):
            with self.subTest(disposition=disposition):
                transition["item"]["disposition"] = disposition
                result = report()
                obs = result["observations"][0]
                self.assertFalse(obs["closureVerified"])
                self.assertEqual(result["summary"]["verifiedClosures"], 0)
                lead, = obs["lifecycleFollowups"]
                self.assertEqual(lead["observationId"], obs["observationId"])
                self.assertEqual(lead["originFindingSha256"], mod.finding_ledger.queue.sha(origin["item"]["findings"][0]))
                self.assertEqual(lead["originResultSha256"], "1" * 64)
                self.assertEqual(lead["transitionResultSha256"], "2" * 64)
                self.assertEqual(lead["disposition"], disposition)
                self.assertEqual(lead["successors"][0]["currentDigest"], "c" * 64)
                self.assertEqual(lead["state"], "INDEPENDENT_SUCCESSOR_RECONCILIATION_REQUIRED")
                self.assertEqual(result["summary"]["lifecycleFollowupCounts"], {lead["state"]:1})
        transition["item"]["successorIds"].append("lk-missing")
        lead, = report()["observations"][0]["lifecycleFollowups"]
        self.assertEqual(lead["state"], "TRANSITION_BINDING_INCOMPLETE")
        self.assertEqual(lead["successors"][0]["state"], "CURRENT_RECORD_MISSING")
        transition["item"]["successorIds"].remove("lk-missing")
        transition["resultSha256"] = None
        self.assertEqual(report()["observations"][0]["lifecycleFollowups"][0]["state"],
                         "TRANSITION_BINDING_INCOMPLETE")
        transition["resultSha256"] = "2" * 64
        history[pid].append(copy.deepcopy(transition))
        self.assertTrue(all(x["state"] == "TRANSITION_BINDING_INCOMPLETE"
                            for x in report()["observations"][0]["lifecycleFollowups"]))
        history[pid].pop()
        transition["item"]["inputSha256"] = "d" * 64
        self.assertEqual(report()["observations"][0]["lifecycleFollowups"], [])
        transition["item"]["inputSha256"] = "a" * 64
        transition["completedAt"] = "2026-12-16T10:00:00Z"
        self.assertEqual(report()["observations"][0]["lifecycleFollowups"], [])

    def test_later_successor_transition_requires_unambiguous_revision_chain(self):
        import copy
        p, rows, history = self.make()
        pid = "lk-test"
        origin = history[pid][0]
        origin["resultSha256"] = "1" * 64
        origin["item"]["inputSha256"] = "a" * 64
        p["records"][0]["propositionDigest"] = "d" * 64
        p["asOf"] = "2026-12-17"
        successor = copy.deepcopy(p["records"][0])
        successor.update(propositionId="lk-successor", propositionDigest="e" * 64,
                         lifecycle="ACTIVE", assessments=[])
        p["records"].append(successor)

        def revision(name, day, input_digest, output_digest, disposition="CORRECT"):
            return {"reference":f"review/{name}.json", "resultSha256":str(day % 10) * 64,
                    "actor":{"role":"IMPROVER","sessionId":"improver-a"},
                    "phase":"IMPROVEMENT","completedAt":f"2026-12-{day}T10:00:00Z",
                    "item":{"inputSha256":input_digest * 64,"outputSha256":output_digest * 64,
                            "disposition":disposition,"changeKind":"SUBSTANTIVE","findings":[]}}

        first = revision("first", 14, "a", "b")
        second = revision("second", 15, "b", "c")
        transition = revision("transition", 16, "c", "d", "SUPERSEDE")
        transition["item"]["successorIds"] = ["lk-successor"]
        # History need not arrive in chronological order.
        history[pid].extend([transition, second, first])

        def leads():
            report = mod.finding_ledger.build(p, rows, history)
            self.assertEqual(report["summary"]["verifiedClosures"], 0)
            obs = report["observations"][0]
            self.assertFalse(obs["closureVerified"])
            return obs["lifecycleFollowups"]

        lead, = leads()
        self.assertEqual(lead["transitionInputDigest"], "c" * 64)
        self.assertEqual([x["resultReference"] for x in lead["priorRevisionChain"]],
                         [first["reference"], second["reference"]])
        self.assertEqual([x["inputDigest"] for x in lead["priorRevisionChain"]],
                         ["a" * 64, "b" * 64])
        self.assertEqual(lead["state"], "INDEPENDENT_SUCCESSOR_RECONCILIATION_REQUIRED")

        # A competing predecessor, even if it cannot be traced to the origin,
        # must not be silently discarded to manufacture a unique chain.
        competitor = revision("competing", 15, "f", "c")
        history[pid].append(competitor)
        self.assertEqual(leads(), [])
        history[pid].pop()
        second["resultSha256"] = None
        self.assertEqual(leads(), [])
        second["resultSha256"] = "5" * 64
        second["completedAt"] = transition["completedAt"]
        self.assertEqual(leads(), [])
        second["completedAt"] = "2026-12-15T10:00:00Z"
        first["item"]["inputSha256"] = "c" * 64
        self.assertEqual(leads(), [])
        first["item"]["inputSha256"] = "a" * 64
        first["item"]["successorIds"] = ["lk-other"]
        self.assertEqual(leads(), [])
        first["item"].pop("successorIds")
        p["asOf"] = "2026-12-15"
        self.assertEqual(leads(), [])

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

    def test_explicit_correction_mapping_tracks_changed_text_without_closure(self):
        import copy
        p, rows, history = self.make()
        origin = history["lk-test"][0]
        origin["resultSha256"] = "a" * 64
        finding = origin["item"]["findings"][0]
        h = copy.deepcopy(origin)
        h.update(reference="review/edit.json", phase="IMPROVEMENT",
                 resultSha256="b" * 64, completedAt="2026-12-13T11:00:00Z",
                 actor={"role": "IMPROVER", "sessionId": "writer"})
        h["item"].update(outputSha256="b", changeKind="SUBSTANTIVE")
        g = h["item"]["findings"][0]
        g.update(id="f2", explanation="Rewritten duty", resolution="RESOLVED",
                 resolutionNote="Synthetic correction", resolutionEvidence=["e1"])
        mapping = {"observationId": "lf-" + mod.queue.sha([origin["reference"], "lk-test", "f1"]),
                   "originResultReference": origin["reference"],
                   "originResultSha256": origin["resultSha256"],
                   "originFindingId": "f1", "originFindingSha256": mod.queue.sha(finding),
                   "improvementFindingId": "f2"}
        h["item"]["findingMappings"] = [mapping]
        history["lk-test"].append(h)
        p["records"][0]["propositionDigest"] = "b"

        def observation():
            return mod.finding_ledger.build(p, rows, history)["observations"][0]

        obs = observation()
        candidate, = obs["correctionCandidates"]
        self.assertEqual(candidate["mappingBasis"], "EXPLICIT_IMPROVEMENT_MAPPING")
        self.assertEqual(candidate["findingSha256"], mod.queue.sha(g))
        self.assertEqual(candidate["resultSha256"], h["resultSha256"])
        self.assertTrue(candidate["currentDigestMatches"])
        self.assertFalse(obs["closureVerified"])
        g["resolution"] = "BOUNDED"
        self.assertEqual(observation()["state"], "BOUNDED_CORRECTION_UNVERIFIED")
        g["resolution"] = "OPEN"
        self.assertEqual(observation()["correctionCandidates"][0]["proposedResolution"], "OPEN")
        self.assertFalse(observation()["closureVerified"])
        p["records"][0]["propositionDigest"] = "c"
        self.assertFalse(observation()["correctionCandidates"][0]["currentDigestMatches"])
        # An invalid explicit mapping cannot silently fall back to matching text.
        mapping["originFindingSha256"] = "0" * 64
        g.update(explanation=finding["explanation"], resolution="RESOLVED")
        self.assertEqual(observation()["correctionCandidates"], [])

    def resolution_fixture(self):
        import copy
        p, rows, history = self.make()
        origin = history["lk-test"][0]
        improvement = copy.deepcopy(origin)
        final = copy.deepcopy(origin)
        improvement.update(reference="review/edit.json", phase="IMPROVEMENT",
                           completedAt="2026-12-13T11:00:00Z",
                           actor={"role":"IMPROVER","sessionId":"writer"})
        improvement["item"].update(outputSha256="b", changeKind="SUBSTANTIVE")
        final.update(reference="review/final.json", phase="FINAL_REVIEW",
                     completedAt="2026-12-13T12:00:00Z",
                     actor={"role":"REVIEWER","sessionId":"reviewer-b"})
        passage = "p-" + "a"*24
        improvement["item"]["findings"][0].update(resolution="RESOLVED",
            resolutionEvidence=[passage], resolutionNote="Corrected the duty")
        final["item"].update(inputSha256="b", disposition="PASS",
            attestation={"evidenceRead":True,"contextRead":True},
            passages=[{"passageId":passage,"outcome":"YIELDED_CLAIMS"}])
        final["item"]["findings"][0].update(resolution="RESOLVED",
            resolutionEvidence=[passage], resolutionNote="Independently checked the duty")
        for h in (origin, improvement, final):
            h["item"]["propositionId"] = "lk-test"
        def result(h):
            return {"phase":h["phase"],"actor":h["actor"],"completedAt":h["completedAt"],
                    "items":[h["item"]]}
        indexed = {h["reference"]:result(h) for h in (origin, improvement, final)}
        sha = mod.queue.sha
        for h in (origin, improvement, final):
            h["resultSha256"] = sha(indexed[h["reference"]])
        link = {"originResultReference":origin["reference"],"originResultSha256":sha(result(origin)),
                "originFindingId":"f1","improvementResultReference":improvement["reference"],
                "improvementResultSha256":sha(result(improvement)),"improvementFindingId":"f1",
                "finalFindingId":"f1"}
        a = {"propositionId":"lk-test","propositionDigest":"b","findingResolutions":[link],
             "id":"qa2","asOf":p["asOf"],"resultReference":final["reference"],
             "resultSha256":sha(result(final)),"sourceDigests":{"source-a":"a"*64},
             "dependencyDigests":{},"policyVersion":"2.0.0","staleReasons":[],
             "temporalValidity":{"status":"VALID","evaluatedAsOf":p["asOf"]}}
        q = p["records"][0]
        q.update(propositionDigest="b", evidenceValidation="PASS", graphValidation="PASS")
        q["assessments"].append(a)
        history["lk-test"].extend([improvement, final])
        return p, rows, history, a, indexed, final

    def test_correction_followups_distinguish_bare_pass_and_verified_link(self):
        p, rows, history, a, indexed, final = self.resolution_fixture()

        def report():
            return mod.finding_ledger.build(p, rows, history)

        def action():
            observation = report()["observations"][0]
            followup, = observation["correctionFollowups"]
            return followup["nextAction"]

        self.assertEqual(action(), "NO_FOLLOWUP_VERIFIED_LINK")
        a["staleReasons"] = ["SOURCE_DIGEST_CHANGED_OR_MISSING"]
        self.assertEqual(action(), "REVERIFY_EXISTING_RESOLUTION_LINK")
        a["staleReasons"] = []
        del a["findingResolutions"]
        self.assertEqual(action(), "INDEPENDENT_FINDING_LINK_REVIEW_REQUIRED")
        self.assertEqual(report()["summary"]["correctionFollowupCounts"],
                         {"INDEPENDENT_FINDING_LINK_REVIEW_REQUIRED": 1})
        self.assertEqual(report()["summary"]["verifiedClosures"], 0)
        final["actor"]["sessionId"] = "writer"
        self.assertEqual(action(), "INDEPENDENT_FINAL_REVIEW_REQUIRED")
        final["actor"]["sessionId"] = "reviewer-b"
        final["item"]["disposition"] = "REJECT"
        self.assertEqual(action(), "RECONCILE_ADVERSE_REVIEW_OR_CONFLICT")
        p["records"][0]["propositionDigest"] = "c"
        self.assertEqual(action(), "REASSESS_CHANGED_OUTPUT_DIGEST")

    def test_resolution_review_targets_are_pinned_and_never_close_findings(self):
        import copy
        p, rows, history, a, indexed, final = self.resolution_fixture()
        del a["findingResolutions"]
        origin, edit, final = history["lk-test"]
        origin["item"]["inputSha256"] = edit["item"]["inputSha256"] = "a" * 64
        edit["item"]["outputSha256"] = final["item"]["inputSha256"] = "b" * 64
        p["records"][0]["propositionDigest"] = "b" * 64
        for h in (origin, edit, final):
            h["resultSha256"] = mod.queue.sha(h["item"])

        def report():
            return mod.finding_ledger.build(p, rows, history)

        ledger = report()
        work = ledger["resolutionReviewTargets"]
        self.assertEqual(work["reviewTargetCount"], 1)
        self.assertEqual(work["distinctOriginObservationCount"], 1)
        self.assertEqual(work["status"], "ADVISORY_ONLY")
        group, = work["groups"]
        target, = group["targets"]
        self.assertEqual(target["nextAction"], "INDEPENDENT_FINDING_LINK_REVIEW_REQUIRED")
        self.assertEqual(target["originResultSha256"], origin["resultSha256"])
        self.assertEqual(target["improvementResultSha256"], edit["resultSha256"])
        self.assertEqual(target["cleanFinalReviewBindings"][0]["resultSha256"], final["resultSha256"])
        self.assertEqual(group["targetSetSha256"], mod.queue.sha(group["targets"]))
        self.assertEqual(ledger["summary"]["verifiedClosures"], 0)
        self.assertEqual(report()["resolutionReviewTargets"], work)
        second = copy.deepcopy(origin)
        second.update(reference="review/second.json", resultSha256="c" * 64)
        history["lk-test"].append(second)
        work = report()["resolutionReviewTargets"]
        self.assertEqual(work["reviewTargetCount"], 2)
        self.assertEqual(work["propositionDigestGroupCount"], 1)
        self.assertEqual(work["distinctOriginObservationCount"], 2)
        self.assertEqual(len({t["targetId"] for t in work["groups"][0]["targets"]}), 2)

        final["resultSha256"] = None
        work = report()["resolutionReviewTargets"]
        self.assertEqual(work["reviewTargetCount"], 0)
        self.assertEqual(work["excludedCorrectionLinksByReason"],
                         {"MISSING_EXACT_DIGEST_BINDING": 2})
        p["records"][0]["propositionDigest"] = "d" * 64
        work = report()["resolutionReviewTargets"]
        self.assertEqual(work["reviewTargetCount"], 0)
        self.assertEqual(work["excludedCorrectionLinksByReason"],
                         {"REASSESS_CHANGED_OUTPUT_DIGEST": 2})

    def test_explicit_final_resolution_and_stale_reopening(self):
        p, rows, history, a, indexed, final = self.resolution_fixture()
        self.assertEqual(mod.finding_ledger.validate_resolution_links(
            a, indexed[final["reference"]], final["item"], indexed), {"p-"+"a"*24})
        report = mod.finding_ledger.build(p, rows, history)
        obs = report["observations"][0]
        self.assertEqual(obs["state"], "INDEPENDENTLY_VERIFIED_RESOLUTION")
        self.assertTrue(obs["closureVerified"])
        self.assertEqual(report["summary"]["verifiedClosures"], 1)
        rid = obs["resolutionHistory"][0]["resolutionId"]
        a["staleReasons"] = ["SOURCE_DIGEST_CHANGED_OR_MISSING"]
        reopened = mod.finding_ledger.build(p, rows, history)["observations"][0]
        self.assertFalse(reopened["closureVerified"])
        self.assertEqual(reopened["state"], "RESOLUTION_REVERIFICATION_REQUIRED")
        self.assertEqual(reopened["resolutionHistory"][0]["resolutionId"], rid)

    def test_resolution_rejects_negative_review_self_review_and_wrong_digest(self):
        p, rows, history, a, indexed, final = self.resolution_fixture()
        validate = mod.finding_ledger.validate_resolution_links
        result = indexed[final["reference"]]
        final["item"]["disposition"] = "REJECT"
        with self.assertRaisesRegex(ValueError, "negative or incomplete"):
            validate(a, result, final["item"], indexed)
        final["item"]["disposition"] = "PASS"
        final["actor"]["sessionId"] = "writer"
        with self.assertRaisesRegex(ValueError, "self-review"):
            validate(a, result, final["item"], indexed)
        final["actor"]["sessionId"] = "reviewer-b"
        a["findingResolutions"][0]["improvementResultSha256"] = "0"*64
        with self.assertRaisesRegex(ValueError, "digest mismatch"):
            validate(a, result, final["item"], indexed)

    def test_bare_final_pass_or_unvalidated_snapshot_never_closes(self):
        p, rows, history, a, indexed, final = self.resolution_fixture()
        p["records"][0]["evidenceValidation"] = "NOT_VALIDATED"
        self.assertFalse(mod.finding_ledger.build(p, rows, history)["observations"][0]["closureVerified"])
        p["records"][0]["evidenceValidation"] = "PASS"
        del a["findingResolutions"]
        self.assertFalse(mod.finding_ledger.build(p, rows, history)["observations"][0]["closureVerified"])

    def test_later_material_disagreement_prevents_closure(self):
        import copy
        p, rows, history, a, indexed, final = self.resolution_fixture()
        later = copy.deepcopy(final)
        later.update(reference="review/negative.json", completedAt="2026-12-13T13:00:00Z")
        later["item"]["disposition"] = "REJECT"
        history["lk-test"].append(later)
        obs = mod.finding_ledger.build(p, rows, history)["observations"][0]
        self.assertFalse(obs["closureVerified"])
        self.assertEqual(obs["state"], "DISPUTED_RESOLUTION")

    def test_exact_groups_do_not_propagate_closure_or_cross_digests(self):
        import copy
        p, rows, history, a, indexed, final = self.resolution_fixture()
        original = history["lk-test"][0]
        second = copy.deepcopy(original)
        second.update(reference="review/second.json", resultSha256="c" * 64)
        second["item"]["findings"][0]["id"] = "f2"
        history["lk-test"].append(second)
        report = mod.finding_ledger.build(p, rows, history)
        group, = report["exactDigestPayloadGroups"]
        self.assertEqual(group["lifecycleState"], "PARTIALLY_VERIFIED")
        self.assertEqual(len(group["verifiedObservationIds"]), 1)
        self.assertEqual(len(group["unresolvedObservationIds"]), 1)
        self.assertEqual(report["summary"]["duplicateObservationSurplus"], 1)
        second["item"]["inputSha256"] = "different"
        report = mod.finding_ledger.build(p, rows, history)
        self.assertEqual(len(report["exactDigestPayloadGroups"]), 2)

    def test_projection_requires_exact_result_binding_and_independence(self):
        p, rows, history, a, indexed, final = self.resolution_fixture()
        def obs():
            return mod.finding_ledger.build(p, rows, history)["observations"][0]
        self.assertTrue(obs()["closureVerified"])
        final["resultSha256"] = "0" * 64
        self.assertFalse(obs()["closureVerified"])
        self.assertFalse(obs()["resolutionHistory"][0]["projectedChainBindingVerified"])
        final["resultSha256"] = a["resultSha256"]
        final["actor"]["sessionId"] = "writer"
        self.assertFalse(obs()["closureVerified"])

    def test_projection_rechecks_finding_specific_evidence_and_unambiguous_chain(self):
        import copy
        p, rows, history, a, indexed, final = self.resolution_fixture()
        edit = history["lk-test"][1]

        def observation():
            return mod.finding_ledger.build(p, rows, history)["observations"][0]

        self.assertTrue(observation()["closureVerified"])
        mutations = [
            (final["item"], "unreadSources", ["source-a"]),
            (final["item"], "disposition", "REJECT"),
            (final["item"]["findings"][0], "resolutionEvidence", ["unread"]),
            (final["item"]["findings"][0], "resolutionNote", ""),
            (edit["item"], "changeKind", "EDITORIAL"),
            (edit["item"]["findings"][0], "id", "different"),
            (edit["item"]["findings"][0], "resolution", "OPEN"),
            (edit["item"], "findingMappings", [{"observationId": "other"}]),
        ]
        for obj, key, value in mutations:
            with self.subTest(key=key, value=value):
                present, original = key in obj, obj.get(key)
                obj[key] = value
                try:
                    obs = observation()
                    self.assertFalse(obs["closureVerified"])
                    self.assertFalse(obs["resolutionHistory"][0]["projectedChainBindingVerified"])
                finally:
                    if present:
                        obj[key] = original
                    else:
                        del obj[key]
        self.assertTrue(observation()["closureVerified"])
        entry, = observation()["resolutionHistory"]
        self.assertEqual(entry["observationId"], observation()["observationId"])
        self.assertEqual(entry["improvementFindingSha256"], mod.queue.sha(edit["item"]["findings"][0]))
        self.assertEqual(entry["finalFindingSha256"], mod.queue.sha(final["item"]["findings"][0]))
        history["lk-test"].append(copy.deepcopy(final))
        self.assertFalse(observation()["closureVerified"])

    def test_pinned_material_audit_requires_the_exact_archived_ledger(self):
        p, rows, history, a, indexed, final = self.resolution_fixture()
        ledger = mod.finding_ledger.build(p, rows, history)
        compare = mod.finding_ledger.compare_material_baseline
        pin = mod.finding_ledger.MATERIAL_AUDIT_BASELINE
        missing = compare(ledger)
        self.assertEqual(missing["expectedBaselineObservations"], 4633)
        self.assertEqual(missing["legacyBaselineObservations"], 1389)
        self.assertEqual(missing["auditBaseline"]["verifiedClosures"], 0)
        self.assertEqual(missing["auditBaseline"]["correctedUnverifiedObservations"], 49)
        self.assertIsNone(missing["newlyVerified"])
        ledger["baseCommit"] = pin["baseCommit"]
        ledger["asOf"] = pin["asOf"]
        with self.assertRaisesRegex(ValueError, "ledger digest mismatch"):
            compare(ledger, ledger, pin["baseCommit"])
        with self.assertRaisesRegex(ValueError, "pinned material baseline observation count mismatch"):
            compare(ledger, ledger, pin["baseCommit"], expected_count=1)

    def test_material_baseline_comparison_keeps_missing_and_reopened_visible(self):
        import copy
        p, rows, history, a, indexed, final = self.resolution_fixture()
        old = mod.finding_ledger.build(p, rows, history)
        a["staleReasons"] = ["SOURCE_DIGEST_CHANGED_OR_MISSING"]
        current = mod.finding_ledger.build(p, rows, history)
        compare = mod.finding_ledger.compare_material_baseline
        self.assertEqual(compare(current)["status"], "BASELINE_IDENTITY_UNAVAILABLE")
        comparison = compare(current, old, "commit", expected_count=1)
        self.assertEqual(comparison["status"], "RECONCILED")
        self.assertEqual(comparison["matched"], 1)
        self.assertEqual(comparison["reopened"], 1)
        self.assertFalse(current["observations"][0]["closureVerified"])
        missing = copy.deepcopy(current)
        missing["observations"] = []
        self.assertEqual(compare(missing, old, "commit", expected_count=1)["missing"], 1)
        altered = copy.deepcopy(current)
        altered["observations"][0]["finding"]["explanation"] = "changed"
        self.assertEqual(compare(altered, old, "commit", expected_count=1)["identityConflicts"], 1)
        with self.assertRaisesRegex(ValueError, "count mismatch"):
            compare(current, old, "commit")
        with self.assertRaisesRegex(ValueError, "checkout mismatch"):
            compare(current, old, "wrong", expected_count=1)

    def test_material_baseline_archive_authentication(self):
        import hashlib
        import json
        import tempfile
        import zipfile
        from unittest import mock
        from legalfactory import material_baseline

        p, rows, history, a, indexed, final = self.resolution_fixture()
        original = mod.finding_ledger.build(p, rows, history)
        with tempfile.TemporaryDirectory() as directory:
            archive = pathlib.Path(directory) / "artifact.zip"
            output = pathlib.Path(directory) / "ledger.json"
            with self.assertRaisesRegex(ValueError, "BASELINE_IDENTITY_UNAVAILABLE"):
                material_baseline.extract(archive, output)
            with zipfile.ZipFile(archive, "w") as zipped:
                zipped.writestr("finding-ledger.json", json.dumps(original))
            pin = {
                "artifactSha256": hashlib.sha256(archive.read_bytes()).hexdigest(),
                "ledgerSha256": mod.queue.sha(original),
                "baseCommit": original["baseCommit"],
                "asOf": original["asOf"],
                "materialObservations": len(original["observations"]),
            }
            with mock.patch.dict(mod.finding_ledger.MATERIAL_AUDIT_BASELINE, pin):
                material_baseline.extract(archive, output)
                self.assertEqual(json.loads(output.read_bytes()), original)
                output.unlink()
                with mock.patch.dict(mod.finding_ledger.MATERIAL_AUDIT_BASELINE, {"ledgerSha256": "0" * 64}):
                    with self.assertRaisesRegex(ValueError, "ledger digest mismatch"):
                        material_baseline.extract(archive, output)
                archive.write_bytes(b"changed")
                with self.assertRaisesRegex(ValueError, "artifact digest mismatch"):
                    material_baseline.extract(archive, output)
                self.assertFalse(output.exists())

    def test_baseline_duplicate_and_changed_origin_provenance(self):
        import copy
        p, rows, history, a, indexed, final = self.resolution_fixture()
        old = mod.finding_ledger.build(p, rows, history)
        compare = mod.finding_ledger.compare_material_baseline
        duplicate = copy.deepcopy(old)
        duplicate["observations"].append(copy.deepcopy(duplicate["observations"][0]))
        with self.assertRaisesRegex(ValueError, "duplicate material observation"):
            compare(duplicate, old, "commit", expected_count=1)
        altered = copy.deepcopy(old)
        altered["observations"][0]["completedAt"] = "2026-12-01T00:00:00Z"
        self.assertEqual(compare(altered, old, "commit", expected_count=1)["identityConflicts"], 1)
        disputed = copy.deepcopy(old)
        disputed["observations"][0]["state"] = "DISPUTED"
        disputed["observations"][0]["closureVerified"] = False
        result = compare(disputed, old, "commit", expected_count=1)
        self.assertEqual(result["disputed"], 1)
        self.assertEqual(result["newlyDisputed"], 1)

    def test_projection_excludes_future_observations(self):
        p, rows, history = self.make()
        p["asOf"] = "2026-12-12"
        self.assertEqual(mod.finding_ledger.build(p, rows, history)["observations"],[])


class SourceIdentityRecheckTests(unittest.TestCase):
    def test_candidate_index_matches_reference_scan_and_preserves_boundaries(self):
        import re
        from legalfactory import source_recheck, protocol
        sources = {
            "act-2025": {"sha256": "a" * 64, "instrumentId": "EU:CELEX:32024R2865",
                         "registeredUrl": "https://example.invalid/act"},
            "act": {"sha256": "b" * 64},
            "act.v2": {"sha256": "c" * 64},
            "unindexed": {"sha256": "d" * 64},
            "invalid": {"sha256": "wrong"},
            "other": {"sha256": "e" * 64, "instrumentId": "EU:CELEX:32024R2865"},
        }
        indexed = {sid: "f" * 64 for sid in sources if sid != "unindexed"}
        def reference(labels, bindings):
            instruments = source_recheck.instrument_labels(labels)
            urls = {m.rstrip(".,;:)]") for label in labels
                    for m in re.findall(r'https://[^\s<>"\']+', label)}
            out = []
            for sid in sorted(indexed):
                source = sources[sid]
                digest = source["sha256"]
                if not protocol.SHA.fullmatch(digest):
                    continue
                if (source.get("instrumentId") in instruments or source.get("registeredUrl") in urls
                        or sid in bindings and bindings[sid] != digest or any(
                        re.search(r"(?<![A-Za-z0-9_-])" + re.escape(sid) + r"(?![A-Za-z0-9_-])", label)
                        for label in labels)):
                    out.append({"sourceId": sid, "sourceSha256": digest, "indexSha256": indexed[sid]})
            return out
        lookup = source_recheck.CandidateIndex(sources, indexed)
        for labels in ([], ["act-2025"], ["prefix-act-2025", "ACT"], ["(act.v2)"],
                       ["https://example.invalid/act."], ["CELEX 32024R2865"],
                       ["éacté", "invalid unindexed"], ["act_1", "act-2025-x"]):
            for bindings in ({}, {"other": "a" * 64}, {"act": "b" * 64, "unindexed": "x"}):
                with self.subTest(labels=labels, bindings=bindings):
                    self.assertEqual(lookup.candidates(labels, bindings), reference(labels, bindings))
        found = lookup.candidates(["act-2025"], {})
        found[0]["sourceSha256"] = "changed"
        self.assertEqual(lookup.candidates(["act-2025"], {}), reference(["act-2025"], {}))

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
        self.assertEqual(all_work["dispatchablePropositionIds"], ["a"])
        self.assertEqual(all_work["nonDispatchablePropositionIds"], ["b"])
        one = source_recheck.discovery(plan, ["second"])
        self.assertFalse(one["allIndexedSources"])
        self.assertEqual(one["items"], [items[0]])
        self.assertEqual(one["recheckPackages"], plan["recheckPackages"])
        blocked = source_recheck.discovery(plan, ["third"])
        self.assertEqual(blocked["items"], [items[1]])
        self.assertEqual(blocked["recheckPackages"], [])
        self.assertEqual(blocked["dispatchablePropositionIds"], [])
        self.assertEqual(blocked["nonDispatchablePropositionIds"], ["b"])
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


class EffectiveThroughputTests(unittest.TestCase):
    def setUp(self):
        from legalfactory import effective_throughput as et
        self.et = et

    def fixture(self):
        snapshot = {"baseCommit": "a" * 40, "asOf": "2026-12-19"}
        anchor = "2026-12-19T10:00:00+00:00"
        digest = "d" * 64
        dims = {"correctness": "CORRECT", "contextCompleteness": "COMPLETE",
                "evidenceCompleteness": "COMPLETE", "applicability": "VERIFIED",
                "atomicity": "ATOMIC", "uniqueness": "UNIQUE",
                "logicalCompleteness": "COMPLETE", "legalForce": "IN_FORCE"}
        def assessment(i, date, stale=()):
            return {"id": i, "asOf": date, "staleReasons": list(stale),
                    "temporalValidity": {"status": "VALID", "evaluatedAsOf": snapshot["asOf"]},
                    "resultReference": i, "resultSha256": i}
        def result(i, date, disposition="PASS"):
            return {"reference": i, "resultSha256": i,
                    "phase": "INITIAL_REVIEW", "actor": {"role": "REVIEWER"},
                    "completedAt": date, "item": {"inputSha256": digest, "disposition": disposition}}
        def projected(pid, assessments, **kw):
            return {"propositionId": pid, "propositionDigest": digest, "assessments": assessments,
                    "dimensions": dims.copy(), "conflicts": [], "evidenceValidation": "PASS",
                    "priority": "P1",
                    "assessmentReferences": {k: [a["id"] for a in assessments] for k in dims},
                    "graphValidation": "PASS", "existingFactoryReady": True, **kw}
        rows = [projected("a", [assessment("a1", "2026-12-18"), assessment("a2", "2026-12-19")]),
                projected("b", [assessment("b1", "2026-12-18", ["SOURCE_CHANGED"])]),
                projected("c", [assessment("c1", "2026-12-19")])]
        rows[2]["dimensions"]["correctness"] = "INCORRECT"
        projection = {**snapshot, "records": rows, "evidenceValidationPerformed": True,
                      "invalidAssessments": [], "invalidResults": [], "policyVersion": "p",
                      "corpusDigest": "c", "sourceRegistryDigest": "s"}
        reconciliation = {**snapshot, "records": [
            {"propositionId": r["propositionId"], "propositionDigest": digest,
             "baselineMember": True, "currentlyRejected": r["propositionId"] != "a",
             "currentRevisionChangeKinds": ["SUBSTANTIVE"]} for r in rows]}
        acceptance = {**snapshot, "records": [{"propositionId": "a", "propositionDigest": digest,
                      "blockers": [], "status": "NO_RECORDED_CHECKLIST_BLOCKERS",
                      "currentAssessmentLinkedFinalPassResults": ["a2"]}]}
        resolution = {**snapshot, "anchor": anchor, "scopes": {
            name: {"currentlyVerifiedOriginObservations": n} for name, n in
            (("wholeCorpus", 2), ("originalLR7DBaseline", 2), ("currentlyRejected", 0))}}
        history = {"a": [result("reject", "2026-12-18T00:00:00+00:00", "REJECT"),
                         result("a1", "2026-12-18T10:00:00+00:00"),
                         result("a2", "2026-12-19T09:00:00+00:00")],
                   "c": [result("c1", "2026-12-19T08:00:00+00:00")]}
        return projection, reconciliation, acceptance, resolution, history, anchor

    def test_unique_outcomes_separate_from_activity_and_acceptance(self):
        args = self.fixture()
        report = self.et.build(*args)
        s = report["scopes"]["wholeCorpus"]
        self.assertEqual(s["validatedAssessmentFiles"], 4)
        self.assertEqual(s["currentAssessmentFiles"], 3)
        self.assertEqual(s["additionalCurrentAssessmentFiles"], 1)
        self.assertEqual(s["uniqueEvidenceValidatedNonconflictedAssessedPropositions"], 2)
        self.assertEqual(s["uniqueVerifiedCorrectPropositions"], 1)
        self.assertEqual(s["uniqueCrossDateValidVerifiedCorrectPropositions"], 1)
        self.assertEqual(s["independentlyResolvedMaterialObservations"], 2)
        self.assertEqual(s["currentSubstantiveRemediationWithoutRecordedAcceptanceBlockers"], 1)
        self.assertIsNone(s["formallyAcceptedLR7DRemediation"])
        self.assertIsNone(s["distinctLegalDefectsResolved"])
        self.assertEqual(s["sameDigestRejectionToCurrentAssessmentLatency"],
                         {"population": 2, "measured": 1, "unknown": 1,
                          "p50Hours": 10.0, "p95Hours": 10.0, "maxHours": 10.0})
        self.assertEqual(s["windows"]["24"]["current"]["uniqueCurrentlyAssessedPropositionsByFirstQualifyingCompletion"], 1)
        self.assertEqual(s["windows"]["24"]["previous"]["uniqueCurrentlyAssessedPropositionsByFirstQualifyingCompletion"], 1)

    def test_stale_conflict_evidence_and_unusable_dates_do_not_inflate_outcomes(self):
        args = self.fixture()
        args[0]["records"][0]["conflicts"] = [{"dimension": "correctness"}]
        args[0]["records"][2]["evidenceValidation"] = "FAIL"
        s = self.et.build(*args)["scopes"]["wholeCorpus"]
        self.assertEqual(s["uniqueEvidenceValidatedNonconflictedAssessedPropositions"], 0)
        self.assertEqual(s["uniqueCrossDateValidAssessedPropositions"], 0)
        self.assertIsNone(s["sameDigestRejectionToCurrentAssessmentLatency"]["p95Hours"])
        args = self.fixture()
        args[4]["a"][1]["completedAt"] = "2026-12-20T00:00:00+00:00"
        s = self.et.build(*args)["scopes"]["wholeCorpus"]
        self.assertEqual(s["assessedPropositionsWithoutUsableCompletion"], 1)
        self.assertEqual(s["sameDigestRejectionToCurrentAssessmentLatency"]["measured"], 0)

    def test_fail_closed_on_snapshot_digest_and_duplicate_identity(self):
        args = self.fixture()
        args[1]["baseCommit"] = "other"
        with self.assertRaisesRegex(ValueError, "snapshot mismatch"):
            self.et.build(*args)
        args = self.fixture()
        args[4]["a"][1]["resultSha256"] = "wrong"
        with self.assertRaisesRegex(ValueError, "binding mismatch"):
            self.et.build(*args)
        args = self.fixture()
        args[0]["records"].append(args[0]["records"][0])
        with self.assertRaisesRegex(ValueError, "duplicate throughput identity"):
            self.et.build(*args)
        args = self.fixture()
        args[0]["evidenceValidationPerformed"] = False
        with self.assertRaisesRegex(ValueError, "evidence-validated"):
            self.et.build(*args)



    def test_durable_correctness_requires_cross_date_support_for_every_dimension(self):
        args = self.fixture()
        args[0]["records"][0]["assessmentReferences"]["legalForce"] = ["a2"]
        s = self.et.build(*args)["scopes"]["wholeCorpus"]
        self.assertEqual(s["uniqueCrossDateValidAssessedPropositions"], 1)
        self.assertEqual(s["uniqueCrossDateValidVerifiedCorrectPropositions"], 0)
        self.assertEqual(s["uniqueVerifiedCorrectPropositions"], 1)
        self.assertEqual(s["uniqueCompleteCoreAssessedPropositions"], 2)

    def test_latency_uses_first_qualifying_assessment_after_rejection(self):
        args = self.fixture()
        args[4]["a"][0]["completedAt"] = "2026-12-18T12:00:00+00:00"
        s = self.et.build(*args)["scopes"]["wholeCorpus"]
        self.assertEqual(s["sameDigestRejectionToCurrentAssessmentLatency"]["p50Hours"], 21)

    def test_comparison_separates_publication_churn_and_revision_change(self):
        import copy
        previous = self.et.build(*self.fixture())
        current = copy.deepcopy(previous)
        current["anchor"] = "2026-12-20T10:00:00+00:00"
        current["asOf"] = "2026-12-20"
        current["baseCommit"] = "b" * 40
        a, b, c = current["propositionStates"]
        a["assessmentFiles"] += 1
        b["assessed"] = True
        b["assessmentFiles"] += 1
        b["currentAssessmentFiles"] = b["currentResultBindings"] = 1
        c["propositionDigest"] = "f" * 64
        c["verifiedCorrect"] = True
        comparison = self.et.compare(previous, current)
        self.assertEqual(comparison["sameDigestOutcomeTransitions"]["assessed"]["gained"], ["b"])
        self.assertEqual(comparison["sameDigestOutcomeTransitions"]["verifiedCorrect"]["net"], 0)
        self.assertEqual(comparison["sameDigestAdditionalPublicationWithoutOutcomeChange"], ["a"])
        self.assertEqual(comparison["revisedPropositions"], ["c"])
        self.assertEqual(comparison["changedDigestOutcomesAfter"]["verifiedCorrect"], 1)
        self.assertEqual(comparison["elapsedHours"], 24)
        with self.assertRaisesRegex(ValueError, "chronological"):
            self.et.compare(current, previous)
        current["policyVersion"] = "new"
        with self.assertRaisesRegex(ValueError, "same review policy"):
            self.et.compare(previous, current)

    def test_reconciliation_digest_cannot_be_hidden_by_acceptance_row(self):
        args = self.fixture()
        args[1]["records"][0]["propositionDigest"] = "wrong"
        with self.assertRaisesRegex(ValueError, "digest mismatch"):
            self.et.build(*args)



    def test_temporal_evidence_candidates_count_unique_propositions_and_not_files(self):
        import copy
        args = self.fixture()
        row = args[0]["records"][1]
        a = row["assessments"][0]
        reasons = ["TEMPORAL_COVERAGE_UNKNOWN", "TEMPORAL_VERIFICATION_UNKNOWN"]
        a["staleReasons"] = reasons.copy()
        a["temporalValidity"].update(status="REASSESS", reasons=reasons.copy())
        b = copy.deepcopy(a)
        b["id"] = "b2"
        row["assessments"].append(b)
        s = self.et.build(*args)["scopes"]["wholeCorpus"]["coverageBlockers"]
        self.assertEqual(s["temporalEvidenceOnlyCandidatePropositions"], 1)
        self.assertEqual(s["temporalEvidenceOnlySidecars"], 2)
        self.assertEqual(s["staleAssessmentFilesByReason"]["TEMPORAL_COVERAGE_UNKNOWN"], 2)
        self.assertEqual(s["distinctPropositionsWithStaleAssessmentByReason"]["TEMPORAL_COVERAGE_UNKNOWN"], 1)
        self.assertEqual(s["propositionsByPriorityAndState"]["P1"]["TEMPORAL_EVIDENCE_ONLY_CANDIDATE"], 1)
        self.assertEqual(sum(s["propositionsByState"].values()), 3)
        # Digest drift and an unverified temporal projection must not be hidden.
        a["staleReasons"].append("SOURCE_DIGEST_CHANGED_OR_MISSING")
        b["temporalValidity"]["evaluatedAsOf"] = "2026-12-18"
        s = self.et.build(*args)["scopes"]["wholeCorpus"]["coverageBlockers"]
        self.assertEqual(s["temporalEvidenceOnlyCandidatePropositions"], 0)
        self.assertEqual(s["temporalEvidenceOnlySidecars"], 0)
        self.assertEqual(s["propositionsByState"]["OTHER_OR_UNKNOWN_INVALIDATION"], 1)

    def test_temporal_candidate_requires_validated_structure_and_no_current_assessment(self):
        args = self.fixture()
        row = args[0]["records"][1]
        a = row["assessments"][0]
        a["staleReasons"] = ["TEMPORAL_COVERAGE_UNKNOWN"]
        a["temporalValidity"].update(status="REASSESS", reasons=a["staleReasons"].copy())
        row["graphValidation"] = "FAIL"
        report = self.et.build(*args)
        self.assertEqual(report["propositionStates"][1]["coverageBlockerState"], "STRUCTURAL_OR_CONFLICT_BLOCKED")
        self.assertEqual(report["scopes"]["wholeCorpus"]["coverageBlockers"]["temporalEvidenceOnlyCandidatePropositions"], 0)

    def test_verified_correct_window_uses_completion_of_all_core_support(self):
        args = self.fixture()
        args[0]["records"][0]["assessmentReferences"]["legalForce"] = ["a2"]
        s = self.et.build(*args)["scopes"]["wholeCorpus"]
        self.assertEqual(s["windows"]["24"]["current"]["currentlyVerifiedCorrectPropositionsByCoreSupportCompletion"], 1)
        self.assertEqual(s["windows"]["24"]["previous"]["currentlyVerifiedCorrectPropositionsByCoreSupportCompletion"], 0)
        self.assertEqual(s["verifiedCorrectPropositionsWithoutUsableCoreSupportCompletion"], 0)
        args[4]["a"][2]["completedAt"] = "2026-12-20T00:00:00+00:00"
        s = self.et.build(*args)["scopes"]["wholeCorpus"]
        self.assertEqual(s["verifiedCorrectPropositionsWithoutUsableCoreSupportCompletion"], 1)
        self.assertEqual(s["windows"]["24"]["current"]["currentlyVerifiedCorrectPropositionsByCoreSupportCompletion"], 0)


if __name__ == "__main__":
    unittest.main()
