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

    def test_explicit_identifiers_and_supported_eli(self):
        for citation, key in [
            ("NUMAC : 2013a11134", "numac:2013A11134"),
            ("CELEX:32016R0679", "celex:32016R0679"),
            ("CELEX:02004R0883-20190731", "celex:02004R0883-20190731"),
            ("https://www.ejustice.just.fgov.be/eli/wet/2013/02/28/2013A11134/justel", "numac:2013A11134"),
            ("https://eur-lex.europa.eu/eli/reg/2016/679/oj/nld", "celex:32016R0679"),
            ("https://eur-lex.europa.eu/legal-content/NL/TXT/?uri=CELEX:02004R0883-20190731", "celex:02004R0883-20190731"),
        ]:
            with self.subTest(citation=citation):
                refs = d.identities(citation)
                self.assertEqual(refs, [(0, len(citation), key)])
                self.assertEqual(d.scan_passage(ROW, citation)[0]["targetKey"], key)
        self.assertEqual(d.identities("2013A11134 and 32016R0679"), [])
        self.assertEqual(d.identities("CELEX:02004R0883"), [])
        self.assertIsNone(d.publisher_key("https://example.org/eli/reg/2016/679/oj"))
        self.assertIsNone(d.publisher_key("https://eur-lex.europa.eu/eli/reg/2016/679/unknown"))

    def test_manifest_aliases_keep_versions_and_languages_separate(self):
        sources = [
            {"id": sid, "authority": "LEGISLATION", "file": sid, "sha256": sid}
            for sid in ("original-nl", "original-fr", "consolidated", "stale")
        ]
        rows = [dict(s, url=url) for s, url in zip(sources, [
            "https://eur-lex.europa.eu/eli/reg/2004/883/oj/nld",
            "https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32004R0883",
            "https://eur-lex.europa.eu/legal-content/NL/TXT/?uri=CELEX:02004R0883-20190731",
            "https://eur-lex.europa.eu/legal-content/NL/TXT/?uri=CELEX:32004R0883",
        ])]
        rows[-1]["sha256"] = "changed"
        aliases = d.alias_index(sources, rows)
        self.assertEqual(aliases["celex:32004R0883"], {"original-nl", "original-fr"})
        self.assertEqual(aliases["celex:02004R0883-20190731"], {"consolidated"})
        edge = d.scan_passage(ROW, "CELEX:32004R0883")[0]
        self.assertEqual(d.resolve(edge, aliases, {s["id"]: s for s in sources})
                         ["target"]["resolution"], "UNRESOLVED_SOURCE_IDENTITY")
        self.assertNotIn("celex:32004R0883", d.alias_index([
            {"id": "misleading", "authority": "LEGISLATION", "title": "CELEX:32004R0883 amending another act"}
        ]))


class ProvisionTimelineTests(unittest.TestCase):
    def setUp(self):
        from legalfactory import provision_timeline as t
        self.t = t
        self.source = {"sha256": "a"*64, "authority": "LEGISLATION", "status": "VERIFIED"}
        self.registry = {"a": self.source}
        self.row = {"source": "a", "sourceSha256": "a"*64, "id": "p-example",
                    "article": "Art. 7", "locator": "line 7", "versionId": "",
                    "authority": "LEGISLATION", "status": "VERIFIED", "text": "Synthetic"}
        self.snapshots = {"p-example": self.row}
        self.ref = t.binding(self.row)
        self.scope = {"level": "PROVISION", "instrumentId": "a", "target": self.ref,
                      "actor": None, "conditions": None}
        self.event = {"kind": "APPLICATION", "date": "2027-01-01", "until": None,
                      "evidence": [self.ref], "related": None, "uncertainty": None,
                      "rationale": "Synthetic fixture only"}
        self.timeline = {"schemaVersion": t.VERSION, "scope": self.scope,
                         "events": [self.event]}

    def project(self, scope=None):
        return self.t.project(self.timeline, self.scope if scope is None else scope,
                              self.registry, self.snapshots, "2026-12-31", "2027-01-01")

    def test_exact_boundary_and_no_approval(self):
        result = self.project()
        self.assertEqual(result["crossedBoundaries"], ["2027-01-01"])
        self.assertEqual(result["legalApplicability"], "UNKNOWN")
        self.assertFalse(result["assessmentReuseAuthorized"])
        same = self.t.project(self.timeline, self.scope, self.registry, self.snapshots,
                              "2027-01-01", "2027-01-01")
        self.assertEqual(same["crossedBoundaries"], [])

    def test_no_scope_inheritance(self):
        for scope in (dict(self.scope, level="INSTRUMENT"),
                      dict(self.scope, level="ACTOR", actor="employer", conditions="example facts")):
            result = self.project(scope)
            self.assertFalse(result["exactScope"])
            self.assertEqual(result["events"], [])
            self.assertIn("SCOPE_EQUIVALENCE_UNVERIFIED", result["reasons"])

    def test_tampered_snapshot_and_version(self):
        for key, value in (("text", "modified"), ("versionId", "new"), ("article", "Art. 8"),
                           ("sourceSha256", "b"*64), ("status", "UNKNOWN")):
            old = self.row[key]
            self.row[key] = value
            with self.assertRaises(ValueError):
                self.project()
            self.row[key] = old

    def test_missing_and_unverified_sources(self):
        self.source["status"] = "UNKNOWN"
        with self.assertRaises(ValueError):
            self.project()
        self.source["status"] = "VERIFIED"
        self.snapshots.clear()
        with self.assertRaises(ValueError):
            self.project()

    def test_all_event_kinds_order_and_conflicts(self):
        events = [dict(self.event, kind=k, related=self.ref if k in {"AMENDMENT", "IMPLEMENTING"} else None,
                       until="2027-02-01" if k in {"SUSPENSION", "TRANSITIONAL"} else None)
                  for k in sorted(self.t.KINDS)]
        events.append(dict(self.event, date="2027-02-01"))
        self.timeline["events"] = events
        first = self.project()
        self.timeline["events"] = list(reversed(events))
        self.assertEqual(first, self.project())
        self.assertIn("CONFLICTING_BOUNDARY_CANDIDATES", first["reasons"])

    def test_unknown_and_malformed_dates(self):
        self.event.update(date=None, uncertainty="Missing authoritative date")
        self.assertIn("UNRESOLVED_EVENT", self.project()["reasons"])
        self.event["uncertainty"] = None
        with self.assertRaises(ValueError):
            self.project()
        self.event["date"] = "2027-02-30"
        with self.assertRaises(ValueError):
            self.project()

    def test_transition_and_implementing_reference(self):
        self.event.update(kind="TRANSITIONAL", until=None)
        with self.assertRaises(ValueError):
            self.project()
        self.event["uncertainty"] = "End unknown"
        self.assertIn("UNRESOLVED_EVENT", self.project()["reasons"])
        self.event.update(kind="IMPLEMENTING", uncertainty=None)
        with self.assertRaises(ValueError):
            self.project()
        self.event["related"] = self.ref
        self.assertFalse(self.project()["assessmentReuseAuthorized"])

    def test_duplicates_and_empty_evidence(self):
        self.timeline["events"].append(dict(self.event))
        with self.assertRaises(ValueError):
            self.project()
        self.timeline["events"].pop()
        self.event["evidence"] = []
        with self.assertRaises(ValueError):
            self.project()


if __name__ == "__main__":
    unittest.main()
