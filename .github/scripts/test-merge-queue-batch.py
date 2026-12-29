"""Network-free tests of merge-group admission and exact-tree construction."""
import base64
import datetime
import importlib.util
import io
import urllib.error
import json
import os
import subprocess
import tempfile
import time
from pathlib import Path
from types import SimpleNamespace
import unittest
from unittest.mock import Mock, patch

spec = importlib.util.spec_from_file_location("batch", Path(__file__).with_name("merge-queue-batch.py"))
batch = importlib.util.module_from_spec(spec)
spec.loader.exec_module(batch)
BASE, A, B, OLD = (c * 40 for c in "abcd")


def source(number=1, head=A, ref="research/a"):
    return {"number": number, "head": {"sha": head, "ref": ref}, "changed_files": 1,
            "base": {"ref": "main", "sha": BASE}}


class BatchTests(unittest.TestCase):
    @patch.object(batch, "member_changes")
    def test_closed_listing_member_does_not_consume_fairness(self, changes):
        prs = [source(i, format(i, "040x")) for i in range(1, 4)]
        prs[0]["labels"] = [{"name": "queue:priority"}]
        closed = dict(prs[0], state="closed")
        q = SimpleNamespace(labels=lambda p: {l["name"] for l in p.get("labels", [])},
                            candidates=lambda p: [x for x in p if x.get("state") != "closed"],
                            in_flight_first=lambda p: p, notice=Mock(), pages=Mock(return_value=[]))
        q.api = lambda method, path: [closed, prs[1], prs[2]][int(path.split("/")[-1]) - 1]
        changes.side_effect = lambda q, pr, owner, base, cache, **kw: [{"path": f"docs/{pr['number']}.md"}]
        deferred = []
        result = batch.choose(q, prs, "owner", BASE, 4, deferred)
        self.assertEqual([m[0] for m in result["members"]], [2, 3])
        self.assertEqual(deferred, [])
        q.pages.assert_not_called()
        self.assertIsNone(batch.choose(q, prs, "owner", BASE, 4,
                                       required_first=(1, prs[0]["head"]["sha"])))

    @patch.object(batch, "member_changes")
    @patch.object(batch, "eligible", return_value=True)
    def test_stale_source_lookahead_only_starts_bounded_compatible_non_factory_ci(self, eligible, changes):
        prs = [source(i, format(i, "040x")) for i in range(1, 8)]
        prs[1]["head"]["ref"] = "legal-factory/publish/example"
        prs[2]["labels"] = [{"name": "queue:blocked"}]
        q = SimpleNamespace(
            main_sha=lambda: BASE, candidates=lambda p: p, same_repo=lambda p: True,
            labels=lambda p: {l["name"] for l in p.get("labels", [])},
            publication_id=lambda ref: ref.startswith("legal-factory/"),
            lookahead_stale_snapshot=lambda base, p: True,
            api=Mock(side_effect=lambda method, path: prs[int(path.split("/")[-1]) - 1]),
            ci_runs=Mock(return_value=[]), ci_approval_state=Mock(return_value=("missing", [], [])),
            unresolved_threads=lambda n: False, queue_merge_allowed=lambda *a: True,
            pages=lambda path: [], relevant_runs=lambda *a: [], MAX_DISPATCHES=2,
            approve_held_ci=Mock(), dispatch_branch_ci=Mock(), notice=Mock())
        changes.return_value = [{"path": "docs/a.md"}]
        attempted = set()
        batch.prewarm_stale_sources(q, 1, prs, "owner", attempted, 2)
        self.assertEqual([call.args[1] for call in q.dispatch_branch_ci.call_args_list],
                         [prs[3]["head"]["sha"], prs[4]["head"]["sha"]])
        self.assertEqual(changes.call_count, 2)
        self.assertTrue(all(call.kwargs["preparing"] for call in changes.call_args_list))
        self.assertTrue(all(call.args[0] == "GET" for call in q.api.call_args_list))
        batch.prewarm_stale_sources(q, 1, prs[:5], "owner", attempted, 2)
        self.assertEqual(q.dispatch_branch_ci.call_count, 2)

    @patch.object(batch, "member_changes")
    @patch.object(batch, "eligible", return_value=True)
    def test_stale_source_lookahead_rejects_incompatible_failed_and_changed_sources(self, eligible, changes):
        prs = [source(i, format(i, "040x")) for i in range(1, 5)]
        changes.side_effect = [batch.Ineligible("unsupported"), [], []]
        changed = source(4, "f" * 40)
        q = SimpleNamespace(
            main_sha=lambda: BASE, candidates=lambda p: p, same_repo=lambda p: True,
            labels=lambda p: set(), publication_id=lambda ref: False,
            lookahead_stale_snapshot=lambda base, p: True,
            api=Mock(side_effect=[prs[1], prs[2], prs[3], changed]),
            ci_runs=Mock(return_value=[]),
            ci_approval_state=Mock(side_effect=[("failed", [], []), ("held", [], [])]),
            approve_held_ci=Mock(), dispatch_branch_ci=Mock(), notice=Mock())
        batch.prewarm_stale_sources(q, 1, prs, "owner", set(), 2)
        q.approve_held_ci.assert_not_called()
        q.dispatch_branch_ci.assert_not_called()
        self.assertEqual(changes.call_count, 3)

    @patch.object(batch, "member_changes")
    def test_priority_pr_can_start_a_compatible_batch(self, changes):
        prs = [source(2, B), source(1, A)]
        prs[1]["labels"] = [{"name": "queue:priority"}]
        q = SimpleNamespace(labels=lambda p: {l["name"] for l in p.get("labels", [])},
                            candidates=lambda p: sorted(p, key=lambda x: x["number"]),
                            in_flight_first=lambda p: p, notice=Mock())
        q.api = lambda method, path: next(p for p in prs if p["number"] == int(path.split("/")[-1]))
        changes.side_effect = lambda q, pr, owner, base, cache, **kw: [{"path": f"docs/{pr['number']}.md"}]
        result = batch.choose(q, prs, "owner", BASE, 4)
        self.assertEqual(result["members"], [[1, A], [2, B]])

    @patch.object(batch, "member_changes")
    def test_incompatible_priority_head_cannot_be_deferred_to_ordinary_batch(self, changes):
        prs = [source(i, format(i, "040x")) for i in range(1, 4)]
        prs[0]["labels"] = [{"name": "queue:priority"}]
        q = SimpleNamespace(labels=lambda p: {l["name"] for l in p.get("labels", [])},
                            candidates=lambda p: p, in_flight_first=lambda p: p,
                            notice=Mock(), pages=Mock(return_value=[]))
        q.api = lambda method, path: prs[int(path.split("/")[-1]) - 1]
        changes.side_effect = batch.Ineligible("incompatible")
        self.assertIsNone(batch.choose(q, prs, "owner", BASE, 4))
        self.assertEqual(changes.call_count, 1)
        self.assertFalse(batch.may_defer(q, prs[0], []))
        q.pages.assert_not_called()

    @patch.object(batch, "member_changes")
    def test_lookahead_and_durable_fairness(self, changes):
        prs = [source(i, format(i, "040x")) for i in range(1, 7)]
        comments = {}
        def api(method, path, body=None):
            number = int(path.split("/")[2])
            if method == "POST":
                comments.setdefault(number, []).append({"user": {"login": batch.BOT}, **body})
                return {}
            return prs[number - 1]
        q = SimpleNamespace(labels=lambda p: set(), candidates=lambda p: p,
                            in_flight_first=lambda p: p, notice=Mock(), api=api,
                            pages=lambda path: comments.get(int(path.split("/")[2]), []))
        def changed(q, pr, owner, base, cache, **kw):
            if pr["number"] in (1, 3):
                raise batch.Ineligible("incompatible")
            return [{"path": f"docs/{pr['number']}.md"}]
        changes.side_effect = changed
        deferred = []
        data = batch.choose(q, prs, "owner", BASE, 4, deferred)
        self.assertEqual([m[0] for m in data["members"]], [2, 4, 5, 6])
        self.assertEqual([p["number"] for p in deferred], [1, 3])
        for _ in range(batch.MAX_OVERTAKES):
            self.assertIsNotNone(batch.choose(q, prs, "owner", OLD, 4))
            self.assertTrue(batch.record_deferrals(q, deferred))
        self.assertEqual([len(comments[n]) for n in (1, 3)], [batch.MAX_OVERTAKES] * 2)
        self.assertFalse(batch.record_deferrals(q, deferred))
        self.assertIsNone(batch.choose(q, prs, "owner", OLD, 4))

    @patch.object(batch, "prepare_candidates")
    @patch.object(batch, "eligible", return_value=True)
    @patch.object(batch, "group_ci", return_value="busy")
    def test_preparation_follows_a_publication_synchronized_after_the_scan(self, ci, eligible, candidates):
        scanned = [source(1, A, "legal-factory/publish/fr-a"), source(2, B, "legal-factory/publish/fr-b")]
        candidates.return_value = scanned
        live = {1: source(1, OLD, "legal-factory/publish/fr-a"), 2: scanned[1]}
        def api(method, path):
            if path.startswith("/pulls/"):
                return live[int(path.split("/")[-1])]
            return {"behind_by": 0}
        q = SimpleNamespace(main_sha=lambda: BASE, api=api, notice=Mock(),
                            publication_id=lambda ref: ref.startswith("legal-factory/"))
        self.assertEqual(batch.prepare(q, scanned, "owner", BASE, 4), "busy")
        self.assertEqual([c.args[1]["head"]["sha"] for c in ci.call_args_list], [OLD, B])
        # An ordinary push is not a requested synchronization.
        scanned[0]["head"]["ref"] = live[1]["head"]["ref"] = "claude/other"
        self.assertEqual(batch.prepare(q, scanned, "owner", BASE, 4), "fallback")
        eligible.return_value = False
        with patch.object(batch, "eligibility_failures", return_value=["QUEUE_BLOCKED"]):
            self.assertEqual(batch.prepare(q, scanned, "owner", BASE, 4), "fallback")

    def inherited(self, **changes):
        """A publication head OLD: a merge of main BASE into the green head A."""
        record = "docs/legal-knowledge/review/results/x.json"
        nav = "docs/legal-knowledge/propositions/README.md"
        world = dict(
            ref="legal-factory/publish/fr-a", states={A: "success", OLD: "held"}, behind={}, ahead={BASE: 0},
            parents={OLD: [A, BASE]},
            files={OLD: {record: "1", nav: "2"}, A: {record: "1", nav: "3"}}, nav_commit={})
        world.update(changes)
        def compare(q, base, head):
            rows = world["nav_commit"].get((base, head), world["files"].get(head, {}))
            return {"files": [{"filename": p, "status": "modified", "sha": v} for p, v in rows.items()],
                    "behind_by": world["behind"].get(head, 0), "ahead_by": world["ahead"].get(head, 1)}
        q = SimpleNamespace(publication_id=lambda ref: ref.startswith("legal-factory/publish/"), notice=Mock(),
                            ci_runs=lambda sha: sha, ci_state=lambda runs, sha, ref: world["states"].get(sha, "missing"),
                            api=lambda method, path: {"parents": [{"sha": p} for p in
                                                                   world["parents"][path.rsplit("/", 1)[1]]]})
        with patch.object(batch, "comparison_for", side_effect=compare), \
                patch.object(batch, "local_store", return_value=object()):
            return batch.inherited_ci(q, source(1, OLD, world["ref"]), BASE)

    def test_synchronized_legal_publication_inherits_only_its_own_green_ci(self):
        record = "docs/legal-knowledge/review/results/x.json"
        nav = "docs/legal-knowledge/propositions/README.md"
        self.assertEqual(self.inherited(), A)
        for state in ("pending", "missing", "hidden"):
            self.assertEqual(self.inherited(states={A: "success", OLD: state}), A)
        # Two syncs, the first of which never ran CI, and a regenerated navigation index after the merge.
        self.assertEqual(self.inherited(parents={OLD: [B, BASE], B: [A, "e" * 40]}, ahead={BASE: 0, "e" * 40: 0}), A)
        self.assertEqual(self.inherited(parents={OLD: [B], B: [A, BASE]}, nav_commit={(B, OLD): {nav: "2"}}), A)
        refused = {
            "own CI failed": dict(states={A: "success", OLD: "failed"}),
            "earlier CI failed": dict(states={A: "failed", OLD: "held"}),
            "an intermediate head failed": dict(states={A: "success", B: "failed", OLD: "held"},
                                                parents={OLD: [B, BASE], B: [A, BASE]}),
            "never green": dict(states={}, parents={OLD: [A, BASE], A: [B, BASE], B: ["f" * 40, BASE]}),
            "an ordinary commit": dict(parents={OLD: [A]}, nav_commit={(A, OLD): {record: "1"}}),
            "a merge of something else": dict(ahead={BASE: 1}),
            "own record changed": dict(files={OLD: {record: "9"}, A: {record: "1"}}),
            "extra record": dict(files={OLD: {record: "1", record + "l": "1"}, A: {record: "1"}}),
            "behind main": dict(behind={OLD: 1}),
            "not a publication": dict(ref="claude/project-thread"),
            "tooling": dict(files={OLD: {"scripts/legal-index.py": "1"}, A: {"scripts/legal-index.py": "1"}}),
            "markdown only": dict(files={OLD: {"docs/a.md": "1"}, A: {"docs/a.md": "1"}}),
        }
        for reason, world in refused.items():
            with self.subTest(reason):
                self.assertIsNone(self.inherited(**world))

    def test_inherited_ci_is_limited_to_legal_groups(self):
        record, document = "docs/legal-knowledge/review/results/x.json", "docs/legal-knowledge/notes.md"
        batch.require_legal_when_inherited({("inherited-ci", A): B}, [A], [record, document])
        batch.require_legal_when_inherited({}, [A], ["frontend/src/a.ts"])
        with self.assertRaisesRegex(batch.Ineligible, "source CI is not green"):
            batch.require_legal_when_inherited({("inherited-ci", A): B}, [OLD, A], [document, "frontend/src/a.ts"])

    @patch.object(batch, "prepare_candidates")
    @patch.object(batch, "eligible", return_value=True)
    @patch.object(batch, "group_ci", return_value="busy")
    def test_preparation_does_not_start_or_await_inherited_ci(self, ci, eligible, candidates):
        prs = [source(1, A, "legal-factory/publish/fr-a"), source(2, B, "legal-factory/publish/fr-b")]
        candidates.return_value = prs
        q = SimpleNamespace(main_sha=lambda: BASE, notice=Mock(), publication_id=lambda ref: ref,
                            api=lambda method, path: prs[int(path.split("/")[-1]) - 1]
                            if path.startswith("/pulls/") else {"behind_by": 0})
        with patch.object(batch, "inherited_ci", return_value=OLD):
            self.assertEqual(batch.prepare(q, prs, "owner", BASE, 4), "ready")
            ci.assert_not_called()
        with patch.object(batch, "inherited_ci", side_effect=[OLD, None]):
            self.assertEqual(batch.prepare(q, prs, "owner", BASE, 4), "busy")
            self.assertEqual([c.args[1]["number"] for c in ci.call_args_list], [2])

    @patch.object(batch, "member_changes")
    def test_legal_prs_behind_application_prs_form_one_batch(self, changes):
        # 23 December 2026: four application PRs at the front ended the search and later legal PRs merged singly.
        prs = [source(i, format(i, "040x")) for i in range(1, 30)]
        q = SimpleNamespace(labels=lambda p: set(), candidates=lambda p: p, in_flight_first=lambda p: p,
                            notice=Mock(), pages=lambda path: [])
        q.api = lambda method, path: prs[int(path.split("/")[-1]) - 1]
        incompatible = set(range(1, 13))
        def changed(q, pr, owner, base, cache, **kw):
            if pr["number"] in incompatible:
                raise batch.Ineligible("incompatible")
            return [{"path": f"docs/{pr['number']}.md"}]
        changes.side_effect = changed
        deferred = []
        data = batch.choose(q, prs, "owner", BASE, 8, deferred)
        self.assertEqual([m[0] for m in data["members"]], list(range(13, 21)))
        self.assertEqual([p["number"] for p in deferred], list(range(1, 13)))
        incompatible.add(13)
        self.assertIsNone(batch.choose(q, prs, "owner", OLD, 8))
        incompatible = {i for i in range(1, 30) if i % 4}
        changes.reset_mock()
        self.assertEqual([m[0] for m in batch.choose(q, prs, "owner", BASE, 8)["members"]], [4, 8, 12, 16])
        self.assertLessEqual(changes.call_count, batch.LOOKAHEAD)

    @patch.object(batch, "member_changes")
    def test_alternate_cohort_preserves_durable_fairness_and_reserved_head(self, changes):
        prs = [source(i, format(i, "040x")) for i in range(1, 4)]
        comments = {}
        def api(method, path, body=None):
            number = int(path.split("/")[2])
            if method == "POST":
                comments.setdefault(number, []).append({"user": {"login": batch.BOT}, **body})
                return {}
            return prs[number - 1]
        q = SimpleNamespace(labels=lambda p: {l["name"] for l in p.get("labels", [])},
                            candidates=lambda p: p, in_flight_first=lambda p: p,
                            notice=Mock(), api=api,
                            pages=lambda path: comments.get(int(path.split("/")[2]), []))
        paths = {1: "frontend/src/a.ts", 2: "scripts/legal-index.py",
                 3: "scripts/legal-personal-data.py"}
        changes.side_effect = lambda q, pr, owner, base, cache, **kw: [{"path": paths[pr["number"]]}]
        deferred = []
        q.in_flight_first = Mock(side_effect=lambda p: p)
        data = batch.choose(q, prs, "owner", BASE, 4, deferred)
        self.assertEqual([m[0] for m in data["members"]], [2, 3])
        q.in_flight_first.assert_called_once()
        self.assertEqual([p["number"] for p in deferred], [1])
        self.assertIsNone(batch.choose(q, prs, "owner", BASE, 4,
                                       required_first=(1, prs[0]["head"]["sha"])))
        prs[0]["labels"] = [{"name": "queue:priority"}]
        self.assertIsNone(batch.choose(q, prs, "owner", BASE, 4))
        prs[0]["labels"] = []
        for _ in range(batch.MAX_OVERTAKES):
            self.assertTrue(batch.record_deferrals(q, deferred))
        self.assertIsNone(batch.choose(q, prs, "owner", OLD, 4))

    @patch.object(batch, "member_changes")
    def test_prepared_group_counts_the_older_prs_it_passes(self, changes):
        # Older PRs 1 and 2 are behind main; preparation synchronized 3 and 5, so these rank first.
        prs = [source(i, format(i, "040x")) for i in range(1, 7)]
        prs[1]["labels"] = ["queue:blocked"]
        comments = {}
        def api(method, path, body=None):
            number = int(path.split("/")[2])
            if method == "POST":
                comments.setdefault(number, []).append({"user": {"login": batch.BOT}, **body})
                return {}
            return prs[number - 1]
        current = {3, 5}
        q = SimpleNamespace(labels=lambda p: set(p.get("labels", [])), candidates=lambda p: p, notice=Mock(), api=api,
                            in_flight_first=lambda p: sorted(p, key=lambda pr: pr["number"] not in current),
                            pages=lambda path: (prs if path.startswith("/pulls?")
                                                else comments.get(int(path.split("/")[2]), [])),
                            main_sha=lambda: BASE, recover_blocked_candidate=Mock(return_value=False))
        def changed(q, pr, owner, base, cache, **kw):
            if pr["number"] not in current:
                raise batch.Ineligible("incompatible")
            return [{"path": f"docs/{pr['number']}.md"}]
        changes.side_effect = changed
        with patch.object(batch, "group_pr", return_value=False), \
                patch.object(batch, "potentially_queue_authorized", return_value=True), \
                patch.object(batch, "untried_prefix", side_effect=lambda q, data: data), \
                patch.object(batch._recovery, "blocker", return_value=False), \
                patch.object(batch, "start", return_value="busy") as start:
            for count in range(1, batch.MAX_OVERTAKES + 2):
                self.assertEqual(batch.step(q, "owner", "token", 2, allow_prepare=False), "busy")
                # 6 is younger than every member, 2 is blocked; the invested group is never refused.
                self.assertEqual({n: len(c) for n, c in comments.items()},
                                 {n: min(count, batch.MAX_OVERTAKES) for n in (1, 4)})
        self.assertEqual([n for n, _ in start.call_args.args[1]["members"]], [3, 5])
        # Before the next preparation every head is behind main again: the oldest PR gets its turn.
        current.clear()
        self.assertEqual(batch.scan(q, prs, "owner", BASE, 2, preparing=True), ([], []))
        self.assertTrue(any("#1: batch fairness fence" in call.args[0] for call in q.notice.call_args_list))

    @patch.object(batch, "member_changes")
    def test_reserved_head_is_first_and_cannot_be_overtaken(self, changes):
        prs = [source(2, B), source(1, A)]
        q = SimpleNamespace(labels=lambda p: set(), candidates=lambda p: p,
                            in_flight_first=lambda p: p, notice=Mock())
        q.api = lambda method, path: next(p for p in prs if p["number"] == int(path.split("/")[-1]))
        changes.side_effect = lambda q, pr, owner, base, cache, **kw: [{"path": f"docs/{pr['number']}.md"}]
        data = batch.choose(q, prs, "owner", BASE, 4, required_first=(1, A))
        self.assertEqual(data["members"], [[1, A], [2, B]])
        changes.reset_mock()
        self.assertIsNone(batch.choose(q, prs, "owner", BASE, 4, required_first=(1, OLD)))
        changes.assert_not_called()
        changes.side_effect = batch.Ineligible("source CI is not green")
        self.assertIsNone(batch.choose(q, prs, "owner", BASE, 4, required_first=(1, A)))
        self.assertEqual(changes.call_count, 1)
        self.assertEqual(changes.call_args.args[1]["number"], 1)

    def test_single_candidate_does_not_run_batch_admission_or_preparation(self):
        for prs in ([], [source()]):
            q = SimpleNamespace(pages=Mock(return_value=prs), candidates=lambda p: p,
                                labels=lambda p: set(), api=Mock(), main_sha=Mock())
            with patch.object(batch, "group_pr", return_value=False), \
                    patch.object(batch, "choose") as choose, patch.object(batch, "prepare") as prepare:
                self.assertEqual(batch.step(q, "owner", "token", 4), "fallback")
            choose.assert_not_called()
            prepare.assert_not_called()
            q.main_sha.assert_not_called()
            q.api.assert_not_called()

    def test_recovered_blocker_is_relisted_before_batch_admission(self):
        blocked = dict(source(1, A), labels=["queue:blocked"])
        ready = source(2, B)
        repaired = dict(blocked, labels=[])
        q = SimpleNamespace(pages=Mock(side_effect=[[blocked, ready], [repaired, ready]]),
                            candidates=lambda p: p, labels=lambda p: set(p.get("labels", [])),
                            main_sha=lambda: BASE, recover_blocked_candidate=Mock(return_value=True), notice=Mock())
        with patch.object(batch, "group_pr", return_value=False), \
                patch.object(batch, "choose", return_value=None) as choose:
            self.assertEqual(batch.step(q, "owner", "token", 4, allow_prepare=False), "fallback")
            q.recover_blocked_candidate.assert_called_once_with(blocked, "owner", BASE)
            self.assertEqual(choose.call_args.args[1], [repaired, ready])

    def test_successor_worker_lets_a_validated_current_head_go_before_preparation(self):
        def attempt(state="success", behind=0, labels=(), other=(), rejected=True, threads=0, cohort=None, steps=1):
            single = dict(source(1, A), labels=list(labels))
            prs = [single, dict(source(2, B), labels=list(other)), source(3, "c" * 40)]
            q = SimpleNamespace(pages=Mock(return_value=prs), candidates=lambda p: p, notice=Mock(), api=Mock(),
                                labels=lambda p: set(p.get("labels", [])), main_sha=Mock(return_value=BASE),
                                ci_runs=Mock(return_value=[]), ci_state=Mock(return_value=state),
                                unresolved_threads=Mock(return_value=threads), _batch_prepared_cohort=cohort)
            if rejected:
                batch.structural_rejections(q)[(BASE, A)] = "UNSUPPORTED_PATHS"
            with patch.object(batch, "group_pr", return_value=False), \
                    patch.object(batch, "potentially_queue_authorized", return_value=True), \
                    patch.object(batch, "pending_preparation_poll", return_value=False), \
                    patch.object(batch, "comparison_for", return_value={"behind_by": behind}), \
                    patch.object(batch, "choose", return_value=None), \
                    patch.object(batch, "prepare", return_value="busy") as prepare:
                return [(batch.step(q, "owner", "token", 4), prepare.call_count) for _ in range(steps)]
        # Green, or validating as the head the previous worker had reserved: the ordinary queue goes first,
        # but only once, so a head that turns out not to merge cannot stop groups.
        self.assertEqual(attempt(steps=2), [("fallback", 0), ("preparing", 1)])
        self.assertEqual(attempt("pending", labels=["queue:waiting"]), [("fallback", 0)])
        self.assertEqual(attempt(labels=["queue:priority"], other=["queue:priority"]), [("fallback", 0)])
        for case in (dict(state="pending"), dict(state="failed"), dict(state="held"), dict(behind=1),
                     dict(rejected=False), dict(threads=1), dict(other=["queue:priority"]),
                     dict(cohort=(BASE, ()))):
            with self.subTest(case=case):
                self.assertEqual(attempt(**case), [("preparing", 1)])

    def test_failed_current_head_check_does_not_stop_preparation(self):
        q = SimpleNamespace(pages=Mock(return_value=[source(1, A), source(2, B)]), candidates=lambda p: p,
                            labels=lambda p: set(), notice=Mock(), api=Mock(), main_sha=Mock(return_value=BASE))
        with patch.object(batch, "group_pr", return_value=False), \
                patch.object(batch, "potentially_queue_authorized", return_value=True), \
                patch.object(batch, "pending_preparation_poll", return_value=False), \
                patch.object(batch, "choose", return_value=None), \
                patch.object(batch, "current_ungroupable_head", side_effect=TimeoutError), \
                patch.object(batch, "prepare", return_value="busy") as prepare:
            self.assertEqual(batch.step(q, "owner", "token", 4), "preparing")
        prepare.assert_called_once()

    def test_optional_preparation_can_yield_without_disabling_group_admission(self):
        prs = [source(1, A), source(2, B)]
        q = SimpleNamespace(pages=Mock(return_value=prs), candidates=lambda p: p,
                            labels=lambda p: set(), main_sha=lambda: BASE, notice=Mock())
        with patch.object(batch, "group_pr", return_value=False), \
                patch.object(batch, "choose", return_value=None) as choose, \
                patch.object(batch, "prepare", return_value="busy") as prepare:
            self.assertEqual(batch.step(q, "owner", "token", 4), "preparing")
            prepare.assert_called_once()
            self.assertEqual(batch.step(q, "owner", "token", 4, allow_prepare=False), "fallback")
            prepare.assert_called_once()
            self.assertEqual(choose.call_count, 2)

    def test_partial_green_group_waits_for_prepared_cohort_within_reservation(self):
        prs = [source(i, format(i, "040x"), f"legal-factory/publish/fr-{i}")
               for i in range(1, 7)]
        q = SimpleNamespace(pages=Mock(return_value=prs), candidates=lambda p: p,
                            labels=lambda p: set(), main_sha=lambda: BASE, notice=Mock())
        q._batch_prepared_cohort = (BASE, tuple(batch.preparation_identity(p) for p in prs))
        partial = batch.manifest(BASE, [[p["number"], p["head"]["sha"]] for p in prs[:2]])
        full = batch.manifest(BASE, [[p["number"], p["head"]["sha"]] for p in prs])
        with patch.object(batch, "group_pr", return_value=False), \
                patch.object(batch, "choose", return_value=partial) as choose, \
                patch.object(batch, "prepare", return_value="busy") as prepare, \
                patch.object(batch, "untried_prefix", side_effect=lambda q, data: data), \
                patch.object(batch, "record_deferrals", return_value=True), \
                patch.object(batch._recovery, "blocker", return_value=False), \
                patch.object(batch, "start", return_value="busy") as start:
            self.assertEqual(batch.step(q, "owner", "token", 6), "preparing")
            start.assert_not_called()
            prepare.assert_called_once()
            choose.side_effect = [partial, full]
            prepare.return_value = "ready"
            self.assertEqual(batch.step(q, "owner", "token", 6), "busy")
            start.assert_called_once_with(q, full, "owner")

    def test_prepared_cohort_does_not_override_expiry_priority_or_reserved_head(self):
        prs = [source(i, format(i, "040x"), f"legal-factory/publish/fr-{i}")
               for i in range(1, 7)]
        q = SimpleNamespace(pages=Mock(return_value=prs), candidates=lambda p: p,
                            labels=lambda p: set(p.get("labels", [])), main_sha=lambda: BASE, notice=Mock())
        snapshot = (BASE, tuple(batch.preparation_identity(p) for p in prs))
        partial = batch.manifest(BASE, [[p["number"], p["head"]["sha"]] for p in prs[:2]])
        q._batch_prepared_cohort = snapshot
        changed = [dict(p, head=dict(p["head"], sha=B)) if p["number"] == 3 else p for p in prs]
        self.assertTrue(batch.defer_partial_admission(q, changed, BASE, partial))
        self.assertFalse(batch.defer_partial_admission(q, prs[:-1], BASE, partial))
        self.assertFalse(batch.defer_partial_admission(q, prs, OLD, partial))
        self.assertFalse(batch.defer_partial_admission(q, prs + [dict(source(7), labels=["queue:priority"])],
                                                       BASE, partial))
        blocked = [dict(p, labels=["queue:blocked"]) if p["number"] == 3 else p for p in prs]
        self.assertFalse(batch.defer_partial_admission(q, blocked, BASE, partial))
        with patch.object(batch, "group_pr", return_value=False), \
                patch.object(batch, "choose", return_value=partial), \
                patch.object(batch, "prepare") as prepare, \
                patch.object(batch, "untried_prefix", return_value=partial), \
                patch.object(batch, "record_deferrals", return_value=True), \
                patch.object(batch._recovery, "blocker", return_value=False), \
                patch.object(batch, "start", return_value="busy") as start:
            self.assertEqual(batch.step(q, "owner", "token", 6, allow_prepare=False), "busy")
            start.assert_called_once_with(q, partial, "owner")
            q._batch_prepared_cohort = snapshot
            self.assertEqual(batch.step(q, "owner", "token", 6,
                                        reserved=(1, prs[0]["head"]["sha"], BASE)), "busy")
            prepare.assert_not_called()

    def test_partial_preparation_failure_rechecks_green_group_before_admission(self):
        prs = [source(i, format(i, "040x"), f"legal-factory/publish/fr-{i}")
               for i in range(1, 4)]
        q = SimpleNamespace(pages=Mock(return_value=prs), candidates=lambda p: p,
                            labels=lambda p: set(), main_sha=lambda: BASE, notice=Mock())
        q._batch_prepared_cohort = (BASE, tuple(batch.preparation_identity(p) for p in prs))
        partial = batch.manifest(BASE, [[p["number"], p["head"]["sha"]] for p in prs[:2]])
        with patch.object(batch, "group_pr", return_value=False), \
                patch.object(batch, "choose", side_effect=[partial, None]) as choose, \
                patch.object(batch, "prepare", return_value="fallback"), \
                patch.object(batch, "start") as start:
            self.assertEqual(batch.step(q, "owner", "token", 6), "fallback")
            self.assertEqual(choose.call_count, 2)
            start.assert_not_called()

    def pending_sync_poll_fixture(self):
        prs = [source(i, format(i, "040x"), f"legal-factory/publish/fr-{i}")
               for i in range(1, 5)]
        clock = datetime.datetime(2026, 12, 17, 12, tzinfo=datetime.timezone.utc)
        q = SimpleNamespace(pages=Mock(return_value=prs), candidates=lambda p: p,
                            labels=lambda p: set(p.get("labels", [])), main_sha=lambda: BASE,
                            notice=Mock(), now=Mock(return_value=clock), api=Mock(),
                            FACTORY_BRANCH="requests", FACTORY_RESPONSES="responses",
                            publication_id=lambda ref: ref.rsplit("/", 1)[-1],
                            sync_request_id=lambda publication, head, base: publication + head + base)
        batch.remember_pending_sync_poll(q, prs, BASE, prs)
        ids = frozenset(q._batch_sync_poll_hint[2])
        q.factory_file_inventory = Mock(side_effect=lambda ref, directory:
                                       ids if ref == q.FACTORY_BRANCH else frozenset())
        return q, prs, clock, ids

    def test_all_stale_batch_polls_inventory_without_admission_or_writes(self):
        q, prs, clock, ids = self.pending_sync_poll_fixture()
        with patch.object(batch, "group_pr", return_value=False), \
                patch.object(batch, "choose", return_value=None) as choose, \
                patch.object(batch, "prepare", return_value="busy") as prepare:
            for i in range(batch.SYNC_POLL_MAX_SKIPS):
                q.now.return_value = clock + datetime.timedelta(seconds=20 * (i + 1))
                self.assertEqual(batch.step(q, "owner", "token", 6), "preparing")
            choose.assert_not_called()
            prepare.assert_not_called()
            q.api.assert_not_called()
            self.assertEqual(q.factory_file_inventory.call_count, 2 * batch.SYNC_POLL_MAX_SKIPS)
            self.assertEqual(batch.step(q, "owner", "token", 6), "preparing")
            choose.assert_called_once()
            prepare.assert_called_once()

    def test_pending_sync_hint_invalidates_on_response_or_queue_changes(self):
        for reason in ("answer", "missing", "priority", "head", "new", "base", "age", "inventory_error"):
            with self.subTest(reason=reason):
                q, prs, clock, ids = self.pending_sync_poll_fixture()
                base = BASE
                if reason == "answer":
                    q.factory_file_inventory.side_effect = lambda ref, directory: (
                        ids if ref == q.FACTORY_BRANCH else {next(iter(ids))})
                elif reason == "missing":
                    q.factory_file_inventory.side_effect = None
                    q.factory_file_inventory.return_value = frozenset()
                elif reason == "priority":
                    prs[0]["labels"] = ["queue:priority"]
                elif reason == "head":
                    prs[0]["head"]["sha"] = B
                elif reason == "new":
                    prs.append(source(5))
                elif reason == "base":
                    base = OLD
                elif reason == "age":
                    q.now.return_value = clock + datetime.timedelta(seconds=batch.SYNC_POLL_MAX_SECONDS)
                else:
                    q.factory_file_inventory.side_effect = ValueError("truncated")
                self.assertFalse(batch.pending_sync_poll(q, prs, base))
                self.assertIsNone(q._batch_sync_poll_hint)
                q.api.assert_not_called()

    def test_pending_sync_hint_never_overrides_reservation(self):
        for kwargs in ({"allow_prepare": False}, {"reserved": (1, A, BASE)}):
            q, prs, clock, ids = self.pending_sync_poll_fixture()
            with patch.object(batch, "group_pr", return_value=False), \
                    patch.object(batch, "choose", return_value=None) as choose, \
                    patch.object(batch, "prepare") as prepare:
                self.assertEqual(batch.step(q, "owner", "token", 6, **kwargs), "fallback")
            choose.assert_called_once()
            prepare.assert_not_called()
            q.factory_file_inventory.assert_not_called()
            self.assertIsNone(q._batch_sync_poll_hint)

    def pending_ci_poll_fixture(self):
        prs = [source(1, A, "research/a"), source(2, B, "research/b")]
        clock = datetime.datetime(2026, 12, 19, 12, tzinfo=datetime.timezone.utc)
        run = {"id": 123, "status": "in_progress", "created_at": clock.isoformat()}
        q = SimpleNamespace(pages=Mock(return_value=prs), candidates=lambda p: p,
                            labels=lambda p: set(p.get("labels", [])), main_sha=lambda: BASE,
                            notice=Mock(), now=Mock(return_value=clock), datetime=datetime,
                            parse_time=datetime.datetime.fromisoformat,
                            CI_QUEUE_WAIT_MINUTES=10, CI_STUCK_MINUTES=120,
                            api=Mock(return_value={"workflow_runs": [run], "total_count": 1}),
                            ci_state=Mock(return_value="pending"), latest_run=Mock(return_value=run))
        q._batch_ci_poll_hint = (BASE, batch.preparation_queue_signature(q, prs),
                                 ((A, "research/a", 123, 1, "in_progress"),), clock, 0)
        return q, prs, clock, run

    def test_mixed_preparation_wait_requires_both_halves(self):
        for sync_pending, ci_pending in ((True, True), (True, False),
                                         (False, True), (False, False)):
            with self.subTest(sync_pending=sync_pending, ci_pending=ci_pending):
                q, prs, clock, run = self.pending_ci_poll_fixture()
                q._batch_sync_poll_hint = ("sync",)
                with patch.object(batch, "pending_sync_poll", return_value=sync_pending) as sync, \
                        patch.object(batch, "pending_ci_poll", return_value=ci_pending) as ci:
                    self.assertEqual(batch.pending_preparation_poll(q, prs, BASE),
                                     sync_pending and ci_pending)
                    sync.assert_called_once_with(q, prs, BASE)
                    if sync_pending:
                        ci.assert_called_once_with(q, prs, BASE)
                    else:
                        ci.assert_not_called()
                    if not (sync_pending and ci_pending):
                        self.assertIsNone(q._batch_sync_poll_hint)
                        self.assertIsNone(q._batch_ci_poll_hint)

    def test_mixed_hint_accepts_one_stale_member(self):
        q, prs, clock, ids = self.pending_sync_poll_fixture()
        q._batch_sync_poll_hint = None
        batch.remember_pending_sync_poll(q, prs, BASE, prs[:1])
        self.assertIsNone(q._batch_sync_poll_hint)
        batch.remember_pending_sync_poll(q, prs, BASE, prs[:1], mixed=True)
        self.assertEqual(len(q._batch_sync_poll_hint[2]), 1)

    def test_pending_ci_wait_skips_two_scans_then_rechecks_admission(self):
        q, prs, clock, run = self.pending_ci_poll_fixture()
        with patch.object(batch, "group_pr", return_value=False), \
                patch.object(batch, "choose", return_value=None) as choose, \
                patch.object(batch, "prepare", return_value="busy") as prepare:
            for i in range(batch.SYNC_POLL_MAX_SKIPS):
                q.now.return_value = clock + datetime.timedelta(seconds=20 * (i + 1))
                self.assertEqual(batch.step(q, "owner", "token", 6), "preparing")
            choose.assert_not_called()
            prepare.assert_not_called()
            self.assertEqual(q.api.call_count, batch.SYNC_POLL_MAX_SKIPS)
            self.assertTrue(all(call.args[0] == "GET" for call in q.api.call_args_list))
            self.assertEqual(batch.step(q, "owner", "token", 6), "preparing")
            choose.assert_called_once()
            prepare.assert_called_once()

    def test_pending_ci_hint_invalidates_on_state_identity_or_queue_change(self):
        for reason in ("success", "failed", "held", "missing", "new_run", "status",
                       "head", "new", "priority", "base", "age", "run_age", "incomplete", "error", "new_attempt"):
            with self.subTest(reason=reason):
                q, prs, clock, run = self.pending_ci_poll_fixture()
                base = BASE
                if reason in ("success", "failed", "held", "missing"):
                    q.ci_state.return_value = reason
                elif reason == "new_run":
                    run["id"] += 1
                elif reason == "new_attempt":
                    run["run_attempt"] = 2
                elif reason == "status":
                    run["status"] = "queued"
                elif reason == "head":
                    prs[0]["head"]["sha"] = OLD
                elif reason == "new":
                    prs.append(source(3))
                elif reason == "priority":
                    prs[0]["labels"] = ["queue:priority"]
                elif reason == "base":
                    base = OLD
                elif reason == "age":
                    q.now.return_value = clock + datetime.timedelta(seconds=batch.SYNC_POLL_MAX_SECONDS)
                elif reason == "run_age":
                    run["created_at"] = (clock - datetime.timedelta(hours=3)).isoformat()
                elif reason == "incomplete":
                    q.api.return_value["total_count"] = 2
                else:
                    q.api.side_effect = ValueError("unavailable")
                self.assertFalse(batch.pending_ci_poll(q, prs, base))
                self.assertIsNone(q._batch_ci_poll_hint)

    def test_pending_ci_hint_uses_verified_job_progress_after_initial_grace(self):
        for reason, expected in (("CI_JOB_RUNNING", True), ("CI_RECENT_JOB_PROGRESS", True),
                                 ("CI_RUNNER_EVIDENCE_UNKNOWN", False),
                                 ("CI_RUNNER_WAIT_EXHAUSTED", False), ("CI_STUCK", False)):
            with self.subTest(reason=reason):
                q, prs, clock, run = self.pending_ci_poll_fixture()
                run["status"] = "queued"
                run["created_at"] = (clock - datetime.timedelta(minutes=20)).isoformat()
                q._batch_ci_poll_hint = (BASE, batch.preparation_queue_signature(q, prs),
                                         ((A, "research/a", 123, 1, "queued"),), clock, 0)
                with patch.object(batch._recovery, "ci_wait_decision", return_value={
                        "reason": reason, "expired": reason in {"CI_RUNNER_WAIT_EXHAUSTED", "CI_STUCK"}
                }) as decision:
                    self.assertEqual(batch.pending_ci_poll(q, prs, BASE), expected)
                    decision.assert_called_once_with(run, clock, 10, 120, q.api)
                    if expected:
                        self.assertEqual(q._batch_ci_poll_hint[-1], 1)
                        self.assertEqual(q._batch_ci_poll_hint[-2], clock)
                    else:
                        self.assertIsNone(q._batch_ci_poll_hint)

    def test_pending_ci_hint_job_progress_cannot_extend_skip_budget(self):
        q, prs, clock, run = self.pending_ci_poll_fixture()
        run["status"] = "queued"
        run["created_at"] = (clock - datetime.timedelta(minutes=20)).isoformat()
        q._batch_ci_poll_hint = (BASE, batch.preparation_queue_signature(q, prs),
                                 ((A, "research/a", 123, 1, "queued"),), clock, 0)
        with patch.object(batch._recovery, "ci_wait_decision", return_value={
                "reason": "CI_JOB_RUNNING", "expired": False}) as decision:
            for i in range(batch.SYNC_POLL_MAX_SKIPS):
                q.now.return_value = clock + datetime.timedelta(seconds=10 * (i + 1))
                self.assertTrue(batch.pending_ci_poll(q, prs, BASE))
            self.assertFalse(batch.pending_ci_poll(q, prs, BASE))
            self.assertEqual(decision.call_count, batch.SYNC_POLL_MAX_SKIPS)
            self.assertIsNone(q._batch_ci_poll_hint)

    def test_pending_ci_hint_never_overrides_reservation_or_admitted_group(self):
        for kwargs in ({"allow_prepare": False}, {"reserved": (1, A, BASE)}):
            q, prs, clock, run = self.pending_ci_poll_fixture()
            with patch.object(batch, "group_pr", return_value=False), \
                    patch.object(batch, "choose", return_value=None) as choose, \
                    patch.object(batch, "prepare") as prepare:
                self.assertEqual(batch.step(q, "owner", "token", 6, **kwargs), "fallback")
            choose.assert_called_once()
            prepare.assert_not_called()
            q.api.assert_not_called()
            self.assertIsNone(q._batch_ci_poll_hint)

    def test_authorization_shortfall_skips_repeated_admission_and_preparation(self):
        prs = [source(i, format(i, "040x")) for i in range(1, 5)]
        for pr in prs:
            pr["user"] = {"login": "github-actions[bot]"}
            pr["head"]["ref"] = "legal/reviewed-import/" + pr["head"]["sha"]
        q = SimpleNamespace(pages=Mock(return_value=prs), candidates=lambda p: p,
                            labels=lambda p: set(), main_sha=Mock(return_value=BASE),
                            notice=Mock(), api=Mock(), _batch_sync_poll_hint=True,
                            _batch_ci_poll_hint=True, _batch_prepared_cohort=True)
        with patch.object(batch, "group_pr", return_value=False), \
                patch.object(batch, "choose") as choose, \
                patch.object(batch, "prepare") as prepare, \
                patch.object(batch, "batch_diagnostic") as diagnostic:
            for _ in range(8):
                self.assertEqual(batch.step(q, "owner", "token", 6), "fallback")
            choose.assert_not_called()
            prepare.assert_not_called()
            q.main_sha.assert_not_called()
            q.api.assert_not_called()
            self.assertEqual(diagnostic.call_count, 8)
            self.assertEqual(diagnostic.call_args.kwargs["excludedCandidates"], 4)
            self.assertIsNone(q._batch_sync_poll_hint)
            self.assertIsNone(q._batch_ci_poll_hint)
            self.assertIsNone(q._batch_prepared_cohort)
            # One ordinary queue-authorized source is insufficient; a second
            # Factory publication restores normal admission and fairness.
            prs[0]["head"]["ref"] = "research/a"
            self.assertEqual(batch.step(q, "owner", "token", 6), "fallback")
            prs[1]["head"]["ref"] = "legal-factory/publish/fr-12345678-1234-4234-8234-123456789abc"
            choose.return_value = None
            self.assertEqual(batch.step(q, "owner", "token", 6, allow_prepare=False), "fallback")
            choose.assert_called_once()
            self.assertEqual(choose.call_args.args[1], prs)

    def test_authorization_hint_keeps_native_bot_and_unknown_repository_metadata(self):
        for repo in (None, {}, {"full_name": "EXAMPLE/FLIE"}, {"full_name": ""}):
            with self.subTest(repo=repo):
                self.assertTrue(batch.potentially_queue_authorized(
                    {"head": {"ref": "legal-factory/publish/fr-example", "repo": repo},
                     "user": {"login": "github-actions[bot]"}}, "example/flie"))
        self.assertFalse(batch.potentially_queue_authorized(
            {"head": {"ref": "legal/reviewed-import/example"}}, "example/flie"))
        self.assertFalse(batch.potentially_queue_authorized(
            {"head": {"repo": {"full_name": "other/fork"}}}, "example/flie"))
        self.assertTrue(batch.potentially_queue_authorized({}, "example/flie"))

    def test_authorization_shortfall_does_not_skip_active_group(self):
        pr = source()
        q = SimpleNamespace(pages=Mock(return_value=[pr]), api=Mock(return_value=pr))
        with patch.object(batch, "group_pr", return_value=True), \
                patch.object(batch, "reconcile_group", return_value="merged") as reconcile:
            self.assertEqual(batch.step(q, "owner", "token", 6), "merged")
            reconcile.assert_called_once()

    def test_reserved_attempt_never_prepares_or_uses_a_different_base(self):
        prs = [source(1, A), source(2, B)]
        q = SimpleNamespace(pages=Mock(return_value=prs), candidates=lambda p: p,
                            labels=lambda p: set(), main_sha=lambda: BASE, notice=Mock())
        with patch.object(batch, "group_pr", return_value=False), \
                patch.object(batch, "choose", return_value=None) as choose, \
                patch.object(batch, "prepare") as prepare:
            self.assertEqual(batch.step(q, "owner", "token", 4, reserved=(1, A, OLD)), "fallback")
            choose.assert_not_called()
            self.assertEqual(batch.step(q, "owner", "token", 4, reserved=(1, A, BASE)), "fallback")
            self.assertEqual(choose.call_args.kwargs["required_first"], (1, A))
            prepare.assert_not_called()

    def test_code_admission_is_narrow_and_cannot_change_ci_policy(self):
        self.assertTrue(batch.supported_paths(["frontend/src/app/a.ts", "docs/a.md"]))
        self.assertTrue(batch.supported_paths(["backend/src/a.ts"]))
        self.assertTrue(batch.supported_paths(["scripts/legalfactory/source_recheck.py",
                                               "scripts/test-legal-lr7-d.py"]))
        self.assertTrue(batch.supported_paths(["scripts/legalfactory/quality.py",
                                               "docs/legal-knowledge/review/notes.md"]))
        self.assertTrue(batch.supported_paths(["frontend/src/app/a.spec.ts", "backend/src/tests/a.ts"]))
        self.assertTrue(batch.supported_paths(["scripts/legal-index.py", "scripts/test-legal-index.py",
                                               "scripts/legal-personal-data.py",
                                               "scripts/test-legal-personal-data.py"]))
        self.assertFalse(batch.supported_paths(["scripts/legal-index.py", "backend/src/a.ts"]))
        self.assertFalse(batch.supported_paths(["scripts/legal-personal-data.py",
                                                "docs/legal-knowledge/review/results/x.json"]))
        self.assertFalse(batch.supported_paths(["scripts/legal-factory.py"]))
        runner = batch.REMOTE_RUNNER_BATCH_CODE
        test = batch.REMOTE_RUNNER_BATCH_TEST
        self.assertTrue(batch.supported_paths([runner, test, "scripts/legalfactory/scheduling.py"]))
        self.assertFalse(batch.supported_paths([runner, test, "docs/legal-knowledge/review/results/x.json"]))
        self.assertFalse(batch.supported_paths([runner, test, ".github/workflows/legal-factory-requests.yml"]))
        self.assertFalse(batch.supported_paths([runner, test, "backend/src/a.ts"]))
        for path in (".github/workflows/ci.yml", ".github/scripts/ci-scope.py",
                     "scripts/legalfactory/remote.py", "scripts/e2e-server.ts",
                     "scripts/legalfactory/policy.py", "package.json",
                     "docs/legal-knowledge/generated/a.json"):
            self.assertFalse(batch.supported_paths([path]), path)
        record = "docs/legal-knowledge/review/results/x.json"
        self.assertTrue(batch.supported_paths([record]))
        acquisition = "docs/legal-acquisition-2026-12-16.json"
        self.assertTrue(batch.supported_paths([acquisition, "docs/texts-to-download.md"]))
        self.assertTrue(batch.supported_paths([record, "docs/legal-knowledge/review/lr7-c-acceptance-2026-12-16-0630z.json"]))
        self.assertFalse(batch.supported_paths([acquisition, "frontend/src/a.ts"]))
        self.assertFalse(batch.supported_paths(["scripts/legalfactory/quality.py", record]))
        self.assertFalse(batch.supported_paths(["frontend/src/a.ts", record]))
        self.assertTrue(batch.supported_paths([".github/scripts/legal-acquisition-backlog.py",
                                               "scripts/legalfactory/source_dependencies.py",
                                               ".github/scripts/test-legal-acquisition-backlog.py"]))
        for path in (".github/workflows/legal-source-acquisition.yml",
                     ".github/scripts/acquire-legal-sources.py",
                     ".github/scripts/import-reviewed-legal-sources.py",
                     "scripts/legalfactory/guard.py", "docs/legal-knowledge/review/quality-assessment.schema.json"):
            self.assertFalse(batch.supported_paths([path]), path)
        self.assertFalse(batch.supported_paths([".github/scripts/legal-acquisition-backlog.py", record]))
        self.assertFalse(batch.supported_paths([".github/scripts/legal-acquisition-backlog.py", "backend/src/a.ts"]))

    def test_application_groups_exclude_ci_dependencies_and_deployment(self):
        allowed = ["frontend/src/app/a.ts", "backend/test/worker/a.test.ts", "tests/e2e/a.spec.ts",
                   "contracts/openapi.yaml", "database/migrations/0120_a.sql", "database/seed/demo-company.sql",
                   "docs/demo-guide.md", "docs/demo-guide/worker.md", "scripts/demo-data.ts", "STATUS.md"]
        self.assertTrue(batch.supported_paths(allowed))
        for path in ("package-lock.json", "backend/package.json", "backend/wrangler.jsonc", "scripts/check-docs.ts",
                     "infrastructure/wrangler.example.jsonc", ".github/workflows/ci.yml", "scripts/e2e-server.ts",
                     "frontend/proxy.conf.json", "database/migrations/../x.sql", "tests/e2e/a.sh"):
            self.assertFalse(batch.supported_paths([path]), path)
            self.assertFalse(batch.supported_paths(["frontend/src/app/a.ts", path]), path)
        for path in ("docs/regulations.md", "docs/legal-knowledge/README.md",
                     "docs/legal-knowledge/review/results/x.json"):
            self.assertFalse(batch.application_merge_path(path), path)

    def test_application_groups_are_small_and_ignore_runner_pressure(self):
        def profile(number):
            return batch.workload_profile(dict(source(number, format(number, "040x")), additions=3000, deletions=500),
                                          [{"path": f"backend/src/m{number}/f{i}.ts"} for i in range(45)])
        profiles = [profile(i) for i in range(1, 6)]
        self.assertTrue(batch.workload_admits(profiles[:3], profiles[3], 50, 10000))
        self.assertFalse(batch.workload_admits(profiles[:4], profiles[4], 100, 10000))

    def test_manifest_binds_order_base_and_heads(self):
        data = batch.manifest(BASE, [[1, A], [2, B]])
        pr = {"body": batch.body(data), "head": {"ref": batch.branch(data)}}
        self.assertEqual(batch.parse(pr), data)
        self.assertNotEqual(batch.branch(data), batch.branch(batch.manifest(BASE, [[2, B], [1, A]])))
        with self.assertRaises(batch.Ineligible):
            batch.parse(dict(pr, body=batch.body(batch.manifest(OLD, [[1, A], [2, B]]))))
        for members in ([[1, A]], [[1, A], [1, B]], [[1, A], [2, A]], [[1, BASE], [2, B]]):
            with self.assertRaises(batch.Ineligible):
                batch.manifest(BASE, members)

    def test_shared_backlog_line_merge_is_exact_and_conflict_closed(self):
        original = "heading\nfirst\nsecond\nthird\n"
        one = "heading\nFIRST\nsecond\nthird\n"
        two = "heading\nfirst\nsecond\nTHIRD\n"
        self.assertEqual(batch.merge_text(original, [one, two]), "heading\nFIRST\nsecond\nTHIRD\n")
        self.assertEqual(batch.merge_text(original, [two, one]), "heading\nFIRST\nsecond\nTHIRD\n")
        self.assertEqual(batch.merge_text(original, [one, one]), one)
        with self.assertRaises(batch.Ineligible):
            batch.merge_text(original, [one, "heading\nOTHER\nsecond\nthird\n"])
        with self.assertRaises(batch.Ineligible):
            batch.merge_text(original, [original + "a\n", original + "b\n"])

    def test_shared_path_coalescing_is_narrow(self):
        q = SimpleNamespace(notice=Mock())
        changes = [{"path": "docs/texts-to-download.md", "mode": "100644", "type": "blob", "sha": sha}
                   for sha in (A, B)]
        with patch.object(batch, "tree_of", return_value=BASE), \
                patch.object(batch, "entry", return_value=("100644", "blob", OLD)), \
                patch.object(batch, "blob_text", side_effect=["a\nb\nc\n", "A\nb\nc\n", "a\nb\nC\n"]):
            self.assertEqual(batch.coalesce_changes(q, BASE, changes, {}), [
                {"path": "docs/texts-to-download.md", "mode": "100644", "type": "blob", "content": "A\nb\nC\n"}])
        with self.assertRaises(batch.Ineligible):
            batch.coalesce_changes(q, BASE, [dict(c, path="docs/legal-sources.md") for c in changes], {})

    @patch.object(batch, "member_changes")
    def test_structural_rejections_are_cached_only_for_exact_head_and_base(self, changes):
        prs = [source(1, A), source(2, B)]
        q = SimpleNamespace(labels=lambda p: set(), candidates=lambda p: p,
                            in_flight_first=lambda p: p, notice=Mock(), pages=lambda path: [])
        q.api = Mock(side_effect=lambda method, path: next(p for p in prs
                     if p["number"] == int(path.split("/")[-1])))
        def member(q, pr, owner, base, cache, **kw):
            if pr["number"] == 1:
                raise batch.Ineligible("source contains unsupported code, unknown paths or duplicate paths")
            return [{"path": "docs/ok.md"}]
        changes.side_effect = member
        self.assertIsNone(batch.choose(q, prs, "owner", BASE, 4))
        changes.reset_mock()
        q.api.reset_mock()
        self.assertIsNone(batch.choose(q, prs, "owner", BASE, 4))
        changes.assert_not_called()
        q.api.assert_not_called()
        self.assertIsNone(batch.choose(q, prs, "owner", OLD, 4))
        self.assertGreater(changes.call_count, 0)
        prs[0]["head"]["sha"] = "e" * 40
        changes.reset_mock()
        self.assertIsNone(batch.choose(q, prs, "owner", BASE, 4))
        self.assertGreater(changes.call_count, 0)
        batch.remember_structural(q, BASE, prs[1], batch.Ineligible("source CI is not green"))
        self.assertNotIn((BASE, B), batch.structural_rejections(q))

    def test_negative_scan_hint_is_bounded_and_invalidated_by_live_identity(self):
        prs = [source(1, A), source(2, B)]
        q = SimpleNamespace(BATCH_NEGATIVE_SCAN_ENABLED=True, labels=lambda p: set(p.get("labels", [])),
                            candidates=lambda p: p, notice=Mock())
        with patch.object(batch, "scan_uncached", return_value=([], [])) as scan, \
                patch.object(batch.time, "monotonic", return_value=100):
            for _ in range(3):
                self.assertEqual(batch.scan(q, prs, "owner", BASE, 6), ([], []))
            self.assertEqual(scan.call_count, 1)
            batch.scan(q, prs, "owner", BASE, 6)
            self.assertEqual(scan.call_count, 2)
            prs[0]["labels"] = ["queue:priority"]
            batch.scan(q, prs, "owner", BASE, 6)
            self.assertEqual(scan.call_count, 3)
            batch.scan(q, prs, "owner", OLD, 6)
            self.assertEqual(scan.call_count, 4)
            batch.scan(q, prs, "owner", OLD, 6, preparing=True)
            self.assertEqual(scan.call_count, 5)
            batch.scan(q, prs, "owner", OLD, 6, required_first=(1, A))
            self.assertEqual(scan.call_count, 6)
            prs[0]["head"]["sha"] = "e" * 40
            batch.scan(q, prs, "owner", BASE, 6)
            self.assertEqual(scan.call_count, 7)

    def test_negative_scan_hint_expires_and_never_caches_positive_admission(self):
        prs = [source(1, A), source(2, B)]
        q = SimpleNamespace(BATCH_NEGATIVE_SCAN_ENABLED=True, labels=lambda p: set(),
                            candidates=lambda p: p, notice=Mock())
        with patch.object(batch, "scan_uncached", side_effect=[([], []), (prs, []), (prs, [])]) as scan, \
                patch.object(batch.time, "monotonic", return_value=100) as clock:
            self.assertEqual(batch.scan(q, prs, "owner", BASE, 6), ([], []))
            clock.return_value = 131
            self.assertEqual(batch.scan(q, prs, "owner", BASE, 6), (prs, []))
            self.assertEqual(batch.scan(q, prs, "owner", BASE, 6), (prs, []))
            self.assertEqual(scan.call_count, 3)

    def test_cross_member_proposition_references_fail_closed(self):
        first = "lk-11111111-1111-4111-8111-111111111111"
        second = "lk-22222222-2222-4222-8222-222222222222"
        a = {"path": "docs/legal-knowledge/propositions/" + first + ".json", "sha": A}
        b = {"path": "docs/legal-knowledge/review/results/second.json", "sha": B}
        with patch.object(batch, "exact_blobs", return_value={
                A: json.dumps({"id": first}).encode(),
                B: json.dumps({"propositionId": second, "dependencyDigests": {first: "digest"}}).encode()}):
            with self.assertRaisesRegex(batch.Ineligible, "cross-member legal proposition dependency"):
                batch.member_dependency_check(SimpleNamespace(), [[a], [b]], {})
            # A correction and its own review stay in the same source member.
            batch.member_dependency_check(SimpleNamespace(), [[a, b], [{"path": "docs/notes.md"}]], {})
        with patch.object(batch, "exact_blobs", return_value={
                A: json.dumps({"id": first}).encode(),
                B: json.dumps({"propositionId": second}).encode()}):
            batch.member_dependency_check(SimpleNamespace(), [[a], [b]], {})

    def test_temporal_and_review_dependencies_block_preparation(self):
        assessment = "qa-" + "a" * 64
        result = "docs/legal-knowledge/review/results/lp-example-INITIAL_REVIEW-session.json"
        attestation = "docs/legal-knowledge/review/temporal-attestations/ta-" + "b" * 64 + ".json"
        first = {"path": "docs/legal-knowledge/review/assessments/" + assessment + ".json", "sha": A}
        second = {"path": attestation, "sha": B}
        third = {"path": result, "sha": OLD}
        blobs = {A: json.dumps({"resultReference": result}).encode(),
                 B: json.dumps({"assessmentId": assessment, "verificationResultReference": result}).encode(),
                 OLD: b"{}"}
        self.assertTrue(batch.supported_paths([attestation]))
        for members in ([[first], [second]], [[first], [third]], [[second], [third]]):
            with patch.object(batch, "exact_blobs", return_value=blobs):
                with self.assertRaisesRegex(batch.Ineligible, "cross-member legal proposition dependency"):
                    batch.member_dependency_check(SimpleNamespace(), members, {})
        prs = [source(1, A), source(2, B)]
        q = SimpleNamespace(labels=lambda p: set(), candidates=lambda p: p,
                            in_flight_first=lambda p: p, notice=Mock(), pages=lambda path: [])
        q.api = lambda method, path: prs[int(path.split("/")[-1]) - 1]
        with patch.object(batch, "member_changes", side_effect=[[first], [second]]), \
                patch.object(batch, "exact_blobs", return_value=blobs), \
                patch.object(batch, "group_ci") as ci, patch.object(batch, "prepare_syncs") as sync:
            self.assertEqual(batch.prepare(q, prs, "owner", BASE, 4), "fallback")
            ci.assert_not_called()
            sync.assert_not_called()

    def test_history_reconciliations_batch_unless_they_share_a_target(self):
        first = "lk-11111111-1111-4111-8111-111111111111"
        second = "lk-22222222-2222-4222-8222-222222222222"
        directory = "docs/legal-knowledge/review/history-reconciliations/"
        ids = ["hr-" + c * 64 for c in "ab"]
        a, b = ({"path": directory + i + ".json", "sha": sha} for i, sha in zip(ids, (A, B)))
        review = {"path": "docs/legal-knowledge/review/results/new-review.json", "sha": OLD}
        self.assertTrue(batch.supported_paths([a["path"], b["path"], review["path"]]))
        self.assertFalse(batch.supported_paths([a["path"], "scripts/legalfactory/quality.py"]))

        def check(members, blobs):
            encoded = {sha: json.dumps(value).encode() for sha, value in blobs.items()}
            with patch.object(batch, "exact_blobs", return_value=encoded):
                batch.member_dependency_check(SimpleNamespace(), members, {})

        def target(pid):
            return {"target": {"propositionId": pid}}

        check([[a], [b]], {A: target(first), B: target(second)})
        # An unlisted new review of the target invalidates the pinned history, in either order.
        about_first = {"items": [{"propositionId": first}]}
        for members, blobs in (
            ([[a], [b]], {A: target(first), B: target(first)}),
            ([[a], [review]], {A: target(first), OLD: about_first}),
            ([[review], [a]], {A: target(first), OLD: about_first}),
            ([[a], [b]], {A: target(first), B: dict(target(second), supersedes=ids[0])}),
        ):
            with self.assertRaisesRegex(batch.Ineligible, "cross-member legal proposition dependency"):
                check(members, blobs)
        check([[a], [review]], {A: target(first), OLD: {"items": [{"propositionId": second}]}})
        check([[a, review], [b]], {A: target(first), OLD: about_first, B: target(second)})
        # An evidence repair pins its assessment and proposition in the same way.
        repair = {"path": "docs/legal-knowledge/review/evidence-repairs/er-" + "c" * 64 + ".json", "sha": B}
        repaired = {"receipt": {"proposal": {"propositionId": first}}}
        self.assertTrue(batch.supported_paths([repair["path"], a["path"]]))
        check([[repair], [review]], {B: repaired, OLD: {"items": [{"propositionId": second}]}})
        for members, blobs in (([[repair], [review]], {B: repaired, OLD: about_first}),
                               ([[a], [repair]], {A: target(first), B: repaired})):
            with self.assertRaisesRegex(batch.Ineligible, "cross-member legal proposition dependency"):
                check(members, blobs)
        with self.assertRaisesRegex(batch.Ineligible, "invalid legal record in batch"):
            check([[a], [repair]], {A: target(second), B: {"receipt": []}})
        for broken in ({}, {"target": None}, {"target": {"propositionId": "lk-x"}}):
            with self.assertRaisesRegex(batch.Ineligible, "invalid legal record in batch"):
                check([[a], [b]], {A: broken, B: target(second)})

    def test_navigation_regenerated_from_exact_combined_propositions(self):
        first = "lk-11111111-1111-4111-8111-111111111111"
        second = "lk-22222222-2222-4222-8222-222222222222"
        paths = ["docs/legal-knowledge/propositions/" + pid + ".json" for pid in (first, second)]
        nav = "docs/legal-knowledge/propositions/README.md"
        changes = [{"path": path, "mode": "100644", "type": "blob", "sha": sha}
                   for path, sha in zip(paths + [nav, nav], (A, B, A, B))]
        renderer = SimpleNamespace(build=Mock(return_value={nav: b"combined navigation\n"}))
        original = {"lk-33333333-3333-4333-8333-333333333333": {"title": "Original"}}
        with patch.object(batch, "base_navigation_inputs", return_value=(renderer, original, b"register")), \
                patch.object(batch, "exact_blobs", return_value={
                    A: json.dumps({"id": first, "title": "First"}).encode(),
                    B: json.dumps({"id": second, "title": "Second"}).encode()}), \
                patch.object(batch, "tree_of", return_value=BASE), \
                patch.object(batch, "entry", return_value=None):
            preview = batch.coalesce_changes(SimpleNamespace(), BASE, changes, {}, preview=True)
            self.assertEqual(preview, changes[:2])
            renderer.build.assert_not_called()
            combined = batch.coalesce_changes(SimpleNamespace(), BASE, changes, {})
            self.assertEqual(combined[:2], changes[:2])
            self.assertEqual(combined[2]["content"], "combined navigation\n")
            self.assertEqual(set(renderer.build.call_args.args[1]), set(original) | {first, second})
            self.assertEqual(len(original), 1)
        with self.assertRaisesRegex(batch.Ineligible, "navigation register change"):
            batch.coalesce_changes(SimpleNamespace(), BASE, changes + [{"path": batch.REGISTER}], {})

    def test_diagnostics_distinguish_admission_reasons(self):
        self.assertEqual(batch.admission_reason(batch.Ineligible("source CI is not green")), "SOURCE_CI_NOT_GREEN")
        self.assertEqual(batch.admission_reason(batch.Ineligible("source PR paths overlap")), "PATH_OVERLAP")
        self.assertEqual(batch.admission_reason(batch.Ineligible("unexpected detail")), "OTHER_INELIGIBLE")
        q = SimpleNamespace(notice=Mock())
        batch.batch_diagnostic(q, "rejected", pr=42, reason="PATH_OVERLAP")
        self.assertIn('"reason": "PATH_OVERLAP"', q.notice.call_args.args[0])

    def test_path_collisions(self):
        self.assertTrue(batch.paths_overlap("docs/a.md", "docs/a.md"))
        self.assertTrue(batch.paths_overlap("docs/a.md", "docs/a.md/sub.md"))
        self.assertFalse(batch.paths_overlap("docs/a.md", "docs/ab.md"))

    def fixture(self, path="docs/a.md", status="modified", behind=1, ref="research/a"):
        q = SimpleNamespace(notice=Mock(), ci_state=Mock(return_value="success"), ci_runs=Mock(return_value=[]),
                            unresolved_threads=Mock(return_value=0), queue_merge_allowed=Mock(return_value=True),
                            pages=Mock(return_value=[]), publication_id=lambda r: r.startswith("legal-factory/"))
        q.ci_approval_state = lambda pr, base, runs, workflow="ci.yml": (
            q.ci_state(runs, pr["head"]["sha"], pr["head"]["ref"]), runs, [])
        q.api = Mock(return_value={"ahead_by": 1, "behind_by": behind,
                                  "merge_base_commit": {"sha": OLD},
                                  "files": [{"filename": path, "status": status, "sha": B}]})
        return q, source(ref=ref)

    @patch.object(batch, "eligible", return_value=True)
    @patch.object(batch, "tree_of", side_effect=lambda q, sha, cache: sha)
    def test_only_disjoint_unchanged_regular_files(self, tree, eligible):
        q, pr = self.fixture()
        regular = ("100644", "blob", A)
        with patch.object(batch, "entry", side_effect=[regular, regular, ("100644", "blob", B)]):
            self.assertEqual(batch.member_changes(q, pr, "owner", BASE, {}), [
                {"path": "docs/a.md", "mode": "100644", "type": "blob", "sha": B}])
        for entries in ([regular, ("100644", "blob", OLD), ("100644", "blob", B)],
                        [regular, regular, ("120000", "blob", B)],
                        [regular, regular, ("100644", "blob", OLD)]):
            with patch.object(batch, "entry", side_effect=entries), self.assertRaises(batch.Ineligible):
                batch.member_changes(q, pr, "owner", BASE, {})
        for path, status, ref in ((".github/workflows/ci.yml", "modified", "research/a"),
                                  ("docs/a.md", "removed", "research/a"),
                                  ("docs/a.md", "modified", "legal-factory/publish/fr-1")):
            q, pr = self.fixture(path=path, status=status, ref=ref)
            with self.assertRaises(batch.Ineligible):
                batch.member_changes(q, pr, "owner", BASE, {})

    @patch.object(batch, "eligible", return_value=True)
    def test_red_source_ci_or_review_never_admitted(self, eligible):
        q, pr = self.fixture()
        q.ci_state.return_value = "failed"
        with self.assertRaises(batch.Ineligible):
            batch.member_changes(q, pr, "owner", BASE, {})
        q.ci_state.return_value = "success"
        q.unresolved_threads.return_value = 1
        with self.assertRaises(batch.Ineligible):
            batch.member_changes(q, pr, "owner", BASE, {})

    @patch.object(batch, "eligible", return_value=True)
    def test_unsupported_paths_short_circuit_ci_and_review_reads(self, eligible):
        for preparing in (False, True):
            q, pr = self.fixture(path="scripts/legalfactory/remote.py")
            with self.assertRaisesRegex(batch.Ineligible, "unsupported code"):
                batch.member_changes(q, pr, "owner", BASE, {}, preparing=preparing)
            q.ci_runs.assert_not_called()
            q.unresolved_threads.assert_not_called()
            q.queue_merge_allowed.assert_not_called()
            q.pages.assert_not_called()
        # The contract is classified as legal tooling for CI, not as batch-safe content.
        self.assertFalse(batch.supported_paths(["docs/legal-knowledge/review/temporal-attestation.schema.json"]))

    @patch.object(batch, "eligible", return_value=True)
    def test_remote_runner_requires_same_source_regression_fixture(self, eligible):
        for preparing in (False, True):
            q, pr = self.fixture(path=batch.REMOTE_RUNNER_BATCH_CODE)
            with self.assertRaisesRegex(batch.Ineligible, "same-source regression fixture"):
                batch.member_changes(q, pr, "owner", BASE, {}, preparing=preparing)
            q.ci_runs.assert_not_called()
            q.unresolved_threads.assert_not_called()

    @patch.object(batch, "eligible", return_value=True)
    def test_immutable_unsupported_changes_skip_mutable_gate_reads(self, eligible):
        for fields in ({"status": "removed"}, {"status": "renamed", "previous_filename": "docs/old.md"},
                       {"status": "modified", "old_mode": "100644", "mode": "100755"},
                       {"status": "modified", "old_mode": "120000", "mode": "100644"},
                       {"status": "added", "old_mode": "000000", "old_sha": A, "mode": "100644"}):
            for preparing in (False, True):
                with self.subTest(fields=fields, preparing=preparing):
                    q, pr = self.fixture()
                    q.api.return_value["files"][0].update(fields)
                    with self.assertRaisesRegex(batch.Ineligible, "rename, removal or unusual change"):
                        batch.member_changes(q, pr, "owner", BASE, {}, preparing=preparing)
                    q.ci_runs.assert_not_called()
                    q.unresolved_threads.assert_not_called()
                    q.pages.assert_not_called()

    def test_commit_must_preserve_exact_tree_and_all_parents(self):
        data = batch.manifest(BASE, [[1, A], [2, B]])
        q = SimpleNamespace(api=Mock(return_value={"parents": [{"sha": s} for s in (BASE, A, B)],
                                                   "tree": {"sha": OLD}}))
        self.assertTrue(batch.commit_matches(q, A, data, OLD))
        self.assertFalse(batch.commit_matches(q, A, data, B))
        q.api.return_value["parents"].reverse()
        self.assertFalse(batch.commit_matches(q, A, data, OLD))

    def test_missing_group_ci_dispatch_is_bounded(self):
        q = SimpleNamespace(api=Mock(return_value={"workflow_runs": []}),
                            ci_approval_state=Mock(return_value=("missing", [], [])), sleep=Mock(), notice=Mock())
        with self.assertRaises(batch._recovery.InfrastructureFailure):
            batch.group_ci(q, source(), "ci.yml")
        writes = [call for call in q.api.call_args_list if call.args[0] == "POST"]
        self.assertEqual(len(writes), 1)
        self.assertEqual(q.sleep.call_count, 6)

    def test_optional_source_dispatch_is_nonblocking_and_exact_head_deduplicated(self):
        clock = datetime.datetime(2026, 12, 17, 12, tzinfo=datetime.timezone.utc)
        q = SimpleNamespace(api=Mock(return_value={"workflow_runs": []}),
                            ci_approval_state=Mock(return_value=("missing", [], [])),
                            sleep=Mock(), notice=Mock(), now=lambda: clock)
        for pr in (source(1, A), source(2, B, "research/b"), source(1, A)):
            self.assertEqual(batch.group_ci(q, pr, "ci.yml", nonblocking=True), "busy")
        self.assertEqual(sum(call.args[0] == "POST" for call in q.api.call_args_list), 2)
        q.sleep.assert_not_called()
        clock += datetime.timedelta(seconds=batch.SOURCE_DISPATCH_VISIBILITY_SECONDS)
        with self.assertRaisesRegex(batch._recovery.InfrastructureFailure, "DISPATCH_NOT_VISIBLE"):
            batch.group_ci(q, source(1, A), "ci.yml", nonblocking=True)
        self.assertEqual(sum(call.args[0] == "POST" for call in q.api.call_args_list), 2)
        q.sleep.assert_not_called()

    def test_new_integration_waits_for_original_run_without_dispatch_or_abandonment(self):
        clock = datetime.datetime(2026, 12, 17, 12, tzinfo=datetime.timezone.utc)
        pr = dict(source(ref=batch.PREFIX + "group"), created_at=clock.isoformat())
        q = SimpleNamespace(api=Mock(return_value={"workflow_runs": []}),
                            ci_approval_state=Mock(return_value=("missing", [], [])),
                            approve_held_ci=Mock(return_value=True), notice=Mock(), now=lambda: clock)
        self.assertEqual(batch.combined_validation(q, pr, True), "busy")
        self.assertEqual(q.ci_approval_state.call_count, 2)
        q.ci_approval_state.return_value = ("hidden", [], [123])
        clock += datetime.timedelta(seconds=5)
        self.assertEqual(batch.combined_validation(q, pr, True), "busy")
        self.assertFalse(any(c.args[0] == "POST" for c in q.api.call_args_list))
        q.approve_held_ci.assert_not_called()
        q.ci_approval_state.return_value = ("held", [{"id": 123}], [])
        self.assertEqual(batch.group_ci(q, pr, "ci.yml"), "busy")
        q.approve_held_ci.assert_called_once()
        clock += datetime.timedelta(seconds=batch.ORIGINAL_RUN_VISIBILITY_SECONDS)
        q.ci_approval_state.return_value = ("hidden", [], [123])
        with self.assertRaisesRegex(batch._recovery.InfrastructureFailure, "ORIGINAL_PR_RUN_NOT_LISTED"):
            batch.group_ci(q, pr, "ci.yml")
        self.assertFalse(any(c.args[0] == "POST" for c in q.api.call_args_list))

    def test_hidden_source_visibility_is_nonblocking_and_bounded_by_exact_head(self):
        clock = datetime.datetime(2026, 12, 17, 12, tzinfo=datetime.timezone.utc)
        q = SimpleNamespace(api=Mock(return_value={"workflow_runs": []}),
                            ci_approval_state=Mock(return_value=("hidden", [], [123])),
                            notice=Mock(), now=lambda: clock)
        self.assertEqual(batch.group_ci(q, source(), "ci.yml", nonblocking=True), "busy")
        clock += datetime.timedelta(seconds=batch.ORIGINAL_RUN_VISIBILITY_SECONDS)
        with self.assertRaisesRegex(batch._recovery.InfrastructureFailure, "ORIGINAL_PR_RUN_NOT_LISTED"):
            batch.group_ci(q, source(), "ci.yml", nonblocking=True)
        self.assertEqual(batch.group_ci(q, source(head=B), "ci.yml", nonblocking=True), "busy")
        self.assertFalse(any(c.args[0] == "POST" for c in q.api.call_args_list))

    def test_abandonment_records_exact_infrastructure_reason(self):
        q = SimpleNamespace(notice=Mock(), api=Mock())
        error = batch._recovery.InfrastructureFailure("APPROVE_CI", "ORIGINAL_PR_RUN_NOT_LISTED")
        self.assertEqual(batch.close(q, {"number": 99}, str(error), infrastructure=error), "fallback")
        record = json.loads(q.notice.call_args.args[0].split("Queue batch diagnostic v1: ")[1])
        self.assertEqual(record["reason"], "ORIGINAL_PR_RUN_NOT_LISTED")
        self.assertEqual(record["stage"], "APPROVE_CI")
        self.assertEqual(record["event"], "abandoned")
        requested = json.loads(q.notice.call_args_list[-2].args[0].split("Queue batch diagnostic v1: ")[1])
        self.assertEqual(requested["event"], "abandon_requested")
        self.assertEqual(requested["reason"], record["reason"])
        q.api.assert_called_once_with("PATCH", "/pulls/99", {"state": "closed"})

    def test_batch_runner_wait_reservation_is_bounded_without_shortening_active_ci(self):
        now = datetime.datetime(2026, 12, 17, 12, tzinfo=datetime.timezone.utc)
        run = {"id": 123, "created_at": (now - datetime.timedelta(minutes=11)).isoformat(), "status": "queued"}
        q = SimpleNamespace(api=Mock(side_effect=lambda method, path: {"jobs": [], "total_count": 0}
                            if "/attempts/" in path else {"workflow_runs": [run]}), notice=Mock(),
                            ci_approval_state=Mock(return_value=("pending", [run], [])),
                            latest_run=Mock(return_value=run), now=lambda: now,
                            parse_time=datetime.datetime.fromisoformat, datetime=datetime,
                            CI_QUEUE_WAIT_MINUTES=10, CI_STUCK_MINUTES=120)
        for workflow in ("ci.yml", "legal-quality.yml"):
            for status in ("queued", "requested", "waiting", "pending"):
                with self.subTest(workflow=workflow, status=status):
                    run["status"] = status
                    with self.assertRaisesRegex(batch._recovery.InfrastructureFailure, "CI_RUNNER_WAIT_EXHAUSTED"):
                        batch.group_ci(q, source(), workflow)
            run["status"] = "in_progress"
            self.assertEqual(batch.group_ci(q, source(), workflow), "busy")
        run["status"] = "queued"
        run["created_at"] = (now - datetime.timedelta(minutes=10)).isoformat()
        self.assertEqual(batch.group_ci(q, source(), "ci.yml"), "busy")
        run["status"] = "in_progress"
        run["created_at"] = (now - datetime.timedelta(minutes=121)).isoformat()
        with self.assertRaisesRegex(batch._recovery.InfrastructureFailure, "CI_STUCK"):
            batch.group_ci(q, source(), "ci.yml")
        self.assertFalse(any(c.args[0] == "POST" for c in q.api.call_args_list))

    def test_created_group_outlasts_a_short_runner_shortage_but_a_source_does_not(self):
        # Group #1967 was closed 2.5 minutes after creation while no runner was free.
        now = datetime.datetime(2026, 12, 29, 20, 47, 23, tzinfo=datetime.timezone.utc)
        run = {"id": 123, "status": "queued"}
        q = SimpleNamespace(api=Mock(side_effect=lambda method, path: {"jobs": [], "total_count": 0}
                            if "/attempts/" in path else {"workflow_runs": [run]}), notice=Mock(),
                            ci_approval_state=Mock(return_value=("pending", [run], [])),
                            latest_run=Mock(return_value=run), now=lambda: now,
                            CI_QUEUE_WAIT_MINUTES=2, CI_STUCK_MINUTES=120)
        group = source(1967, A, batch.PREFIX + "example")
        for workflow in ("ci.yml", "legal-quality.yml"):
            with self.subTest(workflow=workflow):
                run["created_at"] = (now - datetime.timedelta(seconds=157)).isoformat()
                self.assertEqual(batch.group_ci(q, group, workflow), "busy")
                with self.assertRaisesRegex(batch._recovery.InfrastructureFailure, "CI_RUNNER_WAIT_EXHAUSTED"):
                    batch.group_ci(q, source(), workflow)
                run["created_at"] = (now - datetime.timedelta(minutes=10, seconds=1)).isoformat()
                with self.assertRaisesRegex(batch._recovery.InfrastructureFailure, "CI_RUNNER_WAIT_EXHAUSTED"):
                    batch.group_ci(q, group, workflow)
                # A longer configured wait still applies to groups.
                q.CI_QUEUE_WAIT_MINUTES = 20
                self.assertEqual(batch.group_ci(q, group, workflow), "busy")
                q.CI_QUEUE_WAIT_MINUTES = 2
        self.assertFalse(any(c.args[0] == "POST" for c in q.api.call_args_list))

    def test_group_973_queued_aggregate_keeps_reservation_after_job_completion(self):
        # Actual observed timeline: 165s old run, last legal-index job
        # completed one second before the old two-minute abandonment.
        now = datetime.datetime(2026, 12, 20, 10, 4, 45, tzinfo=datetime.timezone.utc)
        run = {"id": 50610840812, "run_attempt": 2, "head_sha": A,
               "created_at": "2026-12-20T10:02:00Z", "run_started_at": "2026-12-20T10:02:41Z",
               "status": "queued"}
        jobs = [{"status": "completed", "conclusion": "success",
                 "run_id": run["id"], "run_attempt": 2, "head_sha": A,
                 "started_at": "2026-12-20T10:03:42Z", "completed_at": "2026-12-20T10:04:44Z"},
                {"status": "queued", "created_at": "2026-12-20T10:04:44Z"}]
        q = SimpleNamespace(api=Mock(side_effect=lambda method, path: {"jobs": jobs, "total_count": len(jobs)}
                            if "/attempts/" in path else {"workflow_runs": [run]}), notice=Mock(),
                            ci_approval_state=Mock(return_value=("pending", [run], [])),
                            latest_run=Mock(return_value=run), now=lambda: now,
                            CI_QUEUE_WAIT_MINUTES=2, CI_STUCK_MINUTES=120)
        self.assertEqual(batch.group_ci(q, source(973, A, batch.PREFIX + "example"), "ci.yml"), "busy")
        evidence = json.loads(q.notice.call_args.args[0].split("Queue batch diagnostic v1: ")[1])
        self.assertEqual(evidence["reason"], "CI_RECENT_JOB_PROGRESS")
        self.assertEqual(evidence["idleSeconds"], 1)
        self.assertEqual(evidence["runAgeSeconds"], 165)
        self.assertEqual(evidence["runAttempt"], 2)
        self.assertTrue(all(call.args[0] == "GET" for call in q.api.call_args_list))

    def test_existing_commit_tree_verification_avoids_remote_write_but_requires_exact_match(self):
        data = batch.manifest(BASE, [[1, A], [2, B]])
        store = SimpleNamespace(combined_tree=Mock(return_value=OLD))
        changes = [{"path": "docs/a.md", "sha": A, "mode": "100644", "type": "blob"}]
        q = SimpleNamespace(api=Mock(return_value={"tree": {"sha": OLD},
                            "parents": [{"sha": sha} for sha in (BASE, A, B)]}))
        with patch.object(batch, "local_store", return_value=store):
            tree = batch.verified_tree(q, BASE, changes, existing_commit=True)
            self.assertEqual(tree, OLD)
            store.combined_tree.assert_called_once_with(BASE, changes)
            q.api.assert_not_called()
            self.assertTrue(batch.commit_matches(q, A, data, tree))
            q.api.return_value["tree"]["sha"] = B
            self.assertFalse(batch.commit_matches(q, A, data, tree))
            q.api.return_value["tree"]["sha"] = OLD
            q.api.return_value["parents"].reverse()
            self.assertFalse(batch.commit_matches(q, A, data, tree))
            self.assertTrue(all(c.args[0] == "GET" for c in q.api.call_args_list))

    def test_group_uses_shared_approval_recovery_and_never_dispatches_hidden_run(self):
        pr = source()
        q = SimpleNamespace(api=Mock(return_value={"workflow_runs": []}), notice=Mock(),
                            ci_approval_state=Mock(return_value=("hidden", [], [123])),
                            approve_held_ci=Mock(return_value=True))
        with self.assertRaises(batch._recovery.InfrastructureFailure):
            batch.group_ci(q, pr, "ci.yml")
        self.assertFalse(any(c.args[0] == "POST" for c in q.api.call_args_list))
        q.approve_held_ci.assert_not_called()
        recovered = [{"id": 456}]
        q.ci_approval_state.return_value = ("held", recovered, [])
        self.assertEqual(batch.group_ci(q, pr, "ci.yml"), "busy")
        q.approve_held_ci.assert_called_once_with(pr, recovered)
        q.ci_approval_state.assert_called_with(pr, BASE, [], "ci.yml")

    def test_confirmed_group_merge_schedules_only_its_source_closure_candidates(self):
        data = batch.manifest(BASE, [[1, A], [2, B]])
        members = [source(1, A, "legal-factory/fix/issue-12-3"), source(2, B)]
        pr = dict(source(99, OLD, batch.branch(data)), body=batch.body(data),
                  state="open", draft=False, mergeable=True, mergeable_state="clean",
                  user={"login": batch.BOT})
        events = []
        merged = [True]

        def api(method, path, *args, **kwargs):
            if method == "PUT":
                events.append("merge")
                return {"merged": merged[0]}
            self.assertEqual(method, "GET")
            return {"/pulls/99": pr, "/pulls/1": members[0], "/pulls/2": members[1]}[path]

        def post_merge(sources, enabled):
            events.append("closure")
            self.assertEqual(sources, members)
            self.assertTrue(enabled)

        q = SimpleNamespace(api=api, main_sha=lambda: BASE, unresolved_threads=lambda n: False,
                            owner_merge_allowed=lambda *a: True, queue_merge_allowed=lambda *a: True,
                            pages=lambda path: [], same_repo=lambda p: True, notice=Mock(),
                            ci_runs=lambda sha: [], ci_approval_state=lambda *a: ("success", [], []),
                            latest_run=lambda *a: {}, required_check_ready=lambda *a: True,
                            durable_refusal_exists=lambda *a: False,
                            post_merge_issue_closures=Mock(side_effect=post_merge))
        with patch.object(batch, "poll_member_current", return_value=True), \
                patch.object(batch, "group_needs_lr7", return_value=True), \
                patch.object(batch, "combined_validation", return_value="success"), \
                patch.object(batch, "combined_changes", return_value=(BASE, [])), \
                patch.object(batch, "verified_tree", return_value=OLD), \
                patch.object(batch, "commit_matches", return_value=True), \
                patch.object(batch, "eligible", return_value=True), \
                patch.object(batch, "batch_diagnostic"), \
                patch.object(batch, "close", return_value="fallback"):
            self.assertEqual(batch.reconcile_group(q, pr, "owner", "app"), "merged")
            self.assertEqual(events, ["merge", "closure"])
            q.post_merge_issue_closures.assert_called_once_with(members, True)
            q.post_merge_issue_closures.reset_mock()
            merged[0] = False
            self.assertEqual(batch.reconcile_group(q, pr, "owner", "app"), "fallback")
            q.post_merge_issue_closures.assert_not_called()

    def test_stale_group_is_closed_without_touching_source_prs(self):
        data = batch.manifest(BASE, [[1, A], [2, B]])
        pr = {"number": 99, "body": batch.body(data), "head": {"ref": batch.branch(data)},
              "state": "open", "draft": False, "base": {"ref": "main"}}
        q = SimpleNamespace(main_sha=Mock(return_value=OLD), notice=Mock(), api=Mock())
        self.assertEqual(batch.reconcile_group(q, pr, "owner", "app"), "fallback")
        q.api.assert_called_once_with("PATCH", "/pulls/99", {"state": "closed"})


    @patch.object(batch, "eligible", return_value=True)
    @patch.object(batch, "tree_of", side_effect=lambda q, sha, cache: sha)
    def test_preflight_allows_stale_factory_but_final_admission_does_not(self, tree, eligible):
        q, pr = self.fixture(ref="legal-factory/publish/fr-1")
        q.ci_state.return_value = "missing"
        regular = ("100644", "blob", A)
        with patch.object(batch, "entry", side_effect=[regular, regular, ("100644", "blob", B)]):
            self.assertEqual(len(batch.member_changes(q, pr, "owner", BASE, {}, preparing=True)), 1)
        with self.assertRaises(batch.Ineligible):
            batch.member_changes(q, pr, "owner", BASE, {})
        q.ci_state.return_value = "success"
        with self.assertRaises(batch.Ineligible):
            batch.member_changes(q, pr, "owner", BASE, {})

    def test_multiple_syncs_share_one_dispatch_and_are_durable(self):
        stored = {}
        runs = []
        clock = datetime.datetime(2026, 12, 15, 12, tzinfo=datetime.timezone.utc)
        q = SimpleNamespace(
            FACTORY_BRANCH="requests", FACTORY_RESPONSES="responses", FACTORY_WORKFLOW="factory.yml",
            FACTORY_WAKE_FILTER="branch=main&event=workflow_dispatch",
            factory_busy=Mock(return_value=False),
            base64=base64, now=lambda: clock, parse_time=datetime.datetime.fromisoformat,
            main_sha=lambda: BASE, notice=Mock(), publication_id=lambda ref: ref.split("/")[-1],
            sync_request_id=lambda publication, head, base: publication.replace("batch:", "batch-") + head[:4],
            sync_request=lambda publication, rid, base, created: {
                "requestId": rid, "baseCommit": base, "createdAt": created,
                "parameters": {"publicationRequestId": publication}},
            factory_outcome=lambda response: ("queue:waiting" if response["status"] == "OK" else "queue:blocked", ""),
            read_file=lambda path, ref: stored.get((path, ref)))
        def api(method, path, body=None):
            if method == "PUT":
                stored[(path.removeprefix("/contents/"), q.FACTORY_BRANCH)] = base64.b64decode(body["content"])
            if method == "GET" and path == f"/git/ref/heads/{q.FACTORY_BRANCH}":
                return {"object": {"sha": BASE}}
            if method == "GET":
                self.assertEqual(path, f"/actions/workflows/{q.FACTORY_WORKFLOW}/runs?"
                                       f"{q.FACTORY_WAKE_FILTER}&per_page=1")
                return {"workflow_runs": [r for r in runs
                                          if r.get("event") == "workflow_dispatch"
                                          and r.get("head_branch") == "main"][:1]}
            return {}
        q.api = Mock(side_effect=api)
        prs = [source(1, A, "legal-factory/publish/fr-a"), source(2, B, "legal-factory/publish/fr-b")]
        self.assertEqual(batch.prepare_syncs(q, prs, BASE), "busy")
        writes = [c for c in q.api.call_args_list if c.args[0] == "PUT"]
        self.assertEqual(len(writes), 2)
        for call, pr in zip(writes, prs):
            request = json.loads(base64.b64decode(call.args[2]["content"]))
            self.assertEqual(request["parameters"]["expectedHead"], pr["head"]["sha"])
            self.assertEqual(request["parameters"]["expectedBase"], BASE)
        dispatches = [c for c in q.api.call_args_list
                      if c.args[0] == "POST" and c.args[1].endswith("/dispatches")]
        self.assertEqual(len(dispatches), 1)
        self.assertEqual(dispatches[0].args[2], {"ref": "main", "inputs": {"mode": "publication"}})
        q.api.reset_mock()
        self.assertEqual(batch.prepare_syncs(q, prs, BASE), "busy")
        q.api.assert_not_called()

        # An interrupted worker can leave all files present but no Factory run.
        # A fresh worker must recover the wake-up, not rewrite the requests.
        clock += datetime.timedelta(seconds=batch.SYNC_WAKE_GRACE_SECONDS)
        del q._batch_sync_wake_attempt
        runs.append({"status": "in_progress", "created_at": clock.isoformat(),
                     "event": "workflow_dispatch", "head_branch": "main"})
        self.assertEqual(batch.prepare_syncs(q, prs, BASE), "busy")
        self.assertFalse(any(c.args[0] == "POST" for c in q.api.call_args_list))
        runs[0]["status"] = "completed"
        self.assertEqual(batch.prepare_syncs(q, prs, BASE), "busy")
        self.assertFalse(any(c.args[0] == "POST" for c in q.api.call_args_list))
        runs.clear()
        q.factory_busy.return_value = True
        self.assertEqual(batch.prepare_syncs(q, prs, BASE), "busy")
        self.assertFalse(any(c.args[0] == "POST" for c in q.api.call_args_list))
        q.factory_busy.return_value = False
        runs.append({"status": "in_progress", "created_at": clock.isoformat(),
                     "event": "push", "head_branch": "legal-factory/requests/agent"})
        q.api.reset_mock()
        self.assertEqual(batch.prepare_syncs(q, prs, BASE), "busy")
        self.assertEqual([c.args[0] for c in q.api.call_args_list], ["GET", "POST"])
        self.assertEqual(q.api.call_args_list[-1].args[2], {"ref": "main", "inputs": {"mode": "publication"}})
        q.api.reset_mock()
        self.assertEqual(batch.prepare_syncs(q, prs, BASE), "busy")
        q.api.assert_not_called()
        first_id = q.sync_request_id("batch:" + q.publication_id(prs[0]["head"]["ref"]), A, BASE)
        stored[(f"responses/{first_id}.json", q.FACTORY_RESPONSES)] = b'{"status":"STALE"}'
        # One refused publication leaves the cohort. The other one waits only while a group of two remains.
        self.assertEqual(batch.prepare_syncs(q, prs, BASE), "fallback")
        refused = []
        self.assertEqual(batch.prepare_syncs(q, prs, BASE, 1, refused), "busy")
        self.assertEqual(refused, [prs[0]])
        self.assertEqual(batch.prepare_syncs(q, prs[:1], BASE, 2), "ready")
        self.assertEqual(batch.prepare_syncs(q, prs[:1], BASE, 1), "fallback")
        # A completed sync that the PR does not show yet is waited for, never treated as a refusal or readiness.
        second_id = q.sync_request_id("batch:" + q.publication_id(prs[1]["head"]["ref"]), B, BASE)
        stored[(f"responses/{second_id}.json", q.FACTORY_RESPONSES)] = b'{"status":"OK"}'
        self.assertEqual(batch.prepare_syncs(q, prs[1:], BASE, 1, refused := []), "busy")
        self.assertEqual(refused, [])
        q.api.assert_not_called()

    def test_navigation_conflict_is_judged_against_live_main_not_the_stale_api_base(self):
        q = SimpleNamespace(candidates=lambda p: p, same_repo=lambda p: True, labels=lambda p: set(),
                            queue_label_authorized=lambda p, owner: True, main_sha=lambda: OLD, REPO="o/r")
        pr = dict(source(1, A, "legal-factory/publish/fr-a"), mergeable=False)
        with patch.object(batch, "navigation_conflict_changes", return_value=[]) as proof:
            self.assertEqual(batch.eligibility_failures(q, pr, "owner", B), [])
            self.assertEqual(proof.call_args.args[2], B)
            self.assertEqual(batch.eligibility_failures(q, pr, "owner"), [])
            self.assertEqual(proof.call_args.args[2], OLD)
            proof.side_effect = batch.Ineligible("main has independently changed this path")
            self.assertEqual(batch.eligibility_failures(q, pr, "owner", B), ["SOURCE_CONFLICT"])

    @patch.object(batch, "prepare_candidates")
    def test_one_ineligible_or_refused_member_does_not_end_preparation(self, candidates):
        prs = [source(i, format(i, "040x"), f"legal-factory/publish/fr-{i}") for i in range(1, 5)]
        candidates.return_value = prs
        behind = {p["head"]["sha"]: 1 for p in prs}
        q = SimpleNamespace(main_sha=lambda: BASE, notice=Mock(), publication_id=lambda ref: ref,
                            api=lambda method, path: prs[int(path.split("/")[-1]) - 1]
                            if path.startswith("/pulls/") else {"behind_by": behind[path.split("...")[1][:40]]})
        def syncs(q, stale, base, ready=0, refused=None):
            refused.extend(p for p in stale if p["number"] == 2)
            return outcome
        with patch.object(batch, "eligible", side_effect=lambda q, pr, *args: pr["number"] != 1), \
                patch.object(batch, "eligibility_failures", return_value=["SOURCE_CONFLICT"]), \
                patch.object(batch, "inherited_ci", return_value=OLD), \
                patch.object(batch, "remember_pending_sync_poll") as remember, \
                patch.object(batch, "prepare_syncs", side_effect=syncs) as sync:
            outcome = "busy"
            self.assertEqual(batch.prepare(q, prs, "owner", BASE, 4), "busy")
            self.assertEqual([p["number"] for p in sync.call_args.args[1]], [2, 3, 4])
            self.assertEqual([n for n, _ in q._batch_prepared_cohort[1]], [3, 4])
            self.assertEqual([p["number"] for p in remember.call_args.args[3]], [3, 4])
            # Both remaining members are synchronized: the refused one no longer holds the group.
            behind.update({prs[2]["head"]["sha"]: 0, prs[3]["head"]["sha"]: 0})
            outcome = "ready"
            self.assertEqual(batch.prepare(q, prs, "owner", BASE, 4), "ready")
            candidates.return_value = prs[:2]
            self.assertEqual(batch.prepare(q, prs, "owner", BASE, 4), "fallback")
            self.assertIsNone(q._batch_prepared_cohort)

    @patch.object(batch, "prepare_candidates")
    @patch.object(batch, "eligible", return_value=True)
    @patch.object(batch, "group_ci", return_value="busy")
    def test_preparation_starts_ci_for_every_current_member(self, ci, eligible, candidates):
        prs = [source(1, A, "legal-factory/publish/fr-a"), source(2, B, "legal-factory/publish/fr-b")]
        candidates.return_value = prs
        def api(method, path):
            if path.startswith("/pulls/"):
                return prs[int(path.split("/")[-1]) - 1]
            return {"behind_by": 0}
        q = SimpleNamespace(main_sha=lambda: BASE, api=api, notice=Mock(),
                            publication_id=lambda ref: ref.startswith("legal-factory/"))
        self.assertEqual(batch.prepare(q, prs, "owner", BASE, 4), "busy")
        self.assertEqual([c.args[1]["number"] for c in ci.call_args_list], [1, 2])
        ci.return_value = "success"
        self.assertEqual(batch.prepare(q, prs, "owner", BASE, 4), "ready")

    def test_adaptive_file_budget_keeps_small_batches_and_hard_cap(self):
        self.assertTrue(batch.within_file_budget(7, 28, 4))
        self.assertTrue(batch.within_file_budget(1, 35, 40))
        self.assertTrue(batch.within_file_budget(1, 260, 40))
        self.assertFalse(batch.within_file_budget(1, 260, 41))
        self.assertTrue(batch.within_file_budget(2, 90, 30))
        self.assertFalse(batch.within_file_budget(2, 90, 31))

    @patch.object(batch, "member_changes")
    def test_code_and_legal_record_cannot_form_group(self, changes):
        prs = [source(1, A), source(2, B)]
        q = SimpleNamespace(labels=lambda p: set(), candidates=lambda p: p,
                            in_flight_first=lambda p: p, notice=Mock(), pages=lambda path: [])
        q.api = lambda method, path: prs[int(path.split("/")[-1]) - 1]
        changes.side_effect = [
            [{"path": "scripts/legalfactory/quality.py"}],
            [{"path": "docs/legal-knowledge/review/results/x.json"}]]
        self.assertIsNone(batch.choose(q, prs, "owner", BASE, 4))
        changes.side_effect = [
            [{"path": "scripts/legalfactory/quality.py"}],
            [{"path": "docs/legal-knowledge/review/results/x.json"}]]
        with self.assertRaises(batch.Ineligible):
            batch.combined_changes(q, batch.manifest(BASE, [[1, A], [2, B]]), "owner")

    def test_group_write_reports_operation_without_raw_body(self):
        error = urllib.error.HTTPError(
            "https://api.github.com/repos/x/y/pulls", 403, "Forbidden",
            {"x-github-request-id": "ABCD:1234"}, io.BytesIO(
                b'{"message":"GitHub Actions is not permitted to create or approve pull requests.","secret":"never-log"}'))
        q = SimpleNamespace(api=Mock(side_effect=error), notice=Mock())
        with self.assertRaises(urllib.error.HTTPError):
            batch.group_write(q, "POST", "/pulls", {}, "CREATE_PR")
        message = q.notice.call_args.args[0]
        self.assertIn("operation=CREATE_PR", message)
        self.assertIn("reason=ACTIONS_PR_CREATION_DISABLED", message)
        self.assertIn("request_id=ABCD:1234", message)
        self.assertNotIn("never-log", message)

    @patch.object(batch, "prior_groups")
    def test_failed_group_halves_durably_then_falls_back_to_single(self, prior):
        members = [[i, format(i, "040x")] for i in range(1, 9)]
        full = batch.manifest(BASE, members)
        four = batch.manifest(BASE, members[:4])
        two = batch.manifest(BASE, members[:2])
        abandoned = {"state": "closed", "merged_at": None}
        history = {batch.branch(full): [abandoned], batch.branch(four): [abandoned]}
        prior.side_effect = lambda q, name: history.get(name, [])
        q = SimpleNamespace(notice=Mock())
        self.assertEqual(batch.untried_prefix(q, full), two)
        history[batch.branch(two)] = [abandoned]
        # Simulated restart: no in-memory state is used for the failed prefix.
        self.assertIsNone(batch.untried_prefix(SimpleNamespace(notice=Mock()), full))
        history[batch.branch(full)] = [{"state": "open", "merged_at": None}]
        self.assertIsNone(batch.untried_prefix(q, full))
        history[batch.branch(full)] = [{"state": "closed", "merged_at": "2026-12-15T12:00:00Z"}]
        self.assertIsNone(batch.untried_prefix(q, full))

    @patch.object(batch, "group_ci")
    def test_combined_validation_launches_both_while_first_is_pending(self, ci):
        q, pr = SimpleNamespace(), source()
        ci.side_effect = ["busy", "busy"]
        self.assertEqual(batch.combined_validation(q, pr, True), "busy")
        self.assertEqual([c.args[2] for c in ci.call_args_list], ["ci.yml", "legal-quality.yml"])
        for states in (["success", "busy"], ["busy", "success"]):
            ci.side_effect = states
            self.assertEqual(batch.combined_validation(q, pr, True), "busy")
        ci.side_effect = ["success", "success"]
        self.assertEqual(batch.combined_validation(q, pr, True), "success")
        ci.side_effect = ["busy", "failed"]
        with self.assertRaises(batch.Ineligible):
            batch.combined_validation(q, pr, True)
        ci.side_effect = ["success"]
        self.assertEqual(batch.combined_validation(q, pr, False), "success")

    def test_pending_group_member_poll_uses_list_but_rechecks_ambiguity(self):
        item = source()
        q = SimpleNamespace(candidates=lambda p: p, same_repo=lambda p: True,
                            queue_label_authorized=lambda p, owner: True, labels=lambda p: set(),
                            api=Mock(return_value=item))
        self.assertTrue(batch.poll_member_current(q, 1, A, "owner", [item]))
        q.api.assert_not_called()
        with patch.object(batch, "eligible", return_value=True) as eligible:
            self.assertTrue(batch.poll_member_current(q, 1, A, "owner", []))
            self.assertFalse(batch.poll_member_current(q, 1, OLD, "owner", [item]))
            self.assertTrue(batch.poll_member_current(q, 1, A, "owner", [dict(item, mergeable=False)]))
            self.assertEqual(eligible.call_count, 3)
        q.api.assert_called_with("GET", "/pulls/1")

    def test_lr7_routing_is_conservative_for_incomplete_or_legal_paths(self):
        pr = dict(source(), changed_files=1)
        q = SimpleNamespace(pages=Mock(return_value=[{"filename": "docs/readme.md"}]))
        self.assertFalse(batch.group_needs_lr7(q, pr))
        q.pages.return_value = [{"filename": "docs/legal-knowledge/review/results/x.json"}]
        self.assertTrue(batch.group_needs_lr7(q, pr))
        q.pages.return_value = []
        self.assertTrue(batch.group_needs_lr7(q, pr))
        q.pages.return_value = [{"filename": "docs/readme.md"}, {"filename": "docs/other.md"}]
        self.assertTrue(batch.group_needs_lr7(q, pr))


    def test_duplicate_groups_are_closed_before_any_merge(self):
        older = {"number": 99, "state": "open"}
        newer = {"number": 100, "state": "open"}
        q = SimpleNamespace(pages=Mock(return_value=[newer, older]),
                            api=Mock(side_effect=[newer, older]))
        with patch.object(batch, "group_pr", return_value=True), \
                patch.object(batch, "parse", return_value={}), \
                patch.object(batch, "close") as close, \
                patch.object(batch, "reconcile_group") as reconcile:
            self.assertEqual(batch.step(q, "owner", "token", 4), "busy")
        self.assertEqual(close.call_count, 1)
        self.assertEqual(close.call_args.args[1], newer)
        reconcile.assert_not_called()

    def test_verified_combined_ci_infrastructure_retries_but_validation_does_not(self):
        q = SimpleNamespace(api=Mock(return_value={"workflow_runs": []}),
                            ci_approval_state=Mock(return_value=("failed", [], [])),
                            latest_run=Mock(return_value={"id": 99, "run_attempt": 1}),
                            run_failure=Mock(return_value=("infrastructure", "runner lost")),
                            INFRA_RETRIES=2, notice=Mock())
        self.assertEqual(batch.group_ci(q, source(), "ci.yml"), "busy")
        q.api.assert_any_call("POST", "/actions/runs/99/rerun-failed-jobs")
        q.api.reset_mock()
        q.run_failure.return_value = ("validation", "test failure")
        self.assertEqual(batch.group_ci(q, source(), "ci.yml"), "failed")
        self.assertFalse(any(c.args[0] == "POST" for c in q.api.call_args_list))

    def test_disabled_or_missing_review_only_token(self):
        q = SimpleNamespace(pages=Mock())
        self.assertEqual(batch.step(q, "owner", "", 4), "fallback")
        self.assertEqual(batch.step(q, "owner", "app", 1), "fallback")
        q.pages.assert_not_called()


    def test_workload_simulation_prefers_cheap_compatible_publications(self):
        def profile(number, paths, lines):
            pr = dict(source(number, format(number, "040x")), additions=lines, deletions=0)
            return batch.workload_profile(pr, [{"path": p} for p in paths])
        def pack(candidates, pressure=100):
            selected = []
            for candidate in candidates:
                if batch.workload_admits(selected, candidate, pressure, batch.MAX_FILES):
                    selected.append(candidate)
            return selected
        docs = [profile(i, [f"docs/batch-{i}-{j}.md" for j in range(10)], 100)
                for i in range(1, 9)]
        self.assertEqual(len(pack(docs)), 8)
        legal = [profile(i, [f"docs/legal-knowledge/propositions/lk-{i:08x}-0000-4000-8000-{j:012x}.json"
                             for j in range(5)], 300) for i in range(1, 9)]
        self.assertGreaterEqual(len(pack(legal)), 4)
        code = [profile(i, [f"frontend/src/module-{i}.ts"], 1500) for i in range(1, 9)]
        self.assertLess(len(pack(code)), len(pack(docs)))
        self.assertLessEqual(len(pack(code, 50)), len(pack(code)))
        self.assertFalse(batch.workload_admits(docs, docs[0], 100, 80))
        self.assertEqual(pack(docs), pack(docs))

    def test_reviewed_acquisition_can_batch_with_legal_records_not_validator_code(self):
        reviewed = "docs/legal-acquisition-reviewed-2026-12-16-child-labour.json"
        record = "docs/legal-knowledge/review/assessments/qa-" + "a" * 64 + ".json"
        self.assertTrue(batch.supported_paths([reviewed, record]))
        self.assertTrue(batch.lr7_paths([reviewed, record]))
        self.assertFalse(batch.supported_paths([reviewed, "scripts/legalfactory/quality.py"]))
        self.assertFalse(batch.supported_paths([reviewed, "backend/src/index.ts"]))
        self.assertFalse(batch.supported_paths(["docs/legal-acquisition-reviewed-schema.json"]))
        profiles = [batch.workload_profile(dict(source(i, format(i, "040x")), additions=60, deletions=0),
                                           [{"path": path}])
                    for i, path in enumerate((reviewed, record), 1)]
        self.assertTrue(all(p["mode"] == "legal" for p in profiles))
        self.assertEqual(batch.workload_estimate(profiles)[0], "legal")
        self.assertTrue(batch.workload_admits(profiles[:1], profiles[1], 50, 100))

    def test_disjoint_legal_tooling_uses_reduced_workload_budget(self):
        def profile(number, paths):
            pr = dict(source(number, format(number, "040x")), additions=300, deletions=0)
            return batch.workload_profile(pr, [{"path": p} for p in paths])
        a = profile(1, ["scripts/legalfactory/source_dependencies.py", "scripts/test-legal-source-dependencies.py"])
        b = profile(2, [".github/scripts/legal-acquisition-backlog.py", ".github/scripts/test-legal-acquisition-backlog.py"])
        self.assertEqual(a["mode"], "legal-tooling")
        self.assertEqual(b["mode"], "legal-tooling")
        self.assertEqual(batch.workload_estimate([a, b])[0], "legal-tooling")
        self.assertTrue(batch.workload_admits([a], b, 50, 100))
        self.assertLess(batch.workload_estimate([a, b])[1], batch.independent_workload([a, b]))
        self.assertFalse(batch.workload_admits([a], b, 100, 3))

    def test_large_legal_batches_keep_reduced_ci_and_bounded_cost(self):
        def profile(number):
            pr = dict(source(number, format(number, "040x")), additions=8000, deletions=0)
            changes = [{"path": f"docs/legal-knowledge/review/assessments/qa-{number * 1000 + i:064x}.json"}
                       for i in range(80)]
            return batch.workload_profile(pr, changes)
        profiles = [profile(i) for i in range(1, 5)]
        self.assertTrue(all(p["mode"] == "legal" for p in profiles))
        self.assertEqual(batch.workload_estimate(profiles)[0], "legal")
        self.assertTrue(batch.workload_admits(profiles[:1], profiles[1], 100, 400))
        self.assertFalse(batch.workload_admits(profiles[:3], profiles[3], 100, 300))
        self.assertGreater(batch.workload_estimate(profiles)[1], batch.workload_estimate(profiles[:1])[1])

    def test_workload_uses_exact_head_successful_timing_and_conservative_defaults(self):
        pr = dict(source(), additions=100, deletions=10)
        changes = [{"path": "docs/a.md"}]
        run = {"head_sha": A, "status": "completed", "conclusion": "success",
               "run_started_at": "2026-12-16T04:00:00Z", "updated_at": "2026-12-16T04:06:00Z"}
        self.assertEqual(batch.workload_profile(pr, changes, [run])["observed"], 360)
        self.assertEqual(batch.workload_profile(pr, changes, [dict(run, head_sha=B)])["observed"], 0)
        self.assertEqual(batch.workload_profile(pr, changes, [dict(run, conclusion="failure")])["observed"], 0)
        unknown = batch.workload_profile(source(), changes)
        zero = batch.workload_profile(dict(source(), additions=0, deletions=0), changes)
        self.assertGreater(unknown["marginal"], zero["marginal"])
        self.assertTrue(batch.workload_admits([zero], batch.workload_profile(pr, changes, [run]), 100, 100))
        self.assertEqual(batch.workload_estimate([zero, batch.workload_profile(pr, changes, [run])]),
                         batch.workload_estimate([zero, batch.workload_profile(pr, changes)]))

    def test_adaptive_preparation_budget_uses_bounded_exact_head_samples(self):
        q = SimpleNamespace()
        self.assertEqual(batch.preparation_budget(q, 600), 220)
        q._batch_preparation_stale_count = 2
        self.assertEqual(batch.preparation_budget(q, 600), 445)
        q._batch_preparation_stale_count = 6
        self.assertEqual(batch.preparation_budget(q, 600), 600)
        self.assertEqual(batch.preparation_budget(q, 300), 300)
        q._batch_preparation_stale_count = 0
        self.assertEqual(batch.preparation_budget(q, 60), 60)
        self.assertEqual(batch.preparation_budget(q, 0), 0)
        run = {"head_sha": A, "status": "completed", "conclusion": "success",
               "run_started_at": "2026-12-16T04:00:00Z", "updated_at": "2026-12-16T04:03:00Z"}
        batch.remember_ci_duration(q, [dict(run, conclusion="failure")], A)
        batch.remember_ci_duration(q, [run], B)
        self.assertFalse(hasattr(q, "_batch_ci_samples"))
        batch.remember_ci_duration(q, [run], A)
        batch.remember_ci_duration(q, [run], A)
        self.assertEqual(len(q._batch_ci_samples), 1)
        batch.remember_ci_duration(q, [dict(run, updated_at="2026-12-16T04:07:00Z", head_sha=B)], B)
        self.assertEqual(batch.preparation_budget(q, 600), 460)
        self.assertEqual(batch.preparation_budget(q, 300), 300)
        for i in range(40):
            head = format(i, "040x")
            batch.remember_ci_duration(q, [dict(run, head_sha=head)], head)
        self.assertEqual(len(q._batch_ci_samples), 32)
        self.assertEqual(batch.preparation_budget(q, 600), 220)

    def test_heterogeneous_batch_compares_equivalent_independent_work(self):
        small = {"paths": ["docs/legal-knowledge/review/runs/small.jsonl"], "mode": "legal",
                 "marginal": 40, "observed": 0}
        large = {"paths": ["docs/legal-knowledge/review/runs/large.jsonl"], "mode": "legal",
                 "marginal": 464, "observed": 0}
        self.assertTrue(batch.workload_admits([small], large, 63, 10000))
        # Busy runners do not split legal groups: one corpus validation replaces several.
        self.assertTrue(batch.workload_admits([small], large, 50, 10000))
        self.assertFalse(batch.workload_admits([small], dict(large, marginal=1000), 100, 10000))
        self.assertFalse(batch.workload_admits([small], large, 100, 1))
        self.assertEqual([batch.workload_budget(mode, 50) for mode in ("markdown", "legal", "legal-tooling", "full")],
                         [480, 1100, 900, 2200])

    def test_source_mergeability_unknown_requires_exact_proof_not_metadata(self):
        q = SimpleNamespace(candidates=lambda p: p, same_repo=lambda p: True,
                            queue_label_authorized=lambda p, owner: True, labels=lambda p: set())
        pr = dict(source(), mergeable=None)
        self.assertTrue(batch.eligible(q, pr, "owner"))
        self.assertFalse(batch.eligible(q, dict(pr, mergeable=False), "owner"))
        self.assertIn("SOURCE_CONFLICT", batch.eligibility_failures(q, dict(pr, mergeable=False), "owner"))
        self.assertFalse(batch.eligible(q, source(), "owner"))
        q.queue_label_authorized = lambda p, owner: False
        self.assertIn("NOT_QUEUE_AUTHORIZED", batch.eligibility_failures(q, pr, "owner"))

    def test_green_preparation_reenters_exact_final_admission(self):
        prs = [source(1, A), source(2, B)]
        q = SimpleNamespace(pages=Mock(return_value=prs), main_sha=lambda: BASE, notice=Mock(),
                            candidates=lambda p: p, labels=lambda p: set())
        data = batch.manifest(BASE, [[1, A], [2, B]])
        with patch.object(batch, "group_pr", return_value=False), \
                patch.object(batch, "choose", side_effect=[None, data]) as choose, \
                patch.object(batch, "prepare", return_value="ready"), \
                patch.object(batch, "untried_prefix", return_value=data), \
                patch.object(batch, "record_deferrals", return_value=True), \
                patch.object(batch._recovery, "blocker", return_value=False), \
                patch.object(batch, "start", return_value="busy") as start:
            self.assertEqual(batch.step(q, "owner", "token", 4), "busy")
        self.assertEqual(choose.call_count, 2)
        start.assert_called_once_with(q, data, "owner")

    def test_workload_capacity_is_bounded_and_missing_is_conservative(self):
        q = SimpleNamespace(api=Mock(side_effect=[{"total_count": 2}, {"total_count": 2}]))
        with patch.dict(batch.os.environ, {"FLIE_QUEUE_RUNNER_CAPACITY": "4"}):
            self.assertEqual(batch.workload_capacity(q), 50)
            q.api = Mock(return_value={})
            self.assertEqual(batch.workload_capacity(q), 75)
        with patch.dict(batch.os.environ, {"FLIE_QUEUE_RUNNER_CAPACITY": "invalid"}):
            self.assertEqual(batch.workload_capacity(q), 75)


class LocalGitTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.repo = Path(self.temp.name)
        self.git("init", "--initial-branch=main")
        self.git("config", "user.name", "Queue test")
        self.git("config", "user.email", "queue@example.invalid")
        self.git("config", "uploadpack.allowFilter", "true")
        self.git("config", "uploadpack.allowAnySHA1InWant", "true")
        (self.repo / "original.md").write_text("original\n")
        self.base = self.commit("base")
        self.store = batch._git.GitStore(self.repo.as_uri(), max_files=2000)
        self.addCleanup(self.store.close)

    def git(self, *args):
        return subprocess.check_output(["git", "-C", str(self.repo), *args],
                                       stderr=subprocess.DEVNULL).decode().strip()

    def commit(self, message):
        self.git("add", "-A")
        self.git("commit", "-m", message)
        return self.git("rev-parse", "HEAD")

    def test_git_profile_counts_cache_and_failure_without_paths(self):
        comparison = self.store.compare(self.base, self.base)
        self.assertEqual(self.store.compare(self.base, self.base), comparison)
        with self.assertRaises(batch._git.GitUnavailable):
            self.store.combined_tree("invalid", [])
        profile = self.store.timing_snapshot()
        self.assertEqual(profile["cacheHits"]["compare"], 1)
        self.assertEqual(profile["operations"]["compare"]["calls"], 2)
        self.assertEqual(profile["operations"]["combined_tree"]["outcomes"]["failure"], 1)
        self.assertIn("command:fetch", profile["operations"])
        self.assertNotIn(self.base, str(profile))

    def test_one_failed_commit_fetch_is_retried_once(self):
        for failures, succeeds in ((1, True), (2, False)):
            store = batch._git.GitStore(self.repo.as_uri(), max_files=2000)
            self.addCleanup(store.close)
            real, left = store.run, [failures]
            def run(*args, **kwargs):
                if args[0] == "fetch" and left[0]:
                    left[0] -= 1
                    raise batch._git.GitUnavailable("local Git operation failed: fetch")
                return real(*args, **kwargs)
            with patch.object(store, "run", side_effect=run):
                if succeeds:
                    store.ensure(self.base)
                else:
                    self.assertRaises(batch._git.GitUnavailable, store.ensure, self.base)
            self.assertEqual(store.fetches, 2)

    def test_blobs_reachable_from_known_commits_are_still_sent(self):
        # The worker first reads several source heads, then the unchanged records on main.
        for number in range(3):
            (self.repo / f"record-{number}.json").write_text(f"{number}\n" * 50)
            head = self.commit(f"record {number}")
        heads = []
        for number in range(3):
            self.git("checkout", "-q", "-b", f"source-{number}", head)
            (self.repo / f"source-{number}.json").write_text(f"source {number}\n" * 50)
            heads.append(self.commit(f"source {number}"))
        for sha in (head, *heads):
            self.store.ensure(sha)
        for sha in (head, *heads):
            rows = self.store.entries(self.store.tree(sha))
            blobs = [row["sha"] for row in rows.values()]
            self.assertEqual(set(self.store.read_blobs(blobs)), set(blobs))

        # Not every server omits such blobs, so also pin that no commits are announced.
        with patch.object(batch._git.subprocess, "run", wraps=subprocess.run) as run:
            store = batch._git.GitStore(self.repo.as_uri(), max_files=2000)
            self.addCleanup(store.close)
            store.ensure(head)
            store.read_blobs([store.entries(store.tree(head))["original.md"]["sha"]])
        fetches = [call.args[0] for call in run.call_args_list if "fetch" in call.args[0]]
        self.assertEqual(["fetch.negotiationAlgorithm=noop" in command for command in fetches], [False, True])

    def test_immutable_object_cache_is_bounded_and_isolated(self):
        cache = batch._git.ImmutableBytesCache(max_entries=2, max_bytes=5)
        cache.put("a", b"12")
        cache.put("b", b"34")
        self.assertEqual(cache.get("a"), b"12")
        cache.put("c", b"5")
        self.assertIsNone(cache.get("b"))
        self.assertEqual(cache.bytes, 3)
        cache.put("c", b"3456")
        self.assertIsNone(cache.get("a"))
        self.assertEqual(cache.bytes, 4)
        cache.put("oversize", b"123456")
        self.assertIsNone(cache.get("oversize"))

        root = self.store.tree(self.base)
        first = self.store.entries(root)
        sha = first["original.md"]["sha"]
        first["original.md"]["sha"] = "0" * 40
        self.assertEqual(self.store.read_blobs([sha]), {sha: b"original\n"})
        with patch.object(self.store, "run", wraps=self.store.run) as run:
            self.assertEqual(self.store.entries(root)["original.md"]["sha"], sha)
            self.assertEqual(self.store.read_blobs([sha, sha]), {sha: b"original\n"})
            run.assert_not_called()
        self.assertEqual(self.store.cache_hits["tree_entries"], 1)
        self.assertEqual(self.store.cache_hits["blob_bytes"], 1)
        with self.assertRaises(batch._git.GitUnavailable):
            self.store.read_blobs([self.base])
        self.assertIsNone(self.store.blob_bytes.get(self.base))
        with patch.object(batch._git, "MAX_OUTPUT", 1):
            with self.assertRaises(batch._git.GitUnavailable):
                self.store.read_blobs([sha])

    def test_authenticated_pinned_blob_materialization_without_promisor_fetch(self):
        sha = self.git("rev-parse", self.base + ":original.md")
        content = b"original\n"
        reader = Mock(return_value={"sha": sha, "encoding": "base64", "size": len(content),
                                    "content": base64.b64encode(content).decode()})
        store = batch._git.GitStore(self.repo.as_uri(), pinned_blob_reader=reader)
        self.addCleanup(store.close)
        store.ensure(self.base)
        with patch.object(store, "run", wraps=store.run) as run:
            self.assertEqual(store.read_blobs([sha, sha]), {sha: content})
            self.assertEqual(store.read_blobs([sha]), {sha: content})
            self.assertFalse(any(call.args[0] == "fetch" for call in run.call_args_list))
            self.assertEqual(store.run("cat-file", "blob", sha), content)
        reader.assert_called_once_with(sha)
        self.assertEqual(store.pinned_blob_reads, 1)

    def test_pinned_blob_materialization_rejects_bad_identity_and_budget(self):
        sha = self.git("rev-parse", self.base + ":original.md")
        content = b"original\n"
        valid = {"sha": sha, "encoding": "base64", "size": len(content),
                 "content": base64.b64encode(content).decode()}
        reader = Mock()
        store = batch._git.GitStore(self.repo.as_uri(), pinned_blob_reader=reader)
        self.addCleanup(store.close)
        for changes in ({"sha": "0" * 40}, {"encoding": "utf-8"}, {"size": True},
                        {"size": len(content) + 1}, {"content": "!!!"},
                        {"content": base64.b64encode(b"modified\n").decode()}):
            with self.subTest(changes=changes):
                reader.return_value = dict(valid, **changes)
                with self.assertRaises(batch._git.PinnedBlobUnavailable) as failure:
                    store.read_blobs([sha])
                self.assertEqual(failure.exception.phase, "API_IDENTITY")
                self.assertIsNone(store.blob_bytes.get(sha))
        reader.side_effect = ValueError("redacted transport failure")
        with self.assertRaises(batch._git.PinnedBlobUnavailable) as failure:
            store.read_blobs([sha])
        self.assertEqual(failure.exception.phase, "API_READ")
        reader.reset_mock(side_effect=True)
        with patch.object(batch._git, "MAX_PINNED_BLOB_READS", 0):
            with self.assertRaises(batch._git.PinnedBlobUnavailable) as failure:
                store.read_blobs([sha])
        self.assertEqual(failure.exception.phase, "API_BOUND")
        reader.assert_not_called()

    def test_large_comparison_exact_tree_and_warm_cache(self):
        folder = self.repo / "docs" / "legal-knowledge" / "review" / "results"
        folder.mkdir(parents=True)
        for i in range(1200):
            (folder / f"result-{i:04d}.json").write_text(f'{{"record":{i}}}\n')
        head = self.commit("large publication")
        start = time.monotonic()
        result = self.store.compare(self.base, head)
        cold_ms = (time.monotonic() - start) * 1000
        self.assertEqual(len(result["files"]), 1200)
        self.assertEqual(result["merge_base_commit"]["sha"], self.base)
        self.assertEqual(result["ahead_by"], 1)
        self.assertEqual(result["behind_by"], 0)
        fetches = self.store.fetches
        start = time.monotonic()
        self.assertEqual(self.store.compare(self.base, head), result)
        warm_ms = (time.monotonic() - start) * 1000
        self.assertEqual(self.store.fetches, fetches)
        changes = [{"path": f["filename"], "sha": f["sha"], "mode": "100644", "type": "blob"}
                   for f in result["files"]]
        root = self.store.tree(self.base)
        tree = self.store.combined_tree(root, changes)
        self.assertEqual(tree, self.git("rev-parse", head + "^{tree}"))
        self.assertTrue(batch.within_file_budget(1, 1200, 100, self.store.max_files))
        self.assertFalse(batch.within_file_budget(1, 1200, 801, self.store.max_files))
        with patch.object(batch, "local_store", return_value=self.store):
            q = SimpleNamespace(api=Mock(return_value={"sha": tree}))
            self.assertEqual(batch.verified_tree(q, root, changes), tree)
            q.api.return_value = {"sha": BASE}
            with self.assertRaises(batch.Ineligible):
                batch.verified_tree(q, root, changes)
        self.store.max_files = 100
        with self.assertRaises(batch._git.GitUnavailable):
            self.store.diff(self.base, head)
        # Compare cold and warm local latency; the real API benchmark is separate.
        print(f"Git fixture benchmark files=1200 cold_ms={cold_ms:.2f} warm_ms={warm_ms:.2f}")

    def test_navigation_real_git_tree_and_trusted_renderer(self):
        for path in batch.NAV_CODE:
            target = self.repo / path
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_bytes((Path(batch.__file__).resolve().parents[2] / path).read_bytes())
        register = self.repo / batch.REGISTER
        register.parent.mkdir(parents=True, exist_ok=True)
        register.write_text("")
        ids = ["lk-11111111-1111-4111-8111-111111111111",
               "lk-22222222-2222-4222-8222-222222222222"]
        props = {pid: {"id": pid, "title": f"Original {i}"} for i, pid in enumerate(ids)}
        paths = {pid: self.repo / f"docs/legal-knowledge/propositions/{pid}.json" for pid in ids}
        for pid, path in paths.items():
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_text(json.dumps(props[pid]))
        inputs = self.commit("trusted renderer and corpus")
        q = SimpleNamespace(notice=Mock())
        with patch.object(batch, "local_store", return_value=self.store):
            renderer = batch.trusted_navigation(q, self.store.tree(inputs), {})
            renderer.write(self.repo, renderer.build(self.repo, props))
            base = self.commit("base navigation")
            members = []
            for i, pid in enumerate(ids):
                self.git("checkout", "--detach", base)
                modified = dict(props, **{pid: dict(props[pid], title=f"Updated {i}")})
                paths[pid].write_text(json.dumps(modified[pid]))
                renderer.write(self.repo, renderer.build(self.repo, modified))
                head = self.commit(f"member {i}")
                members.append([{"path": f["filename"], "sha": f["sha"], "mode": "100644", "type": "blob"}
                                for f in self.store.compare(base, head)["files"]])
            cache = {}
            batch.member_dependency_check(q, members, cache)
            combined = batch.coalesce_changes(q, base, members[0] + members[1], cache)
            expected = renderer.build(self.repo, {pid: dict(props[pid], title=f"Updated {i}")
                                                  for i, pid in enumerate(ids)})
            generated = {c["path"]: c["content"].encode() for c in combined if "content" in c}
            self.assertEqual(generated, expected)
            tree = self.store.combined_tree(self.store.tree(base), combined)
            self.assertEqual(len(self.store.diff(self.store.tree(base), tree)), 3)

    def test_navigation_conflict_and_incremental_snapshot_in_real_git(self):
        for path in batch.NAV_CODE:
            target = self.repo / path
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_bytes((Path(batch.__file__).resolve().parents[2] / path).read_bytes())
        register = self.repo / batch.REGISTER
        register.parent.mkdir(parents=True, exist_ok=True)
        register.write_text("")
        ids = ["lk-11111111-1111-4111-8111-111111111111",
               "lk-22222222-2222-4222-8222-222222222222"]
        props = {pid: {"id": pid, "title": f"Original {i}"} for i, pid in enumerate(ids)}
        paths = {pid: self.repo / f"docs/legal-knowledge/propositions/{pid}.json" for pid in ids}
        for pid, path in paths.items():
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_text(json.dumps(props[pid]))
        inputs = self.commit("trusted renderer and corpus")
        q = SimpleNamespace(notice=Mock())
        with patch.object(batch, "local_store", return_value=self.store):
            renderer = batch.trusted_navigation(q, self.store.tree(inputs), {})
            renderer.write(self.repo, renderer.build(self.repo, props))
            common = self.commit("common navigation")
            batch.base_navigation_inputs(q, common, {})
            main_props = dict(props, **{ids[0]: dict(props[ids[0]], title="Main change")})
            paths[ids[0]].write_text(json.dumps(main_props[ids[0]]))
            renderer.write(self.repo, renderer.build(self.repo, main_props))
            base = self.commit("main edits first")
            with patch.object(batch, "decode_record", wraps=batch.decode_record) as decode:
                _, parsed, _ = batch.base_navigation_inputs(q, base, {})
                self.assertEqual(parsed, main_props)
                self.assertEqual(decode.call_count, 1)
            self.git("checkout", "--detach", common)
            source_props = dict(props, **{ids[1]: dict(props[ids[1]], title="Source change")})
            paths[ids[1]].write_text(json.dumps(source_props[ids[1]]))
            renderer.write(self.repo, renderer.build(self.repo, source_props))
            head = self.commit("source edits second")
            pr = {"number": 1, "head": {"sha": head, "ref": "research/source"},
                  "base": {"sha": base, "ref": "main"}, "changed_files": 2, "mergeable": False}
            # GitHub keeps reporting the main commit of the last push as the PR's base.
            pr["base"]["sha"] = common
            changes = batch.navigation_conflict_changes(q, pr, base, {})
            combined = batch.coalesce_changes(q, base, changes, {})
            expected = renderer.build(self.repo, {ids[0]: main_props[ids[0]], ids[1]: source_props[ids[1]]})
            self.assertEqual({c["path"]: c["content"].encode() for c in combined if "content" in c}, expected)
            root = self.store.tree(base)
            tree = self.store.combined_tree(root, combined)
            with patch.object(self.store, "run", wraps=self.store.run) as run:
                self.assertEqual(self.store.combined_tree(root, list(reversed(combined))), tree)
                run.assert_not_called()
            # A substantive overlap can never be repaired as generated navigation.
            paths[ids[0]].write_text(json.dumps(dict(props[ids[0]], title="Conflicting legal change")))
            conflict = self.commit("source edits first too")
            pr["head"]["sha"] = conflict
            pr["changed_files"] = 3
            with self.assertRaisesRegex(batch.Ineligible, "independently changed"):
                batch.navigation_conflict_changes(q, pr, base, {})

    def test_application_members_merge_like_git_or_are_refused(self):
        status, seed = self.repo / "STATUS.md", self.repo / "database/seed/demo.sql"
        code = self.repo / "backend/src"
        migrations = self.repo / "database/migrations"
        for directory in (seed.parent, code, migrations):
            directory.mkdir(parents=True)
        lines = [f"line {i}\n" for i in range(30)]
        status.write_text("".join(lines))
        seed.write_text("seed\n")
        (migrations / "0001_first.sql").write_text("1\n")
        common = self.commit("common")
        lines[0] = "main\n"
        status.write_text("".join(lines))
        base = self.commit("main moves on")

        def member(name, line, text, migration=None):
            self.git("checkout", "--detach", common)
            edited = [f"line {i}\n" for i in range(30)]
            edited[line] = text
            status.write_text("".join(edited))
            code.mkdir(parents=True, exist_ok=True)
            (code / (name + ".ts")).write_text(name + "\n")
            if migration:
                (migrations / migration).write_text(name + "\n")
            return self.commit(name)
        first, second = member("a", 10, "a\n", "0002_a.sql"), member("b", 20, "b\n", "0003_b.sql")
        same_line, same_number = member("c", 10, "c\n"), member("d", 25, "d\n", "0002_d.sql")
        with_main, used = member("e", 0, "e\n"), member("f", 28, "f\n", "0001_f.sql")
        q = SimpleNamespace(notice=Mock())
        with patch.object(batch, "local_store", return_value=self.store):
            def changes(head, application=True):
                return batch.exact_member_inventory(q, base, head, self.store.compare(base, head), {}, False, 1,
                                                    application=application)[0]
            combined = batch.coalesce_changes(q, base, changes(first) + changes(second), {})
            tree = self.store.combined_tree(self.store.tree(base), combined)
            self.git("checkout", "--detach", base)
            self.git("merge", "--no-edit", first)
            self.git("merge", "--no-edit", second)
            self.assertEqual(tree, self.git("rev-parse", "HEAD^{tree}"))
            for group in ([first, same_line], [with_main]):
                with self.assertRaisesRegex(batch.Ineligible, "application edits conflict"):
                    batch.coalesce_changes(q, base, [c for head in group for c in changes(head)], {})
            for group in ([first, same_number], [used]):
                with self.assertRaisesRegex(batch.Ineligible, "migration number"):
                    batch.coalesce_changes(q, base, [c for head in group for c in changes(head)], {})
            # Without application code in the PR, a path that main changed is still refused.
            with self.assertRaisesRegex(batch.Ineligible, "independently changed"):
                changes(first, application=False)

    def test_exact_blob_read_from_filtered_store(self):
        (self.repo / "original.md").write_text("changed\n")
        head = self.commit("changed")
        comparison = self.store.compare(self.base, head)
        sha = comparison["files"][0]["sha"]
        self.assertEqual(self.store.read_blobs([sha]), {sha: b"changed\n"})
        self.assertEqual(self.store.read_blobs([sha, sha]), {sha: b"changed\n"})
        with self.assertRaises(batch._git.GitUnavailable):
            self.store.read_blobs([head])  # a commit is never a blob

    def test_rename_delete_mode_and_symlink_inventory(self):
        self.git("mv", "original.md", "renamed.md")
        (self.repo / "executable.md").write_text("x\n")
        (self.repo / "executable.md").chmod(0o755)
        (self.repo / "symlink.md").symlink_to("renamed.md")
        head = self.commit("unusual changes")
        by_path = {f["filename"]: f for f in self.store.compare(self.base, head)["files"]}
        self.assertEqual(by_path["original.md"]["status"], "removed")
        self.assertEqual(by_path["renamed.md"]["status"], "added")
        self.assertEqual(by_path["executable.md"]["mode"], "100755")
        self.assertEqual(by_path["symlink.md"]["mode"], "120000")

    def test_divergence_and_missing_object_fail_closed(self):
        (self.repo / "a.md").write_text("a\n")
        head = self.commit("source")
        self.git("checkout", "--detach", self.base)
        (self.repo / "b.md").write_text("b\n")
        current = self.commit("integration base")
        result = self.store.compare(current, head)
        self.assertEqual((result["ahead_by"], result["behind_by"]), (1, 1))
        self.assertEqual(result["merge_base_commit"]["sha"], self.base)
        self.assertEqual([f["filename"] for f in result["files"]], ["a.md"])
        with self.assertRaises(batch._git.GitUnavailable):
            self.store.compare(current, "f" * 40)

    def test_ancestor_directory_collision_rejected(self):
        changes = [{"path": "docs/a", "sha": A}, {"path": "docs/a-other", "sha": B},
                   {"path": "docs/a/child", "sha": OLD}]
        with self.assertRaises(batch.Ineligible):
            batch.coalesce_changes(SimpleNamespace(), BASE, changes, {})


