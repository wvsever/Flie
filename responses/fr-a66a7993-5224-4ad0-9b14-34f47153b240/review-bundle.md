# Blind review bundle

Other reviewers' conclusions (`review`, `secondOpinions`) are removed. Do not open `docs/legal-knowledge/review/results/` or `docs/legal-knowledge/research-results/` for these IDs before your own assessment is written. Digest-bearing claims and limitations remain intact and may contain prior reviewer commentary; never attest blindness after seeing such conclusions.

## Checks run by the orchestrator

The orchestrator ran these corpus checks at the base commit. Copy the entries unchanged into the result's `checks` array and do not run the two checks yourself.

```json
[
 {
  "command": "python3 scripts/legal-review.py check --blind",
  "result": "PASS",
  "kind": "EVIDENCE",
  "seconds": 13.7,
  "detail": "run by the remote factory executor at be6efde4e6906af6590863556d500dfc65443519"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.7,
  "detail": "run by the remote factory executor at be6efde4e6906af6590863556d500dfc65443519"
 }
]
```

## lk-03bbe6b1-d72a-4846-b4b6-4680ee5cbe68

- inputSha256: `cfe5215f8b308200d2aec7661a1237654eaf96f6d922f0a61091b627a5f823bd`
- dependencyDigests: `{"lk-388e2baf-ac41-4b8d-bd31-200a54d19de3": "a7255864b0d06c201b4290afbec958ebd7f8794a75754ad28418d110296319a2", "lk-523a2ad6-1731-41e2-948e-f9fa9f3266a9": "6188d7dbe533f1b39e479341b59c80c7fbb8f01ff0e77c73d8a3d400f3c225c0"}`
- passages: flemish-energy-decree-2010/p-63ce7e93b188b2bc53636011 (context), flemish-energy-decree-2010/p-3d78a705446151c2c4ea14da (cited), flemish-energy-decree-2010/p-a3e79ad7243c52a2bbc1ad26 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-03bbe6b1-d72a-4846-b4b6-4680ee5cbe68","kind":"exception","title":"Energiebesluit art. 9.3.5, third paragraph (version from 1 September 2026): in derogation from art. 9.3.4, the creation or transfer of a building right or long lease on the roof of a residential building is exempt from the residential renovation obligation of art. 9.3.4","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-3d78a705446151c2c4ea14da","versionId":"1546006","versionStart":"2026-09-01","quote":"In afwijking van artikel 9.3.4 is het vestigen of overdragen van een opstalrecht of erfpacht op het dak van een residentieel gebouw vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.4."}],"actor":{"text":"The person who creates, transfers or acquires a building right (opstalrecht) or long lease (erfpacht) on the roof of a residential building.","evidenceIds":["e1"]},"action":{"text":"The creation or transfer of such a right on the roof is exempt from the art. 9.3.4 renovation obligation ('In afwijking van artikel 9.3.4').","evidenceIds":["e1"]},"conditions":[{"text":"The building right or long lease is created or transferred on the roof of a residential building.","evidenceIds":["e1"]}],"limitations":["Source: Energiebesluit (flemish-energy-decree-2010, Codex Vlaanderen, LEGISLATION), art. 9.3.5, third paragraph, version 1546006 from 1 September 2026, the only archived version (the archived Codex text valid on 7 January 2027 has the same wording); earlier versions were not read.","The archived guidance page 'Renovatieverplichting voor residentiële gebouwen' (flemish-residential-renovation-obligation) lists the demolition, temporary-construction and heritage exemptions but does not mention this one.","Art. 9.3.5, fifth paragraph, lets the minister regulate how it is shown that a building falls under this exemption (lk-b363661d-bd82-4215-b972-0c7b7747185f); no such ministerial rule was found.","LR5 improvement 2026-12-25: split from lk-adc709ec-f8de-4d08-825a-a480efe9a538 after the blind Opus final review claude-w25-rev-a (package lp-5c3f28b95892821fcac88eab) found the five paragraphs of art. 9.3.5 joined in one record; this record states the roof building-right and long-lease exemption of the third paragraph only. Quotation re-checked against the archived text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-adc709ec-f8de-4d08-825a-a480efe9a538","evidenceIds":["e1"],"note":"Atomic successor: art. 9.3.5, third paragraph (building right or long lease on the roof)"},{"type":"EXCEPTION_TO","target":"lk-388e2baf-ac41-4b8d-bd31-200a54d19de3","evidenceIds":["e1"],"note":"The roof exemption derogates from the art. 9.3.4 label-D obligation stated in the target"},{"type":"EXCEPTION_TO","target":"lk-523a2ad6-1731-41e2-948e-f9fa9f3266a9","evidenceIds":["e1"],"note":"The roof exemption derogates from the later art. 9.3.4 label steps stated in the target"}]}
```

## lk-0cce0a49-c283-4ca2-a531-f519994e9b70

- inputSha256: `eb5467e127f622e38ebe15f10f557ad5d993dd5be77d675b391c61f39de617f1`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-63ce7e93b188b2bc53636011 (context), flemish-energy-decree-2010/p-3d78a705446151c2c4ea14da (cited), flemish-energy-decree-2010/p-a3e79ad7243c52a2bbc1ad26 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0cce0a49-c283-4ca2-a531-f519994e9b70","kind":"reference","title":"Energiebesluit art. 9.3.5, fourth paragraph (version from 1 September 2026): in derogation from art. 9.3.4, the minister may provide an exemption from the renovation obligation for residential temporary movable constructions not permanently anchored to the ground and may distinguish by type of movable construction; the exemption itself is in ministerial decree art. 93/1 (lk-425dea07)","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-3d78a705446151c2c4ea14da","versionId":"1546006","versionStart":"2026-09-01","quote":"In afwijking van artikel 9.3.4 kan de minister voorzien in een vrijstelling van de renovatieverplichting voor residentiële tijdelijke verplaatsbare constructies die niet op permanente wijze met de grond verankerd zijn. De minister kan hierbij een onderscheid maken naargelang het type van verplaatsbare constructie."}],"actor":{"text":"The minister (de minister).","evidenceIds":["e1"]},"action":{"text":"May provide an exemption from the art. 9.3.4 renovation obligation for residential temporary movable constructions not permanently anchored to the ground, and may distinguish by type of movable construction.","evidenceIds":["e1"]},"limitations":["Source: Energiebesluit (flemish-energy-decree-2010, Codex Vlaanderen, LEGISLATION), art. 9.3.5, fourth paragraph, version 1546006 from 1 September 2026, the only archived version (the archived Codex text valid on 7 January 2027 has the same wording); earlier versions were not read.","This paragraph grants a power and exempts nothing by itself. The exemption made under it is ministerial decree of 28 December 2018 art. 93/1 (version from 18 November 2024), held in lk-425dea07-2cdc-4e37-bb59-b524f500fe57; that article exempts temporary movable constructions not permanently anchored to the ground with no duration condition and makes no distinction by type.","The guidance page says that temporary movable constructions 'die minder dan 2 jaar in gebruik worden genomen' need not meet the obligation. Neither art. 9.3.5 nor ministerial decree art. 93/1 has a duration condition, and the definition of a residential building (Energiebesluit art. 1.1.1, § 2, 87°, version from 20 July 2026, same wording in the Codex text valid on 7 January 2027) has no two-year exclusion; a two-year criterion appears only in the definition of a non-residential unit (72°/0/1, a), lk-9d89f00d-ec0b-467a-8b86-fcef4c3470f1). The page's duration is therefore its own wording.","Art. 9.3.5, fifth paragraph, lets the minister regulate how it is shown that a building falls under the exemption made under this paragraph (lk-b363661d-bd82-4215-b972-0c7b7747185f); no such ministerial rule was found.","LR5 improvement 2026-12-25: split from lk-adc709ec-f8de-4d08-825a-a480efe9a538 after the blind Opus final review claude-w25-rev-a (package lp-5c3f28b95892821fcac88eab) found the five paragraphs of art. 9.3.5 joined in one record; this record states the ministerial power of the fourth paragraph only. Quotation re-checked against the archived text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-adc709ec-f8de-4d08-825a-a480efe9a538","evidenceIds":["e1"],"note":"Atomic successor: art. 9.3.5, fourth paragraph (ministerial power to exempt temporary movable constructions)"}]}
```

## lk-248bae32-d392-497a-93cd-dc58f5b93b01

- inputSha256: `e1d4aa716518517fd6180bc149cade2b9088dcd9161d01b371420fa07b441b4f`
- dependencyDigests: `{}`
- passages: mvp-contractor-information-sheet/p-4ac06c04c5e6d20a8f4c55e3 (context), mvp-contractor-information-sheet/p-1a9de43adb7ae662175dc82e (cited), mvp-contractor-information-sheet/p-fd6bf2aa795b4c80d94a7264 (cited), mvp-contractor-information-sheet/p-a736bdfcb1d95dad4cb74267 (context), flemish-energy-decree-2010/p-215ae05d9965497802c88c0a (context), flemish-energy-decree-2010/p-893a202e173824c08b9cbd68 (cited), flemish-energy-decree-2010/p-648b5d0470274538d4c83dad (context), flemish-housing-code-government-decree-2021/p-bb91f6ed55f4cdc5f47e27bb (context), flemish-housing-code-government-decree-2021/p-8570c1348485bbb5715fb9ec (cited), flemish-housing-code-government-decree-2021/p-1459c0367d2506cff31218ce (cited), flemish-energy-decree-2010/p-b3b72802621e5c71832fbe30 (context), flemish-energy-decree-2010/p-b8964b8e3f7dc529049cf371 (cited), flemish-energy-decree-2010/p-f207a6a863ab948fe1dcd86f (cited), flemish-energy-decree-2010-codex-2027-01-07/p-0701346fbc2d0336d4f08d08 (context), flemish-energy-decree-2010-codex-2027-01-07/p-77222a28c81c9cf7420abd61 (cited), flemish-energy-decree-2010-codex-2027-01-07/p-99c7033e1d61918d21fdaeac (context), flemish-housing-code-government-decree-2021/p-9bce90d1d83e76fdcab6ad29 (cited), flemish-energy-decree-2010/p-a0e872d6c02bd59a51b7e71d (context), flemish-housing-code-government-decree-2021/p-935d6ecb506116c88a83fd09 (context), mvp-contractor-information-sheet/p-e4c3a4f87020307858e646a3 (context), mvp-contractor-information-sheet/p-e9aeaad294d0285faeac63b4 (cited), mvp-contractor-information-sheet/p-da2df13f6fb33d3ddcd407e3 (cited), mvp-contractor-information-sheet/p-9cfea8d849d31da31e8a450b (cited), mvp-contractor-information-sheet/p-6d43f853bcb9d9c7fe0c44c9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-248bae32-d392-497a-93cd-dc58f5b93b01","kind":"threshold","title":"Mijn VerbouwPremie / Mijn VerbouwLening contractor information sheet (guidance, published 1 June 2026), floors, read with Energiebesluit art. 6.4.1/1, § 1, first paragraph, 5° and art. 7.9.2/0/12 and Besluit Vlaamse Codex Wonen art. 5.189, § 2, 4°: new floor insulation on solid ground or on the ceiling of a basement or ventilated space under a heated space counts with Rd ≥ 2 m²K/W; related floor works count only together with that insulation (for the loan, foundation works also where the insulation level is already met); works on intermediate floors do not count; an extra layer below Rd 2 does not count for MVP; the sheet says it counts for MVL, but art. 7.9.2/0/12 grants the loan for additional insulation placed by a contractor to reach the minimum Rd of 2 m²K/W","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"mvp-contractor-information-sheet","passageId":"p-1a9de43adb7ae662175dc82e","quote":"- plaatsing van nieuwe vloerisolatie op volle grond of op plafond van kelder/verluchte ruimte onder een\nverwarmde ruimte, met Rd ≥ 2 m²K/W"},{"id":"e2","sourceId":"mvp-contractor-information-sheet","passageId":"p-1a9de43adb7ae662175dc82e","quote":"renovatiewerken, op voorwaarde dat er voldoende nieuwe isolatie geplaatst wordt/werd:"},{"id":"e3","sourceId":"mvp-contractor-information-sheet","passageId":"p-1a9de43adb7ae662175dc82e","quote":"- een (bijkomende) isolatielaag met een Rd-waarde van minder dan 2 m²K/W5"},{"id":"e4","sourceId":"mvp-contractor-information-sheet","passageId":"p-1a9de43adb7ae662175dc82e","quote":"- werken aan vloeren van tussenverdiepingen (= binnenrenovatie)"},{"id":"e5","sourceId":"mvp-contractor-information-sheet","passageId":"p-1a9de43adb7ae662175dc82e","quote":"- afwerking met vloerbekleding (tegels, parket, laminaat, vinyl…)"},{"id":"e6","sourceId":"mvp-contractor-information-sheet","passageId":"p-fd6bf2aa795b4c80d94a7264","quote":"TECHNISCHE INFO STERK AANGERADEN OM TE VERMELDEN OP DE OFFERTE/FACTUUR\n- isolatiemateriaal: merk en type, lambdawaarde, Rd-waarde, geïsoleerde oppervlakte"},{"id":"e91","sourceId":"mvp-contractor-information-sheet","passageId":"p-fd6bf2aa795b4c80d94a7264","quote":"5\nKomt niet in aanmerking voor MVP, komt wel in aanmerking voor MVL."},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-893a202e173824c08b9cbd68","versionId":"1536065","versionStart":"2026-01-01","quote":"5° een premie voor nieuwe vloerisolatie die een aannemer op volle grond heeft geplaatst of nieuwe isolatie die een aannemer op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte heeft geplaatst, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt."},{"id":"e9","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-8570c1348485bbb5715fb9ec","versionId":"1535853","versionStart":"2026-01-01","quote":"a) nieuw geplaatste vloerisolatie op volle grond of nieuw geplaatste isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte volgens de criteria door of krachtens artikel 6.4.1/1, §1, eerste lid, 5°, van het Energiebesluit van 19 november 2010;"},{"id":"e11","sourceId":"flemish-energy-decree-2010","passageId":"p-b8964b8e3f7dc529049cf371","versionId":"1535839","versionStart":"2026-01-01","quote":"1° de investeringen in de categorieën van werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 1° tot en met 6°, van het Besluit Vlaamse Codex Wonen van 2021;"},{"id":"e12","sourceId":"flemish-energy-decree-2010","passageId":"p-b8964b8e3f7dc529049cf371","versionId":"1535839","versionStart":"2026-01-01","quote":"5° de investering in de plaatsing door een aannemer van bijkomende isolatie om te komen tot de minimale warmteweerstand Rd, vermeld in artikel 6.4.1/1, §1, eerste lid, 1°, 3°, 4° en 5°, van dit besluit;"},{"id":"e13","sourceId":"flemish-energy-decree-2010","passageId":"p-b8964b8e3f7dc529049cf371","versionId":"1535839","versionStart":"2026-01-01","quote":"De woning of het gebouw, vermeld in artikel 7.9.2/0/8, ligt in het Vlaamse Gewest en voldoet voor de investeringen, vermeld in het eerste lid, 1° en 5°, aan een van de volgende voorwaarden:\n1° de woning of het gebouw is voor 1 januari 2006 aangesloten op het elektriciteitsdistributienetwerk;\n2° de eerste ingebruikneming ervan dateert volgens de meest recente gegevens van de Federale Overheidsdienst Financiën van vóór 1 januari 2006."},{"id":"e14","sourceId":"flemish-energy-decree-2010-codex-2027-01-07","passageId":"p-77222a28c81c9cf7420abd61","quote":"5° de investering in de plaatsing door een aannemer van bijkomende isolatie om te komen tot de minimale warmteweerstand Rd, vermeld in artikel 6.4.1/1, §1, eerste lid, 1°, 3°, 4° en 5°, van dit besluit;"},{"id":"e15","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-1459c0367d2506cff31218ce","versionId":"1535853","versionStart":"2026-01-01","quote":"De werkzaamheden, vermeld in het eerste lid, 1° tot en met 6°, komen in aanmerking voor een verbouwlening als vermeld in artikel 5.162/1, eerste lid, 2°."},{"id":"e16","sourceId":"flemish-energy-decree-2010","passageId":"p-f207a6a863ab948fe1dcd86f","versionId":"1535839","versionStart":"2026-01-01","quote":"4° de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 4°, d), van het Besluit Vlaamse Codex Wonen van 2021, worden samen uitgevoerd met de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 4°, a), van het Besluit Vlaamse Codex Wonen van 2021, of de aanvrager kan aantonen dat de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 4°, a), van het Besluit Vlaamse Codex Wonen van 2021, al zijn uitgevoerd volgens het niveau van isolatie, vermeld in artikel 6.4.1/1, eerste lid, 5°, van het dit besluit."},{"id":"e17","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-8570c1348485bbb5715fb9ec","versionId":"1535853","versionStart":"2026-01-01","quote":"b) de afbraak en opbouw van draagvloeren op het gelijkvloers, met inbegrip van het verwijderen van asbest, samen met de werkzaamheden, vermeld in punt a);\nc) het aanbrengen van een dekvloer, ook chape genoemd, samen met de werkzaamheden, vermeld in punt a);\nd) het plaatsen van fundering en de behandeling van stabiliteitsproblemen;"},{"id":"e18","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-9bce90d1d83e76fdcab6ad29","versionId":"1535853","versionStart":"2026-01-01","quote":"De werkzaamheden, vermeld in paragraaf 2, eerste lid, 4°, d), komen alleen in aanmerking voor een tegemoetkoming conform dit hoofdstuk als ze samen worden uitgevoerd met de werkzaamheden, vermeld in paragraaf 2, eerste lid, 4°, a)."},{"id":"e21","sourceId":"mvp-contractor-information-sheet","passageId":"p-e9aeaad294d0285faeac63b4","quote":"Welke informatie moet verplicht op de offerte staan?"},{"id":"e22","sourceId":"mvp-contractor-information-sheet","passageId":"p-da2df13f6fb33d3ddcd407e3","quote":"Welke informatie moet de factuur verplicht vermelden?"},{"id":"e23","sourceId":"mvp-contractor-information-sheet","passageId":"p-9cfea8d849d31da31e8a450b","quote":"• de technische en energetische eigenschappen van de toegepaste materialen (bv. isolatie/hoogrendementsglas) en/of\nvan de geplaatste installatie (bv. warmtepomp(boiler)), zoals specifiek vermeld bij elke categorie van werken.1\n• de oppervlakte(n) van de gerenoveerde constructies (bij dak, buitenmuur, vloer, ramen en deuren)"},{"id":"e24","sourceId":"mvp-contractor-information-sheet","passageId":"p-da2df13f6fb33d3ddcd407e3","quote":"Meer details hierover vindt u in het overzicht in Bijlage (‘technische info sterk aangeraden om te vermelden op de offerte/factuur’"}],"actor":{"text":"The contractor placing floor insulation for a customer who applies for Mijn VerbouwPremie (MVP) or Mijn VerbouwLening (MVL).","evidenceIds":["e1"]},"action":{"text":"For the work to count, places new floor insulation on solid ground or new insulation on the ceiling of a basement or ventilated space under a heated space, with a new layer of Rd at least 2 m²K/W.","evidenceIds":["e1","e8","e9"]},"conditions":[{"text":"Related floor works (for example foundations, load-bearing ground floor, screed) count only if sufficient new insulation is placed (sheet). Binding: art. 5.189, § 2, first paragraph, 4°, b) and c) list the removal and rebuilding of load-bearing ground floors and the screed only 'samen met de werkzaamheden, vermeld in punt a)'; foundation and stability works (4°, d)) count for MVP only together with 4°, a) (§ 3, fourth paragraph) and for MVL together with 4°, a) or where the applicant shows that the 4°, a) works were already carried out at the insulation level of art. 6.4.1/1, first paragraph, 5° (art. 7.9.2/0/12, last paragraph, 4°).","evidenceIds":["e2","e17","e18","e16"]},{"text":"The sheet lists, under 'Welke informatie moet verplicht op de offerte staan?' and 'Welke informatie moet de factuur verplicht vermelden?', the technical and energy properties of the materials used, 'zoals specifiek vermeld bij elke categorie van werken', and the areas of the renovated constructions (roof, outer wall, floor, windows and doors); its footnote points for the details to the per-category annex, headed 'technische info sterk aangeraden om te vermelden op de offerte/factuur', which for this category lists brand and type, lambda value, Rd value and insulated area of the insulation material. Agency guidance; this record does not establish which particulars a binding text requires.","evidenceIds":["e21","e22","e23","e24","e6"]},{"text":"For MVL, art. 7.9.2/0/12, first paragraph, 1° grants the loan for the categories of works of art. 5.189, § 2, first paragraph, 1° to 6°, which include the floor insulation of 4°, a) with the art. 6.4.1/1, § 1, first paragraph, 5° criteria; for those investments the dwelling or building must have been connected to the distribution network or first used before 1 January 2006.","evidenceIds":["e11","e9","e13","e15"]}],"exceptions":[{"text":"Not eligible according to the sheet, among others: works on intermediate floors (interior renovation) and finishing with floor covering.","evidenceIds":["e4","e5"]},{"text":"An (additional) insulation layer with Rd below 2 m²K/W: the sheet's footnote 5 says it does not qualify for MVP but does qualify for MVL. The binding text is narrower for MVL: art. 7.9.2/0/12, first paragraph, 5° grants the verbouwlening for 'de plaatsing door een aannemer van bijkomende isolatie om te komen tot de minimale warmteweerstand Rd' of art. 6.4.1/1, § 1, first paragraph, 5° (2 m²K/W), for a dwelling or building connected to the electricity distribution network before 1 January 2006 or first used before that date; the sheet's unconditional statement is guidance and the instrument leads. How existing and additional insulation are assessed together to reach that minimum is not further specified in the text read.","evidenceIds":["e3","e91","e12","e13","e8","e14"]}],"quantities":[{"text":"Rd ≥ 2 m²K/W for the new floor or basement-ceiling layer.","evidenceIds":["e1","e8"]}],"limitations":["Source: Flemish 'Informatieblad aannemers' for Mijn VerbouwPremie (MVP) and Mijn VerbouwLening (MVL), marked 'gepubliceerd op 1-jun-26' (mvp-contractor-information-sheet, SHA-256 96b5ee5d…ed9b0, authority INSTRUCTION): agency guidance, not law. Whether it is still current was not verified. The sheet numbers its footnotes across the document: footnote 3 (text on page 2/9) reads 'Enkel vereist bij een aanvraag MVP, niet bij een aanvraag MVL' and footnote 5 (text on pages 6/9 and 9/9) 'Komt niet in aanmerking voor MVP, komt wel in aanmerking voor MVL'; the markers are attached as quoted.","Binding criteria: Energiebesluit art. 6.4.1/1, § 1, first paragraph (flemish-energy-decree-2010, version 1536065 from 1 January 2026), whose premium rows in that version cover applications filed up to 28 February 2026; for Mijn VerbouwPremie the Besluit Vlaamse Codex Wonen van 2021 (flemish-housing-code-government-decree-2021, art. 5.189, § 2, version 1535853 from 1 January 2026) lists the works and refers to the criteria set 'door of krachtens' art. 6.4.1/1, § 1, first paragraph; the detailed rules from 1 March 2026 are in the ministerial decree of 25 February 2026 (separate records). For Mijn VerbouwLening, Energiebesluit art. 7.9.2/0/12 (flemish-energy-decree-2010, version 1535839 from 1 January 2026, no later version archived in that source) was read: first paragraph, 1° and 5°, the paragraph on buildings for the investments of 1° and 5° (connected to the distribution network or first used before 1 January 2006) and the last paragraph on related works; the Codex text valid on 7 January 2027 (flemish-energy-decree-2010-codex-2027-01-07) has the same wording for these parts and adds a paragraph for associations of co-owners. Art. 5.189, § 2 also states that works 1° to 6° 'komen in aanmerking voor een verbouwlening'. The other loan conditions (art. 7.9.2/0/8 and following, ministerial rules) were not read for this record; the sheet's MVL statements are guidance and the instrument leads where they differ. For MVP from 1 March 2026 see lk-2f7d19ec-98d9-4cc0-9455-af9b5e86eea3.","The technical data the sheet lists for quotes and invoices are headed 'TECHNISCHE INFO STERK AANGERADEN OM TE VERMELDEN OP DE OFFERTE/FACTUUR': a strong recommendation of the agency for these details, while the sheet's general lists of what quotes and invoices 'verplicht' state include the technical and energy properties per category and the areas; both are agency guidance.","LR5 improvement 2026-12-24: split from the compound record lk-539fb210-c6d8-4956-a3f0-921d3d10f745 after the blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (package lp-b6a0d47c28327a18351ee108) found separate rules per work category in one record, the MVP-only minima applied to MVL and recommended invoice data presented as a duty; this record states the floor category. Quotations re-checked against the archived text. The original keeps its text and history.","LR5 improvement 2026-12-25: after the Opus final reviews claude-w25-rev-a and claude-w25-rev-b (package lp-fc4f29ba7078c36847c3f556) the MVL statements were read against Energiebesluit art. 7.9.2/0/12 (additional insulation to reach the minimum Rd, building-age condition, related foundation works) and the binding related-works wording of art. 5.189, § 2, 4° and § 3 was added; the sheet's mandatory quote and invoice content is now stated next to its 'sterk aangeraden' annex. Quotations checked against the archived text.","Research proposition only, not legal advice and not an executable rule; it does not establish that a work, building or person qualifies, that anyone complies or that a premium or loan will be granted."],"relationships":[{"type":"SPLIT_FROM","target":"lk-539fb210-c6d8-4956-a3f0-921d3d10f745","evidenceIds":["e1"],"note":"Atomic successor: floor and basement-ceiling insulation"}]}
```

## lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c

- inputSha256: `a0b84823461ad6b27bc67c2386cc9499911dcbdcf6d0c745ae018b82ef5281f9`
- dependencyDigests: `{}`
- passages: mvp-contractor-information-sheet/p-80f5a5893488f50f5bd450a2 (context), mvp-contractor-information-sheet/p-2357d544a5344ba4f15db658 (cited), mvp-contractor-information-sheet/p-3152aadb08aa2a25ed353ea0 (cited), mvp-contractor-information-sheet/p-8c948d8513502838dffde146 (context), mvp-contractor-information-sheet/p-9cfea8d849d31da31e8a450b (cited), mvp-contractor-information-sheet/p-6d43f853bcb9d9c7fe0c44c9 (cited), mvp-contractor-information-sheet/p-617bd647639864e56b3e205a (context), mvp-contractor-information-sheet/p-1a9de43adb7ae662175dc82e (context), mvp-contractor-information-sheet/p-fd6bf2aa795b4c80d94a7264 (cited), mvp-contractor-information-sheet/p-a736bdfcb1d95dad4cb74267 (context), flemish-energy-decree-2010/p-215ae05d9965497802c88c0a (context), flemish-energy-decree-2010/p-893a202e173824c08b9cbd68 (cited), flemish-energy-decree-2010/p-648b5d0470274538d4c83dad (context), flemish-housing-code-government-decree-2021/p-70e6b034a182ec8b5277bc78 (context), flemish-housing-code-government-decree-2021/p-bb91f6ed55f4cdc5f47e27bb (cited), flemish-housing-code-government-decree-2021/p-8570c1348485bbb5715fb9ec (context), flemish-energy-decree-2010/p-b3b72802621e5c71832fbe30 (context), flemish-energy-decree-2010/p-b8964b8e3f7dc529049cf371 (cited), flemish-energy-decree-2010/p-f207a6a863ab948fe1dcd86f (cited), flemish-energy-decree-2010-codex-2027-01-07/p-0701346fbc2d0336d4f08d08 (context), flemish-energy-decree-2010-codex-2027-01-07/p-77222a28c81c9cf7420abd61 (cited), flemish-energy-decree-2010-codex-2027-01-07/p-99c7033e1d61918d21fdaeac (context), flemish-housing-code-government-decree-2021/p-1459c0367d2506cff31218ce (cited), flemish-housing-code-government-decree-2021/p-9bce90d1d83e76fdcab6ad29 (context), flemish-energy-decree-2010/p-a0e872d6c02bd59a51b7e71d (context), mvp-contractor-information-sheet/p-e4c3a4f87020307858e646a3 (context), mvp-contractor-information-sheet/p-e9aeaad294d0285faeac63b4 (cited), mvp-contractor-information-sheet/p-da2df13f6fb33d3ddcd407e3 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c","kind":"threshold","title":"Mijn VerbouwPremie / Mijn VerbouwLening contractor information sheet (guidance, published 1 June 2026), roof or attic floor, read with Energiebesluit art. 6.4.1/1, § 1, first paragraph, 1° and art. 7.9.2/0/12 and Besluit Vlaamse Codex Wonen art. 5.189, § 2, 1°: new roof or attic-floor insulation of (in)directly heated spaces counts with Rd ≥ 4.5 m²K/W; roof domes need glass with Ug ≤ 1.0 W/m²K for MVP and MVL alike under the binding list (the sheet's footnote says MVP only); related roof works count only together with that insulation (for the loan also where the insulation level is already met); an extra layer below Rd 4.5 does not count for MVP; the sheet says it counts for MVL, but art. 7.9.2/0/12 grants the loan for additional insulation placed by a contractor to reach the minimum Rd of 4.5 m²K/W","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"mvp-contractor-information-sheet","passageId":"p-2357d544a5344ba4f15db658","quote":"- plaatsing van nieuwe dak- of zolderisolatie voor (in)direct verwarmde ruimtes met Rd ≥ 4,5 m²K/W, eventueel"},{"id":"e2","sourceId":"mvp-contractor-information-sheet","passageId":"p-2357d544a5344ba4f15db658","quote":"renovatiewerken, op voorwaarde dat er voldoende nieuwe isolatie geplaatst is:"},{"id":"e3","sourceId":"mvp-contractor-information-sheet","passageId":"p-2357d544a5344ba4f15db658","quote":"plaatsing van dakdoorbrekingen zoals dakramen en lichtkoepels met Ug ≤ 1,0 W/m²K3 en lichtkokers"},{"id":"e4","sourceId":"mvp-contractor-information-sheet","passageId":"p-3152aadb08aa2a25ed353ea0","quote":"dakrenovatie zonder plaatsing voldoende nieuwe isolatie"},{"id":"e5","sourceId":"mvp-contractor-information-sheet","passageId":"p-3152aadb08aa2a25ed353ea0","quote":"een (bijkomende) isolatielaag met een Rd-waarde van minder dan 4,5 m²K/W5"},{"id":"e6","sourceId":"mvp-contractor-information-sheet","passageId":"p-3152aadb08aa2a25ed353ea0","quote":"overzetdak over asbesthoudende dakbedekking"},{"id":"e7","sourceId":"mvp-contractor-information-sheet","passageId":"p-3152aadb08aa2a25ed353ea0","quote":"afwerking binnenkant van dak (bv. gipsplaten)"},{"id":"e8","sourceId":"mvp-contractor-information-sheet","passageId":"p-3152aadb08aa2a25ed353ea0","quote":"TECHNISCHE INFO STERK AANGERADEN OM TE VERMELDEN OP DE OFFERTE/FACTUUR\n- nieuw geplaatst isolatiemateriaal: oppervlakte, merk en type, lambdawaarde, Rd-waarde\n- glas van dakramen en lichtkoepels: oppervlakte en Ug-waarde"},{"id":"e90","sourceId":"mvp-contractor-information-sheet","passageId":"p-6d43f853bcb9d9c7fe0c44c9","quote":"3\nEnkel vereist bij een aanvraag MVP, niet bij een aanvraag MVL."},{"id":"e91","sourceId":"mvp-contractor-information-sheet","passageId":"p-fd6bf2aa795b4c80d94a7264","quote":"5\nKomt niet in aanmerking voor MVP, komt wel in aanmerking voor MVL."},{"id":"e11","sourceId":"flemish-energy-decree-2010","passageId":"p-893a202e173824c08b9cbd68","versionId":"1536065","versionStart":"2026-01-01","quote":"1° een premie voor nieuwe dak- of zoldervloerisolatie die door een aannemer is geplaatst, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 4,5 m2K/W bedraagt."},{"id":"e12","sourceId":"flemish-energy-decree-2010","passageId":"p-893a202e173824c08b9cbd68","versionId":"1536065","versionStart":"2026-01-01","quote":"premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 8 euro/m2 begrensd op 100 m2"},{"id":"e13","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-bb91f6ed55f4cdc5f47e27bb","versionId":"1535853","versionStart":"2026-01-01","quote":"a) het aanbrengen van dak- of zoldervloerisolatie die voldoet aan de criteria door of krachtens artikel 6.4.1/1, §1, eerste lid, 1°"},{"id":"e14","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-bb91f6ed55f4cdc5f47e27bb","versionId":"1535853","versionStart":"2026-01-01","quote":"f) het plaatsen van dakdoorbrekingen, zoals de dak(vlak)ramen, de lichtkoepels die voorzien zijn van glas met een warmtegeleidingscoëfficiënt (Ug) van maximaal 1,0 W/m2K en de lichtkokers;"},{"id":"e31","sourceId":"flemish-energy-decree-2010","passageId":"p-b8964b8e3f7dc529049cf371","versionId":"1535839","versionStart":"2026-01-01","quote":"1° de investeringen in de categorieën van werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 1° tot en met 6°, van het Besluit Vlaamse Codex Wonen van 2021;"},{"id":"e32","sourceId":"flemish-energy-decree-2010","passageId":"p-b8964b8e3f7dc529049cf371","versionId":"1535839","versionStart":"2026-01-01","quote":"5° de investering in de plaatsing door een aannemer van bijkomende isolatie om te komen tot de minimale warmteweerstand Rd, vermeld in artikel 6.4.1/1, §1, eerste lid, 1°, 3°, 4° en 5°, van dit besluit;"},{"id":"e33","sourceId":"flemish-energy-decree-2010","passageId":"p-b8964b8e3f7dc529049cf371","versionId":"1535839","versionStart":"2026-01-01","quote":"De woning of het gebouw, vermeld in artikel 7.9.2/0/8, ligt in het Vlaamse Gewest en voldoet voor de investeringen, vermeld in het eerste lid, 1° en 5°, aan een van de volgende voorwaarden:\n1° de woning of het gebouw is voor 1 januari 2006 aangesloten op het elektriciteitsdistributienetwerk;\n2° de eerste ingebruikneming ervan dateert volgens de meest recente gegevens van de Federale Overheidsdienst Financiën van vóór 1 januari 2006."},{"id":"e34","sourceId":"flemish-energy-decree-2010-codex-2027-01-07","passageId":"p-77222a28c81c9cf7420abd61","quote":"5° de investering in de plaatsing door een aannemer van bijkomende isolatie om te komen tot de minimale warmteweerstand Rd, vermeld in artikel 6.4.1/1, §1, eerste lid, 1°, 3°, 4° en 5°, van dit besluit;"},{"id":"e35","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-1459c0367d2506cff31218ce","versionId":"1535853","versionStart":"2026-01-01","quote":"De werkzaamheden, vermeld in het eerste lid, 1° tot en met 6°, komen in aanmerking voor een verbouwlening als vermeld in artikel 5.162/1, eerste lid, 2°."},{"id":"e20","sourceId":"flemish-energy-decree-2010","passageId":"p-f207a6a863ab948fe1dcd86f","versionId":"1535839","versionStart":"2026-01-01","quote":"1° de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 1°, b), tot en met g), van het Besluit Vlaamse Codex Wonen van 2021, worden samen uitgevoerd met het werk, vermeld in artikel 5.189, §2, eerste lid, 1°, a), van het Besluit Vlaamse Codex Wonen van 2021, of de aanvrager kan aantonen dat de premiewoning al voldoet aan het niveau van isolatie, vermeld in artikel 6.4.1/1, eerste lid, 1°, van dit besluit;"},{"id":"e21","sourceId":"mvp-contractor-information-sheet","passageId":"p-e9aeaad294d0285faeac63b4","quote":"Welke informatie moet verplicht op de offerte staan?"},{"id":"e22","sourceId":"mvp-contractor-information-sheet","passageId":"p-da2df13f6fb33d3ddcd407e3","quote":"Welke informatie moet de factuur verplicht vermelden?"},{"id":"e23","sourceId":"mvp-contractor-information-sheet","passageId":"p-9cfea8d849d31da31e8a450b","quote":"• de technische en energetische eigenschappen van de toegepaste materialen (bv. isolatie/hoogrendementsglas) en/of\nvan de geplaatste installatie (bv. warmtepomp(boiler)), zoals specifiek vermeld bij elke categorie van werken.1\n• de oppervlakte(n) van de gerenoveerde constructies (bij dak, buitenmuur, vloer, ramen en deuren)"},{"id":"e24","sourceId":"mvp-contractor-information-sheet","passageId":"p-da2df13f6fb33d3ddcd407e3","quote":"Meer details hierover vindt u in het overzicht in Bijlage (‘technische info sterk aangeraden om te vermelden op de offerte/factuur’"}],"actor":{"text":"The contractor placing roof or attic-floor insulation and related roof works for a customer who applies for Mijn VerbouwPremie (MVP) or Mijn VerbouwLening (MVL).","evidenceIds":["e1","e2"]},"action":{"text":"For the work to count, places new roof or attic-floor insulation over (in)directly heated spaces with a thermal resistance Rd of at least 4.5 m²K/W, the binding minimum for the newly placed layer.","evidenceIds":["e1","e11","e13"]},"conditions":[{"text":"Roof penetrations: Besluit Vlaamse Codex Wonen art. 5.189, § 2, first paragraph, 1°, f) lists 'het plaatsen van dakdoorbrekingen, zoals de dak(vlak)ramen, de lichtkoepels die voorzien zijn van glas met een warmtegeleidingscoëfficiënt (Ug) van maximaal 1,0 W/m2K en de lichtkokers'; the works of 1° to 6° qualify for the allowance and for a verbouwlening (art. 5.189, § 2; Energiebesluit art. 7.9.2/0/12, first paragraph, 1°), so on the binding text the Ug condition for domes applies to MVP and MVL alike. The sheet requires Ug ≤ 1.0 W/m²K for roof windows and domes and marks this with footnote 3, 'Enkel vereist bij een aanvraag MVP, niet bij een aanvraag MVL'; that footnote conflicts with the binding text, which leads. The binding text attaches the Ug value expressly to the domes; whether it also covers roof windows (dak(vlak)ramen) is not explicit.","evidenceIds":["e3","e90","e14","e31","e35"]},{"text":"Related roof renovation works count only if sufficient new insulation is placed (sheet); for MVP the binding related-works rule is art. 5.189, § 3 (lk-b7e51807-37d5-4cee-aa1a-cb377db4cd8a); for MVL the works of art. 5.189, § 2, first paragraph, 1°, b) to g) count only if carried out together with 1°, a) or if the applicant shows that the dwelling already meets the insulation level of art. 6.4.1/1, first paragraph, 1° (art. 7.9.2/0/12, last paragraph, 1°).","evidenceIds":["e2","e20"]},{"text":"The art. 6.4.1/1 premium rows quoted cover applications filed up to 28 February 2026.","evidenceIds":["e12"]},{"text":"The sheet lists, under 'Welke informatie moet verplicht op de offerte staan?' and 'Welke informatie moet de factuur verplicht vermelden?', the technical and energy properties of the materials used, 'zoals specifiek vermeld bij elke categorie van werken', and the areas of the renovated constructions (roof, outer wall, floor, windows and doors); its footnote points for the details to the per-category annex, headed 'technische info sterk aangeraden om te vermelden op de offerte/factuur', which for this category lists area, brand and type, lambda value and Rd value of the new insulation and area and Ug value of the glass of roof windows and domes. Agency guidance; this record does not establish which particulars a binding text requires.","evidenceIds":["e21","e22","e23","e24","e8"]}],"exceptions":[{"text":"Not eligible according to the sheet: roof renovation without sufficient new insulation; interior finishing of the roof; an overlay roof over asbestos-containing roofing.","evidenceIds":["e4","e6","e7"]},{"text":"An (additional) insulation layer with Rd below 4.5 m²K/W: the sheet's footnote 5 says it does not qualify for MVP but does qualify for MVL. The binding text is narrower for MVL: art. 7.9.2/0/12, first paragraph, 5° grants the verbouwlening for 'de plaatsing door een aannemer van bijkomende isolatie om te komen tot de minimale warmteweerstand Rd' of art. 6.4.1/1, § 1, first paragraph, 1° (4.5 m²K/W), for a dwelling or building connected to the electricity distribution network before 1 January 2006 or first used before that date; the sheet's unconditional statement is guidance and the instrument leads. How existing and additional insulation are assessed together to reach that minimum is not further specified in the text read.","evidenceIds":["e5","e91","e32","e33","e11","e34"]}],"quantities":[{"text":"Rd ≥ 4.5 m²K/W for the new roof or attic-floor layer; Ug ≤ 1.0 W/m²K for the glass of roof domes (binding list, MVP and MVL; the sheet also names roof windows and says MVP only).","evidenceIds":["e1","e11","e14","e3","e90"]}],"limitations":["Source: Flemish 'Informatieblad aannemers' for Mijn VerbouwPremie (MVP) and Mijn VerbouwLening (MVL), marked 'gepubliceerd op 1-jun-26' (mvp-contractor-information-sheet, SHA-256 96b5ee5d…ed9b0, authority INSTRUCTION): agency guidance, not law. Whether it is still current was not verified. The sheet numbers its footnotes across the document: footnote 3 (text on page 2/9) reads 'Enkel vereist bij een aanvraag MVP, niet bij een aanvraag MVL' and footnote 5 (text on pages 6/9 and 9/9) 'Komt niet in aanmerking voor MVP, komt wel in aanmerking voor MVL'; the markers are attached as quoted.","Binding criteria: Energiebesluit art. 6.4.1/1, § 1, first paragraph (flemish-energy-decree-2010, version 1536065 from 1 January 2026), whose premium rows in that version cover applications filed up to 28 February 2026; for Mijn VerbouwPremie the Besluit Vlaamse Codex Wonen van 2021 (flemish-housing-code-government-decree-2021, art. 5.189, § 2, version 1535853 from 1 January 2026) lists the works and refers to the criteria set 'door of krachtens' art. 6.4.1/1, § 1, first paragraph; the detailed rules from 1 March 2026 are in the ministerial decree of 25 February 2026 (separate records). For Mijn VerbouwLening, Energiebesluit art. 7.9.2/0/12 (flemish-energy-decree-2010, version 1535839 from 1 January 2026, no later version archived in that source) was read: first paragraph, 1° and 5°, the paragraph on buildings for the investments of 1° and 5° (connected to the distribution network or first used before 1 January 2006) and the last paragraph on related works; the Codex text valid on 7 January 2027 (flemish-energy-decree-2010-codex-2027-01-07) has the same wording for these parts and adds a paragraph for associations of co-owners. Art. 5.189, § 2 also states that works 1° to 6° 'komen in aanmerking voor een verbouwlening'. The other loan conditions (art. 7.9.2/0/8 and following, ministerial rules) were not read for this record; the sheet's MVL statements are guidance and the instrument leads where they differ. Details of the Rd calculation for MVP from 1 March 2026: lk-6f77973c-2efe-4c90-be0d-a0bf3676c999.","The technical data the sheet lists for quotes and invoices are headed 'TECHNISCHE INFO STERK AANGERADEN OM TE VERMELDEN OP DE OFFERTE/FACTUUR': a strong recommendation of the agency for these details, while the sheet's general lists of what quotes and invoices 'verplicht' state include the technical and energy properties per category and the areas; both are agency guidance.","LR5 improvement 2026-12-24: split from the compound record lk-539fb210-c6d8-4956-a3f0-921d3d10f745 after the blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (package lp-b6a0d47c28327a18351ee108) found separate rules per work category in one record, the MVP-only minima applied to MVL and recommended invoice data presented as a duty; this record states the roof and attic-floor category. Quotations re-checked against the archived text. The original keeps its text and history.","LR5 improvement 2026-12-25: after the Opus final reviews claude-w25-rev-a and claude-w25-rev-b (package lp-fc4f29ba7078c36847c3f556) the MVL statements were read against Energiebesluit art. 7.9.2/0/12: the roof-dome Ug condition of art. 5.189, § 2, 1°, f) is stated for MVP and MVL, with the sheet's footnote 3 as conflicting guidance; the extra-layer rule follows art. 7.9.2/0/12, 5° and the MVL related-works rule its last paragraph, 1°; the sheet's mandatory quote and invoice content is now stated next to its 'sterk aangeraden' annex. Quotations checked against the archived text.","Research proposition only, not legal advice and not an executable rule; it does not establish that a work, building or person qualifies, that anyone complies or that a premium or loan will be granted."],"relationships":[{"type":"SPLIT_FROM","target":"lk-539fb210-c6d8-4956-a3f0-921d3d10f745","evidenceIds":["e1"],"note":"Atomic successor: roof and attic-floor insulation"}]}
```

