#!/usr/bin/env python3
"""Tests for LR7 quality assessments, projection, rejection inventory and retrieval (ADR 0061). Synthetic data only."""
import copy
import json
import pathlib
import sys
import tempfile
import unittest

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from legalfactory import inventory, protocol, quality, retrieval  # noqa: E402

ROOT = pathlib.Path(__file__).resolve().parents[1]
PID = "lk-11111111-1111-4111-8111-111111111111"
DEP = "lk-22222222-2222-4222-8222-222222222222"
OTHER = "lk-33333333-3333-4333-8333-333333333333"
D1, D2, D3 = "a" * 64, "b" * 64, "c" * 64
DOMAINS = quality.load_domains(ROOT)


def assessment(session="assessor-a", items=None, family="Opus"):
    item = {"propositionId": PID, "propositionSha256": D1, "digestVersion": "2", "dependencyDigests": {},
            "dimensions": {"correctness": {"value": "CORRECT", "rationale": "text read", "evidenceIds": ["e1"]},
                           "productRelevance": {"construction": {"value": "CONTEXTUAL", "rationale": "binds the RSZ"}}},
            "remediation": "CONTEXT_CLASSIFICATION", "passages": ["p-" + "0" * 24],
            "rejection": {"category": "ACTOR_OUTSIDE_DOMAIN", "rationale": "binds an authority"}}
    a = {"schemaVersion": "1.0.0", "assessmentId": "", "assessor": {"family": family, "sessionId": session},
         "baseCommit": "f" * 40, "asOf": "2026-12-12", "policyVersion": "2.1.0",
         "startedAt": "2026-12-12T10:00:00Z", "completedAt": "2026-12-12T10:30:00Z",
         "items": items if items is not None else [item]}
    return quality.finalise(a)


def rec(status="REJECTED", ready=False, digest=D1, lifecycle="ACTIVE", reasons=None, structural="PASS", stale=False,
        relationships=()):
    return {"id": PID, "digest": digest, "status": status, "ready": ready, "lifecycle": lifecycle,
            "reasons": reasons if reasons is not None else ([] if ready else ["needs an independent PASS"]),
            "structural": structural, "graph": "PASS", "applicability": "UNVERIFIED", "gatePolicy": "2.1.0" if ready else None,
            "successorIds": [], "stale": stale, "relationships": list(relationships), "gatePriority": "P0",
            "regulatoryIds": [], "authorities": ["LEGISLATION"], "sourceDrift": []}


def prop(**more):
    p = {"id": PID, "title": "Synthetic rule", "actor": {"text": "RSZ"}, "action": {"text": "keeps data"},
         "jurisdiction": "BE", "evidence": [{"id": "e1", "sourceId": "src", "passageId": "p-" + "0" * 24}]}
    p.update(more)
    return p


def project(r, entries, p=None, results=(), digests=None, as_of="2026-12-12"):
    return quality.project(r, p or prop(), list(results), [("x.json", a) for a in entries],
                           digests or {PID: r["digest"], DEP: D2}, as_of, DOMAINS)


class Subcodes(unittest.TestCase):
    def finding(self, **more):
        f = {"id": "f1", "code": "MODALITY", "severity": "MINOR", "path": "/action", "explanation": "x",
             "resolution": "OPEN", "subcode": "INCORRECT_INTERPRETATION"}
        f.update(more)
        return f

    def test_subcode_under_its_primary_code(self):
        protocol.validate_finding(self.finding(), "f", {"version": "1.1.0", "phase": "INITIAL_REVIEW"})

    def test_subcode_under_wrong_code_refused(self):
        with self.assertRaises(protocol.ProtocolError):
            protocol.validate_finding(self.finding(code="ACTOR"), "f", {"version": "1.1.0", "phase": "INITIAL_REVIEW"})

    def test_contradictory_sources_has_two_primary_codes(self):
        for code in ("EVIDENCE", "AUTHORITY"):
            protocol.validate_finding(self.finding(code=code, subcode="CONTRADICTORY_SOURCES"), "f",
                                      {"version": "1.1.0", "phase": "INITIAL_REVIEW"})

    def test_legacy_results_take_no_subcode_and_stay_valid(self):
        legacy = self.finding()
        with self.assertRaises(protocol.ProtocolError):
            protocol.validate_finding(legacy, "f", None)
        del legacy["subcode"]
        protocol.validate_finding(legacy, "f", None)

    def test_every_subcode_maps_to_existing_codes(self):
        for sub, codes in protocol.SUBCODES.items():
            self.assertTrue(set(codes) <= set(protocol.FINDING_CODES), sub)


