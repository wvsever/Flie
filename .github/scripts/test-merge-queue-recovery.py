"""Network-free regressions for merge queue infrastructure recovery."""
import datetime
import importlib.util
import io
from pathlib import Path
from types import SimpleNamespace
import unittest
from unittest.mock import Mock
import urllib.error

spec = importlib.util.spec_from_file_location("recovery", Path(__file__).with_name("merge-queue-recovery.py"))
rec = importlib.util.module_from_spec(spec)
spec.loader.exec_module(rec)


def http(code, body=b"", headers=None):
    return urllib.error.HTTPError("https://api.github.com/example", code, "", headers or {}, io.BytesIO(body))


class RecoveryTests(unittest.TestCase):
    def test_permission_not_retried_and_body_preserved_for_504(self):
        error = http(403, b"GitHub Actions is not permitted to create or approve pull requests; SECRET")
        invoke, log, sleep = Mock(side_effect=error), Mock(), Mock()
        with self.assertRaises(urllib.error.HTTPError):
            rec.call(invoke, "POST", "/pulls", log, sleep)
        self.assertEqual(invoke.call_count, 1)
        self.assertIn("ACTIONS_PR_CREATION_DISABLED", log.call_args.args[0])
        self.assertNotIn("SECRET", log.call_args.args[0])
        self.assertIn(b"SECRET", error.read())
        sleep.assert_not_called()

    def test_transient_read_retry_bounded_and_mutable_write_not_replayed(self):
        invoke = Mock(side_effect=[http(503), http(502), {"ok": True}])
        delay = Mock()
        self.assertEqual(rec.call(invoke, "GET", "/pulls/1", Mock(), delay), {"ok": True})
        self.assertEqual([x.args[0] for x in delay.call_args_list], [2, 4])
        invoke = Mock(side_effect=http(503))
        with self.assertRaises(urllib.error.HTTPError):
            rec.call(invoke, "POST", "/pulls", Mock(), Mock())
        self.assertEqual(invoke.call_count, 1)

    def test_rate_limit_headers_and_long_reset(self):
        error = http(403, headers={"X-RateLimit-Remaining": "0", "X-RateLimit-Reset": "1000"})
        self.assertEqual(rec.classify(error)[0], "API_RATE_LIMIT")
        self.assertEqual(rec.retry_delay(error, 0, lambda: 900), 101)
        self.assertEqual(rec.retry_delay(http(429, headers={"Retry-After": "17"}), 0), 17)
        self.assertEqual(rec.retry_delay(http(429), 0), 60)

    def test_successor_acknowledgement_and_ambiguous_dispatch(self):
        q = SimpleNamespace(api=Mock(side_effect=[{"workflow_runs": []}, None]))
        self.assertTrue(rec.dispatch_successor(q, Mock()))
        self.assertEqual(q.api.call_count, 2)
        q.api = Mock(side_effect=[{"workflow_runs": []}, http(503),
                                  {"workflow_runs": [{"status": "queued"}]}])
        self.assertTrue(rec.dispatch_successor(q, Mock()))
        self.assertEqual(q.api.call_count, 3)
        q.api = Mock(side_effect=[{"workflow_runs": []}, http(503), {"workflow_runs": []}])
        with self.assertRaises(urllib.error.HTTPError):
            rec.dispatch_successor(q, Mock())
        self.assertEqual(q.api.call_count, 3)

    def test_blocker_survives_restart_but_untrusted_comment_does_not_count(self):
        now = datetime.datetime(2026, 12, 16, tzinfo=datetime.timezone.utc)
        comment = {"user": {"login": "github-actions[bot]"}, "created_at": now.isoformat(),
                   "body": rec.MARKER + '\n{"group":"g"}'}
        q = SimpleNamespace(pages=Mock(return_value=[comment]), now=lambda: now,
                            parse_time=datetime.datetime.fromisoformat)
        self.assertTrue(rec.blocker(q, 1, "g"))
        self.assertFalse(rec.blocker(q, 1, "different"))
        comment["user"]["login"] = "other"
        self.assertFalse(rec.blocker(q, 1, "g"))

    def test_interrupted_pr_creation_requires_exact_tree(self):
        data = {"base": "base"}
        pr = {"number": 123, "state": "open", "draft": False,
              "base": {"ref": "main"}, "head": {"sha": "head"}}
        batch = SimpleNamespace(branch=Mock(return_value="g"), prior_groups=Mock(return_value=[pr]),
                                group_pr=Mock(return_value=True), parse=Mock(return_value=data),
                                expected_tree=Mock(return_value="tree"), commit_matches=Mock(return_value=True))
        q = SimpleNamespace(api=Mock(return_value=pr), main_sha=lambda: "base", notice=Mock())
        self.assertEqual(rec.recover_creation(q, batch, data, "owner"), "busy")
        batch.commit_matches.return_value = False
        with self.assertRaises(rec.InfrastructureFailure):
            rec.recover_creation(q, batch, data, "owner")
        batch.prior_groups.return_value = []
        self.assertEqual(rec.recover_creation(q, batch, data, "owner"), "fallback")

    def test_cleanup_protects_active_pr_and_validation_and_live_sources(self):
        name = "merge-queue/group/" + "a" * 32
        head = "b" * 40
        ref = {"ref": "refs/heads/" + name, "object": {"sha": head}}
        commit = {"message": "Flie merge group: #479, #480", "verification": {"verified": True},
                  "author": {"name": "github-actions[bot]"}, "committer": {"date": "2026-12-15T22:21:00+00:00"},
                  "parents": [{"sha": x * 40} for x in "cde"]}
        batch = SimpleNamespace(PREFIX="merge-queue/group/", BOT="github-actions[bot]",
                                manifest=Mock(return_value={"base": "c" * 40}), branch=Mock(return_value=name))
        for active_pr, active_run, source_merged, should_delete in (
                (True, False, True, False), (False, True, True, False),
                (False, False, False, False), (False, False, True, True)):
            def api(method, path):
                if method == "DELETE":
                    return None
                if path.startswith("/git/matching"):
                    return [ref]
                if path.startswith("/git/commits/"):
                    return commit
                if path.startswith("/pulls/"):
                    return {"merged_at": "y" if source_merged else None}
                if path.startswith("/actions/runs"):
                    return {"total_count": 1, "workflow_runs": [{"status": "in_progress" if active_run else "completed"}]}
                if path.startswith("/git/ref/"):
                    return ref
                raise AssertionError(path)
            q = SimpleNamespace(api=Mock(side_effect=api), REPO="owner/repo", main_sha=lambda: "f" * 40,
                                now=lambda: datetime.datetime(2026, 12, 16, 5, tzinfo=datetime.timezone.utc),
                                parse_time=datetime.datetime.fromisoformat,
                                pages=Mock(return_value=[{"number": 99}] if active_pr else []), notice=Mock())
            rec.cleanup(q, batch)
            self.assertEqual(any(c.args[0] == "DELETE" for c in q.api.call_args_list), should_delete)


if __name__ == "__main__":
    unittest.main()
