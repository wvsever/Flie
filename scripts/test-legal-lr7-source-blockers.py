#!/usr/bin/env python3
"""Regression tests for the independent source diagnostic projection."""
import copy
import json
import pathlib
import tempfile
import unittest

from legalfactory import source_blockers as sb

PID, DEP = "lk-test", "lk-dependency"
SHA, OLD = "a" * 64, "b" * 64
REF = "result.json"


class SourceBlockerTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = pathlib.Path(self.temp.name)
        self.generated = self.root / "docs/legal-knowledge/generated"
        (self.generated / "passages").mkdir(parents=True)
        (self.root / "legal-sources").mkdir()
        (self.generated / "sources.jsonl").write_text(json.dumps(
            {"id": "s", "file": "s.html", "sha256": SHA, "authority": "LEGISLATION"}) + "\n")
        self.raw = {PID: {"id": PID, "evidence": [{"id": "e1", "sourceId": "s", "passageId": "p1",
                                                "sourceSha256": SHA, "versionId": "v1"}]}}
        self.item = {"propositionId": PID, "inputSha256": SHA, "findings": []}
        self.a = {"propositionId": PID, "propositionDigest": SHA, "resultReference": REF,
                  "reviewerSession": "reviewer", "dimensions": {}, "productRelevance": {},
                  "findingSubcodes": [], "sourceDigests": {}, "dependencyDigests": {}}
        self.entries = [{"id": "qa-test", "assessment": self.a}]

    def archive(self, index=True):
        (self.root / "legal-sources/s.html").write_text("synthetic")
        if index:
            (self.generated / "passages/s.jsonl").write_text(json.dumps(
                {"id": "p1", "article": "Article 4", "paragraph": "§ 1", "versionId": "v1"}) + "\n")

    def project(self, reviewed=True):
        return sb.project(PID, self.raw, sb.Catalog(self.root), self.entries if reviewed else [],
                          {REF: {"items": [self.item]}})

    def codes(self, reviewed=True):
        return {r["code"] for r in self.project(reviewed)}

    def test_archive_and_index_are_independent(self):
        self.assertEqual(self.codes(False), {"SOURCE_NOT_DOWNLOADED"})
        self.archive(False)
        self.assertEqual(self.codes(False), {"SOURCE_NOT_INDEXED"})
        self.archive()
        self.assertEqual(self.codes(False), set())

    def test_unread_existing_source_never_implies_missing(self):
        self.archive()
        self.item["unreadSources"] = ["s"]
        self.assertEqual(self.codes(), {"SOURCE_NOT_REVIEWED"})
        self.assertEqual(self.project()[0]["sourceId"], "s")

    def test_legacy_ambiguous_gap_is_unknown_not_missing(self):
        self.archive()
        self.a["dimensions"]["contextCompleteness"] = {"missingSources": ["unidentified decree"],
                                                         "value": "UNKNOWN", "evidenceRefs": []}
        self.assertEqual(self.codes(), {"UNKNOWN", "SOURCE_IDENTITY_UNVERIFIED"})

    def test_multiple_independent_blockers_and_version(self):
        self.archive()
        self.raw[PID]["evidence"][0].update(sourceSha256=OLD, passageId="missing")
        self.item["unreadSources"] = ["s"]
        self.assertEqual(self.codes(), {"SOURCE_VERSION_MISSING", "EVIDENCE_NOT_LINKED", "SOURCE_NOT_REVIEWED"})
        self.assertEqual(self.codes(False), {"SOURCE_VERSION_MISSING", "EVIDENCE_NOT_LINKED"})

    def test_semantic_findings_and_provenance(self):
        self.archive()
        self.item["findings"] = [{"id": "f1", "resolution": "OPEN", "severity": "CRITICAL",
                                  "path": "/legalValidity", "explanation": "Synthetic unresolved chain",
                                  "evidenceIds": ["e1"]}]
        self.a["findingSubcodes"] = [{"findingId": "f1", "subcode": code} for code in
                                      ("AMENDMENT_CHAIN_INCOMPLETE", "IMPLEMENTING_INSTRUMENT_MISSING")]
        self.assertEqual(self.codes(), {"AMENDMENT_CHAIN_INCOMPLETE", "IMPLEMENTING_INSTRUMENT_MISSING"})
        for row in self.project():
            self.assertEqual(row["legalProvision"], "Article 4 § 1")
            self.assertEqual(row["severity"], "CRITICAL")
            self.assertEqual(row["supportingEvidence"][0]["findingId"], "f1")
            self.assertEqual(row["classificationBasis"], "REVIEW_REPORTED")
        self.item["findings"][0]["resolution"] = "RESOLVED"
        self.assertEqual(self.codes(), set())

    def test_force_conflict_and_dependency(self):
        self.archive()
        self.a["dependencyDigests"][DEP] = OLD
        self.raw[DEP] = {"id": DEP, "evidence": []}
        for name, value in (("legalForce", "UNKNOWN"), ("evidenceCompleteness", "CONTRADICTORY")):
            self.a["dimensions"][name] = {"missingSources": [], "value": value, "evidenceRefs": ["e1"]}
        rows = self.project()
        self.assertEqual({r["code"] for r in rows}, {"LEGAL_FORCE_UNVERIFIED", "SOURCE_CONFLICT", "EVIDENCE_NOT_LINKED"})
        self.assertEqual(next(r for r in rows if r["code"] == "EVIDENCE_NOT_LINKED")["dependencyPropositionId"], DEP)
        self.assertEqual(rows, self.project())

    def test_no_assessment_does_not_infer_unread_or_missing(self):
        self.archive()
        self.assertEqual(self.codes(False), set())
        before = copy.deepcopy(self.raw)
        self.project(False)
        self.assertEqual(before, self.raw)

    def test_unregistered_evidence_is_not_download_absence(self):
        self.raw[PID]["evidence"][0]["sourceId"] = "unregistered"
        self.assertEqual(self.codes(), {"SOURCE_IDENTITY_UNVERIFIED"})


if __name__ == "__main__":
    unittest.main()
