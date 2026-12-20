"""Synthetic tests for the monitoring report; no network or credentials."""
import json
import importlib.util
import pathlib
import subprocess
import sys
import tempfile
import unittest

SCRIPT = pathlib.Path(__file__).with_name("legal-monitor-report.py")
spec = importlib.util.spec_from_file_location("reuse", SCRIPT.with_name("legal-monitor-acquisition.py"))
reuse = importlib.util.module_from_spec(spec)
spec.loader.exec_module(reuse)


def write(path, data):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(data), encoding="utf-8")


class MonitorReportTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = pathlib.Path(self.temp.name)
        self.previous = self.root / "previous.json"
        write(self.root / "registered/registered-source-report.json", {
            "checkedAt": "2026-12-07T12:00:00Z",
            "counts": {"CHANGED_UNREVIEWED": 1, "WAITING": 1, "UNCHANGED": 1},
            "results": [
                {"id": "changed-act", "authority": "LEGISLATION", "status": "VERIFIED",
                 "outcome": "CHANGED_UNREVIEWED", "previousSha256": "a" * 64,
                 "sha256": "b" * 64, "potentialRegulatoryReferences": ["REG-example"]},
                {"id": "waiting", "outcome": "WAITING", "recheckAfter": "2027-01-06"},
                {"id": "unchanged", "outcome": "UNCHANGED"},
            ],
        })
        write(self.root / "candidates/acquisition-report.json", {
            "counts": {"DOWNLOADED_UNREVIEWED": 2, "NOT_DOWNLOADED": 1},
            "results": [
                {"id": "new-law", "authority": "LEGISLATION", "outcome": "DOWNLOADED_UNREVIEWED",
                 "sha256": "c" * 64},
                {"id": "unchanged", "authority": "LEGISLATION", "outcome": "DOWNLOADED_UNREVIEWED",
                 "sha256": "d" * 64},
                {"id": "failed", "authority": "INSTRUCTION", "outcome": "NOT_DOWNLOADED"},
            ],
        })
        write(self.root / "discovery/acquisition-report.json", {
            "counts": {"DOWNLOADED_UNREVIEWED": 1},
            "results": [
                {"id": "index", "outcome": "DOWNLOADED_UNREVIEWED",
                 "url": "https://example.invalid/", "file": "index.html"},
            ],
        })
        (self.root / "discovery/index.html").write_text(
            '<a href="/news/new-decree?tracking=private">New</a>'
            '<a href="https://other.invalid/news">External</a>'
            '<a href="https://example.invalid:443/news/old">Old</a>',
            encoding="utf-8",
        )

    def run_report(self):
        subprocess.run([sys.executable, str(SCRIPT), str(self.root), str(self.previous)],
                       check=True, capture_output=True)
        return json.loads((self.root / "monitor-report.json").read_text())

    def test_first_run_and_existing_registry(self):
        report = self.run_report()
        self.assertFalse(report["baselineAvailable"])
        self.assertEqual(report["actionableCount"], 2)
        self.assertEqual(report["newDiscoveryLinks"], {})
        self.assertNotIn("waiting", [r["id"] for r in report["review"]])
        self.assertNotIn("unchanged", [r["id"] for r in report["review"]])
        self.assertIn("https://example.invalid/news/new-decree", report["discoveryLinks"]["index"])
        self.assertNotIn("tracking", json.dumps(report))
        self.assertNotIn("other.invalid", json.dumps(report))

    def test_followup_preserves_hashes_and_reports_new_links(self):
        first = self.run_report()
        write(self.previous, first)
        (self.root / "discovery/index.html").write_text(
            '<a href="/news/second-decree">Second</a>', encoding="utf-8")
        second = self.run_report()
        self.assertTrue(second["baselineAvailable"])
        self.assertEqual(second["newDiscoveryLinks"]["index"],
                         ["https://example.invalid/news/second-decree"])
        self.assertEqual(second["actionableCount"], 3)
        self.assertIn("CANDIDATE_UNCHANGED", [r["outcome"] for r in second["review"]])
        self.assertNotEqual(first["fingerprint"], second["fingerprint"])
        payload = json.loads((self.root / "review-pr.json").read_text())
        self.assertEqual(payload["newDiscoveryLinkCounts"]["index"], 1)
        self.assertNotIn("example.invalid", json.dumps(payload))

    def test_fingerprint_ignores_timestamps(self):
        first = self.run_report()
        p = self.root / "registered/registered-source-report.json"
        registered = json.loads(p.read_text())
        registered["checkedAt"] = "2026-12-14T12:00:00Z"
        write(p, registered)
        self.assertEqual(first["fingerprint"], self.run_report()["fingerprint"])

    def test_primary_candidates_owned_by_acquisition(self):
        manifest = {"sources": [{"id":"act","authority":"LEGISLATION"},
                                {"id":"guide","authority":"INSTRUCTION"}]}
        self.assertEqual([r["id"] for r in reuse.monitor_manifest(manifest)["sources"]], ["guide"])

    def test_reuse_metadata_without_raw_copy(self):
        folder = self.root / "reuse"
        folder.mkdir()
        (folder / "run-id").write_text("123")
        write(folder / "123/acquisition-report.json", {
            "status":"UNREVIEWED_CANDIDATES_ONLY",
            "results":[{"id":"act","authority":"LEGISLATION","outcome":"DOWNLOADED_UNREVIEWED",
                        "sha256":"e"*64,"file":"act.html","url":"https://example.invalid/"}]})
        report = reuse.combine({"results":[]}, folder)
        self.assertEqual(report["counts"], {"DOWNLOADED_UNREVIEWED":1})
        self.assertEqual(report["results"][0]["acquisitionRunId"], "123")
        self.assertNotIn("file", report["results"][0])
        self.assertNotIn("url", report["results"][0])
        write(self.root / "candidates/acquisition-report.json", report)
        monitored = self.run_report()
        self.assertEqual(monitored["dedicatedAcquisition"]["runId"], "123")
        self.assertEqual(next(r for r in monitored["review"] if r["id"] == "act")["acquisitionRunId"], "123")

    def test_missing_artifact_does_not_trigger_redownload(self):
        report = reuse.combine({"results":[]}, self.root / "absent")
        self.assertEqual(report["dedicatedAcquisition"]["status"], "UNAVAILABLE")
        self.assertEqual(report["results"], [])


if __name__ == "__main__":
    unittest.main()