## lk-3989c52d-23c4-4ca1-8f24-144058b80566

- inputSha256: `38c3b7aed7a66a60534200c0df7fd0c047fcf6d641dbffac0d8d090de30eb176`
- dependencyDigests: `{"lk-388e2baf-ac41-4b8d-bd31-200a54d19de3": "a7255864b0d06c201b4290afbec958ebd7f8794a75754ad28418d110296319a2", "lk-523a2ad6-1731-41e2-948e-f9fa9f3266a9": "6188d7dbe533f1b39e479341b59c80c7fbb8f01ff0e77c73d8a3d400f3c225c0"}`
- passages: flemish-energy-decree-2010/p-63ce7e93b188b2bc53636011 (context), flemish-energy-decree-2010/p-3d78a705446151c2c4ea14da (cited), flemish-energy-decree-2010/p-a3e79ad7243c52a2bbc1ad26 (context), flemish-energy-climate-various-provisions-2025-12-12/p-5b8a2485a6d51d8c7ff8fb74 (context), flemish-energy-climate-various-provisions-2025-12-12/p-7884f8d4b744c3eb03756b57 (cited), flemish-energy-climate-various-provisions-2025-12-12/p-aa5513ed399734a7878dad1e (context), flemish-energy-climate-various-provisions-2025-12-12/p-d6c9fb9c84451909f2ffbd1f (context), flemish-energy-climate-various-provisions-2025-12-12/p-b151dc99fd85a1b9b88c7b0a (cited), flemish-energy-climate-various-provisions-2025-12-12/p-0ef0c185302b71c5bf0b43fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3989c52d-23c4-4ca1-8f24-144058b80566","kind":"exception","title":"Energiebesluit art. 9.3.5, first paragraph (version from 1 September 2026): in derogation from art. 9.3.4, residential buildings demolished within six years after the sale, exchange, gift or contribution to a legal person in full ownership, or after the creation or transfer of the long lease or building right, are exempt from the residential renovation obligation of art. 9.3.4","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-3d78a705446151c2c4ea14da","versionId":"1546006","versionStart":"2026-09-01","quote":"In afwijking van artikel 9.3.4 zijn residentiële gebouwen die binnen zes jaar na de verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom of na de vestiging of overdracht van de erfpacht of het opstalrecht worden gesloopt vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.4."},{"id":"e2","sourceId":"flemish-energy-climate-various-provisions-2025-12-12","passageId":"p-7884f8d4b744c3eb03756b57","quote":"In artikel 9.3.5 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 8 juli 2022 en gewijzigd bij de besluiten van de Vlaamse Regering van 2 december 2022 en 16 juni 2023, wordt het woord “vijf” vervangen door het woord “zes”."},{"id":"e3","sourceId":"flemish-energy-climate-various-provisions-2025-12-12","passageId":"p-b151dc99fd85a1b9b88c7b0a","quote":"Artikel 3, artikel 4, artikel 7, artikel 8, artikel 39, artikel 40, artikel 42, artikel 57, artikel 58, artikel 59, artikel 60, artikel 74, artikel 75, artikel 76, artikel 77, artikel 78 en artikel 84 tot en met 91 treden in werking op 1 januari 2026."}],"actor":{"text":"The owner, building-right holder or long leaseholder of a residential building that would otherwise fall under art. 9.3.4.","evidenceIds":["e1"]},"action":{"text":"Is exempt from the art. 9.3.4 renovation obligation when the residential building is demolished within six years after the qualifying transaction ('In afwijking van artikel 9.3.4').","evidenceIds":["e1"]},"conditions":[{"text":"The building is demolished within six years after the sale, exchange, gift or contribution to a legal person in full ownership, or after the creation or transfer of the long lease or building right.","evidenceIds":["e1"]}],"timing":[{"text":"The demolition term is six years: art. 77 of the decision of 12 December 2025 replaced 'vijf' by 'zes' in art. 9.3.5, in force from 1 January 2026 (art. 95).","evidenceIds":["e1","e2","e3"]}],"quantities":[{"text":"Six years after the qualifying transaction.","evidenceIds":["e1","e2"]}],"limitations":["Source: Energiebesluit (flemish-energy-decree-2010, Codex Vlaanderen, LEGISLATION), art. 9.3.5, first paragraph, version 1546006 from 1 September 2026, the only archived version (the archived Codex text valid on 7 January 2027 has the same wording); earlier versions were not read. Art. 46 of the decision of 29 May 2026 replaced 'notariële overdracht' by 'verkoop, ruil, schenking of inbreng in een rechtspersoon' in art. 9.3.5.","Art. 9.3.5, fifth paragraph, lets the minister regulate how it is shown that a building falls under this exemption (lk-b363661d-bd82-4215-b972-0c7b7747185f); no such ministerial rule was found.","For a construction company: the exemption matters when quoting renovation works; Flie must not decide whether a client's building is exempt.","LR5 improvement 2026-12-25: split from lk-adc709ec-f8de-4d08-825a-a480efe9a538 after the blind Opus final review claude-w25-rev-a (package lp-5c3f28b95892821fcac88eab) found the five paragraphs of art. 9.3.5 joined in one record; this record states the demolition exemption of the first paragraph only. Quotation re-checked against the archived text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-adc709ec-f8de-4d08-825a-a480efe9a538","evidenceIds":["e1"],"note":"Atomic successor: art. 9.3.5, first paragraph (demolition within six years)"},{"type":"EXCEPTION_TO","target":"lk-388e2baf-ac41-4b8d-bd31-200a54d19de3","evidenceIds":["e1"],"note":"The demolition exemption derogates from the art. 9.3.4 label-D obligation stated in the target"},{"type":"EXCEPTION_TO","target":"lk-523a2ad6-1731-41e2-948e-f9fa9f3266a9","evidenceIds":["e1"],"note":"The demolition exemption derogates from the later art. 9.3.4 label steps stated in the target"}]}
```

## lk-523a2ad6-1731-41e2-948e-f9fa9f3266a9

- inputSha256: `6188d7dbe533f1b39e479341b59c80c7fbb8f01ff0e77c73d8a3d400f3c225c0`
- dependencyDigests: `{"lk-f84eb84a-d1ce-454f-93b0-032a3184e8b3": "1e9deb0703a6219af6225796d68ea491dcf531cc88de56f18e1083a0320f7388"}`
- passages: flemish-energy-decree-2010/p-bdb3ba48f2d6c801703815bc (context), flemish-energy-decree-2010/p-63ce7e93b188b2bc53636011 (cited), flemish-energy-decree-2010/p-3d78a705446151c2c4ea14da (context), flemish-energy-decree-2010-codex-2027-01-07/p-2286f920123cdf9e84c80d17 (context), flemish-energy-decree-2010-codex-2027-01-07/p-97b8ed07513f240381bd16ba (cited), flemish-energy-decree-2010-codex-2027-01-07/p-b4fb9bcddce4c29428722c59 (context), flemish-residential-renovation-obligation/p-2bba655b0097d1c45c42cadb (context), flemish-residential-renovation-obligation/p-0839ea832fcea1d7cb933ae0 (cited), flemish-residential-renovation-obligation/p-b72bf2cd0ac65920ce121f8f (context), flemish-energy-decree-2010/p-dcd8987b16a1590b828e8b33 (context), flemish-energy-decree-2010/p-59037c7db77b41b2e0fd59ba (cited), flemish-energy-decree-2010/p-f10201bb899e21e460807169 (context), flemish-energy-decree-2010/p-a3e79ad7243c52a2bbc1ad26 (cited), flemish-energy-decree-2010/p-cb4d0d876dfbd7e6d42cfe18 (context), flemish-energy-decree-2010-codex-2027-01-07/p-6f79db36c11c7a696c8c14ea (context), flemish-energy-decree-2010-codex-2027-01-07/p-8bae090a35dc943258bc7743 (cited), flemish-energy-decree-2010-codex-2027-01-07/p-a69bdaebba6ef48e2f39dffd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-523a2ad6-1731-41e2-948e-f9fa9f3266a9","kind":"threshold","title":"Energiebesluit art. 9.3.4, first paragraph, 2° to 5° (version from 1 September 2026; same text in the Codex version valid on 7 January 2027): for authentic deeds executed from 1 January 2028, residential buildings and units must reach label C within six years; from 1 January 2035 label B for single-family houses and collective residential buildings and label C for apartments; from 1 January 2040 label A and label B; from 1 January 2045 label A for both; the abolition of these steps announced in the 2024-2029 coalition agreement is not in the instrument; a change of destination within six years of the deed takes the levels of art. 9.3.7 instead","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-63ce7e93b188b2bc53636011","versionId":"1546005","versionStart":"2026-09-01","quote":"Residentiële gebouwen en residentiële eenheden voldoen binnen uiterlijk zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht aan de volgende minimale energieprestatieniveaus:"},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-63ce7e93b188b2bc53636011","versionId":"1546005","versionStart":"2026-09-01","quote":"2° de authentieke akte wordt verleden vanaf 1 januari 2028:\na) label C in geval van eengezinswoningen en collectieve woongebouwen;\nb) label C in geval van een appartement;\n3° de authentieke akte wordt verleden vanaf 1 januari 2035:\na) label B in geval van eengezinswoningen en collectieve woongebouwen;\nb) label C in geval van een appartement;\n4° de authentieke akte wordt verleden vanaf 1 januari 2040:\na) label A in geval van eengezinswoningen en collectieve woongebouwen;\nb) label B in geval van een appartement;\n5° de authentieke akte wordt verleden vanaf 1 januari 2045:\na) label A in geval van eengezinswoningen en collectieve woongebouwen;\nb) label A in geval van een appartement."},{"id":"e3","sourceId":"flemish-energy-decree-2010-codex-2027-01-07","passageId":"p-97b8ed07513f240381bd16ba","quote":"2° de authentieke akte wordt verleden vanaf 1 januari 2028:\na) label C in geval van eengezinswoningen en collectieve woongebouwen;\nb) label C in geval van een appartement;\n3° de authentieke akte wordt verleden vanaf 1 januari 2035:\na) label B in geval van eengezinswoningen en collectieve woongebouwen;\nb) label C in geval van een appartement;\n4° de authentieke akte wordt verleden vanaf 1 januari 2040:\na) label A in geval van eengezinswoningen en collectieve woongebouwen;\nb) label B in geval van een appartement;\n5° de authentieke akte wordt verleden vanaf 1 januari 2045:\na) label A in geval van eengezinswoningen en collectieve woongebouwen;\nb) label A in geval van een appartement."},{"id":"e4","sourceId":"flemish-residential-renovation-obligation","passageId":"p-0839ea832fcea1d7cb933ae0","quote":"In het Vlaamse regeerakkoord 2024-2029 zijn wijzigingen van de renovatieplicht aangekondigd. De renovatieplicht wordt beperkt tot op het huidige niveau van label D. Het verdere verstrengingspad (dat gepland was vanaf 2028, zie hieronder) wordt afgeschaft."},{"id":"e5","sourceId":"flemish-residential-renovation-obligation","passageId":"p-0839ea832fcea1d7cb933ae0","quote":"Label A is het einddoel voor iedere woning of appartement tegen 2050. Het langetermijnpad werd vastgelegd met verstrengingen in 2028, 2035, 2040 en 2045."},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-59037c7db77b41b2e0fd59ba","versionId":"1454301","versionStart":"2022-09-01","quote":"De verplichtingen, vermeld in artikel 9.3.4, worden opgelegd aan respectievelijk de eigenaar, de opstalhouder of de erfpachter. Als er verschillende eigenaars, opstalhouders of erfpachters zijn, rust de voormelde verplichting op elk van hen."},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-a3e79ad7243c52a2bbc1ad26","versionId":"1546007","versionStart":"2026-09-01","quote":"In geval een gebouw of gebouweenheid dat valt onder de verplichtingen, vermeld in afdeling I of afdeling II, binnen de zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht van bestemming wijzigt, gelden in afwijking van artikel 9.3.1 en 9.3.4 de volgende minimale energieprestatieniveaus:"},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-a3e79ad7243c52a2bbc1ad26","versionId":"1546007","versionStart":"2026-09-01","quote":"7° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een eengezinswoning of collectief woongebouw en ondergaat een bestemmingswijziging tot een appartement: de minimale energieprestatieniveaus, vermeld in artikel 9.3.4 en artikel 9.3.5, die voor appartementen van toepassing waren op datum van het verlijden van de authentieke akte;\n8° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een appartement en ondergaat een bestemmingswijziging tot een eengezinswoning of collectief woongebouw: de minimale energieprestatieniveaus, vermeld in artikel 9.3.4 en artikel 9.3.5, die voor eengezinswoningen of collectieve woongebouwen van toepassing waren op datum van het verlijden van de authentieke akte;"},{"id":"e9","sourceId":"flemish-energy-decree-2010","passageId":"p-a3e79ad7243c52a2bbc1ad26","versionId":"1546007","versionStart":"2026-09-01","quote":"11° het residentiële gebouw of de residentiële gebouweenheid, of het niet-residentiële gebouw of de niet-residentiële gebouweenheid ondergaat een bestemmingswijziging tot een industrieel gebouw of een gebouw van een landbouwgebouw dat niet voor bewoning bestemd is: geen minimaal energieprestatieniveau."},{"id":"e10","sourceId":"flemish-energy-decree-2010","passageId":"p-63ce7e93b188b2bc53636011","versionId":"1546005","versionStart":"2026-09-01","quote":"In geval een gebouw of gebouweenheid dat valt onder de verplichtingen, vermeld in dit artikel, binnen de zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht samengevoegd wordt met een ander gebouw of andere gebouweenheid, behaalt het nieuw verkregen gebouw of gebouweenheid, met behoud van de toepassing van artikel 9.3.4, artikel 9.3.5 en artikel 9.3.6, de vooropgestelde eisen vermeld in dit artikel of in geval van bestemmingswijziging, vermeld in artikel 9.3.7."},{"id":"e11","sourceId":"flemish-energy-decree-2010","passageId":"p-63ce7e93b188b2bc53636011","versionId":"1546005","versionStart":"2026-09-01","quote":"In geval een gebouw of gebouweenheid dat valt onder de verplichtingen, vermeld in dit artikel, binnen de zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht opgesplitst wordt in meerdere gebouwen of gebouweenheden, behalen alle gebouwen of gebouweenheden met behoud van de toepassing van artikel 9.3.4, artikel 9.3.5 en artikel 9.3.6, de vooropgestelde eisen, vermeld in dit artikel, of in geval van bestemmingswijziging, vermeld in artikel 9.3.7."},{"id":"e12","sourceId":"flemish-energy-decree-2010-codex-2027-01-07","passageId":"p-8bae090a35dc943258bc7743","quote":"In geval een gebouw of gebouweenheid dat valt onder de verplichtingen, vermeld in afdeling I of afdeling II, binnen de zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht van bestemming wijzigt, gelden in afwijking van artikel 9.3.1 en 9.3.4 de volgende minimale energieprestatieniveaus:"}],"actor":{"text":"The owner, building-right holder or long leaseholder of the residential building or unit, each of them where there are several (art. 9.3.6).","evidenceIds":["e6"]},"action":{"text":"Reach, within at most six years of the date of the authentic deed, the label set for the date on which the deed is executed.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Deed executed from 1 January 2028: label C for single-family houses, collective residential buildings and apartments.","evidenceIds":["e2","e3"]},{"text":"Deed executed from 1 January 2035: label B for single-family houses and collective residential buildings, label C for apartments; from 1 January 2040: label A and label B; from 1 January 2045: label A for both.","evidenceIds":["e2","e3"]},{"text":"The guidance page reports that the 2024-2029 Flemish coalition agreement announced limiting the obligation to the current level of label D and abolishing the further path, which was set with tightenings in 2028, 2035, 2040 and 2045; this is an announcement reported by guidance, not an adopted rule.","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"Change of destination: where the building or unit changes destination within six years of the deed, art. 9.3.7 sets other minimum levels 'in afwijking van artikel 9.3.1 en 9.3.4': for example a single-family house or collective residential building that becomes an apartment takes the levels of arts. 9.3.4 and 9.3.5 that applied to apartments on the deed date (7°), an apartment that becomes a single-family house or collective residential building those for such buildings (8°), a residential building or unit that becomes a small or large non-residential building or unit the levels of arts. 9.3.1 and 9.3.2 for those buildings (3° to 6°), and a conversion to an industrial building or an agricultural building not intended for habitation has no minimum level (11°).","evidenceIds":["e7","e8","e9","e12"]},{"text":"Merger or split within six years of the deed (art. 9.3.4, second and third paragraphs): a building or unit merged with another building or unit yields a new building or unit that reaches the requirements of art. 9.3.4, or on a change of destination those of art. 9.3.7; where it is split into several buildings or units, all of them reach those requirements, without prejudice to arts. 9.3.4, 9.3.5 and 9.3.6.","evidenceIds":["e10","e11"]}],"quantities":[{"text":"Label C (2028), B or C (2035), A or B (2040), A (2045), depending on the deed date and on whether the unit is a single-family house or collective residential building or an apartment.","evidenceIds":["e2"]}],"limitations":["Source: Energiebesluit (flemish-energy-decree-2010, Codex Vlaanderen, LEGISLATION), art. 9.3.4, version 1546005 from 1 September 2026, the only archived version, and the Codex text valid on 7 January 2027 (flemish-energy-decree-2010-codex-2027-01-07), which still lists these steps. Art. 9.3.7 was read in version 1546007 from 1 September 2026, the only archived version, and in the Codex text valid on 7 January 2027 (same wording). No archived instrument abolishes them.","Conflicting sources: the guidance page reports the coalition agreement's announcement; the instrument in force keeps the steps. Under the project's rule on conflicting sources the instrument's value is the default until a legal instrument changes it; an announcement is not law. flemish-residential-renovation-obligation is a text-only snapshot of the Vlaanderen.be page 'Renovatieverplichting voor residentiële gebouwen' (authority INSTRUCTION): the administration's explanation, not law; it cannot change what the instruments require, and its snapshot date was not verified.","Label D for deeds from 1 January 2023 is stated in lk-388e2baf-ac41-4b8d-bd31-200a54d19de3; the qualifying transactions in lk-f84eb84a-d1ce-454f-93b0-032a3184e8b3; the exemptions in lk-adc709ec-f8de-4d08-825a-a480efe9a538. Which deeds create or pass on an obligation under Energiedecreet art. 11.2/2.1, § 1 (exclusions between spouses or cohabitants, inheritance of a running obligation, split, merger or takeover of a legal person) is stated in lk-2a3ab99c-441c-4158-81d6-2bc7789fba9f, lk-2b4bb183-43c5-43ae-b09e-b1f41c41499b and lk-12614894-70fe-418c-9987-c4ed10580a42. The page also announces a 'genuanceerd handhavingskader' still to be worked out; that is not an adopted rule.","LR5 improvement 2026-12-24: split from the compound record lk-969239e1-8e6c-4c6d-b8e3-3c53999f33ae after the blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (package lp-b6a0d47c28327a18351ee108) found separate rules of different authority in one record; this record states the later label steps of art. 9.3.4, first paragraph, 2° to 5°. Quotations re-checked against the archived text. The original keeps its text and history.","LR5 improvement 2026-12-25: after the Opus final review claude-w25-rev-b (package lp-fc4f29ba7078c36847c3f556) the derogation of art. 9.3.7 for a change of destination within six years and the merger and split paragraphs of art. 9.3.4 were added as exceptions, with pointers to the Energiedecreet art. 11.2/2.1, § 1 records. Quotations checked against the archived text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-969239e1-8e6c-4c6d-b8e3-3c53999f33ae","evidenceIds":["e4","e5"],"note":"Atomic successor: the art. 9.3.4 label path from 2028, with the announcement as guidance"},{"type":"DEPENDS_ON","target":"lk-f84eb84a-d1ce-454f-93b0-032a3184e8b3","evidenceIds":["e1"],"note":"The levels apply after the transactions named in art. 9.3.4, first paragraph, stated in the target."}]}
```

## lk-adc709ec-f8de-4d08-825a-a480efe9a538

