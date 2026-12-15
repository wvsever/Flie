#!/usr/bin/env python3
"""Synthetic regression fixtures; no network or archive required."""
import unittest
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

if __name__ == "__main__":
    unittest.main()
