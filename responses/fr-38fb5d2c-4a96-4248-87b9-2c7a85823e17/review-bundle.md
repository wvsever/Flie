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
  "seconds": 11.7,
  "detail": "run by the remote factory executor at 133890c77699aba9ad5a6b1ac18b712437e467ea"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.2,
  "detail": "run by the remote factory executor at 133890c77699aba9ad5a6b1ac18b712437e467ea"
 }
]
```

## lk-7f2f0cab-1e65-4283-b610-ae50d6195315

- inputSha256: `e5f08f4ed004b9edee6d8bcfc9023ce6cb6fd996f3a9f399270b331e252ae0df`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-47b41c6dcc4cef7f7b796aea (context), flemish-vlarem-ii-1995/p-9d383e2397d2f6602ebad21a (cited), flemish-vlarem-ii-1995/p-36e238dc91ad289c98f8ff58 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-50e04f7371e59ac42b4124d5 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-086da9c2894b8eb6b5934cb3 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-01afb5af31d38be8da93c559 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-59d3933244af80437ad06d9b (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-51bbddf11ef40c0360f1cb2d (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-814a94a09a6922dd4e00b772 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7f2f0cab-1e65-4283-b610-ae50d6195315","kind":"obligation","title":"VLAREM II art. 6.8.1.2, third subparagraph (Part 6, chapter 6.8, section 6.8.1; wording from 26 November 2022, unchanged in the Codex copy of 13 December 2026): for fixed refrigeration installations and heat pumps using fluorinated greenhouse gases or ozone-depleting substances that are not classified establishments, the operations before a refrigeration installation or heat pump is put into service are carried out in accordance with EN 378 or an equivalent code of good practice; hermetically sealed systems of 500 W or less installed motive power are excluded from the chapter","jurisdiction":"BE-VLG","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9d383e2397d2f6602ebad21a","versionStart":"2022-11-26","quote":"Dit artikel is van toepassing op vast opgestelde koelinstallaties en warmtepompen die gebruikmaken van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen. De bepalingen van dit hoofdstuk zijn niet van toepassing op hermetisch gesloten koelsystemen met een geïnstalleerde drijfkracht van 500 W of minder."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9d383e2397d2f6602ebad21a","versionStart":"2022-11-26","quote":"De handelingen, voorafgaand aan de ingebruikname van een koelinstallatie of een warmtepomp, worden uitgevoerd conform de bepalingen van de norm EN 378 of een gelijkwaardige code van goede praktijk."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-086da9c2894b8eb6b5934cb3","quote":"DEEL 6 MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-51bbddf11ef40c0360f1cb2d","quote":"HOOFDSTUK 6.8. NIET INGEDEELDE INSTALLATIES MET BETREKKING TOT GEFLUOREERDE BROEIKASGASSEN OF OZONLAAGAFBREKENDE STOFFEN"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-51bbddf11ef40c0360f1cb2d","quote":"Afdeling 6.8.1. Niet-ingedeelde stationaire koelinstallaties"},{"sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-51bbddf11ef40c0360f1cb2d","quote":"[en warmtepompen (ing. BVR 24 juni 2022, art. 39, I: 26 november 2022)]","id":"e6"}],"actor":{"text":"Persons carrying out the operations before a non-classified fixed refrigeration installation or heat pump with fluorinated greenhouse gases or ozone-depleting substances is put into service. The subparagraph is worded in the passive voice and does not say whether the duty rests on the installer, the operator or the owner.","evidenceIds":["e1","e2"]},"action":{"text":"Carry out the operations preceding the putting into service of a refrigeration installation or heat pump in accordance with standard EN 378 or an equivalent code of good practice.","evidenceIds":["e2"]},"conditions":[{"text":"Applies to fixed refrigeration installations and heat pumps using fluorinated greenhouse gases or ozone-depleting substances, within Part 6 (environmental conditions for non-classified establishments), chapter 6.8 and section 6.8.1 (non-classified stationary refrigeration installations and heat pumps).","evidenceIds":["e1","e3","e4","e5"]}],"exceptions":[{"text":"The chapter does not apply to hermetically sealed refrigeration systems with installed motive power of 500 W or less.","evidenceIds":["e1"]}],"timing":[{"text":"Before the putting into service of the installation. Wording of art. 6.8.1.2 in force from 26 November 2022. Heat pumps were added to the heading of section 6.8.1 by the government decree of 24 June 2022, art. 39, from 26 November 2022; the section was inserted by the government decree of 18 March 2016, art. 165, from 5 September 2016. The earlier wording of art. 6.8.1.2 and any transitional rule for heat pumps installed before 26 November 2022 are not archived and stay unknown.","evidenceIds":["e2","e1","e5","e6"]}],"quantities":[{"text":"Exclusion threshold: 500 W installed motive power.","evidenceIds":["e1"]}],"limitations":["Scope: the article sits in Part 6 of VLAREM II (non-classified establishments), chapter 6.8, section 6.8.1. A refrigeration installation or heat pump that is a classified establishment falls under Part 5, art. 5.16.3.3, instead; whether a given installation is classified depends on the classification list (subrubric 16.3), which was not read for this record.","EN 378 is a technical standard that is not archived; which edition is meant, which operations before commissioning it covers and what counts as an equivalent code of good practice are not stated and stay unknown.","The other rules of art. 6.8.1.2 are stated separately: the CFC and halon prohibition in lk-ab06291e-62fb-4c21-a646-8309e070764b and the application of conditions of art. 5.16.3.3 in lk-d21f2907-e579-4274-b4ee-6bf044251d45 (among them the maintenance to EN 378 of § 3, stated in lk-321b50e7-4590-42b1-a1cf-13bb53df0368). Who may install such an installation (recognised refrigeration technician and company under art. 6.8.1.1) is stated in lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69.","Archived Codex Vlaanderen consolidations of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…, and flemish-vlarem-ii-1995-codex-2026-12-13, SHA-256 7745d8da…), plain text without version IDs; the article heading gives 26 November 2022 as the start date of the archived wording of art. 6.8.1.2, and the 13 December 2026 table of contents shows it still in that version. The part, chapter and section headings come from that table of contents. Earlier wordings of art. 6.8.1.2 are not archived and later amendments were not verified against the Belgian Official Gazette.","LR5 improvement 2026-12-16: split from lk-14e59202-e1ac-4b42-819b-5a57e5f78cdd after the MAJOR ATOMICITY finding of both blind Opus final reviews of package lp-67babae5559c7b8e22039ece (sessions run-lr5-opus-w16-g6-fa and -fb): stated the pre-commissioning duty of the third subparagraph as its own obligation, with the same section scope and 500 W chapter exclusion.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions or exceptions, and applicability to a given company, site or installation (classification in the VLAREM I list, permit conditions) was not checked."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-14e59202-e1ac-4b42-819b-5a57e5f78cdd","evidenceIds":["e2"],"note":"Atomic successor: the pre-commissioning duty under EN 378 or an equivalent code of art. 6.8.1.2, third subparagraph."}]}
```

