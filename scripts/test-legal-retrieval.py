#!/usr/bin/env python3
"""LR7-E/F retrieval modes, filters, navigation and the read-only remote operations. Synthetic data only."""
import copy
import json
import pathlib
import sys
import tempfile
import types
import unittest
from unittest import mock

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from legalfactory import quality, remote, retrieval  # noqa: E402

AS_OF = "2026-12-14"
A = "lk-00000001-0000-4000-8000-000000000000"
B = "lk-00000002-0000-4000-8000-000000000000"
C = "lk-00000003-0000-4000-8000-000000000000"


def row(pid=A, **changes):
    base = {
        "id": pid, "digest": "a" * 64, "kind": "OBLIGATION", "title": "Employer registers presence on the worksite",
        "actor": "Employer of a worker on a construction site", "action": "register presence before work starts",
        "jurisdiction": "BE", "authorityType": "UNKNOWN", "sourceAuthorities": ["LEGISLATION"], "priority": "P0",
        "regulatoryIds": ["REG-00000000-0000-4000-8000-000000000001"], "formalStatus": "RESEARCH_REVIEWED",
        "lifecycle": "ACTIVE", "successorIds": [], "reviewStatus": "PASSED", "factoryReady": True, "gateReasons": [],
        "evidenceValidation": "PASS", "graphValidation": "PASS",
        "dimensions": dict(quality.UNKNOWN, applicability="VERIFIED"),
        "applicabilityScope": {"actor": "Employer", "jurisdiction": "BE", "facts": ["construction worksite"]},
        "productRelevance": {"construction": "DIRECT", "cleaning": "UNKNOWN"}, "conflicts": [],
        "negativeAssessments": [], "assessments": [],
        "legalValidity": {"applicationFrom": {"status": "KNOWN", "value": "2020-01-01"},
                          "applicationUntil": {"status": "OPEN_ENDED"}},
        "relationships": [], "evidence": ["example-act#p-000000000000000000000001"],
        "file": f"docs/legal-knowledge/propositions/{pid}.json"}
    for key, value in changes.items():
        if key == "dims":
            base["dimensions"] = dict(base["dimensions"], **value)
        else:
            base[key] = value
    return base


def mode_of(r, as_of=AS_OF, domain="construction"):
    return retrieval.mode(r, as_of, domain)[0]


