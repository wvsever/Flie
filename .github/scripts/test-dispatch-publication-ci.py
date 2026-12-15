"""Tests for dispatch-publication-ci.py (no network)."""
import importlib.util
import pathlib
import unittest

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
