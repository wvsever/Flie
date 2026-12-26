#!/usr/bin/env python3
"""Tests of the structured remote validation operations and the request lanes (ADR 0060 amendment of 13 December
2026): validate.schema, validate.evidence, validate.proposition, validate.branch and validate.history; binding and
stale-result detection; the read-only and serialized lanes; the sweep's skipping of answered requests; evidence cache
invalidation; and the security boundaries (no branch code runs, private refs are removed, names are checked).

Synthetic records, a synthetic archive and a bare repository standing for GitHub; no network, no model, no corpus."""
import copy
import importlib.util
import json
import pathlib
import subprocess
import sys
import tempfile
import threading
import unittest

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from legalfactory import queue, remote, validation  # noqa: E402

spec = importlib.util.spec_from_file_location("remote_tests", HERE / "test-legal-factory-remote.py")
rt = importlib.util.module_from_spec(spec)
spec.loader.exec_module(rt)

REG0 = rt.REG0
SOURCE, SHA = "src-a", "a" * 64
PASSAGE = "p-" + "ab" * 12
TEXT = "Article 1. The contractor shall register every worker before work starts.\nArticle 2. Fines apply."
QUOTE = "The contractor shall register every worker before work starts."
DIGEST = queue.review_module().proposition_digest


def full(n, quote=QUOTE, **changes):
    record = {"schemaVersion": "1.1.0", "id": rt.pid(n), "kind": "obligation", "title": f"Register workers {n}",
              "jurisdiction": "BE", "regulatoryIds": [REG0],
              "evidence": [{"id": "e1", "sourceId": SOURCE, "sourceSha256": SHA, "passageId": PASSAGE,
                            "versionId": "v1", "versionStart": "2020-01-01", "versionEnd": "", "quote": quote}],
              "actor": {"text": "Contractor", "evidenceIds": ["e1"]},
              "action": {"text": "Register every worker before work starts", "evidenceIds": ["e1"]},
              "conditions": [], "exceptions": [], "timing": [], "quantities": [],
              "limitations": ["Synthetic test record."], "review": None}
    record.update(changes)
    return record


class Archive:
    registry = {SOURCE: {"id": SOURCE, "sha256": SHA}}

    def __init__(self):
        self.reads = 0

    def text(self, sid, pid):
        self.reads += 1
        if (sid, pid) != (SOURCE, PASSAGE):
            raise ValueError("passage missing in original re-extraction")
        return TEXT

    quotable = text

    def dates(self, sid, pid, quote):
        if quote not in self.text(sid, pid):
            raise ValueError("quotation absent from extracted passage")
        return "2020-01-01", ""


class StubContext(validation.Context):
    """Main's archive replaced by a one-passage synthetic archive; the real validator and checks run on it."""

    def __init__(self, root, validator=None, digest_fn=None):
        super().__init__(root, validator, digest_fn)
        self._archive = Archive()
        self._indexed = {PASSAGE: {"id": PASSAGE, "source": SOURCE, "sourceSha256": SHA, "versionId": "v1",
                                   "versionStart": "2020-01-01", "versionEnd": ""}}
        self._topics = {REG0}
        self._fingerprint = "f" * 64
        # Synthetic archive has no real file. Inject its identity only in this test
        # context; production always hashes the actual source bytes.
        self._validation_inputs = self.review.ArchiveValidationInputs(
            root, self._archive.registry, self._indexed, self._topics)
        self._validation_inputs.source_key = lambda sid: validation.sha256(
            [self._archive.registry[sid], TEXT])

    def validate(self, proposition):
        if self._validator is not None:
            return self._validator(proposition)
        a = self._archive
        return self.review.validate(proposition, a.registry, self._indexed, self._topics, a.text,
                                    self.report_exists, a.dates)


def codes(row):
    return [d["code"] for d in row["diagnostics"]]


class RecordChecksTest(unittest.TestCase):
    def setUp(self):
        self.ctx = StubContext(HERE.parent)

    def check(self, record, checks=validation.CHECKS, **kw):
        return validation.validate_record(self.ctx, record, {}, checks, **kw)

    def test_a_valid_record_has_no_diagnostics(self):
        row = self.check(full(1))
        self.assertTrue(row["valid"], row["diagnostics"])
        self.assertEqual(row["digest"], DIGEST(full(1)))
        self.assertEqual(row["evidence"], [{"evidenceId": "e1", "sourceId": SOURCE, "passageId": PASSAGE,
                                            "valid": True}])

    def test_quotation_error_names_evidence_source_passage_and_divergence(self):
        row = self.check(full(1, quote="The contractor shall register every worker after work starts."))
        self.assertFalse(row["valid"])
        d = next(d for d in row["diagnostics"] if d["code"] == "QUOTE_NOT_IN_PASSAGE")
        self.assertEqual((d["severity"], d["evidenceId"], d["sourceId"], d["passageId"], d["propositionId"]),
                         ("ERROR", "e1", SOURCE, PASSAGE, rt.pid(1)))
        self.assertIn("'after work starts.'", d["action"])
        self.assertIn("'before work starts.", d["action"])

    def test_evidence_binding_errors(self):
        record = full(1)
        record["evidence"][0].update(sourceSha256="b" * 64, versionId="v0", versionStart="2019-01-01")
        self.assertEqual(set(codes(self.check(record, ("evidence",)))),
                         {"SOURCE_HASH_MISMATCH", "VERSION_ID_MISMATCH", "VERSION_DATES_MISMATCH"})
        record = full(1)
        record["evidence"][0].update(sourceId="unknown-source", passageId="p-" + "0" * 24)
        self.assertEqual(codes(self.check(record, ("evidence",))), ["SOURCE_UNKNOWN", "PASSAGE_UNKNOWN"])
        record = full(1)
        record["action"]["evidenceIds"] = ["e1", "e9"]
        self.assertIn("EVIDENCE_REFERENCE_UNKNOWN", codes(self.check(record, ("evidence",))))

    def test_schema_errors_without_archive_binding(self):
        record = full(1)
        del record["limitations"]
        self.assertEqual(codes(self.check(record, ("schema",))), ["MISSING_FIELDS"])
        self.assertEqual(codes(self.check(full(1, regulatoryIds=["REG-" + "0" * 8 + "-0000-4000-8000-" + "0" * 12]),
                                          ("schema",))), ["REGISTER_UNKNOWN"])
        self.assertEqual(codes(self.check(full(1, kind="opinion"), ("schema",))), ["SCHEMA_INVALID"])
        # a stale quotation is the evidence check's finding, not a schema error
        self.assertTrue(self.check(full(1, quote="not in the archive"), ("schema",))["valid"])

    def test_authoritative_validator_wins_over_structured_checks(self):
        ctx = StubContext(HERE.parent, validator=lambda p: (_ for _ in ()).throw(ValueError("refused for a reason "
                                                                                             "no check names")))
        row = validation.validate_record(ctx, full(1), {}, validation.CHECKS)
        self.assertFalse(row["valid"])
        self.assertEqual(codes(row), ["VALIDATOR_FAILED"])

    def test_stale_and_changed_digests(self):
        row = self.check(full(1), expected="0" * 64, current="1" * 64)
        self.assertEqual(codes(row), ["STALE_DIGEST", "DIFFERS_FROM_MAIN"])
        self.assertFalse(row["valid"])  # a stale answer is never valid
        self.assertTrue(self.check(full(1), expected=DIGEST(full(1)), current=DIGEST(full(1)))["valid"])

    def test_binding_changes_with_every_input(self):
        rows = [self.check(full(1))]
        base = validation.binding(self.ctx, "c" * 40, "d" * 40, {"kind": "main"}, rows, "s" * 64)
        self.assertEqual(base["bindingSha256"], validation.sha256({k: v for k, v in base.items()
                                                                   if k != "bindingSha256"}))
        for change in ({"main": "e" * 40}, {"sources": "t" * 64}, {"rows": [self.check(full(1, title="Other"))]}):
            other = validation.binding(self.ctx, change.get("main", "c" * 40), "d" * 40, {"kind": "main"},
                                       change.get("rows", rows), change.get("sources", "s" * 64))
            self.assertNotEqual(other["bindingSha256"], base["bindingSha256"], change)

    def test_record_history_rules(self):
        before = full(1, lifecycle={"state": "ACTIVE", "successorIds": [rt.pid(2)]})
        reviewed = dict(before, review={"decision": "REJECTED", "propositionSha256": DIGEST(before)})
        after = copy.deepcopy(reviewed)
        del after["lifecycle"]["successorIds"]
        self.assertIn("RELATIONSHIP_REMOVED", codes(validation.record_history(reviewed, after, [], None)))
        removed = dict(reviewed, review=None)
        row = validation.record_history(reviewed, dict(removed, review=reviewed["review"], title=reviewed["title"]),
                                        [], None)
        self.assertTrue(row["valid"])
        result = {"phase": "INITIAL_REVIEW", "items": [{"propositionId": rt.pid(1)}]}
        row = validation.record_history(before, full(1, title="Corrected", lifecycle=before["lifecycle"]), [result],
                                        None)
        self.assertEqual(codes(row), ["IMPROVEMENT_CHAIN_REQUIRED"])
        self.assertIn(DIGEST(before), row["diagnostics"][0]["action"])
        self.assertTrue(row["valid"])


