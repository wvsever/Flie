"""Synthetic reviewed-import authorization tests, executed on hosted CI."""
import hashlib
import importlib.util
import json
from pathlib import Path
import subprocess
import tempfile
import unittest

_spec = importlib.util.spec_from_file_location(
    "reviewed_import_policy", Path(__file__).with_name("merge-queue-reviewed-import.py"))
m = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(m)

REPO = "example/Flie"
BASE = "a" * 40
TREE = "b" * 40
PATCH = b"synthetic reviewed import patch"
PATCH_HASH = hashlib.sha256(PATCH).hexdigest()


def pull():
    return {"number": 123,
            "user": {"login": "github-actions[bot]", "type": "Bot", "id": 41898282},
            "head": {"ref": m.PREFIX + BASE + "-" + PATCH_HASH[:24],
                     "sha": "c" * 40, "repo": {"full_name": REPO}},
            "base": {"ref": "main"},
            "body": (f"Preparation: https://github.com/{REPO}/actions/runs/123\n"
                     f"Artifact: 456\nBase: {BASE}\nTree: {TREE}\nPatch SHA-256: {PATCH_HASH}\n")}


def report_fixture():
    raw_hash = "e" * 64
    source = {"id": "act-a", "authority": "LEGISLATION", "format": "html",
              "status": "VERIFIED", "legalForce": "UNVERIFIED", "rawSha256": raw_hash,
              "review": {"decision": "APPROVE_ARCHIVE", "reviewer": "synthetic",
                         "reviewedSha256": raw_hash, "checks": dict.fromkeys(m.CHECKS, "PASS")}}
    manifest = json.dumps({"schemaVersion": "1.0.0", "artifactName": "legal-source-candidates",
                           "runId": "456", "artifactId": "789", "sources": [source]}).encode()
    report = {"schemaVersion": "1.0.0", "status": m.READY, "baseCommit": BASE,
              "patchSha256": PATCH_HASH, "archivePublished": False, "legalForceVerified": False,
              "findingsClosed": 0, "sources": [
                  {"sourceId": "act-a", "status": m.READY, "rawSha256": raw_hash,
                   "manifestPath": "docs/legal-acquisition-reviewed-fixture.json",
                   "manifestSha256": hashlib.sha256(manifest).hexdigest(), "artifactSha256": "f" * 64,
                   "runId": "456", "artifactId": "789"}],
              "indexedSources": [{"sourceId": "act-a", "archiveSha256": raw_hash, "passages": 1}]}
    return report, manifest


