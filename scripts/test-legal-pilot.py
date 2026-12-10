#!/usr/bin/env python3
"""Synthetic-fixture tests of the LR4 pilot reconciliation (scripts/legalfactory/reconcile.py). No corpus reads."""
import hashlib
import json
import pathlib
import sys
import unittest

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from legalfactory import protocol, queue, reconcile  # noqa: E402

REG0 = "REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"  # P0
REG2 = "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"  # P2
COMMIT = "a" * 40
SOURCES = {"src-a": {"sha256": "h" * 64, "authority": "LEGISLATION"}}


def pid(n):
    return f"lk-{n:08x}-0000-4000-8000-000000000000"


def digest_of(p):
    return hashlib.sha256(json.dumps(p, sort_keys=True).encode()).hexdigest()


def prop(n, reg=REG0, lifecycle=None, review=None, claim=None):
    p = {"id": pid(n), "regulatoryIds": [reg], "kind": "obligation", "claim": claim or f"claim {n}",
         "evidence": [{"id": "e1", "sourceId": "src-a", "sourceSha256": "h" * 64, "passageId": "p-" + "0" * 24}],
         "relationships": []}
    if lifecycle:
        p["lifecycle"] = lifecycle
    if review:
        p["review"] = review
    return p


def finding(severity="MAJOR", resolution="OPEN", code="SCOPE"):
    return {"id": "f1", "code": code, "severity": severity, "path": "/claim", "explanation": "x", "resolution": resolution}


def item(n, digest, disposition="PASS", findings=(), out=None, unread=()):
    i = {"propositionId": pid(n), "inputSha256": digest, "digestVersion": "2", "disposition": disposition,
         "findings": list(findings), "passages": [{"passageId": "p-" + "1" * 24, "outcome": "YIELDED_CLAIMS"}]}
    if out:
        i["outputSha256"] = out
    if unread:
        i["unreadSources"] = list(unread)
    return i


def result(phase, family, session, items, when="11", effort=None):
    ids = [i["propositionId"] for i in items]
    r = {"schemaVersion": "1.0.0", "protocolVersion": "1.0.0", "packageId": "lp-" + "1" * 24, "phase": phase,
         "actor": {"role": "IMPROVER" if phase == "IMPROVEMENT" else "REVIEWER", "family": family, "sessionId": session},
         "baseCommit": COMMIT, "startedAt": "2026-12-10T10:00:00Z", "completedAt": f"2026-12-10T{when}:00:00Z",
         "assigned": ids, "items": items, "blocked": [], "checks": []}
    if effort:
        r["effort"] = effort
    return protocol.validate_result(r)


