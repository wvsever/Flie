#!/usr/bin/env python3
"""Synthetic regression fixtures; no network or archive required."""
import unittest
import pathlib
import json
import tempfile
from legalfactory import source_dependencies as d

ROW = {"source": "a", "sourceSha256": "a"*64, "id": "p-"+"a"*24,
       "article": "Art. 7", "locator": "line 7"}

class Discovery(unittest.TestCase):
    def test_amendment_and_missing(self):
        edges = d.scan_passage(ROW, "Artikel 4 van de wet van 5 december 1968 wordt vervangen.")
        e = next(e for e in edges if e["relationship"] == "REPLACES")
        self.assertEqual(e["targetKey"], "act:1968-12-05")
        self.assertEqual(e["targetProvision"], "Artikel 4")
        self.assertEqual(d.resolve(e, {}, {})["target"]["resolution"], "TARGET_NOT_IN_REGISTRY")

    def test_ambiguous_version(self):
        sources = [{"id": x, "authority": "LEGISLATION", "title": "Regulation (EU) 2024/1689", "file": x}
                   for x in ("a", "b")]
        e = d.scan_passage(ROW, "Regulation (EU) 2024/1689")[0]
        self.assertEqual(d.resolve(e, d.alias_index(sources), {s["id"]: s for s in sources})
                         ["target"]["resolution"], "UNRESOLVED_SOURCE_IDENTITY")

    def test_no_alias_from_amending_title(self):
        s = {"id": "x", "authority": "LEGISLATION",
             "title": "Act of 1 January 2020 amending Act of 5 December 1968"}
        self.assertNotIn("act:1968-12-05", d.alias_index([s]))

    def test_citation_not_automatically_material(self):
        e = d.resolve(d.scan_passage(ROW, "See article 4.")[0], {}, {"a": {"file": "a"}})
        p = {"id": "lk-test", "evidence": [{"id": "e1", "sourceId": "a", "sourceSha256": "a"*64,
                                          "passageId": ROW["id"], "quote": "See article 4."}]}
        self.assertEqual(d.project([e], [p])[0]["candidates"][0]["materiality"], "UNKNOWN")
        p["evidence"][0]["sourceSha256"] = "b"*64
        self.assertEqual(d.project([e], [p])[0]["candidates"], [])

    def test_dates_and_transition(self):
        self.assertEqual(d.scan_passage(ROW, "Deze wet treedt in werking op 1 januari 2027.")[0]["relationship"],
                         "COMMENCEMENT")
        self.assertEqual(d.scan_passage(ROW, "Dispositions transitoires applicables.")[0]["relationship"], "TRANSITIONAL")

    def test_external_unknown(self):
        e = d.scan_passage(ROW, "Article 4 du code inconnu.")[0]
        self.assertIsNone(e["targetKey"])

    def test_digest_cache_and_change(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = pathlib.Path(tmp)
            archive = root / "legal-sources"
            archive.mkdir()
            path = archive / "a.txt"
            path.write_text("Art. 7.\nOvereenkomstig artikel 4.\n", encoding="utf-8")
            source = {"id": "a", "file": "a.txt", "authority": "LEGISLATION",
                      "status": "VERIFIED", "sha256": d.digest(path.read_bytes())}
            cache = root / "cache"
            first, state, hit = d.scan_source(root, source, cache)
            self.assertEqual(state, "EXTRACTED")
            self.assertFalse(hit)
            self.assertTrue(first)
            second, _, hit = d.scan_source(root, source, cache)
            self.assertTrue(hit)
            self.assertEqual(first, second)
            path.write_text("Art. 7.\nOvereenkomstig artikel 8.\n", encoding="utf-8")
            with self.assertRaises(ValueError):
                d.scan_source(root, source, cache)
            source["sha256"] = d.digest(path.read_bytes())
            third, _, hit = d.scan_source(root, source, cache)
            self.assertFalse(hit)
            self.assertNotEqual(first, third)

    def test_provision_and_jurisdiction(self):
        sources = {
            "a": {"title": "Flemish government decree of 1 January 2020", "file": "a"},
            "b": {"title": "Royal decree of 1 January 2010", "file": "b"},
        }
        edge = d.scan_passage(ROW, "Overeenkomstig artikel 4 van het koninklijk besluit van 1 januari 2010.")[0]
        out = d.resolve(edge, {"royal-decree:2010-01-01": {"b"}}, sources,
                        lambda sid: {("article", "4"): ["p-example"]})
        self.assertEqual(out["target"]["candidatePassageIds"], ["p-example"])
        self.assertEqual(out["jurisdictionInteraction"]["type"], "REGIONAL_FEDERAL")

    def test_exact_paragraph_candidate(self):
        edge = d.scan_passage(ROW, "Overeenkomstig artikel 4 § 2 van de wet van 5 december 1968.")[0]
        self.assertEqual(edge["targetProvision"], "artikel 4 § 2")
        sources = {"a": {"file": "a"}, "b": {"file": "b"}}
        aliases = {"act:1968-12-05": {"b"}}
        catalog = {("article", "4"): ["p1", "p2"], ("article", "4", "§2"): ["p2"]}
        target = d.resolve(edge, aliases, sources, lambda sid: catalog)["target"]
        self.assertEqual(target["candidatePassageIds"], ["p2"])
        del catalog[("article", "4", "§2")]
        target = d.resolve(edge, aliases, sources, lambda sid: catalog)["target"]
        self.assertEqual(target["provisionResolution"], "TARGET_PROVISION_NOT_INDEXED")
        self.assertEqual(target["candidatePassageIds"], [])
        target = d.resolve(edge, aliases, sources, lambda sid: None)["target"]
        self.assertEqual(target["provisionResolution"], "TARGET_PROVISION_INDEX_UNVERIFIED")

    def test_compact_index_snapshot_binding(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = pathlib.Path(tmp)
            archive = root / "legal-sources"
            archive.mkdir()
            path = archive / "a.txt"
            path.write_text("Art. 4.\n§ 2. Example.\n", encoding="utf-8")
            source = {"id": "a", "file": "a.txt", "authority": "LEGISLATION",
                      "status": "VERIFIED", "extraction": "EXTRACTED",
                      "sha256": d.digest(path.read_bytes())}
            blocks, _, _ = d.idx.load_source(root, source)
            rows = d.idx.passages(source, blocks)
            self.assertTrue(rows)
            source["passages"] = len(rows)
            index = root / "docs/legal-knowledge/generated/passages/a.jsonl"
            index.parent.mkdir(parents=True)
            index.write_text("\n".join(json.dumps({k: v for k, v in row.items()
                                                  if k not in d.idx.PASSAGE_DROPPED})
                                       for row in rows) + "\n", encoding="utf-8")
            self.assertIsNotNone(d.provision_catalog(root, source))
            source["passages"] += 1
            self.assertIsNone(d.provision_catalog(root, source))
            source["passages"] -= 1
            path.write_text("Art. 4.\n§ 2. Changed.\n", encoding="utf-8")
            self.assertIsNone(d.provision_catalog(root, source))
            source["sha256"] = d.digest(path.read_bytes())
            self.assertIsNone(d.provision_catalog(root, source))
            source["extraction"] = "EXTRACTED_WITH_GAPS"
            self.assertIsNone(d.provision_catalog(root, source))

if __name__ == "__main__":
    unittest.main()
