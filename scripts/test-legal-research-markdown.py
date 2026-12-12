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
        order = {"schemaVersion": md.ORDER_VERSION,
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
            # A frozen batch whose identity does not bind its package IDs is rejected.
            order["frozen"]["p1"][0]["batchIdentity"] = "rb-" + "0" * 24
            (root / "order.json").write_text(json.dumps(order))
            with self.assertRaisesRegex(ValueError, "invalid frozen"):
                md.build(root, out, batch_size=1, order_path=root / "order.json")

    def test_freeze_withdrawn_and_relevance_ordered_batches(self):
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

        def write(root, packages, order):
            coverage = {"batchSize": 20, "packageCount": len(packages), "matchedPassages": len(packages),
                        "candidateCount": len(packages), "packagesByPriority": {"ACTIONABLE_SIGNAL": len(packages)}}
            (root / "packages.jsonl").write_text("".join(json.dumps(p) + "\n" for p in packages))
            (root / "coverage.json").write_text(json.dumps(coverage))
            (root / "order.json").write_text(json.dumps(order))

        packages = [package("alpha-chemicals", 1), package("zeta-attendance", 2)]
        order = {"schemaVersion": md.ORDER_VERSION, "frozen": {},
                 "relevance": [{"id": "attendance", "label": "Attendance", "tickets": "BE2", "sourcePrefixes": ["zeta-"]},
                               {"id": "chemicals", "label": "Chemicals", "tickets": "BC40", "sourcePrefixes": ["alpha-"]}],
                 "unmatched": {"id": "other", "label": "Other"}}
        with tempfile.TemporaryDirectory() as temp:
            root, out = pathlib.Path(temp), pathlib.Path(temp) / "md"
            write(root, packages, order)
            with self.assertRaises(ValueError):
                md.build(root, out, batch_size=1, order_path=root / "order.json", check=True, freeze_order=True)
            md.build(root, out, batch_size=1, order_path=root / "order.json", freeze_order=True)
            frozen = json.loads((root / "order.json").read_text())["frozen"]["p1"]
            self.assertEqual([b["packageIds"] for b in frozen], [[packages[1]["packageId"]], [packages[0]["packageId"]]])
            self.assertTrue(all(b["relevanceOrdered"] for b in frozen))
            before = [(out / f"legal-research-p1-00{n}.md").read_text() for n in (1, 2)]
            # A new, more relevant package follows the frozen batches instead of renumbering them.
            packages.append(package("zeta-attendance", 3))
            order["frozen"]["p1"] = frozen
            write(root, packages, order)
            self.assertEqual(md.build(root, out, batch_size=1, order_path=root / "order.json"), 3)
            self.assertEqual([(out / f"legal-research-p1-00{n}.md").read_text() for n in (1, 2)], before)
            self.assertIn(packages[2]["packageId"], (out / "legal-research-p1-003.md").read_text())
            self.assertIn("Product relevance: Attendance.", before[0])
            # A package that left the queue for good is withdrawn: the batch keeps its number and lists it.
            gone = packages.pop(0)
            order["frozen"]["p1"][1] = {"batchIdentity": md.batch_identity([gone["packageId"]]), "packageIds": [],
                                        "relevanceOrdered": True,
                                        "withdrawn": {"packageIds": [gone["packageId"]], "note": "Source re-archived."}}
            write(root, packages, order)
            self.assertEqual(md.build(root, out, batch_size=1, order_path=root / "order.json"), 3)
            page = (out / "legal-research-p1-002.md").read_text()
            self.assertIn("## Withdrawn packages", page)
            self.assertIn(gone["packageId"], page)
            self.assertIn("Nothing to claim", page)
            self.assertIn("1 withdrawn", (out / "README.md").read_text())
            # A withdrawn package that comes back, or a withdrawal without a note, is rejected.
            write(root, packages + [gone], order)
            with self.assertRaisesRegex(ValueError, "in the queue again"):
                md.build(root, out, batch_size=1, order_path=root / "order.json")
            order["frozen"]["p1"][1]["withdrawn"]["note"] = " "
            write(root, packages, order)
            with self.assertRaisesRegex(ValueError, "invalid frozen"):
                md.build(root, out, batch_size=1, order_path=root / "order.json")


    def test_all_drift_is_reported_without_mutating_order(self):
        missing = ["rq-" + "a" * 32, "rq-" + "b" * 32]
        returned = "rq-" + "c" * 32
        current = "rq-" + "d" * 32
        order = {"frozen": {"p1": [
            {"batchIdentity": md.batch_identity(missing), "packageIds": missing},
            {"batchIdentity": md.batch_identity([returned]), "packageIds": [],
             "withdrawn": {"packageIds": [returned], "note": "Historical source."}}],
            "p2": [{"batchIdentity": md.batch_identity([current]), "packageIds": [current]}]}}
        grouped = {"p1": [{"packageId": returned}], "p2": [{"packageId": current}], "p3": []}
        before = json.dumps(order, sort_keys=True)
        with tempfile.TemporaryDirectory() as temp:
            path = pathlib.Path(temp) / "drift.json"
            with self.assertRaisesRegex(ValueError, "frozen batch drift") as failure:
                md.require_current_order(grouped, order, path)
            for pid in missing + [returned]:
                self.assertIn(pid, str(failure.exception))
            report = json.loads(path.read_text())
            self.assertEqual(report["affectedBatchCount"], 2)
            self.assertEqual(report["missingPackageCount"], 2)
            self.assertEqual(report["returnedPackageCount"], 1)
            self.assertEqual(report["batches"][0]["missingPackageIds"], missing)
            self.assertEqual(report["batches"][1]["returnedPackageIds"], [returned])
            self.assertEqual(before, json.dumps(order, sort_keys=True))
            grouped["p1"] = [{"packageId": pid} for pid in missing]
            md.require_current_order(grouped, order, path)
            self.assertEqual(json.loads(path.read_text())["affectedBatchCount"], 0)


    def test_repository_research_order_is_valid(self):
        order = md.load_order(md.ORDER, 10)
        self.assertEqual([b.get("relevanceOrdered", False) for b in order["frozen"]["p1"][:21]], [False] * 20 + [True])
        self.assertTrue(all(b.get("relevanceOrdered") for t in ("p2", "p3") for b in order["frozen"][t]))


if __name__ == "__main__":
    unittest.main()
