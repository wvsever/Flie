#!/usr/bin/env python3
"""Synthetic temporal regression diagnostics; no corpus, network or legal approvals."""
import copy
import datetime
import unittest

from legalfactory import temporal_regression as tr

BASE = "2026-12-19"


def offset(days):
    return (datetime.date.fromisoformat(BASE) + datetime.timedelta(days=days)).isoformat()


def assessment(ident, as_of, reasons=(), until=None, boundaries=None, metadata=True):
    return {
        "id": ident, "staleReasons": list(reasons),
        "propositionDigest": "p", "sourceDigests": {"source": "s"},
        "dependencyDigests": {"dep": "d"}, "policyVersion": "1",
        "resultSha256": "r", "temporalValidity": {
            "evaluatedAsOf": as_of, "status": "REASSESS" if reasons else "VALID",
            "reasons": list(reasons), "boundaries": boundaries or [],
            "evidenceBoundReuseInterval": None if reasons else {"from": BASE, "until": until},
        } if metadata else None,
    }


def snapshot(days=0, assessments=None, *, corpus=None, engine=None, captured=None,
             attestations=None, dates=None, invalid=None):
    date = offset(days)
    if assessments is None:
        assessments = [assessment("a", date)]
    records = [{"propositionId": "p1", "assessments": assessments}]
    report = {
        "asOf": date, "baseCommit": "c", "evidenceValidationPerformed": True,
        "ledgerProvided": False, "records": records,
        "invalidAssessments": invalid or [], "invalidResults": [],
        "temporalAttestations": {"entries": attestations or [], "invalid": []},
    }
    return tr.snapshot(report, corpus or {"source": "s"}, engine or {"engine": "e"},
                       captured or date, dates or {})


