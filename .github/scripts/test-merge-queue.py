"""Network-free unit tests for the merge queue's admission and safety policy."""
import contextlib
import datetime
import importlib.util
import io
import json
import os
import pathlib
import shutil
import subprocess
import tempfile
from unittest.mock import patch, Mock
import unittest

spec = importlib.util.spec_from_file_location("merge_queue", pathlib.Path(__file__).with_name("merge-queue.py"))
q = importlib.util.module_from_spec(spec)
spec.loader.exec_module(q)


def created(number):
    return (datetime.datetime(2026, 12, 14, 10, tzinfo=datetime.timezone.utc)
            + datetime.timedelta(minutes=number)).isoformat()


def pr(number, names, draft=False, base="main"):
    return {"number": number, "created_at": created(number),
            "labels": [{"name": n} for n in names], "draft": draft,
            "state": "open", "base": {"ref": base}}


NOW = datetime.datetime(2026, 12, 14, 12, 0, tzinfo=datetime.timezone.utc)


def job(job_id, name, conclusion="success", failed_steps=()):
    steps = [{"name": "Set up job", "conclusion": "success"}]
    steps += [{"name": step, "conclusion": "failure"} for step in failed_steps]
    return {"id": job_id, "name": name, "conclusion": conclusion, "steps": steps}


# The jobs of CI run 49164526632 on PR 268 (a legal-only Factory publication): one browser shard failed installing
# Chromium (packages.microsoft.com answered 403 during apt-get update) and the aggregate check failed with it.
RUN_49164526632 = [
    job(1, "Classify changes and check documentation"),
    job(2, "Build, smoke and operational rehearsals"),
    job(3, "Legal knowledge index"),
    job(4, "Browser tests (mobile-chromium, shard 1/3)", "failure", ["Install Chromium for browser tests"]),
    job(5, "Browser tests (mobile-chromium, shard 2/3)"),
    job(6, q.CHECK, "failure", ["Require every selected job to succeed"]),
]
EXIT_1 = [{"title": "", "message": "Process completed with exit code 1."}]


class RetainedQueueTrace(unittest.TestCase):
    def test_trace_filters_untrusted_fields_and_retains_confirmed_merges(self):
        with tempfile.TemporaryDirectory() as directory, patch.dict(os.environ, {"QUEUE_TRACE_DIR": directory}):
            with patch.object(q, "TRACE_COUNT", 0), patch.object(q, "TRACE_DROPPED", 0), \
                    patch.object(q, "TRACE_FAILED", False), patch.object(q, "TRACE_MERGED", set()), \
                    patch.object(q, "TRACE_GROUPS", set()), patch.object(q, "TRACE_DEPTH", []):
                q.trace("queue_snapshot", ready=3)
                q.notice('Queue batch diagnostic v1: ' + json.dumps(
                    {"event": "abandon_requested", "group": 8, "reason": "CI_RUNNER_WAIT_EXHAUSTED",
                     "head": "a" * 40, "unsupportedPaths": ["private/path"], "body": "secret text"}))
                q.notice('Queue batch diagnostic v1: ' + json.dumps(
                    {"event": "merged", "group": 9, "members": [1, 2]}))
                q.trace("source_merged", pr=3, base="b" * 40)
                q.trace_summary(True)
                records = [json.loads(line) for line in (pathlib.Path(directory) / "events.jsonl").read_text().splitlines()]
                self.assertEqual([r["sequence"] for r in records], [1, 2, 3, 4, 5])
                self.assertNotIn("body", records[1])
                self.assertNotIn("unsupportedPaths", records[1])
                self.assertEqual(records[1]["reason"], "CI_RUNNER_WAIT_EXHAUSTED")
                report = json.loads((pathlib.Path(directory) / "worker.json").read_text())
                self.assertEqual(report["sourcePrsMergedObserved"], [1, 2, 3])
                self.assertEqual(report["integrationGroupsMergedObserved"], [9])
                self.assertEqual(report["firstObservedReadyDepth"], 3)

    def test_trace_cap_reports_dropped_events(self):
        with tempfile.TemporaryDirectory() as directory, patch.dict(os.environ, {"QUEUE_TRACE_DIR": directory}):
            with patch.object(q, "TRACE_COUNT", 0), patch.object(q, "TRACE_DROPPED", 0), \
                    patch.object(q, "TRACE_FAILED", False), patch.object(q, "TRACE_LIMIT", 1):
                q.trace("worker_start")
                q.trace("worker_summary")
                self.assertEqual(q.TRACE_DROPPED, 1)


class WakeRouting(unittest.TestCase):
    @unittest.skipUnless(shutil.which("jq") and shutil.which("bash"), "wake workflow tools unavailable")
    def test_exact_head_filter_and_conservative_fallback(self):
        workflow = (pathlib.Path(q.__file__).resolve().parents[1] /
                    "workflows/merge-queue-wake.yml").read_text()
        script = "\n".join(line[10:] for line in workflow.split("        run: |\n", 1)[1].splitlines())
        stub = """
gh() {
  case "$*" in
    *"/contents/claims.json"*)
      [[ "$TEST_FAIL_LEDGER" != true ]] || return 1
      printf '%s\\n' "$TEST_LEDGER" ;;
    *"/issues/"*"/events?"*)
      [[ "$TEST_FAIL_EVENTS" != true ]] || return 1
      jq -r "${@: -1}" <<<"$TEST_EVENTS" ;;
    *"pulls?state=open"*)
      [[ "$TEST_FAIL_MEMBERS" != true ]] || return 1
      if [[ "$*" == *"legal-factory/fix/issue-"* ]]; then
        jq -r "${@: -1}" <<<"$TEST_FACTORY_PRS"
      else
        printf '%s\\n' "$TEST_MEMBERS"
      fi ;;
    *"/dispatches"*) echo TEST_DISPATCH ;;
    *"runs?per_page=100"*) printf '%s\\n' "$TEST_RUNS" ;;
    *) return 1 ;;
  esac
}
"""
        env = dict(os.environ, GITHUB_REPOSITORY="test/Flie", EVENT="workflow_run",
                   CI_BRANCH="research/a", CI_HEAD="a" * 40,
                   TEST_MEMBERS="research/a\t" + "a" * 40,
                   TEST_RUNS='{"workflow_runs":[]}', TEST_FAIL_MEMBERS="false",
                   TEST_LEDGER='{"issues":{},"issueReceipts":{}}', TEST_FACTORY_PRS="[]",
                   TEST_EVENTS="[]", TEST_FAIL_LEDGER="false", TEST_FAIL_EVENTS="false")
        def dispatched(**changes):
            result = subprocess.run(["bash", "-c", stub + script], env=dict(env, **changes),
                                    capture_output=True, text=True, timeout=10)
            self.assertEqual(result.returncode, 0, result.stderr)
            return "TEST_DISPATCH" in result.stdout
        self.assertTrue(dispatched())
        self.assertFalse(dispatched(CI_HEAD="b" * 40))
        self.assertFalse(dispatched(CI_BRANCH="unrelated"))
        self.assertFalse(dispatched(TEST_MEMBERS=""))
        self.assertTrue(dispatched(CI_BRANCH="main"))
        self.assertTrue(dispatched(CI_HEAD=""))
        self.assertTrue(dispatched(TEST_MEMBERS="malformed", CI_BRANCH="unrelated"))
        self.assertTrue(dispatched(TEST_FAIL_MEMBERS="true", CI_BRANCH="unrelated"))
        self.assertTrue(dispatched(EVENT="pull_request", CI_BRANCH="unrelated"))
        self.assertTrue(dispatched(EVENT="pull_request_review", CI_BRANCH="unrelated"))
        self.assertFalse(dispatched(EVENT="pull_request_review",
                                    TEST_RUNS='{"workflow_runs":[{"status":"pending"}]}'))
        self.assertFalse(dispatched(TEST_RUNS='{"workflow_runs":[{"status":"queued"}]}'))
        self.assertTrue(dispatched(CI_BRANCH="merge-queue/group/test",
                                   TEST_MEMBERS="merge-queue/group/test\t" + "a" * 40))

        # Successful publication may create a held PR event, so the trusted
        # completion router must wake even before any source CI can complete.
        import_event = {"COMPLETED_WORKFLOW": "Reviewed legal source import publication",
                        "CI_BRANCH": "main", "CI_CONCLUSION": "success"}
        import_member = "legal/reviewed-import/" + "a" * 40 + "-" + "b" * 24 + "\t" + "c" * 40
        self.assertTrue(dispatched(**import_event, TEST_MEMBERS=import_member))
        self.assertFalse(dispatched(**import_event, TEST_MEMBERS=""))
        self.assertFalse(dispatched(**import_event, TEST_MEMBERS="research/a\t" + "a" * 40))
        self.assertFalse(dispatched(**import_event, TEST_MEMBERS="legal/reviewed-import/invalid\t" + "a" * 40))
        self.assertFalse(dispatched(**import_event, TEST_MEMBERS=import_member + "invalid"))
        self.assertFalse(dispatched(**dict(import_event, CI_CONCLUSION="failure"), TEST_MEMBERS=import_member))
        self.assertFalse(dispatched(**dict(import_event, CI_BRANCH="feature"), TEST_MEMBERS=import_member))
        self.assertFalse(dispatched(**import_event, TEST_MEMBERS=import_member,
                                    TEST_RUNS='{"workflow_runs":[{"status":"queued"}]}'))
        self.assertTrue(dispatched(**import_event, TEST_FAIL_MEMBERS="true"))
        # Native fix submission: CI may complete before or after a durable
        # receipt, and an automatic ready-label write emits no PR wake event.
        branch = "legal-factory/fix/issue-42-2"
        head = "c" * 40
        row = {"issue": 42, "fence": 2, "state": "SUBMITTED", "resolution": "COMPLETE",
               "closureDirective": "Closes #42", "branch": branch, "headSha": head,
               "pullRequest": 99, "session": "agent"}
        ledger = {"issues": {"42": row}, "issueReceipts": {
            "request": {"digest": "a" * 64, "result": {"claim": row}}}}
        fix = {"number": 99, "draft": False, "labels": [],
               "head": {"ref": branch, "sha": head, "repo": {"full_name": "test/Flie"}},
               "base": {"ref": "main", "repo": {"full_name": "test/Flie"}}}
        candidate = {"TEST_MEMBERS": "", "TEST_FACTORY_PRS": json.dumps([fix]),
                     "TEST_LEDGER": json.dumps(ledger)}
        factory_event = {"COMPLETED_WORKFLOW": "Legal factory requests", "CI_BRANCH": "legal-factory/requests/session",
                         "CI_HEAD": "d" * 40, "CI_CONCLUSION": "success"}
        self.assertTrue(dispatched(**candidate, **factory_event))
        self.assertTrue(dispatched(**candidate, **dict(factory_event, CI_CONCLUSION="failure")))
        self.assertTrue(dispatched(**candidate, CI_BRANCH=branch, CI_HEAD=head))
        self.assertFalse(dispatched(**candidate, CI_BRANCH=branch, CI_HEAD="e" * 40))
        self.assertFalse(dispatched(**candidate, CI_BRANCH="unrelated"))
        self.assertFalse(dispatched(**dict(candidate, TEST_LEDGER='{"issues":{},"issueReceipts":{}}'),
                                    **factory_event))
        self.assertFalse(dispatched(**dict(candidate, TEST_LEDGER=json.dumps(dict(ledger, issueReceipts={}))),
                                    **factory_event))
        stale = dict(row, headSha="e" * 40)
        self.assertFalse(dispatched(**dict(candidate, TEST_LEDGER=json.dumps(dict(
            ledger, issues={"42": stale}))), **factory_event))
        for excluded in (dict(fix, draft=True), dict(fix, labels=[{"name": "queue:blocked"}]),
                         dict(fix, head=dict(fix["head"], repo={"full_name": "other/Flie"}))):
            self.assertFalse(dispatched(**dict(candidate, TEST_FACTORY_PRS=json.dumps([excluded])),
                                        **factory_event))
        # Never wake an otherwise empty queue to restore an intentional withdrawal.
        withdrawn = json.dumps([{"id": 1, "event": "unlabeled", "label": {"name": "queue:ready"}}])
        self.assertFalse(dispatched(**candidate, **factory_event, TEST_EVENTS=withdrawn))
        ready = dict(fix, labels=[{"name": "queue:ready"}])
        self.assertTrue(dispatched(**dict(candidate, TEST_FACTORY_PRS=json.dumps([ready])),
                                   **factory_event, TEST_EVENTS=withdrawn))
        self.assertFalse(dispatched(**candidate, **factory_event,
                                    TEST_RUNS='{"workflow_runs":[{"status":"queued"}]}'))
        self.assertTrue(dispatched(**candidate, **factory_event, TEST_FAIL_LEDGER="true"))
        self.assertTrue(dispatched(**candidate, **factory_event, TEST_FAIL_EVENTS="true"))
        self.assertTrue(dispatched(**candidate, CI_BRANCH=branch, CI_HEAD=head, TEST_FAIL_LEDGER="true"))



class PolicyReload(unittest.TestCase):
    def test_reloads_only_when_trusted_policy_changes(self):
        root = pathlib.Path(q.__file__).resolve().parents[2]
        objects = {}
        def tree(entries):
            sha = q.hashlib.sha1(json.dumps(entries, sort_keys=True).encode()).hexdigest()
            objects[f"/git/trees/{sha}"] = {"sha": sha, "truncated": False, "tree": entries}
            return sha

        def build(paths, prefix="", changed=None, mode=None):
            groups = {}
            for path in paths:
                name, _, tail = path.partition("/")
                groups.setdefault(name, []).append(tail)
            entries = []
            for name, tails in sorted(groups.items()):
                child = prefix + name
                if tails == [""]:
                    raw = (root / child).read_bytes()
                    sha = q.hashlib.sha1(f"blob {len(raw)}\0".encode() + raw).hexdigest()
                    entries.append({"path": name, "type": "blob",
                                    "mode": mode if child == changed and mode else "100644",
                                    "sha": "f" * 40 if child == changed and not mode else sha})
                else:
                    entries.append({"path": name, "type": "tree", "mode": "040000",
                                    "sha": build(tails, child + "/", changed, mode)})
            return tree(entries)

        initial = build(q.POLICY_PATHS)
        # A legal-data commit changes the root but not either policy subtree.
        next_root = tree(objects[f"/git/trees/{initial}"]["tree"] + [
            {"path": "docs", "type": "tree", "mode": "040000", "sha": "d" * 40}])
        a, b, c, d, e = (ch * 40 for ch in "abcde")
        policy = ".github/scripts/merge-queue-git.py"
        changed = build(q.POLICY_PATHS, changed=policy)
        symlink = build(q.POLICY_PATHS, changed=policy, mode="120000")
        incomplete = tree([])
        objects[f"/git/trees/{incomplete}"]["truncated"] = True
        for commit, root_sha in ((a, initial), (b, next_root), (c, changed),
                                 (d, symlink), (e, incomplete)):
            objects[f"/git/commits/{commit}"] = {"sha": commit, "tree": {"sha": root_sha}}

        verified = {}
        with patch.dict(os.environ, {"QUEUE_RELOAD": "true"}), \
                patch.object(q, "main_sha", return_value=a), \
                patch.object(q, "api", side_effect=lambda method, path: objects[path]) as read:
            self.assertFalse(q.policy_changed(verified))
            self.assertEqual(read.call_count, 7)  # commit and six directories
            read.reset_mock()
            self.assertFalse(q.policy_changed(verified))
            read.assert_not_called()
            with patch.object(q, "main_sha") as main_read:
                self.assertFalse(q.policy_changed(verified, observed_base=b))
                main_read.assert_not_called()
            self.assertEqual([call.args[1] for call in read.call_args_list],
                             [f"/git/commits/{b}", f"/git/trees/{next_root}"])
            for unsafe in (c, d, e):
                self.assertTrue(q.policy_changed(verified, observed_base=unsafe))
                self.assertEqual(verified["base"], b)  # failed verification never advances cache


