"""Tests for dispatch-publication-ci.py (no network)."""
import base64
import datetime
import hashlib
import importlib.util
import os
import pathlib
import unittest
import urllib.error
from unittest import mock

spec = importlib.util.spec_from_file_location(
    "dispatch", pathlib.Path(__file__).with_name("dispatch-publication-ci.py"))
dispatch = importlib.util.module_from_spec(spec)
spec.loader.exec_module(dispatch)


def pull(ref, sha="a" * 40, repo="example/flie"):
    return {"head": {"ref": ref, "sha": sha, "repo": {"full_name": repo}}}


class DispatchTest(unittest.TestCase):
    def test_only_runs_held_for_approval_need_ci(self):
        self.assertTrue(dispatch.needs_ci([]))
        self.assertTrue(dispatch.needs_ci([{"conclusion": "action_required"}]))
        self.assertFalse(dispatch.needs_ci([{"conclusion": None, "status": "queued"}]))
        self.assertFalse(dispatch.needs_ci([{"conclusion": "failure"}]))
        self.assertFalse(dispatch.needs_ci([{"conclusion": "action_required"}, {"conclusion": "success"}]))

    def test_cancelled_runs_are_recovered_only_after_grace_and_within_budget(self):
        now = datetime.datetime(2026, 12, 19, 15, 0, tzinfo=datetime.timezone.utc)
        cancelled = {"conclusion": "cancelled", "event": "workflow_dispatch",
                     "updated_at": "2026-12-19T14:55:00Z"}
        self.assertTrue(dispatch.needs_ci([cancelled], now))
        self.assertTrue(dispatch.needs_ci([cancelled, {"conclusion": "action_required"}], now))
        self.assertFalse(dispatch.needs_ci([cancelled] * 3, now))
        self.assertFalse(dispatch.needs_ci([dict(cancelled, updated_at="2026-12-19T14:59:30Z")], now))
        self.assertFalse(dispatch.needs_ci([dict(cancelled, updated_at="unknown")], now))
        for conclusion in ("failure", "timed_out", "success", None):
            self.assertFalse(dispatch.needs_ci([cancelled, {"conclusion": conclusion}], now))

    def test_incomplete_or_wrong_head_inventory_is_not_absence(self):
        sha = "a" * 40
        for response in (
            {"total_count": 101, "workflow_runs": []},
            {"total_count": 1, "workflow_runs": [{"head_sha": "b" * 40}]},
        ):
            with mock.patch.object(dispatch, "api", return_value=response):
                with self.assertRaises(ValueError):
                    dispatch.exact_head_runs("example/flie", sha)

    def test_failed_dispatch_does_not_repeat_post_or_block_other_branch(self):
        first = dict(pull("legal-factory/publish/fr-1"), number=1, state="open", draft=False)
        second = dict(pull("legal-factory/publish/fr-2", "b" * 40), number=2, state="open", draft=False)
        posts = []

        def api(method, path, body=None):
            if method == "POST":
                posts.append(body["ref"])
                if body["ref"] == first["head"]["ref"]:
                    raise TimeoutError("ambiguous dispatch outcome")
                return None
            if "/pulls?" in path:
                return [first, first, second]
            if path.endswith("/pulls/1"):
                return first
            if path.endswith("/pulls/2"):
                return second
            return {"total_count": 0, "workflow_runs": []}

        with mock.patch.dict(os.environ, {"GITHUB_REPOSITORY": "example/flie", "QUEUE_ENABLED": "false"}), \
                mock.patch.object(dispatch, "api", side_effect=api), \
                mock.patch.object(dispatch, "known_legacy_no_dispatch", return_value=False):
            self.assertEqual(dispatch.main([]), 1)
        self.assertEqual(posts, [first["head"]["ref"], second["head"]["ref"]])

    def test_legacy_dispatch_preflight_is_bound_to_exact_workflow_bytes(self):
        old = b"name: CI\non:\n  pull_request:\n  push:\n    branches: [main]\n\npermissions:\n  contents: read\n"
        for raw, expected in ((old, True),
                              (old.replace(b"  pull_request:", b"  workflow_dispatch:\n  pull_request:"), False),
                              (old.replace(b"on:", b"on: [pull_request]"), False)):
            response = {"type": "file", "encoding": "base64", "size": len(raw),
                        "content": base64.b64encode(raw).decode(),
                        "sha": hashlib.sha1(f"blob {len(raw)}\0".encode() + raw).hexdigest()}
            with mock.patch.object(dispatch, "api", return_value=response) as api:
                self.assertEqual(dispatch.known_legacy_no_dispatch("example/flie", "a" * 40), expected)
                self.assertIn("ref=" + "a" * 40, api.call_args.args[1])
            with mock.patch.object(dispatch, "api", return_value=dict(response, sha="0" * 40)):
                with self.assertRaises(ValueError):
                    dispatch.known_legacy_no_dispatch("example/flie", "a" * 40)

    def test_legacy_blocker_does_not_dispatch_or_claim_ci_success(self):
        first = dict(pull("legal-factory/publish/fr-1"), number=1, state="open", draft=False)
        second = dict(pull("legal-factory/publish/fr-2", "b" * 40), number=2, state="open", draft=False)
        posts = []

        def api(method, path, body=None):
            if method == "POST":
                posts.append(body["ref"])
                return None
            if "/pulls?" in path:
                return [first, second]
            if path.endswith("/pulls/1"):
                return first
            if path.endswith("/pulls/2"):
                return second
            return {"total_count": 0, "workflow_runs": []}

        with mock.patch.dict(os.environ, {"GITHUB_REPOSITORY": "example/flie", "QUEUE_ENABLED": "false"}), \
                mock.patch.object(dispatch, "api", side_effect=api), \
                mock.patch.object(dispatch, "known_legacy_no_dispatch", side_effect=[True, False]), \
                mock.patch("builtins.print") as printed:
            self.assertEqual(dispatch.main([]), 0)
        self.assertEqual(posts, [second["head"]["ref"]])
        self.assertTrue(any("CI_BLOCKED_LEGACY_WORKFLOW_NO_DISPATCH" in str(c) for c in printed.call_args_list))
        self.assertTrue(any("1 legacy workflow blocker(s)" in str(c) for c in printed.call_args_list))

    def test_recheck_prevents_dispatch_after_head_move_or_queue_admission(self):
        first = dict(pull("legal-factory/publish/fr-1"), number=1, state="open", draft=False,
                     base={"ref": "main"}, labels=[])
        moved = dict(first, head=dict(first["head"], sha="b" * 40))
        queued = dict(first, labels=[{"name": "queue:ready"}])
        for latest in (moved, queued, dict(first, state="closed")):
            with mock.patch.dict(os.environ, {"GITHUB_REPOSITORY": "example/flie", "QUEUE_ENABLED": "true"}), \
                    mock.patch.object(dispatch, "api", side_effect=[
                        [first], {"total_count": 0, "workflow_runs": []}, latest]) as api:
                self.assertEqual(dispatch.main([]), 0)
                self.assertEqual(api.call_count, 3)
                self.assertTrue(all(call.args[0] == "GET" for call in api.call_args_list))

    def test_rate_limit_stops_sweep_before_later_candidates(self):
        first = dict(pull("legal-factory/publish/fr-1"), number=1, state="open")
        second = dict(pull("legal-factory/publish/fr-2"), number=2, state="open")
        error = urllib.error.HTTPError("https://example.invalid", 429, "rate limit", {}, None)
        with mock.patch.dict(os.environ, {"GITHUB_REPOSITORY": "example/flie", "QUEUE_ENABLED": "false"}), \
                mock.patch.object(dispatch, "api", side_effect=[[first, second], error]) as api:
            self.assertEqual(dispatch.main([]), 1)
            self.assertEqual(api.call_count, 2)

    def test_queue_owns_ci_only_when_eligible_and_enabled(self):
        ready = dict(pull("legal-factory/publish/fr-1"), state="open", draft=False,
                     base={"ref": "main"}, labels=[{"name": "queue:ready"}])
        self.assertTrue(dispatch.queue_owns_ci(ready, True))
        self.assertFalse(dispatch.queue_owns_ci(ready, False))
        for changed in (
            {"draft": True}, {"state": "closed"}, {"base": {"ref": "other"}},
            {"labels": []},
            {"labels": [{"name": "queue:ready"}, {"name": "queue:blocked"}]},
        ):
            self.assertFalse(dispatch.queue_owns_ci(dict(ready, **changed), True))

    def test_only_publication_branches_of_this_repository(self):
        pulls = [pull("legal-factory/publish/fr-1"), pull("research/p1-001"),
                 pull("legal-factory/publish/fr-2", repo="someone/fork"), {"head": {"ref": "x", "sha": "b", "repo": None}}]
        self.assertEqual(dispatch.candidates(pulls, "example/flie"), [("legal-factory/publish/fr-1", "a" * 40)])
        self.assertEqual(len(dispatch.candidates(pulls, "Example/Flie")), 1)  # GitHub names are case-insensitive


if __name__ == "__main__":
    unittest.main()
