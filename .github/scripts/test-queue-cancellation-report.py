"""Network-free cancellation reporting tests."""
import importlib.util
from pathlib import Path
import unittest

spec = importlib.util.spec_from_file_location("report", Path(__file__).with_name("queue-cancellation-report.py"))
report = importlib.util.module_from_spec(spec)
spec.loader.exec_module(report)


def run(id_, name="CI", sha="a", conclusion="cancelled", created="2026-12-15T12:00:00Z"):
    return {"id": id_, "name": name, "head_branch": "feature", "head_sha": sha,
            "conclusion": conclusion, "status": "completed", "created_at": created,
            "updated_at": "2026-12-15T12:02:00Z"}


class ReportTest(unittest.TestCase):
    def test_pending_superseded_and_unknown_are_distinct(self):
        runs = [run(1, "Flie merge queue"), run(2), run(3, sha="b", conclusion="success",
                                                       created="2026-12-15T12:01:00Z"), run(4)]
        jobs = {1: [], 2: [{"started_at": "2026-12-15T12:00:00Z",
                           "completed_at": "2026-12-15T12:01:30Z", "conclusion": "cancelled"}]}
        result = report.summarize(runs, jobs)
        self.assertEqual([r["reason"] for r in result["cancelled"]],
                         ["NO_JOB_STARTED", "SUPERSEDED_HEAD_LIKELY", "JOB_DETAILS_NOT_SAMPLED"])
        self.assertEqual(result["measuredCancelledRunJobMinutes"], 1.5)
        self.assertEqual(result["unsampledCancelledRuns"], 1)
        self.assertEqual(result["counts"]["CI"], {"cancelled": 2, "success": 1})