- inputSha256: `2bfb292ab11b530b2896c8664639f4199cb9e0337220f5a198a880d9720c9720`
- dependencyDigests: `{"lk-388e2baf-ac41-4b8d-bd31-200a54d19de3": "a7255864b0d06c201b4290afbec958ebd7f8794a75754ad28418d110296319a2", "lk-523a2ad6-1731-41e2-948e-f9fa9f3266a9": "6188d7dbe533f1b39e479341b59c80c7fbb8f01ff0e77c73d8a3d400f3c225c0"}`
- passages: flemish-energy-decree-2010/p-63ce7e93b188b2bc53636011 (context), flemish-energy-decree-2010/p-3d78a705446151c2c4ea14da (cited), flemish-energy-decree-2010/p-a3e79ad7243c52a2bbc1ad26 (context), flemish-energy-climate-various-provisions-2025-12-12/p-5b8a2485a6d51d8c7ff8fb74 (context), flemish-energy-climate-various-provisions-2025-12-12/p-7884f8d4b744c3eb03756b57 (cited), flemish-energy-climate-various-provisions-2025-12-12/p-aa5513ed399734a7878dad1e (context), flemish-energy-climate-various-provisions-2025-12-12/p-d6c9fb9c84451909f2ffbd1f (context), flemish-energy-climate-various-provisions-2025-12-12/p-b151dc99fd85a1b9b88c7b0a (cited), flemish-energy-climate-various-provisions-2025-12-12/p-0ef0c185302b71c5bf0b43fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-adc709ec-f8de-4d08-825a-a480efe9a538","kind":"exception","title":"Energiebesluit art. 9.3.5, first to fifth paragraphs (version from 1 September 2026): exempt from the residential renovation obligation of art. 9.3.4 are residential buildings demolished within six years after the qualifying transaction, residential buildings that are a protected monument, townscape or village view or appear on the established inventory of architectural heritage, and the creation or transfer of a building right or long lease on the roof of a residential building; the minister may exempt residential temporary movable constructions not permanently anchored to the ground and may regulate how an exemption is proven","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-3d78a705446151c2c4ea14da","versionId":"1546006","versionStart":"2026-09-01","quote":"In afwijking van artikel 9.3.4 zijn residentiële gebouwen die binnen zes jaar na de verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom of na de vestiging of overdracht van de erfpacht of het opstalrecht worden gesloopt vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.4."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-3d78a705446151c2c4ea14da","versionId":"1546006","versionStart":"2026-09-01","quote":"In afwijking van artikel 9.3.4 is een residentieel gebouw dat een beschermd monument is, stads- of dorpsgezicht of voorkomt op de vastgestelde inventaris van bouwkundig erfgoed, vrijgesteld van de verplichtingen, vermeld in artikel 9.3.4."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-3d78a705446151c2c4ea14da","versionId":"1546006","versionStart":"2026-09-01","quote":"In afwijking van artikel 9.3.4 is het vestigen of overdragen van een opstalrecht of erfpacht op het dak van een residentieel gebouw vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.4."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-3d78a705446151c2c4ea14da","versionId":"1546006","versionStart":"2026-09-01","quote":"In afwijking van artikel 9.3.4 kan de minister voorzien in een vrijstelling van de renovatieverplichting voor residentiële tijdelijke verplaatsbare constructies die niet op permanente wijze met de grond verankerd zijn. De minister kan hierbij een onderscheid maken naargelang het type van verplaatsbare constructie."},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-3d78a705446151c2c4ea14da","versionId":"1546006","versionStart":"2026-09-01","quote":"De minister kan de wijze waarop aangetoond wordt dat het residentieel gebouw valt onder de uitzonderingen, vermeld in het eerste tot en met vierde lid, nader regelen."},{"id":"e6","sourceId":"flemish-energy-climate-various-provisions-2025-12-12","passageId":"p-7884f8d4b744c3eb03756b57","quote":"In artikel 9.3.5 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 8 juli 2022 en gewijzigd bij de besluiten van de Vlaamse Regering van 2 december 2022 en 16 juni 2023, wordt het woord “vijf” vervangen door het woord “zes”."},{"id":"e7","sourceId":"flemish-energy-climate-various-provisions-2025-12-12","passageId":"p-b151dc99fd85a1b9b88c7b0a","quote":"Artikel 3, artikel 4, artikel 7, artikel 8, artikel 39, artikel 40, artikel 42, artikel 57, artikel 58, artikel 59, artikel 60, artikel 74, artikel 75, artikel 76, artikel 77, artikel 78 en artikel 84 tot en met 91 treden in werking op 1 januari 2026."}],"actor":{"text":"The owner, building-right holder or long leaseholder of a residential building that would otherwise fall under art. 9.3.4.","evidenceIds":["e1","e2"]},"action":{"text":"Is exempt from the art. 9.3.4 renovation obligation in the listed cases; the exemptions are derogations ('In afwijking van artikel 9.3.4').","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The minister may regulate how it is shown that a residential building falls under one of the exemptions of the first to fourth paragraphs; no such ministerial rule was read.","evidenceIds":["e5"]}],"exceptions":[{"text":"Demolition: residential buildings demolished within six years after the sale, exchange, gift or contribution to a legal person in full ownership or after the creation or transfer of the long lease or building right.","evidenceIds":["e1"]},{"text":"Heritage: a residential building that is a protected monument, a townscape or village view (stads- of dorpsgezicht), or appears on the established inventory of architectural heritage, is exempt from the obligations of art. 9.3.4.","evidenceIds":["e2"]},{"text":"Roof: the creation or transfer of a building right or long lease on the roof of a residential building is exempt.","evidenceIds":["e3"]},{"text":"Temporary movable constructions: the article only empowers the minister to exempt residential temporary movable constructions not permanently anchored to the ground, possibly by type; the exemption itself is in ministerial decree art. 93/1 (lk-425dea07-2cdc-4e37-bb59-b524f500fe57).","evidenceIds":["e4"]}],"timing":[{"text":"The demolition term is six years: art. 77 of the decision of 12 December 2025 replaced 'vijf' by 'zes' in art. 9.3.5, in force from 1 January 2026 (art. 95).","evidenceIds":["e1","e6","e7"]}],"limitations":["Source: Energiebesluit (flemish-energy-decree-2010, Codex Vlaanderen, LEGISLATION), art. 9.3.5, version 1546006 from 1 September 2026 (art. 46 of the decree of 29 May 2026 replaced 'notariële overdracht' by 'verkoop, ruil, schenking of inbreng in een rechtspersoon'); earlier versions were not read.","The guidance page says that temporary movable constructions 'die minder dan 2 jaar in gebruik worden genomen' need not meet the obligation. Neither art. 9.3.5 nor ministerial decree art. 93/1 (version from 18 November 2024) has a duration condition, and the definition of a residential building (Energiebesluit art. 1.1.1, § 2, 87°) has no two-year exclusion; a two-year criterion appears only in the definition of a non-residential unit (72°/0/1, a), lk-9d89f00d-ec0b-467a-8b86-fcef4c3470f1). The page's duration is therefore its own wording. The page does not mention the roof exemption.","The heritage exemption covers the obligations of art. 9.3.4 only; it says nothing about other duties (permits, heritage rules, EPB).","For a construction company: the heritage and demolition exemptions matter when quoting renovation works; Flie must not decide whether a client's building is exempt.","LR5 improvement 2026-12-24: split from the compound record lk-fe2d9d1b-a9d5-4750-acbf-cb08b78df714 after the blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (package lp-b6a0d47c28327a18351ee108) found separate rules of different authority in one record; this record states the art. 9.3.5 exemptions. Quotations re-checked against the archived text. The original keeps its text and history.","LR5 improvement 2026-12-25: split after the blind Opus final review claude-w25-rev-a (package lp-5c3f28b95892821fcac88eab) found the five separately amendable paragraphs of art. 9.3.5 joined in one record (claude-w25-rev-b accepted the grouping; the text supports the split: the first paragraph alone was amended by art. 77 of the decision of 12 December 2025). Successors: lk-3989c52d (first paragraph, demolition), lk-d6de5849 (second, heritage), lk-03bbe6b1 (third, roof), lk-0cce0a49 (fourth, ministerial power for temporary movable constructions) and lk-b363661d (fifth, proof). The title locator now names the first to fifth paragraphs; otherwise this record keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-fe2d9d1b-a9d5-4750-acbf-cb08b78df714","evidenceIds":["e1","e2"],"note":"Atomic successor: the Energiebesluit art. 9.3.5 exemptions"},{"type":"EXCEPTION_TO","target":"lk-388e2baf-ac41-4b8d-bd31-200a54d19de3","evidenceIds":["e1","e2","e3"],"note":"Derogation from the art. 9.3.4 label-D obligation stated in the target"},{"type":"EXCEPTION_TO","target":"lk-523a2ad6-1731-41e2-948e-f9fa9f3266a9","evidenceIds":["e1","e2","e3"],"note":"Derogation from the later art. 9.3.4 label steps stated in the target"}],"lifecycle":{"state":"SPLIT","reason":"Compound record joining the five paragraphs of Energiebesluit art. 9.3.5 (demolition, heritage and roof exemptions and two ministerial powers); the blind Opus final review claude-w25-rev-a found them separately amendable rules with distinct triggers or actors. Original meaning and history are kept.","successorIds":["lk-3989c52d-23c4-4ca1-8f24-144058b80566","lk-d6de5849-8dac-4042-9d74-47eef3aa6c59","lk-03bbe6b1-d72a-4846-b4b6-4680ee5cbe68","lk-0cce0a49-c283-4ca2-a531-f519994e9b70","lk-b363661d-bd82-4215-b972-0c7b7747185f"]}}
```

## lk-b363661d-bd82-4215-b972-0c7b7747185f

- inputSha256: `737be99b6eb7f6fdbd5fbec67275b18d7967210298c08b32ba82f672cea123b2`
- dependencyDigests: `{"lk-03bbe6b1-d72a-4846-b4b6-4680ee5cbe68": "cfe5215f8b308200d2aec7661a1237654eaf96f6d922f0a61091b627a5f823bd", "lk-0cce0a49-c283-4ca2-a531-f519994e9b70": "eb5467e127f622e38ebe15f10f557ad5d993dd5be77d675b391c61f39de617f1", "lk-3989c52d-23c4-4ca1-8f24-144058b80566": "38c3b7aed7a66a60534200c0df7fd0c047fcf6d641dbffac0d8d090de30eb176", "lk-d6de5849-8dac-4042-9d74-47eef3aa6c59": "d72b70b1fa771b51fd7a3db60ebc74726a1cbd159e30db2860a6d7a4209ee864"}`
- passages: flemish-energy-decree-2010/p-63ce7e93b188b2bc53636011 (context), flemish-energy-decree-2010/p-3d78a705446151c2c4ea14da (cited), flemish-energy-decree-2010/p-a3e79ad7243c52a2bbc1ad26 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b363661d-bd82-4215-b972-0c7b7747185f","kind":"reference","title":"Energiebesluit art. 9.3.5, fifth paragraph (version from 1 September 2026): the minister may further regulate how it is shown that a residential building falls under the exemptions of the first to fourth paragraphs of art. 9.3.5; no such ministerial rule was found","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-3d78a705446151c2c4ea14da","versionId":"1546006","versionStart":"2026-09-01","quote":"De minister kan de wijze waarop aangetoond wordt dat het residentieel gebouw valt onder de uitzonderingen, vermeld in het eerste tot en met vierde lid, nader regelen."}],"actor":{"text":"The minister (de minister).","evidenceIds":["e1"]},"action":{"text":"May further regulate how it is shown that a residential building falls under the exemptions of art. 9.3.5, first to fourth paragraphs.","evidenceIds":["e1"]},"limitations":["Source: Energiebesluit (flemish-energy-decree-2010, Codex Vlaanderen, LEGISLATION), art. 9.3.5, fifth paragraph, version 1546006 from 1 September 2026, the only archived version (the archived Codex text valid on 7 January 2027 has the same wording); earlier versions were not read.","Title 7/1 'Renovatieverplichting' of the archived ministerial decree of 28 December 2018 (flemish-energy-ministerial-decision) holds only art. 93/1, which sets no rule of proof; no ministerial rule on how an exemption under art. 9.3.5 is proven was found, and other ministerial instruments were not read. How the exemptions are proven therefore stays unknown.","The exemptions concerned are held in lk-3989c52d-23c4-4ca1-8f24-144058b80566 (demolition), lk-d6de5849-8dac-4042-9d74-47eef3aa6c59 (heritage), lk-03bbe6b1-d72a-4846-b4b6-4680ee5cbe68 (roof) and lk-0cce0a49-c283-4ca2-a531-f519994e9b70 with lk-425dea07-2cdc-4e37-bb59-b524f500fe57 (temporary movable constructions).","LR5 improvement 2026-12-25: split from lk-adc709ec-f8de-4d08-825a-a480efe9a538 after the blind Opus final review claude-w25-rev-a (package lp-5c3f28b95892821fcac88eab) found the five paragraphs of art. 9.3.5 joined in one record; this record states the ministerial power of the fifth paragraph only. Quotation re-checked against the archived text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-adc709ec-f8de-4d08-825a-a480efe9a538","evidenceIds":["e1"],"note":"Atomic successor: art. 9.3.5, fifth paragraph (ministerial power to regulate proof)"},{"type":"DEPENDS_ON","target":"lk-3989c52d-23c4-4ca1-8f24-144058b80566","evidenceIds":["e1"],"note":"The proof power applies to the exemption 'vermeld in het eerste tot en met vierde lid' stated in the target"},{"type":"DEPENDS_ON","target":"lk-d6de5849-8dac-4042-9d74-47eef3aa6c59","evidenceIds":["e1"],"note":"The proof power applies to the exemption 'vermeld in het eerste tot en met vierde lid' stated in the target"},{"type":"DEPENDS_ON","target":"lk-03bbe6b1-d72a-4846-b4b6-4680ee5cbe68","evidenceIds":["e1"],"note":"The proof power applies to the exemption 'vermeld in het eerste tot en met vierde lid' stated in the target"},{"type":"DEPENDS_ON","target":"lk-0cce0a49-c283-4ca2-a531-f519994e9b70","evidenceIds":["e1"],"note":"The proof power applies to the exemption 'vermeld in het eerste tot en met vierde lid' stated in the target"}]}
```

## lk-c7b46d43-baac-4a29-9bef-f7a722902702

- inputSha256: `c2bbf941f7eb7a5a11bc38d044734e96bcefc535e40158ffc8b513f30e72cb3a`
- dependencyDigests: `{}`
- passages: civil-code-book-3-property-2020/p-93109edfe96d7077624a8f81 (cited), civil-code-book-3-property-2020/p-d4987256e73d842b06d14cf0 (cited), civil-code-book-3-property-2020/p-feaada7044df419c8b3beb24 (context), flemish-residential-renovation-obligation/p-35d1243f066e3dcfd751ce15 (context), flemish-residential-renovation-obligation/p-b134a154a60949b85135934a (cited), flemish-residential-renovation-obligation/p-dd6f01cf80e41036f8b8a44a (context), civil-code-book-3-property-2020/p-a9937f8888016e9f47f88983 (cited), civil-code-book-3-property-2020/p-43bc9406c331d55f670c2edd (context), civil-code-book-3-property-2020/p-8c88a0063499de0557225768 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c7b46d43-baac-4a29-9bef-f7a722902702","kind":"threshold","title":"Civil Code art. 3.88, § 1, 1°, b) (federal law, every building in forced co-ownership in Belgium): the general meeting of co-owners decides works on the common parts by a two-thirds majority of the votes, except legally imposed works and works to preserve the property and acts of provisional management, which can be decided by an absolute majority of the votes of the co-owners present or represented; the Flemish VEKA residential page says works needed for the renovation obligation are such legally required works (guidance)","jurisdiction":"BE","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"civil-code-book-3-property-2020","passageId":"p-d4987256e73d842b06d14cf0","quote":"§ 1. De algemene vergadering beslist:\n1° bij meerderheid van twee derde van de stemmen:"},{"id":"e2","sourceId":"civil-code-book-3-property-2020","passageId":"p-d4987256e73d842b06d14cf0","quote":"b) over alle werken betreffende de gemeenschappelijke gedeelten, met uitzondering van de wettelijk opgelegde werken en de werken tot behoud van het goed en daden van voorlopig beheer, waartoe kan worden besloten bij volstrekte meerderheid van de stemmen van de aanwezige of vertegenwoordigde mede-eigenaars, onverminderd artikel 3.89, § 5, 2° ;"},{"id":"e3","sourceId":"flemish-residential-renovation-obligation","passageId":"p-b134a154a60949b85135934a","quote":"Voor de renovatie kunnen werken nodig zijn aan delen van het gebouw die eigendom zijn van de gemeenschap, zoals de schildelen of collectieve verwarming.\nWettelijk verplichte werken kunnen beslist worden met een gewone meerderheid (50% + 1)."},{"id":"e4","sourceId":"civil-code-book-3-property-2020","passageId":"p-a9937f8888016e9f47f88983","quote":"2° alle bewarende maatregelen te treffen en alle daden van voorlopig beheer te stellen;"},{"id":"e5","sourceId":"civil-code-book-3-property-2020","passageId":"p-93109edfe96d7077624a8f81","quote":"Voor de berekening van de vereiste meerderheid worden de onthoudingen, de blanco- en de ongeldige stemmen, niet beschouwd als uitgebrachte stemmen."}],"actor":{"text":"The general meeting of the association of co-owners of a building in co-ownership.","evidenceIds":["e1","e2"]},"action":{"text":"Decides works on the common parts by a two-thirds majority of the votes, or by an absolute majority of the votes of the co-owners present or represented for legally imposed works, conservation works and acts of provisional management.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The rule applies without prejudice to art. 3.89, § 5, 2°, which makes it the syndic's task to take all conservatory measures and perform all acts of provisional management.","evidenceIds":["e2","e4"]},{"text":"According to the Flemish page, works on common parts (such as the building envelope or collective heating) may be needed to renovate one apartment under the Flemish renovation obligation and, as legally required works, can be decided by a 'gewone meerderheid (50% + 1)' (guidance).","evidenceIds":["e3"]}],"quantities":[{"text":"Two-thirds of the votes for works on the common parts; absolute majority of the votes of the co-owners present or represented for legally imposed works, conservation works and acts of provisional management.","evidenceIds":["e1","e2","e5"]}],"limitations":["Source: Civil Code Book 3 (civil-code-book-3-property-2020, Justel consolidation updated to 16 February 2026, LEGISLATION), art. 3.88, § 1, 1°, b); Book 3 entered into force on 1 September 2021 and the archived text shows no amendment note for art. 3.88, so it reads as unchanged since then (earlier archived versions were not read). Under art. 3.87, § 8 abstentions, blank and invalid votes are not counted as votes cast for the required majority.","Only the guidance is Flemish: flemish-residential-renovation-obligation is a text-only snapshot of the Vlaanderen.be page 'Renovatieverplichting voor residentiële gebouwen' (authority INSTRUCTION): the administration's explanation, not law; it cannot change what the instruments require, and its snapshot date was not verified. Whether works needed for one owner's renovation obligation are 'wettelijk opgelegde werken' within art. 3.88 is the page's reading and was not found in a legal instrument; the page states the majority as '50% + 1' without saying of which votes, while the Code counts the votes of co-owners present or represented.","LR5 improvement 2026-12-24: split from the compound record lk-fe2d9d1b-a9d5-4750-acbf-cb08b78df714 after the blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (package lp-b6a0d47c28327a18351ee108) found separate rules of different authority in one record; this record states the co-ownership majority for works on common parts. Quotations re-checked against the archived text. The original keeps its text and history.","LR5 improvement 2026-12-25: after the blind Opus final reviews claude-w25-rev-a and claude-w25-rev-b (package lp-5c3f28b95892821fcac88eab), jurisdiction changed from BE-VLG to BE because art. 3.88 is federal Civil Code law applying to every forced co-ownership of buildings in Belgium; the VEKA reading stays marked as Flemish guidance and the Flemish renovation register link is kept for that context. The art. 3.89, § 5, 2° reservation and the art. 3.87, § 8 vote counting were read and quoted.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-fe2d9d1b-a9d5-4750-acbf-cb08b78df714","evidenceIds":["e3"],"note":"Atomic successor: the co-ownership majority for works on common parts"}]}
```

## lk-c984fa50-667c-4e0b-946f-f8813a9f7a06

- inputSha256: `602887185a95b0b408d039fc4602fb30492d2187db2f6c14af3003c913fcbd76`
- dependencyDigests: `{}`
- passages: flemish-single-desk-premiums-decree-2022-02-04/p-3cf81c80075861fa8b37649b (context), flemish-single-desk-premiums-decree-2022-02-04/p-1dec4f426eea355038b59452 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-dda06e328736e0f20ec97cec (context), flemish-energy-decree-2010/p-a7789b74068464c27b073368 (context), flemish-energy-decree-2010/p-4392e24cce9dc9abb9732827 (cited), flemish-energy-decree-2010/p-557acfb0c41390f261f225fb (context), flemish-energy-decree-2010/p-2f36d55dfde4a6ae2872574a (context), flemish-energy-decree-2010/p-dd23119c211f2b63494b31fe (cited), flemish-energy-decree-2010/p-4577b1a19432b7e0c57f1fbb (context), flemish-energy-decree-2010-codex-2027-01-07/p-2ede9f1f7c2dd305722d99ff (context), flemish-energy-decree-2010-codex-2027-01-07/p-30158154461be38e14223f34 (cited), flemish-energy-decree-2010-codex-2027-01-07/p-ac55ea6b76eaaa0d60342e72 (context), flemish-single-desk-premiums-decree-2022-02-04/p-5dee4fb58c51edc71683b352 (context), flemish-single-desk-premiums-decree-2022-02-04/p-e8e046a2d64c8cee7989f67d (cited), flemish-single-desk-premiums-decree-2022-02-04/p-fc021088388a47010cf84a45 (context), flemish-energy-decree-2010/p-f3d9a55f22243775d9f06ad2 (context), flemish-energy-decree-2010/p-c7dbdbb58b2a29136d983994 (cited), flemish-energy-decree-2010/p-886b53ddda773f4987b49279 (context), flemish-energy-decree-2010-codex-2027-01-07/p-29d8f0eac7c9b368da6b28cf (context), flemish-energy-decree-2010-codex-2027-01-07/p-276c9d92dfb5324d130d20cc (cited), flemish-energy-decree-2010-codex-2027-01-07/p-5b0d27c44800991c99f9c18b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c984fa50-667c-4e0b-946f-f8813a9f7a06","kind":"amendment","title":"Flemish single-desk premiums decree of 4 February 2022, art. 14, 1° (in force from 1 July 2022): inserted in Energiebesluit art. 6.4.1/1/4, § 1 the rule that payment of the premium for thorough energy renovation is requested at the latest within twelve months after its five-year term; the current § 1 (version from 1 January 2026, same in the Codex text valid on 7 January 2027) keeps the rule, and § 5 limits premiums under the application procedure as in force on 1 January 2025 to applications up to 30 June 2026; for label premiums activated before 1 January 2025 under the earlier procedure, art. 12.3.39 sets a six-month payment window ending at the latest on 30 June 2030","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-1dec4f426eea355038b59452","quote":"1° in § 1 wordt tussen het vijfde en het zesde lid een lid ingevoegd, dat luidt als volgt:\n\"De aanvraag van de uitbetaling van de premie wordt ingediend uiterlijk binnen twaalf maanden na het verstrijken van de termijn van vijf jaar, vermeld in het vierde lid.\""},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-4392e24cce9dc9abb9732827","versionId":"1536094","versionStart":"2026-01-01","quote":"De aanvraag van de uitbetaling van de premie, vermeld in het eerste lid, wordt ingediend bij de elektriciteitsdistributiebeheerder uiterlijk binnen twaalf maanden nadat de termijn van vijf jaar, vermeld in het derde lid, is verstreken."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-dd23119c211f2b63494b31fe","versionId":"1536094","versionStart":"2026-01-01","quote":"§5. De premies waarop de aanvraagprocedure uit dit artikel, zoals van kracht op 1 januari 2025, van toepassing is, kunnen worden aangevraagd tot en met 30 juni 2026."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-4392e24cce9dc9abb9732827","versionId":"1536094","versionStart":"2026-01-01","quote":"1° de aanvrager beschikt over een energieprestatiecertificaat dat niet ouder is dan 2019 en dat dateert van ten laatste 31 december 2025"},{"id":"e5","sourceId":"flemish-energy-decree-2010-codex-2027-01-07","passageId":"p-30158154461be38e14223f34","quote":"De aanvraag van de uitbetaling van de premie, vermeld in het eerste lid, wordt ingediend bij de elektriciteitsdistributiebeheerder uiterlijk binnen twaalf maanden nadat de termijn van vijf jaar, vermeld in het derde lid, is verstreken."},{"id":"e8","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-e8e046a2d64c8cee7989f67d","quote":"2° dit besluit, met uitzondering van de artikelen 11 en 21, die in werking treden op een datum die de minister, bevoegd voor de Energie, vaststelt en de artikelen 37, 38, 39, 40, 41 en 42 en 49 die in werking treden op een datum die de minister, bevoegd voor het woonbeleid, vaststelt."},{"id":"e9","sourceId":"flemish-energy-decree-2010","passageId":"p-c7dbdbb58b2a29136d983994","versionId":"1536101","versionStart":"2026-01-01","quote":"Voor de labelpremies die zijn geactiveerd vóór 1 januari 2025"},{"id":"e10","sourceId":"flemish-energy-decree-2010","passageId":"p-c7dbdbb58b2a29136d983994","versionId":"1536101","versionStart":"2026-01-01","quote":"de aanvraagprocedure uit artikel 6.4.1/1/4, zoals van kracht vóór 1 januari 2025, van toepassing blijft, kan de geactiveerde labelpremie voor uitbetaling worden aangevraagd als de aanvraag tot uitbetaling wordt ingediend binnen de zes maanden nadat de termijn van vijf jaar na de datum van het energieprestatiecertificaat, vermeld in artikel 6.4.1/1/4, §1, vierde lid, van dit besluit, zoals van kracht op 31 december 2024, op basis waarvan de labelpremie is geactiveerd, is verstreken, en niet later dan 30 juni 2030."},{"id":"e11","sourceId":"flemish-energy-decree-2010-codex-2027-01-07","passageId":"p-276c9d92dfb5324d130d20cc","quote":"de aanvraagprocedure uit artikel 6.4.1/1/4, zoals van kracht vóór 1 januari 2025, van toepassing blijft, kan de geactiveerde labelpremie voor uitbetaling worden aangevraagd als de aanvraag tot uitbetaling wordt ingediend binnen de zes maanden nadat de termijn van vijf jaar na de datum van het energieprestatiecertificaat, vermeld in artikel 6.4.1/1/4, §1, vierde lid, van dit besluit, zoals van kracht op 31 december 2024, op basis waarvan de labelpremie is geactiveerd, is verstreken, en niet later dan 30 juni 2030."}],"actor":{"text":"Applicants for the Energiebesluit art. 6.4.1/1/4 premium for thorough energy renovation of a dwelling, collective residential building or housing unit, paid by the electricity distribution system operator.","evidenceIds":["e1","e2"]},"action":{"text":"Art. 14, 1° inserted the payment-request deadline; under the current text the payment request is filed with the distribution system operator at the latest within twelve months after the five-year term of § 1 has expired.","evidenceIds":["e1","e2","e5"]},"conditions":[{"text":"Current text: the starting EPC must date from 2019 or later and from 31 December 2025 at the latest (§ 1, second paragraph, 1°).","evidenceIds":["e4"]},{"text":"Art. 14 entered into force on 1 July 2022 (art. 50, 2°).","evidenceIds":["e8"]}],"exceptions":[{"text":"The twelve-month window of the current § 1 does not govern label premiums activated before 1 January 2025 under the pre-2025 procedure: art. 12.3.39 sets their six-month window and the 30 June 2030 end date (see timing).","evidenceIds":["e9","e10"]}],"timing":[{"text":"Twelve months after the five-year term; premiums under the application procedure as in force on 1 January 2025 can be applied for until 30 June 2026 (§ 5).","evidenceIds":["e2","e3"]},{"text":"Transitional rule (art. 12.3.39): for label premiums activated before 1 January 2025 to which the art. 6.4.1/1/4 application procedure as in force before 1 January 2025 still applies (under art. 112 of the Flemish Government decree of 16 June 2023), payment is requested within six months after the five-year term counted from the date of the EPC (art. 6.4.1/1/4, § 1, fourth paragraph, as in force on 31 December 2024) on which the premium was activated, and not later than 30 June 2030.","evidenceIds":["e9","e10","e11"]}],"limitations":["Source: Flemish Government decree of 4 February 2022 establishing a single desk for certain housing and energy premiums (flemish-single-desk-premiums-decree-2022-02-04, Justel consolidated text, LEGISLATION; SHA-256 45e5fcbe…); the passages carry no version dates. Under its art. 50, 2° the decree entered into force on 1 July 2022 except arts. 11, 21, 37 to 42 and 49, which do not include this article. The current Energiebesluit text was read in flemish-energy-decree-2010 (Codex Vlaanderen) and the Codex text valid on 7 January 2027.","The inserted paragraph referred to the five-year term 'vermeld in het vierde lid'; the current § 1 refers to the term 'vermeld in het derde lid'. Art. 12.3.39 (flemish-energy-decree-2010, version 1536101 from 1 January 2026; same text in the Codex version valid on 7 January 2027) sets a six-month window and a 30 June 2030 end date for label premiums activated before 1 January 2025 under the pre-2025 procedure; art. 112 of the decree of 16 June 2023 to which it refers and the text of art. 6.4.1/1/4 as in force on 31 December 2024 were not read for this record. Whether the limit of § 5 ('kunnen worden aangevraagd tot en met 30 juni 2026') also covers the payment request of § 1 was not established. Art. 14, 2° (a condition in § 3 for investments on a final invoice, application before 1 July 2022) is not covered here. Energiebesluit art. 6.4.1/6, § 6 (version from 1 July 2025 to 31 December 2026 and version from 1 January 2027) excludes housing companies (woonmaatschappijen) from the art. 6.4.1/1/4 premium for the dwellings, housing units and residential buildings within their tasks of art. 4.40 Vlaamse Codex Wonen van 2021; see lk-886f278a-b436-49d1-9fff-245841989d20 and lk-d33d491d-5d84-4b7d-b8f6-a04470e36413.","LR5 improvement 2026-12-24: split from the compound record lk-ebb0a008-8d96-4223-866c-79e67f86cb91 after the blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (package lp-b6a0d47c28327a18351ee108) found four independently amendable rules, two no longer in force, stated as current in one record; this record states the art. 6.4.1/1/4 payment-request deadline inserted by art. 14, 1°. Quotations re-checked against the archived text. The original keeps its text and history.","LR5 improvement 2026-12-25: after the Opus final review claude-w25-rev-b (package lp-fc4f29ba7078c36847c3f556) the transitional payment window of art. 12.3.39 for label premiums activated before 1 January 2025 was added as timing and exception, the 'not established' limitation narrowed, and a pointer to the exclusion of housing companies (art. 6.4.1/6, § 6) added. Quotations checked against the archived text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ebb0a008-8d96-4223-866c-79e67f86cb91","evidenceIds":["e1"],"note":"Atomic successor: art. 14, 1° (Energiebesluit art. 6.4.1/1/4)"}]}
```

## lk-d6de5849-8dac-4042-9d74-47eef3aa6c59

