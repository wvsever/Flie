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


if __name__ == "__main__":
    unittest.main()