class EvidenceCacheTest(unittest.TestCase):
    """The pass cache can never conceal a changed source, record, validator or a later failure."""

    def test_remote_validation_reuses_only_identical_passes(self):
        with tempfile.TemporaryDirectory() as temp:
            root = pathlib.Path(temp)
            (root / queue.SOURCES).parent.mkdir(parents=True)
            (root / queue.SOURCES).write_text(json.dumps({"id": SOURCE, "sha256": SHA}) + "\n")
            ctx = StubContext(root)
            first = validation.validate_records(ctx, [(full(1), None)], {}, remember=True)[0]
            self.assertEqual((first["valid"], first["evidenceCache"]), (True, "MISS"))
            ctx.flush()
            fresh = StubContext(root)  # a later run of the executor, reading the stored cache
            reads = fresh._archive.reads
            hit = validation.validate_records(fresh, [(full(1), None)], {})[0]
            self.assertEqual((hit["valid"], hit["evidenceCache"]), (True, "HIT"))
            self.assertEqual(fresh._archive.reads, reads)  # nothing re-extracted
            changed = full(1, quote="The contractor shall register every worker.")
            row = validation.validate_records(fresh, [(changed, None)], {})[0]
            self.assertEqual((row["valid"], row["evidenceCache"]), (False, "MISS"))
            (root / queue.SOURCES).write_text(json.dumps({"id": SOURCE, "sha256": "b" * 64}) + "\n")
            moved = StubContext(root)
            self.assertEqual(validation.validate_records(moved, [(full(1), None)], {})[0]["evidenceCache"], "MISS")
            inline = StubContext(root)
            validation.validate_records(inline, [(full(2), None)], {}, remember=False)
            inline.flush()
            self.assertNotIn(rt.pid(2), json.loads((root / queue.EVIDENCE_CACHE).read_text()))

    def test_cache_invalidation(self):
        with tempfile.TemporaryDirectory() as temp:
            root = pathlib.Path(temp)
            (root / "docs").mkdir()
            (root / "docs/regulations-details.md").write_text("register v1\n")
            raw = {rt.pid(1): full(1)}
            sources = {SOURCE: {"sha256": SHA}}
            calls = []
            verdict = {"ok": True}

            def validator(p, exists):
                calls.append(p["id"])
                if not verdict["ok"]:
                    raise ValueError("refused")

            def run():
                return queue.validate_evidence(root, raw, sources, DIGEST, validator=validator)

            self.assertEqual(run(), {rt.pid(1): True})
            self.assertEqual(run(), {rt.pid(1): True})
            self.assertEqual(len(calls), 1)  # second run served from the cache
            raw[rt.pid(1)] = full(1, title="Changed")
            run()
            self.assertEqual(len(calls), 2)  # changed record
            (root / "docs/regulations-details.md").write_text("register v2\n")
            run()
            self.assertEqual(len(calls), 3)  # changed validator fingerprint
            sources[SOURCE]["sha256"] = "b" * 64
            self.assertEqual(run(), {rt.pid(1): False})  # changed source: fails without consulting the cache
            sources[SOURCE]["sha256"] = SHA
            verdict["ok"] = False
            (root / "docs/regulations-details.md").write_text("register v3\n")
            self.assertEqual(run(), {rt.pid(1): False})
            verdict["ok"] = True
            run()
            self.assertEqual(len(calls), 5)  # a failure is never cached; the next run validates again


