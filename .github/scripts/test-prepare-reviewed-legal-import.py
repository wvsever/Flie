"""Synthetic tests for retained reviewed-import preparation; never contact GitHub."""
import datetime as dt
import hashlib
import importlib.util
import json
import pathlib
import tempfile
import unittest
import zipfile

spec = importlib.util.spec_from_file_location("prepare", pathlib.Path(__file__).with_name("prepare-reviewed-legal-import.py"))
m = importlib.util.module_from_spec(spec)
spec.loader.exec_module(m)


class PreparationTests(unittest.TestCase):
    def item(self, sid="act-a", url="https://example.invalid/a", raw=b"<html>synthetic</html>"):
        source = {"id": sid, "url": url, "authority": "LEGISLATION", "format": "html",
                  "rawBytes": len(raw), "rawSha256": hashlib.sha256(raw).hexdigest(),
                  "legalForce": "UNVERIFIED", "title": "Synthetic legislation", "status": "VERIFIED",
                  "version": "original", "language": "nl"}
        importer = m.load_module("fixture_importer", "import-reviewed-legal-sources.py")
        source["review"] = {"reviewer": "synthetic", "notes": "Synthetic fixture",
                            "reviewedSha256": source["rawSha256"], "decision": "APPROVE_ARCHIVE",
                            "checks": {k: "PASS" for k in importer.REVIEW_CHECKS}}
        manifest = {"schemaVersion": "1.0.0", "runId": "123", "artifactId": "456",
                    "artifactName": m.ARTIFACT, "retrievedOn": "2026-12-19", "sources": [source]}
        return {"source": source, "manifest": manifest, "key": m.group_key(manifest),
                "manifestPath": "docs/synthetic.json", "manifestSha256": "a" * 64}

    def plan(self, items, registry=(), preferred=None):
        importer = m.load_module("fixture_importer", "import-reviewed-legal-sources.py")
        approved = [dict(i["source"], mode="fetch") for i in items]
        return m.plan(items, registry, approved, lambda x: (x["url"],),
                      importer.validate_review, preferred)

    def test_publisher_changes_trigger_fresh_main_preparation(self):
        workflow = (pathlib.Path(__file__).resolve().parents[1] /
                    "workflows/legal-source-reviewed-import.yml").read_text()
        push = workflow.split("\n  push:\n", 1)[1].split("\n  workflow_dispatch:", 1)[0]
        self.assertIn("branches: [main]", push)
        self.assertIn("'docs/legal-acquisition-reviewed-*.json'", push)
        self.assertIn("'.github/scripts/*publish-reviewed-legal-import*.py'", push)
        self.assertIn("'.github/workflows/legal-source-reviewed-import-publication.yml'", push)

    def test_select_independent_review(self):
        groups, rows = self.plan([self.item()])
        self.assertEqual(len(groups), 1)
        self.assertEqual(rows[0]["status"], "PENDING_VALIDATION")

    def test_registered_source_never_replaced(self):
        groups, rows = self.plan([self.item()], [{"id": "act-a", "url": "https://example.invalid/old"}])
        self.assertFalse(groups)
        self.assertEqual(rows[0]["status"], "REGISTERED_ID_RECONCILIATION_REQUIRED")

    def test_ambiguous_review_even_when_targeted(self):
        groups, rows = self.plan([self.item(), self.item("act-b")], preferred="act-a")
        self.assertFalse(groups)
        self.assertEqual({r["status"] for r in rows}, {"AMBIGUOUS_MANIFESTATION"})
        groups, rows = self.plan([self.item(), self.item()])
        self.assertFalse(groups)
        self.assertEqual({r["status"] for r in rows}, {"AMBIGUOUS_PUBLISHED_REVIEWS"})

    def test_missing_approval_and_unverified_review_checks(self):
        item = self.item()
        item["source"]["review"]["checks"]["privacy"] = "UNKNOWN"
        groups, rows = self.plan([item])
        self.assertFalse(groups)
        self.assertEqual(rows[0]["status"], "REVIEW_CONTRACT_BLOCKED")

    def test_missing_artifact_id_is_blocked(self):
        manifest = self.item()["manifest"]
        del manifest["artifactId"]
        with self.assertRaisesRegex(ValueError, "EXACT_ARTIFACT_REFERENCE_REQUIRED"):
            m.group_key(manifest)

    def test_artifact_metadata_requires_trusted_main_and_exact_id(self):
        now = dt.datetime(2026, 12, 19, tzinfo=dt.timezone.utc)
        run = {"id": 123, "path": m.WORKFLOW, "head_branch": "main",
               "head_repository": {"full_name": "example/repo"}, "conclusion": "success", "event": "push"}
        artifact = {"id": 456, "name": m.ARTIFACT, "expired": False, "size_in_bytes": 100,
                    "digest": "sha256:" + "a" * 64, "expires_at": "2026-12-20T00:00:00Z"}
        key = self.item()["key"]
        self.assertEqual(m.verify_metadata("example/repo", key, run, [artifact], now), artifact)
        with self.assertRaisesRegex(ValueError, "UNTRUSTED_ACQUISITION_RUN"):
            m.verify_metadata("example/repo", key, dict(run, head_branch="feature"), [artifact], now)
        with self.assertRaisesRegex(ValueError, "ARTIFACT_MISSING_OR_AMBIGUOUS"):
            m.verify_metadata("example/repo", key, run, [dict(artifact, id=789)], now)
        with self.assertRaisesRegex(ValueError, "ARTIFACT_EXPIRED"):
            m.verify_metadata("example/repo", key, run, [dict(artifact, expired=True)], now)

    def test_extract_exact_root_members_only(self):
        raw = b"<html>synthetic</html>"
        source = self.item(raw=raw)["source"]
        report = {"status": "UNREVIEWED_CANDIDATES_ONLY",
                  "results": [dict(source, file="act-a.html", outcome="DOWNLOADED_UNREVIEWED",
                                   sha256=source["rawSha256"], bytes=len(raw))]}
        with tempfile.TemporaryDirectory() as temp:
            root = pathlib.Path(temp)
            out = root / "out"
            out.mkdir()
            path = root / "artifact.zip"
            with zipfile.ZipFile(path, "w") as archive:
                archive.writestr("acquisition-report.json", json.dumps(report))
                archive.writestr("act-a.html", raw)
                archive.writestr("../outside", "never extract this")
            m.extract_reviewed(path, [source], out)
            self.assertEqual((out / "act-a.html").read_bytes(), raw)
            self.assertFalse((root / "outside").exists())
            with zipfile.ZipFile(path, "w") as archive:
                archive.writestr("acquisition-report.json", json.dumps(report))
                archive.writestr("act-a.html", b"<html>different</html>")
            with self.assertRaisesRegex(ValueError, "REVIEWED_RAW_BYTES_MISMATCH"):
                m.extract_reviewed(path, [source], out)

    def test_index_requires_nonempty_passages_and_exact_digest(self):
        row = {"id": "act-a", "sha256": "a" * 64, "extraction": "EXTRACTED", "passages": 2}
        self.assertEqual(m.checked_index([row], {"act-a": "a" * 64})[0]["passages"], 2)
        with self.assertRaisesRegex(ValueError, "INDEX_SOURCE_BINDING_INVALID"):
            m.checked_index([dict(row, passages=0)], {"act-a": "a" * 64})
        with self.assertRaisesRegex(ValueError, "INDEX_SOURCE_BINDING_INVALID"):
            m.checked_index([row], {"act-a": "b" * 64})
        gaps = dict(row, extraction="EXTRACTED_WITH_GAPS")
        with self.assertRaisesRegex(ValueError, "INDEX_SOURCE_BINDING_INVALID"):
            m.checked_index([gaps], {"act-a": "a" * 64})
        reviewed = {"act-a": "EXTRACTED_WITH_GAPS"}
        self.assertEqual(m.checked_index([gaps], {"act-a": "a" * 64}, reviewed)[0]["passages"], 2)


if __name__ == "__main__":
    unittest.main()
