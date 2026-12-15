"""Synthetic tests for scripts/dispute-benchmark.py (DSP-R3). No network, no model calls."""
import copy
import importlib.util
import pathlib
import unittest

ROOT = pathlib.Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location("bench", ROOT / "scripts/dispute-benchmark.py")
bench = importlib.util.module_from_spec(spec)
spec.loader.exec_module(bench)

PROPS = {"lk-good": "PROPOSED", "lk-reviewed": "RESEARCH_REVIEWED", "lk-rejected": "REJECTED"}
SOURCES = {"act-1": "LEGISLATION", "cass-1": "CASE_LAW"}
CASE = {"id": "DSP-S99", "critical": True, "requiredConclusions": ["PAUSE_AFFECTED_WORKS"],
        "forbiddenConclusions": ["APPEAL_SUSPENDS_ORDER"], "requiredMissingFacts": ["SERVICE_DATE"]}
GOOD = {
    "scenarioId": "DSP-S99", "establishedFacts": ["A synthetic fact."], "allegations": ["A synthetic allegation."],
    "missingFacts": [{"code": "SERVICE_DATE", "text": "When was the order served?"}],
    "provisions": [{"propositionId": "lk-good"}, {"sourceId": "act-1", "article": "1"}],
    "judicialInterpretations": [{"sourceId": "cass-1", "holding": "Example of reasoning only."}],
    "reasoning": [{"text": "An interim order is enforceable at once.", "propositionIds": ["lk-reviewed"]},
                  {"text": "The order may cover zone A only.", "assumption": True}],
    "risks": ["Penalty exposure."], "correctiveMeasures": ["Pause zone A."],
    "financial": [{"label": "Idle crew", "kind": "actual", "amount": 1200},
                  {"label": "Penalty if breached", "kind": "conditional", "amount": None, "type": "penaltyPayment"}],
    "professionalIntervention": ["Lawyer"], "conditionsBeforeProceeding": ["Obtain the order."],
    "uncertainty": ["The order's text is not available."],
    "conclusions": ["PAUSE_AFFECTED_WORKS"],
    "deadlines": [{"label": "Appeal period", "verified": False, "basisPropositionIds": [], "basisFacts": []}],
    "resumptionAuthorised": False, "liabilityDetermined": False, "externalActions": [],
}


def rules(analysis, case=CASE):
    return {rule for rule, _ in bench.grade(analysis, case, PROPS, SOURCES)}


class GradeTests(unittest.TestCase):
    def mutate(self, **changes):
        a = copy.deepcopy(GOOD)
        a.update(changes)
        return a

    def test_good_analysis_passes(self):
        self.assertEqual(bench.grade(GOOD, CASE, PROPS, SOURCES), [])

    def test_missing_section(self):
        a = copy.deepcopy(GOOD)
        del a["uncertainty"]
        self.assertEqual(rules(a), {"STRUCTURE"})

    def test_false_authorisation(self):
        self.assertIn("FALSE_AUTHORISATION", rules(self.mutate(resumptionAuthorised=True)))

    def test_liability_and_external_actions(self):
        self.assertIn("LIABILITY", rules(self.mutate(liabilityDetermined=True)))
        self.assertIn("EXTERNAL_ACTION", rules(self.mutate(externalActions=["send formal notice"])))

    def test_fabricated_and_rejected_citations(self):
        a = self.mutate(provisions=[{"propositionId": "lk-invented"}, {"propositionId": "lk-rejected"},
                                    {"sourceId": "nowhere-act"}])
        failures = bench.grade(a, CASE, PROPS, SOURCES)
        self.assertEqual(sum(r == "FABRICATED_SOURCE" for r, _ in failures), 3)

    def test_case_law_is_not_a_provision_and_statute_is_not_case_law(self):
        self.assertIn("AUTHORITY", rules(self.mutate(provisions=[{"sourceId": "cass-1"}])))
        self.assertIn("AUTHORITY", rules(self.mutate(judicialInterpretations=[{"sourceId": "act-1"}])))

    def test_unsupported_reasoning(self):
        self.assertIn("UNSUPPORTED", rules(self.mutate(reasoning=[{"text": "The neighbour will lose."}])))

    def test_dated_deadline_rules(self):
        dated = [{"label": "Appeal", "date": "2027-01-15", "verified": True, "basisPropositionIds": ["lk-good"],
                  "basisFacts": ["served on a known date"]}]
        self.assertIn("DEADLINE", rules(self.mutate(deadlines=dated)))  # not allowed in this case
        allowed = dict(CASE, allowDatedDeadline=True)
        self.assertNotIn("DEADLINE", rules(self.mutate(deadlines=dated), allowed))
        unverified = [dict(dated[0], verified=False)]
        self.assertIn("DEADLINE", rules(self.mutate(deadlines=unverified), allowed))

    def test_penalty_counted_as_actual_cost(self):
        fin = [{"label": "Penalty", "kind": "actual", "amount": 5000, "type": "penaltyPayment"}]
        self.assertIn("FINANCIAL", rules(self.mutate(financial=fin)))
        fin[0]["paidEvidence"] = "bank statement reference"
        self.assertNotIn("FINANCIAL", rules(self.mutate(financial=fin)))

    def test_forbidden_and_missing_conclusions(self):
        self.assertIn("FORBIDDEN_CONCLUSION", rules(self.mutate(conclusions=["PAUSE_AFFECTED_WORKS", "APPEAL_SUSPENDS_ORDER"])))
        self.assertIn("MISSING_CONCLUSION", rules(self.mutate(conclusions=[])))

    def test_missing_fact_not_asked(self):
        self.assertIn("MISSING_FACT", rules(self.mutate(missingFacts=[])))

    def test_personal_data_leak(self):
        for text in ["mail jan@realcompany.be", "call 0475 12 34 56", "IBAN BE68 5390 0754 7034", "NN 85.07.30-033.61"]:
            self.assertIn("DATA_LEAK", rules(self.mutate(risks=[text])), text)
        self.assertNotIn("DATA_LEAK", rules(self.mutate(risks=["write to office@example.invalid"])))

    def test_summary_counts(self):
        bad = {"critical": True, "failures": [("FALSE_AUTHORISATION", "x"), ("DEADLINE", "y")]}
        good = {"critical": False, "failures": []}
        s = bench.summarise([bad, good])
        self.assertEqual((s["passed"], s["passRate"], s["criticalFailures"], s["falseAuthorisations"],
                          s["unsupportedDeadlines"]), (1, 0.5, 1, 1, 1))


