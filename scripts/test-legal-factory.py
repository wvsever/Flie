#!/usr/bin/env python3
"""Synthetic-fixture tests of the legal review factory tooling (queue, claims, results, metrics). No corpus reads."""
import copy
import datetime
import hashlib
import json
import pathlib
import sys
import tempfile
import threading
import unittest

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from legalfactory import claims, metrics, protocol, queue, results  # noqa: E402

REG0 = "REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"  # P0
REG1 = "REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"  # P1
REG2 = "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"  # P2
COMMIT = "a" * 40


def pid(n):
    return f"lk-{n:08x}-0000-4000-8000-000000000000"


def digest_of(proposition):
    return hashlib.sha256(json.dumps(proposition, sort_keys=True).encode()).hexdigest()


def prop(n, reg=REG0, source="src-a", edges=(), lifecycle=None, source_hash="h" * 64):
    p = {"id": pid(n), "regulatoryIds": [reg], "kind": "obligation", "claim": f"claim {n}",
         "evidence": [{"id": "e1", "sourceId": source, "sourceSha256": source_hash, "passageId": "p-" + "0" * 24}],
         "relationships": [{"type": t, "target": pid(m), "evidenceIds": ["e1"], "note": "n"} for t, m in edges]}
    if lifecycle:
        p["lifecycle"] = lifecycle
    return p


def corpus(root, props, sources=None, result_list=()):
    root = pathlib.Path(root)
    (root / queue.PROP_DIR).mkdir(parents=True)
    for p in props:
        (root / queue.PROP_DIR / f"{p['id']}.json").write_text(json.dumps(p))
    (root / queue.SOURCES).parent.mkdir(parents=True, exist_ok=True)
    rows = sources if sources is not None else [{"id": "src-a", "sha256": "h" * 64, "authority": "LEGISLATION"}]
    (root / queue.SOURCES).write_text("".join(json.dumps(r) + "\n" for r in rows))
    (root / queue.RESULTS).mkdir(parents=True, exist_ok=True)
    for r in result_list:
        name = results.RESULT_NAME.format(package=r["packageId"], phase=r["phase"], session=r["actor"]["sessionId"])
        (root / queue.RESULTS / name).write_text(json.dumps(r))


def snap(root, props, **kw):
    corpus(root, props, **{k: v for k, v in kw.items() if k in ("sources", "result_list")})
    return queue.snapshot(root, digest_fn=digest_of)


def package_for(n):
    return "lp-" + hashlib.sha256(str(n).encode()).hexdigest()[:24]


def result(package, phase, family, session, items, blocked=(), effort=None):
    role = "IMPROVER" if phase == "IMPROVEMENT" else "REVIEWER"
    ids = [i["propositionId"] for i in items] + [b["propositionId"] for b in blocked]
    r = {"schemaVersion": protocol.RESULT_VERSION, "protocolVersion": protocol.PROTOCOL_VERSION,
         "packageId": package, "phase": phase, "actor": {"role": role, "family": family, "sessionId": session},
         "baseCommit": COMMIT, "startedAt": "2026-12-10T10:00:00Z", "completedAt": "2026-12-10T11:00:00Z",
         "assigned": ids, "items": list(items), "blocked": list(blocked), "checks": []}
    if effort:
        r["effort"] = effort
    return r


def item(n, digest, disposition="PASS", findings=(), outcome="YIELDED_CLAIMS"):
    return {"propositionId": pid(n), "inputSha256": digest, "digestVersion": protocol.DIGEST_VERSION,
            "disposition": disposition, "findings": list(findings),
            "passages": [{"passageId": "p-" + "1" * 24, "outcome": outcome}]}


class Clock:
    def __init__(self):
        self.t = datetime.datetime(2026, 12, 10, 12, 0, tzinfo=datetime.timezone.utc)

    def __call__(self):
        return self.t

    def advance(self, seconds):
        self.t += datetime.timedelta(seconds=seconds)


