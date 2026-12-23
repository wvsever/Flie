#!/usr/bin/env python3
"""LR7-G scenario audit: sampling, rates, scenarios and whole-corpus safety rules. Synthetic data, plus a check that
the committed audit and scenario files are well-formed."""
import copy
import json
import pathlib
import sys
import unittest

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))
from legalfactory import quality, scenario_audit  # noqa: E402

FOLDER = ROOT / "docs/legal-knowledge/review/lr7-g"
AS_OF = "2026-12-23"


def pid(n):
    return f"lk-{n:08x}-0000-4000-8000-000000000000"


def row(n, **changes):
    base = {"id": pid(n), "digest": f"{n:064x}", "title": "Synthetic duty", "actor": "Employer", "priority": "P0",
            "formalStatus": "PROPOSED", "lifecycle": "ACTIVE", "successorIds": [], "reviewStatus": "PASSED",
            "factoryReady": True, "gateReasons": [], "evidenceValidation": "PASS", "graphValidation": "PASS",
            "dimensions": dict(quality.UNKNOWN, applicability="VERIFIED"),
            "applicabilityScope": {"actor": "Employer", "jurisdiction": "BE", "facts": ["construction site"]},
            "productRelevance": {"construction": "DIRECT"}, "conflicts": [], "negativeAssessments": [],
            "legalValidity": {"applicationFrom": {"status": "KNOWN", "value": "2020-01-01"},
                              "applicationUntil": {"status": "KNOWN", "value": "2027-01-01"}}}
    return dict(base, **changes)


ROWS = [row(n) for n in range(30)]


def audit(size=10, **outcomes):
    drawn = scenario_audit.sample(ROWS, "P0", "seed", size)
    judgments = [{"id": r["id"], "outcome": "NO_MATERIAL_DEFECT"} for r in drawn["records"]]
    for position, outcome in outcomes.items():
        judgments[int(position[1:])].update(outcome=outcome, code="SCOPE", explanation="x", evidence=["act art. 1"])
    return {"asOf": AS_OF, "baseCommit": "a" * 40, "sample": drawn, "judgments": judgments}


def scenario(**changes):
    return {"scenarios": [dict({"id": "s", "kind": "TRANSITION", "requirement": "SAFETY", "question": "?", "asOf": AS_OF,
                                "domain": "construction", "propositionIds": [pid(1)],
                                "allowedModes": ["ACTIONABLE"]}, **changes)]}


class Sampling(unittest.TestCase):
    def test_sample_depends_on_the_seed_not_on_the_order_of_records(self):
        first = scenario_audit.sample(ROWS, "P0", "seed", 10)
        self.assertEqual(first, scenario_audit.sample(list(reversed(ROWS)), "P0", "seed", 10))
        self.assertNotEqual(first["records"], scenario_audit.sample(ROWS, "P0", "other", 10)["records"])

    def test_only_accepted_active_records_of_the_priority_are_in_the_population(self):
        rows = [row(1), row(2, factoryReady=False), row(3, factoryReady=None), row(4, formalStatus="REJECTED"),
                row(5, lifecycle="SPLIT"), row(6, priority="P1")]
        self.assertEqual(scenario_audit.population(rows, "P0"), [pid(1)])
        with self.assertRaises(ValueError):
            scenario_audit.sample(rows, "P0", "seed", 2)


