"""Synthetic publication fencing checks; no network or repository writes."""
import hashlib
import importlib.util
import json
import pathlib
import subprocess
import unittest
from unittest.mock import patch

spec = importlib.util.spec_from_file_location("publisher", pathlib.Path(__file__).with_name("publish-reviewed-legal-import.py"))
m = importlib.util.module_from_spec(spec)
spec.loader.exec_module(m)


class PublicationTests(unittest.TestCase):
    def fixture(self):
        raw = b"<html>fixture</html>"
        sha = hashlib.sha256(raw).hexdigest()
        source = {"id": "act-a", "title": "Synthetic act", "url": "https://example.invalid/a",
                  "authority": "LEGISLATION", "status": "VERIFIED", "format": "html",
                  "rawSha256": sha, "legalForce": "UNVERIFIED",
                  "review": {"decision": "APPROVE_ARCHIVE", "reviewedSha256": sha,
                             "checks": {k: "PASS" for k in ("identity", "version", "language", "completeness",
                                                              "provenance", "copyright", "privacy", "archiveSafety")}}}
        manifest = json.dumps({"schemaVersion": "1.0.0", "artifactName": "legal-source-candidates",
                               "runId": "123", "artifactId": "456", "sources": [source]}).encode()
        row = {"sourceId": "act-a", "status": m.READY, "manifestPath": "docs/legal-acquisition-reviewed-fixture.json",
               "manifestSha256": m.digest(manifest), "artifactSha256": "a" * 64, "rawSha256": sha,
               "runId": "123", "artifactId": "456"}
        index = {"sourceId": "act-a", "archiveSha256": sha, "passages": 1}
        report = {"schemaVersion": "1.0.0", "baseCommit": "b" * 40, "status": m.READY,
                  "archivePublished": False, "legalForceVerified": False, "findingsClosed": 0,
                  "patchSha256": m.digest(b"patch"), "sources": [row], "indexedSources": [index]}
        return source, manifest, row, index, report

    def test_exact_main_and_trusted_workflow(self):
        run = {"path": m.WORKFLOW, "head_branch": "main", "head_sha": "b" * 40,
               "head_repository": {"full_name": "example/repo"}, "status": "completed",
               "conclusion": "success", "event": "push"}
        m.verify_run(run, "example/repo", "b" * 40)
        for changes in ({"head_sha": "a" * 40}, {"event": "pull_request"}, {"head_branch": "other"},
                        {"conclusion": "failure"}, {"head_repository": {"full_name": "fork/repo"}}):
            with self.assertRaises(ValueError):
                m.verify_run(dict(run, **changes), "example/repo", "b" * 40)

    def test_report_and_patch_binding(self):
        *_, report = self.fixture()
        m.validate_report(report, b"patch", "b" * 40)
        with self.assertRaisesRegex(ValueError, "PATCH_DIGEST_MISMATCH"):
            m.validate_report(report, b"other", "b" * 40)
        with self.assertRaisesRegex(ValueError, "INVALID_PREPARATION_REPORT"):
            m.validate_report(dict(report, legalForceVerified=True), b"patch", "b" * 40)

    def test_manifest_digest_and_archive_review(self):
        source, manifest, row, index, _ = self.fixture()
        self.assertEqual(m.approved_sources({"act-a": row}, {"act-a": index}, lambda _: manifest),
                         {"act-a": source})
        with self.assertRaisesRegex(ValueError, "REVIEW_MANIFEST_DIGEST_MISMATCH"):
            m.approved_sources({"act-a": row}, {"act-a": index}, lambda _: manifest + b" ")
        with self.assertRaisesRegex(ValueError, "ARCHIVE_RAW_DIGEST_MISMATCH"):
            m.approved_sources({"act-a": row}, {"act-a": dict(index, archiveSha256="f" * 64)}, lambda _: manifest)

    def test_only_new_archive_and_generated_data(self):
        source, *_ = self.fixture()
        changes = {"legal-sources/act-a.html": "A", "scripts/legal-sources.ts": "M",
                   "docs/legal-sources.md": "M", "docs/legal-knowledge/generated/passages/act-a.jsonl": "A"}
        changes["docs/legal-knowledge/generated/coverage.json"] = "M"
        m.validate_paths(changes, list(changes), {"act-a": source})
        for path in ("docs/legal-knowledge/generated/other.json",
                     "docs/legal-knowledge/generated/nested/coverage.json"):
            bad = dict(changes, **{path: "M"})
            with self.assertRaisesRegex(ValueError, "UNEXPECTED_PATCH_PATH"):
                m.validate_paths(bad, list(bad), {"act-a": source})
        bad = dict(changes, **{"legal-sources/act-a.html": "M"})
        with self.assertRaisesRegex(ValueError, "EXISTING_ARCHIVE_MUTATION"):
            m.validate_paths(bad, list(bad), {"act-a": source})
        bad = dict(changes, **{".github/workflows/evil.yml": "A"})
        with self.assertRaisesRegex(ValueError, "UNEXPECTED_PATCH_PATH"):
            m.validate_paths(bad, list(bad), {"act-a": source})

    def test_registry_only_exact_generated_insertions(self):
        source, _, _, index, _ = self.fixture()
        marker = b"  // Sources without a copy:"
        before = b"prefix\n" + marker + b"\nsuffix"
        entry = ("  {\n    id: 'act-a',\n    title: 'Synthetic act',\n"
                 "    url: 'https://example.invalid/a',\n    how: 'browser',\n"
                 "    authority: 'LEGISLATION',\n    status: 'VERIFIED',\n    ext: 'html',\n"
                 f"    sha256: '{index['archiveSha256']}',\n  }},\n").encode()
        after = before.replace(marker, entry + marker)
        m.verify_registry(before, after, {"act-a": source}, {"act-a": index})
        with self.assertRaisesRegex(ValueError, "UNEXPECTED_REGISTRY_INSERTION"):
            m.verify_registry(before, after.replace(marker, b"evil()\n" + marker), {"act-a": source}, {"act-a": index})

    def test_long_registry_fields_use_canonical_format_and_reject_tampering(self):
        source, _, _, index, _ = self.fixture()
        source["title"] = "Long reviewed legislative title " * 5 + "with an apostrophe's meaning"
        source["url"] = "https://example.invalid/" + "long-path-" * 12
        entry = (m.render_registry_entry(source, index["archiveSha256"]) + "\n").encode()
        # Prettier may deliberately keep an unbreakable URL on a long line.
        # Test canonical formatting, not a particular line-breaking heuristic.
        fixture = b"const sources = [\n" + entry + b"];\n"
        formatted = subprocess.run(
            [str(m.ROOT / "node_modules/.bin/prettier"), "--config",
             str(m.ROOT / ".prettierrc"), "--parser", "typescript"],
            input=fixture, stdout=subprocess.PIPE, check=True, timeout=30).stdout
        self.assertEqual(formatted, fixture)
        self.assertIn(b"with an apostrophe's meaning", entry)
        self.assertIn(source["url"].encode(), entry)
        marker = b"  // Sources without a copy:"
        before = b"prefix\n" + marker + b"\nsuffix"
        after = before.replace(marker, entry + marker)
        m.verify_registry(before, after, {"act-a": source}, {"act-a": index})
        with self.assertRaisesRegex(ValueError, "UNEXPECTED_REGISTRY_INSERTION"):
            m.verify_registry(before, after.replace(b"long-path-", b"evil-path-", 1),
                              {"act-a": source}, {"act-a": index})
        with self.assertRaisesRegex(ValueError, "UNEXPECTED_REGISTRY_INSERTION"):
            m.verify_registry(before, after.replace(b"    url:", b"     url:", 1),
                              {"act-a": source}, {"act-a": index})

    def test_index_digest_and_passage_binding(self):
        source, _, _, index, _ = self.fixture()
        row = {"id": "act-a", "sha256": index["archiveSha256"], "extraction": "EXTRACTED", "passages": 1}
        m.verify_index(json.dumps(row).encode(), {"act-a": index}, {"act-a": source})
        with self.assertRaisesRegex(ValueError, "INDEX_BINDING_MISMATCH"):
            m.verify_index(json.dumps(dict(row, passages=0)).encode(), {"act-a": index}, {"act-a": source})
        gaps = json.dumps(dict(row, extraction="EXTRACTED_WITH_GAPS")).encode()
        with self.assertRaisesRegex(ValueError, "INDEX_BINDING_MISMATCH"):
            m.verify_index(gaps, {"act-a": index}, {"act-a": source})
        m.verify_index(gaps, {"act-a": index}, {"act-a": dict(source, format="pdf", reviewedBlankPages=[2])})

    def test_historical_pr_or_other_open_publication_prevents_writes(self):
        *_, report = self.fixture()
        for history, other in ((True, False), (False, True), (False, False)):
            with patch.object(m, "main_tip", return_value="b" * 40), \
                 patch.object(m, "previous_pr", return_value=history), \
                 patch.object(m, "open_import_pr", return_value=other), \
                 patch.object(m, "gh") as gh, patch.object(m, "git") as git:
                m.publish("example/repo", "b" * 40, "c" * 40, report, ["act-a"], 123, 456,
                          apply=history or other)
                gh.assert_not_called()
                git.assert_not_called()

    def test_main_moved_stops_before_writes(self):
        *_, report = self.fixture()
        with patch.object(m, "main_tip", return_value="a" * 40), patch.object(m, "gh") as gh:
            with self.assertRaisesRegex(ValueError, "MAIN_MOVED_BEFORE_PUBLICATION"):
                m.publish("example/repo", "b" * 40, "c" * 40, report, ["act-a"], 123, 456, True)
            gh.assert_not_called()


if __name__ == "__main__":
    unittest.main()
