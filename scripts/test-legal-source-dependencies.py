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

    def test_projection_preserves_matching_evidence_independently_of_order(self):
        edge = d.resolve(d.scan_passage(ROW, "Overeenkomstig artikel 4.")[0],
                         {}, {"a": {"file": "a"}})
        self.assertEqual(edge["materiality"], "POTENTIALLY_MATERIAL")
        bound = {"sourceId": "a", "sourceSha256": "a"*64, "passageId": ROW["id"]}
        matching = dict(bound, id="e2", quote="Overeenkomstig artikel 4.")
        unrelated = dict(bound, id="e3", quote="Another provision.")
        tied = dict(matching, id="e4")
        stale = dict(matching, id="e1", sourceSha256="b"*64)
        for materiality, expected in [("POTENTIALLY_MATERIAL", "REVIEW_MATERIAL_CANDIDATE"),
                                      ("UNKNOWN", "UNKNOWN")]:
            edge["materiality"] = materiality
            evidence = [matching, unrelated, tied, stale]
            for ordered in (evidence, list(reversed(evidence))):
                with self.subTest(materiality=materiality, order=[e["id"] for e in ordered]):
                    p = {"id": "lk-test", "evidence": ordered}
                    self.assertEqual(d.project([edge], [p])[0]["candidates"], [
                        {"edgeId": edge["id"], "evidenceId": "e2",
                         "materiality": expected, "basis": "CITED_PASSAGE"}])

    def test_projection_cited_passage_precedes_inbound_hint(self):
        edge = d.resolve(d.scan_passage(ROW, "Artikel 4 van de wet van 5 december 1968 wordt vervangen.")[0],
                         {"act:1968-12-05": {"b"}}, {"a": {"file": "a"}, "b": {"file": "b"}})
        self.assertEqual(edge["relationship"], "REPLACES")
        bound = {"sourceId": "a", "sourceSha256": "a"*64, "passageId": ROW["id"]}
        cited = dict(bound, id="e3", quote="Other text.")
        inbound = dict(bound, id="e1", sourceId="b")
        p = {"id": "lk-test", "evidence": [inbound, cited]}
        self.assertEqual(d.project([edge], [p])[0]["candidates"], [
            {"edgeId": edge["id"], "evidenceId": "e3",
             "materiality": "UNKNOWN", "basis": "CITED_PASSAGE"}])
        p["evidence"].reverse()
        self.assertEqual(d.project([edge], [p])[0]["candidates"][0]["evidenceId"], "e3")
        p["evidence"] = [inbound]
        self.assertEqual(d.project([edge], [p])[0]["candidates"], [
            {"edgeId": edge["id"], "evidenceId": "e1",
             "materiality": "UNKNOWN", "basis": "INBOUND_INSTRUMENT_REFERENCE"}])

    def test_dates_and_transition(self):
        self.assertEqual(d.scan_passage(ROW, "Deze wet treedt in werking op 1 januari 2027.")[0]["relationship"],
                         "COMMENCEMENT")
        self.assertEqual(d.scan_passage(ROW, "Dispositions transitoires applicables.")[0]["relationship"], "TRANSITIONAL")

    def test_external_unknown(self):
        e = d.scan_passage(ROW, "Article 4 du code inconnu.")[0]
        self.assertIsNone(e["targetKey"])

    def test_qualified_named_external_provisions_never_resolve_to_self(self):
        # Synthetic citations model the comma, paragraph and ordinal structure
        # of the reported dependency misrouting, without copying legal text.
        cases = [
            ("Overeenkomstig artikel 5, § 1, eerste lid, van het EXAMPLE-decreet van 14 maart 2008.",
             ["artikel 5, § 1"]),
            ("In afwijking van artikel 36, negende lid, en artikel 38, negende lid, van het Strafwetboek.",
             ["artikel 36", "artikel 38"]),
            ("Article 4 du code inconnu.", ["Article 4"]),
        ]
        for citation, locators in cases:
            with self.subTest(citation=citation):
                edges = [e for e in d.scan_passage(ROW, citation) if e["targetProvision"]]
                self.assertEqual([e["targetProvision"] for e in edges], locators)
                for edge in edges:
                    self.assertIsNone(edge["targetKey"])
                    target = d.resolve(edge, {}, {"a": {"file": "a"}})["target"]
                    self.assertEqual(target["resolution"], "UNRESOLVED_SOURCE_IDENTITY")
                    self.assertIsNone(target["sourceId"])
                    self.assertEqual(target["candidatePassageIds"], [])

    def test_coordinated_qualified_provisions_with_literal_instrument(self):
        citation = ("Overeenkomstig artikel 4, eerste lid, en artikel 5, § 2, "
                    "van de wet van 5 december 1968.")
        edges = d.scan_passage(ROW, citation)
        self.assertEqual({e["targetProvision"] for e in edges}, {"artikel 4", "artikel 5, § 2"})
        for edge in edges:
            self.assertEqual(edge["targetKey"], "act:1968-12-05")
            target = d.resolve(edge, {"act:1968-12-05": {"b"}},
                               {"a": {"file": "a"}, "b": {"file": "b"}})["target"]
            self.assertEqual(target["sourceId"], "b")

    def test_internal_reference_and_unrelated_instrument_are_not_grouped(self):
        edges = d.scan_passage(ROW, "Zie artikel 4, eerste lid, van dit besluit en artikel 5 van de wet van 5 december 1968.")
        self.assertEqual({e["targetProvision"]: e["targetKey"] for e in edges},
                         {"artikel 4": "self", "artikel 5": "act:1968-12-05"})
        edges = d.scan_passage(ROW, "Zie artikel 4 van het onbekende besluit en de wet van 5 december 1968.")
        external = next(e for e in edges if e["targetProvision"] == "artikel 4")
        self.assertIsNone(external["targetKey"])

    def test_instrument_first_named_reference_is_not_self(self):
        citation = ("Gelet op het EXAMPLE-decreet van 14 maart 2008, artikel 5, § 1, "
                    "tweede lid, en § 2, gewijzigd bij het decreet van 17 januari 2014.")
        edges = [e for e in d.scan_passage(ROW, citation) if e["targetProvision"]]
        self.assertEqual(len(edges), 1)
        self.assertEqual(edges[0]["targetProvision"], "artikel 5, § 1")
        self.assertIsNone(edges[0]["targetKey"])
        target = d.resolve(edges[0], {"decree:2008-03-14": {"b"}},
                           {"a": {"file": "a"}, "b": {"file": "b"}})["target"]
        self.assertEqual(target["resolution"], "UNRESOLVED_SOURCE_IDENTITY")
        self.assertIsNone(target["sourceId"])
        self.assertEqual(target["candidatePassageIds"], [])

    def test_instrument_first_literal_and_coordinated_locators(self):
        citation = ("Gelet op de wet van 5 december 1968, artikel 4, eerste lid, "
                    "en artikel 5, § 2.")
        edges = d.scan_passage(ROW, citation)
        self.assertEqual({e["targetProvision"]: e["targetKey"] for e in edges},
                         {"artikel 4": "act:1968-12-05", "artikel 5, § 2": "act:1968-12-05"})
        for edge in edges:
            target = d.resolve(edge, {"act:1968-12-05": {"b"}},
                               {"a": {"file": "a"}, "b": {"file": "b"}})["target"]
            self.assertEqual(target["sourceId"], "b")

    def test_numbered_lid_before_external_instrument(self):
        edges = d.scan_passage(ROW, "Zie artikel 1, lid 1, van de verordening (EU) 2024/1309.")
        edge = next(e for e in edges if e["targetProvision"])
        self.assertEqual(edge["targetKey"], "eu-regulation:2024/1309")
        target = d.resolve(edge, {"eu-regulation:2024/1309": {"b"}},
                           {"a": {"file": "a"}, "b": {"file": "b"}})["target"]
        self.assertEqual(target["sourceId"], "b")

    def test_instrument_first_does_not_override_explicit_scope(self):
        cases = [
            ("De wet van 5 december 1968, artikel 4 van dit besluit.", "self"),
            ("De wet van 5 december 1968, artikel 4 van de wet van 1 januari 2020.",
             "act:2020-01-01"),
            ("De wet van 5 december 1968 wordt uitgevoerd volgens artikel 4.", "self"),
        ]
        for citation, expected in cases:
            with self.subTest(citation=citation):
                edges = [e for e in d.scan_passage(ROW, citation) if e["targetProvision"]]
                self.assertEqual({e["targetKey"] for e in edges}, {expected})

    def test_mixed_qualified_external_and_explicit_internal_reference(self):
        # The original fee-decree reproduction mixes the external qualified
        # article with a genuinely internal article list in the same clause.
        citation = ("De bedragen, vermeld in artikel 5, §1, eerste lid, van het "
                    "EXAMPLE-decreet van 14 maart 2008 en artikel 1, 2 en 3 "
                    "van dit besluit, worden geïndexeerd.")
        edges = [e for e in d.scan_passage(ROW, citation) if e["targetProvision"]]
        self.assertEqual(len(edges), 2)
        by_locator = {e["targetProvision"]: e for e in edges}
        external = by_locator["artikel 5, §1"]
        internal = by_locator["artikel 1"]
        self.assertIsNone(external["targetKey"])
        self.assertEqual(internal["targetKey"], "self")
        sources = {"a": {"file": "a"}, "b": {"file": "b"}}
        aliases = {"decree:2008-03-14": {"b"}}
        external_target = d.resolve(external, aliases, sources)["target"]
        self.assertEqual(external_target["resolution"], "UNRESOLVED_SOURCE_IDENTITY")
        self.assertIsNone(external_target["sourceId"])
        self.assertEqual(external_target["candidatePassageIds"], [])
        self.assertEqual(d.resolve(internal, aliases, sources)["target"]["sourceId"], "a")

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

    def test_declared_html_dependency_evidence_is_lossless_and_identity_bound(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = pathlib.Path(tmp)
            archive = root / "legal-sources"
            archive.mkdir()
            path = archive / "a.html"
            raw = b'<meta charset="iso-8859-1"><p>Art. 7.</p><p>Overeenkomstig artikel 4, comit\xe9.</p>'
            path.write_bytes(raw)
            source = {"id": "a", "file": "a.html", "authority": "LEGISLATION",
                      "status": "VERIFIED", "sha256": d.digest(raw)}
            cache = root / "cache"
            edges, state, hit = d.scan_source(root, source, cache)
            self.assertEqual(state, "EXTRACTED")
            self.assertFalse(hit)
            edge = next(e for e in edges if e["targetProvision"] == "artikel 4")
            self.assertIn("comité", edge["evidence"]["quote"])
            self.assertNotIn("\ufffd", edge["evidence"]["quote"])
            old = d.idx.passages(source, d.idx.html_blocks(raw.decode("utf-8", errors="replace")))
            self.assertIn(edge["from"]["passageId"], [row["id"] for row in old])
            self.assertEqual(path.read_bytes(), raw)
            self.assertEqual(d.scan_source(root, source, cache), (edges, state, True))
            bad = b'<meta charset="unknown"><p>Overeenkomstig artikel 4.</p>'
            path.write_bytes(bad)
            source["sha256"] = d.digest(bad)
            with self.assertRaisesRegex(ValueError, "unsupported HTML charset"):
                d.scan_source(root, source, cache)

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

    def test_sector_cao_dates_and_registered_deposits(self):
        titles = {
            "old": "PC 124 CAO of 12 May 2022 on synthetic safety (deposit 174204)",
            "new": "PC 124 CAO of 19 March 2026 amending the CAO of 12 May 2022 (deposit 199090)",
            "same-day": "PC 124 CAO of 19 March 2026 (199672/CO/124) amending synthetic statutes",
            "other-sector": "PC 200 collective agreement of 19 March 2026 (199090/CO/200)",
            "subsector": "PSC 106.02 collective agreement of 19 March 2026 (199090/CO/106.02)",
            "ambiguous-title": "PC 124 agreement of 25 September 2025 extending the agreement of 12 May 2022 (174204/CO/124) (195667/CO/124)",
            "notice": "Gazette notice on the PC 124 CAO of 12 May 2022 (174204/CO/124)",
        }
        sources = {sid: {"id": sid, "authority": "CAO", "title": title,
                         "file": sid, "sha256": sid} for sid, title in titles.items()}
        sources["binding"] = {"id": "binding", "authority": "LEGISLATION",
                              "title": "Royal decree of 3 September 2026 making binding the PC 124 CAO of 19 March 2026 (199090/CO/124)",
                              "file": "binding"}
        aliases = d.alias_index(sources.values())
        self.assertEqual(aliases["cao:2022-05-12"], {"old"})
        self.assertEqual(aliases["cao:2026-03-19:sector:124"], {"new", "same-day"})
        self.assertEqual(aliases["cao-registration:199090/co/124"], {"new"})
        self.assertEqual(aliases["cao-registration:174204/co/124"], {"old"})
        self.assertNotIn("cao-registration:195667/co/124", aliases)

        def targets(text):
            return [d.resolve(e, aliases, sources) for e in d.scan_passage(ROW, text)]

        for text, expected in [
            ("Collectieve arbeidsovereenkomst van 12 mei 2022", "old"),
            ("PC 200 CAO of 19 March 2026", "other-sector"),
            ("CP 124 CCT du 19 mars 2026 (199090/CO/124)", "new"),
            ("CAO of 19 March 2026 (199672/CO/124)", "same-day"),
            ("199090 / co / 106.02", "subsector"),
            ("CAO 199090/CO/124", "new"),
        ]:
            with self.subTest(text=text):
                edges = targets(text)
                self.assertEqual(len(edges), 1)
                self.assertEqual(edges[0]["target"]["sourceId"], expected)
                self.assertEqual(edges[0]["target"]["resolution"], "RESOLVED_SOURCE")

        for text in ["CAO of 19 March 2026", "PC 124 CAO of 19 March 2026"]:
            edge = targets(text)[0]
            self.assertEqual(edge["target"]["resolution"], "UNRESOLVED_SOURCE_IDENTITY")
            self.assertIsNone(edge["target"]["sourceId"])

        for text in ["PC 999 CAO of 19 March 2026", "PC 200 CAO of 19 March 2026 (199090/CO/124)",
                     "CAO of 12 May 2022 (199090/CO/124)", "199090/CO/999"]:
            edges = targets(text)
            self.assertEqual(len(edges), 1)
            self.assertIsNone(edges[0]["target"]["sourceId"])
            self.assertEqual(edges[0]["target"]["resolution"], "TARGET_NOT_IN_REGISTRY")

        # A deposit appearing later in the amendment heading must not be
        # attached to the date of the agreement being amended.
        edges = targets("Wijziging van de collectieve arbeidsovereenkomst van 12 mei 2022 "
                        "over synthetic safety (Overeenkomst geregistreerd op 7 april 2026 "
                        "onder het nummer 199090/CO/124)")
        by_key = {e["targetKey"]: e for e in edges}
        self.assertEqual(by_key["cao:2022-05-12"]["target"]["sourceId"], "old")
        self.assertEqual(by_key["cao-registration:199090/co/124"]["target"]["sourceId"], "new")
        self.assertEqual(by_key["cao-registration:199090/co/124"]["relationship"], "SOURCE_REFERENCE")
        self.assertEqual(by_key["cao:2022-05-12"]["relationship"], "AMENDS")

        # Alternate archived copies do not grant an arbitrary version choice.
        copy = dict(sources["new"], id="new-copy", file="new-copy")
        duplicates = dict(sources, **{"new-copy": copy})
        edge = d.scan_passage(ROW, "199090/CO/124")[0]
        self.assertEqual(d.resolve(edge, d.alias_index(duplicates.values()), duplicates)
                         ["target"]["resolution"], "UNRESOLVED_SOURCE_IDENTITY")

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


class AmendmentImpact(unittest.TestCase):
    def setUp(self):
        from legalfactory import amendment_impact as impact
        self.impact = impact
        self.old = {"law": {"sha256": "a"*64, "status": "VERIFIED",
                            "authority": "LEGISLATION", "extraction": "EXTRACTED"}}
        self.new = {"law": dict(self.old["law"], sha256="b"*64)}
        self.assessment = {"id": "assessment-1", "propositionId": "p",
                           "propositionDigest": "d", "dependencyDigests": {"dep": "e"},
                           "sourceDigests": {"law": "a"*64}}
        self.catalogs = {"before": {"passages": {"pass": "Art. 4"},
                                    "articles": {"Art. 4": "old"}},
                         "after": {"passages": {"new-pass": "Art. 4"},
                                   "articles": {"Art. 4": "new"}}}

    def classify(self, before=None, after=None, reached=(), signals=None, unscoped=(),
                 deps=None, missing=False):
        before = self.old if before is None else before
        after = self.new if after is None else after
        return self.impact.classify(
            self.assessment, "d", {"dep": "e"} if deps is None else deps,
            before, after, self.impact.changed_sources(before, after), set(reached),
            signals or {}, set(unscoped), {"law": {"pass"}},
            lambda side, sid: self.catalogs[side], missing)

    def test_exact_article_changed(self):
        row = self.classify()
        self.assertEqual(row["status"], "BOUND_PROVISION_CHANGED")
        self.assertEqual(row["provisionComparisons"][0]["article"], "Art. 4")
        self.assertTrue(row["requiresImpactReview"])
        self.assertFalse(row["authorizesReuse"])

    def test_identical_article_is_not_semantic_equivalence(self):
        self.catalogs["after"]["articles"]["Art. 4"] = "old"
        row = self.classify()
        self.assertEqual(row["status"], "IMPACT_UNCERTAIN")
        self.assertEqual(row["provisionComparisons"][0]["status"], "IDENTICAL_INDEXED_ARTICLE")
        self.assertFalse(row["semanticEquivalenceEstablished"])

    def test_removed_or_unverified_provision(self):
        self.catalogs["after"]["articles"].clear()
        self.assertIn("PROVISION_REMOVED_OR_RENUMBERED", self.classify()["reasons"])
        self.catalogs["after"] = None
        self.assertIn("ARCHIVE_OR_INDEX_UNVERIFIED", self.classify()["reasons"])

    def test_no_drift_and_dependency_drift(self):
        row = self.classify(after=self.old)
        self.assertEqual(row["status"], "UNCHANGED_BOUND_INPUTS")
        self.assertFalse(row["requiresImpactReview"])
        self.assertFalse(row["authorizesReuse"])
        row = self.classify(after=self.old, deps={"dep": "different"})
        self.assertEqual(row["status"], "IMPACT_UNCERTAIN")
        self.assertIn("DEPENDENCY_DIGEST_CHANGED_OR_MISSING", row["reasons"])
        self.assertTrue(self.classify(after=self.old, missing=True)["requiresImpactReview"])

    def test_inbound_and_transitive_amendment_with_ambiguous_targets(self):
        def edge(id_, origin, targets, relation):
            return {"id": id_, "from": {"sourceId": origin}, "relationship": relation,
                    "target": {"candidateSourceIds": targets, "sourceId": None},
                    "targetKey": "example"}
        report = {"diagnostics": [], "edges": [
            edge("amend", "new-act", ["law", "other-version"], "TRANSITIONAL"),
            edge("ref", "dependent", ["law"], "DEFINITION"),
            edge("cycle", "law", ["dependent"], "EXCEPTION"),
            edge("next", "indirect", ["dependent"], "ARTICLE_REFERENCE")]}
        reached, signals, unknown = self.impact.dependency_impact([report], {"new-act"})
        self.assertEqual(reached, {"new-act", "law", "other-version", "dependent", "indirect"})
        self.assertEqual(signals["law"], {"amend"})
        self.assertFalse(unknown)
        row = self.classify(after=self.old, reached=reached, signals=signals)
        self.assertEqual(row["status"], "IMPACT_UNCERTAIN")
        self.assertEqual(row["candidateEdgeIds"], ["amend"])
        self.assertEqual(self.impact.dependency_impact(
            [dict(report, edges=list(reversed(report["edges"])))], {"new-act"}),
            (reached, signals, unknown))

    def test_unscoped_and_counts(self):
        report = {"edges": [], "diagnostics": [{"sourceId": "new-act", "code": "SOURCE_SCAN_FAILED"}]}
        _, _, unknown = self.impact.dependency_impact([report], {"new-act"})
        row = self.classify(after=self.old, unscoped=unknown)
        self.assertIn("UNSCOPED_CHANGED_LEGISLATIVE_SOURCE", row["reasons"])
        counts = self.impact.summarize([row, self.classify()])
        self.assertEqual(counts["distinctPropositions"], 1)
        self.assertEqual(counts["requiresImpactReviewAssessments"], 2)
        self.assertEqual(counts["sourceDriftWithDetectedProvisionChange"], 1)
        self.assertEqual(counts["semanticReuseAuthorizedAssessments"], 0)


if __name__ == "__main__":
    unittest.main()