class Case(unittest.TestCase):
    def report(self, props, results, frozen=None, members=None):
        raw = {p["id"]: p for p in props}
        frozen = frozen or {p["id"]: digest_of(p) for p in props}
        members = members or [p["id"] for p in props]
        manifest = {"pilot": "T", "manifestSha256": "x", "propositions": [
            {"id": i, "stratum": "s", "sha256": frozen[i]} for i in members]}
        records = queue._records(raw, SOURCES, results, digest_of, {i: True for i in raw}, {i: True for i in raw})
        return reconcile.report(manifest, {}, records, [(f"f{n}.json", r) for n, r in enumerate(results)])

    def row(self, rep, n):
        return next(r for r in rep["propositions"] if r["id"] == pid(n))

    def p0_passes(self, n, d, extra=()):
        return [result("INITIAL_REVIEW", "Fable", f"sess-fable-{n}", [item(n, d)]),
                result("INITIAL_REVIEW", "Opus", f"sess-opus-{n}", [item(n, d)])] + list(extra)

    def test_unchanged_pass_ready(self):
        p = prop(1, REG2)
        d = digest_of(p)
        rep = self.report([p], [result("INITIAL_REVIEW", "Opus", "sess-opus-1", [item(1, d)])])
        r = self.row(rep, 1)
        self.assertEqual(r["outcome"], "READY")
        self.assertFalse(r["digestChanged"])
        self.assertEqual(r["initialDispositions"], {"Opus": ["PASS"]})
        self.assertEqual(r["gatePriority"], "P2")
        self.assertEqual(rep["aggregates"]["outcomes"]["READY"], 1)

    def test_p0_one_family_pending(self):
        p = prop(1)
        d = digest_of(p)
        rep = self.report([p], [result("INITIAL_REVIEW", "Fable", "sess-fable-1", [item(1, d)])])
        r = self.row(rep, 1)
        self.assertEqual(r["outcome"], "NOT_READY_PENDING_REVIEW")
        self.assertIn("Opus", r["readiness"]["reasons"][0])
        self.assertEqual(rep["aggregates"]["byGatePriority"]["P0"], {"NOT_READY_PENDING_REVIEW": 1})

    def test_split_with_successors_ready(self):
        a = prop(1, lifecycle={"state": "SPLIT", "reason": "r", "successorIds": [pid(2), pid(3)]})
        b, c = prop(2), prop(3)
        frozen = {pid(1): "f" * 64}
        results = self.p0_passes(1, "f" * 64) + self.p0_passes(2, digest_of(b)) + self.p0_passes(3, digest_of(c))
        frozen.update({pid(2): digest_of(b), pid(3): digest_of(c)})
        rep = self.report([a, b, c], results, frozen=frozen, members=[pid(1)])
        r = self.row(rep, 1)
        self.assertEqual(r["outcome"], "REPLACED_ALL_SUCCESSORS_READY")
        self.assertEqual(r["readiness"], "replaced")
        self.assertEqual(r["successorIds"], [pid(2), pid(3)])
        self.assertTrue(all(s["ready"] for s in r["successorReadiness"]))
        self.assertEqual({o["id"] for o in rep["outsideManifest"]}, {pid(2), pid(3)})
        self.assertEqual(rep["outsideManifest"][0]["successorOf"], [pid(1)])
        self.assertEqual(rep["aggregates"]["lifecycle"]["split"], 1)

    def test_split_with_unready_successor_follows_transitively(self):
        a = prop(1, lifecycle={"state": "SPLIT", "reason": "r", "successorIds": [pid(2)]})
        b = prop(2, lifecycle={"state": "SUPERSEDED", "reason": "r", "successorIds": [pid(3)]})
        c = prop(3)
        rep = self.report([a, b, c], [], frozen={pid(1): "f" * 64}, members=[pid(1)])
        r = self.row(rep, 1)
        self.assertEqual(r["outcome"], "REPLACED_SOME_SUCCESSORS_NOT_READY")
        self.assertEqual(r["successorIds"], [pid(2), pid(3)])
        self.assertEqual([s["id"] for s in r["successorReadiness"]], [pid(3)])

    def test_open_major_at_current_digest(self):
        p = prop(1, REG2)
        d = digest_of(p)
        rep = self.report([p], [result("FINAL_REVIEW", "Opus", "sess-opus-1",
                                       [item(1, d, "CORRECT", [finding()])])])
        self.assertEqual(self.row(rep, 1)["outcome"], "NOT_READY_OPEN_FINDING")
        om = rep["aggregates"]["openMaterialAtCurrentDigest"]
        self.assertEqual((om["MAJOR"], om["CRITICAL"], om["propositions"]), (1, 0, [pid(1)]))
        self.assertEqual(rep["aggregates"]["findingsByPhaseSeverity"]["FINAL_REVIEW"]["MAJOR"], 1)
        self.assertEqual(rep["aggregates"]["findingsByPhaseCode"]["FINAL_REVIEW"], {"SCOPE": 1})

    def test_rejected_untouched(self):
        p = prop(1, REG2, review={"decision": "REJECTED"})
        rep = self.report([p], [])
        r = self.row(rep, 1)
        self.assertEqual((r["outcome"], r["formalStatus"]), ("UNCHANGED_REJECTED", "REJECTED"))

    def test_rejected_but_reviewed_is_not_untouched(self):
        p = prop(1, REG2, review={"decision": "REJECTED"})
        d = digest_of(p)
        rep = self.report([p], [result("INITIAL_REVIEW", "Opus", "sess-opus-1", [item(1, d)])])
        self.assertEqual(self.row(rep, 1)["outcome"], "READY")

    def test_changed_digest_and_improvement_rounds(self):
        old = prop(1, REG2)
        new = prop(1, REG2, claim="better")
        d0, d1 = digest_of(old), digest_of(new)
        results = [result("INITIAL_REVIEW", "Opus", "sess-opus-1", [item(1, d0, "CORRECT", [finding("MINOR", "OPEN")])], "10"),
                   result("IMPROVEMENT", "Sonnet", "sess-imp-1", [item(1, d0, "CORRECT", out=d1, unread=["a", "b"])], "11",
                          effort={"wallSeconds": 5.0}),
                   result("IMPROVEMENT", "Sonnet", "sess-imp-2", [item(1, d1, "PASS", out=d1, unread=["b"])], "12"),
                   result("FINAL_REVIEW", "Fable", "sess-fable-1", [item(1, d1)], "13", effort={"wallSeconds": 7.0})]
        rep = self.report([new], results, frozen={pid(1): d0})
        r = self.row(rep, 1)
        self.assertTrue(r["digestChanged"])
        self.assertEqual([i["disposition"] for i in r["improvementDispositions"]], ["CORRECT", "PASS"])
        self.assertEqual(r["finalDispositions"], {"Fable": ["PASS"]})
        self.assertEqual(r["outcome"], "READY")
        agg = rep["aggregates"]
        self.assertEqual(agg["corrections"]["improvementItemsCorrectManifest"], 1)
        self.assertEqual(agg["unreadSourcesDistinct"]["IMPROVEMENT"], 2)
        self.assertEqual(agg["effortSelfReported"]["wallSeconds"]["sum"], 12.0)
        self.assertIsNone(agg["effortSelfReported"]["tokens"]["sum"])

    def test_agreement_counting(self):
        props = [prop(n) for n in range(1, 5)]
        d = {p["id"]: digest_of(p) for p in props}
        fable = [item(1, d[pid(1)]), item(2, d[pid(2)]), item(3, d[pid(3)], "CORRECT", [finding("MAJOR")]),
                 item(4, d[pid(4)], "CORRECT", [finding("MINOR")])]
        opus = [item(1, d[pid(1)]), item(2, d[pid(2)], "CORRECT", [finding("MINOR")]),
                item(3, d[pid(3)], "CORRECT", [finding("MAJOR")]), item(4, d[pid(4)])]
        # a pair on a different input digest does not count
        stale = item(1, "e" * 64)
        rep = self.report(props, [result("INITIAL_REVIEW", "Fable", "sess-fable-1", fable),
                                  result("INITIAL_REVIEW", "Opus", "sess-opus-1", opus),
                                  result("INITIAL_REVIEW", "Opus", "sess-opus-2", [stale])])
        ag = rep["aggregates"]["initialAgreement"]
        self.assertEqual(ag, {"pairs": 4, "sameDisposition": 2, "passVsNonPass": 2, "oneRaisedMaterialOtherNone": 0})

    def test_one_family_material_other_none(self):
        p = prop(1)
        d = digest_of(p)
        rep = self.report([p], [result("INITIAL_REVIEW", "Fable", "sess-fable-1", [item(1, d, "CORRECT", [finding("CRITICAL")])]),
                                result("INITIAL_REVIEW", "Opus", "sess-opus-1", [item(1, d)])])
        ag = rep["aggregates"]["initialAgreement"]
        self.assertEqual((ag["pairs"], ag["sameDisposition"], ag["passVsNonPass"], ag["oneRaisedMaterialOtherNone"]),
                         (1, 0, 1, 1))

    def test_p0_dual_family_final_agreement(self):
        p = prop(1)
        d = digest_of(p)
        rep = self.report([p], [result("FINAL_REVIEW", "Fable", "sess-fable-1", [item(1, d)]),
                                result("FINAL_REVIEW", "Opus", "sess-opus-1", [item(1, d)])])
        agg = rep["aggregates"]["p0DualFamilyFinal"]
        self.assertEqual((agg["p0Total"], agg["sameFinalDisposition"], agg["bothFinalPass"],
                          agg["readyWithBothFamiliesPass"]), (1, 1, 1, 1))

    def test_deterministic_and_markdown(self):
        p = prop(1)
        d = digest_of(p)
        results = self.p0_passes(1, d)
        a, b = self.report([p], results), self.report([p], results)
        self.assertEqual(json.dumps(a), json.dumps(b))
        text = reconcile.markdown(a)
        self.assertIn("## Per proposition", text)
        self.assertIn(pid(1), text)


if __name__ == "__main__":
    unittest.main()
