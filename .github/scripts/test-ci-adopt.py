"""Tests for reusing the merge queue's CI verdict on main (ci-adopt.py)."""
import importlib.util
import pathlib
import subprocess
import tempfile
import unittest

HERE = pathlib.Path(__file__).resolve().parent
spec = importlib.util.spec_from_file_location("ci_adopt", HERE / "ci-adopt.py")
adopt = importlib.util.module_from_spec(spec)
spec.loader.exec_module(adopt)
REPO = "example/flie"


def run_git(root, *args):
    return subprocess.check_output(["git", "-C", str(root), *args], text=True).strip()


class Repo:
    """A main line and a PR branch, merged the way the queue merges them."""

    def __init__(self, root):
        self.root = root
        run_git(root, "init", "-q", "-b", "main")
        run_git(root, "config", "user.email", "ci@example.invalid")
        run_git(root, "config", "user.name", "CI")
        self.write("a.txt", "one")
        self.before = self.commit("base")

    def write(self, name, text):
        (self.root / name).write_text(text)
        run_git(self.root, "add", name)

    def commit(self, message):
        run_git(self.root, "commit", "-q", "-m", message)
        return run_git(self.root, "rev-parse", "HEAD")

    def git(self, *args):
        return run_git(self.root, *args)


def event(before, after, forced=False):
    return {"before": before, "after": after, "forced": forced}


def ci_run(head, **changes):
    run = {"id": 7, "head_sha": head, "path": ".github/workflows/ci.yml", "event": "pull_request",
           "head_branch": "claude/x", "head_repository": {"full_name": REPO}, "repository": {"full_name": REPO},
           "status": "completed", "conclusion": "success"}
    run.update(changes)
    return run


def jobs(names, conclusion="success"):
    return [{"name": name, "conclusion": conclusion, "run_attempt": 1} for name in names]


FULL = list(adopt.REUSABLE["full"]) + [adopt.AGGREGATE]


class MergeIdentityTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.repo = Repo(pathlib.Path(self.tmp.name))

    def tearDown(self):
        self.tmp.cleanup()

    def merged(self, synced=True):
        r = self.repo
        r.git("checkout", "-q", "-b", "pr")
        r.write("b.txt", "pr")
        head = r.commit("pr change")
        r.git("checkout", "-q", "main")
        if not synced:
            r.write("c.txt", "main moved")
            r.before = r.commit("main moved")
        r.git("merge", "-q", "--no-ff", "--no-edit", "pr")
        return head, r.git("rev-parse", "HEAD")

    def identity(self, ev):
        return adopt.merge_identity(ev, self.repo.git)

    def test_synced_merge_is_verified(self):
        head, after = self.merged()
        self.assertEqual(self.identity(event(self.repo.before, after)), (head, "VERIFIED_MERGE"))

    def test_merge_onto_moved_main_is_refused(self):
        # The PR head did not contain main: its tested tree is not the merged tree.
        _, after = self.merged(synced=False)
        self.assertEqual(self.identity(event(self.repo.before, after))[0], None)

    def test_forced_new_or_direct_pushes_are_refused(self):
        _, after = self.merged()
        self.assertEqual(self.identity(event(self.repo.before, after, forced=True)),
                         (None, "PUSH_FORCED_OR_INVALID"))
        self.assertEqual(self.identity(event("0" * 40, after)), (None, "PUSH_NEW_OR_HEAD_MISMATCH"))
        self.assertEqual(self.identity(event(self.repo.before, self.repo.before)),
                         (None, "PUSH_NEW_OR_HEAD_MISMATCH"))
        self.repo.write("d.txt", "direct")
        direct = self.repo.commit("direct push")
        self.assertEqual(self.identity(event(after, direct)), (None, "NOT_A_MERGE_ONTO_PREVIOUS_MAIN"))

    def test_merge_with_changed_tree_is_refused(self):
        head, _ = self.merged()
        r = self.repo
        r.git("reset", "-q", "--hard", r.before)
        r.git("merge", "-q", "--no-ff", "--no-commit", "pr")
        r.write("e.txt", "extra")
        after = r.commit("merge with extra change")
        self.assertEqual(self.identity(event(r.before, after)), (None, "TREE_DIFFERS_FROM_PR_HEAD"))


class DecisionTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        r = self.repo = Repo(pathlib.Path(self.tmp.name))
        r.git("checkout", "-q", "-b", "pr")
        r.write("b.txt", "pr")
        self.head = r.commit("pr change")
        r.git("checkout", "-q", "main")
        r.git("merge", "-q", "--no-ff", "--no-edit", "pr")
        self.event = event(r.before, r.git("rev-parse", "HEAD"))

    def tearDown(self):
        self.tmp.cleanup()

    def decide(self, runs, run_jobs, mode="full", browser=False):
        calls = []

        def gh(path):
            calls.append(path)
            if path.startswith("actions/workflows/ci.yml/runs?"):
                self.assertIn(f"head_sha={self.head}", path)
                return {"workflow_runs": runs}
            return {"jobs": run_jobs}
        return adopt.decide(self.event, mode, browser, REPO, self.repo.git, gh), calls

    def test_adopts_passing_pull_request_run(self):
        (result, reason), _ = self.decide([ci_run(self.head)], jobs(FULL))
        self.assertEqual((result, reason), (7, "ADOPTED"))

    def test_adopts_branch_dispatch_run(self):
        (result, _), _ = self.decide([ci_run(self.head, event="workflow_dispatch")], jobs(FULL))
        self.assertEqual(result, 7)

    def test_skipped_or_missing_job_prevents_adoption(self):
        names = list(FULL)
        skipped = jobs(names[1:]) + jobs(names[:1], "skipped")
        self.assertEqual(self.decide([ci_run(self.head)], skipped)[0], (None, "NO_PASSING_RUN_FOR_PR_HEAD"))
        self.assertEqual(self.decide([ci_run(self.head)], jobs(names[1:]))[0][0], None)

    def test_browser_shards_are_required_when_main_selects_them(self):
        self.assertEqual(self.decide([ci_run(self.head)], jobs(FULL), browser=True)[0][0], None)
        self.assertEqual(self.decide([ci_run(self.head)], jobs(FULL + list(adopt.BROWSER)), browser=True)[0][0], 7)

    def test_latest_attempt_of_a_job_decides(self):
        rerun = jobs(FULL[1:]) + [{"name": FULL[0], "conclusion": "failure", "run_attempt": 1},
                                  {"name": FULL[0], "conclusion": "success", "run_attempt": 2}]
        self.assertEqual(self.decide([ci_run(self.head)], rerun)[0][0], 7)
        failed = jobs(FULL[1:]) + [{"name": FULL[0], "conclusion": "success", "run_attempt": 1},
                                   {"name": FULL[0], "conclusion": "failure", "run_attempt": 2}]
        self.assertEqual(self.decide([ci_run(self.head)], failed)[0][0], None)

    def test_untrusted_runs_are_ignored(self):
        for changes in ({"conclusion": "failure"}, {"status": "in_progress"}, {"event": "push"},
                        {"event": "workflow_dispatch", "head_branch": "main"}, {"path": ".github/workflows/x.yml"},
                        {"head_repository": {"full_name": "fork/flie"}}, {"head_sha": "f" * 40}, {"id": "7"}):
            with self.subTest(changes=changes):
                (result, reason), calls = self.decide([ci_run(self.head, **changes)], jobs(FULL))
                self.assertEqual((result, reason), (None, "NO_PASSING_RUN_FOR_PR_HEAD"))
                self.assertEqual(len(calls), 1)

    def test_reduced_modes_reuse_nothing(self):
        for mode in ("legal", "queue-tooling", "markdown", ""):
            (result, reason), calls = self.decide([ci_run(self.head)], jobs(FULL), mode=mode)
            self.assertEqual((result, reason, calls), (None, "NOTHING_TO_REUSE", []))
        (result, _), _ = self.decide([ci_run(self.head)], jobs([adopt.REUSABLE["legal-tooling"][0], adopt.AGGREGATE]),
                                     mode="legal-tooling")
        self.assertEqual(result, 7)


class WorkflowContractTests(unittest.TestCase):
    """ci.yml skips exactly the reusable jobs on adoption and its aggregate accounts for that."""

    def setUp(self):
        import yaml
        self.ci = yaml.safe_load((HERE.parent / "workflows" / "ci.yml").read_text())
        self.jobs = self.ci["jobs"]

    def test_reusable_names_match_jobs_and_their_skip_guard(self):
        guard = "needs.scope.outputs.adopted != 'true'"
        by_name = {}
        for key, job in self.jobs.items():
            name = job.get("name", key)
            if "matrix" in name:
                matrix = job["strategy"]["matrix"]
                if "suite" in matrix:
                    names = [name.replace("${{ matrix.suite }}", s) for s in matrix["suite"]]
                else:
                    names = [name.replace("${{ matrix.project }}", p).replace("${{ matrix.shard }}", str(n))
                             for p in matrix["project"] for n in matrix["shard"]]
            else:
                names = [name]
            for n in names:
                by_name[n] = key
        reusable = set(adopt.REUSABLE["full"]) | set(adopt.REUSABLE["legal-tooling"]) | set(adopt.BROWSER)
        for name in reusable:
            self.assertIn(name, by_name)
            self.assertIn(guard, self.jobs[by_name[name]]["if"])
        for key in ("scope", "format", "frontend", "legal_index"):
            self.assertNotIn(guard, self.jobs[key].get("if", ""))
        self.assertIn(adopt.AGGREGATE, by_name)

    def test_adoption_step_marker_and_aggregate(self):
        scope = self.jobs["scope"]
        self.assertEqual(scope["permissions"], {"contents": "read", "actions": "read"})
        step = next(s for s in scope["steps"] if s.get("id") == "adopt")
        self.assertEqual(step["if"], "github.event_name == 'push' && github.ref == 'refs/heads/main'")
        self.assertIn("ci-adopt.py decide", step["run"])
        marker = self.jobs["adopted"]
        self.assertEqual(marker["name"], "Reuse merge-queue CI result")
        self.assertEqual(marker["if"], "needs.scope.outputs.adopted == 'true'")
        self.assertEqual(marker["permissions"], {})
        verify = self.jobs["verify"]
        self.assertIn("adopted", verify["needs"])
        run = verify["steps"][0]["run"]
        self.assertIn('"$ADOPTED" == true && "$job" != FRONTEND && "$job" != LEGAL_INDEX', run)


if __name__ == "__main__":
    unittest.main()