class SpeculativeTrainTests(unittest.TestCase):
    def setUp(self):
        self.predecessor = batch.manifest(BASE, [[1, A], [2, B]])
        self.predicted = "e" * 40
        self.actual = "f" * 40
        self.root, self.tree, self.spec_commit = "1" * 40, "2" * 40, "3" * 40
        self.sources = [source(3, "4" * 40, "research/c"), source(4, "5" * 40, "research/d")]
        self.data = batch.manifest(self.predicted, [[p["number"], p["head"]["sha"]] for p in self.sources])
        self.rules = [{"type": "required_status_checks", "parameters": {"strict_required_status_checks_policy": True}}]
        self.active = {"number": 100, "state": "open", "draft": False, "base": {"ref": "main"},
                       "head": {"ref": batch.branch(self.predecessor), "sha": self.predicted},
                       "user": {"login": batch.BOT}, "body": batch.body(self.predecessor)}
        self.record = {"predecessor": 100, "predecessorBase": BASE, "baseTree": self.root,
                       "rules": "", "batch": self.data}
        self.refs = {}
        self.commits = {
            self.predicted: {"parents": [{"sha": s} for s in (BASE, A, B)], "tree": {"sha": self.root}},
            self.actual: {"parents": [{"sha": s} for s in (BASE, self.predicted)], "tree": {"sha": self.root}},
        }
        self.q = SimpleNamespace(api=Mock(side_effect=self.api), notice=Mock(), main_sha=Mock(return_value=BASE),
                                 protection_ok=lambda rules: True, separate_review_rule=lambda rules: True,
                                 publication_id=lambda ref: ref.startswith("legal-factory/publish/"),
                                 same_repo=lambda pr: True, unresolved_threads=lambda n: False,
                                 owner_merge_allowed=lambda pr, owner, reviews: True,
                                 queue_merge_allowed=lambda pr, owner, reviews: True, pages=lambda path: [],
                                 candidates=lambda prs: prs, in_flight_first=lambda prs: prs, labels=lambda pr: set(),
                                 ci_runs=Mock(return_value=[]), ci_state=Mock(return_value="missing"))
        self.q.ci_approval_state = lambda pr, base, runs, workflow="ci.yml": (
            self.q.ci_state(runs, pr["head"]["sha"], pr["head"]["ref"]), runs, [])
        def approve(pr, runs):
            held = max(runs, key=lambda r: (r["created_at"], r["id"]), default=None)
            if held is None or held.get("conclusion") != "action_required":
                return False
            self.q.api("POST", f"/actions/runs/{held['id']}/approve")
            return True
        self.q.approve_held_ci = approve
        self.record["rules"] = batch.rules_digest(self.q)

    def api(self, method, path, body=None):
        if method == "GET" and path == "/rules/branches/main":
            return self.rules
        if method == "GET" and path.startswith("/git/ref/heads/"):
            ref = path.removeprefix("/git/ref/heads/")
            if ref not in self.refs:
                raise batch.urllib.error.HTTPError(path, 404, "missing", None, None)
            return {"object": {"sha": self.refs[ref]}}
        if method == "GET" and path.startswith("/git/commits/"):
            return self.commits[path.rsplit("/", 1)[-1]]
        if method == "GET" and path == "/pulls/100":
            return self.active
        if method == "GET" and path.startswith("/pulls/"):
            return next(p for p in self.sources if p["number"] == int(path.rsplit("/", 1)[-1]))
        if method == "POST" and path == "/git/trees":
            return {"sha": self.tree}
        if method == "POST" and path == "/git/commits":
            self.commits[self.spec_commit] = {"message": body["message"], "tree": {"sha": body["tree"]},
                                              "parents": [{"sha": s} for s in body["parents"]]}
            return {"sha": self.spec_commit}
        if method == "POST" and path == "/git/refs":
            name = body["ref"].removeprefix("refs/heads/")
            if name in self.refs:
                raise AssertionError("speculative ref overwritten")
            self.refs[name] = body["sha"]
            return {}
        raise AssertionError((method, path))

    def store(self):
        self.refs[batch.speculation_ref(self.predicted)] = self.spec_commit
        self.commits[self.spec_commit] = {"message": batch.speculation_message(self.record),
                                           "tree": {"sha": self.tree},
                                           "parents": [{"sha": s} for s in [self.predicted] + [m[1] for m in self.data["members"]]]}

    def merged(self):
        self.store()
        self.active.update(state="closed", merged=True, merge_commit_sha=self.actual)
        self.q.main_sha.return_value = self.actual
        return batch.manifest(self.actual, self.data["members"])

    @patch.object(batch, "group_ci", return_value="busy")
    @patch.object(batch, "eligible", return_value=True)
    @patch.object(batch, "expected_tree")
    @patch.object(batch, "speculative_candidates")
    def test_prepare_and_restart_never_relaunch_speculative_ci(self, candidates, expected, eligible, ci):
        expected.return_value = self.root
        candidates.return_value = (self.data, self.sources, [{"path": "docs/x.md"}])
        batch.prepare_speculation(self.q, self.active, self.sources, "owner", 4)
        self.assertEqual(self.refs, {batch.speculation_ref(self.predicted): self.spec_commit})
        self.assertEqual(ci.call_count, 2)
        self.assertTrue(all(c.args[2] == "ci.yml" for c in ci.call_args_list))
        self.assertEqual([c.args[1]["number"] for c in ci.call_args_list], [3, 4])
        batch.prepare_speculation(self.q, self.active, self.sources, "owner", 4)
        self.assertEqual(ci.call_count, 2)
        self.assertEqual(candidates.call_count, 1)
        self.assertFalse(any(c.args[:2] == ("POST", "/pulls") for c in self.q.api.call_args_list))

    @patch.object(batch, "group_ci")
    def test_source_ci_starts_only_newest_held_run_and_never_retries_red(self, ci):
        src = self.sources[0]
        self.q.ci_state.return_value = "held"
        self.q.relevant_runs = lambda runs, sha, ref: runs
        self.q.ci_runs.return_value = [
            {"id": 11, "created_at": "2026-12-16T04:30:00Z", "event": "pull_request",
             "conclusion": "action_required"},
            {"id": 12, "created_at": "2026-12-16T04:31:00Z", "event": "pull_request",
             "conclusion": "action_required"},
        ]
        original = self.q.api.side_effect
        self.q.api.side_effect = lambda method, path, body=None: (
            {} if (method, path) == ("POST", "/actions/runs/12/approve")
            else original(method, path, body))
        self.assertTrue(batch.speculative_source_ci(self.q, src))
        self.q.api.assert_any_call("POST", "/actions/runs/12/approve")
        self.assertFalse(any(c.args[:2] == ("POST", "/actions/runs/11/approve")
                             for c in self.q.api.call_args_list))
        for state in ("pending", "success", "failed"):
            self.q.ci_state.return_value = state
            self.assertFalse(batch.speculative_source_ci(self.q, src))
        ci.assert_not_called()

    @patch.object(batch, "group_ci")
    @patch.object(batch, "eligible", return_value=True)
    @patch.object(batch, "expected_tree")
    @patch.object(batch, "speculative_candidates")
    def test_changed_source_before_persist_never_starts_ci(self, candidates, expected, eligible, ci):
        expected.return_value = self.root
        candidates.return_value = (self.data, self.sources, [{"path": "docs/x.md"}])
        self.sources[0]["head"]["sha"] = OLD
        batch.prepare_speculation(self.q, self.active, self.sources, "owner", 4)
        self.assertEqual(self.refs, {})
        ci.assert_not_called()

    @patch.object(batch, "member_changes")
    def test_predicts_ordered_successor_using_existing_limits(self, changes):
        changes.side_effect = lambda q, pr, owner, base, cache, **kw: [
            {"path": f"docs/{pr['number']}.md", "mode": "100644", "type": "blob", "sha": A}]
        prepared = batch.speculative_candidates(self.q, self.sources, "owner",
                                                 self.predecessor, self.predicted, 4)
        self.assertEqual(prepared[0], self.data)
        self.assertEqual([x["path"] for x in prepared[2]], ["docs/3.md", "docs/4.md"])
        self.assertTrue(all(c.args[3] == self.predicted and c.kwargs["preparing"]
                            for c in changes.call_args_list))

    def test_successful_prediction_requires_exact_predecessor_and_tree(self):
        data = self.merged()
        self.assertTrue(batch.equivalent_speculation(self.q, data, self.tree))
        self.assertFalse(batch.equivalent_speculation(self.q, data, OLD))

    def test_predecessor_failure_never_promotes(self):
        data = self.merged()
        self.active["merged"] = False
        self.assertFalse(batch.equivalent_speculation(self.q, data, self.tree))
        self.active["merged"] = True
        self.active["merge_commit_sha"] = OLD
        self.assertFalse(batch.equivalent_speculation(self.q, data, self.tree))

    def test_changed_heads_order_main_and_policy_invalidate(self):
        data = self.merged()
        self.assertFalse(batch.equivalent_speculation(self.q, batch.manifest(self.actual, [[3, OLD], self.data["members"][1]]), self.tree))
        self.assertFalse(batch.equivalent_speculation(self.q, batch.manifest(self.actual, list(reversed(self.data["members"]))), self.tree))
        self.commits[self.actual]["tree"]["sha"] = OLD
        self.assertFalse(batch.equivalent_speculation(self.q, data, self.tree))
        self.commits[self.actual]["tree"]["sha"] = self.root
        self.commits[self.actual]["parents"][0]["sha"] = OLD
        self.assertFalse(batch.equivalent_speculation(self.q, data, self.tree))
        self.commits[self.actual]["parents"][0]["sha"] = BASE
        self.rules.append({"type": "required_linear_history"})
        self.assertFalse(batch.equivalent_speculation(self.q, data, self.tree))

    @patch.object(batch, "member_changes")
    def test_speculation_does_not_skip_factory_or_incompatible_prefix(self, changes):
        self.sources[0]["head"]["ref"] = "legal-factory/publish/fr-a"
        self.assertIsNone(batch.speculative_candidates(self.q, self.sources, "owner", self.predecessor, self.predicted, 4))
        changes.assert_not_called()
        self.sources[0]["head"]["ref"] = "research/c"
        changes.side_effect = batch.Ineligible("conflict")
        self.assertIsNone(batch.speculative_candidates(self.q, self.sources, "owner", self.predecessor, self.predicted, 4))
        self.assertEqual(changes.call_count, 1)

    @patch.object(batch, "prepare_speculation", side_effect=RuntimeError("transient"))
    def test_optional_failure_does_not_repeat_or_stop_worker(self, prepare):
        with patch.object(batch, "_speculation_attempt", None):
            batch.maybe_speculate(self.q, self.active, self.sources, "owner", 4)
            batch.maybe_speculate(self.q, self.active, self.sources, "owner", 4)
        self.assertEqual(prepare.call_count, 1)

    @patch.object(batch, "prepare_speculation")
    def test_speculation_reconsiders_new_arrivals_but_is_bounded(self, prepare):
        with patch.object(batch, "_speculation_attempt", None):
            batch.maybe_speculate(self.q, self.active, self.sources[:1], "owner", 4)
            prepare.assert_not_called()
            batch.maybe_speculate(self.q, self.active, self.sources, "owner", 4)
            batch.maybe_speculate(self.q, self.active, self.sources, "owner", 4)
            self.assertEqual(prepare.call_count, 1)
            changed = self.sources + [source(5, OLD)]
            batch.maybe_speculate(self.q, self.active, changed, "owner", 4)
            self.assertEqual(prepare.call_count, 2)
            batch.maybe_speculate(self.q, self.active, changed + [source(6, BASE)], "owner", 4)
            self.assertEqual(prepare.call_count, 2)

    @patch.object(batch, "prepare_speculation")
    def test_factory_prefix_does_not_consume_speculative_attempt(self, prepare):
        with patch.object(batch, "_speculation_attempt", None):
            self.sources[0]["head"]["ref"] = "legal-factory/publish/fr-a"
            batch.maybe_speculate(self.q, self.active, self.sources, "owner", 4)
            self.assertIsNone(batch._speculation_attempt)
            prepare.assert_not_called()
            self.sources[0]["head"]["ref"] = "research/c"
            batch.maybe_speculate(self.q, self.active, self.sources, "owner", 4)
            prepare.assert_called_once()

    def test_bounded_pipeline_timing_model(self):
        # Measured 271 s source CI on PR 504/run 49720323849, reused as a
        # representative duration for both stages (not a measured group run).
        source_wait, combined_wait, batches = 271, 271, 4
        sequential = batches * (source_wait + combined_wait)
        pipelined = source_wait + combined_wait + (batches - 1) * (max(source_wait, combined_wait))
        self.assertEqual((sequential, pipelined), (2168, 1355))
        # Already-green sources: no speculative CI speedup is claimed.
        self.assertEqual(batches * combined_wait, combined_wait + (batches - 1) * max(0, combined_wait))


if __name__ == "__main__":
    unittest.main()