class RemoteValidationTest(rt.Fixture):
    def setUp(self):
        super().setUp()
        for n in (10, 11, 12):
            rt.write_json(self.seed / queue.PROP_DIR / f"{rt.pid(n)}.json", full(n))
        rt.git(self.seed, "add", "-A")
        rt.git(self.seed, "commit", "--quiet", "-m", "full records")
        rt.git(self.seed, "push", "--quiet", "origin", "main")

    def runner(self):
        ex = super().runner()
        ex._validation = StubContext(ex.root, digest_fn=ex.digest_fn)
        return ex

    def branch(self, name, change):
        """Push a branch from main with change(worktree) applied; returns its commit."""
        rt.git(self.seed, "checkout", "--quiet", "-B", name, "main")
        change(self.seed)
        rt.git(self.seed, "add", "-A")
        rt.git(self.seed, "commit", "--quiet", "-m", name)
        rt.git(self.seed, "push", "--quiet", "--force", "origin", name)
        commit = rt.git(self.seed, "rev-parse", "HEAD")
        rt.git(self.seed, "checkout", "--quiet", "main")
        return commit

    def test_schema_evidence_and_proposition_by_id_and_inline(self):
        ex = self.runner()
        ids = [rt.pid(n) for n in (10, 11, 12)]
        for op in ("validate.schema", "validate.evidence", "validate.proposition"):
            result = self.ok(ex, op, {"propositionIds": ids})["result"]
            self.assertTrue(result["allValid"], (op, result["summary"]))
            self.assertEqual(result["summary"]["records"], 3)
            self.assertEqual(set(result["binding"]["propositionDigests"]), set(ids))
            self.assertEqual(result["binding"]["subject"]["kind"], "main")
            self.assertEqual(result["binding"]["mainCommit"], ex.git("rev-parse", "main"))
        bad = full(10, quote="The contractor shall not register anyone.")
        result = self.ok(ex, "validate.proposition", {"propositions": {rt.pid(10): bad}})["result"]
        self.assertFalse(result["allValid"])
        row = result["propositions"][0]
        self.assertEqual(row["currentDigest"], DIGEST(full(10)))
        self.assertIn("QUOTE_NOT_IN_PASSAGE", codes(row))
        self.assertIn("DIFFERS_FROM_MAIN", codes(row))
        self.assertEqual(result["binding"]["subject"]["inputSha256"], validation.sha256({rt.pid(10): bad}))
        only_schema = self.ok(ex, "validate.proposition", {"propositions": {rt.pid(10): bad},
                                                           "checks": ["schema"]})["result"]
        self.assertTrue(only_schema["allValid"])
        self.assertEqual(self.tools.calls, [])  # no repository script ran

    def test_batch_limits_and_parameters(self):
        ex = self.runner()
        cases = [("validate.proposition", {}), ("validate.proposition", {"propositionIds": [rt.pid(10)],
                                                                         "propositions": {}}),
                 ("validate.schema", {"propositionIds": [rt.pid(n) for n in range(201)]}),
                 ("validate.evidence", {"propositions": {rt.pid(n): full(n) for n in range(26)}}),
                 ("validate.proposition", {"propositionIds": [rt.pid(10)], "checks": ["shell"]}),
                 ("validate.schema", {"propositionIds": [rt.pid(10)], "checks": ["schema"]}),
                 ("validate.evidence", {"propositions": {rt.pid(11): full(10)}}),
                 ("validate.proposition", {"propositionIds": [rt.pid(10)], "expectedDigests": {rt.pid(10): "x"}})]
        for op, parameters in cases:
            self.assertEqual(self.send(ex, self.request(op, parameters))["status"], "INVALID", (op, parameters))
        missing = self.send(ex, self.request("validate.schema", {"propositionIds": [rt.pid(99)]}))
        self.assertEqual(missing["errors"][0]["code"], "PROPOSITION_NOT_FOUND")

    def test_expected_digests_detect_stale_results(self):
        ex = self.runner()
        response = self.send(ex, self.request("validate.proposition", {
            "propositionIds": [rt.pid(10), rt.pid(11)],
            "expectedDigests": {rt.pid(10): DIGEST(full(10)), rt.pid(11): "0" * 64}}))
        self.assertEqual(response["status"], "STALE")
        self.assertEqual(response["errors"][0]["code"], "STALE_DIGEST")
        rows = {r["propositionId"]: r for r in response["result"]["propositions"]}
        self.assertTrue(rows[rt.pid(10)]["valid"])
        self.assertEqual(codes(rows[rt.pid(11)]), ["STALE_DIGEST"])

    def test_branch_validation_reads_branch_data_with_mains_code(self):
        marker = self.base / "branch-code-ran"

        def change(root):
            rt.write_json(root / queue.PROP_DIR / f"{rt.pid(10)}.json", full(10, quote="Not in the archive."))
            rt.write_json(root / queue.PROP_DIR / f"{rt.pid(13)}.json", full(13))
            evil = f"import pathlib\npathlib.Path({str(marker)!r}).write_text('ran')\n"
            for name in ("legal-review.py", "legal-index.py", "legal-factory.py"):
                (root / "scripts").mkdir(exist_ok=True)
                (root / "scripts" / name).write_text(evil)
            (root / "scripts/legalfactory").mkdir(exist_ok=True)
            (root / "scripts/legalfactory/validation.py").write_text(evil)

        commit = self.branch("research/p9-001", change)
        ex = self.runner()
        response = self.ok(ex, "validate.branch", {"branch": "research/p9-001", "commit": commit})
        result = response["result"]
        self.assertFalse(marker.exists(), "code from the branch ran")
        self.assertEqual(self.tools.calls, [])
        self.assertEqual(result["binding"]["subject"]["commit"], commit)
        self.assertEqual(result["binding"]["subject"]["mergeBase"], ex.git("rev-parse", "main"))
        self.assertEqual(result["changedPropositions"], 2)
        self.assertEqual(result["changeKinds"], ["factory", "propositions"])
        rows = {r["propositionId"]: r for r in result["propositions"]}
        self.assertIn("QUOTE_NOT_IN_PASSAGE", codes(rows[rt.pid(10)]))
        self.assertTrue(rows[rt.pid(13)]["valid"])
        self.assertTrue(result["historyOk"])
        self.assertEqual(ex.git("for-each-ref", "refs/factory-validate"), "")  # private ref removed

    def test_branch_history_violations_and_binding(self):
        def change(root):
            (root / queue.PROP_DIR / f"{rt.pid(11)}.json").unlink()

        commit = self.branch("qa/delete-record", change)
        ex = self.runner()
        result = self.ok(ex, "validate.history", {"branch": "qa/delete-record"})["result"]
        self.assertFalse(result["historyOk"])
        self.assertEqual([d["code"] for d in result["diagnostics"] if d["severity"] == "ERROR"], ["PROPOSITION_DELETED"])
        self.assertEqual(result["diagnostics"][0]["propositionId"], rt.pid(11))
        branch = self.ok(ex, "validate.branch", {"branch": "qa/delete-record"})["result"]
        self.assertEqual(branch["deletedPropositions"], [rt.pid(11)])
        self.assertFalse(branch["allValid"])
        moved = self.send(ex, self.request("validate.branch", {"branch": "qa/delete-record", "commit": "f" * 40}))
        self.assertEqual((moved["status"], moved["errors"][0]["code"]), ("STALE", "BRANCH_MOVED"))
        self.assertNotEqual(commit, "f" * 40)
        self.assertEqual(ex.git("for-each-ref", "refs/factory-validate"), "")  # removed even when entry fails

    def test_pull_request_heads_truncation_misnamed_and_unsafe_paths(self):
        def change(root):
            for n in (13, 14):
                rt.write_json(root / queue.PROP_DIR / f"{rt.pid(n)}.json", full(n))
            rt.write_json(root / queue.PROP_DIR / f"{rt.pid(15)}.json", full(16))
            rt.write_json(root / queue.PROP_DIR / "notes.json", {"x": 1})

        commit = self.branch("pr-source", change)
        rt.git(self.seed, "push", "--quiet", "origin", f"{commit}:refs/pull/7/head")
        ex = self.runner()
        result = self.ok(ex, "validate.branch", {"pullRequest": 7, "commit": commit, "limit": 2})["result"]
        self.assertEqual(result["binding"]["subject"]["ref"], "refs/pull/7/head")
        codes_ = [d["code"] for d in result["diagnostics"]]
        self.assertEqual(codes_.count("MISNAMED_PROPOSITION"), 2)
        self.assertIn("INCOMPLETE", codes_)
        self.assertEqual(result["truncated"], 1)
        self.assertFalse(result["allValid"])
        nl = self.branch("odd-path", lambda root: rt.write_json(root / queue.RESULTS / "a\nb.json", {}))
        odd = self.ok(self.runner(), "validate.branch", {"branch": "odd-path", "commit": nl})["result"]
        self.assertIn("UNSAFE_PATH", [d["code"] for d in odd["diagnostics"]])
        self.assertFalse(odd["allValid"])
        from legalfactory import guard
        with self.assertRaises(guard.GuardError):
            guard.Reader(ex.root, "HEAD").read_many(["a\nHEAD:b"])

    def test_expected_digests_are_mains_and_all_are_checked(self):
        ex = self.runner()
        corrected = full(10, title="Corrected")
        ok = self.ok(ex, "validate.proposition", {"propositions": {rt.pid(10): corrected},
                                                  "expectedDigests": {rt.pid(10): DIGEST(full(10))}})["result"]
        self.assertTrue(ok["allValid"], ok["summary"])  # pinned to the revision the correction started from
        unmatched = self.ok(ex, "validate.schema", {"propositionIds": [rt.pid(10)],
                                                    "expectedDigests": {rt.pid(11): DIGEST(full(11))}})["result"]
        self.assertEqual([d["code"] for d in unmatched["diagnostics"] if d["severity"] == "ERROR"],
                         ["EXPECTATION_NOT_CHECKED"])
        self.assertFalse(unmatched["allValid"])

    def test_inline_history(self):
        ex = self.runner()
        corrected = full(10, title="Corrected title")
        result = self.ok(ex, "validate.history", {"propositions": {rt.pid(10): corrected}})["result"]
        self.assertTrue(result["allValid"])
        self.assertEqual(result["binding"]["subject"]["kind"], "inline")

    def test_branch_names_and_missing_branches(self):
        ex = self.runner()
        for name in ("../main", "a..b", "x.lock", "-rf", "refs/heads/main;", "legal-factory/responses", "a//b",
                     "feature/", ".hidden", "a.lock/b", "x/y.lock/z"):
            response = self.send(ex, self.request("validate.branch", {"branch": name}))
            self.assertEqual(response["status"], "INVALID", name)
        self.assertEqual(self.send(ex, self.request("validate.branch", {"branch": "main", "pullRequest": 1}))
                         ["status"], "INVALID")
        gone = self.send(ex, self.request("validate.branch", {"branch": "no/such-branch"}))
        self.assertEqual((gone["status"], gone["errors"][0]["code"]), ("NOT_FOUND", "BRANCH_NOT_FOUND"))
        self.assertEqual(ex.git("for-each-ref", "refs/factory-validate"), "")


