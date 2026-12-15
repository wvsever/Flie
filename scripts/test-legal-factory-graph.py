import os
import sys
import unittest

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "legalfactory"))
import graph  # noqa: E402


def pid(n):
    return f"lk-{n:08x}-0000-4000-8000-000000000000"


def prop(n, edges=(), lifecycle=None, successors=None, kind="obligation", quote=None, action="Do X", sources=("s1",)):
    p = {
        "id": pid(n), "kind": kind, "action": {"text": action, "evidenceIds": ["e1"]},
        "evidence": [{"id": "e1", "sourceId": s, "passageId": "p1", "quote": quote or f"q{n}"} for s in sources],
        "relationships": [{"type": t, "target": pid(m), "evidenceIds": ["e1"], "note": "n"} for t, m in edges],
    }
    if lifecycle:
        p["lifecycle"] = {"state": lifecycle, "reason": "r", "successorIds": [pid(s) for s in successors or []]}
    return p


def world(*ps):
    return {p["id"]: p for p in ps}


def codes(result):
    return sorted(e["code"] for e in result["errors"])


class GraphTests(unittest.TestCase):
    def test_missing_target(self):
        self.assertEqual(codes(graph.check_graph(world(prop(1, [("DEPENDS_ON", 9)])))), ["MISSING_TARGET"])

    def test_self_edge(self):
        self.assertIn("SELF_EDGE", codes(graph.check_graph(world(prop(1, [("AMENDS", 1)])))))

    def test_duplicate_edge(self):
        r = graph.check_graph(world(prop(1, [("DEFINES", 2), ("DEFINES", 2)]), prop(2)))
        self.assertEqual(codes(r), ["DUPLICATE_EDGE"])

    def test_bad_evidence(self):
        p = prop(1, [("DEFINES", 2)])
        p["relationships"][0]["evidenceIds"] = ["e9"]
        self.assertEqual(codes(graph.check_graph(world(p, prop(2)))), ["BAD_EVIDENCE"])

    def test_replacement_cycle_rejected(self):
        r = graph.check_graph(world(prop(1, [("SUPERSEDES", 2)]), prop(2, [("SUPERSEDES", 1)])))
        self.assertIn("REPLACEMENT_CYCLE", codes(r))

    def test_every_cycle_member_is_flagged(self):  # M1
        r = graph.check_graph(world(prop(1, [("SUPERSEDES", 2)]), prop(2, [("SUPERSEDES", 3)]),
                                    prop(3, [("SUPERSEDES", 1)]), prop(4)))
        flagged = {e["id"] for e in r["errors"] if e["code"] == "REPLACEMENT_CYCLE"}
        self.assertEqual(flagged, {pid(1), pid(2), pid(3)})

    def test_replacement_edge_is_checked_whatever_the_source_lifecycle(self):  # M2
        for source in ("HISTORICAL", "SUPERSEDED"):
            r = graph.check_graph(world(prop(1), prop(2, [("SUPERSEDES", 1)], lifecycle=source, successors=[])))
            self.assertIn(pid(1), {e["id"] for e in r["errors"] if e["code"] == "LIFECYCLE_MISMATCH"}, source)
        wrong_state = graph.check_graph(world(prop(1, lifecycle="HISTORICAL"), prop(2, [("SUPERSEDES", 1)])))
        self.assertIn(pid(1), {e["id"] for e in wrong_state["errors"]})  # HISTORICAL is not SUPERSEDED
        mismatched = graph.check_graph(world(prop(1, lifecycle="SPLIT", successors=[2, 3]),
                                             prop(2, [("SUPERSEDES", 1)]), prop(3, [("SPLIT_FROM", 1)])))
        self.assertIn("LIFECYCLE_MISMATCH", codes(mismatched))  # the edge type does not match the state
        unlisted = graph.check_graph(world(prop(1, lifecycle="SUPERSEDED", successors=[3]),
                                           prop(2, [("SUPERSEDES", 1)]), prop(3, [("SUPERSEDES", 1)])))
        self.assertEqual([(e["id"], "not listed" in e["message"]) for e in unlisted["errors"]], [(pid(1), True)])
        self.assertIn(pid(2), unlisted["errors"][0]["message"])
        ok = graph.check_graph(world(prop(1, lifecycle="SUPERSEDED", successors=[2]), prop(2, [("SUPERSEDES", 1)])))
        self.assertEqual(ok["errors"], [])

    def test_successor_ids_only_on_replaced_records(self):  # M2
        for state in (None, "HISTORICAL"):
            p = prop(1, lifecycle=state, successors=[2]) if state else prop(1)
            if not state:
                p["lifecycle"] = {"state": "ACTIVE", "reason": "r", "successorIds": [pid(2)]}
            r = graph.check_graph(world(p, prop(2)))
            self.assertIn(pid(1), {e["id"] for e in r["errors"] if e["code"] == "LIFECYCLE_MISMATCH"}, state)

    def test_semantic_decimal_matches_the_schema_amount_pattern(self):  # L4
        def amount(text):
            p = prop(1)
            p["semanticClaims"] = [{"id": "s1", "role": "TRIGGER", "validation": "UNVALIDATED", "expression": {
                "fact": "total", "operator": "GTE", "evidenceIds": ["e1"], "value": {"kind": "COUNT", "amount": text}}}]
            return graph.validate_semantics(p)
        for good in ("0", "007", "-3", "30000.50", "1.0"):
            self.assertEqual(amount(good), [], good)
        for bad in ("1e3", "1,5", ".5", "5.", "+1", " 1", ""):
            self.assertTrue(amount(bad), bad)

    def test_dependency_cycle_reported_not_rejected(self):
        r = graph.check_graph(world(prop(1, [("DEPENDS_ON", 2)]), prop(2, [("DEPENDS_ON", 1)])))
        self.assertEqual(r["errors"], [])
        self.assertEqual(r["dependencyCycles"], [[pid(1), pid(2)]])
        self.assertEqual(r["warnings"][0]["code"], "DEPENDENCY_CYCLE")

    def test_split_with_successors_valid(self):
        r = graph.check_graph(world(
            prop(1, lifecycle="SPLIT", successors=[2, 3]),
            prop(2, [("SPLIT_FROM", 1)]), prop(3, [("SPLIT_FROM", 1)])))
        self.assertEqual(r["errors"], [])

    def test_split_with_one_successor_rejected(self):
        r = graph.check_graph(world(prop(1, lifecycle="SPLIT", successors=[2]), prop(2, [("SPLIT_FROM", 1)])))
        self.assertEqual(codes(r), ["LIFECYCLE_MISMATCH"])

    def test_superseded_without_back_edge_rejected(self):
        r = graph.check_graph(world(prop(1, lifecycle="SUPERSEDED", successors=[2]), prop(2)))
        self.assertEqual(codes(r), ["LIFECYCLE_MISMATCH"])

    def test_active_original_of_active_split_successor_rejected(self):
        r = graph.check_graph(world(prop(1), prop(2, [("SPLIT_FROM", 1)])))
        self.assertEqual(codes(r), ["LIFECYCLE_MISMATCH"])
        self.assertEqual(r["errors"][0]["id"], pid(1))

    def test_merged_successor_must_be_active(self):
        r = graph.check_graph(world(
            prop(1, lifecycle="MERGED", successors=[2]),
            prop(2, [("MERGED_FROM", 1)], lifecycle="HISTORICAL")))
        self.assertEqual(codes(r), ["LIFECYCLE_MISMATCH"])

    def test_unresolved_references_are_gaps(self):
        p = prop(1)
        p["unresolvedReferences"] = [{"text": "art. 5"}]
        r = graph.check_graph(world(p))
        self.assertEqual(r["errors"], [])
        self.assertEqual(r["stats"]["unresolvedReferences"], 1)

    def test_unknowns_preserved(self):
        r = graph.check_graph({pid(1): {"id": pid(1)}})
        self.assertEqual((r["errors"], r["warnings"]), ([], []))
        self.assertEqual(graph.validate_semantics({"id": pid(1)}), [])

    def test_conflicts_symmetric_inverse(self):
        inv = graph.inverse(world(prop(1, [("CONFLICTS_WITH", 2)]), prop(2), prop(3, [("DEPENDS_ON", 2)])))
        self.assertIn({"type": "CONFLICTS_WITH", "source": pid(1)}, inv[pid(2)])
        self.assertIn({"type": "CONFLICTS_WITH", "source": pid(2)}, inv[pid(1)])
        self.assertIn({"type": "DEPENDS_ON", "source": pid(3)}, inv[pid(2)])
        self.assertNotIn(pid(3), inv)
        r = graph.check_graph(world(prop(1, [("CONFLICTS_WITH", 2)]), prop(2)))
        self.assertEqual(r["errors"], [])

    def test_impact_transitive_deterministic(self):
        w = world(prop(1), prop(2, [("DEPENDS_ON", 1)]), prop(3, [("AMENDS", 2)]),
                  prop(4, [("DEPENDS_ON", 1)]), prop(5))
        r = graph.impact(w, [pid(1)])
        self.assertEqual([(x["id"], x["depth"]) for x in r], [(pid(2), 1), (pid(4), 1), (pid(3), 2)])
        self.assertEqual(r[2]["via"], [("AMENDS", pid(3), pid(2)), ("DEPENDS_ON", pid(2), pid(1))])
        self.assertNotIn(pid(5), [x["id"] for x in r])
        self.assertEqual(r, graph.impact(w, [pid(1)]))

    def test_impact_via_replacement_predecessor(self):
        w = world(prop(1, lifecycle="SUPERSEDED", successors=[2]), prop(2, [("SUPERSEDES", 1)]))
        self.assertEqual([x["id"] for x in graph.impact(w, [pid(2)])], [pid(1)])

    def test_duplicate_candidate_found(self):
        w = world(prop(1, quote="same", action="a"), prop(2, quote="same", action="b"), prop(3, action="c"))
        r = graph.duplicate_candidates(w)
        self.assertEqual([x["ids"] for x in r], [[pid(1), pid(2)]])
        self.assertIn("identical kind and evidence", r[0]["basis"])

    def test_same_text_different_period_not_flagged_when_quotes_differ(self):
        w = world(prop(1, quote="valid until 2025", action=""), prop(2, quote="valid from 2026", action=""))
        self.assertEqual(graph.duplicate_candidates(w), [])

    def test_large_bucket_reported_once_with_members(self):
        w = world(*[prop(n, quote="same", action=f"a{n}") for n in range(1, 9)])
        r = graph.duplicate_candidates(w)
        self.assertEqual(len(r), 1)
        self.assertTrue(r[0]["bucket"])
        self.assertEqual(len(r[0]["ids"]), 8)

    def test_same_action_text_and_sources_flagged(self):
        w = world(prop(1, action="Pay  the fee"), prop(2, action="pay the fee"))
        self.assertEqual(len(graph.duplicate_candidates(w)), 1)