- inputSha256: `d72b70b1fa771b51fd7a3db60ebc74726a1cbd159e30db2860a6d7a4209ee864`
- dependencyDigests: `{"lk-388e2baf-ac41-4b8d-bd31-200a54d19de3": "a7255864b0d06c201b4290afbec958ebd7f8794a75754ad28418d110296319a2", "lk-523a2ad6-1731-41e2-948e-f9fa9f3266a9": "6188d7dbe533f1b39e479341b59c80c7fbb8f01ff0e77c73d8a3d400f3c225c0"}`
- passages: flemish-energy-decree-2010/p-63ce7e93b188b2bc53636011 (context), flemish-energy-decree-2010/p-3d78a705446151c2c4ea14da (cited), flemish-energy-decree-2010/p-a3e79ad7243c52a2bbc1ad26 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d6de5849-8dac-4042-9d74-47eef3aa6c59","kind":"exception","title":"Energiebesluit art. 9.3.5, second paragraph (version from 1 September 2026): in derogation from art. 9.3.4, a residential building that is a protected monument, a townscape or village view, or appears on the established inventory of architectural heritage is exempt from the obligations of art. 9.3.4","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-3d78a705446151c2c4ea14da","versionId":"1546006","versionStart":"2026-09-01","quote":"In afwijking van artikel 9.3.4 is een residentieel gebouw dat een beschermd monument is, stads- of dorpsgezicht of voorkomt op de vastgestelde inventaris van bouwkundig erfgoed, vrijgesteld van de verplichtingen, vermeld in artikel 9.3.4."}],"actor":{"text":"The owner, building-right holder or long leaseholder of a residential building that would otherwise fall under art. 9.3.4.","evidenceIds":["e1"]},"action":{"text":"Is exempt from the obligations of art. 9.3.4 when the residential building is a protected monument, a townscape or village view (stads- of dorpsgezicht), or appears on the established inventory of architectural heritage ('In afwijking van artikel 9.3.4').","evidenceIds":["e1"]},"conditions":[{"text":"The residential building is a protected monument, a townscape or village view, or appears on the established inventory of architectural heritage.","evidenceIds":["e1"]}],"limitations":["Source: Energiebesluit (flemish-energy-decree-2010, Codex Vlaanderen, LEGISLATION), art. 9.3.5, second paragraph, version 1546006 from 1 September 2026, the only archived version (the archived Codex text valid on 7 January 2027 has the same wording); earlier versions were not read.","The exemption covers the obligations of art. 9.3.4 only; it says nothing about other duties (permits, heritage rules, EPB).","Art. 9.3.5, fifth paragraph, lets the minister regulate how it is shown that a building falls under this exemption (lk-b363661d-bd82-4215-b972-0c7b7747185f); no such ministerial rule was found.","For a construction company: the exemption matters when quoting renovation works; Flie must not decide whether a client's building is exempt.","LR5 improvement 2026-12-25: split from lk-adc709ec-f8de-4d08-825a-a480efe9a538 after the blind Opus final review claude-w25-rev-a (package lp-5c3f28b95892821fcac88eab) found the five paragraphs of art. 9.3.5 joined in one record; this record states the heritage exemption of the second paragraph only. Quotation re-checked against the archived text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-adc709ec-f8de-4d08-825a-a480efe9a538","evidenceIds":["e1"],"note":"Atomic successor: art. 9.3.5, second paragraph (protected heritage or inventory)"},{"type":"EXCEPTION_TO","target":"lk-388e2baf-ac41-4b8d-bd31-200a54d19de3","evidenceIds":["e1"],"note":"The heritage exemption derogates from the art. 9.3.4 label-D obligation stated in the target"},{"type":"EXCEPTION_TO","target":"lk-523a2ad6-1731-41e2-948e-f9fa9f3266a9","evidenceIds":["e1"],"note":"The heritage exemption derogates from the later art. 9.3.4 label steps stated in the target"}]}
```

## lk-d88df858-7265-44d8-bf92-d9a2af248217

- inputSha256: `babec8932df15c6f8e5c89375ef4d8186efb63b9810a6f204cc755107d51a465`
- dependencyDigests: `{}`
- passages: mvp-contractor-information-sheet/p-2357d544a5344ba4f15db658 (context), mvp-contractor-information-sheet/p-3152aadb08aa2a25ed353ea0 (cited), mvp-contractor-information-sheet/p-8c948d8513502838dffde146 (cited), mvp-contractor-information-sheet/p-4ac06c04c5e6d20a8f4c55e3 (cited), mvp-contractor-information-sheet/p-1a9de43adb7ae662175dc82e (cited), mvp-contractor-information-sheet/p-fd6bf2aa795b4c80d94a7264 (cited), mvp-contractor-information-sheet/p-a736bdfcb1d95dad4cb74267 (context), flemish-energy-decree-2010/p-215ae05d9965497802c88c0a (context), flemish-energy-decree-2010/p-893a202e173824c08b9cbd68 (cited), flemish-energy-decree-2010/p-648b5d0470274538d4c83dad (context), flemish-housing-code-government-decree-2021/p-70e6b034a182ec8b5277bc78 (context), flemish-housing-code-government-decree-2021/p-bb91f6ed55f4cdc5f47e27bb (cited), flemish-housing-code-government-decree-2021/p-8570c1348485bbb5715fb9ec (context), flemish-energy-decree-2010/p-b3b72802621e5c71832fbe30 (context), flemish-energy-decree-2010/p-b8964b8e3f7dc529049cf371 (cited), flemish-energy-decree-2010/p-f207a6a863ab948fe1dcd86f (cited), flemish-energy-decree-2010-codex-2027-01-07/p-0701346fbc2d0336d4f08d08 (context), flemish-energy-decree-2010-codex-2027-01-07/p-77222a28c81c9cf7420abd61 (cited), flemish-energy-decree-2010-codex-2027-01-07/p-99c7033e1d61918d21fdaeac (context), flemish-housing-code-government-decree-2021/p-1459c0367d2506cff31218ce (cited), flemish-housing-code-government-decree-2021/p-9bce90d1d83e76fdcab6ad29 (cited), flemish-energy-decree-2010/p-a0e872d6c02bd59a51b7e71d (context), flemish-housing-code-government-decree-2021/p-935d6ecb506116c88a83fd09 (context), mvp-contractor-information-sheet/p-e4c3a4f87020307858e646a3 (context), mvp-contractor-information-sheet/p-e9aeaad294d0285faeac63b4 (cited), mvp-contractor-information-sheet/p-da2df13f6fb33d3ddcd407e3 (cited), mvp-contractor-information-sheet/p-9cfea8d849d31da31e8a450b (cited), mvp-contractor-information-sheet/p-6d43f853bcb9d9c7fe0c44c9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d88df858-7265-44d8-bf92-d9a2af248217","kind":"threshold","title":"Mijn VerbouwPremie / Mijn VerbouwLening contractor information sheet (guidance, published 1 June 2026), outer walls, read with Energiebesluit art. 6.4.1/1, § 1, first paragraph, 2° to 4° and art. 7.9.2/0/12 and Besluit Vlaamse Codex Wonen art. 5.189, § 2, 2°: only walls of (in)directly heated spaces count; cavity filling under STS 71-1; inside insulation with Rd ≥ 2 m²K/W placed under architect supervision or by a contractor with the competence certificate (or validated by a certificate holder); outside insulation with Rd ≥ 3 m²K/W; an extra layer below those values does not count for MVP; the sheet says it counts for MVL, but art. 7.9.2/0/12 grants the loan for additional inside or outside insulation placed by a contractor to reach the minimum Rd (2 or 3 m²K/W) and does not name cavity filling","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"mvp-contractor-information-sheet","passageId":"p-3152aadb08aa2a25ed353ea0","quote":"enkel werken aan buitenmuren van (in)direct verwarmde ruimtes"},{"id":"e2","sourceId":"mvp-contractor-information-sheet","passageId":"p-3152aadb08aa2a25ed353ea0","quote":"- navulling bestaande spouwmuur (spouwmuurisolatie) volgens STS 71-1"},{"id":"e3","sourceId":"mvp-contractor-information-sheet","passageId":"p-3152aadb08aa2a25ed353ea0","quote":"- plaatsing isolatie langs binnenkant van buitenmuur, met Rd ≥ 2 m²K/W, door gecertificeerd aannemer of\naannemer begeleid door architect"},{"id":"e4","sourceId":"mvp-contractor-information-sheet","passageId":"p-8c948d8513502838dffde146","quote":"- plaatsing isolatie langs buitenkant van buitenmuur met Rd 3 ≥ m²K/W"},{"id":"e5","sourceId":"mvp-contractor-information-sheet","passageId":"p-8c948d8513502838dffde146","quote":"renovatiewerken, op voorwaarde dat er voldoende nieuwe isolatie geplaatst wordt/werd:"},{"id":"e6","sourceId":"mvp-contractor-information-sheet","passageId":"p-8c948d8513502838dffde146","quote":"- een (bijkomende) isolatielaag met een Rd-waarde van minder dan 2 m²K/W (isolatie langs de binnenkant van"},{"id":"e7","sourceId":"mvp-contractor-information-sheet","passageId":"p-4ac06c04c5e6d20a8f4c55e3","quote":"de buitenmuur) of 3 m²K/W (isolatie langs de buitenkant van de buitenmuur) 5"},{"id":"e8","sourceId":"mvp-contractor-information-sheet","passageId":"p-4ac06c04c5e6d20a8f4c55e3","quote":"- werken aan gemeenschappelijke muren waar langs beide kanten tegen gebouwd is"},{"id":"e9","sourceId":"mvp-contractor-information-sheet","passageId":"p-1a9de43adb7ae662175dc82e","quote":"- nieuw geplaatste isolatie via spouw: merk, type, lambdawaarde en spouwbreedte, opgevulde\nmuuroppervlakte"},{"id":"e91","sourceId":"mvp-contractor-information-sheet","passageId":"p-fd6bf2aa795b4c80d94a7264","quote":"5\nKomt niet in aanmerking voor MVP, komt wel in aanmerking voor MVL."},{"id":"e11","sourceId":"flemish-energy-decree-2010","passageId":"p-893a202e173824c08b9cbd68","versionId":"1536065","versionStart":"2026-01-01","quote":"2° een premie voor nieuwe spouwmuurisolatie die door een aannemer in een buitenmuur is geplaatst."},{"id":"e12","sourceId":"flemish-energy-decree-2010","passageId":"p-893a202e173824c08b9cbd68","versionId":"1536065","versionStart":"2026-01-01","quote":"de gebruikte materialen, de plaatsingstechnieken en de plaatsers voldoen volledig aan de STS"},{"id":"e13","sourceId":"flemish-energy-decree-2010","passageId":"p-893a202e173824c08b9cbd68","versionId":"1536065","versionStart":"2026-01-01","quote":"3° een premie voor nieuwe isolatie die door een aannemer aan de buitenkant van een buitenmuur is geplaatst, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 3 m2K/W bedraagt."},{"id":"e14","sourceId":"flemish-energy-decree-2010","passageId":"p-893a202e173824c08b9cbd68","versionId":"1536065","versionStart":"2026-01-01","quote":"4° een premie voor isolatie die een aannemer aan de binnenkant van een buitenmuur heeft geplaatst, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt."},{"id":"e15","sourceId":"flemish-energy-decree-2010","passageId":"p-893a202e173824c08b9cbd68","versionId":"1536065","versionStart":"2026-01-01","quote":"de uitgevoerde werkzaamheden worden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden, of de isolatiematerialen worden geplaatst door een aannemer waarvan op het ogenblik van de uitvoering de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid voor de plaatsing van binnenmuurisolatie als vermeld in artikel 8.5.1, §1, 8°, van dit besluit. Als die aannemer niet beschikt over het certificaat van bekwaamheid voor de plaatsing van binnenmuurisolatie, vermeld in artikel 8.5.1, §1, 8°, van dit besluit, wordt de kwaliteitsvolle uitvoering gevalideerd door een persoon die beschikt over dat certificaat."},{"id":"e16","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-bb91f6ed55f4cdc5f47e27bb","versionId":"1535853","versionStart":"2026-01-01","quote":"2° buitenmuurrenovatie:\na) het aanbrengen van buitenmuurisolatie volgens de criteria door of krachtens artikel 6.4.1/1,§1, eerste lid, 2°"},{"id":"e21","sourceId":"flemish-energy-decree-2010","passageId":"p-b8964b8e3f7dc529049cf371","versionId":"1535839","versionStart":"2026-01-01","quote":"1° de investeringen in de categorieën van werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 1° tot en met 6°, van het Besluit Vlaamse Codex Wonen van 2021;"},{"id":"e22","sourceId":"flemish-energy-decree-2010","passageId":"p-b8964b8e3f7dc529049cf371","versionId":"1535839","versionStart":"2026-01-01","quote":"5° de investering in de plaatsing door een aannemer van bijkomende isolatie om te komen tot de minimale warmteweerstand Rd, vermeld in artikel 6.4.1/1, §1, eerste lid, 1°, 3°, 4° en 5°, van dit besluit;"},{"id":"e23","sourceId":"flemish-energy-decree-2010","passageId":"p-b8964b8e3f7dc529049cf371","versionId":"1535839","versionStart":"2026-01-01","quote":"De woning of het gebouw, vermeld in artikel 7.9.2/0/8, ligt in het Vlaamse Gewest en voldoet voor de investeringen, vermeld in het eerste lid, 1° en 5°, aan een van de volgende voorwaarden:\n1° de woning of het gebouw is voor 1 januari 2006 aangesloten op het elektriciteitsdistributienetwerk;\n2° de eerste ingebruikneming ervan dateert volgens de meest recente gegevens van de Federale Overheidsdienst Financiën van vóór 1 januari 2006."},{"id":"e24","sourceId":"flemish-energy-decree-2010-codex-2027-01-07","passageId":"p-77222a28c81c9cf7420abd61","quote":"5° de investering in de plaatsing door een aannemer van bijkomende isolatie om te komen tot de minimale warmteweerstand Rd, vermeld in artikel 6.4.1/1, §1, eerste lid, 1°, 3°, 4° en 5°, van dit besluit;"},{"id":"e25","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-1459c0367d2506cff31218ce","versionId":"1535853","versionStart":"2026-01-01","quote":"De werkzaamheden, vermeld in het eerste lid, 1° tot en met 6°, komen in aanmerking voor een verbouwlening als vermeld in artikel 5.162/1, eerste lid, 2°."},{"id":"e26","sourceId":"flemish-energy-decree-2010","passageId":"p-f207a6a863ab948fe1dcd86f","versionId":"1535839","versionStart":"2026-01-01","quote":"2° de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 2°, e) en f), van het Besluit Vlaamse Codex Wonen van 2021, worden samen uitgevoerd met de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 2°, a), b), of c), van het Besluit Vlaamse Codex Wonen van 2021, of de aanvrager kan aantonen dat de buitenmuur waarop de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 2°, e), tot en met g), van het Besluit Vlaamse Codex Wonen van 2021, betrekking hebben, voldoet aan het niveau van isolatie, vermeld in artikel 6.4.1/1, eerste lid, 2°, 3° of 4°, van dit besluit;"},{"id":"e27","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-bb91f6ed55f4cdc5f47e27bb","versionId":"1535853","versionStart":"2026-01-01","quote":"d) de afbraak van buitenmuren en de vervanging door nieuwe muren, inclusief de dragende of steunende elementen in die muren, zoals kolommen, balken en lateien, samen met het aanbrengen van buitenmuurisolatie, vermeld in punt a), b), of c);\ne) de verwijdering van asbesthoudende gevelbekleding;\nf) de afbraak van borstweringen of balustrades bij balkons en de plaatsing van nieuwe borstweringen of balustrades bij balkons;\ng) de afwerking van buitenmuren met gevelsteen, gevelbekleding of bepleistering in materialen die daar speciaal voor bestemd zijn, samen met het aanbrengen van buitenmuurisolatie, vermeld in punt b);"},{"id":"e28","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-9bce90d1d83e76fdcab6ad29","versionId":"1535853","versionStart":"2026-01-01","quote":"De werkzaamheden, vermeld in paragraaf 2, eerste lid, 2°, e) en f), komen alleen in aanmerking voor een tegemoetkoming conform dit hoofdstuk als ze samen worden uitgevoerd met de werkzaamheden, vermeld in paragraaf 2, eerste lid, 2°, a), b), of c)."},{"id":"e31","sourceId":"mvp-contractor-information-sheet","passageId":"p-e9aeaad294d0285faeac63b4","quote":"Welke informatie moet verplicht op de offerte staan?"},{"id":"e32","sourceId":"mvp-contractor-information-sheet","passageId":"p-da2df13f6fb33d3ddcd407e3","quote":"Welke informatie moet de factuur verplicht vermelden?"},{"id":"e33","sourceId":"mvp-contractor-information-sheet","passageId":"p-9cfea8d849d31da31e8a450b","quote":"• de technische en energetische eigenschappen van de toegepaste materialen (bv. isolatie/hoogrendementsglas) en/of\nvan de geplaatste installatie (bv. warmtepomp(boiler)), zoals specifiek vermeld bij elke categorie van werken.1\n• de oppervlakte(n) van de gerenoveerde constructies (bij dak, buitenmuur, vloer, ramen en deuren)"},{"id":"e34","sourceId":"mvp-contractor-information-sheet","passageId":"p-da2df13f6fb33d3ddcd407e3","quote":"Meer details hierover vindt u in het overzicht in Bijlage (‘technische info sterk aangeraden om te vermelden op de offerte/factuur’"}],"actor":{"text":"The contractor placing outer-wall insulation for a customer who applies for Mijn VerbouwPremie (MVP) or Mijn VerbouwLening (MVL).","evidenceIds":["e1","e3"]},"action":{"text":"For the work to count, insulates outer walls of (in)directly heated spaces: cavity filling with materials, techniques and installers fully meeting the STS; inside insulation with a new layer of Rd at least 2 m²K/W; outside insulation with a new layer of Rd at least 3 m²K/W.","evidenceIds":["e1","e2","e11","e12","e13","e14"]},"conditions":[{"text":"Inside insulation: the sheet says 'by a certified contractor or a contractor supervised by an architect'; the binding text requires that the works are supervised by an architect registered with the Order of Architects who exercises a supervisory task, or that the materials are placed by a contractor whose manager or an employee holds, at the time of the works, the competence certificate for inside-wall insulation (art. 8.5.1, § 1, 8°); a contractor without that certificate has the quality of the work validated by a holder of the certificate.","evidenceIds":["e3","e15"]},{"text":"Related outer-wall works count only if sufficient new insulation is placed (sheet). Binding: art. 5.189, § 2, first paragraph, 2°, d) and g) list wall replacement and facade finishing only together with the outer-wall insulation of a), b) or c), respectively b); e) asbestos cladding removal and f) balcony balustrades count for MVP only together with a), b) or c) (§ 3, second paragraph), and for MVL together with a), b) or c) or where the applicant shows that the outer wall concerned meets the insulation level of art. 6.4.1/1, first paragraph, 2°, 3° or 4° (art. 7.9.2/0/12, last paragraph, 2°).","evidenceIds":["e5","e27","e28","e26"]},{"text":"For MVP the Besluit Vlaamse Codex Wonen lists outer-wall insulation 'volgens de criteria door of krachtens' art. 6.4.1/1, § 1, first paragraph, 2° to 4°.","evidenceIds":["e16"]},{"text":"The sheet lists, under 'Welke informatie moet verplicht op de offerte staan?' and 'Welke informatie moet de factuur verplicht vermelden?', the technical and energy properties of the materials used, 'zoals specifiek vermeld bij elke categorie van werken', and the areas of the renovated constructions (roof, outer wall, floor, windows and doors); its footnote points for the details to the per-category annex, headed 'technische info sterk aangeraden om te vermelden op de offerte/factuur', which for this category lists, for cavity filling, brand, type, lambda value, cavity width and filled wall area. Agency guidance; this record does not establish which particulars a binding text requires.","evidenceIds":["e31","e32","e33","e34","e9"]},{"text":"For MVL, art. 7.9.2/0/12, first paragraph, 1° grants the loan for the categories of works of art. 5.189, § 2, first paragraph, 1° to 6°, which include the outer-wall insulation of 2°, a) to c) with the art. 6.4.1/1, § 1, first paragraph, 2° to 4° criteria; for those investments the dwelling or building must have been connected to the distribution network or first used before 1 January 2006.","evidenceIds":["e21","e16","e23","e25"]}],"exceptions":[{"text":"An (additional) insulation layer with Rd below 2 m²K/W (inside) or 3 m²K/W (outside): the sheet's footnote 5 says it does not qualify for MVP but does qualify for MVL. The binding text is narrower for MVL: art. 7.9.2/0/12, first paragraph, 5° grants the verbouwlening for 'de plaatsing door een aannemer van bijkomende isolatie om te komen tot de minimale warmteweerstand Rd' of art. 6.4.1/1, § 1, first paragraph, 1°, 3°, 4° and 5°, that is 3 m²K/W outside and 2 m²K/W inside (cavity filling, 2°, is not named), for a dwelling or building connected to the electricity distribution network before 1 January 2006 or first used before that date; the sheet's unconditional statement is guidance and the instrument leads. How existing and additional insulation are assessed together to reach that minimum is not further specified in the text read.","evidenceIds":["e6","e7","e91","e22","e23","e13","e14","e24"]},{"text":"Not eligible according to the sheet, among others: works on shared walls built against on both sides.","evidenceIds":["e8"]}],"quantities":[{"text":"Rd ≥ 2 m²K/W (inside) and Rd ≥ 3 m²K/W (outside) for the new layer; cavity filling under the STS (the sheet names STS 71-1).","evidenceIds":["e13","e14","e3","e4","e2","e12"]}],"limitations":["Source: Flemish 'Informatieblad aannemers' for Mijn VerbouwPremie (MVP) and Mijn VerbouwLening (MVL), marked 'gepubliceerd op 1-jun-26' (mvp-contractor-information-sheet, SHA-256 96b5ee5d…ed9b0, authority INSTRUCTION): agency guidance, not law. Whether it is still current was not verified. The sheet numbers its footnotes across the document: footnote 3 (text on page 2/9) reads 'Enkel vereist bij een aanvraag MVP, niet bij een aanvraag MVL' and footnote 5 (text on pages 6/9 and 9/9) 'Komt niet in aanmerking voor MVP, komt wel in aanmerking voor MVL'; the markers are attached as quoted.","Binding criteria: Energiebesluit art. 6.4.1/1, § 1, first paragraph (flemish-energy-decree-2010, version 1536065 from 1 January 2026), whose premium rows in that version cover applications filed up to 28 February 2026; for Mijn VerbouwPremie the Besluit Vlaamse Codex Wonen van 2021 (flemish-housing-code-government-decree-2021, art. 5.189, § 2, version 1535853 from 1 January 2026) lists the works and refers to the criteria set 'door of krachtens' art. 6.4.1/1, § 1, first paragraph; the detailed rules from 1 March 2026 are in the ministerial decree of 25 February 2026 (separate records). For Mijn VerbouwLening, Energiebesluit art. 7.9.2/0/12 (flemish-energy-decree-2010, version 1535839 from 1 January 2026, no later version archived in that source) was read: first paragraph, 1° and 5°, the paragraph on buildings for the investments of 1° and 5° (connected to the distribution network or first used before 1 January 2006) and the last paragraph on related works; the Codex text valid on 7 January 2027 (flemish-energy-decree-2010-codex-2027-01-07) has the same wording for these parts and adds a paragraph for associations of co-owners. Art. 5.189, § 2 also states that works 1° to 6° 'komen in aanmerking voor een verbouwlening'. The other loan conditions (art. 7.9.2/0/8 and following, ministerial rules) were not read for this record; the sheet's MVL statements are guidance and the instrument leads where they differ. In the extracted art. 6.4.1/1 table the architect or certificate condition stands next to the row for applications filed before 1 July 2025; which application rows it covers is not clear from the extraction. The STS condition for cavity filling likewise stands in the 'bijkomende voorwaarden' column of the row for applications filed before 1 July 2025, with the same uncertainty. For MVP from 1 March 2026 see lk-0ebf1175-6fcd-4687-bda2-c974b674fd12 (inside) and lk-5672d69b-afc4-46a3-9214-48a49ab329ef (outside). STS 71-1 and art. 8.5.1 are not archived or were not read.","The extraction prints the outside value as 'Rd 3 ≥ m²K/W'; it is read as Rd ≥ 3 m²K/W, which matches 'minimaal 3 m2K/W' in art. 6.4.1/1, § 1, first paragraph, 3°.","The technical data the sheet lists for quotes and invoices are headed 'TECHNISCHE INFO STERK AANGERADEN OM TE VERMELDEN OP DE OFFERTE/FACTUUR': a strong recommendation of the agency for these details, while the sheet's general lists of what quotes and invoices 'verplicht' state include the technical and energy properties per category and the areas; both are agency guidance.","LR5 improvement 2026-12-24: split from the compound record lk-539fb210-c6d8-4956-a3f0-921d3d10f745 after the blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (package lp-b6a0d47c28327a18351ee108) found separate rules per work category in one record, the MVP-only minima applied to MVL and recommended invoice data presented as a duty; this record states the outer-wall category. Quotations re-checked against the archived text. The original keeps its text and history.","LR5 improvement 2026-12-25: after the Opus final reviews claude-w25-rev-a and claude-w25-rev-b (package lp-fc4f29ba7078c36847c3f556) the MVL statements were read against Energiebesluit art. 7.9.2/0/12 (additional inside or outside insulation to reach the minimum Rd, cavity filling not named, building-age condition, related works) and the binding related-works wording of art. 5.189, § 2, 2° and § 3 was added; the STS row position is noted; the sheet's mandatory quote and invoice content is now stated next to its 'sterk aangeraden' annex. Quotations checked against the archived text.","Research proposition only, not legal advice and not an executable rule; it does not establish that a work, building or person qualifies, that anyone complies or that a premium or loan will be granted."],"relationships":[{"type":"SPLIT_FROM","target":"lk-539fb210-c6d8-4956-a3f0-921d3d10f745","evidenceIds":["e2","e3","e4"],"note":"Atomic successor: outer-wall insulation (cavity, inside, outside)"}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2010 p-63ce7e93b188b2bc53636011 (cited by lk-03bbe6b1-d72a-4846-b4b6-4680ee5cbe68, lk-0cce0a49-c283-4ca2-a531-f519994e9b70, lk-3989c52d-23c4-4ca1-8f24-144058b80566, lk-523a2ad6-1731-41e2-948e-f9fa9f3266a9, lk-adc709ec-f8de-4d08-825a-a480efe9a538, lk-b363661d-bd82-4215-b972-0c7b7747185f, lk-d6de5849-8dac-4042-9d74-47eef3aa6c59)

```text
Residentiële gebouwen en residentiële eenheden voldoen binnen uiterlijk zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht aan de volgende minimale energieprestatieniveaus:
1° de authentieke akte wordt verleden vanaf 1 januari 2023: label D;
2° de authentieke akte wordt verleden vanaf 1 januari 2028:
a) label C in geval van eengezinswoningen en collectieve woongebouwen;
b) label C in geval van een appartement;
3° de authentieke akte wordt verleden vanaf 1 januari 2035:
a) label B in geval van eengezinswoningen en collectieve woongebouwen;
b) label C in geval van een appartement;
4° de authentieke akte wordt verleden vanaf 1 januari 2040:
a) label A in geval van eengezinswoningen en collectieve woongebouwen;
b) label B in geval van een appartement;
5° de authentieke akte wordt verleden vanaf 1 januari 2045:
a) label A in geval van eengezinswoningen en collectieve woongebouwen;
b) label A in geval van een appartement.
In geval een gebouw of gebouweenheid dat valt onder de verplichtingen, vermeld in dit artikel, binnen de zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht samengevoegd wordt met een ander gebouw of andere gebouweenheid, behaalt het nieuw verkregen gebouw of gebouweenheid, met behoud van de toepassing van artikel 9.3.4, artikel 9.3.5 en artikel 9.3.6, de vooropgestelde eisen vermeld in dit artikel of in geval van bestemmingswijziging, vermeld in artikel 9.3.7.
In geval een gebouw of gebouweenheid dat valt onder de verplichtingen, vermeld in dit artikel, binnen de zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht opgesplitst wordt in meerdere gebouwen of gebouweenheden, behalen alle gebouwen of gebouweenheden met behoud van de toepassing van artikel 9.3.4, artikel 9.3.5 en artikel 9.3.6, de vooropgestelde eisen, vermeld in dit artikel, of in geval van bestemmingswijziging, vermeld in artikel 9.3.7.
Residentiële gebouwen en residentiële eenheden beschikken binnen zes jaar vanaf de datum van de authentieke akte over een nieuw energieprestatiecertificaat residentiële gebouwen of een energieprestatiecertificaat bij de bouw dat slaat op het hele gebouw of gebouweenheid.
In afwijking van het tweede lid moet voor een residentieel gebouw of een residentiële eenheid waarvoor op het moment van het verlijden van de authentieke akte reeds een geldig energieprestatiecertificaat beschikbaar is met een label waardoor op dat moment reeds aan de verplichting, vermeld in het eerste lid, is voldaan binnen zes jaar vanaf de datum van de authentieke akte geen energieprestatiecertificaat worden opgemaakt. Die eigenaar, opstalhouder of erfpachter van het residentieel gebouw of de residentiële eenheid in kwestie mag echter de in het energieprestatiecertificaat vermelde installaties of constructies alleen wijzigen of vervangen voor zover die wijzigingen of vervangingen elk op zich minstens dezelfde prestaties leveren die in het energieprestatiecertificaat of haar bijlagen vermeld werden.
```

### flemish-energy-decree-2010 p-3d78a705446151c2c4ea14da (cited by lk-03bbe6b1-d72a-4846-b4b6-4680ee5cbe68, lk-0cce0a49-c283-4ca2-a531-f519994e9b70, lk-3989c52d-23c4-4ca1-8f24-144058b80566, lk-523a2ad6-1731-41e2-948e-f9fa9f3266a9, lk-adc709ec-f8de-4d08-825a-a480efe9a538, lk-b363661d-bd82-4215-b972-0c7b7747185f, lk-d6de5849-8dac-4042-9d74-47eef3aa6c59)

```text
In afwijking van artikel 9.3.4 zijn residentiële gebouwen die binnen zes jaar na de verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom of na de vestiging of overdracht van de erfpacht of het opstalrecht worden gesloopt vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.4.
In afwijking van artikel 9.3.4 is een residentieel gebouw dat een beschermd monument is, stads- of dorpsgezicht of voorkomt op de vastgestelde inventaris van bouwkundig erfgoed, vrijgesteld van de verplichtingen, vermeld in artikel 9.3.4.
In afwijking van artikel 9.3.4 is het vestigen of overdragen van een opstalrecht of erfpacht op het dak van een residentieel gebouw vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.4.
In afwijking van artikel 9.3.4 kan de minister voorzien in een vrijstelling van de renovatieverplichting voor residentiële tijdelijke verplaatsbare constructies die niet op permanente wijze met de grond verankerd zijn. De minister kan hierbij een onderscheid maken naargelang het type van verplaatsbare constructie.
De minister kan de wijze waarop aangetoond wordt dat het residentieel gebouw valt onder de uitzonderingen, vermeld in het eerste tot en met vierde lid, nader regelen.
```

### flemish-energy-decree-2010 p-a3e79ad7243c52a2bbc1ad26 (cited by lk-03bbe6b1-d72a-4846-b4b6-4680ee5cbe68, lk-0cce0a49-c283-4ca2-a531-f519994e9b70, lk-3989c52d-23c4-4ca1-8f24-144058b80566, lk-523a2ad6-1731-41e2-948e-f9fa9f3266a9, lk-adc709ec-f8de-4d08-825a-a480efe9a538, lk-b363661d-bd82-4215-b972-0c7b7747185f, lk-d6de5849-8dac-4042-9d74-47eef3aa6c59)

```text
In geval een gebouw of gebouweenheid dat valt onder de verplichtingen, vermeld in afdeling I of afdeling II, binnen de zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht van bestemming wijzigt, gelden in afwijking van artikel 9.3.1 en 9.3.4 de volgende minimale energieprestatieniveaus:
1° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een niet-residentieel gebouw of niet-residentiële gebouweenheid en ondergaat een bestemmingswijziging tot een eengezinswoning of collectief woongebouw: de minimale energieprestatieniveaus, vermeld in artikel 9.3.4 en artikel 9.3.5, die voor eengezinswoningen en collectieve woongebouwen van toepassing waren op datum van het verlijden van de authentieke akte;
2° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een niet-residentieel gebouw of niet-residentiële gebouweenheid en ondergaat een bestemmingswijziging tot een appartement: de minimale energieprestatieniveaus, vermeld in artikel 9.3.4 en artikel 9.3.5, die voor appartementen van toepassing waren op datum van het verlijden van de authentieke akte;
3° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een appartement en ondergaat een bestemmingswijziging tot een klein niet-residentieel gebouw of gebouweenheid: de minimale energieprestatieniveaus, vermeld in artikel 9.3.1 en artikel 9.3.2, die voor kleine niet-residentiële gebouwen of gebouweenheden van toepassing waren op datum van het verlijden van de authentieke akte;
4° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een eengezinswoning of collectief woongebouw en ondergaat een bestemmingswijziging tot een klein niet-residentieel gebouw of gebouweenheid: de minimale energieprestatieniveaus, vermeld in artikel 9.3.1 en artikel 9.3.2, die voor kleine niet-residentiële gebouwen of gebouweenheden van toepassing waren op datum van het verlijden van de authentieke akte;
5° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een appartement en ondergaat een bestemmingswijziging tot een groot niet-residentieel gebouw of gebouweenheid: de minimale energieprestatieniveaus, vermeld in artikel 9.3.1 en artikel 9.3.2, die voor grote niet-residentiële gebouwen of gebouweenheden van toepassing waren op datum van het verlijden van de authentieke akte;
6° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een eengezinswoning of collectief woongebouw en ondergaat een bestemmingswijziging tot een groot niet-residentieel gebouw of gebouweenheid: de minimale energieprestatieniveaus, vermeld in artikel 9.3.1 en artikel 9.3.2, die voor grote niet-residentiële gebouwen of gebouweenheden van toepassing waren op datum van het verlijden van de authentieke akte;
7° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een eengezinswoning of collectief woongebouw en ondergaat een bestemmingswijziging tot een appartement: de minimale energieprestatieniveaus, vermeld in artikel 9.3.4 en artikel 9.3.5, die voor appartementen van toepassing waren op datum van het verlijden van de authentieke akte;
8° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een appartement en ondergaat een bestemmingswijziging tot een eengezinswoning of collectief woongebouw: de minimale energieprestatieniveaus, vermeld in artikel 9.3.4 en artikel 9.3.5, die voor eengezinswoningen of collectieve woongebouwen van toepassing waren op datum van het verlijden van de authentieke akte;
9° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een klein niet-residentieel gebouw of gebouweenheid en ondergaat een wijziging tot een groot niet-residentieel gebouw of gebouweenheid: de minimale energieprestatieniveaus, vermeld in artikel 9.3.1 en artikel 9.3.2, die voor grote niet-residentiële gebouwen of gebouweenheden van toepassing waren op datum van het verlijden van de authentieke akte;
10° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een groot niet-residentieel gebouw of gebouweenheid en ondergaat een wijziging tot een kleine niet-residentieel gebouw of gebouweenheid: de minimale energieprestatieniveaus, vermeld in artikel 9.3.1 en artikel 9.3.2, die voor kleine niet-residentiële gebouwen of gebouweenheden van toepassing waren op datum van het verlijden van de authentieke akte;
11° het residentiële gebouw of de residentiële gebouweenheid, of het niet-residentiële gebouw of de niet-residentiële gebouweenheid ondergaat een bestemmingswijziging tot een industrieel gebouw of een gebouw van een landbouwgebouw dat niet voor bewoning bestemd is: geen minimaal energieprestatieniveau.
De gebouwen en gebouweenheden, vermeld in het eerste lid, 1° tot 10°, beschikken binnen zes jaar vanaf de datum van de authentieke akte over een nieuw energieprestatiecertificaat dat betrekking heeft op de nieuwe bestemming van het gebouw of gebouweenheid, en dat slaat op het hele gebouw of gebouweenheid.
```

### mvp-contractor-information-sheet p-4ac06c04c5e6d20a8f4c55e3 (cited by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
de buitenmuur) of 3 m²K/W (isolatie langs de buitenkant van de buitenmuur) 5
- werken aan gemeenschappelijke muren waar langs beide kanten tegen gebouwd is
- behandeling tegen optrekkend vocht door waterkerende laag of injectie muren (zie categorie
voorbereidingswerken isolatie)
- behandeling tegen kelder- en huiszwam, incl. verwijderen aangetast hout, reinigen aangetaste delen,
vervangen verwijderd hout en chemische behandeling oppervlakken (zie categorie voorbereidingswerken
isolatie)
- (isolatie)werken aan gemeenschappelijke buitenmuren van gesloten/halfopen bebouwing
- kaleien
- spuitkurk indien niet samen aangebracht met nieuwe buitenmuurisolatie
- natte of droge bepleistering op binnenkant van buitenmuur (gips-, kalk-, en leembepleistering), ook niet
wanneer de isolatie langs de binnenkant van de buitenmuur wordt geplaatst
- bevloering van balkon
- muurbekledingen (lambriseringen), coatings, waterdichte cementeringen, elektro-osmose...
- siliconenharsbepleistering of andere niet-kalkgebonden bepleistering
- uitslijpen en hervoegen van een bestaande gevel
- vloer- en wanddrainage, pompinstallaties en pompputten
- na-isolatie van al deels geïsoleerde spouwen
- afwerking van buitenmuren (gevelbekleding) bij bestaande isolatie of nieuwe spouwmuurisolatie
TECHNISCHE INFO STERK AANGERADEN OM TE VERMELDEN OP DE OFFERTE/FACTUUR
```

### mvp-contractor-information-sheet p-1a9de43adb7ae662175dc82e (cited by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
- nieuw geplaatste isolatie via spouw: merk, type, lambdawaarde en spouwbreedte, opgevulde
muuroppervlakte
- nieuw geplaatste isolatie langs binnen- of buitenkant: geïsoleerde oppervlakte, merk, type en Rd-waarde
Vloer
KOMT IN AANMERKING
isolatiewerken
- plaatsing van nieuwe vloerisolatie op volle grond of op plafond van kelder/verluchte ruimte onder een
verwarmde ruimte, met Rd ≥ 2 m²K/W
renovatiewerken, op voorwaarde dat er voldoende nieuwe isolatie geplaatst wordt/werd:
- fundering en behandeling stabiliteitsproblemen
- afbraak en opbouw van draagvloer op gelijkvloers
- aanbrengen van dekvloer (chape) op gelijkvloers
- asbestverwijdering
- wapening
KOMT NIET IN AANMERKING
- renovatie zonder plaatsing voldoende nieuwe isolatie
- een (bijkomende) isolatielaag met een Rd-waarde van minder dan 2 m²K/W5
- afwerking met vloerbekleding (tegels, parket, laminaat, vinyl…)
- werken aan vloeren van tussenverdiepingen (= binnenrenovatie)
- ondervloer (bv. bij laminaat)
```

### mvp-contractor-information-sheet p-fd6bf2aa795b4c80d94a7264 (cited by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
- vloer- en wanddrainage, incl. plaatsing van pompinstallaties of pompputten.
TECHNISCHE INFO STERK AANGERADEN OM TE VERMELDEN OP DE OFFERTE/FACTUUR
- isolatiemateriaal: merk en type, lambdawaarde, Rd-waarde, geïsoleerde oppervlakte
5
Komt niet in aanmerking voor MVP, komt wel in aanmerking voor MVL.
instructies voor aannemers SNELSTARTKAART 6/9
OFFERTES, FACTUREN EN ATTESTEN gepubliceerd op 1-jun-26
INFORMATIEBLAD AANNEMERS Mijn VerbouwPremie (MVP)
offertes, facturen en attesten Mijn VerbouwLening (MVL)
Ramen en deuren
KOMT IN AANMERKING
enkel ramen en deuren van (in)direct verwarmde ruimtes
vermeld op offertes en facturen afzonderlijk de prijzen voor rolluiken, vliegenramen, zonwering, sierluiken,
garagepoorten, ventilatieroosters die niet in de nieuwe ramen verwerkt zijn
beglazing:
- plaatsing van hoogrendementsglas, transparante kunststofplaten (polycarbonaat) en lichtkoepels met een
U(g) waarde van maximum 1 W/m²K
- beglazing van voorzetramen die voldoet aan de maximale U(g)-waarde
- ventilatieroosters indien ze verwerkt zijn in de nieuwe ramen
buitenschrijnwerk
```

