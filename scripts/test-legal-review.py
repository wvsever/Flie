"""Synthetic evidence, stale review and queue coverage tests."""
import copy
import importlib.util
import pathlib
import tempfile
import unittest

spec = importlib.util.spec_from_file_location("legal_review", pathlib.Path(__file__).with_name("legal-review.py"))
review = importlib.util.module_from_spec(spec)
spec.loader.exec_module(review)


def fixture():
    sid, sha, pid = "synthetic", "a" * 64, "p-" + "b" * 24
    reg = "REG-12345678-1234-4234-8234-123456789abc"
    source = {"id": sid, "sha256": sha, "authority": "LEGISLATION", "status": "VERIFIED",
              "extraction": "EXTRACTED", "topics": [reg]}
    p = {"id": pid, "source": sid, "sourceSha256": sha, "article": "Art. 1", "paragraph": "",
         "versionId": "123", "versionStart": "2026-01-01", "versionEnd": "", "locator": "line 1", "firstBlock": 1}
    proposal = {"schemaVersion": "1.1.0", "id": "lk-12345678-1234-4234-8234-123456789abc",
        "kind": "obligation", "title": "Synthetic", "jurisdiction": "UNKNOWN", "regulatoryIds": [reg],
        "evidence": [{"id": "e1", "sourceId": sid, "sourceSha256": sha, "passageId": pid,
                      "versionId": "123", "versionStart": "2026-01-01", "versionEnd": "",
                      "quote": "The worker must report."}],
        "actor": {"text": "Worker", "evidenceIds": ["e1"]},
        "action": {"text": "Report", "evidenceIds": ["e1"]},
        "conditions": [], "exceptions": [], "timing": [], "quantities": [],
        "limitations": ["Synthetic only."], "review": None}
    return source, p, reg, proposal


