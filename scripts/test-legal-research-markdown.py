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


    def test_frozen_batches_then_relevance_order(self):
        sha = "a" * 64

        def package(sid, n):
            pid = "p-" + f"{n:024x}"
            key = json.dumps(["1.0.0", sid, "ACTIONABLE_SIGNAL", [pid]], separators=(",", ":")) + "\n"
            return {"schemaVersion": "1.0.0", "packageId": "rq-" + md.digest(key.encode())[:32],
                    "priority": "ACTIONABLE_SIGNAL", "status": "UNREVIEWED", "sourceId": sid,
                    "sourceSha256": sha, "authority": "LEGISLATION", "extractionStatus": "EXTRACTED",
                    "regulatoryTopicHints": [], "candidateCount": 1,
                    "passages": [{"passageId": pid, "sourceId": sid, "sourceSha256": sha,
                                  "candidateIds": ["k-" + f"{n:032x}"]}]}

        # Queue order: alphabetical, as legal-review.py produces it.
        packages = [package("alpha-chemicals", 1), package("alpha-chemicals", 2),
                    package("beta-unmapped", 3), package("zeta-attendance", 4)]
        coverage = {"batchSize": 20, "packageCount": 4, "matchedPassages": 4, "candidateCount": 4,
                    "indexedPassageCount": 4, "registeredSourceCount": 3, "packagesByPriority": {"ACTIONABLE_SIGNAL": 4}}
        frozen_ids = [packages[1]["packageId"]]
        order = {"schemaVersion": "1.0.0",
                 "frozen": {"p1": [{"batchIdentity": "rb-" + md.digest("\n".join(frozen_ids).encode())[:24],
                                    "packageIds": frozen_ids}]},
                 "relevance": [{"id": "attendance", "label": "Attendance", "tickets": "BE2", "sourcePrefixes": ["zeta-"]},
                               {"id": "chemicals", "label": "Chemicals", "tickets": "BC40", "sourcePrefixes": ["alpha-"]}],
                 "unmatched": {"id": "other", "label": "Other"}}
        with tempfile.TemporaryDirectory() as temp:
            root = pathlib.Path(temp)
            (root / "packages.jsonl").write_text("".join(json.dumps(p) + "\n" for p in packages))
            (root / "coverage.json").write_text(json.dumps(coverage))
            (root / "order.json").write_text(json.dumps(order))
            out = root / "md"
            self.assertEqual(md.build(root, out, batch_size=1, order_path=root / "order.json"), 4)
            pages = [(out / f"legal-research-p1-{n:03d}.md").read_text() for n in range(1, 5)]
            # The frozen batch stays first and carries no relevance line, then attendance, chemicals, other.
            self.assertIn(packages[1]["packageId"], pages[0])
            self.assertNotIn("Product relevance", pages[0])
            for page, pkg, label in zip(pages[1:], [packages[3], packages[0], packages[2]], ["Attendance", "Chemicals", "Other"]):
                self.assertIn(pkg["packageId"], page)
                self.assertIn(f"Product relevance: {label}.", page)
            self.assertIn("frozen (assigned before relevance ordering)", (out / "README.md").read_text())
            # A frozen package that left the queue stops the render instead of silently renumbering.
            gone = [packages[0]]
            (root / "packages.jsonl").write_text(json.dumps(gone[0]) + "\n")
            coverage.update(packageCount=1, matchedPassages=1, candidateCount=1, packagesByPriority={"ACTIONABLE_SIGNAL": 1})
            (root / "coverage.json").write_text(json.dumps(coverage))
            with self.assertRaisesRegex(ValueError, "frozen batch"):
                md.build(root, out, batch_size=1, order_path=root / "order.json")
            # Deliberate reconciliation preserves all published numbers and appends new work.
            self.assertEqual(md.build(root, out, batch_size=1, order_path=root / "order.json", history_path=out), 4)
            self.assertIn(md.RETIRED_NOTE, (out / "legal-research-p1-001.md").read_text())
            self.assertIn(packages[1]["packageId"], (out / "legal-research-p1-001.md").read_text())
            self.assertIn(packages[0]["packageId"], (out / "legal-research-p1-003.md").read_text())
            self.assertNotIn(md.RETIRED_NOTE, (out / "legal-research-p1-003.md").read_text())
            self.assertIn("Retired historical package IDs: 3", (out / "reconciliation.md").read_text())
            self.assertEqual(md.build(root, out, batch_size=1, order_path=root / "order.json", history_path=out, check=True), 4)
            # A replacement with the same exact passage in another priority is new work, not a transfer.
            replacement = package("alpha-chemicals", 2)
            replacement["priority"] = "STRUCTURAL_SIGNAL"
            key = json.dumps(["1.0.0", replacement["sourceId"], replacement["priority"],
                              [replacement["passages"][0]["passageId"]]], separators=(",", ":")) + "\\n"
            replacement["packageId"] = "rq-" + md.digest(key.encode())[:32]
            (root / "packages.jsonl").write_text(json.dumps(gone[0]) + "\\n" + json.dumps(replacement) + "\\n")
            coverage.update(packageCount=2, matchedPassages=2, candidateCount=2,
                            packagesByPriority={"ACTIONABLE_SIGNAL": 1, "STRUCTURAL_SIGNAL": 1})
            (root / "coverage.json").write_text(json.dumps(coverage))
            self.assertEqual(md.build(root, out, batch_size=1, order_path=root / "order.json", history_path=out), 5)
            self.assertIn(replacement["packageId"], (out / "legal-research-p2-001.md").read_text())
            self.assertIn(replacement["packageId"], (out / "reconciliation.md").read_text())
            self.assertEqual(md.build(root, out, batch_size=1, order_path=root / "order.json", history_path=out, check=True), 5)
            # A frozen batch whose identity does not bind its package IDs is rejected.
            order["frozen"]["p1"][0]["batchIdentity"] = "rb-" + "0" * 24
            (root / "order.json").write_text(json.dumps(order))
            with self.assertRaisesRegex(ValueError, "invalid frozen"):
                md.build(root, out, batch_size=1, order_path=root / "order.json")

    def test_repository_research_order_is_valid(self):
        order = md.load_order(md.ORDER, 10)
        self.assertEqual(len(order["frozen"]["p1"]), 20)


if __name__ == "__main__":
    unittest.main()
