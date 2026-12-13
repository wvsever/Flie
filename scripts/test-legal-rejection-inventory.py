#!/usr/bin/env python3
"""LR7-A compatibility and determinism fixtures (no model or external service)."""
import copy
import hashlib
import json
import pathlib
import tempfile
import unittest

from legalfactory import queue, rejection_inventory as inv


class InventoryTests(unittest.TestCase):
    def make(self, root, reverse=False):
        reg = "REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"
        ids = ["lk-00000001-0000-4000-8000-000000000000", "lk-00000002-0000-4000-8000-000000000000"]
        props = []
        for i, pid in enumerate(ids):
            p = {"id": pid, "schemaVersion": "1.1.0", "kind": "obligation", "title": "Construction record",
                 "regulatoryIds": [reg], "evidence": [], "actor": {"text": "Authority", "evidenceIds": []},
                 "action": {"text": "Acts", "evidenceIds": []}, "limitations": []}
            digest = queue.review_module().proposition_digest(p)
            p["review"] = {"decision": "REJECTED" if i == 0 else "RESEARCH_REVIEWED",
                           "reviewer": "legacy", "reviewedOn": "2026-12-10", "registerId": reg,
                           "propositionSha256": digest, "notes": "Not relevant to the product.",
                           "originalChecked": True, "applicabilityChecked": True}
            props.append(p)
        folder = root / queue.PROP_DIR
        folder.mkdir(parents=True)
        for p in (reversed(props) if reverse else props):
            (folder / (p["id"] + ".json")).write_text(json.dumps(p), encoding="utf-8")
        return props

    def test_digest_legacy_and_migrated(self):
        review = queue.review_module()
        p = {"id": "test", "schemaVersion": "1.1.0", "evidence": [], "title": "test"}
        expected = hashlib.sha256(b'{"evidence":[],"id":"test","title":"test"}\n').hexdigest()
        self.assertEqual(expected, review.proposition_digest(p))
        migrated = {**p, "schemaVersion": "1.2.0", "priority": {"level": "P0"},
                    "lifecycle": {"state": "SUPERSEDED"}, "review": {"decision": "REJECTED"},
                    "secondOpinions": []}
        self.assertEqual(expected, review.proposition_digest(migrated))
        self.assertNotEqual(expected, review.proposition_digest({**migrated, "title": "changed"}))

    def test_read_only_and_unknown(self):
        with tempfile.TemporaryDirectory() as d:
            root = pathlib.Path(d)
            self.make(root)
            before = {p: p.read_bytes() for p in root.rglob("*.json")}
            a = inv.build(root, "a" * 40)
            b = inv.build(root, "a" * 40)
            self.assertEqual(inv.stable(a), inv.stable(b))
            self.assertEqual(inv.markdown(a), inv.markdown(b))
            self.assertEqual(before, {p: p.read_bytes() for p in root.rglob("*.json")})
            self.assertEqual(a["summary"]["propositions"], 2)
            self.assertEqual(a["summary"]["rejected"], 1)
            row = a["records"][0]
            self.assertEqual(row["formalReviewDigestMatch"], "CURRENT")
            self.assertEqual(row["qualityDimensions"]["correctness"], "UNVERIFIED")
            self.assertEqual(row["productRelevance"]["construction"]["value"], "UNKNOWN")
            self.assertEqual(row["retrievalMode"], "RESTRICTED")
            self.assertEqual(row["independentAssessment"], "NOT_PERFORMED")
            self.assertIn("OUTSIDE_PRODUCT_SCOPE", [c["code"] for c in row["candidateReasons"]])

    def test_unknown_reason_and_stale_review(self):
        p = {"review": {"notes": "Unclear.", "propositionSha256": "d"}, "evidence": [{"id": "e1"}]}
        self.assertEqual(inv._suggestions(p, [], "d", [], [])[0]["code"], "UNKNOWN")
        self.assertEqual({c["code"] for c in inv._suggestions(p, [], "different", [], [])}, {"STALE_REVIEW", "UNKNOWN"})

    def test_legacy_scope_note_is_suggestion_only(self):
        p = {"review": {"notes": "Rejected as of no use to a company running Flie; not rejected as wrong.",
                        "propositionSha256": "d"}, "evidence": [{"id": "e1"}]}
        self.assertEqual({c["code"] for c in inv._suggestions(p, [], "d", [], [])}, {"OUTSIDE_PRODUCT_SCOPE"})
        self.assertEqual(inv._domain_signals(p)["construction"]["value"], "UNKNOWN")

    def test_stale_findings_not_projected(self):
        p = {"review": {"notes": "Unclear.", "propositionSha256": "d"}, "evidence": [{"id": "e1"}]}
        history = [{"reference": "old.json", "item": {"inputSha256": "old", "findings":
                    [{"id": "f1", "code": "MODALITY", "resolution": "OPEN"}]}}]
        self.assertEqual(inv._suggestions(p, history, "d", [], [])[0]["code"], "UNKNOWN")


if __name__ == "__main__":
    unittest.main()
