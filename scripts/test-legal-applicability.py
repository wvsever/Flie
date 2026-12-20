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
    }
    dep = dict(row, id=DEP, digest="b" * 64)
    meta = {"evidenceValidationPerformed": True, "policyVersion": "test", "baseCommit": "test-commit",
            "corpusDigest": "e" * 64, "sourceRegistryDigest": "f" * 64}
    report = {"invalidResults": [], "invalidAssessments": [],
              "records": [{"propositionId": PID, "assessments": [assessment]}]}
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

    def test_exceptions_and_transitions(self):
        self.assertEqual(self.evaluate(exceptionApplies=True)["state"], "NOT_APPLICABLE")
        self.assertEqual(self.evaluate(exceptionApplies=None)["state"], "UNKNOWN")
        self.assertEqual(self.evaluate(transitionalProvisionApplies=True)["state"], "NOT_APPLICABLE")
        self.assertEqual(self.evaluate(transitionalProvisionApplies=None)["state"], "UNKNOWN")
        self.assertEqual(self.evaluate(jurisdiction="FR", exceptionApplies=None)["state"], "NOT_APPLICABLE")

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
        ledger = {"observations": []}
        if change:
            change(row, assessment, dep, meta, report, entry, ledger)
        with tempfile.TemporaryDirectory() as root, mock.patch.object(app, "APPROVED_RULES", {"synthetic": entry}), \
             mock.patch.object(app.quality, "build", return_value=report), \
             mock.patch.object(app.retrieval, "_from_fresh_report", return_value=(meta, [row, dep])), \
             mock.patch.object(app.rejection_inventory, "_load_results", return_value=([], [])), \
             mock.patch.object(app.finding_ledger, "build", return_value=ledger):
            return app.evaluate(pathlib.Path(root), "synthetic", facts(), DATE)

    def test_approved_exact_mapping_provenance(self):
        result = self.run_case()
        self.assertEqual(result["state"], "APPLIES")
        self.assertEqual(result["provenance"]["propositionDigest"], "a" * 64)
        self.assertEqual(result["provenance"]["assessmentResultDigest"], "d" * 64)
        self.assertEqual(result["provenance"]["evidence"], EVIDENCE)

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
            (lambda r,a,d,m,p,e,l: l["observations"].append({"propositionId": PID, "closureVerified": False}),
             "UNRESOLVED_MATERIAL_FINDING"),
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