class Modes(unittest.TestCase):
    def test_temporally_stale_adverse_assessment_does_not_disappear(self):
        with tempfile.TemporaryDirectory() as temp:
            path = pathlib.Path(temp) / quality.ASSESSMENTS
            path.mkdir(parents=True)
            a = {"asOf":"2026-12-13","dimensions":{"correctness":{"value":"INCORRECT"}}}
            (path / "qa-example.json").write_text(json.dumps(a))
            entry = {"id":"qa-example","asOf":"2026-12-13",
                     "staleReasons":["TEMPORAL_COVERAGE_UNKNOWN"],
                     "temporalValidity":{"reasons":["TEMPORAL_COVERAGE_UNKNOWN"],
                                         "reviewCompletedOn":"2026-12-13"}}
            negatives = retrieval._negatives(temp, {"assessments":[entry]}, AS_OF)
            self.assertEqual(len(negatives),1)
            self.assertEqual(mode_of(row(negativeAssessments=negatives)), "RESTRICTED")
            entry["staleReasons"].append("PROPOSITION_DIGEST_CHANGED")
            self.assertEqual(retrieval._negatives(temp, {"assessments":[entry]}, AS_OF), [])
            entry["staleReasons"] = ["REVIEW_AFTER_PROJECTION_DATE"]
            entry["temporalValidity"] = {"reasons":["REVIEW_AFTER_PROJECTION_DATE"],
                                         "reviewCompletedOn":"2026-12-15"}
            self.assertEqual(retrieval._negatives(temp, {"assessments":[entry]}, AS_OF), [])

    def test_verified_in_force_record_is_actionable_but_applicability_stays_open(self):
        m, reasons, force, basis = retrieval.mode(row(), AS_OF, "construction")
        self.assertEqual((m, force, basis), ("ACTIONABLE", "IN_FORCE", "legalValidity"))
        self.assertIn("confirm applicability to the scenario", reasons[0])

    def test_no_negative_record_supports_an_affirmative_answer(self):
        cases = {
            "rejected": row(formalStatus="REJECTED", reviewStatus="FAILED", factoryReady=False),
            "incorrect": row(negativeAssessments=[{"assessment": "qa-1", "dimension": "correctness", "value": "INCORRECT"}]),
            "partial context": row(negativeAssessments=[{"assessment": "qa-1", "dimension": "contextCompleteness",
                                                         "value": "PARTIAL"}]),
            "disputed": row(dims={"correctness": "DISPUTED"}, conflicts=["correctness"]),
            "distinct scopes": row(conflicts=["applicability"]),
            "stale": row(reviewStatus="STALE", factoryReady=False),
            "in review": row(reviewStatus="IN_REVIEW"),
            "not ready": row(factoryReady=False, reviewStatus="PENDING", gateReasons=["needs final review"]),
            "evidence not validated": row(factoryReady=None, evidenceValidation="NOT_VALIDATED"),
            "split": row(lifecycle="SPLIT", successorIds=[B]),
            "force unknown": row(legalValidity={}),
        }
        for name, r in cases.items():
            with self.subTest(name):
                self.assertEqual(mode_of(r), "RESTRICTED")
                self.assertEqual(retrieval.query([r], AS_OF), [])  # never in the default (affirmative) modes
                self.assertEqual(len(retrieval.query([r], AS_OF, modes=retrieval.MODES)), 1)

    def test_rejected_stays_restricted_even_when_assessed_irrelevant(self):
        r = row(formalStatus="REJECTED", reviewStatus="FAILED", productRelevance={"construction": "IRRELEVANT"})
        self.assertEqual(mode_of(r), "RESTRICTED")

    def test_contextual_historical_and_excluded_are_labelled(self):
        self.assertEqual(mode_of(row(productRelevance={"construction": "INDIRECT"})), "CONTEXTUAL")
        self.assertEqual(mode_of(row(productRelevance={"construction": "IRRELEVANT"})), "EXCLUDED")
        # the same verified record is direct for one domain and excluded for another
        r = row(productRelevance={"construction": "DIRECT", "cleaning": "IRRELEVANT"})
        self.assertEqual((mode_of(r), mode_of(r, domain="cleaning")), ("ACTIONABLE", "EXCLUDED"))
        # a construction duty is never actionable for a candidate domain whose relevance nobody assessed
        r = row(productRelevance={"construction": "DIRECT"})
        m, reasons, _, _ = retrieval.mode(r, AS_OF, "cleaning")
        self.assertEqual(m, "CONTEXTUAL")
        self.assertIn("candidate domain cleaning not assessed", reasons[0])
        self.assertEqual(mode_of(row(productRelevance={"cleaning": "DIRECT"}), domain="cleaning"), "ACTIONABLE")
        future = row(legalValidity={"applicationFrom": {"status": "KNOWN", "value": "2027-07-01"},
                                    "applicationUntil": {"status": "OPEN_ENDED"}})
        m, reasons, force, _ = retrieval.mode(future, AS_OF, "construction")
        self.assertEqual((m, force, reasons), ("CONTEXTUAL", "FUTURE", [f"applies after {AS_OF}"]))
        repealed = row(legalValidity={"applicationFrom": {"status": "KNOWN", "value": "2010-01-01"},
                                      "repeal": {"status": "KNOWN", "value": "2020-01-01"}},
                       successorIds=[B])
        m, reasons, force, _ = retrieval.mode(repealed, AS_OF, "construction")
        self.assertEqual((m, force), ("HISTORICAL", "REPEALED"))
        self.assertIn(f"successors {B}", reasons)
        self.assertEqual(mode_of(repealed, "2015-06-01"), "ACTIONABLE")  # the as-of date decides
        historical = row(lifecycle="HISTORICAL", factoryReady=False, reviewStatus="BLOCKED")
        self.assertEqual(mode_of(historical), "HISTORICAL")
        self.assertEqual(mode_of(dict(historical, formalStatus="PROPOSED")), "RESTRICTED")

    def test_unknown_or_limited_scope_is_context_only_in_every_domain(self):
        cases = [
            row(productRelevance={"construction": "UNKNOWN"}),
            row(dims={"applicability": "UNKNOWN"}),
            row(dims={"applicability": "PARTIAL"}),
            row(dims={"applicability": "NOT_APPLICABLE"}),
            row(applicabilityScope=None),
            row(applicabilityScope={"actor": "Employer", "jurisdiction": "UNKNOWN", "facts": ["site"]}),
            row(applicabilityScope={"actor": "Employer", "jurisdiction": "BE", "facts": []}),
            row(actor=""),
        ]
        for r in cases:
            with self.subTest(r=r):
                self.assertEqual(mode_of(r), "CONTEXTUAL")
                self.assertEqual(retrieval.query([r], AS_OF, modes=("ACTIONABLE",)), [])
                self.assertIn("not a duty of the user", retrieval.query([r], AS_OF)[0]["modeReasons"][0])
        self.assertEqual(mode_of(row(dims={"applicability": "UNKNOWN"}, productRelevance={"cleaning": "DIRECT"}),
                                 domain="cleaning"), "CONTEXTUAL")

    def test_current_projection_does_not_reuse_expired_positive_scope(self):
        scenario = row()["applicabilityScope"]
        assessment = {"id": "qa-example", "asOf": AS_OF,
                      "dimensions": {"applicability": {"value": "VERIFIED", "scenario": scenario}},
                      "productRelevance": {"construction": {"value": "DIRECT"}}}
        entry = {"id": "qa-example", "assessment": assessment, "staleReasons": [],
                 "temporalValidity": {"status": "VALID", "evaluatedAsOf": AS_OF}}
        def projected(e):
            result = quality.project(A, [e], {"construction": "CURRENT"}, AS_OF)
            return row(dimensions=result["dimensions"], productRelevance=result["productRelevance"],
                       applicabilityScope=result["dimensionScopes"].get("applicability", {}).get("scenario"),
                       conflicts=result["conflicts"])
        self.assertEqual(mode_of(projected(entry)), "ACTIONABLE")
        expired = dict(entry, staleReasons=["TEMPORAL_COVERAGE_UNKNOWN"],
                       temporalValidity={"status": "STALE", "evaluatedAsOf": AS_OF})
        self.assertEqual(mode_of(projected(expired)), "CONTEXTUAL")
        self.assertEqual(mode_of(projected(dict(entry, temporalValidity={"status": "VALID",
                                                                          "evaluatedAsOf": "2026-12-13"}))),
                         "CONTEXTUAL")

    def test_force_unknown_and_nonvalidated_graph_cannot_escape_through_relevance(self):
        for relevance in ("DIRECT", "INDIRECT", "CONTEXTUAL", "IRRELEVANT", "UNKNOWN"):
            with self.subTest(relevance=relevance):
                self.assertEqual(mode_of(row(legalValidity={}, productRelevance={"construction": relevance})),
                                 "RESTRICTED")
        self.assertEqual(mode_of(row(graphValidation="NOT_VALIDATED")), "RESTRICTED")
        self.assertEqual(mode_of(row(graphValidation="NOT_VALIDATED", lifecycle="HISTORICAL")), "RESTRICTED")

    def test_positive_force_does_not_override_application_and_end_boundaries(self):
        for key in ("repeal", "applicationUntil"):
            with self.subTest(key=key):
                r = row(dims={"legalForce": "IN_FORCE"}, legalValidity={key: {"status": "KNOWN", "value": AS_OF}})
                self.assertEqual(mode_of(r), "RESTRICTED")
        self.assertEqual(mode_of(row(dims={"legalForce": "IN_FORCE"}, legalValidity={
            "entryIntoForce": {"status": "KNOWN", "value": "2027-01-01"}})), "RESTRICTED")
        self.assertEqual(mode_of(row(dims={"legalForce": "IN_FORCE"}, legalValidity={
            "entryIntoForce": {"status": "KNOWN", "value": "2020-01-01"},
            "applicationFrom": {"status": "KNOWN", "value": "2027-01-01"}})), "CONTEXTUAL")

    def test_assessed_legal_force_wins_over_dates(self):
        r = row(dims={"legalForce": "ANNULLED"})
        self.assertEqual(retrieval.mode(r, AS_OF, "construction")[2:], ("ANNULLED", "assessment"))
        self.assertEqual(mode_of(r), "HISTORICAL")


