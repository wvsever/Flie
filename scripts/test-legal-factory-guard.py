#!/usr/bin/env python3
"""Tests of the review factory change guard on a synthetic git repository. One case per rule, pass and fail."""
import json
import pathlib
import subprocess
import sys
import tempfile
import unittest

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from legalfactory import guard, queue  # noqa: E402

PROPS = pathlib.Path(queue.PROP_DIR)
RESULTS = pathlib.Path(queue.RESULTS)


def pid(n):
    return f"lk-{n:08x}-0000-4000-8000-000000000000"


def digest(record):
    return queue.review_module().proposition_digest(record)


def record(n, claim="original", **extra):
    base = {"id": pid(n), "claim": claim, "evidence": [], "review": None}
    base.update(extra)
    return base


def result(name, items, phase="IMPROVEMENT", blocked=()):
    return {"packageId": "lp-" + "0" * 24, "phase": phase, "items": items,
            "blocked": [{"propositionId": b} for b in blocked], "name": name}


def item(n, before, after):
    return {"propositionId": pid(n), "inputSha256": before, "outputSha256": after}


class GuardTest(unittest.TestCase):
    def setUp(self):
        self.dir = tempfile.TemporaryDirectory()
        self.root = pathlib.Path(self.dir.name)
        self.git("init", "-q", "-b", "main")
        (self.root / PROPS).mkdir(parents=True)
        (self.root / RESULTS).mkdir(parents=True)

    def tearDown(self):
        self.dir.cleanup()

    def git(self, *args):
        subprocess.run(["git", "-c", "user.name=t", "-c", "user.email=t@example.invalid", *args], cwd=self.root,
                       check=True, capture_output=True)

    def write(self, path, data):
        (self.root / path).write_text(json.dumps(data, sort_keys=True, indent=1) + "\n")

    def prop(self, r):
        self.write(PROPS / f"{r['id']}.json", r)

    def res(self, name, data):
        self.write(RESULTS / name, data)

    def commit(self, message="c"):
        self.git("add", "-A")
        self.git("commit", "-q", "-m", message)

    def base(self, *records, results_=None):
        for r in records:
            self.prop(r)
        for name, data in (results_ or {}).items():
            self.res(name, data)
        self.commit("base")
        self.git("branch", "base")
        self.git("checkout", "-q", "-b", "change")

    def check(self, worktree=False):
        return guard.run(self.root, "base", worktree)[0]

    def rules(self, problems):
        return sorted({p[1] for p in problems})

    # (a) -------------------------------------------------------------------------------------------------
    def test_added_result_passes_and_existing_result_edit_rename_delete_fail(self):
        self.base(record(1), results_={"a.json": result("a", []), "b.json": result("b", []), "c.json": result("c", [])})
        self.res("new.json", result("new", []))
        self.commit()
        self.assertEqual(self.check(), [])
        self.res("a.json", result("a-edited", []))
        (self.root / RESULTS / "b.json").rename(self.root / RESULTS / "b2.json")
        (self.root / RESULTS / "c.json").unlink()
        self.commit()
        problems = self.check()
        self.assertEqual(self.rules(problems), ["a"])
        self.assertEqual(len(problems), 3)  # a.json edited, b.json renamed away (delete), c.json deleted

    def test_quality_assessment_history_is_append_only(self):
        folder=pathlib.Path("docs/legal-knowledge/review/assessments")
        (self.root/folder).mkdir(parents=True)
        self.write(folder/"qa-old.json",{"synthetic":"history"})
        self.base(record(1))
        self.write(folder/"qa-new.json",{"synthetic":"new"})
        self.commit()
        self.assertEqual(self.check(),[])
        self.write(folder/"qa-old.json",{"synthetic":"rewritten"})
        (self.root/folder/"qa-new.json").unlink()
        self.commit()
        self.assertEqual(self.rules(self.check()),["a"])
        self.assertEqual(len(self.check()),1)  # only base history is immutable against base

    def test_temporal_attestation_history_is_append_only(self):
        folder = pathlib.Path("docs/legal-knowledge/review/temporal-attestations")
        (self.root / folder).mkdir(parents=True)
        self.write(folder / "ta-old.json", {"synthetic": "history"})
        self.base(record(1))
        self.write(folder / "ta-new.json", {"synthetic": "new"})
        self.commit()
        self.assertEqual(self.check(), [])
        self.write(folder / "ta-old.json", {"synthetic": "rewritten"})
        self.commit()
        self.assertEqual(self.rules(self.check()), ["a"])
        (self.root / folder / "ta-old.json").unlink()
        self.commit()
        self.assertEqual(self.rules(self.check()), ["a"])

    def test_repair_history_is_append_only_and_invalid_addition_refused(self):
        from legalfactory import repair_publication
        folder = pathlib.Path(repair_publication.DIRECTORY)
        (self.root / folder).mkdir(parents=True)
        self.write(folder / "er-old.json", {"synthetic": "history"})
        self.base(record(1))
        self.write(folder / "er-new.json", {"synthetic": "invalid"})
        self.commit()
        self.assertEqual(self.rules(self.check()), ["a"])
        self.assertIn("invalid repair receipt", self.check()[0])
        (self.root / folder / "er-new.json").unlink()
        self.write(folder / "er-old.json", {"synthetic": "rewritten"})
        self.commit()
        self.assertEqual(self.rules(self.check()), ["a"])
        (self.root / folder / "er-old.json").unlink()
        self.commit()
        self.assertEqual(self.rules(self.check()), ["a"])

    def test_trial_results_are_immutable_but_never_authorize_proposition_changes(self):
        d0 = digest(record(1))
        d1 = digest(record(1, "edited"))
        trial = pathlib.Path(guard.TRIALS) / "2026-12-11" / "results"
        (self.root / trial).mkdir(parents=True)
        self.write(trial / "existing.json", result("existing", []))
        self.base(record(1), results_={"r.json": result("r", [item(1, d0, d0)], phase="INITIAL_REVIEW")})
        self.write(trial / "new.json", result("new", [item(1, d0, d1)]))
        self.commit()
        self.assertEqual(self.check(), [])
        self.prop(record(1, "edited"))
        self.write(trial / "existing.json", result("overwritten", []))
        self.commit()
        self.assertEqual(self.rules(self.check()), ["a", "c"])

    def test_worktree_mode_sees_uncommitted_changes(self):
        self.base(record(1), results_={"a.json": result("a", [])})
        self.assertEqual(self.check(worktree=True), [])
        self.res("a.json", result("changed", []))
        self.assertEqual(self.rules(self.check(worktree=True)), ["a"])
        self.assertEqual(self.check(), [])  # nothing committed

    # (b) -------------------------------------------------------------------------------------------------
    def test_proposition_deletion_fails(self):
        self.base(record(1), record(2))
        self.assertEqual(self.check(), [])
        (self.root / PROPS / f"{pid(2)}.json").unlink()
        self.commit()
        self.assertEqual(self.rules(self.check()), ["b"])

    # (c) -------------------------------------------------------------------------------------------------
    def test_digest_change_of_unreferenced_record_passes(self):
        self.base(record(1))
        self.prop(record(1, "edited"))
        self.commit()
        self.assertEqual(self.check(), [])

    def test_referenced_record_changed_without_improvement_fails(self):
        d0 = digest(record(1))
        self.base(record(1), results_={"r.json": result("r", [item(1, d0, d0)], phase="INITIAL_REVIEW")})
        self.prop(record(1, "edited"))
        self.commit()
        self.assertEqual(self.rules(self.check()), ["c"])

    def test_referenced_record_changed_with_matching_improvement_passes(self):
        d0, d1 = digest(record(1)), digest(record(1, "improved"))
        self.base(record(1), results_={"r.json": result("r", [item(1, d0, d0)], phase="INITIAL_REVIEW")})
        self.prop(record(1, "improved"))
        self.res("imp.json", result("imp", [item(1, d0, d1)]))
        self.commit()
        self.assertEqual(self.check(), [])

    def test_worktree_mode_counts_untracked_improvement_results(self):
        d0, d1 = digest(record(1)), digest(record(1, "improved"))
        self.base(record(1), results_={"r.json": result("r", [item(1, d0, d0)], phase="INITIAL_REVIEW")})
        self.prop(record(1, "improved"))
        self.res("imp.json", result("imp", [item(1, d0, d1)]))  # not added to git yet
        self.assertEqual(self.check(worktree=True), [])

    def test_two_step_improvement_chain_passes(self):
        d0, d1, d2 = (digest(record(1, c)) for c in ("original", "step", "final"))
        self.base(record(1), results_={"r.json": result("r", [item(1, d0, d0)], phase="INITIAL_REVIEW")})
        self.prop(record(1, "final"))
        self.res("imp1.json", result("1", [item(1, d0, d1)]))
        self.res("imp2.json", result("2", [item(1, d1, d2)]))
        self.commit()
        self.assertEqual(self.check(), [])

    def test_stale_improver_overwriting_a_newer_revision_fails(self):
        d0, d_new = digest(record(1)), digest(record(1, "newer, from main"))
        d_mine = digest(record(1, "mine"))
        self.base(record(1, "newer, from main"),
                  results_={"r.json": result("r", [item(1, d0, d0)], phase="INITIAL_REVIEW")})
        # the improver read d0 (before main moved on) and its output replaces the newer revision
        self.prop(record(1, "mine"))
        self.res("imp.json", result("imp", [item(1, d0, d_mine)]))
        self.commit()
        problems = self.check()
        self.assertEqual(self.rules(problems), ["c"])
        self.assertIn(d_new[:12], problems[0])

    def test_improvement_with_wrong_output_fails(self):
        d0 = digest(record(1))
        self.base(record(1), results_={"r.json": result("r", [item(1, d0, d0)], phase="INITIAL_REVIEW")})
        self.prop(record(1, "improved"))
        self.res("imp.json", result("imp", [item(1, d0, "f" * 64)]))
        self.commit()
        self.assertEqual(self.rules(self.check()), ["c"])

    def test_blocked_reference_counts_as_referenced(self):
        self.base(record(1), results_={"r.json": result("r", [], phase="INITIAL_REVIEW", blocked=[pid(1)])})
        self.prop(record(1, "edited"))
        self.commit()
        self.assertEqual(self.rules(self.check()), ["c"])

    def test_review_and_priority_changes_keep_the_digest_and_pass(self):
        d0 = digest(record(1))
        self.base(record(1), results_={"r.json": result("r", [item(1, d0, d0)], phase="INITIAL_REVIEW")})
        self.prop(record(1, priority="P0", lifecycle={"state": "ACTIVE"}))
        self.commit()
        self.assertEqual(self.check(), [])

    # (d) -------------------------------------------------------------------------------------------------
    def test_successors_and_replacement_relationships_cannot_be_removed(self):
        rel = [{"type": "SUPERSEDES", "target": pid(9)}, {"type": "DEPENDS_ON", "target": pid(8)}]
        self.base(record(1, lifecycle={"state": "SPLIT", "successorIds": [pid(3), pid(4)]}),
                  record(2, relationships=rel))
        self.prop(record(1, lifecycle={"state": "SPLIT", "successorIds": [pid(3), pid(4), pid(5)]}))  # adding is fine
        self.prop(record(2, relationships=rel + [{"type": "MERGED_FROM", "target": pid(7)}]))
        self.commit()
        self.assertEqual(self.check(), [])
        self.prop(record(1, lifecycle={"state": "SPLIT", "successorIds": [pid(3)]}))
        self.prop(record(2, relationships=[rel[1]]))  # removing DEPENDS_ON alone would be fine; SUPERSEDES is not
        self.commit()
        problems = self.check()
        self.assertEqual(self.rules(problems), ["d"])
        self.assertEqual(len(problems), 2)

    def test_removing_a_non_replacement_relationship_passes(self):
        self.base(record(2, relationships=[{"type": "DEPENDS_ON", "target": pid(8)}]))
        self.prop(record(2))
        self.commit()
        self.assertEqual(self.check(), [])

    # (e) -------------------------------------------------------------------------------------------------
    def review(self, r, sha=None):
        return {"decision": "RESEARCH_REVIEWED", "reviewer": "x", "propositionSha256": sha or digest(r)}

    def test_review_removal_and_replacement_rules(self):
        r = record(1)
        r_reviewed = dict(r, review=self.review(r))
        self.base(r_reviewed)
        self.prop(dict(r, review=None))
        self.commit()
        self.assertEqual(self.rules(self.check()), ["e"])  # removed
        self.git("reset", "-q", "--hard", "base")
        self.prop(dict(r_reviewed, review=dict(r_reviewed["review"], reviewer="y")))  # rewritten, still binds
        self.commit()
        self.assertEqual(self.rules(self.check()), ["e"])

    def test_stale_review_may_be_replaced_when_the_record_changed(self):
        r = record(1)
        self.base(dict(r, review=self.review(r)))
        edited = record(1, "edited")
        self.prop(dict(edited, review=self.review(edited)))
        self.commit()
        self.assertEqual(self.check(), [])  # unreferenced by results, review replaced for the new digest

    def test_stale_review_may_be_cleared_when_the_record_changed(self):
        r = record(1)
        self.base(dict(r, review=self.review(r)))
        self.prop(dict(record(1, "edited"), review=None))
        self.commit()
        self.assertEqual(self.check(), [])  # the old review no longer binds; it stays in git history

    def test_review_added_to_unreviewed_record_passes(self):
        r = record(1)
        self.base(r)
        self.prop(dict(r, review=self.review(r)))
        self.commit()
        self.assertEqual(self.check(), [])

    def test_second_opinion_removal_or_alteration_fails_and_addition_passes(self):
        op = {"reviewer": "a", "verdict": "AGREE"}
        r = record(1, secondOpinions=[op])
        self.base(r)
        self.prop(record(1, secondOpinions=[op, {"reviewer": "b", "verdict": "AGREE"}]))
        self.commit()
        self.assertEqual(self.check(), [])
        self.prop(record(1, secondOpinions=[dict(op, verdict="DISAGREE")]))
        self.commit()
        self.assertEqual(self.rules(self.check()), ["e"])
        self.prop(record(1))
        self.commit()
        self.assertEqual(self.rules(self.check()), ["e"])

    # plumbing --------------------------------------------------------------------------------------------
    def test_unknown_base_is_an_error_not_a_pass(self):
        self.base(record(1))
        with self.assertRaises(guard.GuardError):
            guard.run(self.root, "origin/does-not-exist")

    def test_unrelated_files_are_ignored(self):
        self.base(record(1))
        (self.root / "other.txt").write_text("x")
        self.commit()
        problems, checked = guard.run(self.root, "base")
        self.assertEqual((problems, checked), ([], 1))


if __name__ == "__main__":
    unittest.main()
