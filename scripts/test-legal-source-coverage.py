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


if __name__ == "__main__":
    unittest.main()
