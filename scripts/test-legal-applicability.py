#!/usr/bin/env python3
"""Synthetic Belgian construction scenarios; no fixture is an approved legal rule."""
import copy
import pathlib
import tempfile
import unittest
from unittest import mock

from legalfactory import applicability as app

DATE = "2026-12-19"
PID = "lk-synthetic"
DEP = "lk-synthetic-dependency"
EVIDENCE = ["example-act#example-passage"]


def compare(field, value, op="eq"):
    return {"op": op, "field": field, "value": value}


def mapping():
    return {
        "propositionId": PID, "propositionDigest": "a" * 64, "assessmentId": "qa-example",
        "kind": "OBLIGATION", "action": "Synthetic attendance registration", "timing": "Before work starts",
        "validFrom": "2026-01-01", "validUntil": "2027-01-01",
        "condition": {"op": "all", "args": [
            compare("jurisdiction", "BE"), compare("actor", "employer"),
            compare("employmentRelationship", "employee"),
            compare("subcontractingRelationship", "contractor"),
            compare("activity", "construction"), compare("worksiteValueExclVatCents", 50000000, "gte"),
            compare("subcontractorCount", 1, "gte"),
        ]},
        "exceptions": compare("exceptionApplies", True),
        "transition": compare("transitionalProvisionApplies", False),
        "dependencyDigests": {DEP: "b" * 64}, "sourceDigests": {"example-act": "c" * 64},
        "evidence": EVIDENCE[:],
    }


def facts(**changes):
    return dict({"jurisdiction": "BE", "actor": "employer", "employmentRelationship": "employee",
                 "subcontractingRelationship": "contractor", "activity": "construction",
                 "worksiteValueExclVatCents": 50000000, "subcontractorCount": 1,
                 "exceptionApplies": False, "transitionalProvisionApplies": False}, **changes)


def fixtures(m):
    row = {
        "id": PID, "digest": m["propositionDigest"], "kind": m["kind"], "lifecycle": "ACTIVE",
        "formalStatus": "RESEARCH_REVIEWED", "evidenceValidation": "PASS", "graphValidation": "PASS",
        "reviewStatus": "PASSED", "factoryReady": True, "gateReasons": [], "negativeAssessments": [],
        "conflicts": [], "dimensions": dict(app.POSITIVE), "productRelevance": {"construction": "DIRECT"},
        "applicabilityScope": {"actor": "employer", "jurisdiction": "BE", "facts": ["synthetic"]},
        "actor": "employer", "legalValidity": {"applicationFrom": {"value": "2026-01-01"},
                                             "applicationUntil": {"value": "2027-01-01"}},
        "evidence": EVIDENCE[:], "successorIds": [],
    }
    assessment = {
        "id": m["assessmentId"], "propositionDigest": m["propositionDigest"],
        "asOf": DATE, "staleReasons": [], "temporalValidity": {"status": "VALID", "evaluatedAsOf": DATE},
        "qualifiedDimensions": sorted([*app.POSITIVE, "productRelevance/construction"]), "dependencyDigests": m["dependencyDigests"],
        "sourceDigests": m["sourceDigests"], "resultSha256": "d" * 64,
        "resultReference": "synthetic-result", "policyVersion": "test",
    }
    dep = dict(row, id=DEP, digest="b" * 64)
    meta = {"evidenceValidationPerformed": True, "policyVersion": "test", "baseCommit": "test-commit",
            "corpusDigest": "e" * 64, "sourceRegistryDigest": app.queue.sha([["example-act", "c" * 64]])}
    report = {"invalidResults": [], "invalidAssessments": [], "asOf": DATE,
              "domains": {"construction": "CURRENT"}, "temporalAttestations": {"invalid": []},
              "historyReconciliations": {"invalid": [], "entries": []}, "assessmentHistoryCandidates": [],
              "records": [{"propositionId": PID, "assessments": [assessment],
                           "assessmentReferences": {name: [m["assessmentId"]] for name in
                                                    assessment["qualifiedDimensions"]}}]}
    entry = {"mapping": m, "approval": {"mappingDigest": app.digest(m), "author": "synthetic-author",
              "reviewer": "synthetic-reviewer", "reviewReference": "synthetic-review",
              "reviewedOn": DATE, "policyVersion": "test"}}
    return row, assessment, dep, meta, report, entry


