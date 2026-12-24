"""Offline reviewed-import contract regressions; no legal review attestations."""
import hashlib
import importlib.util
import pathlib
import shutil
import unittest

spec = importlib.util.spec_from_file_location("reviewed_import", pathlib.Path(__file__).with_name("import-reviewed-legal-sources.py"))
m = importlib.util.module_from_spec(spec)
spec.loader.exec_module(m)


def synthetic_pdf(pages):
    """A minimal PDF; each page is a raw content stream, so an empty stream is a blank page."""
    objects = [b"<</Type/Catalog/Pages 2 0 R>>",
               b"<</Type/Pages/Kids[" + b" ".join(b"%d 0 R" % (4 + 2 * i) for i in range(len(pages))) +
               b"]/Count %d>>" % len(pages),
               b"<</Type/Font/Subtype/Type1/BaseFont/Helvetica>>"]
    for i, stream in enumerate(pages):
        objects.append(b"<</Type/Page/Parent 2 0 R/MediaBox[0 0 300 300]/Resources<</Font<</F 3 0 R>>>>"
                       b"/Contents %d 0 R>>" % (5 + 2 * i))
        objects.append(b"<</Length %d>>stream\n" % len(stream) + stream + b"\nendstream")
    out, offsets = b"%PDF-1.4\n", []
    for number, body in enumerate(objects, 1):
        offsets.append(len(out))
        out += b"%d 0 obj" % number + body + b"endobj\n"
    start = len(out)
    out += b"xref\n0 %d\n0000000000 65535 f \n" % (len(objects) + 1)
    out += b"".join(b"%010d 00000 n \n" % offset for offset in offsets)
    return out + b"trailer<</Size %d/Root 1 0 R>>\nstartxref\n%d\n%%%%EOF" % (len(objects) + 1, start)


class ReviewedImportTests(unittest.TestCase):
    def setUp(self):
        self.manifest = {"schemaVersion":"1.0.0","runId":"123","artifactName":"legal-source-candidates"}
        self.record = {"authority":"LEGISLATION","url":"https://example.invalid/act"}
        self.source = {"authority":"LEGISLATION","url":self.record["url"],"status":"VERIFIED",
                       "title":"Synthetic act","language":"nl","version":"original",
                       "rawSha256":"a"*64,"legalForce":"UNVERIFIED",
                       "review":{"reviewer":"synthetic-test","notes":"Synthetic fixture only.",
                                 "decision":"APPROVE_ARCHIVE","reviewedSha256":"a"*64,
                                 "checks":{key:"PASS" for key in m.REVIEW_CHECKS}}}

    def test_explicit_review_contract(self):
        m.validate_review(self.manifest,self.source,self.record,"123")
        for field in ("privacy","copyright","completeness","identity","version"):
            self.source["review"]["checks"][field] = "UNKNOWN"
            with self.assertRaises(ValueError):
                m.validate_review(self.manifest,self.source,self.record,"123")
            self.source["review"]["checks"][field] = "PASS"

    def test_wrong_digest_or_run_is_refused(self):
        with self.assertRaises(ValueError):
            m.validate_review(self.manifest,self.source,self.record,"124")
        self.source["review"]["reviewedSha256"] = "b"*64
        with self.assertRaises(ValueError):
            m.validate_review(self.manifest,self.source,self.record,"123")

    def test_no_legal_force_promotion(self):
        self.source["legalForce"] = "IN_FORCE"
        with self.assertRaises(ValueError):
            m.validate_review(self.manifest,self.source,self.record,"123")

    def test_full_gazette_and_unsafe_metadata_refused(self):
        self.assertFalse(m.safe_url("https://www.ejustice.just.fgov.be/mopdf/2026/12/16_1.pdf"))
        self.assertFalse(m.safe_url("https://example.invalid/act)"))
        self.assertFalse(m.safe_text("Title\ninjection"))

    @unittest.skipUnless(shutil.which("pdftotext") and shutil.which("pdftoppm"), "poppler-utils required")
    def test_only_reviewed_and_really_blank_pages_explain_missing_text(self):
        text = b"BT /F 12 Tf 20 200 Td (Synthetic article one with enough readable text) Tj ET"

        def preflight(pages, blank):
            data = synthetic_pdf(pages)
            source = dict(self.source, format="pdf", **({"reviewedBlankPages": blank} if blank else {}))
            m.preflight_privacy("act-a", "pdf", data, hashlib.sha256(data).hexdigest(), source)

        preflight([text, text], [])
        preflight([text, b"", text], [2])
        for pages, blank in (([text, b"", text], []),            # not reviewed
                             ([text, b"", text], [1]),           # another page reviewed
                             ([text, b"", b"", text], [2]),      # one of two reviewed
                             ([text, text], [2]),                # reviewed page has text
                             ([text, b"50 50 9 9 re f", text], [2])):  # a drawing without text
            with self.subTest(blank=blank), self.assertRaises(ValueError):
                preflight(pages, blank)

    def test_blank_page_list_is_strict(self):
        for pages in ([0], [2, 1], [2, 2], ["2"], [True], 2, None):
            with self.subTest(pages=pages), self.assertRaises(ValueError):
                m.reviewed_blank_pages({"format": "pdf", "reviewedBlankPages": pages})
        with self.assertRaises(ValueError):
            m.reviewed_blank_pages({"format": "html", "reviewedBlankPages": [2]})


if __name__ == "__main__":
    unittest.main()