class Queries(unittest.TestCase):
    def rows(self):
        return [row(A, relationships=[{"type": "DEPENDS_ON", "target": B}]),
                row(B, title="Contractor keeps the declaration", actor="Principal contractor",
                    productRelevance={"construction": "INDIRECT"}, priority="P1", sourceAuthorities=["GUIDANCE"]),
                row(C, title="Rejected record", formalStatus="REJECTED", reviewStatus="FAILED", successorIds=[])]

    def test_filters(self):
        rows = self.rows()
        self.assertEqual([r["id"] for r in retrieval.query(rows, AS_OF)], [A, B])  # mode order, then priority
        self.assertEqual([r["id"] for r in retrieval.query(rows, AS_OF, actor="principal")], [B])
        self.assertEqual([r["id"] for r in retrieval.query(rows, AS_OF, text="registers presence")], [A])
        self.assertEqual([r["id"] for r in retrieval.query(rows, AS_OF, authority="GUIDANCE")], [B])
        self.assertEqual([r["id"] for r in retrieval.query(rows, AS_OF, priorities=["P1"])], [B])
        self.assertEqual([r["id"] for r in retrieval.query(rows, AS_OF, where={"construction": "DIRECT"})], [A])
        self.assertEqual([r["id"] for r in retrieval.query(rows, AS_OF, source="example-act", limit=1)], [A])
        self.assertEqual(retrieval.query(rows, "2019-06-01", modes=("ACTIONABLE",)), [])  # not yet applicable
        self.assertEqual([r["id"] for r in retrieval.query(rows, AS_OF, modes=("RESTRICTED",))], [C])

    def test_deterministic(self):
        rows = self.rows()
        first = retrieval.jsonl(retrieval.query(rows, AS_OF, modes=retrieval.MODES))
        self.assertEqual(first, retrieval.jsonl(retrieval.query(list(reversed(copy.deepcopy(rows))), AS_OF,
                                                                modes=retrieval.MODES)))
        self.assertEqual(retrieval.counts(rows, AS_OF)["modes"],
                         {"ACTIONABLE": 1, "CONTEXTUAL": 1, "HISTORICAL": 0, "RESTRICTED": 1, "EXCLUDED": 0})

    def test_restriction_diagnostics_retains_overlapping_conditions(self):
        rows = [
            row(A, lifecycle="SUPERSEDED", formalStatus="REJECTED", factoryReady=False,
                reviewStatus="FAILED", legalValidity={}, evidenceValidation="FAIL", priority="P0"),
            row(B, legalValidity={}, priority="P1"),
            row(C, productRelevance={"construction": "UNKNOWN"}, dims={"applicability": "UNKNOWN"}, priority="P2"),
        ]
        counts = retrieval.counts(rows, AS_OF)
        d = counts["restrictionDiagnostics"]
        self.assertEqual(counts["modes"]["RESTRICTED"], 2)
        self.assertEqual(counts["restrictedFirstReason"]["lifecycle SUPERSEDED"], 1)
        self.assertEqual(d["restrictedObservedConditions"]["FORMAL_REJECTION"], 1)
        self.assertEqual(d["restrictedObservedConditions"]["LEGAL_FORCE_UNKNOWN"], 2)
        self.assertEqual(d["restrictedObservedConditions"]["EVIDENCE_NOT_PASS"], 1)
        self.assertEqual(d["restrictedObservedConditionsByPriority"]["P0"]["REVIEW_FAILED"], 1)
        self.assertEqual(d["restrictedFormalRejections"], 1)
        self.assertEqual(d["restrictedGateReadyWithUnknownLegalForce"], 1)
        self.assertEqual(d["existingGateReadyByMode"]["RESTRICTED"], 1)
        self.assertEqual(d["actionableUnknownDimensions"], {"domainRelevance": 0, "applicability": 0})
        self.assertEqual(d["modesByPriority"]["P2"]["CONTEXTUAL"], 1)
        withheld = d["contextualActionableScopeWithheld"]
        self.assertEqual(withheld["population"], 1)
        self.assertEqual(withheld["conditions"], {"DOMAIN_RELEVANCE_UNKNOWN": 1, "APPLICABILITY_UNKNOWN": 1})
        self.assertEqual(withheld["records"], [{"id": C, "digest": "a" * 64, "priority": "P2",
                                               "conditions": ["DOMAIN_RELEVANCE_UNKNOWN", "APPLICABILITY_UNKNOWN"]}])
        self.assertFalse(withheld["recordsTruncated"])
        self.assertEqual(retrieval.dumps(counts), retrieval.dumps(retrieval.counts(list(reversed(rows)), AS_OF)))

    def test_navigation_and_compact_rows(self):
        n = retrieval.neighbours(self.rows(), B)
        self.assertEqual(n["incoming"], [{"type": "DEPENDS_ON", "from": {"id": A, "title": row()["title"],
                                                                          "formalStatus": "RESEARCH_REVIEWED",
                                                                          "lifecycle": "ACTIVE"}}])
        self.assertIsNone(retrieval.neighbours(self.rows(), "lk-missing"))
        c = retrieval.compact(retrieval.query(self.rows(), AS_OF)[0])
        self.assertEqual(c["productRelevance"], {"construction": "DIRECT"})
        self.assertEqual(c["dimensions"], {"applicability": "VERIFIED"})  # unknown dimensions are omitted
        self.assertEqual(c["applicabilityScope"]["actor"], "Employer")
        self.assertNotIn("evidence", c)