### mvp-contractor-information-sheet p-a736bdfcb1d95dad4cb74267 (context by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
plaatsing van ramen en deuren met hoogrendementsglas/transparante kunststofplaten, eventueel met
ventilatieroosters in de ramen
de aanvrager moet aantonen dat aan de minimale ventilatie-eisen is voldaan. Als er niet aan minimale
ventilatie-eisen is voldaan, kan de aanvrager enkel een premie voor de beglazing krijgen, en niet voor het
schrijnwerk. Zie voor meer informatie: https://www.vlaanderen.be/premies-voor-renovatie/mijn-
verbouwpremie/mijn-verbouwpremie-voor-ramen-en-deuren/ventilatievoorwaarden-mijn-verbouwpremie
- https://www.vlaanderen.be/epb-pedia/epb-plichtig-toepassing-en-eisen/epb-eisen/ventilatie-eisen
- plaatsing van volle buitendeuren
- plaatsing van borstweringen of balustrades bij lage ramen mits plaatsing hoogrendementsglas
- voorzetramen met beglazing die voldoet aan de maximale U(g)-waarde
- ventilatieroosters indien ze verwerkt zijn in de nieuwe ramen
- afbraak en afvoer van oude ramen, vensters en buitendeuren en van oude borstweringen en balustrades bij
lage ramen
- plaatsing van nieuwe venstertabletten en dorpels bij nieuw schrijnwerk (met hoogrendemenstglas of volle
buitendeur)
- bijwerken van pleisterwerk en terugplaatsen van rolluiken
KOMT NIET IN AANMERKING
- ventilatieroosters die niet in de nieuwe ramen verwerkt zijn (bv. in rolluikkast of buitenmuur geplaatst)
- plaatsing beglazing en buitenschrijnwerk in veranda (dakbedekking voor minstens de helft transparant en de
toegevoegde wanden voor minstens de helft uit glas + kan volledig afgesloten worden van de rest van de
```

### flemish-energy-decree-2010 p-215ae05d9965497802c88c0a (context by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
§ 7. In afwijking van paragraaf 1 tot en met 4 komen dossiers waarbij de omgevingsvergunning voor stedenbouwkundige handelingen werd aangevraagd vanaf de dag dat voor de werken en doelgroep die het voorwerp uitmaakt van deze premie een btw-verlaging van minder dan 21% in werking treedt, niet in aanmerking voor de sloop-en-heropbouwpremie indien zij op basis van de federale btw-wetgeving in aanmerking kunnen komen voor de btw-verlaging van minder dan 21% bij sloop en heropbouw.
```

### flemish-energy-decree-2010 p-893a202e173824c08b9cbd68 (cited by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
§1. Aan de investeerder die daarvoor een aanvraag indient, worden premies verleend voor de volgende categorieën van energiebesparende werkzaamheden in bestaande premiewoningen, woongebouwen en collectieve woongebouwen of andere gebouwen die geheel of gedeeltelijk worden herbestemd tot nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw, en die in het Vlaamse Gewest liggen:
1° een premie voor nieuwe dak- of zoldervloerisolatie die door een aannemer is geplaatst, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 4,5 m2K/W bedraagt. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 4 euro/m2 /
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 8 euro/m2 begrensd op 100 m2
2° een premie voor nieuwe spouwmuurisolatie die door een aannemer in een buitenmuur is geplaatst. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 5 euro/m2 / de gebruikte materialen, de plaatsingstechnieken en de plaatsers voldoen volledig aan de STS, vermeld in artikel 1, 1°, van het koninklijk besluit van 1 februari 2018 betreffende de statuten en de procedure voor de vaststelling van de Technische Specificaties, voor de plaatsing van isolatie in spouwmuren
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 5 euro/m2 de premies vermeld, in punt 2°, 3° en 4°, zijn samen begrensd op 100 m2
3° een premie voor nieuwe isolatie die door een aannemer aan de buitenkant van een buitenmuur is geplaatst, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 3 m2K/W bedraagt. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 30 euro per m2 /
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 15 euro per m2 de premies, vermeld in punt 2°, 3° en 4°, zijn samen begrensd op 100 m2
4° een premie voor isolatie die een aannemer aan de binnenkant van een buitenmuur heeft geplaatst, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 15 euro per m2 / de uitgevoerde werkzaamheden worden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden, of de isolatiematerialen worden geplaatst door een aannemer waarvan op het ogenblik van de uitvoering de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid voor de plaatsing van binnenmuurisolatie als vermeld in artikel 8.5.1, §1, 8°, van dit besluit. Als die aannemer niet beschikt over het certificaat van bekwaamheid voor de plaatsing van binnenmuurisolatie, vermeld in artikel 8.5.1, §1, 8°, van dit besluit, wordt de kwaliteitsvolle uitvoering gevalideerd door een persoon die beschikt over dat certificaat.
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 10 euro per m2 de premies, vermeld in punt 2°, 3° en 4°, zijn samen begrensd op 100 m2
5° een premie voor nieuwe vloerisolatie die een aannemer op volle grond heeft geplaatst of nieuwe isolatie die een aannemer op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte heeft geplaatst, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 6 euro/m2 /
```

### flemish-energy-decree-2010 p-648b5d0470274538d4c83dad (context by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 6 euro/m2 begrensd op 75 m2
6° een premie voor nieuwe oppervlaktebeglazing die een aannemer heeft geplaatst, op voorwaarde dat de nieuw geplaatste beglazing een warmtedoorgangscoëfficiënt U van maximaal 1,0 W/m2K heeft. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 16 euro/m2 /
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 30 euro/m2 begrensd op 20 m2
De premies, vermeld in het eerste lid, worden op de volgende wijze begrensd:
1° voor premieaanvragen ingediend tot en met 30 juni 2025: 40% van de in aanmerking komende investeringskosten, exclusief btw;
2° voor premieaanvragen ingediend vanaf 1 juli 2025 tot en met 28 februari 2026: 20% van de in aanmerking komende investeringskosten, exclusief btw.
Voor huishoudelijke afnemers die zijn aangesloten op het elektriciteitsdistributienet met toepassing van het uitsluitend nachttarief, zijn de volgende verhogingen van toepassing op eindfacturen vanaf 1 januari 2021 en premieaanvragen die vóór 1 juli 2025 zijn ingediend:
1° de premie, vermeld in het eerste lid, 1°, wordt verhoogd met 2 euro per m2;
2° de premie, vermeld in het eerste lid, 2°, wordt verhoogd met 2,5 euro per m2;
3° de premie, vermeld in het eerste lid, 3°, wordt verhoogd met 15 euro per m2;
4° de premie, vermeld in het eerste lid, 4°, wordt verhoogd met 7,5 euro per m2;
5° de premie, vermeld in het eerste lid, 5°, wordt verhoogd met 3 euro per m2;
6° de premie, vermeld in het eerste lid, 6°, wordt verhoogd met 8 euro per m2.
De som van de premie, vermeld in het eerste lid, en de verhoging, vermeld in het derde lid, is begrensd tot 50% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
De premie voor nieuw geplaatste dak- of zoldervloerisolatie, vermeld in het eerste lid, 1°, wordt verhoogd met 8 euro per m2 als de plaatsing van de dak- of zoldervloerisolatie wordt voorafgegaan door de verwijdering van asbesthoudende dakbedekking of een asbesthoudend onderdak. De verhoging is van toepassing op eindfacturen vanaf 1 januari 2021. De som van de premie, vermeld in het eerste lid, 1°, de verhoging, vermeld in het derde lid, 1°, in voorkomend geval, en de verhoging, vermeld in dit lid, is begrensd tot 50% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
De premie voor nieuw geplaatste isolatie aan de buitenkant van een buitenmuur, vermeld in het eerste lid, 3°, wordt verhoogd met 8 euro per m2 als de plaatsing van isolatie aan de buitenkant van een buitenmuur wordt voorafgegaan door de verwijdering van asbesthoudende gevelbekleding. De verhoging is van toepassing op eindfacturen vanaf 1 januari 2021 en aanvragen die vóór 1 juli 2025 zijn ingediend. De som van de premie, vermeld in het eerste lid, 3°, de verhoging, vermeld in het derde lid, 3°, in voorkomend geval, en de verhoging, vermeld in dit lid, is begrensd tot 50% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
Als de plaatsing van de nieuwe oppervlaktebeglazing, vermeld in het eerste lid, 6°, gepaard gaat met de vervanging van buitenschrijnwerk, wordt bij premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend ook voldaan aan tenminste een van de volgende eisen:
1° de luchttoevoereisen, vermeld in bijlage IX, die bij dit besluit is gevoegd, voor de woonkamers, slaapkamers, studeerkamers, speelkamers of analoge ruimten waarin het buitenschrijnwerk wordt geplaatst;
```

### flemish-housing-code-government-decree-2021 p-bb91f6ed55f4cdc5f47e27bb (cited by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
§2. De werkzaamheden worden hierna limitatief opgesomd in de volgende categorieën:
1° dakrenovatie:
a) het aanbrengen van dak- of zoldervloerisolatie die voldoet aan de criteria door of krachtens artikel 6.4.1/1, §1, eerste lid, 1°, van het Energiebesluit van 19 november 2010;
b) de afbraak van dakstructuren en de vervanging door draagkrachtige elementen;
c) de verwijdering van asbesthoudende dakbedekking of een asbesthoudend onderdak;
d) het aanbrengen van een onderdak bij hellende daken en de waterdichte bedekking;
e) de behandeling van houten dakstructuren tegen zwammen en insecten;
f) het plaatsen van dakdoorbrekingen, zoals de dak(vlak)ramen, de lichtkoepels die voorzien zijn van glas met een warmtegeleidingscoëfficiënt (Ug) van maximaal 1,0 W/m2K en de lichtkokers;
g) het vervangen en plaatsen van dakgoten en afvoerpijpen;
2° buitenmuurrenovatie:
a) het aanbrengen van buitenmuurisolatie volgens de criteria door of krachtens artikel 6.4.1/1,§1, eerste lid, 2°, van het Energiebesluit van 19 november 2010;
b) het aanbrengen van buitenmuurisolatie volgens de criteria door of krachtens artikel 6.4.1/1, §1, eerste lid, 3°, van het Energiebesluit van 19 november 2010;
c) het aanbrengen van buitenmuurisolatie volgens de criteria door of krachtens artikel 6.4.1/1, §1, eerste lid, 4°, van het Energiebesluit van 19 november 2010;
d) de afbraak van buitenmuren en de vervanging door nieuwe muren, inclusief de dragende of steunende elementen in die muren, zoals kolommen, balken en lateien, samen met het aanbrengen van buitenmuurisolatie, vermeld in punt a), b), of c);
e) de verwijdering van asbesthoudende gevelbekleding;
f) de afbraak van borstweringen of balustrades bij balkons en de plaatsing van nieuwe borstweringen of balustrades bij balkons;
g) de afwerking van buitenmuren met gevelsteen, gevelbekleding of bepleistering in materialen die daar speciaal voor bestemd zijn, samen met het aanbrengen van buitenmuurisolatie, vermeld in punt b);
h) ...;
i) ...;
j) ...;
```

### flemish-housing-code-government-decree-2021 p-8570c1348485bbb5715fb9ec (cited by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
3° renovatie van buitenschrijnwerk:
a) de afbraak en plaatsing van buitenschrijnwerk met beglazing samen met de afbraak en plaatsing van oppervlakte beglazing volgens de criteria door of krachtens artikel 6.4.1/1, eerste lid, §1, 6°, van het Energiebesluit van 19 november 2010;
b) het plaatsen van volle buitendeuren met een maximale U-waarde van 2,0 W/m2K;
c) de afbraak van borstweringen of balustrades bij lage ramen en de plaatsing van nieuwe borstweringen of balustrades bij lage ramen;
d) de afbraak en plaatsing van oppervlakte beglazing volgens de criteria door of krachtens artikel 6.4.1/1, eerste lid, §1, 6°, van het Energiebesluit van 19 november 2010 in het bestaande buitenschrijnwerk;
4° renovatie van vloeren en funderingen:
a) nieuw geplaatste vloerisolatie op volle grond of nieuw geplaatste isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte volgens de criteria door of krachtens artikel 6.4.1/1, §1, eerste lid, 5°, van het Energiebesluit van 19 november 2010;
b) de afbraak en opbouw van draagvloeren op het gelijkvloers, met inbegrip van het verwijderen van asbest, samen met de werkzaamheden, vermeld in punt a);
c) het aanbrengen van een dekvloer, ook chape genoemd, samen met de werkzaamheden, vermeld in punt a);
d) het plaatsen van fundering en de behandeling van stabiliteitsproblemen;
e) ...;
f) ....
5° voorbereiding in functie van isolatie:
a) de behandeling van muren tegen optrekkend vocht door een waterkerende laag te plaatsen of de muren te injecteren met de producten die de muur waterdicht maken;
b) de behandeling van muren tegen kelder- of huiszwam;
c) de behandeling van draagvloeren tegen zwammen en insecten;
d) de behandeling van ondergrondse muren tegen insijpelend vocht;
6° voorbereidingswerken in functie van elektriciteit en sanitair:
a) elektrische installatie: het aanbrengen of vervangen van de elementen om stroom en telecommunicatie te verdelen in de woning, inclusief de aansluiting op het openbare net en de plaatsing van de meetinstallatie voor elektriciteit. De conformiteit van de installatie met het Algemeen Reglement op de Elektrische Installaties moet aangetoond worden met een attest van een erkend keuringsorgaan dat dateert van na de uitgevoerde werken en voor de aanvraagdatum;
b) het vervangen van de leidingen van de centrale verwarming waaronder ook vloer- of wandverwarming;
```

### flemish-housing-code-government-decree-2021 p-1459c0367d2506cff31218ce (cited by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
c) sanitaire uitrusting: het vernieuwen van leidingen en afvoeren;
7° sanitaire toestellen:
a) de vernieuwing van de bestaande sanitaire toestellen of de plaatsing van maximaal één douche, één ligbad, twee wastafels en één wc, als die nog niet aanwezig zijn in de woning;
b) het plaatsen en vervangen van een regenwaterinstallatie;
8° binnenrenovatie:
a) de afbraak van binnenmuren en de vervanging door nieuwe muren, inclusief de dragende of steunende elementen in die muren, zoals kolommen, balken en lateien;
b) de afbraak en opbouw van draagkrachtige vloerelementen en dekvloeren tussen de woonverdiepingen;
c) de natte of droge bepleistering op de binnenmuren, de binnenkant van de buitenmuren met gips-, kalk- en leembepleistering, de onderkant van draagvloeren en de onderkant van de dakstructuren;
d) het plaatsen van vaste trappen in de woning zodat de verbinding tussen de verdiepingen veilig beloopbaar is, met inbegrip van het plaatsen van leuningen en borstweringen.
De werkzaamheden, vermeld in het eerste lid, 1° tot en met 6°, komen in aanmerking voor een tegemoetkoming volgens dit hoofdstuk.
De werkzaamheden, vermeld in het eerste lid, 1° tot en met 6°, komen in aanmerking voor een verbouwlening als vermeld in artikel 5.162/1, eerste lid, 2°.
Als de werkzaamheden, vermeld in het eerste lid, 3°, a) en b), niet vergunningsplichtig zijn of niet onderworpen zijn aan de meldingsplicht, vermeld in de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, en het buitenschrijnwerk wordt geplaatst in een woonkamer, slaapkamer, studeerkamer, speelkamer of analoge ruimte wordt voldaan aan tenminste één van de volgende eisen:
1° aan de luchttoevoereisen vermeld in bijlage IX van het Energiebesluit van 19 november 2010, voor de woonkamers, slaapkamers, studeerkamers, speelkamers of analoge ruimten waarin het buitenschrijnwerk wordt geplaatst;
2° aan de minimale ventilatievoorzieningen, vermeld in deel IX.2 van bijlage 18/4 van het ministerieel besluit van 28 december 2018 houdende algemene bepalingen inzake de energieprestatieregelgeving, energieprestatiecertificaten en de certificering van aannemers en installateurs.
De minister bepaalt met welk bewijsstuk de aanvrager aantoont dat aan de eisen vermeld in het vierde lid is voldaan.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, vermeld in het eerste lid, moeten voldoen.
```

### flemish-energy-decree-2010 p-b3b72802621e5c71832fbe30 (context by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
Voor nieuwe aanvragen van de verbouwlening geldt de wettelijke rentevoet, verminderd met drie procent, vanaf de tweede werkdag na de bekendmaking van de wettelijke rentevoet in het Belgisch Staatsblad door de bevoegde federale instantie.
In afwijking van het eerste lid wordt voor de particulieren, vermeld in artikel 7.9.2/0/8, eerste lid, 1° en 2°, van dit besluit, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 3°, van het besluit Vlaamse Codex Wonen van 2021, de rentevoet van de verbouwlening, vermeld in het eerste lid, bijkomend verminderd met één procent.
In afwijking van het eerste lid wordt voor de particulieren, vermeld in artikel 7.9.2/0/8, eerste lid, 1° en 2°, van dit besluit, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 4°, van het Besluit Vlaamse Codex Wonen van 2021, en de particulieren, niet commerciële instellingen en coöperatieve vennootschappen, vermeld in artikel 7.9.2/0/8, eerste lid, 3° en 4°, van dit besluit, de rentevoet van de verbouwlening, vermeld in het eerste lid, bijkomend verminderd met twee procent.
De rentevoet van de verbouwlening, vermeld in het eerste tot en met het derde lid, is nooit negatief. Als de rentevoet van de verbouwlening die wordt berekend conform het eerste tot en met het derde lid, negatief is, bedraagt de rentevoet nul procent.
Het VEKA brengt PMV/z-Leningen op de hoogte van de toepasselijke rentevoeten.
```

### flemish-energy-decree-2010 p-b8964b8e3f7dc529049cf371 (cited by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
De verbouwlening heeft een looptijd van ten hoogste driehonderd maanden en wordt verstrekt voor:
1° de investeringen in de categorieën van werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 1° tot en met 6°, van het Besluit Vlaamse Codex Wonen van 2021;
2° de investeringen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 5°, en artikel 6.4.1/5/1, eerste lid, 2° en 3°, van dit besluit, inclusief de voorbereidende werken en de bijbehorende afgifte-elementen;
3° de investering in een nieuwe op een dak geplaatste fotovoltaïsche installatie, als die voldoet aan de voorwaarden, vermeld in het tweede lid, inclusief de voorbereidende werken;
4° de investering in de aansluiting van de woning of het gebouw op een warmtenet, inclusief de voorbereidende werken;
5° de investering in de plaatsing door een aannemer van bijkomende isolatie om te komen tot de minimale warmteweerstand Rd, vermeld in artikel 6.4.1/1, §1, eerste lid, 1°, 3°, 4° en 5°, van dit besluit;
De investering, vermeld in het eerste lid, 3°, voldoet aan de volgende voorwaarden:
1° de omvormer heeft een maximaal AC-vermogen van 10 kVA;
2° als de fotovoltaïsche installatie geplaatst wordt op het dak van een gebouw dat wordt verwarmd, is het dak van dat gebouw geïsoleerd, zodat de totale isolatie van het dak en de zoldervloer een warmteweerstand Rd heeft van ten minste 4,5 m2K/W;
3° de persoon die de kwaliteitsvolle uitvoering van de installatie valideert, beschikt over een certificaat van bekwaamheid als vermeld in artikel 8.5.1, §1, 1°;
4° per gebouw kan maar één verbouwlening voor een fotovoltaïsche installatie worden toegekend, op voorwaarde dat achter het aansluitingspunt in kwestie nog geen andere fotovoltaïsche installatie in dienst is gesteld, met uitzondering van het geval van een eigendomsoverdracht waarbij voorafgaand aan de eigendomsoverdracht de installatie is verwijderd. De fotovoltaïsche installatie wordt gedurende een periode van minstens vijftien jaar na de indienstname niet verplaatst naar een ander perceel.
In afwijking van het tweede lid, 1°, kan de verbouwlening ook worden verstrekt aan de vereniging van mede-eigenaars, vermeld in artikel 7.9.2/0/8, 8°, voor een door een aannemer op het dak van het gebouw waarvoor de vereniging van mede-eigenaars verantwoordelijk is, nieuw te plaatsen fotovoltaïsche installatie met een maximaal AC-vermogen van de omvormer van meer dan 10 kVA, tenzij er voor de plaatsing van die fotovoltaïsche installatie reeds steun in de vorm van een investeringssubsidie werd toegekend conform het bepaalde in titel VII, hoofdstuk XI van dit besluit.
De woning of het gebouw, vermeld in artikel 7.9.2/0/8, ligt in het Vlaamse Gewest en voldoet voor de investeringen, vermeld in het eerste lid, 1° en 5°, aan een van de volgende voorwaarden:
1° de woning of het gebouw is voor 1 januari 2006 aangesloten op het elektriciteitsdistributienetwerk;
2° de eerste ingebruikneming ervan dateert volgens de meest recente gegevens van de Federale Overheidsdienst Financiën van vóór 1 januari 2006.
De woning of het gebouw, vermeld in artikel 7.9.2/0/8 van dit besluit, ligt in het Vlaamse Gewest en voldoet voor de investeringen, vermeld in het eerste lid, 2° tot en met 4°, aan een van de volgende voorwaarden:
1° de woning of het gebouw is vóór 1 januari 2014 aangesloten op het elektriciteitsdistributienet;
2° de omgevingsvergunning voor stedenbouwkundige handelingen is meer dan vijf jaar geleden verleend, de woning of het gebouw voldoet aan de op haar van toepassing zijnde EPB-eisen of de administratieve geldboete voor het niet-voldoen aan de EPB-eisen zoals vermeld in artikel 13.4.6 van het Energiedecreet van 8 mei 2009 bedraagt minder dan 250 euro.
De verbouwlening kan, in de gevallen vermeld in artikel 7.9.2/0/8, 1°, 3°, 4°, 6° en 8°, niet worden toegekend als er al een verbouwlening loopt voor hetzelfde onroerend goed, of voor een gedeelte ervan.
Met behoud van de toepassing van het eerste tot en met het vijfde lid kan voor de werkzaamheden, vermeld in artikel 5.189 van het Besluit Vlaamse Codex Wonen van 2021, alleen een verbouwlening worden toegekend als de volgende voorwaarden zijn vervuld:
```

### flemish-energy-decree-2010 p-f207a6a863ab948fe1dcd86f (cited by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
1° de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 1°, b), tot en met g), van het Besluit Vlaamse Codex Wonen van 2021, worden samen uitgevoerd met het werk, vermeld in artikel 5.189, §2, eerste lid, 1°, a), van het Besluit Vlaamse Codex Wonen van 2021, of de aanvrager kan aantonen dat de premiewoning al voldoet aan het niveau van isolatie, vermeld in artikel 6.4.1/1, eerste lid, 1°, van dit besluit;
2° de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 2°, e) en f), van het Besluit Vlaamse Codex Wonen van 2021, worden samen uitgevoerd met de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 2°, a), b), of c), van het Besluit Vlaamse Codex Wonen van 2021, of de aanvrager kan aantonen dat de buitenmuur waarop de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 2°, e), tot en met g), van het Besluit Vlaamse Codex Wonen van 2021, betrekking hebben, voldoet aan het niveau van isolatie, vermeld in artikel 6.4.1/1, eerste lid, 2°, 3° of 4°, van dit besluit;
3° de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 3°, c), van het Besluit Vlaamse Codex Wonen van 2021, worden samen uitgevoerd met de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 3°, a), of d) van het Besluit Vlaamse Codex Wonen van 2021, of de aanvrager kan aantonen dat de lage ramen waarvoor de nieuwe borstwering of balustrade wordt geplaatst, voldoen aan het niveau van beglazing, vermeld in artikel 6.4.1/1, eerste lid, 6°, van dit besluit;
4° de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 4°, d), van het Besluit Vlaamse Codex Wonen van 2021, worden samen uitgevoerd met de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 4°, a), van het Besluit Vlaamse Codex Wonen van 2021, of de aanvrager kan aantonen dat de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 4°, a), van het Besluit Vlaamse Codex Wonen van 2021, al zijn uitgevoerd volgens het niveau van isolatie, vermeld in artikel 6.4.1/1, eerste lid, 5°, van het dit besluit.
```

### flemish-energy-decree-2010-codex-2027-01-07 p-0701346fbc2d0336d4f08d08 (context by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
Artikel 7.9.2/0/11. ( 01/01/2027 - ... )
Voor nieuwe aanvragen van de verbouwlening door de particulieren, niet-commerciële instellingen en coöperatieve vennootschappen, vermeld in artikel 7.9.2/0/8, eerste lid, 1° tot en met 7° geldt de wettelijke rentevoet, verminderd met drie procent, vanaf de tweede werkdag na de bekendmaking van de wettelijke rentevoet in het Belgisch Staatsblad door de bevoegde federale instantie.
In afwijking van het eerste lid wordt voor de particulieren, vermeld in artikel 7.9.2/0/8, eerste lid, 1° en 2°, van dit besluit, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 3°, van het besluit Vlaamse Codex Wonen van 2021, de rentevoet van de verbouwlening, vermeld in het eerste lid, bijkomend verminderd met één procent.
In afwijking van het eerste lid wordt voor de particulieren, vermeld in artikel 7.9.2/0/8, eerste lid, 1° en 2°, van dit besluit, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 4°, van het Besluit Vlaamse Codex Wonen van 2021, en de particulieren, niet commerciële instellingen en coöperatieve vennootschappen, vermeld in artikel 7.9.2/0/8, eerste lid, 3°, 4° en 5°, van dit besluit, de rentevoet van de verbouwlening, vermeld in het eerste lid, bijkomend verminderd met twee procent.
Voor nieuwe aanvragen van de verbouwlening door de vereniging van mede-eigenaars, vermeld in artikel 7.9.2/0/8, eerste lid, 8°, geldt de wettelijke rentevoet, verminderd met twee procent, vanaf de tweede werkdag na de bekendmaking van de wettelijk rentevoet in het Belgisch staatsblad door de bevoegde federale instantie.
De rentevoet van de verbouwlening, vermeld in het eerste tot en met het vierde lid, is nooit negatief. Als de rentevoet van de verbouwlening die wordt berekend conform het eerste tot en met het vierde lid, negatief is, bedraagt de rentevoet nul procent.
Het VEKA brengt PMV/z-Leningen op de hoogte van de toepasselijke rentevoeten.
```

### flemish-energy-decree-2010-codex-2027-01-07 p-77222a28c81c9cf7420abd61 (cited by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
Artikel 7.9.2/0/12. ( 01/01/2027 - ... )
De verbouwlening heeft een looptijd van ten hoogste driehonderd maanden en wordt verstrekt voor:
1° de investeringen in de categorieën van werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 1° tot en met 6°, van het Besluit Vlaamse Codex Wonen van 2021;
2° de investeringen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 5°, en artikel 6.4.1/5/1, eerste lid, 2° en 3°, van dit besluit, inclusief de voorbereidende werken en de bijbehorende afgifte-elementen;
3° de investering in een nieuwe op een dak geplaatste fotovoltaïsche installatie, als die voldoet aan de voorwaarden, vermeld in het tweede lid, inclusief de voorbereidende werken;
4° de investering in de aansluiting van de woning of het gebouw op een warmtenet, inclusief de voorbereidende werken;
5° de investering in de plaatsing door een aannemer van bijkomende isolatie om te komen tot de minimale warmteweerstand Rd, vermeld in artikel 6.4.1/1, §1, eerste lid, 1°, 3°, 4° en 5°, van dit besluit;
Aan de vereniging van mede-eigenaars, vermeld in artikel 7.9.2/0/8, eerste lid, 8°, wordt de verbouwlening ook verstrekt voor de werken die samenhangen met de werken, vermeld in het eerste lid. De minister bepaalt de werken die in aanmerking komen.
De investering, vermeld in het eerste lid, 3°, voldoet aan de volgende voorwaarden:
1° de omvormer heeft een maximaal AC-vermogen van 10 kVA;
2° als de fotovoltaïsche installatie geplaatst wordt op het dak van een gebouw dat wordt verwarmd, is het dak van dat gebouw geïsoleerd, zodat de totale isolatie van het dak en de zoldervloer een warmteweerstand Rd heeft van ten minste 4,5 m2K/W;
3° de persoon die de kwaliteitsvolle uitvoering van de installatie valideert, beschikt over een certificaat van bekwaamheid als vermeld in artikel 8.5.1, §1, 1°;
4° per gebouw kan maar één verbouwlening voor een fotovoltaïsche installatie worden toegekend, op voorwaarde dat achter het aansluitingspunt in kwestie nog geen andere fotovoltaïsche installatie in dienst is gesteld, met uitzondering van het geval van een eigendomsoverdracht waarbij voorafgaand aan de eigendomsoverdracht de installatie is verwijderd. De fotovoltaïsche installatie wordt gedurende een periode van minstens vijftien jaar na de indienstname niet verplaatst naar een ander perceel.
In afwijking van het derde lid, 1°, kan de verbouwlening ook worden verstrekt aan de vereniging van mede-eigenaars, vermeld in artikel 7.9.2/0/8, 8°, voor een door een aannemer op het dak van het gebouw waarvoor de vereniging van mede-eigenaars verantwoordelijk is, nieuw te plaatsen fotovoltaïsche installatie met een maximaal AC-vermogen van de omvormer van meer dan 10 kVA, tenzij er voor de plaatsing van die fotovoltaïsche installatie reeds steun in de vorm van een investeringssubsidie werd toegekend conform het bepaalde in titel VII, hoofdstuk XI van dit besluit.
De woning of het gebouw, vermeld in artikel 7.9.2/0/8, ligt in het Vlaamse Gewest en voldoet voor de investeringen, vermeld in het eerste lid, 1° en 5°, aan een van de volgende voorwaarden:
1° de woning of het gebouw is voor 1 januari 2006 aangesloten op het elektriciteitsdistributienetwerk;
2° de eerste ingebruikneming ervan dateert volgens de meest recente gegevens van de Federale Overheidsdienst Financiën van vóór 1 januari 2006.
De woning of het gebouw, vermeld in artikel 7.9.2/0/8 van dit besluit, ligt in het Vlaamse Gewest en voldoet voor de investeringen, vermeld in het eerste lid, 2° tot en met 4°, aan een van de volgende voorwaarden:
1° de woning of het gebouw is vóór 1 januari 2014 aangesloten op het elektriciteitsdistributienet;
2° de omgevingsvergunning voor stedenbouwkundige handelingen is meer dan vijf jaar geleden verleend, de woning of het gebouw voldoet aan de op haar van toepassing zijnde EPB-eisen of de administratieve geldboete voor het niet-voldoen aan de EPB-eisen zoals vermeld in artikel 13.4.6 van het Energiedecreet van 8 mei 2009 bedraagt minder dan 250 euro.
```

### flemish-energy-decree-2010-codex-2027-01-07 p-99c7033e1d61918d21fdaeac (context by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
De verbouwlening kan, in de gevallen vermeld in artikel 7.9.2/0/8, 1°, 3°, 4° en 6°, niet worden toegekend als er al een verbouwlening loopt voor hetzelfde onroerend goed, of voor een gedeelte ervan.
Aan de vereniging van mede-eigenaars, vermeld in artikel 7.9.2/0/8, eerste lid, 8°, worden maximaal drie verbouwleningen toegekend, die tegelijkertijd kunnen lopen. Het totaalbedrag van alle toegekende verbouwleningen aan een vereniging van mede-eigenaars kan nooit hoger zijn dan 60.000 euro, vermeerderd met 40.000 euro per wooneenheid in het gebouw waarvoor de vereniging van mede-eigenaars verantwoordelijk is.
Met behoud van de toepassing van het eerste tot en met het vijfde lid kan voor de werkzaamheden, vermeld in artikel 5.189 van het Besluit Vlaamse Codex Wonen van 2021, alleen een verbouwlening worden toegekend als de volgende voorwaarden zijn vervuld:
1° de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 1°, b), tot en met g), van het Besluit Vlaamse Codex Wonen van 2021, worden samen uitgevoerd met het werk, vermeld in artikel 5.189, §2, eerste lid, 1°, a), van het Besluit Vlaamse Codex Wonen van 2021, of de aanvrager kan aantonen dat de premiewoning al voldoet aan het niveau van isolatie, vermeld in artikel 6.4.1/1, eerste lid, 1°, van dit besluit;
2° de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 2°, e) en f), van het Besluit Vlaamse Codex Wonen van 2021, worden samen uitgevoerd met de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 2°, a), b), of c), van het Besluit Vlaamse Codex Wonen van 2021, of de aanvrager kan aantonen dat de buitenmuur waarop de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 2°, e), tot en met g), van het Besluit Vlaamse Codex Wonen van 2021, betrekking hebben, voldoet aan het niveau van isolatie, vermeld in artikel 6.4.1/1, eerste lid, 2°, 3° of 4°, van dit besluit;
3° de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 3°, c), van het Besluit Vlaamse Codex Wonen van 2021, worden samen uitgevoerd met de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 3°, a), of d) van het Besluit Vlaamse Codex Wonen van 2021, of de aanvrager kan aantonen dat de lage ramen waarvoor de nieuwe borstwering of balustrade wordt geplaatst, voldoen aan het niveau van beglazing, vermeld in artikel 6.4.1/1, eerste lid, 6°, van dit besluit;
4° de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 4°, d), van het Besluit Vlaamse Codex Wonen van 2021, worden samen uitgevoerd met de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 4°, a), van het Besluit Vlaamse Codex Wonen van 2021, of de aanvrager kan aantonen dat de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 4°, a), van het Besluit Vlaamse Codex Wonen van 2021, al zijn uitgevoerd volgens het niveau van isolatie, vermeld in artikel 6.4.1/1, eerste lid, 5°, van het dit besluit.
```

### flemish-housing-code-government-decree-2021 p-9bce90d1d83e76fdcab6ad29 (cited by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
§3. De werkzaamheden, vermeld in paragraaf 2, eerste lid, 1°, b) tot en met g), komen alleen in aanmerking voor een tegemoetkoming conform dit hoofdstuk als:
1° ze samen worden uitgevoerd met de dakisolatie, vermeld in paragraaf 2, eerste lid 1°, a) en voor zover de werkzaamheden, vermeld in paragraaf 2, eerste lid, 1°, worden uitgevoerd aan hetzelfde constructieonderdeel van de premiewoning zodat dit constructieonderdeel voldoet aan het niveau van isolatie zoals vermeld in artikel 6.4.1/1, §1, eerste lid, 1° van het Energiebesluit van 19 november 2010;
2° ze samen worden uitgevoerd met de zoldervloerisolatie, vermeld in paragraaf 2, eerste lid, 1°, a), en voor zover de werkzaamheden, vermeld in paragraaf 2, eerste lid, 1°, b) tot en g), betrekking hebben op het constructieonderdeel dat de geïsoleerde zoldervloer die voldoet aan het niveau van isolatie zoals vermeld in artikel 6.4.1/1, §1, eerste lid, 1° van het Energiebesluit van 19 november 2010, omhult.
De werkzaamheden, vermeld in paragraaf 2, eerste lid, 2°, e) en f), komen alleen in aanmerking voor een tegemoetkoming conform dit hoofdstuk als ze samen worden uitgevoerd met de werkzaamheden, vermeld in paragraaf 2, eerste lid, 2°, a), b), of c).
De werkzaamheden, vermeld in paragraaf 2, eerste lid, 3°, c), komen alleen in aanmerking voor een tegemoetkoming volgens dit hoofdstuk als ze samen worden uitgevoerd met de werkzaamheden, vermeld in paragraaf 1, eerste lid, 3°, a) of d).
De werkzaamheden, vermeld in paragraaf 2, eerste lid, 4°, d), komen alleen in aanmerking voor een tegemoetkoming conform dit hoofdstuk als ze samen worden uitgevoerd met de werkzaamheden, vermeld in paragraaf 2, eerste lid, 4°, a).
```

