"""Synthetic tests for new copies of damaged archived pages; no network and no real legal text."""
import hashlib
import importlib.util
import pathlib
import sys
import tempfile
import unittest

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import legal_source_recopy as recopy

URL = "https://example.invalid/eli/wet/2000/01/01/2000000001/justel"


def load(name, filename):
    spec = importlib.util.spec_from_file_location(name, pathlib.Path(__file__).with_name(filename))
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


def page(second="Art. 2. De première regel, § 2, 1° geldt."):
    return ('<html><head><meta charset="iso-8859-1"></head><body><p>Art. 1. Officiële tekst.</p>'
            f"<p>{second}</p></body></html>").encode("iso-8859-1")


def damage(raw):
    return raw.decode("utf-8", "replace").encode()


class RecopyTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.index = recopy.load_index()

    def compare(self, old, new):
        return recopy.compare(old, new, self.index)

    def test_only_lost_characters_differ(self):
        self.assertEqual(self.compare(damage(page()), page()), {"status": "IDENTICAL_EXCEPT_LOST_CHARACTERS"})
        crlf = damage(page().replace(b"<body>", b"<body>\n"))
        self.assertEqual(self.compare(crlf, page().replace(b"<body>", b"<body>\r\n"))["status"],
                         "IDENTICAL_EXCEPT_LOST_CHARACTERS")

    def test_changed_markup_with_the_same_text(self):
        self.assertEqual(self.compare(damage(page()), page().replace(b"<body>", b'<body class="x">')),
                         {"status": "SAME_EXTRACTED_TEXT"})

    def test_changed_law_names_the_article(self):
        result = self.compare(damage(page()), page("Art. 2. De tweede regel, § 2, 1° is vervangen."))
        self.assertEqual(result["status"], "TEXT_CHANGED")
        self.assertEqual(result["changedArticles"], ["Art. 2"])
        self.assertEqual((result["removedArticlesCount"], result["addedArticlesCount"]), (0, 0))
        added = self.compare(damage(page()), page().replace(b"</body>", b"<p>Art. 3. Nieuw.</p></body>"))
        self.assertEqual(added["addedArticles"], ["Art. 3"])

    def test_a_copy_that_lost_characters_again_is_unreadable(self):
        self.assertEqual(self.compare(damage(page()), damage(page()))["status"], "NEW_COPY_UNREADABLE")

    def test_compact_keeps_only_bounded_metadata(self):
        value = {"status": "TEXT_CHANGED", "changedArticles": ["Art. 2"], "changedArticlesCount": 1, "text": "law"}
        self.assertEqual(recopy.compact(value),
                         {"status": "TEXT_CHANGED", "changedArticles": ["Art. 2"], "changedArticlesCount": 1})
        self.assertIsNone(recopy.compact({"status": "APPROVED"}))
        self.assertNotIn("changedArticles", recopy.compact(dict(value, changedArticles=["x" * 81])))


class BindingTests(unittest.TestCase):
    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.root = pathlib.Path(folder.name)
        (self.root / "legal-sources").mkdir()
        self.old = damage(page())
        (self.root / "legal-sources/act-a.html").write_bytes(self.old)
        self.row = {"id": "act-a", "url": URL, "file": "act-a.html", "sha256": hashlib.sha256(self.old).hexdigest()}
        self.of = {"sourceId": "act-a", "sha256": self.row["sha256"]}

    def original(self, row=None, of=None, url=URL):
        return recopy.damaged_original(self.root, row or self.row, of or self.of, url)

    def test_binding_must_name_the_exact_damaged_copy(self):
        self.assertEqual(self.original(), self.old)
        self.assertIsNone(self.original(of=dict(self.of, sha256="a" * 64)))
        self.assertIsNone(self.original(of=dict(self.of, extra=1)))
        self.assertIsNone(self.original(url=URL + "x"))
        self.assertIsNone(self.original(row=dict(self.row, recopyOf="act-b")))

    def test_an_undamaged_archive_cannot_be_recopied(self):
        clean = page()
        (self.root / "legal-sources/act-a.html").write_bytes(clean)
        sha = hashlib.sha256(clean).hexdigest()
        self.assertIsNone(self.original(dict(self.row, sha256=sha), dict(self.of, sha256=sha)))

    def test_import_plan_allows_one_bound_copy_of_the_same_address(self):
        prepare = load("prepare_recopy", "prepare-reviewed-legal-import.py")
        importer = load("importer_recopy", "import-reviewed-legal-sources.py")
        prepare.ROOT = self.root
        raw = page()
        source = {"id": "act-a-recopy", "url": URL, "authority": "LEGISLATION", "format": "html", "status": "VERIFIED",
                  "rawBytes": len(raw), "rawSha256": hashlib.sha256(raw).hexdigest(), "legalForce": "UNVERIFIED",
                  "title": "Synthetic act", "version": "retrieved", "language": "nl", "recopyOf": self.of}
        source["review"] = {"reviewer": "synthetic", "notes": "Synthetic", "reviewedSha256": source["rawSha256"],
                            "decision": "APPROVE_ARCHIVE", "checks": {k: "PASS" for k in importer.REVIEW_CHECKS}}

        def status(source, registry, candidate=None):
            manifest = {"schemaVersion": "1.0.0", "runId": "1", "artifactId": "2", "artifactName": prepare.ARTIFACT,
                        "retrievedOn": "2026-12-23", "sources": [source]}
            item = {"source": source, "manifest": manifest, "key": prepare.group_key(manifest),
                    "manifestPath": "docs/x.json", "manifestSha256": "a" * 64}
            _, rows = prepare.plan([item], registry, [dict(candidate or source, mode="fetch")],
                                   lambda x: (x["id"],), importer.validate_review)
            return rows[0]["status"]

        self.assertEqual(status(source, [self.row]), "PENDING_VALIDATION")
        plain = {k: v for k, v in source.items() if k != "recopyOf"}
        self.assertEqual(status(plain, [self.row]), "ARCHIVED_ALTERNATIVE_RECONCILIATION_REQUIRED")
        self.assertEqual(status(source, [self.row], plain), "RECOPY_BINDING_INVALID")
        second = dict(self.row, id="act-a-earlier-recopy", recopyOf="act-a")
        self.assertEqual(status(source, [self.row, second]), "RECOPY_BINDING_INVALID")


if __name__ == "__main__":
    unittest.main()
