import importlib.util
import pathlib
import tempfile
import unittest
import hashlib

spec = importlib.util.spec_from_file_location("backlog", pathlib.Path(__file__).with_name("legal-acquisition-backlog.py"))
b = importlib.util.module_from_spec(spec)
spec.loader.exec_module(b)


class BacklogTests(unittest.TestCase):
    def row(self, url, id_="test", **kw):
        return dict(id=id_, url=url, mode="fetch", authority="LEGISLATION", **kw)

    def test_discover_dated_manifests(self):
        with tempfile.TemporaryDirectory() as d:
            root = pathlib.Path(d)
            docs = root / "docs"
            docs.mkdir()
            for name in ("legal-acquisition-2026-12-16.json", "legal-acquisition-retry-2026-12-07.json", "legal-acquisition-backlog.json", "legal-acquisition-2026-12-16.json.bak"):
                (docs / name).write_text("{}")
            self.assertEqual([p.name for p in b.manifest_paths(root)], ["legal-acquisition-2026-12-16.json", "legal-acquisition-retry-2026-12-07.json"])

    def test_equivalent_original(self):
        a = self.row("https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32024L0869")
        c = self.row("https://publications.europa.eu/resource/celex/32024L0869?language=eng", "other")
        self.assertEqual(b.identity(a), b.identity(c))
        c["url"] = c["url"].replace("eng", "nld")
        self.assertNotEqual(b.identity(a), b.identity(c))
        c["url"] = "https://publications.europa.eu/resource/celex/02024L0869-20261201?language=eng"
        self.assertNotEqual(b.identity(a), b.identity(c))

    def test_belgian_versions(self):
        a = self.row("https://www.ejustice.just.fgov.be/eli/wet/2023/01/01/2023001234/justel")
        c = self.row(a["url"].replace("justel", "staatsblad"))
        self.assertNotEqual(b.identity(a), b.identity(c))

    def test_archive_and_priority(self):
        with tempfile.TemporaryDirectory() as d:
            root = pathlib.Path(d)
            (root / "legal-sources").mkdir()
            (root / "legal-sources/test.html").write_bytes(b"sample")
            digest = hashlib.sha256(b"sample").hexdigest()
            a = self.row("https://publications.europa.eu/resource/celex/32024L0869")
            r = dict(a, file="test.html", sha256=digest, status="VERIFIED")
            c = self.row("https://publications.europa.eu/resource/celex/32024L0870", "missing")
            rows, batch = b.build(root, [r], [a,c], {}, set(), {"missing":{"p1","p2"}}, set(), {}, "2026-12-15", 10)
            self.assertEqual(rows[0]["sourceIds"], ["missing"])
            self.assertEqual(len(batch), 1)
            self.assertEqual(rows[1]["status"], "SOURCE_NOT_INDEXED")
            (root / "legal-sources/test.html").write_bytes(b"bad")
            self.assertEqual(b.archive_state(root,r,{},set()), "ARCHIVE_INVALID")

    def test_retry_and_manual(self):
        self.assertEqual(b.failure_state({"k":{"nextAttempt":"2026-12-16"}}, "k", "2026-12-15"), "RETRY_DEFERRED")
        self.assertEqual(b.failure_state({"k":{"permanent":True}}, "k", "2026-12-15"), "MANUAL_FAILURE_REVIEW")
        a = self.row("https://example.org/a")
        a["mode"] = "manual"
        rows, batch = b.build(pathlib.Path("."), [], [a], {}, set(), {}, set(), {}, "2026-12-15", 10)
        self.assertEqual(rows[0]["status"], "MANUAL_REVIEW")
        self.assertFalse(batch)

    def test_alternate_location_after_failure(self):
        a = self.row("https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32024L0869")
        c = self.row("https://publications.europa.eu/resource/celex/32024L0869?language=eng")
        rows, _ = b.build(pathlib.Path("."), [], [a,c], {}, set(), {}, set(), {}, "2026-12-15", 10)
        state = {rows[0]["key"]: {"permanent":True, "failedLocations":[c["url"]]}}
        _, batch = b.build(pathlib.Path("."), [], [a,c], {}, set(), {}, set(), state, "2026-12-15", 10)
        self.assertEqual(batch[0]["url"], a["url"])

    def test_review_is_separate_from_index(self):
        with tempfile.TemporaryDirectory() as d:
            root = pathlib.Path(d)
            (root / "legal-sources").mkdir()
            (root / "legal-sources/test.html").write_bytes(b"sample")
            digest = hashlib.sha256(b"sample").hexdigest()
            row = self.row("https://example.org/a", file="test.html", sha256=digest)
            index = {"test":{"sha256":digest,"extraction":"EXTRACTED","passages":1}}
            self.assertEqual(b.archive_state(root,row,index,set()), "SOURCE_NOT_REVIEWED")
            self.assertEqual(b.archive_state(root,row,index,{("test",digest)}), "ARCHIVED_INDEXED_REVIEW_REFERENCED")


if __name__ == "__main__":
    unittest.main()