class PerformanceTest(unittest.TestCase):
    def test_git_timing_aggregates_only_fixed_operations(self):
        import queue_performance as perf
        row = {"calls": 2, "seconds": 3, "maxSeconds": 2, "outcomes": {"success": 1, "failure": 1}}
        result = perf.worker_timing_totals([{"gitTimings": {"operations": {
            "command:fetch": row, "combined_tree": row, "command:private": row}}}, {}], "gitTimings")
        self.assertEqual(result["workerSamples"], 1)
        self.assertEqual(set(result["families"]), {"command:fetch", "combined_tree"})
        self.assertEqual(result["families"]["command:fetch"]["meanSeconds"], 1.5)
        self.assertEqual(result["families"]["combined_tree"]["outcomes"]["failure"], 1)

    def test_worker_timing_aggregation_is_weighted_and_validated(self):
        import queue_performance as perf
        first = {"apiTimings": {"GET:pr_detail": {"calls": 2, "seconds": 8, "maxSeconds": 6,
                                                   "outcomes": {"success": 1, "http_403": 1}},
                                "GET:unknown-private-path": {"calls": 1, "seconds": 1, "maxSeconds": 1,
                                                            "outcomes": {"success": 1}}}}
        second = {"apiTimings": {"GET:pr_detail": {"calls": 1, "seconds": 1, "maxSeconds": 1,
                                                    "outcomes": {"success": 1}},
                                 "GET:contents": {"calls": 2, "seconds": 3, "maxSeconds": 2,
                                                  "outcomes": {"success": 1}}}}
        result = perf.worker_timing_totals([first, second, {}], "apiTimings")
        self.assertEqual(result["workerSamples"], 2)
        self.assertEqual(result["families"], {"GET:pr_detail": {"calls": 3, "seconds": 9,
            "maxSeconds": 6, "meanSeconds": 3, "outcomes": {"success": 2, "http_403": 1}}})
        phases = perf.worker_timing_totals([{"reconcilePhases": {
            "poll_wait": {"calls": 2, "seconds": 40, "maxSeconds": 20},
            "ordinary_sweep": {"calls": 1, "seconds": 4, "maxSeconds": 4},
            "arbitrary": {"calls": 1, "seconds": 2, "maxSeconds": 2}}}], "reconcilePhases")
        self.assertEqual(phases["families"]["poll_wait"]["meanSeconds"], 20)
        self.assertNotIn("arbitrary", phases["families"])
        self.assertEqual(perf.worker_timing_totals([{}], "apiTimings"), {"workerSamples": 0, "families": {}})

    def test_batch_dedup_and_failed_group(self):
        import hashlib
        import json
        import datetime as dt
        import queue_performance as perf
        base = "a" * 40
        raw = perf.MARKER + json.dumps({"base": base, "members": [[1, "b" * 40], [2, "c" * 40]]},
                                       sort_keys=True, separators=(",", ":"))
        group = {"number": 3, "head": {"ref": perf.PREFIX + hashlib.sha256(raw.encode()).hexdigest()[:32],
                 "sha": "d" * 40}, "body": raw, "merged_at": "2026-12-15T12:10:00Z"}
        failed = dict(group, number=4, merged_at=None, closed_at="2026-12-15T12:20:00Z")
        source = {"number": 1, "head": {"ref": "feature", "sha": "b" * 40},
                  "merged_at": "2026-12-15T12:10:00Z"}
        event = {"event": "labeled", "label": {"name": "queue:ready"},
                 "created_at": "2026-12-15T12:00:00Z"}
        ci = dict(run(5, sha="b" * 40, conclusion="success"), run_started_at="2026-12-15T12:00:10Z")
        result = perf.summarize([group, source, failed, source], {1: [event]}, [ci, ci], {},
                                perf.instant("2026-12-15T12:00:00Z"), perf.instant("2026-12-15T13:00:00Z"),
                                verified_groups={3})
        self.assertEqual(result["confirmedQueuedSourcePRs"], 2)
        self.assertEqual(result["sourcePRsPerHour"], 2)
        self.assertEqual(result["successfulMultiMergeBatches"], 1)
        self.assertEqual(result["failedOrAbandonedIntegrationPRs"], [4])
        self.assertEqual(result["actualBatchSize"]["max"], 2)
        self.assertEqual(result["queueLatencySeconds"]["samples"], 1)
        self.assertEqual(result["workflowAttemptsObserved"], 1)
        self.assertIsNone(result["batchUtilization"])
        self.assertIsNone(result["validationCacheReuseRate"])
        self.assertEqual(result["factorySynchronizationDurationSeconds"]["samples"], 0)
        self.assertIsNone(result["factorySynchronizationDurationSeconds"]["p50"])

    def test_structured_diagnostics_distinguish_miss_and_missing_logs(self):
        import queue_performance as perf
        log = 'prefix CI routing v1: {"reason":"FULL_PATHS","mode":"full"}\n'
        records = perf.diagnostic_records(log, "CI routing v1: ")
        self.assertEqual(len(records), 1)
        self.assertEqual(perf.diagnostic_records("bad CI routing v1: {", "CI routing v1: "), [])
        data = perf.ci_diagnostics([{"routing": records, "reuse": [
            {"suite": "browser-mobile-chromium-shard-1", "reason": "HIT"},
            {"suite": "browser-desktop-chromium-shard-2", "reason": "NO_EXACT_KEY"},
            {"suite": "browser-desktop-chromium-shard-3", "reason": "RECEIPT_READY"},
            {"suite": "browser-desktop-chromium-shard-3", "reason": "MAIN_FRESH_POLICY"}]}])
        self.assertEqual(data["routingReasons"], {"FULL_PATHS": 1})
        self.assertEqual(data["browserReuseRate"], 0.5)
        self.assertIsNone(perf.ci_diagnostics([])["reuseRate"])

    def test_production_diagnostics_exclude_unit_test_output_and_wrong_suite(self):
        import queue_performance as perf
        import json
        hit = {"suite": "browser-mobile-chromium-shard-1", "reason": "HIT",
               "testedHead": "a" * 40, "testedTree": "b" * 40, "inputKey": "c" * 64, "sourceRun": 123,
               "untrusted": "discard me"}
        route = {"reason": "VERIFIED_LEGAL_TOOLING", "mode": "legal-tooling", "browserShardsSelected": 0}
        prefix = "CI reuse diagnostic v1: "
        log = ("##[group]Run python3 .github/scripts/test-ci-validation-reuse.py\n"
               + prefix + json.dumps(hit) + "\n"
               + "##[group]Run python3 .github/scripts/ci-scope.py\n"
               + "CI routing v1: " + json.dumps(route) + "\n")
        self.assertEqual(perf.production_ci_records(log, "Classify changes and check documentation"), ([route], []))
        log += ('##[group]Run python3 .github/scripts/ci-validation-reuse.py prepare "$BROWSER_SUITE"\n'
                + prefix + json.dumps(dict(hit, suite="archive")) + "\n"
                + prefix + json.dumps(hit) + "\n" + prefix + json.dumps(hit) + "\n"
                + "##[group]Run npm run e2e\n" + prefix + json.dumps(hit) + "\n")
        routes, hits = perf.production_ci_records(log, "Browser tests (mobile-chromium, shard 1/3)")
        self.assertEqual(routes, [])
        self.assertEqual(len(hits), 1)
        self.assertNotIn("untrusted", hits[0])
        self.assertEqual(hits[0]["reason"], "HIT")
        self.assertEqual(perf.production_ci_records(log, "Browser tests (desktop-chromium, shard 1/3)"), ([], []))

    def test_legal_fixture_and_archive_lookup_are_counted_separately(self):
        import queue_performance as perf
        log = ('##[group]Run python3 .github/scripts/ci-validation-reuse.py prepare archive\n'
               'CI reuse diagnostic v1: {"suite":"archive","reason":"NO_EXACT_KEY"}\n'
               '##[group]Run python3 .github/scripts/ci-validation-reuse.py prepare legal-fixtures\n'
               'CI reuse diagnostic v1: {"suite":"legal-fixtures","reason":"NO_EXACT_KEY"}\n'
               'CI reuse diagnostic v1: {"suite":"archive","reason":"NO_EXACT_KEY"}\n')
        _, records = perf.production_ci_records(log, "Legal knowledge index")
        self.assertEqual([x["suite"] for x in records], ["archive", "legal-fixtures"])
        self.assertEqual(perf.ci_diagnostics([{"reuse": records}])["reuseRate"], 0)

    def test_queue_diagnostics_are_scoped_and_sanitized(self):
        import queue_performance as perf
        log = ('##[group]Run python3 .github/scripts/test-merge-queue.py\n'
               '##[notice]Queue batch diagnostic v1: {"event":"merged","group":99}\n'
               '##[group]Run python3 .github/scripts/merge-queue.py\n'
               '##[notice]Queue batch diagnostic v1: {"event":"scan","selected":[1,2],"secret":"discard","path":"discard"}\n'
               '##[group]Run python3 .github/scripts/merge-queue.py --successor\n'
               '##[notice]Queue batch diagnostic v1: {"event":"merged","group":98}\n')
        self.assertEqual(perf.parse_log(log)["batchDiagnostics"], [{"event": "scan", "selected": [1, 2]}])
        self.assertEqual(perf.api_family_totals([{"apiFamilies": {"GET:pr_detail": 5, "GET:unknown": 3}},
                                                  {"apiFamilies": {"GET:pr_detail": 2}}]), {"GET:pr_detail": 7})

    def test_queue_abandonment_and_ci_run_diagnostics(self):
        import queue_performance as perf
        event = {"event": "validation_run", "pr": 973, "runId": 50610840812,
                 "runAttempt": 1, "status": "queued", "ageSeconds": 165,
                 "workflow": "ci.yml", "head": "a" * 40, "base": "b" * 40}
        self.assertEqual(perf.batch_record(event), event)
        event = {"event": "abandon_requested", "group": 973,
                 "reason": "CI_RUNNER_WAIT_EXHAUSTED", "stage": "COMBINED_CI",
                 "members": [902, 909], "head": "a" * 40, "base": "b" * 40}
        self.assertEqual(perf.batch_record(event), event)
        event = {"event": "preparation_progress", "prepared": [902, 909, 914],
                 "current": [902, 909], "stale": [914], "currentMembers": 2, "staleMembers": 1}
        self.assertEqual(perf.batch_record(event), event)

    def test_timeline_and_incomplete_data(self):
        import queue_performance as perf
        at = perf.instant("2026-12-15T12:05:00Z")
        label = {"name": "queue:ready"}
        events = [{"event": "labeled", "label": label, "created_at": "2026-12-15T12:00:00Z"},
                  {"event": "unlabeled", "label": label, "created_at": "2026-12-15T12:01:00Z"},
                  {"event": "labeled", "label": label, "created_at": "2026-12-15T12:02:00Z"}]
        self.assertEqual(perf.ready_since(events, at), events[-1]["created_at"])
        self.assertIsNone(perf.ready_since(None, at))
        self.assertEqual(perf.distribution([1, 2, 3, None])["p95"], 3)
        self.assertIsNone(perf.distribution([])["p50"])

    def test_digest_bound_factory_record(self):
        import hashlib
        import json
        import queue_performance as perf
        rid = "fr-00000000-0000-4000-8000-000000000001"
        request = {"requestId": rid, "sessionId": "flie-merge-queue", "operation": "publish.sync",
                   "createdAt": "2026-12-15T12:00:00Z"}
        raw = json.dumps(request).encode()
        response = dict(request, requestSha256=hashlib.sha256(raw).hexdigest(), status="OK",
                        result={"merged": True}, execution={"startedAt": "2026-12-15T12:01:00Z",
                                                           "completedAt": "2026-12-15T12:03:00Z"})
        record = perf.factory_record(raw, json.dumps(response).encode(), rid)
        self.assertEqual((record["elapsed"], record["wait"], record["execution"]), (180, 60, 120))
        self.assertTrue(record["synchronized"])
        self.assertIsNone(perf.factory_record(raw + b" ", json.dumps(response).encode(), rid))

    def test_group_ancestry_and_bot_identity(self):
        import hashlib
        import json
        import queue_performance as perf
        base, h1, h2, head, merged = [c * 40 for c in "abcde"]
        raw = perf.MARKER + json.dumps({"base": base, "members": [[1, h1], [2, h2]]},
                                       sort_keys=True, separators=(",", ":"))
        repo = {"full_name": "wvsever/Flie"}
        pr = {"body": raw, "head": {"ref": perf.PREFIX + hashlib.sha256(raw.encode()).hexdigest()[:32],
                                   "sha": head, "repo": repo}, "base": {"ref": "main", "repo": repo},
              "user": {"login": "github-actions[bot]"}, "merge_commit_sha": merged}
        hc = {"sha": head, "parents": [{"sha": x} for x in (base, h1, h2)]}
        mc = {"sha": merged, "parents": [{"sha": x} for x in (base, head)]}
        self.assertTrue(perf.verified_group(pr, hc, mc))
        self.assertFalse(perf.verified_group(pr, dict(hc, parents=hc["parents"][:2]), mc))
        self.assertFalse(perf.verified_group(dict(pr, user={"login": "other"}), hc, mc))

    def test_duplicate_attempt_cancellation_accounting(self):
        jobs = {(7, 1): [{"started_at": "2026-12-15T12:00:00Z",
                          "completed_at": "2026-12-15T12:01:00Z", "conclusion": "cancelled"}],
                (7, 2): []}
        first, second = dict(run(7), run_attempt=1), dict(run(7), run_attempt=2)
        result = report.summarize([first, first, second], jobs)
        self.assertEqual(result["counts"]["CI"]["cancelled"], 2)
        self.assertEqual(result["measuredCancelledRunJobMinutes"], 1)

    def test_log_scope_and_retries(self):
        import queue_performance as perf
        sample = ("##[notice]#99: not batching (source CI is not green)\n"
                  "##[group]Run python3 .github/scripts/merge-queue.py\n"
                  "  BATCH_SIZE: 4\n"
                  "##[notice]#1: not batching (source CI is not green)\n"
                  "##[notice]#1: batch fairness fence; ordinary queue gets its turn\n"
                  "##[notice]Created merge group #3 with 2 source PRs\n"
                  "##[notice]Batch fallback merged #1\n")
        parsed = perf.parse_log(sample)
        self.assertEqual(parsed["rejections"], [(1, "source-ci")])
        self.assertEqual(parsed["fallbacks"], [1])
        self.assertEqual(parsed["created"], {3: 4})
        self.assertEqual(parsed["actualFallbacks"], [1])
        self.assertEqual(len(perf.unique_runs([dict(run(1), run_attempt=1),
                                               dict(run(1), run_attempt=2), dict(run(1), run_attempt=2)])), 2)



