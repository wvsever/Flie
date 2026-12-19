"""Synthetic lifecycle chronology regressions."""
import copy
import unittest

from legalfactory import lifecycle_history as m

DAY = "2026-12-19"
ANCHOR = DAY + "T12:00:00Z"


def review(ref, digest="old", time="09:00:00", role="REVIEWER", output=None, session="reviewer"):
    h = {"reference": ref, "resultSha256": ref + "-hash", "completedAt": DAY + "T" + time + "Z",
         "actor": {"role": role, "sessionId": session},
         "phase": "IMPROVEMENT" if role == "IMPROVER" else "FINAL_REVIEW",
         "item": {"inputSha256": digest}}
    if output is not None:
        h["item"].update(outputSha256=output, findingMappings=[{"observationId": "o"}])
        h["remediationClaim"] = {"fence": 1}
    return h


def assessment(ident, h, stage, stale=()):
    return {"id": ident, "resultReference": h["reference"], "resultSha256": h["resultSha256"],
            "propositionDigest": h["item"]["inputSha256"], "asOf": DAY,
            "lifecycleStage": stage, "staleReasons": list(stale)}


def fixture():
    c = review("class", time="08:00:00")
    r = review("reassess", time="09:00:00")
    i = review("improve", time="10:00:00", role="IMPROVER", output="new", session="writer")
    f = review("final", digest="new", time="11:00:00")
    assessments = [assessment("a", c, "CLASSIFICATION", ("PROPOSITION_DIGEST_CHANGED",)),
                   assessment("b", r, "REASSESSMENT", ("PROPOSITION_DIGEST_CHANGED",)),
                   assessment("c", f, "INDEPENDENT_ACCEPTANCE")]
    p = {"baseCommit": "commit", "asOf": DAY, "policyVersion": "policy",
         "corpusDigest": "corpus", "sourceRegistryDigest": "sources",
         "invalidAssessments": [], "invalidResults": [], "evidenceValidationPerformed": True,
         "records": [{"propositionId": "p", "priority": "P0", "propositionDigest": "new",
                      "assessments": assessments},
                     {"propositionId": "empty", "priority": "P1", "propositionDigest": "none", "assessments": []}]}
    return p, {"p": [c, r, i, f]}


class LifecycleHistoryTests(unittest.TestCase):
    def audit(self, p, h):
        return m.audit(p, h, ANCHOR)

    def test_exact_revision_order_historical_not_current_and_deterministic(self):
        p, h = fixture()
        result = self.audit(p, h)
        e = result["records"][0]["events"]
        self.assertEqual([x["stage"] for x in e], list(m.STAGES))
        self.assertEqual([x["predecessorStatus"] for x in e], ["NOT_REQUIRED"] + ["OBSERVED"] * 3)
        self.assertEqual([x["currentRevision"] for x in e], [False, False, True, True])
        self.assertEqual(e[-1]["predecessorResultReferences"], ["improve"])
        self.assertEqual(e[0]["currentAssessmentIds"], [])
        self.assertEqual(result["summary"]["population"], 2)
        self.assertEqual(result["byPriority"]["P1"]["population"], 1)
        self.assertEqual(result["formalAcceptance"], "NOT_ATTESTED")
        self.assertFalse(result["dispatchAuthorized"])
        p["records"].reverse()
        p["records"][1]["assessments"].reverse()
        h["p"].reverse()
        self.assertEqual(self.audit(p, h), result)

    def test_repeated_sidecars_legacy_and_conflicting_tags(self):
        p, h = fixture()
        row = p["records"][0]
        row["assessments"].extend([assessment("extra", h["p"][1], "REASSESSMENT"),
                                   assessment("legacy", h["p"][0], None)])
        result = self.audit(p, h)
        self.assertEqual(result["summary"]["stages"]["REASSESSMENT"]["events"], 1)
        self.assertEqual(result["records"][0]["legacyAssessmentIds"], ["legacy"])
        row["assessments"].append(assessment("contradiction", h["p"][1], "CLASSIFICATION"))
        result = self.audit(p, h)
        self.assertEqual(result["summary"]["ambiguousPropositions"], 1)
        self.assertEqual(result["summary"]["stages"]["REASSESSMENT"]["events"], 0)
        self.assertEqual(result["records"][0]["events"][1]["predecessorStatus"], "NO_EXPLICIT_MATCHING_PREDECESSOR")

    def test_equal_timestamp_wrong_digest_future_and_self_review(self):
        p, h = fixture()
        h["p"][1]["completedAt"] = h["p"][0]["completedAt"]
        result = self.audit(p, h)
        self.assertEqual(result["records"][0]["events"][1]["predecessorStatus"], "ORDER_OR_INDEPENDENCE_UNVERIFIED")
        h["p"][1]["completedAt"] = DAY + "T09:00:00Z"
        h["p"][2]["item"]["outputSha256"] = "different"
        self.assertEqual(self.audit(p, h)["records"][0]["events"][-1]["predecessorStatus"],
                         "NO_EXPLICIT_MATCHING_PREDECESSOR")
        h["p"][2]["item"]["outputSha256"] = "new"
        h["p"][3]["actor"]["sessionId"] = "writer"
        self.assertEqual(self.audit(p, h)["records"][0]["events"][-1]["predecessorStatus"],
                         "ORDER_OR_INDEPENDENCE_UNVERIFIED")
        h["p"][3]["completedAt"] = DAY + "T13:00:00Z"
        result = self.audit(p, h)
        self.assertEqual(result["summary"]["excludedAfterCutoffEvents"], 1)
        self.assertEqual(result["summary"]["stages"]["INDEPENDENT_ACCEPTANCE"]["events"], 0)

    def test_binding_and_invalid_inputs_fail_closed(self):
        p, h = fixture()
        wrong = copy.deepcopy(p)
        wrong["records"][0]["assessments"][0]["resultSha256"] = "wrong"
        with self.assertRaisesRegex(ValueError, "binding mismatch"):
            self.audit(wrong, h)
        wrong = copy.deepcopy(p)
        wrong["records"][0]["assessments"].append(wrong["records"][0]["assessments"][0])
        with self.assertRaisesRegex(ValueError, "duplicate assessment"):
            self.audit(wrong, h)
        for field, value in (("evidenceValidationPerformed", False), ("invalidResults", ["bad"])):
            with self.assertRaises(ValueError):
                self.audit(dict(p, **{field: value}), h)


if __name__ == "__main__":
    unittest.main()
