#!/usr/bin/env python3
"""Tests of the shared git-backed claim ledger and of leases: two clones of one bare repository stand for two
environments. Synthetic data only; git and the file system are the only dependencies."""
import datetime
import pathlib
import subprocess
import sys
import tempfile
import threading
import unittest

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from legalfactory import claims  # noqa: E402

BRANCH = "legal-factory/claims"


def pid(n):
    return f"lk-{n:08x}-0000-4000-8000-000000000000"


def package(n, members):
    return {"packageId": f"lp-{n:024x}", "members": [{"id": pid(m), "digest": f"d{m}"} for m in members]}


class Clock:
    def __init__(self):
        self.t = datetime.datetime(2026, 12, 10, 12, 0, tzinfo=datetime.timezone.utc)

    def __call__(self):
        return self.t

    def advance(self, seconds):
        self.t += datetime.timedelta(seconds=seconds)


def git(cwd, *args):
    return subprocess.run(["git", *args], cwd=cwd, check=True, capture_output=True, text=True).stdout


class SharedLedgerTest(unittest.TestCase):
    def setUp(self):
        self.dir = tempfile.TemporaryDirectory()
        root = pathlib.Path(self.dir.name)
        self.bare = root / "origin.git"
        git(root, "init", "--bare", "-b", "main", str(self.bare))
        self.clones = []
        for name in ("env-a", "env-b"):
            git(root, "clone", "--quiet", str(self.bare), str(root / name))
            self.clones.append(root / name)
        self.clock = Clock()
        self.a, self.b = (self.ledger(c) for c in self.clones)
        self.p1, self.p2 = package(1, [1, 2]), package(2, [2, 3])

    def tearDown(self):
        self.dir.cleanup()

    def ledger(self, clone, remote="origin"):
        return claims.Ledger(None, self.clock, backend=claims.GitBackend(clone, remote, BRANCH))

    def test_retry_attempt_projection_preserves_history_and_independent_sessions(self):
        self.a.claim(self.p1, "reviewer-a", "REVIEWER", 60)
        self.clock.advance(61)
        self.a.claim(self.p1, "reviewer-a", "REVIEWER", 60)
        self.b.claim(self.p1, "reviewer-b", "REVIEWER", 60)
        before = self.a.load()
        summary = self.a.summary()
        projection = summary["attemptProjection"]
        self.assertEqual(summary["states"]["QUEUED"], 1)
        self.assertEqual(projection["totalAttempts"], 3)
        self.assertEqual(projection["distinctSessionPackageRoleDigestBindings"], 2)
        self.assertEqual(projection["latestAttemptStates"]["QUEUED"], 0)
        self.assertEqual(projection["latestAttemptStates"]["CLAIMED"], 2)
        self.assertEqual(projection["earlierAttemptStates"]["QUEUED"], 1)
        self.assertEqual(self.a.load(), before)

    def test_attempt_projection_separates_changed_member_digests(self):
        self.a.claim(self.p1, "reviewer-a", "REVIEWER", 60)
        self.clock.advance(61)
        revised = package(1, [1, 2])
        revised["members"][0]["digest"] = "changed"
        self.a.claim(revised, "reviewer-a", "REVIEWER", 60)
        projection = self.a.summary()["attemptProjection"]
        self.assertEqual(projection["distinctSessionPackageRoleDigestBindings"], 2)
        self.assertEqual(projection["latestAttemptStates"]["QUEUED"], 1)
        self.assertEqual(projection["earlierAttemptStates"]["QUEUED"], 0)

    def test_absent_branch_is_an_empty_ledger_and_first_claim_creates_it(self):
        self.assertEqual(self.a.load()["revision"], 0)
        self.assertEqual(self.a.claim(self.p1, "improver-1", "IMPROVER", 600), 1)
        self.assertEqual(self.b.load()["revision"], 1)  # visible from the other environment
        log = git(self.bare, "log", "--format=%s%n%an", BRANCH)
        self.assertIn("claim lp-000000000000000000000001 improver-1", log)

    def test_claim_fetch_does_not_read_or_overwrite_shared_fetch_head(self):
        self.a.claim(self.p1, "improver-1", "IMPROVER", 600)
        clone = self.clones[0]
        fetch_head = clone / ".git" / "FETCH_HEAD"
        sentinel = b"unrelated fetch from another worker\n"
        fetch_head.write_bytes(sentinel)
        self.assertEqual(self.a.load()["revision"], 1)
        self.assertEqual(fetch_head.read_bytes(), sentinel)
        self.assertEqual(git(clone, "for-each-ref", "--format=%(refname)",
                             "refs/legal-factory/ledger/").strip(), "")

    def test_working_tree_and_branch_untouched(self):
        clone = self.clones[0]
        (clone / "f.txt").write_text("x")
        git(clone, "add", "f.txt")
        git(clone, "-c", "user.name=t", "-c", "user.email=t@example.invalid", "commit", "-qm", "init")
        before = (git(clone, "rev-parse", "HEAD"), git(clone, "status", "--porcelain"))
        self.a.claim(self.p1, "improver-1", "IMPROVER", 600)
        self.assertEqual((git(clone, "rev-parse", "HEAD"), git(clone, "status", "--porcelain")), before)
        self.assertEqual(git(clone, "ls-files").split(), ["f.txt"])

    def test_improver_exclusive_across_environments(self):
        self.a.claim(self.p1, "improver-1", "IMPROVER", 600)
        with self.assertRaises(claims.ConflictError):
            self.b.claim(self.p2, "improver-2", "IMPROVER", 600)  # shares proposition 2
        self.b.claim(self.p1, "reviewer-1", "REVIEWER", 600)  # reviewers overlap
        self.a.claim(self.p1, "reviewer-2", "REVIEWER", 600)
        self.assertEqual(len(self.b.live()), 3)

    def test_exclusive_lr7c_prevents_overlap_in_both_directions(self):
        scoped = dict(self.p1, scope="remote:lr7c-exclusive.energy")
        self.a.claim(scoped, "reviewer-a", "REVIEWER", 60)
        self.assertTrue(self.b.load()["claims"][0]["exclusiveLR7C"])
        for role in ("REVIEWER", "IMPROVER"):
            with self.assertRaises(claims.ConflictError):
                self.b.claim(self.p2, "other-session", role, 60)
        self.b.claim(package(3, [4]), "other-session", "REVIEWER", 60)
        self.clock.advance(61)
        self.b.claim(self.p2, "reviewer-b", "REVIEWER", 60)
        with self.assertRaises(claims.ConflictError):
            self.a.claim(scoped, "reviewer-a", "REVIEWER", 60)
        self.assertEqual(len(self.a.live()), 1)

    def test_exclusive_lr7c_preserves_independent_review_after_completion(self):
        scoped = dict(self.p1, scope="remote:lr7c-exclusive")
        self.a.claim(scoped, "reviewer-a", "REVIEWER", 60)
        fence = self.a.last_fence
        for to in ("REVIEWING", "READY"):
            self.a.transition(scoped["packageId"], "reviewer-a", to, "test", fence=fence)
        self.a.complete(scoped["packageId"], "reviewer-a", {pid(1): "d1", pid(2): "d2"}, fence=fence)
        self.b.claim(scoped, "reviewer-b", "REVIEWER", 60)
        self.assertGreater(self.b.last_fence, fence)
        self.assertEqual(len(self.b.live()), 1)

    def test_exclusive_lr7c_rejects_improver_and_oversized_or_duplicate_members(self):
        for pkg, role in (
            (dict(self.p1, scope="remote:lr7c-exclusive"), "IMPROVER"),
            (dict(package(3, range(1, 12)), scope="remote:lr7c-exclusive"), "REVIEWER"),
            (dict(package(4, [1, 1]), scope="remote:lr7c-exclusive"), "REVIEWER"),
            (dict(package(5, []), scope="remote:lr7c-exclusive"), "REVIEWER"),
        ):
            with self.assertRaises(claims.ConflictError):
                self.a.claim(pkg, "reviewer-a", role, 60)
        self.assertEqual(self.b.load()["claims"], [])

    def test_exclusive_lr7c_revision_free_race(self):
        first = dict(self.p1, scope="remote:lr7c-exclusive.first")
        second = dict(self.p2, scope="remote:lr7c-exclusive.second")
        outcomes = []

        def go(ledger, pkg, name):
            try:
                ledger.retrying(lambda: ledger.claim(pkg, name, "REVIEWER", 60), pause=0.01)
                outcomes.append("ok")
            except claims.ConflictError:
                outcomes.append("conflict")

        threads = [threading.Thread(target=go, args=(led, pkg, name))
                   for led, pkg, name in ((self.a, first, "reviewer-a"), (self.b, second, "reviewer-b"))]
        [thread.start() for thread in threads]
        [thread.join() for thread in threads]
        self.assertEqual(sorted(outcomes), ["conflict", "ok"])
        self.assertEqual(len(self.a.live()), 1)

    def test_two_environments_race_exactly_one_wins(self):
        for round_ in range(3):
            pkg = package(10 + round_, [100 + round_])
            outcomes = []

            def go(ledger, name, base):
                try:
                    ledger.claim(pkg, name, "IMPROVER", 600, base_revision=base)
                    outcomes.append("ok")
                except claims.ConflictError:
                    outcomes.append("conflict")

            base = self.a.load()["revision"]
            threads = [threading.Thread(target=go, args=(led, f"improver-{n}", base))
                       for n, led in enumerate((self.a, self.b))]
            [t.start() for t in threads]
            [t.join() for t in threads]
            self.assertEqual(sorted(outcomes), ["conflict", "ok"])

    def test_revision_free_race_retries_and_still_one_winner(self):
        outcomes = []

        def go(ledger, name):
            try:
                ledger.retrying(lambda: ledger.claim(self.p1, name, "IMPROVER", 600), pause=0.01)
                outcomes.append("ok")
            except claims.ConflictError:
                outcomes.append("conflict")

        threads = [threading.Thread(target=go, args=(led, f"improver-{n}")) for n, led in enumerate((self.a, self.b))]
        [t.start() for t in threads]
        [t.join() for t in threads]
        self.assertEqual(sorted(outcomes), ["conflict", "ok"])
        self.assertEqual(len(self.a.load()["claims"]), 1)

    def test_push_race_is_push_rejected_and_retry_succeeds(self):
        self.a.claim(self.p1, "improver-1", "IMPROVER", 600)
        backend = self.b.backend
        real_fetch, calls = backend.fetch, []

        def stale_fetch():  # b reads, then a writes before b pushes
            result = real_fetch()
            if not calls:
                self.a.heartbeat(self.p1["packageId"], "improver-1")
            calls.append(1)
            return result

        backend.fetch = stale_fetch
        with self.assertRaises(claims.PushRejected):
            self.b.claim(package(5, [50]), "improver-2", "IMPROVER", 600)
        revision = self.b.retrying(lambda: self.b.claim(package(5, [50]), "improver-2", "IMPROVER", 600), pause=0.01)
        self.assertEqual(revision, 3)

    def test_heartbeat_renewal_and_max_ttl_cap(self):
        self.a.claim(self.p1, "improver-1", "IMPROVER", 100)
        self.clock.advance(90)
        self.b.heartbeat(self.p1["packageId"], "improver-1", ttl=500)
        self.clock.advance(300)
        self.assertEqual(len(self.a.live()), 1)  # renewed past the original expiry
        with self.assertRaises(ValueError):
            self.a.heartbeat(self.p1["packageId"], "improver-1", ttl=claims.MAX_TTL + 1)
        with self.assertRaises(ValueError):
            self.a.claim(self.p2, "improver-2", "IMPROVER", claims.MAX_TTL + 1)
        self.a.renew(self.p1["packageId"], "improver-1", ttl=claims.MAX_TTL)

    def test_expiry_requeue_and_reclaim_by_another_session(self):
        self.a.claim(self.p1, "improver-1", "IMPROVER", 100)
        self.clock.advance(50)
        with self.assertRaises(claims.ConflictError):
            self.b.claim(self.p2, "improver-2", "IMPROVER", 100)
        self.clock.advance(60)
        status = self.b.status()
        self.assertEqual((len(status["live"]), len(status["expired"])), (0, 1))
        self.b.expire_stale()
        self.assertEqual([r["session"] for r in self.b.last_expired], ["improver-1"])
        self.assertEqual(self.b.claim(self.p2, "improver-2", "IMPROVER", 100), 3)
        states = {(c["session"], c["state"]) for c in self.a.load()["claims"]}
        self.assertEqual(states, {("improver-1", "QUEUED"), ("improver-2", "CLAIMED")})

    def test_fenced_stale_holder_refused_after_reclaim(self):
        self.a.claim(self.p1, "improver-1", "IMPROVER", 100)
        old_fence = self.a.last_fence
        self.clock.advance(101)
        self.b.claim(self.p1, "improver-2", "IMPROVER", 100)  # reclaim after expiry
        new_fence = self.b.last_fence
        self.assertGreater(new_fence, old_fence)
        with self.assertRaises(claims.ConflictError):
            self.a.heartbeat(self.p1["packageId"], "improver-1", fence=old_fence)
        with self.assertRaises(claims.ConflictError):
            self.a.complete(self.p1["packageId"], "improver-1", {pid(1): "d1", pid(2): "d2"}, fence=old_fence)
        self.b.heartbeat(self.p1["packageId"], "improver-2", fence=new_fence)

    def test_same_session_reclaim_invalidates_old_fence(self):
        self.a.claim(self.p1, "improver-1", "IMPROVER", 100)
        old = self.a.last_fence
        self.clock.advance(101)
        self.b.claim(self.p1, "improver-1", "IMPROVER", 100)
        with self.assertRaises(claims.ConflictError):
            self.a.heartbeat(self.p1["packageId"], "improver-1", fence=old)
        self.a.heartbeat(self.p1["packageId"], "improver-1", fence=self.b.last_fence)

    def test_complete_after_digest_change_is_stale_and_shared(self):
        self.a.claim(self.p1, "improver-1", "IMPROVER", 600)
        for to in ("IMPROVING", "AWAITING_REVIEW", "READY"):
            self.b.transition(self.p1["packageId"], "improver-1", to, "test")
        with self.assertRaises(claims.StaleError):
            self.a.complete(self.p1["packageId"], "improver-1", {pid(1): "d1", pid(2): "CHANGED"})
        c = self.b.load()["claims"][0]
        self.assertEqual((c["state"], c["completion"]["staleIds"]), ("STALE", [pid(2)]))
        self.assertEqual(len(self.b.status()["stale"]), 1)
        self.b.claim(self.p2, "improver-2", "IMPROVER", 600)  # a stale claim no longer blocks

    def test_complete_with_unchanged_digests(self):
        self.a.claim(self.p1, "reviewer-1", "REVIEWER", 600)
        for to in ("REVIEWING", "READY"):
            self.a.transition(self.p1["packageId"], "reviewer-1", to, "test")
        self.b.complete(self.p1["packageId"], "reviewer-1", {pid(1): "d1", pid(2): "d2"})
        self.assertEqual(self.a.summary()["states"]["COMPLETE"], 1)

    def test_unreachable_remote_is_a_ledger_error_not_an_empty_ledger(self):
        broken = self.ledger(self.clones[0], remote="nowhere")
        with self.assertRaises(claims.LedgerError):
            broken.load()


