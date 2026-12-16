import datetime as dt
import hashlib
import importlib.util
import json
import pathlib
import tempfile
import unittest

spec = importlib.util.spec_from_file_location("recovery", pathlib.Path(__file__).with_name("legal-acquisition-review-recovery.py"))
recovery = importlib.util.module_from_spec(spec)
spec.loader.exec_module(recovery)


class RecoveryTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = pathlib.Path(self.temp.name)
        self.raw = b"synthetic candidate fixture only"
        self.digest = hashlib.sha256(self.raw).hexdigest()
        self.record = {"id": "test", "backlogKey": "key", "url": "https://example.org/source",
                       "outcome": "DOWNLOADED_UNREVIEWED", "file": "test.html", "bytes": len(self.raw),
                       "sha256": self.digest, "retrievedAt": "2026-12-16T08:00:00Z"}
        self.attempts = {"key": {"outcome": "DOWNLOADED_UNREVIEWED", "sha256": self.digest,
                                 "url": self.record["url"], "attempts": 1}}
        self.backlog = {"rows": [{"key": "key", "sourceIds": ["test"], "status": "CANDIDATE_AWAITING_REVIEW"}]}
        self.artifact = {"id": 123, "name": recovery.ARTIFACT, "expired": False,
                         "expires_at": "2026-12-23T08:00:00Z"}
        self.now = dt.datetime(2026, 12, 16, 9, tzinfo=dt.timezone.utc)
        (self.root / "test.html").write_bytes(self.raw)

    def run_recovery(self, records=None):
        (self.root / "acquisition-report.json").write_text(json.dumps({
            "status": "UNREVIEWED_CANDIDATES_ONLY", "results": records if records is not None else [self.record]}))
        return recovery.recover(self.root, "456", self.artifact, self.backlog, self.attempts, self.now)

    def test_exact_recovery_idempotent_unreviewed(self):
        self.assertEqual(len(self.run_recovery()), 1)
        binding = self.attempts["key"]["candidateArtifact"]
        self.assertEqual(binding["sha256"], self.digest)
        self.assertEqual(binding["artifactId"], "123")
        self.assertEqual(binding["validation"], "TRANSPORT_ONLY_UNREVIEWED")
        self.assertEqual(self.attempts["key"]["outcome"], "DOWNLOADED_UNREVIEWED")
        self.assertEqual(self.attempts["key"]["attempts"], 1)
        self.assertEqual(self.attempts["key"]["nextAttempt"], "2026-12-23")
        self.assertFalse(self.run_recovery())

    def test_corruption_and_wrong_length(self):
        (self.root / "test.html").write_bytes(b"x" * len(self.raw))
        self.assertFalse(self.run_recovery())
        (self.root / "test.html").write_bytes(self.raw)
        self.record["bytes"] += 1
        self.assertFalse(self.run_recovery())

    def test_wrong_identity_url_or_digest(self):
        for field, value in [("id", "other"), ("url", "https://example.org/other"),
                             ("sha256", "a" * 64), ("backlogKey", "other"), ("file", "../test.html")]:
            old = self.record[field]
            self.record[field] = value
            self.assertFalse(self.run_recovery())
            self.record[field] = old

    def test_missing_expired_and_duplicate(self):
        self.assertFalse(self.run_recovery([self.record, self.record]))
        self.artifact["expired"] = True
        self.assertFalse(self.run_recovery())
        self.artifact["expired"] = False
        self.artifact["expires_at"] = "2026-12-16T08:30:00Z"
        self.assertFalse(self.run_recovery())
        self.artifact["expires_at"] = "2026-12-23T08:00:00Z"
        (self.root / "test.html").unlink()
        self.assertFalse(self.run_recovery())

    def test_existing_archive_or_handoff_not_replaced(self):
        self.backlog["rows"][0]["status"] = "SOURCE_NOT_INDEXED"
        self.assertFalse(self.run_recovery())
        self.backlog["rows"][0]["status"] = "CANDIDATE_AWAITING_REVIEW"
        self.attempts["key"]["candidateArtifact"] = {"preserve": "existing"}
        self.assertFalse(self.run_recovery())
        self.assertEqual(self.attempts["key"]["candidateArtifact"], {"preserve": "existing"})


if __name__ == "__main__":
    unittest.main()