class ReviewedImportAdmissionTests(unittest.TestCase):
    def test_exact_bot_and_body_binding(self):
        pr = pull()
        self.assertEqual(m.bindings(pr, REPO), (123, 456, BASE, TREE, PATCH_HASH))
        for user in ({"login": "someone", "type": "Bot", "id": 41898282},
                     {"login": "github-actions[bot]", "type": "User", "id": 41898282},
                     {"login": "github-actions[bot]", "type": "Bot", "id": 42}):
            self.assertFalse(m.candidate(dict(pr, user=user), REPO))
        self.assertFalse(m.candidate(dict(pr, head=dict(pr["head"], repo={"full_name": "fork/repo"})), REPO))
        with self.assertRaises(ValueError):
            m.bindings(dict(pr, body=pr["body"] + "Tree: " + TREE + "\n"), REPO)
        with self.assertRaises(ValueError):
            m.bindings(dict(pr, body=pr["body"].replace(PATCH_HASH, "d" * 64)), REPO)

    def test_only_successful_same_repository_main_preparations(self):
        run = {"id": 123, "path": m.WORKFLOW, "head_branch": "main", "head_sha": BASE,
               "head_repository": {"full_name": REPO}, "status": "completed",
               "conclusion": "success", "event": "push"}
        artifact = {"name": m.ARTIFACT, "id": 456, "expired": False,
                    "digest": "sha256:" + "d" * 64, "size_in_bytes": 100}
        listing = {"total_count": 1, "artifacts": [artifact]}
        self.assertEqual(m.verified_metadata(run, listing, REPO, 123, 456, BASE), artifact)
        for override in ({"event": "pull_request"}, {"head_sha": TREE}, {"conclusion": "failure"},
                         {"head_repository": {"full_name": "fork/Flie"}}, {"path": "other.yml"}):
            with self.assertRaises(ValueError):
                m.verified_metadata(dict(run, **override), listing, REPO, 123, 456, BASE)
        with self.assertRaises(ValueError):
            m.verified_metadata(run, dict(listing, total_count=2), REPO, 123, 456, BASE)
        with self.assertRaises(ValueError):
            m.verified_metadata(run, listing, REPO, 123, 999, BASE)

    def test_current_review_manifest_and_patch_binding(self):
        report, manifest = report_fixture()
        self.assertEqual(m.review_bindings(report, PATCH, BASE, PATCH_HASH, TREE,
                                            lambda path, base: manifest), {"act-a": "html"})
        with self.assertRaisesRegex(ValueError, "REVIEW_MANIFEST_CHANGED"):
            m.review_bindings(report, PATCH, BASE, PATCH_HASH, TREE, lambda path, base: manifest + b" ")
        with self.assertRaisesRegex(ValueError, "INVALID_PREPARATION_REPORT"):
            m.review_bindings(report, b"changed", BASE, PATCH_HASH, TREE, lambda path, base: manifest)
        with self.assertRaisesRegex(ValueError, "INVALID_PREPARATION_REPORT"):
            m.review_bindings(dict(report, legalForceVerified=True), PATCH, BASE, PATCH_HASH, TREE,
                              lambda path, base: manifest)

    def test_generated_path_contract_matches_publisher(self):
        spec = importlib.util.spec_from_file_location(
            "reviewed_import_publisher", Path(__file__).with_name("publish-reviewed-legal-import.py"))
        publisher = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(publisher)
        self.assertEqual(m.GENERATED.pattern, publisher.GENERATED.pattern)
        for name in ("coverage.json", "sources.jsonl", "README.md", "passages/act-a.jsonl",
                     "sources/act-a.md", "topics/employment.md"):
            self.assertIsNotNone(m.GENERATED.fullmatch("docs/legal-knowledge/generated/" + name))
        for name in ("coverage.json.bak", "coverage.py", "other.json", "nested/coverage.json"):
            self.assertIsNone(m.GENERATED.fullmatch("docs/legal-knowledge/generated/" + name))

    def test_full_tree_replay_and_synchronized_head(self):
        # Actual synthetic Git objects; no network, real repository changes or CI shortcuts.
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            def git(*args):
                return subprocess.check_output(["git", "-C", str(root), *args],
                                               stderr=subprocess.DEVNULL, timeout=30)
            def write(path, content):
                target = root / path
                target.parent.mkdir(parents=True, exist_ok=True)
                target.write_text(content)
            git("init", "-b", "main")
            git("config", "user.name", "Synthetic")
            git("config", "user.email", "synthetic@example.invalid")
            git("config", "uploadpack.allowFilter", "true")
            git("config", "uploadpack.allowAnySHA1InWant", "true")
            for path in m.BASE_FILES:
                write(path, "old\n")
            write("docs/legal-knowledge/generated/coverage.json", '{"count": 0}\n')
            git("add", ".")
            git("commit", "-m", "base")
            original = git("rev-parse", "HEAD").decode().strip()
            git("checkout", "-b", "prepared")
            for path in m.BASE_FILES:
                write(path, "old\nnew\n")
            write("legal-sources/act-a.html", "<html>synthetic</html>\n")
            write("docs/legal-knowledge/generated/passages/act-a.jsonl", "{}\n")
            write("docs/legal-knowledge/generated/coverage.json", '{"count": 1}\n')
            git("add", ".")
            git("commit", "-m", "prepared")
            prepared = git("rev-parse", "HEAD").decode().strip()
            tree = git("rev-parse", "HEAD^{tree}").decode().strip()
            patch = git("diff", "--binary", original, prepared)
            declared = sorted(m.BASE_FILES | {"legal-sources/act-a.html",
                                                "docs/legal-knowledge/generated/passages/act-a.jsonl",
                                                "docs/legal-knowledge/generated/coverage.json"})
            git("checkout", "main")
            write("unrelated.txt", "independent main change\n")
            git("add", ".")
            git("commit", "-m", "unrelated")
            base = git("rev-parse", "HEAD").decode().strip()
            git("merge", "--no-ff", "prepared", "-m", "sync")
            head = git("rev-parse", "HEAD").decode().strip()
            write("legal-sources/act-a.html", "<html>tampered</html>\n")
            git("add", ".")
            git("commit", "-m", "tamper")
            tampered = git("rev-parse", "HEAD").decode().strip()
            git("checkout", "-b", "overlapping", base)
            write("docs/legal-knowledge/generated/coverage.json", '{"count": 7}\n')
            git("add", ".")
            git("commit", "-m", "main regenerates a file of the import")
            overlapping = git("rev-parse", "HEAD").decode().strip()
            store = m._git.GitStore(root.as_uri(), max_files=300)
            try:
                m.verify_tree(store, original, tree, original, prepared, patch, declared, {"act-a": "html"})
                m.verify_tree(store, original, tree, base, head, patch, declared, {"act-a": "html"})
                self.assertEqual(m.overwritten_paths(store, original, tree, base), [])
                self.assertEqual(m.overwritten_paths(store, original, tree, overlapping),
                                 ["docs/legal-knowledge/generated/coverage.json"])
                with self.assertRaisesRegex(ValueError, "CURRENT_HEAD_DIFFERS_FROM_PREPARED_PATCH"):
                    m.verify_tree(store, original, tree, base, tampered, patch, declared, {"act-a": "html"})
                with self.assertRaises(ValueError):
                    m.verify_tree(store, original, tree, base, head, b"not a patch", declared, {"act-a": "html"})
                with self.assertRaises(ValueError):
                    m.verify_tree(store, original, tree, base, head, patch, declared[:-1], {"act-a": "html"})
            finally:
                store.close()


if __name__ == "__main__":
    unittest.main()