class CliTest(unittest.TestCase):
    def test_cli_claim_heartbeat_fence_status_expire_over_git(self):
        import json
        with tempfile.TemporaryDirectory() as d:
            root = pathlib.Path(d)
            git(root, "init", "-q", "--bare", "-b", "main", str(root / "o.git"))
            git(root, "clone", "-q", str(root / "o.git"), str(root / "c"))
            queue_file = root / "q.json"
            pkg = package(1, [1])
            queue_file.write_text(json.dumps({"packages": [pkg]}))
            base = ["--ledger-git", f"origin:{BRANCH}", "--ledger-repo", str(root / "c")]

            def cli(*args):
                done = subprocess.run([sys.executable, str(HERE / "legal-factory.py"), *args], capture_output=True,
                                      text=True)
                return done.returncode, done.stdout + done.stderr

            pid_ = pkg["packageId"]
            rc, out = cli("claim", *base, "--queue", str(queue_file), "--package", pid_, "--session", "sess-1",
                          "--role", "IMPROVER")
            self.assertEqual((rc, "fence 1" in out), (0, True), out)
            rc, out = cli("claim", *base, "--queue", str(queue_file), "--package", pid_, "--session", "sess-2",
                          "--role", "IMPROVER", "--base-revision", "1")
            self.assertEqual(rc, 3, out)
            self.assertEqual(cli("heartbeat", *base, "--package", pid_, "--session", "sess-1", "--fence", "1")[0], 0)
            self.assertEqual(cli("renew", *base, "--package", pid_, "--session", "sess-1", "--fence", "2")[0], 3)
            rc, out = cli("status", *base)
            self.assertIn("1 live, 0 expired, 0 stale", out)
            self.assertEqual(cli("expire", *base)[0], 0)


class FileLedgerFenceTest(unittest.TestCase):
    def test_file_backend_fence_increases(self):
        with tempfile.TemporaryDirectory() as d:
            clock = Clock()
            ledger = claims.Ledger(pathlib.Path(d) / "claims.json", clock)
            ledger.claim(package(1, [1]), "improver-1", "IMPROVER", 100)
            first = ledger.last_fence
            clock.advance(101)
            ledger.claim(package(1, [1]), "improver-2", "IMPROVER", 100)
            self.assertGreater(ledger.last_fence, first)


if __name__ == "__main__":
    unittest.main()