class ReviewTests(unittest.TestCase):
    def test_exact_quote_and_stale_review(self):
        source, p, reg, proposal = fixture()
        args = ({source["id"]: source}, {p["id"]: p}, {reg}, lambda sid, pid: "The worker must report.")
        self.assertEqual(review.validate(proposal, *args), "PROPOSED")
        bad = copy.deepcopy(proposal)
        bad["evidence"][0]["quote"] = "The worker may report."
        with self.assertRaises(ValueError):
            review.validate(bad, *args)
        bad = copy.deepcopy(proposal)
        bad["evidence"][0]["sourceSha256"] = "c" * 64
        with self.assertRaises(ValueError):
            review.validate(bad, *args)
        bad = copy.deepcopy(proposal)
        bad["conditions"] = [{"text": "Invented", "evidenceIds": ["e9"]}]
        with self.assertRaises(ValueError):
            review.validate(bad, *args)
        proposal["review"] = {"decision": "RESEARCH_REVIEWED", "reviewer": "synthetic reviewer",
            "reviewedOn": "2020-01-01", "registerId": reg, "propositionSha256": review.proposition_digest(proposal),
            "originalChecked": True, "applicabilityChecked": True, "notes": "Synthetic only."}
        self.assertEqual(review.validate(proposal, *args), "RESEARCH_REVIEWED")
        proposal["action"]["text"] = "Different action"
        with self.assertRaises(ValueError):
            review.validate(proposal, *args)

    def test_version_dates_are_checked_and_not_hashed(self):
        source, p, reg, proposal = fixture()
        args = ({source["id"]: source}, {p["id"]: p}, {reg}, lambda sid, pid: "The worker must report.")
        before = review.proposition_digest(proposal)
        for change in [{"versionStart": "2025-01-01"}, {"versionEnd": "2026-12-31"}]:
            bad = copy.deepcopy(proposal)
            bad["evidence"][0].update(change)
            with self.assertRaisesRegex(ValueError, "fill"):
                review.validate(bad, *args)
        bad = copy.deepcopy(proposal)
        del bad["evidence"][0]["versionEnd"]
        with self.assertRaises(ValueError):
            review.validate(bad, *args)
        old = copy.deepcopy(proposal)
        old["schemaVersion"] = "1.0.0"
        with self.assertRaisesRegex(ValueError, "fill"):
            review.validate(old, *args)
        # The dates of the quoted lines win over the passage row when the caller knows them.
        dated = copy.deepcopy(proposal)
        dated["evidence"][0].update(versionStart="2026-02-01", versionEnd="2026-12-10")
        self.assertEqual(review.validate(dated, *args, quote_dates=lambda s, q, t: ("2026-02-01", "2026-12-10")),
                         "PROPOSED")
        self.assertEqual(review.proposition_digest(dated), before)
        self.assertEqual(review.day_of("2019-06-01T00:00:00"), "2019-06-01")
        self.assertEqual(review.day_of(""), "")

    def test_version_period_and_status(self):
        today = review.datetime.date(2026, 12, 9)
        evidence = [{"versionStart": "2019-10-01", "versionEnd": ""},
                    {"versionStart": "2021-01-01", "versionEnd": "2026-12-10"},
                    {"versionStart": "", "versionEnd": ""}]
        self.assertEqual(review.version_period(evidence), ("2021-01-01", "2026-12-10"))
        self.assertEqual(review.version_period([{"versionStart": "", "versionEnd": ""}]), ("", ""))
        cases = [("", "", "UNDATED"), ("2027-01-01", "", "NOT_YET_IN_FORCE"), ("2019-01-01", "2026-12-08", "ENDED"),
                 ("2019-01-01", "2026-12-09", "ENDS_SOON"), ("2019-01-01", "2027-02-07", "ENDS_SOON"),
                 ("2019-01-01", "2027-02-08", "IN_FORCE"), ("2019-01-01", "", "IN_FORCE"),
                 ("", "2030-01-01", "IN_FORCE"), ("2027-01-01", "2026-01-01", "EMPTY")]
        for start, end, expected in cases:
            self.assertEqual(review.version_status(start, end, today), expected, (start, end))

    def test_archive_dates_of_quoted_lines_and_fill_patch(self):
        Block = review.index.Block
        blocks = [Block("ART. 1. (vanaf 2019-10-01 tot 2026-12-10)", "l1", start="2019-10-01", end="2026-12-10"),
                  Block("Old text.", "l2", start="2019-10-01", end="2026-12-10"),
                  Block("BIJLAGE 1. (vanaf 2026-12-11)", "l3", start="2026-12-11"),
                  Block("New text.", "l4", start="2026-12-11")]
        archive = review.Archive.__new__(review.Archive)
        archive.cache = {"s": {"p": blocks}}
        self.assertEqual(archive.dates("s", "p", "Old text."), ("2019-10-01", "2026-12-10"))
        self.assertEqual(archive.dates("s", "p", "New text."), ("2026-12-11", ""))
        self.assertEqual(archive.dates("s", "p", "text.\nBIJLAGE"), ("", ""))
        with self.assertRaises(ValueError):
            archive.dates("s", "p", "absent")
        _, _, _, proposal = fixture()
        old = copy.deepcopy(proposal)
        old["schemaVersion"] = "1.0.0"
        for e in old["evidence"]:
            del e["versionStart"], e["versionEnd"]
        raw = review.json.dumps(old, ensure_ascii=False, indent=2) + "\n"
        out = review.patched(raw, proposal, "synthetic").decode()
        self.assertEqual(review.json.loads(out), proposal)
        self.assertEqual(review.patched(out, proposal, "synthetic").decode(), out)
        self.assertEqual(len(out.splitlines()), len(raw.splitlines()) + 2)

    def test_second_opinions_are_advisory_and_validated(self):
        source, p, reg, proposal = fixture()
        args = ({source["id"]: source}, {p["id"]: p}, {reg}, lambda sid, pid: "The worker must report.")
        before = review.proposition_digest(proposal)
        opinion = {"reviewer": "Fable", "reviewedOn": "2020-01-01", "verdict": "CORRECTED",
                   "report": "docs/legal-knowledge/research-results/synthetic-review.md"}
        proposal["secondOpinions"] = [opinion]
        self.assertEqual(review.validate(proposal, *args), "PROPOSED")
        self.assertEqual(review.proposition_digest(proposal), before)
        proposal["review"] = {"decision": "RESEARCH_REVIEWED", "reviewer": "synthetic reviewer",
            "reviewedOn": "2020-01-02", "registerId": reg, "propositionSha256": before,
            "originalChecked": True, "applicabilityChecked": True, "notes": "Synthetic only."}
        proposal["secondOpinions"].append(dict(opinion, reviewedOn="2020-01-03", verdict="OK"))
        self.assertEqual(review.validate(proposal, *args), "RESEARCH_REVIEWED")
        proposal["review"] = None
        for change in [{"verdict": "APPROVED"}, {"reviewer": " "}, {"reviewedOn": "2999-01-01"},
                       {"report": "docs/other.md"}, {"report": "docs/legal-knowledge/research-results/../x.md"},
                       {"extra": "field"}]:
            bad = copy.deepcopy(proposal)
            bad["secondOpinions"] = [dict(opinion, **change)]
            with self.assertRaises(ValueError):
                review.validate(bad, *args)
        bad = copy.deepcopy(proposal)
        bad["secondOpinions"] = [dict(opinion, reviewedOn="2020-02-01"), opinion]
        with self.assertRaises(ValueError):
            review.validate(bad, *args)
        bad["secondOpinions"] = []
        with self.assertRaises(ValueError):
            review.validate(bad, *args)
        with self.assertRaises(ValueError):
            review.validate(proposal, *args, report_exists=lambda path: False)

    def test_queue_groups_all_candidates_and_detects_missing(self):
        source, p, _, _ = fixture()
        with tempfile.TemporaryDirectory() as temp:
            root = pathlib.Path(temp)
            idx = root / "index"
            review.write(idx / "sources.jsonl", review.encoded(source))
            review.write(idx / "passages" / (source["id"] + ".jsonl"), review.encoded(p))
            shard = root / "shards/legal-knowledge-shard-0"
            candidates = [{"id": "k-" + ch * 32, "sourceId": source["id"], "sourceSha256": source["sha256"],
                           "passageId": p["id"], "kind": kind, "reviewStatus": "UNREVIEWED",
                           "signal": kind, "context": "synthetic"}
                          for ch, kind in [("a", "obligation"), ("b", "deadline")]]
            raw = b"".join(review.encoded(c) for c in candidates)
            review.write(shard / "candidates.jsonl", raw)
            review.write(shard / "manifest.json", review.encoded({"shard": 0, "shards": 1,
                "candidateCount": 2, "candidateSha256": review.digest(raw)}))
            coverage = root / "coverage.json"
            review.write(coverage, review.encoded({"reviewStatus": "UNREVIEWED", "method": "LEXICAL_SIGNAL",
                "sourceCount": 1, "passageCount": 1, "matchedPassages": 1, "candidateCount": 2,
                "byKind": {"obligation": 1, "deadline": 1}}))
            out = root / "out"
            report = review.queue(root / "shards", coverage, idx, out)
            self.assertEqual(report["packageCount"], 1)
            packages = list(review.rows(out / "packages.jsonl"))
            self.assertEqual(len(packages[0]["passages"]), 1)
            self.assertEqual(packages[0]["priority"], "ACTIONABLE_SIGNAL")
            self.assertEqual(len(packages[0]["passages"][0]["candidateIds"]), 2)
            self.assertEqual(report, review.queue(root / "shards", coverage, idx, out))
            (shard / "candidates.jsonl").write_text("{}\n")
            with self.assertRaises(ValueError):
                review.queue(root / "shards", coverage, idx, out)


if __name__ == "__main__":
    unittest.main()
