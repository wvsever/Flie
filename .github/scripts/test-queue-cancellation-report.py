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
                                perf.instant("2026-12-15T12:00:00Z"), perf.instant("2026-12-15T13:00:00Z"))
        self.assertEqual(result["confirmedQueuedSourcePRs"], 2)
        self.assertEqual(result["sourcePRsPerHour"], 2)
        self.assertEqual(result["successfulMultiMergeBatches"], 1)
        self.assertEqual(result["failedOrAbandonedIntegrationPRs"], [4])
        self.assertEqual(result["actualBatchSize"]["max"], 2)
        self.assertEqual(result["queueLatencySeconds"]["samples"], 1)
        self.assertEqual(result["workflowAttemptsObserved"], 1)
        self.assertIsNone(result["batchUtilization"])
        self.assertIsNone(result["validationCacheReuseRate"])
        self.assertIsNone(result["factorySynchronizationDurationSeconds"])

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

    def test_log_scope_and_retries(self):
        import queue_performance as perf
        sample = ("##[notice]#99: not batching (source CI is not green)\n"
                  "##[group]Run python3 .github/scripts/merge-queue.py\n"
                  "  BATCH_SIZE: 4\n"
                  "##[notice]#1: not batching (source CI is not green)\n"
                  "##[notice]#1: batch fairness fence; ordinary queue gets its turn\n"
                  "##[notice]Created merge group #3 with 2 source PRs\n")
        parsed = perf.parse_log(sample)
        self.assertEqual(parsed["rejections"], [(1, "source-ci")])
        self.assertEqual(parsed["fallbacks"], [1])
        self.assertEqual(parsed["created"], {3: 4})
        self.assertEqual(len(perf.unique_runs([dict(run(1), run_attempt=1),
                                               dict(run(1), run_attempt=2), dict(run(1), run_attempt=2)])), 2)


if __name__ == "__main__":
    unittest.main()