class FreshProjectionCounts(unittest.TestCase):
    def setUp(self):
        self.report = {"schemaVersion": "1.0.0", "baseCommit": "a" * 40, "asOf": AS_OF,
                       "policyVersion": "1.0.0", "corpusDigest": "b" * 64,
                       "sourceRegistryDigest": "c" * 64, "evidenceValidationPerformed": True,
                       "domains": {"construction": "CURRENT", "cleaning": "CANDIDATE"},
                       "invalidAssessments": [], "invalidResults": [], "temporalAttestations": {"invalid": []},
                       "assessmentHistoryCandidates": [], "ledgerProvided": False}
        self.rows = Queries().rows()

    def test_combined_counts_equal_normal_retrieval_without_second_build(self):
        with tempfile.TemporaryDirectory() as temp, \
                mock.patch.object(quality, "build", return_value=self.report) as build, \
                mock.patch.object(retrieval, "rows_from", return_value=self.rows), \
                mock.patch.object(retrieval.queue, "read_sources", return_value={}):
            meta, rows = retrieval.build(temp, AS_OF, evidence_cache=pathlib.Path(temp) / "cache.json")
            normal = retrieval.dumps(dict(meta, **retrieval.counts(rows, AS_OF, "construction",
                                                                  tuple(meta["committedDomains"]))))
            self.assertEqual(normal, retrieval.counts_from_fresh_report(temp, self.report))
            self.assertEqual(build.call_count, 1)
            with self.assertRaises(ValueError):
                retrieval.counts_from_fresh_report(temp, dict(self.report, evidenceValidationPerformed=False))

    def test_quality_run_emits_counts_only_when_requested_and_valid(self):
        with tempfile.TemporaryDirectory() as temp:
            root = pathlib.Path(temp) / "repo"
            root.mkdir()
            out = pathlib.Path(temp) / "report"
            with mock.patch.object(quality, "build", return_value=self.report) as build, \
                    mock.patch.object(quality, "markdown", return_value="# report"), \
                    mock.patch.object(retrieval, "counts_from_fresh_report", return_value=b"{}\\n") as counts:
                self.assertEqual(quality.run(root, out, AS_OF, validate_evidence=True), 0)
                self.assertFalse((out / "retrieval-counts.json").exists())
                counts.assert_not_called()
                self.assertEqual(quality.run(root, out, AS_OF, validate_evidence=True, retrieval_counts=True), 0)
                self.assertEqual((out / "retrieval-counts.json").read_bytes(), b"{}\\n")
                counts.assert_called_once_with(root, self.report)
                self.assertEqual(build.call_count, 2)
                with self.assertRaises(ValueError):
                    quality.run(root, out, AS_OF, retrieval_counts=True)
                with self.assertRaises(ValueError):
                    quality.run(root, out, AS_OF, ledger="ledger.json", validate_evidence=True, retrieval_counts=True)
                build.return_value = dict(self.report, invalidAssessments=[{"error": "invalid"}])
                self.assertEqual(quality.run(root, out, AS_OF, validate_evidence=True, retrieval_counts=True), 1)
                self.assertFalse((out / "retrieval-counts.json").exists())