### flemish-energy-decree-2010 p-a0e872d6c02bd59a51b7e71d (context by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
De verbouwlening bedraagt maximaal:
1° één keer het factuurbedrag voor de investeringen, vermeld in artikel 5.189, § 2, eerste lid, 1° tot en met 6°, van het Besluit Vlaamse Codex Wonen van 2021, inclusief de toepasselijke btw;
2° één keer het factuurbedrag voor de investeringen, vermeld in artikel 7.9.2/0/12, eerste lid, 2° tot en met 5°, van dit besluit, inclusief de toepasselijke btw;
3° ...;
4° ...
Met behoud van de toepassing van het eerste lid mag het maximale bedrag dat bij een energiehuis kan worden geleend, gecumuleerd niet hoger zijn dan 60.000 euro per woning en niet lager dan 4000 euro per woning.
Het deel van de verbouwlening dat aangewend wordt door de individuele lener, vermeld in artikel 7.9.2/0/8, 2° en 5°, voor de financiering van werken aan de gemene delen in een gebouw waarvoor er een vereniging van mede-eigenaars opgericht is, mag in elk geval niet meer bedragen dan het bedrag dat is vermeld in de offertes, verminderd met de inzet uit het reservefonds van de vereniging van mede-eigenaars voor de voormelde werken, vermenigvuldigd naar rato van het aandeel in duizendsten in mede-eigendom. Als er geen vereniging van mede-eigenaars is, bedraagt het deel van de verbouwlening dat aangewend wordt door de individuele lener, vermeld in artikel 7.9.2/0/8, 2° en 5°, voor de financiering van werken aan de gemene delen in elk geval niet meer dan het bedrag dat is vermeld in de offertes vermenigvuldigd naar rato van het aandeel in duizendsten in mede-eigendom.
In de gevallen vermeld in artikel 7.9.2/0/8, 1° tot en met 5°, en met behoud van de toepassing van het derde lid kan de toegekende verbouwlening aangewend worden voor de financiering van werken aan de woning en voor de financiering van werken aan de gemene delen. In elk geval mag de verbouwlening gecumuleerd niet meer bedragen dan het bedrag, vermeld in het tweede lid.
In afwijking van het tweede lid is het bedrag van de lening aan een vereniging van mede-eigenaars niet hoger dan 60.000 euro vermeerderd met 25.000 euro per wooneenheid in het gebouw waarvoor de vereniging van mede-eigenaars verantwoordelijk is, en is het niet lager dan 5.000 euro. De voormelde regel is van toepassing per gebouw waarvoor de vereniging van mede-eigenaars verantwoordelijk is.
In afwijking van het eerste lid en met behoud van de toepassing van het tweede tot en met het vijfde lid, kan aan een particulier, een niet-commerciële instelling of een coöperatieve vennootschap waaraan een energielening als vermeld in artikel 7.9.2, is toegekend, een verbouwlening worden toegestaan voor hetzelfde onroerend goed, of een gedeelte ervan, op voorwaarde dat het maximale leningsbedrag wordt verminderd met het bedrag van de eerder toegekende energielening.
```

### flemish-housing-code-government-decree-2021 p-935d6ecb506116c88a83fd09 (context by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
§4. De werkzaamheden moeten worden uitgevoerd conform de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009 en het Energiedecreet van 8 mei 2009. Het agentschap kan een onderzoek ter plaatse instellen om na te gaan of de werken voldoen aan de voorwaarden en effectief zijn uitgevoerd.
```

### mvp-contractor-information-sheet p-e4c3a4f87020307858e646a3 (context by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
INFORMATIEBLAD AANNEMERS Mijn VerbouwPremie (MVP)
offertes, facturen en attesten Mijn VerbouwLening (MVL)
WAARVOOR DIENT DIT INFORMATIEBLAD?
Doel
Wanneer een klant van u een aanvraag indient voor Mijn VerbouwLening (MVL)/Mijn VerbouwPremie (MVP), moet hij
stavingsstukken voorleggen om zijn aanvraag te ondersteunen. Dit informatieblad maakt u wegwijs in de
stavingsstukken die u als aannemer moet bezorgen, zoals de offertes, facturen en technische attesten.
Goede praktijken
• In elke categorie van werken gelden een aantal voorwaarden om aanspraak te kunnen maken op MVL/MVP. Denk
maar aan de Rd-waarde van dakisolatie, de Ug-waarde van beglazing, de energie-efficiëntie van een warmtepomp,
enz. Informeer uw klanten goed over deze voorwaarden.
• Voeg zoveel mogelijk details aan uw offertes en facturen toe. Hoe meer details, hoe sneller de aanvraag van uw
klant behandeld kan worden.
• Als u meerdere categorieën van werken (zoals bepaald bij MVL en MVP) in eenzelfde offerte of factuur opneemt, is
het belangrijk dat u de kosten duidelijk opsplitst.
Meer informatie
Op deze webpagina’s vindt u steeds de recentste informatie:
• Mijn VerbouwLening: https://www.vlaanderen.be/lenen-voor-een-woning/mijn-verbouwlening
• Mijn VerbouwPremie: https://www.vlaanderen.be/premies-voor-renovatie/mijn-verbouwpremie
• Vind het energiehuis van uw werf: https://mijnenergiehuis.be/#energyhous-map-section
```

### mvp-contractor-information-sheet p-e9aeaad294d0285faeac63b4 (cited by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
OFFERTES
Waarvoor dienen de offertes?
Offertes zijn nodig om
• een Mijn VerbouwLening aan te vragen
• een aanvraag Mijn VerbouwPremie te ondersteunen als de facturen niet voldoende gedetailleerd zijn.
Welke informatie moet verplicht op de offerte staan?
• uw adres- en bedrijfsgegevens en btw-nummer
• offertenummer en -datum
• werfadres en (contact)gegevens van uw klant(en)
• prijzen excl. en incl. btw
• de technische en energetische eigenschappen van de te gebruiken materialen (bv. isolatie) en/of van het te plaatsen
toestel.1
• de oppervlakte(n) van de te renoveren constructies (bij dak, buitenmuur, vloer, ramen en deuren)
Aandachtspunten
• Vermeld zoveel mogelijk details op de offerte.
• Betreft de offerte meerdere categorieën van werken, splits de kosten dan op per categorie van werken.
• Splits (in de mate van het mogelijke) voor elke categorie van werken de informatie, inclusief de kostprijs, op volgens
de deelwerken die uitgevoerd zullen worden.2 Splits de kostprijs voor isolatie/beglazing/(asbestverwijdering) en
andere renovatiewerken op.
• Mogelijke kosten die ook in aanmerking komen en apart te vermelden zijn:
```

### mvp-contractor-information-sheet p-da2df13f6fb33d3ddcd407e3 (cited by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
o werfinrichting -gebruik van containers, stellingen en hoogtewerkers
o door de aannemer (aan 6% btw) te huren materiaal om de werken uit te voeren
o parkeerverbod
1
Meer details hierover vindt u in het overzicht in Bijlage (‘technische info sterk aangeraden om te vermelden op de offerte/factuur’
van elke categorie van werken) op blz. 5 van dit instructieblad.
2
Een niet-exhaustief overzicht van de deelwerken per categorie van werken vindt u in bijlage van dit instructieblad.
instructies voor aannemers SNELSTARTKAART 1/9
OFFERTES, FACTUREN EN ATTESTEN gepubliceerd op 1-jun-26
INFORMATIEBLAD AANNEMERS Mijn VerbouwPremie (MVP)
offertes, facturen en attesten Mijn VerbouwLening (MVL)
FACTUREN
Waarvoor dienen de facturen?
Facturen zijn nodig om:
• een (stuk van) Mijn VerbouwLening uitbetaald te krijgen
• Mijn VerbouwPremie aan te vragen (max. 2 jaar oud, min. €1.000 excl. btw).
Welke informatie moet de factuur verplicht vermelden?
• uw adres- en bedrijfsgegevens en btw-nummer
• factuurnummer en -datum
```

### mvp-contractor-information-sheet p-9cfea8d849d31da31e8a450b (cited by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
• werfadres en (contact)gegevens van uw klant(en)
• prijzen excl. en incl. btw
• de technische en energetische eigenschappen van de toegepaste materialen (bv. isolatie/hoogrendementsglas) en/of
van de geplaatste installatie (bv. warmtepomp(boiler)), zoals specifiek vermeld bij elke categorie van werken.1
• de oppervlakte(n) van de gerenoveerde constructies (bij dak, buitenmuur, vloer, ramen en deuren)
Aandachtspunten
• Vermeld zoveel mogelijk details op de factuur. Is dat niet mogelijk, verwijs op de factuur dan naar de gedetailleerde
offerte en vermeld offertenummer en -datum.
• Splits (in de mate van het mogelijke) voor elke categorie van werken de informatie op volgens de deelwerken die
uitgevoerd werden.2 Splits de kostprijs voor isolatie/beglazing/(asbestverwijdering) en andere renovatiewerken in
één categorie van werken (vb. dak) op.
• Mogelijke kosten die ook in aanmerking komen en apart te vermelden zijn:
o werfinrichting -gebruik van containers, stellingen en hoogtewerkers
o door de aannemer (aan 6% btw) gehuurd materiaal om de werken uit te voeren
o parkeerverbod
• Vul de vereiste attesten correct in. De MVP-aanvraag moet altijd vergezeld worden van een (of meerdere) correct
ingevulde aannemersattesten (zie ‘Attesten’).
ATTESTEN EN ANDERE BEWIJSSTUKKEN
Naast facturen (en eventueel offertes), moet uw klant ook attesten en (soms) andere technische bewijsstukken aan zijn
aanvraag MVP toevoegen.
```

### mvp-contractor-information-sheet p-6d43f853bcb9d9c7fe0c44c9 (cited by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
Voor de meeste categorieën van werken moet u na de werken een aannemersattest invullen en aan uw klant afgeven.
Soms zijn ook andere bewijsstukken (bv. labels, rapporten) nodig, die de verantwoordelijkheid zijn van uw klant, maar
waarbij u uw klant kunt ondersteunen. Daarom werden ook die bewijsstukken toegevoegd aan het onderstaande
overzicht. Daar waar de bewijslast bij uw klant ligt, werd dit zo gespecifieerd.
Dak- of zoldervloerisolatie
• aannemersattest i.v.m. plaatsing nieuwe dak- of zoldervloerisolat ie3:
https://assets.vlaanderen.be/image/upload/v1770632352/repositories-
prd/Attest__dak_2026_Invulbaar_ccjcfy.pdf
aannemersattest i.v.m. asbestverwijdering bij gelijktijdige plaatsing van nieuwe
isolatie3 4: https://assets.vlaanderen.be/image/upload/v1772529724/repositories-
prd/Attest_asbestverwijdering_2025_p7hc6m.pdf
3
Enkel vereist bij een aanvraag MVP, niet bij een aanvraag MVL.
4
Als u of een werknemer van u asbest verwijdert, bent u onderhavig aan de veiligheidsplichten inzake asbest. Zie
https://www.asbestfonds.be/nl/topics/voor-professionals voor meer informatie. U bent onder andere verplicht om de werken tijdig
te melden bij de bevoegde instanties. Zie https://www.asbestfonds.be/nl/topics/voor-professionals/regionale-regels-rond-asbest.
instructies voor aannemers SNELSTARTKAART 2/9
OFFERTES, FACTUREN EN ATTESTEN gepubliceerd op 1-jun-26
INFORMATIEBLAD AANNEMERS Mijn VerbouwPremie (MVP)
```

### mvp-contractor-information-sheet p-80f5a5893488f50f5bd450a2 (context by lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c)

```text
• U mag het aannemersattest digitaal of op papier invullen. Gebruik hoofdletters als u het formulier niet digitaal
invult. Als u een komma ziet staan in de invulvelden, vult u tot twee cijfers na de komma in.
• U bent als aannemer verplicht het aannemersattest te ondertekenen of af te stempelen, anders is het niet geldig.
• Het invullen van deze attesten en het opstellen van correcte en voldoende gedetailleerde offertes en facturen
behoort tot de normale, professionele dienstverlening van aannemers naar hun klanten toe. Het getuigt van een
goede praktijk dat deze activiteiten in de kosten inbegrepen zijn.
U vindt de aannemersattesten ook terug op de website van Mijn VerbouwPremie:
https://www.vlaanderen.be/premies-voor-renovatie/mijn-verbouwpremie/attesten-voor-de-aannemer.
instructies voor aannemers SNELSTARTKAART 4/9
OFFERTES, FACTUREN EN ATTESTEN gepubliceerd op 1-jun-26
INFORMATIEBLAD AANNEMERS Mijn VerbouwPremie (MVP)
offertes, facturen en attesten Mijn VerbouwLening (MVL)
BIJLAGE
Hierna vindt u voor elke categorie van werken een (niet exhaustief) overzicht van de deelwerken die wel en niet in
aanmerking komen voor MVL/MVP. Voor elke categorie van werken vermeldt u best de technische details (energetische
waarden, labels…) op de offertes en facturen. Welke details dat precies zijn, staat ook vermeld in de onderstaande tabel.
Dak
KOMT IN AANMERKING
enkel werken aan het dak van (in)direct verwarmde ruimtes
isolatiewerken:
```

### mvp-contractor-information-sheet p-2357d544a5344ba4f15db658 (cited by lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
- plaatsing van nieuwe dak- of zolderisolatie voor (in)direct verwarmde ruimtes met Rd ≥ 4,5 m²K/W, eventueel
samen met verwijdering van asbesthoudende materialen in de dakbedekking of het onderdak 4
Bij asbestverwijdering4 moet de aannemer die het asbest verwijdert, de werken verplicht melden bij de
bevoegde diensten en het aangiftenummer van werken 30bis bij de Rijksdienst Sociale Zekerheid waarin de
asbestverwijderingswerken correct zijn gemeld toevoegen.
renovatiewerken, op voorwaarde dat er voldoende nieuwe isolatie geplaatst is:
- verwijdering van asbesthoudende materialen in de dakbedekking of in het onderdak4
- een overzetdak, op voorwaarde dat de oorspronkelijke dakbedekking geen asbest bevat
- afbraak en plaatsing van dakstructuren en vervanging door draagkrachtige elementen (bv. kepers), incl. de
draagvloeren voor hellende/platte daken, de houten dakconstructie, de dakplaten en de hellingslagen
- plaatsing van onderdak bij hellende daken met het oog op wind- en waterdichtheid
- plaatsing van waterdichte bedekking, bv. dakpannen, leien, roofing, riet
- preventieve en curatieve behandeling van houten dakstructuren tegen zwammen en insecten (bv. drenken,
injecteren met schimmel- en insectendodende producten)
- plaatsing van dakdoorbrekingen zoals dakramen en lichtkoepels met Ug ≤ 1,0 W/m²K3 en lichtkokers
- vervanging en plaatsing van dakgoten en afvoerpijpen. Ook de bekleding van bestaande dakgoten indien
samen met nieuwe waterdichte dakbedekking
- hellingschape of hellingsbeton bij de plaatsing van plat dak
- schouwwerken die gecombineerd zijn met werken aan draagstructuur/dakbedekking
KOMT NIET IN AANMERKING
```

### mvp-contractor-information-sheet p-3152aadb08aa2a25ed353ea0 (cited by lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
- dakrenovatie zonder plaatsing voldoende nieuwe isolatie
- een (bijkomende) isolatielaag met een Rd-waarde van minder dan 4,5 m²K/W5
- afwerking binnenkant van dak (bv. gipsplaten)
- natte of droge kalkbepleistering (gyproc) op muren en plafonds
- afdak boven een niet-gesloten ruimte, bijvoorbeeld boven een terras
- vervangen van een deel van de dakbedekking door zonnepanelen
- reinigen van de dakbedekking en het voorzien van een waterdichte verflaag/coating
- wegnemen en terugplaatsen van zonnepanelen
- overzetdak over asbesthoudende dakbedekking
- isolatie zoldervloer na isolatie hellend dak van dezelfde ruimte (en omgekeerd)
TECHNISCHE INFO STERK AANGERADEN OM TE VERMELDEN OP DE OFFERTE/FACTUUR
- nieuw geplaatst isolatiemateriaal: oppervlakte, merk en type, lambdawaarde, Rd-waarde
- glas van dakramen en lichtkoepels: oppervlakte en Ug-waarde
Buitenmuur
KOMT IN AANMERKING
enkel werken aan buitenmuren van (in)direct verwarmde ruimtes
isolatiewerken:
- navulling bestaande spouwmuur (spouwmuurisolatie) volgens STS 71-1
- plaatsing isolatie langs binnenkant van buitenmuur, met Rd ≥ 2 m²K/W, door gecertificeerd aannemer of
aannemer begeleid door architect
```

### mvp-contractor-information-sheet p-8c948d8513502838dffde146 (cited by lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
- plaatsing isolatie langs buitenkant van buitenmuur met Rd 3 ≥ m²K/W
renovatiewerken, op voorwaarde dat er voldoende nieuwe isolatie geplaatst wordt/werd:
- verwijdering van asbesthoudende gevelbekleding4
- afbraak en plaatsing van borstweringen en balustrades bij balkons
- herstelling van betonrot bij balkons
- voegen van een nieuw aangebrachte gevelsteen
- dorpels, gevelplinten en venstertabletten
- afbraak en opbouw van buitenmuren, incl. dragende en steunende elementen
instructies voor aannemers SNELSTARTKAART 5/9
OFFERTES, FACTUREN EN ATTESTEN gepubliceerd op 1-jun-26
INFORMATIEBLAD AANNEMERS Mijn VerbouwPremie (MVP)
offertes, facturen en attesten Mijn VerbouwLening (MVL)
- naakte gemeenschappelijke muren (wachtmuren) waartegen niet gebouwd is/wordt
- bouwuitbreidingen, inclusief het afbreken en verplaatsen van een buitenmuur om de woning te vergroten
- plaatsing gevelsteen, gevelbekleding (bv. leien, pannen, plaatmateriaal, volkern, schroten…) en
gevelbepleistering (bv. siliconenhars, kurk…), indien isolatie langs buitenkant van de buitenmuur
- verwijderen oude spouwmuurisolatie bij het aanbrengen van nieuwe spouwmuurisolatie
- verbreden dakranden
KOMT NIET IN AANMERKING
- een (bijkomende) isolatielaag met een Rd-waarde van minder dan 2 m²K/W (isolatie langs de binnenkant van
```

### mvp-contractor-information-sheet p-617bd647639864e56b3e205a (context by lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c)

```text
offertes, facturen en attesten Mijn VerbouwLening (MVL)
Buitenmuurisolatie
• aannemersattest i.v.m. plaatsing nieuwe buitenmuurisolatie3:
https://assets.vlaanderen.be/image/upload/v1772527625/repositories-
prd/Attest_buitenmuurisolatie_juli_2025_klgntd.pdf
Kelder- of vloerisolatie
• aannemersattest i.v.m. plaatsing nieuwe isolatie3:
https://assets.vlaanderen.be/image/upload/v1770632419/repositories-
prd/Attest__vloerisolatie_2026_Invulbaar_phjjdu.pdf
Ramen en deuren
• aannemersattest i.v.m. plaatsing nieuwe ramen en deuren 3:
https://assets.vlaanderen.be/image/upload/v1770629293/repositories-prd/Attest__ramen-
deuren_2026_Invulbaar_hq50rk.pdf
• in geval van niet-vergunningsplichtige werken en er worden/werden ramen vervangen in droge ruimtes:
o Voor de premieaanvraag: factuur (en eventueel offerte) die bewijst dat u nieuwe ramen met ventilatieroosters
plaatste. Voor de lening: teken van intentie dat men aan de ventilatie-eisen zal voldoen, bv. door de raamroosters
op te nemen in de offerte van de ramen.
o of, als u geen nieuwe ramen met ventilatieroosters zal plaatsen/plaatste, kunt u uw klant erop wijzen dat hij een
bewijs van ventilatiesysteem zal moeten bezorgen (via factuur, meetrapport of nr. EPB-aangifte en foto
voorblad EPB) of een EPC waaruit voldoende ventilatie blijkt. Voor de lening: teken van intentie dat men aan de
```