class LaneTest(rt.Fixture):
    def test_every_state_changing_operation_has_a_writer_lane(self):
        self.assertEqual(remote.SERIALIZED, {"claims.claim", "claims.nextPrepared", "claims.renew",
                                             "claims.release", "claims.complete", "claims.expire", "submit.result",
                                             "submit.temporal", "submit.reconciliation", "submit.repair",
                                             "defects.report", "issues.claim", "issues.renew", "issues.release",
                                             "issues.submit", "issues.status"})
        self.assertEqual(remote.lane_of(json.dumps({"operation": "claims.nextPrepared"}).encode()), "serialized")
        self.assertEqual(remote.PUBLICATION, {"publish.prepare", "publish.sync"})
        self.assertEqual(remote.READ_ONLY | remote.SERIALIZED | remote.PUBLICATION, set(remote.OPERATIONS))
        self.assertFalse(remote.READ_ONLY & remote.SERIALIZED)
        self.assertFalse(remote.READ_ONLY & remote.PUBLICATION)
        self.assertFalse(remote.SERIALIZED & remote.PUBLICATION)
        for op in remote.OPERATIONS:
            if op.startswith("validate."):
                self.assertIn(op, remote.READ_ONLY)

    def test_lanes_answer_only_their_operations(self):
        ex = self.runner()
        read = self.request("validate.digests", {"propositionIds": [rt.pid(1)]})
        write = self.request("claims.expire", {})
        raw_read, raw_write = json.dumps(read).encode(), json.dumps(write).encode()
        self.assertIsNone(ex.answer(raw_write, f"{write['requestId']}.json", rt.SESSION_A, lane="read-only"))
        self.assertIsNone(ex.answer(raw_read, f"{read['requestId']}.json", rt.SESSION_A, lane="serialized"))
        self.assertEqual(ex.answer(raw_read, f"{read['requestId']}.json", rt.SESSION_A, lane="read-only")["status"],
                         "OK")
        self.assertEqual(ex.answer(raw_write, f"{write['requestId']}.json", rt.SESSION_A, lane="serialized")
                         ["status"], "OK")
        self.assertEqual(remote.lane_of(b"not json"), "read-only")  # refused without touching shared state
        for odd in (b'{"operation": []}', b'{"operation": {}}', b'[]', b'"x"', b'{"operation": null}'):
            self.assertEqual(remote.lane_of(odd), "read-only", odd)
        self.assertEqual(remote.lane_of(json.dumps({"operation": "publish.prepare"}).encode()), "publication")

    def test_concurrent_read_only_runners_store_one_response(self):
        body = self.request("validate.digests", {"propositionIds": [rt.pid(1)]})
        raw = json.dumps(body).encode()
        runners = [self.runner() for _ in range(4)]
        answers = []

        def answer(ex):
            answers.append(ex.answer(raw, f"{body['requestId']}.json", rt.SESSION_A, lane="read-only"))

        threads = [threading.Thread(target=answer, args=(ex,)) for ex in runners]
        for t in threads:
            t.start()
        for t in threads:
            t.join()
        stored = [a for a in answers if a is not None and a["status"] == "OK"]
        self.assertGreaterEqual(len(stored), 1)
        check = self.runner()
        response = json.loads(check.store.read(remote.response_path(body["requestId"])))
        self.assertEqual(response["status"], "OK")
        self.assertEqual(len(check.store.names("responses")), 1)

    def test_sweep_skips_answered_requests_without_reading_them(self):
        spec = importlib.util.spec_from_file_location("lfr", HERE / "legal-factory-remote.py")
        cli = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(cli)
        work = self.base / "session"
        rt.git(self.base, "clone", "--quiet", str(self.origin), str(work))
        rt.git(work, "checkout", "--quiet", "-b", "legal-factory/requests/" + rt.SESSION_A)
        bodies = [self.request("validate.digests", {"propositionIds": [rt.pid(1)]}) for _ in range(3)]
        for body in bodies:
            rt.write_json(work / remote.REQUEST_DIR / f"{body['requestId']}.json", body)
        rt.git(work, "add", "-A")
        rt.git(work, "commit", "--quiet", "-m", "requests")
        cli.ROOT = work
        reads = []
        real = cli.subprocess.run

        def counting(args, *a, **kw):
            if args[:3] == ["git", "cat-file", "blob"]:
                reads.append(args[3])
            return real(args, *a, **kw)

        cli.subprocess.run = counting
        try:
            pending = cli.requests_at("HEAD", {bodies[0]["requestId"], bodies[1]["requestId"]})
        finally:
            cli.subprocess.run = real
        self.assertEqual([p for _, p, _ in pending], [f"{remote.REQUEST_DIR}/{bodies[2]['requestId']}.json"])
        self.assertEqual(len(reads), 1)
        ex = self.runner()
        self.assertEqual(cli.answered_ids(ex), set())
        self.send(ex, bodies[0])
        ex.store.refresh()
        self.assertEqual(cli.answered_ids(ex), {bodies[0]["requestId"]})
        self.assertTrue(ex.store.exists(remote.response_path(bodies[0]["requestId"])))
        self.assertFalse(ex.store.exists(remote.response_path(bodies[1]["requestId"])))


