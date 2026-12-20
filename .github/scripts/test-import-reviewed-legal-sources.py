"""Offline reviewed-import contract regressions; no legal review attestations."""
import importlib.util
import pathlib
import unittest

spec = importlib.util.spec_from_file_location("reviewed_import", pathlib.Path(__file__).with_name("import-reviewed-legal-sources.py"))
m = importlib.util.module_from_spec(spec)
spec.loader.exec_module(m)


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


if __name__ == "__main__":
    unittest.main()