class DispatchDeduplication(unittest.TestCase):
    def test_prepared_pool_wake_is_opt_in_for_worker_and_best_effort(self):
        path = "/actions/workflows/legal-factory-prepared-pool.yml/dispatches"
        with patch.dict(os.environ, {"FACTORY_PREPARED_POOL_WAKE": "false"}), patch.object(q, "api") as api:
            q.wake_prepared_pool()
            api.assert_not_called()
        with patch.dict(os.environ, {"FACTORY_PREPARED_POOL_WAKE": "true"}), patch.object(q, "api") as api:
            q.wake_prepared_pool()
            api.assert_called_once_with("POST", path, {"ref": "main", "inputs": {"reason": "main-advanced"}})
            api.side_effect = TimeoutError("unavailable")
            q.wake_prepared_pool()  # a failed wake must not reverse the confirmed merge

    def test_unlisted_dispatch_receipt_suppresses_duplicate_until_expiry(self):
        clock = Mock(return_value=100)
        with patch.object(q, "CI_DISPATCH_RECEIPTS", q.OrderedDict()), \
                patch.object(q, "monotonic", clock), patch.object(q, "sleep"), \
                patch.object(q, "ci_runs", return_value=[]), patch.object(q, "dispatch_ci") as dispatch:
            self.assertFalse(q.dispatch_branch_ci("branch", "head"))
            self.assertFalse(q.dispatch_branch_ci("branch", "head"))
            dispatch.assert_called_once_with("branch")
            clock.return_value += q.CI_DISPATCH_VISIBILITY_SECONDS
            self.assertFalse(q.dispatch_branch_ci("branch", "head"))
            self.assertEqual(dispatch.call_count, 2)

    def test_pushed_head_whose_own_ci_is_listed_late_is_not_dispatched(self):
        own = {"id": 7, "head_sha": "head", "head_branch": "branch", "event": "pull_request",
               "status": "queued", "conclusion": None, "created_at": "2026-12-31T21:26:26Z"}
        with patch.object(q, "CI_DISPATCH_RECEIPTS", q.OrderedDict()), \
                patch.object(q, "monotonic", return_value=100), patch.object(q, "sleep") as sleep, \
                patch.object(q, "ci_runs", side_effect=[[], [], [own]]), \
                patch.object(q, "dispatch_ci") as dispatch:
            self.assertTrue(q.dispatch_branch_ci("branch", "head"))
            dispatch.assert_not_called()
            self.assertEqual(q.CI_DISPATCH_RECEIPTS, {})
            self.assertEqual(sleep.call_count, 2)

    def test_head_without_any_ci_is_dispatched_after_the_bounded_recheck(self):
        with patch.object(q, "CI_DISPATCH_RECEIPTS", q.OrderedDict()), \
                patch.object(q, "monotonic", return_value=100), patch.object(q, "sleep"), \
                patch.object(q, "ci_runs", return_value=[]) as runs, \
                patch.object(q, "dispatch_ci", side_effect=lambda ref: self.assertEqual(
                    runs.call_count, 1 + q.CI_LISTING_RECHECKS)) as dispatch:
            self.assertFalse(q.dispatch_branch_ci("branch", "head"))
            dispatch.assert_called_once_with("branch")

    def test_visibility_receipt_is_not_green_and_does_not_cover_changed_head(self):
        with patch.object(q, "CI_DISPATCH_RECEIPTS", q.OrderedDict()), \
                patch.object(q, "monotonic", return_value=100), patch.object(q, "sleep"), \
                patch.object(q, "ci_runs", return_value=[]) as runs, \
                patch.object(q, "dispatch_ci") as dispatch:
            self.assertFalse(q.dispatch_branch_ci("branch", "old"))
            self.assertFalse(q.dispatch_branch_ci("branch", "new"))
            self.assertEqual(dispatch.call_count, 2)
            runs.return_value = [{"id": 7, "head_sha": "old", "head_branch": "branch",
                                  "event": "workflow_dispatch", "status": "completed",
                                  "conclusion": "failure", "created_at": "2026-12-14T11:59:00Z"}]
            self.assertTrue(q.dispatch_branch_ci("branch", "old"))
            self.assertEqual(q.ci_state(runs.return_value, "old", "branch"), "failed")
            self.assertEqual(dispatch.call_count, 2)

    def test_ambiguous_dispatch_response_preserves_negative_receipt(self):
        with patch.object(q, "CI_DISPATCH_RECEIPTS", q.OrderedDict()), \
                patch.object(q, "monotonic", return_value=100), \
                patch.object(q, "ci_runs", return_value=[]), \
                patch.object(q, "dispatch_ci", side_effect=TimeoutError) as dispatch:
            with self.assertRaises(TimeoutError):
                q.dispatch_branch_ci("branch", "head")
            self.assertFalse(q.dispatch_branch_ci("branch", "head"))
            dispatch.assert_called_once_with("branch")

    def test_batch_dispatch_receipt_suppresses_ordinary_fallback(self):
        with patch.object(q, "CI_DISPATCH_RECEIPTS", q.OrderedDict()), \
                patch.object(q, "_batch_source_dispatches",
                             {("ci.yml", "branch", "head"): NOW}, create=True), \
                patch.object(q, "now", return_value=NOW), \
                patch.object(q, "ci_runs", return_value=[]), patch.object(q, "dispatch_ci") as dispatch:
            self.assertFalse(q.dispatch_branch_ci("branch", "head"))
            dispatch.assert_not_called()

    def test_visibility_capacity_never_evicts_live_receipt(self):
        with patch.object(q, "CI_DISPATCH_RECEIPTS", q.OrderedDict()), \
                patch.object(q, "CI_DISPATCH_RECEIPT_LIMIT", 1), \
                patch.object(q, "monotonic", return_value=100), patch.object(q, "sleep"), \
                patch.object(q, "ci_runs", return_value=[]), patch.object(q, "dispatch_ci") as dispatch:
            self.assertFalse(q.dispatch_branch_ci("branch", "first"))
            self.assertFalse(q.dispatch_branch_ci("branch", "second"))
            self.assertFalse(q.dispatch_branch_ci("branch", "first"))
            dispatch.assert_called_once_with("branch")

    def test_active_exact_head_prevents_dispatch(self):
        for event in ("pull_request", "workflow_dispatch"):
            for status in ("queued", "pending", "requested", "waiting", "in_progress"):
                existing = {"id": 1, "head_sha": "a", "head_branch": "branch",
                            "event": event, "status": status}
                with self.subTest(event=event, status=status), \
                        patch.object(q, "ci_runs", return_value=[existing]), \
                        patch.object(q, "dispatch_ci") as dispatch:
                    self.assertTrue(q.dispatch_branch_ci("branch", "a"))
                    dispatch.assert_not_called()

    def test_other_head_or_branch_does_not_prevent_dispatch(self):
        other = {"id": 1, "head_sha": "b", "head_branch": "branch",
                 "event": "workflow_dispatch", "status": "in_progress"}
        other_branch = dict(other, id=2, head_sha="a", head_branch="other")
        new = dict(other, id=3, head_sha="a")
        before = [[other, other_branch]] * (1 + q.CI_LISTING_RECHECKS)
        with patch.object(q, "ci_runs", side_effect=[*before, [other, other_branch, new]]), \
                patch.object(q, "sleep"), patch.object(q, "dispatch_ci") as dispatch:
            self.assertTrue(q.dispatch_branch_ci("branch", "a"))
            dispatch.assert_called_once_with("branch")


class FailureClassification(unittest.TestCase):
    def test_run_49164526632_is_infrastructure(self):
        kind, why = q.classify_failure(RUN_49164526632, {4: EXIT_1, 6: EXIT_1})
        self.assertEqual(kind, "infrastructure")
        self.assertIn("Install Chromium for browser tests", why)

    def test_validation_failures(self):
        tests = job(7, "Browser tests (desktop-chromium, shard 2/3)", "failure", ["Browser tests"])
        self.assertEqual(q.classify_failure(RUN_49164526632 + [tests], {})[0], "validation")
        guard = job(8, "Classify changes and check documentation", "failure",
                    ["Guard proposition revisions and append-only review history"])
        self.assertEqual(q.classify_failure([guard], {})[0], "validation")
        # An install step without the ci-retry annotation may be a lockfile or integrity error: not verified.
        npm = job(9, "Angular unit tests", "failure", ["Install the locked dependency tree"])
        self.assertEqual(q.classify_failure([npm], {9: EXIT_1})[0], "validation")
        # Only the aggregate check failed: not explained by the runner.
        self.assertEqual(q.classify_failure([job(6, q.CHECK, "failure", ["Require"])], {})[0], "validation")
        # The aggregate check was cancelled after it had started, or without any other job to decide on.
        passed = job(5, "Legal knowledge index")
        started = dict(job(6, q.CHECK, "failure", ["Require"]), conclusion="cancelled")
        self.assertEqual(q.classify_failure([passed, started], {})[0], "validation")
        self.assertEqual(q.classify_failure([dict(started, steps=[])], {})[0], "validation")
        timed_out = job(10, "Backend tests and cost workload", "timed_out", ["Backend unit and local D1/R2 tests"])
        self.assertEqual(q.classify_failure([timed_out], {})[0], "validation")

    def test_verified_infrastructure(self):
        npm = job(9, "Angular unit tests", "failure", ["Install the locked dependency tree"])
        retried = [{"title": q.INFRA_TITLE, "message": "npm ci failed 3 times: npm error code ECONNRESET"}]
        self.assertEqual(q.classify_failure([npm], {9: retried}), (
            "infrastructure", "Angular unit tests: npm ci failed 3 times: npm error code ECONNRESET"))
        lost = job(11, "Static and repository checks", "failure", ["Audit, format, lint"])
        shutdown = [{"title": "", "message": "The runner has received a shutdown signal."}]
        self.assertEqual(q.classify_failure([lost], {11: shutdown})[0], "infrastructure")
        cancelled = dict(job(12, "Angular unit tests"), conclusion="cancelled")
        self.assertEqual(q.classify_failure([cancelled], {})[0], "infrastructure")
        # Run 51534625946: every job passed, then the aggregate job's runner hung before its first step.
        passed = job(5, "Legal knowledge index")
        for steps in ([], None, [{"name": "Set up job", "status": "queued", "conclusion": None}]):
            hung = dict(job(6, q.CHECK), conclusion="cancelled", steps=steps)
            self.assertEqual(q.classify_failure([passed, hung], {})[0], "infrastructure")
            # A real failure elsewhere still decides.
            broken = job(7, "Angular unit tests", "failure", ["Test"])
            self.assertEqual(q.classify_failure([passed, broken, hung], {})[0], "validation")
        checkout = job(13, "Legal knowledge index", "failure", ["Run actions/checkout@3d3c42e5"])
        self.assertEqual(q.classify_failure([checkout], {})[0], "infrastructure")

    def test_audit_only_failure_requires_every_failure_to_be_the_audit(self):
        def note(message, level="failure"):
            return {"title": "", "message": message, "annotation_level": level}
        audit = note("Audit dependencies failed (exit 1); expand its log group above")
        leave = note("Process completed with exit code 1.")
        static = job(7, q.AUDIT_JOB, "failure", [q.AUDIT_STEP])
        aggregate = job(6, q.CHECK, "failure", ["Require every selected job to succeed"])
        self.assertTrue(q.audit_only_failure([static, aggregate], {7: [leave, audit]}))
        self.assertTrue(q.audit_only_failure([static], {7: [audit, leave, note("Node.js 20 is deprecated", "warning")]}))
        # PR 1201: formatting failed beside the audit, so main's lockfile alone cannot repair it.
        formatting = note("Format failed (exit 1); expand its log group above")
        self.assertFalse(q.audit_only_failure([static], {7: [leave, formatting, audit]}))
        self.assertFalse(q.audit_only_failure([static], {7: [leave]}))
        self.assertFalse(q.audit_only_failure([static], {}))
        self.assertFalse(q.audit_only_failure([static], {7: [audit, note("Something else broke")]}))
        self.assertFalse(q.audit_only_failure([static, job(8, "Angular unit tests", "failure", ["Test"])], {7: [audit]}))
        self.assertFalse(q.audit_only_failure([job(7, q.AUDIT_JOB, "failure", ["Install"])], {7: [audit]}))
        self.assertFalse(q.audit_only_failure([dict(static, conclusion="timed_out")], {7: [audit]}))

    def test_audit_names_match_the_workflow(self):
        # The retry silently stops working if CI renames the job, the step, the check or its annotation.
        root = pathlib.Path(q.__file__).resolve().parents[1]
        workflow = (root / "workflows/ci.yml").read_text()
        self.assertIn(f"name: {q.AUDIT_JOB}\n", workflow)
        self.assertIn(f"- name: {q.AUDIT_STEP}\n", workflow)
        self.assertIn(f"'{q.AUDIT_CHECK}::npm audit", workflow)
        self.assertIn("failed (exit $code); expand its log group above", (root / "scripts/run-parallel.sh").read_text())

    def test_run_that_never_started(self):
        self.assertEqual(q.classify_failure([], {})[0], "not-started")

    def test_latest_run_is_the_newest_of_the_head(self):
        old = {"head_sha": "h", "head_branch": "b", "event": "pull_request", "id": 1,
               "created_at": "2026-12-13T10:00:00Z", "status": "completed", "conclusion": "failure"}
        new = dict(old, event="workflow_dispatch", id=2, created_at="2026-12-13T11:00:00Z", conclusion="success")
        self.assertEqual(q.latest_run([new, old, dict(old, head_sha="x", id=3)], "h", "b")["id"], 2)
        self.assertIsNone(q.latest_run([], "h", "b"))

    def test_running_pull_request_run_decides_over_a_newer_dispatch(self):
        # #301: the approved pull_request run (original created_at) was still running when the queue saw a newer,
        # green dispatched run, tried to merge and was refused because the required check was still expected.
        approved = {"head_sha": "h", "head_branch": "b", "event": "pull_request", "id": 1, "run_attempt": 2,
                    "created_at": "2026-12-14T07:08:00Z", "status": "in_progress", "conclusion": None}
        dispatched = dict(approved, event="workflow_dispatch", id=2, run_attempt=1,
                          created_at="2026-12-14T07:09:00Z", status="completed", conclusion="success")
        self.assertEqual(q.ci_state([approved, dispatched], "h", "b"), "pending")
        self.assertEqual(q.latest_run([approved, dispatched], "h", "b")["id"], 1)
        approved.update(status="completed", conclusion="success")
        self.assertEqual(q.ci_state([approved, dispatched], "h", "b"), "success")

    def test_settings_are_bounded(self):
        os.environ["INFRA_RETRIES_TEST"] = "99"
        self.assertEqual(q.setting("INFRA_RETRIES_TEST", 2, 0, 5), 5)
        os.environ["INFRA_RETRIES_TEST"] = "nonsense"
        self.assertEqual(q.setting("INFRA_RETRIES_TEST", 2, 0, 5), 2)
        os.environ.pop("INFRA_RETRIES_TEST")
        self.assertEqual(q.setting("INFRA_RETRIES_TEST", 2, 0, 5), 2)


class ApiTimingTest(unittest.TestCase):
    def test_records_success_and_transport_failure_without_recording_request(self):
        request = q.urllib.request.Request("https://api.github.com/repos/example/private/pulls/42?token=redacted")
        response = Mock()
        response.__enter__ = Mock(return_value=response)
        response.__exit__ = Mock(return_value=False)
        response.read.return_value = b"{}"
        with patch.object(q, "TELEMETRY_API_TIMINGS", {}), patch.object(q, "TELEMETRY_API_FAMILIES", {}), \
                patch.object(q, "TELEMETRY_API_CALLS", 0), \
                patch.object(q.time, "perf_counter", side_effect=[1.0, 3.0, 4.0, 5.0]), \
                patch.object(q.urllib.request, "urlopen", side_effect=[response, TimeoutError("private")]):
            with q.telemetry_urlopen(request, timeout=30) as received:
                self.assertEqual(received.read(), b"{}")
            with self.assertRaises(TimeoutError):
                with q.telemetry_urlopen(request, timeout=30):
                    self.fail("unexpected response")
            self.assertEqual(q.api_timing_snapshot(), {"GET:pr_detail": {
                "calls": 2, "seconds": 3.0, "maxSeconds": 2.0,
                "outcomes": {"success": 1, "transport_error": 1}}})
            self.assertEqual(q.TELEMETRY_API_CALLS, 2)

    def test_http_errors_and_rate_limits_remain_fail_closed(self):
        from email.message import Message
        request = q.urllib.request.Request("https://api.github.com/graphql", method="POST")
        headers = Message()
        headers["Retry-After"] = "10"
        error = q.urllib.error.HTTPError(request.full_url, 403, "rate limited", headers, None)
        with patch.object(q, "TELEMETRY_API_TIMINGS", {}), patch.object(q, "TELEMETRY_API_FAMILIES", {}), \
                patch.object(q, "TELEMETRY_API_CALLS", 0), patch.object(q, "TELEMETRY_RATE_LIMIT_FAILURES", 0), \
                patch.object(q.urllib.request, "urlopen", side_effect=error):
            with self.assertRaises(q.urllib.error.HTTPError):
                with q.telemetry_urlopen(request, timeout=30):
                    self.fail("unexpected response")
            self.assertEqual(q.TELEMETRY_RATE_LIMIT_FAILURES, 1)
            self.assertEqual(q.api_timing_snapshot()["POST:graphql"]["outcomes"], {"http_403": 1})