class Assessments(unittest.TestCase):
    def test_valid_record_and_content_id(self):
        a = assessment()
        quality.validate_assessment(a, DOMAINS)
        changed = copy.deepcopy(a)
        changed["items"][0]["remediation"] = "NONE"
        with self.assertRaises(quality.AssessmentError):
            quality.validate_assessment(changed, DOMAINS)  # the ID no longer matches the content

    def bad(self, mutate):
        a = assessment()
        mutate(a["items"][0])
        with self.assertRaises(quality.AssessmentError):
            quality.validate_assessment(quality.finalise(a), DOMAINS)

    def test_positive_value_needs_evidence(self):
        self.bad(lambda i: i["dimensions"]["correctness"].pop("evidenceIds"))

    def test_missing_needs_missing_sources(self):
        self.bad(lambda i: i["dimensions"].update(evidenceCompleteness={"value": "MISSING", "rationale": "x"}))

    def test_relevance_finding_cannot_be_major(self):
        self.bad(lambda i: i.update(findings=[{"id": "f1", "code": "RELEVANCE", "severity": "MAJOR", "path": "/",
                                               "explanation": "outside construction"}]))

    def test_duplicate_names_canonical(self):
        self.bad(lambda i: i["dimensions"].update(uniqueness={"value": "DUPLICATE", "rationale": "x"}))

    def test_unknown_domain_and_category_refused(self):
        self.bad(lambda i: i["dimensions"]["productRelevance"].update(mining={"value": "DIRECT", "rationale": "x"}))
        self.bad(lambda i: i["rejection"].update(category="IRRELEVANT"))

    def test_only_construction_is_current(self):
        self.assertEqual([d for d, v in DOMAINS.items() if v["status"] == "CURRENT"], ["construction"])

    def test_load_rejects_wrong_file_name(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = pathlib.Path(tmp)
            (root / quality.DOMAINS_FILE).parent.mkdir(parents=True)
            (root / quality.DOMAINS_FILE).write_bytes((ROOT / quality.DOMAINS_FILE).read_bytes())
            d = root / quality.ASSESSMENTS
            d.mkdir(parents=True)
            a = assessment()
            (d / "wrong.json").write_text(json.dumps(a))
            (d / f"{a['assessmentId']}.json").write_text(json.dumps(a))
            entries, errors = quality.load_assessments(root)
            self.assertEqual(len(entries), 1)
            self.assertEqual(errors[0]["file"], "wrong.json")


class Projection(unittest.TestCase):
    def test_scope_only_rejection_is_not_a_legal_defect(self):
        q = project(rec(), [assessment()])
        self.assertEqual(q["rejection"], {"category": "ACTOR_OUTSIDE_DOMAIN", "verified": True, "legalDefect": False,
                                          "sources": [assessment()["assessmentId"]]})
        self.assertEqual(q["dimensions"]["correctness"]["value"], "CORRECT")
        self.assertEqual(q["productRelevance"]["construction"]["value"], "CONTEXTUAL")
        self.assertEqual(q["productRelevance"]["cleaning"]["value"], "UNKNOWN")  # absence is unknown, not irrelevant

    def test_rejected_stays_restricted_even_when_correct(self):
        q = project(rec(), [assessment()])
        self.assertEqual(q["mode"], "RESTRICTED")
        self.assertTrue(any("REJECTED" in r for r in q["modeReasons"]))

    def test_unassessed_rejection_is_unknown_not_verified(self):
        q = project(rec(), [])
        self.assertEqual(q["rejection"]["category"], "UNKNOWN")
        self.assertFalse(q["rejection"]["verified"])
        self.assertEqual(q["dimensions"]["correctness"]["value"], "UNVERIFIED")

    def test_changed_digest_makes_assessment_stale(self):
        a = assessment()
        q = project(rec(digest=D3), [a])
        self.assertEqual(q["assessments"], [])
        self.assertEqual(q["staleAssessments"], [a["assessmentId"]])
        self.assertFalse(q["rejection"]["verified"])

    def test_changed_dependency_makes_assessment_stale(self):
        a = assessment()
        a["items"][0]["dependencyDigests"] = {DEP: D2}
        a = quality.finalise(a)
        self.assertEqual(project(rec(), [a])["assessments"], [a["assessmentId"]])
        q = project(rec(), [a], digests={PID: D1, DEP: D3})
        self.assertEqual(q["staleAssessments"], [a["assessmentId"]])

    def test_disagreement_is_visible_not_last_writer_wins(self):
        b = assessment("assessor-b")
        b["items"][0]["dimensions"]["correctness"] = {"value": "INCORRECT", "rationale": "misread"}
        b["items"][0]["rejection"]["category"] = "INCORRECT_INTERPRETATION"
        q = project(rec(), [assessment(), quality.finalise(b)])
        self.assertEqual(q["dimensions"]["correctness"]["value"], "DISPUTED")
        self.assertEqual(q["rejection"]["category"], "UNKNOWN")
        self.assertEqual({c["dimension"] for c in q["conflicts"]}, {"correctness", "rejection"})
        self.assertIsNone(q["rejection"]["legalDefect"])

    def test_category_conflict_with_shared_no_defect_verdict(self):
        b = assessment("assessor-b")
        b["items"][0]["rejection"]["category"] = "HISTORICAL_ONLY"
        q = project(rec(), [assessment(), quality.finalise(b)])
        self.assertEqual(q["rejection"]["category"], "UNKNOWN")
        self.assertFalse(q["rejection"]["verified"])
        self.assertIs(q["rejection"]["legalDefect"], False)

    def test_independent_adjudication_resolves_a_conflict(self):
        a = assessment()
        b = assessment("assessor-b")
        b["items"][0]["rejection"]["category"] = "HISTORICAL_ONLY"
        b = quality.finalise(b)
        c = assessment("adjudicator-c")
        c["items"][0]["adjudicates"] = {"assessmentIds": [a["assessmentId"], b["assessmentId"]],
                                        "rationale": "the article binds the RSZ; its dates are still running"}
        c = quality.finalise(c)
        quality.validate_assessment(c, DOMAINS)
        q = project(rec(), [a, b, c])
        self.assertEqual(q["rejection"]["category"], "ACTOR_OUTSIDE_DOMAIN")
        self.assertTrue(q["rejection"]["verified"])
        self.assertEqual(q["conflicts"], [])
        self.assertEqual(q["adjudications"][0]["adjudicated"], sorted([a["assessmentId"], b["assessmentId"]]))

    def test_session_cannot_adjudicate_itself(self):
        a = assessment()
        b = assessment("assessor-b")
        b["items"][0]["rejection"]["category"] = "HISTORICAL_ONLY"
        b["items"][0]["adjudicates"] = {"assessmentIds": [a["assessmentId"]], "rationale": "mine wins"}
        q = project(rec(), [a, quality.finalise(b)])
        self.assertEqual(q["rejection"]["category"], "UNKNOWN")
        self.assertEqual(q["adjudications"], [])

    def test_agreement_of_two_sessions(self):
        q = project(rec(), [assessment(), assessment("assessor-b")])
        self.assertEqual(q["dimensions"]["correctness"]["basis"], "ASSESSMENT")
        self.assertEqual(len(q["assessments"]), 2)

    def test_author_of_the_revision_is_not_counted(self):
        improvement = {"phase": "IMPROVEMENT", "actor": {"sessionId": "assessor-a", "role": "IMPROVER", "family": "Opus"},
                       "completedAt": "2026-12-12T09:00:00Z", "items": [
                           {"propositionId": PID, "inputSha256": D3, "outputSha256": D1, "findings": [], "passages": [],
                            "disposition": "CORRECT"}], "blocked": [], "protocolVersion": "1.1.0"}
        q = project(rec(), [assessment()], results=[improvement])
        self.assertEqual(q["assessments"], [])

    def test_machine_defect_not_overridden_by_positive_assessment(self):
        a = assessment()
        a["items"][0]["dimensions"]["atomicity"] = {"value": "ATOMIC", "rationale": "x", "evidenceIds": ["e1"]}
        q = project(rec(lifecycle="SPLIT"), [quality.finalise(a)])
        self.assertEqual(q["dimensions"]["atomicity"]["value"], "COMPOUND")
        self.assertTrue(any(c["dimension"] == "atomicity" for c in q["conflicts"]))


class Modes(unittest.TestCase):
    validity = {"legalValidity": {"applicationFrom": {"status": "KNOWN", "value": "2020-01-01", "evidenceIds": ["e1"]},
                                  "applicationUntil": {"status": "OPEN_ENDED"}, "verifiedOn": "2026-12-01"}}

    def test_ready_in_force_is_actionable(self):
        q = project(rec(status="RESEARCH_REVIEWED", ready=True), [], p=prop(**self.validity))
        self.assertEqual(q["mode"], "ACTIONABLE")

    def test_unknown_force_is_restricted(self):
        q = project(rec(status="RESEARCH_REVIEWED", ready=True), [])
        self.assertEqual(q["mode"], "RESTRICTED")
        self.assertTrue(q["modeReasons"][0].startswith("legal force UNKNOWN"))

    def test_future_and_expired(self):
        future = {"legalValidity": {"applicationFrom": {"status": "KNOWN", "value": "2027-01-01", "evidenceIds": ["e1"]},
                                    "verifiedOn": "2026-12-01"}}
        self.assertEqual(project(rec(status="RESEARCH_REVIEWED", ready=True), [], p=prop(**future))["mode"], "CONTEXTUAL")
        expired = {"legalValidity": {"applicationUntil": {"status": "KNOWN", "value": "2025-01-01", "evidenceIds": ["e1"]},
                                     "verifiedOn": "2026-12-01"}}
        self.assertEqual(project(rec(status="RESEARCH_REVIEWED", ready=True), [], p=prop(**expired))["mode"], "HISTORICAL")

    def test_contextual_relevance_is_labelled(self):
        a = assessment()
        del a["items"][0]["rejection"]
        q = project(rec(status="RESEARCH_REVIEWED", ready=True), [quality.finalise(a)], p=prop(**self.validity))
        self.assertEqual(q["mode"], "CONTEXTUAL")

    def test_stale_disputed_or_failed_never_actionable(self):
        self.assertEqual(project(rec(status="RESEARCH_REVIEWED", stale=True), [], p=prop(**self.validity))["mode"],
                         "RESTRICTED")
        items = []
        for session, value in (("assessor-a", "CORRECT"), ("assessor-b", "INCORRECT")):
            a = assessment(session)
            del a["items"][0]["rejection"]
            a["items"][0]["dimensions"]["correctness"] = {"value": value, "rationale": "read", "evidenceIds": ["e1"]}
            items.append(quality.finalise(a))
        q = project(rec(status="RESEARCH_REVIEWED", ready=True), items, p=prop(**self.validity))
        self.assertEqual(q["dimensions"]["correctness"]["value"], "DISPUTED")
        self.assertEqual(q["mode"], "RESTRICTED")

    def test_superseded_points_to_successors(self):
        q = project(rec(status="RESEARCH_REVIEWED", lifecycle="SUPERSEDED"), [])
        self.assertEqual(q["mode"], "RESTRICTED")


class Inventory(unittest.TestCase):
    def test_suggestions(self):
        cases = {
            "The quotes are exact, but it binds only the RSZ and gives a company running Flie nothing to do.":
                "ACTOR_OUTSIDE_DOMAIN",
            "Art. 5 is quoted correctly; rejected as of no use to a company running Flie.": "OUTSIDE_PRODUCT_SCOPE",
            "The quotes match, but they are long-past start dates.": "HISTORICAL_ONLY",
            "The proposition misreads the text: the duty is the client's.": "INCORRECT_INTERPRETATION",
            "Reviewed.": "UNKNOWN",
        }
        for notes, expected in cases.items():
            self.assertEqual(inventory.suggest(notes)[0], expected, notes)

    def test_suggestion_is_never_a_verification(self):
        snap = {"records": {PID: rec()}, "raw": {PID: prop(review={"notes": "of no use to a company running Flie"})}}
        inv = inventory.build(snap)
        self.assertEqual(inv["records"][0]["suggestion"]["category"], "OUTSIDE_PRODUCT_SCOPE")
        self.assertFalse(inv["records"][0]["verified"]["verified"])
        self.assertEqual(inv["counts"]["verifiedRecords"], 0)


class Retrieval(unittest.TestCase):
    def rows(self):
        base = {"id": PID, "digest": D1, "kind": "obligation", "title": "Employer keeps attendance register",
                "actor": "Employer", "action": "keeps", "jurisdiction": "BE", "authorityType": "LEGISLATION",
                "authorities": ["LEGISLATION"], "priority": "P0", "regulatoryIds": ["REG-x"], "status": "RESEARCH_REVIEWED",
                "lifecycle": "ACTIVE", "successorIds": [], "ready": True, "readinessReasons": [], "structural": "PASS",
                "graph": "PASS", "legalValidity": Modes.validity["legalValidity"],
                "dimensions": {"correctness": "CORRECT"}, "productRelevance": {"construction": "DIRECT"},
                "reviewStatus": "PASSED", "rejection": None, "conflicts": False, "openMaterialFindings": 0,
                "assessmentMaterialFindings": 0, "assessments": [], "remediation": [],
                "relationships": [{"type": "DEPENDS_ON", "target": OTHER}], "evidence": ["src#p-" + "0" * 24]}
        rejected = dict(base, id=OTHER, title="Authority keeps register", actor="RSZ", status="REJECTED", ready=False,
                        reviewStatus="FAILED", rejection={"category": "ACTOR_OUTSIDE_DOMAIN", "verified": True},
                        relationships=[], productRelevance={"construction": "CONTEXTUAL"})
        return [base, rejected]

    def test_rejected_record_never_in_default_modes(self):
        found = retrieval.query(self.rows(), "2026-12-12", text="register")
        self.assertEqual([r["id"] for r in found], [PID])
        self.assertEqual(found[0]["mode"], "ACTIONABLE")
        restricted = retrieval.query(self.rows(), "2026-12-12", modes=("RESTRICTED",))
        self.assertEqual([r["id"] for r in restricted], [OTHER])

    def test_filters_and_date(self):
        rows = self.rows()
        self.assertEqual(retrieval.query(rows, "2026-12-12", actor="rsz", modes=quality.RETRIEVAL_MODES)[0]["id"], OTHER)
        self.assertEqual(retrieval.query(rows, "2019-01-01", modes=("ACTIONABLE",)), [])  # not yet applicable
        self.assertEqual(retrieval.query(rows, "2019-01-01", modes=("CONTEXTUAL",))[0]["modeReasons"],
                         ["applies after 2019-01-01"])
        self.assertEqual(len(retrieval.query(rows, "2026-12-12", where={"construction": "DIRECT"})), 1)

    def test_navigation_both_directions(self):
        n = retrieval.neighbours(self.rows(), OTHER)
        self.assertEqual(n["incoming"][0]["from"]["id"], PID)
        self.assertEqual(retrieval.neighbours(self.rows(), PID)["outgoing"][0]["to"]["id"], OTHER)

    def test_index_bytes_are_deterministic(self):
        self.assertEqual(retrieval.dumps(self.rows()), retrieval.dumps(copy.deepcopy(self.rows())))


if __name__ == "__main__":
    unittest.main()
