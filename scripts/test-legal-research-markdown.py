"""Synthetic tests for the Markdown assignment renderer."""
import importlib.util
import json
import pathlib
import tempfile
import unittest

spec = importlib.util.spec_from_file_location("research_markdown", pathlib.Path(__file__).with_name("legal-research-markdown.py"))
md = importlib.util.module_from_spec(spec)
spec.loader.exec_module(md)


class MarkdownTests(unittest.TestCase):
    def test_exact_coverage_and_snapshot_check(self):
        sid, sha = "synthetic", "a" * 64
        pid, cid = "p-" + "b" * 24, "k-" + "c" * 32
        key = json.dumps(["1.0.0", sid, "ACTIONABLE_SIGNAL", [pid]], separators=(",", ":")) + "\n"
        package = {"schemaVersion": "1.0.0", "packageId": "rq-" + md.digest(key.encode())[:32],
                   "priority": "ACTIONABLE_SIGNAL", "status": "UNREVIEWED", "sourceId": sid,
                   "sourceSha256": sha, "authority": "LEGISLATION", "extractionStatus": "EXTRACTED",
                   "regulatoryTopicHints": [], "candidateCount": 1,
                   "passages": [{"passageId": pid, "sourceId": sid, "sourceSha256": sha, "candidateIds": [cid]}]}
        coverage = {"batchSize": 20, "packageCount": 1, "matchedPassages": 1, "candidateCount": 1,
                    "indexedPassageCount": 1, "registeredSourceCount": 1, "packagesByPriority": {"ACTIONABLE_SIGNAL": 1}}
        with tempfile.TemporaryDirectory() as temp:
            root = pathlib.Path(temp)
            (root / "packages.jsonl").write_text(json.dumps(package) + "\n")
            (root / "coverage.json").write_text(json.dumps(coverage))
            out = root / "md"
            self.assertEqual(md.build(root, out), 1)
            page = out / "legal-research-p1-001.md"
            self.assertIn(pid, page.read_text())
            self.assertIn(package["packageId"], page.read_text())
            self.assertEqual(md.build(root, out, check=True), 1)
            page.write_text("changed")
            with self.assertRaises(ValueError):
                md.build(root, out, check=True)
            package["candidateCount"] = 2
            (root / "packages.jsonl").write_text(json.dumps(package) + "\n")
            with self.assertRaises(ValueError):
                md.build(root, out)


if __name__ == "__main__":
    unittest.main()