class QueuePolicy(unittest.TestCase):
    def test_priority_and_eligibility(self):
        items = [pr(1, []), pr(2, [q.READY]), pr(3, [q.READY, q.PRIORITY]),
                 pr(4, [q.READY], True), pr(5, [q.READY], base="other"),
                 pr(6, [q.READY])]
        self.assertEqual([p["number"] for p in q.candidates(items)], [3, 2, 6])

    def test_ordinary_pr_ages_past_new_priority_work(self):
        old = pr(1, [q.READY])
        urgent = pr(2, [q.READY, q.PRIORITY])
        urgent["created_at"] = (q.parse_time(old["created_at"]) + q.PRIORITY_ADVANCE
                                + datetime.timedelta(seconds=1)).isoformat()
        self.assertEqual([p["number"] for p in q.candidates([urgent, old])], [1, 2])
        urgent["created_at"] = (q.parse_time(old["created_at"]) + datetime.timedelta(minutes=1)).isoformat()
        self.assertEqual([p["number"] for p in q.candidates([urgent, old])], [2, 1])

    def test_only_immutable_exact_sha_reads_are_cached(self):
        a, b = "a" * 40, "b" * 40
        compare = f"/compare/{a}...{b}?per_page=1"
        q.reset_immutable_cache()
        def response(*args, **kwargs):
            return io.BytesIO(b'{"behind_by":1}')
        try:
            with patch.dict(os.environ, {"GH_TOKEN": "fixture"}), patch.object(
                    q.urllib.request, "urlopen", side_effect=response) as http:
                result = q.api("GET", compare)
                result["behind_by"] = 99
                self.assertEqual(q.api("GET", compare)["behind_by"], 1)
                self.assertEqual(http.call_count, 1)
                self.assertEqual(q.IMMUTABLE_CACHE_HITS, 1)
                for path in ("/git/ref/heads/main", "/pulls/1", f"/commits/{a}/check-runs",
                             "/compare/main...feature?per_page=1"):
                    q.api("GET", path)
                    q.api("GET", path)
                self.assertEqual(http.call_count, 9)
                q.api("GET", compare, token="other")
                self.assertEqual(http.call_count, 10)
                q.api("GET", f"/compare/{b}...{a}?per_page=1")
                self.assertEqual(http.call_count, 11)
        finally:
            q.reset_immutable_cache()

    def test_compact_ranking_ancestry_cache_is_bounded_and_exact(self):
        a, b, c = ("a" * 40, "b" * 40, "c" * 40)
        q.reset_immutable_cache()
        try:
            def comparison(method, path):
                base = path.split("/compare/")[1].split("...")[0]
                return {"behind_by": 1, "base_commit": {"sha": base}}
            with patch.object(q, "api", side_effect=comparison) as api, \
                    patch.object(q, "ANCESTRY_CACHE_LIMIT", 2):
                self.assertEqual(q.ranking_behind_count(a, b), 1)
                q.IMMUTABLE_CACHE.clear()
                self.assertEqual(q.ranking_behind_count(a, b), 1)
                self.assertEqual(api.call_count, 1)
                self.assertEqual(q.RANKING_CACHE_STATS["ancestryHits"], 1)
                q.ranking_behind_count(a, c)
                q.ranking_behind_count(b, c)
                self.assertEqual(len(q.ANCESTRY_CACHE), 2)
                q.ranking_behind_count(a, b)
                self.assertEqual(api.call_count, 4)
                q.ranking_behind_count("main", b)
                q.ranking_behind_count("main", b)
                self.assertEqual(api.call_count, 6)
        finally:
            q.reset_immutable_cache()

    def test_compact_ancestry_rejects_bad_counts_and_does_not_cache_partial_results(self):
        a, b = ("a" * 40, "b" * 40)
        q.reset_immutable_cache()
        try:
            with patch.object(q, "api", side_effect=[
                    {"behind_by": True}, {"behind_by": -1},
                    {"behind_by": 1, "base_commit": {"sha": a}, "truncated": True},
                    {"behind_by": 2, "base_commit": {"sha": b}},
                    {"behind_by": 3, "base_commit": {"sha": a}}]) as api:
                for _ in range(2):
                    with self.assertRaises(ValueError):
                        q.ranking_behind_count(a, b)
                self.assertEqual(q.ranking_behind_count(a, b), 1)
                self.assertEqual(q.ranking_behind_count(a, b), 2)
                self.assertEqual(q.ranking_behind_count(a, b), 3)
                self.assertEqual(q.ranking_behind_count(a, b), 3)
                self.assertEqual(api.call_count, 5)
        finally:
            q.reset_immutable_cache()

    def test_ranking_reuses_observed_base_without_another_ref_read(self):
        with patch.object(q, "main_sha") as main, patch.object(q, "priority_lanes", return_value={}):
            self.assertEqual(q.rank_at_base([], "a" * 40), [])
            main.assert_not_called()

    def test_immutable_cache_has_memory_and_entry_bounds(self):
        q.reset_immutable_cache()
        try:
            with patch.object(q, "IMMUTABLE_CACHE_MAX_ENTRIES", 2), patch.object(
                    q, "IMMUTABLE_CACHE_MAX_BYTES", 10):
                q.remember_immutable("a", b"1234")
                q.remember_immutable("b", b"1234")
                q.remember_immutable("c", b"1234")
                self.assertEqual(list(q.IMMUTABLE_CACHE), ["b", "c"])
                q.remember_immutable("d", b"12345678")
                self.assertEqual(list(q.IMMUTABLE_CACHE), ["d"])
                q.remember_immutable("e", b"12345678901")
                self.assertEqual(list(q.IMMUTABLE_CACHE), ["d"])
                self.assertEqual(q.IMMUTABLE_CACHE_BYTES, 8)
        finally:
            q.reset_immutable_cache()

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
        self.behind, self.jobs, self.annotations, self.refs, self.factory_runs = {}, {}, {}, set(), []
        self.next_run, self.fail_compare = 100, set()
        self.refuse_approve = False
        self.required_checks = {}
        self.check_suites, self.comments, self.suite_runs = {}, {}, {}
        self.other_suite_runs = {}
        self.repository_suite_runs = {}
        self.up_to_date, self.closed = set(), []
        self.merge_bases, self.lockfiles = {}, {}

    def add(self, number, author=OWNER, branch=None, labels=(q.READY,), ci="success", behind=0,
            mergeable=True, files=("frontend/x.ts",), fork=False, state="blocked"):
        branch = branch or f"feature/{number}"
        head = f"h{number}"
        self.pulls[number] = {
            "number": number, "created_at": created(number), "draft": False, "state": "open",
            "labels": [{"name": n} for n in labels], "base": {"ref": "main"}, "user": {"login": author},
            "head": {"sha": head, "ref": branch, "repo": {"full_name": "other/fork" if fork else q.REPO}},
            "mergeable": mergeable, "mergeable_state": state, "changed_files": len(files)}
        self.files[number] = [{"filename": f} for f in files]
        self.behind[head] = behind
        if ci:
            self.add_run(head, branch, "pull_request", "completed", ci, "2026-12-14T11:00:00Z")
        return self.pulls[number]

    def add_run(self, head, branch, event, status, conclusion, created, jobs=None):
        self.next_run += 1
        run = {"head_sha": head, "head_branch": branch, "event": event, "id": self.next_run, "run_attempt": 1,
               "created_at": created, "status": status, "conclusion": conclusion,
               "html_url": f"https://github.example.invalid/runs/{self.next_run}"}
        self.runs.setdefault(head, []).append(run)
        self.jobs[run["id"]] = jobs if jobs is not None else [job(1, "Classify changes and check documentation")]
        return run

    def api(self, method, path, body=None, token=None):
        self.calls.append((method, path, body, token))
        path_query = path
        path = path.split("?")[0] if not path.startswith("/pulls?") else path
        if path == "/rules/branches/main":
            return self.rules
        if path == "/git/ref/heads/main":
            return {"object": {"sha": self.main}}
        if path.startswith("/pulls?"):
            return [] if "page=2" in path else list(self.pulls.values())
        if path.startswith("/compare/"):
            head = path.split("...")[1]
            if head in self.fail_compare:
                raise RuntimeError("compare unavailable")
            if self.main == "m0" or head in self.up_to_date:
                return {"behind_by": 0}
            answer = {"behind_by": self.behind.get(head, 0) or 1}
            if head in self.merge_bases:
                answer["merge_base_commit"] = {"sha": self.merge_bases[head]}
            return answer
        if path == "/actions/runs" and "check_suite_id=" not in path_query:
            return {"workflow_runs": [r for runs in self.runs.values() for r in runs
                                      if r.get("conclusion") == "action_required"]}
        if path.startswith("/actions/runs/") and path.endswith("/approve"):
            if self.refuse_approve:
                raise q.urllib.error.HTTPError(path, 403, "forbidden", {}, None)
            return None
        if path.startswith("/actions/runs") and "check_suite_id=" in path_query:
            suite = int(path_query.split("check_suite_id=")[1].split("&")[0])
            rows = self.repository_suite_runs.get(suite, [])
            return {"total_count": len(rows), "workflow_runs": rows}
        if path.startswith("/actions/workflows/legal-quality.yml/runs") and "check_suite_id=" in path_query:
            suite = int(path_query.split("check_suite_id=")[1].split("&")[0])
            return {"workflow_runs": self.other_suite_runs.get(suite, [])}
        if path.startswith("/actions/workflows/ci.yml/runs"):
            if "check_suite_id=" in path_query:
                suite = int(path_query.split("check_suite_id=")[1].split("&")[0])
                return {"workflow_runs": self.suite_runs.get(suite, [])}
            return {"workflow_runs": [r for runs in self.runs.values() for r in runs]}
        if path == "/actions/workflows/ci.yml/dispatches":
            # GitHub lists a dispatched run within seconds; the worker waits for it.
            ref = body["ref"]
            if ref != "main":
                pull = next(p for p in self.pulls.values() if p["head"]["ref"] == ref)
                self.add_run(pull["head"]["sha"], ref, "workflow_dispatch", "queued", None, "2026-12-14T11:59:00Z")
            return None
        if path.endswith("/dispatches"):
            return None
        if path.startswith("/actions/runs/"):
            run_id = int(path.split("/")[3])
            run = next(r for runs in self.runs.values() for r in runs if r["id"] == run_id)
            if path.endswith("/jobs"):
                return {"jobs": self.jobs[run_id]}
            if path.endswith("/rerun-failed-jobs") and method == "POST":
                run.update(run_attempt=run["run_attempt"] + 1, status="queued", conclusion=None)
                return None
        if path.startswith("/check-runs/"):
            return self.annotations.get(int(path.split("/")[2]), [])
        if path.startswith("/commits/") and path.endswith("/check-suites"):
            suites = self.check_suites.get(path.split("/")[2], [])
            return {"total_count": len(suites), "check_suites": suites}
        if path.startswith("/commits/") and path.endswith("/check-runs"):
            sha = path.split("/")[2]
            checks = self.required_checks.get(sha, [{"id": 1, "name": q.CHECK, "head_sha": sha,
                      "app": {"id": q.CHECK_APP}, "status": "completed", "conclusion": "success"}])
            return {"total_count": len(checks), "check_runs": checks}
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
                    detail = getattr(self, "refuse_merge_detail", b"rule")
                    raise q.urllib.error.HTTPError(path, 405, "refused", {}, io.BytesIO(detail))
                self.main = f"merge-{number}"
                del self.pulls[number]
                return {"merged": True}
            if parts[2] == "update-branch":
                refusal = getattr(self, "refuse_update", None)
                if refusal:
                    code, text = refusal
                    raise q.urllib.error.HTTPError(path, code, "refused", {}, __import__("io").BytesIO(text))
                return {}
        if parts[0] == "issues":
            if len(parts) == 3 and parts[2] == "comments":
                number = int(parts[1])
                if method == "GET":
                    return [] if "page=2" in path_query else self.comments.get(number, [])
                self.comments.setdefault(number, []).append({
                    "user": {"login": "github-actions[bot]"}, "body": body["body"]})
                return {}
            if method == "GET":
                name = q.urllib.parse.unquote(path_query.split("labels=")[1].split("&")[0])
                return [] if "page=2" in path_query else [i for i in self.closed if name in q.labels(i)]
            return None
        if parts[0] == "contents":
            name = "/".join(parts[1:])
            ref = path_query.partition("ref=")[2]
            if name == q.LOCKFILE and ref in self.lockfiles:
                return {"sha": self.lockfiles[ref]}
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
                if path.removeprefix("/git/ref/") in self.refs:
                    return {"object": {"sha": self.main}}
                raise q.urllib.error.HTTPError(path, 404, "missing", {}, None)
            self.refs.add(body["ref"].removeprefix("refs/"))
            return {}
        if path.startswith("/actions/workflows/"):
            # Routing strips query parameters from path; use the original URL
            # to simulate GitHub's branch, event and status filters.
            if q.FACTORY_WAKE_FILTER in path_query:
                runs = [r for r in self.factory_runs
                        if r.get("event") == "workflow_dispatch" and r.get("head_branch") == "main"]
                if "&status=" in path_query:
                    status = path_query.split("&status=", 1)[1].split("&", 1)[0]
                    runs = [r for r in runs if r.get("status") == status]
                return {"total_count": len(runs), "workflow_runs": runs[:1]}
            return {"total_count": len(self.factory_runs), "workflow_runs": self.factory_runs[:1]}
        raise AssertionError(f"unexpected {method} {path}")

    def graphql(self, query, variables):
        return {"repository": {"pullRequest": {"reviewThreads": {
            "nodes": [{"isResolved": False}] * self.threads.get(variables["number"], 0),
            "pageInfo": {"hasNextPage": False, "endCursor": None}}}}}

    def merges(self):
        return [(c[1], c[3]) for c in self.calls if c[1].endswith("/merge")]

    def dispatches(self, workflow="ci.yml"):
        return [c[2]["ref"] for c in self.calls if c[1] == f"/actions/workflows/{workflow}/dispatches"]

    def reruns(self):
        return [c[1] for c in self.calls if c[1].endswith("/rerun-failed-jobs")]

    def deleted_labels(self):
        return [c[1] for c in self.calls if c[0] == "DELETE" and "/labels/" in c[1]]

    def updates(self):
        return [c[1] for c in self.calls if c[1].endswith("/update-branch")]