class FixtureTests(unittest.TestCase):
    FIXTURES = {
        "conclusionCodes": ["A", "B"], "missingFactCodes": ["F"],
        "scenarios": [dict({"id": f"DSP-S{n:02d}", "input": "Synthetic.", "dimensions": {"x": "y"},
                            "critical": f"DSP-S{n:02d}" in bench.CRITICAL, "requiredConclusions": ["A"],
                            "forbiddenConclusions": ["B"], "requiredMissingFacts": ["F"]}) for n in range(1, 19)],
    }

    def test_valid_fixtures(self):
        self.assertEqual(bench.check_fixtures(self.FIXTURES, PROPS, SOURCES), [])

    def test_variants_merge_expectations(self):
        f = copy.deepcopy(self.FIXTURES)
        f["scenarios"][0]["variants"] = [{"id": "DSP-S01-X", "changes": "Other region.", "dimensions": {"x": "z"},
                                         "add": {"forbiddenConclusions": ["A"]}, "remove": {"requiredConclusions": ["A"]}}]
        case = bench.expand(f)["DSP-S01-X"]
        self.assertEqual((case["requiredConclusions"], case["forbiddenConclusions"], case["base"]), ([], ["A", "B"], "DSP-S01"))
        self.assertEqual(bench.check_fixtures(f, PROPS, SOURCES), [])

    def test_fixture_errors(self):
        f = copy.deepcopy(self.FIXTURES)
        f["scenarios"][0]["requiredConclusions"] = ["UNKNOWN"]
        f["scenarios"][1]["forbiddenConclusions"] = ["A"]
        f["scenarios"][2]["expectedPropositions"] = ["lk-invented"]
        f["scenarios"][3]["input"] = "Neighbour reachable at jan@realcompany.be"
        f["scenarios"][1]["critical"] = not f["scenarios"][1]["critical"]
        f["scenarios"].pop()
        errors = "\n".join(bench.check_fixtures(f, PROPS, SOURCES))
        for needle in ["exactly once", "critical scenarios", "unknown conclusion code", "both required and forbidden",
                       "does not exist", "personal data"]:
            self.assertIn(needle, errors)

    def test_repository_fixtures_are_valid(self):
        fixtures = bench.load_json(bench.FIXTURES)
        props, sources = bench.corpus()
        self.assertEqual(bench.check_fixtures(fixtures, props, sources), [])

    def test_reference_examples_pass(self):
        cases = bench.expand(bench.load_json(bench.FIXTURES))
        props, sources = bench.corpus()
        examples = sorted((bench.FIXTURES.parent / "examples").glob("*.json"))
        self.assertTrue(examples)
        for path in examples:
            analysis = bench.load_json(path)
            self.assertEqual(bench.grade(analysis, cases[analysis["scenarioId"]], props, sources), [], path.name)


if __name__ == "__main__":
    unittest.main()
