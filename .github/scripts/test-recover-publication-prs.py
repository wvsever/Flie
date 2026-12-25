"""Deterministic publication recovery duplicate tests; no network."""
import importlib.util
import hashlib
import json
import base64
import pathlib
import sys
import unittest
from unittest import mock

spec = importlib.util.spec_from_file_location(
    "recover", pathlib.Path(__file__).with_name("recover-publication-prs.py"))
recover = importlib.util.module_from_spec(spec)
spec.loader.exec_module(recover)

BASE, HEAD, MAIN, RESPONSE = ("a" * 40, "b" * 40, "c" * 40, "d" * 40)
RID = "fr-00000000-0000-4000-8000-000000000001"
OLD, NEW, OTHER = (("100644", c * 40) for c in "123")


class RecoveryTest(unittest.TestCase):
    def test_historical_review_provenance_uses_exact_original_fence(self):
        session, package, prop = "reviewer-session", "lp-123", "lk-example"
        digest = "d" * 64
        reviewed = {"phase": "INITIAL_REVIEW", "packageId": package,
                    "actor": {"role": "REVIEWER", "sessionId": session},
                    "assigned": [prop], "items": [{"propositionId": prop, "inputSha256": digest}],
                    "blocked": []}
        request = {"requestId": RID, "sessionId": session, "operation": "submit.result",
                   "parameters": {"fence": 159, "result": reviewed}}
        original = json.dumps(request).encode()
        staged = json.dumps(reviewed, indent=2).encode()
        path = f"submissions/{RID}/result.json"
        receipt = {"requestId": RID, "operation": "submit.result", "status": "OK",
                   "sessionId": session, "execution": {"requestCommit": BASE},
                   "requestSha256": hashlib.sha256(original).hexdigest(),
                   "result": {"packageId": package, "phase": "INITIAL_REVIEW", "corrections": []},
                   "files": [{"path": path, "bytes": len(staged),
                              "sha256": hashlib.sha256(staged).hexdigest()}]}
        claim = {"packageId": package, "session": session, "fence": 159, "role": "REVIEWER",
                 "state": "QUEUED", "members": [{"id": prop, "digest": digest}]}
        def verify(row=receipt, claims=None, original_bytes=original, staged_bytes=staged):
            with mock.patch.object(recover, "read_blob", side_effect=[original_bytes, staged_bytes]):
                return recover.verified_review_submission("example/flie", RESPONSE, RID, row,
                                                          [claim] if claims is None else claims)
        self.assertTrue(verify())  # actual historical receipt shape: no summary fence/reviewerSession
        self.assertFalse(verify(claims=[]))
        self.assertFalse(verify(claims=[claim, claim]))
        self.assertFalse(verify(claims=[dict(claim, role="IMPROVER")]))
        self.assertFalse(verify(claims=[dict(claim, fence=160)]))
        self.assertFalse(verify(claims=[dict(claim, members=[{"id": prop, "digest": "e" * 64}])]))
        self.assertFalse(verify(original_bytes=original + b" "))
        self.assertFalse(verify(staged_bytes=staged + b" "))
        self.assertFalse(verify(row=dict(receipt, result=dict(receipt["result"], fence=160))))
        self.assertFalse(verify(row=dict(receipt, result=dict(receipt["result"], reviewerSession="other"))))

    def test_large_ledger_uses_pinned_git_blob(self):
        raw = json.dumps({"claims": [], "padding": "x" * (1024 * 1024)}).encode()
        sha = hashlib.sha1(f"blob {len(raw)}".encode() + bytes([0]) + raw).hexdigest()
        row = {"sha": sha, "encoding": "base64", "size": len(raw),
               "content": base64.b64encode(raw).decode()}
        with mock.patch.object(recover, "tip", return_value=BASE), \
                mock.patch.object(recover.TreeReader, "file", return_value=("100644", sha)), \
                mock.patch.object(recover, "api", return_value=row) as api:
            self.assertEqual(recover.retained_claims("example/flie"), [])
            api.assert_called_once_with("GET", f"/repos/example/flie/git/blobs/{sha}")
            api.return_value = dict(row, size=len(raw) + 1)
            with self.assertRaises(ValueError):
                recover.retained_claims("example/flie")

    def test_bulk_wake_counts_only_complete_distinct_packages(self):
        spec = importlib.util.spec_from_file_location(
            "bulk_wake", pathlib.Path(__file__).resolve().parents[2] / "scripts/legal-factory-bulk-wake.py")
        wake = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(wake)
        session, package = "review-session", "lp-123"
        reviewed = {"phase": "INITIAL_REVIEW", "packageId": package,
                    "actor": {"role": "REVIEWER", "sessionId": session},
                    "assigned": ["lk-one"], "items": [{"propositionId": "lk-one"}], "blocked": []}
        raw = json.dumps(reviewed).encode()
        receipt = {"requestId": RID, "operation": "submit.result", "status": "OK",
                   "sessionId": session, "execution": {"completedAt": "2026-12-20T17:00:00Z"},
                   "result": {"packageId": package, "phase": "INITIAL_REVIEW", "corrections": [],
                              "publicationMode": "BULK_CANDIDATE", "assessments": []},
                   "files": [{"path": f"submissions/{RID}/result.json", "bytes": len(raw),
                              "sha256": hashlib.sha256(raw).hexdigest()}]}
        candidate = wake.accepted_candidate(receipt, raw, RID)
        self.assertIsNotNone(candidate)
        self.assertIsNone(wake.accepted_candidate(receipt, raw + b" ", RID))
        self.assertIsNone(wake.accepted_candidate(dict(receipt, status="FAILED"), raw, RID))
        self.assertIsNone(wake.accepted_candidate(
            dict(receipt, result=dict(receipt["result"], publicationMode="EXPLICIT")), raw, RID))
        duplicate = (candidate[0], "other", candidate[2], 1)
        self.assertFalse(wake.hint_plan([candidate, duplicate], 2, 2)["ready"])
        distinct = (candidate[0], "third", {"lk-two"}, 1)
        self.assertTrue(wake.hint_plan([candidate, duplicate, distinct], 2, 2)["ready"])
        self.assertFalse(wake.hint_plan([candidate, distinct], 2, 2, max_files=1)["ready"])
        batches = [("2026-12-20T17:00:00Z", str(i),
                    {str(n) for n in range(i * 10, (i + 1) * 10)}, 11) for i in range(12)]
        self.assertEqual(wake.hint_plan(batches, 100, 100)["candidatePropositions"], 100)
        self.assertFalse(wake.hint_plan(batches[:9], 100, 100)["ready"])

    def test_bulk_wake_mirrors_age_limit_and_ignores_outdated_reviews(self):
        import datetime
        spec = importlib.util.spec_from_file_location(
            "bulk_wake", pathlib.Path(__file__).resolve().parents[2] / "scripts/legal-factory-bulk-wake.py")
        wake = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(wake)
        # Whole packages stop at 99 of 100; the target alone would never start a run.
        full = [("2026-12-20T17:00:00Z", str(i), {f"{i}-{n}" for n in range(9)}, 2) for i in range(12)]
        accepted = datetime.datetime(2026, 12, 20, 17, 0, tzinfo=datetime.timezone.utc)

        def plan(candidates, seconds):
            return wake.hint_plan(candidates, 100, 100, now=accepted + datetime.timedelta(seconds=seconds),
                                  max_age_seconds=3600)
        self.assertEqual(plan(full, 3599)["candidatePropositions"], 99)
        self.assertEqual((plan(full, 3599)["ready"], plan(full, 3599)["trigger"]), (False, "WAIT"))
        self.assertEqual((plan(full, 3600)["ready"], plan(full, 3600)["trigger"]), (True, "AGE_HINT"))
        self.assertFalse(plan([], 9999)["ready"])
        results = {str(i): json.dumps({"n": i}).encode() for i in range(12)}
        kept = wake.current_candidates(full, results, lambda r: "MATCH" if r["n"] == 3 else "CHANGED")
        self.assertEqual([c[1] for c in kept], ["3"])

    def test_bulk_wake_coalesces_only_targeted_runs(self):
        import datetime
        spec = importlib.util.spec_from_file_location(
            "bulk_wake", pathlib.Path(__file__).resolve().parents[2] / "scripts/legal-factory-bulk-wake.py")
        wake = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(wake)
        now = datetime.datetime(2026, 12, 20, 17, 0, tzinfo=datetime.timezone.utc)
        row = {"display_title": wake.RUN_TITLE, "event": "workflow_dispatch",
               "head_branch": "main", "status": "queued", "created_at": "2026-12-20T16:59:30Z"}
        self.assertTrue(wake.dispatch_allowed([], now))
        self.assertFalse(wake.dispatch_allowed([row], now))
        self.assertFalse(wake.dispatch_allowed([dict(row, status="completed")], now))
        self.assertTrue(wake.dispatch_allowed(
            [dict(row, status="completed", created_at="2026-12-20T16:58:00Z")], now))
        self.assertTrue(wake.dispatch_allowed([dict(row, display_title="Legal factory requests (publication)")], now))
        self.assertTrue(wake.dispatch_allowed([dict(row, head_branch="other")], now))
        # A run may ask for its own follow-up, but not while another bulk run is active.
        own = dict(row, id=7, status="in_progress")
        self.assertTrue(wake.dispatch_allowed([own], now, "7"))
        self.assertFalse(wake.dispatch_allowed([own, dict(row, id=8)], now, "7"))

    def test_bulk_wake_backs_off_after_repeated_failures(self):
        import datetime
        spec = importlib.util.spec_from_file_location(
            "bulk_wake", pathlib.Path(__file__).resolve().parents[2] / "scripts/legal-factory-bulk-wake.py")
        wake = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(wake)
        now = datetime.datetime(2026, 12, 20, 17, 0, tzinfo=datetime.timezone.utc)

        def run(minutes, conclusion="failure"):
            created = now - datetime.timedelta(minutes=minutes)
            return {"display_title": wake.RUN_TITLE, "event": "workflow_dispatch", "head_branch": "main",
                    "status": "completed", "conclusion": conclusion,
                    "created_at": created.strftime("%Y-%m-%dT%H:%M:%SZ")}
        self.assertEqual(wake.FAILURE_STREAK, 3)
        self.assertEqual(wake.FAILURE_WINDOW_SECONDS, 1800)
        # Fewer than three consecutive failures still continue the chain.
        self.assertTrue(wake.dispatch_allowed([run(5), run(10)], now))
        self.assertTrue(wake.dispatch_allowed([run(5)], now, current_failed=True))
        # Three failures within 30 minutes back off, whether or not the asking run is one of them.
        self.assertFalse(wake.dispatch_allowed([run(5), run(10), run(15)], now))
        self.assertFalse(wake.dispatch_allowed([run(5), run(10)], now, current_failed=True))
        # A success or cancellation in between resets the streak; old failures fall out of the window.
        self.assertTrue(wake.dispatch_allowed([run(5), run(10, "success"), run(15)], now, current_failed=True))
        self.assertTrue(wake.dispatch_allowed([run(5), run(10, "cancelled"), run(15)], now))
        self.assertTrue(wake.dispatch_allowed([run(5), run(10), run(31)], now))
        self.assertTrue(wake.dispatch_allowed([run(10), run(20)], now + datetime.timedelta(minutes=11),
                                              current_failed=True))
        # Order of the API rows does not matter; non-bulk failures do not count.
        self.assertFalse(wake.dispatch_allowed([run(15), run(5), run(10)], now))
        self.assertTrue(wake.dispatch_allowed(
            [run(5), dict(run(10), display_title="Legal factory requests (publication)"), run(15)], now))

    def test_bulk_plan_asks_for_a_follow_up_only_while_reviews_remain(self):
        import tempfile
        scripts = pathlib.Path(__file__).resolve().parents[2] / "scripts"
        spec = importlib.util.spec_from_file_location("factory_cli", scripts / "legal-factory-remote.py")
        cli = importlib.util.module_from_spec(spec)
        with mock.patch.object(sys, "path", [str(scripts), *sys.path]):
            spec.loader.exec_module(cli)
        for plan, expected in (({"deferredSubmissions": ["a"], "overlappingSubmissions": []}, "bulk_more=1\n"),
                               ({"deferredSubmissions": [], "overlappingSubmissions": ["b"]}, "bulk_more=1\n"),
                               ({"deferredSubmissions": [], "overlappingSubmissions": []}, "")):
            with tempfile.TemporaryDirectory() as folder:
                output = pathlib.Path(folder) / "out"
                output.touch()
                with mock.patch.dict("os.environ", {"GITHUB_OUTPUT": str(output)}):
                    cli.request_bulk_continuation(plan)
                self.assertEqual(output.read_text(), expected)

    def test_bulk_plan_asks_for_a_follow_up_when_main_moves_while_planning(self):
        import datetime
        import tempfile
        import types
        scripts = pathlib.Path(__file__).resolve().parents[2] / "scripts"
        spec = importlib.util.spec_from_file_location("factory_cli", scripts / "legal-factory-remote.py")
        cli = importlib.util.module_from_spec(spec)
        with mock.patch.object(sys, "path", [str(scripts), *sys.path]):
            spec.loader.exec_module(cli)
        plan = {"trigger": "AGE_LIMIT", "submissionRequestIds": [RID], "propositionCount": 1,
                "deferredSubmissions": [], "overlappingSubmissions": []}
        health = types.SimpleNamespace(
            BULK_SESSION="flie-bulk-publication", valid_ids=set, prefetch_blobs=lambda *_: None,
            staged_report=lambda *_: {"classified": 1}, bulk_publication_settings=dict,
            review_publication_plans=lambda *_, **__: (
                [dict(plan)], {"trigger": "WAIT", "submissionRequestIds": [], "deferredSubmissions": []}))
        for now_main, published, admitted in ((HEAD, False, 0), (MAIN, True, 0), (MAIN, False, 1)):
            store = mock.Mock()
            store.names.side_effect = lambda kind: [RID] if kind == "submissions" else []
            store.blobs.return_value = {}
            store.exists.return_value = published
            ex = mock.Mock(store=store)
            ex.now.return_value = datetime.datetime(2026, 12, 24, tzinfo=datetime.timezone.utc)
            with tempfile.TemporaryDirectory() as folder:
                output = pathlib.Path(folder) / "out"
                output.touch()
                with mock.patch.dict("os.environ", {"GITHUB_OUTPUT": str(output)}), \
                        mock.patch.object(cli.importlib.util, "spec_from_file_location"), \
                        mock.patch.object(cli.importlib.util, "module_from_spec", return_value=health), \
                        mock.patch.object(cli, "fetch_main", return_value="main"), \
                        mock.patch.object(cli, "git", return_value=MAIN), \
                        mock.patch.object(cli, "executor", return_value=ex), \
                        mock.patch.object(cli, "fetch_request_tip", return_value=None), \
                        mock.patch.object(cli, "step_summary"), \
                        mock.patch.object(cli.remote, "remote_branch_tip", return_value=now_main), \
                        mock.patch.object(cli, "persist_bulk_requests", return_value=BASE) as persist:
                    self.assertEqual(cli.cmd_bulk_plan(
                        types.SimpleNamespace(lane="publication", remote="origin", main="main")), 0)
                self.assertEqual(persist.call_count, admitted)
                # Nothing is left after the admitted batch, so only a plan still superseded after its
                # re-planning attempts asks for another run.
                self.assertEqual(output.read_text(), "" if admitted else "bulk_more=1\n")

    def test_recovery_window_always_holds_the_newest_requests(self):
        rows = [(f"r{n:02}", "h") for n in range(45)]
        newest = [f"r{n:02}" for n in (7, 31, 2)]
        seen = set()
        for run in range(45):
            window = recover.recovery_window(rows, run * recover.MAX_CANDIDATES, newest)
            self.assertEqual([rid for rid, _ in window[:3]], newest)
            self.assertEqual((len(window), len(set(window))), (recover.MAX_CANDIDATES,) * 2)
            seen.update(rid for rid, _ in window)
        self.assertEqual(len(seen), 45)
        self.assertEqual(recover.recovery_window(rows[:2], 5, ["unknown"]), [rows[1], rows[0]])
        self.assertEqual(recover.recovery_window([], 5, newest), [])
        commits = [{"commit": {"message": "Bulk publication request r07\n\nbody"}}, {"commit": {"message": "other"}}]
        with mock.patch.object(recover, "api", return_value=commits):
            self.assertEqual(recover.newest_bulk_requests("o/r", "a" * 40), ["r07"])

    def test_newest_requests_include_every_request_of_a_shared_commit(self):
        ids = [f"fr-{n}0000000-0000-4000-8000-000000000000" for n in (1, 2, 3)]
        commits = [{"commit": {"message": f"Bulk publication request {ids[0]}"}},
                   {"commit": {"message": f"Bulk publication requests (2)\n\n{ids[1]}\n{ids[2]}\n"}},
                   {"commit": {"message": ""}}]
        with mock.patch.object(recover, "api", return_value=commits):
            self.assertEqual(recover.newest_bulk_requests("o/r", "a" * 40), ids)

    def test_exact_content_classification(self):
        base = {"a": OLD, "b": None}
        prepared = {"a": NEW, "b": NEW}
        for main, expected in (
                (base, ("NEW_CONTENT", 0, 0)),
                (prepared, ("DUPLICATE_CONTENT_UNRECONCILED", 2, 0)),
                ({"a": NEW, "b": None}, ("PARTIAL_DUPLICATE_CONTENT", 1, 0)),
                ({"a": OTHER, "b": NEW}, ("CONFLICTING_CONTENT", 1, 1)),
                ({"a": OLD, "b": ("100755", NEW[1])}, ("CONFLICTING_CONTENT", 0, 1))):
            with self.subTest(main=main):
                self.assertEqual(recover.classify_content(base, prepared, main), expected)

    def test_missing_inventory_and_unchanged_files_fail_closed(self):
        for base, prepared, main in (({}, {}, {}),
                ({"a": OLD}, {"a": NEW}, {}),
                ({"a": OLD}, {"a": OLD}, {"a": OLD})):
            with self.assertRaises(ValueError):
                recover.classify_content(base, prepared, main)

    def test_deleted_file_is_a_real_change(self):
        self.assertEqual(recover.classify_content(
            {"a": OLD}, {"a": None}, {"a": None}),
            ("DUPLICATE_CONTENT_UNRECONCILED", 1, 0))

    def test_duplicate_requires_ancestry_not_just_identical_bytes(self):
        reader = mock.Mock()
        reader.file.side_effect = lambda commit, path: OLD if commit == BASE else NEW
        for comparison, expected in (
                ({"status": "ahead", "merge_base_commit": {"sha": HEAD}}, "ALREADY_PUBLISHED"),
                ({"status": "identical", "merge_base_commit": {"sha": HEAD}}, "ALREADY_PUBLISHED"),
                ({"status": "diverged", "merge_base_commit": {"sha": BASE}}, "DUPLICATE_CONTENT_UNRECONCILED"),
                ({"status": "ahead", "merge_base_commit": {"sha": BASE}}, "DUPLICATE_CONTENT_UNRECONCILED")):
            with mock.patch.object(recover, "preparation_files", return_value=["a"]), \
                    mock.patch.object(recover, "api", return_value=comparison):
                self.assertEqual(recover.publication_content(
                    "example/flie", RESPONSE, RID, BASE, HEAD, MAIN, reader)[0], expected)

    def test_inventory_must_match_complete_single_commit_comparison(self):
        good = {"status": "ahead", "ahead_by": 1, "merge_base_commit": {"sha": BASE},
                "files": [{"filename": "a", "status": "added"}]}
        receipt = {"result": {"changedFiles": ["a"]}}
        with mock.patch.object(recover, "receipt", return_value=receipt):
            with mock.patch.object(recover, "api", return_value=good):
                self.assertEqual(recover.preparation_files(
                    "example/flie", RESPONSE, RID, BASE, HEAD), ["a"])
            for bad in (dict(good, files=[]), dict(good, ahead_by=2),
                        dict(good, files=[{"filename": "a", "status": "renamed"}]),
                        dict(good, files=[{"filename": "b", "status": "added"}])):
                with mock.patch.object(recover, "api", return_value=bad):
                    with self.assertRaises(ValueError):
                        recover.preparation_files("example/flie", RESPONSE, RID, BASE, HEAD)
        with mock.patch.object(recover, "receipt", return_value={
                "result": {"changedFiles": ["p" + str(i) for i in range(300)]}}):
            with self.assertRaises(ValueError):
                recover.preparation_files("example/flie", RESPONSE, RID, BASE, HEAD)

    def test_tree_truncation_or_nonregular_file_is_not_absence(self):
        reader = recover.TreeReader("example/flie")
        reader.commits[MAIN] = BASE
        for row in ({"sha": BASE, "truncated": True, "tree": []},
                    {"sha": BASE, "truncated": False, "tree": [
                        {"path": "a", "sha": HEAD, "type": "blob", "mode": "120000"}]}):
            reader.trees.clear()
            with mock.patch.object(recover, "api", return_value=row):
                with self.assertRaises(ValueError):
                    reader.file(MAIN, "a")

    def test_run_never_creates_duplicate_partial_or_conflicting_pr(self):
        for outcome in ("ALREADY_PUBLISHED", "DUPLICATE_CONTENT_UNRECONCILED",
                        "PARTIAL_DUPLICATE_CONTENT", "CONFLICTING_CONTENT", "NEW_CONTENT"):
            with self.subTest(outcome=outcome), \
                    mock.patch.object(recover, "tip", side_effect=lambda repo, branch:
                        RESPONSE if branch == recover.RESPONSE_REF else MAIN if branch == "main" else HEAD), \
                    mock.patch.object(recover, "prior_publications", return_value=set()), \
                    mock.patch.object(recover, "candidates", return_value=[(RID, HEAD)]), \
                    mock.patch.object(recover, "verified_preparation", return_value=BASE), \
                    mock.patch.object(recover, "historical_pr_exists", return_value=False), \
                    mock.patch.object(recover, "publication_content", return_value=(outcome, 0, 0, 1)), \
                    mock.patch.object(recover, "api", return_value={"head": {"sha": HEAD}, "number": 123}) as api:
                self.assertEqual(recover.run("example/flie", apply=True), 0)
                self.assertEqual(api.call_count, int(outcome == "NEW_CONTENT"))

    def test_main_movement_blocks_pr_creation(self):
        with mock.patch.object(recover, "tip", side_effect=[RESPONSE, MAIN, HEAD, BASE]), \
                mock.patch.object(recover, "prior_publications", return_value=set()), \
                mock.patch.object(recover, "candidates", return_value=[(RID, HEAD)]), \
                mock.patch.object(recover, "verified_preparation", return_value=BASE), \
                mock.patch.object(recover, "historical_pr_exists", return_value=False), \
                mock.patch.object(recover, "publication_content", return_value=("NEW_CONTENT", 0, 0, 1)), \
                mock.patch.object(recover, "api") as api:
            self.assertEqual(recover.run("example/flie", apply=True), 0)
            api.assert_not_called()


if __name__ == "__main__":
    unittest.main()