class Conditions(unittest.TestCase):
    def evaluate(self, **changes):
        return app.evaluate_mapping(mapping(), facts(**changes), DATE)

    def test_exact_threshold_and_subcontracting(self):
        self.assertEqual(self.evaluate()["state"], "APPLIES")
        self.assertEqual(self.evaluate(worksiteValueExclVatCents=49999999)["state"], "NOT_APPLICABLE")
        self.assertEqual(self.evaluate(subcontractorCount=0)["state"], "NOT_APPLICABLE")

    def test_actor_jurisdiction_and_activity(self):
        for field, value in (("actor", "worker"), ("jurisdiction", "FR"),
                             ("employmentRelationship", "self-employed"), ("activity", "cleaning"),
                             ("subcontractingRelationship", "client")):
            with self.subTest(field=field):
                self.assertEqual(self.evaluate(**{field: value})["state"], "NOT_APPLICABLE")

    def test_missing_and_invalid_facts(self):
        for value in (None, "UNKNOWN", "50000000", True, 50000000.0, -1):
            with self.subTest(value=value):
                result = self.evaluate(worksiteValueExclVatCents=value)
                self.assertEqual(result["state"], "UNKNOWN")
                self.assertNotIn("action", result)
                self.assertEqual(result["unknownFacts"], ["worksiteValueExclVatCents"])

    def test_exceptions_and_transitions(self):
        self.assertEqual(self.evaluate(exceptionApplies=True)["state"], "NOT_APPLICABLE")
        self.assertEqual(self.evaluate(exceptionApplies=None)["state"], "UNKNOWN")
        self.assertEqual(self.evaluate(transitionalProvisionApplies=True)["state"], "NOT_APPLICABLE")
        self.assertEqual(self.evaluate(transitionalProvisionApplies=None)["state"], "UNKNOWN")
        excluded = self.evaluate(jurisdiction="FR", exceptionApplies=None)
        self.assertEqual(excluded["state"], "NOT_APPLICABLE")
        self.assertEqual(excluded["unknownFacts"], ["exceptionApplies"])

    def test_dates_and_modalities(self):
        m = mapping()
        for kind in sorted(app.KINDS):
            m["kind"] = kind
            result = app.evaluate_mapping(m, facts(), DATE)
            self.assertEqual(result["kind"], kind)
            self.assertEqual(result["state"], "APPLIES")
        self.assertEqual(app.evaluate_mapping(m, facts(), "2027-01-01")["state"], "UNKNOWN")
        self.assertEqual(app.evaluate_mapping(m, facts(), "2026-01-01")["state"], "APPLIES")
        m["condition"] = compare("contractDate", "2026-07-01", "lt")
        self.assertEqual(app.evaluate_mapping(m, facts(contractDate="2026-06-30"), DATE)["state"], "APPLIES")
        self.assertEqual(app.evaluate_mapping(m, facts(contractDate="2026-02-30"), DATE)["state"], "UNKNOWN")

    def test_reviewed_calendar_deadline_and_unknown_compliance(self):
        m = mapping()
        m.update(kind="DEADLINE", timing={"eventField": "workStartDate", "calendarDays": -1})
        result = app.evaluate_mapping(m, facts(workStartDate="2026-12-20"), DATE)
        self.assertEqual(result["deadline"], "2026-12-19")
        self.assertEqual(result["compliance"], "UNKNOWN")
        for value in (None, "2026-02-30", "0001-01-01"):
            result = app.evaluate_mapping(m, facts(workStartDate=value), DATE)
            self.assertEqual(result["state"], "UNKNOWN")
            self.assertNotIn("action", result)
            self.assertNotIn("deadline", result)
            self.assertEqual(result["unknownFacts"], ["workStartDate"])
        self.assertEqual(app.evaluate_mapping(m, facts(exceptionApplies=True), DATE)["state"], "NOT_APPLICABLE")
        for timing in ({"eventField": "actor", "calendarDays": 1},
                       {"eventField": "workStartDate", "calendarDays": True},
                       {"eventField": "workStartDate", "calendarDays": 36601}):
            m["timing"] = timing
            with self.assertRaises(ValueError):
                app.evaluate_mapping(m, facts(), DATE)

    def test_three_valued_disjunction_and_negation(self):
        m = mapping()
        m["condition"] = {"op": "any", "args": [compare("actor", "employer"),
                                                {"op": "not", "arg": compare("activity", "cleaning")}]}
        self.assertEqual(app.evaluate_mapping(m, facts(activity=None), DATE)["state"], "APPLIES")
        self.assertEqual(app.evaluate_mapping(m, facts(actor="worker", activity=None), DATE)["state"], "UNKNOWN")

    def test_reject_malformed_even_in_false_branch(self):
        m = mapping()
        m["condition"]["args"].append({"op": "execute", "code": "anything"})
        with self.assertRaises(ValueError):
            app.evaluate_mapping(m, facts(jurisdiction="FR"), DATE)

    def test_deterministic_trace_and_digest(self):
        m = mapping()
        self.assertEqual(app.evaluate_mapping(m, facts(), DATE), app.evaluate_mapping(m, facts(), DATE))
        self.assertEqual(app.digest(m), app.digest(dict(reversed(list(m.items())))))
        changed = copy.deepcopy(m)
        changed["condition"]["args"][0]["value"] = "FR"
        self.assertNotEqual(app.digest(m), app.digest(changed))