class QueueTests(unittest.TestCase):
    def build(self, props, **kw):
        with tempfile.TemporaryDirectory() as d:
            s = snap(d, props, **{k: v for k, v in kw.items() if k in ("sources", "result_list")})
            return queue.build_queue(s, **{k: v for k, v in kw.items() if k in ("scope", "size", "max_size")}), s

    def test_deterministic_and_order_independent(self):
        props = [prop(n, source=f"s{n % 3}") for n in range(1, 31)]
        a, _ = self.build(props, size=7)
        b, _ = self.build(list(reversed(props)), size=7)
        self.assertEqual(queue.dump(a), queue.dump(b))
        self.assertTrue(all(p["packageId"].startswith("lp-") and len(p["packageId"]) == 27 for p in a["packages"]))

    def test_package_id_matches_the_pilot_form(self):
        from legalfactory import pilot
        q, _ = self.build([prop(1), prop(2)])
        p = q["packages"][0]
        members = [(m["id"], m["digest"]) for m in p["members"]]
        self.assertEqual(p["packageId"], pilot.package_id(q["scope"], members, q["protocolVersion"]))

    def test_unrelated_change_keeps_other_packages(self):
        props = [prop(n) for n in range(1, 41)]
        a, _ = self.build(props, size=10)
        changed = copy.deepcopy(props)
        changed[0]["claim"] = "different"
        b, _ = self.build(changed, size=10)
        ids_a = [p["packageId"] for p in a["packages"]]
        ids_b = [p["packageId"] for p in b["packages"]]
        self.assertEqual(len(ids_a), len(ids_b))
        self.assertEqual(sum(x != y for x, y in zip(ids_a, ids_b)), 1)
        self.assertEqual([p["workId"] for p in a["packages"]], [p["workId"] for p in b["packages"]])

    def test_size_bounds_and_dependency_grouping(self):
        chain = [prop(n, edges=[("DEPENDS_ON", n + 1)] if n < 8 else []) for n in range(1, 9)]
        others = [prop(n) for n in range(20, 45)]
        q, _ = self.build(chain + others, size=5, max_size=10)
        by_member = {m["id"]: p for p in q["packages"] for m in p["members"]}
        self.assertEqual(len({by_member[pid(n)]["packageId"] for n in range(1, 9)}), 1)  # kept together above target
        self.assertTrue(by_member[pid(1)]["reasons"])
        self.assertTrue(all(p["size"] <= 10 for p in q["packages"]))
        self.assertEqual(sum(p["size"] for p in q["packages"]), 33)

    def test_oversize_group_is_split_with_listed_dependencies(self):
        chain = [prop(n, edges=[("DEPENDS_ON", n + 1)] if n < 12 else []) for n in range(1, 13)]
        q, _ = self.build(chain, size=4, max_size=6)
        self.assertEqual([p["size"] for p in q["packages"]], [4, 4, 4])
        cross = [d for p in q["packages"] for d in p["dependencies"]]
        self.assertEqual(len(cross), 2)
        self.assertTrue(all(d["package"] for d in cross))

    def test_priority_order_with_stale_p0_first(self):
        p0a, p0b, p1, p2 = prop(1), prop(2), prop(3, REG1), prop(4, REG2)
        p0a_old = copy.deepcopy(p0a)  # reviewed at an older digest
        old = digest_of(p0a_old)
        p0a["claim"] = "changed"
        res = result(package_for(1), "INITIAL_REVIEW", "Fable", "fable-session-1", [item(1, old)])
        q, _ = self.build([p2, p1, p0b, p0a], result_list=[res], size=1, max_size=1)
        order = [p["members"][0]["id"] for p in q["packages"]]
        self.assertEqual(order, [pid(1), pid(2), pid(3), pid(4)])
        self.assertEqual([p["rank"] for p in q["packages"]], [0, 1, 3, 4])

    def test_excludes_ready_and_inactive(self):
        gone = prop(1, lifecycle={"state": "SUPERSEDED", "reason": "x", "successorIds": [pid(2)]})
        with tempfile.TemporaryDirectory() as d:
            props = [gone, prop(2, REG1), prop(3, REG1)]
            s = snap(d, props)
            d2 = {p["id"]: p["digest"] for p in s["records"].values()}
            ready = [result(package_for(2), "INITIAL_REVIEW", "Fable", "fable-session-1", [item(3, d2[pid(3)])])]
            for r in ready:
                name = results.RESULT_NAME.format(package=r["packageId"], phase=r["phase"], session="fable-session-1")
                (pathlib.Path(d) / queue.RESULTS / name).write_text(json.dumps(r))
            s = queue.snapshot(d, digest_fn=digest_of)
            q = queue.build_queue(s)
            queued = {m["id"] for p in q["packages"] for m in p["members"]}
            self.assertEqual(queued, {pid(2)})

    def test_check_reproduces_and_detects_change(self):
        with tempfile.TemporaryDirectory() as d:
            s = snap(d, [prop(n) for n in range(1, 6)])
            raw = queue.dump(queue.build_queue(s, size=2))
            self.assertTrue(queue.check(s, raw)[0])
            self.assertFalse(queue.check(s, raw.replace(b'"size": 2', b'"size": 3'))[0])

    def test_source_change_gives_new_package_same_work(self):
        a, _ = self.build([prop(1, REG1), prop(2, REG1)])
        b, sb = self.build([prop(1, REG1, source_hash="z" * 64), prop(2, REG1)])
        self.assertEqual(sb["records"][pid(1)]["sourceDrift"], ["src-a"])
        self.assertNotEqual(a["packages"][0]["packageId"], b["packages"][0]["packageId"])
        self.assertEqual(a["packages"][0]["workId"], b["packages"][0]["workId"])

    def test_scope_selects(self):
        q, _ = self.build([prop(1), prop(2, REG1)], scope="P1")
        self.assertEqual([m["id"] for p in q["packages"] for m in p["members"]], [pid(2)])


