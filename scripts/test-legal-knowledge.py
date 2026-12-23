"""Synthetic, offline candidate and coverage tests."""
import importlib.util
import pathlib
import tempfile
import unittest

spec = importlib.util.spec_from_file_location("legal_knowledge", pathlib.Path(__file__).with_name("legal-knowledge.py"))
knowledge = importlib.util.module_from_spec(spec)
spec.loader.exec_module(knowledge)


def fixture(text):
    p = {"id": "p-" + "a" * 24, "source": "synthetic", "sourceSha256": "b" * 64,
         "authority": "LEGISLATION", "status": "VERIFIED", "article": "Art. 1", "paragraph": "§ 1",
         "versionId": "123", "versionStart": "2026-01-01", "versionEnd": "", "locator": "text line 1",
         "text": text}
    d = {"schemaVersion": "1.0.0", "documentId": "synthetic",
         "source": {"id": "synthetic", "sha256": p["sourceSha256"], "authority": p["authority"], "status": p["status"]},
         "extraction": {"indexStatus": "EXTRACTED", "reviewStatus": "UNREVIEWED"}, "passages": [p]}
    return d, p


class KnowledgeTests(unittest.TestCase):
    def test_multilingual_signals_and_exact_evidence(self):
        d, p = fixture("Één werkgever moet binnen 5 dagen betalen, tenzij vrijgesteld. "
                       "Il est interdit de payer moins de 50 euros. Der Betrieb muss innerhalb von 3 Tagen melden. "
                       "The employer shall not pay; see article 12. De premie wordt opgeheven.")
        candidates = list(knowledge.extract(d))
        self.assertEqual(candidates, list(knowledge.extract(d)))
        kinds = {c["kind"] for c in candidates}
        self.assertTrue({"obligation", "prohibition", "deadline", "exception", "threshold", "reference",
                         "financial", "amendment"} <= kinds)
        self.assertTrue({"nl", "fr", "de", "en"} <= {c["signalLanguage"] for c in candidates})
        self.assertEqual(len({c["id"] for c in candidates}), len(candidates))
        for c in candidates:
            knowledge.validate_candidate(c, d, p)
            self.assertEqual(c["signal"], p["text"][c["start"]:c["end"]])
        corrupted = dict(candidates[0], context="not original wording")
        with self.assertRaises(ValueError):
            knowledge.validate_candidate(corrupted, d, p)

    def test_corrected_encoding_changes_no_candidate(self):
        d, p = fixture("De premie is v\ufffd\ufffdr 5 dagen verplicht, zie artikel 12.")
        before = list(knowledge.extract(d))
        p["historicalText"], p["text"] = p["text"], "De premie is v\u00f3\u00f3r 5 dagen verplicht, zie artikel 12."
        self.assertEqual(list(knowledge.extract(d)), before)
        for c in before:
            knowledge.validate_candidate(c, d, p)
        del p["historicalText"]
        self.assertNotEqual(list(knowledge.extract(d)), before)

    def test_no_invented_signal_and_version_bound_identity(self):
        d, p = fixture("Unrelated text.")
        self.assertEqual(list(knowledge.extract(d)), [])
        d, p = fixture("The worker must report.")
        old = list(knowledge.extract(d))[0]["id"]
        p["id"] = "p-" + "c" * 24
        self.assertNotEqual(old, list(knowledge.extract(d))[0]["id"])

    def test_shard_coverage_and_tamper_detection(self):
        d, p = fixture("De werkgever moet binnen 5 dagen melden.")
        with tempfile.TemporaryDirectory() as temp:
            root = pathlib.Path(temp)
            source = root / "input"
            raw = knowledge.encoded(d)
            knowledge.write(source / "documents/synthetic.json", raw)
            rec = {"documentId": "synthetic", "path": "documents/synthetic.json",
                   "sha256": knowledge.digest(raw), "sourceSha256": p["sourceSha256"],
                   "indexStatus": "EXTRACTED", "passages": 1}
            knowledge.write(source / "manifest.json", knowledge.encoded(
                {"schemaVersion": "1.0.0", "shard": 0, "shards": 1, "documents": [rec],
                 "sourceCount": 1, "passageCount": 1}))
            index = root / "index"
            knowledge.write(index / "sources.jsonl", knowledge.encoded(
                {"id": "synthetic", "sha256": p["sourceSha256"], "authority": p["authority"], "status": p["status"],
                 "passages": 1, "extraction": "EXTRACTED"}))
            knowledge.write(index / "passages/synthetic.jsonl", knowledge.encoded(p))
            output = root / "shards/legal-knowledge-shard-0"
            first = knowledge.build(source, output)
            self.assertEqual(first, knowledge.build(source, output))
            report = knowledge.aggregate(root / "shards", root / "report", index, 1)
            self.assertEqual(report["sourceCount"], 1)
            self.assertEqual(report["matchedPassages"], 1)
            self.assertEqual(report["candidateCount"], 2)
            (output / "candidates.jsonl").write_text("{}\n")
            with self.assertRaises(ValueError):
                knowledge.aggregate(root / "shards", root / "report", index, 1)
            (source / "documents/synthetic.json").write_text("{}\n")
            with self.assertRaises(ValueError):
                knowledge.build(source, output)


if __name__ == "__main__":
    unittest.main()
