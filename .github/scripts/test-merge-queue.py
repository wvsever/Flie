"""Network-free unit tests for the merge queue's admission and safety policy."""
import importlib.util
import pathlib
import unittest

spec = importlib.util.spec_from_file_location("merge_queue", pathlib.Path(__file__).with_name("merge-queue.py"))
q = importlib.util.module_from_spec(spec)
spec.loader.exec_module(q)


def pr(number, names, draft=False, base="main"):
    return {"number": number, "created_at": f"2026-12-{number:02}T00:00:00Z",
            "labels": [{"name": n} for n in names], "draft": draft,
            "state": "open", "base": {"ref": base}}


class QueuePolicy(unittest.TestCase):
    def test_priority_and_eligibility(self):
        items = [pr(1, []), pr(2, [q.READY]), pr(3, [q.READY, q.PRIORITY]),
                 pr(4, [q.READY], True), pr(5, [q.READY], base="other"),
                 pr(6, [q.READY])]
        self.assertEqual([p["number"] for p in q.candidates(items)], [3, 2, 6])

    def test_factory_boundary(self):
        self.assertTrue(q.needs_factory(["docs/legal-knowledge/propositions/x.json"], "research/x"))
        self.assertTrue(q.needs_factory(["frontend/x.ts"], "legal-factory/publish/x"))
        self.assertTrue(q.needs_factory([".github/workflows/ci.yml"], "infra/x"))
        self.assertFalse(q.needs_factory(["frontend/x.ts"], "feature/x"))

    def test_protection(self):
        rules = [
            {"type": "required_status_checks", "parameters": {
                "strict_required_status_checks_policy": True,
                "required_status_checks": [{"context": q.CHECK, "integration_id": 15368}]}},
            {"type": "pull_request", "parameters": {
                "required_approving_review_count": 1, "dismiss_stale_reviews_on_push": True,
                "require_code_owner_review": True, "require_last_push_approval": True,
                "required_review_thread_resolution": True}},
        ]
        self.assertTrue(q.protection_ok(rules))
        rules[0]["parameters"]["strict_required_status_checks_policy"] = False
        self.assertFalse(q.protection_ok(rules))
        self.assertFalse(q.protection_ok([]))

    def test_review_bound_to_head(self):
        review = {"user": {"login": "owner"}, "state": "APPROVED",
                  "commit_id": "abc", "id": 1, "submitted_at": "2026-12-13T10:00:00Z"}
        self.assertTrue(q.owner_approved([review], "owner", "abc"))
        self.assertFalse(q.owner_approved([review], "owner", "def"))
        self.assertFalse(q.owner_approved([review], "someone-else", "abc"))
        self.assertFalse(q.owner_approved([review, dict(review, id=2, state="DISMISSED")], "owner", "abc"))
        self.assertTrue(q.owner_approved([review, dict(review, id=2, state="COMMENTED")], "owner", "abc"))

    def test_separate_protection(self):
        ci = {"type": "required_status_checks", "ruleset_id": 1, "parameters": {
            "strict_required_status_checks_policy": True,
            "required_status_checks": [{"context": q.CHECK}]}}
        core = {"type": "pull_request", "ruleset_id": 1, "parameters": {
            "required_approving_review_count": 0, "required_review_thread_resolution": True}}
        review = {"type": "pull_request", "ruleset_id": 2, "parameters": {
            "required_approving_review_count": 1}}
        self.assertTrue(q.separate_review_rule([ci, core, review]))
        self.assertFalse(q.separate_review_rule([ci, review]))
        self.assertFalse(q.separate_review_rule([ci, core, dict(review, ruleset_id=1)]))

    def test_owner_exception_is_author_specific(self):
        own = {"user": {"login": "Owner"}}
        other = {"user": {"login": "collaborator"}}
        self.assertTrue(q.owner_merge_allowed(own, "owner", []))
        self.assertFalse(q.owner_merge_allowed(other, "owner", []))
        self.assertFalse(q.owner_merge_allowed({}, "owner", []))
        review = {"user": {"login": "reviewer"}, "state": "CHANGES_REQUESTED",
                  "commit_id": "abc", "id": 1, "submitted_at": "2026-12-13T10:00:00Z"}
        self.assertFalse(q.owner_merge_allowed(own, "owner", [review]))
        self.assertTrue(q.owner_merge_allowed(own, "owner", [
            review, dict(review, id=2, state="DISMISSED")]))

    def test_ci_fails_closed(self):
        run = {"head_sha": "abc", "head_branch": "feature", "event": "pull_request",
               "id": 1, "created_at": "2026-12-13T10:00:00Z",
               "status": "completed", "conclusion": "success"}
        self.assertEqual(q.ci_state([run], "abc", "feature"), "success")
        self.assertEqual(q.ci_state([run], "def", "feature"), "missing")
        self.assertEqual(q.ci_state([run], "abc", "other"), "missing")
        self.assertEqual(q.ci_state([run, dict(run, id=2, conclusion="failure")], "abc", "feature"), "failed")
        self.assertEqual(q.ci_state([dict(run, conclusion="action_required")], "abc", "feature"), "held")
        self.assertEqual(q.ci_state([dict(run, status="in_progress", conclusion=None)], "abc", "feature"), "pending")


if __name__ == "__main__":
    unittest.main()