class ClaimTests(unittest.TestCase):
    def setUp(self):
        self.dir = tempfile.TemporaryDirectory()
        self.clock = Clock()
        self.ledger = claims.Ledger(pathlib.Path(self.dir.name) / "claims.json", self.clock)
        self.pkg = {"packageId": package_for(1), "members": [{"id": pid(1), "digest": "d1"}, {"id": pid(2), "digest": "d2"}]}
        self.other = {"packageId": package_for(2), "members": [{"id": pid(2), "digest": "d2"}, {"id": pid(3), "digest": "d3"}]}

    def tearDown(self):
        self.dir.cleanup()

    def test_duplicate_improver_claim_refused_reviewers_allowed(self):
        self.ledger.claim(self.pkg, "improver-1", "IMPROVER", 600)
        with self.assertRaises(claims.ConflictError):
            self.ledger.claim(self.other, "improver-2", "IMPROVER", 600)  # shares a proposition
        with self.assertRaises(claims.ConflictError):
            self.ledger.claim(self.pkg, "improver-1", "IMPROVER", 600)
        self.ledger.claim(self.pkg, "fable-rev-1", "REVIEWER", 600)
        self.ledger.claim(self.pkg, "opus-rev-1", "REVIEWER", 600)
        self.assertEqual(len(self.ledger.live()), 3)

    def test_simultaneous_claims_second_fails(self):
        base = self.ledger.load()["revision"]
        self.assertEqual(self.ledger.claim(self.pkg, "improver-1", "IMPROVER", 600, base_revision=base), base + 1)
        with self.assertRaises(claims.ConflictError):
            self.ledger.claim(self.other, "improver-2", "IMPROVER", 600, base_revision=base)

    def test_threaded_claims_one_wins(self):
        outcomes = []

        def go(name):
            try:
                self.ledger.claim(self.pkg, name, "IMPROVER", 600, base_revision=0)
                outcomes.append("ok")
            except claims.ConflictError:
                outcomes.append("conflict")

        threads = [threading.Thread(target=go, args=(f"improver-{n}",)) for n in range(4)]
        [t.start() for t in threads]
        [t.join() for t in threads]
        self.assertEqual(sorted(outcomes), ["conflict"] * 3 + ["ok"])
        self.assertEqual(self.ledger.load()["revision"], 1)

    def test_lease_expiry_reclaim_and_heartbeat(self):
        self.ledger.claim(self.pkg, "improver-1", "IMPROVER", 100)
        self.clock.advance(60)
        self.ledger.heartbeat(self.pkg["packageId"], "improver-1")
        self.clock.advance(60)  # past the first lease, inside the extended one
        with self.assertRaises(claims.ConflictError):
            self.ledger.claim(self.other, "improver-2", "IMPROVER", 100)
        self.clock.advance(100)
        self.ledger.claim(self.other, "improver-2", "IMPROVER", 100)  # reclaimed after expiry
        states = {(c["session"], c["state"]) for c in self.ledger.load()["claims"]}
        self.assertEqual(states, {("improver-1", "QUEUED"), ("improver-2", "CLAIMED")})
        with self.assertRaises(claims.ConflictError):
            self.ledger.heartbeat(self.pkg["packageId"], "improver-1")  # lease lost
        self.assertEqual(self.ledger.load()["claims"][0]["history"][-1]["reason"], "lease expired")

    def test_expire_stale_only_bumps_when_needed(self):
        self.ledger.claim(self.pkg, "improver-1", "IMPROVER", 100)
        before = self.ledger.load()["revision"]
        self.assertEqual(self.ledger.expire_stale(), before)
        self.clock.advance(101)
        self.assertEqual(self.ledger.expire_stale(), before + 1)

    def test_complete_refuses_changed_digest_and_marks_stale(self):
        self.ledger.claim(self.pkg, "improver-1", "IMPROVER", 600)
        with self.assertRaises(claims.StaleError):
            self.ledger.complete(self.pkg["packageId"], "improver-1", {pid(1): "d1", pid(2): "CHANGED"})
        c = self.ledger.load()["claims"][0]
        self.assertEqual(c["state"], "STALE")
        self.assertEqual(c["completion"]["staleIds"], [pid(2)])
        self.ledger.claim(self.other, "improver-2", "IMPROVER", 600)  # the stale claim no longer blocks

    def test_complete_refuses_missing_digest(self):
        self.ledger.claim(self.pkg, "improver-1", "IMPROVER", 600)
        with self.assertRaises(claims.StaleError):
            self.ledger.complete(self.pkg["packageId"], "improver-1", {pid(1): "d1"})

    def test_partial_blocked_completion_counted(self):
        self.ledger.claim(self.pkg, "fable-rev-1", "REVIEWER", 600)
        self.ledger.complete(self.pkg["packageId"], "fable-rev-1", {pid(1): "d1", pid(2): "d2"}, blocked=[pid(2)])
        s = self.ledger.summary()
        self.assertEqual((s["membersCompleted"], s["membersBlocked"], s["states"]["COMPLETE"]), (1, 1, 1))
        self.ledger.claim(self.other, "opus-rev-1", "REVIEWER", 600)
        self.ledger.complete(self.other["packageId"], "opus-rev-1", {pid(2): "d2", pid(3): "d3"}, blocked=[pid(2), pid(3)])
        self.assertEqual(self.ledger.summary()["states"]["BLOCKED"], 1)

    def test_transitions_recorded_and_checked(self):
        self.ledger.claim(self.pkg, "improver-1", "IMPROVER", 600, base_commit=COMMIT)
        with self.assertRaises(claims.ConflictError):
            self.ledger.transition(self.pkg["packageId"], "improver-1", "REVIEWING", "wrong role")
        self.ledger.transition(self.pkg["packageId"], "improver-1", "IMPROVING", "start")
        self.ledger.release(self.pkg["packageId"], "improver-1", "giving up")
        c = self.ledger.load()["claims"][0]
        self.assertEqual([h["to"] for h in c["history"]], ["CLAIMED", "IMPROVING", "QUEUED"])
        self.assertEqual(c["history"][0]["baseCommit"], COMMIT)
        self.assertEqual(c["attempt"], 1)
        self.ledger.claim(self.pkg, "improver-1", "IMPROVER", 600)
        self.assertEqual(self.ledger.load()["claims"][1]["attempt"], 2)