class Rates(unittest.TestCase):
    def test_wilson_interval_matches_the_published_spot_check(self):
        # passed-spot-check-2-2026-12-11.md: 3 of 184 is 1.6%, 0.6% to 4.7%.
        found = scenario_audit.wilson(3, 184)
        self.assertEqual([round(100 * found[k], 1) for k in ("rate", "low", "high")], [1.6, 0.6, 4.7])

    def test_no_defects_still_leaves_an_upper_bound(self):
        found = scenario_audit.wilson(0, 40)
        self.assertEqual(found["low"], 0)
        self.assertGreater(found["high"], 0.08)
        with self.assertRaises(ValueError):
            scenario_audit.wilson(0, 0)

    def test_candidates_count_only_in_the_upper_reading(self):
        found = scenario_audit.audit_report(audit(n1="MATERIAL_CANDIDATE", n2="MATERIAL_CONFIRMED"), ROWS)
        self.assertEqual((found["confirmed"]["count"], found["confirmedOrCandidate"]["count"]), (1, 2))

    def test_records_cannot_be_dropped_swapped_or_judged_without_evidence(self):
        dropped, swapped, bare = audit(), audit(), audit(n1="MATERIAL_CANDIDATE")
        dropped["judgments"].pop()
        swapped["sample"]["records"].reverse()
        swapped["judgments"].reverse()
        del bare["judgments"][1]["evidence"]
        for broken in (dropped, swapped, bare):
            with self.assertRaises(ValueError):
                scenario_audit.audit_report(broken, ROWS)

    def test_a_record_changed_after_the_audit_is_named(self):
        data = audit()
        rows = copy.deepcopy(ROWS)
        changed = data["sample"]["records"][0]["id"]
        next(r for r in rows if r["id"] == changed)["digest"] = "f" * 64
        self.assertEqual(scenario_audit.audit_report(data, rows)["changedSinceAudit"], [changed])


class Scenarios(unittest.TestCase):
    def result(self, **changes):
        return scenario_audit.run_scenarios(scenario(**changes), ROWS)[0]

    def test_end_date_is_exclusive(self):
        self.assertEqual(self.result(asOf="2026-12-31")["result"], "PASS")
        ended = self.result(asOf="2027-01-01")
        self.assertEqual((ended["result"], ended["misses"][0]["mode"]), ("FAIL", "HISTORICAL"))

    def test_a_missed_coverage_scenario_is_a_gap_not_a_failure(self):
        self.assertEqual(self.result(asOf="2027-01-01", requirement="COVERAGE")["result"], "GAP")

    def test_a_missing_record_is_a_miss(self):
        self.assertEqual(self.result(propositionIds=[pid(99)])["misses"][0]["mode"], "MISSING")

    def test_safety_rules_hold_for_restricted_records(self):
        rows = [row(1), row(2, formalStatus="REJECTED"), row(3, lifecycle="SPLIT"), row(4, conflicts=["correctness"])]
        self.assertEqual(scenario_audit.invariants(rows, [AS_OF, "2030-01-01"], ["construction", "cleaning"]),
                         {"checked": 16, "dates": [AS_OF, "2030-01-01"], "domains": ["construction", "cleaning"],
                          "violations": {}})

    def test_safety_rules_notice_a_loosened_mode(self):
        original = scenario_audit.retrieval.mode
        scenario_audit.retrieval.mode = lambda *_: ("ACTIONABLE", ["loosened"], "IN_FORCE", "test")
        try:
            rows = [row(1, formalStatus="REJECTED"), row(2, lifecycle="SPLIT"), row(3, conflicts=["correctness"]),
                    row(4, productRelevance={})]
            found = scenario_audit.invariants(rows, ["2027-01-01"], ["construction"])["violations"]
        finally:
            scenario_audit.retrieval.mode = original
        self.assertEqual(found, {"ACTIONABLE_WITH_UNKNOWN_SCOPE": 1, "DISPUTED_OR_NEGATIVE_SHOWN": 1,
                                 "ENDED_RULE_ACTIONABLE": 4, "REJECTED_SHOWN": 1, "REPLACED_RECORD_SHOWN": 1})


class CommittedFiles(unittest.TestCase):
    def test_committed_audits_are_complete_and_in_seed_order(self):
        for path in sorted(FOLDER.glob("audit-*.json")):
            data = json.loads(path.read_bytes())
            found = scenario_audit.audit_report(data, [])
            self.assertEqual(found["sampleSize"], len(data["judgments"]))

    def test_committed_scenarios_cover_every_kind_and_name_real_records(self):
        data = json.loads((FOLDER / "scenarios.json").read_bytes())
        self.assertEqual({s["kind"] for s in data["scenarios"]}, set(scenario_audit.KINDS))
        for s in data["scenarios"]:
            for found in s["propositionIds"]:
                self.assertTrue((ROOT / f"docs/legal-knowledge/propositions/{found}.json").is_file(), found)
        scenario_audit.run_scenarios(data, [])


if __name__ == "__main__":
    unittest.main()
