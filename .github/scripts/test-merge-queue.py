"""Network-free unit tests for the merge queue's admission and safety policy."""
import importlib.util
import json
import os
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
        # A passing dispatched run does not hide a held pull_request run.
        held = dict(run, conclusion="action_required")
        dispatched = dict(run, id=2, event="workflow_dispatch", created_at="2026-12-13T11:00:00Z")
        self.assertEqual(q.ci_state([held, dispatched], "abc", "feature"), "held")


OWNER = "wvsever"
CI_RULES = [
    {"type": "required_status_checks", "ruleset_id": 1, "parameters": {
        "strict_required_status_checks_policy": True,
        "required_status_checks": [{"context": q.CHECK, "integration_id": 15368}]}},
    {"type": "pull_request", "ruleset_id": 1, "parameters": {
        "required_approving_review_count": 0, "required_review_thread_resolution": True}},
    {"type": "pull_request", "ruleset_id": 2, "parameters": {
        "required_approving_review_count": 1, "dismiss_stale_reviews_on_push": True,
        "require_code_owner_review": True, "require_last_push_approval": True,
        "required_review_thread_resolution": True}},
]


class FakeGitHub:
    """In-memory stand-in for the REST and GraphQL calls the worker makes."""

    def __init__(self):
        self.main = "m0"
        self.pulls, self.files, self.reviews, self.threads, self.runs = {}, {}, {}, {}, {}
        self.contents, self.calls, self.refuse_merge, self.rules = {}, [], set(), CI_RULES
        self.refuse_approve = False
        self.behind = {}

    def add(self, number, author=OWNER, branch=None, labels=(q.READY,), ci="success", behind=0,
            mergeable=True, files=("frontend/x.ts",), fork=False, state="blocked"):
        branch = branch or f"feature/{number}"
        head = f"h{number}"
        self.pulls[number] = {
            "number": number, "created_at": f"2026-12-{number:02}T00:00:00Z", "draft": False, "state": "open",
            "labels": [{"name": n} for n in labels], "base": {"ref": "main"}, "user": {"login": author},
            "head": {"sha": head, "ref": branch, "repo": {"full_name": "other/fork" if fork else q.REPO}},
            "mergeable": mergeable, "mergeable_state": state, "changed_files": len(files)}
        self.files[number] = [{"filename": f} for f in files]
        self.behind[head] = behind
        if ci:
            self.runs[head] = [{"head_sha": head, "head_branch": branch, "event": "pull_request", "id": 1,
                                "created_at": "2026-12-13T10:00:00Z", "status": "completed", "conclusion": ci}]
        return self.pulls[number]

    def api(self, method, path, body=None, token=None):
        self.calls.append((method, path, body, token))
        path = path.split("?")[0] if not path.startswith("/pulls?") else path
        if path == "/rules/branches/main":
            return self.rules
        if path == "/git/ref/heads/main":
            return {"object": {"sha": self.main}}
        if path.startswith("/pulls?"):
            return [] if "page=2" in path else list(self.pulls.values())
        if path.startswith("/compare/"):
            head = path.split("...")[1]
            return {"behind_by": 0 if self.main == "m0" else self.behind.get(head, 0) or 1}
        if path == "/actions/runs":
            return {"workflow_runs": [r for runs in self.runs.values() for r in runs
                                      if r.get("conclusion") == "action_required"]}
        if path.startswith("/actions/runs/") and path.endswith("/approve"):
            if self.refuse_approve:
                raise q.urllib.error.HTTPError(path, 403, "forbidden", {}, None)
            return None
        if path.startswith("/actions/workflows/ci.yml/runs"):
            return {"workflow_runs": [r for runs in self.runs.values() for r in runs]}
        if path.endswith("/dispatches"):
            return None
        parts = path.strip("/").split("/")
        if parts[0] == "pulls":
            number = int(parts[1])
            if len(parts) == 2:
                return self.pulls[number]
            if parts[2] == "files":
                return self.files[number]
            if parts[2] == "reviews":
                return self.reviews.get(number, [])
            if parts[2] == "merge":
                if number in self.refuse_merge:
                    raise q.urllib.error.HTTPError(path, 405, "refused", {}, __import__("io").BytesIO(b"rule"))
                self.main = f"merge-{number}"
                del self.pulls[number]
                return {"merged": True}
            if parts[2] == "update-branch":
                return {}
        if parts[0] == "issues":
            return None
        if parts[0] == "contents":
            name = "/".join(parts[1:])
            if method == "PUT":
                self.contents[name] = body["content"]
                return {}
            if name in self.contents:
                return {"content": self.contents[name]}
            raise q.urllib.error.HTTPError(path, 404, "missing", {}, None)
        if parts[0] == "git":
            if method == "GET" and getattr(self, "branch_exists", False):
                return {"object": {"sha": "r1"}}
            if method == "GET":
                raise q.urllib.error.HTTPError(path, 404, "missing", {}, None)
            return {}
        if path.startswith("/actions/workflows/"):
            return {"total_count": 0}
        raise AssertionError(f"unexpected {method} {path}")

    def graphql(self, query, variables):
        return {"repository": {"pullRequest": {"reviewThreads": {
            "nodes": [{"isResolved": False}] * self.threads.get(variables["number"], 0),
            "pageInfo": {"hasNextPage": False, "endCursor": None}}}}}

    def merges(self):
        return [(c[1], c[3]) for c in self.calls if c[1].endswith("/merge")]

    def dispatches(self, workflow="ci.yml"):
        return [c[2]["ref"] for c in self.calls if c[1] == f"/actions/workflows/{workflow}/dispatches"]