class Remote(unittest.TestCase):
    def setUp(self):
        self.dir = tempfile.TemporaryDirectory()
        self.ex = types.SimpleNamespace(root=pathlib.Path(self.dir.name), _assessment_validation_cache=None)
        meta = {"asOf": AS_OF, "domains": {"construction": "CURRENT", "cleaning": "CANDIDATE"}, "baseCommit": "a" * 40}
        rows = Queries().rows()
        self.patch = mock.patch.object(retrieval, "build", return_value=(meta, rows))
        self.patch.start()

    def tearDown(self):
        self.patch.stop()
        self.dir.cleanup()

    def call(self, params):
        return remote.op_retrieval_query(self.ex, {}, params)

    def test_query_returns_compact_rows_and_counts(self):
        summary, files = self.call({"asOf": AS_OF, "actor": "employer"})
        self.assertEqual(summary["results"], 1)
        self.assertEqual(summary["modes"]["RESTRICTED"], 1)
        self.assertIn("never support an affirmative answer", summary["notice"])
        self.assertEqual(json.loads(files["results.jsonl"])["id"], A)
        summary, files = self.call({"asOf": AS_OF, "counts": True})
        self.assertEqual((files, summary["propositions"]), ({}, 3))
        summary, _ = self.call({"asOf": AS_OF, "navigate": B})
        self.assertEqual(summary["neighbours"]["incoming"][0]["from"]["id"], A)

    def test_parameters_are_checked(self):
        for bad in ({}, {"asOf": "14-12-2026"}, {"asOf": AS_OF, "modes": ["ALL"]}, {"asOf": AS_OF, "domain": "retail"},
                    {"asOf": AS_OF, "where": {"correctness": "correct"}}, {"asOf": AS_OF, "limit": 0},
                    {"asOf": AS_OF, "navigate": "lk-00000009-0000-4000-8000-000000000000"},
                    {"asOf": AS_OF, "extra": True}):
            with self.subTest(bad), self.assertRaises(remote.Refusal):
                self.call(bad)

    def test_operations_are_read_only(self):
        self.assertIn("retrieval.query", remote.READ_ONLY)
        self.assertIn("quality.report", remote.READ_ONLY)

    def test_diagnostics_share_only_executor_local_assessment_receipts(self):
        report = {"summary": {"propositions": 3}, "invalidAssessments": [], "baseCommit": "a" * 40,
                  "evidenceValidationPerformed": False, "asOf": AS_OF, "invalidResults": [],
                  "assessmentHistoryCandidates": [], "ledgerProvided": False}
        from legalfactory import sourcecoverage
        coverage = {"baseCommit": "a" * 40, "metrics": {}, "confirmedCompleteness": False}
        with mock.patch.object(quality, "build", return_value=report) as build, \
                mock.patch.object(quality, "markdown", return_value="# report\n"), \
                mock.patch.object(sourcecoverage, "build", return_value=coverage), \
                mock.patch.object(sourcecoverage, "files", return_value={}):
            remote.op_quality_report(self.ex, {}, {"asOf": AS_OF, "validateEvidence": False})
            first = build.call_args.kwargs["assessment_cache"]
            remote.op_source_coverage(self.ex, {}, {"asOf": AS_OF, "validateEvidence": False})
            self.assertIs(build.call_args.kwargs["assessment_cache"], first)
            other = types.SimpleNamespace(root=self.ex.root)
            remote.op_quality_report(other, {}, {"asOf": AS_OF, "validateEvidence": False})
            self.assertIsNot(build.call_args.kwargs["assessment_cache"], first)

    def test_quality_report(self):
        report = {"summary": {"propositions": 3, "dimensions": {}}, "invalidAssessments": [], "baseCommit": "a" * 40,
                  "evidenceValidationPerformed": False, "asOf": AS_OF, "invalidResults": [],
                  "assessmentHistoryCandidates": [], "ledgerProvided": False}
        with mock.patch.object(quality, "build", return_value=report) as build, \
                mock.patch.object(quality, "markdown", return_value="# report\n"):
            summary, files = remote.op_quality_report(self.ex, {}, {"asOf": AS_OF, "validateEvidence": False})
        self.assertIsNone(build.call_args.kwargs["evidence_cache"])
        self.assertIsInstance(self.ex._assessment_validation_cache, quality.AssessmentValidationCache)
        self.assertIs(build.call_args.kwargs["assessment_cache"], self.ex._assessment_validation_cache)
        self.assertEqual(summary["summary"], {"propositions": 3})
        self.assertEqual(set(files), {"quality-projection.json", "quality-baseline.md", "assessment-history-index.json"})
        self.assertEqual(json.loads(files["assessment-history-index.json"])["candidateCount"], 0)
        with self.assertRaises(remote.Refusal):
            remote.op_quality_report(self.ex, {}, {})


