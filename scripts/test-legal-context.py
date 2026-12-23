"""Synthetic tests for the legal context bundle (ADR 0059). No archive, network or legal assumptions."""
import contextlib
import importlib.util
import io
import json
import pathlib
import sys
import tempfile
import unittest
from unittest import mock

path = pathlib.Path(__file__).with_name("legal-context.py")
spec = importlib.util.spec_from_file_location("legal_context", path)
context = importlib.util.module_from_spec(spec)
sys.modules[spec.name] = context
spec.loader.exec_module(context)

ACT = {"id": "example-act-1990", "title": "Act of 3 May 1990 on example work", "authority": "LEGISLATION",
       "url": "https://www.ejustice.just.fgov.be/eli/wet/1990/05/03/1990000001/justel"}
DECREE = {"id": "example-royal-decree-2001", "title": "Royal decree of 5 June 2001 implementing the example act",
          "authority": "LEGISLATION"}
GUIDE = {"id": "example-guidance", "title": "Example administration information sheet", "authority": "INSTRUCTION"}
COPY = {"id": "example-act-1990-gazette", "title": "Act of 3 May 1990 on example work, first publication",
        "authority": "LEGISLATION", "url": "https://www.ejustice.just.fgov.be/eli/wet/1990/05/03/1990000001/staatsblad"}
OTHER = {"id": "unrelated-act-1990", "title": "Ordinance of 3 May 1990 on something else", "authority": "LEGISLATION"}
SOURCES = {s["id"]: s for s in (ACT, DECREE, GUIDE, COPY, OTHER)}


def unit_rows(source_id, articles):
    rows, texts = [], {}
    for i, (label, text) in enumerate(articles):
        pid = f"p-{source_id[:6]}{i:018d}"
        rows.append({"id": pid, "article": label, "kind": "article-candidate"})
        texts[pid] = text
    return rows, context.units_of(source_id, rows, texts)


ARCHIVE = {
    "example-act-1990": unit_rows("example-act-1990", [
        ("Art. 1", "Art. 1. Deze wet is van toepassing op de werkgevers en werknemers."),
        ("Art. 2", "Art. 2. Voor de toepassing van deze wet wordt verstaan onder werkgever: ..."),
        ("Art. 5", "Art. 5. De werkgever betaalt een vergoeding van 100 euro. Zie artikel 2."),
        ("Art. 5", "§ 2. De vergoeding wordt verdubbeld voor nachtarbeid."),
        ("Art. 6", "Art. 6. In afwijking van artikel 5 betaalt de werkgever geen vergoeding aan leerlingen."),
        ("Art. 9", "Art. 9. Artikel 12 van de wet van 1 januari 1980 is van toepassing."),
    ])[1],
    "example-royal-decree-2001": unit_rows("example-royal-decree-2001", [
        ("Art. 1", "Art. 1. In afwijking van artikel 5 van de wet van 3 mei 1990 geldt voor de bouw 80 euro."),
        ("Art. 2", "Art. 2. Dit besluit treedt in werking op 1 juli 2001."),
    ])[1],
    "example-guidance": unit_rows("example-guidance", [
        ("", "Volgens artikel 5 van de wet van 3 mei 1990 betaalt u een vergoeding."),
    ])[1],
    "example-act-1990-gazette": unit_rows("example-act-1990-gazette", [
        ("Art. 5", "Art. 5. De werkgever betaalt een vergoeding van 50 euro."),
    ])[1],
    "unrelated-act-1990": unit_rows("unrelated-act-1990", [
        ("Art. 3", "Art. 3. Zie artikel 5 van de ordonnantie van 3 mei 1990."),
    ])[1],
}


def load(source_id):
    units = ARCHIVE.get(source_id, [])
    return [], units


def mentions():
    index = {}
    for sid, units in ARCHIVE.items():
        for unit in units:
            for key in context.cited_dates(unit.text):
                index.setdefault(key, []).append([sid, unit.index])
    return index


