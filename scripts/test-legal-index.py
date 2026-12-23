"""Synthetic extraction and navigation regression tests, no network or legal assumptions."""
import importlib.util
import json
import pathlib
import sys
import tempfile
import unittest
import zipfile
from unittest.mock import patch

path = pathlib.Path(__file__).with_name("legal-index.py")
spec = importlib.util.spec_from_file_location("legal_index", path)
index = importlib.util.module_from_spec(spec)
sys.modules[spec.name] = index
spec.loader.exec_module(index)


class LegalIndexTests(unittest.TestCase):
    def source(self, **fields):
        return dict(id="synthetic", title="Example", authority="LEGISLATION",
                    status="VERIFIED", sha256="a" * 64, **fields)

    def test_batch_passage_rendering_extracts_once_and_matches_single(self):
        source = self.source()
        blocks = index.html_blocks("<p>Art. 1. First.</p><p>Art. 2. Second.</p>")
        ids = [row["id"] for row in index.passages(source, blocks)]
        self.assertEqual(len(ids), 2)
        with patch.object(index, "manifest", return_value=[source]), \
                patch.object(index, "load_source", return_value=(blocks, None, None)) as load:
            batch = index.render_passages(None, source["id"], ids)
            self.assertEqual(load.call_count, 1)
            for pid in ids:
                self.assertEqual(batch[pid], index.render_passages(None, source["id"], [pid])[pid])
            with self.assertRaisesRegex(ValueError, "passage not found"):
                index.render_passages(None, source["id"], [ids[0], "p-" + "0" * 24])
            with self.assertRaises(ValueError):
                index.render_passages(None, source["id"], [ids[0], ids[0]])

    def test_topics_use_exact_source_tokens(self):
        with tempfile.TemporaryDirectory() as temp:
            root = pathlib.Path(temp)
            (root / "docs").mkdir()
            ident = "REG-" + "a" * 36
            (root / "docs/regulations-details.md").write_text(
                f"## {ident}\n**Example**\n(act) act-2025 prefix-act act-2025-x éacté ACT\n",
                encoding="utf-8")
            topics, links = index.topics_for(root, [{"id": "act"}, {"id": "act-2025"}, {"id": "missing"}])
            self.assertEqual(topics[ident], ("Example", ["act", "act-2025"]))
            self.assertEqual(links["act"], [ident])
            self.assertNotIn("missing", links)

    def test_ordered_load_preserves_all_results_and_propagates_failures(self):
        sources = list(range(20))
        with patch.object(index, "WORKERS", 2), patch.object(index, "load_source",
                side_effect=lambda root, source: source * 2):
            self.assertEqual(list(index.ordered_load(None, sources)), [s * 2 for s in sources])
            self.assertEqual(list(index.ordered_load(None, [])), [])
        def fail(root, source):
            if source == 3:
                raise ValueError("synthetic extraction failure")
            return source
        with patch.object(index, "WORKERS", 2), patch.object(index, "load_source", side_effect=fail):
            with self.assertRaisesRegex(ValueError, "synthetic extraction failure"):
                list(index.ordered_load(None, sources))

    def test_per_source_passages_roundtrip_and_stale_file(self):
        with tempfile.TemporaryDirectory() as temp:
            out = pathlib.Path(temp)
            row = {"id": "p-" + "0" * 24, "article": "Art. 1", "kind": "text-range"}
            files = {"sources.jsonl": index.jsonline({"id": "synthetic", "sha256": "a" * 64,
                                                      "authority": "LEGISLATION", "status": "VERIFIED"}) + "\n",
                     "passages/synthetic.jsonl": index.jsonline(row) + "\n"}
            self.assertEqual(index.sync(files, out, False), 0)
            self.assertEqual(index.sync(files, out, True), 0)
            full = list(index.read_passages(out))
            self.assertEqual(full[0]["source"], "synthetic")
            self.assertEqual(full[0]["sourceSha256"], "a" * 64)
            self.assertEqual((full[0]["authority"], full[0]["status"]), ("LEGISLATION", "VERIFIED"))
            (out / "passages/removed.jsonl").write_text("{}\n")
            with patch("sys.stderr"):
                self.assertEqual(index.sync(files, out, True), 1)
                self.assertEqual(index.sync(files, out, False), 0)
            self.assertFalse((out / "passages/removed.jsonl").exists())

    def test_html_article_and_paragraph(self):
        blocks = index.html_blocks("<head><title>hidden</title></head><p>Art. 30bis. § 1. First.</p>\n<p>§ 2. Second.</p><script>hidden</script><p>Art. 31. Last.</p>")
        self.assertEqual(len(blocks), 3)
        rows = index.passages(self.source(), blocks)
        self.assertEqual([(r["article"], r["paragraph"]) for r in rows],
                         [("Art. 30bis", "§ 1"), ("Art. 30bis", "§ 2"), ("Art. 31", "")])
        self.assertEqual(rows[1]["line"], 2)
        self.assertEqual(rows, index.passages(self.source(), blocks))
        self.assertNotEqual(rows[0]["id"], rows[1]["id"])

    def test_strict_html_dependency_decoding(self):
        for label, encoding in [("ISO-8859-1", "iso-8859-1"),
                                ("windows-1252", "cp1252"),
                                ("utf-8", "utf-8")]:
            with self.subTest(label=label):
                raw = (f'<meta charset="{label}"><p>Art. 7. Texte.</p>'
                       '<p>Overeenkomstig artikel 4, comité.</p>').encode(encoding)
                source = self.source()
                corrected = index.corrected_html_blocks(raw)
                self.assertIn("comité", corrected[-1].text)
                self.assertNotIn("\ufffd", corrected[-1].text)
                legacy = index.html_blocks(raw.decode("utf-8-sig", errors="replace"))
                self.assertEqual([row["id"] for row in index.passages(source, corrected)],
                                 [row["id"] for row in index.passages(source, legacy)])
        raw = (b'<meta http-equiv="Content-Type" content="text/html; charset=ISO-8859-1">'
               b'<p>caf\xe9</p>')
        self.assertIn("café", index.decode_archived_html(raw))
        self.assertEqual(index.decode_archived_html(b"<p>ASCII</p>"), "<p>ASCII</p>")
        self.assertIn("café", index.decode_archived_html(b"\xef\xbb\xbf<p>caf\xc3\xa9</p>"))
        self.assertIn("café", index.decode_archived_html(
            b'<!-- <meta charset="unknown"> --><p>caf\xc3\xa9</p>'))

    def test_strict_html_dependency_refuses_uncertain_text(self):
        cases = [
            (b'<meta charset="unknown"><p>example</p>', "unsupported"),
            (b'<meta charset="utf-8"><meta charset="latin1"><p>example</p>', "conflicting"),
            (b'\xef\xbb\xbf<meta charset="latin1"><p>example</p>', "conflicts"),
            (b'\xff\xfe<p>example</p>', "unsupported"),
            (b'<meta charset="latin1"><p>caf\xc3\xa9</p>', "ambiguous"),
            (b'<meta charset="latin1"><p>abc\x81</p>', "undefined in Windows-1252"),
            (b'<meta charset="latin1"><p>caf\xe9 l\xe2\x80\x99objet</p>', "UTF-8 sequences"),
            (b'<meta charset="latin1"><p>caf\xe9 \xc3\x89tat</p>', "UTF-8 sequences"),
            (b'<p>caf\xe9</p>', "utf-8"),
            (b'<meta charset="utf-8"><p>caf\xe9</p>', "utf-8"),
            (b'<p>&#65533;</p>', "replacement"),
        ]
        for raw, expected in cases:
            with self.subTest(raw=raw):
                with self.assertRaisesRegex(ValueError, expected):
                    index.corrected_html_blocks(raw)

    def test_latin1_label_with_windows_1252_punctuation_keeps_accents(self):
        # As on Official Gazette pages: one bullet byte must not cost every accent on the page.
        for label in ("ISO-8859-1", "latin1"):
            with self.subTest(label=label):
                raw = (f'<meta http-equiv="Content-Type" content="text/html; charset={label}">'
                       "<p>Art. 1. Één geïsoleerde kabel, 40 °C.</p><p>• “coördinatie” – 5 €</p>").encode("cp1252")
                blocks, notes = index.extract(pathlib.Path("test.html"), raw)
                self.assertEqual(notes, [])
                self.assertEqual([b.text for b in blocks],
                                 ["Art. 1. Één geïsoleerde kabel, 40 °C.", "• “coördinatie” – 5 €"])
                source, legacy = self.source(), index.html_blocks(index.historical_html(raw))
                self.assertEqual(index.passages(source, blocks), index.passages(source, legacy))

    def test_corrected_text_keeps_historical_ranges_ids_and_quotations(self):
        # Read as UTF-8, the section sign of "\u00a7 2." was lost and started no paragraph range.
        raw = (b'<meta charset="iso-8859-1"><h1>Comit\xe9</h1><p>Art. 7. Intro.</p>'
               b'<p>\xa7 2. Texte caf\xe9.</p>')
        with tempfile.TemporaryDirectory() as temp:
            root = pathlib.Path(temp)
            (root / "legal-sources").mkdir()
            (root / "docs/legal-knowledge/propositions").mkdir(parents=True)
            path = root / "legal-sources/synthetic.html"
            path.write_bytes(raw)
            source = dict(self.source(file=path.name), sha256=index.sha(raw))
            historical = index.html_blocks(index.historical_html(raw))
            expected = index.passages(source, historical)
            with patch.object(index, "CACHE", root / "cache"), patch.object(index, "manifest", return_value=[source]):
                for _ in ("extracted", "from cache"):
                    blocks, notes, state = index.load_source(root, source)
                    self.assertEqual((notes, state), ([], "EXTRACTED"))
                    self.assertEqual([b.text for b in blocks], ["Comit\u00e9", "Art. 7. Intro.", "\u00a7 2. Texte caf\u00e9."])
                    self.assertEqual(index.passages(source, blocks), expected)
                heading, article = (row["id"] for row in expected)
                self.assertIn("\u00a7 2. Texte caf\u00e9.", index.render_passages(root, "synthetic", [article])[article])
                self.assertNotIn("\ufffd", index.render_passages(root, "synthetic", [heading])[heading])
                binding = {"sourceId": "synthetic", "sourceSha256": source["sha256"], "passageId": article}
                (root / "docs/legal-knowledge/propositions/test.json").write_text(json.dumps({"evidence": [
                    {**binding, "quote": "caf\u00e9"}, {**binding, "quote": "caf\ufffd"}, {**binding, "quote": "cafe"}]}),
                    encoding="utf-8")
                report = index.audit_html_encodings(root)
                self.assertEqual(report["counts"], {"CORRECTED": 1})
                self.assertEqual((report["rows"][0]["historicalQuotations"],
                                  report["rows"][0]["unmatchedCurrentEvidence"]), (1, 1))
                self.assertNotIn("caf", json.dumps(report))
            self.assertEqual(path.read_bytes(), raw)

    def test_uncertain_encoding_is_reported_and_keeps_the_historical_text(self):
        for raw, reason in [("<meta charset='latin1'><p>v\ufffdr</p>".encode(), "need a new copy"),
                            (b"<p>caf\xe9</p>", "undeclared or invalid"),
                            (b"<meta charset='koi8-r'><p>caf\xe9</p>", "unsupported")]:
            with self.subTest(raw=raw):
                blocks, notes = index.extract(pathlib.Path("test.html"), raw)
                self.assertEqual(blocks, index.html_blocks(index.historical_html(raw)))
                self.assertEqual(len(notes), 1)
                self.assertTrue(notes[0].startswith(index.ENCODING_REVIEW))
                self.assertRegex(notes[0], reason)
        # A publisher's own mis-typed character in valid UTF-8 is no decoding doubt.
        self.assertEqual(index.extract(pathlib.Path("test.html"), "<p>l\u00e2\u0080\u0099objet</p>".encode())[1], [])

    def test_multilingual_article_candidates(self):
        for text, expected in [("Article premier. Le texte", "Art. premier"),
                               ("Artikel 4.2.1. Tekst", "Art. 4.2.1"),
                               ("Art. VI.3-27. Texte", "Art. VI.3-27"),
                               ("Artikel 5 Absatz 2", "Art. 5")]:
            row = index.passages(self.source(), [index.Block(text, "line 1")])[0]
            self.assertEqual(row["article"], expected)

    def test_versioned_json(self):
        versions = [{"ArtikelVersie": {"ArtikelNummer": "2.", "Id": 10,
                    "Tekst": "<p>§ 1. Old.</p>", "StartDatum": "2024-01-01"}},
                    {"ArtikelVersie": {"ArtikelNummer": "2.", "Id": 11,
                    "Tekst": "<p>§ 1. New.</p>", "StartDatum": "2026-01-01"}}]
        raw = json.dumps({"Inhoud": {"ArtikelVersies": versions}}).encode()
        blocks, _ = index.extract(pathlib.Path("test.json"), raw)
        rows = index.passages(self.source(), blocks)
        self.assertEqual([r["versionId"] for r in rows], ["10", "11"])
        self.assertEqual(rows[1]["versionStart"], "2026-01-01")
        self.assertIn("/ArtikelVersies/1/", rows[1]["locator"])

    def test_future_codex_versions_follow_current_ones(self):
        current = [{"ArtikelVersie": {"ArtikelNummer": "2.", "Id": 10, "Tekst": "<p>§ 1. Old.</p>",
                    "StartDatum": "2024-01-01T00:00:00", "EindDatum": "2026-12-31T00:00:00"}}]
        future = [{"ArtikelNummer": "2.", "Id": 11, "Tekst": "<p>§ 1. New.</p>",
                   "StartDatum": "2027-01-01T00:00:00", "EindDatum": None}]
        before, _ = index.extract(pathlib.Path("test.json"), json.dumps({"Inhoud": {"ArtikelVersies": current}}).encode())
        blocks, notes = index.extract(pathlib.Path("test.json"), json.dumps(
            {"Inhoud": {"ArtikelVersies": current, "ToekomstigeArtikelVersies": future}}).encode())
        rows = index.passages(self.source(), blocks)
        self.assertEqual(rows[0], index.passages(self.source(), before)[0])
        self.assertEqual((rows[1]["versionId"], rows[1]["versionStart"], rows[1]["versionEnd"]),
                         ("11", "2027-01-01T00:00:00", ""))
        self.assertIn("/ToekomstigeArtikelVersies/0/Tekst", rows[1]["locator"])
        self.assertTrue(any("Future Codex versions" in n for n in notes))

    def test_codex_text_version_dates(self):
        text = ("Besluit\nNumac 1\n\nINHOUDSTAFEL\n  ART. 1. (01/01/2019 - 10/12/2026)\n\nARTIKELEN\n\n"
                "ART. 1. (vanaf 2019-01-01 tot 2026-12-10)\n§ 1. Old rule.\n§ 2. More.\n"
                "BIJLAGE 1. (vanaf 2026-12-11)\nAnnex text.\nART 2. (vanaf )\nUndated text.\n")
        blocks, notes = index.extract(pathlib.Path("test.txt"), text.encode())
        self.assertTrue(any("Codex text" in n for n in notes))
        dates = {b.text: (b.start, b.end) for b in blocks}
        self.assertEqual(dates["INHOUDSTAFEL"], ("", ""))
        self.assertEqual(dates["§ 2. More."], ("2019-01-01", "2026-12-10"))
        self.assertEqual(dates["Annex text."], ("2026-12-11", ""))
        self.assertEqual(dates["Undated text."], ("", ""))
        rows = index.passages(self.source(), blocks)
        # Dates never change passage IDs.
        plain = [index.Block(b.text, b.where, line=b.line) for b in blocks]
        self.assertEqual([r["id"] for r in rows], [r["id"] for r in index.passages(self.source(), plain)])
        by_text = {blocks[r["firstBlock"] - 1].text: r for r in rows}
        self.assertEqual(by_text["§ 1. Old rule."]["versionEnd"], "2026-12-10")
        # The paragraph passage straddles the unsplit annex header: two versions, so no dates.
        straddling = by_text["§ 2. More."]
        self.assertEqual(straddling["lastBlock"] - straddling["firstBlock"], 2)
        self.assertEqual((straddling["versionStart"], straddling["versionEnd"]), ("", ""))
        plain_text, _ = index.extract(pathlib.Path("test.txt"), b"ART. 1. (vanaf 2019-01-01)\nText.\n")
        self.assertTrue(all(b.start == "" for b in plain_text))

    def test_single_codex_version_table_spans(self):
        table = ("<p>Bijlage 9.9.</p><table><tr><td>Afstand</td><td>groep 1</td><td>groep 2</td></tr>"
                 "<tr><td rowspan=\"2\">limiet</td><td>1) 3</td><td rowspan=\"2\">7,5</td></tr>"
                 "<tr><td>2) 5</td></tr><tr><td colspan=\"2\">noot</td><td>x</td></tr></table><p>Einde.</p>")
        raw = json.dumps({"Tekst": table, "ArtikelType": "BIJLAGE", "ArtikelNummer": "9.9.",
                          "Id": 12, "StartDatum": "2015-06-01T00:00:00"}).encode()
        blocks, _ = index.extract(pathlib.Path("annex.json"), raw)
        self.assertEqual([b.text for b in blocks],
                         ["Bijlage 9.9.", "Afstand | groep 1 | groep 2", "limiet | 1) 3 | 7,5",
                          "limiet | 2) 5 | 7,5", "noot | | x", "Einde."])
        self.assertEqual({b.article for b in blocks}, {"Bijlage 9.9"})
        rows = index.passages(self.source(), blocks)
        self.assertEqual(rows[0]["versionId"], "12")

    def test_unnumbered_ranges_and_version_hash(self):
        blocks = [index.Block(f"line {i}", f"text line {i}") for i in range(1, 44)]
        rows = index.passages(self.source(), blocks)
        self.assertEqual([(r["firstBlock"], r["lastBlock"]) for r in rows], [(1, 20), (21, 40), (41, 43)])
        self.assertTrue(all(r["kind"] == "text-range" for r in rows))
        changed = dict(self.source(), sha256="b" * 64)
        self.assertNotEqual(rows[0]["id"], index.passages(changed, blocks)[0]["id"])

    def test_pdf_pages_and_scans(self):
        class Result:
            stdout = ("Art. 1. This is a readable first page.\n§ 1. More text.\f"
                      "\fArt. 2. Readable third page.\f").encode()
            stderr = b""
        with patch.object(index.subprocess, "run", return_value=Result()):
            blocks, notes = index.extract(pathlib.Path("test.pdf"), b"")
        self.assertEqual([b.page for b in blocks], [1, 1, 3])
        self.assertTrue(any("pages: 2." in n for n in notes))
        self.assertEqual(index.passages(self.source(), blocks)[-1]["page"], 3)

    def test_docx_paragraph_locations(self):
        with tempfile.TemporaryDirectory() as tmp:
            file = pathlib.Path(tmp) / "test.docx"
            with zipfile.ZipFile(file, "w") as archive:
                archive.writestr("word/document.xml",
                    '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">'
                    '<w:body><w:p><w:r><w:t>Art. 4. Text</w:t></w:r></w:p>'
                    '<w:p/><w:p><w:r><w:t>§ 2. Text</w:t></w:r></w:p></w:body></w:document>')
            blocks, _ = index.extract(file, file.read_bytes())
        self.assertEqual([b.where for b in blocks],
                         ["DOCX document.xml paragraph 1", "DOCX document.xml paragraph 3"])
        self.assertEqual(index.passages(self.source(), blocks)[1]["paragraph"], "§ 2")

    def test_xlsx_rows_with_shared_strings(self):
        ns = 'xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"'
        with tempfile.TemporaryDirectory() as tmp:
            file = pathlib.Path(tmp) / "test.xlsx"
            with zipfile.ZipFile(file, "w") as archive:
                archive.writestr("xl/sharedStrings.xml",
                    f'<sst {ns}><si><t>Category</t></si><si><t>Rate</t></si></sst>')
                archive.writestr("xl/worksheets/sheet2.xml",
                    f'<worksheet {ns}><sheetData><row r="1"><c t="inlineStr"><is><t>Second</t></is></c></row></sheetData></worksheet>')
                archive.writestr("xl/worksheets/sheet1.xml",
                    f'<worksheet {ns}><sheetData><row r="1"><c t="s"><v>0</v></c><c t="s"><v>1</v></c></row>'
                    '<row r="2"/><row r="3"><c><v>24</v></c><c><v>13.27</v></c></row></sheetData></worksheet>')
            blocks, _ = index.extract(file, file.read_bytes())
        self.assertEqual([(b.text, b.where) for b in blocks],
                         [("Category | Rate", "XLSX sheet1 row 1"), ("24 | 13.27", "XLSX sheet1 row 3"),
                          ("Second", "XLSX sheet2 row 1")])

    def test_zip_text_members_only(self):
        with tempfile.TemporaryDirectory() as tmp:
            file = pathlib.Path(tmp) / "test.zip"
            with zipfile.ZipFile(file, "w") as archive:
                archive.writestr("b.xsd", "<xs:schema>\n\n</xs:schema>")
                archive.writestr("a.pdf", "%PDF-1.4")
            blocks, notes = index.extract(file, file.read_bytes())
        self.assertEqual([b.where for b in blocks], ["ZIP b.xsd line 1", "ZIP b.xsd line 3"])
        self.assertIn("ZIP members not indexed: a.pdf.", notes)

    def test_zip_member_size_limit(self):
        with tempfile.TemporaryDirectory() as tmp:
            file = pathlib.Path(tmp) / "test.zip"
            with zipfile.ZipFile(file, "w", zipfile.ZIP_DEFLATED) as archive:
                archive.writestr("big.txt", "x" * 64)
            with patch.object(index, "ZIP_MEMBER_LIMIT", 10):
                with self.assertRaises(ValueError):
                    index.extract(file, file.read_bytes())

    def test_hash_guard_and_stale_index(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = pathlib.Path(tmp)
            (root / "legal-sources").mkdir()
            (root / "legal-sources/synthetic.txt").write_text("Art. 1. Text")
            with self.assertRaisesRegex(ValueError, "hash differs"):
                index.load_source(root, self.source(file="synthetic.txt"))
            out = root / "generated"
            files = {"sources/synthetic.md": "index\n"}
            self.assertEqual(index.sync(files, out, True), 1)
            self.assertEqual(index.sync(files, out, False), 0)
            self.assertEqual(index.sync(files, out, True), 0)
            (out / "extra.md").write_text("stale")
            self.assertEqual(index.sync(files, out, True), 1)

    def test_markdown_links_and_missing_copy(self):
        source = self.source(file="synthetic.txt")
        rows = index.passages(source, [index.Block("Art. 1. Text", "text line 1", line=1)])
        markdown = index.source_md(source, rows, [], "EXTRACTED", [])
        self.assertIn("../../../../legal-sources/synthetic.txt#L1", markdown)
        self.assertIn(rows[0]["id"], markdown)
        self.assertNotIn("<script>", index.md("<script>"))
        missing = dict(self.source(), sha256=None)
        self.assertEqual(index.load_source(pathlib.Path("."), missing)[2], "NO_COPY")


    def test_extraction_cache_returns_the_same_blocks_and_recovers_from_a_bad_entry(self):
        raw = "ART. 1. Eerste regel.\nTweede regel.\n".encode()
        digest = index.sha(raw)
        with tempfile.TemporaryDirectory() as tmp, patch.object(index, "CACHE", pathlib.Path(tmp)):
            fresh = index.extract(pathlib.Path("s.txt"), raw)
            self.assertEqual(index.cached_extract(pathlib.Path("s.txt"), raw, digest), fresh)
            (entry,) = pathlib.Path(tmp).glob("extract-*.json.gz")
            with patch.object(index, "extract", side_effect=AssertionError("not cached")):
                self.assertEqual(index.cached_extract(pathlib.Path("s.txt"), raw, digest), fresh)
            entry.write_bytes(b"not gzip")
            self.assertEqual(index.cached_extract(pathlib.Path("s.txt"), raw, digest), fresh)
            with patch.object(index, "extractor_digest", return_value="other code"), \
                    patch.object(index, "extract", return_value=([], ["recomputed"])):
                self.assertEqual(index.cached_extract(pathlib.Path("s.txt"), raw, digest), ([], ["recomputed"]))


    def test_extraction_cache_skips_unencodable_text_and_prunes_other_extractor_versions(self):
        raw = "ART. 1. Regel.\n".encode()
        surrogate = ([index.Block("tekst \ud800", "JSON /Tekst block 1")], [])
        with tempfile.TemporaryDirectory() as tmp, patch.object(index, "CACHE", pathlib.Path(tmp)):
            with patch.object(index, "extract", return_value=surrogate):
                self.assertEqual(index.cached_extract(pathlib.Path("s.json"), raw, index.sha(raw)), surrogate)
            self.assertEqual(list(pathlib.Path(tmp).glob("extract-*")), [])
            index.cached_extract(pathlib.Path("s.txt"), raw, index.sha(raw))
            old = pathlib.Path(tmp) / "extract-0000000000000000-old.json.gz"
            old.write_bytes(b"")
            (pathlib.Path(tmp) / "pdftotext.txt").write_bytes(b"")
            self.assertEqual(index.prune_extractions(), 1)
            self.assertEqual(len(list(pathlib.Path(tmp).glob("extract-*"))), 1)
            self.assertTrue((pathlib.Path(tmp) / "pdftotext.txt").exists())


if __name__ == "__main__":
    unittest.main()