class TrustedRetrieval(unittest.TestCase):
    def setUp(self):
        from legalfactory import trusted_retrieval as trusted
        self.trusted = trusted
        self.row = row(dims=dict(trusted.REQUIRED))
        self.row["assessments"] = ["qa-example"]
        self.record = {
            "propositionId": A, "propositionDigest": self.row["digest"],
            "assessmentReferences": {k: ["qa-example"] for k in
                                     [*trusted.REQUIRED, "productRelevance/construction"]},
            "assessments": [{"id": "qa-example", "propositionDigest": self.row["digest"],
                             "asOf": AS_OF, "staleReasons": [],
                             "temporalValidity": {"status": "VALID", "evaluatedAsOf": AS_OF},
                             "qualifiedDimensions": [*trusted.REQUIRED, "productRelevance/construction"],
                             "policyVersion": "1.0.0", "resultReference": "result.json",
                             "resultSha256": "c" * 64, "sourceDigests": {"example-act": "b" * 64},
                             "dependencyDigests": {B: "d" * 64}}]}
        self.report = {"asOf": AS_OF, "evidenceValidationPerformed": True,
                       "invalidAssessments": [], "invalidResults": [],
                       "temporalAttestations": {"invalid": []},
                       "historyReconciliations": {"invalid": [], "entries": []},
                       "assessmentHistoryCandidates": [], "domains": {"construction": "CURRENT"},
                       "policyVersion": "1.0.0", "_trustedDigestIndex": {B: "d" * 64}}
        self.registry = {"example-act": {"sha256": "b" * 64, "status": "VERIFIED",
                                        "authority": sorted(quality.INTERVAL_AUTHORITIES)[0]}}

    def evaluate(self, history=None, findings=None, actor="Employer", facts=("construction worksite",)):
        return self.trusted.eligibility(self.row, self.record, self.report, history or {}, findings or {},
                                        self.registry, "construction", actor, "BE", facts)

    def test_exact_verified_scenario_and_provenance(self):
        result = self.evaluate()
        self.assertTrue(result["authoritative"])
        self.assertEqual(result["classification"], "VERIFIED_APPLICABLE_AS_OF")
        self.assertEqual(result["digest"], self.row["digest"])
        self.assertEqual(result["evidence"], self.row["evidence"])
        self.assertEqual(result["assessments"][0]["dependencyDigests"], {B: "d" * 64})
        for actor, facts in (("Former Employer", ("construction worksite",)),
                             ("Employer", ("different facts",)), ("Employer", ())):
            result = self.evaluate(actor=actor, facts=facts)
            self.assertFalse(result["authoritative"])
            self.assertIn("EXACT_ASSESSED_SCENARIO_REQUIRED", result["eligibilityReasons"])
            self.assertNotIn("title", result)

    def test_fail_closed_on_stale_conflicting_restricted_or_changed_bindings(self):
        mutations = [
            lambda: self.row.update(conflicts=["correctness"]),
            lambda: self.row.update(formalStatus="REJECTED"),
            lambda: self.row.update(evidenceValidation="FAIL"),
            lambda: self.record["assessments"][0]["temporalValidity"].update(status="STALE"),
            lambda: self.record["assessments"][0]["temporalValidity"].update(evaluatedAsOf="2026-12-13"),
            lambda: self.registry["example-act"].update(sha256="e" * 64),
            lambda: self.report["_trustedDigestIndex"].update({B: "e" * 64}),
            lambda: self.report.update(evidenceValidationPerformed=False),
            lambda: self.row["legalValidity"].update(applicationUntil={"status": "KNOWN", "value": AS_OF}),
            lambda: self.record["assessments"][0].update(qualifiedDimensions=[]),
        ]
        for change in mutations:
            self.setUp()
            change()
            self.assertFalse(self.evaluate()["authoritative"])
            self.assertNotIn("title", self.evaluate())

    def test_material_findings_and_dependency_history_block(self):
        self.assertFalse(self.evaluate(findings={A: ["MATERIAL_FINDING_NOT_VERIFIED_CLOSED:lf-1"]})["authoritative"])
        self.assertFalse(self.evaluate(history={B: ["UNRECONCILED_HISTORY:FINAL_REVIEW"]})["authoritative"])

    def test_history_requires_unambiguous_authenticated_current_reconciliation(self):
        self.report["assessmentHistoryCandidates"] = [
            {"propositionId": A, "groups": [{"matchesCurrentDigest": True, "results": [
                {"phase": "FINAL_REVIEW", "disposition": v, "completedAt": AS_OF}
                for v in ("PASS", "REJECT")]}]}]
        self.assertIn(A, self.trusted._history_blocks(self.report))
        entry = {"propositionId": A, "phase": "FINAL_REVIEW", "outcome": "VERIFIED_RECONCILIATION",
                 "current": True, "authenticated": False}
        self.report["historyReconciliations"]["entries"] = [entry]
        self.assertIn(A, self.trusted._history_blocks(self.report))
        entry["authenticated"] = True
        self.assertNotIn(A, self.trusted._history_blocks(self.report))
        self.report["historyReconciliations"]["entries"].append(dict(entry, outcome="UNRESOLVED"))
        self.assertIn(A, self.trusted._history_blocks(self.report))