class ActionTimingTest(unittest.TestCase):
    def test_attempt_binding_missing_skipped_and_aggregate(self):
        import queue_performance as perf
        runs = [dict(run(1, conclusion="success"), run_attempt=1),
                dict(run(1, conclusion="success"), run_attempt=2, run_started_at="2026-12-15T12:03:00Z"),
                run(2, name="Legal Factory requests"), run(3, name="Other")]
        job = {"id": 5, "name": "checks", "conclusion": "success",
               "started_at": "2026-12-15T12:00:00Z", "completed_at": "2026-12-15T12:01:00Z",
               "steps": [
                   {"number": 1, "name": "install", "conclusion": "success",
                    "started_at": "2026-12-15T12:00:00Z", "completed_at": "2026-12-15T12:00:10Z"},
                   {"number": 2, "name": "skipped", "conclusion": "skipped",
                    "started_at": "2026-12-15T12:00:10Z", "completed_at": "2026-12-15T12:00:10Z"},
                   {"number": 3, "name": "unfinished", "conclusion": "cancelled"},
                   {"number": 4, "name": "reversed", "conclusion": "failure",
                    "started_at": "2026-12-15T12:00:30Z", "completed_at": "2026-12-15T12:00:20Z"}]}
        calls = []

        def load(run_id, attempt):
            calls.append((run_id, attempt))
            return [job, job] if run_id == 1 else None if run_id == 2 else []

        sample = perf.action_timing_sample(runs + [runs[0]], perf.instant("2026-12-15T00:00:00Z"),
                                           perf.instant("2026-12-16T00:00:00Z"), load)
        self.assertEqual(len(set(calls)), 4)
        self.assertEqual(sample["eligibleObservedAttempts"], 4)
        self.assertEqual(sample["sampledAttempts"], 3)
        self.assertEqual(sample["unavailableAttempts"][0]["runId"], 2)
        by_name = {r["name"]: r for r in sample["aggregates"]}
        self.assertEqual(by_name["checks"]["totalObservedSeconds"], 120)
        self.assertEqual(by_name["install"]["duration"]["samples"], 2)
        self.assertEqual(by_name["install"]["duration"]["p95"], 10)
        self.assertEqual(by_name["unfinished"]["unknownTimings"], 2)
        self.assertIsNone(by_name["reversed"]["duration"]["p50"])
        self.assertNotIn("skipped", by_name)
        self.assertTrue(any("install" in row for row in perf.action_timing_markdown(sample, sample)))

    def test_round_robin_and_window_limit(self):
        import queue_performance as perf
        runs = [run(i, name="CI") for i in range(1, 15)] + [run(15, name="Factory"),
                run(16, name="Old", created="2026-12-14T12:00:00Z"),
                dict(run(17, name="Pending"), status="in_progress")]
        sample = perf.action_timing_sample(runs, perf.instant("2026-12-15T00:00:00Z"),
                                           perf.instant("2026-12-16T00:00:00Z"), lambda *_: [],
                                           limit=3, per_workflow=2)
        self.assertEqual(sample["selectedAttempts"], 3)
        self.assertEqual(sample["sampledByWorkflow"], {"CI": 2, "Factory": 1})
        self.assertEqual(sample["eligibleObservedAttempts"], 15)


if __name__ == "__main__":
    unittest.main()