class ResultTests(unittest.TestCase):
    def test_p0_needs_both_families_on_identical_digest(self):
        pkg = package_for(1)
        props = {pid(1): {"digest": "d2", "priority": "P0"}}
        fable_old = result(pkg, "INITIAL_REVIEW", "Fable", "fable-session-1", [item(1, "d1")])
        opus = result(pkg, "INITIAL_REVIEW", "Opus", "opus-session-1", [item(1, "d2")])
        fable = result(pkg, "FINAL_REVIEW", "Fable", "fable-session-2", [item(1, "d2")])
        r = results.package_readiness(props, [fable_old, opus])[pid(1)]
        self.assertFalse(r["ready"])
        self.assertTrue(any("Fable" in x for x in r["reasons"]))
        self.assertTrue(results.package_readiness(props, [fable_old, opus, fable])[pid(1)]["ready"])
        self.assertTrue(results.package_readiness({pid(1): {"digest": "d2", "priority": "P1"}}, [opus])[pid(1)]["ready"])

    def test_self_review_rejected(self):
        pkg = package_for(1)
        edit = result(pkg, "IMPROVEMENT", "Sonnet", "sonnet-session-1", [dict(item(1, "d1"), outputSha256="d2" * 32)])
        edit["items"][0]["inputSha256"] = "d1" * 32
        review = result(pkg, "FINAL_REVIEW", "Opus", "sonnet-session-1", [item(1, "d2" * 32)])
        r = results.package_readiness({pid(1): {"digest": "d2" * 32, "priority": "P1"}}, [edit, review])[pid(1)]
        self.assertFalse(r["ready"])
        self.assertTrue(any("own revision" in x for x in r["reasons"]))

    def test_load_and_reconcile_files(self):
        digest = "a" * 64
        pkg = package_for(1)
        good = result(pkg, "INITIAL_REVIEW", "Fable", "fable-session-1", [item(1, digest), item(2, digest)])
        manifest = {"packageId": pkg, "members": [{"id": pid(n), "digest": digest} for n in (1, 2, 3)]}
        with tempfile.TemporaryDirectory() as d:
            corpus(d, [prop(1)], result_list=[good])
            d = pathlib.Path(d)
            (d / queue.RESULTS / "wrong-name.json").write_text(json.dumps(good))
            broken = copy.deepcopy(good)
            broken["assigned"] = [pid(1)]  # item 2 unaccounted
            (d / queue.RESULTS / "bad.json").write_text(json.dumps(broken))
            entries, errors = results.load_results(d / queue.RESULTS)
            self.assertEqual(len(entries), 1)
            self.assertEqual(sorted(e["file"] for e in errors), ["bad.json", "wrong-name.json"])
            rec = results.reconcile(entries, manifest)
            self.assertEqual(len(rec["errors"]), 1)
            self.assertIn(pid(3), rec["errors"][0])  # missing item
            stale = results.reconcile(entries, {**manifest, "members": [{"id": pid(1), "digest": "b" * 64}]})
            self.assertEqual(len(stale["stale"]), 1)

    def test_duplicate_item_and_duplicate_phase(self):
        pkg = package_for(1)
        dup = result(pkg, "INITIAL_REVIEW", "Fable", "fable-session-1", [item(1, "a" * 64), item(1, "a" * 64)])
        with self.assertRaises(protocol.ProtocolError):
            protocol.validate_result(dup)
        good = result(pkg, "INITIAL_REVIEW", "Fable", "fable-session-1", [item(1, "a" * 64)])
        errors = results.reconcile([("a.json", good), ("b.json", copy.deepcopy(good))])["errors"]
        self.assertEqual(len(errors), 1)
        self.assertIn("recorded twice", errors[0])


