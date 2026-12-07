"""Synthetic evidence, stale review and queue coverage tests."""
import copy
import importlib.util
import pathlib
import tempfile
import unittest

spec = importlib.util.spec_from_file_location("legal_review", pathlib.Path(__file__).with_name("legal-review.py"))
review = importlib.util.module_from_spec(spec)
spec.loader.exec_module(review)


def fixture():
    sid, sha, pid = "synthetic", "a" * 64, "p-" + "b" * 24
    reg = "REG-12345678-1234-4234-8234-123456789abc"
    source = {"id": sid, "sha256": sha, "authority": "LEGISLATION", "status": "VERIFIED",
              "extraction": "EXTRACTED", "topics": [reg]}
    p = {"id": pid, "source": sid, "sourceSha256": sha, "article": "Art. 1", "paragraph": "",
         "versionId": "123", "versionStart": "2026-01-01", "versionEnd": "", "locator": "line 1", "firstBlock": 1}
    proposal = {"schemaVersion": "1.0.0", "id": "lk-12345678-1234-4234-8234-123456789abc",
        "kind": "obligation", "title": "Synthetic", "jurisdiction": "UNKNOWN", "regulatoryIds": [reg],
        "evidence": [{"id": "e1", "sourceId": sid, "sourceSha256": sha, "passageId": pid,
                      "versionId": "123", "quote": "The worker must report."}],
        "actor": {"text": "Worker", "evidenceIds": ["e1"]},
        "action": {"text": "Report", "evidenceIds": ["e1"]},
        "conditions": [], "exceptions": [], "timing": [], "quantities": [],
        "limitations": ["Synthetic only."], "review": None}
    return source, p, reg, proposal


class ReviewTests(unittest.TestCase):
    def test_exact_quote_and_stale_review(self):
        source, p, reg, proposal = fixture()
        args = ({source["id"]: source}, {p["id"]: p}, {reg}, lambda sid, pid: "The worker must report.")
        self.assertEqual(review.validate(proposal, *args), "PROPOSED")
        bad = copy.deepcopy(proposal)
        bad["evidence"][0]["quote"] = "The worker may report."
        with self.assertRaises(ValueError):
            review.validate(bad, *args)
        bad = copy.deepcopy(proposal)
        bad["evidence"][0]["sourceSha256"] = "c" * 64
        with self.assertRaises(ValueError):
            review.validate(bad, *args)
        bad = copy.deepcopy(proposal)
        bad["conditions"] = [{"text": "Invented", "evidenceIds": ["e9"]}]
        with self.assertRaises(ValueError):
            review.validate(bad, *args)
        proposal["review"] = {"decision": "RESEARCH_REVIEWED", "reviewer": "synthetic reviewer",
            "reviewedOn": "2020-01-01", "registerId": reg, "propositionSha256": review.proposition_digest(proposal),
            "originalChecked": True, "applicabilityChecked": True, "notes": "Synthetic only."}
        self.assertEqual(review.validate(proposal, *args), "RESEARCH_REVIEWED")
        proposal["action"]["text"] = "Different action"
        with self.assertRaises(ValueError):
            review.validate(proposal, *args)

    def test_queue_groups_all_candidates_and_detects_missing(self):
        source, p, _, _ = fixture()
        with tempfile.TemporaryDirectory() as temp:
            root = pathlib.Path(temp)
            idx = root / "index"
            review.write(idx / "sources.jsonl", review.encoded(source))
            review.write(idx / "search-index.jsonl", review.encoded(p))
            shard = root / "shards/legal-knowledge-shard-0"
            candidates = [{"id": "k-" + ch * 32, "sourceId": source["id"], "sourceSha256": source["sha256"],
                           "passageId": p["id"], "kind": kind, "reviewStatus": "UNREVIEWED",
                           "signal": kind, "context": "synthetic"}
                          for ch, kind in [("a", "obligation"), ("b", "deadline")]]
            raw = b"".join(review.encoded(c) for c in candidates)
            review.write(shard / "candidates.jsonl", raw)
            review.write(shard / "manifest.json", review.encoded({"shard": 0, "shards": 1,
                "candidateCount": 2, "candidateSha256": review.digest(raw)}))
            coverage = root / "coverage.json"
            review.write(coverage, review.encoded({"reviewStatus": "UNREVIEWED", "method": "LEXICAL_SIGNAL",
                "sourceCount": 1, "passageCount": 1, "matchedPassages": 1, "candidateCount": 2,
                "byKind": {"obligation": 1, "deadline": 1}}))
            out = root / "out"
            report = review.queue(root / "shards", coverage, idx, out)
            self.assertEqual(report["packageCount"], 1)
            packages = list(review.rows(out / "packages.jsonl"))
            self.assertEqual(len(packages[0]["passages"]), 1)
            self.assertEqual(packages[0]["priority"], "ACTIONABLE_SIGNAL")
            self.assertEqual(len(packages[0]["passages"][0]["candidateIds"]), 2)
            self.assertEqual(report, review.queue(root / "shards", coverage, idx, out))
            (shard / "candidates.jsonl").write_text("{}\n")
            with self.assertRaises(ValueError):
                review.queue(root / "shards", coverage, idx, out)


if __name__ == "__main__":
    unittest.main()
