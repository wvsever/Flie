#!/usr/bin/env python3
"""Regression tests for coverage semantics; no archive or network required."""
import pathlib
import tempfile
import unittest
from legalfactory import sourcecoverage as c


class CoverageTests(unittest.TestCase):
    def test_denominators(self):
        self.assertEqual(c.metric(1, 1, 2, "known")["percentage"], 25)
        self.assertIsNone(c.metric(0, 0, 0, "empty")["percentage"])

    def test_identifiers(self):
        r = {"authority": "LEGISLATION", "url": "https://www.ejustice.just.fgov.be/eli/wet/1996/08/04/1996012650/justel"}
        self.assertEqual(c.instrument(r), "BE:NUMAC:1996012650")
        self.assertIsNone(c.instrument(dict(r, url="https://example.com/eli/wet/1996/08/04/1996012650/justel")))
        self.assertIsNone(c.instrument(dict(r, url="https://www.ejustice.just.fgov.be/mopdf/2026/01/01_1.pdf")))
        self.assertEqual(c.instrument({"authority": "LEGISLATION", "url": "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:02016R0679-20200101"}), "EU:CELEX:32016R0679")

    def test_unknown_not_complete_and_stale_review_ignored(self):
        with tempfile.TemporaryDirectory() as d:
            root = pathlib.Path(d)
            raw = {"p": {"evidence": [{"sourceId": "missing", "sourceSha256": "a"}],
                         "relationships": [{"type": "AMENDS", "target": "absent"}]}}
            row = {"propositionId": "p", "propositionDigest": "new", "dimensions": {
                "legalForce": "UNKNOWN", "evidenceCompleteness": "UNKNOWN"},
                "productRelevance": {"construction": "DIRECT"}, "evidenceValidation": "NOT_VALIDATED",
                "graphValidation": "FAIL", "conflicts": [], "assessments": [], "lifecycle": "ACTIVE"}
            projection = {"records": [row], "asOf": "2026-12-15", "domains": {"construction": "CURRENT"}}
            stale = {"completedAt": "2026-12-15T00:00:00Z", "phase": "REVIEW", "items": [
                {"propositionId": "p", "inputSha256": "old", "unreadSources": ["old"], "findings": [], "passages": []}]}
            report = c.build(root, projection, source_manifest=[], raw=raw, entries=[("old", stale)])
            self.assertEqual(report["confirmedCompleteness"], "UNKNOWN")
            self.assertEqual(report["metrics"]["knownAmendmentLinks"]["notCovered"], 1)
            self.assertEqual(report["metrics"]["primaryEvidence"]["unknown"], 1)
            self.assertEqual(report["metrics"]["sourceBlockedPropositions"]["count"], 0)
            self.assertEqual(report["priorities"][0]["source"], "missing")
            self.assertEqual(report["priorities"][0]["constructionPropositions"], 1)

    def test_reviewed_passages_aggregate_only_current_source_bindings(self):
        from collections import defaultdict
        from unittest.mock import Mock
        snapshot = {"current": "a", "stale": "old", "missing": "b", "empty": ""}
        register = {"current": {"sha256": "a"}, "stale": {"sha256": "new"}, "empty": {"sha256": ""}}
        observed = defaultdict(set, {"current": {"existing"}})
        reads = Mock(side_effect=register.get)
        c.add_reviewed_passages(observed, snapshot, Mock(get=reads), {"p1", "p2"})
        self.assertEqual(dict(observed), {"current": {"existing", "p1", "p2"}})
        self.assertEqual(reads.call_count, 3)
        c.add_reviewed_passages(observed, snapshot, Mock(get=reads), set())
        self.assertEqual(reads.call_count, 3)

    def test_cache_invalidates_review_and_bytes(self):
        with tempfile.TemporaryDirectory() as d:
            root = pathlib.Path(d)
            directory = root / c.coverage.PASSAGES
            directory.mkdir(parents=True)
            cache = root / "cache"
            cache.mkdir()
            path = directory / "s.jsonl"
            path.write_text('{"id":"a"}\n')
            self.assertEqual(c.cached_passages(root, "s", 1, {"a"}, cache), (1, 1))
            self.assertEqual(c.cached_passages(root, "s", 1, set(), cache), (1, 0))
            path.write_text('{"id":"b"}\n')
            self.assertEqual(c.cached_passages(root, "s", 1, {"a"}, cache), (1, 0))


