#!/usr/bin/env python3
"""LR7-B compatibility, provenance, independent dimensions and fail-closed projection."""
import copy
import json
import pathlib
import shutil
import tempfile
import unittest

from legalfactory import quality as q, queue, protocol, results, rejection_inventory as inventory

ROOT = pathlib.Path(__file__).resolve().parents[1]
PID = "lk-00000001-0000-4000-8000-000000000000"
DEP = "lk-00000002-0000-4000-8000-000000000000"
SHA = "a"*64
OTHER = "b"*64
REF = "docs/legal-knowledge/review/results/example.json"
DATE = "2026-12-13"


def dim(value, refs=None, missing=None):
    return {"value":value, "rationale":"Synthetic fixture only", "reviewedScope":"Example actor and facts",
            "evidenceRefs":["e1"] if refs is None else refs, "missingSources":missing or []}


class QualityTests(unittest.TestCase):
    def setUp(self):
        self.schema, self.domains = q.load_contract(ROOT)
        self.raw = {PID:{"id":PID, "evidence":[{"id":"e1","sourceId":"s","sourceSha256":SHA}],
                         "relationships":[{"type":"DEPENDS_ON","target":DEP}]},
                    DEP:{"id":DEP,"evidence":[]}}
        self.digests = {PID:SHA,DEP:OTHER}
        self.registry = {"s":{"sha256":SHA}}
        self.policies = {"2.1.0":{"policyVersion":"2.1.0","qualifyingFamilies":["GPT-6.2"]}}
        self.result = {"actor":{"role":"REVIEWER","sessionId":"reviewer-1","family":"GPT-6.2"},
                       "phase":"FINAL_REVIEW","protocolVersion":"1.1.0","policyVersion":"2.1.0",
                       "completedAt":"2026-12-13T10:00:00Z",
                       "items":[{"propositionId":PID,"inputSha256":SHA,"disposition":"REJECT",
                                 "passages":[],"dependencyDigests":{DEP:OTHER},"findings":[{"id":"f1","code":"RELEVANCE","severity":"MAJOR","resolution":"OPEN"}]}]}
        self.a = {"schemaVersion":"1.0.0","propositionId":PID,"propositionDigest":SHA,"digestVersion":"2",
                  "dependencyDigests":{DEP:OTHER},"sourceDigests":{"s":SHA},"policyVersion":"2.1.0","asOf":DATE,
                  "reviewerSession":"reviewer-1","resultReference":REF,"resultSha256":queue.sha(self.result),
                  "provenance":"INDEPENDENT_SEMANTIC","dimensions":{"correctness":dim("CORRECT")},
                  "productRelevance":{"construction":dim("IRRELEVANT")},
                  "findingSubcodes":[{"findingId":"f1","subcode":"OUTSIDE_PRODUCT_SCOPE"}]}

    def validate(self):
        self.a["resultSha256"] = queue.sha(self.result)
        return q.validate_assessment(self.a,self.schema,self.domains,self.raw,self.digests,self.registry,
                                     {REF:self.result},self.policies,{},writers=set())

    def project(self,*assessments):
        return q.project(PID,[{"id":str(i),"assessment":a,"staleReasons":[]} for i,a in enumerate(assessments)],
                         self.domains,DATE)

    def adversarial_fixture(self):
        check = {"challenge":"Test a synthetic counterexample", "outcome":"SURVIVED",
                 "reasoning":"Synthetic evidence-based explanation", "evidenceRefs":["e1"],
                 "missingSources":[], "findingIds":[]}
        return {k:copy.deepcopy(check) for k in ["statutoryContext","definitionsActorsResponsibilities","conditionsExceptionsExclusions","thresholdsQuantitiesUnitsDeadlines","crossReferencesDependencies","jurisdictionSectorApplicability","hierarchyForceAmendmentsTransitions","logicalCompletenessAtomicityContradictions"]}

    def test_adversarial_discovery_is_deterministic_and_fail_closed(self):
        def row(pid, priority="P0", **kw):
            return dict({"propositionId":pid, "propositionDigest":SHA, "priority":priority,
                         "lifecycle":"ACTIVE", "formalStatus":"RESEARCH_REVIEWED", "existingFactoryReady":True,
                         "productRelevance":{"construction":"DIRECT"}, "assessments":[]}, **kw)
        raw = {PID:{"kind":"obligation","conditions":["synthetic"],"exceptions":["synthetic"]}, DEP:{}}
        rows = [row(DEP), row(PID)]
        result = q.adversarial_candidates(rows, raw, ledger_provided=True)
        self.assertEqual([x["propositionId"] for x in result], [PID, DEP])
        self.assertEqual(result, q.adversarial_candidates(list(reversed(rows)), raw, ledger_provided=True))
        self.assertTrue(all(x["eligibleForTargetedDiscovery"] for x in result))
        self.assertTrue(all(x["legalRisk"] == "UNKNOWN" for x in result))
        busy = q.adversarial_candidates(rows, raw, live=[PID], ledger_provided=True)
        self.assertEqual(busy[0]["propositionId"], DEP)
        self.assertIn("LIVE_OR_BLOCKED_CLAIM", busy[1]["reasons"])
        self.assertFalse(any(x["eligibleForTargetedDiscovery"] for x in q.adversarial_candidates(rows, raw)))
        unknown = row(PID, productRelevance={"construction":"UNKNOWN"}, existingFactoryReady=None)
        reasons = q.adversarial_candidates([unknown], raw, ledger_provided=True)[0]["reasons"]
        self.assertIn("CONSTRUCTION_SCOPE_UNKNOWN", reasons)
        self.assertIn("READINESS_NOT_VERIFIED", reasons)
        self.assertEqual(q.adversarial_candidates([row(PID, formalStatus="REJECTED")], raw), [])
        current = {"adversarialReview":{"statutoryContext":"SURVIVED"}, "staleReasons":[],
                   "temporalValidity":{"status":"VALID"}}
        covered = q.adversarial_candidates([row(PID, assessments=[current])], raw, ledger_provided=True)[0]
        self.assertIn("CURRENT_ADVERSARIAL_COVERAGE", covered["reasons"])
        stale = dict(current, staleReasons=["TEMPORAL_VERIFICATION_UNKNOWN"])
        old = q.adversarial_candidates([row(PID, assessments=[stale])], raw, ledger_provided=True)[0]
        self.assertTrue(old["eligibleForTargetedDiscovery"])
        self.assertEqual(old["historicalAdversarialAssessments"], 1)
        self.assertEqual(old["currentAdversarialAssessments"], 0)

    def test_targeted_review_requires_exact_sidecar_coverage(self):
        review = {"items": [{"propositionId": PID}], "blocked": [{"propositionId": DEP}]}
        sidecar = {"propositionId": PID, "adversarialReview": self.adversarial_fixture()}
        q.require_adversarial_sidecars(review, [sidecar])
        for bad in ([], [sidecar, sidecar], [{"propositionId": PID}],
                    [dict(sidecar, propositionId=DEP)]):
            with self.assertRaises(ValueError):
                q.require_adversarial_sidecars(review, bad)

    def test_adversarial_checklist_is_complete_and_evidence_bound(self):
        self.a["adversarialReview"] = self.adversarial_fixture()
        self.assertEqual(self.validate(), [])
        del self.a["adversarialReview"]["conditionsExceptionsExclusions"]
        with self.assertRaises(ValueError):
            self.validate()
        self.a["adversarialReview"] = self.adversarial_fixture()
        self.a["adversarialReview"]["statutoryContext"]["evidenceRefs"] = ["e99"]
        with self.assertRaisesRegex(ValueError, "unknown challenge evidence"):
            self.validate()

    def test_adversarial_disproof_requires_finding_and_nonpass(self):
        self.a["adversarialReview"] = self.adversarial_fixture()
        c = self.a["adversarialReview"]["jurisdictionSectorApplicability"]
        c["outcome"] = "DISPROVED"
        with self.assertRaisesRegex(ValueError, "unresolved linked finding"):
            self.validate()
        c["findingIds"] = ["f1"]
        with self.assertRaisesRegex(ValueError, "unqualified correctness"):
            self.validate()
        self.a["dimensions"]["correctness"] = dim("PARTIALLY_CORRECT")
        self.assertEqual(self.validate(), [])
        self.result["items"][0]["disposition"] = "PASS"
        with self.assertRaisesRegex(ValueError, "cannot support PASS"):
            self.validate()

    def test_adversarial_missing_evidence_is_not_a_pass(self):
        self.a["adversarialReview"] = self.adversarial_fixture()
        c = self.a["adversarialReview"]["statutoryContext"]
        c["missingSources"] = ["unread primary source"]
        with self.assertRaisesRegex(ValueError, "without missing sources"):
            self.validate()
        c["outcome"] = "UNRESOLVED"
        self.a["dimensions"]["correctness"] = dim("PARTIALLY_CORRECT")
        with self.assertRaisesRegex(ValueError, "linked review unreadSources"):
            self.validate()
        self.result["items"][0]["unreadSources"] = ["unread primary source"]
        self.assertEqual(self.validate(), [])
        self.result["items"][0]["disposition"] = "PASS"
        with self.assertRaisesRegex(ValueError, "cannot support PASS"):
            self.validate()

    def test_explicit_lifecycle_stage_is_validated_without_reinterpreting_history(self):
        self.assertEqual(self.validate(), [])
        original_id = q.assessment_id(self.a)
        self.a["lifecycleStage"] = "CLASSIFICATION"
        self.assertEqual(self.validate(), [])
        self.assertNotEqual(q.assessment_id(self.a), original_id)
        self.a["lifecycleStage"] = "REASSESSMENT"
        self.assertEqual(self.validate(), [])
        self.a["lifecycleStage"] = "INDEPENDENT_ACCEPTANCE"
        with self.assertRaisesRegex(ValueError, "final PASS"):
            self.validate()
        self.result["items"][0]["disposition"] = "PASS"
        with self.assertRaisesRegex(ValueError, "clean final review"):
            self.validate()
        self.result["phase"] = "INITIAL_REVIEW"
        with self.assertRaisesRegex(ValueError, "final PASS"):
            self.validate()

    def test_lifecycle_coverage_is_explicit_not_session_naming(self):
        def a(identifier, stage=None, stale=(), ref=None, dimensions=("correctness",)):
            return {"id": identifier, "resultReference": ref or identifier,
                    "lifecycleStage": stage, "asOf": DATE, "staleReasons": list(stale),
                    "assessedDimensions": list(dimensions)}
        legacy = a("lr7c-complete-session")
        current = a("ordinary-session", "REASSESSMENT")
        stale = a("old", "CLASSIFICATION", ("PROPOSITION_DIGEST_CHANGED",))
        records = [legacy, current, stale]
        out = q.lifecycle_coverage(records, DATE, ["correctness"])
        self.assertEqual(out["legacyAssessmentIds"], [legacy["id"]])
        self.assertEqual(out["stages"]["CLASSIFICATION"]["historicalAssessmentIds"], ["old"])
        self.assertFalse(out["stages"]["CLASSIFICATION"]["currentFullyAccounted"])
        self.assertTrue(out["stages"]["REASSESSMENT"]["currentFullyAccounted"])
        self.assertEqual(out, q.lifecycle_coverage(list(reversed(records)), DATE, ["correctness"]))
        self.assertFalse(q.lifecycle_coverage(records, DATE, ["correctness", "atomicity"])
                         ["stages"]["REASSESSMENT"]["currentFullyAccounted"])
        self.assertFalse(q.lifecycle_coverage(records, DATE, ["correctness"], ["conflict"])
                         ["stages"]["REASSESSMENT"]["currentFullyAccounted"])
        ambiguous = q.lifecycle_coverage(records + [a("other", "CLASSIFICATION", ref=current["id"])],
                                         DATE, ["correctness"])
        self.assertEqual(ambiguous["ambiguousResultReferences"], [current["id"]])
        self.assertFalse(ambiguous["stages"]["REASSESSMENT"]["currentFullyAccounted"])

    def test_lifecycle_dimension_coverage_is_result_bound_and_fails_closed(self):
        def entry(ident, ref, dimensions, qualified, stale=()):
            return {"id": ident, "resultReference": ref, "lifecycleStage": "INDEPENDENT_ACCEPTANCE",
                    "asOf": DATE, "staleReasons": list(stale), "assessedDimensions": dimensions,
                    "qualifiedDimensions": qualified}
        records = [entry("one", "first", ["correctness"], ["correctness"]),
                   entry("two", "second", ["atomicity"], ["atomicity"]),
                   entry("old", "first", ["atomicity"], ["atomicity"], ["SOURCE_UNKNOWN"])]
        def coverage(items):
            return q.lifecycle_coverage(items, DATE, ["correctness", "atomicity"])["stages"]["INDEPENDENT_ACCEPTANCE"]
        stage = coverage(records)
        self.assertTrue(stage["currentFullyAccounted"])
        self.assertEqual(stage["currentResultDimensionCoverage"]["first"]["qualifiedDimensions"], ["correctness"])
        self.assertEqual(stage["currentResultDimensionCoverage"]["second"]["qualifiedDimensions"], ["atomicity"])
        records.append(entry("third", "first", ["atomicity"], []))
        self.assertEqual(coverage(records)["currentResultDimensionCoverage"]["first"]["qualifiedDimensions"], ["correctness"])
        records.append(entry("fourth", "first", ["atomicity"], ["atomicity"]))
        self.assertEqual(coverage(records)["currentResultDimensionCoverage"]["first"]["qualifiedDimensions"], ["correctness"])
        self.assertEqual(coverage(records), coverage(list(reversed(records))))
        self.assertEqual(q.qualified_dimensions(self.a), ["correctness", "productRelevance/construction"])
        self.a["dimensions"]["correctness"] = dim("UNVERIFIED", refs=[], missing=["unread source"])
        self.assertEqual(q.qualified_dimensions(self.a), ["productRelevance/construction"])

    def test_history_candidates_preserve_stale_and_scope_differences(self):
        def entry(ident, value, scope, digest=SHA, stale=()):
            a = copy.deepcopy(self.a)
            a["propositionDigest"] = digest
            a["dimensions"]["correctness"] = dim(value)
            a["dimensions"]["correctness"]["reviewedScope"] = scope
            return {"id": ident, "assessment": a, "staleReasons": list(stale)}
        stale = ("TEMPORAL_VERIFICATION_UNKNOWN",)
        entries = [entry("a", "CORRECT", "scope A", stale=stale),
                   entry("b", "INCORRECT", "scope A", stale=stale),
                   entry("c", "CORRECT", "scope B", stale=stale),
                   entry("d", "UNVERIFIED", "scope C", stale=stale),
                   entry("e", "INCORRECT", "scope A", digest=OTHER, stale=stale)]
        def history(ref, disposition, digest=SHA, phase="INITIAL_REVIEW"):
            return {"phase": phase, "reference": ref, "resultSha256": SHA,
                    "completedAt": DATE + "T10:00:00Z",
                    "item": {"inputSha256": digest, "disposition": disposition}}
        histories = [history("r1", "PASS"), history("r2", "REJECT"),
                     history("r3", "PASS", OTHER), history("ignored", "IMPROVE", phase="IMPROVEMENT")]
        out = q.assessment_history_candidates(PID, SHA, entries, histories, DATE)
        self.assertEqual(out["resolution"], "UNVERIFIED")
        self.assertEqual(set(out["signals"]), {"SAME_DIGEST_MIXED_DISPOSITIONS",
                         "CROSS_DIGEST_MIXED_DISPOSITIONS", "SAME_RECORDED_SCOPE_DIFFERENT_VALUES",
                         "DISTINCT_RECORDED_SCOPES"})
        group = next(g for g in out["groups"] if g["matchesCurrentDigest"])
        self.assertFalse(any(a["current"] for a in group["assessments"]))
        self.assertEqual([o["assessmentId"] for o in group["dimensions"][0]["observations"]], ["a","b","c"])
        self.assertEqual(len(group["results"]), 2)
        self.assertEqual(out, q.assessment_history_candidates(PID, SHA, list(reversed(entries)),
                                                              list(reversed(histories)), DATE))
        changed_date = copy.deepcopy(entries[1])
        changed_date["assessment"]["asOf"] = "2026-12-12"
        temporal = q.assessment_history_candidates(PID, SHA, [entries[0], changed_date], [], DATE)
        self.assertIn("DIFFERENT_AS_OF_DATES", temporal["signals"])
        self.assertEqual(temporal["resolution"], "UNVERIFIED")
        self.assertIsNone(q.assessment_history_candidates(PID, SHA, [entries[0], entries[4]], [], DATE))
        self.assertIsNone(q.assessment_history_candidates(PID, SHA, [entries[0], entries[3]], [], DATE))
        cross = q.assessment_history_candidates(PID, SHA, [], [histories[1], histories[2]], DATE)
        self.assertEqual(cross["signals"], ["CROSS_DIGEST_MIXED_DISPOSITIONS"])
        self.assertEqual(self.project()["dimensions"]["correctness"], "UNVERIFIED")

    def test_history_index_is_sharded_and_diagnostic(self):
        candidates = [{"propositionId": str(i), "currentDigest": SHA, "signals": ["SAME_DIGEST_MIXED_DISPOSITIONS"],
                       "resolution": "UNVERIFIED", "groups": [{"propositionDigest": SHA}]}
                      for i in range(205)]
        report = {"assessmentHistoryCandidates": candidates, "baseCommit": SHA,
                  "asOf": DATE, "evidenceValidationPerformed": False, "ledgerProvided": False,
                  "invalidAssessments": [], "invalidResults": []}
        files = q.history_report_files(report)
        index = json.loads(files["assessment-history-index.json"])
        self.assertEqual(index["candidateCount"], 205)
        self.assertEqual([s["count"] for s in index["shards"]], [100, 100, 5])
        self.assertTrue(index["diagnosticOnly"])
        self.assertFalse(index["liveClaimsChecked"])
        self.assertEqual(sum(len(json.loads(files[s["path"]])) for s in index["shards"]), 205)
        self.assertEqual(files, q.history_report_files(report))
        rows = [r for shard in index["shards"] for r in json.loads(files[shard["path"]])]
        self.assertEqual(rows, candidates)
        for shard in index["shards"]:
            self.assertEqual(shard["bytes"], len(files[shard["path"]]))
            self.assertLessEqual(shard["bytes"], 256 * 1024)
        large = copy.deepcopy(candidates[0])
        large["groups"][0]["detail"] = "x" * (300 * 1024)
        report["assessmentHistoryCandidates"] = [large]
        bounded = q.history_report_files(report)
        row = json.loads(bounded["assessment-history-0001.json"])[0]
        self.assertTrue(row["requiresCanonicalRetrieval"])
        self.assertEqual(row["propositionId"], large["propositionId"])
        self.assertEqual(row["resolution"], "UNVERIFIED")

    def test_scope_independent_of_correctness(self):
        self.assertEqual(self.validate(),[])
        p=self.project(self.a)
        self.assertEqual(p["dimensions"]["correctness"],"CORRECT")
        self.assertEqual(p["productRelevance"]["construction"],"IRRELEVANT")
        self.assertEqual(p["productRelevance"]["cleaning"],"UNKNOWN")

    def test_independent_temporal_attestation_contract_does_not_authorize_reuse(self):
        from legalfactory import temporal_attestation as t

        schema = json.loads((ROOT / q.REVIEW / "temporal-attestation.schema.json").read_bytes())
        temporal_ref = REF.replace("example", "temporal")
        review = copy.deepcopy(self.result)
        review["actor"]["sessionId"] = "reviewer-2"
        review["completedAt"] = "2026-12-14T10:00:00Z"
        passage = "p-" + "0" * 24
        review["items"][0]["passages"] = [{"passageId": passage, "outcome": "CONTEXT_ONLY"}]
        review["sourceSnapshot"] = [{"sourceId": "s", "sourceSha256": SHA}]
        self.registry["s"].update({"authority": "LEGISLATION", "status": "VERIFIED"})
        snapshots = {passage: {"id": passage, "source": "s", "sourceSha256": SHA,
                               "versionId": "", "status": "VERIFIED", "authority": "LEGISLATION"}}
        epoch = {"from": "2026-01-01", "until": None, "legalForce": "IN_FORCE",
                 "application": "APPLICABLE", "condition": None, "boundaryKind": "APPLICATION",
                 "rationale": "Synthetic fixture only", "evidence": [{"sourceId": "s", "sourceSha256": SHA,
                 "versionId": "", "passageId": passage, "provision": "synthetic article"}]}
        att = {"schemaVersion": "1.0.0", "assessmentId": q.assessment_id(self.a),
               "assessmentSha256": queue.sha(self.a), "propositionId": PID, "propositionDigest": SHA,
               "digestVersion": "2", "dependencyDigests": {DEP: OTHER},
               "originalResultReference": REF, "originalResultSha256": self.a["resultSha256"],
               "verificationResultReference": temporal_ref, "verificationResultSha256": queue.sha(review),
               "reviewerSession": "reviewer-2", "policyVersion": "2.1.0", "verifiedOn": "2026-12-14",
               "verifiedThrough": "2026-12-14", "dimensionDigests": {"correctness": queue.sha(self.a["dimensions"]["correctness"])},
               "jurisdiction": "BE", "applicabilityScope": "Synthetic fixture",
               "intervalBoundarySemantics": "HALF_OPEN", "epochs": {PID: [epoch], DEP: [copy.deepcopy(epoch)]},
               "continuity": "CONFIRMED", "methodology": "Synthetic only", "rationale": "Synthetic only", "blockers": []}
        indexed = {REF: self.result, temporal_ref: review}

        def check(date="2026-12-14"):
            return t.validate(att, schema, self.a, indexed, self.registry, snapshots, self.policies, self.digests, date)

        self.assertEqual(check(), ["TEMPORAL_ATTESTATION_PUBLICATION_PROTOCOL_REQUIRED"])
        self.assertIn("TEMPORAL_ATTESTATION_EXPIRED", check("2026-12-15"))
        att["sourceDigests"] = t.exact_source_bindings(self.a, review)
        att["policySha256"] = queue.sha(self.policies[att["policyVersion"]])
        self.assertIn("TEMPORAL_DIMENSION_COVERAGE_INCOMPLETE", check())
        att["policySha256"] = OTHER
        self.assertIn("POLICY_CHANGED", check())
        att["policySha256"] = queue.sha(self.policies[att["policyVersion"]])
        att["sourceDigests"]["s"] = OTHER
        with self.assertRaisesRegex(ValueError, "source digest inventory mismatch"):
            check()
        att["sourceDigests"] = t.exact_source_bindings(self.a, review)
        disputed = copy.deepcopy(att)
        disputed["continuity"] = "DISPUTED"
        disputed["blockers"] = ["Synthetic conflict"]
        self.assertTrue(t.contradictory(att, disputed, self.a))
        self.assertTrue(t.contradictory(disputed, att, self.a))
        disputed["applicabilityScope"] = "Different scope"
        self.assertFalse(t.contradictory(att, disputed, self.a))
        del att["sourceDigests"], att["policySha256"]
        snapshots[passage]["versionId"] = "changed"
        self.assertIn("TEMPORAL_EVIDENCE_UNVERIFIED", check())
        snapshots[passage]["versionId"] = ""
        att["dimensionDigests"]["correctness"] = OTHER
        with self.assertRaisesRegex(ValueError, "dimension binding mismatch"):
            check()
        att["dimensionDigests"]["correctness"] = queue.sha(self.a["dimensions"]["correctness"])
        att["verifiedThrough"] = "2026-12-15"
        with self.assertRaisesRegex(ValueError, "verification freshness"):
            check()
        att["verifiedThrough"] = "2026-12-14"
        review["actor"]["sessionId"] = self.a["reviewerSession"]
        att["reviewerSession"] = self.a["reviewerSession"]
        att["verificationResultSha256"] = queue.sha(review)
        with self.assertRaisesRegex(ValueError, "not independent"):
            check()

    def temporal_restoration_fixture(self):
        from legalfactory import temporal_attestation as t, temporal_restoration as tr

        schema = json.loads((ROOT / q.REVIEW / "temporal-attestation.schema.json").read_bytes())
        # The exact-binding schema is supplied by the concurrent PR #833.
        # Exercise its compatible contract even before that PR merges.
        schema["properties"].setdefault("sourceDigests", {"type": "object", "additionalProperties": {"type": "string"}})
        schema["properties"].setdefault("policySha256", {"type": "string"})
        temporal_ref = REF.replace("example", "temporal-restoration")
        review = copy.deepcopy(self.result)
        review["actor"]["sessionId"] = "reviewer-2"
        review["completedAt"] = "2026-12-14T10:00:00Z"
        passage = "p-" + "0" * 24
        review["items"][0]["passages"] = [{"passageId": passage, "outcome": "CONTEXT_ONLY"}]
        review["sourceSnapshot"] = [{"sourceId": "s", "sourceSha256": SHA}]
        self.registry["s"].update({"authority": "LEGISLATION", "status": "VERIFIED"})
        self.raw[DEP]["evidence"] = [{"id": "dep-e1", "sourceId": "s", "sourceSha256": SHA}]
        snapshots = {passage: {"id": passage, "source": "s", "sourceSha256": SHA,
                               "versionId": "", "status": "VERIFIED", "authority": "LEGISLATION"}}
        epoch = {"from": "2026-01-01", "until": None, "legalForce": "IN_FORCE",
                 "application": "APPLICABLE", "condition": None, "boundaryKind": "APPLICATION",
                 "rationale": "Synthetic fixture only", "evidence": [{"sourceId": "s", "sourceSha256": SHA,
                 "versionId": "", "passageId": passage, "provision": "synthetic article"}]}
        att = {"schemaVersion": "1.0.0", "assessmentId": q.assessment_id(self.a),
               "assessmentSha256": queue.sha(self.a), "propositionId": PID, "propositionDigest": SHA,
               "digestVersion": "2", "dependencyDigests": {DEP: OTHER},
               "originalResultReference": REF, "originalResultSha256": self.a["resultSha256"],
               "verificationResultReference": temporal_ref, "verificationResultSha256": queue.sha(review),
               "reviewerSession": "reviewer-2", "policyVersion": "2.1.0", "verifiedOn": "2026-12-14",
               "verifiedThrough": "2026-12-14",
               "dimensionDigests": {k: queue.sha(v) for k, v in tr.dimensions(self.a).items()},
               "jurisdiction": "BE", "applicabilityScope": tr.scope_binding(self.a),
               "intervalBoundarySemantics": "HALF_OPEN", "epochs": {PID: [epoch], DEP: [copy.deepcopy(epoch)]},
               "continuity": "CONFIRMED", "methodology": "Synthetic only", "rationale": "Synthetic only", "blockers": []}
        att["sourceDigests"] = {"s": SHA}
        att["policySha256"] = queue.sha(self.policies["2.1.0"])
        indexed = {REF: self.result, temporal_ref: review}
        records = {p: {"structural": "PASS", "graph": "PASS"} for p in (PID, DEP)}

        def run(attestations, *, as_of="2026-12-14", authenticate=lambda p, a: True, structural=(), boundaries=()):
            sidecars = [(pathlib.Path(t.attestation_id(a) + ".json"), a) for a in attestations]
            report = t.report(sidecars, [], schema, {q.assessment_id(self.a): self.a},
                              indexed, self.registry, snapshots, self.policies, self.digests, as_of)
            temporal = {"status": "REASSESS", "reasons": sorted(tr.REPAIRABLE), "evaluatedAsOf": as_of,
                        "boundaries": list(boundaries), "verifiedIntervalsByProposition": {},
                        "evidenceBoundReuseInterval": None}
            entry = {"id": q.assessment_id(self.a), "assessment": self.a,
                     "staleReasons": sorted(set(tr.REPAIRABLE) | set(structural)), "temporalValidity": temporal}
            counts = tr.restore({PID: [entry]}, report, sidecars, indexed, self.raw, records, as_of, authenticate,
                                policies=self.policies, registry=self.registry)
            return entry, report, counts

        return att, run, records, indexed, snapshots

    def test_temporal_restoration_preserves_original_assessment_and_counts_distinct_ids(self):
        att, run, _, _, _ = self.temporal_restoration_fixture()
        original = copy.deepcopy(self.a)
        other = copy.deepcopy(att)
        other["rationale"] = "Second synthetic publication, same epoch"
        entry, report, counts = run([att, other])
        self.assertEqual(counts, ({q.assessment_id(self.a)}, {PID}))
        self.assertEqual(self.a, original)
        self.assertEqual(entry["assessment"], original)
        self.assertTrue(q.assessment_current(entry, "2026-12-14"))
        self.assertEqual(entry["temporalValidity"]["evidenceBoundReuseInterval"],
                         {"from": "2026-12-14", "until": "2026-12-15"})
        self.assertEqual(len(entry["temporalValidity"]["restoredFromAttestations"]), 2)
        self.assertTrue(all(d["usable"] for d in report["entries"]))
        reverse, _, reverse_counts = run([other, att])
        self.assertEqual(reverse, entry)
        self.assertEqual(reverse_counts, counts)

    def test_temporal_restoration_rejects_missing_proof_partial_scope_and_stale_bindings(self):
        att, run, records, indexed, snapshots = self.temporal_restoration_fixture()

        def refused(attestations, **kw):
            entry, report, counts = run(attestations, **kw)
            self.assertEqual(counts, (set(), set()))
            self.assertFalse(q.assessment_current(entry, entry["temporalValidity"]["evaluatedAsOf"]))
            self.assertFalse(any(d["usable"] for d in report["entries"]))

        refused([att], authenticate=None)
        refused([att], authenticate=lambda p, a: False)
        refused([att], structural=["SOURCE_DIGEST_CHANGED_OR_MISSING"])
        refused([att], as_of="2026-12-15")
        refused([att], as_of="2026-12-13")
        refused([att], boundaries=[{"date": "2026-12-14"}])
        partial = copy.deepcopy(att)
        partial["dimensionDigests"].pop("productRelevance/construction")
        refused([partial])
        legacy = copy.deepcopy(att)
        legacy.pop("policySha256")
        legacy.pop("sourceDigests")
        refused([legacy])
        wrong_policy = copy.deepcopy(att)
        wrong_policy["policySha256"] = OTHER
        refused([wrong_policy])
        wrong_scope = copy.deepcopy(att)
        wrong_scope["applicabilityScope"] = "another scenario"
        refused([wrong_scope])
        missing = copy.deepcopy(att)
        missing["epochs"].pop(DEP)
        refused([missing])
        records[DEP]["graph"] = "FAIL"
        refused([att])
        records[DEP]["graph"] = "PASS"
        snapshots["p-" + "0" * 24]["versionId"] = "changed"
        refused([att])
        snapshots["p-" + "0" * 24]["versionId"] = ""
        indexed[att["verificationResultReference"]]["items"][0]["dependencyDigests"] = {}
        modified = copy.deepcopy(att)
        modified["verificationResultSha256"] = queue.sha(indexed[att["verificationResultReference"]])
        refused([modified])

    def test_temporal_restoration_rejects_crossed_epochs_and_competing_attestations(self):
        att, run, _, _, _ = self.temporal_restoration_fixture()
        changed = copy.deepcopy(att)
        changed["epochs"][DEP][0]["until"] = "2026-12-14"
        later = copy.deepcopy(changed["epochs"][DEP][0])
        later.update({"from": "2026-12-14", "until": None, "boundaryKind": "AMENDMENT"})
        changed["epochs"][DEP].append(later)
        self.assertEqual(run([changed])[2], (set(), set()))
        competing = copy.deepcopy(att)
        competing["epochs"][DEP][0]["application"] = "NOT_APPLICABLE"
        self.assertEqual(run([att, competing])[2], (set(), set()))
        self.assertEqual(run([competing, att])[2], (set(), set()))
        disputed = copy.deepcopy(att)
        disputed["continuity"] = "DISPUTED"
        disputed["blockers"] = ["Synthetic contradiction"]
        self.assertEqual(run([att, disputed])[2], (set(), set()))

    def test_temporal_restoration_requires_accepted_submission_and_successful_publication(self):
        from types import SimpleNamespace
        from legalfactory import remote, temporal_attestation as t

        att, _, _, _, _ = self.temporal_restoration_fixture()
        ident = t.attestation_id(att)
        rid = "fr-00000001-0000-4000-8000-000000000000"
        pubid = "fr-00000002-0000-4000-8000-000000000000"
        path = ROOT / t.DIRECTORY / (ident + ".json")
        rel = path.relative_to(ROOT).as_posix()
        stage = f"submissions/{rid}/temporal/{ident}.json"
        blob = remote.pretty(att)
        data = {stage: blob, f"staged-temporal/{ident}": rid.encode(),
                f"publications/{rid}": pubid.encode()}
        responses = {
            rid: {"operation": "submit.temporal", "status": "OK", "sessionId": att["reviewerSession"],
                  "result": {"attestations": [ident], "reviewerSession": att["reviewerSession"], "fence": 1},
                  "files": [{"path": stage, "sha256": remote.sha256(blob)}]},
            pubid: {"operation": "publish.prepare", "status": "OK",
                    "result": {"changedFiles": [rel], "checks": [{"exitCode": 0}], "steps": []}},
        }
        ex = SimpleNamespace(root=ROOT, store=SimpleNamespace(read=data.get), stored_response=responses.get)
        self.assertTrue(remote.verified_temporal_publication(ex, path, att))
        data.pop(f"publications/{rid}")
        self.assertFalse(remote.verified_temporal_publication(ex, path, att))
        data[f"publications/{rid}"] = pubid.encode()
        responses[pubid]["result"]["checks"][0]["exitCode"] = 1
        self.assertFalse(remote.verified_temporal_publication(ex, path, att))
        responses[pubid]["result"]["checks"][0]["exitCode"] = 0
        data[stage] = b"{}"
        self.assertFalse(remote.verified_temporal_publication(ex, path, att))
        data[stage] = blob
        self.assertFalse(remote.verified_temporal_publication(ex, ROOT / ident, att))
        responses[rid]["sessionId"] = "another-reviewer"
        self.assertFalse(remote.verified_temporal_publication(ex, path, att))

    def test_no_assessment_is_unknown(self):
        p=self.project()
        self.assertEqual(p["dimensions"],q.UNKNOWN)
        self.assertEqual(set(p["productRelevance"].values()),{"UNKNOWN"})
        self.assertNotIn("factoryReady",p)

    def test_simultaneous_findings(self):
        self.result["items"][0]["findings"] += [
            {"id":"f2","code":"EXCEPTIONS","severity":"MAJOR","resolution":"OPEN"},
            {"id":"f3","code":"COVERAGE","severity":"MAJOR","resolution":"OPEN"}]
        self.a["findingSubcodes"] += [{"findingId":"f2","subcode":"MISSING_EXCEPTION"},
                                      {"findingId":"f3","subcode":"MISSING_DEFINITION"}]
        with self.assertRaisesRegex(ValueError,"unresolved material"):
            self.validate()
        self.a["dimensions"]["correctness"]=dim("PARTIALLY_CORRECT")
        self.a["dimensions"]["contextCompleteness"]=dim("PARTIAL")
        self.assertEqual(self.validate(),[])

    def test_missing_context(self):
        self.a["dimensions"]["contextCompleteness"]=dim("COMPLETE",missing=["definition not read"])
        with self.assertRaises(ValueError):
            self.validate()
        self.a["dimensions"]["contextCompleteness"]=dim("UNKNOWN",refs=[],missing=["definition not read"])
        self.assertEqual(self.validate(),[])

    def test_conflict_order_independence(self):
        a=copy.deepcopy(self.a)
        a["dimensions"]["correctness"]=dim("INCORRECT")
        p=self.project(self.a,a)
        self.assertEqual(p["dimensions"]["correctness"],"DISPUTED")
        self.assertEqual(p["dimensions"],self.project(a,self.a)["dimensions"])
        self.assertTrue(p["conflicts"])

    def test_unknown_does_not_override_or_become_complete(self):
        a=copy.deepcopy(self.a)
        a["dimensions"]["correctness"]=dim("UNVERIFIED",refs=[],missing=["source"])
        self.assertEqual(self.project(self.a,a)["dimensions"]["correctness"],"UNVERIFIED")

    def test_stale_dependency(self):
        self.digests[DEP]="c"*64
        reasons=self.validate()
        self.assertIn("DEPENDENCY_DIGEST_CHANGED_OR_MISSING",reasons)
        p=q.project(PID,[{"id":"1","assessment":self.a,"staleReasons":reasons}],self.domains,DATE)
        self.assertEqual(p["dimensions"]["correctness"],"UNVERIFIED")

    def test_unknown_dependency(self):
        del self.digests[DEP]
        self.a["dependencyDigests"][DEP]=None
        self.assertIn("DEPENDENCY_UNKNOWN",self.validate())

    def test_stale_proposition_and_source(self):
        self.digests[PID]="c"*64
        self.registry["s"]["sha256"]="d"*64
        reasons=self.validate()
        self.assertIn("PROPOSITION_DIGEST_CHANGED",reasons)
        self.assertIn("SOURCE_UNKNOWN",reasons)

    def test_invalid_transition_or_field(self):
        self.a["dimensions"]["reviewStatus"]=dim("PASSED")
        with self.assertRaises(ValueError):
            self.validate()
        del self.a["dimensions"]["reviewStatus"]
        self.a["schemaVersion"]="2.0.0"
        with self.assertRaises(ValueError):
            self.validate()

    def test_invalid_subcode(self):
        self.a["findingSubcodes"][0]["subcode"]="INCORRECT_INTERPRETATION"
        with self.assertRaises(ValueError):
            self.validate()

    def test_reviewer_binding(self):
        self.a["reviewerSession"]="another"
        with self.assertRaises(ValueError):
            self.validate()

    def epoch_snapshots(self):
        return {e["passageId"]: {"id": e["passageId"], "source": e["sourceId"],
                                "sourceSha256": e["sourceSha256"], "versionId": e["versionId"],
                                "authority": self.registry[e["sourceId"]].get("authority"),
                                "status": self.registry[e["sourceId"]].get("status")}
                for p in self.raw.values() for e in p.get("evidence", [])
                if e.get("passageId")}

    def temporal_entry(self, as_of):
        temporal = q.temporal_validity(self.a, self.result, self.raw, as_of, self.registry,
                                       snapshot_passages=self.epoch_snapshots())
        return {"id":"1","assessment":self.a,"staleReasons":temporal["reasons"],
                "temporalValidity":temporal}

    def set_known_interval(self):
        self.registry["s"].update(authority="LEGISLATION", status="VERIFIED")
        for p in self.raw.values():
            p["evidence"] = [{"id":"e1","sourceId":"s","sourceSha256":SHA,
                              "passageId":"p-"+"a"*24,"versionId":"v1"}]
            p["legalValidity"] = {
                "verifiedOn":DATE,
                "entryIntoForce":{"status":"KNOWN","value":"2020-01-01","evidenceIds":["e1"]},
                "applicationUntil":{"status":"OPEN_ENDED"},
                "repeal":{"status":"OPEN_ENDED"}}

    def test_legacy_boundary_requires_exact_indexed_evidence(self):
        self.set_known_interval()
        self.raw[DEP]["evidence"][0]["passageId"] = "p-"+"b"*24
        snapshots = self.epoch_snapshots()
        passage = "p-"+"b"*24

        def project(rows, date="2026-12-14"):
            return q.temporal_validity(self.a, self.result, self.raw, date,
                                       self.registry, snapshot_passages=rows)

        self.assertEqual(project(snapshots)["status"], "VALID")
        self.assertEqual(project(snapshots)["temporalBlockersByProposition"], {})
        self.assertEqual(project(snapshots, "2026-12-19")["status"], "VALID")
        for key, wrong in (("id", "p-"+"c"*24), ("source", "other"),
                           ("sourceSha256", OTHER), ("versionId", "v2"),
                           ("authority", "SECONDARY"), ("status", "UNKNOWN")):
            with self.subTest(key=key):
                rows = {**snapshots, passage: {**snapshots[passage], key: wrong}}
                blocked = project(rows)
                self.assertEqual(blocked["status"], "REASSESS")
                self.assertEqual(blocked["temporalBlockersByProposition"], {
                    DEP: {"reasons": ["TEMPORAL_EVIDENCE_UNVERIFIED"],
                          "fields": ["entryIntoForce:indexedEvidence"]}})
        missing = dict(snapshots)
        del missing[passage]
        self.assertEqual(project(missing)["status"], "REASSESS")
        # Historical exact-date semantics remain unchanged.
        self.assertEqual(project(missing, DATE)["status"], "VALID")

    def test_temporal_blockers_identify_missing_dependency_fields(self):
        self.set_known_interval()
        del self.raw[DEP]["legalValidity"]
        projected = self.temporal_entry("2026-12-14")["temporalValidity"]
        self.assertEqual(projected["temporalBlockersByProposition"], {
            DEP: {"reasons": ["TEMPORAL_COVERAGE_UNKNOWN", "TEMPORAL_VERIFICATION_UNKNOWN"],
                  "fields": ["applicationFromOrEntryIntoForce", "applicationUntil", "repeal", "verifiedOn"]}})
        self.assertEqual(projected["reasons"], projected["temporalBlockersByProposition"][DEP]["reasons"])
        self.assertIsNone(projected["evidenceBoundReuseInterval"])
        self.assertEqual(projected, self.temporal_entry("2026-12-14")["temporalValidity"])
        entry = {"temporalValidity": projected}
        counts = q.bound_record_blocker_counts([entry, entry])
        self.assertEqual(counts["temporalBlockedBoundRecords"], 1)
        self.assertEqual(counts["temporalBoundRecordReasonCounts"], {
            "TEMPORAL_COVERAGE_UNKNOWN": 1, "TEMPORAL_VERIFICATION_UNKNOWN": 1})
        self.assertEqual(counts["temporalBoundRecordFieldCounts"]["verifiedOn"], 1)
        self.assertEqual(counts, q.bound_record_blocker_counts(iter([entry])))

    def test_mixed_legacy_boundary_cannot_extend_explicit_epoch(self):
        self.set_epochs(PID, self.epoch("2026-01-01", None))
        self.set_epochs(DEP, self.epoch("2026-01-01", None))
        self.raw[DEP]["evidence"].append({"id": "boundary", "sourceId": "s",
                                         "sourceSha256": SHA, "passageId": "p-"+"b"*24,
                                         "versionId": "v1"})
        self.raw[DEP]["legalValidity"]["applicationUntil"] = {
            "status": "KNOWN", "value": "2026-12-20", "evidenceIds": ["boundary"]}
        snapshots = self.epoch_snapshots()
        def project(rows, date):
            return q.temporal_validity(self.a, self.result, self.raw, date, self.registry,
                                       snapshot_passages=rows)
        before = project(snapshots, "2026-12-19")
        self.assertEqual(before["evidenceBoundReuseInterval"], {"from": DATE, "until": "2026-12-20"})
        after = project(snapshots, "2026-12-20")
        self.assertIn("LEGAL_TRANSITION_CROSSED", after["reasons"])
        self.assertIn(DEP, after["temporalBlockersByProposition"])
        self.assertIsNone(after["evidenceBoundReuseInterval"])
        del snapshots["p-"+"b"*24]
        unbound = project(snapshots, "2026-12-19")
        self.assertIn("TEMPORAL_EVIDENCE_UNVERIFIED", unbound["reasons"])
        self.assertIsNone(unbound["evidenceBoundReuseInterval"])

    def test_old_legacy_report_without_temporal_projection_not_reused(self):
        self.a["asOf"]="2026-12-12"
        self.assertEqual(self.project(self.a)["dimensions"]["correctness"],"UNVERIFIED")

    def test_cross_date_stable_explicit_interval(self):
        self.set_known_interval()
        before = copy.deepcopy(self.a)
        entry = self.temporal_entry("2026-12-14")
        self.assertEqual(entry["staleReasons"], [])
        self.assertEqual(q.project(PID,[entry],self.domains,"2026-12-14")["dimensions"]["correctness"],"CORRECT")
        self.assertEqual(entry["temporalValidity"]["reviewCompletedOn"], DATE)
        self.assertIsNone(entry["temporalValidity"]["sourceVerificationDate"])
        self.assertEqual(self.a,before)

    def test_cross_date_unknown_remains_restricted(self):
        entry = self.temporal_entry("2026-12-14")
        self.assertIn("TEMPORAL_COVERAGE_UNKNOWN",entry["staleReasons"])
        self.assertFalse(q.assessment_current(entry,"2026-12-14"))

    def test_known_boundary_at_projection_date_invalidates(self):
        for key in q.TEMPORAL_KEYS:
            with self.subTest(key=key):
                self.set_known_interval()
                self.raw[DEP]["legalValidity"][key] = {
                    "status":"KNOWN","value":"2026-12-15","evidenceIds":["e1"]}
                self.assertTrue(q.assessment_current(self.temporal_entry("2026-12-14"),"2026-12-14"))
                self.assertIn("LEGAL_TRANSITION_CROSSED",self.temporal_entry("2026-12-15")["staleReasons"])

    def test_transitional_clause_and_unknown_verification(self):
        self.set_known_interval()
        self.raw[PID]["legalValidity"]["transitional"] = [{"text":"Synthetic transition","evidenceIds":["e1"]}]
        self.raw[DEP]["legalValidity"]["verifiedOn"] = "2026-12-14"
        reasons = self.temporal_entry("2026-12-15")["staleReasons"]
        self.assertIn("TRANSITIONAL_PROVISIONS_REQUIRE_REASSESSMENT", reasons)
        self.assertIn("TEMPORAL_VERIFICATION_UNKNOWN", reasons)

    def test_historical_projection_cannot_use_future_review(self):
        self.a["asOf"] = "2026-12-12"
        self.assertIn("REVIEW_AFTER_PROJECTION_DATE",self.temporal_entry("2026-12-12")["staleReasons"])

    def set_epochs(self, pid, *epochs):
        self.registry["s"].update(authority="LEGISLATION", status="VERIFIED")
        self.raw[pid]["evidence"] = [{"id":"e1","sourceId":"s","sourceSha256":SHA,
                                      "passageId":"p-"+"a"*24,"versionId":"v1"}]
        self.raw[pid]["legalValidity"] = {"verifiedOn":DATE, "intervals":list(epochs)}

    def epoch(self, start, end, kind="COMMENCEMENT", force="IN_FORCE", application="APPLICABLE", **extra):
        return {"from":start, "until":end, "boundaryKind":kind, "legalForce":force,
                "application":application, "evidenceIds":["e1"], **extra}

    def test_partial_commencement_and_amendment_are_selective(self):
        self.set_known_interval()
        self.set_epochs(PID, self.epoch("2026-01-01","2026-12-15"),
                        self.epoch("2026-12-15",None,"AMENDMENT"))
        self.set_epochs(DEP, self.epoch("2026-01-01","2027-01-01"),
                        self.epoch("2027-01-01",None,"PARTIAL_COMMENCEMENT"))
        entry = self.temporal_entry("2026-12-14")
        self.assertTrue(q.assessment_current(entry,"2026-12-14"))
        self.assertEqual(entry["temporalValidity"]["verifiedIntervalsByProposition"][PID]["sourceEvidence"][0]["sourceId"],"s")
        self.assertIn("LEGAL_TRANSITION_CROSSED",self.temporal_entry("2026-12-15")["staleReasons"])
        self.a["asOf"] = "2026-12-15"
        self.result["completedAt"] = "2026-12-15T10:00:00Z"
        self.assertTrue(q.assessment_current(self.temporal_entry("2026-12-16"),"2026-12-16"))
        self.assertIn("LEGAL_TRANSITION_CROSSED",self.temporal_entry("2027-01-01")["staleReasons"])

    def test_suspension_resume_and_transition_gap(self):
        self.set_known_interval()
        self.set_epochs(PID, self.epoch("2026-01-01","2026-12-15"),
                        self.epoch("2026-12-15","2026-12-20","SUSPENSION","SUSPENDED","NOT_APPLICABLE"),
                        self.epoch("2026-12-20","2027-01-01","RESUMPTION"))
        self.assertIn("TEMPORAL_COVERAGE_UNKNOWN",self.temporal_entry("2026-12-16")["staleReasons"])
        self.assertIn("LEGAL_TRANSITION_CROSSED",self.temporal_entry("2026-12-21")["staleReasons"])
        self.assertIn("TEMPORAL_COVERAGE_UNKNOWN",self.temporal_entry("2027-01-02")["staleReasons"])

    def test_unresolved_conditional_commencement_and_conflicting_evidence(self):
        self.set_known_interval()
        self.set_epochs(PID,self.epoch("2026-01-01",None,"CONDITIONAL_COMMENCEMENT","UNKNOWN","UNKNOWN",
                                      condition="Implementing order not verified"))
        self.assertIn("TEMPORAL_COVERAGE_UNKNOWN",self.temporal_entry("2026-12-14")["staleReasons"])
        self.set_epochs(PID,self.epoch("2026-01-01",None),
                        self.epoch("2026-12-14",None,"REPEAL","REPEALED","NOT_APPLICABLE"))
        self.assertTrue(q.assessment_current(self.temporal_entry(DATE),DATE))
        self.assertIn("TEMPORAL_SOURCE_CONFLICT",self.temporal_entry("2026-12-14")["staleReasons"])

    def test_structured_interval_requires_primary_source_and_digest(self):
        self.set_known_interval()
        self.set_epochs(PID,self.epoch("2026-01-01",None))
        self.registry["s"]["authority"] = "SECONDARY"
        self.assertIn("TEMPORAL_EVIDENCE_UNVERIFIED",self.temporal_entry("2026-12-14")["staleReasons"])
        self.registry["s"].update(authority="LEGISLATION",sha256=OTHER)
        self.assertIn("TEMPORAL_EVIDENCE_UNVERIFIED",self.temporal_entry("2026-12-14")["staleReasons"])

    def test_unversioned_epoch_requires_exact_indexed_archive_snapshot(self):
        self.set_known_interval()
        self.set_epochs(PID, self.epoch("2026-01-01", "2026-12-17"))
        evidence = self.raw[PID]["evidence"][0]
        evidence["versionId"] = ""
        self.raw[DEP]["evidence"][0]["versionId"] = ""
        row = {"id": evidence["passageId"], "source": "s", "sourceSha256": SHA,
               "authority": "LEGISLATION", "status": "VERIFIED", "versionId": ""}
        snapshot = {row["id"]: row}
        before = copy.deepcopy(self.raw)
        def project(rows):
            return q.temporal_validity(self.a, self.result, self.raw, "2026-12-14",
                                       self.registry, snapshot_passages=rows)
        valid = project(snapshot)
        self.assertEqual(valid["status"], "VALID")
        self.assertEqual(valid["verifiedIntervalsByProposition"][PID]["sourceEvidence"][0]["bindingKind"],
                         "INDEXED_ARCHIVE_SNAPSHOT")
        self.assertEqual(self.raw, before)
        self.assertIn("TEMPORAL_EVIDENCE_UNVERIFIED", project({})["reasons"])
        for key, wrong in (("id", "p-"+"b"*24), ("source", "other"), ("sourceSha256", OTHER),
                           ("versionId", "v2"), ("authority", "SECONDARY"), ("status", "UNKNOWN")):
            with self.subTest(key=key):
                self.assertIn("TEMPORAL_EVIDENCE_UNVERIFIED",
                              project({row["id"]: {**row, key: wrong}})["reasons"])
        beyond = q.temporal_validity(self.a, self.result, self.raw, "2026-12-17",
                                    self.registry, snapshot_passages=snapshot)
        self.assertIn("TEMPORAL_COVERAGE_UNKNOWN", beyond["reasons"])
        del self.raw[PID]["legalValidity"]
        self.assertIn("TEMPORAL_COVERAGE_UNKNOWN", project(snapshot)["reasons"])

    def test_versioned_epoch_requires_exact_indexed_passage(self):
        self.set_known_interval()
        self.set_epochs(PID, self.epoch("2026-01-01", "2027-01-01"))
        snapshots = self.epoch_snapshots()
        passage = next(iter(snapshots))
        row = snapshots[passage]
        def project(rows):
            return q.temporal_validity(self.a, self.result, self.raw, "2026-12-14",
                                       self.registry, snapshot_passages=rows)

        valid = project(snapshots)
        self.assertEqual(valid["status"], "VALID")
        self.assertEqual(valid["verifiedIntervalsByProposition"][PID]["sourceEvidence"][0]["bindingKind"],
                         "INDEXED_PUBLISHER_VERSION")
        self.assertIn("TEMPORAL_EVIDENCE_UNVERIFIED", project({})["reasons"])
        for key, wrong in (("id", "p-"+"b"*24), ("source", "other"), ("sourceSha256", OTHER),
                           ("versionId", "v2"), ("authority", "SECONDARY"), ("status", "UNKNOWN")):
            with self.subTest(key=key):
                self.assertIn("TEMPORAL_EVIDENCE_UNVERIFIED",
                              project({passage: {**row, key: wrong}})["reasons"])

    def test_persistent_window_intersects_dependency_epochs_and_boundaries(self):
        self.set_epochs(PID, self.epoch("2026-01-01", "2027-01-01"))
        self.set_epochs(DEP, self.epoch("2026-01-01", "2026-12-20"),
                        self.epoch("2026-12-20", None, "AMENDMENT"))
        before = copy.deepcopy(self.a)
        expected = {"from": DATE, "until": "2026-12-20"}
        for date in (DATE, "2026-12-14", "2026-12-19"):
            with self.subTest(date=date):
                entry = self.temporal_entry(date)
                self.assertTrue(q.assessment_current(entry, date))
                self.assertEqual(entry["temporalValidity"]["evidenceBoundReuseInterval"], expected)
        expired = self.temporal_entry("2026-12-20")
        self.assertFalse(q.assessment_current(expired, "2026-12-20"))
        self.assertIsNone(expired["temporalValidity"]["evidenceBoundReuseInterval"])
        self.assertIn("LEGAL_TRANSITION_CROSSED", expired["staleReasons"])
        self.assertEqual(self.a, before)

    def test_window_ends_at_future_overlap_or_legacy_boundary(self):
        self.set_epochs(PID, self.epoch("2026-01-01", None),
                        self.epoch("2026-12-17", None, "REPEAL", "REPEALED", "NOT_APPLICABLE"))
        self.set_epochs(DEP, self.epoch("2026-01-01", None))
        lv = self.raw[DEP]["legalValidity"]
        lv["applicationUntil"] = {"status": "KNOWN", "value": "2026-12-16", "evidenceIds": ["e1"]}
        entry = self.temporal_entry("2026-12-14")
        self.assertEqual(entry["temporalValidity"]["evidenceBoundReuseInterval"],
                         {"from": DATE, "until": "2026-12-16"})
        del lv["applicationUntil"]
        entry = self.temporal_entry("2026-12-14")
        self.assertEqual(entry["temporalValidity"]["evidenceBoundReuseInterval"],
                         {"from": DATE, "until": "2026-12-17"})
        self.assertIn("TEMPORAL_SOURCE_CONFLICT", self.temporal_entry("2026-12-17")["staleReasons"])
        lv["repeal"] = {"status": "KNOWN", "value": "2027-01-01", "evidenceIds": ["missing"]}
        self.assertIn("TEMPORAL_EVIDENCE_UNVERIFIED", self.temporal_entry("2026-12-14")["staleReasons"])

    def test_legacy_or_unresolved_transition_does_not_advertise_window(self):
        self.set_known_interval()
        self.set_epochs(PID, self.epoch("2026-01-01", None))
        entry = self.temporal_entry("2026-12-14")
        self.assertTrue(q.assessment_current(entry, "2026-12-14"))
        self.assertIsNone(entry["temporalValidity"]["evidenceBoundReuseInterval"])
        self.set_epochs(DEP, self.epoch("2026-01-01", None))
        self.raw[DEP]["legalValidity"]["transitional"] = [
            {"text": "Synthetic unresolved transition", "evidenceIds": ["e1"]}]
        entry = self.temporal_entry("2026-12-14")
        self.assertIn("TRANSITIONAL_PROVISIONS_REQUIRE_REASSESSMENT", entry["staleReasons"])
        self.assertIsNone(entry["temporalValidity"]["evidenceBoundReuseInterval"])

    def test_temporal_recovery_distinguishes_drift_and_preserves_history(self):
        from legalfactory import temporal_attestation as t

        def assessment(ident, reasons=(), **kwargs):
            return {"id": ident, "asOf": DATE, "propositionDigest": SHA,
                    "sourceDigests": {"s": SHA}, "dependencyDigests": {DEP: OTHER},
                    "resultReference": REF, "staleReasons": list(reasons),
                    "temporalValidity": {"evaluatedAsOf": "2026-12-14",
                                         "status": "REASSESS" if reasons else "VALID",
                                         "reasons": list(reasons)},
                    **kwargs}

        reason = "TEMPORAL_COVERAGE_UNKNOWN"
        a = assessment("qa-a", [reason])
        b = assessment("qa-b", ["TEMPORAL_VERIFICATION_UNKNOWN"])
        mixed = assessment("qa-c", [reason, "SOURCE_DIGEST_CHANGED_OR_MISSING"])
        changed = assessment("qa-d", [reason])
        changed["propositionDigest"] = OTHER
        missing = assessment("qa-e", [reason])
        missing["dependencyDigests"] = {DEP: None}
        current = assessment("qa-f")
        current["temporalValidity"]["evidenceBoundReuseInterval"] = {"from": DATE, "until": None}
        future = assessment("qa-g", [reason, "REVIEW_AFTER_PROJECTION_DATE"])
        old = assessment("qa-h", [reason])
        old["temporalValidity"]["evaluatedAsOf"] = DATE
        rows = [{"propositionId": PID, "propositionDigest": SHA, "priority": "P0",
                 "assessments": [a, b, mixed, changed, missing, current, future, old]}]
        before = copy.deepcopy(rows)
        report = t.recovery_backlog(rows, "2026-12-14")
        self.assertEqual(report["counts"], {
            "persistentAssessments": 1, "persistentPropositions": 1,
            "openEndedPersistentAssessments": 1, "temporalOnlyAssessments": 2,
            "temporalOnlyPropositions": 1, "mixedBlockerAssessments": 3,
            "otherStaleAssessments": 1, "missingProjectionAssessments": 1})
        self.assertEqual(report["propositionsByPriority"]["P0"], 1)
        self.assertEqual([x["assessmentId"] for x in report["candidates"][0]["assessments"]],
                         ["qa-a", "qa-b"])
        self.assertEqual(report["sourceGroups"], [{"sourceId": "s", "propositionIds": [PID]}])
        self.assertFalse(report["semanticApproval"])
        self.assertEqual(report["claimEligibility"], "NOT_EVALUATED")
        self.assertEqual(rows, before)
        self.assertEqual(t.recovery_backlog([{**rows[0], "assessments": list(reversed(rows[0]["assessments"]))}],
                                           "2026-12-14"), report)

    def test_temporal_recovery_priority_and_overlapping_source_groups(self):
        from legalfactory import temporal_attestation as t
        def row(pid, priority, sources):
            return {"propositionId": pid, "propositionDigest": SHA, "priority": priority,
                    "assessments": [{"id": "qa-" + pid, "asOf": DATE, "propositionDigest": SHA,
                                     "resultReference": REF, "sourceDigests": sources,
                                     "staleReasons": ["TEMPORAL_VERIFICATION_UNKNOWN"],
                                     "temporalValidity": {"evaluatedAsOf": "2026-12-14", "status": "REASSESS",
                                                          "reasons": ["TEMPORAL_VERIFICATION_UNKNOWN"]}}]}
        rows = [row(PID, "P3", {"s": SHA}), row(DEP, "P1", {"s": SHA, "t": OTHER})]
        report = t.recovery_backlog(rows, "2026-12-14")
        self.assertEqual([x["propositionId"] for x in report["candidates"]], [DEP, PID])
        self.assertEqual(report["counts"]["temporalOnlyPropositions"], 2)
        self.assertEqual(report["sourceGroups"], [
            {"sourceId": "s", "propositionIds": sorted([DEP, PID])},
            {"sourceId": "t", "propositionIds": [DEP]}])

    def test_epoch_rejects_application_without_force(self):
        self.set_known_interval()
        for force in ("FUTURE", "REPEALED", "EXPIRED", "ANNULLED", "SUSPENDED", "UNKNOWN"):
            self.set_epochs(PID, self.epoch("2026-01-01", None, force=force, application="APPLICABLE"))
            self.assertIn("TEMPORAL_SOURCE_CONFLICT", self.temporal_entry("2026-12-14")["staleReasons"])

    def test_explicit_transition_period_and_expiry(self):
        self.set_known_interval()
        self.set_epochs(PID,self.epoch("2026-01-01","2026-12-15","TRANSITION_START"),
                        self.epoch("2026-12-15","2027-01-01","TRANSITION_END"),
                        self.epoch("2027-01-01",None,"EXPIRATION","EXPIRED","NOT_APPLICABLE"))
        self.assertTrue(q.assessment_current(self.temporal_entry("2026-12-14"),"2026-12-14"))
        self.assertIn("LEGAL_TRANSITION_CROSSED",self.temporal_entry("2026-12-15")["staleReasons"])

    def test_legacy_digest_unchanged(self):
        p={"id":"test","schemaVersion":"1.1.0","title":"test","evidence":[]}
        d=queue.review_module().proposition_digest(p)
        self.assertEqual(d,queue.review_module().proposition_digest({**p,"schemaVersion":"1.2.0","review":{"decision":"REJECTED"}}))
        self.assertEqual(q.UNKNOWN["correctness"],"UNVERIFIED")
        self.assertEqual(set(q.DIMENSIONS),set(inventory.DIMENSIONS))

    def test_review_status_not_promoted(self):
        r={"formalStatus":"REJECTED","sourceDrift":[],"stale":False,"lifecycle":"ACTIVE",
           "factoryReady":True,"structural":"PASS","graph":"PASS"}
        self.assertEqual(q.review_status(r,[]),"FAILED")
        r.update(formalStatus="PROPOSED",factoryReady=False,structural="NOT_VALIDATED")
        self.assertEqual(q.review_status(r,[]),"PENDING")

    def test_result_dependency_binding_cannot_be_retrofitted(self):
        self.result["items"][0]["dependencyDigests"] = {}
        self.assertIn("REVIEW_DEPENDENCY_BINDING_MISSING_OR_CHANGED", self.validate())
        self.result["items"][0]["dependencyDigests"] = {DEP:"c"*64}
        self.assertIn("REVIEW_DEPENDENCY_BINDING_MISSING_OR_CHANGED", self.validate())

    def test_partly_outdated_review_is_checked_only_for_its_current_items(self):
        def row(pid, digest, disposition="PASS", **bound):
            return {"propositionId": pid, "inputSha256": digest, "disposition": disposition, "findings": [],
                    "passages": [], "dependencyDigests": bound.get("bound", {})}

        def codes(items, partial=True, **fields):
            result = {"protocolVersion": "1.1.0", "phase": "FINAL_REVIEW", "items": items, **fields}
            raw = {"a": {"relationships": []}, "b": {"relationships": []}, "c": {}}
            return [(b["code"], b["propositionId"]) for b in q.declared_result_blockers(
                result, raw, {"a": "1", "b": "2", "c": "3"}, {}, {}, partial=partial)]

        stale, fresh = row("a", "1", bound={"c": "old"}), row("b", "2")
        code = "REVIEW_DEPENDENCY_BINDING_MISSING_OR_CHANGED"
        self.assertEqual(codes([stale, fresh]), [])
        self.assertEqual(codes([stale, fresh], partial=False), [(code, "a")])
        self.assertEqual(codes([stale, fresh], reviewPurpose="ADVERSARIAL"), [(code, "a")])
        self.assertEqual(codes([stale, row("b", "old")]), [(code, "a")])  # nothing current is left
        # An objection to an unchanged record still counts, so a changed dependency must not hide it.
        self.assertEqual(codes([row("a", "1", "CORRECT", bound={"c": "old"})]), [])

    def test_passage_requires_bound_historical_source(self):
        passage = "p-" + "c"*24
        self.result["items"][0]["passages"] = [{"passageId":passage,"outcome":"CONTEXT_ONLY"}]
        self.a["dimensions"]["correctness"]["evidenceRefs"] = [passage]
        self.a["resultSha256"] = queue.sha(self.result)
        self.registry["new"] = {"sha256":OTHER}
        self.a["sourceDigests"]["new"] = OTHER
        args = (self.a,self.schema,self.domains,self.raw,self.digests,self.registry,
                {REF:self.result},self.policies,{passage:"new"})
        self.assertIn("SOURCE_UNKNOWN",q.validate_assessment(*args,writers=set()))
        self.result["sourceSnapshot"] = [{"sourceId":"new","sourceSha256":OTHER}]
        self.a["resultSha256"] = queue.sha(self.result)
        self.assertEqual(q.validate_assessment(*args,writers=set()),[])

    def test_separate_scenario_scopes(self):
        a=copy.deepcopy(self.a)
        self.a["dimensions"]["applicability"] = {**dim("VERIFIED"),"scenario":{"actor":"contractor","jurisdiction":"BE","facts":["synthetic"]}}
        a["dimensions"]["applicability"] = {**dim("NOT_APPLICABLE"),"scenario":{"actor":"authority","jurisdiction":"BE","facts":["synthetic"]}}
        self.assertEqual(self.validate(),[])
        p=self.project(self.a,a)
        self.assertEqual(p["dimensions"]["applicability"],"UNKNOWN")
        self.assertEqual(p["conflicts"][0]["reason"],"DISTINCT_SCOPES")
        self.a["dimensions"]["applicability"]["scenario"]["jurisdiction"]="FR"
        with self.assertRaises(ValueError):
            self.validate()

    def test_known_legal_force_dates_and_unresolved_references(self):
        self.raw[PID]["legalValidity"] = {"entryIntoForce":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e1"]}}
        self.a["dimensions"]["legalForce"] = dim("IN_FORCE")
        with self.assertRaisesRegex(ValueError,"legalValidity"):
            self.validate()
        self.a["dimensions"]["legalForce"] = dim("FUTURE")
        self.assertEqual(self.validate(),[])
        self.raw[PID]["unresolvedReferences"] = [{"citation":"unread exception"}]
        with self.assertRaisesRegex(ValueError,"unresolved references"):
            self.validate()

    def test_self_review_rejected(self):
        self.a["resultSha256"] = queue.sha(self.result)
        with self.assertRaisesRegex(ValueError,"self-review"):
            q.validate_assessment(self.a,self.schema,self.domains,self.raw,self.digests,self.registry,
                                  {REF:self.result},self.policies,{},writers={"reviewer-1"})

    def test_end_to_end_real_result_and_content_addressed_record(self):
        with tempfile.TemporaryDirectory() as temp:
            root=pathlib.Path(temp)
            for path in (q.SCHEMA,q.REGISTRY):
                (root/path).parent.mkdir(parents=True,exist_ok=True)
                shutil.copyfile(ROOT/path,root/path)
            shutil.copytree(ROOT/q.REVIEW/"policy",root/q.REVIEW/"policy")
            for path in (queue.PROP_DIR,queue.RESULTS,q.ASSESSMENTS):
                (root/path).mkdir(parents=True,exist_ok=True)
            self.raw[PID]["review"]={"decision":"REJECTED"}
            for pid,p in self.raw.items():
                (root/queue.PROP_DIR/(pid+".json")).write_text(json.dumps(p))
            src=root/queue.SOURCES
            src.parent.mkdir(parents=True,exist_ok=True)
            src.write_text(json.dumps({"id":"s","sha256":SHA,"authority":"LEGISLATION"})+"\n")
            ds={pid:queue.review_module().proposition_digest(p) for pid,p in self.raw.items()}
            self.result.update(schemaVersion="1.1.0",packageId="lp-"+"d"*24,baseCommit="e"*40,
                               startedAt="2026-12-13T09:00:00Z",assigned=[PID],blocked=[],checks=[])
            item=self.result["items"][0]
            item.update(inputSha256=ds[PID],digestVersion="2",dependencyDigests={DEP:ds[DEP]})
            item["findings"][0].update(path="/title",explanation="Synthetic scope-only finding")
            valid=protocol.validate_result(self.result)
            name=results.RESULT_NAME.format(package=valid["packageId"],phase=valid["phase"],session=valid["actor"]["sessionId"])
            (root/queue.RESULTS/name).write_text(json.dumps(valid))
            self.a.update(propositionDigest=ds[PID],dependencyDigests={DEP:ds[DEP]},
                          resultReference=queue.RESULTS+"/"+name,resultSha256=queue.sha(valid))
            path=root/q.ASSESSMENTS/(q.assessment_id(self.a)+".json")
            path.write_text(json.dumps(self.a))
            before={p:p.read_bytes() for p in root.rglob("*.json")}
            report=q.build(root,DATE)
            self.assertEqual(report["summary"]["validAssessments"],1,report["invalidAssessments"])
            self.assertEqual(report["summary"]["currentOpenMaterialFindings"],1)
            row=next(r for r in report["records"] if r["propositionId"]==PID)
            self.assertEqual(row["dimensions"]["correctness"],"CORRECT")
            self.assertEqual(row["formalStatus"],"REJECTED")
            self.assertEqual(row["reviewStatus"],"FAILED")
            self.assertIsNone(row["existingFactoryReady"])
            self.assertEqual(inventory.stable(report),inventory.stable(q.build(root,DATE)))
            cache = q.AssessmentValidationCache()
            cold = q.build(root, DATE, assessment_cache=cache)
            warm = q.build(root, DATE, assessment_cache=cache)
            self.assertEqual(cold["summary"]["assessmentValidationExecuted"], 1)
            self.assertEqual(cold["summary"]["assessmentValidationKeyAttempts"], 1)
            self.assertEqual(warm["summary"]["assessmentValidationKeyAttempts"], 1)
            self.assertEqual(warm["summary"]["assessmentValidationReused"], 1)
            self.assertEqual(warm["summary"]["assessmentValidationExecuted"], 0)
            for name in ("assessmentValidationExecuted", "assessmentValidationReused",
                         "assessmentValidationKeyAttempts", "assessmentValidationKeySkipped"):
                cold["summary"].pop(name)
                warm["summary"].pop(name)
            self.assertEqual(cold, warm)
            future = q.build(root, "2026-12-14", assessment_cache=cache)
            self.assertEqual(future["summary"]["assessmentValidationReused"], 0)
            self.assertEqual(future["summary"]["assessmentValidationExecuted"], 1)
            self.assertEqual(future["summary"]["currentlyValidAssessments"], 0)
            self.assertEqual(cache.passes, {})  # a failed temporal gate removes the receipt
            from unittest import mock
            with mock.patch.object(q.AssessmentValidationInputs, "key",
                                   side_effect=AssertionError("cold stale record must not compute receipt key")):
                stale = q.build(root, "2026-12-14", assessment_cache=cache)
                self.assertEqual(stale["summary"]["assessmentValidationExecuted"], 1)
                self.assertEqual(stale["summary"]["assessmentValidationKeyAttempts"], 0)
                self.assertEqual(stale["summary"]["assessmentValidationKeySkipped"], 1)
                self.assertEqual(stale["summary"]["currentlyValidAssessments"], 0)
            q.build(root, DATE, assessment_cache=cache)  # prime again before changing a dependency
            self.assertEqual(before,{p:p.read_bytes() for p in root.rglob("*.json")})
            self.raw[DEP]["title"]="changed"
            (root/queue.PROP_DIR/(DEP+".json")).write_text(json.dumps(self.raw[DEP]))
            changed=q.build(root,DATE,assessment_cache=cache)
            self.assertEqual(changed["summary"]["assessmentValidationReused"],0)
            self.assertEqual(changed["summary"]["staleAssessments"],1)
            self.assertEqual(cache.passes, {})
            with mock.patch.object(q.AssessmentValidationInputs, "key",
                                   side_effect=AssertionError("cold structurally stale record must not compute receipt key")):
                stale = q.build(root, DATE, assessment_cache=cache)
                self.assertEqual(stale["summary"]["assessmentValidationKeySkipped"], 1)
                self.assertEqual(stale["summary"]["assessmentValidationKeyAttempts"], 0)
                self.assertEqual(stale["summary"]["staleAssessments"], 1)
            row=next(r for r in changed["records"] if r["propositionId"]==PID)
            self.assertEqual(row["dimensions"]["correctness"],"UNVERIFIED")
            path.rename(path.with_name("bad.json"))
            self.assertEqual(q.build(root,DATE)["summary"]["invalidAssessments"],1)

    def test_incremental_assessment_inputs_bind_all_validation_dependencies(self):
        def key(writers=()):
            incoming = q.dependency_incoming(self.raw)
            inputs = q.AssessmentValidationInputs(self.schema, self.domains, self.raw, self.digests,
                                                  self.registry, {REF:self.result}, self.policies, {},
                                                  incoming)
            return inputs.key(self.a, writers)

        baseline = key()
        self.assertIsNotNone(baseline)
        self.assertNotEqual(baseline, key(("reviewer-1",)))
        for target, name, value in (
                (self.raw[PID], "review", {"decision":"REJECTED"}),
                (self.raw[DEP], "title", "changed"),
                (self.registry["s"], "sha256", OTHER),
                (self.policies["2.1.0"], "qualifyingFamilies", ["Opus"]),
                (self.result, "completedAt", "2026-12-14T10:00:00Z"),
                (self.a, "asOf", "2026-12-12")):
            old = target.get(name)
            target[name] = value
            self.assertNotEqual(baseline, key(), name)
            if old is None:
                del target[name]
            else:
                target[name] = old
            self.assertEqual(baseline, key())
        self.raw[DEP]["relationships"] = [{"type":"DEPENDS_ON","target":"lk-00000003-0000-4000-8000-000000000000"}]
        self.assertIsNone(key())  # newly reachable, missing dependency
        self.assertIsNone(key(None))  # unknown writer membership cannot authorize reuse

    def test_incremental_source_and_passage_invalidation_is_selective(self):
        passage = "p-" + "0" * 24
        self.result["items"][0]["passages"] = [{"passageId": passage, "outcome": "CONTEXT_ONLY"}]
        passages = {passage: "s"}

        def key():
            return q.AssessmentValidationInputs(
                self.schema, self.domains, self.raw, self.digests, self.registry,
                {REF: self.result}, self.policies, passages, q.dependency_incoming(self.raw)
            ).key(self.a, set())

        baseline = key()
        self.assertIsNotNone(baseline)
        self.registry["unrelated"] = {"sha256": OTHER}
        passages["p-" + "1" * 24] = "unrelated"
        self.assertEqual(key(), baseline)
        self.registry["s"]["status"] = "CHANGED"
        self.assertNotEqual(key(), baseline)
        del self.registry["s"]["status"]
        self.assertEqual(key(), baseline)
        passages[passage] = "unrelated"
        self.assertNotEqual(key(), baseline)
        del passages[passage]
        self.assertNotEqual(key(), baseline)
        passages[passage] = "s"
        self.assertEqual(key(), baseline)
        self.raw[DEP]["evidence"] = [{"id": "e1", "sourceId": "unrelated", "sourceSha256": OTHER}]
        dependent = key()
        self.assertNotEqual(dependent, baseline)
        self.registry["unrelated"]["sha256"] = SHA
        self.assertNotEqual(key(), dependent)

    def test_schema_enums_match_runtime(self):
        for k, values in q.DIMENSIONS.items():
            self.assertEqual(values,self.schema["properties"]["dimensions"]["properties"][k]["properties"]["value"]["enum"])
        self.assertEqual(set(q.SUBCODES),set(self.schema["properties"]["findingSubcodes"]["items"]["properties"]["subcode"]["enum"]))


if __name__ == "__main__":
    unittest.main()
