"""Network-free integration tests for the targeted Git history fetch."""
import importlib.util
import os
from pathlib import Path
import subprocess
import tempfile
import unittest

spec = importlib.util.spec_from_file_location(
    "ci_history", Path(__file__).with_name("ci-history.py")
)
history = importlib.util.module_from_spec(spec)
spec.loader.exec_module(history)


def git(cwd, *args):
    return subprocess.check_output(["git", *args], cwd=cwd, text=True, stderr=subprocess.DEVNULL).strip()


class HistoryTests(unittest.TestCase):
    def test_event_base(self):
        sha = "a" * 40
        self.assertEqual(history.event_base("pull_request", {"pull_request": {"base": {"sha": sha}}}), sha)
        self.assertEqual(history.event_base("push", {"before": sha}), sha)
        self.assertEqual(history.event_base("merge_group", {"merge_group": {"base_sha": sha}}), sha)
        self.assertIsNone(history.event_base("workflow_dispatch", {}))
        for value in (None, "main", "0" * 40, "-x"):
            with self.assertRaises(ValueError):
                history.require_sha(value)

    def test_shallow_pr_with_advanced_main(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            origin = root / "origin"
            origin.mkdir()
            git(origin, "init", "-q", "-b", "main")
            git(origin, "config", "user.email", "ci@example.invalid")
            git(origin, "config", "user.name", "CI")

            def commit(path, content):
                (origin / path).write_text(content)
                git(origin, "add", path)
                git(origin, "commit", "-qm", path)
                return git(origin, "rev-parse", "HEAD")

            old = commit("base", "old")
            git(origin, "checkout", "-qb", "feature")
            head = commit("feature", "change")
            git(origin, "checkout", "-q", "main")
            main = commit("base", "new")
            git(origin, "checkout", "-qb", "synthetic")
            git(origin, "merge", "--no-ff", "-m", "synthetic", head)
            tested = git(origin, "rev-parse", "HEAD")
            git(origin, "checkout", "-qb", "unrelated", old)
            unrelated = commit("unrelated", "do not fetch")
            git(origin, "tag", "unrelated-tag")
            clone = root / "clone"
            git(root, "clone", "-q", "--depth=1", "--no-tags", "--branch=synthetic", origin.as_uri(), str(clone))
            self.assertEqual(git(clone, "rev-parse", "--is-shallow-repository"), "true")
            cwd = os.getcwd()
            try:
                os.chdir(clone)
                history.fetch_history("pull_request", {"pull_request": {"base": {"sha": old}}})
            finally:
                os.chdir(cwd)
            self.assertEqual(git(clone, "rev-parse", "HEAD"), tested)
            self.assertEqual(git(clone, "rev-parse", "--is-shallow-repository"), "false")
            self.assertEqual(git(clone, "rev-parse", "origin/main"), main)
            self.assertEqual(git(clone, "merge-base", old, tested), old)
            self.assertEqual(git(clone, "show", "-s", "--format=%P", tested).split(), [main, head])
            self.assertEqual(git(clone, "tag"), "")
            with self.assertRaises(subprocess.CalledProcessError):
                git(clone, "cat-file", "-e", unrelated)


if __name__ == "__main__":
    unittest.main()