class TemporalRegressionTests(unittest.TestCase):
    def test_identical_corpus_same_date_engine_regression(self):
        before = snapshot(assessments=[assessment(str(i), BASE) for i in range(20)])
        after = snapshot(assessments=[
            assessment(str(i), BASE, ("TEMPORAL_VERIFICATION_UNKNOWN",)) for i in range(20)
        ], engine={"engine": "new"})
        report = tr.compare(before, after)
        self.assertTrue(report["sameCorpus"])
        self.assertFalse(report["sameEngine"])
        self.assertEqual(report["massInvalidation"], "INVESTIGATE")
        self.assertEqual(report["lostAssessments"], 20)
        self.assertEqual(report["lostPropositions"], 1)
        self.assertEqual(report["lossCategories"], {"MISSING_OR_UNVERIFIED_METADATA": 20})
        self.assertEqual(report["lossFraction"], 1.0)

    def test_half_open_recorded_boundary(self):
        boundaries = [{"date": offset(7), "kind": "AMENDMENT", "propositionId": "dep"}]
        before = snapshot(assessments=[assessment("a", BASE, until=offset(7), boundaries=boundaries)])
        after = snapshot(7, [assessment("a", offset(7), (tr.BOUNDARY,), boundaries=boundaries)])
        report = tr.compare(before, after, 1)
        self.assertEqual(report["lossCategories"], {"EXPECTED_RECORDED_LEGAL_BOUNDARY": 1})
        self.assertEqual(report["massInvalidation"], "BELOW_THRESHOLD")
        mixed = snapshot(7, [assessment("a", offset(7), (tr.BOUNDARY, "TEMPORAL_COVERAGE_UNKNOWN"))])
        self.assertEqual(tr.compare(before, mixed, 1)["massInvalidation"], "INVESTIGATE")
        changed_engine = snapshot(7, [assessment("a", offset(7), (tr.BOUNDARY,))],
                                  engine={"engine": "changed"})
        self.assertEqual(tr.compare(before, changed_engine, 1)["massInvalidation"], "INVESTIGATE")

    def test_unrelated_boundary_does_not_explain_expiry(self):
        boundaries = [{"date": offset(2), "kind": "AMENDMENT", "propositionId": "dep"}]
        before = snapshot(assessments=[assessment("a", BASE, until=offset(7), boundaries=boundaries)])
        after = snapshot(7, [assessment("a", offset(7), (tr.BOUNDARY,))])
        self.assertEqual(tr.compare(before, after, 1)["massInvalidation"], "INVESTIGATE")

    def test_corpus_change_is_not_controlled_engine_regression(self):
        before = snapshot()
        after = snapshot(1, [assessment("a", offset(1), ("SOURCE_DIGEST_CHANGED_OR_MISSING",))],
                         corpus={"source": "new"})
        report = tr.compare(before, after, 1)
        self.assertEqual(report["changedCorpusPaths"], ["source"])
        self.assertEqual(report["lossCategories"], {"EVIDENCE_OR_BINDING_DRIFT_REPORTED": 1})
        self.assertEqual(report["massInvalidation"], "NOT_COMPARABLE")
        self.assertFalse(report["comparable"])

    def test_missing_metadata_and_disappearing_assessments(self):
        before = snapshot(assessments=[assessment("a", BASE), assessment("b", BASE)])
        after = snapshot(1, [assessment("a", offset(1), metadata=False)])
        report = tr.compare(before, after, 1)
        self.assertEqual(report["lossCategories"], {
            "ASSESSMENT_MISSING": 1, "MISSING_OR_UNVERIFIED_METADATA": 1})
        self.assertEqual(report["missingMetadataAssessments"], ["a"])
        self.assertEqual(report["massInvalidation"], "INVESTIGATE")

    def test_attestation_expiry_requires_matching_id_and_date(self):
        entry = {"id": "ta", "assessmentId": "a", "reasons": []}
        before = snapshot(attestations=[entry], dates={"ta": offset(1)})
        expired = {**entry, "reasons": [tr.EXPIRY]}
        after = snapshot(2, [assessment("a", offset(2), (tr.EXPIRY,))],
                         attestations=[expired], dates={"ta": offset(1)})
        report = tr.compare(before, after, 1)
        self.assertEqual(report["newlyExpiredAttestationIds"], ["ta"])
        self.assertEqual(report["lossCategories"], {"ATTESTATION_EXPIRY_REPORTED": 1})
        premature = snapshot(1, [assessment("a", offset(1), (tr.EXPIRY,))],
                             attestations=[expired], dates={"ta": offset(1)})
        report = tr.compare(before, premature, 1)
        self.assertEqual(report["newlyExpiredAttestationIds"], [])
        self.assertEqual(report["massInvalidation"], "INVESTIGATE")
        self.assertEqual(tr.persistence(before, [])[0]["baselineAttestationsExpiringBeforeDate"], [])
        self.assertEqual(tr.persistence(before, [])[1]["baselineAttestationsExpiringBeforeDate"], ["ta"])

    def test_horizons_separate_window_candidates_from_actual_endpoints(self):
        before = snapshot(assessments=[assessment("a", BASE, until=offset(7)),
                                       assessment("b", BASE)])
        future = snapshot(7, [assessment("b", offset(7))], captured=BASE)
        reconstructed = snapshot(30, [assessment("b", offset(30))], captured=offset(31))
        observed = snapshot(90, [assessment("b", offset(90))])
        different_engine = snapshot(1, engine={"engine": "new"})
        rows = tr.persistence(before, [future, observed, reconstructed, different_engine])
        self.assertEqual([x["days"] for x in rows], [1, 7, 30, 90])
        self.assertEqual([x["conditionalWindowCandidates"] for x in rows], [2, 1, 1, 1])
        self.assertEqual(rows[0]["endpointProjections"], [])
        self.assertEqual(rows[1]["endpointProjections"][0]["observation"], "HYPOTHETICAL_FUTURE")
        self.assertEqual(rows[2]["endpointProjections"][0]["observation"], "HISTORICAL_RECONSTRUCTION")
        self.assertEqual(rows[3]["endpointProjections"][0]["observation"], "SAME_DAY_ENGINE_OBSERVATION")
        self.assertEqual(rows[3]["endpointProjections"][0]["assessmentRetentionFraction"], 0.5)

    def test_no_baseline_and_invalid_inputs_are_explicit(self):
        empty = snapshot(assessments=[])
        self.assertEqual(tr.compare(empty, snapshot(1))["massInvalidation"], "NO_BASELINE")
        self.assertIsNone(tr.persistence(empty, [])[0]["windowCandidateFraction"])
        invalid = snapshot(1, invalid=[{"file": "bad", "error": "invalid"}])
        self.assertEqual(tr.compare(snapshot(), invalid)["massInvalidation"], "NOT_COMPARABLE")
        self.assertIsNone(tr.persistence(snapshot(), [invalid])[0]["endpointProjections"][0]["retainedAssessments"])

    def test_integrity_date_and_order(self):
        baseline = snapshot()
        tampered = copy.deepcopy(baseline)
        tampered["assessmentRows"]["a"]["current"] = False
        with self.assertRaises(ValueError):
            tr.compare(baseline, tampered)
        with self.assertRaises(ValueError):
            tr.compare(snapshot(1), baseline)
        self.assertEqual(tr.compare(baseline, baseline), tr.compare(baseline, baseline))
        with self.assertRaises(ValueError):
            snapshot(assessments=[assessment("a", BASE), assessment("a", BASE)])
        with self.assertRaises(ValueError):
            snapshot(assessments=[assessment("a", BASE, until=BASE)])


if __name__ == "__main__":
    unittest.main()