## lk-888c10a9-06e1-4eb8-9588-5aaf3ae5c2b2

- inputSha256: `cbc3043290755e1bcb7cbedf400b43f7defb8bd92b92e5c23ac8531dfa3f9e59`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-91d68568c345d21405d3046f (context), flemish-vlarel-2010/p-2c390905117a6255981c1902 (cited), flemish-vlarel-2010/p-5b20cf43ad91d55180370518 (cited), flemish-vlarel-2010/p-4e30776d889927fab9d82cd4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-888c10a9-06e1-4eb8-9588-5aaf3ae5c2b2","kind":"obligation","title":"VLAREL art. 53/7, 5° (wording from 26 November 2022): a recognised refrigeration company shows on request the equipment used to carry out the work covered by the recognition","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-2c390905117a6255981c1902","versionStart":"2022-11-26","quote":"Het erkende koeltechnisch bedrijf, vermeld in artikel 6, 7°, b) :"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-2c390905117a6255981c1902","versionStart":"2022-11-26","quote":"ART 53/7. (vanaf 2022-11-26)"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-5b20cf43ad91d55180370518","versionStart":"2022-11-26","quote":"5° toont op verzoek het materiaal dat gebruikt wordt bij de uitvoering van de werkzaamheden met betrekking tot de erkenning;"}],"actor":{"text":"A recognised refrigeration company (VLAREL art. 6, 7°, b)).","evidenceIds":["e1"]},"action":{"text":"Show on request the equipment used in carrying out the work covered by the recognition.","evidenceIds":["e3"]},"conditions":[{"text":"Trigger: a request to see the equipment.","evidenceIds":["e3"]}],"timing":[{"text":"Wording from 26 November 2022, shown without an end date in the archived consolidation.","evidenceIds":["e2"]}],"limitations":["Point 5° does not say who may make the request or within what time the equipment must be shown; both are UNKNOWN.","The parallel duty of the recognised refrigeration technician is in lk-e42e3712-a434-4791-9bef-c9c32a96ee9d (art. 40/1).","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading gives the start date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","LR5 improvement 2026-12-23: split from the compound record lk-d89a8541-85ce-4798-be44-40a4ed608cc7, after the ATOMICITY findings of claude-20261223-rv947 and run-lr5-opus-w16-51f5-a and -b; states only the duty of art. 53/7, 5°, to show equipment on request. Not yet independently reviewed.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-d89a8541-85ce-4798-be44-40a4ed608cc7","evidenceIds":["e3"],"note":"Atomic successor: the duty of art. 53/7, 5°, to show equipment on request."}]}
```

## lk-d21f2907-e579-4274-b4ee-6bf044251d45

- inputSha256: `fba7750ffd457839db0ae6c30a13a0871cdeb92936758feaa3419aa56dec72dd`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-47b41c6dcc4cef7f7b796aea (context), flemish-vlarem-ii-1995/p-9d383e2397d2f6602ebad21a (cited), flemish-vlarem-ii-1995/p-36e238dc91ad289c98f8ff58 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-50e04f7371e59ac42b4124d5 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-086da9c2894b8eb6b5934cb3 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-01afb5af31d38be8da93c559 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-59d3933244af80437ad06d9b (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-51bbddf11ef40c0360f1cb2d (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-814a94a09a6922dd4e00b772 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d21f2907-e579-4274-b4ee-6bf044251d45","kind":"reference","title":"VLAREM II art. 6.8.1.2, fourth subparagraph (Part 6, chapter 6.8, section 6.8.1; wording from 26 November 2022, unchanged in the Codex copy of 13 December 2026): the conditions of art. 5.16.3.3, § 3, 1°, 2° and 3°, and §§ 4 to 8, written for classified refrigeration installations and heat pumps, also apply to fixed refrigeration installations and heat pumps using fluorinated greenhouse gases or ozone-depleting substances that are not classified establishments; hermetically sealed systems of 500 W or less installed motive power are excluded from the chapter","jurisdiction":"BE-VLG","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9d383e2397d2f6602ebad21a","versionStart":"2022-11-26","quote":"Dit artikel is van toepassing op vast opgestelde koelinstallaties en warmtepompen die gebruikmaken van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen. De bepalingen van dit hoofdstuk zijn niet van toepassing op hermetisch gesloten koelsystemen met een geïnstalleerde drijfkracht van 500 W of minder."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9d383e2397d2f6602ebad21a","versionStart":"2022-11-26","quote":"De voorwaarden, vermeld in artikel 5.16.3.3, § 3, 1°, 2° en 3°, en § 4 tot en met § 8, gelden ook voor de koelinstallaties en warmtepompen, vermeld in dit artikel."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-086da9c2894b8eb6b5934cb3","quote":"DEEL 6 MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-51bbddf11ef40c0360f1cb2d","quote":"HOOFDSTUK 6.8. NIET INGEDEELDE INSTALLATIES MET BETREKKING TOT GEFLUOREERDE BROEIKASGASSEN OF OZONLAAGAFBREKENDE STOFFEN"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-51bbddf11ef40c0360f1cb2d","quote":"Afdeling 6.8.1. Niet-ingedeelde stationaire koelinstallaties"},{"sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-51bbddf11ef40c0360f1cb2d","quote":"[en warmtepompen (ing. BVR 24 juni 2022, art. 39, I: 26 november 2022)]","id":"e6"}],"actor":{"text":"Those to whom the referred conditions of art. 5.16.3.3 are addressed (for example the operator or the refrigeration technician), in relation to non-classified fixed refrigeration installations and heat pumps with fluorinated greenhouse gases or ozone-depleting substances; the fourth subparagraph itself names no addressee.","evidenceIds":["e1","e2"]},"action":{"text":"Apply also to these non-classified installations the conditions of art. 5.16.3.3, § 3, 1°, 2° and 3°, and § 4 to § 8, as they read for classified installations.","evidenceIds":["e2"]},"conditions":[{"text":"Applies to fixed refrigeration installations and heat pumps using fluorinated greenhouse gases or ozone-depleting substances, within Part 6 (environmental conditions for non-classified establishments), chapter 6.8 and section 6.8.1 (non-classified stationary refrigeration installations and heat pumps).","evidenceIds":["e1","e3","e4","e5"]}],"exceptions":[{"text":"The chapter does not apply to hermetically sealed refrigeration systems with installed motive power of 500 W or less.","evidenceIds":["e1"]}],"timing":[{"text":"Wording of art. 6.8.1.2 in force from 26 November 2022. Heat pumps were added to the heading of section 6.8.1 by the government decree of 24 June 2022, art. 39, from 26 November 2022; the section was inserted by the government decree of 18 March 2016, art. 165, from 5 September 2016. The earlier wording of art. 6.8.1.2 and any transitional rule for heat pumps installed before 26 November 2022 are not archived and stay unknown.","evidenceIds":["e1","e5","e6"]}],"quantities":[{"text":"Exclusion threshold of the chapter: 500 W installed motive power.","evidenceIds":["e1"]}],"limitations":["Scope: the article sits in Part 6 of VLAREM II (non-classified establishments), chapter 6.8, section 6.8.1. A refrigeration installation or heat pump that is a classified establishment falls under Part 5, art. 5.16.3.3, instead; whether a given installation is classified depends on the classification list (subrubric 16.3), which was not read for this record.","The referred conditions are not restated here. They are stated, for classified installations and in the version of art. 5.16.3.3 from 1 January 2026, in lk-321b50e7-4590-42b1-a1cf-13bb53df0368 (§ 3, 1° to 3°), lk-3cafab6c-90ac-4aef-88d0-c70ead473425 (§ 4), lk-94773bfd-06e6-45ec-9a88-d008cbffba75, lk-329ab7d4-00d2-4e42-ab5d-eb91b83ec40c, lk-54de26cc-088c-43b7-b6b8-b680987aed2c and lk-4842f531-8386-4146-a8c2-76902ec7fce5 (§ 6, first to fourth paragraph), lk-d495f9ac-3a55-40f1-bb54-441650587db0 (§ 7) and lk-f6e1e4a4-e269-4471-8ecb-80a4d540aa8e, lk-eaafb8e6-ac1d-4a12-b0be-8fac8ab049ab and lk-96ef0b55-8f1c-4008-9b28-1c65e9c12e00 (§ 8, 1° to 3°); § 5 (scope of the leak-loss rules) is stated within the § 6 to § 8 records. The referred paragraphs keep their own scope limits (for example § 5 for the leak-loss rules of §§ 6 to 8), stated in those records. The § 6 to § 8 records already name art. 6.8.1.2 as extending them to non-classified installations; the § 3 and § 4 records do not.","Art. 6.8.1.3 (version from 5 September 2016) separately makes art. 5.16.3.3, § 3, 4°, apply to non-classified stationary refrigeration installations (its text names refrigeration installations, not heat pumps); that condition is stated for classified installations in lk-e4f5b18a-6b0f-467b-bdd8-a75b78f63d09 and is not part of this record.","The other rules of art. 6.8.1.2 are stated separately: the CFC and halon prohibition in lk-ab06291e-62fb-4c21-a646-8309e070764b and the pre-commissioning duty under EN 378 in lk-7f2f0cab-1e65-4283-b610-ae50d6195315.","Archived Codex Vlaanderen consolidations of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…, and flemish-vlarem-ii-1995-codex-2026-12-13, SHA-256 7745d8da…), plain text without version IDs; the article heading gives 26 November 2022 as the start date of the archived wording of art. 6.8.1.2, and the 13 December 2026 table of contents shows it still in that version. The part, chapter and section headings come from that table of contents. Earlier wordings of art. 6.8.1.2 are not archived and later amendments were not verified against the Belgian Official Gazette.","LR5 improvement 2026-12-16: split from lk-14e59202-e1ac-4b42-819b-5a57e5f78cdd after the MAJOR ATOMICITY finding of both blind Opus final reviews of package lp-67babae5559c7b8e22039ece (sessions run-lr5-opus-w16-g6-fa and -fb): stated the cross-application of art. 5.16.3.3 of the fourth subparagraph as its own reference record pointing to the existing records for the referred conditions (the earlier pointers to lk-68f85964-85b2-47c2-a1dc-4609a8572c8a and lk-d3995bd6-89c7-472d-8cc4-736711bbdc88 now go to their successors) and noted art. 6.8.1.3 (minor COVERAGE finding).","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions or exceptions, and applicability to a given company, site or installation (classification in the VLAREM I list, permit conditions) was not checked."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-14e59202-e1ac-4b42-819b-5a57e5f78cdd","evidenceIds":["e2"],"note":"Atomic successor: the application of art. 5.16.3.3, § 3, 1° to 3°, and §§ 4 to 8, to non-classified installations (art. 6.8.1.2, fourth subparagraph)."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-47b41c6dcc4cef7f7b796aea (context by lk-7f2f0cab-1e65-4283-b610-ae50d6195315, lk-d21f2907-e579-4274-b4ee-6bf044251d45)

```text
ART 6.8.1.1. (vanaf 2022-11-26)
De volgende werkzaamheden aan stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen mogen alleen uitgevoerd worden door een erkende koeltechnicus als vermeld in artikel 6, 2°, e), van het VLAREL, die in het bezit is van een certificaat van de overeenkomstige categorie :
1° installatie, onderhoud, reparatie en buitendienststelling;
2° controles op lekkage van koelinstallaties of warmtepompen als vermeld in artikel 4 van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van Verordening (EG) nr. 842/2006 en artikel 23 van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen;
3° terugwinning van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen.
Voor de installatie, het onderhoud, de reparatie of de buitendienststelling van stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen is het bedrijf waar de koeltechnicus werkt, erkend als koeltechnisch bedrijf als vermeld in artikel 6, 7°, b), van het VLAREL.
Het eerste lid is niet van toepassing, wat stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen betreft, op een persoon die in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen voor de betreffende categorie, vermeld in artikel 17/1, 2°, van het VLAREL, op voorwaarde dat hij de werkzaamheden uitvoert onder toezicht van een erkende koeltechnicus die houder is van een certificaat van de betreffende categorie en die de volledige verantwoordelijkheid draagt voor de correcte uitvoering van de werkzaamheden. Deze vrijstelling van erkenningsverplichting is gedurende maximaal twee jaar, te rekenen vanaf de datum van inschrijving voor de opleiding, toegestaan en vervalt indien de persoon een erkenning als koeltechnicus voor de betreffende categorie als vermeld in artikel 6, 2°, e), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs van inschrijving voor.
Het eerste lid is niet van toepassing op een persoon die de werkzaamheden uitvoert aan koelinstallaties of warmtepompen die gefluoreerde broeikasgassen maar geen ozonlaagafbrekende stoffen bevatten, en die voldoet aan de voorwaarde, vermeld in artikel 3, lid 3, van de uitvoeringsverordening (EU) 2015/2067 van de Commissie van 17 november 2015 tot vaststelling, ingevolge Verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning voor de certificering van natuurlijke personen betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur en koeleenheden op koelwagens en koelaanhangwagens die gefluoreerde broeikasgassen bevatten, en voor de certificering van bedrijven betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur die gefluoreerde broeikasgassen bevat.
Het eerste lid is niet van toepassing op een persoon die ozonlaagafbrekende stoffen maar geen gefluoreerde broeikasgassen terugwint uit koelinstallaties of warmtepompen met een nominale koelmiddelinhoud van minder dan drie kilogram, op voorwaarde dat de persoon een gepaste opleiding heeft gevolgd en dat kan bewijzen met een diploma of getuigschrift. De opleiding behandelt ten minste de onderwerpen, vermeld in de bijlage bij uitvoeringsverordening (EU) 2015/2067, over de terugwinning van ozonlaagafbrekende stoffen. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs daarvan voor.
Het eerste lid is eveneens niet van toepassing op fabricage- en reparatieactiviteiten op vestigingsplaatsen van de fabrikant voor stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen.
```

### flemish-vlarem-ii-1995 p-9d383e2397d2f6602ebad21a (cited by lk-7f2f0cab-1e65-4283-b610-ae50d6195315, lk-d21f2907-e579-4274-b4ee-6bf044251d45)

```text
ART 6.8.1.2. (vanaf 2022-11-26)
Dit artikel is van toepassing op vast opgestelde koelinstallaties en warmtepompen die gebruikmaken van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen. De bepalingen van dit hoofdstuk zijn niet van toepassing op hermetisch gesloten koelsystemen met een geïnstalleerde drijfkracht van 500 W of minder.
Het is verboden chloorfluorkoolstoffen en halonen aan te wenden in of voorhanden te houden voor koelinstallaties en warmtepompen.
De handelingen, voorafgaand aan de ingebruikname van een koelinstallatie of een warmtepomp, worden uitgevoerd conform de bepalingen van de norm EN 378 of een gelijkwaardige code van goede praktijk.
De voorwaarden, vermeld in artikel 5.16.3.3, § 3, 1°, 2° en 3°, en § 4 tot en met § 8, gelden ook voor de koelinstallaties en warmtepompen, vermeld in dit artikel.
```

### flemish-vlarem-ii-1995 p-36e238dc91ad289c98f8ff58 (context by lk-7f2f0cab-1e65-4283-b610-ae50d6195315, lk-d21f2907-e579-4274-b4ee-6bf044251d45)

```text
ART 6.13.1.1. (vanaf 2022-12-12)
Dit hoofdstuk is van toepassing op de volgende inrichtingen:
1° verplaatsbare transformatoren met een individueel nominaal vermogen van 100 kVA of meer die opgesteld zijn op een bouwplaats voor de uitvoering van eigenlijke bouw-, sloop- of wegenwerken;
2° andere transformatoren dan de transformatoren, vermeld in punt 1°, met een individueel nominaal vermogen van 100 kVA tot en met 1000 kVA;
3° vast opgestelde batterijen waarvan het product van de capaciteit, uitgedrukt in Ah, met de klemspanning, uitgedrukt in V, meer bedraagt dan 10.000;
4° vaste inrichtingen (laadpalen en dergelijke) met een geïnstalleerd totaal vermogen van meer dan 10 kW voor het laden van batterijen, al dan niet als onderdeel van een voertuig;
5° vast opgestelde motoren met een nominaal thermisch ingangsvermogen van minder dan 1 MW die minder dan 100 bedrijfsuren per kalenderjaar in bedrijf zijn en die noodgeneratoren of bluswaterpompen aandrijven.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-50e04f7371e59ac42b4124d5 (context by lk-7f2f0cab-1e65-4283-b610-ae50d6195315, lk-d21f2907-e579-4274-b4ee-6bf044251d45)