### flemish-housing-code-government-decree-2021 p-70e6b034a182ec8b5277bc78 (context by lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
§1. De werkzaamheden moeten erop gericht zijn de premiewoning minstens te doen beantwoorden aan de normen die vastgesteld zijn met toepassing van artikel 3.1 van de Vlaamse Codex Wonen van 2021 en door of krachtens artikel 6.4.1/1 van het Energiebesluit van 19 november 2010.
```

### flemish-energy-climate-various-provisions-2025-12-12 p-5b8a2485a6d51d8c7ff8fb74 (context by lk-3989c52d-23c4-4ca1-8f24-144058b80566, lk-adc709ec-f8de-4d08-825a-a480efe9a538)

```text
Artikel 76. ( 01/01/2026 - ... )
In artikel 9.3.4 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 8 juli 2022 en gewijzigd bij de besluiten van de Vlaamse Regering van 16 juni 2023 en 3 mei 2024, wordt het woord “vijf” telkens vervangen door het woord “zes”.
```

### flemish-energy-climate-various-provisions-2025-12-12 p-7884f8d4b744c3eb03756b57 (cited by lk-3989c52d-23c4-4ca1-8f24-144058b80566, lk-adc709ec-f8de-4d08-825a-a480efe9a538)

```text
Artikel 77. ( 01/01/2026 - ... )
In artikel 9.3.5 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 8 juli 2022 en gewijzigd bij de besluiten van de Vlaamse Regering van 2 december 2022 en 16 juni 2023, wordt het woord “vijf” vervangen door het woord “zes”.
```

### flemish-energy-climate-various-provisions-2025-12-12 p-aa5513ed399734a7878dad1e (context by lk-3989c52d-23c4-4ca1-8f24-144058b80566, lk-adc709ec-f8de-4d08-825a-a480efe9a538)

```text
Artikel 78. ( 01/01/2026 - ... )
In artikel 9.3.7 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 8 juli 2022, wordt het woord “vijf” telkens vervangen door het woord “zes”.
```

### flemish-energy-climate-various-provisions-2025-12-12 p-d6c9fb9c84451909f2ffbd1f (context by lk-3989c52d-23c4-4ca1-8f24-144058b80566, lk-adc709ec-f8de-4d08-825a-a480efe9a538)

```text
Artikel 6.4.1/5/2, §3, van het Energiebesluit van 19 november 2010, zoals van kracht op 31 december 2025, blijft van toepassing op premies die voor 1 januari 2026 worden geactiveerd in overeenstemming met artikel 6.4.1/5/2, §3, vijfde lid, van het Energiebesluit van 19 november 2010.
```

### flemish-energy-climate-various-provisions-2025-12-12 p-b151dc99fd85a1b9b88c7b0a (cited by lk-3989c52d-23c4-4ca1-8f24-144058b80566, lk-adc709ec-f8de-4d08-825a-a480efe9a538)

```text
Artikel 3, artikel 4, artikel 7, artikel 8, artikel 39, artikel 40, artikel 42, artikel 57, artikel 58, artikel 59, artikel 60, artikel 74, artikel 75, artikel 76, artikel 77, artikel 78 en artikel 84 tot en met 91 treden in werking op 1 januari 2026.
```

### flemish-energy-climate-various-provisions-2025-12-12 p-0ef0c185302b71c5bf0b43fa (context by lk-3989c52d-23c4-4ca1-8f24-144058b80566, lk-adc709ec-f8de-4d08-825a-a480efe9a538)

```text
Artikel 14, 3°, 4° en 6°, treedt in werking op 1 april 2026.
```

### flemish-energy-decree-2010 p-bdb3ba48f2d6c801703815bc (context by lk-523a2ad6-1731-41e2-948e-f9fa9f3266a9)

```text
In afwijking van artikel 9.3.1 zijn niet-residentiële gebouwen die binnen zes jaar na de verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom of na de vestiging of overdracht van de erfpacht of de vestiging of overdracht van het opstalrecht worden gesloopt vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.1.
In afwijking van artikel 9.3.1 is een niet-residentieel gebouw dat een beschermd monument is, deel uitmaakt van een stads- of dorpsgezicht of voorkomt op de vastgestelde inventaris van bouwkundig erfgoed, vrijgesteld van de verplichtingen vermeld in artikel 9.3.1, §1 en §2.
In afwijking van artikel 9.3.1 is het vestigen of overdragen van een opstalrecht of erfpacht op het dak van een niet-residentieel gebouw vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.1.
In afwijking van artikel 9.3.1 kan de minister voorzien in een vrijstelling van de renovatieverplichting voor niet-residentiële tijdelijke verplaatsbare constructies die niet op permanente wijze met de grond verankerd zijn. De minister kan hierbij een onderscheid maken naargelang het type van verplaatsbare constructie.
De minister kan nadere regels vaststellen over de wijze waarop aangetoond wordt dat het niet-residentiële gebouw onder de uitzonderingen, vermeld in het eerste tot en met vierde lid valt.
```

### flemish-energy-decree-2010-codex-2027-01-07 p-2286f920123cdf9e84c80d17 (context by lk-523a2ad6-1731-41e2-948e-f9fa9f3266a9)

```text
[Afdeling II. Renovatieverplichting voor residentiële gebouwen (ing. BVR 8 juli 2022, art. 58, I: 1 september 2022)] (... - ...)
```

### flemish-energy-decree-2010-codex-2027-01-07 p-97b8ed07513f240381bd16ba (cited by lk-523a2ad6-1731-41e2-948e-f9fa9f3266a9)

```text
Artikel 9.3.4. ( 01/09/2026 - ... )
Residentiële gebouwen en residentiële eenheden voldoen binnen uiterlijk zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht aan de volgende minimale energieprestatieniveaus:
1° de authentieke akte wordt verleden vanaf 1 januari 2023: label D;
2° de authentieke akte wordt verleden vanaf 1 januari 2028:
a) label C in geval van eengezinswoningen en collectieve woongebouwen;
b) label C in geval van een appartement;
3° de authentieke akte wordt verleden vanaf 1 januari 2035:
a) label B in geval van eengezinswoningen en collectieve woongebouwen;
b) label C in geval van een appartement;
4° de authentieke akte wordt verleden vanaf 1 januari 2040:
a) label A in geval van eengezinswoningen en collectieve woongebouwen;
b) label B in geval van een appartement;
5° de authentieke akte wordt verleden vanaf 1 januari 2045:
a) label A in geval van eengezinswoningen en collectieve woongebouwen;
b) label A in geval van een appartement.
In geval een gebouw of gebouweenheid dat valt onder de verplichtingen, vermeld in dit artikel, binnen de zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht samengevoegd wordt met een ander gebouw of andere gebouweenheid, behaalt het nieuw verkregen gebouw of gebouweenheid, met behoud van de toepassing van artikel 9.3.4, artikel 9.3.5 en artikel 9.3.6, de vooropgestelde eisen vermeld in dit artikel of in geval van bestemmingswijziging, vermeld in artikel 9.3.7.
In geval een gebouw of gebouweenheid dat valt onder de verplichtingen, vermeld in dit artikel, binnen de zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht opgesplitst wordt in meerdere gebouwen of gebouweenheden, behalen alle gebouwen of gebouweenheden met behoud van de toepassing van artikel 9.3.4, artikel 9.3.5 en artikel 9.3.6, de vooropgestelde eisen, vermeld in dit artikel, of in geval van bestemmingswijziging, vermeld in artikel 9.3.7.
Residentiële gebouwen en residentiële eenheden beschikken binnen zes jaar vanaf de datum van de authentieke akte over een nieuw energieprestatiecertificaat residentiële gebouwen of een energieprestatiecertificaat bij de bouw dat slaat op het hele gebouw of gebouweenheid.
In afwijking van het tweede lid moet voor een residentieel gebouw of een residentiële eenheid waarvoor op het moment van het verlijden van de authentieke akte reeds een geldig energieprestatiecertificaat beschikbaar is met een label waardoor op dat moment reeds aan de verplichting, vermeld in het eerste lid, is voldaan binnen zes jaar vanaf de datum van de authentieke akte geen energieprestatiecertificaat worden opgemaakt. Die eigenaar, opstalhouder of erfpachter van het residentieel gebouw of de residentiële eenheid in kwestie mag echter de in het energieprestatiecertificaat vermelde installaties of constructies alleen wijzigen of vervangen voor zover die wijzigingen of vervangingen elk op zich minstens dezelfde prestaties leveren die in het energieprestatiecertificaat of haar bijlagen vermeld werden.
```

### flemish-energy-decree-2010-codex-2027-01-07 p-b4fb9bcddce4c29428722c59 (context by lk-523a2ad6-1731-41e2-948e-f9fa9f3266a9)

```text
Artikel 9.3.5. ( 01/09/2026 - ... )
In afwijking van artikel 9.3.4 zijn residentiële gebouwen die binnen zes jaar na de verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom of na de vestiging of overdracht van de erfpacht of het opstalrecht worden gesloopt vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.4.
In afwijking van artikel 9.3.4 is een residentieel gebouw dat een beschermd monument is, stads- of dorpsgezicht of voorkomt op de vastgestelde inventaris van bouwkundig erfgoed, vrijgesteld van de verplichtingen, vermeld in artikel 9.3.4.
In afwijking van artikel 9.3.4 is het vestigen of overdragen van een opstalrecht of erfpacht op het dak van een residentieel gebouw vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.4.
In afwijking van artikel 9.3.4 kan de minister voorzien in een vrijstelling van de renovatieverplichting voor residentiële tijdelijke verplaatsbare constructies die niet op permanente wijze met de grond verankerd zijn. De minister kan hierbij een onderscheid maken naargelang het type van verplaatsbare constructie.
De minister kan de wijze waarop aangetoond wordt dat het residentieel gebouw valt onder de uitzonderingen, vermeld in het eerste tot en met vierde lid, nader regelen.
```

### flemish-residential-renovation-obligation p-2bba655b0097d1c45c42cadb (context by lk-523a2ad6-1731-41e2-948e-f9fa9f3266a9)

```text
Gedaan met laden. U bevindt zich op: Renovatieverplichting voor residentiële gebouwen
Renovatieverplichting voor residentiële gebouwen
Sinds 1 januari 2023 geldt de renovatieverplichting voor residentiële gebouwen, dus voor eengezinswoningen en appartementen.
Alle woningen en appartementen die vanaf 2023 zijn aangekocht met label E of F, moeten verplicht gerenoveerd worden naar label D of beter, binnen een bepaald aantal jaren na aankoop (of andere overdracht).
Aangekondigde wijzigingen van renovatieverplichting
In het Vlaamse regeerakkoord 2024-2029 zijn de onderstaande wijzigingen aangekondigd.
De renovatieplicht wordt beperkt tot op het huidige niveau van label D. Het verdere verstrengingspad (dat gepland was vanaf 2028) wordt afgeschaft.
De termijn voor de uitvoering van de werkzaamheden om aan de renovatieplicht te voldoen en de termijn om de bewijsstukken bij Ingrijpende Energetische Renovaties (IER) aan te leveren, wordt verhoogd naar 6 jaar (in plaats van 5 jaar). Opgelet: de renovatieverplichting is voor zowel de lopende als de nieuwe overdrachten verhoogd van 5 jaar naar 6 jaar. Deze maatregel werd al finaal goedgekeurd op 12/12/2025.
Voor de renovatieplicht bij residentiële gebouwen wordt een genuanceerd handhavingskader uitgewerkt.
Voor wie?
Nieuwe eigenaars van energieverslindende woongebouwen (met een EPC-label E of F) worden verplicht om binnen de 6 jaar na aankoop (of andere overdracht (open definitie) ) of na vestigen van erfpacht of opstalrecht, de woning grondig energetisch te renoveren tot minimaal EPC-label D. Dit moet bewezen worden met een nieuw EPC.
De renovatieplicht geldt:
bij het verlijden van authentieke aktes van een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, zoals een aankoop, schenking, …
bij het vestigen van een opstalrecht of het vestigen van een erfpacht
voor de feitelijke toestand op het moment van het verlijden van de akte of het vestigen van het opstalrecht of erfpacht. Heeft de eenheid op het moment van overdracht een residentiële bestemming, dan geldt de renovatieverplichting voor residentiële gebouwen. Het maakt niet uit wat de latere plannen zijn met de woning of appartement.
per akte. Koopt u nu een woning, dan moet u binnen de 6 jaar een bepaald EPC-label halen. Als u deze woning verkoopt binnen deze termijn, moet de nieuwe koper binnen de resterende termijn voldoen aan de eisen waaraan de vorige eigenaar moest voldoen.
voor een wooneenheid, niet voor een volledig appartementsgebouw, en niet voor collectieve onderdelen (bv. gemeenschappelijke dakdelen, installaties die ook andere eenheden koelen of verwarmen).
Voor collectieve woongebouwen. Ook studentenhuizen en kamerwoningen met gemeenschappelijke voorzieningen vallen onder de renovatieverplichting voor residentiële gebouwen. Gemeenschappelijke voorzieningen zijn bijvoorbeeld een gedeelde keuken of badkamer.
De termijn van 6 jaar start op de datum van het verlijden van de authentieke akte of op de datum van het vestigen van het opstalrecht of de erfpacht. Voorbeeld: als de akte verleden werd op 1 februari 2024 dan moet voor 1 februari 2030 aan de verplichting voldaan zijn. (Opgelet: de renovatieverplichting is voor zowel de lopende als de nieuwe overdrachten verhoogd van 5 jaar naar 6 jaar..)
Langetermijnpad na 2024?
```

### flemish-residential-renovation-obligation p-0839ea832fcea1d7cb933ae0 (cited by lk-523a2ad6-1731-41e2-948e-f9fa9f3266a9)

```text
Aangekondigde wijzigingen van de renovatieplicht
In het Vlaamse regeerakkoord 2024-2029 zijn wijzigingen van de renovatieplicht aangekondigd. De renovatieplicht wordt beperkt tot op het huidige niveau van label D. Het verdere verstrengingspad (dat gepland was vanaf 2028, zie hieronder) wordt afgeschaft.
Langetermijnpad
Label D is een eerste tussenstap.
Stel dat u in 2023 een woning koopt met label F. U bent verplicht om deze te renoveren tot label D binnen de vijf jaar (2028). Als u de woning (met label D) opnieuw verkoopt in 2030, dan zal de nieuwe eigenaar opnieuw moeten renoveren, nu tot minstens label C of beter. Renoveer dus bij voorkeur nu al tot label A. Zo bent u nu al klaar voor de toekomst.
Label A is het einddoel voor iedere woning of appartement tegen 2050. Het langetermijnpad werd vastgelegd met verstrengingen in 2028, 2035, 2040 en 2045.
Gepland langetermijnpad en te behalen label binnen de 6 jaar na aankoop, bij aankoop vanaf:
Stap 1/12028
voor woningen: label C
voor appartementen: label C
Stap 1/12035
voor woningen: label B
voor appartementen: label C
Stap 1/12040
voor woningen: label A
voor appartementen: label B
Stap 1/12045
voor woningen: label A
voor appartementen: label A
Schema van het langetermijnpad voor eengezinswoningen
```

### flemish-residential-renovation-obligation p-b72bf2cd0ac65920ce121f8f (context by lk-523a2ad6-1731-41e2-948e-f9fa9f3266a9)

```text
Schema van het langetermijnpad voor appartementen
Nieuwe energienorm vanaf 2030
Naast de renovatieverplichting voor nieuwe eigenaars geldt vanaf 1 januari 2030 de nieuwe energienorm. Dat is een nieuw onderdeel van de minimale woningkwaliteitsnormen. Woningen die verhuurd worden moeten vanaf dan een minimaal EPC-label halen, dat geleidelijk aan verstrengt.
Financiële steun
Er zijn heel wat maatregelen om financieel te steunen bij de renovatie van uw woning:
Premies en fiscale steun voor energetische renovaties
Premies en fiscale steun voor energetische renovatiesPremies en fiscale steun voor energetische renovaties
Mijn VerbouwPremie, EPC-labelpremie,...
Vermindering van de onroerende voorheffing, btw-tarief van 6%,...
Lenen voor een woning
Lenen voor een woningLenen voor een woning
Mijn VerbouwLening, Renovatiekrediet met rentesubsidie
Sociale en goedkope leningen
Een EPC laten opstellen
Een energiedeskundige type A kan een label berekenen en een EPC opmaken. Zoek een energiedeskundige in uw buurt, via de energiekaart.
In afwachting kunt u zelf testen hoe goed uw woning scoort, via de online toepassing ‘Test uw EPC’.
Waar kan ik mijn nieuw EPC indienen en melden dat ik voldoe aan de renovatieverplichting?
Het is niet nodig om dit EPC expliciet aan te melden. Wanneer een energiedeskundige het nieuwe EPC indient, komt dit EPC automatisch terecht in de energieprestatiedatabank van het Vlaams Energie- en Klimaatagentschap (VEKA), waar VEKA dit EPC kan raadplegen.
In welk geval geldt de renovatieverplichting?
Overdrachten waarvoor de renovatieverplichting WEL/NIET geldt
```

### flemish-energy-decree-2010 p-dcd8987b16a1590b828e8b33 (context by lk-523a2ad6-1731-41e2-948e-f9fa9f3266a9)

```text
De minister bepaalt per type niet-residentieel gebouw en per type niet-residentiële gebouweenheid de datum vanaf wanneer een energieprestatiecertificaat beschikbaar dient te zijn om te voldoen aan de verplichtingen, vermeld in artikel 9.2.8 en 9.2.9.
```

### flemish-energy-decree-2010 p-59037c7db77b41b2e0fd59ba (cited by lk-523a2ad6-1731-41e2-948e-f9fa9f3266a9)

```text
De verplichtingen, vermeld in artikel 9.3.4, worden opgelegd aan respectievelijk de eigenaar, de opstalhouder of de erfpachter. Als er verschillende eigenaars, opstalhouders of erfpachters zijn, rust de voormelde verplichting op elk van hen.
```

### flemish-energy-decree-2010 p-f10201bb899e21e460807169 (context by lk-523a2ad6-1731-41e2-948e-f9fa9f3266a9)

```text
Berekeningswijze onrendabele top voor warmtekrachtkoppeling voor projecten met startdatum vanaf 1 januari 2013 die vallen in de representatieve projectcategorieën
```

### flemish-energy-decree-2010 p-cb4d0d876dfbd7e6d42cfe18 (context by lk-523a2ad6-1731-41e2-948e-f9fa9f3266a9)

```text
De eisen, vermeld in artikel 11.1/1.2 van het Energiedecreet van 8 mei 2009, zijn niet van toepassing op gebouwen die beschikken over maar één van de volgende drie installaties:
1° ruimteverwarming;
2° ruimtekoeling;
3° ventilatie.
Het nominaal vermogen van een verwarmings- of koelinstallatie, vermeld in artikel 11.1/1.2 van het Energiedecreet van 8 mei 2009, wordt bepaald als de som van nominale thermische vermogens van de opwekkers die hydraulisch of koeltechnisch verbonden zijn. De minister legt de berekeningswijze van het nominaal vermogen vast.
De verplichtingen zoals vermeld in artikel 11.1/1.2 van het Energiedecreet van 8 mei 2009 worden opgelegd aan respectievelijk de eigenaar of de houder van het zakelijk recht van de verwarmingssystemen, gecombineerde ruimteverwarmings- en ventilatiesystemen, airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen. Behoudens tegenbewijs wordt de eigenaar of de houder van het zakelijk recht van het gebouw, geacht de eigenaar van de systemen te zijn.
De minister kan vereisten bepalen waaraan een systeem voor gebouwautomatisering en –controle moet voldoen.
```

### flemish-energy-decree-2010-codex-2027-01-07 p-6f79db36c11c7a696c8c14ea (context by lk-523a2ad6-1731-41e2-948e-f9fa9f3266a9)

```text
[Afdeling III. Renovatieverplichting bij bestemmingswijziging van residentiële gebouwen of gebouweenheden en niet-residentiële gebouwen of gebouweenheden (ing. BVR 8 juli 2022, art. 58, I: 1 september 2022)] (... - ...)
```

### flemish-energy-decree-2010-codex-2027-01-07 p-8bae090a35dc943258bc7743 (cited by lk-523a2ad6-1731-41e2-948e-f9fa9f3266a9)

```text
Artikel 9.3.7. ( 01/09/2026 - ... )
In geval een gebouw of gebouweenheid dat valt onder de verplichtingen, vermeld in afdeling I of afdeling II, binnen de zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht van bestemming wijzigt, gelden in afwijking van artikel 9.3.1 en 9.3.4 de volgende minimale energieprestatieniveaus:
1° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een niet-residentieel gebouw of niet-residentiële gebouweenheid en ondergaat een bestemmingswijziging tot een eengezinswoning of collectief woongebouw: de minimale energieprestatieniveaus, vermeld in artikel 9.3.4 en artikel 9.3.5, die voor eengezinswoningen en collectieve woongebouwen van toepassing waren op datum van het verlijden van de authentieke akte;
2° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een niet-residentieel gebouw of niet-residentiële gebouweenheid en ondergaat een bestemmingswijziging tot een appartement: de minimale energieprestatieniveaus, vermeld in artikel 9.3.4 en artikel 9.3.5, die voor appartementen van toepassing waren op datum van het verlijden van de authentieke akte;
3° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een appartement en ondergaat een bestemmingswijziging tot een klein niet-residentieel gebouw of gebouweenheid: de minimale energieprestatieniveaus, vermeld in artikel 9.3.1 en artikel 9.3.2, die voor kleine niet-residentiële gebouwen of gebouweenheden van toepassing waren op datum van het verlijden van de authentieke akte;
4° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een eengezinswoning of collectief woongebouw en ondergaat een bestemmingswijziging tot een klein niet-residentieel gebouw of gebouweenheid: de minimale energieprestatieniveaus, vermeld in artikel 9.3.1 en artikel 9.3.2, die voor kleine niet-residentiële gebouwen of gebouweenheden van toepassing waren op datum van het verlijden van de authentieke akte;
5° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een appartement en ondergaat een bestemmingswijziging tot een groot niet-residentieel gebouw of gebouweenheid: de minimale energieprestatieniveaus, vermeld in artikel 9.3.1 en artikel 9.3.2, die voor grote niet-residentiële gebouwen of gebouweenheden van toepassing waren op datum van het verlijden van de authentieke akte;
6° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een eengezinswoning of collectief woongebouw en ondergaat een bestemmingswijziging tot een groot niet-residentieel gebouw of gebouweenheid: de minimale energieprestatieniveaus, vermeld in artikel 9.3.1 en artikel 9.3.2, die voor grote niet-residentiële gebouwen of gebouweenheden van toepassing waren op datum van het verlijden van de authentieke akte;
7° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een eengezinswoning of collectief woongebouw en ondergaat een bestemmingswijziging tot een appartement: de minimale energieprestatieniveaus, vermeld in artikel 9.3.4 en artikel 9.3.5, die voor appartementen van toepassing waren op datum van het verlijden van de authentieke akte;
8° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een appartement en ondergaat een bestemmingswijziging tot een eengezinswoning of collectief woongebouw: de minimale energieprestatieniveaus, vermeld in artikel 9.3.4 en artikel 9.3.5, die voor eengezinswoningen of collectieve woongebouwen van toepassing waren op datum van het verlijden van de authentieke akte;
9° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een klein niet-residentieel gebouw of gebouweenheid en ondergaat een wijziging tot een groot niet-residentieel gebouw of gebouweenheid: de minimale energieprestatieniveaus, vermeld in artikel 9.3.1 en artikel 9.3.2, die voor grote niet-residentiële gebouwen of gebouweenheden van toepassing waren op datum van het verlijden van de authentieke akte;
10° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een groot niet-residentieel gebouw of gebouweenheid en ondergaat een wijziging tot een kleine niet-residentieel gebouw of gebouweenheid: de minimale energieprestatieniveaus, vermeld in artikel 9.3.1 en artikel 9.3.2, die voor kleine niet-residentiële gebouwen of gebouweenheden van toepassing waren op datum van het verlijden van de authentieke akte;
11° het residentiële gebouw of de residentiële gebouweenheid, of het niet-residentiële gebouw of de niet-residentiële gebouweenheid ondergaat een bestemmingswijziging tot een industrieel gebouw of een gebouw van een landbouwgebouw dat niet voor bewoning bestemd is: geen minimaal energieprestatieniveau.
De gebouwen en gebouweenheden, vermeld in het eerste lid, 1° tot 10°, beschikken binnen zes jaar vanaf de datum van de authentieke akte over een nieuw energieprestatiecertificaat dat betrekking heeft op de nieuwe bestemming van het gebouw of gebouweenheid, en dat slaat op het hele gebouw of gebouweenheid.
```

### flemish-energy-decree-2010-codex-2027-01-07 p-a69bdaebba6ef48e2f39dffd (context by lk-523a2ad6-1731-41e2-948e-f9fa9f3266a9)

```text
HOOFDSTUK IV. Gebouwautomatisering en -controlesystemen (08/01/2026 - ...)
```

### civil-code-book-3-property-2020 p-93109edfe96d7077624a8f81 (cited by lk-c7b46d43-baac-4a29-9bef-f7a722902702)

```text
De volmacht kan algemeen of specifiek zijn en mag slechts gelden voor één algemene vergadering, tenzij gebruik wordt gemaakt van een algemene of specifieke notariële volmacht. Een volmacht verleend voor een algemene vergadering geldt ook voor de algemene vergadering die georganiseerd wordt omdat voor de eerste algemene vergadering het quorum niet werd bereikt, tenzij anders bepaald.
Niemand kan aan de stemming deelnemen, zelfs niet als lastgever of lasthebber, voor een groter aantal stemmen dan het totaal van de stemmen waarover de andere aanwezige of vertegenwoordigde mede-eigenaars beschikken.
Niemand mag meer dan drie volmachten aanvaarden. Een lasthebber mag evenwel meer dan drie volmachten krijgen als het totaal van de stemmen waarover hij zelf beschikt en die van zijn volmachtgevers niet meer dan 10 % bedraagt van het totaal aantal stemmen dat toekomt aan alle kavels van de mede-eigendom.
De syndicus kan niet als lasthebber van een mede-eigenaar optreden op een algemene vergadering, niettegenstaande zijn recht, wanneer hij mede-eigenaar is, om in die hoedanigheid deel te nemen aan de beraadslagingen van de vergadering.
§ 8. De beslissingen van de algemene vergadering worden genomen bij volstrekte meerderheid van de stemmen van de mede-eigenaars die op het ogenblik van de stemming aanwezig of vertegenwoordigd zijn, tenzij de wet een gekwalificeerde meerderheid vereist.
Voor de berekening van de vereiste meerderheid worden de onthoudingen, de blanco- en de ongeldige stemmen, niet beschouwd als uitgebrachte stemmen.
§ 9. Een lasthebber van de vereniging van mede-eigenaars of iemand die door haar in dienst is genomen of voor die vereniging diensten levert in het raam van enige andere overeenkomst, mag niet persoonlijk of bij volmacht deelnemen aan de beraadslagingen en de stemmingen over de opdracht die hem werd toevertrouwd.
§ 10. De syndicus stelt de notulen van de beslissingen op die worden genomen door de algemene vergadering met vermelding van de behaalde meerderheden en de naam van de mede-eigenaars die tegen hebben gestemd of zich hebben onthouden.
Deze notulen worden aan het einde van de zitting en na lezing ondertekend door de voorzitter van de algemene vergadering, door de bij de opening van de zitting aangewezen secretaris en door alle op dat ogenblik nog aanwezige mede-eigenaars of hun lasthebbers.
§ 11. De leden van de vereniging van mede-eigenaars kunnen, met eenparigheid, schriftelijk alle beslissingen nemen die tot de bevoegdheden van de algemene vergadering behoren, met uitzondering van die welke bij authentieke akte moeten worden verleden. De syndicus stelt hiervan notulen op.
§ 12. De syndicus neemt binnen dertig dagen na de algemene vergadering de beslissingen bedoeld in de paragrafen 10 en 11 op in het register bedoeld in artikel 3.93, § 4, en bezorgt die binnen diezelfde termijn aan elke titularis van een zakelijk recht op een kavel die, in voorkomend geval krachtens artikel 3.87, § 1, tweede lid, stemrecht heeft in de algemene vergadering en aan de andere syndici. Als een van hen het proces-verbaal niet binnen de gestelde termijn heeft ontvangen, brengt hij de syndicus daarvan schriftelijk op de hoogte.
```

### civil-code-book-3-property-2020 p-d4987256e73d842b06d14cf0 (cited by lk-c7b46d43-baac-4a29-9bef-f7a722902702)

```text
Art. 3.88. Algemene vergadering: besluitvorming
§ 1. De algemene vergadering beslist:
1° bij meerderheid van twee derde van de stemmen:
a) over iedere wijziging van de statuten voor zover zij slechts het genot, het gebruik of het beheer van de gemeenschappelijke gedeelten betreft, onverminderd artikel 3.85, § 2;
b) over alle werken betreffende de gemeenschappelijke gedeelten, met uitzondering van de wettelijk opgelegde werken en de werken tot behoud van het goed en daden van voorlopig beheer, waartoe kan worden besloten bij volstrekte meerderheid van de stemmen van de aanwezige of vertegenwoordigde mede-eigenaars, onverminderd artikel 3.89, § 5, 2° ;
c) over het bedrag van de opdrachten en contracten vanaf hetwelk mededinging verplicht is, behalve voor de in artikel 3.89, § 5, 2°, bedoelde daden;
d) met bijzondere motivering, over de werken aan bepaalde privatieve delen, die, om economische of technische redenen, zullen worden uitgevoerd door de vereniging van mede-eigenaars.
Deze beslissing wijzigt geenszins de verdeling van de kosten voor deze werken over de mede-eigenaars.
2° bij meerderheid van vier vijfden van de stemmen:
a) over iedere andere wijziging van de statuten, daarin begrepen de wijziging van de verdeling van de lasten van de mede-eigendom;
b) over de wijziging van de bestemming van het onroerend goed of van een deel daarvan;
c) over de heropbouw van het onroerend goed of de herstelling van het beschadigd gedeelte in geval van gedeeltelijke vernietiging;
d) over iedere verkrijging van nieuwe onroerende goederen bestemd om gemeenschappelijk te worden;
e) over alle daden van beschikking van gemeenschappelijke onroerende goederen. Dit omvat ook de wijziging van de zakelijke gebruiksrechten ten voordele van één mede-eigenaar op de gemeenschappelijke delen, op voorwaarde dat dit gemotiveerd wordt door het rechtmatig belang van de vereniging van mede-eigenaars, in voorkomend geval, tegen betaling van een vergoeding in verhouding tot de schade die zulks mocht veroorzaken;
f) over de wijziging van de statuten in functie van artikel 3.84, vierde lid;
g) over de verdeling van een kavel of over de volledige of gedeeltelijke vereniging van twee of meer kavels;
h)onder voorbehoud van artikel 3.92, § 1, zesde lid, over de volledige afbraak en heropbouw van het gebouw om redenen van hygiëne of veiligheid of wanneer de kostprijs voor de aanpassing van het gebouw aan de wettelijke bepalingen buitensporig zou zijn.
In dit geval kan een mede-eigenaar tegen vergoeding afstand doen van zijn kavel ten gunste van de andere mede-eigenaars, indien de waarde van de kavel lager is dan het aandeel dat hij moet betalen in de totale kosten van de werken. Bij gebrek aan overeenstemming wordt de vergoeding door de rechter vastgesteld op basis van de actuele marktwaarde van de betrokken kavel, zonder rekening te houden met de beslissing van de algemene vergadering.
§ 2. In geval van gehele of gedeeltelijke vernietiging, worden de vergoedingen die in de plaats komen van het vernietigde onroerend goed bij voorrang aangewend voor de heropbouw ervan, indien daartoe beslist wordt.
Onverminderd de vorderingen ingesteld tegen de mede-eigenaar, de bewoner of de derde, die aansprakelijk is voor het schadegeval, zijn de mede-eigenaars verplicht in geval van heropbouw of herstel bij te dragen in de kosten, naar evenredigheid van hun aandeel in de mede-eigendom.
```

### civil-code-book-3-property-2020 p-feaada7044df419c8b3beb24 (context by lk-c7b46d43-baac-4a29-9bef-f7a722902702)

```text
§ 3. Er wordt met eenparigheid van stemmen van alle mede-eigenaars beslist over elke wijziging van verdeling van de aandelen van de mede-eigendom, middels de overlegging van een verslag zoals bepaald in artikel 3.85, § 1, tweede lid.
Wanneer de algemene vergadering echter, met de door de wet vereiste meerderheid, besluit tot de werken, de verdeling of de vereniging van kavels of daden van beschikking, kan zij, met dezelfde gekwalificeerde meerderheid, beslissen over de wijziging van de verdeling van de aandelen van mede-eigendom in geval die wijziging noodzakelijk is.
Wanneer tot oprichting van deelverenigingen beslist wordt bij de door de wet vereiste meerderheid, kan de wijziging van de aandelen van de mede-eigendom die ingevolge deze wijziging noodzakelijk is, door de algemene vergadering bij dezelfde meerderheid worden beslist.
De algemene vergadering beslist eveneens met eenparigheid van stemmen van alle mede-eigenaars over de volledige afbraak en heropbouw van het gebouw, wanneer de redenen vermeld in paragraaf 1, 2°, h), ontbreken.
§ 4. Wanneer de wet eenparigheid van alle mede-eigenaars voorschrijft en die in de algemene vergadering niet wordt bereikt door de afwezigheid van een of meerdere mede-eigenaars, zal er een nieuwe algemene vergadering bijeenkomen na een termijn van minstens dertig dagen waarin de betrokken beslissing met eenparigheid van stemmen van alle aanwezige of vertegenwoordigde mede-eigenaars kan worden genomen.
```

### flemish-residential-renovation-obligation p-35d1243f066e3dcfd751ce15 (context by lk-c7b46d43-baac-4a29-9bef-f7a722902702)

```text
verplichting
geldt niet
Bij een share deal is er sprake van een overdracht of verkoop van aandelen.
Enkel het aandeelhouderschap van een vennootschap verandert. Het vastgoed van de vennootschap ondergaat geen transactie en blijft bij dezelfde rechtspersoon (namelijk de vennootschap in kwestie).
Informatieverplichting voor verkoper en notaris
Iedereen die een residentieel gebouw met slechte energieprestatie (label E of F) in volle eigendom verkoopt, ruilt, schenkt of inbrengt in een rechtspersoon of hierop een opstalrecht of erfpachtrecht vestigt of overdraagt, moet in de hieraan verbonden publiciteit ook vermelden dat er een renovatieverplichting op het gebouw rust.
Op die manier wordt de potentiële koper geïnformeerd over de verplichtingen die op het gebouw rusten.
Indien er een renovatieverplichting van toepassing is op het gebouw, moet dit ook vermeld worden in de onderhandse akte (compromis) en de authentieke akte.
Situatie als huurder
Zodra de residentiële gebouweenheid die u huurt, verkocht wordt, zal de nieuwe eigenaar actie moeten ondernemen om aan de verplichtingen te voldoen. De huurder zal daarbij rekening moeten houden met eventuele hinder tijdens werken aan het gebouw.
Doorgaans houden de nieuwe voorwaarden voor residentiële gebouwen geen verplichtingen in voor huurders.
Sancties
Het Vlaams Energie- en Klimaatagentschap start de handhavingsprocedure:
als er 6 jaar na verkoop (en andere overdrachten (open definitie) ) en na het vestigen van erfpacht of opstalrecht, geen EPC aanwezig is,
of als uit het beschikbare EPC blijkt dat er niet aan de vereiste energieprestatieniveaus is voldaan.
De gevolgen voor u:
als u de renovatieverplichting niet naleeft, riskeert u een administratieve geldboete van 500 euro tot 200.000 euro.
Hierin wordt een onderscheid gemaakt voor het boetebedrag tussen residentiële en niet-residentiële gebouwen:
1° voor een niet-residentiële gebouweenheid: van 500 euro tot en met 200.000 euro;
2° voor een residentiële gebouweenheid: van 500 euro tot en met 5.000 euro.
```

### flemish-residential-renovation-obligation p-b134a154a60949b85135934a (cited by lk-c7b46d43-baac-4a29-9bef-f7a722902702)

```text
de boete heft de verplichting niet op: het Vlaams Energie- en Klimaatagentschap legt meteen een nieuwe termijn vast waarbinnen u aan de verplichting moet voldoen.
Indien het label niet tijdig behaald wordt, kan een administratieve geldboete opgelegd worden van 500 euro tot 200.000 euro. Er wordt dan een nieuwe termijn opgelegd waarbinnen het label moet behaald worden.
Bijzondere situaties
Wat bij slopen en bij tijdelijke constructies?
Wat binnen de 6 jaar na het verwerven wordt gesloopt, moet niet voldoen aan de renovatieverplichting.
Tijdelijke verplaatsbare constructies, die minder dan 2 jaar in gebruik worden genomen, moeten niet voldoen aan de renovatieverplichting.
Geldt de renovatieverplichting voor een residentieel beschermd gebouw (erfgoed)?
Een woongebouw dat een beschermd monument, stads- of dorpsgezicht is of voorkomt op de vastgestelde inventaris van bouwkundig erfgoed, is vrijgesteld van de renovatieverplichting voor residentiële gebouwen.
Vallen een vakantiewoning of een tweede verblijf onder de renovatieverplichting?
Ja, de renovatieverplichting geldt voor alle residentiële gebouweenheden. Het maakt daarbij dus niet uit of er al dan niet een domicilie gevestigd is of er al dan niet permanente bewoning is en of er al dan niet een recreatief karakter is. De renovatieverplichting geldt dus ook voor vakantiewoningen en tweede verblijven.
Geldt de renovatieverplichting ook bij de aankoop van 1 appartement binnen een gebouw met mede-eigendom?
Ja. Het renoveren tot label D of beter is een wettelijke verplichting voor elk appartement dat vanaf 2023 wordt aangekocht, ook als de andere appartementen niet van eigenaar veranderen. Voor de renovatie kunnen werken nodig zijn aan delen van het gebouw die eigendom zijn van de gemeenschap, zoals de schildelen of collectieve verwarming.
Wettelijk verplichte werken kunnen beslist worden met een gewone meerderheid (50% + 1).
Het weigeren van deze werken is voor de andere eigenaren geen goede zaak. Op termijn zal ook hun appartement verkocht worden en onder de renovatieverplichting vallen. Het blokkeren van de nodige energetische renovatiewerken aan de gemeenschappelijke delen doet dus de toekomstige waarde van alle appartementen in het gebouw verminderen.
Als op de algemene vergadering niet de nodige meerderheid zou behaald worden om wettelijk verplichte werken uit te voeren, bvb. dakisolatie of de renovatieverplichting, kan de mede-eigenaar naar de vrederechter gaan om een beslissing die hem een persoonlijk nadeel oplevert, nietig te laten verklaren.
Wat als er ook een niet-residentiële functie voorkomt in de woning of het appartement, bijv. een dokterspraktijk?
Een gebouweenheid (open definitie) kan verschillende bestemmingen huisvesten. Om te weten of een gebouweenheid onder de residentiële of onder de niet-residentiële renovatieverplichting valt, wordt er gekeken naar de hoofdbestemming. Dit is de bestemming die de grootste bruikbare vloeroppervlakte inneemt.
Als de delen van de eenheid waar een industriële activiteit plaatsvindt meer dan 70% van de bruikbare vloeroppervlakte van de gebouweenheid innemen, is de hoofdbestemming van de gebouweenheid industrie en valt de gebouweenheid sowieso niet onder het toepassingsgebied van de renovatieverplichting.
In alle andere gevallen geldt dat de hoofdbestemming gelijk is aan de bestemming die de grootste bruikbare vloeroppervlakte beslaat. Als er geen grootste aandeel kan bepaald worden, is de hoofdbestemming van de gebouweenheid niet-residentieel en valt de gebouweenheid onder de niet-residentiële renovatieverplichting.
Wat als het gebouw binnen de 6 jaar verandert van eigenaar?
```

### flemish-residential-renovation-obligation p-dd6f01cf80e41036f8b8a44a (context by lk-c7b46d43-baac-4a29-9bef-f7a722902702)

```text
De koper, erfpachter, opstalhouder of ontvanger van de schenking moet dan binnen de resterende termijn voldoen aan de eisen waaraan de vorige eigenaar of houder van de zakelijke rechten moest voldoen.
Een erfenis valt niet onder een notariële overdracht in volle eigendom en moet dus niet standaard aan de renovatieverplichting voldoen. Echter, bij een erfenis die plaatsvindt tijdens de looptijd van de renovatieverplichting moet de erfgenaam/legataris binnen de resterende termijn voldoen aan de eisen waaraan de erflater moest voldoen.
Wetgeving
Energiedecreet artikel 11.2/2.1.
Lees deze pagina in:
English
Ook interessant
Test-uw-EPC - Simuleer of vergelijk het EPC-label van een woning
Test-uw-EPC - Simuleer of vergelijk het EPC-label van een woningTest-uw-EPC - Simuleer of vergelijk het EPC-label van een woning
Toekomstgericht renoveren - Zo maak je jouw huis energiezuinig (Testaankoop)
Toekomstgericht renoveren - Zo maak je jouw huis energiezuinig (Testaankoop)Toekomstgericht renoveren - Zo maak je jouw huis energiezuinig (Testaankoop)
Verplichtingen voor niet-residentiële gebouwen
Verplichtingen voor niet-residentiële gebouwenVerplichtingen voor niet-residentiële gebouwen
Minimaal EPC-label vanaf 2030
Minimaal EPC-label vanaf 2030Minimaal EPC-label vanaf 2030
Sluit definitie
```

### civil-code-book-3-property-2020 p-a9937f8888016e9f47f88983 (cited by lk-c7b46d43-baac-4a29-9bef-f7a722902702)

```text
Art. 3.89.Syndicus
§ 1. Wanneer de syndicus niet in het reglement van interne orde aangesteld werd, wordt hij benoemd door de eerste algemene vergadering of, bij ontstentenis daarvan, bij beslissing van de rechter, op verzoek van iedere mede-eigenaar of van iedere belanghebbende derde.
De bepalingen die de verhouding regelen tussen de syndicus en de vereniging van mede-eigenaars en de daaraan gekoppelde vergoeding, staan in een schriftelijke overeenkomst. Die overeenkomst omvat met name de lijst van de forfaitaire prestaties en de lijst van de aanvullende prestaties en de daaraan verbonden vergoedingen. Een niet-vermelde prestatie kan geen aanleiding geven tot vergoeding behoudens beslissing van de algemene vergadering.
Indien hij is aangesteld in het reglement van interne orde, neemt zijn mandaat van rechtswege een einde bij de eerste algemene vergadering.
Het mandaat van de syndicus mag niet langer zijn dan drie jaar, maar kan worden hernieuwd door een uitdrukkelijke beslissing van de algemene vergadering. Het feit dat het mandaat van de syndicus niet wordt vernieuwd, geeft op zich geen aanleiding tot een vergoeding.
Onder voorbehoud van een uitdrukkelijke beslissing van de algemene vergadering, kan hij geen verbintenissen aangaan voor een termijn die de duur van zijn mandaat te boven gaat.
§ 2. Een uittreksel uit de akte betreffende de aanstelling of benoeming van de syndicus wordt binnen acht dagen te rekenen van de datum waarop zijn opdracht een aanvang neemt, op onveranderlijke wijze en zodanig dat het op ieder tijdstip zichtbaar is, aangeplakt aan de ingang van het gebouw waar de zetel van de vereniging van mede-eigenaars gevestigd is.
Behalve de datum van de aanstelling of de benoeming, bevat het uittreksel de naam, de voornamen, het beroep en de woonplaats van de syndicus, of indien het gaat om een vennootschap, haar rechtsvorm, haar naam, haar maatschappelijke zetel, alsmede haar ondernemingsnummer indien de onderneming ingeschreven is bij de Kruispuntbank van Ondernemingen. Het uittreksel moet worden aangevuld met alle andere aanwijzingen die het iedere belanghebbende mogelijk maken onverwijld met de syndicus in contact te treden, met name de plaats waar het reglement van interne orde en het register met de beslissingen van de algemene vergadering kunnen worden geraadpleegd.
De aanplakking van het uittreksel moet geschieden door toedoen van de syndicus.
§ 3. De Koning bepaalt de procedure voor de inschrijving van de syndicus in de Kruispuntbank van Ondernemingen.
§ 4. [1 ...]1
§ 5. Ongeacht de bevoegdheid die hem door het reglement van interne orde wordt toegekend, heeft de syndicus tot opdracht:
1° de beslissingen die de algemene vergadering heeft genomen, uit te voeren en te laten uitvoeren;
2° alle bewarende maatregelen te treffen en alle daden van voorlopig beheer te stellen;
3° het vermogen van de vereniging van mede-eigenaars te beheren overeenkomstig artikel 3.86, § 3;
4° de vereniging van mede-eigenaars, zowel in rechte als voor het beheer van de gemeenschappelijke zaken, te vertegenwoordigen. Behoudens andersluidende bepalingen in deze ondertitel, wordt aangetekende briefwisseling, op straffe van nietigheid, geadresseerd aan de woonplaats, of bij ontstentenis daarvan, aan de verblijfplaats of de maatschappelijke zetel van de syndicus en aan de zetel van de vereniging van mede-eigenaars;
5° de lijst van de schulden bedoeld in artikel 3.94, § 2, over te leggen binnen dertig dagen te rekenen van het verzoek van de notaris;
6° aan elke persoon, die het gebouw bewoont krachtens een persoonlijk of zakelijk recht, maar die in de algemene vergadering geen stemrecht heeft, de datum van de vergaderingen mede te delen om hem in staat te stellen schriftelijk zijn vragen of opmerkingen met betrekking tot de gemeenschappelijke gedeelten te formuleren. Deze zullen als zodanig aan de vergadering worden medegedeeld. De mededeling wordt aangeplakt op een goed zichtbare plaats in de gemeenschappelijke delen van het gebouw;
7° indien zijn mandaat op om het even welke wijze een einde heeft genomen, binnen een termijn van dertig dagen na de beëindiging van zijn mandaat het volledige dossier van het beheer van het gebouw aan zijn opvolger of, in diens afwezigheid, aan de voorzitter van de laatste algemene vergadering te overhandigen, met inbegrip van de boekhouding en de activa die hij beheerde, van elk schadegeval, van een historiek van de rekening waarop de schadegevallen zijn vereffend, alsmede van de stukken die de bestemming bewijzen welke werd gegeven aan elke som die niet op de financiële rekeningen van de mede-eigendom terug te vinden is;
8° een aansprakelijkheidsverzekering aan te gaan die de uitoefening van zijn taak dekt, alsook het bewijs van die verzekering te leveren; in geval van een mandaat om niet, wordt die verzekering aangegaan op kosten van de vereniging van mede-eigenaars;
```

### civil-code-book-3-property-2020 p-43bc9406c331d55f670c2edd (context by lk-c7b46d43-baac-4a29-9bef-f7a722902702)

```text
9° het de mede-eigenaars mogelijk te maken inzage te nemen van alle niet-private documenten of gegevens over de mede-eigendom, en wel op alle wijzen die zijn bepaald bij het reglement van interne orde, of door de algemene vergadering;
10° desgevallend, het postinterventie-dossier te bewaren op de wijze die door de Koning is vastgesteld;
11° ten behoeve van de in artikel 3.88, § 1, 1°, c), bedoelde mededinging meerdere kostenramingen over te leggen, op grond van een vooraf opgemaakt bestek;
12° aan de gewone algemene vergadering een evaluatierapport voor te leggen in verband met de overeenkomsten voor geregeld verrichte leveringen;
13° de algemene vergadering vooraf om toestemming te verzoeken voor alle overeenkomsten tussen de vereniging van mede-eigenaars en de syndicus, diens aangestelden, naaste familieleden, bloedverwanten of aanverwanten tot en met de derde graad, dan wel die van zijn of haar echtgenot tot in dezelfde graad; hetzelfde geldt voor de overeenkomsten tussen de vereniging van mede-eigenaars en een onderneming waarvan de hierboven vermelde personen eigenaar zijn of waarvan ze een aandeel in het kapitaal bezitten of waarin zij directiefuncties of toezichthoudende functies bekleden, dan wel een onderneming waarin zij als loontrekkende in dienst zijn of waarin zij zijn aangesteld; indien de syndicus een rechtspersoon is, mag hij, zonder daartoe specifiek te zijn gemachtigd bij wege van een beslissing van de algemene vergadering, geen overeenkomst voor rekening van de vereniging van mede-eigenaars sluiten met een onderneming die direct of indirect een aandeel bezit in zijn kapitaal;
14° de lijst en de persoonsgegevens bij te werken van wie gerechtigd is deel te nemen aan de beraadslagingen van de algemene vergadering, en de mede-eigenaars op hun eerste verzoek en de notaris, indien hij de syndicus hiertoe verzoekt in het kader van de overschrijving van akten die overeenkomstig artikel 3.30 in de registers van het bevoegde kantoor van de Algemene Administratie van de Patrimoniumdocumentatie worden overgeschreven, de naam, het adres, de aandelen en de referenties van de kavels van de andere mede-eigenaars te bezorgen;
15° de boekhouding van de vereniging van mede-eigenaars te voeren op een duidelijke, nauwkeurige en gedetailleerde wijze, volgens het door de Koning op te stellen minimum genormaliseerd rekeningenstelsel. Elke mede-eigendom die met uitzondering van de kelders, de garages en de parkeerplaatsen minder dan twintig kavels omvat, mag een vereenvoudigde boekhouding voeren die ten minste een weerspiegeling is van de ontvangsten en uitgaven, van de toestand van de kasmiddelen, alsook van de mutaties van beschikbare middelen in contant geld of op de rekeningen, van het bedrag van het werkkapitaal en het reservekapitaal bedoeld in artikel 3.86, § 3, tweede en derde lid, van de schuldvorderingen en de schulden van de mede-eigenaars;
16° de begrotingsraming voor te bereiden voor de lopende uitgaven voor het onderhoud, de werking en het beheer van de gemeenschappelijke delen en de gemeenschappelijke uitrusting van het gebouw, alsook een begrotingsraming voor te bereiden voor de buitengewone te verwachten kosten; die begrotingsramingen worden jaarlijks ter stemming voorgelegd aan de vereniging van mede-eigenaars; zij worden toegevoegd aan de agenda van de algemene vergadering die over die begrotingen moet stemmen. In voorkomend geval plaatst de syndicus de vraag aangaande de in de komende jaren te plannen buitengewone werken op de agenda van de algemene vergadering.
§ 6. De syndicus is als enige aansprakelijk voor zijn beheer; hij kan zijn bevoegdheid niet overdragen dan met de toestemming van de algemene vergadering en slechts voor een beperkte duur of voor welomschreven doeleinden.
§ 7. De algemene vergadering kan steeds de syndicus ontslaan. Zij kan hem eveneens, indien zij dit wenselijk acht, een voorlopig syndicus toevoegen voor een welbepaalde duur of voor welbepaalde doeleinden. Evenwel kan enkel de rechter de gerechtelijk benoemde syndicus ontslaan bij vonnis.
§ 8. Bij verhindering of in gebreke blijven van de syndicus kan de rechter, voor de duur die hij bepaalt, op verzoek van iedere mede-eigenaar een voorlopig syndicus aanwijzen.
De syndicus moet door de verzoeker in het geding worden geroepen.
§ 9. Binnen eenzelfde vereniging van mede-eigenaars mag een syndicus niet tegelijkertijd lid van de raad van mede-eigendom of commissaris van de rekeningen zijn.
----------
(1)<W 2024-05-15/03, art. 1, 005; Inwerkingtreding : 07-06-2024>
```

### civil-code-book-3-property-2020 p-8c88a0063499de0557225768 (context by lk-c7b46d43-baac-4a29-9bef-f7a722902702)

```text
Art. 3.87. Algemene vergadering: organisatie
§ 1. Iedere eigenaar van een kavel is lid van de algemene vergadering en neemt op fysieke wijze of, indien de bijeenroeping daarin voorziet, vanop afstand deel aan de beraadslagingen. Hij kan zich laten bijstaan door één persoon op voorwaarde dat hij de syndicus ten minste vier werkdagen vóór de dag van de algemene vergadering daarvan bij aangetekende zending in kennis stelt. Deze persoon mag tijdens de algemene vergadering de discussie niet leiden, noch ze monopoliseren.
In geval van verdeling van het eigendomsrecht op een privatieve kavel of ingeval de eigendom van een privatieve kavel is bezwaard met een recht van erfpacht, opstal, vruchtgebruik, gebruik of bewoning, wordt het recht om aan de beraadslagingen van de algemene vergadering deel te nemen geschorst totdat de belanghebbenden de persoon aanwijzen die hun lasthebber zal zijn. Wanneer één van de belanghebbenden en zijn wettelijke of contractuele vertegenwoordiger niet kunnen deelnemen aan de aanwijzing van een lasthebber, wijzen de andere belanghebbenden rechtsgeldig een lasthebber aan. Deze laatste wordt opgeroepen voor de algemene vergaderingen, oefent het recht van deelname aan de beraadslagingen ervan uit en ontvangt alle documenten die afkomstig zijn van de vereniging van mede-eigenaars. De belanghebbenden delen de syndicus schriftelijk de identiteit van hun lasthebber mee.
§ 2. De syndicus houdt een algemene vergadering tijdens de in het reglement van interne orde vastgelegde periode of telkens als er dringend in het belang van de mede-eigendom een beslissing moet worden genomen.
Onverminderd het eerste lid, houdt de syndicus een algemene vergadering op verzoek van één of meer mede-eigenaars die ten minste één vijfde van de aandelen in de gemeenschappelijke delen bezitten. Dit verzoek wordt bij aangetekende zending aan de syndicus gericht, die binnen de dertig dagen na de ontvangst van het verzoek de bijeenroeping verzendt aan de mede-eigenaars.
Wanneer de syndicus geen gevolg geeft aan dit verzoek, kan één van de mede-eigenaars die het verzoek mee heeft ondertekend, zelf de algemene vergadering bijeenroepen.
Bij gebreke van een syndicus kan de raad van mede-eigendom of, bij gebreke daarvan, de voorzitter van de laatste algemene vergadering of, bij gebreke daarvan, één of meer mede-eigenaars die ten minste een vijfde van de aandelen in de gemeenschappelijke delen bezitten, de algemene vergadering bijeenroepen teneinde een syndicus aan te wijzen.
§ 3. De bijeenroeping vermeldt de plaats waar, alsook de dag en het uur waarop de vergadering plaatsvindt, alsmede de agenda met opgave van de punten die ter bespreking zullen worden voorgelegd. De syndicus agendeert de schriftelijke voorstellen die hij heeft ontvangen van de mede-eigenaars, van de raad van mede-eigendom, ten minste drie weken vóór de eerste dag van de in het reglement van interne orde bepaalde periode waarin de gewone algemene vergadering moet plaatsvinden.
De bijeenroeping vermeldt volgens welke nadere regels de documenten over de geagendeerde punten kunnen worden geraadpleegd.
De bijeenroeping geschiedt bij een aangetekende zending, tenzij de geadresseerden individueel, uitdrukkelijk en schriftelijk hebben ingestemd de oproeping via een ander communicatiemiddel te ontvangen. De bijeenroepingen die worden verzonden naar het laatst door de syndicus op het ogenblik van de verzending gekende adres, worden geacht geldig te zijn. De administratieve kosten voor de oproeping voor de algemene vergadering komen ten laste van de vereniging van mede-eigenaars.
Behalve in spoedeisende gevallen wordt de bijeenroeping ten minste vijftien dagen vóór de datum van de vergadering ter kennis gebracht.
§ 4. Te allen tijde kunnen één of meer mede-eigenaars, dan wel de raad van mede-eigendom zo er een is, de syndicus de punten meedelen waarvan zij willen dat ze op de agenda van een algemene vergadering worden geplaatst. Die punten worden door de syndicus in aanmerking genomen, overeenkomstig paragraaf 3. Kunnen die punten evenwel niet op de agenda van die vergadering worden geplaatst, rekening houdend met de datum waarop de syndicus het verzoek daartoe heeft ontvangen, dan worden ze op de agenda van de daaropvolgende algemene vergadering geplaatst.
§ 5. De algemene vergadering wordt door een mede-eigenaar voorgezeten.
De algemene vergadering beraadslaagt alleen rechtsgeldig wanneer aan het begin van de algemene vergadering meer dan de helft van de mede-eigenaars aanwezig of vertegenwoordigd is en voor zover zij ten minste de helft van de aandelen in de gemeenschappelijke delen bezitten.
Niettemin beraadslaagt de algemene vergadering tevens rechtsgeldig wanneer de mede-eigenaars die aanwezig of vertegenwoordigd zijn aan het begin van de algemene vergadering, meer dan drie vierde van de aandelen in de gemeenschappelijke delen vertegenwoordigen.
Indien geen van beide quorums wordt bereikt, zal een tweede algemene vergadering na het verstrijken van een termijn van ten minste vijftien dagen bijeenkomen die zal beraadslagen, ongeacht het aantal aanwezige of vertegenwoordigde leden en de aandelen van mede-eigendom waarvan ze houder zijn.
§ 6. Iedere mede-eigenaar beschikt over een aantal stemmen dat overeenstemt met zijn aandeel in de gemeenschappelijke delen.
Wanneer het reglement van mede-eigendom de lasten van een gemeenschappelijk deel van het gebouw of van de groep van gebouwen uitsluitend ten laste legt van bepaalde mede-eigenaars, nemen enkel die mede-eigenaars deel aan de stemming op voorwaarde dat die beslissingen het gemeenschappelijk beheer van de mede-eigendom niet in het gedrang brengen. Elk van hen stemt met een aantal stemmen naar evenredigheid van zijn aandeel in voornoemde lasten.
§ 7. Iedere mede-eigenaar kan zich laten vertegenwoordigen door een lasthebber, al dan niet lid van de algemene vergadering.
De volmacht vermeldt de naam van de lasthebber.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-3cf81c80075861fa8b37649b (context by lk-c984fa50-667c-4e0b-946f-f8813a9f7a06)