class LegalContextTests(unittest.TestCase):
    def test_article_numbers_and_references(self):
        self.assertEqual(context.article_number("Art. 34bis"), "34bis")
        self.assertEqual(context.article_number("Art. I.2-25"), "i.2-25")
        self.assertEqual(context.article_number("Art. 9-12"), "")
        refs = context.references("In afwijking van artikel 26bis en 29 en art. 12 van de wet van 1 januari 1980")
        self.assertEqual(refs[0], ("26bis", 17, False))
        self.assertTrue(any(n == "29" for n, _, _ in refs))
        self.assertTrue(any(n == "12" and e for n, _, e in refs))

    def test_cited_dates_need_an_instrument_word_and_read_justel_markers(self):
        self.assertEqual(context.cited_dates("de wet van 27 juni 1969 betreffende"), {"1969-06-27"})
        self.assertEqual(context.cited_dates("vergadering van 27 juni 1969"), set())
        self.assertEqual(context.cited_dates("arrêté royal du 1er mars 2003"), {"2003-03-01"})
        marked = "tekst <W 2023-12-22/06, art. 92, 007; Inwerkingtreding : 01-01-2024> en <W 20-07-1978, art. 1>"
        self.assertEqual(context.amendment_dates(marked), {"2023-12-22", "1978-07-20"})

    def test_amendment_identity_requires_exact_dossier_and_preserves_marker(self):
        marker = "<W 2016-12-01/13, art. 2,4°, 016; Inwerkingtreding : 16-12-2016>"
        second = "<W 2016-12-01/14, art. 3>"
        parsed = context.amendment_markers(marker + " " + second)
        self.assertEqual([x["dossier"] for x in parsed], ["2016-12-01/13", "2016-12-01/14"])
        self.assertEqual(parsed[0]["marker"], marker)
        self.assertEqual(context.amendment_dates("<ingevoegd bij KB 2006-07-01/62, art. 1>"), {"2006-07-01"})
        exact = {"id": "exact", "title": "Federal Act of 1 December 2016 on example work",
                 "authority": "LEGISLATION", "status": "VERIFIED", "file": "exact.html",
                 "url": "https://www.ejustice.just.fgov.be/cgi_loi/article.pl?cn_search=2016120113&view_numac=2016120113nl"}
        regional = {**exact, "id": "regional", "title": "Brussels decree of 1 December 2016 on waste"}
        other = {**exact, "id": "other", "url": exact["url"].replace("2016120113", "2016120114")}
        listed = {**exact, "id": "list", "url": exact["url"] + "&arrexec=1"}
        unknown = {**exact, "id": "unknown", "status": "UNVERIFIED"}
        candidates = {s["id"]: s for s in (exact, regional, other, listed, unknown)}
        sid = ACT["id"]
        _, units = unit_rows(sid, [("Art. 5", "Art. 5. Example. " + marker)])
        bundle = context.gather({sid: units[0].passages}, {sid: ACT, **candidates},
                                lambda source: ([], units) if source == sid else ([], []), {})
        item = bundle["amendedBy"][0]
        self.assertEqual(item["identityStatus"], "EXACT")
        self.assertEqual(item["archived"], ["exact"])
        self.assertEqual(item["dateCandidates"], ["list", "other", "regional", "unknown"])
        rendered = context.render(bundle, {}, "test")
        self.assertIn(marker, rendered)
        self.assertIn("Unverified date-only candidates", rendered)
        self.assertNotIn("archived as regional", rendered)
        for ids, status in [(["regional"], "UNVERIFIED"), ([], "MISSING"),
                            (["exact", "copy"], "AMBIGUOUS")]:
            result = context.resolve_amendment(parsed[0], "Art. 5", ids,
                                               {**candidates, "copy": {**exact, "id": "copy"}})
            self.assertEqual(result["identityStatus"], status)
            self.assertEqual(result["archived"], [])
        self.assertEqual(context.resolve_amendment(parsed[1], "Art. 5", ["exact"], candidates)
                         ["identityStatus"], "UNVERIFIED")
        legacy = context.amendment_markers("<W 20-07-1978, art. 1>")[0]
        self.assertIsNone(legacy["dossier"])
        self.assertEqual(legacy["date"], "1978-07-20")

    def test_own_dates_and_type_words(self):
        self.assertEqual(context.own_dates(ACT), {"1990-05-03"})
        self.assertEqual(context.own_dates({"id": "programme-act-2023-12-22", "title": "Programme Act"}), {"2023-12-22"})
        words = context.type_words(DECREE)
        self.assertTrue(words.search("het koninklijk besluit van "))
        self.assertFalse(words.search("de wet van "))
        self.assertIsNone(context.type_words(GUIDE))

    def test_same_date_decrees_require_explicit_instrument_identity(self):
        def decree(sid, numac):
            return {"id": sid, "title": "Flemish government decree of 1 October 2026 on " + sid,
                    "authority": "LEGISLATION", "status": "VERIFIED",
                    "url": f"https://www.ejustice.just.fgov.be/eli/besluit/2026/10/01/{numac}/justel"}
        air = decree("air", "2026008291")
        emissions = decree("industrial", "2026008277")
        copy = dict(air, id="air-codex",
                    title="Flemish government decree of 1 October 2026 (Gazette 1 December 2026, numac 2026008291), Codex text",
                    url="https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1042471/VolledigDocument")
        unknown = dict(air, id="unknown", url="https://example.invalid/same-date")
        other_copy = dict(copy, id="other-codex", title=copy["title"].replace("2026008291", "2026008277"),
                          url=copy["url"].replace("1042471", "1042467"))
        self.assertTrue(context.same_instrument_version(air, copy))
        self.assertTrue(context.same_instrument_version(emissions, other_copy))
        self.assertFalse(context.same_instrument_version(air, emissions))
        self.assertFalse(context.same_instrument_version(air, unknown))
        self.assertFalse(context.same_instrument_version(air, other_copy))
        self.assertFalse(context.same_instrument_version(copy, dict(copy, title=other_copy["title"])))
        self.assertFalse(context.same_instrument_version(air, dict(copy, status="SECONDARY_SOURCE")))
        self.assertFalse(context.same_instrument_version(air, dict(copy, title=copy["title"].replace("Gazette", "Cites Gazette"))))
        sources = {s["id"]: s for s in (air, emissions, copy, unknown, other_copy)}
        archive = {sid: unit_rows(sid, [("Art. 1", "Synthetic operative article for " + sid)])
                   for sid in sources}
        bundle = context.gather({"air": [archive["air"][0][0]["id"]]}, sources,
                                archive.__getitem__, {})
        self.assertEqual([u["source"] for u in bundle["versions"]], ["air-codex"])
        self.assertFalse(any(u["section"] == "versions" and u["source"] != "air-codex"
                             for u in bundle["omitted"]))

        # Both operational reports selected multiple articles in the Codex
        # copy. Budget truncation must not reintroduce a false version lead.
        articles = [1, 22, 41, 42]
        archive = {sid: unit_rows(sid, [(f"Art. {n}", f"Synthetic text {sid} provision {n}")
                                       for n in articles])
                   for sid in sources}
        for target, counterpart in (("air-codex", "air"), ("air", "air-codex"),
                                    ("other-codex", "industrial"), ("industrial", "other-codex")):
            for selected in ([1, 42], [22, 41, 42], [41, 42]):  # exact #1070 selection
                pids = [archive[target][0][articles.index(n)]["id"] for n in selected]
                for limit in (0, 1, 6):
                    with self.subTest(target=target, selected=selected, limit=limit):
                        bundle = context.gather({target: pids}, sources, archive.__getitem__,
                                                {}, {"versions": limit})
                        emitted = bundle["versions"]
                        omitted = [u for u in bundle["omitted"] if u["section"] == "versions"]
                        self.assertEqual(len(emitted), min(limit, len(selected)))
                        self.assertEqual(len(omitted), max(0, len(selected) - limit))
                        self.assertEqual({(u["source"], u["article"]) for u in emitted + omitted},
                                         {(counterpart, f"Art. {n}") for n in selected})
                        self.assertEqual({u["article"] for u in bundle["target"]},
                                         {f"Art. {n}" for n in selected})

    def test_distinct_same_date_instruments_without_archived_counterpart(self):
        # #1071: the gas safety and energy/climate instruments have a common
        # date and article numbers, but no matching publisher identity.
        def instrument(sid, numac):
            return {"id": sid, "title": "Flemish government decree of 29 May 2026 on " + sid,
                    "authority": "LEGISLATION", "status": "VERIFIED",
                    "url": f"https://www.ejustice.just.fgov.be/eli/besluit/2026/05/29/{numac}/justel"}

        gas = instrument("synthetic-gas-safety", "2026000001")
        climate = instrument("synthetic-energy-climate", "2026000002")
        sources = {source["id"]: source for source in (gas, climate)}
        articles = [3, 7, 40]
        archive = {sid: unit_rows(sid, [(f"Art. {n}", f"Synthetic text {sid} provision {n}")
                                       for n in articles])
                   for sid in sources}
        self.assertFalse(context.same_instrument_version(gas, climate))
        for target in sources:
            for selected in ([3, 7], [7, 40]):
                pids = [archive[target][0][articles.index(n)]["id"] for n in selected]
                for limit in (0, 1, 6):
                    with self.subTest(target=target, selected=selected, limit=limit):
                        bundle = context.gather({target: pids}, sources, archive.__getitem__,
                                                {}, {"versions": limit})
                        self.assertEqual(bundle["versions"], [])
                        self.assertFalse(any(u["section"] == "versions" for u in bundle["omitted"]))
                        self.assertEqual({u["article"] for u in bundle["target"]},
                                         {f"Art. {n}" for n in selected})

    def test_bundle_collects_whole_article_derogations_citations_and_versions(self):
        target = ARCHIVE["example-act-1990"][2].passages[:1]
        bundle = context.gather({"example-act-1990": target}, SOURCES, load, mentions())
        self.assertEqual([e["article"] for e in bundle["target"]], ["Art. 5"])
        self.assertEqual(len(bundle["target"][0]["passages"]), 2, "the whole article, not only the assigned passage")
        self.assertIn("nachtarbeid", bundle["target"][0]["text"])
        inbound = bundle["inbound"][0]
        self.assertEqual(inbound["article"], "Art. 6")
        self.assertIn("derogates", inbound["why"])
        external = {e["source"]: e for e in bundle["external"]}
        self.assertIn("example-royal-decree-2001", external)
        self.assertIn("derogates", external["example-royal-decree-2001"]["why"])
        self.assertIn("guidance, not law", external["example-guidance"]["why"])
        self.assertNotIn("unrelated-act-1990", external, "an ordinance of the same date is not this act")
        self.assertEqual([e["source"] for e in bundle["versions"]], ["example-act-1990-gazette"])
        self.assertEqual([e["article"] for e in bundle["outbound"]], ["Art. 2"])
        self.assertTrue(any(e["article"] == "Art. 1" for e in bundle["scope"]))
        self.assertTrue(any(e["article"] == "Art. 6" for e in bundle["inbound"] + bundle["neighbours"]))
        linked = {x["source"] for x in bundle["linked"]}
        self.assertIn("example-royal-decree-2001", linked)
        rendered = context.render(bundle, {}, "test")
        self.assertIn("an empty section does not prove", rendered)
        self.assertIn("### example-royal-decree-2001 · Art. 1 · LEGISLATION", rendered)

    def test_vlarem_rubrics_keep_evidence_ids_and_do_not_inherit_body_article(self):
        sid = "flemish-vlarem-ii-1995"
        source = {"id": sid, "title": "Flemish government decree of 1 June 1995",
                  "authority": "LEGISLATION", "status": "VERIFIED", "sha256": "a" * 64}
        lines = [
            "INHOUDSTAFEL", "ARTIKELEN", "Art. 5.59.1.2. (vanaf 2020-01-01)",
            "§3. Unrelated body article.",
            "Art. Rubriek 19 tot 20.5. (vanaf 2026-11-03)",
            "19. | hout; uitzondering voor eigenlijke bouw- of sloopwerken",
            "19.5. | droogovens",
            "19.6. | opslagplaatsen van hout, met uitzondering van rubriek 48",
            "1° | in industriegebied", "a) | 40 m3", "b) | 200 m3",
            "Art. Rubriek 21 tot 29.5.10. (vanaf 2026-11-03)",
            "29. | metaal", "29.5. | bewerking van metaal", "29.5.3. | thermisch behandelen",
            "29.5.4. | stralen, uitgezonderd het stralen van een gebouw",
            "1° | a) | 5 kW", "3° | b) | 500 kW",
            "Art. Rubriek 48 tot 49. (vanaf 2026-10-01)",
            "48. | opslagplaatsen met bijzondere voorwaarden",
            "BIJLAGE 2. (vanaf 2026-12-01)", "Andere bijlage",
            "Art. 60. (vanaf 2026-12-01)", "§ 1. Ordinary article."
        ]
        # Insert continuation rows so the canonical 20-block ranges cross rubric
        # boundaries, as in the actual extraction. Never recalculate their IDs.
        lines[10:10] = [f"b) | continuation {i}" for i in range(22)]
        blocks = [context.legal_index.Block(s, f"text line {i+1}", line=i+1) for i, s in enumerate(lines)]
        context.legal_index.codex_text_dates(blocks)
        rows = context.legal_index.passages(source, blocks)
        ids = [row["id"] for row in rows]
        labels = context.legal_index.rubric_block_labels(sid, blocks)
        units = context.projected_context_units(sid, rows, blocks, labels)
        rubrics = {context.rubric_number(u.article): u for u in units if context.rubric_number(u.article)}
        self.assertIn("19.6", rubrics)
        self.assertIn("29.5.4", rubrics)
        self.assertIn("continuation 21", rubrics["19.6"].text)
        self.assertIn("2026-11-03", rubrics["29.5.4"].article)
        self.assertNotIn("Unrelated body article", rubrics["19.6"].text)
        self.assertNotIn("Andere bijlage", rubrics["48"].text)
        self.assertEqual(ids, [row["id"] for row in context.legal_index.passages(source, blocks)])
        self.assertEqual(set(ids), {pid for u in units for pid in u.passages})
        relevant = next(r for r in rows if r["id"] in rubrics["19.6"].passages)
        corrected = context.legal_index.navigation_row(relevant, labels)
        self.assertEqual(corrected["id"], relevant["id"])
        self.assertEqual(corrected["paragraph"], "")
        self.assertIn("Rubriek 19.6", corrected["article"])
        self.assertIsNone(context.legal_index.rubric_block_labels("example-act", blocks))
        bundle = context.gather({sid: rubrics["19.6"].passages + rubrics["29.5.4"].passages},
                                {sid: source}, lambda _: (rows, units), {})
        targets = {context.rubric_number(u["article"]) for u in bundle["target"]}
        self.assertTrue({"19.6", "29.5.4"} <= targets)
        references = {context.rubric_number(u["article"]) for u in bundle["outbound"] + bundle["target"]}
        self.assertTrue({"19", "29.5", "48"} <= references)
        self.assertFalse(any("Art. 5.59.1.2" in u["article"] and
                             "opslagplaatsen van hout" in u["text"] for u in bundle["target"]))
        self.assertIn("uitgezonderd het stralen van een gebouw", context.render(bundle, {}, "test"))

    def test_vlarem_local_numbered_rows_do_not_create_false_root_rubrics(self):
        sid = "flemish-vlarem-ii-1995"
        source = {"id": sid, "title": "Synthetic VLAREM consolidation",
                  "authority": "LEGISLATION", "status": "VERIFIED", "sha256": "a" * 64}
        lines = [
            "INHOUDSTAFEL", "ARTIKELEN", "Art. 5.59.1.2. (vanaf 2020-01-01)",
            "Unrelated body article",
            "Art. Rubriek 1 tot 2.3.4.1. (vanaf 2026-11-03)",
            "1. | Petroleum", "1.5. | extraction", "2. | Waste",
            "2.3.4. | Combustion", "1. | local heating exception",
            "2. | local forest exception", "3. | local nature exception",
            "4. | local agricultural exception", "5. | local fifth item",
            "6. | local sixth item", "7. | local seventh item", "8. | local eighth item",
            "2.3.4.1. | Combustion subrubric",
            "Art. Rubriek 2.3.4.2. tot 3.7. (vanaf 2026-11-03)",
            "2.3.4.2. | Co-combustion", "2.4.7. | Animal waste",
            "3. | Wastewater", "1. | wastewater note one",
            "2. | wastewater note two", "3. | wastewater definitions",
            "3.1. | omitted", "3.6. | Treatment facilities",
            "1. | local domestic treatment", "2. | omitted",
            "3. | local industrial treatment", "4. | local public treatment",
            "5. | local fifth treatment", "6. | local sixth treatment",
            "3.7. | Thermal storage", "3.8 | | Dewatering",
            "Art. Rubriek 4 tot 7.14. (vanaf 2026-11-03)",
            "4. | Coatings", "4.3. | Coating facilities",
            "1° | local threshold", "1 | | B | M2", "4.4. | Thermal treatment",
            "5. | Pesticides", "6. | Fuels", "7. | Chemicals",
            "Art. Rubriek 8 tot 9.9. (vanaf 2026-11-03)",
            "8. | Diamonds", "9. | Animals", "9.3. | Larger animals",
            "1. | local first animal", "2. | local second animal", "3. | local third animal",
            "Art. Rubriek 57 tot 63. (vanaf 2026-11-03)",
            "57. | Airfields", "63 | Dredged material", "64 | Irrigation",
            "65 | Drainage projects",
            "Art. Rubriek 4. (vanaf 2025-01-01)", "4. | Historical coatings",
            "BIJLAGE 3.3. (vanaf 2026-11-03)", "Independent annex text",
        ]
        blocks = [context.legal_index.Block(s, f"text line {i+1}", line=i+1)
                  for i, s in enumerate(lines)]
        context.legal_index.codex_text_dates(blocks)
        rows = context.legal_index.passages(source, blocks)
        labels = context.legal_index.rubric_block_labels(sid, blocks)
        units = context.projected_context_units(sid, rows, blocks, labels)
        rubrics = {}
        for unit in units:
            if number := context.rubric_number(unit.article):
                rubrics.setdefault(number, []).append(unit)
        self.assertEqual(len(rubrics["1"]), 1)
        self.assertEqual(len(rubrics["2"]), 1)
        self.assertEqual(len(rubrics["3"]), 1)
        self.assertEqual(len(rubrics["4"]), 2)  # genuine current and historical roots
        for number, snippet in (("2.3.4", "local eighth item"),
                                ("3", "wastewater definitions"),
                                ("3.6", "local public treatment"),
                                ("9.3", "local third animal"),
                                ("4.3", "local threshold")):
            self.assertIn(snippet, rubrics[number][0].text)
        self.assertIn("Dewatering", rubrics["3.8"][0].text)
        self.assertIn("Irrigation", rubrics["64"][0].text)
        self.assertIn("Drainage projects", rubrics["65"][0].text)
        self.assertNotIn("Independent annex text", rubrics["65"][0].text)
        for row in rows:
            nav = context.legal_index.navigation_row(row, labels)
            for key in ("id", "firstBlock", "lastBlock", "sourceSha256"):
                self.assertEqual(nav[key], row[key])
        self.assertEqual(rows, context.legal_index.passages(source, blocks))
        self.assertEqual({row["id"] for row in rows}, {pid for u in units for pid in u.passages})
        # The real 4.3 context may include another genuine historical 4,
        # but not a local fourth item from the waste/wastewater blocks.
        bundle = context.gather({sid: rubrics["4.3"][0].passages}, {sid: source},
                                lambda _: (rows, units), {})
        for unit in bundle["versions"] + bundle["outbound"] + bundle["target"]:
            if context.rubric_number(unit["article"]) == "4":
                self.assertNotIn("local agricultural exception", unit["text"])
                self.assertNotIn("local public treatment", unit["text"])

        # #1065: reproduce the combined 3.7/3.8 and 4.1/4.2/4.3
        # context selection, including omitted candidates at tight budgets.
        selected = sorted({pid for number in ("3.7", "3.8", "4", "4.3")
                           for pid in rubrics[number][0].passages})
        for limit in (0, 1, 8):
            with self.subTest(limit=limit):
                result = context.gather({sid: selected}, {sid: source},
                                        lambda _: (rows, units), {},
                                        {"outbound": limit, "versions": limit})
                visible = [u for section in ("target", "outbound", "versions", "neighbours", "omitted")
                           for u in result[section]]
                current_three = [u for u in visible if context.rubric_number(u["article"]) == "3"]
                self.assertEqual(len(current_three), 1)
                self.assertEqual(current_three[0]["passages"], rubrics["3"][0].passages)
                valid_four = {tuple(u.passages) for u in rubrics["4"]}
                candidates = [u for u in visible if context.rubric_number(u["article"]) == "4"]
                self.assertTrue(candidates)
                self.assertTrue(all(tuple(u["passages"]) in valid_four for u in candidates))

    def test_vlarem_rubric_16_numeric_subitems_never_become_root_one(self):
        # #1063: the archived range 47660–47680 mixes numbered
        # subitems with bare classification cells and a genuine new rubric.
        sid = "flemish-vlarem-ii-1995"
        source = {"id": sid, "title": "Synthetic VLAREM consolidation",
                  "authority": "LEGISLATION", "status": "VERIFIED", "sha256": "a" * 64}
        lines = [
            "ARTIKELEN", "Art. Rubriek 1. (vanaf 2026-11-03)",
            "1. | Genuine unrelated root",
            *[f"Root one continuation {i}" for i in range(25)],
            "Art. Rubriek 15 tot 15.6. (vanaf 2026-11-03)",
            "15. | Vehicle facilities", "15.6. | Vehicle storage",
            "1° | Local storage threshold | 3 | | | | A",
            "2° | Another local threshold | 2 | | | | B",
            *[f"Rubric 15 continuation {i}" for i in range(25)],
            "Art. Rubriek 16 tot 18.7. (vanaf 2026-11-03)",
            "16. | Gas facilities", "16.1 | Gas production",
            "1° Local gas production item | 1 | M,X | A | M1 | O,S",
            "2° Local hydrogen production item",
            "3", "2", "1 | | B | M2", "1 | M,X | A | M1 | O,S",
            "3° Other production item", "3", "2", "1 | | A | M2 | B",
            "16.2. | Genuine next rubric",
            "17. | Dangerous products", "17.4. | Synthetic storage threshold",
        ]
        blocks = [context.legal_index.Block(s, f"text line {i+1}", line=i+1)
                  for i, s in enumerate(lines)]
        context.legal_index.codex_text_dates(blocks)
        rows = context.legal_index.passages(source, blocks)
        labels = context.legal_index.rubric_block_labels(sid, blocks)
        start = lines.index("16.1 | Gas production")
        end = lines.index("16.2. | Genuine next rubric")
        self.assertTrue(all(context.rubric_number(label[1]) == "16.1"
                            for label in labels[start:end]))
        self.assertEqual(context.rubric_number(labels[end][1]), "16.2")
        units = context.projected_context_units(sid, rows, blocks, labels)
        genuine_one, = [u for u in units if context.rubric_number(u.article) == "1"]
        self.assertIn("Genuine unrelated root", genuine_one.text)
        self.assertNotIn("Local gas production item", genuine_one.text)
        local_row = next(row for row in rows
                         if row["firstBlock"] <= start + 2 <= row["lastBlock"])
        projected = context.legal_index.navigation_row(local_row, labels)
        numbers = {context.rubric_number(label) for label in projected["rubricLocators"]}
        self.assertIn("16.1", numbers)
        self.assertNotIn("1", numbers)
        for key in ("id", "firstBlock", "lastBlock", "sourceSha256", "versionStart", "versionEnd"):
            self.assertEqual(projected[key], local_row[key])
        self.assertEqual({row["id"] for row in rows}, {p for u in units for p in u.passages})
        bundle = context.gather({sid: [local_row["id"]]}, {sid: source},
                                lambda _: (rows, units), {})
        self.assertFalse(any(context.rubric_number(u["article"]) == "1"
                             for u in bundle["target"] + bundle["versions"]))
        self.assertTrue(any(context.rubric_number(u["article"]) == "16.1"
                            for u in bundle["target"]))

    def test_vlarem_undated_annex_boundary_preserves_adjacent_article_and_unknown_date(self):
        # #1060: one original canonical range spans a body article and
        # three explicit annex headers with empty publisher version dates.
        sid = "flemish-vlarem-ii-1995"
        source = {"id": sid, "title": "Synthetic VLAREM consolidation",
                  "authority": "LEGISLATION", "status": "VERIFIED", "sha256": "a" * 64}
        lines = [
            "ARTIKELEN", "Art. 2.3.7.9.1. (vanaf 2008-05-15)",
            "Genuine preceding article",
            "BIJLAGE 2.2.2. (vanaf )", "Synthetic acoustic limit",
            "BIJLAGE 4.1.8. (vanaf )", "Synthetic repealed annex text",
            "BIJLAGE 4.4.4. (vanaf )", "Synthetic control programme",
            *[f"Control programme continuation {i}" for i in range(25)],
            "BIJLAGE 4.5.4. (vanaf 2014-10-04)", "Synthetic outdoor noise limit",
            "BIJLAGE 4.5.6. (vanaf 2014-10-04)", "Synthetic next annex",
        ]
        blocks = [context.legal_index.Block(line, f"text line {i+1}", line=i+1)
                  for i, line in enumerate(lines)]
        context.legal_index.codex_text_dates(blocks)
        rows = context.legal_index.passages(source, blocks)
        labels = context.legal_index.rubric_block_labels(sid, blocks)
        units = context.projected_context_units(sid, rows, blocks, labels)
        expected = {
            "2.2.2": "Synthetic acoustic limit",
            "4.1.8": "Synthetic repealed annex text",
            "4.4.4": "Synthetic control programme",
            "4.5.4": "Synthetic outdoor noise limit",
            "4.5.6": "Synthetic next annex",
        }
        by_number = {context.annex_number(u.article): u for u in units
                     if context.annex_number(u.article)}
        self.assertEqual(set(by_number), set(expected))
        for number, content in expected.items():
            unit = by_number[number]
            self.assertIn(content, unit.text)
            self.assertNotIn("Genuine preceding article", unit.text)
            for other, marker in expected.items():
                if other != number:
                    self.assertNotIn(marker, unit.text)
            if number in ("2.2.2", "4.1.8", "4.4.4"):
                self.assertIn("vanaf unknown", unit.article)
        article = next(u for u in units if u.article == "Art. 2.3.7.9.1")
        self.assertIn("Genuine preceding article", article.text)
        self.assertNotIn("BIJLAGE", article.text)
        selected = sorted({pid for number in ("2.2.2", "4.1.8", "4.4.4")
                           for pid in by_number[number].passages})
        bundle = context.gather({sid: selected}, {sid: source},
                                lambda _: (rows, units), {})
        targets = {u["article"]: u["text"] for u in bundle["target"]}
        for number in ("2.2.2", "4.1.8", "4.4.4"):
            self.assertIn(expected[number], targets[by_number[number].article])
        for row in rows:
            nav = context.legal_index.navigation_row(row, labels)
            for key in ("id", "firstBlock", "lastBlock", "sourceSha256",
                        "versionStart", "versionEnd"):
                self.assertEqual(nav[key], row[key])
        self.assertEqual({row["id"] for row in rows}, {p for u in units for p in u.passages})

    def test_dated_non_rubric_annexes_keep_original_passages_and_versions(self):
        sid = "flemish-vlarem-ii-1995"
        source = {"id": sid, "title": "Synthetic VLAREM consolidation",
                  "authority": "LEGISLATION", "status": "VERIFIED", "sha256": "a" * 64}
        lines = [
            "INHOUDSTAFEL", "ARTIKELEN", "Art. 6.5.7.2. (vanaf 2020-01-01)",
            "Unrelated body text", "BIJLAGE 5.17.3. (vanaf 2025-01-01)",
            "Synthetic leak detection requirements",
            "BIJLAGE 5.17.7. (vanaf 2025-01-01)",
            "Bijlage 5.17.7. Synthetic overfill requirements",
            "Met behoud van de bepalingen van bijlage 5.17.3 bij dit besluit.",
            "Zie artikel 60 van dit besluit.",
            *[f"Continuation of overfill annex {i}" for i in range(45)],
            "BIJLAGE 5.17.8. (vanaf 2025-01-01)", "Different annex text",
            "BIJLAGE 5.17.7. (vanaf 2026-01-01)", "Second overfill version",
            "Art. 60. (vanaf 2026-01-01)", "Ordinary article restored",
        ]
        blocks = [context.legal_index.Block(s, f"text line {i+1}", line=i+1)
                  for i, s in enumerate(lines)]
        context.legal_index.codex_text_dates(blocks)
        rows = context.legal_index.passages(source, blocks)
        labels = context.legal_index.rubric_block_labels(sid, blocks)
        units = context.projected_context_units(sid, rows, blocks, labels)
        annexes = [u for u in units if context.annex_number(u.article) == "5.17.7"]
        self.assertEqual(len(annexes), 2)
        first = annexes[0]
        self.assertIn("Continuation of overfill annex 24", first.text)
        self.assertNotIn("Unrelated body text", first.text)
        self.assertNotIn("Different annex text", first.text)
        self.assertNotIn("Second overfill version", first.text)
        self.assertNotIn("Art. 6.5.7.2", first.article)
        self.assertIn("2025-01-01", first.article)
        self.assertIn("2026-01-01", annexes[1].article)
        self.assertTrue(any(u.article == "Art. 60" for u in units))
        self.assertEqual({row["id"] for row in rows}, {pid for u in units for pid in u.passages})
        self.assertEqual(rows, context.legal_index.passages(source, blocks))
        canonical = next(row for row in rows if row["id"] == first.passages[-1])
        nav = context.legal_index.navigation_row(canonical, labels)
        self.assertEqual(nav["id"], canonical["id"])
        self.assertEqual(nav["firstBlock"], canonical["firstBlock"])
        self.assertEqual(nav["lastBlock"], canonical["lastBlock"])
        self.assertEqual(nav["sourceSha256"], canonical["sourceSha256"])
        self.assertEqual(nav["locatorStatus"], "ANNEX_NAVIGATION_PROJECTION")
        self.assertTrue(any("Bijlage 5.17.7" in a for a in nav["annexLocators"]))
        bundle = context.gather({sid: first.passages[:1]}, {sid: source},
                                lambda _: (rows, units), {})
        self.assertTrue(any(context.annex_number(u["article"]) == "5.17.7"
                            for u in bundle["target"]))
        self.assertTrue(any(context.annex_number(u["article"]) == "5.17.3"
                            for u in bundle["outbound"] + bundle["target"]))
        self.assertTrue(any("2026-01-01" in u["article"] and
                            context.annex_number(u["article"]) == "5.17.7"
                            for u in bundle["versions"] + bundle["target"]))
        # A boundary passage legitimately identifies both annexes; a wholly
        # contained continuation must not reintroduce the inherited body article.
        boundary = next(row for row in rows
                        if set(context.legal_index.navigation_row(row, labels).get("annexLocators", []))
                        >= {first.article, next(u.article for u in units
                                                if context.annex_number(u.article) == "5.17.3")})
        self.assertEqual(context.legal_index.navigation_row(boundary, labels)["id"], boundary["id"])
        contained = next(row for row in rows if all(
            label is not None and label[1] == first.article
            for label in labels[row["firstBlock"] - 1:row["lastBlock"]]))
        projected = context.legal_index.navigation_row(contained, labels)
        self.assertEqual(projected["annexLocators"], [first.article])
        self.assertEqual(projected["article"], first.article)
        self.assertEqual(projected["legacyArticle"], "Art. 6.5.7.2")
        self.assertEqual(projected["id"], contained["id"])
        exact = context.gather({sid: [contained["id"]]}, {sid: source},
                               lambda _: (rows, units), {})
        self.assertEqual([u["article"] for u in exact["target"]], [first.article])
        self.assertIn(contained["id"], exact["target"][0]["passages"])
        self.assertNotIn("Unrelated body text", exact["target"][0]["text"])
        self.assertNotIn("Different annex text", exact["target"][0]["text"])
        self.assertTrue(any(context.annex_number(u["article"]) == "5.17.3"
                            for u in exact["outbound"]))
        self.assertTrue(any(u["article"] == "Art. 60" for u in exact["outbound"]))
        self.assertTrue(any(u["article"] == annexes[1].article for u in exact["versions"]))
        self.assertFalse(any(u["article"] == "Art. 6.5.7.2"
                             for u in exact["target"] + exact["versions"] + exact["outbound"]))
        self.assertIsNone(context.legal_index.rubric_block_labels("example-act", blocks))

    def test_multipart_annex_boundary_does_not_restore_stale_body_article(self):
        sid = "flemish-vlarem-ii-1995"
        source = {"id": sid, "title": "Synthetic VLAREM consolidation",
                  "authority": "LEGISLATION", "status": "VERIFIED", "sha256": "a" * 64}
        lines = [
            "INHOUDSTAFEL", "ARTIKELEN", "Art. 5.32.7bis. (vanaf 2019-10-01)",
            "Unrelated body text", "BIJLAGE 4.2.5.1. (vanaf 2019-10-01)",
            *[f"First annex continuation {i}" for i in range(20)],
            "BIJLAGE 4.2.5.2.(deel 4) (vanaf 2019-10-01)",
            "See bijlage 4.2.5.2. (deel 5).",
            *[f"Part four continuation {i}" for i in range(25)],
            "BIJLAGE 4.2.5.2. (deel 5) (vanaf 2019-10-01)", "Different part",
            "BIJLAGE 4.2.5.2.(deel 4) (vanaf 2026-01-01)", "Later part four",
            "Art. 60. (vanaf 2026-01-01)", "Ordinary article restored",
        ]
        blocks = [context.legal_index.Block(s, f"text line {i+1}", line=i+1)
                  for i, s in enumerate(lines)]
        context.legal_index.codex_text_dates(blocks)
        rows = context.legal_index.passages(source, blocks)
        labels = context.legal_index.rubric_block_labels(sid, blocks)
        units = context.projected_context_units(sid, rows, blocks, labels)
        first = next(u for u in units if context.annex_number(u.article) == "4.2.5.1")
        parts = [u for u in units if context.annex_number(u.article) == "4.2.5.2 deel 4"]
        self.assertEqual(len(parts), 2)
        self.assertIn("Part four continuation 24", parts[0].text)
        self.assertNotIn("Different part", parts[0].text)
        self.assertNotIn("Later part four", parts[0].text)
        self.assertNotIn("Part four continuation", first.text)
        self.assertEqual({row["id"] for row in rows}, {p for u in units for p in u.passages})
        self.assertEqual(rows, context.legal_index.passages(source, blocks))
        boundary = next(row for row in rows if first.article in
                        context.legal_index.navigation_row(row, labels).get("annexLocators", [])
                        and parts[0].article in
                        context.legal_index.navigation_row(row, labels).get("annexLocators", []))
        projected = context.legal_index.navigation_row(boundary, labels)
        self.assertEqual(projected["id"], boundary["id"])
        self.assertEqual(projected["sourceSha256"], boundary["sourceSha256"])
        self.assertNotIn("Art. 5.32.7bis", projected["article"])
        bundle = context.gather({sid: [boundary["id"]]}, {sid: source},
                                lambda _: (rows, units), {})
        self.assertEqual({u["article"] for u in bundle["target"]}, {first.article, parts[0].article})
        self.assertTrue(any(context.annex_number(u["article"]) == "4.2.5.2 deel 5"
                            for u in bundle["outbound"]))
        self.assertTrue(any(u["article"] == parts[1].article for u in bundle["versions"]))
        self.assertFalse(any(context.annex_number(u["article"]) == "4.2.5.2 deel 5"
                             for u in bundle["versions"]))
        self.assertFalse(any(u["article"] == "Art. 5.32.7bis"
                             for u in bundle["target"] + bundle["versions"]))
        # The original report came from source.search as well as context.
        # Exercise the actual retrieval entry points against the same archive.
        with mock.patch.object(context.legal_index, "manifest", return_value=[source]), \
                mock.patch.object(context.legal_index, "load_source",
                                  return_value=(blocks, None, "VERIFIED")):
            stdout = io.StringIO()
            with contextlib.redirect_stdout(stdout):
                context.legal_index.search(context.ROOT, "bijlage 4.2.5.1", sid, 50)
            results = {r["id"]: r for r in map(json.loads, stdout.getvalue().splitlines())}
            found = results[boundary["id"]]
            self.assertEqual(found["annexLocators"], projected["annexLocators"])
            self.assertEqual(found["article"], projected["article"])
            retrieved = context.legal_index.render_passages(context.ROOT, sid, [boundary["id"]])
        metadata, *original = retrieved[boundary["id"]].splitlines()
        self.assertEqual(json.loads(metadata), projected)
        self.assertEqual(original, [f"{block.where}: {block.text}"
                                    for block in blocks[boundary["firstBlock"] - 1:boundary["lastBlock"]]])
        self.assertIsNone(context.legal_index.rubric_block_labels("example-act", blocks))

    def test_vlarem_bare_annex_section_and_vos_note_end_previous_context(self):
        # #1067: the original range ends rubric 65 with a classification-list
        # VOS note and crosses into 1.1.2, 3.3 and the bare 5.3.2 section 4.
        sid = "flemish-vlarem-ii-1995"
        source = {"id": sid, "title": "Synthetic VLAREM consolidation",
                  "authority": "LEGISLATION", "status": "VERIFIED", "sha256": "a" * 64}
        lines = [
            "ARTIKELEN", "Art. 5.59.1.2. (vanaf 2026-11-03)", "Unrelated body text",
            "Art. Rubriek 57 tot 63. (vanaf 2026-11-03)",
            "57. | Airfields", "63 | Dredged material", "64 | Irrigation",
            "65 | Drainage projects", "1° | Local drainage threshold",
            "noot: A. Maximale grenswaarden voor het VOS-gehalte van verven en vernissen",
            *[f"Coating note continuation {i}" for i in range(25)],
            "BIJLAGE 1.1.2. (vanaf 2026-11-03)", "...",
            "BIJLAGE 3.3. (vanaf 2026-11-03)", "Synthetic criteria",
            "BIJLAGE 5.3.2. 4 (vanaf 2026-11-03)", "4. Synthetic section",
            "See bijlage 5.3.2. 5 at the next section.",
            *[f"Section four continuation {i}" for i in range(25)],
            "BIJLAGE 5.3.2. 5 (vanaf 2026-11-03)", "Different section",
            "BIJLAGE 5.3.2. 4 (vanaf 2025-01-01)", "Historical section four",
            "BIJLAGE 5.3.2. 48° (vanaf 2022-11-26)", "Ordinal section",
            "Art. 60. (vanaf 2026-01-01)", "Restored ordinary article",
        ]
        blocks = [context.legal_index.Block(s, f"text line {i+1}", line=i+1)
                  for i, s in enumerate(lines)]
        context.legal_index.codex_text_dates(blocks)
        rows = context.legal_index.passages(source, blocks)
        labels = context.legal_index.rubric_block_labels(sid, blocks)
        units = context.projected_context_units(sid, rows, blocks, labels)
        rubric, = [u for u in units if context.rubric_number(u.article) == "65"]
        note, = [u for u in units if context.annex_number(u.article) == "1 Noot VOS"]
        criteria, = [u for u in units if context.annex_number(u.article) == "3.3"]
        sections = [u for u in units if context.annex_number(u.article) == "5.3.2 4"]
        self.assertEqual(len(sections), 2)
        self.assertIn("Local drainage threshold", rubric.text)
        self.assertNotIn("Coating note", rubric.text)
        self.assertIn("Coating note continuation 24", note.text)
        self.assertNotIn("Drainage projects", note.text)
        self.assertNotIn("Synthetic criteria", note.text)
        self.assertIn("Synthetic criteria", criteria.text)
        self.assertNotIn("Synthetic section", criteria.text)
        self.assertIn("Section four continuation 24", sections[0].text)
        self.assertNotIn("Different section", sections[0].text)
        self.assertNotIn("Historical section four", sections[0].text)
        self.assertEqual({row["id"] for row in rows}, {p for u in units for p in u.passages})
        boundary = next(row for row in rows if criteria.article in
                        context.legal_index.navigation_row(row, labels).get("annexLocators", [])
                        and sections[0].article in
                        context.legal_index.navigation_row(row, labels).get("annexLocators", []))
        projected = context.legal_index.navigation_row(boundary, labels)
        for key in ("id", "firstBlock", "lastBlock", "sourceSha256", "versionStart", "versionEnd"):
            self.assertEqual(projected[key], boundary[key])
        self.assertNotIn("Art. 5.59.1.2", projected["article"])
        self.assertNotIn(rubric.article, projected.get("rubricLocators", []))
        bundle = context.gather({sid: [boundary["id"]]}, {sid: source},
                                lambda _: (rows, units), {})
        self.assertTrue(any(u["article"] == criteria.article for u in bundle["target"]))
        self.assertTrue(any(u["article"] == sections[0].article for u in bundle["target"]))
        self.assertFalse(any(u["article"] == "Art. 5.59.1.2"
                             for u in bundle["target"] + bundle["versions"]))
        self.assertTrue(any(u["article"] == sections[1].article for u in bundle["versions"]))
        self.assertFalse(any(context.annex_number(u["article"]) == "5.3.2 5"
                             for u in bundle["versions"]))
        self.assertTrue(any(context.annex_number(u["article"]) == "5.3.2 5"
                            for u in bundle["outbound"]))
        # The original prepared context incorrectly expands rubric 65 and
        # the stale body article when the assigned range crosses annexes.
        targets = {u["article"]: u["text"] for u in bundle["target"]}
        self.assertNotIn(rubric.article, targets)
        self.assertNotIn("Art. 5.59.1.2", targets)
        self.assertNotIn("Synthetic section", targets[criteria.article])
        self.assertNotIn("Synthetic criteria", targets[sections[0].article])
        self.assertNotIn("Drainage projects", targets[criteria.article])
        with mock.patch.object(context.legal_index, "manifest", return_value=[source]), \
                mock.patch.object(context.legal_index, "load_source",
                                  return_value=(blocks, None, "VERIFIED")):
            raw = context.legal_index.render_passages(context.ROOT, sid, [boundary["id"]])
        metadata, *original = raw[boundary["id"]].splitlines()
        self.assertEqual(json.loads(metadata), projected)
        self.assertEqual(original, [f"{block.where}: {block.text}"
                                    for block in blocks[boundary["firstBlock"] - 1:boundary["lastBlock"]]])
        self.assertIsNone(context.legal_index.rubric_block_labels("example-act", blocks))

    def test_context_cache_tracks_navigation_implementation(self):
        with tempfile.TemporaryDirectory() as folder:
            parser = pathlib.Path(folder) / "legal-index.py"
            parser.write_text("original navigation")
            with mock.patch.object(context.legal_index, "__file__", str(parser)):
                first = context.cache_dir(list(SOURCES.values()))
                parser.write_text("corrected navigation")
                self.assertNotEqual(first, context.cache_dir(list(SOURCES.values())))

    def test_qualified_annex_sections_and_classification_explanation(self):
        sid = "flemish-vlarem-ii-1995"
        source = {"id": sid, "title": "Synthetic VLAREM consolidation",
                  "authority": "LEGISLATION", "status": "VERIFIED", "sha256": "a" * 64}
        lines = [
            "ARTIKELEN", "Art. 6.13.2.6. (vanaf 2022-01-01)",
            "Unrelated body text", "BIJLAGE 5.3.2. 48° (vanaf 2022-11-26)",
            "Zie bijlage 5.3.2, 49° bij dit besluit.",
            *[f"Subsection 48 continuation {i}" for i in range(45)],
            "BIJLAGE 5.3.2. 49° (vanaf 2022-11-26)", "Different subsection",
            "BIJLAGE 5.3.2. 48° (vanaf 2026-01-01)", "Later version",
            "Art. 5.59.1.2. (vanaf 2026-11-03)", "Different body text",
            "Art. Toelichting (vanaf 2026-11-03)", "BIJLAGE 1. INDELINGSLIJST",
            *[f"Classification explanation {i}" for i in range(45)],
            "Art. Rubriek 1 tot 2.3.4.1. (vanaf 2026-11-03)",
            "1. | Synthetic root rubric",
            "1.1. | Synthetic child rubric",
            "Art. 60. (vanaf 2026-01-01)", "Ordinary article restored",
            "Art. Toelichting (vanaf 2026-01-01)", "Unrelated explanation",
        ]
        blocks = [context.legal_index.Block(s, f"text line {i+1}", line=i+1)
                  for i, s in enumerate(lines)]
        context.legal_index.codex_text_dates(blocks)
        rows = context.legal_index.passages(source, blocks)
        labels = context.legal_index.rubric_block_labels(sid, blocks)
        units = context.projected_context_units(sid, rows, blocks, labels)
        sections = [u for u in units if context.annex_number(u.article) == "5.3.2 48°"]
        self.assertEqual(len(sections), 2)
        first = sections[0]
        self.assertIn("Subsection 48 continuation 44", first.text)
        self.assertNotIn("Unrelated body text", first.text)
        self.assertNotIn("Different subsection", first.text)
        self.assertNotIn("Later version", first.text)
        explanation = next(u for u in units if context.annex_number(u.article) == "1 Toelichting")
        self.assertIn("Classification explanation 44", explanation.text)
        self.assertNotIn("Different body text", explanation.text)
        self.assertNotIn("Synthetic root rubric", explanation.text)
        self.assertNotIn("Unrelated explanation", explanation.text)
        self.assertIsNone(labels[-1])
        self.assertEqual({row["id"] for row in rows}, {p for u in units for p in u.passages})
        for unit in (first, explanation):
            contained = next(row for row in rows if all(
                label is not None and label[1] == unit.article
                for label in labels[row["firstBlock"] - 1:row["lastBlock"]]))
            nav = context.legal_index.navigation_row(contained, labels)
            self.assertEqual(nav["annexLocators"], [unit.article])
            self.assertEqual(nav["id"], contained["id"])
            self.assertEqual(nav["sourceSha256"], contained["sourceSha256"])
            self.assertEqual(nav["locatorStatus"], "ANNEX_NAVIGATION_PROJECTION")
            bundle = context.gather({sid: [contained["id"]]}, {sid: source},
                                    lambda _: (rows, units), {})
            self.assertEqual([u["article"] for u in bundle["target"]], [unit.article])
            if unit is first:
                self.assertIn(sections[1].article, [u["article"] for u in bundle["versions"]])
                self.assertFalse(any(context.annex_number(u["article"]) == "5.3.2 49°"
                                     for u in bundle["versions"]))
                self.assertTrue(any(context.annex_number(u["article"]) == "5.3.2 49°"
                                    for u in bundle["outbound"]))
        boundary = next(row for row in rows if row["id"] in first.passages
                        and any(label is None for label in
                                labels[row["firstBlock"] - 1:row["lastBlock"]]))
        projected = context.legal_index.navigation_row(boundary, labels)
        self.assertIn("Adjacent text (inspect original boundary)", projected["article"])
        self.assertIn(first.article, projected["annexLocators"])
        self.assertEqual(projected["id"], boundary["id"])
        self.assertIsNone(context.legal_index.rubric_block_labels("example-act", blocks))

    def test_vlarem_classification_explanation_split_title_keeps_context_boundary(self):
        sid = "flemish-vlarem-ii-1995"
        source = {"id": sid, "title": "Synthetic VLAREM consolidation",
                  "authority": "LEGISLATION", "status": "VERIFIED", "sha256": "a" * 64}
        lines = [
            "ARTIKELEN", "Art. 5.59.1.2. (vanaf 2026-11-03)",
            "Unrelated body text", "Art. Toelichting (vanaf 2026-11-03)",
            "BIJLAGE 1.", "INDELINGSLIJST",
            *[f"Classification explanation {i}" for i in range(45)],
            "Art. Rubriek 1 tot 2.3.4.1. (vanaf 2026-11-03)",
            "1. | Synthetic root rubric",
            "Art. Toelichting (vanaf 2026-01-01)", "BIJLAGE 2.", "INDELINGSLIJST",
            "Unrelated explanation",
            "Art. Toelichting (vanaf 2025-01-01)", "BIJLAGE 1.",
            "Intervening unrelated text", "INDELINGSLIJST",
        ]
        blocks = [context.legal_index.Block(s, f"text line {i+1}", line=i+1)
                  for i, s in enumerate(lines)]
        context.legal_index.codex_text_dates(blocks)
        rows = context.legal_index.passages(source, blocks)
        labels = context.legal_index.rubric_block_labels(sid, blocks)
        expected = "Bijlage 1 Toelichting · vanaf 2026-11-03 tot unspecified"
        start = lines.index("Art. Toelichting (vanaf 2026-11-03)")
        end = lines.index("Art. Rubriek 1 tot 2.3.4.1. (vanaf 2026-11-03)")
        self.assertIsNone(labels[start - 1])
        self.assertTrue(all(label == (start, expected) for label in labels[start:end]))
        self.assertNotEqual(labels[end], (start, expected))
        self.assertTrue(all(label is None for label in
                            labels[lines.index("Art. Toelichting (vanaf 2026-01-01)"):]))
        units = context.projected_context_units(sid, rows, blocks, labels)
        explanation, = [u for u in units if u.article == expected]
        self.assertIn("Classification explanation 44", explanation.text)
        self.assertNotIn("Unrelated body text", explanation.text)
        self.assertNotIn("Synthetic root rubric", explanation.text)
        self.assertNotIn("Unrelated explanation", explanation.text)
        self.assertEqual({row["id"] for row in rows}, {p for u in units for p in u.passages})
        contained = next(row for row in rows if all(
            label == (start, expected)
            for label in labels[row["firstBlock"] - 1:row["lastBlock"]]))
        projected = context.legal_index.navigation_row(contained, labels)
        self.assertEqual(projected["annexLocators"], [expected])
        for key in ("id", "firstBlock", "lastBlock", "sourceSha256", "versionStart", "versionEnd"):
            self.assertEqual(projected[key], contained[key])
        bundle = context.gather({sid: [contained["id"]]}, {sid: source},
                                lambda _: (rows, units), {})
        self.assertEqual([u["article"] for u in bundle["target"]], [expected])
        self.assertFalse(any("Art. 5.59.1.2" in u["article"] for u in bundle["versions"]))
        # The production reproduction crosses a genuine article/explanation
        # boundary. Keep both targets, but never mix their bodies.
        assigned = [row["id"] for row in rows
                    if row["firstBlock"] <= start + 1 and row["lastBlock"] >= start]
        self.assertTrue(assigned)
        mixed = context.gather({sid: assigned}, {sid: source},
                               lambda _: (rows, units), {})
        article = next(u for u in mixed["target"] if u["article"] == "Art. 5.59.1.2")
        annex = next(u for u in mixed["target"] if u["article"] == expected)
        self.assertIn("Unrelated body text", article["text"])
        self.assertNotIn("Classification explanation", article["text"])
        self.assertIn("BIJLAGE 1. INDELINGSLIJST", annex["text"])
        self.assertNotIn("Unrelated body text", annex["text"])
        self.assertIsNone(context.legal_index.rubric_block_labels("example-act", blocks))

    def test_body_only_context_discovers_explicit_own_annex_references(self):
        sid = "flemish-vlarem-ii-1995"
        source = {"id": sid, "title": "Synthetic VLAREM consolidation", "authority": "LEGISLATION"}
        rows, units = unit_rows(sid, [
            ("Art. 4.5.4.1", "Zie bijlage 4.5.4 bij dit besluit, "
             "bijlage 4.5.5 van dit besluit en bijlage 4.2.5.2. (deel 4) bij dit reglement. "
             "Zie bijlage 99 bij dit besluit. Zie bijlage 8 van de wet van 1 januari 1980. "
             "Zie bijlage 7 zonder nadere aanduiding."),
            ("Bijlage 4.5.4 · vanaf 2014-10-04 tot unspecified", "Synthetic first noise annex"),
            ("Bijlage 4.5.4 · vanaf 2026-01-01 tot unspecified", "Synthetic later noise annex"),
            ("Bijlage 4.5.5 · vanaf 2014-10-04 tot unspecified", "Synthetic second noise annex"),
            ("Bijlage 4.2.5.2 deel 4 · vanaf 2019-10-01 tot unspecified", "Synthetic part four"),
            ("Bijlage 4.2.5.2 deel 5 · vanaf 2019-10-01 tot unspecified", "Synthetic different part"),
            ("Bijlage 8 · vanaf 2014-10-04 tot unspecified", "Unrelated same-number local annex"),
            ("Bijlage 7 · vanaf 2014-10-04 tot unspecified", "Identity-ambiguous local annex"),
        ])
        args = ({sid: units[0].passages}, {sid: source}, lambda _: (rows, units), {})
        bundle = context.gather(*args, limits={"neighbours": 0})
        self.assertEqual([u["article"] for u in bundle["target"]], ["Art. 4.5.4.1"])
        candidates = {u["article"]: u for u in bundle["outbound"]}
        self.assertEqual(set(candidates), {u.article for u in units[1:5]})
        for unit in units[1:5]:
            self.assertEqual(candidates[unit.article]["passages"], unit.passages)
            self.assertEqual(candidates[unit.article]["text"], unit.text)
            self.assertIn("verify instrument and version", candidates[unit.article]["why"])
        self.assertIn(f"{sid}: cited annex 99 not resolved in the extracted text", bundle["missing"])
        self.assertFalse(any("cited annex 8 " in m or "cited annex 7 " in m for m in bundle["missing"]))
        self.assertFalse(bundle["versions"])
        limited = context.gather(*args, limits={"neighbours": 0, "outbound": 1})
        omitted = [u for u in limited["omitted"] if u["section"] == "outbound"]
        self.assertEqual(len(omitted), 3)
        self.assertEqual({u["article"] for u in omitted} |
                         {u["article"] for u in limited["outbound"]}, set(candidates))
        for unit in omitted:
            self.assertEqual(unit["passages"], candidates[unit["article"]]["passages"])
        self.assertTrue(all(u["passages"] for u in omitted))

    def test_body_only_context_discovers_self_qualified_plural_annex_enumerations(self):
        sid = "flemish-vlarem-ii-1995"
        source = {"id": sid, "title": "Synthetic VLAREM consolidation", "authority": "LEGISLATION"}
        rows, units = unit_rows(sid, [
            ("Art. 4.5.2.1", "Zie de bijlagen 4.5.4 en 4.5.5 bij dit besluit aangegeven waarden. "
             "Zie bijlagen 4.5.5, 6, en 99 van dit besluit. "
             "Voir les annexes 10 et 11 du présent arrêté. "
             "Zie bijlagen 7 en 8 van de wet van 1 januari 1980. "
             "Zie bijlagen 12 en 13 zonder nadere aanduiding."),
            ("Bijlage 4.5.4 · vanaf 2014-10-04 tot unspecified", "Synthetic first annex"),
            ("Bijlage 4.5.4 · vanaf 2026-01-01 tot unspecified", "Synthetic later annex"),
            ("Bijlage 4.5.5 · vanaf 2014-10-04 tot unspecified", "Synthetic second annex"),
            ("Bijlage 6 · vanaf unknown tot unspecified", "Synthetic comma-list annex"),
            ("Bijlage 10 · vanaf unknown tot unspecified", "Synthetic French-list annex"),
            ("Bijlage 11 · vanaf unknown tot unspecified", "Synthetic second French-list annex"),
            ("Bijlage 7 · vanaf unknown tot unspecified", "Foreign same-number annex"),
            ("Bijlage 8 · vanaf unknown tot unspecified", "Foreign same-number annex"),
            ("Bijlage 12 · vanaf unknown tot unspecified", "Ambiguous same-number annex"),
            ("Bijlage 13 · vanaf unknown tot unspecified", "Ambiguous same-number annex"),
        ])
        args = ({sid: units[0].passages}, {sid: source}, lambda _: (rows, units), {})
        bundle = context.gather(*args, limits={"neighbours": 0})
        self.assertEqual([u["article"] for u in bundle["target"]], ["Art. 4.5.2.1"])
        candidates = {u["article"]: u for u in bundle["outbound"]}
        self.assertEqual(set(candidates), {u.article for u in units[1:7]})
        for unit in units[1:7]:
            self.assertEqual(candidates[unit.article]["passages"], unit.passages)
            self.assertEqual(candidates[unit.article]["text"], unit.text)
            self.assertIn("verify instrument and version", candidates[unit.article]["why"])
        self.assertIn(f"{sid}: cited annex 99 not resolved in the extracted text", bundle["missing"])
        self.assertFalse(any(f"cited annex {n} " in entry for n in (7, 8, 12, 13)
                             for entry in bundle["missing"]))
        self.assertFalse(bundle["versions"])
        limited = context.gather(*args, limits={"neighbours": 0, "outbound": 1})
        omitted = [u for u in limited["omitted"] if u["section"] == "outbound"]
        self.assertEqual(len(omitted), len(candidates) - 1)
        self.assertEqual({u["article"] for u in omitted} |
                         {u["article"] for u in limited["outbound"]}, set(candidates))
        for unit in omitted:
            self.assertEqual(unit["passages"], candidates[unit["article"]]["passages"])

    def test_self_qualified_chapter_annex_references_preserve_unresolved_scope(self):
        sid = "flemish-vlarem-ii-1995"
        source = {"id": sid, "title": "Synthetic consolidation", "authority": "LEGISLATION"}
        rows, units = unit_rows(sid, [
            ("Art. 5.9.2.3", "Zie bijlage 5.9., hoofdstuk 1 of 2 bij dit besluit. "
             "Zie bijlage 5.9, hoofdstuk 3 van dit besluit. "
             "Zie bijlage 5.9, hoofdstuk 1 of 2 bij dit besluit. "
             "Voir annexe 6, chapitres 1, 2 et 3 du présent arrêté. "
             "Zie bijlage 99, hoofdstuk 4 bij dit besluit. "
             "Zie bijlage 8, hoofdstuk 7 van de wet van 1 januari 1980. "
             "Zie bijlage 7, hoofdstuk 5 zonder nadere aanduiding."),
            ("Bijlage 5.9 · vanaf 2019-10-01 tot unspecified", "BIJLAGE 5.9. ..."),
            ("Bijlage 5.9 · vanaf 2010-01-01 tot unspecified", "Synthetic archived annex"),
            ("Bijlage 5.9 1 · vanaf unknown tot unspecified", "Unverified subsection"),
            ("Bijlage 6 · vanaf unknown tot unspecified", "Synthetic French annex"),
            ("Bijlage 7 · vanaf unknown tot unspecified", "Ambiguous annex"),
            ("Bijlage 8 · vanaf unknown tot unspecified", "Foreign annex"),
        ])
        args = ({sid: units[0].passages}, {sid: source}, lambda _: (rows, units), {})
        bundle = context.gather(*args, limits={"neighbours": 0})
        self.assertEqual([u["article"] for u in bundle["target"]], [units[0].article])
        candidates = {u["article"]: u for u in bundle["outbound"]}
        self.assertEqual(set(candidates), {units[i].article for i in (1, 2, 4)})
        for i in (1, 2, 4):
            candidate = candidates[units[i].article]
            self.assertEqual(candidate["passages"], units[i].passages)
            self.assertIn("annex-level locator only", candidate["why"])
            self.assertIn("chapter unresolved", candidate["why"])
        diagnostics = bundle["missing"]
        self.assertEqual(len([m for m in diagnostics if "cited annex 5.9," in m]), 1)
        self.assertTrue(any("hoofdstuk 1 of 2; hoofdstuk 3" in m for m in diagnostics))
        self.assertTrue(any("cited annex 6, chapitres 1, 2 et 3" in m for m in diagnostics))
        self.assertTrue(any("cited annex 99, hoofdstuk 4" in m for m in diagnostics))
        self.assertFalse(any(f"cited annex {n}," in m for n in (7, 8) for m in diagnostics))
        self.assertEqual(len([m for m in diagnostics if "annex 7, hoofdstuk 5 is cited without naming" in m]), 1)
        self.assertFalse(any("annex 8," in m for m in diagnostics))
        self.assertIn("only a placeholder", candidates[units[1].article]["why"])
        self.assertNotIn("only a placeholder", candidates[units[2].article]["why"])
        self.assertIn("not resolved at chapter level", context.render(bundle, {}, "test"))
        limited = context.gather(*args, limits={"neighbours": 0, "outbound": 0})
        self.assertEqual(limited["missing"], diagnostics)
        omitted = [u for u in limited["omitted"] if u["section"] == "outbound"]
        self.assertEqual({u["article"] for u in omitted}, set(candidates))
        for unit in omitted:
            self.assertEqual(unit["passages"], candidates[unit["article"]]["passages"])
        rendered = context.render(limited, {}, "test", budget=1)
        for i in (1, 2, 4):
            for passage in units[i].passages:
                self.assertIn(passage, rendered)
        self.assertIn("hoofdstuk 1 of 2", rendered)
        self.assertIn("not resolved at chapter level", rendered)

    def test_chapter_citation_without_instrument_follows_its_explicit_attribution(self):
        refs = context.chapter_annex_references
        # VLAREM II art. 5.9.2.3 names its instrument once and cites the same annex again without it.
        self.assertEqual(refs("vermeld in bijlage 5.9., hoofdstuk 1 of 2 bij dit besluit, onder controle. "
                              "In afwijking gelden de voorwaarden, vermeld in bijlage 5.9, hoofdstuk 3 (foliebassins)."),
                         [("5.9", "hoofdstuk 1 of 2", True), ("5.9", "hoofdstuk 3", True)])
        self.assertEqual(refs("bijlage 4, hoofdstuk I. Zie bijlage 5.28, hoofdstuk 4, of een andere code."),
                         [("4", "hoofdstuk I", False), ("5.28", "hoofdstuk 4", False)])
        self.assertEqual(refs("bijlage 5, hoofdstuk 1 bij dit besluit en bijlage 5, hoofdstuk 2 (tabel) van het besluit "
                              "van 1 januari 1980; annexe 5, chapitre 3 de l'arrêté du 1er janvier 1980"),
                         [("5", "hoofdstuk 1", True)])

    def test_plural_annex_context_renders_both_original_locators(self):
        sid = "flemish-vlarem-ii-1995"
        source = {"id": sid, "title": "Synthetic VLAREM consolidation", "authority": "LEGISLATION"}
        rows, units = unit_rows(sid, [
            ("Art. 4.5.2.1", "Zie de bijlagen 4.5.4 en 4.5.5 bij dit besluit aangegeven waarden."),
            ("Bijlage 4.5.4 · vanaf 2014-10-04 tot unspecified", "Synthetic first noise annex"),
            ("Bijlage 4.5.5 · vanaf unknown tot unspecified", "Synthetic undated noise annex"),
        ])
        bundle = context.gather({sid: units[0].passages}, {sid: source},
                                lambda _: (rows, units), {}, limits={"neighbours": 0})
        full = context.render(bundle, {}, "test")
        outbound = full.split("## Same instrument: articles the target cites", 1)[1]
        self.assertEqual(len(bundle["outbound"]), 2)
        for unit in units[1:]:
            self.assertIn(unit.article, outbound)
            self.assertIn(unit.text, outbound)
            for passage in unit.passages:
                self.assertIn(passage, outbound)
        limited = context.render(bundle, {}, "test", budget=1)
        self.assertIn("Not shown: budget reached", limited)
        for unit in units[1:]:
            for passage in unit.passages:
                self.assertIn(passage, limited)
        self.assertIn("retrieve all listed passages with source.passages", limited)

    def test_compound_annex_column_part_scope_remains_unresolved(self):
        sid = "flemish-vlarem-ii-1995"
        source = {"id": sid, "title": "Synthetic consolidation", "authority": "LEGISLATION"}
        rows, units = unit_rows(sid, [
            ("Art. 5.17.1.3", "Zie bijlage 5, kolom 2 van deel 1 en 2, bij dit besluit. "
             "Zie bijlage 5, kolom 2 van deel 1 en 2, bij dit besluit. "
             "Zie bijlage 5., kolom 3 van delen 2 of 4 van dit besluit. "
             "Zie bijlage 99, kolom 1 van deel 1 bij dit besluit. "
             "Zie bijlage 8, kolom 2 van deel 1 en 2 van de wet van 1 januari 1980. "
             "Zie bijlage 7, kolom 2 van deel 1 en 2 zonder nadere aanduiding."),
            ("Bijlage 5 · vanaf 2019-10-01 tot unspecified", "BIJLAGE 5. ..."),
            ("Bijlage 5 · vanaf 2010-01-01 tot unspecified", "Synthetic archived annex"),
            ("Bijlage 5 deel 1 · vanaf unknown tot unspecified", "Synthetic part one"),
            ("Bijlage 5 deel 2 · vanaf unknown tot unspecified", "Synthetic part two"),
            ("Bijlage 5 deel 3 · vanaf unknown tot unspecified", "Unrequested part"),
            ("Bijlage 5 1 · vanaf unknown tot unspecified", "Unverified numbered subsection"),
            ("Bijlage 5.1 · vanaf unknown tot unspecified", "Different annex"),
            ("Bijlage 7 · vanaf unknown tot unspecified", "Ambiguous annex"),
            ("Bijlage 8 · vanaf unknown tot unspecified", "Foreign annex"),
        ])
        args = ({sid: units[0].passages}, {sid: source}, lambda _: (rows, units), {})
        bundle = context.gather(*args, limits={"neighbours": 0})
        self.assertEqual([u["article"] for u in bundle["target"]], [units[0].article])
        candidates = {u["article"]: u for u in bundle["outbound"]}
        self.assertEqual(set(candidates), {u.article for u in units[1:5]})
        for unit in units[1:5]:
            candidate = candidates[unit.article]
            self.assertEqual(candidate["passages"], unit.passages)
            self.assertEqual(candidate["text"], unit.text)
            self.assertIn("column/part scope unresolved", candidate["why"])
        diagnostics = bundle["missing"]
        self.assertEqual(len([m for m in diagnostics if "cited annex 5," in m]), 1)
        self.assertTrue(any("kolom 2 van deel 1 en 2; kolom 3 van delen 2 of 4" in m
                            for m in diagnostics))
        self.assertTrue(any("cited annex 99, kolom 1 van deel 1" in m for m in diagnostics))
        self.assertFalse(any(f"cited annex {n}," in m for n in (7, 8) for m in diagnostics))
        full = context.render(bundle, {}, "test")
        self.assertIn("not resolved at column/part level", full)
        limited = context.gather(*args, limits={"neighbours": 0, "outbound": 0})
        self.assertEqual(limited["missing"], diagnostics)
        omitted = [u for u in limited["omitted"] if u["section"] == "outbound"]
        self.assertEqual({u["article"] for u in omitted}, set(candidates))
        for unit in omitted:
            self.assertEqual(unit["passages"], candidates[unit["article"]]["passages"])
        rendered = context.render(limited, {}, "test", budget=1)
        for unit in units[1:5]:
            for passage in unit.passages:
                self.assertIn(passage, rendered)
        self.assertIn("kolom 2 van deel 1 en 2", rendered)
        self.assertIn("not resolved at column/part level", rendered)

    def test_body_only_context_renders_cited_annex_and_budget_locators(self):
        sid = "flemish-vlarem-ii-1995"
        source = {"id": sid, "title": "Synthetic VLAREM consolidation", "authority": "LEGISLATION"}
        rows, units = unit_rows(sid, [
            ("Art. 4.5.4.1", "Zie bijlage 4.5.4 bij dit besluit en bijlage 2.2.2 bij dit besluit."),
            ("Bijlage 2.2.2 · vanaf unknown tot unspecified", "Synthetic undated annex"),
            ("Bijlage 4.5.4 · vanaf 2014-10-04 tot unspecified", "Synthetic noise annex"),
        ])
        bundle = context.gather({sid: units[0].passages}, {sid: source},
                                lambda _: (rows, units), {}, limits={"neighbours": 0})
        full = context.render(bundle, {}, "test")
        outbound = full.split("## Same instrument: articles the target cites", 1)[1]
        for unit in units[1:]:
            self.assertIn(unit.article, outbound)
            self.assertIn(unit.text, outbound)
            for passage in unit.passages:
                self.assertIn(passage, outbound)
        limited = context.render(bundle, {}, "test", budget=1)
        self.assertIn("Not shown: budget reached", limited)
        for unit in units[1:]:
            for passage in unit.passages:
                self.assertIn(passage, limited)
        self.assertIn("retrieve all listed passages with source.passages", limited)

    def test_budget_omissions_keep_every_passage_locator(self):
        target = ARCHIVE["example-act-1990"][2].passages[:1]
        bundle = context.gather({"example-act-1990": target}, SOURCES, load, mentions())
        entry = bundle["inbound"][0]
        entry["passages"] = ["p-" + f"{i:024x}" for i in range(5)]
        rendered = context.render(bundle, {}, "test", budget=1)
        self.assertIn("Not shown: budget reached", rendered)
        for passage in entry["passages"]:
            self.assertIn(passage, rendered)
        self.assertIn("retrieve all listed passages with source.passages", rendered)

    def test_all_assigned_articles_are_reserved_before_supporting_context(self):
        guide = "example-guidance"
        act = "example-act-1990"
        targets = {guide: ARCHIVE[guide][0].passages, act: ARCHIVE[act][2].passages[:1]}
        bundle = context.gather(targets, SOURCES, load, mentions())
        self.assertEqual({(e["source"], e["article"]) for e in bundle["target"]},
                         {(guide, ""), (act, "Art. 5")})
        self.assertEqual(len(next(e for e in bundle["target"] if e["source"] == act)["passages"]), 2)
        self.assertNotIn(act, {e["source"] for e in bundle["cited"]})
        self.assertEqual(bundle, context.gather(dict(reversed(list(targets.items()))),
                                                SOURCES, load, mentions()))

    def test_collection_limits_preserve_retrieval_locators(self):
        sid = "example-act-1990"
        target = ARCHIVE[sid][2].passages[:1]
        bundle = context.gather({sid: target}, SOURCES, load, mentions(),
                                limits={"inbound": 0, "outbound": 0, "scope": 0,
                                        "external": 0, "versions": 0, "neighbours": 0})
        omitted = bundle["omitted"]
        self.assertTrue({"inbound", "outbound", "scope", "external", "versions"}
                        <= {entry["section"] for entry in omitted})
        rendered = context.render(bundle, {}, "test", budget=1)
        self.assertIn("Additional context omitted by collection limits", rendered)
        for entry in omitted:
            self.assertTrue(entry["passages"])
            for passage in entry["passages"]:
                self.assertIn(passage, rendered)
        self.assertFalse(any("text" in entry for entry in omitted))

    def test_omitted_context_already_shown_elsewhere_is_not_reported(self):
        sid = "example-act-1990"
        bundle = context.gather({sid: ARCHIVE[sid][2].passages}, SOURCES, load, mentions(),
                                limits={"inbound": 0})
        neighbour = ARCHIVE[sid][3].passages
        self.assertTrue(any(e["passages"] == neighbour for e in bundle["neighbours"]))
        self.assertFalse(any(e["passages"] == neighbour for e in bundle["omitted"]))

    def test_unresolved_internal_and_external_references_are_reported(self):
        sid = "example-act-1990"
        rows, units = unit_rows(sid, [
            ("Art. 5", "Art. 5. Zie artikel 99. Artikel 12 van de wet van 1 januari 1980 is van toepassing."),
        ])
        bundle = context.gather({sid: units[0].passages}, SOURCES,
                                lambda source: (rows, units) if source == sid else ([], []), {})
        self.assertIn(f"{sid}: cited art. 99 not resolved in the extracted text", bundle["missing"])
        self.assertIn(f"{sid}: cited art. 12 of instrument dated 1980-01-01 not resolved",
                      bundle["missing"])
        self.assertIn("## Not available", context.render(bundle, {}, "test"))

    def test_guidance_target_gets_the_binding_article_it_cites(self):
        target = ARCHIVE["example-guidance"][0].passages
        bundle = context.gather({"example-guidance": target}, SOURCES, load, mentions())
        self.assertEqual([(e["source"], e["article"]) for e in bundle["cited"]],
                         [("example-act-1990", "Art. 5"), ("example-act-1990-gazette", "Art. 5")])

    def test_concordance_labels_do_not_shadow_operative_articles(self):
        sid = "example-act-1990"
        _, units = unit_rows(sid, [
            ("Art. 22", "Artikel 22 De fabrikant verstrekt veiligheidsinformatie."),
            ("Art. 25", "Artikel 25 De distributeur controleert artikel 22."),
            ("Art. 30", "Artikel 30 De fabrikant bewaart de stukken."),
            ("Art. 22", "Artikel 22"),
            ("Art. 14", "Artikel 14 Artikelen 20 en 25"),
            ("Art. 23", "Artikel 23"),
        ])
        bundle = context.gather({sid: units[1].passages}, SOURCES, lambda _: ([], units), {})
        self.assertEqual([e["text"] for e in bundle["outbound"]], [units[0].text])
        self.assertFalse(any(e["text"] == units[4].text for e in bundle["inbound"]))
        self.assertTrue(context.navigation_only(units[3]))
        self.assertFalse(context.navigation_only(units[0]))

    def test_distinct_substantive_article_occurrences_are_retained(self):
        sid = "example-act-1990"
        _, units = unit_rows(sid, [
            ("Art. 2", "Artikel 2 De werkgever betaalt 80 euro."),
            ("Art. 5", "Artikel 5 Zie artikel 2."),
            ("Art. 2", "Artikel 2 De werkgever betaalt 90 euro."),
        ])
        bundle = context.gather({sid: units[1].passages}, SOURCES, lambda _: ([], units), {})
        self.assertEqual([e["text"] for e in bundle["outbound"]], [units[0].text, units[2].text])

    def test_missing_source_and_passage_are_reported(self):
        bundle = context.gather({"example-act-1990": ["p-" + "f" * 24], "absent": ["p-" + "e" * 24]},
                                {**SOURCES, "absent": {"id": "absent", "title": "Absent"}}, load, mentions())
        self.assertEqual(len(bundle["missing"]), 2)
        self.assertIn("None found mechanically.", context.render(bundle, {}, "test"))

    def test_batch_context_preserves_separate_bundles_and_reuses_inputs(self):
        ids = ["lk-11111111-1111-4111-8111-111111111111", "lk-22222222-2222-4222-8222-222222222222"]
        sid = "example-act-1990"
        with tempfile.TemporaryDirectory() as temp:
            folder = pathlib.Path(temp)
            out = folder / "out"
            out.mkdir()
            (folder / "mentions.json").write_text(json.dumps(mentions()))
            for pid, unit in zip(ids, ARCHIVE[sid][1:3]):
                (folder / (pid + ".json")).write_text(json.dumps({"evidence": [
                    {"sourceId": sid, "passageId": unit.passages[0]}]}))
            with mock.patch.object(context, "PROPOSITIONS", folder), \
                    mock.patch.object(context.legal_index, "manifest", return_value=list(SOURCES.values())), \
                    mock.patch.object(context, "build_cache", return_value=folder) as cache, \
                    mock.patch.object(context, "load_units", side_effect=lambda _, sid: load(sid)) as units, \
                    mock.patch.object(context, "records_by_passage", return_value={}) as records:
                context.main(["--propositions", *ids, "--output-dir", str(out), "--budget", "1000"])
                self.assertEqual(cache.call_count, 1)
                self.assertEqual(records.call_count, 1)
                self.assertEqual(units.call_args_list.count(mock.call(folder, sid)), 1)
                for pid in ids:
                    stdout = io.StringIO()
                    with contextlib.redirect_stdout(stdout):
                        context.main(["--proposition", pid, "--budget", "1000"])
                    self.assertEqual((out / (pid + ".md")).read_bytes(), stdout.getvalue().encode("utf-8"))

    def test_package_targets_reads_research_page(self):
        with tempfile.TemporaryDirectory() as temp:
            page = pathlib.Path(temp) / "legal-research-p1-001.md"
            page.write_text("# Batch\n\n## rq-" + "a" * 32 + "\n\n- Source: [x](../generated/sources/example-act-1990.md)\n"
                            "\n- `p-" + "1" * 24 + "`\n- `p-" + "2" * 24 + "`\n\n## rq-" + "b" * 32 +
                            "\n\n- Source: [y](../generated/sources/other.md)\n- `p-" + "3" * 24 + "`\n")
            self.assertEqual(context.package_targets("rq-" + "a" * 32, temp),
                             {"example-act-1990": ["p-" + "1" * 24, "p-" + "2" * 24]})
            with self.assertRaises(ValueError):
                context.package_targets("rq-" + "c" * 32, temp)


class ReviewPackageInputTests(unittest.TestCase):
    def test_shared_source_order_loaded_once_without_changing_windows(self):
        spec = importlib.util.spec_from_file_location(
            "review_package", pathlib.Path(__file__).with_name("legal-review-package.py"))
        package = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(package)
        orders = {}
        prop = {"evidence": [{"sourceId": "s", "passageId": p}
                             for p in ("b", "c", "missing")]}
        with mock.patch.object(package, "passage_order", return_value=["a", "b", "c", "d"]) as load:
            expected = [("s", "a", False), ("s", "b", True), ("s", "c", True),
                        ("s", "d", False), ("s", "missing", True)]
            self.assertEqual(package._passage_window(None, None, orders, prop, 1, any_cited=True), expected)
            self.assertEqual(package._passage_window(None, None, orders, prop, 1, any_cited=True), expected)
            load.assert_called_once_with("s")


if __name__ == "__main__":
    unittest.main()
