"""Synthetic evidence, stale review and queue coverage tests."""
import copy
import importlib.util
import pathlib
import tempfile
import unittest
from unittest.mock import patch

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
    def test_structured_legal_validity_interval_validation(self):
        source, p, reg, proposal = fixture()
        args = ({source["id"]:source},{p["id"]:p},{reg},lambda sid,pid:"The worker must report.")
        proposal["schemaVersion"] = "1.2.0"
        interval = {"from":"2026-01-01","until":"2027-01-01","legalForce":"IN_FORCE",
                    "application":"APPLICABLE","boundaryKind":"PARTIAL_COMMENCEMENT","evidenceIds":["e1"]}
        proposal["legalValidity"] = {"verifiedOn":"2026-12-13","intervals":[interval]}
        self.assertEqual(review.validate(proposal,*args),"PROPOSED")
        digest = review.proposition_digest(proposal)
        interval["until"] = "2028-01-01"
        self.assertNotEqual(review.proposition_digest(proposal),digest)
        for changes in ({"until":"2025-01-01"},{"evidenceIds":["e9"]},{"condition":"unresolved order"},
                        {"legalForce":"SUSPENDED"}):
            bad = copy.deepcopy(proposal)
            bad["legalValidity"]["intervals"][0].update(changes)
            with self.assertRaises(ValueError):
                review.validate(bad,*args)

    def test_cached_record_validation_binds_real_archive_and_passage(self):
        source, passage, reg, proposal = fixture()
        with tempfile.TemporaryDirectory() as tmp:
            root = pathlib.Path(tmp)
            (root / "legal-sources").mkdir()
            archive = root / "legal-sources/synthetic.txt"
            archive.write_bytes(b"The worker must report.")
            source.update(file=archive.name, sha256=review.digest(archive.read_bytes()))
            passage["sourceSha256"] = source["sha256"]
            proposal["evidence"][0]["sourceSha256"] = source["sha256"]
            registry, indexed = {source["id"]: source}, {passage["id"]: passage}

            def key(record=proposal):
                return review.ArchiveValidationInputs(root, registry, indexed, {reg}).key(record)

            first = key()
            self.assertIsNotNone(first)
            self.assertEqual(key(), first)
            self.assertNotEqual(key(dict(proposal, title="Revised")), first)
            passage["versionStart"] = "2026-02-01"
            self.assertNotEqual(key(), first)
            passage["versionStart"] = "2026-01-01"
            self.assertEqual(key(), first)
            source["status"] = "UNKNOWN"
            self.assertNotEqual(key(), first)
            source["status"] = "VERIFIED"
            archive.write_bytes(b"Changed without updating registry.")
            self.assertIsNone(key())
            archive.write_bytes(b"The worker must report.")
            self.assertEqual(key(), first)
            archive.unlink()
            self.assertIsNone(key())

    def test_check_reuses_success_and_recomputes_temporal_report(self):
        source, passage, reg, proposal = fixture()
        with tempfile.TemporaryDirectory() as tmp:
            root = pathlib.Path(tmp)
            folder = root / "docs/legal-knowledge/propositions"
            folder.mkdir(parents=True)
            (root / "docs/regulations-details.md").write_text(f"## {reg}\n", encoding="utf-8")
            (root / "legal-sources").mkdir()
            archived = root / "legal-sources/synthetic.txt"
            archived.write_bytes(b"The worker must report.")
            source.update(file=archived.name, sha256=review.digest(archived.read_bytes()))
            passage["sourceSha256"] = source["sha256"]
            proposal["evidence"][0]["sourceSha256"] = source["sha256"]
            path = folder / (proposal["id"] + ".json")
            path.write_bytes(review.encoded(proposal))
            cache = root / "cache.json"
            with patch.object(review, "Archive") as archive, patch.object(
                    review.index, "read_passages", return_value=[passage]), patch.object(
                    review, "validate", wraps=review.validate) as validator:
                archive.return_value.registry = {source["id"]: source}
                archive.return_value.quotable.return_value = "The worker must report."
                archive.return_value.dates.return_value = ("2026-01-01", "")
                before = review.check(root, today=review.datetime.date(2025, 12, 31), blind=True, cache_path=cache)
                after = review.check(root, today=review.datetime.date(2026, 12, 31), blind=True, cache_path=cache)
                self.assertEqual(validator.call_count, 1)
                self.assertNotEqual(before["byVersionStatus"], after["byVersionStatus"])
                proposal["title"] = "Changed"
                path.write_bytes(review.encoded(proposal))
                review.check(root, blind=True, cache_path=cache)
                self.assertEqual(validator.call_count, 2)

    def test_strict_json_input(self):
        with tempfile.TemporaryDirectory() as tmp:
            path = pathlib.Path(tmp) / "record.json"
            for raw in ('{"evidence": [{"id": "e1", "id": "e2"}]}', '{"x": NaN}', '{"x": Infinity}'):
                path.write_text(raw, encoding="utf-8")
                with self.assertRaises(ValueError):
                    review.read(path)
            path.write_text('{"evidence": [{"id": "e1"}, {"id": "e2"}]}', encoding="utf-8")
            self.assertEqual(len(review.read(path)["evidence"]), 2)

    def test_check_reports_all_invalid_propositions(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = pathlib.Path(tmp)
            folder = root / "docs/legal-knowledge/propositions"
            folder.mkdir(parents=True)
            (root / "docs/regulations-details.md").write_text("", encoding="utf-8")
            (folder / "bad-a.json").write_text('{"id": "bad-a", "id": "bad-a"}', encoding="utf-8")
            (folder / "bad-b.json").write_text("[]", encoding="utf-8")
            (folder / "bad-c.json").write_text('{"id": "wrong-name"}', encoding="utf-8")
            out = root / "report"
            with patch.object(review, "Archive") as archive, patch.object(review.index, "read_passages", return_value=[]):
                archive.return_value.registry = {}
                with self.assertRaises(ValueError) as raised:
                    review.check(root, output=out, blind=True)
            message = str(raised.exception)
            self.assertIn("3 invalid proposition(s)", message)
            self.assertIn("bad-a.json: duplicate JSON key", message)
            self.assertIn("bad-b.json: proposition must be a JSON object", message)
            self.assertIn("bad-c.json: duplicate or misnamed proposition", message)
            self.assertFalse((out / "propositions.json").exists())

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

    def test_quotation_recorded_before_the_encoding_correction_stays_valid(self):
        Block = review.index.Block
        archive = review.Archive.__new__(review.Archive)
        archive.cache = {"s": {"p": [Block("In de in § 1 bedoelde gevallen;", "l1", start="2020-01-01",
                                           historical="In de in \ufffd 1 bedoelde gevallen;"),
                                     Block("een priv\u00e9woning.", "l2", start="2020-01-01",
                                           historical="een priv\ufffdwoning.")]}}
        source, p, reg, proposal = fixture()
        self.assertNotIn("\ufffd", archive.text("s", "p"))
        for quote, correct in [("in \ufffd 1 bedoelde", "in § 1 bedoelde"), ("in § 1 bedoelde", "in § 1 bedoelde"),
                               ("gevallen;\neen priv\ufffdwoning", "gevallen;\neen priv\u00e9woning")]:
            proposal["evidence"][0]["quote"] = quote
            review.validate(proposal, {source["id"]: source}, {p["id"]: p}, {reg}, lambda *_: archive.quotable("s", "p"))
            self.assertEqual(archive.dates("s", "p", quote), ("2020-01-01", ""))
            self.assertEqual(archive.corrected("s", "p", quote), correct)
        for quote in ("in \ufffd 2 bedoelde", "priv\ufffdwoning.\n\0"):
            proposal["evidence"][0]["quote"] = quote
            with self.assertRaisesRegex(ValueError, "quotation absent"):
                review.validate(proposal, {source["id"]: source}, {p["id"]: p}, {reg},
                                lambda *_: archive.quotable("s", "p"))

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

LK2 = "lk-22345678-1234-4234-8234-123456789abc"
SECOND_REPORT = "docs/legal-knowledge/research-results/synthetic-review.md"


def legacy_digest(review, proposal):
    """The pre-1.2.0 algorithm, computed literally, to prove digest version 2 does not move old digests."""
    claims = {k: v for k, v in proposal.items() if k not in {"review", "secondOpinions", "schemaVersion"}}
    claims["evidence"] = [{k: v for k, v in e.items() if k not in {"versionStart", "versionEnd"}}
                          for e in claims.get("evidence", [])]
    raw = (review.json.dumps(claims, ensure_ascii=False, sort_keys=True, separators=(",", ":"), allow_nan=False) + "\n").encode()
    return review.hashlib.sha256(raw).hexdigest()


def full_fixture():
    source, p, reg, proposal = fixture()
    proposal = copy.deepcopy(proposal)
    proposal["schemaVersion"] = "1.2.0"
    leaf = {"fact": "workerCount", "operator": "GTE", "evidenceIds": ["e1"],
            "value": {"kind": "COUNT", "amount": "10", "unit": "PERSON"}}
    proposal.update({
        "priority": {"level": "P1", "rationale": "Synthetic."},
        "authorityType": "LEGISLATION",
        "applicability": {"status": "PARTIAL", "jurisdiction": "BE", "sectors": ["construction"],
                          "activities": ["reporting"], "actors": ["worker"], "evidenceIds": ["e1"], "limits": "Synthetic."},
        "legalValidity": {"verifiedOn": "2026-12-01",
            "publication": {"status": "UNKNOWN"},
            "entryIntoForce": {"status": "KNOWN", "value": "2026-01-01", "evidenceIds": ["e1"]},
            "applicationUntil": {"status": "OPEN_ENDED", "note": "No end."},
            "transitional": [{"text": "None", "evidenceIds": ["e1"]}]},
        "relationships": [{"type": "DEPENDS_ON", "target": LK2, "evidenceIds": ["e1"], "note": "Synthetic."}],
        "unresolvedReferences": [{"type": "IMPLEMENTS", "citation": "Art. 9", "sourceId": "synthetic",
                                  "evidenceIds": ["e1"], "note": "Absent."}],
        "semanticClaims": [{"id": "s1", "role": "TRIGGER", "validation": "UNVALIDATED", "note": "x",
            "expression": {"op": "AND", "args": [leaf, {"op": "NOT", "arg": dict(leaf, operator="LT")}]}}],
        "coverage": {"conditions": {"status": "PARTIAL", "justification": "Synthetic.", "passageIds": [p["id"]]}},
        "lifecycle": {"state": "SUPERSEDED", "reason": "Synthetic.", "successorIds": [LK2]},
    })
    return source, p, reg, proposal


class Review12Tests(unittest.TestCase):
    def args(self, parts):
        source, p, reg, _ = parts
        return ({source["id"]: source}, {p["id"]: p}, {reg}, lambda sid, pid: "The worker must report.")

    def test_legacy_and_full_fixtures_pass(self):
        parts = fixture()
        self.assertEqual(review.validate(parts[3], *self.args(parts)), "PROPOSED")
        full = full_fixture()
        self.assertEqual(review.validate(full[3], *self.args(full)), "PROPOSED")

    def test_invalid_optional_fields_are_rejected(self):
        full = full_fixture()
        args = self.args(full)

        def mutate(fn):
            bad = copy.deepcopy(full[3])
            fn(bad)
            with self.assertRaises(ValueError):
                review.validate(bad, *args)
        mutate(lambda b: b["legalValidity"].update(entryIntoForce={"status": "KNOWN", "value": "2026-01-01", "evidenceIds": []}))
        mutate(lambda b: b["legalValidity"].update(entryIntoForce={"status": "KNOWN", "evidenceIds": ["e1"]}))
        mutate(lambda b: b["legalValidity"].update(publication={"status": "UNKNOWN", "value": "2026-01-01"}))
        mutate(lambda b: b["legalValidity"].update(publication={"status": "KNOWN", "value": "2026-02-30", "evidenceIds": ["e1"]}))
        mutate(lambda b: b["priority"].update(level="P9"))
        mutate(lambda b: b.update(authorityType="OTHER"))
        mutate(lambda b: b["lifecycle"].update(extra=1))
        mutate(lambda b: b["relationships"][0].update(evidenceIds=["e9"]))
        mutate(lambda b: b["relationships"][0].update(type="LINKS"))
        mutate(lambda b: b["relationships"][0].update(target="lk-bad"))
        mutate(lambda b: b["semanticClaims"][0]["expression"]["args"][0]["value"].update(amount=10.5))
        mutate(lambda b: b["semanticClaims"][0]["expression"]["args"][0]["value"].update(amount="1e3"))
        mutate(lambda b: b["semanticClaims"][0].update(expression={"op": "AND", "args": [b["semanticClaims"][0]["expression"]["args"][0]]}))
        mutate(lambda b: b["semanticClaims"][0].update(expression={"op": "NOT", "args": []}))
        mutate(lambda b: b["semanticClaims"][0]["expression"]["args"][0].update(evidenceIds=["e7"]))
        mutate(lambda b: b["semanticClaims"][0]["expression"]["args"][0].update(evidenceIds=[]))
        mutate(lambda b: b["coverage"]["conditions"].update(status="DONE"))
        mutate(lambda b: b["coverage"]["conditions"].update(passageIds=["p-short"]))
        mutate(lambda b: b["applicability"].update(sectors=["a", "a"]))
        mutate(lambda b: b.update(unknownField=True))
        # 1.1.0 files reject every new field exactly as before.
        for key in review.OPTIONAL_FIELDS:
            old = copy.deepcopy(fixture()[3])
            old[key] = full[3][key]
            with self.assertRaises(ValueError):
                review.validate(old, *self.args(fixture()))

    def test_optional_evidence_counts_as_used(self):
        source, p, reg, proposal = full_fixture()
        proposal["evidence"].append(dict(proposal["evidence"][0], id="e2"))
        args = self.args((source, p, reg, proposal))
        with self.assertRaisesRegex(ValueError, "unused"):
            review.validate(proposal, *args)
        proposal["relationships"][0]["evidenceIds"] = ["e1", "e2"]
        self.assertEqual(review.validate(proposal, *args), "PROPOSED")

    def test_digest_version_2(self):
        self.assertEqual(review.DIGEST_VERSION, "2")
        parts = fixture()
        proposal = parts[3]
        self.assertEqual(review.proposition_digest(proposal), legacy_digest(review, proposal))
        proposal["review"] = {"decision": "RESEARCH_REVIEWED", "reviewer": "synthetic reviewer",
            "reviewedOn": "2020-01-01", "registerId": parts[2], "propositionSha256": legacy_digest(review, proposal),
            "originalChecked": True, "applicabilityChecked": True, "notes": "Synthetic only."}
        self.assertEqual(review.validate(proposal, *self.args(parts)), "RESEARCH_REVIEWED")
        migrated = copy.deepcopy(proposal)
        migrated["schemaVersion"] = "1.2.0"
        self.assertEqual(review.proposition_digest(migrated), review.proposition_digest(proposal))
        self.assertEqual(review.validate(migrated, *self.args(parts)), "RESEARCH_REVIEWED")
        # Changing a claim invalidates the review.
        migrated["action"]["text"] = "Different"
        with self.assertRaises(ValueError):
            review.validate(migrated, *self.args(parts))

    def test_digest_inclusion_and_exclusion(self):
        _, _, _, base = full_fixture()
        before = review.proposition_digest(base)
        for change in [lambda b: b["priority"].update(level="P0"),
                       lambda b: b["lifecycle"].update(state="HISTORICAL"),
                       lambda b: b["evidence"][0].update(versionStart="2020-01-01")]:
            changed = copy.deepcopy(base)
            change(changed)
            self.assertEqual(review.proposition_digest(changed), before)
        for change in [lambda b: b["relationships"][0].update(note="Other."),
                       lambda b: b["applicability"].update(status="UNKNOWN"),
                       lambda b: b["coverage"]["conditions"].update(status="COMPLETE"),
                       lambda b: b["semanticClaims"][0].update(validation="REVIEWED"),
                       lambda b: b["legalValidity"].update(verifiedOn="2026-12-02")]:
            changed = copy.deepcopy(base)
            change(changed)
            self.assertNotEqual(review.proposition_digest(changed), before)

    def test_second_opinion_bindings_and_stale_report(self):
        parts = full_fixture()
        proposal = parts[3]
        current = review.proposition_digest(proposal)
        opinion = {"reviewer": "Fable", "reviewedOn": "2020-01-01", "verdict": "OK", "report": SECOND_REPORT,
                   "propositionSha256": current, "digestVersion": "2", "sessionId": "session-1234",
                   "reviewedAt": "2020-01-01T10:00:00Z", "result": "docs/legal-knowledge/review/results/r.json"}
        proposal["secondOpinions"] = [opinion]
        self.assertEqual(review.validate(proposal, *self.args(parts)), "PROPOSED")
        self.assertEqual(review.stale_second_opinions(proposal), 0)
        proposal["secondOpinions"].append(dict(opinion, propositionSha256="f" * 64))
        self.assertEqual(review.validate(proposal, *self.args(parts)), "PROPOSED")
        self.assertEqual(review.stale_second_opinions(proposal), 1)
        for drop in ("digestVersion", "sessionId"):
            bad = copy.deepcopy(proposal)
            del bad["secondOpinions"][0][drop]
            with self.assertRaises(ValueError):
                review.validate(bad, *self.args(parts))
        bad = copy.deepcopy(proposal)
        bad["secondOpinions"][0]["digestVersion"] = "1"
        with self.assertRaises(ValueError):
            review.validate(bad, *self.args(parts))
        # A 1.1.0 file takes no binding fields.
        old = fixture()
        old[3]["secondOpinions"] = [{k: opinion[k] for k in ("reviewer", "reviewedOn", "verdict", "report")}
                                    | {"sessionId": "session-1234"}]
        with self.assertRaises(ValueError):
            review.validate(old[3], *self.args(old))
        # A review record may carry the binding fields in 1.2.0.
        proposal["secondOpinions"] = [opinion]
        proposal["review"] = {"decision": "RESEARCH_REVIEWED", "reviewer": "r", "reviewedOn": "2020-01-02",
            "registerId": parts[2], "propositionSha256": current, "originalChecked": True,
            "applicabilityChecked": True, "notes": "Synthetic.", "digestVersion": "2",
            "sessionId": "session-9999", "result": "docs/legal-knowledge/review/results/r.json"}
        self.assertEqual(review.validate(proposal, *self.args(parts)), "RESEARCH_REVIEWED")

    def test_migrate(self):
        _, _, _, proposal = fixture()
        raw = review.json.dumps(proposal, ensure_ascii=False, indent=2) + "\n"
        with tempfile.TemporaryDirectory() as temp:
            root = pathlib.Path(temp)
            folder = root / "docs/legal-knowledge/propositions"
            folder.mkdir(parents=True)
            other = "lk-32345678-1234-4234-8234-123456789abc"
            target = folder / (proposal["id"] + ".json")
            untouched = folder / (other + ".json")
            target.write_text(raw)
            untouched.write_text(raw.replace(proposal["id"], other))
            with self.assertRaises(ValueError):
                review.migrate(root)
            self.assertEqual(review.migrate(root, [proposal["id"]], dry_run=True), [target])
            self.assertEqual(target.read_text(), raw)
            self.assertEqual(review.migrate(root, [proposal["id"]]), [target])
            expected = raw.replace('"schemaVersion": "1.1.0"', '"schemaVersion": "1.2.0"')
            self.assertEqual(target.read_text(), expected)
            self.assertEqual(untouched.read_text(), raw.replace(proposal["id"], other))
            self.assertEqual(review.migrate(root, [proposal["id"]]), [])
            package = root / "package.json"
            package.write_text(review.json.dumps({"propositionIds": [other]}))
            self.assertEqual(review.migrate(root, package=package), [untouched])
            self.assertEqual(review.migrate(root, everything=True), [])
            with self.assertRaises(ValueError):
                review.migrate(root, ["lk-not-an-id"])


    def test_blind_check_output_hides_second_opinion_verdicts(self):
        result = {"propositionCount": 1, "byStatus": {"PROPOSED": 1},
                  "propositions": [{"id": "lk-x", "secondOpinions": ["CORRECTED"], "status": "PROPOSED"}]}
        self.assertNotIn("secondOpinions", review.json.dumps(review.shown_check(result, True)))
        self.assertEqual(review.shown_check(result, True)["byStatus"], {"PROPOSED": 1})
        self.assertIs(review.shown_check(result, False), result)

    def test_check_enforces_the_graph_leaf_rules(self):  # L4
        full = full_fixture()
        args = self.args(full)
        leaf = lambda b: b["semanticClaims"][0]["expression"]["args"][0]  # noqa: E731

        def reject(fn):
            bad = copy.deepcopy(full[3])
            fn(bad)
            with self.assertRaises(ValueError):
                review.validate(bad, *args)
        reject(lambda b: leaf(b).update(value={"kind": "MONEY", "amount": "5", "currency": "EUR"}) or
               leaf(b)["value"].pop("currency"))  # MONEY needs EUR
        reject(lambda b: leaf(b).update(value={"kind": "DURATION", "amount": "5", "unit": "DAY"}))  # needs dayType
        reject(lambda b: leaf(b).pop("value"))  # a comparison needs a value
        reject(lambda b: leaf(b).update(value={"kind": "CODE"}))  # CODE needs a code
        reject(lambda b: leaf(b).update(value={"kind": "BOOLEAN"}))  # BOOLEAN needs a boolean
        reject(lambda b: leaf(b).update(value={"kind": "DATE"}))  # DATE needs a date
        ok = copy.deepcopy(full[3])
        leaf(ok).update(value={"kind": "DURATION", "amount": "007.5", "unit": "DAY", "dayType": "WORKING"})
        self.assertEqual(review.validate(ok, *args), "PROPOSED")  # same amount pattern as the schema

    def test_review_record_may_carry_reviewed_at(self):  # L5
        parts = full_fixture()
        proposal = copy.deepcopy(parts[3])
        proposal["lifecycle"] = {"state": "ACTIVE", "reason": "Synthetic."}
        proposal["review"] = {"decision": "RESEARCH_REVIEWED", "reviewer": "r", "reviewedOn": "2020-01-02",
            "registerId": parts[2], "propositionSha256": review.proposition_digest(proposal),
            "originalChecked": True, "applicabilityChecked": True, "notes": "Synthetic.", "digestVersion": "2",
            "sessionId": "session-9999", "reviewedAt": "2020-01-02T10:00:00Z"}
        self.assertEqual(review.validate(proposal, *self.args(parts)), "RESEARCH_REVIEWED")
        for bad in ("2020-01-02", "2020-01-02 10:00:00Z", 5):
            proposal["review"]["reviewedAt"] = bad
            with self.assertRaises(ValueError):
                review.validate(proposal, *self.args(parts))
        schema = review.json.loads((review.ROOT / "docs/legal-knowledge/proposition-1.2.0.schema.json").read_text())
        reviewed = schema["properties"]["review"]["oneOf"][1]["properties"]
        self.assertEqual(reviewed["reviewedAt"], {"type": "string", "format": "date-time"})

    def test_migrate_package_shapes_and_atomic_validation(self):  # M5, L2
        _, _, _, proposal = fixture()
        other = "lk-32345678-1234-4234-8234-123456789abc"
        third = "lk-42345678-1234-4234-8234-123456789abc"
        raw = review.json.dumps(proposal, ensure_ascii=False, indent=2) + "\n"
        crlf = raw.replace("\n", "\r\n").encode()
        with tempfile.TemporaryDirectory() as temp:
            root = pathlib.Path(temp)
            folder = root / "docs/legal-knowledge/propositions"
            folder.mkdir(parents=True)
            files = {pid: folder / f"{pid}.json" for pid in (proposal["id"], other, third)}
            for pid, path in files.items():
                path.write_bytes(crlf.replace(proposal["id"].encode(), pid.encode()))
            shapes = [{"members": [{"id": other, "sha256": "a" * 64}]},
                      {"packages": [{"packageId": "lp-" + "a" * 24, "members": [{"id": third, "sha256": "a" * 64}]}]}]
            for shape, pid in zip(shapes, (other, third)):
                package = root / "package.json"
                package.write_text(review.json.dumps(shape))
                self.assertEqual(review.migrate(root, package=package), [files[pid]])
                migrated = files[pid].read_bytes()
                self.assertIn(b'"schemaVersion": "1.2.0"', migrated)
                self.assertEqual(migrated.count(b"\r\n"), crlf.count(b"\r\n"))  # line endings preserved
                self.assertEqual(migrated.count(b"\n"), migrated.count(b"\r\n"))
            for bad in ([], 5, {"members": 5}, {"members": [5]}, {"packages": [5]}, {"other": 1}):
                package.write_text(review.json.dumps(bad))
                with self.assertRaises(ValueError):
                    review.migrate(root, package=package)
            # one bad file among the selected ones: nothing is written
            old = files[proposal["id"]].read_bytes()
            files[third].write_text(review.json.dumps([1]))  # not an object: a clean error
            before = files[proposal["id"]].read_bytes()
            files[other].write_bytes(before.replace(proposal["id"].encode(), other.encode()).replace(
                b'"schemaVersion": "1.2.0"', b'"schemaVersion": "1.1.0"'))
            with self.assertRaises(ValueError):
                review.migrate(root, [proposal["id"], other, third])
            self.assertEqual(files[proposal["id"]].read_bytes(), old)
            self.assertIn(b'"1.1.0"', files[other].read_bytes())
            files[third].write_text(raw.replace(proposal["id"], third))
            files[other].write_text("{")
            with self.assertRaises(ValueError):  # unparsable JSON is also refused before any write
                review.migrate(root, [proposal["id"], third, other])
            self.assertIn(b'"1.1.0"', files[third].read_bytes())


if __name__ == "__main__":
    unittest.main()
