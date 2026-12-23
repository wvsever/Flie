"""Fast synthetic tests for the structured legal document export."""
import importlib.util
import json
import pathlib
import tempfile
import unittest
from unittest.mock import patch

spec = importlib.util.spec_from_file_location("legal_json", pathlib.Path(__file__).with_name("legal-json.py"))
export = importlib.util.module_from_spec(spec)
spec.loader.exec_module(export)


class LegalJsonTests(unittest.TestCase):
    def fixture(self, root, filename, raw):
        source = {"id": "sample", "file": filename, "sha256": export.digest(raw),
                  "title": "Synthetic", "authority": "LEGISLATION", "status": "VERIFIED"}
        path = root / "legal-sources" / filename
        path.parent.mkdir(exist_ok=True)
        path.write_bytes(raw)
        blocks, _, state = export.index.load_source(root, source)
        rows = export.index.passages(source, blocks)
        meta = {**source, "extraction": state, "passages": len(rows), "topics": []}
        return source, meta, rows

    def test_exact_index_and_text(self):
        with tempfile.TemporaryDirectory() as temp:
            root = pathlib.Path(temp)
            source, meta, rows = self.fixture(root, "sample.html",
                b"<p>Art. 1. Example.</p><p>Second line.</p><table><tr><th>Rate</th><td colspan='2'>42</td></tr></table>")
            result = export.make_document(root, source, meta, rows, "test")
            self.assertEqual([p["id"] for p in result["passages"]], [r["id"] for r in rows])
            self.assertIn("Second line.", result["passages"][0]["text"])
            self.assertEqual(result["supplemental"]["tables"][0]["rows"][0][1]["colSpan"], "2")
            self.assertEqual(result["extraction"]["reviewStatus"], "UNREVIEWED")
            result["passages"][0]["text"] = "corrupted"
            with self.assertRaises(ValueError):
                export.validate(result, source, meta, rows, "test")

    def test_corrected_encoding_exports_the_first_extraction_beside_the_text(self):
        with tempfile.TemporaryDirectory() as temp:
            root = pathlib.Path(temp)
            source, meta, rows = self.fixture(root, "sample.html",
                b"<meta charset='iso-8859-1'><p>Art. 1. Priv\xe9.</p><table><tr><td>\xa7 2</td></tr></table>")
            result = export.make_document(root, source, meta, rows, "test")
            self.assertEqual(result["passages"][0]["text"], "Art. 1. Priv\u00e9.\n\u00a7 2")
            self.assertEqual(result["passages"][0]["historicalText"], "Art. 1. Priv\ufffd.\n\ufffd 2")
            self.assertEqual(result["supplemental"]["tables"][0]["rows"][0][0]["text"], "\u00a7 2")
            source, meta, rows = self.fixture(root, "sample.html", b"<p>Art. 1. Example.</p>")
            self.assertNotIn("historicalText", export.make_document(root, source, meta, rows, "test")["passages"][0])

    def test_native_publisher_versions(self):
        raw = json.dumps({"Inhoud": {"ArtikelVersies": [{"ArtikelVersie": {
            "ArtikelNummer": "2", "Id": 10, "Tekst": "<p>Example</p>", "StartDatum": "2026-01-01"}}],
            "ToekomstigeArtikelVersies": [{"example": "future metadata"}]}}).encode()
        with tempfile.TemporaryDirectory() as temp:
            root = pathlib.Path(temp)
            source, meta, rows = self.fixture(root, "sample.json", raw)
            result = export.make_document(root, source, meta, rows, "test")
            self.assertEqual(result["passages"][0]["versionId"], "10")
            self.assertEqual(result["supplemental"]["publisherStructure"], json.loads(raw))

    def test_missing_source_is_not_silently_removed(self):
        source = {"id": "sample", "title": "Synthetic", "authority": "LEGISLATION", "status": "PENDING_PUBLICATION"}
        meta = {"extraction": "NO_COPY", "passages": 0, "topics": []}
        result = export.make_document(pathlib.Path("."), source, meta, [], "test")
        self.assertEqual(result["passages"], [])
        self.assertEqual(result["extraction"]["indexStatus"], "NO_COPY")

    def test_incremental_rebuild_and_hash_failure(self):
        with tempfile.TemporaryDirectory() as temp:
            root = pathlib.Path(temp)
            source, meta, rows = self.fixture(root, "sample.txt", b"Art. 1. Example\nSecond line\n")
            generated = root / "docs/legal-knowledge/generated"
            generated.mkdir(parents=True)
            (generated / "sources.jsonl").write_bytes(export.encoded(meta))
            (generated / "passages").mkdir()
            (generated / "passages" / (source["id"] + ".jsonl")).write_bytes(b"".join(export.encoded(r) for r in rows))
            with patch.object(export.index, "manifest", return_value=[source]), patch.object(export, "tool_fingerprint", return_value="test"):
                out = root / "output"
                first = export.build(root, out)
                with patch.object(export, "make_document", side_effect=AssertionError("unexpected rebuild")):
                    self.assertEqual(first, export.build(root, out))
                file = out / "shard-0-of-1/documents/sample.json"
                file.write_text("{}")
                self.assertEqual(first, export.build(root, out))
                (root / "legal-sources/sample.txt").write_text("changed")
                with self.assertRaises(ValueError):
                    export.build(root, out)


if __name__ == "__main__":
    unittest.main()