class TrustedPassageProvenance(unittest.TestCase):
    def setUp(self):
        from legalfactory import trusted_passages
        self.module = trusted_passages
        self.evidence = {"id": "ev-1", "sourceId": "act", "sourceSha256": "a" * 64,
                         "passageId": "p-1", "versionId": "version-1"}
        self.indexed = {"p-1": {"id": "p-1", "source": "act", "sourceSha256": "a" * 64,
                               "versionId": "version-1", "authority": "LEGISLATION",
                               "status": "VERIFIED", "text": "synthetic"}}
        self.registry = {"act": {"sha256": "a" * 64, "authority": "LEGISLATION", "status": "VERIFIED"}}
        self.result = {"evidence": ["act#p-1"]}

    def bind(self):
        return self.module.bind(self.result, {"evidence": [self.evidence]}, self.registry, self.indexed)

    def test_exact_passage_digest_and_version(self):
        bindings, reasons = self.bind()
        self.assertEqual(reasons, [])
        self.assertEqual(bindings[0]["versionId"], "version-1")
        self.assertEqual(bindings[0]["passageSha256"], self.module.queue.sha(self.indexed["p-1"]))
        self.assertEqual(bindings[0]["bindingKind"], "INDEXED_PUBLISHER_VERSION")
        self.assertNotIn("text", bindings[0])
        self.evidence["versionId"] = self.indexed["p-1"]["versionId"] = ""
        bindings, reasons = self.bind()
        self.assertEqual(reasons, [])
        self.assertEqual(bindings[0]["bindingKind"], "INDEXED_ARCHIVE_SNAPSHOT")

    def test_missing_changed_or_unverified_passage_blocks(self):
        for change in (
                lambda: self.evidence.pop("versionId"),
                lambda: self.indexed["p-1"].update(versionId="other"),
                lambda: self.indexed["p-1"].update(sourceSha256="b" * 64),
                lambda: self.registry["act"].update(status="UNKNOWN"),
                lambda: self.indexed.pop("p-1"),
                lambda: self.result.update(evidence=["act#missing"])):
            self.setUp()
            change()
            bindings, reasons = self.bind()
            self.assertEqual(bindings, [])
            self.assertTrue(reasons)

    def test_attach_withholds_provisional_success_when_passage_missing(self):
        result = dict(self.result, id=A, digest="a" * 64, authoritative=True, title="synthetic",
                      assessments=[{}], applicabilityScope={}, regulatoryIds=[])
        with tempfile.TemporaryDirectory() as temp:
            path = pathlib.Path(temp) / self.module.queue.PROP_DIR / f"{A}.json"
            path.parent.mkdir(parents=True)
            path.write_text(json.dumps({"id": A, "evidence": [self.evidence]}))
            with mock.patch.object(self.module.queue, "review_module") as review, \
                    mock.patch.object(quality, "index_passages"):
                review.return_value.proposition_digest.return_value = result["digest"]
                self.module.attach(temp, [result], self.registry)
        self.assertFalse(result["authoritative"])
        self.assertEqual(result["classification"], "INSUFFICIENT_VERIFICATION")
        self.assertFalse({"title", "evidence", "assessments", "applicabilityScope"} & result.keys())