```text
5bis.19.8.4.12.3. (01/10/2019 - ...)
Subafdeling 5bis.19.8.4.13. Stookinstallaties
Algemeen
5bis.19.8.4.13.1.
5bis.19.8.4.13.1. (01/10/2019 - ...)
5bis.19.8.4.13.2.
5bis.19.8.4.13.2. (01/10/2019 - ...)
Stookinstallaties gevoed met vloeibare brandstoffen
5bis.19.8.4.13.3.
5bis.19.8.4.13.3. (01/10/2019 - ...)
Stookinstallaties gevoed met gasvormige brandstoffen
5bis.19.8.4.13.4.
5bis.19.8.4.13.4. (01/10/2019 - ...)
Meetverplichtingen
5bis.19.8.4.13.5.
5bis.19.8.4.13.5. (01/10/2019 - ...)
Subafdeling 5bis.19.8.4.14. Motoren met inwendige verbranding behorende bij elektrische noodgroep
5bis.19.8.4.14.1.
5bis.19.8.4.14.1. (01/10/2019 - ...)
Gasmotoren
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-086da9c2894b8eb6b5934cb3 (cited by lk-7f2f0cab-1e65-4283-b610-ae50d6195315, lk-d21f2907-e579-4274-b4ee-6bf044251d45)

```text
5bis.19.8.4.14.2.
5bis.19.8.4.14.2. (01/10/2019 - ...)
Dieselmotoren
5bis.19.8.4.14.3.
5bis.19.8.4.14.3. (01/10/2019 - ...)
Subafdeling 5bis.19.8.4.15. Elektrische installatie behorende bij elektrische noodgroep
5bis.19.8.4.15.1.
5bis.19.8.4.15.1. (01/10/2019 - ...)
5bis.19.8.4.15.2.
5bis.19.8.4.15.2. (01/10/2019 - ...)
5bis.19.8.4.15.3.
5bis.19.8.4.15.3. (01/10/2019 - ...)
DEEL 6 MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN
HOOFDSTUK 6.1. TOEPASSINGSGEBIED VAN DE MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN
6.1.0.1.
6.1.0.1. (23/02/2017 - ...)
6.1.0.2.
6.1.0.2. (01/01/2019 - ...)
6.1.0.3.
6.1.0.3. (25/06/2009 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-01afb5af31d38be8da93c559 (context by lk-7f2f0cab-1e65-4283-b610-ae50d6195315, lk-d21f2907-e579-4274-b4ee-6bf044251d45)

```text
HOOFDSTUK 6.2. BEHEERSING VAN OPPERVLAKTEWATERVERONTREINIGING
Afdeling 6.2.1. [... (opgeh. BVR 23 december 2011, art. 197, I: 31 maart 2012)]
6.2.1.1.
6.2.1.1. (31/03/2012 - ...)
6.2.1.2.
6.2.1.2. (... - ...)
6.2.1.2. (... - ...)
6.2.1.3.
6.2.1.3. (31/03/2012 - ...)
6.2.1.4.
6.2.1.4. (31/03/2012 - ...)
Afdeling 6.2.2. Niet-ingedeelde lozingen van hemelwater, van bemalingswater, van huishoudelijk afvalwater afkomstig van woongelegenheden en van huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, [met een debiet van maximaal 600 m3/jaar (verv. BVR 23 december 2011, art. 198, I: 31 maart 2012)] in een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld
Subafdeling 6.2.2.1. Algemeen
6.2.2.1.1.
6.2.2.1.1. (04/10/2014 - ...)
6.2.2.1.2.
6.2.2.1.2. (08/04/2025 - ...)
Subafdeling 6.2.2.2. De lozing van huishoudelijk afvalwater in het centrale gebied of het collectief geoptimaliseerde buitengebied
6.2.2.2.1.
6.2.2.2.1. (05/09/2016 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-59d3933244af80437ad06d9b (context by lk-7f2f0cab-1e65-4283-b610-ae50d6195315, lk-d21f2907-e579-4274-b4ee-6bf044251d45)

```text
6.5.6.2. (01/01/2011 - ...)
6.5.6.3.
6.5.6.3. (03/05/2013 - ...)
6.5.6.4.
6.5.6.4. (03/05/2013 - ...)
6.5.6.5.
6.5.6.5. (01/01/2011 - ...)
6.5.6.6.
6.5.6.6. (01/01/2011 - ...)
Afdeling 6.5.7. Voorwaarden voor bestaande houders
6.5.7.1.
6.5.7.1. (01/01/2025 - ...)
6.5.7.2.
6.5.7.2. (01/01/2025 - ...)
HOOFDSTUK 6.6. NIET-INGEDEELDE INRICHTINGEN VOOR VERWARMING VAN GEBOUWEN
6.6.0.1.
6.6.0.1. (03/05/2013 - ...)
6.6.0.2.
6.6.0.2. (03/05/2013 - ...)
[HOOFDSTUK 6.7. NIET INGEDEELDE MUZIEKACTIVITEITEN]
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-51bbddf11ef40c0360f1cb2d (cited by lk-7f2f0cab-1e65-4283-b610-ae50d6195315, lk-d21f2907-e579-4274-b4ee-6bf044251d45)

```text
6.7.1.
6.7.1. (01/01/2013 - ...)
6.7.2.
6.7.2. (01/01/2013 - ...)
6.7.3.
6.7.3. (04/10/2014 - ...)
6.7.4.
6.7.4. (04/10/2014 - ...)
[HOOFDSTUK 6.8. NIET INGEDEELDE INSTALLATIES MET BETREKKING TOT GEFLUOREERDE BROEIKASGASSEN OF OZONLAAGAFBREKENDE STOFFEN (verv. BVR 18 maart 2016, art. 165, I: 5 september 2016)]
6.8.0.
6.8.0. (05/09/2016 - ...)
6.8.1.
6.8.1. (05/09/2016 - ...)
6.8.2.
6.8.2. (03/05/2013 - ...)
6.8.3.
6.8.3. (03/05/2013 - ...)
[Afdeling 6.8.1. Niet-ingedeelde stationaire koelinstallaties (ing. BVR 18 maart 2016, art. 165, I: 5 september 2016)][en warmtepompen (ing. BVR 24 juni 2022, art. 39, I: 26 november 2022)]
6.8.1.1.
6.8.1.1. (26/11/2022 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-814a94a09a6922dd4e00b772 (context by lk-7f2f0cab-1e65-4283-b610-ae50d6195315, lk-d21f2907-e579-4274-b4ee-6bf044251d45)

```text
6.8.1.2.
6.8.1.2. (26/11/2022 - ...)
6.8.1.3.
6.8.1.3. (05/09/2016 - ...)
[Afdeling 6.8.2. Niet-ingedeelde stationaire brandbeveiligingsapparatuur (ing. BVR 18 maart 2016, art. 165, I: 5 september 2016)]
6.8.2.1.
6.8.2.1. (05/09/2016 - ...)
[Afdeling 6.8.3. Niet-ingedeelde elektrische schakelinrichtingen (ing. BVR 18 maart 2016, art. 165, I: 5 september 2016)]
6.8.3.1.
6.8.3.1. (05/09/2016 - ...)
[Afdeling 6.8.4. Niet-ingedeelde stationaire apparatuur die oplosmiddelen bevat (ing. BVR 18 maart 2016, art. 165, I: 5 september 2016)]
6.8.4.1.
6.8.4.1. (05/09/2016 - ...)
[Afdeling 6.8.5. Niet-ingedeelde klimaatregelingsapparatuur in bepaalde motorvoertuigen (ing. BVR 18 maart 2016, art. 165, I: 5 september 2016)]
6.8.5.1.
6.8.5.1. (05/09/2016 - ...)
[Afdeling 6.8.6. Niet-ingedeelde koeleenheden op koelwagens en koelaanhangwagens (ing. BVR 16 december 2016, art. 13, I: 1 juli 2017)]
6.8.6.1.
6.8.6.1. (01/07/2017 - ...)
[HOOFDSTUK 6.9. BEHEERSING VAN BODEM- EN GRONDWATERVERONTREINIGING (ing. BVR 20 november 2009, art.43)]
```

### flemish-vlarel-2010 p-91d68568c345d21405d3046f (context by lk-888c10a9-06e1-4eb8-9588-5aaf3ae5c2b2)

```text
§ 9. Het erkende opleidingscentrum, vermeld in paragraaf 1, zorgt ervoor dat de examenjuryleden goed op de hoogte zijn van de relevante examenmethoden en examendocumenten.
```

### flemish-vlarel-2010 p-2c390905117a6255981c1902 (cited by lk-888c10a9-06e1-4eb8-9588-5aaf3ae5c2b2)

```text
ART 53/7. (vanaf 2022-11-26)
Het erkende koeltechnisch bedrijf, vermeld in artikel 6, 7°, b) :
1° zorgt ervoor dat erkenningsplichtige werkzaamheden aan stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen uitgevoerd worden door personeel dat beschikt over een erkenning als koeltechnicus als vermeld in artikel 32, § 2, eerste lid, 7° ;
2° bezorgt een afschrift van de volgende registraties aan de eigenaar of beheerder van de stationaire koelinstallatie of de warmtepomp die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevat en noteert dit, als dat van toepassing is, in het installatiegebonden logboek :
a) bij de initiële installatie of een aanpassing van de installatie waardoor de nominale koelmiddelinhoud of het type koelmiddel wijzigt :
1) de nominale koelmiddelinhoud, uitgedrukt in metrische eenheid, en, in geval van gefluoreerde broeikasgassen, eveneens in ton CO2-equivalent;
2) het type koelmiddel;
3) indien bij de installatie gerecycleerde of geregenereerde gefluoreerde broeikasgassen gebruikt worden : de vermelding hiervan en de naam en het adres van het recyclage- of regeneratiebedrijf;
4) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de initiële installatie of de aanpassing van de installatie uitgevoerd heeft;
5) de naam en het erkenningsnummer van het koeltechnisch bedrijf waar de technicus werkt;
b) als gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen werden bijgevuld of afgetapt :
1) het type koelmiddel;
2) de hoeveelheid, uitgedrukt in metrische eenheid;
3) de datum van bijvulling of aftapping;
4) de reden van bijvulling of aftapping;
5) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de bijvulling of aftapping uitgevoerd heeft;
6) als dat van toepassing is : de naam en het erkenningsnummer van het koeltechnisch bedrijf waar de technicus werkt;
7) na elke bijvulling voor een installatie als vermeld in artikel 5.16.3.3, § 5, van titel II van het VLAREM : het relatief lekverlies;
c) als lekkagecontroles als vermeld in artikel 4 van verordening nr. 517/2014 of artikel 23 van verordening nr. 1005/2009 uitgevoerd worden :
1) de datum van de lekkagecontrole;
```

### flemish-vlarel-2010 p-5b20cf43ad91d55180370518 (cited by lk-888c10a9-06e1-4eb8-9588-5aaf3ae5c2b2)

```text
2) een beschrijving en de resultaten van de uitgevoerde controles;
3) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de lekkagecontrole uitgevoerd heeft;
d) de nominale koelmiddelinhoud van de installatie, uitgedrukt in metrische eenheid, en, in geval van gefluoreerde broeikasgassen, eveneens in ton CO2-equivalent, als die niet gekend is;
e) bij een buitendienststelling :
1) de datum van de buitendienststelling;
2) de maatregelen die genomen zijn om de gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen terug te winnen en te verwijderen;
3) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de installatie buiten dienst gesteld heeft;
4) de naam en het erkenningsnummer van het koeltechnisch bedrijf waar de technicus werkt;
3° houdt de volgende zaken ten minste vijf jaar bij :
a) per exploitant en per koelinstallatie of warmtepomp : de registraties, vermeld in punt 2° ;
b) de hoeveelheid gefluoreerde broeikasgassen die werden aangekocht met vermelding van de datum van aankoop en de naam van de leverancier;
c) de hoeveelheid gefluoreerde broeikasgassen en ozonlaagafbrekende stoffen die werden afgevoerd met vermelding van de datum van afvoer, de naam van de vervoerder en de bestemming van die koelmiddelen;
d) de schriftelijke meldingen over het overschrijden van het maximaal relatief lekverlies als vermeld in punt 4° ;
4° gaat na iedere bijvulling na of het maximaal relatief lekverlies, vermeld in artikel 5.16.3.3, § 6, en artikel 6.8.1.2 van titel II van het VLAREM, niet overschreden werd. Als blijkt dat het maximaal relatief lekverlies overschreden is en maatregelen moeten worden getroffen, brengt het koeltechnisch bedrijf ten minste de eigenaar of beheerder schriftelijk op de hoogte van de vastgestelde lekkage en formuleert het een voorstel van te nemen maatregelen;
5° toont op verzoek het materiaal dat gebruikt wordt bij de uitvoering van de werkzaamheden met betrekking tot de erkenning;
6° zorgt ervoor dat de koeltechnicus gedurende de erkenningsplichtige werkzaamheden aan stationaire koelinstallaties of warmtepompen over de nodige apparatuur, instrumenten en materialen beschikt. Die apparatuur bevat gekalibreerde meetapparatuur en ten minste het materiaal, vermeld in bijlage 21, die bij dit besluit is gevoegd;
7° doet al het mogelijke om lekkage van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen te voorkomen of tot een minimum te beperken;
8° doet al het nodige voor de recycling, regeneratie of vernietiging van gefluoreerde broeikasgassen als een cilinder met dat broeikasgas verwijderd moet worden;
9° licht het betrokken personeel in over nieuwe technologieën en nieuwe relevante milieuwetgeving met betrekking tot koelinstallaties en warmtepompen;
10° beschikt over een vertaling van zijn certificaat naar het Nederlands, Frans, Duits of Engels als het certificaat in een andere taal dan in een van die talen werd afgegeven.
```

### flemish-vlarel-2010 p-4e30776d889927fab9d82cd4 (context by lk-888c10a9-06e1-4eb8-9588-5aaf3ae5c2b2)

```text
ART. 54. (vanaf 2022-11-26)
```