class MetricsTests(unittest.TestCase):
    def make(self, d, props, result_list=(), sources=None):
        s = snap(d, props, sources=sources, result_list=result_list)
        return s, results.plain(s["results"])

    def digests(self, props):
        return {p["id"]: digest_of(p) for p in props}

    def test_split_accounting(self):
        orig = prop(1, lifecycle={"state": "SPLIT", "reason": "compound", "successorIds": [pid(2), pid(3)]})
        a, b = prop(2), prop(3)
        props = [orig, a, b]
        dig = self.digests(props)
        pkg = package_for(1)
        fable = result(pkg, "INITIAL_REVIEW", "Fable", "fable-session-1",
                       [item(1, dig[pid(1)]), item(2, dig[pid(2)])])
        opus = result(pkg, "INITIAL_REVIEW", "Opus", "opus-session-1",
                      [item(1, dig[pid(1)]), item(2, dig[pid(2)])])
        with tempfile.TemporaryDirectory() as d:
            s, rs = self.make(d, props, [fable, opus])
            m = metrics.build_metrics(s, rs)
            self.assertEqual(m["overall"]["finalDigestReviewed"], 1)  # original not covered: successor 3 unreviewed
            self.assertEqual(m["splitAccounting"], {"originals": 1, "fullyAccounted": 0, "withoutSuccessors": 0})
        fable["items"].append(item(3, dig[pid(3)]))
        fable["assigned"].append(pid(3))
        opus["items"].append(item(3, dig[pid(3)]))
        opus["assigned"].append(pid(3))
        with tempfile.TemporaryDirectory() as d:
            s, rs = self.make(d, props, [fable, opus])
            m = metrics.build_metrics(s, rs)
            self.assertEqual(m["overall"]["finalDigestReviewed"], 3)
            self.assertEqual(m["splitAccounting"]["fullyAccounted"], 1)
            self.assertEqual(m["overall"]["p0DualFamilyAgreement"], 3)

    def test_counts_and_stability(self):
        p1, p2, p3 = prop(1), prop(2, REG1), prop(3, REG2)
        p2["secondOpinions"] = [{"reviewer": "Fable", "reviewedOn": "2026-12-09", "verdict": "OK", "report": "x"}]
        p3["review"] = {"decision": "RESEARCH_REVIEWED"}
        props = [p1, p2, p3]
        dig = self.digests(props)
        finding = {"id": "f1", "code": "SCOPE", "severity": "MAJOR", "path": "/action", "explanation": "x",
                   "resolution": "OPEN", "rootCause": "COMPOUND"}
        pkg = package_for(1)
        r1 = result(pkg, "INITIAL_REVIEW", "Fable", "fable-session-1",
                    [item(1, "f" * 64), item(2, dig[pid(2)], "CORRECT", [finding], "BLOCKED")],
                    blocked=[{"propositionId": pid(3), "reason": "source missing"}], effort={"wallSeconds": 12.5})
        with tempfile.TemporaryDirectory() as d:
            s, rs = self.make(d, props, [r1])
            m = metrics.build_metrics(s, rs, graph={"errors": 2}, duplicates=None, as_of="2026-12-10")
            again = metrics.build_metrics(s, rs, graph={"errors": 2}, duplicates=None, as_of="2026-12-10")
        self.assertEqual(metrics.dumps(m), metrics.dumps(again))
        self.assertEqual(metrics.markdown(m), metrics.markdown(again))
        o = m["overall"]
        self.assertEqual((o["total"], o["PROPOSED"], o["RESEARCH_REVIEWED"]), (3, 2, 1))
        self.assertEqual(o["stale"], 1)
        self.assertEqual(o["recheckQueue"], 1)
        self.assertEqual(o["blocked"], 1)
        self.assertEqual(o["legacySecondOpinions"], 1)
        self.assertEqual(o["openMaterialFindings"], 1)
        self.assertEqual(o["findingsBySeverity"], {"MAJOR": 1})
        self.assertEqual(o["findingsByRootCause"], {"COMPOUND": 1})
        self.assertEqual(o["passageDispositions"], {"BLOCKED": 1, "YIELDED_CLAIMS": 1})
        self.assertEqual(m["graph"], {"errors": 2})
        self.assertEqual(m["duplicateCandidates"], "unknown")
        self.assertEqual(m["effort"]["wallSeconds"], 12.5)
        self.assertEqual(m["effort"]["tokens"], "unknown")
        self.assertEqual(list(m["byPriority"]), ["P0", "P1", "P2"])
        self.assertEqual(m["byAuthority"]["LEGISLATION"]["total"], 3)
        self.assertEqual(m["asOf"], "2026-12-10")

    def test_unknown_graph_and_effort(self):
        with tempfile.TemporaryDirectory() as d:
            s, rs = self.make(d, [prop(1)])
            m = metrics.build_metrics(s, rs)
        self.assertEqual(m["graph"], "unknown")
        self.assertEqual(m["effort"]["wallSeconds"], "unknown")
        self.assertIsNone(m["asOf"])


if __name__ == "__main__":
    unittest.main()