class QueueSimulation(unittest.TestCase):
    def setUp(self):
        self.gh = FakeGitHub()
        self.saved = (q.api, q.graphql, q.REPO, q.notice, q.sleep, q.now, q.INFRA_RETRIES)
        q.REPO = OWNER + "/flie"
        q.api, q.graphql = self.gh.api, self.gh.graphql
        self.notices, self.sleeps = [], []
        q._held_run_first_seen.clear()
        q.notice, q.sleep, q.now = self.notices.append, self.sleeps.append, lambda: NOW
        # The real workflow runs these tests before a sweep: they must not write to its summary or annotations.
        self.summary = os.environ.pop("GITHUB_STEP_SUMMARY", None)
        self.output = os.environ.pop("GITHUB_OUTPUT", None)
        os.environ.update(GH_TOKEN="x", QUEUE_ENABLED="true", OWNER_MERGE_TOKEN="app")

    def tearDown(self):
        q.api, q.graphql, q.REPO, q.notice, q.sleep, q.now, q.INFRA_RETRIES = self.saved
        for key in ("QUEUE_ENABLED", "OWNER_MERGE_TOKEN"):
            os.environ.pop(key, None)
        if self.summary is not None:
            os.environ["GITHUB_STEP_SUMMARY"] = self.summary
        if self.output is not None:
            os.environ["GITHUB_OUTPUT"] = self.output

    def sweep(self):
        with contextlib.redirect_stdout(io.StringIO()):
            return q.main()

    def decisions(self, number):
        return [(state, reason) for n, state, reason in q.DECISIONS if n == number]

    def test_workflow_success_without_required_check_never_merges(self):
        self.gh.add(1)
        self.gh.required_checks["h1"] = []
        self.sweep()
        self.assertEqual(self.gh.merges(), [])
        self.assertTrue(any("aggregate check" in reason for _, reason in self.decisions(1)))

    def test_required_check_wrong_app_or_newer_failure_does_not_authorize_merge(self):
        self.gh.add(1)
        check = {"id": 1, "name": q.CHECK, "head_sha": "h1", "app": {"id": 999},
                 "status": "completed", "conclusion": "success"}
        self.gh.required_checks["h1"] = [check]
        self.sweep()
        self.assertEqual(self.gh.merges(), [])
        check["app"]["id"] = q.CHECK_APP
        self.gh.required_checks["h1"].append(dict(check, id=2, conclusion="failure"))
        self.sweep()
        self.assertEqual(self.gh.merges(), [])

    def test_transient_required_check_refusal_is_bounded_and_other_rules_are_not_retried(self):
        self.gh.add(1)
        run = self.gh.runs["h1"][-1]
        run["updated_at"] = NOW.isoformat()
        self.gh.refuse_merge.add(1)
        detail = json.dumps({"message": f'Repository rule violations found\n\nRequired status check "{q.CHECK}" is expected.\n\n'})
        self.gh.refuse_merge_detail = detail.encode()
        with patch.object(q, "MERGE_REFUSALS", {}):
            self.sweep()
            self.assertTrue(any("bounded merge retry" in reason for _, reason in self.decisions(1)))
            for _ in range(q.MERGE_REFUSAL_LIMIT + 1):
                self.sweep()
            self.assertEqual(len(self.gh.merges()), q.MERGE_REFUSAL_LIMIT)
        self.assertFalse(q.required_check_refusal(405, json.dumps(
            {"message": json.loads(detail)["message"] + "Review required."})))
        self.assertFalse(q.required_check_refusal(403, detail))

    def test_successful_issue_merge_reconciles_immediately_before_next_sweep(self):
        self.gh.add(1, branch="legal-factory/fix/issue-12-3")
        with patch.object(q, "post_merge_issue_closures") as closure:
            self.sweep()
            closure.assert_called_once()
            sources, enabled = closure.call_args.args
            self.assertTrue(enabled)
            self.assertEqual([source["number"] for source in sources], [1])
            self.assertEqual(self.gh.merges(), [("/pulls/1/merge", "app")])

    def test_failed_or_dry_run_merge_does_not_schedule_closure(self):
        self.gh.add(1, branch="legal-factory/fix/issue-12-3", ci="failure")
        with patch.object(q, "post_merge_issue_closures") as closure:
            self.sweep()
            closure.assert_not_called()
        self.gh.add(2, branch="legal-factory/fix/issue-13-3")
        with patch.dict(os.environ, {"QUEUE_ENABLED": "false"}), \
                patch.object(q, "post_merge_issue_closures") as closure:
            self.sweep()
            closure.assert_not_called()

    def test_immediate_closure_is_targeted_bounded_and_uses_only_workflow_token(self):
        sources = [
            {"number": 99, "head": {"ref": "legal-factory/fix/issue-12-3"}},
            {"number": 100, "head": {"ref": "ordinary/branch"}},
            {"number": 101, "head": {"ref": "legal-factory/fix/issue-14-1"}},
        ]
        with patch.object(q, "REPO", "wvsever/Flie"), \
                patch.dict(os.environ, {"GITHUB_REF": "refs/heads/main", "GH_TOKEN": "workflow",
                                        "OWNER_MERGE_TOKEN": "app"}), \
                patch.object(q.subprocess, "run", return_value=Mock(returncode=0)) as run:
            q.post_merge_issue_closures(sources, True)
            run.assert_called_once()
            args, kwargs = run.call_args
            self.assertEqual(args[0][1:], ["-m", "scripts.legalfactory.issueclosure",
                             "--pull-request", "99", "--pull-request", "101"])
            self.assertEqual(kwargs["timeout"], q.ISSUE_CLOSURE_TIMEOUT)
            self.assertEqual(kwargs["env"]["GH_TOKEN"], "workflow")
            self.assertNotIn("OWNER_MERGE_TOKEN", kwargs["env"])
            run.reset_mock()
            q.post_merge_issue_closures(sources, False)
            q.post_merge_issue_closures(sources[1:2], True)
            run.assert_not_called()
            with patch.dict(os.environ, {"GITHUB_REF": "refs/heads/untrusted"}):
                q.post_merge_issue_closures(sources, True)
            run.assert_not_called()
            run.side_effect = subprocess.TimeoutExpired("closure", q.ISSUE_CLOSURE_TIMEOUT)
            q.post_merge_issue_closures(sources, True)
            self.assertTrue(any("Immediate issue closure deferred" in line for line in self.notices))

    def test_owner_pr_merges_without_approval_with_app_token(self):
        self.gh.add(1)
        self.sweep()
        self.assertEqual(self.gh.merges(), [("/pulls/1/merge", "app")])

    def test_verified_reviewed_import_uses_review_only_app_without_owner_review(self):
        pull = self.gh.add(1, author="github-actions[bot]",
                           branch="legal/reviewed-import/" + "a" * 40 + "-" + "b" * 24)
        pull["user"].update(type="Bot", id=41898282)
        with patch.dict(os.environ, {"REVIEWED_IMPORT_PUBLISH_ENABLED": "true"}), \
                patch.object(q.reviewed_import, "verify", return_value=True) as proof:
            self.sweep()
            proof.assert_called_once()
        self.assertEqual(self.gh.merges(), [("/pulls/1/merge", "app")])

    def test_reviewed_import_cannot_merge_with_unverified_proof_or_failed_ci_or_review_objection(self):
        for number, ci, proof_value, objection in (
                (1, "success", False, False), (2, "failure", True, False), (3, "success", True, True)):
            pull = self.gh.add(number, author="github-actions[bot]",
                               branch="legal/reviewed-import/" + "a" * 40 + "-" + str(number) * 24,
                               ci=ci)
            pull["user"].update(type="Bot", id=41898282)
            if objection:
                self.gh.reviews[number] = [{"user": {"login": OWNER}, "state": "CHANGES_REQUESTED",
                                            "commit_id": pull["head"]["sha"], "id": number}]
            with patch.dict(os.environ, {"REVIEWED_IMPORT_PUBLISH_ENABLED": "true"}), \
                    patch.object(q.reviewed_import, "verify", return_value=proof_value):
                # Isolate each case from the other queued candidates.
                with contextlib.redirect_stdout(io.StringIO()):
                    q.consider(pull, OWNER, "app", True, None)
            self.assertEqual(self.gh.merges(), [])
        # A bot prefix by itself and a disabled reviewed-import policy grant no exemption.
        with patch.dict(os.environ, {"REVIEWED_IMPORT_PUBLISH_ENABLED": "false"}), \
                patch.object(q.reviewed_import, "verify", return_value=True) as proof:
            with contextlib.redirect_stdout(io.StringIO()):
                q.consider(self.gh.pulls[1], OWNER, "app", True, None)
            proof.assert_not_called()
        self.assertEqual(self.gh.merges(), [])

    def test_owner_pr_waits_without_app(self):
        os.environ["OWNER_MERGE_TOKEN"] = ""
        self.gh.add(1)
        self.sweep()
        self.assertEqual(self.gh.merges(), [])

    def test_queue_ready_same_repo_contributor_merges_without_manual_review(self):
        self.gh.add(1, author="collaborator", state="clean")
        self.sweep()
        self.assertEqual(self.gh.merges(), [("/pulls/1/merge", "app")])

    def test_recovered_factory_bot_merges_without_manual_review(self):
        self.gh.add(1, author="github-actions[bot]",
                    branch="legal-factory/publish/fr-12345678-1234-4234-8234-123456789abc")
        self.sweep()
        self.assertEqual(self.gh.merges(), [("/pulls/1/merge", "app")])

    def test_native_author_still_requires_queue_membership_and_no_review_objection(self):
        self.gh.add(1, author="collaborator", labels=())
        self.gh.add(2, author="github-actions[bot]")
        self.gh.reviews[2] = [{"user": {"login": OWNER}, "state": "CHANGES_REQUESTED",
                               "commit_id": "h2", "id": 1}]
        self.sweep()
        self.assertEqual(self.gh.merges(), [])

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
        held = self.gh.runs["h1"][0]["id"]
        self.assertIn(("POST", f"/actions/runs/{held}/approve"), [(c[0], c[1]) for c in self.gh.calls])
        self.gh.refuse_approve = True
        self.sweep()
        self.assertTrue(any("approve the workflow runs" in n for n in self.notices))

    def test_hidden_pr_approval_suite_blocks_green_dispatch(self):
        pull = self.gh.add(1, ci=None)
        self.gh.add_run("h1", "feature/1", "workflow_dispatch", "completed", "success",
                        "2026-12-14T11:59:00Z")
        suite = {"id": 134635204523, "app": {"id": q.CHECK_APP}, "head_sha": "h1",
                 "head_branch": "feature/1", "conclusion": "action_required",
                 "pull_requests": [{"number": 1, "head": {"sha": "h1"}, "base": {"sha": "m0"}}]}
        self.gh.check_suites["h1"] = [suite]
        self.sweep()
        # The listing can lag the suite: one bounded wait, without a dispatch or a merge.
        self.assertTrue(any("does not list the held CI run" in n for n in self.notices))
        self.assertFalse(any("original PR run is absent" in n for n in self.notices))
        q.now = lambda: NOW + datetime.timedelta(seconds=q.HELD_RUN_LISTING_SECONDS - 1)
        self.sweep()
        self.assertFalse(any("original PR run is absent" in n for n in self.notices))
        q.now = lambda: NOW + datetime.timedelta(seconds=q.HELD_RUN_LISTING_SECONDS)
        self.sweep()
        self.assertEqual(self.gh.merges(), [])
        self.assertEqual(self.gh.dispatches(), [])
        self.assertTrue(any("original PR run is absent" in n for n in self.notices))
        # A visible, successful original PR run restores ordinary eligibility.
        self.gh.add_run("h1", "feature/1", "pull_request", "completed", "success",
                        "2026-12-14T12:00:00Z")
        self.sweep()
        self.assertEqual(len(self.gh.merges()), 1)

    def test_hidden_suite_recovers_exact_original_run_and_approves_it(self):
        pull = self.gh.add(1, ci=None)
        self.gh.add_run("h1", "feature/1", "workflow_dispatch", "completed", "success",
                        "2026-12-14T11:59:00Z")
        binding = {"number": 1, "head": {"sha": "h1"}, "base": {"sha": "m0"}}
        suite = {"id": 123, "app": {"id": q.CHECK_APP}, "head_sha": "h1",
                 "head_branch": "feature/1", "conclusion": "action_required",
                 "pull_requests": [binding]}
        self.gh.check_suites["h1"] = [suite]
        held = {"id": 456, "check_suite_id": 123, "head_sha": "h1", "head_branch": "feature/1",
                "event": "pull_request", "status": "completed", "conclusion": "action_required",
                "created_at": "2026-12-14T11:58:00Z", "pull_requests": [binding]}
        self.gh.suite_runs[123] = [dict(held, head_sha="different")]
        self.sweep()
        self.assertEqual(self.gh.merges(), [])
        self.assertEqual(self.gh.dispatches(), [])
        self.assertFalse(any(c[1].endswith("/approve") for c in self.gh.calls))
        self.gh.suite_runs[123] = [held]
        self.sweep()
        self.assertIn(("POST", "/actions/runs/456/approve"), [(c[0], c[1]) for c in self.gh.calls])
        self.assertEqual(self.gh.merges(), [])
        self.assertEqual(self.gh.dispatches(), [])

    def test_workflow_specific_approval_does_not_confuse_lr7_with_ci(self):
        pr = self.gh.add(1, ci=None)
        green = self.gh.add_run("h1", "feature/1", "workflow_dispatch", "completed", "success",
                                "2026-12-14T11:59:00Z")
        binding = {"number": 1, "head": {"sha": "h1"}, "base": {"sha": "m0"}}
        self.gh.check_suites["h1"] = [{"id": 123, "app": {"id": q.CHECK_APP}, "head_sha": "h1",
                                      "head_branch": "feature/1", "conclusion": "action_required",
                                      "pull_requests": [binding]}]
        held = {"id": 456, "check_suite_id": 123, "head_sha": "h1", "head_branch": "feature/1",
                "event": "pull_request", "status": "completed", "conclusion": "action_required",
                "created_at": "2026-12-14T11:58:00Z", "pull_requests": [binding]}
        self.gh.other_suite_runs[123] = [held]
        self.assertEqual(q.ci_approval_state(pr, "m0", [green])[0], "success")
        self.assertEqual(q.ci_approval_state(pr, "m0", [], "legal-quality.yml")[0], "held")
        self.gh.other_suite_runs[123] = [dict(held, head_sha="different")]
        self.assertEqual(q.ci_approval_state(pr, "m0", [green])[0], "hidden")
        self.assertFalse(any(c[0] == "POST" for c in self.gh.calls))

    def test_repository_suite_lookup_requires_exact_identity_and_workflow(self):
        pr = self.gh.add(1, ci=None)
        green = self.gh.add_run("h1", "feature/1", "workflow_dispatch", "completed", "success",
                                "2026-12-14T11:59:00Z")
        binding = {"number": 1, "head": {"sha": "h1"}, "base": {"sha": "m0"}}
        self.gh.check_suites["h1"] = [{"id": 123, "app": {"id": q.CHECK_APP}, "head_sha": "h1",
                                      "head_branch": "feature/1", "conclusion": "action_required",
                                      "pull_requests": [binding]}]
        held = {"id": 456, "check_suite_id": 123, "head_sha": "h1", "head_branch": "feature/1",
                "event": "pull_request", "status": "completed", "conclusion": "action_required",
                "created_at": "2026-12-14T11:58:00Z", "pull_requests": [binding],
                "path": ".github/workflows/ci.yml@refs/heads/main"}
        for row in (dict(held, head_sha="different"), dict(held, check_suite_id=124),
                    dict(held, head_branch="different"), dict(held, event="workflow_dispatch"),
                    dict(held, pull_requests=[]), dict(held, path="CI"), dict(held, id=True)):
            self.gh.repository_suite_runs[123] = [row]
            self.assertEqual(q.ci_approval_state(pr, "m0", [green])[0], "hidden")
        self.gh.repository_suite_runs[123] = [held, dict(held, id=457)]
        self.assertEqual(q.ci_approval_state(pr, "m0", [green])[0], "hidden")
        self.gh.repository_suite_runs[123] = [dict(held, path=".github/workflows/codeql.yml@main")]
        self.assertEqual(q.ci_approval_state(pr, "m0", [green])[0], "success")
        self.assertEqual(q.ci_approval_state(pr, "m0", [])[0], "missing")
        self.gh.repository_suite_runs[123] = [held]
        self.assertEqual(q.ci_approval_state(pr, "m0", [green])[0], "held")
        self.gh.suite_runs[123] = [dict(held, head_sha="different")]
        self.assertEqual(q.ci_approval_state(pr, "m0", [green])[0], "hidden")
        self.assertFalse(any(c[0] == "POST" for c in self.gh.calls))

    def test_known_held_run_not_lost_when_filtered_listing_is_empty(self):
        self.gh.add(1, ci="action_required")
        original = self.gh.api
        def api(method, path, body=None, token=None):
            if path.startswith("/actions/runs?"):
                return {"workflow_runs": []}
            return original(method, path, body, token)
        with patch.object(q, "api", side_effect=api):
            self.sweep()
        self.assertIn(("POST", f"/actions/runs/{self.gh.runs['h1'][0]['id']}/approve"),
                      [(c[0], c[1]) for c in self.gh.calls])
        self.assertEqual(self.gh.merges(), [])

    def test_required_check_refusal_survives_worker_restart(self):
        pull = self.gh.add(1)
        run = self.gh.runs["h1"][-1]
        run["updated_at"] = NOW.isoformat()
        self.gh.refuse_merge.add(1)
        self.gh.refuse_merge_detail = json.dumps({"message":
            f'Repository rule violations found\n\nRequired status check "{q.CHECK}" is expected.'}).encode()
        with patch.object(q, "MERGE_REFUSALS", {}):
            for _ in range(q.MERGE_REFUSAL_LIMIT):
                self.sweep()
        self.assertEqual(len(self.gh.comments[1]), 1)
        pull["labels"].append({"name": "queue:blocked"})
        with patch.object(q, "MERGE_REFUSALS", {}):
            self.sweep()
            self.assertEqual(len(self.gh.merges()), q.MERGE_REFUSAL_LIMIT)
            self.assertEqual(len(self.gh.comments[1]), 1)
            # A different check attempt is not suppressed by the old marker.
            run["run_attempt"] += 1
            self.gh.refuse_merge.clear()
            self.sweep()
        self.assertEqual(len(self.gh.merges()), q.MERGE_REFUSAL_LIMIT + 1)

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
        self.assertIn(("POST", f"/actions/workflows/{q.FACTORY_WORKFLOW}/dispatches",
                       {"ref": "main", "inputs": {"mode": "publication"}}),
                      [tuple(call[:3]) for call in self.gh.calls])
        # A second sweep files nothing new while the request is pending.
        self.sweep()
        self.assertEqual(len([c for c in self.gh.calls if c[0] == "PUT" and c[1].startswith("/contents/")]), 1)
        response = {"status": "FAILED", "errors": [{"code": "PUBLICATION_CHECKS_FAILED"}]}
        self.gh.contents[f"responses/{rid}.json"] = q.base64.b64encode(json.dumps(response).encode()).decode()
        self.sweep()
        self.assertTrue(any("queue:blocked" in n and "PUBLICATION_CHECKS_FAILED" in n for n in self.notices))
        self.assertEqual(self.gh.merges(), [])

    def publication(self, number, ci="success", **kwargs):
        rid = f"fr-8c4513bb-4150-4f2e-b6e8-{number:012}"
        return self.gh.add(number, branch=q.PUBLISH_PREFIX + rid, ci=ci,
                           files=("docs/legal-knowledge/propositions/lk-x.json",), **kwargs), rid

    def fail_with(self, number, jobs, annotations=None, attempt=1):
        run = self.gh.runs[f"h{number}"][-1]
        run.update(conclusion="failure", run_attempt=attempt)
        self.gh.jobs[run["id"]] = jobs
        self.gh.annotations.update(annotations or {})
        return run

    def test_pr_268_infrastructure_failure_is_rerun_then_merges(self):
        self.publication(268)
        run = self.fail_with(268, RUN_49164526632, {4: EXIT_1, 6: EXIT_1})
        self.sweep()
        self.assertEqual(self.gh.reruns(), [f"/actions/runs/{run['id']}/rerun-failed-jobs"])
        self.assertEqual(self.gh.merges(), [])
        state, reason = self.decisions(268)[0]
        self.assertEqual(state, "queue:waiting")
        self.assertIn("Install Chromium for browser tests", reason)
        self.assertIn("retry 1 of 2", reason)
        # While the re-run is in flight, no second re-run and no dispatch.
        self.sweep()
        self.assertEqual(len(self.gh.reruns()), 1)
        self.assertEqual(self.gh.dispatches(), [])
        # The re-run passes on the same head: the exact head merges.
        run.update(status="completed", conclusion="success")
        self.sweep()
        self.assertEqual(self.gh.merges(), [("/pulls/268/merge", "app")])

    def test_infrastructure_retries_are_bounded(self):
        self.publication(1)
        self.fail_with(1, RUN_49164526632, attempt=3)
        self.sweep()
        self.assertEqual(self.gh.reruns(), [])
        self.assertEqual(self.decisions(1)[0][0], "queue:blocked")
        self.assertIn("persisted after 3 attempt(s)", self.decisions(1)[0][1])
        q.INFRA_RETRIES = 0
        self.gh.runs["h1"][-1]["run_attempt"] = 1
        self.sweep()
        self.assertEqual(self.gh.reruns(), [])

    def test_validation_failure_blocks_without_retry_and_does_not_hold_the_queue(self):
        self.gh.add(1)
        self.fail_with(1, [job(7, "Browser tests (desktop-chromium, shard 2/3)", "failure", ["Browser tests"])])
        self.gh.add(2)
        self.sweep()
        self.assertEqual(self.gh.reruns(), [])
        self.assertEqual(self.decisions(1)[0][0], "queue:blocked")
        self.assertIn("Browser tests", self.decisions(1)[0][1])
        self.assertEqual(self.gh.merges(), [("/pulls/2/merge", "app")])

    def test_held_run_is_approved_not_dispatched(self):
        self.publication(1, ci="action_required")
        self.sweep()
        self.assertEqual(self.gh.dispatches(), [])
        self.assertIn(f"/actions/runs/{self.gh.runs['h1'][0]['id']}/approve", [c[1] for c in self.gh.calls])

    def test_never_started_run_is_dispatched_once(self):
        # A pull_request run that expired with no job ran is replaced by one dispatched run.
        self.publication(2, ci="failure")
        self.gh.jobs[self.gh.runs["h2"][-1]["id"]] = []
        self.sweep()
        self.assertEqual(len(self.gh.dispatches()), 1)
        self.assertIn("never started", self.decisions(2)[0][1])
        # The dispatched run is visible at once, so an immediate second sweep does not dispatch a duplicate.
        self.sweep()
        self.assertEqual(len(self.gh.dispatches()), 1)
        self.assertEqual(self.sleeps, [])

    def test_dispatches_per_head_are_bounded(self):
        _, rid = self.publication(1, ci=None)
        for minute in range(q.MAX_DISPATCHES):
            self.gh.add_run("h1", q.PUBLISH_PREFIX + rid, "workflow_dispatch", "completed", "failure",
                            f"2026-12-14T10:0{minute}:00Z", jobs=[])
        self.sweep()
        self.assertEqual(self.gh.dispatches(), [])
        self.assertEqual(self.decisions(1)[0][0], "queue:blocked")

    def test_recent_pending_ci_holds_syncs_but_stuck_ci_does_not(self):
        self.gh.add(1, ci="success")
        self.gh.runs["h1"][-1].update(status="in_progress", conclusion=None, created_at="2026-12-14T11:30:00Z")
        self.gh.add(2, behind=3)
        self.gh.main = "m1"
        # PR 1 is up to date (its own head on m1): it waits for its CI and PR 2 is not synchronized meanwhile.
        original = self.gh.api

        def api(method, path, body=None, token=None):
            if path.startswith("/compare/") and path.endswith("...h1?per_page=1"):
                self.gh.calls.append((method, path, body, token))
                return {"behind_by": 0}
            return original(method, path, body, token)
        q.api = api
        self.sweep()
        self.assertEqual(self.gh.updates(), [])
        self.gh.runs["h1"][-1]["created_at"] = "2026-12-14T08:00:00Z"
        self.sweep()
        self.assertIn("no longer holding the queue", self.decisions(1)[0][1])
        self.assertEqual(self.gh.updates(), ["/pulls/2/update-branch"])

    @patch.object(q, "CI_QUEUE_WAIT_MINUTES", 10)
    def test_runner_wait_releases_reservation_without_merging_unvalidated_head(self):
        self.gh.add(1)
        self.gh.add(2, behind=1)
        self.gh.main = "m1"
        self.gh.up_to_date.add("h1")
        run = self.gh.runs["h1"][-1]
        run.update(status="queued", conclusion=None, created_at="2026-12-14T11:55:00Z")
        self.gh.jobs[run["id"]] = []
        self.sweep()
        self.assertEqual(self.gh.updates(), [])
        run["created_at"] = "2026-12-14T11:49:00Z"
        self.sweep()
        self.assertTrue(any("no longer holding the queue" in reason for _, reason in self.decisions(1)))
        self.assertEqual(self.gh.updates(), ["/pulls/2/update-branch"])
        self.assertEqual(self.gh.merges(), [])

    def runner_starved_ci(self, actor):
        self.gh.add(1)
        self.gh.up_to_date.add("h1")
        run = self.gh.runs["h1"][-1]
        run.update(status="queued", conclusion=None, created_at="2026-12-14T11:49:00Z",
                   triggering_actor={"login": actor})
        jobs, self.gh.jobs[run["id"]] = self.gh.jobs[run["id"]], []

        def finish(elapsed):
            if elapsed >= 60:
                run.update(status="completed", conclusion="success")
                self.gh.jobs[run["id"]] = jobs
        return finish

    @patch.object(q, "CI_QUEUE_WAIT_MINUTES", 2)
    def test_worker_stays_for_ci_that_completes_without_waking_the_queue(self):
        # Regression (#2036, 31 Dec 2026): the worker left 9 seconds before CI it had approved itself went green.
        self.live(self.runner_starved_ci("github-actions[bot]"))
        self.assertEqual(self.gh.merges(), [("/pulls/1/merge", "app")])

    @patch.object(q, "CI_QUEUE_WAIT_MINUTES", 2)
    def test_worker_leaves_when_ci_completion_wakes_the_queue(self):
        self.live(self.runner_starved_ci("person"))
        self.assertEqual(self.gh.merges(), [])

    @patch.object(q, "CI_QUEUE_WAIT_MINUTES", 2)
    def test_waiting_for_silent_ci_does_not_hold_later_prs(self):
        self.runner_starved_ci("github-actions[bot]")
        self.gh.add(2)
        self.sweep()
        self.assertEqual(self.gh.merges(), [("/pulls/2/merge", "app")])

    def test_legal_research_branch_behind_main_is_synchronized(self):
        # Regression (#164, #188 on 14 Dec 2026): research branches that touch legal files stayed
        # queue:stale for ever because only the Factory or a maintainer was allowed to sync them.
        self.gh.add(1, branch="research/p1-004-quality-audit", behind=1,
                    files=("docs/legal-knowledge/propositions/lk-x.json", "docs/legal-knowledge/research-results/r.md"))
        self.gh.add(2, behind=1)
        self.gh.main = "m1"
        self.sweep()
        self.assertEqual(self.gh.updates(), ["/pulls/1/update-branch"])
        self.assertEqual(self.decisions(1)[0][0], "queue:stale")
        self.assertIn("Synchronizing with main", self.decisions(1)[0][1])
        self.assertFalse(any("/pulls/1/files" in call[1] for call in self.gh.calls))
        self.assertEqual(self.gh.merges(), [])

    def test_recent_stale_head_ci_is_not_cancelled_by_update(self):
        self.gh.add(1, behind=1)
        self.gh.main = "m1"
        run = self.pending(1)
        self.sweep()
        self.assertEqual(self.gh.updates(), [])
        self.assertTrue(any("defer synchronization" in reason for _, reason in self.decisions(1)))
        run["created_at"] = (NOW - datetime.timedelta(seconds=q.SYNC_CI_GRACE_SECONDS)).isoformat()
        self.sweep()
        self.assertEqual(self.gh.updates(), ["/pulls/1/update-branch"])

    def test_open_conversation_defers_synchronization_until_resolved(self):
        # #1323 (23 Dec 2026): every merge to main synchronized it and ran its full CI again, for four
        # hours, while an open review conversation kept it from merging.
        self.gh.add(1, behind=1)
        self.gh.add(2, behind=1)
        self.gh.main = "m1"
        self.gh.threads[1] = 1
        self.sweep()
        self.assertEqual(self.gh.updates(), ["/pulls/2/update-branch"])
        self.assertEqual(self.decisions(1)[0][0], "queue:blocked")
        self.assertIn("1 unresolved review conversation(s)", self.decisions(1)[0][1])
        self.gh.pulls[1]["labels"].append({"name": "queue:blocked"})
        self.gh.threads[1] = 0
        self.assertEqual(q.consider(self.gh.pulls[1], OWNER, "app", True, None, sync_blocked=set()), "busy")
        self.assertEqual(self.gh.updates(), ["/pulls/2/update-branch", "/pulls/1/update-branch"])

    def test_unknown_mergeability_is_not_a_conflict(self):
        # GitHub answers mergeable: null until it has computed it; that is not a conflict.
        self.gh.add(1, behind=1, mergeable=None, files=("docs/legal-knowledge/propositions/lk-x.json",))
        self.gh.main = "m1"
        self.sweep()
        self.assertEqual(self.gh.updates(), ["/pulls/1/update-branch"])
        self.assertNotEqual(self.decisions(1)[0][0], "queue:blocked")

    def test_known_red_blocked_pr_does_not_resync_on_main_advance(self):
        pull = self.gh.add(1, labels=(q.READY, "queue:blocked"), ci="failure", behind=1)
        self.fail_with(1, [job(7, "Legal knowledge index", "failure", ["Factory fixtures"])])
        self.gh.add(2)
        self.gh.main = "m1"
        self.gh.up_to_date.add("h2")
        self.sweep()
        self.assertEqual(self.gh.merges(), [("/pulls/2/merge", "app")])
        self.assertEqual(self.gh.updates(), [])
        # Main has advanced. The same known-red source must not start another CI cycle.
        self.assertEqual(q.consider(pull, OWNER, "app", True, None, sync_blocked=set()), "skip")
        self.assertEqual(self.gh.updates(), [])
        # A successful re-run on the same head is sufficient to retry normally.
        self.gh.runs["h1"][-1].update(conclusion="success")
        self.assertEqual(q.consider(pull, OWNER, "app", True, None, sync_blocked=set()), "busy")
        self.assertEqual(self.gh.updates(), ["/pulls/1/update-branch"])

    def audit_red(self, pull, *extra):
        """Block a PR on the dependency audit; main's lockfile was L0 at its merge base m0."""
        head = pull["head"]["sha"]
        self.gh.jobs[self.gh.runs[head][-1]["id"]] = [job(7, q.AUDIT_JOB, "failure", [q.AUDIT_STEP])]
        self.gh.annotations[7] = [{"title": "", "annotation_level": "failure", "message": message} for message in (
            "Process completed with exit code 1.",
            *(f"{name} failed (exit 1); expand its log group above" for name in (q.AUDIT_CHECK, *extra)))]
        self.gh.merge_bases[head] = "m0"
        self.gh.lockfiles.update(m0="L0")

    def test_audit_only_failure_resyncs_once_main_changes_the_lockfile(self):
        pull = self.gh.add(1, labels=(q.READY, "queue:blocked"), ci="failure", behind=1)
        self.audit_red(pull)
        # Main advanced without touching the lockfile: nothing can have changed for the audit.
        self.gh.main = "m1"
        self.gh.lockfiles["m1"] = "L0"
        self.assertEqual(q.consider(pull, OWNER, "app", True, None, sync_blocked=set()), "skip")
        self.assertEqual(self.gh.updates(), [])
        self.gh.main = "m2"
        self.gh.lockfiles["m2"] = "L1"
        self.assertEqual(q.consider(pull, OWNER, "app", True, None, sync_blocked=set()), "busy")
        self.assertEqual(self.gh.updates(), ["/pulls/1/update-branch"])
        self.assertEqual(self.gh.merges(), [])
        # Still red after that synchronization: main may advance, but only a new lockfile allows another retry.
        self.gh.merge_bases["h1"] = "m2"
        self.gh.main = "m3"
        self.gh.lockfiles["m3"] = "L1"
        self.assertEqual(q.consider(pull, OWNER, "app", True, None, sync_blocked=set()), "skip")
        self.assertEqual(len(self.gh.updates()), 1)

    def test_audit_retry_fails_closed(self):
        pull = self.gh.add(1, labels=(q.READY, "queue:blocked"), ci="failure", behind=1)
        self.audit_red(pull, "Format")
        self.gh.main = "m2"
        self.gh.lockfiles["m2"] = "L1"
        self.assertEqual(q.consider(pull, OWNER, "app", True, None, sync_blocked=set()), "skip")
        # An unknown merge base or lockfile is not evidence of a repair.
        self.audit_red(pull)
        self.gh.lockfiles.pop("m0")
        self.assertEqual(q.consider(pull, OWNER, "app", True, None, sync_blocked=set()), "skip")
        self.gh.lockfiles["m0"] = "L0"
        self.gh.merge_bases.clear()
        self.assertEqual(q.consider(pull, OWNER, "app", True, None, sync_blocked=set()), "skip")
        self.assertEqual(self.gh.updates(), [])

    def test_audit_retry_of_a_publication_uses_the_factory(self):
        pull, _ = self.publication(1)
        pull["labels"].append({"name": "queue:blocked"})
        self.gh.runs["h1"][-1].update(conclusion="failure")
        self.audit_red(pull)
        self.gh.main = "m1"
        self.gh.lockfiles["m1"] = "L1"
        self.assertEqual(q.consider(pull, OWNER, "app", True, None, sync_blocked=set()), "busy")
        self.assertEqual(self.gh.updates(), [])
        self.assertEqual(self.gh.dispatches(q.FACTORY_WORKFLOW), ["main"])

    def test_pending_batch_sync_does_not_reserve_or_duplicate_ordinary_sync(self):
        pull, publication = self.publication(1)
        self.gh.main = "m1"
        rid = q.sync_request_id("batch:" + publication, "h1", "m1")
        path = f"factory-requests/{rid}.json"
        self.gh.contents[path] = q.base64.b64encode(json.dumps(
            q.sync_request(publication, rid, "m1", "2026-12-14T12:00:00Z")).encode()).decode()
        self.assertEqual(q.consider(pull, OWNER, "app", True, None), "retry")
        self.assertEqual(self.gh.dispatches(q.FACTORY_WORKFLOW), [])
        self.gh.add(2)
        self.gh.up_to_date.add("h2")
        self.sweep()
        self.assertEqual(self.gh.merges(), [("/pulls/2/merge", "app")])

    def test_reconciliation_phase_timing_includes_wait_separately(self):
        with patch.object(q, "RECONCILE_PHASES", {}), patch.object(q, "monotonic", side_effect=[10, 13]):
            self.assertEqual(q.phase_call("poll_wait", lambda: "done"), "done")
            self.assertEqual(q.RECONCILE_PHASES["poll_wait"], {"calls": 1, "seconds": 3.0, "maxSeconds": 3.0})

    def test_conflicting_branch_is_blocked_and_does_not_hold_the_queue(self):
        self.gh.add(1, behind=1, mergeable=False, files=("docs/legal-knowledge/propositions/lk-x.json",))
        self.gh.add(2, behind=1)
        self.gh.main = "m1"
        self.sweep()
        self.assertEqual(self.decisions(1)[0][0], "queue:blocked")
        self.assertIn("conflict", self.decisions(1)[0][1].lower())
        self.assertEqual(self.gh.updates(), ["/pulls/2/update-branch"])

    def test_generated_navigation_repair_waits_for_fresh_ci_without_generic_update(self):
        self.gh.add(1, behind=1, mergeable=False)
        self.gh.main = "m1"
        with patch.object(q, "navigation_repair", return_value="new-head") as repair:
            self.sweep()
        repair.assert_called_once()
        self.assertEqual(self.gh.merges(), [])
        self.assertEqual(self.gh.updates(), [])
        self.assertEqual(self.decisions(1)[0][0], "queue:waiting")
        self.assertIn("fresh CI required", self.decisions(1)[0][1])

    def test_refused_updates_are_classified(self):
        self.gh.add(1, behind=1)
        self.gh.main = "m1"
        self.gh.refuse_update = (422, b'{"message":"refusing to allow a GitHub App to create or update workflow"}')
        self.sweep()
        self.assertEqual(self.decisions(1)[0][0], "queue:blocked")
        self.assertIn("workflow", self.decisions(1)[0][1])
        self.gh.refuse_update = (422, b'{"message":"expected head sha didn\'t match current head ref"}')
        self.sweep()
        self.assertNotEqual(self.decisions(1)[0][0], "queue:blocked")
        self.gh.refuse_update = (422, b'{"message":"merge conflict between base and head"}')
        self.sweep()
        self.assertEqual(self.decisions(1)[0][0], "queue:blocked")

    def test_permission_denied_update_does_not_reserve_queue(self):
        first = self.gh.add(1, behind=1)
        self.gh.add(2, behind=1)
        self.gh.main = "m1"

        def api(method, path, body=None, token=None):
            if method == "PUT" and path == "/pulls/1/update-branch":
                self.gh.calls.append((method, path, body, token))
                raise q.urllib.error.HTTPError(
                    path, 403, "forbidden", {}, io.BytesIO(b'{"message":"Resource not accessible by integration"}'))
            return self.gh.api(method, path, body, token)

        blocked = set()
        progress = {}
        with patch.object(q, "api", side_effect=api):
            self.assertEqual(q.sweep(OWNER, "app", True, progress=progress, sync_blocked=blocked), 0)
            self.assertEqual(progress["busy"], 2)
            self.assertEqual(blocked, {(1, "h1", "m1")})
            first["labels"].append({"name": "queue:blocked"})
            self.assertEqual(q.consider(first, OWNER, "app", True, None, sync_blocked=blocked), "skip")
        self.assertEqual(self.gh.updates(), ["/pulls/1/update-branch", "/pulls/2/update-branch"])
        self.assertTrue(any(state == "queue:blocked" and "permission denied" in reason
                            for state, reason in self.decisions(1)))
        self.assertEqual(self.gh.merges(), [])

    def test_branch_update_rate_limit_is_not_a_permission_blocker(self):
        pull = self.gh.add(1, behind=1)
        for status, headers in ((403, {"Retry-After": "60"}), (429, {})):
            error = q.urllib.error.HTTPError(
                "/pulls/1/update-branch", status, "rate limited", headers, io.BytesIO(b"rate limit"))
            self.assertEqual(q.update_refused(pull, error, True), "retry")
            self.assertEqual(self.decisions(1)[-1][0], "queue:waiting")
        self.assertEqual(self.gh.merges(), [])

    def test_incomplete_factory_manifest_cannot_use_generic_branch_update(self):
        pull, _ = self.publication(1)
        self.gh.main = "m1"
        pull["changed_files"] += 1
        self.assertEqual(q.consider(pull, OWNER, "app", True, None), "retry")
        self.assertEqual(self.gh.updates(), [])
        self.assertEqual(self.gh.dispatches(q.FACTORY_WORKFLOW), [])
        self.assertIn("Incomplete Factory publication manifest", self.decisions(1)[-1][1])

    def test_deterministic_sync_refusal_is_retried_only_on_changed_snapshot_or_label(self):
        pull = self.gh.add(1, behind=1)
        self.gh.main = "m1"
        self.gh.refuse_update = (403, b'{"message":"refusing to update workflow"}')
        blocked = set()
        self.assertEqual(q.consider(pull, OWNER, "app", True, None, sync_blocked=blocked), "skip")
        self.assertEqual(blocked, {(1, "h1", "m1")})
        pull["labels"].append({"name": "queue:blocked"})
        self.assertEqual(q.consider(pull, OWNER, "app", True, None, sync_blocked=blocked), "skip")
        self.assertEqual(len(self.gh.updates()), 1)
        self.gh.main = "m2"
        self.assertEqual(q.consider(pull, OWNER, "app", True, None, sync_blocked=blocked), "skip")
        self.assertEqual(len(self.gh.updates()), 2)
        pull["labels"] = [{"name": q.READY}]
        self.assertEqual(q.consider(pull, OWNER, "app", True, None, sync_blocked=blocked), "skip")
        self.assertEqual(len(self.gh.updates()), 3)
        pull["head"]["sha"] = "new-head"
        pull["labels"].append({"name": "queue:blocked"})
        self.assertEqual(q.consider(pull, OWNER, "app", True, None, sync_blocked=blocked), "skip")
        self.assertEqual(len(self.gh.updates()), 4)

    def test_sync_permission_refusal_survives_worker_restart(self):
        pull = self.gh.add(1, behind=1)
        self.gh.main = "m1"
        self.gh.refuse_update = (403, b'{"message":"Resource not accessible by integration"}')
        self.assertEqual(q.consider(pull, OWNER, "app", True, None, sync_blocked=set()), "skip")
        pull["labels"].append({"name": "queue:blocked"})
        self.assertTrue(q.durable_sync_refusal_exists(pull, "m1"))
        self.assertEqual(q.consider(pull, OWNER, "app", True, None, sync_blocked=set()), "skip")
        self.assertEqual(len(self.gh.updates()), 1)
        self.gh.main = "m2"
        self.assertEqual(q.consider(pull, OWNER, "app", True, None, sync_blocked=set()), "skip")
        self.assertEqual(len(self.gh.updates()), 2)
        pull["labels"] = [{"name": q.READY}]
        self.assertEqual(q.consider(pull, OWNER, "app", True, None, sync_blocked=set()), "skip")
        self.assertEqual(len(self.gh.updates()), 3)
        self.assertEqual(len(self.gh.comments[1]), 2)
        self.assertEqual(self.gh.merges(), [])

    def test_recover_blocked_candidate_requires_current_green_and_review_gates(self):
        pull = self.gh.add(1, labels=(q.READY, "queue:blocked"))
        self.gh.threads[1] = 1
        self.assertFalse(q.recover_blocked_candidate(pull, OWNER, self.gh.main))
        self.gh.threads[1] = 0
        self.gh.required_checks["h1"] = []
        self.assertFalse(q.recover_blocked_candidate(pull, OWNER, self.gh.main))
        del self.gh.required_checks["h1"]
        self.gh.main = "m1"
        self.gh.up_to_date.add("h1")
        q.record_durable_refusal(pull, self.gh.main, self.gh.runs["h1"][-1])
        self.assertFalse(q.recover_blocked_candidate(pull, OWNER, self.gh.main))
        self.assertEqual(self.gh.deleted_labels(), [])
        self.gh.comments.clear()
        self.assertTrue(q.recover_blocked_candidate(pull, OWNER, self.gh.main))
        self.assertEqual(len(self.gh.deleted_labels()), 1)
        self.assertEqual(self.gh.merges(), [])

    def test_blocked_candidate_behind_main_returns_only_after_its_ci_passed(self):
        pull = self.gh.add(1, labels=(q.READY, "queue:blocked"), ci="failure")
        self.gh.main = "m1"
        recover = lambda: q.recover_blocked_candidate(pull, OWNER, self.gh.main)  # noqa: E731
        self.assertFalse(recover())
        self.gh.runs["h1"][-1]["conclusion"] = "success"  # the failed job was re-run
        self.gh.required_checks["h1"] = []
        self.assertFalse(recover())
        del self.gh.required_checks["h1"]
        self.gh.threads[1] = 1
        self.assertFalse(recover())
        self.gh.threads[1] = 0
        q.record_sync_refusal(pull, self.gh.main)
        self.assertFalse(recover())
        self.gh.comments.clear()
        self.assertEqual(self.gh.deleted_labels(), [])
        self.assertTrue(recover())
        self.assertEqual(len(self.gh.deleted_labels()), 1)
        self.assertEqual(self.gh.merges(), [])

    def test_erroring_pr_does_not_hold_the_queue(self):
        self.gh.add(1)
        self.gh.add(2, behind=1)
        self.gh.main = "m1"
        self.gh.fail_compare.add("h1")
        self.assertEqual(self.sweep(), 1)
        self.assertEqual(self.decisions(1)[0][0], "error")
        self.assertEqual(self.gh.updates(), ["/pulls/2/update-branch"])

    def test_second_factory_sync_with_existing_request_branch(self):
        # Regression: the request time was only set when the request branch was created, so a second filing failed.
        self.gh.refs.add("heads/" + q.FACTORY_BRANCH)
        _, rid = self.publication(1)
        self.gh.main = "m1"
        self.assertEqual(self.sweep(), 0)
        path = f"factory-requests/{q.sync_request_id(rid, 'h1', 'm1')}.json"
        filed = json.loads(q.base64.b64decode(self.gh.contents[path]))
        self.assertEqual(filed["createdAt"], "2026-12-14T12:00:00Z")

    def test_factory_redispatch_and_give_up_are_bounded(self):
        _, rid = self.publication(1)
        self.gh.add(2, behind=1)
        self.gh.main = "m1"
        self.sweep()
        self.assertEqual(self.gh.dispatches(q.FACTORY_WORKFLOW), ["main"])
        self.assertEqual(self.gh.updates(), [])  # the publication at the head of the queue holds syncs
        # 20 minutes later, a Factory run started 5 minutes ago: no re-dispatch yet.
        q.now = lambda: NOW + datetime.timedelta(minutes=20)
        recent = {"created_at": "2026-12-14T12:15:00Z", "event": "workflow_dispatch",
                  "head_branch": "main", "status": "completed"}
        self.gh.factory_runs = [recent]
        self.sweep()
        self.assertEqual(len(self.gh.dispatches(q.FACTORY_WORKFLOW)), 1)
        # An older pending explicit wake must still suppress another dispatch.
        recent.update(created_at="2026-12-14T11:00:00Z", status="pending")
        self.sweep()
        self.assertEqual(len(self.gh.dispatches(q.FACTORY_WORKFLOW)), 1)
        recent["status"] = "completed"
        # Continuous unrelated agent activity must not suppress a lost wake.
        self.gh.factory_runs.insert(0, {"created_at": "2026-12-14T12:19:00Z",
                                       "event": "push", "head_branch": "legal-factory/requests/agent",
                                       "status": "in_progress"})
        self.sweep()
        self.assertEqual(len(self.gh.dispatches(q.FACTORY_WORKFLOW)), 2)
        # Never answered: blocked after the limit, and the next PR is synchronized.
        q.now = lambda: NOW + datetime.timedelta(minutes=q.FACTORY_GIVE_UP_MINUTES + 1)
        self.sweep()
        self.assertEqual(self.decisions(1)[0][0], "queue:blocked")
        self.assertIn("unanswered", self.decisions(1)[0][1])
        self.assertEqual(self.gh.updates(), ["/pulls/2/update-branch"])

    def test_job_summary_explains_every_decision(self):
        self.gh.add(1, ci="failure")
        self.fail_with(1, [job(7, "Angular unit tests", "failure", ["Angular unit tests"])])
        self.gh.add(2)
        with tempfile.NamedTemporaryFile("r", suffix=".md") as file:
            os.environ["GITHUB_STEP_SUMMARY"] = file.name
            try:
                self.sweep()
            finally:
                os.environ.pop("GITHUB_STEP_SUMMARY")
            text = file.read()
        self.assertIn("| #1 | `queue:blocked` | CI failed in https://github.example.invalid/runs/", text)
        self.assertIn("| #2 | `merge` |", text)

    def test_in_flight_pr_goes_first_and_reserves_the_merge(self):
        # Root cause of 14 Dec 2026: an older PR labelled after a younger one was synchronized past the PR in flight,
        # and an up-to-date PR could merge while the head's CI or Factory sync was pending, invalidating that work.
        self.gh.add(1, behind=2)                      # older, behind main
        self.gh.add(2, ci="success")                  # younger, synchronized, CI running
        self.gh.runs["h2"][-1].update(status="in_progress", conclusion=None, created_at="2026-12-14T11:50:00Z")
        self.gh.add(3)                                # up to date and green
        self.gh.main = "m1"
        self.gh.up_to_date |= {"h2", "h3"}
        self.sweep()
        self.assertEqual(self.gh.updates(), [])
        self.assertEqual(self.gh.merges(), [])
        self.assertEqual(self.decisions(1)[0][0], "queue:stale")
        self.assertIn("waits for #2", self.decisions(3)[0][1])
        # The head's CI passes: it merges, and only then does the queue move on.
        self.gh.runs["h2"][-1].update(status="completed", conclusion="success")
        self.sweep()
        self.assertEqual([m[0] for m in self.gh.merges()], ["/pulls/2/merge"])

    def test_live_sweep_reads_only_visited_candidate_details(self):
        for number in range(1, 21):
            self.gh.add(number)
        self.pending(1)
        progress = {}
        self.gh.calls.clear()
        q.sweep(OWNER, "app", True, progress)
        reads = [c[1] for c in self.gh.calls if c[0] == "GET" and
                 q.re.fullmatch(r"/pulls/\d+", c[1])]
        self.assertEqual(reads, ["/pulls/1"])
        self.assertEqual(progress["busy"], 1)
        self.assertEqual(len(progress["ordered"]), 20)
        self.assertEqual(self.gh.merges(), [])

    def test_live_sweep_reranks_changed_head_before_any_action(self):
        self.gh.add(1)
        self.gh.add(2)
        original = self.gh.api
        def read(method, path, body=None, token=None):
            value = original(method, path, body, token)
            if method == "GET" and path == "/pulls/1":
                return dict(value, head=dict(value["head"], sha="new-head"))
            return value
        progress = {}
        with patch.object(q, "api", side_effect=read):
            q.sweep(OWNER, "app", True, progress)
        self.assertTrue(progress["retry"])
        self.assertIsNone(progress["busy"])
        self.assertEqual(self.gh.merges(), [])
        self.assertEqual(self.gh.updates(), [])

    def test_priority_lane_precedes_current_ordinary_backlog(self):
        ordinary = self.gh.add(1)
        urgent = self.gh.add(2, labels=(q.READY, q.PRIORITY), behind=1)
        self.gh.add(3)
        self.gh.main = "m1"
        self.gh.up_to_date.update({"h1", "h3"})
        pulls = q.candidates(list(self.gh.pulls.values()))
        self.assertEqual([p["number"] for p in q.in_flight_first(pulls)], [2, 1, 3])
        self.assertTrue(any("Queue priority diagnostic v1:" in n for n in self.notices))
        progress = {}
        q.sweep(OWNER, "app", True, progress)
        self.assertEqual(progress["busy"], 2)
        self.assertEqual(self.gh.updates(), ["/pulls/2/update-branch"])
        self.assertEqual(self.gh.merges(), [])

    def test_priority_lane_preserves_aged_ordinary_and_in_lane_investment(self):
        old = self.gh.add(1, behind=1)
        first = self.gh.add(2, labels=(q.READY, q.PRIORITY), behind=1)
        current = self.gh.add(3, labels=(q.READY, q.PRIORITY))
        self.gh.add(4)
        old["created_at"] = (q.parse_time(first["created_at"]) - q.PRIORITY_ADVANCE
                             - datetime.timedelta(seconds=1)).isoformat()
        self.gh.main = "m1"
        self.gh.up_to_date.update({"h3", "h4"})
        pulls = q.candidates(list(self.gh.pulls.values()))
        self.assertEqual([p["number"] for p in q.in_flight_first(pulls)], [1, 3, 2, 4])

    def test_priority_lane_does_not_promote_known_red_blocker(self):
        self.gh.add(1, labels=(q.READY, q.PRIORITY, "queue:blocked"), ci="failure")
        self.gh.add(2)
        pulls = q.candidates(list(self.gh.pulls.values()))
        self.assertEqual([p["number"] for p in q.in_flight_first(pulls)], [2, 1])

    def test_inventory_ranks_pending_publication_without_individual_reads(self):
        for number in range(1, 5):
            self.publication(number)
        self.gh.main = "m1"
        pulls = list(self.gh.pulls.values())
        rids = [q.sync_request_id(q.publication_id(p["head"]["ref"]),
                                  p["head"]["sha"], self.gh.main) for p in pulls]
        with patch.object(q, "factory_file_inventory", side_effect=[
                frozenset((rids[1], rids[2])), frozenset((rids[1],))]) as inventory, \
                patch.object(q, "pending_sync") as individual:
            ranked = q.in_flight_first(pulls)
            self.assertEqual([p["number"] for p in ranked], [3, 1, 2, 4])
            self.assertEqual(inventory.call_count, 2)
            individual.assert_not_called()
        with patch.object(q, "factory_file_inventory", side_effect=ValueError("truncated")), \
                patch.object(q, "pending_sync", side_effect=[False, False, True, False]) as individual:
            self.assertEqual([p["number"] for p in q.in_flight_first(pulls)], [3, 1, 2, 4])
            self.assertEqual(individual.call_count, 4)

    def test_factory_inventory_requires_complete_pinned_regular_tree(self):
        a, b, c, d = (ch * 40 for ch in "abcd")
        rid = "fr-01234567-0123-4123-8123-0123456789ab"
        routes = {
            f"/git/ref/heads/{q.FACTORY_BRANCH}": {"object": {"type": "commit", "sha": a}},
            f"/git/commits/{a}": {"sha": a, "tree": {"sha": b}},
            f"/git/trees/{b}": {"sha": b, "truncated": False, "tree": [
                {"path": "factory-requests", "type": "tree", "mode": "040000", "sha": c}]},
            f"/git/trees/{c}": {"sha": c, "truncated": False, "tree": [
                {"path": rid + ".json", "type": "blob", "mode": "100644", "sha": d}]},
        }
        q.reset_immutable_cache()
        self.addCleanup(q.reset_immutable_cache)
        with patch.object(q, "api", side_effect=lambda method, path: routes[path]) as read:
            self.assertEqual(q.factory_file_inventory(q.FACTORY_BRANCH, "factory-requests"), {rid})
            self.assertEqual(read.call_count, 4)
            self.assertEqual(q.factory_file_inventory(q.FACTORY_BRANCH, "factory-requests"), {rid})
            self.assertEqual(read.call_count, 5)  # moving ref still checked
            self.assertEqual(q.RANKING_CACHE_STATS["inventoryHits"], 1)
            new = "e" * 40
            routes[f"/git/ref/heads/{q.FACTORY_BRANCH}"]["object"]["sha"] = new
            routes[f"/git/commits/{new}"] = {"sha": new, "tree": {"sha": b}}
            routes[f"/git/trees/{c}"]["truncated"] = True
            with self.assertRaises(ValueError):
                q.factory_file_inventory(q.FACTORY_BRANCH, "factory-requests")
            routes[f"/git/trees/{c}"]["truncated"] = False
            routes[f"/git/trees/{c}"]["tree"][0]["mode"] = "120000"
            with self.assertRaises(ValueError):
                q.factory_file_inventory(q.FACTORY_BRANCH, "factory-requests")
            routes[f"/git/trees/{c}"]["tree"] = []
            self.assertEqual(q.factory_file_inventory(q.FACTORY_BRANCH, "factory-requests"), set())
            self.assertEqual(q.factory_file_inventory(q.FACTORY_BRANCH, "factory-requests"), set())
            self.assertEqual(q.RANKING_CACHE_STATS["inventoryHits"], 2)

    def test_pending_factory_sync_reserves_the_merge(self):
        self.publication(1)
        self.gh.main = "m1"
        self.sweep()  # files publish.sync for #1 onto m1
        self.assertEqual(self.gh.dispatches(q.FACTORY_WORKFLOW), ["main"])
        # A PR that is up to date and green arrives while the sync is pending: the publication, still behind main,
        # keeps its place, and the newcomer does not merge past it and invalidate the sync's checks.
        self.gh.add(2)
        self.gh.up_to_date.add("h2")
        self.sweep()
        self.assertEqual(self.gh.merges(), [])
        self.assertEqual(self.decisions(1)[0][0], "queue:stale")
        self.assertIn("waits for #1", self.decisions(2)[0][1])

    def test_obsolete_labels_are_removed(self):
        self.gh.add(1, labels=("queue:stale",))                     # left the queue
        self.gh.add(2, labels=(q.READY, "queue:blocked"), ci="failure")  # still queued: keeps its state
        self.gh.closed = [{"number": 9, "labels": [{"name": q.READY}, {"name": "queue:waiting"}]}]
        self.sweep()
        deleted = self.gh.deleted_labels()
        self.assertIn("/issues/1/labels/queue%3Astale", deleted)
        self.assertIn("/issues/9/labels/queue%3Aready", deleted)
        self.assertIn("/issues/9/labels/queue%3Awaiting", deleted)
        self.assertFalse([d for d in deleted if d.startswith("/issues/2/")])
        # A dry run reports and removes nothing.
        self.gh.calls.clear()
        os.environ["QUEUE_ENABLED"] = ""
        self.sweep()
        self.assertEqual(self.gh.deleted_labels(), [])
        self.assertTrue(any("obsolete queue labels" in n for n in self.notices))

    def test_closed_label_cleanup_has_bounded_cadence_but_open_cleanup_is_immediate(self):
        self.gh.add(1)
        self.pending(1)
        self.gh.add(2, labels=("queue:stale",))
        cleanup = {}
        def closed_reads():
            return sum(c[0] == "GET" and c[1].startswith("/issues?state=closed")
                       for c in self.gh.calls)
        with patch.object(q, "monotonic", return_value=100.0) as clock:
            q.sweep(OWNER, "app", True, {}, cleanup_state=cleanup)
            count = closed_reads()
            self.assertEqual(count, len(q.QUEUE_LABELS))
            self.gh.calls.clear()
            q.sweep(OWNER, "app", True, {}, cleanup_state=cleanup)
            self.assertEqual(closed_reads(), 0)
            self.assertIn("/issues/2/labels/queue%3Astale", self.gh.deleted_labels())
            clock.return_value += q.CLOSED_LABEL_SCAN_SECONDS
            q.sweep(OWNER, "app", True, {}, cleanup_state=cleanup)
            self.assertEqual(closed_reads(), count)

    def test_merged_pr_loses_every_queue_label(self):
        self.gh.add(1, labels=(q.READY, q.PRIORITY, "queue:waiting"))
        self.sweep()
        self.assertEqual(sorted(self.gh.deleted_labels()), [
            "/issues/1/labels/queue%3Apriority", "/issues/1/labels/queue%3Aready", "/issues/1/labels/queue%3Awaiting"])

    def test_unknown_mergeability_of_an_up_to_date_pr_wakes_the_queue_without_holding_it(self):
        with tempfile.NamedTemporaryFile("r+") as output:
            os.environ["GITHUB_OUTPUT"] = output.name
            try:
                self.gh.add(1, mergeable=None)
                self.gh.add(2)
                self.sweep()
                self.assertIn("followup=true", output.read())
            finally:
                os.environ.pop("GITHUB_OUTPUT")
        self.assertEqual([m[0] for m in self.gh.merges()], ["/pulls/2/merge"])

    def test_conflicting_publication_is_not_synchronized_again_until_the_conflict_can_change(self):
        record, index = "docs/legal-knowledge/propositions/lk-x.json", "docs/legal-knowledge/propositions/README.md"
        text = lambda value: q.base64.b64encode(value.encode()).decode()  # noqa: E731
        pull, publication = self.publication(1)
        self.gh.contents.update({record: text("main's correction"), index: text("index 1")})
        def filed():
            return [c[1] for c in self.gh.calls if c[0] == "PUT" and c[1].startswith("/contents/factory-requests/")]
        def refuse(main, conflicts):
            rid = q.sync_request_id(publication, pull["head"]["sha"], main)
            self.gh.contents[f"responses/{rid}.json"] = text(json.dumps(
                {"status": "CONFLICT", "errors": [{"code": "MERGE_CONFLICT"}], "result": {"conflicts": conflicts}}))
        self.gh.main = "m1"
        self.sweep()
        refuse("m1", [index, record])
        self.sweep()
        self.sweep()
        self.assertEqual(len([c for c in self.gh.comments[1] if q.SYNC_CONFLICT_MARKER in c["body"]]), 1)
        # Main advanced and regenerated the index, but the record still conflicts: no new Factory request.
        self.gh.main = "m2"
        self.gh.contents[index] = text("index 2")
        self.sweep()
        self.assertEqual(len(filed()), 1)
        self.assertEqual(self.decisions(1)[-1][0], "queue:blocked")
        self.assertIn(record, self.decisions(1)[-1][1])
        # Main changed the record, or the publication has a new head: the Factory is asked again.
        self.gh.contents[record] = text("main's second correction")
        self.sweep()
        self.assertEqual(len(filed()), 2)
        self.gh.contents[record] = text("main's correction")
        self.gh.main = "m3"
        pull["head"]["sha"] = "h1b"
        self.gh.runs["h1b"] = [dict(run, head_sha="h1b") for run in self.gh.runs["h1"]]
        self.sweep()
        self.assertEqual(len(filed()), 3)

    def test_conflict_only_in_generated_navigation_is_not_remembered(self):
        pull, _ = self.publication(1)
        q.record_sync_conflict(pull, "m1", {"status": "CONFLICT", "result": {"conflicts": [
            "docs/legal-knowledge/propositions/README.md", "docs/legal-knowledge/review/navigation/P2.md"]}})
        q.record_sync_conflict(pull, "m1", {"status": "CONFLICT", "errors": [{"code": "STALE"}]})
        self.assertIsNone(q.recorded_sync_conflict(pull))

    def test_factory_outcomes(self):
        self.assertEqual(q.factory_outcome({"status": "OK", "result": {"merged": True}})[0], "queue:waiting")
        self.assertEqual(q.factory_outcome({"status": "OK", "result": {"merged": False}})[0], "queue:blocked")
        self.assertIn("MERGE_CONFLICT", q.factory_outcome(
            {"status": "CONFLICT", "errors": [{"code": "MERGE_CONFLICT"}]})[1])
        self.assertIsNone(q.publication_id("legal-factory/publish/not-an-id"))


    def live(self, on_poll, budget=180):
        # Use a virtual clock: no actual sleeping, network or workflow writes.
        elapsed = 0
        saved = q.monotonic, q.sleep, q.now
        def tick(seconds):
            nonlocal elapsed
            self.assertGreater(seconds, 0)
            self.assertLessEqual(seconds, max(q.POLL_SECONDS, q.PRIORITY_POLL_SECONDS))
            elapsed += seconds
            on_poll(elapsed)
        q.monotonic = lambda: elapsed
        q.sleep = tick
        q.now = lambda: NOW + datetime.timedelta(seconds=elapsed)
        try:
            return q.reconcile(OWNER, "app", budget)
        finally:
            q.monotonic, q.sleep, q.now = saved

    def pending(self, number, created="2026-12-14T11:59:00Z"):
        run = self.gh.runs[f"h{number}"][-1]
        run.update(status="in_progress", conclusion=None, created_at=created)
        return run

    def simulate_update(self):
        original = self.gh.api
        def api(method, path, body=None, token=None):
            result = original(method, path, body, token)
            if path.endswith("/update-branch"):
                number = int(path.split("/")[2])
                pull = self.gh.pulls[number]
                self.assertEqual(body["expected_head_sha"], pull["head"]["sha"])
                new_head = pull["head"]["sha"] + "-updated"
                pull["head"]["sha"] = new_head
                self.gh.up_to_date.add(new_head)
                self.gh.add_run(new_head, pull["head"]["ref"], "workflow_dispatch",
                                "in_progress", None, "2026-12-14T12:00:00Z")
            return result
        q.api = api

    @patch.object(q, "CI_QUEUE_WAIT_MINUTES", 2)
    def test_two_minute_runner_reservation_yields_without_cancelling_ci(self):
        pull = self.gh.add(1, labels=(q.READY, q.PRIORITY))
        run = self.pending(1, (NOW - datetime.timedelta(seconds=121)).isoformat())
        run["status"] = "queued"
        self.gh.jobs[run["id"]] = []
        self.assertEqual(q.consider(pull, OWNER, "app", True, None), "skip")
        self.assertEqual(run["status"], "queued")
        self.assertEqual(self.gh.merges(), [])
        self.assertFalse(any(c[0] == "POST" and c[1].endswith("/cancel") for c in self.gh.calls))
        run["status"] = "in_progress"
        self.assertEqual(q.consider(pull, OWNER, "app", True, None), "busy")

    @patch.object(q, "CI_QUEUE_WAIT_MINUTES", 2)
    def test_ordinary_queued_aggregate_preserves_completed_job_progress(self):
        pull = self.gh.add(1, labels=(q.READY, q.PRIORITY))
        run = self.pending(1, (NOW - datetime.timedelta(seconds=165)).isoformat())
        run.update(status="queued", run_attempt=2)
        self.gh.jobs[run["id"]] = [
            {"status": "completed", "conclusion": "success",
             "run_id": run["id"], "run_attempt": 2, "head_sha": run["head_sha"],
             "started_at": (NOW - datetime.timedelta(seconds=70)).isoformat(),
             "completed_at": (NOW - datetime.timedelta(seconds=1)).isoformat()},
            {"status": "queued", "created_at": (NOW - datetime.timedelta(seconds=1)).isoformat()}]
        self.assertEqual(q.consider(pull, OWNER, "app", True, None), "busy")
        self.assertEqual(self.gh.merges(), [])
        self.assertTrue(any(f"/actions/runs/{run['id']}/attempts/2/jobs" in c[1] for c in self.gh.calls))

    def test_priority_polling_and_frozen_preparation_cap(self):
        self.assertEqual(q.polling_seconds(False), 15)
        self.assertEqual(q.polling_seconds(True), 5)
        self.assertEqual(q.bounded_preparation_deadline(100, 700, False), 700)
        self.assertEqual(q.bounded_preparation_deadline(100, 700, True), 160)
        self.assertEqual(q.bounded_preparation_deadline(100, 140, True), 140)
        self.assertEqual(q.bounded_preparation_deadline(100, 160, False), 160)

    def test_live_priority_head_polls_after_five_seconds(self):
        self.gh.add(1, labels=(q.READY, q.PRIORITY))
        run = self.pending(1)
        polls = []
        def poll(elapsed):
            polls.append(elapsed)
            run.update(status="completed", conclusion="success")
        self.assertEqual(self.live(poll), 0)
        self.assertEqual(polls, [5])
        self.assertEqual(self.gh.merges(), [("/pulls/1/merge", "app")])

    @patch.object(q, "CI_LOOKAHEAD", 0)
    def test_live_priority_arrival_yields_ordinary_without_cancelling_ci(self):
        self.gh.add(1)
        first = self.pending(1)
        def poll(elapsed):
            if elapsed == 15:
                self.gh.add(2, labels=(q.READY, q.PRIORITY))
            if elapsed >= 30:
                # The ordinary branch can be behind after the priority merge.
                self.gh.pulls[1]["labels"] = []
        self.assertEqual(self.live(poll, budget=45), 0)
        self.assertEqual(self.gh.merges(), [("/pulls/2/merge", "app")])
        self.assertEqual(first["status"], "in_progress")
        self.assertFalse(any(c[0] == "POST" and c[1].endswith("/cancel") for c in self.gh.calls))
        self.assertTrue(any("yielding reservation to newly visible priority #2" in n for n in self.notices))

    def test_priority_arrival_preserves_age_fence_and_does_not_repeat_known_priority(self):
        ordinary = self.gh.add(1)
        urgent = self.gh.add(2, labels=(q.READY, q.PRIORITY))
        listed = [ordinary, urgent]
        self.assertEqual(q.priority_arrival(ordinary, listed, {})["number"], 2)
        self.assertIsNone(q.priority_arrival(ordinary, listed, q.priority_arrival_snapshot(listed)))
        ordinary["created_at"] = (q.parse_time(urgent["created_at"]) - q.PRIORITY_ADVANCE
                                  - datetime.timedelta(seconds=1)).isoformat()
        self.assertIsNone(q.priority_arrival(ordinary, listed, {}))

    def test_live_green_merges_and_updates_next_in_same_run(self):
        self.gh.add(1)
        self.gh.add(2)
        first = self.pending(1)
        self.gh.main = "m1"
        self.gh.up_to_date.add("h1")
        self.simulate_update()
        def poll(elapsed):
            if elapsed == 15:
                self.assertEqual(self.gh.merges(), [])
                first.update(status="completed", conclusion="success")
            if elapsed == 30:
                self.assertEqual(self.gh.merges(), [("/pulls/1/merge", "app")])
                self.assertEqual(self.gh.updates(), ["/pulls/2/update-branch"])
                self.gh.runs["h2-updated"][-1].update(status="completed", conclusion="success")
        self.assertEqual(self.live(poll), 0)
        self.assertEqual(self.gh.merges(), [("/pulls/1/merge", "app"), ("/pulls/2/merge", "app")])

    @patch.object(q, "SPECULATIVE_SYNC", False)
    def test_live_poll_reads_reserved_pr_only_after_waiting(self):
        self.gh.add(1)
        first = self.pending(1)
        before_poll = []
        def poll(elapsed):
            reads = [c for c in self.gh.calls if c[0] == "GET" and c[1] == "/pulls/1"]
            before_poll.append(len(reads))
            if elapsed == 30:
                first.update(status="completed", conclusion="success")
        self.assertEqual(self.live(poll), 0)
        self.assertEqual(len(before_poll), 2)
        self.assertEqual(before_poll[1] - before_poll[0], 1)
        self.assertEqual(self.gh.merges(), [("/pulls/1/merge", "app")])

    @patch.object(q, "CI_LOOKAHEAD", 2)
    def test_lookahead_large_stale_backlog_uses_no_candidate_detail_reads(self):
        base = "a" * 40
        self.gh.main = base
        self.gh.add(1)
        pulls = [self.gh.pulls[1]]
        # Twenty immutable stale pairs already verified by ordinary ranking.
        # The optional pass must not issue twenty redundant PR detail reads.
        for number in range(2, 22):
            pull = self.gh.add(number, behind=1)
            pull["head"]["sha"] = format(number, "040x")
            pulls.append(pull)
        with patch.object(q, "ANCESTRY_CACHE", q.OrderedDict(
                (q.ranking_cache_key(base, p["head"]["sha"]), 1) for p in pulls[1:])):
            self.gh.calls.clear()
            for _ in range(3):
                q.prewarm_ci(1, pulls, set())
            self.assertEqual(self.gh.calls, [("GET", "/git/ref/heads/main", None, None)] * 3)
            self.assertTrue(any('"staleSnapshotSkips": 20' in n for n in self.notices))
            self.assertEqual(self.gh.merges(), [])
            self.assertEqual(self.gh.updates(), [])

    @patch.object(q, "CI_LOOKAHEAD", 2)
    def test_lookahead_stale_hint_is_negative_only_and_invalidated_by_head_or_base(self):
        base, head, new_head, new_base = (c * 40 for c in "abcd")
        pull = self.gh.add(2)
        pull["head"]["sha"] = head
        with patch.object(q, "ANCESTRY_CACHE", q.OrderedDict({
                q.ranking_cache_key(base, head): 1,
                q.ranking_cache_key(base, new_head): 0})):
            self.assertTrue(q.lookahead_stale_snapshot(base, pull))
            self.assertFalse(q.lookahead_stale_snapshot(new_base, pull))
            pull["head"]["sha"] = new_head
            self.assertFalse(q.lookahead_stale_snapshot(base, pull))
            # Zero is not authority: still require a live PR and comparison.
            self.gh.main = base
            self.gh.up_to_date.add(new_head)
            self.gh.calls.clear()
            with patch.object(q, "ci_approval_state", return_value=("missing", [], [])), \
                    patch.object(q, "dispatch_branch_ci", return_value=True) as dispatch:
                q.prewarm_ci(1, [pull], set())
            dispatch.assert_called_once_with(pull["head"]["ref"], new_head)
            self.assertTrue(any(c[0] == "GET" and c[1] == "/pulls/2" for c in self.gh.calls))
            self.assertTrue(any(c[0] == "GET" and c[1].startswith("/compare/") for c in self.gh.calls))

    @patch.object(q, "CI_LOOKAHEAD", 2)
    def test_lookahead_starts_bounded_current_base_ci_without_merging(self):
        self.gh.add(1)
        self.pending(1)
        for number in (2, 3, 4, 5):
            self.gh.add(number, ci="success")
        self.gh.main = "m1"
        self.gh.up_to_date.update({"h1", "h2", "h3", "h4"})
        pulls = [self.gh.pulls[n] for n in (1, 2, 3, 4, 5)]
        attempted = set()
        with patch.object(q, "ci_approval_state", return_value=("missing", [], [])), patch.object(
                q, "dispatch_branch_ci", return_value=True) as dispatch:
            q.prewarm_ci(1, pulls, attempted)
            self.assertEqual(dispatch.call_count, 2)
            self.assertEqual([call.args[1] for call in dispatch.call_args_list], ["h2", "h3"])
            q.prewarm_ci(1, pulls, attempted)
            self.assertEqual(dispatch.call_count, 2)
        self.assertEqual(self.gh.merges(), [])
        self.assertEqual(self.gh.updates(), [])

    @patch.object(q, "CI_LOOKAHEAD", 2)
    def test_lookahead_never_dispatches_stale_blocked_or_failed(self):
        self.gh.add(1)
        self.gh.add(2)
        self.gh.add(3, labels=(q.READY, "queue:blocked"))
        self.gh.add(4)
        self.gh.main = "m1"
        self.gh.up_to_date.update({"h1", "h3", "h4"})
        with patch.object(q, "ci_approval_state", return_value=("failed", [], [])), patch.object(
                q, "dispatch_branch_ci") as dispatch:
            q.prewarm_ci(1, list(self.gh.pulls.values()), set())
            dispatch.assert_not_called()
        self.assertEqual(self.gh.merges(), [])
        self.assertEqual(self.gh.updates(), [])

    def test_reserved_green_head_can_join_batch_without_single_merge(self):
        pull = self.gh.add(1)
        callback = Mock(return_value="busy")
        self.assertEqual(q.consider(pull, OWNER, "app", True, None, try_batch=callback), "batch")
        callback.assert_called_once_with(1, "h1", self.gh.main)
        self.assertEqual(self.gh.merges(), [])

    def test_reserved_pending_poll_reuses_fresh_policy_base_without_refetch(self):
        pull = self.gh.add(1)
        self.pending(1)
        self.gh.calls.clear()
        self.assertEqual(q.consider(pull, OWNER, "app", True, None, observed_base=self.gh.main), "busy")
        self.assertFalse(any(c[0] == "GET" and c[1] == "/git/ref/heads/main" for c in self.gh.calls))
        self.assertEqual(self.gh.merges(), [])

    def test_pending_native_contributor_reserves_head_without_manual_review(self):
        pull = self.gh.add(1, author="collaborator", state="clean")
        self.pending(1)
        self.gh.add(2)
        self.assertEqual(q.consider(pull, OWNER, "app", True, None), "busy")
        self.assertEqual(self.gh.merges(), [])

    def test_pending_reviewed_import_yields_until_independent_proof(self):
        pull = self.gh.add(1, author="github-actions[bot]", state="clean",
                           branch="legal/reviewed-import/" + "a" * 40 + "-" + "b" * 24)
        pull["user"].update(type="Bot", id=41898282)
        self.pending(1)
        self.assertEqual(q.consider(pull, OWNER, "app", True, None), "skip")
        self.assertTrue(any("not holding the queue" in n for n in self.notices))
        self.assertEqual(self.gh.merges(), [])

    def reviewed_import_pull(self, number=1):
        q.DECISIONS.clear()
        q.IMPORT_CHECKS.clear()
        self.addCleanup(q.IMPORT_CHECKS.clear)
        pull = self.gh.add(number, author="github-actions[bot]", state="clean",
                           branch="legal/reviewed-import/" + "a" * 40 + "-" + "b" * 24)
        pull["user"].update(type="Bot", id=41898282)
        return pull

    def test_pending_reviewed_import_holds_queue_only_with_complete_proof(self):
        pull = self.reviewed_import_pull()
        self.pending(1)
        for proof, outcome in ((True, "busy"), (False, "skip")):
            q.IMPORT_CHECKS.clear()
            with self.subTest(proof=proof), \
                    patch.dict(os.environ, {"REVIEWED_IMPORT_PUBLISH_ENABLED": "true"}), \
                    patch.object(q.reviewed_import, "superseded", return_value=[]), \
                    patch.object(q.reviewed_import, "verify", return_value=proof) as verify:
                self.assertEqual(q.consider(pull, OWNER, "app", True, None), outcome)
                self.assertEqual(q.consider(pull, OWNER, "app", True, None), outcome)
                verify.assert_called_once()  # polls reuse the result for the same head and main
        self.assertEqual(self.gh.merges(), [])

    def test_waiting_proof_is_never_reused_for_the_merge(self):
        pull = self.reviewed_import_pull()
        with patch.dict(os.environ, {"REVIEWED_IMPORT_PUBLISH_ENABLED": "true"}), \
                patch.object(q.reviewed_import, "superseded", return_value=[]), \
                patch.object(q.reviewed_import, "verify", return_value=False) as verify:
            q.remember_import_check(("proof", 1, "h1", self.gh.main, pull.get("body")), True)
            self.assertEqual(q.consider(pull, OWNER, "app", True, None), "skip")
            verify.assert_called_once()
        self.assertEqual(self.gh.merges(), [])

    def test_superseded_reviewed_import_is_blocked_without_synchronization(self):
        pull = self.reviewed_import_pull()
        self.gh.main = "m1"  # behind main
        with patch.dict(os.environ, {"REVIEWED_IMPORT_PUBLISH_ENABLED": "true"}), \
                patch.object(q.reviewed_import, "superseded", return_value=["docs/x.md"]) as check:
            self.assertEqual(q.consider(pull, OWNER, "app", True, None), "skip")
            self.gh.main = "m2"
            self.assertEqual(q.consider(pull, OWNER, "app", True, None), "skip")
            check.assert_called_once()  # a later main cannot undo it
        self.assertEqual({d[0] for d in self.decisions(1)}, {"queue:blocked"})
        self.assertEqual((self.gh.updates(), self.gh.merges()), ([], []))

    def test_unavailable_import_freshness_keeps_ordinary_synchronization(self):
        pull = self.reviewed_import_pull()
        self.gh.main = "m1"
        with patch.dict(os.environ, {"REVIEWED_IMPORT_PUBLISH_ENABLED": "true"}), \
                patch.object(q.reviewed_import, "superseded", side_effect=ValueError("synthetic")):
            self.assertEqual(q.consider(pull, OWNER, "app", True, None), "busy")
        self.assertEqual(len(self.gh.updates()), 1)

    def test_reserved_pending_head_does_not_attempt_batch(self):
        pull = self.gh.add(1)
        self.pending(1)
        callback = Mock(return_value="busy")
        self.assertEqual(q.consider(pull, OWNER, "app", True, None, try_batch=callback), "busy")
        callback.assert_not_called()
        self.assertEqual(self.gh.merges(), [])

    def test_reserved_batch_fallback_still_uses_normal_merge_gates(self):
        pull = self.gh.add(1)
        callback = Mock(return_value="fallback")
        self.gh.threads[1] = 1
        self.assertEqual(q.consider(pull, OWNER, "app", True, None, try_batch=callback), "skip")
        self.assertEqual(self.gh.merges(), [])
        self.gh.threads[1] = 0
        self.assertEqual(q.consider(pull, OWNER, "app", True, None, try_batch=callback), "merged")
        self.assertEqual(len(self.gh.merges()), 1)

    def test_api_family_uses_fixed_names_without_query_or_identifiers(self):
        request = q.urllib.request.Request(
            "https://api.github.com/repos/example/private/pulls/42?token=redacted", method="GET")
        self.assertEqual(q.api_family(request), "GET:pr_detail")
        request = q.urllib.request.Request(
            "https://api.github.com/repos/example/private/actions/workflows/ci.yml/runs?head_sha=private")
        self.assertEqual(q.api_family(request), "GET:workflow_runs")
        request = q.urllib.request.Request("https://api.github.com/graphql", method="POST")
        self.assertEqual(q.api_family(request), "POST:graphql")

    def test_live_red_ci_never_merges(self):
        self.gh.add(1)
        run = self.pending(1)
        def poll(elapsed):
            run.update(status="completed", conclusion="failure")
            self.gh.jobs[run["id"]] = [job(7, "Browser tests", "failure", ["Browser tests"])]
        self.assertEqual(self.live(poll), 0)
        self.assertEqual(self.gh.merges(), [])
        self.assertTrue(any("CI failed" in reason for _, reason in self.decisions(1)))

    def test_live_main_moves_before_ci_turns_green(self):
        self.gh.add(1)
        first = self.pending(1)
        self.simulate_update()
        def poll(elapsed):
            if elapsed == 15:
                self.gh.main = "m1"
                first.update(status="completed", conclusion="success")
            if elapsed == 30:
                self.assertEqual(self.gh.merges(), [])
                self.assertEqual(self.gh.updates(), ["/pulls/1/update-branch"])
                self.gh.runs["h1-updated"][-1].update(status="completed", conclusion="success")
        self.assertEqual(self.live(poll), 0)
        writes = [c[2] for c in self.gh.calls if c[1] == "/pulls/1/merge"]
        self.assertEqual(writes, [{"sha": "h1-updated", "merge_method": "merge"}])

    def test_live_stuck_ci_releases_head(self):
        self.gh.add(1)
        created = NOW - datetime.timedelta(minutes=q.CI_STUCK_MINUTES, seconds=-10)
        self.pending(1, created.isoformat())
        polls = []
        self.assertEqual(self.live(polls.append), 0)
        self.assertEqual(polls, [15])
        self.assertEqual(self.gh.merges(), [])
        self.assertTrue(any("no longer holding the queue" in reason for _, reason in self.decisions(1)))

    @patch.object(q, "SPECULATIVE_SYNC", True)
    def test_live_prefile_stale_after_merge_resyncs_current_base(self):
        self.gh.add(1)
        first = self.pending(1)
        publication, rid = self.publication(2)
        self.gh.main = "m1"
        self.gh.up_to_date.add("h1")
        old_request = q.sync_request_id(rid, "h2", "m1")
        new_request = q.sync_request_id(rid, "h2-sync", "merge-1")
        def respond(request):
            self.gh.contents[f"responses/{request}.json"] = q.base64.b64encode(
                json.dumps({"status": "OK", "result": {"merged": True}}).encode()).decode()
        def poll(elapsed):
            if elapsed == 15:
                self.assertIn(f"factory-requests/{old_request}.json", self.gh.contents)
                self.assertEqual(self.gh.merges(), [])
                first.update(status="completed", conclusion="success")
            if elapsed == 30:
                self.assertEqual(self.gh.merges(), [("/pulls/1/merge", "app")])
                self.assertEqual(self.gh.dispatches(q.FACTORY_WORKFLOW), ["main"])
                publication["head"]["sha"] = "h2-sync"
                respond(old_request)
            if elapsed == 45:
                self.assertIn(f"factory-requests/{new_request}.json", self.gh.contents)
                self.assertEqual(self.gh.merges(), [("/pulls/1/merge", "app")])
                publication["head"]["sha"] = "h2-current"
                self.gh.up_to_date.add("h2-current")
                self.gh.add_run("h2-current", publication["head"]["ref"], "workflow_dispatch",
                                "completed", "success", "2026-12-14T12:01:00Z")
                respond(new_request)
        self.assertEqual(self.live(poll), 0)
        self.assertEqual(self.gh.dispatches(q.FACTORY_WORKFLOW), ["main", "main"])
        self.assertEqual(self.gh.merges(), [("/pulls/1/merge", "app"), ("/pulls/2/merge", "app")])

    @patch.object(q, "SPECULATIVE_SYNC", True)
    def test_live_prefile_catches_current_main_without_duplicate(self):
        self.gh.add(1)
        first = self.pending(1)
        publication, rid = self.publication(2)
        self.gh.main = "m1"
        self.gh.up_to_date.add("h1")
        request = q.sync_request_id(rid, "h2", "m1")
        def poll(elapsed):
            if elapsed == 15:
                self.assertIn(f"factory-requests/{request}.json", self.gh.contents)
                first.update(status="completed", conclusion="success")
            if elapsed == 30:
                self.assertEqual(self.gh.main, "merge-1")
                publication["head"]["sha"] = "h2-current"
                self.gh.up_to_date.add("h2-current")
                self.gh.add_run("h2-current", publication["head"]["ref"], "workflow_dispatch",
                                "completed", "success", "2026-12-14T12:00:40Z")
                self.gh.contents[f"responses/{request}.json"] = q.base64.b64encode(
                    json.dumps({"status": "OK", "result": {"merged": True}}).encode()).decode()
        self.assertEqual(self.live(poll), 0)
        self.assertEqual(self.gh.dispatches(q.FACTORY_WORKFLOW), ["main"])
        self.assertEqual(self.gh.merges(), [("/pulls/1/merge", "app"), ("/pulls/2/merge", "app")])

    @patch.object(q, "SPECULATIVE_SYNC", False)
    def test_live_waits_for_current_main_before_syncing_next_publication(self):
        self.gh.add(1)
        first = self.pending(1)
        publication, rid = self.publication(2)
        self.gh.main = "m1"
        self.gh.up_to_date.add("h1")
        stale = q.sync_request_id(rid, "h2", "m1")
        current = q.sync_request_id(rid, "h2", "merge-1")
        def poll(elapsed):
            self.assertNotIn(f"factory-requests/{stale}.json", self.gh.contents)
            if elapsed == 15:
                self.assertEqual(self.gh.dispatches(q.FACTORY_WORKFLOW), [])
                first.update(status="completed", conclusion="success")
            if elapsed == 30:
                self.assertEqual(self.gh.main, "merge-1")
                self.assertIn(f"factory-requests/{current}.json", self.gh.contents)
                publication["head"]["sha"] = "h2-current"
                self.gh.up_to_date.add("h2-current")
                self.gh.add_run("h2-current", publication["head"]["ref"], "workflow_dispatch",
                                "completed", "success", "2026-12-14T12:00:40Z")
                self.gh.contents[f"responses/{current}.json"] = q.base64.b64encode(
                    json.dumps({"status": "OK", "result": {"merged": True}}).encode()).decode()
        self.assertEqual(self.live(poll), 0)
        self.assertEqual(self.gh.dispatches(q.FACTORY_WORKFLOW), ["main"])
        self.assertEqual(self.gh.merges(), [("/pulls/1/merge", "app"), ("/pulls/2/merge", "app")])

    def test_live_job_budget_leaves_pending_ci_for_successor(self):
        self.gh.add(1)
        self.pending(1)
        polls = []
        with tempfile.NamedTemporaryFile("r+") as output:
            os.environ["GITHUB_OUTPUT"] = output.name
            try:
                self.assertEqual(self.live(polls.append, budget=30), 0)
                self.assertIn("followup=true", output.read())
            finally:
                os.environ.pop("GITHUB_OUTPUT")
        self.assertEqual(polls, [15, 30])
        self.assertEqual(self.gh.merges(), [])