class CrossLaneOrderTest(rt.Fixture):
    def test_serialized_lane_answers_a_branch_in_order_when_a_claim_reads_an_earlier_request(self):
        spec = importlib.util.spec_from_file_location("lfr2", HERE / "legal-factory-remote.py")
        cli = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(cli)
        work = self.base / "session"
        rt.git(self.base, "clone", "--quiet", str(self.origin), str(work))
        branch = "legal-factory/requests/" + rt.SESSION_A
        rt.git(work, "checkout", "--quiet", "-b", branch)
        define = self.request("packages.define", {"propositionIds": [rt.pid(1)]})
        define["createdAt"] = "2026-12-12T09:00:00Z"
        ex = self.runner()
        package = remote.op_packages_define(ex, define, define["parameters"])[0]["package"]["packageId"]
        claim = self.request("claims.claim", {"packageId": package, "role": "REVIEWER",
                                              "queueRequestId": define["requestId"]})
        claim["createdAt"] = "2026-12-12T09:01:00Z"
        # A separate, older read is not a prerequisite of the claim. It must
        # stay in the read-only worker even when the writer starts first.
        unrelated = self.request("validate.digests", {"propositionIds": [rt.pid(2)]})
        unrelated["createdAt"] = "2026-12-12T08:59:00Z"
        for body in (unrelated, define, claim):
            rt.write_json(work / remote.REQUEST_DIR / f"{body['requestId']}.json", body)
        rt.git(work, "add", "-A")
        rt.git(work, "commit", "--quiet", "-m", "requests")
        cli.ROOT = work
        commit = rt.git(work, "rev-parse", "HEAD")
        self.assertEqual(cli.process_branch(ex, branch, commit, "origin/main", lane="serialized", answered=set()), 2)
        stored = json.loads(ex.store.read(remote.response_path(claim["requestId"])))
        self.assertEqual(stored["status"], "OK", stored["errors"])
        self.assertFalse(ex.store.exists(remote.response_path(unrelated["requestId"])))
        self.assertEqual(cli.process_branch(ex, branch, commit, "origin/main", lane="read-only"), 1)
        self.assertTrue(ex.store.exists(remote.response_path(unrelated["requestId"])))
        # Count response envelopes, not attachment directories under responses/.
        self.assertEqual(cli.answered_ids(ex), {define["requestId"], claim["requestId"], unrelated["requestId"]})
        # a branch with only read-only requests is left to the read-only lane
        other = self.request("validate.digests", {"propositionIds": [rt.pid(1)]})
        rt.write_json(work / remote.REQUEST_DIR / f"{other['requestId']}.json", other)
        rt.git(work, "add", "-A")
        rt.git(work, "commit", "--quiet", "-m", "more")
        self.assertEqual(cli.process_branch(ex, branch, rt.git(work, "rev-parse", "HEAD"), "origin/main",
                                            lane="serialized"), 0)