class SemanticTests(unittest.TestCase):
    def sem(self, leaf):
        leaf.setdefault("fact", "f")
        leaf.setdefault("evidenceIds", ["e1"])
        other = {"fact": "g", "operator": "IS_TRUE", "evidenceIds": ["e1"]}
        return {"id": pid(1), "evidence": [{"id": "e1"}],
                "semanticClaims": [{"id": "s1", "role": "TRIGGER", "validation": "UNVALIDATED",
                                    "expression": {"op": "AND", "args": [leaf, {"op": "NOT", "arg": other}]}}]}

    def money(self, amount, **kw):
        v = {"kind": "MONEY", "amount": amount, "currency": "EUR"}
        v.update(kw)
        return {"operator": "LT", "value": v}

    def test_money_float_rejected(self):
        self.assertEqual(len(graph.validate_semantics(self.sem(self.money(30000.5)))), 1)

    def test_money_decimal_string_ok(self):
        self.assertEqual(graph.validate_semantics(self.sem(self.money("30000.00"))), [])

    def test_money_needs_eur_and_leaf_evidence(self):
        leaf = self.money("1", currency="USD")
        leaf["evidenceIds"] = []
        self.assertEqual(len(graph.validate_semantics(self.sem(leaf))), 2)

    def test_duration_needs_unit_and_day_type(self):
        leaf = {"operator": "LTE", "value": {"kind": "DURATION", "amount": "5"}}
        self.assertEqual(len(graph.validate_semantics(self.sem(leaf))), 2)
        leaf["value"].update(unit="DAY", dayType="UNKNOWN")
        self.assertEqual(graph.validate_semantics(self.sem(leaf)), [])

    def test_operator_needs_value_except_booleans(self):
        self.assertEqual(len(graph.validate_semantics(self.sem({"operator": "GTE"}))), 1)
        self.assertEqual(graph.validate_semantics(self.sem({"operator": "IS_TRUE"})), [])

    def test_and_needs_two_args(self):
        p = self.sem({"operator": "IS_TRUE"})
        p["semanticClaims"][0]["expression"]["args"].pop()
        self.assertEqual(len(graph.validate_semantics(p)), 1)


if __name__ == "__main__":
    unittest.main()