class Distribution(unittest.TestCase):
    def metadata(self):
        return {"asOf": AS_OF, "evidenceValidationPerformed": True, "committedDomains": ["construction"],
                "baseCommit": "a" * 40, "corpusDigest": "b" * 64, "sourceRegistryDigest": "c" * 64,
                "policyVersion": "test", "retrievalVersion": retrieval.VERSION}

    def trusted(self, r):
        return {r["id"]: {"authoritative": True, "digest": r["digest"], "asOf": AS_OF,
                          "evidence": r["evidence"], "applicabilityScope": r["applicabilityScope"],
                          "assessments": []}}

    def test_digest_bound_deterministic_incremental_bundle(self):
        from legalfactory import distribution as d
        rows = [row(kind="obligation"), row(B, formalStatus="REJECTED"),
                row(C, productRelevance={"construction": "INDIRECT"})]
        version, objects = d._bundle(self.metadata(), rows, self.trusted(rows[0]))
        self.assertEqual((version, objects), d._bundle(self.metadata(), list(reversed(rows)), self.trusted(rows[0])))
        manifest = json.loads(objects[version])
        self.assertEqual(manifest["counts"]["ACTIONABLE"], 1)
        self.assertEqual(manifest["counts"]["RESTRICTED"], 1)
        page = json.loads(objects[manifest["partitions"][0]["pages"][0]])
        self.assertEqual([x["id"] for x in page], [A])
        self.assertNotIn("sourceReferences", page[0])
        detail = json.loads(objects[page[0]["detailDigest"]])
        self.assertEqual(detail["applicability"], "UNKNOWN")
        self.assertEqual(detail["digest"], rows[0]["digest"])
        self.assertEqual(detail["sourceReferences"], rows[0]["evidence"])
        self.assertTrue(all(d.sha(data) == digest for digest, data in objects.items()))
        changed = dict(self.metadata(), baseCommit="d" * 40)
        successor, next_objects = d._bundle(changed, rows, self.trusted(rows[0]))
        self.assertNotEqual(version, successor)
        self.assertEqual(set(objects) & set(next_objects), set(objects) - {version})
        with tempfile.TemporaryDirectory() as temp:
            initial = d.write_objects(temp, objects)
            increment = d.write_objects(temp, next_objects)
            self.assertEqual(increment["createdObjects"], 1)
            self.assertEqual(increment["newObjectBytes"], len(next_objects[successor]))
            self.assertEqual(increment["reusedObjects"], len(objects) - 1)
            self.assertGreater(initial["bundleBytes"], 0)
            (pathlib.Path(temp) / version).write_text("corrupt")
            with self.assertRaises(ValueError):
                d.write_objects(temp, objects)

    def test_fails_closed(self):
        from legalfactory import distribution as d
        with self.assertRaises(ValueError):
            d._bundle(dict(self.metadata(), evidenceValidationPerformed=False), [row()], {})
        with self.assertRaises(ValueError):
            d._bundle(self.metadata(), [row(), row()], {})
        with self.assertRaises(ValueError):
            d._bundle(self.metadata(), [row(kind="obligation", evidence=[])], self.trusted(row(evidence=[])))
        version, objects = d._bundle(self.metadata(), [row(reviewStatus="STALE"), row(B, conflicts=["correctness"])], {})
        self.assertEqual(json.loads(objects[version])["partitions"], [])
        self.assertEqual(len(objects), 1)
        version, objects = d._bundle(self.metadata(), [row(kind="obligation")], {})
        self.assertEqual(json.loads(objects[version])["withheldActionable"], 1)
        self.assertEqual(len(objects), 1)
        with self.assertRaises(ValueError):
            d._bundle(self.metadata(), [row(kind="obligation")],
                      {A: dict(self.trusted(row())[A], digest="b" * 64)})


    def test_publication_registration_last_and_revocation(self):
        from legalfactory import distribution as d, distribution_publish as p

        class Store:
            def __init__(self):
                self.objects, self.versions, self.calls = {}, {}, []
            def read(self, digest):
                return self.objects.get(digest)
            def put(self, digest, raw):
                self.calls.append(("put", digest))
                self.objects[digest] = raw
            def version(self, version):
                return self.versions.get(version)
            def register(self, version, date):
                self.calls.append(("register", version))
                self.versions.setdefault(version, {"as_of": date, "revoked": 0})
            def revoke(self, version, date):
                current = self.versions.get(version)
                if current is None or current["as_of"] == date:
                    self.versions[version] = {"as_of": date, "revoked": 1}

        r = row(kind="obligation")
        version, objects = d._bundle(self.metadata(), [r], self.trusted(r))
        store = Store()
        self.assertEqual(p.publish(store, version, objects)["createdObjects"], len(objects))
        self.assertEqual(store.calls[-2:], [("put", version), ("register", version)])
        self.assertEqual(p.publish(store, version, objects)["reusedObjects"], len(objects))
        self.assertTrue(p.revoke(store, version, AS_OF)["revoked"])
        with self.assertRaises(ValueError):
            p.publish(store, version, objects)
        store = Store()
        digest = next(k for k in objects if k != version)
        store.objects[digest] = b"corrupt"
        with self.assertRaises(ValueError):
            p.publish(store, version, objects)
        self.assertIsNone(store.version(version))
        with self.assertRaises(ValueError):
            p.publish(store, version, dict(objects, **{digest: b"corrupt"}))
        self.assertIsNone(store.version(version))
        store = Store()
        p.revoke(store, version, AS_OF)
        with self.assertRaises(ValueError):
            p.publish(store, version, objects)

if __name__ == "__main__":
    unittest.main()