class WorkflowTest(unittest.TestCase):
    """The workflow files keep the guarantees the lanes rely on."""

    def load(self, name):
        import yaml
        return yaml.safe_load((HERE.parent / ".github/workflows" / name).read_text())

    def test_prepared_review_pool_runs_outside_claim_and_publication_writers(self):
        jobs = self.load("legal-factory-requests.yml")["jobs"]
        job = jobs["prepare-review-pool"]
        self.assertNotIn("needs", job)
        self.assertIn("github.ref == 'refs/heads/main'", job["if"])
        self.assertIn("FLIE_FACTORY_PREPARED_POOL_ENABLED != 'false'", job["if"])
        self.assertIn("github.event_name == 'schedule'", job["if"])
        self.assertEqual(job["permissions"], {"contents": "write"})
        self.assertFalse(job["concurrency"]["cancel-in-progress"])
        self.assertNotIn(job["concurrency"]["group"], {jobs["execute"]["concurrency"]["group"],
                                                       jobs["publish"]["concurrency"]["group"]})
        self.assertIn("--lane read-only pool-refill", job["steps"][-1]["run"])
        # Scheduled recovery must not re-prepare an inventory nobody consumes.
        self.assertIn("pool-refill --require-demand", job["steps"][-1]["run"])

    def test_event_driven_prepared_pool_is_main_only_and_coalesces_with_recovery(self):
        requests = self.load("legal-factory-requests.yml")["jobs"]
        wf = self.load("legal-factory-prepared-pool.yml")
        events = wf.get("on", wf.get(True))
        self.assertEqual(events["push"]["branches"], ["main"])
        self.assertEqual(events["workflow_run"]["workflows"], ["CI", "Flie merge queue"])
        self.assertEqual(events["workflow_run"]["types"], ["completed"])
        self.assertEqual(events["workflow_run"]["branches"], ["main"])
        self.assertIn("workflow_dispatch", events)
        self.assertEqual(wf["permissions"], {})
        pool = wf["jobs"]["prepare-review-pool"]
        self.assertIn("github.ref == 'refs/heads/main'", pool["if"])
        self.assertIn("github.event.workflow_run.head_branch == github.event.repository.default_branch", pool["if"])
        self.assertIn("github.event.workflow_run.conclusion == 'success'", pool["if"])
        self.assertIn("FLIE_FACTORY_PREPARED_POOL_ENABLED != 'false'", pool["if"])
        self.assertEqual(pool["concurrency"], requests["prepare-review-pool"]["concurrency"])
        self.assertEqual(pool["permissions"], {"contents": "write"})
        self.assertEqual(pool["steps"][0]["with"]["ref"], "${{ github.event.repository.default_branch }}")
        self.assertIn("--lane read-only pool-refill --if-low", pool["steps"][-1]["run"])
        # Main advances are demand-gated; only a consumer's demand dispatch bypasses the gate.
        self.assertIn("--require-demand", pool["steps"][-1]["run"])
        self.assertEqual(pool["steps"][-1]["env"]["DEMAND_WAKE"],
                         "${{ github.event_name == 'workflow_dispatch' && inputs.reason != 'main-advanced' }}")
        refresh = wf["jobs"]["refresh-request-workflows"]
        self.assertEqual(refresh["concurrency"], requests["refresh-request-workflows"]["concurrency"])
        self.assertIn("inputs.reason == 'main-advanced'", refresh["if"])
        wake = requests["wake-prepared-pool"]
        self.assertEqual(wake["needs"], "execute")
        self.assertIn("needs.execute.outputs.pool_refill == '1'", wake["if"])
        self.assertIn("FLIE_FACTORY_PREPARED_POOL_ENABLED != 'false'", wake["if"])
        self.assertEqual(wake["permissions"], {"contents": "read", "actions": "write"})
        self.assertIn("legal-factory-prepared-pool.yml/dispatches", wake["steps"][0]["run"])
        self.assertEqual(requests["execute"]["outputs"]["pool_refill"], "${{ steps.answer.outputs.pool_refill }}")

    def test_request_workflow_lanes_and_concurrency(self):
        wf = self.load("legal-factory-requests.yml")
        jobs = wf["jobs"]
        serialized, router, read_only = jobs["execute"], jobs["route"], jobs["read-only"]
        self.assertEqual(router["permissions"], {"contents": "read"})
        self.assertEqual(router["concurrency"], {"group": "legal-factory-route-${{ github.ref }}",
                                                  "cancel-in-progress": False})
        self.assertNotEqual(router["concurrency"]["group"], read_only["concurrency"]["group"])
        self.assertEqual(read_only["needs"], "route")
        self.assertIn("needs.route.outputs.read_only != '0'", read_only["if"])
        self.assertIn("needs.route.result != 'success'", read_only["if"])
        self.assertIn("always() && !cancelled()", read_only["if"])
        self.assertIn("github.event.deleted != true", read_only["if"])
        self.assertEqual(len(router["steps"]), 2)
        self.assertEqual(router["steps"][0]["with"]["sparse-checkout"], "scripts")
        self.assertEqual(router["steps"][0]["with"]["fetch-depth"], 1)
        self.assertEqual(router["steps"][0]["with"]["ref"], "${{ github.event.repository.default_branch }}")
        route_pending = router["steps"][1]
        self.assertEqual(route_pending["id"], "pending")
        self.assertTrue(route_pending["continue-on-error"])
        self.assertIn('pending --branch "$REQUEST_BRANCH"', route_pending["run"])
        self.assertNotIn("--capabilities", route_pending["run"])
        self.assertIn("--shallow-route", route_pending["run"])
        self.assertNotIn("process", route_pending["run"])
        self.assertNotIn("read-only", jobs["publish"]["needs"])
        self.assertEqual(serialized["concurrency"], {"group": "legal-factory-requests", "cancel-in-progress": False})
        self.assertIn("${{ github.ref }}", read_only["concurrency"]["group"])
        self.assertFalse(read_only["concurrency"]["cancel-in-progress"])
        self.assertNotIn("concurrency", wf)
        self.assertEqual(serialized["needs"], "route")
        self.assertIn("needs.route.result != 'success'", serialized["if"])
        self.assertIn("needs.route.outputs.serialized != '0'", serialized["if"])
        self.assertIn("github.event_name != 'push'", serialized["if"])
        self.assertIn("!cancelled()", serialized["if"])
        for job in (serialized, read_only, jobs["publish"]):
            checkout = job["steps"][0]
            self.assertEqual(checkout["with"]["ref"], "${{ github.event.repository.default_branch }}")
            # Sparse checkout selects blob:none internally in actions/checkout.
            self.assertEqual(checkout["with"]["sparse-checkout"], "scripts")
            self.assertNotIn("filter", checkout["with"])
            self.assertEqual(checkout["with"]["fetch-depth"], 0)
            self.assertEqual(sum("actions/checkout@" in step.get("uses", "") for step in job["steps"]), 1)
            materialize = next(step for step in job["steps"] if "git sparse-checkout disable" in step.get("run", ""))
            self.assertIn('test "$before" = "$(git rev-parse HEAD)"', materialize["run"])
            self.assertLess(job["steps"].index(materialize),
                            next(i for i, step in enumerate(job["steps"]) if "Ensure PDF" in step.get("name", "")))
        materialize_read = next(step for step in read_only["steps"] if "git sparse-checkout disable" in step.get("run", ""))
        self.assertIn("git sparse-checkout set scripts docs/legal-knowledge/propositions", materialize_read["run"])
        self.assertIn("git sparse-checkout set scripts .github/scripts legal-sources docs/legal-knowledge/generated",
                      materialize_read["run"])
        self.assertIn('$SOURCE_ONLY', materialize_read["run"])
        self.assertIn('$PREFLIGHT_OUTCOME', materialize_read["run"])
        self.assertEqual(materialize_read["env"]["SOURCE_ONLY"],
                         "${{ steps.pending.outputs.read_only_source_only }}")
        self.assertIn("steps.pending.outputs.read_only != '0'", materialize_read["if"])
        pending = next(step for step in read_only["steps"] if step.get("id") == "pending")
        self.assertTrue(pending["continue-on-error"])
        self.assertIn('pending --branch "$REQUEST_BRANCH"', pending["run"])
        for output in ("read_only", "serialized", "publication"):
            self.assertIn("steps.pending.outcome == 'success'", router["outputs"][output])
            self.assertIn("'unknown'", router["outputs"][output])
        self.assertIn("--capabilities", pending["run"])
        process = next(step for step in read_only["steps"] if "--lane read-only" in step.get("run", ""))
        self.assertIn("steps.pending.outcome != 'success'", process["if"])
        self.assertIn("steps.pending.outputs.read_only != '0'", process["if"])
        self.assertIn('process --branch "$REQUEST_BRANCH"', process["run"])
        self.assertIn('[ "$SOURCE_ONLY" = 1 ]', process["run"])
        self.assertIn('[ "$PREFLIGHT_OUTCOME" = success ]', process["run"])
        self.assertIn('--commit "$CLASSIFIED_COMMIT"', process["run"])
        self.assertEqual(process["env"]["SOURCE_ONLY"], "${{ steps.pending.outputs.read_only_source_only }}")
        self.assertNotIn("sweep", json.dumps(read_only))
        self.assertIn("--lane serialized", json.dumps(serialized))
        # Verify the actual state-changing sweep, including adaptive scheduling and priority routing.
        answer = next(step for step in serialized["steps"] if step.get("name") == "Answer requests")
        self.assertIn('sweep --adaptive --first "$REQUEST_BRANCH" --drain-passes 3', answer["run"])
        self.assertIn("sweep --adaptive --first legal-factory/requests/flie-merge-queue --drain-passes 3",
                      answer["run"])
        self.assertNotIn("--lane core sweep", answer["run"])
        self.assertIn("--lane serialized sweep --adaptive --drain-passes 3", answer["run"])
        recovery = jobs["recover-read-only"]
        self.assertIn("--lane read-only sweep --drain-passes 3", json.dumps(recovery))
        self.assertNotEqual(recovery["concurrency"]["group"], serialized["concurrency"]["group"])
        self.assertFalse(recovery["concurrency"]["cancel-in-progress"])

    def test_publication_dispatch_does_not_enter_claim_writer(self):
        wf = self.load("legal-factory-requests.yml")
        triggers = wf.get("on", wf.get(True))
        mode = triggers["workflow_dispatch"]["inputs"]["mode"]
        self.assertEqual(mode["default"], "recovery")
        self.assertEqual(mode["options"], ["recovery", "serialized", "publication", "bulk"])
        jobs = wf["jobs"]
        self.assertEqual(jobs["route"]["if"], "github.event_name == 'push' && github.event.deleted != true")
        # Manual dispatch may enter the claim writer only on trusted main,
        # and publication-only dispatch must never enter it.
        self.assertIn("github.event_name != 'workflow_dispatch' || "
                      "(github.ref == 'refs/heads/main' && inputs.mode != 'publication' && "
                      "inputs.mode != 'bulk')",
                      jobs["execute"]["if"])
        self.assertEqual(jobs["publish"]["needs"], ["route", "execute"])
        self.assertIn("always() && !cancelled()", jobs["publish"]["if"])
        self.assertIn("github.event_name != 'push'", jobs["publish"]["if"])
        answer = next(step for step in jobs["publish"]["steps"] if step.get("name") == "Answer requests")
        self.assertIn('[ "$MODE" = serialized ] || [ "$MODE" = publication ]', answer["run"])
        self.assertIn("--first legal-factory/requests/flie-merge-queue --drain-passes 3", answer["run"])
        self.assertEqual(jobs["publish"]["concurrency"]["group"], "legal-factory-publications")
        self.assertFalse(jobs["publish"]["concurrency"]["cancel-in-progress"])
        # Targeted bulk wake-up is publication-only; no claim writer or full report.
        self.assertIn("inputs.mode == 'recovery'", jobs["recover-read-only"]["if"])
        self.assertNotIn("inputs.mode == 'bulk'", jobs["recover-read-only"]["if"])
        planner = next(step for step in jobs["publish"]["steps"]
                       if "bulk-plan" in step.get("run", ""))
        self.assertIn("inputs.mode == 'bulk'", planner["if"])
        wake = jobs["wake-bulk"]
        self.assertEqual(wake["needs"], "execute")
        self.assertEqual(wake["permissions"], {"contents": "read", "actions": "write"})
        self.assertIn("needs.execute.outputs.bulk_candidate == '1'", wake["if"])
        self.assertFalse(wake["concurrency"]["cancel-in-progress"])
        writer = jobs["execute"]
        self.assertEqual(writer["outputs"]["bulk_candidate"], "${{ steps.answer.outputs.bulk_candidate }}")
        self.assertFalse(any("legal-factory-bulk-wake.py hint" in step.get("run", "")
                             for step in writer["steps"]))
        hint = next(step for step in wake["steps"] if step.get("id") == "bulk_hint")
        self.assertIn("legal-factory-bulk-wake.py hint", hint["run"])
        dispatch = next(step for step in wake["steps"] if "legal-factory-bulk-wake.py dispatch" in step.get("run", ""))
        self.assertIn("steps.bulk_hint.outcome == 'success'", dispatch["if"])
        self.assertIn("steps.bulk_hint.outputs.ready == '1'", dispatch["if"])
        # Reviews left over from a full batch must not wait for a new submission or the delayed schedule.
        self.assertEqual(planner["id"], "bulk_plan")
        self.assertEqual(jobs["publish"]["outputs"], {"bulk_more": "${{ steps.bulk_plan.outputs.bulk_more }}"})
        follow = jobs["continue-bulk"]
        self.assertEqual(follow["needs"], "publish")
        self.assertEqual(follow["permissions"], {"contents": "read", "actions": "write"})
        self.assertIn("needs.publish.result == 'success'", follow["if"])
        self.assertIn("needs.publish.outputs.bulk_more == '1'", follow["if"])
        self.assertIn("github.ref == 'refs/heads/main'", follow["if"])
        self.assertNotIn("inputs.mode == 'bulk'", follow["if"])  # a bulk run continues only after progress
        # A failed main run or any request-branch publication run must not end the chain; a cancelled one never runs.
        self.assertIn("!cancelled()", follow["if"])
        self.assertIn("(needs.publish.result == 'success' || needs.publish.result == 'failure')", follow["if"])
        self.assertNotIn("'cancelled'", follow["if"])
        condition = " ".join(follow["if"].split())
        self.assertIn("(github.ref == 'refs/heads/main' && (needs.publish.result == 'failure' ||", condition)
        self.assertIn("github.event_name == 'push' ||", follow["if"])
        self.assertIn("vars.FLIE_FACTORY_BULK_PUBLICATION_ENABLED != 'false'", follow["if"])
        self.assertTrue(follow["continue-on-error"])
        self.assertEqual(follow["timeout-minutes"], 5)
        self.assertEqual(follow["concurrency"], {"group": "legal-factory-bulk-wake", "cancel-in-progress": False})
        follow_hint = next(step for step in follow["steps"] if step.get("id") == "bulk_hint")
        self.assertEqual(follow_hint["if"],
                         "needs.publish.result != 'success' || needs.publish.outputs.bulk_more != '1'")
        self.assertTrue(follow_hint["continue-on-error"])
        follow_dispatch = follow["steps"][-1]
        self.assertIn("legal-factory-bulk-wake.py dispatch", follow_dispatch["run"])
        # bulk_more of a failed publish is untrusted: only the durable hint may dispatch then.
        self.assertIn("(needs.publish.result == 'success' && needs.publish.outputs.bulk_more == '1')",
                      follow_dispatch["if"])
        self.assertIn("(steps.bulk_hint.outcome == 'success' && steps.bulk_hint.outputs.ready == '1')",
                      follow_dispatch["if"])
        self.assertIn("needs.publish.result == 'failure'", follow_dispatch["env"]["BULK_CURRENT_FAILED"])
        self.assertIn("inputs.mode == 'bulk'", follow_dispatch["env"]["BULK_CURRENT_FAILED"])
        recovery = jobs["recover-publication-prs"]
        self.assertIn("inputs.mode == 'publication'", recovery["if"])
        recovery_step = recovery["steps"][-1]
        self.assertIn("inputs.mode == 'recovery'", recovery_step["env"]["RECOVER_ALL"])
        self.assertNotIn("inputs.mode == 'publication'", recovery_step["env"]["RECOVER_ALL"])

    def test_request_refresh_is_main_only_and_outside_writers(self):
        jobs = self.load("legal-factory-requests.yml")["jobs"]
        job = jobs["refresh-request-workflows"]
        self.assertNotIn("needs", job)
        self.assertIn("github.ref == 'refs/heads/main'", job["if"])
        self.assertIn("github.event_name == 'schedule'", job["if"])
        self.assertIn("inputs.mode == 'recovery'", job["if"])
        self.assertIn("FLIE_FACTORY_REQUEST_REFRESH_ENABLED != 'false'", job["if"])
        self.assertNotIn("inputs.mode == 'bulk'", job["if"])
        self.assertEqual(job["permissions"], {"contents": "write"})
        self.assertTrue(job["continue-on-error"])
        self.assertNotIn(job["concurrency"]["group"], {jobs["execute"]["concurrency"]["group"],
                                                       jobs["publish"]["concurrency"]["group"]})
        self.assertEqual(job["steps"][0]["with"]["ref"], "${{ github.event.repository.default_branch }}")
        self.assertIn("legal-factory-refresh-requests.py", job["steps"][-1]["run"])
        self.assertIn("--apply", job["steps"][-1]["run"])

    def test_lease_fast_path_and_reporting_do_not_hold_unnecessary_setup(self):
        jobs = self.load("legal-factory-requests.yml")["jobs"]
        writer = jobs["execute"]
        steps = writer["steps"]
        fast = next(step for step in steps if step.get("id") == "lease_fast")
        self.assertIn("--lease-only", fast["run"])
        self.assertIn("steps.pending.outputs.lease_candidate == '1'", fast["if"])
        self.assertIn("github.event_name != 'push' && inputs.mode != 'serialized'", fast["if"])
        self.assertIn("--lane serialized sweep --adaptive --lease-only", fast["run"])
        self.assertNotIn("--lane core", fast["run"])
        # All expensive steps must consume one decision, made after the sparse
        # sweep and before materialization. The decision script has separate
        # behavioral coverage for skipped, absent and successful lease outputs.
        gate = next(step for step in steps if step.get("id") == "full_setup")
        self.assertEqual(gate["run"], "bash scripts/legal-factory-full-setup.sh")
        self.assertEqual(gate["env"], {
            "EVENT": "${{ github.event_name }}",
            "MODE": "${{ inputs.mode }}",
            "PENDING": "${{ steps.pending.outputs.pending }}",
            "LEASE_OUTCOME": "${{ steps.lease_fast.outcome }}",
            "LEASE_REQUIRED": "${{ steps.lease_fast.outputs.full_setup_required }}",
        })
        self.assertNotIn("if", gate)
        self.assertLess(steps.index(fast), steps.index(gate))
        setup_condition = "steps.full_setup.outputs.required == '1'"
        for step in steps:
            if ("git sparse-checkout disable" in step.get("run", "")
                    or step.get("name") in ("Ensure PDF text extractor is available", "Answer requests",
                                            "Restore evidence, extraction and context caches",
                                            "Drop cached extractions of other extraction code",
                                            "Fingerprint the caches", "Save the caches if their content changed")):
                self.assertLess(steps.index(gate), steps.index(step))
                self.assertIn(setup_condition, step["if"])
                self.assertNotIn("steps.lease_fast.outputs", step["if"])
        for name in ("Materialize the pinned corpus for state-changing work",
                     "Ensure PDF text extractor is available", "Answer requests"):
            step = next(s for s in steps if s.get("name") == name)
            self.assertLess(steps.index(gate), steps.index(step))
            self.assertEqual(step["if"], setup_condition)
        self.assertNotIn("Report durable request health", [step.get("name") for step in steps])
        report = jobs["report"]
        self.assertEqual(report["needs"], ["execute", "execute-issues", "recover-read-only"])
        issue_writer = jobs["execute-issues"]
        self.assertNotEqual(report["concurrency"]["group"], issue_writer["concurrency"]["group"])
        self.assertNotEqual(writer["concurrency"]["group"], issue_writer["concurrency"]["group"])
        self.assertNotIn("report", issue_writer["needs"])
        self.assertEqual(issue_writer["steps"][0]["with"]["sparse-checkout"], "scripts")
        # The independent issue lane must be able to perform the same
        # guarded admission as the serialized writer after a durable receipt.
        self.assertEqual(issue_writer["permissions"], {
            "contents": "write", "issues": "write", "pull-requests": "write"})
        self.assertEqual(writer["permissions"]["pull-requests"], "write")
        issue_sweep = next(s for s in issue_writer["steps"] if "--lane issue sweep" in s.get("run", ""))
        self.assertEqual(issue_sweep["env"]["GH_TOKEN"], "${{ github.token }}")
        self.assertEqual(issue_sweep["env"]["QUEUE_ENABLED"], writer["env"]["QUEUE_ENABLED"])
        self.assertEqual(issue_sweep["env"]["QUEUE_ENABLED"], "${{ vars.FLIE_MERGE_QUEUE_ENABLED }}")
        self.assertEqual(report["permissions"], {"contents": "read", "pull-requests": "read", "actions": "read", "issues": "read"})
        issue_health = next(s for s in report["steps"] if s.get("name") == "Report issue lifecycle and follow-up candidates")
        self.assertIn("scripts.legalfactory.issuehealth", issue_health["run"])
        self.assertTrue(issue_health["continue-on-error"])
        self.assertIn("factory-issue-health.json", issue_health["run"])
        upload = next(s for s in report["steps"] if s.get("with", {}).get("name") == "factory-operational-health")
        self.assertIn("factory-issue-health.json", upload["with"]["path"])
        self.assertNotEqual(report["concurrency"]["group"], writer["concurrency"]["group"])
        self.assertNotIn("report", jobs["publish"]["needs"])
        self.assertEqual(report["steps"][0]["with"]["sparse-checkout"], "scripts")

    def test_lr7_pipeline_is_one_workflow(self):
        names = {p.name for p in (HERE.parent / ".github/workflows").glob("*.yml")}
        self.assertNotIn("legal-lr7-d.yml", names)
        self.assertNotIn("legal-rejection-inventory.yml", names)
        wf = self.load("legal-quality.yml")
        self.assertTrue(wf["concurrency"]["cancel-in-progress"].startswith("${{"))
        steps = json.dumps(wf["jobs"])
        self.assertEqual(steps.count("rejection-inventory --output"), 2)  # once, and once more for determinism
        for artifact in ("lr7-rejection-inventory", "lr7-quality-baseline", "lr7-c-reconciliation",
                         "lr7-d-reconciliation"):
            self.assertIn(artifact, steps)


if __name__ == "__main__":
    unittest.main()