class Admission(unittest.TestCase):
    def test_no_production_mapping(self):
        self.assertEqual(app.APPROVED_RULES, {})
        self.assertEqual(app.evaluate(".", PID, facts(), DATE)["reason"], "NO_INDEPENDENTLY_APPROVED_MAPPING")

    def run_case(self, change=None):
        m = mapping()
        row, assessment, dep, meta, report, entry = fixtures(m)
        ledger = {"findings": {}, "history": {}, "registry": {
            "example-act": {"sha256": "c" * 64, "status": "VERIFIED", "authority": "LEGISLATION"}}}
        if change:
            change(row, assessment, dep, meta, report, entry, ledger)
        with tempfile.TemporaryDirectory() as root, mock.patch.object(app, "APPROVED_RULES", {"synthetic": entry}), \
             mock.patch.object(app.quality, "build", return_value=report), \
             mock.patch.object(app.retrieval, "_from_fresh_report", return_value=(meta, [row, dep])), \
             mock.patch.object(app.rejection_inventory, "_load_results", return_value=([], [])), \
             mock.patch.object(app.queue, "base_commit", return_value="test-commit"), \
             mock.patch.object(app.queue, "read_sources", return_value=ledger["registry"]), \
             mock.patch.object(app.trusted_retrieval, "_finding_blocks", return_value=ledger["findings"]), \
             mock.patch.object(app.trusted_retrieval, "_history_blocks", return_value=ledger["history"]):
            return app.evaluate(pathlib.Path(root), "synthetic", facts(), DATE)

    def test_canonical_lowercase_proposition_kind(self):
        result = self.run_case(lambda r,a,d,m,p,e,l: r.update(kind="obligation"))
        self.assertEqual(result["state"], "APPLIES")

    def test_approved_exact_mapping_provenance(self):
        result = self.run_case()
        self.assertEqual(result["state"], "APPLIES")
        self.assertEqual(result["provenance"]["propositionDigest"], "a" * 64)
        self.assertEqual(result["provenance"]["assessmentResultDigest"], "d" * 64)
        self.assertEqual(result["provenance"]["evidence"], EVIDENCE)
        self.assertEqual(result["provenance"]["authoritativeEvidence"], EVIDENCE)
        self.assertEqual(result["provenance"]["assessmentResultReference"], "synthetic-result")

    @staticmethod
    def multi_binding(row, assessment, dep, meta, report, entry, ledger):
        mapping = entry["mapping"]
        first = mapping.pop("assessmentId")
        second = "qa-other"
        mapping["assessmentIds"] = [first, second]
        other = copy.deepcopy(assessment)
        other.update(id=second, resultSha256="9" * 64, resultReference="synthetic-other-result",
                     qualifiedDimensions=["legalForce", "productRelevance/construction"],
                     sourceDigests={"example-other-act": "8" * 64})
        assessment["qualifiedDimensions"] = sorted(set(assessment["qualifiedDimensions"])
                                                   - {"legalForce", "productRelevance/construction"})
        assessment["dependencyDigests"] = {}
        mapping["sourceDigests"] = {"example-act": "c" * 64, "example-other-act": "8" * 64}
        record = report["records"][0]
        record["assessments"].append(other)
        record["assessmentReferences"]["legalForce"] = [second]
        record["assessmentReferences"]["productRelevance/construction"] = [second]
        ledger["registry"]["example-other-act"] = {"sha256": "8" * 64, "status": "VERIFIED",
                                                   "authority": "LEGISLATION"}
        meta["sourceRegistryDigest"] = app.queue.sha(sorted(
            [sid, source["sha256"]] for sid, source in ledger["registry"].items()))
        entry["approval"]["mappingDigest"] = app.digest(mapping)

    def test_complementary_assessment_bindings(self):
        result = self.run_case(self.multi_binding)
        self.assertEqual(result["state"], "APPLIES")
        provenance = result["provenance"]
        self.assertEqual(provenance["assessmentIds"], ["qa-example", "qa-other"])
        self.assertNotIn("assessmentId", provenance)
        self.assertNotIn("assessmentResultDigest", provenance)
        self.assertEqual(provenance["assessmentReferences"]["legalForce"], ["qa-other"])
        self.assertEqual(provenance["assessmentReferences"]["correctness"], ["qa-example"])
        self.assertEqual([a["resultDigest"] for a in provenance["assessments"]], ["d" * 64, "9" * 64])
        self.assertEqual(provenance["sourceDigests"], {"example-act": "c" * 64, "example-other-act": "8" * 64})
        self.assertEqual(provenance["dependencyDigests"], {DEP: "b" * 64})

    def test_agreeing_references_are_all_required(self):
        def agree(r, a, d, m, p, e, l):
            self.multi_binding(r, a, d, m, p, e, l)
            a["qualifiedDimensions"].append("legalForce")
            p["records"][0]["assessmentReferences"]["legalForce"] = ["qa-example", "qa-other"]
        result = self.run_case(agree)
        self.assertEqual(result["state"], "APPLIES")
        self.assertEqual(result["provenance"]["assessmentReferences"]["legalForce"], ["qa-example", "qa-other"])

    def test_multi_binding_fails_closed(self):
        changes = [
            lambda r,a,d,m,p,e,l: p["records"][0]["assessments"].pop(),
            lambda r,a,d,m,p,e,l: p["records"][0]["assessments"][1].update(staleReasons=["STALE"]),
            lambda r,a,d,m,p,e,l: p["records"][0]["assessments"][1].update(policyVersion="old"),
            lambda r,a,d,m,p,e,l: p["records"][0]["assessments"][1].update(propositionDigest="0" * 64),
            lambda r,a,d,m,p,e,l: p["records"][0]["assessments"][1].update(resultSha256="invalid"),
            lambda r,a,d,m,p,e,l: p["records"][0]["assessments"][1]["qualifiedDimensions"].remove("legalForce"),
            lambda r,a,d,m,p,e,l: p["records"][0]["assessmentReferences"].update(legalForce=["unbound"]),
            lambda r,a,d,m,p,e,l: p["records"][0]["assessmentReferences"].update(correctness=["qa-example", "unbound"]),
            lambda r,a,d,m,p,e,l: p["records"][0]["assessments"][1]["sourceDigests"].update({"example-act": "0" * 64}),
            lambda r,a,d,m,p,e,l: p["records"][0]["assessments"][1].update(dependencyDigests={}),
            lambda r,a,d,m,p,e,l: p["records"][0]["assessments"][1].update(sourceDigests={}),
            lambda r,a,d,m,p,e,l: p["records"][0]["assessments"].append(copy.deepcopy(a)),
            lambda r,a,d,m,p,e,l: r.update(conflicts=["legalForce"]),
        ]
        for change in changes:
            def setup(r, a, d, m, p, e, l):
                self.multi_binding(r, a, d, m, p, e, l)
                change(r, a, d, m, p, e, l)
            with self.subTest(change=change):
                result = self.run_case(setup)
                self.assertEqual(result["state"], "UNKNOWN")
                self.assertEqual(result["reason"], "PROPOSITION_NOT_ELIGIBLE")
                self.assertNotIn("action", result)

    def test_mapping_assessment_id_contract(self):
        for ids in ([], ["qa-example"], ["qa-other", "qa-example"],
                    ["qa-example", "qa-example"], ["qa-example", None], "qa-example"):
            with self.subTest(ids=ids):
                m = mapping()
                del m["assessmentId"]
                m["assessmentIds"] = ids
                with self.assertRaises(ValueError):
                    app.check_mapping(m)
        m = mapping()
        m["assessmentIds"] = ["qa-example", "qa-other"]
        with self.assertRaises(ValueError):
            app.check_mapping(m)

    def test_dependency_boundaries(self):
        _, _, dep, _, _, _ = fixtures(mapping())
        self.assertTrue(app.dependency_in_force(dep, DATE))
        for key, boundary in (("entryIntoForce", "2026-12-20"), ("applicationFrom", "2026-12-20"),
                              ("applicationUntil", DATE), ("repeal", DATE)):
            with self.subTest(key=key):
                changed = dict(dep, legalValidity={key: {"value": boundary}})
                self.assertFalse(app.dependency_in_force(changed, DATE))

    def test_admission_failures(self):
        cases = [
            (lambda r,a,d,m,p,e,l: r.update(digest="0" * 64), "PROPOSITION_NOT_ELIGIBLE"),
            (lambda r,a,d,m,p,e,l: r.update(conflicts=["correctness"]), "PROPOSITION_NOT_ELIGIBLE"),
            (lambda r,a,d,m,p,e,l: r.update(evidenceValidation="FAIL"), "PROPOSITION_NOT_ELIGIBLE"),
            (lambda r,a,d,m,p,e,l: r.update(formalStatus="REJECTED"), "PROPOSITION_NOT_ELIGIBLE"),
            (lambda r,a,d,m,p,e,l: r["dimensions"].update(applicability="UNKNOWN"), "PROPOSITION_NOT_ELIGIBLE"),
            (lambda r,a,d,m,p,e,l: a.update(staleReasons=["TEMPORAL_COVERAGE_UNKNOWN"]), "PROPOSITION_NOT_ELIGIBLE"),
            (lambda r,a,d,m,p,e,l: a.update(sourceDigests={"example-act": "0" * 64}), "PROPOSITION_NOT_ELIGIBLE"),
            (lambda r,a,d,m,p,e,l: d.update(digest="0" * 64), "DEPENDENCY_NOT_VERIFIED"),
            (lambda r,a,d,m,p,e,l: m.update(evidenceValidationPerformed=False), "FACTORY_PROJECTION_UNVERIFIED"),
            (lambda r,a,d,m,p,e,l: e["approval"].update(reviewer="synthetic-author"), "SEMANTIC_APPROVAL_MISMATCH"),
            (lambda r,a,d,m,p,e,l: e["mapping"].update(action="changed"), "SEMANTIC_APPROVAL_MISMATCH"),
            (lambda r,a,d,m,p,e,l: l["findings"].update({PID: ["MATERIAL_FINDING_NOT_VERIFIED_CLOSED:synthetic"]}),
             "UNRESOLVED_MATERIAL_FINDING"),
            (lambda r,a,d,m,p,e,l: l["history"].update({DEP: ["UNRECONCILED_HISTORY:REVIEW"]}),
             "UNRECONCILED_ASSESSMENT_HISTORY"),
            (lambda r,a,d,m,p,e,l: a.update(policyVersion="old"), "PROPOSITION_NOT_ELIGIBLE"),
            (lambda r,a,d,m,p,e,l: p["records"][0]["assessmentReferences"].update(correctness=["other"]),
             "PROPOSITION_NOT_ELIGIBLE"),
            (lambda r,a,d,m,p,e,l: p["temporalAttestations"]["invalid"].append("invalid"),
             "FACTORY_PROJECTION_UNVERIFIED"),
            (lambda r,a,d,m,p,e,l: p["historyReconciliations"]["invalid"].append("invalid"),
             "FACTORY_PROJECTION_UNVERIFIED"),
            (lambda r,a,d,m,p,e,l: m.update(baseCommit="changed"), "FACTORY_PROJECTION_UNVERIFIED"),
            (lambda r,a,d,m,p,e,l: l["registry"]["example-act"].update(status="UNKNOWN"),
             "SOURCE_BINDING_UNVERIFIED"),
            (lambda r,a,d,m,p,e,l: l["registry"]["example-act"].update(authority="GUIDANCE"),
             "AUTHORITATIVE_PASSAGE_REQUIRED"),
            (lambda r,a,d,m,p,e,l: l["registry"]["example-act"].update(sha256="0" * 64),
             "SOURCE_REGISTRY_CHANGED"),
            (lambda r,a,d,m,p,e,l: d.update(legalValidity={"applicationFrom": {"value": "2027-01-01"}}),
             "DEPENDENCY_NOT_VERIFIED"),
        ]
        for change, reason in cases:
            with self.subTest(reason=reason):
                result = self.run_case(change)
                self.assertEqual(result["state"], "UNKNOWN")
                self.assertEqual(result["reason"], reason)
                self.assertNotIn("action", result)



