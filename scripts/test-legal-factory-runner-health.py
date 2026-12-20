#!/usr/bin/env python3
import importlib.util
import pathlib
import unittest

spec = importlib.util.spec_from_file_location("runner_health",
    pathlib.Path(__file__).with_name("legal-factory-runner-health.py"))
mod = importlib.util.module_from_spec(spec)
spec.loader.exec_module(mod)


def bounds(start, end):
    return {"startExclusive": "2026-12-20T" + start + "Z",
            "endInclusive": "2026-12-20T" + end + "Z"}


def job(ident, created, started, completed, runner=7, conclusion="success"):
    return {"id": ident, "run_id": 1, "name": "Answer", "created_at": "2026-12-20T" + created + "Z",
            "started_at": "2026-12-20T" + started + "Z" if started else None,
            "completed_at": "2026-12-20T" + completed + "Z" if completed else None,
            "runner_id": runner, "conclusion": conclusion}


class RunnerHealthTest(unittest.TestCase):
    def test_exact_boundaries_censoring_and_no_fake_zero(self):
        window = bounds("01:00:00", "02:00:00")
        rows = [job(1, "01:00:00", "01:00:02", "01:00:03"),
                job(2, "01:01:00", "01:01:05", "01:02:05"),
                job(2, "01:01:00", "01:01:05", "01:02:05"),
                job(3, "01:59:50", "01:59:55", "02:00:10"),
                job(4, "01:30:00", "01:30:00", "01:30:00", runner=None, conclusion="skipped"),
                job(5, "01:59:59", "02:00:01", "02:00:10"),
                job(6, "02:00:00", None, None, runner=None, conclusion=None)]
        result = mod.summarize(rows, mod.instant(window["startExclusive"]), mod.instant(window["endInclusive"]))
        s = result["allJobs"]
        self.assertEqual(result["uniqueJobs"], 5)
        self.assertEqual(result["jobsOutsideWindow"], 1)
        self.assertEqual(s["jobCreationToRunnerStartSeconds"]["samples"], 2)
        self.assertEqual(s["jobCreationToRunnerStartSeconds"]["p99"], 5)
        self.assertEqual(s["completedJobWallSeconds"]["samples"], 1)
        self.assertEqual(s["allocatedRunnerWallSecondsThroughCutoff"], 65)
        self.assertEqual(s["jobsWithoutObservedRunner"], 2)
        self.assertEqual(s["startAfterCutoffOrMissing"], 1)

    def test_incomplete_inventory_and_selection(self):
        window = bounds("01:00:00", "02:00:00")
        calls = []
        def fetch(path):
            calls.append(path)
            if "/workflows/" in path:
                return {"total_count": 101, "workflow_runs": [
                    {"id": 2, "created_at": "2026-12-20T01:10:00Z"},
                    {"id": 1, "created_at": "2026-12-20T01:20:00Z"},
                    {"id": 3, "created_at": "2026-12-20T01:00:00Z"}]}
            return {"total_count": 2, "jobs": [job(2, "01:21:00", "01:21:03", "01:22:00")]}
        result = mod.collect_window(fetch, "owner/repo", window, limit=1)
        self.assertEqual([x["runId"] for x in result["selectedRuns"]], [1])
        self.assertEqual(result["jobInventoriesIncomplete"], [1])
        self.assertFalse(result["completeCohort"])
        self.assertEqual(result["measurement"]["allJobs"]["jobCreationToRunnerStartSeconds"]["p50"], 3)
        self.assertEqual(len(calls), 2)

    def test_api_unavailable_is_unknown(self):
        def fetch(_):
            raise OSError("private detail")
        result = mod.collect_window(fetch, "owner/repo", bounds("01:00:00", "02:00:00"))
        self.assertIsNone(result["measurement"])
        self.assertFalse(result["completeCohort"])
        self.assertNotIn("private detail", str(result))

    def test_adjacent_equal_windows_required(self):
        def fetch(_):
            return {"total_count": 0, "workflow_runs": []}
        previous = bounds("00:00:00", "01:00:00")
        current = bounds("01:00:00", "02:00:00")
        result = mod.build({"window": current, "previousWindow": previous}, "owner/repo", fetch)
        self.assertIsNone(result["actualCpuMemoryUtilization"])
        self.assertIsNone(result["currentWindow"]["measurement"]["allJobs"]["jobCreationToRunnerStartSeconds"]["p95"])
        with self.assertRaises(ValueError):
            mod.build({"window": bounds("01:00:00", "03:00:00"), "previousWindow": previous}, "owner/repo", fetch)


if __name__ == "__main__":
    unittest.main()