class BindingRepairTests(unittest.TestCase):
    def setUp(self):
        from legalfactory import evidence_binding_repair as repair, queue, protocol
        self.repair, self.queue = repair, queue
        self.pid = "lk-00000001-0000-4000-8000-000000000000"
        self.dep = "lk-00000002-0000-4000-8000-000000000000"
        self.passage = "p-" + "a" * 24
        self.h, self.d = "a" * 64, "b" * 64
        self.registry = {"s": {"sha256": self.h, "status": "VERIFIED", "authority": "LEGISLATION"}}
        self.snapshots = {self.passage: {"id": self.passage, "source": "s", "sourceSha256": self.h,
                                         "status": "VERIFIED", "authority": "LEGISLATION", "versionId": "",
                                         "firstBlock": 1}}
        self.raw = {self.pid: {"evidence": [{"id": "e1", "sourceId": "s", "sourceSha256": self.h,
                                            "passageId": self.passage, "versionId": ""}],
                               "relationships": [{"type": "DEPENDS_ON", "target": self.dep}]},
                    self.dep: {"evidence": []}}
        self.digests = {self.pid: self.d, self.dep: self.h}
        self.policies = {"2.1.0": {"policyVersion": "2.1.0", "qualifyingFamilies": ["GPT-6.2"]}}
        self.item = {"propositionId": self.pid, "inputSha256": self.d, "disposition": "REJECT",
                     "findings": [], "passages": [{"passageId": self.passage, "outcome": "CONTEXT_ONLY"}]}
        self.original = {"actor": {"role": "REVIEWER", "sessionId": "original", "family": "GPT-6.2"},
                         "phase": "FINAL_REVIEW", "protocolVersion": "1.1.0", "policyVersion": "2.1.0",
                         "completedAt": "2026-12-13T10:00:00Z", "items": [self.item]}
        self.indexed = {"original": self.original}
        self.assessment = {"propositionId": self.pid, "propositionDigest": self.d,
                           "digestVersion": protocol.DIGEST_VERSION, "reviewerSession": "original",
                           "policyVersion": "2.1.0", "resultReference": "original",
                           "resultSha256": queue.sha(self.original), "sourceDigests": {"s": self.h},
                           "dependencyDigests": {self.dep: self.h}}

    def inputs(self):
        return (self.assessment, self.indexed, self.raw, self.digests, self.registry,
                self.snapshots, self.policies)

    def prepare(self):
        self.assessment["resultSha256"] = self.queue.sha(self.original)
        return self.repair.prepare(*self.inputs())

    def verification(self, proposal):
        import copy
        review = copy.deepcopy(self.original)
        review["actor"]["sessionId"] = "independent"
        review["completedAt"] = "2026-12-14T10:00:00Z"
        review["sourceSnapshot"] = [{"sourceId": "s", "sourceSha256": self.h}]
        review["items"][0]["dependencyDigests"] = {self.dep: self.h}
        review["items"][0]["notes"] = self.repair.review_marker(proposal)
        self.indexed["verified"] = review
        return review

    def test_load_inputs_many_isolates_bad_assessments_only_when_requested(self):
        import json
        from unittest import mock
        from legalfactory import quality, policy, rejection_inventory
        # The real loader still validates IDs and reads immutable assessment bytes.
        assessment = dict(self.assessment, resultReference=f"{self.queue.RESULTS}/original.json")
        valid = quality.assessment_id(assessment)
        missing = "qa-" + "0" * 64
        malformed = "qa-" + "1" * 64
        with tempfile.TemporaryDirectory() as d:
            root = pathlib.Path(d)
            directory = root / quality.ASSESSMENTS
            directory.mkdir(parents=True)
            (directory / f"{valid}.json").write_text(json.dumps(assessment))
            (directory / f"{malformed}.json").write_text("{")
            snap = {"raw": self.raw, "sources": self.registry}
            with mock.patch.object(quality, "load_contract", return_value=({}, {})), \
                    mock.patch.object(rejection_inventory, "_load_results",
                                      return_value=([("original.json", self.original)], [])), \
                    mock.patch.object(policy, "load", return_value=self.policies), \
                    mock.patch.object(self.queue.review_module(), "proposition_digest",
                                      side_effect=lambda p: self.d), \
                    mock.patch.object(quality, "index_passages") as index:
                errors = {}
                loaded = self.repair.load_inputs_many(root, [missing, valid, malformed],
                                                       snap=snap, errors=errors)
                self.assertEqual(list(loaded), [valid])
                self.assertEqual(errors[missing]["code"], "ASSESSMENT_NOT_FOUND")
                self.assertEqual(errors[malformed]["code"], "ASSESSMENT_INVALID")
                index.assert_called_once()
                with self.assertRaises(ValueError):
                    self.repair.load_inputs_many(root, [missing, valid], snap=snap)
                # A shared failure is not a record-level diagnostic or a successful batch.
                index.side_effect = ValueError("shared index invalid")
                with self.assertRaisesRegex(ValueError, "shared index invalid"):
                    self.repair.load_inputs_many(root, [valid], snap=snap, errors={})

    def test_missing_result_bindings_are_only_candidates(self):
        p = self.prepare()
        self.assertEqual(p["evidenceBlockers"], [])
        self.assertEqual(p["technicalDefects"], ["REVIEW_DEPENDENCY_BINDING_INCOMPLETE",
                                                "REVIEW_SOURCE_SNAPSHOT_MISSING:s"])
        self.assertEqual(p, self.prepare())
        self.verification(p)
        before = self.queue.sha(self.assessment)
        receipt = self.repair.verify(p, *self.inputs(), "verified")
        self.assertEqual(receipt["status"], "INDEPENDENT_EQUIVALENCE_ATTESTED")
        self.assertFalse(receipt["assessmentReuseAuthorized"])
        self.assertFalse(receipt["findingClosureAuthorized"])
        self.assertEqual(before, self.queue.sha(self.assessment))
        self.assertEqual(receipt, self.repair.verify(p, *self.inputs(), "verified"))

    def test_repair_sidecar_identity_revalidation_and_no_authorization(self):
        from unittest import mock
        from legalfactory import repair_publication
        proposal = self.prepare()
        self.verification(proposal)
        receipt = self.repair.verify(proposal, *self.inputs(), "verified")
        record = {"schemaVersion": "1.0.0",
                  "verificationRequestId": "fr-00000000-0000-4000-8000-000000000001",
                  "proposalRequestId": "fr-00000000-0000-4000-8000-000000000002",
                  "publicationBinding": {
                      "submissionRequestId": "fr-00000000-0000-4000-8000-000000000003",
                      "publicationRequestId": "fr-00000000-0000-4000-8000-000000000004",
                      "fence": 1, "reviewerSession": "independent", "verificationCommit": "a" * 40},
                  "receipt": receipt}
        self.assertEqual(repair_publication.validate_shape(record), receipt["repairId"])
        with mock.patch.object(self.repair, "load_inputs_many",
                               return_value={proposal["assessmentId"]: self.inputs()}):
            repair_publication.revalidate(None, [record])
            self.snapshots[self.passage]["firstBlock"] = 2
            with self.assertRaisesRegex(ValueError, "no longer matches"):
                repair_publication.revalidate(None, [record])
        receipt["assessmentReuseAuthorized"] = True
        with self.assertRaises(ValueError):
            repair_publication.validate_shape(record)
        receipt["assessmentReuseAuthorized"] = False
        receipt["repairId"] = "er-" + "0" * 64
        with self.assertRaises(ValueError):
            repair_publication.validate_shape(record)

    def test_incorrect_source_and_missing_snapshot_fail_closed(self):
        self.snapshots[self.passage]["source"] = "unrelated"
        self.assertTrue(self.prepare()["evidenceBlockers"])
        del self.snapshots[self.passage]
        p = self.prepare()
        self.assertIn("PASSAGE_SNAPSHOT_MISSING:" + self.passage, p["evidenceBlockers"])
        self.verification(p)
        with self.assertRaisesRegex(ValueError, "unresolved evidence blockers"):
            self.repair.verify(p, *self.inputs(), "verified")

    def test_changed_passage_policy_dependency_and_source_invalidate(self):
        p = self.prepare()
        self.verification(p)
        for target, key, value in [(self.snapshots[self.passage], "firstBlock", 2),
                                   (self.registry["s"], "sha256", self.d),
                                   (self.digests, self.dep, self.d),
                                   (self.policies["2.1.0"], "qualifyingFamilies", ["Opus"])]:
            with self.subTest(key=key):
                previous = target[key]
                target[key] = value
                with self.assertRaisesRegex(ValueError, "no longer matches"):
                    self.repair.verify(p, *self.inputs(), "verified")
                target[key] = previous

    def test_contradiction_unread_and_nonindependent_reviews_fail(self):
        p = self.prepare()
        review = self.verification(p)
        review["items"][0]["disposition"] = "CONFLICT"
        with self.assertRaisesRegex(ValueError, "unresolved legal evidence"):
            self.repair.verify(p, *self.inputs(), "verified")
        review = self.verification(p)
        review["items"][0]["unreadSources"] = ["missing"]
        with self.assertRaisesRegex(ValueError, "unresolved legal evidence"):
            self.repair.verify(p, *self.inputs(), "verified")
        review = self.verification(p)
        review["actor"]["sessionId"] = "original"
        with self.assertRaisesRegex(ValueError, "not independent"):
            self.repair.verify(p, *self.inputs(), "verified")

    def test_explicit_attestation_and_exact_review_bindings_required(self):
        p = self.prepare()
        review = self.verification(p)
        review["items"][0]["notes"] = "Generic review"
        with self.assertRaisesRegex(ValueError, "does not attest"):
            self.repair.verify(p, *self.inputs(), "verified")
        review = self.verification(p)
        review["sourceSnapshot"] = []
        with self.assertRaisesRegex(ValueError, "source snapshots"):
            self.repair.verify(p, *self.inputs(), "verified")
        review = self.verification(p)
        review["items"][0]["passages"] = []
        with self.assertRaisesRegex(ValueError, "passage coverage"):
            self.repair.verify(p, *self.inputs(), "verified")
        review = self.verification(p)
        review["items"][0]["dependencyDigests"] = {}
        with self.assertRaisesRegex(ValueError, "dependency bindings"):
            self.repair.verify(p, *self.inputs(), "verified")

    def test_historical_source_digest_and_original_conflict_are_not_technical(self):
        self.assessment["sourceDigests"]["s"] = self.d
        self.assertIn("HISTORICAL_SOURCE_DIGEST_CHANGED:s", self.prepare()["evidenceBlockers"])
        self.item["disposition"] = "CONFLICT"
        self.assertIn("ORIGINAL_REVIEW_EVIDENCE_INCOMPLETE_OR_CONTRADICTORY",
                      self.prepare()["evidenceBlockers"])


if __name__ == "__main__":
    unittest.main()
