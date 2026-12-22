import datetime
import json
import pathlib
import sys
import tempfile
import unittest

ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "scripts"))
from legalfactory import acquisition as a, remote

ID = "fr-11111111-1111-4111-8111-111111111111"
ID2 = "fr-22222222-2222-4222-8222-222222222222"
SHA = "a" * 64


class Store:
    def __init__(self, files):
        self.files = files

    def refresh(self):
        pass

    def names(self, directory):
        return {p.split("/")[-1] for p in self.files if p.startswith(directory + "/")}

    def list(self, directory):
        return [p for p in self.files if p.startswith(directory + "/")]

    def read(self, path):
        return self.files.get(path)


def intent(ident, sources):
    return {"schemaVersion": "1.0.0", "requestId": ident, "createdAt": "2026-12-19T00:00:00Z",
            "sourceIds": sources, "sourceBindings": {sid: SHA for sid in sources}}


class Requests(unittest.TestCase):
    def test_only_approved_unambiguous_ids(self):
        with tempfile.TemporaryDirectory() as d:
            root = pathlib.Path(d)
            (root / "docs").mkdir()
            def row(ident, url, **kw):
                return {"id": ident, "url": url, "mode": "fetch", "authority": "LEGISLATION", **kw}
            rows = [row("valid", "https://example.invalid/law"),
                    row("duplicate", "https://example.invalid/a"),
                    row("duplicate", "https://example.invalid/b"),
                    row("full-gazette", "https://example.invalid/mopdf/a.pdf"),
                    row("insecure", "http://example.invalid/law")]
            (root / "docs/legal-acquisition-2026-12-19.json").write_text(json.dumps({"sources": rows}))
            self.assertEqual(a.approved_ids(root), {"valid"})
            ex = type("Executor", (), {"root": root, "head": lambda self: "a" * 40,
                                       "now": lambda self: datetime.datetime.now(datetime.timezone.utc)})()
            req = {"requestId": ID, "sessionId": "reviewer"}
            result, files = remote.op_source_acquire(ex, req, {"sourceIds": ["valid"]})
            self.assertEqual(result["state"], "QUEUED")
            self.assertEqual(set(files), {"/" + a.intent_path(ID)})
            for bad in ({"sourceIds": ["insecure"]}, {"sourceIds": ["duplicate"]},
                        {"sourceIds": ["valid"], "url": "https://example.invalid"},
                        {"sourceIds": ["valid", "valid"]}):
                with self.assertRaises(remote.Refusal):
                    remote.op_source_acquire(ex, req, bad)

    def test_changed_manifestation_cannot_be_substituted(self):
        with tempfile.TemporaryDirectory() as d:
            root = pathlib.Path(d)
            (root / "docs").mkdir()
            path = root / "docs/legal-acquisition-2026-12-19.json"
            row = {"id": "one", "url": "https://example.invalid/original",
                   "mode": "fetch", "authority": "LEGISLATION"}
            path.write_text(json.dumps({"sources": [row]}))
            old = intent(ID, ["one"])
            old["sourceBindings"] = a.approved_bindings(root)
            row["url"] = "https://example.invalid/consolidated"
            path.write_text(json.dumps({"sources": [row]}))
            plan = a.bind_plan({"requests": [old]}, root)
            self.assertEqual(plan["approvedSourceIds"], [])
            receipts = a.receipts(plan, {"rows": []}, {"results": []}, {}, "123")
            self.assertEqual(receipts[0]["sources"][0]["status"], "MANIFESTATION_CHANGED_OR_NO_LONGER_APPROVED")

    def test_completed_intents_not_replayed(self):
        store = Store({a.intent_path(ID): a.encode(intent(ID, ["one"])),
                       a.intent_path(ID2): a.encode(intent(ID2, ["one", "two"])),
                       a.receipt_path(ID): b"{}"})
        plan = a.pending(store)
        self.assertEqual([i["requestId"] for i in plan["requests"]], [ID2])
        self.assertEqual(plan["sourceIds"], ["one", "two"])

    def test_shared_source_receipts_and_deferral(self):
        plan = {"requests": [intent(ID, ["one", "two"]), intent(ID2, ["one"])],
                "approvedByRequest": {ID: ["one", "two"], ID2: ["one"]},
                "approvedSourceIds": ["one", "two"]}
        backlog = {"rows": [{"sourceIds": ["one"], "key": "k1", "status": "READY_FOR_CANDIDATE_FETCH"},
                            {"sourceIds": ["two"], "key": "k2", "status": "RETRY_DEFERRED"}]}
        artifact = {"sourceId": "one", "file": "one.html", "sha256": SHA, "bytes": 1000,
                    "runId": "123", "artifactName": "legal-source-candidates", "expectedExpiryDay": "2026-12-26"}
        report = {"results": [{"id": "one", "backlogKey": "k1", "outcome": "DOWNLOADED_UNREVIEWED",
                               "raw": "never publish this"}]}
        receipts = a.receipts(plan, backlog, report,
                              {"k1": {"candidateArtifact": artifact}, "k2": {"nextAttempt": "2026-12-20"}}, "123")
        self.assertEqual(receipts[0]["sources"][0]["candidate"], artifact)
        self.assertEqual(receipts[0]["sources"][1]["status"], "RETRY_DEFERRED")
        self.assertEqual(receipts[1]["sources"][0]["candidate"], artifact)
        self.assertNotIn("never publish this", json.dumps(receipts))
        self.assertEqual(receipts[0]["legalForce"], "UNVERIFIED")

    def test_status_is_distinct_from_download_and_artifact_approval(self):
        store = Store({a.intent_path(ID): a.encode(intent(ID, ["one"]))})
        ex = type("Executor", (), {"store": store})()
        self.assertEqual(remote.op_source_acquire_status(ex, {}, {"acquisitionRequestId": ID})[0]["state"], "QUEUED")
        with self.assertRaises(remote.Refusal):
            remote.op_source_candidate_read(ex, {}, {"acquisitionRequestId": ID, "sourceId": "one"})
        self.assertIsNone(a.candidate_view({"sourceId": "one", "file": "../one.html", "sha256": SHA}))


if __name__ == "__main__":
    unittest.main()
