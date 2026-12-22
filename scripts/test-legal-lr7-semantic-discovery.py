"""Regression tests for the advisory corpus-wide discovery pipeline."""
import copy
import itertools
import unittest

from legalfactory import semantic_discovery as sd


def prop(pid, action, actor="Employer", source=None, kind="obligation", **extra):
    result = {
        "id": pid, "kind": kind, "title": action, "action": {"text": action},
        "actor": {"text": actor}, "jurisdiction": "BE",
        "conditions": [], "exceptions": [], "quantities": [], "limitations": [],
        "evidence": [{"id": "e1", "sourceId": source, "passageId": "p1"}] if source else [],
    }
    result.update(extra)
    return result


def claim(op, value=None, role="CONSEQUENCE"):
    expression = {"fact": "hoursWorked", "operator": op, "evidenceIds": ["e1"]}
    if value is not None:
        expression["value"] = {"kind": "COUNT", "amount": str(value)}
    return {"role": role, "expression": expression, "validation": "UNVALIDATED"}


def scan(*records):
    props = {p["id"]: p for p in records}
    members = {pid: {"id": pid, "digest": sd.sha(p), "fileSha256": sd.sha(p)}
               for pid, p in props.items()}
    groups = []
    summary = sd.discover(props, members, groups.append)
    return groups, summary