class SemanticReceipt(unittest.TestCase):
    def fixture(self):
        from legalfactory import semantic_mapping as sm
        m = mapping()
        p = {"mapping": m, "mappingDigest": app.digest(m), "authorSession": "mapping-author",
             "policyVersion": "test"}
        r = {"actor": {"sessionId": "reviewer", "role": "REVIEWER"}, "protocolVersion": "1.1.0",
             "phase": "FINAL_REVIEW", "policyVersion": "test", "startedAt": DATE + "T10:00:00Z",
             "completedAt": DATE + "T11:00:00Z", "assigned": [PID],
             "items": [{"propositionId": PID, "inputSha256": m["propositionDigest"], "disposition": "PASS",
                        "attestation": {"evidenceRead": True, "contextRead": True, "applicability": "CONFIRMED"},
                        "dependencyDigests": m["dependencyDigests"], "findings": [],
                        "passages": [{"passageId": "example-passage"}]}],
             "checks": [{"command": "semantic-mapping:" + app.digest(p), "kind": "OTHER", "result": "PASS",
                         "detail": __import__("json").dumps({k: "synthetic reasoning" for k in sm.REVIEW_DIMENSIONS})}]}
        return sm, p, r

    def test_exact_independent_semantic_review(self):
        sm, p, r = self.fixture()
        self.assertEqual(set(sm.review(p, r, "reviewer", DATE + "T09:00:00Z", DATE)), set(sm.REVIEW_DIMENSIONS))
        for change in (
                lambda p, r: p.update(authorSession="reviewer"),
                lambda p, r: p["mapping"].update(action="changed"),
                lambda p, r: r["checks"].clear(),
                lambda p, r: r["checks"][0].update(detail="{}"),
                lambda p, r: r["items"][0]["passages"].clear(),
                lambda p, r: r["items"][0]["attestation"].update(applicability="NOT_CHECKED"),
                lambda p, r: r.update(startedAt=DATE + "T08:00:00Z")):
            sm, p, r = self.fixture()
            change(p, r)
            with self.assertRaises(ValueError):
                sm.review(p, r, "reviewer", DATE + "T09:00:00Z", DATE)


if __name__ == "__main__":
    unittest.main()