```text
Art. 13. Aan artikel 6.4.1/1/3, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 15 juli 2016 en gewijzigd bij het besluit van de Vlaamse Regering van 18 september 2020, worden de volgende wijzigingen aangebracht:
1° in het negende lid wordt tussen de woorden "opheffing ervan" en de zinsnede ", werd toegekend," de zinsnede "bij het besluit van de Vlaamse Regering van 18 september 2020" ingevoegd;
2° er wordt een tiende lid toegevoegd, dat luidt als volgt:
"De elektriciteitsdistributienetbeheerder maakt voor de toekenning van de forfaitaire premiesupplementen, vermeld in dit artikel, gebruik van de gegevens uit de premieaanvragen die bij hem zijn ingediend voor 1 juli 2022 en van de gegevens die vanaf 1 juli 2022 worden ingediend via het unieke loket.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-1dec4f426eea355038b59452 (cited by lk-c984fa50-667c-4e0b-946f-f8813a9f7a06)

```text
Art. 14. In artikel 6.4.1/1/4 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 18 september 2020 en vervangen bij het besluit van de Vlaamse Regering van 18 december 2020, worden de volgende wijzigingen aangebracht:
1° in § 1 wordt tussen het vijfde en het zesde lid een lid ingevoegd, dat luidt als volgt:
"De aanvraag van de uitbetaling van de premie wordt ingediend uiterlijk binnen twaalf maanden na het verstrijken van de termijn van vijf jaar, vermeld in het vierde lid."
2° in § 3, tweede lid, wordt een punt 4° toegevoegd dat luidt als volgt:
"4° de aanvraag van de premie voor de met betrekking tot de op de eindfactuur, vermeld in punt 2°, gedane investeringen wordt ingediend voor 1 juli 2022.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-dda06e328736e0f20ec97cec (context by lk-c984fa50-667c-4e0b-946f-f8813a9f7a06)

```text
Art. 15. In artikel 6.4.1/1/5 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 9 juli 2021, wordt tussen het derde en het vierde lid een lid ingevoegd, dat luidt als volgt:
"De premie, vermeld in het eerste lid, kan alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de aanvraagdatum.".
```

### flemish-energy-decree-2010 p-a7789b74068464c27b073368 (context by lk-c984fa50-667c-4e0b-946f-f8813a9f7a06)

```text
premieaanvragen die vanaf 1 juli 2025 zijn ingediend 1200 euro, begrensd tot 50% van de in aanmerking komende investeringskosten, exclusief btw
De premies voor een thermisch zonnecollectorsysteem en een warmtepompboiler zijn niet cumuleerbaar met elkaar. De premies voor een geothermische warmtepomp,of een lucht-waterwarmtepomp of een hybride lucht-waterwarmtepomp en een warmtepompboiler zijn alleen cumuleerbaar met elkaar als de plaatsing en de factuurdatum van de warmtepompboiler voorafgaan aan die van de warmtepomp.
In afwijking van het eerste lid, 5° en het tweede lid, 5°, moet de nieuw geplaatste warmtepompboiler niet beschikken over een regeling om de warmwatertemperatuur te verhogen bij een extern signaal om zo aan thermische opslag te kunnen doen voor investeringen met eindfacturen tot en met 31 december 2020.
In het geval van een nieuwe gemeenschappelijke zonneboiler, warmtepomp of warmtepompboiler in een woongebouw worden de in het eerste lid van dit artikel vermelde maximumpremies toegekend per wooneenheid of niet-residentiële eenheid in het woongebouw die gebruik maken van deze gemeenschappelijke zonneboiler, warmtepomp of warmtepompboiler en per wooneenheid of niet-residentiële eenheid begrensd tot 40% van de in aanmerking komende investeringskosten exclusief btw, die betrekking hebben op de wooneenheid of niet-residentiële eenheid in het woongebouw.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden en de installaties, vermeld in dit artikel, of de uitvoerders van de werkzaamheden, respectievelijk de plaatsers van de installaties moeten voldoen om in aanmerking te komen voor de premies. De minister kan in het kader van de toepassing van de premies, vermeld in dit artikel, kwaliteitseisen en kwaliteitscontroles opleggen aan installateurs van warmtepompen, thermische zonnecollectorsystemen en warmtepompboilers. De minister kan nadere regels bepalen voor de manier waarop die eisen en controles worden uitgevoerd. De minister kan eisen bepalen waaraan de personen of organisaties die de controles uitvoeren, moeten voldoen. De minister kan bepalen welke investeringskosten in aanmerking komen voor de premies, vermeld in het eerste lid.
De minister kan de bewijsstukken bepalen die nodig zijn om aan te tonen dat voldaan is aan de voorwaarden, vermeld in het achtste lid.
```

### flemish-energy-decree-2010 p-4392e24cce9dc9abb9732827 (cited by lk-c984fa50-667c-4e0b-946f-f8813a9f7a06)

```text
§1. De elektriciteitsdistributienetbeheerder geeft vanaf 2021 aan aanvragers een premie voor de grondige energiebesparende werkzaamheden aan een woning, collectief woongebouw of wooneenheid. De voormelde aanvragers zijn voor de voormelde woning, het voormelde collectieve woongebouw of de voormelde wooneenheid uitgesloten van de premie, vermeld in artikel 6.4.1/1/3.
Aanvragers kunnen de premie, vermeld in het eerste lid, verkrijgen als al de volgende voorwaarden zijn vervuld:
1° de aanvrager beschikt over een energieprestatiecertificaat dat niet ouder is dan 2019 en dat dateert van ten laatste 31 december 2025, waaruit blijkt dat de woning of het collectieve woongebouw energielabel E of F had, of de wooneenheid een energielabel D, E of F had;
2° er is nog geen voucher, vermeld in artikel 6.4.1/1/3, geactiveerd;
3° de aanvrager is houder van een zakelijk recht verbonden aan de voormelde woning, het voormelde collectief woongebouw of de voormelde wooneenheid.
Binnen vijf jaar na de datum van het energieprestatiecertificaat, vermeld in het tweede lid, 1°, beschikt de aanvrager ook over een nieuw geldig energieprestatiecertificaat, opgemaakt vanaf 2 januari 2024. Voor energieprestatiecertificaten als vermeld in het tweede lid, 1°, die zijn opgemaakt in 2019 of 2020, begint de voormelde termijn te lopen vanaf 1 januari 2021.
Uit het nieuwe energieprestatiecertificaat, vermeld in het derde lid, blijkt minstens de volgende energetische verbetering:
1° voor een wooneenheid een energieprestatiecertificaat met minstens label B;
2° voor een woning of collectief woongebouw een energieprestatiecertificaat met minstens label C.
De aanvraag van de uitbetaling van de premie, vermeld in het eerste lid, wordt ingediend bij de elektriciteitsdistributiebeheerder uiterlijk binnen twaalf maanden nadat de termijn van vijf jaar, vermeld in het derde lid, is verstreken.
Voor elke woning, elk collectief woongebouw of elke wooneenheid kan maar één aanvraag als vermeld in het vijfde lid, worden ingediend en de voormelde aanvraag blijft verbonden aan de woning, het collectieve woongebouw of de wooneenheid.
Als een aanvrager als vermeld in het eerste lid, achtereenvolgens verschillende geldige energieprestatiecertificaten met opeenvolgende labelverbeteringen voorlegt gedurende de periode, vermeld in het vierde lid, wordt na de uitbetaling van een eerdere premie als bijkomende premie alleen het verschil tussen de premie voor het label waarvoor al een premie is uitbetaald, en de premie die gekoppeld is aan het nieuw bereikte label, vermeld in het vijfde lid, uitbetaald, waarbij dat laatste label altijd beter moet zijn dan het vorige bereikte label.
De minister kan nadere regels bepalen voor de manier waarop de premie kan worden aangevraagd en de bewijsstukken die worden vereist.
```

### flemish-energy-decree-2010 p-557acfb0c41390f261f225fb (context by lk-c984fa50-667c-4e0b-946f-f8813a9f7a06)

```text
§2. Voor uitbetalingen van premies als vermeld in paragraaf 1, die worden aangevraagd vanaf 1 januari 2025, worden de volgende bedragen toegekend aan de aanvrager:
EPC-label na renovatie zonder ventilatievoorzieningen met ventilatievoorzieningen
woning of collectief woongebouw A 4000 euro 5000 euro
B 3000 euro 3750 euro
C 2000 euro 2500 euro
wooneenheid A 3000 euro 3750 euro
B 2000 euro 2500 euro
In afwijking van het eerste lid worden aan bewoners als vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 2°, van het Besluit Vlaamse Codex Wonen van 2021, met toepassing van artikel 5.187, eerste lid, van het Besluit Vlaamse Codex Wonen van 2021, de volgende bedragen toegekend voor uitbetalingen die worden aangevraagd vanaf 1 januari 2025:
EPC-label na renovatie zonder ventilatievoorzieningen met ventilatievoorzieningen
woning of collectief woongebouw A 5000 euro 6000 euro
B 3750 euro 4500 euro
C 2500 euro 3000 euro
wooneenheid A 3750 euro 4500 euro
B 2500 euro 3000 euro
In afwijking van het eerste en tweede lid worden aan bewoners als vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, met toepassing van artikel 5.187, eerste lid, van het Besluit Vlaamse Codex Wonen van 2021, en aan de verhuurders, vermeld in artikel 5.186, eerste lid, 8°, van het Besluit Vlaamse Codex Wonen van 2021, de volgende bedragen toegekend voor uitbetalingen die worden aangevraagd vanaf 1 januari 2025:
EPC-label na renovatie zonder ventilatievoorzieningen met ventilatievoorzieningen
woning of collectief woongebouw A 6000 euro 7000 euro
B 4500 euro 5250 euro
C 3000 euro 3500 euro
wooneenheid A 4500 euro 5250 euro
```

### flemish-energy-decree-2010 p-2f36d55dfde4a6ae2872574a (context by lk-c984fa50-667c-4e0b-946f-f8813a9f7a06)

```text
§4. Vanaf 1 januari 2021 kunnen geen nieuwe vouchers als vermeld in artikel 6.4.1/1/3, worden geactiveerd.
In afwijking van het eerste lid en van paragraaf 1 kunnen de aanvragers, vermeld in paragraaf 1, eerste lid, kiezen tussen de premie, vermeld in paragraaf 1, of de premie, vermeld in artikel 6.4.1/1/3, als al de volgende voorwaarden zijn vervuld:
1° de voucher, vermeld in artikel 6.4.1/1/3 is voor 1 januari 2021 nog niet geactiveerd;
2° de eerste eindfactuur voor de gedane investeringen heeft een datum vanaf 1 januari 2021 tot en met 31 december 2021;
3° de aanvragers- kunnen voor de eindfactuur, vermeld in punt 2°, een ondertekende bestelbon of ondertekende offerte voorleggen die dateert van vóór 1 januari 2021;
4° de aanvraag van de premie voor de investeringen die op de eindfactuur, vermeld in punt 2°, vermeld zijn, wordt ingediend voor 1 juli 2022.
De keuze van de aanvragers, vermeld in het paragraaf 1, eerste lid, is voor die woning, dat collectieve woongebouw of die wooneenheid onherroepelijk. Als de aanvrager kiest voor de premies, vermeld in artikel 6.4.1/1/3, blijft die woning, dat collectieve woongebouw of die wooneenheid onderworpen aan de daarbij van toepassing zijnde premievoorwaarden.
De minister kan nadere regels bepalen voor de wijze waarop aanvragers de elektriciteitsdistributienetbeheerder op de hoogte kunnen brengen van hun keuze en voor de bewijsdocumenten die vereist zijn.
```

### flemish-energy-decree-2010 p-dd23119c211f2b63494b31fe (cited by lk-c984fa50-667c-4e0b-946f-f8813a9f7a06)

```text
§5. De premies waarop de aanvraagprocedure uit dit artikel, zoals van kracht op 1 januari 2025, van toepassing is, kunnen worden aangevraagd tot en met 30 juni 2026.
```

### flemish-energy-decree-2010 p-4577b1a19432b7e0c57f1fbb (context by lk-c984fa50-667c-4e0b-946f-f8813a9f7a06)

```text
§1. Bij woongebouwen in gedwongen mede-eigendom waarvoor een vereniging van mede-eigenaars is opgericht komen de premies, vermeld in artikel 6.4.1/1/2, artikel 6.4.1/1/5 en artikel 6.4.1/1/6, toe aan:
1° de vereniging van mede-eigenaars, voor werkzaamheden aan gemeenschappelijke delen, waarbij de in artikel 6.4.1/1/2 vermelde maximumpremies per wooneenheid of niet-residentiële eenheid vermenigvuldigd worden met het aantal wooneenheden en niet-residentiële eenheden;
2° de individuele investeerder, voor werkzaamheden aan privatieve delen.
In afwijking van het eerste lid, 2°, kan de vereniging van mede-eigenaars in geval van een gezamenlijke investering, een gezamenlijke factuur en het schriftelijke akkoord van alle individuele investeerders, in hun naam en voor hun rekening, de premie-aanvraag indienen.
```

### flemish-energy-decree-2010-codex-2027-01-07 p-2ede9f1f7c2dd305722d99ff (context by lk-c984fa50-667c-4e0b-946f-f8813a9f7a06)

```text
Artikel 6.4.1/1/4. ( 01/01/2026 - ... )
```

### flemish-energy-decree-2010-codex-2027-01-07 p-30158154461be38e14223f34 (cited by lk-c984fa50-667c-4e0b-946f-f8813a9f7a06)

```text
§1. De elektriciteitsdistributienetbeheerder geeft vanaf 2021 aan aanvragers een premie voor de grondige energiebesparende werkzaamheden aan een woning, collectief woongebouw of wooneenheid. De voormelde aanvragers zijn voor de voormelde woning, het voormelde collectieve woongebouw of de voormelde wooneenheid uitgesloten van de premie, vermeld in artikel 6.4.1/1/3.
Aanvragers kunnen de premie, vermeld in het eerste lid, verkrijgen als al de volgende voorwaarden zijn vervuld:
1° de aanvrager beschikt over een energieprestatiecertificaat dat niet ouder is dan 2019 en dat dateert van ten laatste 31 december 2025, waaruit blijkt dat de woning of het collectieve woongebouw energielabel E of F had, of de wooneenheid een energielabel D, E of F had;
2° er is nog geen voucher, vermeld in artikel 6.4.1/1/3, geactiveerd;
3° de aanvrager is houder van een zakelijk recht verbonden aan de voormelde woning, het voormelde collectief woongebouw of de voormelde wooneenheid.
Binnen vijf jaar na de datum van het energieprestatiecertificaat, vermeld in het tweede lid, 1°, beschikt de aanvrager ook over een nieuw geldig energieprestatiecertificaat, opgemaakt vanaf 2 januari 2024. Voor energieprestatiecertificaten als vermeld in het tweede lid, 1°, die zijn opgemaakt in 2019 of 2020, begint de voormelde termijn te lopen vanaf 1 januari 2021.
Uit het nieuwe energieprestatiecertificaat, vermeld in het derde lid, blijkt minstens de volgende energetische verbetering:
1° voor een wooneenheid een energieprestatiecertificaat met minstens label B;
2° voor een woning of collectief woongebouw een energieprestatiecertificaat met minstens label C.
De aanvraag van de uitbetaling van de premie, vermeld in het eerste lid, wordt ingediend bij de elektriciteitsdistributiebeheerder uiterlijk binnen twaalf maanden nadat de termijn van vijf jaar, vermeld in het derde lid, is verstreken.
Voor elke woning, elk collectief woongebouw of elke wooneenheid kan maar één aanvraag als vermeld in het vijfde lid, worden ingediend en de voormelde aanvraag blijft verbonden aan de woning, het collectieve woongebouw of de wooneenheid.
Als een aanvrager als vermeld in het eerste lid, achtereenvolgens verschillende geldige energieprestatiecertificaten met opeenvolgende labelverbeteringen voorlegt gedurende de periode, vermeld in het vierde lid, wordt na de uitbetaling van een eerdere premie als bijkomende premie alleen het verschil tussen de premie voor het label waarvoor al een premie is uitbetaald, en de premie die gekoppeld is aan het nieuw bereikte label, vermeld in het vijfde lid, uitbetaald, waarbij dat laatste label altijd beter moet zijn dan het vorige bereikte label.
De minister kan nadere regels bepalen voor de manier waarop de premie kan worden aangevraagd en de bewijsstukken die worden vereist.
```

### flemish-energy-decree-2010-codex-2027-01-07 p-ac55ea6b76eaaa0d60342e72 (context by lk-c984fa50-667c-4e0b-946f-f8813a9f7a06)

```text
§2. Voor uitbetalingen van premies als vermeld in paragraaf 1, die worden aangevraagd vanaf 1 januari 2025, worden de volgende bedragen toegekend aan de aanvrager:
EPC-label na renovatie zonder ventilatievoorzieningen met ventilatievoorzieningen
woning of collectief woongebouw A 4000 euro 5000 euro
B 3000 euro 3750 euro
C 2000 euro 2500 euro
wooneenheid A 3000 euro 3750 euro
B 2000 euro 2500 euro
In afwijking van het eerste lid worden aan bewoners als vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 2°, van het Besluit Vlaamse Codex Wonen van 2021, met toepassing van artikel 5.187, eerste lid, van het Besluit Vlaamse Codex Wonen van 2021, de volgende bedragen toegekend voor uitbetalingen die worden aangevraagd vanaf 1 januari 2025:
EPC-label na renovatie zonder ventilatievoorzieningen met ventilatievoorzieningen
woning of collectief woongebouw A 5000 euro 6000 euro
B 3750 euro 4500 euro
C 2500 euro 3000 euro
wooneenheid A 3750 euro 4500 euro
B 2500 euro 3000 euro
In afwijking van het eerste en tweede lid worden aan bewoners als vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, met toepassing van artikel 5.187, eerste lid, van het Besluit Vlaamse Codex Wonen van 2021, en aan de verhuurders, vermeld in artikel 5.186, eerste lid, 8°, van het Besluit Vlaamse Codex Wonen van 2021, de volgende bedragen toegekend voor uitbetalingen die worden aangevraagd vanaf 1 januari 2025:
EPC-label na renovatie zonder ventilatievoorzieningen met ventilatievoorzieningen
woning of collectief woongebouw A 6000 euro 7000 euro
B 4500 euro 5250 euro
C 3000 euro 3500 euro
wooneenheid A 4500 euro 5250 euro
```

### flemish-single-desk-premiums-decree-2022-02-04 p-5dee4fb58c51edc71683b352 (context by lk-c984fa50-667c-4e0b-946f-f8813a9f7a06)

```text
Art. 49. Artikel 48 van dit besluit wordt opgeheven.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-e8e046a2d64c8cee7989f67d (cited by lk-c984fa50-667c-4e0b-946f-f8813a9f7a06)

```text
Art. 50. De volgende regelgevende teksten treden in werking op 1 juli 2022:
1° het decreet van 19 november 2021 tot wijziging van het Energiedecreet van 8 mei 2009 en de Vlaamse Codex Wonen van 2021;
2° dit besluit, met uitzondering van de artikelen 11 en 21, die in werking treden op een datum die de minister, bevoegd voor de Energie, vaststelt en de artikelen 37, 38, 39, 40, 41 en 42 en 49 die in werking treden op een datum die de minister, bevoegd voor het woonbeleid, vaststelt.
(NOTA : Inwerkingtreding van artikel 37 ; 38 ; 39 ; 40 ; 41 ; 42 ; 49 vastgesteld op 01-07-2022 door MB 2022-06-28/02, art. 10)
```

### flemish-single-desk-premiums-decree-2022-02-04 p-fc021088388a47010cf84a45 (context by lk-c984fa50-667c-4e0b-946f-f8813a9f7a06)

```text
Art. 51. De Vlaamse minister, bevoegd voor de energie, en de Vlaamse minister, bevoegd voor het woonbeleid, zijn ieder wat hem of haar betreft, belast met de uitvoering van dit besluit.
```

### flemish-energy-decree-2010 p-f3d9a55f22243775d9f06ad2 (context by lk-c984fa50-667c-4e0b-946f-f8813a9f7a06)

```text
§2. Met behoud van de toepassing van paragraaf 1 behouden de kortingsbonnen, vermeld in artikel 6.4.1/4, die vóór 1 januari 2026 zijn aangevraagd of uitgegeven, hun geldigheid voor de duur en voor de huishoudtoestellen waarvoor ze zijn uitgegeven.
```

### flemish-energy-decree-2010 p-c7dbdbb58b2a29136d983994 (cited by lk-c984fa50-667c-4e0b-946f-f8813a9f7a06)

```text
Voor de labelpremies die zijn geactiveerd vóór 1 januari 2025, en waarop conform artikel 112 van het besluit van de Vlaamse Regering van 16 juni 2023 tot wijziging van het besluit van de Vlaamse Regering van 8 december 2006 betreffende het onderhoud en het nazicht van centrale stooktoestellen voor de verwarming van gebouwen of voor de aanmaak van warm verbruikswater, het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het Energiebesluit van 19 november 2010 en het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning de aanvraagprocedure uit artikel 6.4.1/1/4, zoals van kracht vóór 1 januari 2025, van toepassing blijft, kan de geactiveerde labelpremie voor uitbetaling worden aangevraagd als de aanvraag tot uitbetaling wordt ingediend binnen de zes maanden nadat de termijn van vijf jaar na de datum van het energieprestatiecertificaat, vermeld in artikel 6.4.1/1/4, §1, vierde lid, van dit besluit, zoals van kracht op 31 december 2024, op basis waarvan de labelpremie is geactiveerd, is verstreken, en niet later dan 30 juni 2030.
```

### flemish-energy-decree-2010 p-886b53ddda773f4987b49279 (context by lk-c984fa50-667c-4e0b-946f-f8813a9f7a06)

```text
Het VEKA heeft als missie de motor te zijn van het Vlaams energie- en klimaatbeleid.
```

### flemish-energy-decree-2010-codex-2027-01-07 p-29d8f0eac7c9b368da6b28cf (context by lk-c984fa50-667c-4e0b-946f-f8813a9f7a06)

```text
§2. Met behoud van de toepassing van paragraaf 1 behouden de kortingsbonnen, vermeld in artikel 6.4.1/4, die vóór 1 januari 2026 zijn aangevraagd of uitgegeven, hun geldigheid voor de duur en voor de huishoudtoestellen waarvoor ze zijn uitgegeven.
```

### flemish-energy-decree-2010-codex-2027-01-07 p-276c9d92dfb5324d130d20cc (cited by lk-c984fa50-667c-4e0b-946f-f8813a9f7a06)

```text
Artikel 12.3.39. ( 01/01/2026 - ... )
Voor de labelpremies die zijn geactiveerd vóór 1 januari 2025, en waarop conform artikel 112 van het besluit van de Vlaamse Regering van 16 juni 2023 tot wijziging van het besluit van de Vlaamse Regering van 8 december 2006 betreffende het onderhoud en het nazicht van centrale stooktoestellen voor de verwarming van gebouwen of voor de aanmaak van warm verbruikswater, het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het Energiebesluit van 19 november 2010 en het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning de aanvraagprocedure uit artikel 6.4.1/1/4, zoals van kracht vóór 1 januari 2025, van toepassing blijft, kan de geactiveerde labelpremie voor uitbetaling worden aangevraagd als de aanvraag tot uitbetaling wordt ingediend binnen de zes maanden nadat de termijn van vijf jaar na de datum van het energieprestatiecertificaat, vermeld in artikel 6.4.1/1/4, §1, vierde lid, van dit besluit, zoals van kracht op 31 december 2024, op basis waarvan de labelpremie is geactiveerd, is verstreken, en niet later dan 30 juni 2030.
```

### flemish-energy-decree-2010-codex-2027-01-07 p-5b0d27c44800991c99f9c18b (context by lk-c984fa50-667c-4e0b-946f-f8813a9f7a06)

```text
HOOFDSTUK IV. Slotbepalingen (... - ...)
```