class QueueSimulation(unittest.TestCase):
    def setUp(self):
        self.gh = FakeGitHub()
        self.saved = (q.api, q.graphql, q.REPO)
        q.REPO = OWNER + "/flie"
        q.api, q.graphql = self.gh.api, self.gh.graphql
        self.notices = []
        self.saved_notice = q.notice
        q.notice = self.notices.append
        os.environ.update(GH_TOKEN="x", QUEUE_ENABLED="true", OWNER_MERGE_TOKEN="app")

    def tearDown(self):
        q.api, q.graphql, q.REPO = self.saved
        q.notice = self.saved_notice
        for key in ("QUEUE_ENABLED", "OWNER_MERGE_TOKEN"):
            os.environ.pop(key, None)

    def sweep(self):
        # Capture output: in the workflow, a "::warning" printed by a test would become a
        # misleading annotation on the real run.
        import contextlib
        import io
        with contextlib.redirect_stdout(io.StringIO()):
            return q.main()

    def test_owner_pr_merges_without_approval_with_app_token(self):
        self.gh.add(1)
        self.sweep()
        self.assertEqual(self.gh.merges(), [("/pulls/1/merge", "app")])

    def test_owner_pr_waits_without_app(self):
        os.environ["OWNER_MERGE_TOKEN"] = ""
        self.gh.add(1)
        self.sweep()
        self.assertEqual(self.gh.merges(), [])

    def test_unapproved_contributor_blocked_and_approved_one_merges_with_workflow_token(self):
        self.gh.add(1, author="collaborator", state="clean")
        self.sweep()
        self.assertEqual(self.gh.merges(), [])
        self.gh.reviews[1] = [{"user": {"login": OWNER}, "state": "APPROVED", "commit_id": "h1", "id": 1,
                               "submitted_at": "2026-12-13T11:00:00Z"}]
        self.sweep()
        self.assertEqual(self.gh.merges(), [("/pulls/1/merge", None)])
        self.assertIn("main", self.gh.dispatches())

    def test_failed_ci_conflict_fork_and_threads_never_merge(self):
        self.gh.add(1, ci="failure")
        self.gh.add(2, mergeable=False)
        self.gh.add(3, fork=True)
        self.gh.add(4)
        self.gh.threads[4] = 1
        self.gh.add(5, labels=())
        self.sweep()
        self.assertEqual(self.gh.merges(), [])

    def test_sequential_one_merge_per_sweep_in_priority_order(self):
        self.gh.add(1)
        self.gh.add(2, labels=(q.READY, q.PRIORITY))
        self.gh.add(3)
        self.sweep()
        self.assertEqual([m[0] for m in self.gh.merges()], ["/pulls/2/merge"])
        # The rest are now behind main: only the head of the queue is synchronized.
        self.sweep()
        updates = [c[1] for c in self.gh.calls if c[1].endswith("/update-branch")]
        self.assertEqual(updates, ["/pulls/1/update-branch"])
        self.assertEqual(len(self.gh.merges()), 1)

    def test_missing_ci_is_dispatched_on_branch(self):
        self.gh.add(1, ci=None)
        self.sweep()
        self.assertEqual(self.gh.merges(), [])
        self.assertIn("feature/1", self.gh.dispatches())

    def test_held_ci_is_approved_not_merged(self):
        self.gh.add(1, ci="action_required")
        self.gh.runs["h1"].append(dict(self.gh.runs["h1"][0], id=2, event="workflow_dispatch",
                                       conclusion="success", created_at="2026-12-13T11:00:00Z"))
        self.sweep()
        self.assertEqual(self.gh.merges(), [])
        self.assertIn(("POST", "/actions/runs/1/approve"), [(c[0], c[1]) for c in self.gh.calls])
        self.gh.refuse_approve = True
        self.sweep()
        self.assertTrue(any("approve the workflow runs" in n for n in self.notices))

    def test_second_factory_request_reuses_branch(self):
        self.gh.branch_exists = True
        self.test_stale_publication_files_one_factory_sync_and_stale_answer_blocks()

    def test_merge_refusal_blocks_only_that_pr(self):
        self.gh.add(1)
        self.gh.add(2)
        self.gh.refuse_merge.add(1)
        self.assertEqual(self.sweep(), 0)
        self.assertEqual([m[0] for m in self.gh.merges()], ["/pulls/1/merge", "/pulls/2/merge"])

    def test_interrupted_run_recovers_main_ci(self):
        self.gh.runs.clear()
        self.sweep()
        self.assertEqual(self.gh.dispatches(), ["main"])

    def test_followup_requested_only_while_work_is_in_flight(self):
        import tempfile
        with tempfile.NamedTemporaryFile("r+") as output:
            os.environ["GITHUB_OUTPUT"] = output.name
            try:
                self.gh.add(1, ci="failure")
                self.sweep()
                self.assertEqual(output.read(), "")
                self.gh.add(2, ci=None)
                self.sweep()
                self.assertIn("followup=true", output.read())
                output.truncate(0)
                os.environ["QUEUE_ENABLED"] = ""
                self.sweep()
                output.seek(0)
                self.assertEqual(output.read(), "")
            finally:
                os.environ.pop("GITHUB_OUTPUT")

    def test_dry_run_writes_nothing(self):
        os.environ["QUEUE_ENABLED"] = ""
        self.gh.add(1)
        self.gh.add(2, ci=None)
        self.sweep()
        self.assertFalse([c for c in self.gh.calls if c[0] != "GET"])
        self.assertTrue(any("would merge" in n for n in self.notices))

    def test_unsafe_rules_refuse_processing(self):
        self.gh.rules = CI_RULES[:1]
        with self.assertRaises(RuntimeError):
            self.sweep()
        self.gh.rules = [dict(CI_RULES[0]), dict(CI_RULES[2], ruleset_id=1)]
        with self.assertRaises(RuntimeError):
            self.sweep()
        # A read-only run reports and evaluates nothing.
        os.environ["QUEUE_ENABLED"] = ""
        self.gh.add(1)
        self.assertEqual(self.sweep(), 0)
        self.assertFalse([c for c in self.gh.calls if c[1].startswith("/pulls")])

    def test_stale_publication_files_one_factory_sync_and_stale_answer_blocks(self):
        publication = "fr-8c4513bb-4150-4f2e-b6e8-873a35829744"
        self.gh.add(1, branch=q.PUBLISH_PREFIX + publication,
                    files=("docs/legal-knowledge/propositions/lk-x.json",))
        self.gh.main = "m1"
        self.sweep()
        rid = q.sync_request_id(publication, "h1", "m1")
        path = f"factory-requests/{rid}.json"
        self.assertIn(path, self.gh.contents)
        filed = json.loads(q.base64.b64decode(self.gh.contents[path]))
        self.assertEqual(filed["operation"], "publish.sync")
        self.assertEqual(filed["parameters"], {"publicationRequestId": publication})
        self.assertTrue(q.REQUEST_ID.fullmatch(filed["requestId"]))
        self.assertEqual(self.gh.dispatches(q.FACTORY_WORKFLOW), ["main"])
        # A second sweep files nothing new while the request is pending.
        self.sweep()
        self.assertEqual(len([c for c in self.gh.calls if c[0] == "PUT" and c[1].startswith("/contents/")]), 1)
        response = {"status": "FAILED", "errors": [{"code": "PUBLICATION_CHECKS_FAILED"}]}
        self.gh.contents[f"responses/{rid}.json"] = q.base64.b64encode(json.dumps(response).encode()).decode()
        self.sweep()
        self.assertTrue(any("queue:blocked" in n and "PUBLICATION_CHECKS_FAILED" in n for n in self.notices))
        self.assertEqual(self.gh.merges(), [])

    def test_factory_outcomes(self):
        self.assertEqual(q.factory_outcome({"status": "OK", "result": {"merged": True}})[0], "queue:waiting")
        self.assertEqual(q.factory_outcome({"status": "OK", "result": {"merged": False}})[0], "queue:blocked")
        self.assertIn("MERGE_CONFLICT", q.factory_outcome(
            {"status": "CONFLICT", "errors": [{"code": "MERGE_CONFLICT"}]})[1])
        self.assertIsNone(q.publication_id("legal-factory/publish/not-an-id"))


if __name__ == "__main__":
    unittest.main()