class DiscoveryTests(unittest.TestCase):
    def test_cross_source_duplicate(self):
        groups, summary = scan(prop("a", "Register employee attendance", source="s1"),
                               prop("b", "Register employee attendance", source="s2"))
        self.assertEqual(groups[0]["classification"], "POTENTIAL_DUPLICATE")
        self.assertEqual(groups[0]["sharedPassages"], [])
        self.assertEqual(summary["screenedPairs"], 1)
        self.assertEqual(summary["semanticRecall"], "NOT_MEASURED")

    def test_scope_and_timing_difference_not_duplicate(self):
        a = prop("a", "Register employee attendance", timing={"text": "before work"})
        b = prop("b", "Register employee attendance", actor="Contractor",
                 timing={"text": "after work"}, lifecycle={"state": "HISTORICAL"})
        groups, _ = scan(a, b)
        self.assertEqual(groups[0]["classification"], "POTENTIAL_OVERLAP")
        for field in ("actor", "timing", "lifecycle"):
            self.assertEqual(groups[0]["scopeComparison"][field], "DIFFERENT_RECORDED_VALUE")

    def test_contradiction_cross_source_structured_and_unvalidated(self):
        a = prop("a", "Record shifts", source="s1", semanticClaims=[claim("LTE", 10)])
        b = prop("b", "Limit weekly working time", source="s2", semanticClaims=[claim("GT", 10)])
        groups, _ = scan(a, b)
        self.assertEqual(groups[0]["classification"], "POTENTIAL_CONTRADICTION")
        self.assertEqual(groups[0]["incompatibleDirectConsequences"][0]["leftValidation"], "UNVALIDATED")
        self.assertEqual(groups[0]["disposition"], "UNREVIEWED_CANDIDATE")

    def test_trigger_and_compound_not_flattened(self):
        a = prop("a", "Record shifts", semanticClaims=[claim("LTE", 10, "TRIGGER")])
        b = prop("b", "Limit working time", semanticClaims=[claim("GT", 10, "TRIGGER")])
        groups, _ = scan(a, b)
        self.assertEqual(groups[0]["classification"], "POTENTIAL_OVERLAP")
        b["semanticClaims"] = [{"role": "CONSEQUENCE", "expression": {
            "op": "OR", "args": [claim("GT", 10)["expression"], claim("EQ", 1)["expression"]]}}]
        a["semanticClaims"] = [claim("LTE", 10)]
        groups, _ = scan(a, b)
        self.assertEqual(groups[0]["incompatibleDirectConsequences"], [])

    def test_comparators_and_units(self):
        def expr(op, value):
            return claim(op, value)["expression"]
        self.assertFalse(sd.incompatible(expr("LTE", 10), expr("GTE", 10)))
        self.assertTrue(sd.incompatible(expr("LT", 10), expr("GTE", 10)))
        self.assertFalse(sd.incompatible(expr("EQ", "10.0"), expr("EQ", "10")))
        self.assertTrue(sd.incompatible(expr("EQ", "10.0"), expr("NEQ", "10")))
        a, b = expr("EQ", 1), expr("EQ", 2)
        a["value"].update(kind="DURATION", unit="DAY", dayType="WORKING")
        b["value"].update(kind="DURATION", unit="DAY", dayType="CALENDAR")
        self.assertFalse(sd.incompatible(a, b))

    def test_explicit_conflict_even_without_shared_text(self):
        a = prop("a", "Pay salary", relationships=[{"type": "CONFLICTS_WITH", "target": "b"}])
        groups, _ = scan(a, prop("b", "Notify inspector"))
        self.assertEqual(groups[0]["classification"], "POTENTIAL_CONTRADICTION")
        self.assertEqual(groups[0]["recordedRelationshipEdges"], [("a", "CONFLICTS_WITH", "b")])

    def test_oversized_bucket_and_pair_denominator(self):
        records = [prop(str(i), "Register attendance", source="s") for i in range(85)]
        groups, summary = scan(*records)
        self.assertEqual(len(groups), 85 * 84 // 2)
        self.assertEqual(summary["screenedPairs"], summary["possiblePairs"])
        self.assertEqual(summary["skippedBuckets"], 0)

    def test_prefix_screen_matches_exhaustive_lexical_oracle(self):
        vocab = ["register", "attendance", "employee", "site", "before", "after"]
        records = [prop(str(i), " ".join(words))
                   for i, words in enumerate(itertools.chain.from_iterable(
                       itertools.combinations(vocab, n) for n in range(1, len(vocab) + 1)))]
        expected = {tuple(sorted((a["id"], b["id"])))
                    for a, b in itertools.combinations(records, 2)
                    if sd.lexical_match(sd.lexical_features(a)[0], sd.lexical_features(b)[0])}
        groups, summary = scan(*records)
        actual = {tuple(m["id"] for m in g["members"]) for g in groups}
        self.assertEqual(actual, expected)
        self.assertEqual(summary["possiblePairs"], summary["screenedPairs"] + summary["notScreenedPairs"])

    def test_determinism_digest_binding_and_no_mutation(self):
        a = prop("a", "Register employee attendance")
        b = prop("b", "Register employee attendance")
        before = copy.deepcopy([a, b])
        groups, coverage = scan(a, b)
        self.assertEqual((groups, coverage), scan(b, a))
        self.assertEqual([a, b], before)
        b["conditions"] = [{"text": "Only on certain sites"}]
        changed, _ = scan(a, b)
        self.assertNotEqual(groups[0]["groupId"], changed[0]["groupId"])

    def test_missing_data_and_empty_corpus(self):
        groups, summary = scan(prop("a", ""), prop("b", ""))
        self.assertEqual(groups, [])
        self.assertEqual(summary["recordsWithNoSignals"], ["a", "b"])
        self.assertEqual(summary["notScreenedPairs"], 1)
        self.assertEqual(scan()[1]["possiblePairs"], 0)


    def test_near_duplicate_with_same_scope(self):
        a = prop("a", "Register employee attendance before starting construction work daily")
        b = prop("b", "Register employee attendance before starting construction work")
        groups, summary = scan(a, b)
        self.assertEqual(groups[0]["classification"], "POTENTIAL_DUPLICATE")
        self.assertTrue(groups[0]["textSignals"]["nearActionText"])
        self.assertEqual(summary["duplicateReviewCandidates"], 1)

    def test_scope_difference_retains_duplicate_review_signal(self):
        a = prop("a", "Register employee attendance before starting construction work daily")
        b = prop("b", "Register employee attendance before starting construction work", actor="Contractor")
        groups, _ = scan(a, b)
        self.assertEqual(groups[0]["classification"], "POTENTIAL_OVERLAP")
        self.assertTrue(groups[0]["duplicateReviewCandidate"])

    def test_same_kind_negation_contrast(self):
        a = prop("a", "Register employee attendance before work")
        b = prop("b", "Do not register employee attendance before work")
        # Use the same non-negation tokens to isolate the conservative signal.
        b["action"]["text"] = "Not register employee attendance before work"
        groups, _ = scan(a, b)
        self.assertEqual(groups[0]["classification"], "POTENTIAL_CONTRADICTION")
        self.assertTrue(groups[0]["textSignals"]["negationContrast"])
        self.assertFalse(groups[0]["duplicateReviewCandidate"])

    def test_numeric_variation_not_automatic_contradiction_or_duplicate(self):
        a = prop("a", "Retain employee attendance records for 10 years")
        b = prop("b", "Retain employee attendance records for 20 years")
        groups, _ = scan(a, b)
        self.assertEqual(groups[0]["classification"], "POTENTIAL_OVERLAP")
        self.assertTrue(groups[0]["textSignals"]["numberTokenContrast"])
        self.assertFalse(groups[0]["duplicateReviewCandidate"])

    def test_containment_same_passage_can_recover_low_jaccard_pair(self):
        a = prop("a", "Register employee attendance records", source="s")
        b = prop("b", "Register employee attendance records alpha beta gamma delta epsilon zeta eta theta iota kappa lambda mu nu xi omicron pi rho sigma tau", source="s")
        groups, _ = scan(a, b)
        self.assertEqual(len(groups), 1)
        self.assertTrue(groups[0]["sharedPassageContainment"])
        self.assertFalse(sd.lexical_match(sd.lexical_features(a)[0], sd.lexical_features(b)[0]))

    def test_length_filter_does_not_remove_declared_conflict(self):
        a = prop("a", "Pay", relationships=[{"type": "CONFLICTS_WITH", "target": "b"}])
        b = prop("b", "Pay alpha beta gamma delta epsilon zeta eta theta iota kappa")
        groups, _ = scan(a, b)
        self.assertEqual(len(groups), 1)
        self.assertEqual(groups[0]["classification"], "POTENTIAL_CONTRADICTION")

    def test_length_compatibility_oracle(self):
        for a in range(25):
            for b in range(25):
                left = set(range(a))
                right = set(range(b))
                self.assertEqual(sd.length_compatible(a, b), sd.lexical_match(left, right))

    def test_unknown_duration_eq_neq_is_not_incompatible(self):
        a, b = claim("EQ", 3)["expression"], claim("NEQ", 3)["expression"]
        for e in (a, b):
            e["value"].update(kind="DURATION", unit="DAY", dayType="UNKNOWN")
        self.assertFalse(sd.incompatible(a, b))

    def test_priority_and_signal_metrics(self):
        a = prop("a", "Register employee attendance", priority={"level": "P1", "rationale": "explicit review ordering"})
        b = prop("b", "Register employee attendance", priority={"level": "P3", "rationale": "explicit review ordering"})
        groups, summary = scan(a, b)
        self.assertEqual(groups[0]["reviewPriority"], "P1")
        self.assertEqual(summary["groupsByPriority"]["P1"]["POTENTIAL_DUPLICATE"], 1)
        self.assertEqual(summary["textSignalCounts"]["exactActionText"], 1)

    def test_distinct_structured_claims_not_duplicate(self):
        a = prop("a", "Register employee attendance", semanticClaims=[claim("GTE", 10, "TRIGGER")])
        b = prop("b", "Register employee attendance", semanticClaims=[claim("GTE", 20, "TRIGGER")])
        groups, _ = scan(a, b)
        self.assertEqual(groups[0]["classification"], "POTENTIAL_OVERLAP")
        self.assertEqual(groups[0]["scopeComparison"]["semanticClaims"], "DIFFERENT_RECORDED_VALUE")


    def test_priority_uses_actual_schema_and_register_fallback(self):
        a = prop("a", "Register employee attendance",
                 regulatoryIds=["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"])
        b = prop("b", "Register employee attendance",
                 priority={"level": "P2", "rationale": "explicit"})
        groups, summary = scan(a, b)
        self.assertEqual(groups[0]["reviewPriority"], "P0")
        self.assertEqual(summary["groupsByPriority"]["P0"]["POTENTIAL_DUPLICATE"], 1)
        self.assertEqual(sd.review_priority(b, prop("c", "Unrelated")), "P2")
        self.assertEqual(sd.review_priority(prop("d", "Unknown"), prop("e", "Unknown")), "UNKNOWN")

    def test_near_copy_with_added_number_is_not_duplicate(self):
        a = prop("a", "Register employee attendance before starting construction work daily")
        b = prop("b", "Register employee attendance before starting construction work daily 10")
        groups, _ = scan(a, b)
        self.assertTrue(groups[0]["textSignals"]["nearActionText"])
        self.assertTrue(groups[0]["textSignals"]["differentNumberTokens"])
        self.assertEqual(groups[0]["classification"], "POTENTIAL_OVERLAP")
        self.assertFalse(groups[0]["duplicateReviewCandidate"])

    def test_near_copy_with_changed_negation_is_not_duplicate(self):
        a = prop("a", "Register employee attendance before starting construction work daily")
        b = prop("b", "Never register employee attendance before starting construction work")
        groups, _ = scan(a, b)
        self.assertTrue(groups[0]["textSignals"]["differentNegationTokens"])
        self.assertFalse(groups[0]["duplicateReviewCandidate"])
        self.assertNotEqual(groups[0]["classification"], "POTENTIAL_DUPLICATE")

    def test_lexical_screen_retains_cross_channel_evidence(self):
        a = prop("a", "Register employee attendance before work", source="s")
        b = prop("b", "Register employee attendance before work", source="s",
                 semanticClaims=[claim("GTE", 10)])
        groups, _ = scan(a, b)
        self.assertEqual(groups[0]["sharedPassages"], [("s", "p1")])
        self.assertEqual(groups[0]["sharedRoleFacts"], [])


if __name__ == "__main__":
    unittest.main()