class FormattingRepair(unittest.TestCase):
    def test_scope_and_config(self):
        self.assertTrue(q.format_repair_path("docs/legal-knowledge/proposition-1.2.0.schema.json"))
        self.assertTrue(q.format_repair_path("docs/legal-knowledge/review/quality-assessment.schema.json"))
        self.assertTrue(q.format_repair_path("frontend/src/example.ts"))
        for path in ("docs/legal-knowledge/propositions/x.json", "docs/legal-knowledge/review/results/x.json",
                     "docs/legal-knowledge/generated/x.schema.json", "legal-sources/foo.json",
                     ".github/workflows/test.yml", "package-lock.json", "frontend/../x.ts"):
            self.assertFalse(q.format_repair_path(path), path)
        self.assertTrue(q.format_config_changed([{"filename": "frontend/.prettierrc"}]))
        self.assertTrue(q.format_config_changed([{"filename": "package.json"}]))

    def test_ci_failure_shape(self):
        aggregate = job(2, q.CHECK, "failure", ["Require every selected job to succeed"])
        formatting = job(1, "Legal formatting and repository checks", "failure", ["Check changed reduced-scope files with locked Prettier"])
        self.assertTrue(q.format_jobs_only([formatting, aggregate]))
        workflow = (pathlib.Path(__file__).resolve().parents[1] / "workflows" / "ci.yml").read_text(encoding="utf-8")
        for step in q.FORMAT_JOB_STEPS.values():
            self.assertIn(f"- name: {step}\n", workflow)
        self.assertFalse(q.format_jobs_only([formatting, aggregate,
                                            job(3, "Legal knowledge index", "failure", ["Test discovery"])]))
        self.assertFalse(q.format_jobs_only([job(1, "Legal formatting and repository checks", "failure",
                                                ["Install locked dependencies for legal JSON formatting"])]))

    def test_json_guard(self):
        self.assertTrue(q.same_json(q.strict_json(b'{"x":[1,true]}'), q.strict_json(b'{ "x": [1, true] }')))
        self.assertFalse(q.same_json(q.strict_json(b'{"x":true}'), q.strict_json(b'{"x":1}')))
        self.assertFalse(q.same_json(q.strict_json(b'{"x":9007199254740993}'),
                                     q.strict_json(b'{"x":9007199254740992}')))
        with self.assertRaises(ValueError):
            q.strict_json(b'{"x":1,"x":2}')

    def test_tree_does_not_follow_symlink(self):
        with patch.object(q, "api", return_value={"tree": [{"path": "x.json", "type": "blob",
                                                           "mode": "120000", "sha": "x"}]}):
            self.assertIsNone(q.format_tree_entry("tree", "x.json"))

    def test_repair_uses_nonforced_ref_and_preserves_labels(self):
        head, base, branch = "head", "base", "research/format"
        pull = dict(pr(999, [q.READY, "queue:blocked"]), changed_files=1,
                    head={"sha": head, "ref": branch})
        path = "docs/legal-knowledge/proposition-1.2.0.schema.json"
        writes = []
        def api(method, route, body=None):
            if method != "GET":
                writes.append((method, route, body))
                return {"sha": "tree2" if route == "/git/trees" else "new"}
            if route.startswith("/actions/runs/"):
                return {"jobs": [job(1, "Legal formatting and repository checks", "failure", ["Check changed reduced-scope files with locked Prettier"])]}
            if route == "/git/commits/head":
                return {"message": "agent edit", "tree": {"sha": "tree"}}
            if route == "/git/blobs/blob":
                return {"encoding": "base64", "size": 7, "content": "eyJ4IjoxfQ=="}
            if route == "/pulls/999":
                return pull
            if route.startswith("/git/ref/"):
                return {"object": {"sha": head}}
            raise AssertionError(route)
        with patch.object(q, "FORMAT_REPAIR_ATTEMPTED", set()), patch.object(q, "api", side_effect=api), \
                patch.object(q, "pages", return_value=[{"filename": path, "status": "modified", "sha": "blob"}]), \
                patch.object(q, "format_tree_entry", return_value={"sha": "blob", "mode": "100644"}), \
                patch.object(q, "prettier_bytes", return_value=b'{ "x": 1 }\n'), \
                patch.object(q, "same_repo", return_value=True), patch.object(q, "main_sha", return_value=base):
            self.assertEqual(q.format_repair(pull, base, {"id": 1}), "new")
            self.assertIsNone(q.format_repair(pull, base, {"id": 1}))
        self.assertEqual(writes[-1], ("PATCH", "/git/refs/heads/research/format", {"sha": "new", "force": False}))
        self.assertEqual(writes[1][2]["parents"], [head])
        self.assertEqual(writes[0][2]["tree"][0]["path"], path)


# The existing required CI explicitly invokes this file. Include the recovery
# tests here so they run before merge, not only in the trusted queue worker.
_recovery_test_spec = importlib.util.spec_from_file_location(
    "queue_recovery_tests", pathlib.Path(__file__).with_name("test-merge-queue-recovery.py"))
_recovery_tests = importlib.util.module_from_spec(_recovery_test_spec)
_recovery_test_spec.loader.exec_module(_recovery_tests)
RecoveryTests = _recovery_tests.RecoveryTests


_import_test_spec = importlib.util.spec_from_file_location(
    "queue_reviewed_import_tests", pathlib.Path(__file__).with_name("test-merge-queue-reviewed-import.py"))
_import_tests = importlib.util.module_from_spec(_import_test_spec)
_import_test_spec.loader.exec_module(_import_tests)
ReviewedImportAdmissionTests = _import_tests.ReviewedImportAdmissionTests


if __name__ == "__main__":
    unittest.main()
