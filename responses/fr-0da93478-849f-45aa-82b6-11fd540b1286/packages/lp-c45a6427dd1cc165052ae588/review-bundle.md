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
  "seconds": 10.5,
  "detail": "run by the remote factory executor at 15ebeaf0f404ecfa44ec98e378bd26bc59c36f16"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.3,
  "detail": "run by the remote factory executor at 15ebeaf0f404ecfa44ec98e378bd26bc59c36f16"
 }
]
```

## lk-22f89633-660f-4684-ac77-139c33896d7d

- inputSha256: `c4dab2e1fc2034ce3326c27d24e3dd2c11eb3bbedefee72c17203489be4e965c`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-599b3be0ed38b2c2bf51e60c (context), flemish-vlarem-ii-1995/p-79d652f0e63ca83410c6a23e (cited), flemish-vlarem-ii-1995/p-968c4f301acbc7ed3dced8ac (context), flemish-vlarem-ii-1995/p-7effc43565faaf2df9cda26a (cited), flemish-vlarem-ii-1995/p-c277a5d3b6437fbc31e032ca (cited), flemish-vlarem-ii-1995/p-12b3b020f55841c39f8fa13a (context), flemish-vlarem-ii-1995/p-2ee4d8bf7903dc8d94b6c228 (context), flemish-vlarem-ii-1995/p-46f5e9aff12824bf6d02c9a3 (cited), flemish-vlarem-ii-1995/p-0d6efa5e2e392e4905e18222 (context), flemish-vlarem-ii-1995/p-d4ead5ad16b8014282764032 (context), flemish-vlarem-ii-1995/p-03e73f6c3f5f174fa8148992 (cited), flemish-vlarem-ii-1995/p-0f774482b41e248fe316019b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-22f89633-660f-4684-ac77-139c33896d7d","kind":"deadline","title":"VLAREM II arts. 5.6.1.3.19 §§ 2-3 and 5.17.4.3.21 § 3 (above-ground tanks for flammable and dangerous liquids, versions from 1 January 2025): a professionally repaired above-ground tank for flammable liquids is used again only after a certificate from an environmental expert, a competent expert or, for heating storage, a recognised fuel-oil technician; on permanent decommissioning a tank is emptied, cleaned and removed within 36 months, without prejudice to the VLAREMA, or if removal is materially impossible emptied and cleaned with explosion-protection and soil and groundwater measures in consultation with such an expert, and since 1 June 2015 the expert or technician certifies that decommissioning followed the rules of the trade","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-79d652f0e63ca83410c6a23e","versionStart":"2025-01-01","quote":"ART. 5.6.1.3.19. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7effc43565faaf2df9cda26a","versionStart":"2025-01-01","quote":"§2. Na vakkundige herstelling mag de houder slechts opnieuw in gebruik worden genomen nadat een attest werd afgeleverd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige of voor de opslag van brandbare vloeistoffen bestemd voor de verwarming van gebouwen door een erkende stookolietechnicus. Hieruit moet ondubbelzinnig blijken dat de houder en de installatie voldoen aan de voorschriften van dit besluit."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c277a5d3b6437fbc31e032ca","versionStart":"2025-01-01","quote":"§3. Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt binnen een termijn van 36 maanden de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c277a5d3b6437fbc31e032ca","versionStart":"2025-01-01","quote":"Bij materiële onmogelijkheid om de houder te verwijderen, wordt binnen dezelfde termijn, in overleg met een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of met een bevoegd deskundige of voor de opslag van brandbare vloeistoffen bestemd voor de verwarming van gebouwen met een erkende stookolietechnicus, de houder geledigd en gereinigd en worden de nodige maatregelen getroffen voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c277a5d3b6437fbc31e032ca","versionStart":"2025-01-01","quote":"Vanaf 1 juni 2015 stelt de deskundige of de erkende stookolietechnicus naar aanleiding van de buitengebruikstelling van de houder een attest op waaruit ondubbelzinnig blijkt dat de buitengebruikstelling werd uitgevoerd volgens de regels van het vak. Dit attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of de erkende stookolietechnicus."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-46f5e9aff12824bf6d02c9a3","versionStart":"2025-01-01","quote":"ART. 5.17.4.3.21. (vanaf 2025-01-01)"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-03e73f6c3f5f174fa8148992","versionStart":"2025-01-01","quote":"§3. Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt binnen een termijn van 36 maanden de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-03e73f6c3f5f174fa8148992","versionStart":"2025-01-01","quote":"Bij materiële onmogelijkheid tot verwijderen van de houder, wordt binnen dezelfde termijn, in overleg met een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of met een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen met een erkende stookolietechnicus, de houder geledigd, gereinigd en worden de nodige maatregelen getroffen voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen.."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-03e73f6c3f5f174fa8148992","versionStart":"2025-01-01","quote":"Vanaf 1 juni 2015 stelt de deskundige of de erkende stookolietechnicus naar aanleiding van de buitengebruikstelling van de houder een attest op waaruit ondubbelzinnig moet blijken dat de buitengebruikstelling werd uitgevoerd volgens de regels van het vak. Dit attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of de erkende stookolietechnicus."}],"actor":{"text":"Operator of a classified above-ground tank for flammable or dangerous liquids; the environmental expert, competent expert or, for heating storage, recognised fuel-oil technician.","evidenceIds":["e2","e3","e7"]},"action":{"text":"Re-uses a repaired tank only after an expert certificate, and on permanent decommissioning empties, cleans and removes the tank within 36 months, or empties and cleans it in place with the necessary safety measures where removal is materially impossible; the expert certifies the decommissioning.","evidenceIds":["e2","e3","e4","e5","e7","e8","e9"]},"conditions":[{"text":"Decommissioning applies whether or not because of leaks and is without prejudice to the VLAREMA (decision of 17 February 2012 on materials and waste).","evidenceIds":["e3","e7"]},{"text":"Where removal is materially impossible the work is done in consultation with the expert or technician and measures are taken for explosion protection and to prevent soil and groundwater pollution.","evidenceIds":["e4","e8"]}],"timing":[{"text":"Within 36 months of permanent decommissioning; certificates from 1 June 2015.","evidenceIds":["e3","e7","e5","e9"]},{"text":"Article versions from 1 January 2025.","evidenceIds":["e1","e6"]}],"quantities":[{"text":"36 months.","evidenceIds":["e3","e7"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); arts. 5.6.1.3.19 and 5.17.4.3.21 are shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Chapter 5.6 covers classified storage of flammable liquids (rubric 6.4) and section 5.17.4 classified stores of dangerous liquids (rubric 17, groups 1-3 defined in art. 1.1.2); which regime applies to a given depot tank depends on its classification and CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4) and was not verified; the environmental permit may set other or additional conditions.","Art. 5.17.4.3.21 § 2 (re-use after repair for dangerous liquids, p-d4ead5ad16b8014282764032) and § 1 of both articles (measures when leaks are found) lie outside this batch and were read as context only. Unlike underground tanks, the above-ground text does not require filling with inert material when removal is impossible.","Relevant to demolition and renovation work that removes tanks; waste and soil rules apply separately and were not checked.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-23148df0-7bd1-44a4-8920-78446336e1f4

- inputSha256: `179c30a076c647e8d5b36782e3f26239277dd104165d308b6a3bb4dafc2a2373`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e9d07d7d5fcb08f12e22c0db (context), flemish-vlarem-ii-1995/p-b67e08f980da06907f2109f7 (cited), flemish-vlarem-ii-1995/p-f9cffd465bfceeb4e3e3db94 (context), flemish-vlarem-ii-1995/p-5cfc8b8dba7fcb98c24337a6 (context), flemish-vlarem-ii-1995/p-b4ee10c1565793dd75f466db (cited), flemish-vlarem-ii-1995/p-120de6f30151304b06751eb8 (context), flemish-vlarem-ii-1995/p-dcc5abfed1870279cd6c866b (context), flemish-vlarem-ii-1995/p-c073a1522e039932ae74d02a (cited), flemish-vlarem-ii-1995/p-807547792634a26c2587b41d (context), flemish-vlarem-ii-1995/p-a76736d960b205d6fccc71ea (context), flemish-vlarem-ii-1995/p-b1a32f77de84946d0b901a41 (cited), flemish-vlarem-ii-1995/p-0edc39d8a4e5a0572b2626ee (context)

```json
{"schemaVersion":"1.1.0","id":"lk-23148df0-7bd1-44a4-8920-78446336e1f4","kind":"obligation","title":"VLAREM II annex 5.28 (version from 1 October 2019), chapter I, binding through art. 5.28.2.3, § 2, a) and art. 5.28.4.3, § 2, 1°: manure cellar base slab construction","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b67e08f980da06907f2109f7","versionStart":"2019-10-01","quote":"De grondplaat is een betonplaat, die minstens licht gewapend moet zijn en een dikte heeft van minimum 15 cm."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b67e08f980da06907f2109f7","versionStart":"2019-10-01","quote":"een cement met een hoge sulfaatbestendigheid en low alkali moet gebruikt worden;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b67e08f980da06907f2109f7","versionStart":"2019-10-01","quote":"maximum water-cementfaktor van 0,5 en een minimum cementgehalte van 300 kg per m3;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b67e08f980da06907f2109f7","versionStart":"2019-10-01","quote":"het beton behoort minstens tot sterkteklasse C 25/30;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b67e08f980da06907f2109f7","versionStart":"2019-10-01","quote":"De ontwerper dient rekening te houden met de draagkracht en de zettingsgevoeligheid van de grond en met al de krachten, die zullen aangrijpen op de plaat."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b4ee10c1565793dd75f466db","versionStart":"2014-10-04","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de sub-rubriek 28.2 van de indelingslijst"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c073a1522e039932ae74d02a","versionStart":"2019-10-01","quote":"Opslagplaatsen voor mengmest moeten voldoen aan volgende"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c073a1522e039932ae74d02a","versionStart":"2019-10-01","quote":"De opslagplaats moet worden uitgevoerd overeenkomstig de regels van goed vakman-schap zoals beschreven in bijlage 5.28. bij dit besluit (hoofdstuk 1 voor de mestkelder, hoofdstuk 2 voor de mestsilo of hoofdstuk 3 voor het foliebassin of de mestzak."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b1a32f77de84946d0b901a41","versionStart":"2019-10-01","quote":"Opslagplaatsen voor andere vloeibare meststoffen voldoen aan al de volgende voorwaarden"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b1a32f77de84946d0b901a41","versionStart":"2019-10-01","quote":"de bodem, de wanden en de kanaalverbindingen met andere opslagruimten worden gebouwd uit duurzame en degelijke materialen volgens de regels van goed vakmanschap, vermeld in bijlage 5.28, hoofdstuk 1, 2 of 3, onder de controle van een architect, een ingenieur-architect, een burgerlijk bouwkundig ingenieur, een industrieel ingenieur bouwkunde, een landbouwkundig ingenieur of een bio-ingenieur"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b4ee10c1565793dd75f466db","versionStart":"2014-10-04","quote":"met uitzondering van de opslagplaatsen van dierlijke mest die zijn gehecht aan een inrichting als bedoeld in de subrubrieken 9.3, 9.4, 9.5, 9.6, 9.7 en 9.8 van de indelingslijst"}],"actor":{"text":"The operator of a slurry store in a classified animal-manure installation (subrubric 28.2) or of a store for other liquid fertilisers (rubric 28.4), who must have the store built to these rules of good workmanship; the designer and builder carry them out.","evidenceIds":["e6","e8","e10"]},"action":{"text":"Build the base slab as at least lightly reinforced concrete of minimum 15 cm, with high sulphate-resistant low-alkali cement, designed for soil bearing capacity, settlement and all acting forces.","evidenceIds":["e1","e2","e5"]},"conditions":[{"text":"The rules bind through art. 5.28.2.3, § 2, a) for slurry stores of installations in subrubric 28.2, and through art. 5.28.4.3, § 2, 1° for stores of other liquid fertilisers (rubric 28.4), which are built under the control of an architect or one of the listed engineers.","evidenceIds":["e6","e7","e8","e9","e10"]}],"exceptions":[{"text":"Section 5.28.2 does not apply to animal-manure stores attached to an installation of subrubrics 9.3 to 9.8 of the classification list (art. 5.28.2.1, § 1), so art. 5.28.2.3 does not make the annex binding for those stores.","evidenceIds":["e11"]}],"quantities":[{"text":"Minimum thickness 15 cm.","evidenceIds":["e1"]},{"text":"Maximum water-cement ratio 0.5 and minimum 300 kg cement per m3.","evidenceIds":["e3"]},{"text":"Minimum strength class C 25/30.","evidenceIds":["e4"]}],"limitations":["How the annex binds: annex 5.28 has no force of its own. Art. 5.28.2.3, § 2, a) (version from 1 October 2019) requires every slurry store (opslagplaats voor mengmest) of an installation in subrubric 28.2 (storage of animal manure, art. 5.28.2.1, § 1) to be built according to the rules of good workmanship of annex 5.28 (chapter 1 manure cellar, chapter 2 manure silo, chapter 3 foil basin or manure bag); art. 5.28.4.3, § 2, 1° does the same for stores of other liquid fertilisers (rubric 28.4), built under the control of an architect or one of the engineers it lists. Chapters I to III are therefore binding conditions on the operator of those stores, not a recommendation; a) names no alternative code, and departures rest on the annex's own expert-study clauses or on the environmental permit. Art. 5.28.2.3, § 9 applies only § 2, b) to f) to slurry stores that already existed (from 1 January 1998), so a) and the annex do not reach those by that route. A contractor is bound only through the operator's order; the text sets no duty on the builder as such.","Scope gap, added on review: art. 5.28.2.1, § 1 takes animal-manure stores attached to an installation of subrubrics 9.3 to 9.8 (rubric 9, governed by chapter 5.9; the rubric text was not read here) out of section 5.28.2, so art. 5.28.2.3 does not make annex 5.28 binding for them. For those stores art. 5.9.2.3, § 2 (version from 23 February 2017 in the saved copy) still refers to 'bijlage 5.9., hoofdstuk 1 of 2', an annex the saved copy shows as repealed on 1 October 2019. Whether annex 5.28 binds for manure stores attached to such an installation is not settled by the saved texts and is a question for a human.","The cited Belgian standards (NBN N 15-001, NBN B 15-103, NBN B 15-104, ENV 1992) may have been withdrawn or replaced by Eurocodes; the current equivalents were not checked.","Read in the Codex copy of VLAREM II (`flemish-vlarem-ii-1995`, SHA-256 1acee144…), which holds the article versions in force on 6 December 2026. Its table of contents lists annex 5.28 and arts. 5.28.2.1, 5.28.2.3 and 5.28.4.3 with no end date, and the saved VLAREM II amendment decrees of 12 September 2025 and 1 October 2026 do not touch them. Future article versions that Codex lists but the copy leaves out were not checked one by one. Verify the authentic Gazette text, the classification rubric and any permit-specific conditions before use.","Research proposition reviewed by Fable against the saved texts, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-23c27a0f-3e8b-432b-aa61-9e2e6359447e

- inputSha256: `2fb029e62b3cb03e297cba180eefc560904300bf74e04f7dca1ff8ac2eae9bde`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-4a30d9fa6b37e3d2e557c4bb (context), flemish-vlarem-ii-1995/p-48da6d7684e6d9148a1ac489 (cited), flemish-vlarem-ii-1995/p-1d26ed08da7f0a08e7467395 (context), flemish-vlarem-ii-1995/p-e76e9843b113dddfa4e23507 (context), flemish-vlarem-ii-1995/p-2a4c5550dfc1173989d4f4f4 (cited), flemish-vlarem-ii-1995/p-9d6ec49501613d70f7803e6a (cited), flemish-vlarem-ii-1995/p-e8ce2e1eb0d0e72cd9d78dae (context)

```json
{"schemaVersion":"1.1.0","id":"lk-23c27a0f-3e8b-432b-aa61-9e2e6359447e","kind":"definition","title":"VLAREM II art. 1.1.2, definitions for dangerous products and flammable liquids (chapters 4.1, 5.17 and 6.5, sections 5.6.2 and 5.6.3; version from 3 November 2026 to 10 December 2026): a store (opslagplaats) is any room or place, in a building, underground or in the open air, where dangerous products or flammable liquids are kept in fixed tanks, portable containers or unpacked in a quantity exceeding the daily use per 24 hours; transport vehicles, production equipment, public shops for packagings up to 30 l or 30 kg, integrated fuel tanks of fixed engines such as generators and pumps up to 2000 l, and fire-extinguishing agent tanks connected to a sprinkler system are not stores","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-48da6d7684e6d9148a1ac489","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"ART. 1.1.2. (vanaf 2026-11-03 tot 2026-12-10)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2a4c5550dfc1173989d4f4f4","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"DEFINITIES GEVAARLIJKE PRODUCTEN EN BRANDBARE VLOEISTOFFEN (Hoofdstukken 4.1., 5.17. en 6.5. en afdelingen 5.6.2 en 5.6.3)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2a4c5550dfc1173989d4f4f4","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"8° opslagplaats : de ruimten of plaatsen in gebouwen, ondergronds of in de openlucht, waarin de gevaarlijke producten of de brandbare vloeistoffen, vermeld in dit besluit, in vaste houders, in verplaatsbare recipiënten of onverpakt zijn opgeslagen in een hoeveelheid die het dagverbruik per 24 uur overschrijdt. Daarbij wordt verstaan onder :"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2a4c5550dfc1173989d4f4f4","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"a) vaste houders : de houders die worden gevuld of bijgevuld op de plaats van gebruik;\nb) verplaatsbare recipiënten : de houders die worden gevuld of bijgevuld op een andere plaats dan de plaats van gebruik;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2a4c5550dfc1173989d4f4f4","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"De volgende ruimten of plaatsen worden niet beschouwd als opslagplaats als vermeld in punt 8° :\na) transportvoertuigen;\nb) fabricagetoestellen waarin de producten een bewerking moeten ondergaan, en de pompen en buffervaten, gekoppeld aan de productie;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9d6ec49501613d70f7803e6a","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"c) winkelruimten, voor het publiek toegankelijk, voor de verkoop van gevaarlijke producten in verpakkingen met een inhoudsvermogen van maximaal 30 l of 30 kg, met uitzondering van producten, gekenmerkt door gevarenpictogram GHS01;\nd) geïntegreerde brandstoftanks bij vast opgestelde motoren, zoals bij aggregaten, pompen, noodgeneratoren en dergelijke, met een maximale waterinhoud van 2000 l;\ne) de vaste houders (onder andere bladdertanks) voor de opslag van blus- of schuimmiddelen, aangesloten op een blus- of sprinklerinstallatie;"}],"actor":{"text":"Anyone who keeps dangerous products or flammable liquids (for a contractor: fuel, oils, paints, gas cylinders, chemicals at a yard or site) and must decide whether the place is a 'store' for VLAREM II.","evidenceIds":["e2","e3"]},"action":{"text":"Treats as a store every room or place, in a building, underground or in the open air, where dangerous products or flammable liquids are kept in fixed tanks (filled at the place of use), portable containers (filled elsewhere) or unpacked, in a quantity exceeding the daily use per 24 hours.","evidenceIds":["e3","e4"]},"conditions":[{"text":"The quantity kept exceeds the daily consumption per 24 hours.","evidenceIds":["e3"]}],"exceptions":[{"text":"Not stores: transport vehicles; production equipment in which the products are processed, with production-linked pumps and buffer tanks.","evidenceIds":["e5"]},{"text":"Not stores: shops open to the public selling dangerous products in packagings of at most 30 l or 30 kg (except GHS01 products); integrated fuel tanks of fixed engines such as generators, pumps and emergency generators with a water capacity of at most 2000 l; fixed tanks (including bladder tanks) for extinguishing or foam agents connected to an extinguishing or sprinkler installation.","evidenceIds":["e6"]}],"timing":[{"text":"The archived heading shows the definitions of art. 1.1.2 in the version applicable from 3 November 2026 to 10 December 2026.","evidenceIds":["e1"]}],"quantities":[{"text":"Shop packagings of at most 30 l or 30 kg; integrated engine fuel tanks of at most 2000 l water capacity.","evidenceIds":["e6"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…). Art. 1.1.2 is shown in its version 'vanaf 2026-11-03 tot 2026-12-10', which ends on 10 December 2026. The archive holds no later version of the article's consolidated text: this copy was saved with the versions in force on 6 December 2026. It does hold the two decrees that amend art. 1.1.2 next. Art. 1 of the Flemish government decree of 1 October 2026 (flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01, in force 11 December 2026 under its art. 42) replaces only the air-quality definitions headed 'LUCHTVERONTREINIGING: MILIEUKWALITEITSNORMEN EN BELEIDSTAKEN (DEEL 2)'. Art. 2, 4° to 14°, of the decree of 12 September 2025 (flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12, in force 12 December 2026 under its art. 100) changes only the definitions on fugitive VOC emissions. Neither touches the definition quoted here, so on the archived texts its wording is expected to stay the same from 11 December 2026. That later consolidated version was not read, so re-read the definition in it before any use; other amendments were not verified.","Whether a store is classified, and in which class, depends on the quantities in rubrics 6.4 and 17 of the classification list (see the propositions on those rubrics from this batch). The exclusion list spans two extracted passages (p-2a4c5550… ends after b), p-9d6ec495… continues with c)-e)).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-290a6499-51fa-4200-9775-9b45211ccaf0

- inputSha256: `c848cd01179b91b2d7e05ea40990a7ef6d4fb97c935b94841f975416e3180c23`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-7031adb5640329e6c78901f1 (context), flemish-vlarem-ii-1995/p-c67e0db8ea46bb7d9310854e (cited), flemish-vlarem-ii-1995/p-a9c123f096449e8f9ccf302e (context), flemish-vlarem-ii-1995/p-e3b915f8b49a954309af79ea (context), flemish-vlarem-ii-1995/p-3891b22d79b716bd4e93370d (cited), flemish-vlarem-ii-1995/p-06e50ffb12389ad913b211ba (context)

```json
{"schemaVersion":"1.1.0","id":"lk-290a6499-51fa-4200-9775-9b45211ccaf0","kind":"prohibition","title":"Groundwater extractions and borings in drinking-water protection zones (VLAREM II art. 6.9.1.1ter, from 1 October 2019): constructing or using groundwater extractions or borings, other than piezometers, deeper than 2.5 m below ground level and wholly or partly in a type I or II protection zone of a public water-supply extraction is prohibited","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c67e0db8ea46bb7d9310854e","versionStart":"2019-10-01","quote":"Het is verboden grondwaterwinningen en boringen, met uitzondering van peilputten, aan te leggen of te gebruiken als deze zich dieper dan 2,5 m onder het maaiveld bevinden en geheel of gedeeltelijk liggen in een beschermingszone van het type I of II van grondwaterwinningen, bestemd voor de openbare watervoorziening, zoals afgebakend in uitvoering van het besluit van de Vlaamse Regering van 27 maart 1985 houdende nadere regelen voor de afbakening van waterwingebieden en beschermingszones."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3891b22d79b716bd4e93370d","versionStart":"2010-03-05","quote":"Dit hoofdstuk is van toepassing op niet ingedeelde lozingen in grondwater, winning van grondwater en boringen."}],"actor":{"text":"Anyone who constructs or uses a groundwater extraction or boring.","evidenceIds":["e1","e2"]},"action":{"text":"Do not construct or use groundwater extractions or borings deeper than 2.5 m below ground level that lie wholly or partly in a type I or II protection zone of groundwater extractions for public water supply.","evidenceIds":["e1"]},"conditions":[{"text":"The zone is a type I or II protection zone delimited under the Flemish Government decree of 27 March 1985 on water-catchment areas and protection zones.","evidenceIds":["e1"]},{"text":"Chapter 6.9 applies to non-classified discharges into groundwater, groundwater extractions and borings.","evidenceIds":["e2"]}],"exceptions":[{"text":"Piezometers ('peilputten') are excluded from the prohibition.","evidenceIds":["e1"]}],"quantities":[{"text":"Depth threshold: deeper than 2.5 m below ground level ('maaiveld').","evidenceIds":["e1"]}],"limitations":["Whether a construction dewatering well or a geothermal or foundation boring counts as a 'grondwaterwinning' or 'boring' within this provision, and whether derogations exist elsewhere (permit, protection-zone rules), was not checked.","The current maps of protection zones were not consulted; Flie cannot determine from an address whether a site lies in such a zone.","Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…), plain text without version IDs; the article heading gives the start date of the archived wording. Whether this wording is still in force on the date of use, and later amendments, were not verified against the Belgian Official Gazette.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions or exceptions, and applicability to a given company, site or installation (classification in the VLAREM I list, permit conditions) was not checked."]}
```

## lk-2a2ca13d-80ad-407d-9928-14c72c57f101

- inputSha256: `24388c7463837f91eed5530dac11a5859d36ab7ee2df06d6605c0cc878d54a7a`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-2baa2427b24a0171c9ae06fb (context), flemish-vlarem-ii-1995/p-057439a9494883b3b4b750ab (cited), flemish-vlarem-ii-1995/p-aebfeaa35e2e35ad48ad398b (cited), flemish-vlarem-ii-1995/p-bb132bcccdcf5aa0f9698a4a (cited), flemish-vlarem-ii-1995/p-fe78480dc4a2bd4933e81a44 (cited), flemish-vlarem-ii-1995/p-32516b8808a4cc800890d9b7 (cited), flemish-vlarem-ii-1995/p-e92807ab558357bc2f583004 (cited), flemish-vlarem-ii-1995/p-0cd32d96f43fa77ac217e2da (cited), flemish-vlarem-ii-1995/p-a334f56fc28a46f47841e213 (context), flemish-vlarem-ii-1995/p-5e6c12d37dc06a8a44cb0ee7 (context), flemish-vlarem-ii-1995/p-5aaf83faa9b0096411424869 (cited), flemish-vlarem-ii-1995/p-a1634b1c944b114de6e20a7b (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-eebc543041c06a7aaa448dce (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-979e99f35465cf5f126c90a1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2a2ca13d-80ad-407d-9928-14c72c57f101","kind":"obligation","title":"Stores of dangerous gases in fixed tanks, scope and compartments (VLAREM II art. 5.17.3.3.1 and 5.17.3.3.2, rubric 17.1.2.2): without prejudice to the royal decree of 21 October 1968 on stores of liquefied commercial propane and butane in fixed unrefrigerated tanks, the subsection applies to stores of dangerous gases in fixed tanks, but not to stores existing on 1 May 1999 except for art. 5.17.3.3.17; gases of different groups are stored in separate compartments with the distances of art. 5.17.3.3.3 (one compartment where that distance is zero); decanting into portable containers is forbidden in the store and within its separation zones and screens; existing stores meet the articles listed in art. 5.17.3.3.17 and carry identification marks with a first expert examination; rubric 17.1.2.2 is class 3 up to 3,000 l, class 2 up to 10,000 l, class 1 above","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-057439a9494883b3b4b750ab","versionStart":"2014-10-04","quote":"ART. 5.17.3.3.1. (vanaf 2014-10-04)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-aebfeaa35e2e35ad48ad398b","versionStart":"2014-10-04","quote":"§1. Met behoud van de toepasing van het koninklijk besluit van 21 oktober 1968 betreffende de opslagplaatsen voor vloeibaar gemaakte handelspropaan, handelsbutaan of mengsels daarvan in vaste ongekoelde houders, gewijzigd bij latere koninklijke besluiten, is deze subafdeling van toepassing op de opslagplaatsen voor gevaarlijke gassen, vermeld in rubriek 17.1.2.2 van de indelingslijst, in vaste houders."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bb132bcccdcf5aa0f9698a4a","versionStart":"2014-10-04","quote":"§2. Behoudens wat bepaald is in artikel 5.17.3.3.17, is deze subafdeling niet van toepassing op de op 1 mei 1999 bestaande opslagplaatsen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fe78480dc4a2bd4933e81a44","versionStart":"2015-06-01","quote":"ART. 5.17.3.3.2. (vanaf 2015-06-01)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-32516b8808a4cc800890d9b7","versionStart":"2015-06-01","quote":"wordt de opslagplaats verdeeld in verschillende compartimenten, waarbij in elk compartiment alleen gassen gerangschikt in eenzelfde groep mogen worden opgeslagen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e92807ab558357bc2f583004","versionStart":"2015-06-01","quote":"§2. In afwijking van paragraaf 1 mogen gassen gerangschikt in verschillende van de groepen, vermeld in artikel 5.17.3.1.1, §4, wel samen in eenzelfde compartiment worden opgeslagen op voorwaarde dat de minimumafstand, vermeld in artikel 5.17.3.3.3, tussen deze groepen nul meter bedraagt."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0cd32d96f43fa77ac217e2da","versionStart":"2015-06-01","quote":"§3. In de opslagplaatsen en in de zones die begrensd zijn door de scheidingsafstanden en de schermen, vermeld in artikel 5.17.3.3.3, is het verboden overtappingsoperaties in verplaatsbare recipiënten uit te voeren."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5aaf83faa9b0096411424869","versionStart":"2017-02-23","quote":"ART. 5.17.3.3.17. (vanaf 2017-02-23)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5aaf83faa9b0096411424869","versionStart":"2017-02-23","quote":"De opslagplaatsen voor gevaarlijke gassen, vermeld in artikel 5.17.3.3.1, §2, beantwoorden aan de voorschriften van artikel 5.17.3.3.1, 5.17.3.3.2, 5.17.3.3.3, 5.17.3.3.8, 5.17.3.3.9, 5.17.3.3.10, 5.17.3.3.11, §§ 4, 5, 6, 7, 8 en 9, 5.17.3.3.12, 5.17.3.3.13, 5.17.3.3.14 en 5.17.3.3.15, alsook aan de volgende voorschriften:"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5aaf83faa9b0096411424869","versionStart":"2017-02-23","quote":"1° de houder draagt de volgende identificatiemerken: nummer, maximum dienstdruk, proefdruk, letter E gevolgd door de datum van de proef en door de ijkstempel van de erkende milieudeskundige;"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5aaf83faa9b0096411424869","versionStart":"2017-02-23","quote":"hij bepaalt in dat verslag de termijn gedurende dewelke, naar zijn mening, de houder nog veilig kan gebruikt worden voordat hij aan een nieuw onderzoek moet onderworpen worden;"},{"id":"e12","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-eebc543041c06a7aaa448dce","versionId":"1553166","versionStart":"2026-11-03","quote":"17.1.2.2. | 1° | tot en met 3000 liter | | | | | 3\n17.1.2.2. | 2° | van meer dan 3000 liter tot en met 10.000 liter | | | | | 2 | T\n17.1.2.2. | 3° | van meer dan 10.000 liter | | | | | 1 | T | B | M2"},{"id":"e13","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-eebc543041c06a7aaa448dce","versionId":"1553166","versionStart":"2026-11-03","quote":"17.1.2.2. | opslagplaatsen voor gevaarlijke gassen in vaste reservoirs, uitgezonderd de opslagplaatsen van drukvaten die deel uitmaken van compressoren, en uitgezonderd buffervaten"},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5aaf83faa9b0096411424869","versionStart":"2017-02-23","quote":"deze merken worden er ten laatste ter gelegenheid van het eerste onderzoek van de erkende milieudeskundige op aangebracht"}],"actor":{"text":"The operator of a store of dangerous gases in fixed tanks (rubric 17.1.2.2).","evidenceIds":["e2"]},"action":{"text":"Divides the store into compartments per gas group and does not decant gas into portable containers in the store or its separation zones.","evidenceIds":["e5","e7"]},"conditions":[{"text":"The subsection applies without prejudice to the royal decree of 21 October 1968 on stores of liquefied commercial propane, butane or mixtures in fixed unrefrigerated tanks.","evidenceIds":["e2"]}],"exceptions":[{"text":"The subsection does not apply to stores existing on 1 May 1999, except that art. 5.17.3.3.17 makes such stores meet art. 5.17.3.3.1 to 5.17.3.3.3, 5.17.3.3.8 to 5.17.3.3.10, 5.17.3.3.11 §§ 4-9 and 5.17.3.3.12 to 5.17.3.3.15, carry identification marks applied at the latest at the expert's first examination, and be examined by the expert, who sets in the report the term until the next examination.","evidenceIds":["e3","e9","e10","e11","e14"]},{"text":"Gases of different groups may share a compartment where the minimum distance between those groups in art. 5.17.3.3.3 is zero.","evidenceIds":["e6"]}],"timing":[{"text":"Article versions recorded as in force from 4 October 2014 (art. 5.17.3.3.1) and 1 June 2015 (art. 5.17.3.3.2).","evidenceIds":["e1","e4"]},{"text":"Art. 5.17.3.3.17 recorded as in force from 23 February 2017.","evidenceIds":["e8"]}],"quantities":[{"text":"Classification list (rubric 17.1.2.2, fixed tanks for dangerous gases, excluding pressure vessels of compressors and buffer vessels): combined water capacity up to 3,000 l class 3, over 3,000 l up to 10,000 l class 2, over 10,000 l class 1.","evidenceIds":["e13","e12"]}],"limitations":["Research package rq-945dde36ae829df9afa1fb0ad0b2cccd (flemish-vlarem-ii-1995). Assigned passages p-057439a9494883b3b4b750ab, p-0cd32d96f43fa77ac217e2da, p-bb132bcccdcf5aa0f9698a4a, p-e92807ab558357bc2f583004, p-fe78480dc4a2bd4933e81a44; context passages p-32516b8808a4cc800890d9b7, p-aebfeaa35e2e35ad48ad398b.","Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text. Force (phase-2 follow-up of 2026-12-09): the Codex Vlaanderen consolidation on 9 December 2026 shows the cited versions of art. 5.17.3.3.1 (from 4 October 2014), 5.17.3.3.2 (from 1 June 2015) and 5.17.3.3.17 (from 23 February 2017) as current, with no later or future version; the Official Gazette decrees that produced those article versions are not archived and were not read. Of the saved later amending decrees (industrial emissions and air quality, both of 1 October 2026; waste gas in the chemical sector, 12 September 2025), none amends these articles (checked 10 December 2026; in chapter 5.17 the last one changes only subsection 5.17.4.5, from 12 December 2026). The classification list is cited from the annex 1 part for rubrics 16 to 18 (version from 3 November 2026, version ID 1553166), produced by art. 41 of the Flemish government decree of 1 October 2026 on industrial emissions (in force 3 November 2026; flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01, passages p-817670bd7e2c3b9626974007 and p-6b76a5a2028bb28b3cbfcbab), read on 10 December 2026. For rubric 17.1.2.2 it only adds code M2 in column 6 to the class 1 row 3° (column 6 now reads 'MBS': under art. 40, 4°, p-11e6d3ad90ad7e477984f0f7, M2 means the operator must apply an environmental management system under art. 3.3.2 of the DABM) and, for the whole list, removes column 7 (annual report); the quoted descriptions, thresholds and classes are unchanged. The only further announced change to annex 1 concerns rubrics 46 to 56.2 from 26 September 2027.","Art. 5.17.3.3.1 § 1 and art. 5.17.3.3.2 § 1 are context passages (p-aebfeaa35e2e35ad48ad398b, p-32516b8808a4cc800890d9b7). Phase 2 read art. 5.17.3.3.3 (version from 23 February 2017): its distances, with table C of annex 5.17.1, cover only gases other than liquefied commercial propane and butane (lk-7e78c83e-7bb7-4020-8d3a-16d53ab93002), so the compartment distances of art. 5.17.3.3.2 for LPG are not given by VLAREM II. Art. 5.17.3.3.17 (existing stores) is now cited (p-5aaf83faa9b0096411424869).","Rubric 17.1.2.2 is now cited from the annex 1 part for rubrics 16 to 18 (p-eebc543041c06a7aaa448dce). A propane tank for site heating or a customer's home falls under it when it is a store of dangerous gases in a fixed tank; whether a particular tank or depot is classified is not concluded here.","For Flie: a company's depot or site storage is the operator's installation; Flie can at most record, per depot, the classification (rubric 17.1.2 class 3, 2 or 1 as the office types it), the permit or notification reference and the expert certificates with their next due date, and show these conditions as advice. Flie must not decide that a store complies.","Force conflict, unsettled (phase-2 follow-up of 2026-12-09): the royal decree of 21 October 1968 on stores of liquefied commercial propane and butane in fixed unrefrigerated tanks is now archived (propane-butane-stores-royal-decree-1968, Justel text updated to 28 July 2005) and proposed in lk-0d248a2a-d1b9-4868-b39b-107d4dcc7081. Justel records its repeal for the Flemish Community from 1 January 1993 by the Flemish Executive decree of 7 January 1992 (art. 813, 5°) and the annulment of that decree by Council of State judgment no. 52.260 of 16 March 1995, which it notes was not published in the Official Gazette. The judgment is now saved as an excerpt (council-of-state-judgment-52260-1995-03-16, passages p-607462343e60e67737f3e081 and p-9328a5e29bf5cb573afa4327): its art. 1 annuls the Flemish government decree of 7 January 1992 establishing VLAREM II as a whole, and its art. 2 orders the judgment published in the same way as the annulled decree. It does not mention the 1968 decree or propane and butane, and the saved texts do not show whether it was published; Justel's note says it was not. Reading A: the 1968 decree, including its distances (art. 3) and zone, still applies in Flanders, as VLAREM II (1995) applies 'without prejudice to' it and refers to its art. 3. Reading B: it no longer applies, or not fully, in Flanders, as Justel still records the repeal, the judgment's publication is not shown and its effect on that repeal was not verified; that the annulment reached the repeal rests on Justel's note naming art. 813 of the 1992 decree as the repealing provision. The archived sources do not settle this; the company's administrator, after consulting its own advisor, provides the value the company applies, and until then the LPG distances and zone are unknown here, not binding (open question Q-1b9e957f-df6d-4612-8d9b-2cb628dfbbb0).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-2a600532-88b4-42c4-bcb0-160650067ecc

- inputSha256: `117d22c1468f96b40e7c306a9be1614840e9b422108fab18d51f6d6149aeb908`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-c6ae632584b3dad89292cb6d (context), flemish-vlarem-ii-1995/p-57d5ade63fb89a6a55777762 (cited), flemish-vlarem-ii-1995/p-6f7271307964007dca9a3bd2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2a600532-88b4-42c4-bcb0-160650067ecc","kind":"deadline","title":"Advance notice of constructing or filling a groundwater extraction (VLAREM II art. 5.53.5.2, wording from 26 November 2022): the supervising authority is informed at least two days in advance of the construction or filling of a groundwater extraction subject to a permit or notification and of its piezometers, so that its inspectors can attend","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-57d5ade63fb89a6a55777762","versionStart":"2022-11-26","quote":"De toezichthoudende overheid wordt minimaal twee dagen vooraf op de hoogte gebracht van het aanleggen of opvullen van een vergunnings- en meldingsplichtige grondwaterwinning en de bijbehorende peilputten, zodat haar toezichthouders mogelijk aanwezig kunnen zijn."}],"actor":{"text":"The operator of a groundwater extraction subject to a permit or notification (the text does not name the actor; the chapter's duties fall on the operator).","evidenceIds":["e1"]},"action":{"text":"Inform the supervising authority of the construction or filling of the groundwater extraction and the associated piezometers.","evidenceIds":["e1"]},"conditions":[{"text":"The groundwater extraction is subject to a permit or a notification.","evidenceIds":["e1"]}],"timing":[{"text":"At least two days before the construction or filling.","evidenceIds":["e1"]}],"limitations":["Related duties outside this batch were read but not proposed here: art. 5.55.1.3 § 3 (same two-day notice for borings, p-3c70bc5d0260b18722a80c34) and art. 6.9.1.1 second paragraph (two days' notice of borings for groundwater extractions; drilling only by a VLAREL-recognised drilling company, p-a4f719620cb1b8ebb3676a11).","'Two days' is not specified as working or calendar days; the channel of notification is not stated in this article.","Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…), plain text without version IDs; the article heading gives the start date of the archived wording. Whether this wording is still in force on the date of use, and later amendments, were not verified against the Belgian Official Gazette.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions or exceptions, and applicability to a given company, site or installation (classification in the VLAREM I list, permit conditions) was not checked."]}
```

## lk-2be12d60-bb2b-4165-bc4d-9dc1122b63ec

- inputSha256: `2d052c0b7c294b55bc9dfee03a4957303f707824e79c38762ba5d1ad63cce071`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-fb9d2ac2e18bdd79802a42e4 (context), flemish-vlarem-ii-1995/p-32a956e5f9a96d92793b5555 (cited), flemish-vlarem-ii-1995/p-313e72fbca6825a3a6c88a65 (context), flemish-vlarem-ii-1995/p-798f11a8784aabc0e5ac34fc (context), flemish-vlarem-ii-1995/p-c4bee0f9e7e53cc4cea14e48 (cited), flemish-vlarem-ii-1995/p-37b7a3974f7eb33e52dd0c1d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2be12d60-bb2b-4165-bc4d-9dc1122b63ec","kind":"definition","title":"VLAREM II annex 1, classification list, definition of 'area' (version from 3 November 2026): in the rubrics whose thresholds depend on the area (among others 4.3, 12.1, 15, 16.3, 17 and 19), the areas are those set by the urban-planning rules of an approved land-use plan (plan van aanleg), a spatial implementation plan or a validly permitted, unexpired subdivision or parcelling permit; in a spatial implementation plan 'industrial area' means the category 'bedrijvigheid', except specific regional business parks for offices, for retail and buffers for business parks","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-32a956e5f9a96d92793b5555","versionStart":"2026-11-03","quote":"Definitie van het begrip gebied in de hieronder vermelde indelingsrubrieken"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-32a956e5f9a96d92793b5555","versionStart":"2026-11-03","quote":"De gebieden, vermeld in indelingsrubriek 4.3, rubriek 6.1, rubriek 6.2, rubriek 8, rubriek 9, rubriek 10, rubriek 11, rubriek 12.1, rubriek 12.4, rubriek 13.2, rubriek 14, rubriek 15, rubriek 16.3, rubriek 17, rubriek 19, rubriek 20.3.1, rubriek 20.3.3, rubriek 20.3.5, rubriek 21, rubriek 22, rubriek 23.2, rubriek 23.3, rubriek 25, rubriek 26, rubriek 28.2, rubriek 28.4, rubriek 29, rubriek 30, rubriek 31.1, rubriek 33, rubriek 34, rubriek 36, rubriek 40, rubriek 41, rubriek 42, 43.1, rubriek 44, rubriek 45 en rubriek 46 en rubriek 53.2 zijn de gebieden zoals bepaald door de stedenbouwkundige voorschriften van een goedgekeurd plan van aanleg, een ruimtelijk uitvoeringsplan of een behoorlijk vergunde, niet-vervallen verkavelingsvergunning of omgevingsvergunning voor het verkavelen van gronden."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-32a956e5f9a96d92793b5555","versionStart":"2026-11-03","quote":"Als de bestemming is vastgelegd in een ruimtelijk uitvoeringsplan, wordt onder \"industriegebied\" de categorie van gebiedsaanduiding \"bedrijvigheid\" verstaan, met uitzondering van de volgende gebiedsaanduidingen die onder deze categorie vallen :\n- specifiek regionaal bedrijventerrein voor kantoren;\n- specifiek regionaal bedrijventerrein voor kleinhandel;\n- buffer voor bedrijventerreinen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c4bee0f9e7e53cc4cea14e48","versionStart":"2026-11-03","quote":"Art. Toelichting (vanaf 2026-11-03)"}],"actor":{"text":"A company checking whether its yard or installation lies 'wholly in an industrial area' for a classification-list threshold.","evidenceIds":["e2","e3"]},"action":{"text":"Determines the area from the urban-planning rules of an approved plan of land use, a spatial implementation plan or a valid, unexpired subdivision or parcelling permit, and in a spatial implementation plan reads 'industrial area' as the category 'bedrijvigheid' minus the listed sub-designations.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Not industrial area within 'bedrijvigheid': specific regional business parks for offices, specific regional business parks for retail, and buffers for business parks.","evidenceIds":["e3"]}],"timing":[{"text":"The definition is part of the explanatory part of annex 1 ('Art. Toelichting'), shown in its version from 3 November 2026.","evidenceIds":["e4"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); the definition closes the explanatory part of annex 1, headed 'Art. Toelichting (vanaf 2026-11-03)' two passages earlier; the heading 'Art. Rubriek 1 tot 2.3.4.1.' that follows it in the same passage opens the next block. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The classification list (annex 1 to VLAREM II, 'BIJLAGE 1. INDELINGSLIJST') is extracted as table rows separated by '|' (rubric | description | class | remarks | coordinator | environmental management system | VLAREBO); the passage index mechanically labels these rows 'Art. 5.59.1.2 §3', which is an extraction artefact and not the legal locator. Empty cells and row breaks were read from the extraction and must be checked in the authentic annex.","The quoted list of rubrics using this area notion is long and was quoted in full; which zone applies to a given parcel must be checked in the plans themselves (Geopunt or the municipality), not inferred by Flie.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-318f3654-b53f-4e72-a4b7-08db1be633d3

- inputSha256: `11b2d3b04d6949e2777f5caf4ea3e358c1fde07adb601c05503ffff0d9c39027`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-9e61a5bce0b1ccc30e76113a (cited), flemish-vlarem-ii-1995/p-3f709bf2fed2513da2c35910 (cited), flemish-vlarem-ii-1995/p-fda706a37f6bce5908d8dbc2 (cited), flemish-vlarem-ii-1995/p-bc30cc60d5c9a4cc6a569292 (cited), flemish-vlarem-ii-1995/p-2fac2781995b20d44ec1be77 (context), flemish-vlarem-ii-1995/p-b4b858bd3d792b75befebdbd (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-a9bf651e42ad60929745d4da (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c91c23bcbc4e1b8c95d727cb (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-f6349bf9bb4aa7fb25ab0519 (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c9055f4e3e0f69fb42ba29a5 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-432deb3289d9f7977a22b3e8 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-7b65af48da4eb66b8d6bf2f2 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-ee0fe76b5c0553a5cfea86c9 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-1da3ef29fe149a95025b832b (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-eebc543041c06a7aaa448dce (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-979e99f35465cf5f126c90a1 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-3fa0e166a226a0e54c523dab (context), flemish-water-catchment-delineation-decree-1985/p-06a4d3f37d70d8fe496ab93f (context), flemish-water-catchment-delineation-decree-1985/p-e47f66dc6ed1b579c3bc5169 (cited), flemish-water-catchment-delineation-decree-1985/p-49095dc5291bd9b2a616870d (cited), flemish-water-catchment-delineation-decree-1985/p-e36b14b9bb98104d413e0a91 (context), flemish-vlarem-ii-1995/p-f9fb10f1e3e08219f3e41c81 (context), flemish-vlarem-ii-1995/p-3635f90ffdd36990cb507b64 (cited), flemish-vlarem-ii-1995/p-deeabd71f8da32adc8be24fc (context)

```json
{"schemaVersion":"1.1.0","id":"lk-318f3654-b53f-4e72-a4b7-08db1be633d3","kind":"threshold","title":"Flemish VLAREM II art. 5.6.1.3.7 (flammable liquids in above-ground storage, rubric 6.4): inside a water-catchment area or protection zone the bund holds the total capacity of all tanks or containers in it; outside such zones a bund for fixed tanks holds the capacity of the largest tank (double-walled tanks with permanent leak detection are not counted, and a raised edge suffices for sufficiently viscous products shown by the operator's risk analysis), and a bund for mobile containers may be limited to 10% of their total capacity but never less than the largest container; with rubric 17 dangerous liquids in the same bund the strictest rules apply","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3f709bf2fed2513da2c35910","versionStart":"2015-06-01","quote":"§1. Voor opslagplaatsen in vaste houders of verplaatsbare recipiënten gelegen binnen een waterwingebied of beschermingszone, is de minimale capaciteit van de inkuiping gelijk aan het totale waterinhoudsvermogen van alle erin geplaatste houders of recipiënten."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fda706a37f6bce5908d8dbc2","versionStart":"2015-06-01","quote":"§2. Voor opslagplaatsen in vaste houders, gelegen buiten een waterwingebied of beschermingszone dient de minimale capaciteit van de inkuiping het waterinhoudsvermogen van de grootste houder te kunnen bevatten. Dubbelwandige houders uitgerust met een permanent lekdetectiesysteem hoeven niet in rekening te worden gebracht."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fda706a37f6bce5908d8dbc2","versionStart":"2015-06-01","quote":"Als uit een risicoanalyse van de exploitant blijkt dat producten in opgeslagen toestand over een voldoende hoge dynamische viscositeit (zoals bijvoorbeeld extra zware stookolie) beschikken, volstaat echter een opstaande rand."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fda706a37f6bce5908d8dbc2","versionStart":"2015-06-01","quote":"Bij opslag van brandbare vloeistoffen samen met gevaarlijke vloeistoffen ingedeeld in rubriek 17 in één inkuiping worden de strengste voorschriften nageleefd."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bc30cc60d5c9a4cc6a569292","versionStart":"2015-06-01","quote":"§3. Voor de opslagplaatsen gelegen buiten een waterwingebied of beschermingszone van brandbare vloeistoffen in verplaatsbare recipiënten mag de capaciteit van de inkuiping worden beperkt tot 10% van het totale waterinhoudsvermogen van de erin opgeslagen recipiënten. In ieder geval is de capaciteit van de inkuiping minstens gelijk aan het inhoudsvermogen van het grootste recipiënt geplaatst in de inkuiping."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9e61a5bce0b1ccc30e76113a","versionStart":"2015-06-01","quote":"ART. 5.6.1.3.7. (vanaf 2015-06-01)"},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-c91c23bcbc4e1b8c95d727cb","versionId":"1553163","versionStart":"2026-11-03","quote":"6.4. | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:\n| 1° | | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | | | | 3\n| 2° | | meer dan 50.000 l tot en met 5.000.000 l | | | | | 2 | | | | A*"},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-f6349bf9bb4aa7fb25ab0519","versionId":"1553163","versionStart":"2026-11-03","quote":"| 3° | | meer dan 5.000.000 l | | | | | 1 | | B | M2 | B*"},{"id":"e9","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7b65af48da4eb66b8d6bf2f2","versionId":"1533300","versionStart":"2026-12-12","quote":"1° brandbare vloeistoffen : de vloeistoffen die op basis van de etikettering niet gekenmerkt zijn door een gevarenpictogram volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C, of de vloeibare brandstoffen die op basis van de etikettering niet gekenmerkt zijn door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C;"},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-628a88590184136c92f453f6","versionId":"1553166","versionStart":"2026-11-03","quote":"Voor de subrubricering van vloeibare brandstoffen moet evenwel uitsluitend met het gevarenpictogram GHS02 rekening gehouden worden. Vloeibare brandstoffen die niet gekenmerkt worden door gevarenpictogram GHS02, worden ingedeeld in rubriek 6.4 in plaats van in rubriek 17.3."},{"id":"e11","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-eebc543041c06a7aaa448dce","versionId":"1553166","versionStart":"2026-11-03","quote":"17.3.2.1.1. | gasolie, diesel, lichte stookolie en gelijkaardige vloeistoffen met een vlampunt ≥ 55 °C met een gezamenlijke opslagcapaciteit van:\n17.3.2.1.1. | 1° | a) | | | 5 ton tot en met 20 ton als de inrichting hoort bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | 3"},{"id":"e12","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-979e99f35465cf5f126c90a1","versionId":"1553166","versionStart":"2026-11-03","quote":"17.3.2.1.1. | | b) | | | 100 kg tot en met 20 ton voor andere inrichtingen dan de inrichtingen, vermeld in punt a | | 3\n17.3.2.1.1. | 2° | meer dan 20 ton tot en met 500 ton | | | | | 2 | | | | A*\n17.3.2.1.1. | 3° | meer dan 500 ton | | | | | 1 | | B | M2 | B*"},{"id":"e13","sourceId":"flemish-water-catchment-delineation-decree-1985","passageId":"p-e47f66dc6ed1b579c3bc5169","versionId":"1013093","quote":"Een waterwingebied wordt begrensd door de lijn die op maximaal 20 m afstand ligt van de buitengrenzen van de kunstwerken en inrichtingen, bestemd voor het winnen en verzamelen van grondwater."},{"id":"e14","sourceId":"flemish-water-catchment-delineation-decree-1985","passageId":"p-49095dc5291bd9b2a616870d","versionId":"1013094","quote":"1° de beschermingszones type I: door het geheel der punten, vanwaar het water de putten, opvangplaatsen, enz. van het waterwingebied kan bereiken na een tijd die kleiner is dan 24 uur en met als minimale buitengrens voor deze zone, de grens van het waterwingebied;\n2° de beschermingszone type II, \"bacteriologische zone\": door het geheel der punten vanwaar het water de putten, opvangplaatsen, enz. van het waterwingebied kan bereiken na een tijd van minder dan zestig dagen, met als buitenste maximale grens een lijn, gelegen op 150 m voor artesische grondwaterwinningen en 300 m voor alle andere;"},{"id":"e15","sourceId":"flemish-water-catchment-delineation-decree-1985","passageId":"p-49095dc5291bd9b2a616870d","versionId":"1013094","quote":"3° de beschermingszone type III, \"chemische zone\": door het geheel der punten van het voedingsgebied van de grondwaterwinning, met voor freatische waterlagen als een buitenste grens, een lijn gelegen op maximum 2 000 m van de grens van het waterwingebied."},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3635f90ffdd36990cb507b64","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst."}],"actor":{"text":"The operator of a classified storage of flammable liquids in fixed tanks or mobile containers.","evidenceIds":["e6","e16"]},"action":{"text":"Provides a bund with at least the minimum capacity for its location and type of storage.","evidenceIds":["e1","e2","e5"]},"conditions":[{"text":"Inside a water-catchment area or protection zone: total capacity of all tanks or containers.","evidenceIds":["e1"]},{"text":"Outside those zones: largest fixed tank, or for mobile containers 10% of the total but at least the largest container.","evidenceIds":["e2","e5"]},{"text":"Flammable liquids stored together with rubric 17 dangerous liquids in one bund follow the strictest rules.","evidenceIds":["e4"]},{"text":"Rubric 6.4 covers stores of 'brandbare vloeistoffen': liquids not labelled with a CLP hazard pictogram, and liquid fuels not labelled with GHS02, with a flash point above 60 °C up to 250 °C. Liquid fuels labelled GHS02 are classified under rubric 17.3 instead (diesel, gas oil, light heating oil and similar liquids with a flash point of 55 °C or more under rubric 17.3.2.1.1).","evidenceIds":["e9","e10","e11"]},{"text":"Water-catchment areas and protection zones are those delineated under the Flemish decree of 27 March 1985: a catchment area reaches at most 20 m beyond the catchment works; zone I covers points from which water reaches the catchment in under 24 hours; zone II ('bacteriological zone') under sixty days, at most 150 m (artesian) or 300 m (other catchments); zone III ('chemical zone') the recharge area, for phreatic aquifers at most 2,000 m from the catchment area.","evidenceIds":["e13","e14","e15"]}],"exceptions":[{"text":"Double-walled tanks with a permanent leak-detection system are not counted (outside protection zones).","evidenceIds":["e2"]},{"text":"A raised edge suffices if the operator's risk analysis shows a sufficiently high dynamic viscosity, such as extra heavy fuel oil.","evidenceIds":["e3"]}],"quantities":[{"text":"100% of all tanks (protection zones); 100% of the largest tank (fixed tanks elsewhere); 10% of the total but at least the largest container (mobile containers elsewhere).","evidenceIds":["e1","e2","e5"]},{"text":"Rubric 6.4 classes by total storage capacity: 200 l up to 50,000 l class 3 (except joint storage of less than 5 tonnes of gas oil, diesel, light heating oil and similar fuels serving a building used mainly as a dwelling); more than 50,000 l up to 5,000,000 l class 2; more than 5,000,000 l class 1. For comparison, rubric 17.3.2.1.1: 100 kg up to 20 tonnes class 3 (5 to 20 tonnes when serving a dwelling), more than 20 up to 500 tonnes class 2, more than 500 tonnes class 1.","evidenceIds":["e7","e8","e11","e12"]}],"limitations":["Research package rq-ebb1530eb4bac7ff75dc223fea48f096 (flemish-vlarem-ii-1995). Assigned passages p-9e61a5bce0b1ccc30e76113a, p-fda706a37f6bce5908d8dbc2; context passages p-3f709bf2fed2513da2c35910, p-bc30cc60d5c9a4cc6a569292.","Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force check (phase-2 follow-up of 9 December 2026): Codex Vlaanderen's consolidation of 9 December 2026 shows art. 5.6.1.3.7 (version from 1 June 2015) as the current version, with no later or announced future version. A consolidation is not the Official Gazette: the Gazette texts of the amending decrees were not read.","Afdeling 5.6.1 applies to storage of flammable liquids classified under rubric 6.4 of the classification list (art. 5.6.1.1.1 § 1, context passage p-3635f90ffdd36990cb507b64). Classification (phase-2 follow-up): annex 1 (classification list, version from 3 November 2026, Codex article versions 1553163 for rubrics 4-7.14 and 1553166 for rubrics 16-18.7, archived as readable per-rubric copies) is now quoted for rubrics 6.4 and 17.3.2.1.1; Codex shows no later or announced version of these parts on 9 December 2026. Which rubric a stored fuel falls under depends on its label (GHS02 or not) and flash point as stated on its label or safety data sheet, which Flie does not know; whether a particular depot, yard or site tank is classified, and in which class, is not concluded here. The definition of 'brandbare vloeistoffen' sits under an art. 1.1.2 heading that names chapters 4.1, 5.17 and 6.5 and sections 5.6.2 and 5.6.3 but not section 5.6.1; reading it as the definition used by rubric 6.4 and section 5.6.1 rests on the rubric 17 note that sends liquid fuels without GHS02 to rubric 6.4. The art. 1.1.2 versions of 11 and 12 December 2026 leave these definitions unchanged (compared word for word with the saved copies on 10 December 2026); the version from 12 December 2026 is quoted. A GHS02-labelled diesel, gas oil or heating oil stored in the same depot falls under rubric 17.3.2.1.1, for which chapter 5.17 has its own rules (for example lk-a8c8df04 on bund capacity).","Phase-2 follow-up: the delineation decree of 27 March 1985 (flemish-water-catchment-delineation-decree-1985, arts. 19-20, Codex versions without a start date, no future version on 9 December 2026) gives the criteria only. Each zone is fixed for a named catchment by a separate government decision (art. 14) with its own maps, none of which is archived; Flie cannot tell whether a depot lies in a zone. The activities decree of the same date bans storing list I or II substances (including mineral oils and hydrocarbons) on or in the soil in zones II and III unless the hydrocarbon tank meets VLAREM II title II (see lk-95a32afc-74fa-4947-bb5d-29ad08132e4c). Art. 3.2.3.3 (lk-3743e9a6) applies art. 5.6.1.3.7 to existing storage only from 1 June 2018.","For Flie: relevant to a company's own depot and to installers of tanks, but only for fuels that are not GHS02-labelled (rubric 6.4). Corrected in the phase-2 follow-up: the earlier example 'diesel tanks' was too broad, because a GHS02-labelled diesel falls under rubric 17.3.2.1.1 and the matching bund rule of art. 5.17.4.3.7 (lk-a8c8df04). A depot checklist kept by the office could record bund capacity per storage; no computed compliance.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Art. 1.1.2 is quoted from its version from 12 December 2026 (Codex article version 1533300, saved as flemish-vlarem-ii-art-1-1-2-2026-12-12, no end date when read on 10 December 2026). The follow-up of 10 December 2026 compared it word for word with the version from 3 November to 10 December 2026 (in flemish-vlarem-ii-1995) and with the version for 11 December 2026 only (flemish-vlarem-ii-art-1-1-2-2026-12-11): the definitions quoted here read the same in all three. The version of 11 December 2026 replaces only the air-quality definitions under \"Luchtverontreiniging: milieukwaliteitsnormen en beleidstaken (deel 2)\" (decree of 1 October 2026 on air quality); the version from 12 December 2026 also changes the fugitive-VOC definitions (section 4.4.6) and corrects the hyphenation typo \"uitge-voerd\" in the definition of \"locatie\". The one-day version of 11 December 2026 is not quoted separately; until 12 December 2026 the quoted version is not yet in force, and the wording that applies up to then is the same."]}
```

## lk-323308df-b344-4dbf-b49a-d8e89417c98a

- inputSha256: `b6b62a9faa577331cc455e8416d98bee0f440c4ba1632e99b8c39b17ed86e81a`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-cd7a472c724eaf25867d4089 (context), flemish-vlarem-ii-1995/p-ce326a3f14c1d5a266fc4916 (cited), flemish-vlarem-ii-1995/p-c8a7cad1cb5727602dbde0f6 (cited), flemish-vlarem-ii-1995/p-5d664b78767ab5c1c0962a9c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-323308df-b344-4dbf-b49a-d8e89417c98a","kind":"definition","title":"VLAREM II art. 5.2.4.1.8 § 1, 6° (landfills for non-hazardous waste, category 2, version from 8 April 2024): rubble and demolition materials, except asbestos-containing waste, are among the wastes that may be landfilled on a category 2 landfill, without prejudice to arts. 5.2.4.1.2 § 1, 5.2.4.1.9 and 5.2.4.1.10","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ce326a3f14c1d5a266fc4916","versionStart":"2024-04-08","quote":"ART. 5.2.4.1.8. (vanaf 2024-04-08)\nCriteria voor stortplaatsen voor niet gevaarlijke afvalstoffen"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c8a7cad1cb5727602dbde0f6","versionStart":"2024-04-08","quote":"§ 1. Onverminderd de bepalingen van artikel 5.2.4.1.2, § 1, 5.2.4.1.9 en 5.2.4.1.10 kunnen op een stortplaats van categorie 2, bedoeld in subrubriek 2.3.6, b) van de indelingslijst, de volgende afvalstoffen van huishoudelijke of andere herkomst, worden gestort :"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c8a7cad1cb5727602dbde0f6","versionStart":"2024-04-08","quote":"6° puin, afbraakmaterialen met uitzondering van asbesthoudende afvalstoffen;"}],"actor":{"text":"Operator of a category 2 (non-hazardous waste) landfill.","evidenceIds":["e1","e2"]},"action":{"text":"May landfill rubble and demolition materials.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Subject to arts. 5.2.4.1.2 § 1, 5.2.4.1.9 and 5.2.4.1.10, which were not read for this proposition.","evidenceIds":["e2"]}],"exceptions":[{"text":"Asbestos-containing waste is excluded from this entry.","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 5.2.4.1.8 is shown in its version 'vanaf 2024-04-08'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The acceptance criteria of §§ 3-7 (p-9d055d431b8d8f2c3f0bb942, p-4d9ff1a2717c69e3c47c508f, p-c40ae439b7fd1e9ca17adb41) and the permit of the landfill also apply; they were read but not restated.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-3252d8e5-419a-4ed0-8676-cb28c267fde8

- inputSha256: `ded3fd19156a0a4fe29126e390469441fc92e9e2fa666d712ceee645aef2fd5c`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-0d831405a68e10b3f11cc7df (context), flemish-vlarem-ii-1995/p-932f3fe31ae03908c22a466d (cited), flemish-vlarem-ii-1995/p-f29cdfa6390b49635705acd0 (cited), flemish-vlarem-ii-1995/p-6148294db56429603348ce44 (context), flemish-vlarem-ii-1995/p-fd76128f3e8b032d22383fab (context), flemish-vlarem-ii-1995/p-fe38a89c61bd96dcf5a9d92d (cited), flemish-vlarem-ii-1995/p-6cfe6869f60d72bfb88586fa (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3252d8e5-419a-4ed0-8676-cb28c267fde8","kind":"obligation","title":"Rainwater from outdoor waste storage (VLAREM II art. 5.2.1.7 §§ 5-6 and annex 5.3.2, 48°): storage installations under rubrics 2.1.1, 2.1.2, 2.2.1 and 2.2.2 provide at least a silt trap and a hydrocarbon separator for contaminated rainwater from uncovered outdoor storage, except storage of inert waste and non-tar asphalt; above 4,000 t of such storage the sectoral discharge standards of annex 5.3.2, 48° apply, at or below 4,000 t preventive measures; waste in annex 5.2.1.7 is stored covered","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-932f3fe31ae03908c22a466d","versionStart":"2022-11-26","quote":"Behalve in geval van andersluidende bepalingen als vermeld in dit hoofdstuk, voorzien inrichtingen voor de opslag van afvalstoffen, vermeld in rubriek 2.1.1, 2.1.2, 2.2.1 en 2.2.2 van de indelingslijst, met uitzondering van inrichtingen voor de opslag van inerte afvalstoffen en niet-teerhoudend asfalt, de niet-overdekte buitenopslag van afvalstoffen minimaal van een slibvang en een KWS-afscheider voor de behandeling van het verontreinigd hemelwater, afkomstig van deze opslagplaats tenzij het afvalwater al gezuiverd wordt via een eigen waterzuiveringsinstallatie. De koolwaterstofafscheider werkt en wordt onderhouden conform afdeling 4.2.3bis."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-932f3fe31ae03908c22a466d","versionStart":"2022-11-26","quote":"Voor de lozing van verontreinigd hemelwater dat afkomstig is van de inrichtingen, vermeld in het tweede lid, waarvan de niet-overdekte buitenopslag van de afvalstoffen, met uitzondering van de opslag van de inerte afvalstoffen en niet-teerhoudend asfalt, een opslagcapaciteit van meer dan 4000 ton betreft, zijn, behalve als dat anders is bepaald in de vergunning, de sectorale normen, vermeld in bijlage 5.3.2, 48°, van toepassing. De opslagcapaciteit van de inrichting wordt bepaald overeenkomstig de vergunning en bij ontstentenis overeenkomstig het goedgekeurde werkplan.\nVoor de lozing van verontreinigd hemelwater dat afkomstig is van de inrichtingen, vermeld in het tweede lid, waarvan de niet-overdekte buitenopslag van de afvalstoffen, met uitzondering van de opslag van de inerte afvalstoffen en niet-teerhoudend asfalt, een opslagcapaciteit van 4000 ton of minder betreft, moet er voldaan worden aan de nodige preventieve maatregelen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-932f3fe31ae03908c22a466d","versionStart":"2022-11-26","quote":"Voor ingedeelde inrichtingen of activiteiten die voor 26 september 2022 vergund zijn, gelden de verplichtingen, vermeld in het tweede lid, vanaf 26 september 2023."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f29cdfa6390b49635705acd0","versionStart":"2022-11-26","quote":"§6. Tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of tenzij het afvalwater gezuiverd wordt via een eigen waterzuiveringsinstallatie worden de afvalstoffen in de lijst, vermeld in bijlage 5.2.1.7, die bij dit besluit is gevoegd, overdekt opgeslagen."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f29cdfa6390b49635705acd0","versionStart":"2022-11-26","quote":"Voor inrichtingen die voor 1 oktober 2019 vergund zijn, gelden de verplichtingen, vermeld in het eerste lid, vanaf 1 oktober 2022."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fe38a89c61bd96dcf5a9d92d","versionStart":"2022-11-26","quote":"48. Verontreinigd hemelwater van inrichtingen voor de opslag van afvalstoffen (de inrichtingen, vermeld in rubriek 2.1.1, 2.1.2, 2.2.1 en 2.2.2 van de indelingslijst), waarvan de niet-overdekte buitenopslag van de afvalstoffen, met uitzondering van de opslag van de inerte afvalstoffen en niet-teerhoudend asfalt, een opslagcapaciteit van meer dan 4000 ton betreft, overeenkomstig de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of bij ontstentenis overeenkomstig het goedgekeurde werkplan:"}],"actor":{"text":"Operators of waste storage installations under rubrics 2.1.1, 2.1.2, 2.2.1 and 2.2.2 of the classification list.","evidenceIds":["e1"]},"action":{"text":"Treat contaminated rainwater from uncovered outdoor waste storage with at least a silt trap and a hydrocarbon separator operated and maintained under section 4.2.3bis; meet the sectoral discharge standards or preventive measures depending on storage capacity; store the waste listed in annex 5.2.1.7 under cover.","evidenceIds":["e1","e2","e4"]},"conditions":[{"text":"The silt trap and separator are not needed if the wastewater is already treated in the installation's own treatment plant, and apply 'except where this chapter provides otherwise'.","evidenceIds":["e1"]},{"text":"The covered-storage duty applies unless the permit provides otherwise or the wastewater is treated in an own treatment plant.","evidenceIds":["e4"]},{"text":"Storage capacity is determined by the permit, or failing that by the approved work plan.","evidenceIds":["e2","e6"]}],"exceptions":[{"text":"Storage of inert waste and non-tar-containing asphalt is excluded from the silt-trap and separator duty and from the capacity count.","evidenceIds":["e1","e2"]}],"timing":[{"text":"For installations permitted before 26 September 2022 the silt-trap and separator duty applies from 26 September 2023.","evidenceIds":["e3"]},{"text":"For installations permitted before 1 October 2019 the covered-storage duty applies from 1 October 2022.","evidenceIds":["e5"]}],"quantities":[{"text":"More than 4,000 t of uncovered outdoor storage capacity (other than inert waste and non-tar asphalt): sectoral standards of annex 5.3.2, 48° unless the permit provides otherwise; 4,000 t or less: necessary preventive measures.","evidenceIds":["e2","e6"]}],"limitations":["The heading of annex 5.3.2, 48° appears inside passage p-fe38a89c61bd96dcf5a9d92d, which the mechanical index labels art. 6.13.2.6; the parameter values of the annex (e.g. suspended solids, PAHs, metals) continue in p-6cfe6869f60d72bfb88586fa and were not reproduced as claims.","Annex 5.2.1.7 (list of waste to be stored covered) was not read; Flie cannot tell which waste a company stores under cover.","Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…), plain text without version IDs; the article heading gives the start date of the archived wording. Whether this wording is still in force on the date of use, and later amendments, were not verified against the Belgian Official Gazette.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions or exceptions, and applicability to a given company, site or installation (classification in the VLAREM I list, permit conditions) was not checked."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-599b3be0ed38b2c2bf51e60c (context by lk-22f89633-660f-4684-ac77-139c33896d7d)

```text
ART. 5.6.1.3.16. (vanaf 2025-01-01)
Alleen houders waarvan de vulleiding voorzien is van een groene klever of plaat, zoals vermeld in artikel 5.6.1.3.15, mogen worden gevuld, bijgevuld en geëxploiteerd.
Houders waarvan de vulleiding voorzien is van een oranje klever of plaat, vermeld in artikel 5.6.1.3.15, mogen nog worden gevuld of bijgevuld tijdens een overgangsperiode van maximum zes maanden. Die gaat in op de eerste van de maand die volgt op de maand, vermeld op de bedoelde oranje klever of plaat. In dit geval wordt een nieuwe controle uitgevoerd vóór het verstrijken van voormelde termijn.
Het verlenen van een oranje klever of plaat is eenmalig voor de vastgestelde gebreken, met andere woorden de oranje klever of plaat wordt, afhankelijk van het al dan niet voldoen van de voorheen vastgestelde gebreken aan de bepalingen van dit reglement, gevolgd door een groene of rode klever.
In afwijking van het tweede lid kan deze overgangsperiode van zes maanden door de deskundige of erkend technicus uitzonderlijk verlengd worden voor maatregelen die niet binnen de zes maanden uitgevoerd kunnen worden. De maatregelen en termijnen worden in dit geval schriftelijk vastgelegd. De deskundige of erkend technicus volgt de implementatie van de maatregelen verder op en beslist of frequentere tussentijdse controles op de betrokken houder en de installatie nodig zijn. Indien na afloop van de overgangsperiode de initieel vastgestelde gebreken niet verholpen werden, krijgt de houder en de installatie een rode klever of plaat.
Het is verboden houders waarvan de vulleiding voorzien is van een rode klever of plaat, vermeld in artikel 5.6.1.3.15, te vullen of te laten vullen. De exploitant dient alle nodige maatregelen te treffen, overeenkomstig het attest van de erkende milieudeskundige, bevoegd deskundige of stookolietechnicus, om de opslaginstallatie terug in goede staat te brengen waarna de opslaginstallatie terug aan een controle dient onderworpen. Binnen de veertien dagen nadat een rode klever of plaat aangebracht werd, maakt de erkende milieudeskundige, bevoegde deskundige of de stookolietechnicus hiervan melding bij de toezichthouder en, als het gaat om houders die zich bevinden in waterwingebied of een beschermingszone van type I, II of III van grondwaterwinningen die bestemd is voor de openbare watervoorziening, ook bij de betrokken drinkwatermaatschappij.
Het is eveneens verboden houders waarvan de vulleiding niet voorzien is van een klever of plaat, vermeld in artikel 5.6.1.3.15, te vullen of te laten vullen.
```

### flemish-vlarem-ii-1995 p-79d652f0e63ca83410c6a23e (cited by lk-22f89633-660f-4684-ac77-139c33896d7d)

```text
ART. 5.6.1.3.19. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-968c4f301acbc7ed3dced8ac (context by lk-22f89633-660f-4684-ac77-139c33896d7d)

```text
§1. Als lekken worden vastgesteld treft de exploitant de nodige maatregelen om explosiegevaar te voorkomen en om verdere bodem- en grondwaterverontreiniging zoveel mogelijk te beperken.
```

### flemish-vlarem-ii-1995 p-7effc43565faaf2df9cda26a (cited by lk-22f89633-660f-4684-ac77-139c33896d7d)

```text
§2. Na vakkundige herstelling mag de houder slechts opnieuw in gebruik worden genomen nadat een attest werd afgeleverd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige of voor de opslag van brandbare vloeistoffen bestemd voor de verwarming van gebouwen door een erkende stookolietechnicus. Hieruit moet ondubbelzinnig blijken dat de houder en de installatie voldoen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-c277a5d3b6437fbc31e032ca (cited by lk-22f89633-660f-4684-ac77-139c33896d7d)

```text
§3. Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt binnen een termijn van 36 maanden de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.
Bij materiële onmogelijkheid om de houder te verwijderen, wordt binnen dezelfde termijn, in overleg met een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of met een bevoegd deskundige of voor de opslag van brandbare vloeistoffen bestemd voor de verwarming van gebouwen met een erkende stookolietechnicus, de houder geledigd en gereinigd en worden de nodige maatregelen getroffen voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen.
Vanaf 1 juni 2015 stelt de deskundige of de erkende stookolietechnicus naar aanleiding van de buitengebruikstelling van de houder een attest op waaruit ondubbelzinnig blijkt dat de buitengebruikstelling werd uitgevoerd volgens de regels van het vak. Dit attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of de erkende stookolietechnicus. De Vlaamse minister kan de minimaal vereiste inhoud nader vaststellen en de vorm van het attest bepalen.
```

### flemish-vlarem-ii-1995 p-12b3b020f55841c39f8fa13a (context by lk-22f89633-660f-4684-ac77-139c33896d7d)

```text
ART. 5.16.8.2. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-2ee4d8bf7903dc8d94b6c228 (context by lk-22f89633-660f-4684-ac77-139c33896d7d)

```text
ART. 5.17.4.3.18. (vanaf 2025-01-01)
Houders waarvan de vulleiding voorzien is van een groene klever of plaat, zoals vermeld in artikel 5.17.4.3.17, mogen worden gevuld, bijgevuld en geëxploiteerd.
Houders waarvan de vulleiding voorzien is van een oranje klever of plaat, vermeld in artikel 5.17.4.3.17, mogen nog worden gevuld of bijgevuld en geëxploiteerd tijdens een overgangsperiode van maximum zes maanden. Die gaat in op de eerste van de maand die volgt op de maand, vermeld op de bedoelde oranje klever of plaat. In dit geval wordt een nieuwe controle uitgevoerd vóór het verstrijken van voormelde termijn. Het verlenen van een oranje klever of plaat is eenmalig voor de vastgestelde gebreken, met andere woorden de oranje klever of plaat wordt, afhankelijk van het al dan niet voldoen van de voorheen vastgestelde gebreken aan de bepalingen van dit reglement, gevolgd door een groene of rode klever.
In afwijking van het tweede lid kan deze overgangsperiode van zes maanden door de deskundige of erkend technicus uitzonderlijk verlengd worden voor maatregelen die niet binnen de zes maanden uitgevoerd kunnen worden. De maatregelen en termijnen worden in dit geval schriftelijk vastgelegd. De deskundige of erkend technicus volgt de implementatie van de maatregelen verder op en beslist of frequentere tussentijdse controles op de betrokken houder en de installatie nodig zijn. Indien na afloop van de overgangsperiode de initieel vastgestelde gebreken niet verholpen werden, krijgt de houder en de installatie een rode klever of plaat.
Het is verboden houders waarvan de vulleiding voorzien is van een rode klever of plaat, vermeld in artikel 5.17.4.3.17, te vullen of te laten vullen. De exploitant treft alle nodige maatregelen, overeenkomstig het attest van de erkende milieudeskundige, bevoegd deskundige of stookolietechnicus, om de opslaginstallatie terug in goede staat te brengen waarna de opslaginstallatie terug aan een controle dient onderworpen. Binnen de veertien dagen nadat een rode klever of plaat aangebracht werd, maakt de erkende milieudeskundige, bevoegde deskundige of de stookolietechnicus hiervan melding bij de toezichthouder en, als het gaat om houders die zich bevinden in waterwingebied of een beschermingszone van type I, II of III van grondwaterwinningen die bestemd is voor de openbare watervoorziening, ook bij de betrokken drinkwatermaatschappij.
Het is eveneens verboden houders waarvan de vulleiding niet voorzien is van een klever of plaat, vermeld in artikel 5.17.4.3.17, te vullen of te laten vullen.
```

### flemish-vlarem-ii-1995 p-46f5e9aff12824bf6d02c9a3 (cited by lk-22f89633-660f-4684-ac77-139c33896d7d)

```text
ART. 5.17.4.3.21. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-0d6efa5e2e392e4905e18222 (context by lk-22f89633-660f-4684-ac77-139c33896d7d)

```text
§1. Als er lekken worden vastgesteld, treft de exploitant de nodige maatregelen om explosiegevaar te voorkomen en om verdere bodem- en grondwaterverontreiniging zoveel mogelijk te beperken.
```

### flemish-vlarem-ii-1995 p-d4ead5ad16b8014282764032 (context by lk-22f89633-660f-4684-ac77-139c33896d7d)

```text
§2. Na vakkundige herstelling mag de houder slechts opnieuw in gebruik worden genomen nadat een attest werd afgeleverd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen door een erkende stookolietechnicus. Hieruit blijkt ondubbelzinnig dat de houder en de installatie voldoen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-03e73f6c3f5f174fa8148992 (cited by lk-22f89633-660f-4684-ac77-139c33896d7d)

```text
§3. Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt binnen een termijn van 36 maanden de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.
Bij materiële onmogelijkheid tot verwijderen van de houder, wordt binnen dezelfde termijn, in overleg met een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of met een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen met een erkende stookolietechnicus, de houder geledigd, gereinigd en worden de nodige maatregelen getroffen voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen..
Vanaf 1 juni 2015 stelt de deskundige of de erkende stookolietechnicus naar aanleiding van de buitengebruikstelling van de houder een attest op waaruit ondubbelzinnig moet blijken dat de buitengebruikstelling werd uitgevoerd volgens de regels van het vak. Dit attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of de erkende stookolietechnicus. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
```

### flemish-vlarem-ii-1995 p-0f774482b41e248fe316019b (context by lk-22f89633-660f-4684-ac77-139c33896d7d)

```text
ART. 6.5.1.1. (vanaf 2025-01-01)
De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg. Met opslaginstallatie wordt bedoeld het geheel van vaste houder(s), het systeem tegen overvulling, leidingen, in voorkomend geval inkuiping en lekdetectiesysteem en alle toebehoren tot aan de verbrandingsinstallatie en dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt.
De opslaginstallaties en hun onderdelen dienen gebouwd, getransporteerd, geplaatst en aangesloten volgens bijlage 5.17.2 en de toepasselijke codes van goede praktijk.
```

### flemish-vlarem-ii-1995 p-e9d07d7d5fcb08f12e22c0db (context by lk-23148df0-7bd1-44a4-8920-78446336e1f4)

```text
§ 5. De afdeling, bevoegd voor milieuhandhaving, wordt vooraf schriftelijk op de hoogte gebracht van de datum en de uitvoerder van de emissiemetingen. De resultaten van de emissiemetingen worden ter inzage gehouden van de toezichthoudende overheid.
BIJLAGE 5.28. (vanaf 2019-10-01)
Bijlage 5.28. Opslagplaatsen voor meststoffen
HOOFDSTUK I REGELS VAN GOED VAKMANSCHAP VOOR HET BOUWEN VAN OPSLAGPLAATSEN VOOR MENGMEST EN VLOEIBARE ANDERE MESTSTOFFEN (MESTKELDER)
```

### flemish-vlarem-ii-1995 p-b67e08f980da06907f2109f7 (cited by lk-23148df0-7bd1-44a4-8920-78446336e1f4)

```text
§1. Grondplaat
De grondplaat is een betonplaat, die minstens licht gewapend moet zijn en een dikte heeft van minimum 15 cm.
Zij moet worden ontworpen en uitgevoerd volgens NBN N 15-001, NBN B 15-103 en NBN B 15-104. Voor de berekening mag eveneens gebruik gemaakt worden van ENV 1992 (Eurocode 2). De ontwerper dient rekening te houden met de draagkracht en de zettingsgevoeligheid van de grond en met al de krachten, die zullen aangrijpen op de plaat.
Met betrekking tot de duurzaamheid moet zij o.a. voldoen aan AL de volgende voorwaarden :
een cement met een hoge sulfaatbestendigheid en low alkali moet gebruikt worden;
het beton moet beantwoorden aan de duurzaamheidseisen met betrekking tot blootstellingsklasse 5b (matig agressieve omgeving);
maximum water-cementfaktor van 0,5 en een minimum cementgehalte van 300 kg per m3;
het beton behoort minstens tot sterkteklasse C 25/30;
het beton dient nabehandeld te worden zoals voorgeschreven in hoofdstuk 10.6 van NBN B 15-001.
```

### flemish-vlarem-ii-1995 p-f9cffd465bfceeb4e3e3db94 (context by lk-23148df0-7bd1-44a4-8920-78446336e1f4)

```text
§2. Opstaande muur
De dikte en de constructie zijn zodanig dat zowel aan de druk van de omliggende grond als aan deze van de meststof kan worden weerstaan zonder vorming van scheuren welke infiltratie zouden toelaten.
De opstaande muren bestaan uit hetzij:
metselwerk van betonblokken met een dikte van minimum 19 cm (voor meer dan 80 cm diepte) en minimum 29 cm (voor meer dan 120 cm diepte);
De betonblokken moeten beantwoorden aan de norm NBN B 21-001, zijn vol, en behoren tot klasse f20 of hoger. Zij zijn geschikt voor buiten- en grondmetselwerk.
Met betrekking tot de hygrometrische krimp en opzwelling behoren zij tot de klasse ε 0,4. Zij dragen het BENOR-merk.
De metselmortel beantwoordt aan NBN B 14-001 en is van categorie M2. Zij is op basis van cement met een hoge sulfaatbestendigheid.
Omwille van de vereiste mestdichtheid moet de mortel tussen de blokken onderling en tussen de blokken en andere constructiedelen met de nodige zorg worden aangebracht. De voegen moeten steeds vol zijn.
metselwerk op basis van holle betonnen stapelblokken, die achteraf met wapening en beton gevuld worden. Deze stenen worden aanzien als een verloren bekisting. Voor de eisen met betrekking tot het beton, zie «opstaande muur uit gewapend beton».
metselwerk op basis van baksteen met een dikte van minimum 19 cm (voor meer dan 80 cm diepte) en minimum 29 cm (voor meer dan 120 cm diepte). De bakstenen moeten beantwoorden aan de norm NBN B 23-003 en behoren tot klasse f20 of hoger. Zij zijn van de soort «zeer vorstbestand» en geschikt voor buiten- en grondmetselwerk. De metselmortel beantwoordt aan NBN B 14-001, is van categorie M2 en op basis van cement met een hoge sulfaatbestendigheid. Omwille van de vereiste mestdichtheid moet de mortel tussen de stenen onderling en tussen de stenen en andere constructiedelen met de nodige zorg worden aangebracht. De voegen moeten steeds vol zijn.
metselwerk van kalkzandsteen, volle of holle blokken met een dikte van minimum 19 cm (voor meer dan 80 cm diepte) en minimum 29 cm (voor meer dan 120 cm diepte). De stenen moeten beantwoorden aan de norm NBN B 21-003. Met betrekking tot de hygrometrische krimp behoren zij tot de klasse epsilon 0,4. De metselmortel beantwoordt aan de norm NBN B 14-001, is van categorie M3 of van categorie M2 en M1 op voorwaarde dat een cement met een hoge sulfaatbestendigheid wordt gebruikt. Omwille van de vereiste mestdichtheid moet de mortel tussen de blokken onderling en tussen de blokken en andere constructiedelen met de nodige zorg worden aangebracht. De voegen moeten steeds vol zijn.
kalkzandsteen-metselwerk met blokken of elementen, vol of hol, met lijmmortel verwerkt. De dikte bedraagt minimum 14 cm (voor meer dan 80 cm diepte) en minimum 19 cm (voor meer dan 120 cm diepte). De stenen moeten beantwoorden aan de norm NBN B 21-003 en dragen het BENOR-merk. Met betrekking tot de hygrometrische krimp behoren zij tot de klasse epsilon 0,4. De lijmmortel bevat cement als bindmiddel, alsook specifieke vul- en toeslagstoffen. De druksterkte bedraagt minimum 12,5 N/mm2; de hechtsterkte bedraagt minimum 0,4 N/mm2.
gewapend beton:
ontwerp en uitvoering volgens NBN B 15-001, NBN B 15-103 (of EN 1992) en NBN B 15-004. Minimale dikte: 10 cm.
het beton beantwoordt aan de duurzaamheidseisen met betrekking tot blootstellingsklasse 5 b, wanneer de bewaarplaats niet afgesloten is, en 5 c, wanneer ze wel afgesloten is:
5 b (matig agressieve omgeving): W/C < 0,5; min. 300 kg cement/m3
5 c (sterk agressieve omgeving): W/C < 0,45: min. 300 kg cement/m3
het beton met betrekking tot blootstellingsklasse 5 b behoort minstens tot sterkteklasse C 25/30; dit met betrekking tot blootstellingsklasse 5 c minstens tot sterkteklasse C 30/37.
cement met een hoge sulfaatbestendigheid dient aangewend te worden.
in afgesloten bewaarplaatsen dient het beton bedekt te worden met een zuurbestendige coating. Men kan ook opteren voor een verdikking van de betondekking met 1 cm.
```

### flemish-vlarem-ii-1995 p-5cfc8b8dba7fcb98c24337a6 (context by lk-23148df0-7bd1-44a4-8920-78446336e1f4)

```text
ART. 5.28.2.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-b4ee10c1565793dd75f466db (cited by lk-23148df0-7bd1-44a4-8920-78446336e1f4)

```text
§ 1. De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de sub-rubriek 28.2 van de indelingslijst met uitzondering van de opslagplaatsen van dierlijke mest die zijn gehecht aan een inrichting als bedoeld in de subrubrieken 9.3, 9.4, 9.5, 9.6, 9.7 en 9.8 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-120de6f30151304b06751eb8 (context by lk-23148df0-7bd1-44a4-8920-78446336e1f4)

```text
§2. De niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten worden als categorie 1-, categorie 2- of categorie 3-materiaal behandeld, verzameld en afgevoerd overeenkomstig de voorschriften, vermeld in de verordening dierlijke bijproducten en haar uitvoerende verordening (EU) nr. 142/2011.
```

### flemish-vlarem-ii-1995 p-dcc5abfed1870279cd6c866b (context by lk-23148df0-7bd1-44a4-8920-78446336e1f4)

```text
§ 1. Opslagplaatsen voor vaste dierlijke mest dienen uitgevoerd te worden zoals beschreven is in hoofdstuk 5.9., artikel 5.9.2.2 en artikel 5.9.8.5, § 1, § 2 en § 3.
```

### flemish-vlarem-ii-1995 p-c073a1522e039932ae74d02a (cited by lk-23148df0-7bd1-44a4-8920-78446336e1f4)

```text
§ 2. Opslagplaatsen voor mengmest moeten voldoen aan volgende voor­waarden:
a) de opslagplaats moet zijn vervaardigd van kunststof, hout, metaal, beton of een evenwaardig materiaal of uit een combinatie van deze materialen. De opslagplaats moet worden uitgevoerd overeenkomstig de regels van goed vakman-schap zoals beschreven in bijlage 5.28. bij dit besluit (hoofdstuk 1 voor de mestkelder, hoofdstuk 2 voor de mestsilo of hoofdstuk 3 voor het foliebassin of de mestzak.
b) de opslagplaats dient volledig te worden afgedekt. De afdekking moet bestaan uit, ofwel:
i) een betonnen, stalen of houten afdekking;
ii) een afdekking met vlakke of gegolfde platen van vezelce­ment of van kunststof;
iii) een drijvende afdekking;
iv) een afdekking uit kunststofzeilen;
De afdekking moet worden uitgevoerd overeenkomstig de bepalingen van bijlage 5.28, hoofdstuk 4, of enige andere code van goede praktijk, mits aanvaard door de afdeling Milieu, bevoegd voor de omgevingsvergunning. Voor de opslagplaatsen bestemd voor opslag van effluenten met een laag gehalte aan ammoniakale stikstof, zoals bepaald in het meststoffendecreet, afkomstig van mestbe- of mestverwerkingsinstallaties kan hiervan worden afgeweken in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit;
c) de opslagplaats moet zijn voorzien van een ontluchting met een voldoende grote diameter derwijze dat bij het verladen geen drukveranderingen in de opslagplaats kunnen ontstaan;
d) de constructie van een mengmestopslagplaats moet zodanig zijn uitgevoerd dat risico's voor de bedienende personen en derden worden vermeden; daartoe moeten de openingen voor het mengen van de mest en/of mangaten worden afge-dekt met een stevig deksel;
e) de opslagplaats mag niet voorzien zijn van overstorten noch afleidingskanalen naar een oppervlaktewater, een openbare riolering, een kunstmatige afvoerweg voor regenwater of naar een besterfput;
f) ter plaatse van de vul- en zuigleiding moet een mestdichte morsput van tenminste 125 l aanwezig zijn; leidingen en afsluiters die niet op vorstvrije diepte zijn aangelegd moeten tegen bevriezen zijn beschermd; in een vul- of aftapleiding die onder druk staat van de inhoud van de mestopslagplaats moeten tenminste twee afsluiters aanwezig zijn; de buitenste afsluiter moet met een veiligheidsslot kunnen worden afgesloten; in leidingen waarin hevelwerking kan optre-den, moeten afsluiters of ontluchtingsvoorzieningen zijn aangebracht;
g) voor mestopslag die bij een mestverwerkingsinstallatie hoort: De aanvoerdarm voor vloeibare mest vanuit de betreffende vrachtwagen beschikt over een vloeistofdichte snelkoppeling die past op de gesloten voorraadkelder of een gelijkwaardig alternatief. Ter hoogte van de koppelingen wordt ook in lekbakken voorzien die de mest alsnog kunnen opvangen. De vrachtwagen staat tijdens het lossen op een verharde vloer, voldoende dicht is zodat de bodem en het grond- en of oppervlaktewater niet verontreinigd kunnen worden. Alle run-off van deze verharding wordt opgevangen. Voor inrichtingen die voor 1 juli 2014 vergund zijn, gelden deze verplichtingen vanaf 1 juli 2017.
```

### flemish-vlarem-ii-1995 p-807547792634a26c2587b41d (context by lk-23148df0-7bd1-44a4-8920-78446336e1f4)

```text
§ 3. In afwijking van de bepalingen van § 1 mag voor een periode vanaf de datum van inwerkingtreding van dit besluit en verstrijkend op 1 januari 2000 dierlijke mest worden opgeslagen in een open mestsilo of open foliebassin, mits deze opslagplaatsen voldoen aan de volgende voorwaarden:
1° de opslagplaats mag niet zijn gehecht aan een inrichting als bedoeld in de subrubrieken 9.3, 9.4, 9.5, 9.6, 9.7 en 9.8 van de indelingslijst.
2° de opslagplaats:
a) dient volledig te zijn gelegen in een agrarisch gebied;
3° de opslagplaats, dient daarenboven gelegen te zijn op een afstand van tenminste:
a) 1.000 m van een woongebied en 500 m van een bevaarbare waterloop of een onbevaarbare geklasseerde waterloop en van een groengebied wanneer het een inrichting als bedoeld in subrubriek 28.2.c.1 betreft;
b) 1.500 m van een woongebied en 500 m van een bevaarbare waterloop of een onbevaarbare geklasseerde waterloop en van een groengebied wanneer het een inrichting als bedoeld in subrubriek 28.2.c.2 betreft;
4° de oplagplaats mag niet voorzien zijn van overstorten noch afleidingskanalen naar een oppervlaktewater, een openbare riolering, een kunstmatige afvoerweg voor regenwater of naar een besterfput.
```

### flemish-vlarem-ii-1995 p-a76736d960b205d6fccc71ea (context by lk-23148df0-7bd1-44a4-8920-78446336e1f4)

```text
§ 1. Opslagplaatsen voor andere vaste meststoffen voldoen aan al de volgende voorwaarden:
1° permanente opslagplaatsen voor andere vaste meststoffen zijn voorzien van een vloer die uitgevoerd is in verhard materiaal. De vloer is mestdicht. Als dat nodig is, wordt de mestdichtheid verzekerd door een mestbestendige afdichtingslaag. De opslagplaatsen zijn aan drie kanten omgeven door mestdichte wanden van voldoende hoogte die aan dezelfde eisen voldoen als de vloer. De vierde kant is zo aangelegd dat afspoeling van het drain- en regenwater uit die permanente opslagplaats niet mogelijk is;
2° de vloer is zo uitgevoerd dat uitloogwater en afvloeiwater worden opgevangen en verzameld in mestdichte, gesloten opslagruimten;
3° de opslagplaatsen worden zo geplaatst dat geurhinder voor de omgeving wordt voorkomen of beperkt tot de normale burenlast;
4° de opslagplaatsen voor andere vaste meststoffen en de bijbehorende opslagruimten zijn niet voorzien van overstorten of afleidingskanalen naar een oppervlaktewater, een openbare riolering, een kunstmatige afvoerweg voor regenwater of een verliesput.
```

### flemish-vlarem-ii-1995 p-b1a32f77de84946d0b901a41 (cited by lk-23148df0-7bd1-44a4-8920-78446336e1f4)

```text
§ 2. Opslagplaatsen voor andere vloeibare meststoffen voldoen aan al de volgende voorwaarden:
1° de bodem, de wanden en de kanaalverbindingen met andere opslagruimten worden gebouwd uit duurzame en degelijke materialen volgens de regels van goed vakmanschap, vermeld in bijlage 5.28, hoofdstuk 1, 2 of 3, onder de controle van een architect, een ingenieur-architect, een burgerlijk bouwkundig ingenieur, een industrieel ingenieur bouwkunde, een landbouwkundig ingenieur of een bio-ingenieur, zodat de hinder voor het leefmilieu wordt voorkomen of beperkt tot de normale burenlast. Binnen een waterwingebied of beschermingszones type I, II of III mogen alleen opslagruimten met bodem en opstaande muren uit gewapend beton, overeenkomstig de huidige Belgische of Europese normen en voorschriften of mestsilo's, worden geëxploiteerd. Als andere materialen worden gebruikt, wordt de degelijkheid van de voorgestelde uitvoering door een deskundige studie aangetoond. Die studie wordt ter beschikking gehouden van de toezichthouder;
2° de opslagplaats wordt volledig afgedekt. De afdekking is op een van de volgende manieren uitgevoerd:
a) een betonnen, stalen of houten afdekking;
b) een afdekking met vlakke of gegolfde platen van vezelcement of van kunststof;
c) een drijvende afdekking;
d) een afdekking uit kunststofzeilen;
3° de opslagplaats is voorzien van een ontluchting met een voldoende grote diameter zodat bij het verladen geen drukveranderingen in de opslagplaats kunnen ontstaan;
4° de constructie van een opslagplaats voor andere vloeibare meststoffen is zo uitgevoerd dat risico's voor de bedienende personen en derden worden vermeden, waardoor de openingen voor het mengen van de andere meststof of mangaten worden afgedekt met een stevig deksel;
5° de opslagplaats is niet voorzien van overstorten, noch van afleidingskanalen naar een oppervlaktewater, een openbare riolering, een kunstmatige afvoerweg voor regenwater of een besterfput;
6° ter hoogte van de vul- en zuigleiding is een mestdichte morsput van ten minste 125 liter aanwezig. De leidingen en afsluiters die niet op vorstvrije diepte zijn aangelegd, zijn beschermd tegen bevriezen. In een vul- of aftapleiding die onder druk staat van de inhoud van de opslagplaats voor andere vloeibare meststoffen zijn ten minste twee afsluiters aanwezig. De buitenste afsluiter kan met een veiligheidsslot worden afgesloten. In de leidingen waarin hevelwerking kan optreden, zijn afsluiters of ontluchtingsvoorzieningen aangebracht;
7° voor de opslag van andere vloeibare meststoffen die bij een mestverwerkingsinstallatie horen, beschikt de aanvoerdarm voor andere vloeibare meststoffen vanuit de betreffende vrachtwagen over een vloeistofdichte snelkoppeling die past op de gesloten voorraadkelder of een gelijkwaardig alternatief. Ter hoogte van de koppelingen wordt in lekbakken voorzien die de andere vloeibare meststoffen alsnog kunnen opvangen. De vrachtwagen staat tijdens het lossen op een verharde vloer, die voldoende dicht is zodat de bodem en het grond- of oppervlaktewater niet verontreinigd kunnen worden. Alle run-off van die verharding wordt opgevangen.
De afdekking, vermeld in het eerste lid, 2°, wordt uitgevoerd conform bijlage 5.28, hoofdstuk 4, of een andere code van goede praktijk, als dat aanvaard wordt door de afdeling Milieu, bevoegd voor de omgevingsvergunning. Voor de opslagplaatsen die bestemd zijn voor de opslag van effluenten met een laag gehalte aan ammoniakale stikstof als vermeld in het Meststoffendecreet, afkomstig van mestbewerkings- of mestverwerkingsinstallaties, kan van die verplichting worden afgeweken in een omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
Voor inrichtingen die voor 1 oktober 2019 vergund zijn, gelden deze verplichtingen vanaf 1 oktober 2022.
```

### flemish-vlarem-ii-1995 p-0edc39d8a4e5a0572b2626ee (context by lk-23148df0-7bd1-44a4-8920-78446336e1f4)

```text
§ 3. Exploitatie opslagplaatsen
De exploitant onderhoudt en controleert de mestopslagplaatsen regelmatig.
Bij definitieve buitengebruikstelling van een mestopslagplaats wordt die volledig leeggemaakt. Daarbij worden de nodige maatregelen getroffen voor explosiebeveiliging en om van bodem-, oppervlakte- en grondwaterverontreiniging te voorkomen.
```

### flemish-vlarem-ii-1995 p-4a30d9fa6b37e3d2e557c4bb (context by lk-23c27a0f-3e8b-432b-aa61-9e2e6359447e)

```text
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | B | M2 | O
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | B | M2 | O
45.16. | De bewerking en verwerking, behalve het uitsluitend verpakken, van de volgende grondstoffen, al dan niet eerder bewerkt of onbewerkt, voor de fabricage van levensmiddelen of voeder van :
1° | uitsluitend dierlijke grondstoffen (andere dan uitsluitend melk) met een productiecapaciteit van meer dan 75 ton per dag eindproducten | 1 | M,X | A | M1 | O,S
2° | uitsluitend plantaardige grondstoffen met een productiecapaciteit van meer dan:
a) 300 ton per dag eindproducten | 1 | M,X | A | M1 | O,S
b) 600 ton per dag eindproducten als de installatie gedurende een periode van niet meer dan 90 opeenvolgende dagen in om het even welk jaar in bedrijf is | 1 | M,X | A | M1 | O,S
3° | dierlijke en plantaardige grondstoffen, zowel in gecombineerde als in afzonderlijke producten. Deze rubriek is van toepassing indien de productiecapaciteit in ton per dag één van de volgende drempels overschrijdt: | 1 | X | A
- 75 als A gelijk is aan of hoger is dan 10,
- [300- (22,5 x A)] in alle andere gevallen, waarin "A" het aandeel dierlijk materiaal is (in gewichtspercentage) van de productiecapaciteit in eindproducten. De verpakking is niet inbegrepen in het eindgewicht van het product. Deze onderafdeling is niet van toepassing als de grondstof uitsluitend melk is. (voetnoot C zie achteraan bijlage 1)
45.17. | [...]
45.18. | dierlijke bijproducten als vermeld in het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen De bewerking en verwerking van dierlijke mest vallen onder de toepassing van rubriek 28.3. Voor de toepassing van deze subrubriek gelden de bepalingen conform de verordening dierlijke bijproducten en de uitvoerende verordening (EU) nr. 142/2011.
1° | op- en overslag van dierlijke bijproducten | 3
2° | opslag en activiteiten van:
| a) | categorie 3-materiaal | 2 | G,T
| b) | categorie 2-materiaal | 1 | G,M,T | B | M2
| c) | categorie 1-materiaal | 1 | G,M,T | A | M2
[RP1]Hoe verhoudt zich dit tot de installatie?
```

### flemish-vlarem-ii-1995 p-48da6d7684e6d9148a1ac489 (cited by lk-23c27a0f-3e8b-432b-aa61-9e2e6359447e)

```text
ART. 1.1.2. (vanaf 2026-11-03 tot 2026-12-10)
Tenzij het in dit besluit andersluidend is bepaald, zijn de definities, vermeld in artikel 2 van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, ook van toepassing in dit besluit.
Voor de toepassing van dit besluit gelden bijkomend de hierna opgenomen definities. Deze zijn thematisch gerangschikt in functie van de betrokken tekstonderdelen, maar zijn - behoudens afwijkende bepaling - eveneens van toepassing op dezelfde termen en begrippen in andere tekstonderdelen.
DEFINITIES ALGEMEEN
- decreet van 25 april 2014 : het decreet van 25 april 2014 betreffende de omgevingsvergunning.
- "verontreinigingsfactoren": vaste stoffen, vloeistoffen, gassen, micro-organismen, energievormen zoals warmte, stralingen, licht, geluid en andere trillingen;
- "immissie": de wijziging van de aanwezigheid van verontreinigingsfactoren in atmosfeer, bodem of water rond één of meer bronnen van verontreiniging ten gevolge van emissie uit deze bron of bronnen;
- "waterwingebied" en "beschermingszone type I, II en III": het als dusdanig in toepassing van het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer afgebakende gebied, respectievelijk zone;
- "bijlage 2B": lijst 2B van bijlage 2 bij Titel I van het VLAREM
- "bijlage 2C": lijst 2C van bijlage 2 bij Titel I van het VLAREM
- "code van goede praktijk": geschreven en publiek toegankelijke regels met betrekking tot de bouw, het transport, het plaatsen, het uitbaten, het onderhouden en het eventueel ontmantelen van een inrichting of een onderdeel ervan, met inbegrip van de toepasselijke productnormen en de bij de betrokken beroepscategorieën algemeen aanvaarde regels van goed vakmanschap.
Worden in elk geval beschouwd als code van goede praktijk:
a. de toepasselijke bepalingen in de Belgische wetten, decreten en besluiten,
b. de Belgische normen,
c. de normen uitgegeven door het Comité Européen de Normalisation (C.E.N.),
d. de normen uitgegeven door de Vlaamse Instelling voor Technologisch Onderzoek (VITO),
e. de normen uitgegeven door de International Organisation for Standardisation (I.S.O.),
f. de regels uitgegeven door de erkende controle-instellingen of de milieudeskundigen, erkend in de toepasselijke disciplines,
g. de regels uitgegeven door de constructeurs of verdelers van installaties of onderdelen ervan;
in geval van onderlinge tegenstrijdigheden is bovenvermelde volgorde bepalend;
```

### flemish-vlarem-ii-1995 p-1d26ed08da7f0a08e7467395 (context by lk-23c27a0f-3e8b-432b-aa61-9e2e6359447e)

```text
- "Milieutechnische eenheid": verschillende ingedeelde inrichtingen, met inbegrip van hun exploitatieterrein en de overige onroerende goederen waarmee zij verbonden zijn, die als een geheel moeten worden beschouwd met het oog op het beoordelen van het nadeel dat zij kunnen berokkenen aan mens of milieu.
Een gegeven dat kan wijzen op de aanwezigheid van een milieutechnische eenheid is de onderlinge geografische, materiële of operationele samenhang van inrichtingen, die gepaard gaat met een relatieve afscheiding van het geheel van deze inrichtingen ten opzichte van andere inrichtingen.
Het feit dat verschillende inrichtingen een verschillend eigendomsstatuut hebben, belet niet dat zij een milieutechnische eenheid kunnen vormen.
- "bestaande ingedeelde inrichting": tenzij anders in de bepalingen (met inbegrip van de andere definities) van dit besluit vermeld, de ingedeelde inrichtingen of onderdelen van ingedeelde inrichtingen:
- waarvoor de exploitatie op 1 januari 1993 was vergund, of waarvoor vóór 1 september 1991 een vergunningsaanvraag is ingedien;
- of, die op 1 januari 1993 in bedrijf zijn gesteld, vóór 1 september 1991 niet vergunningsplichtig waren, en waarvoor voor 1 maart 1993 een vergunningsaanvraag is ingediend;
- of, wanneer het in de derde klasse ingedeelde inrichtingen betreft, die op 1 januari 1993 in bedrijf zijn gesteld en waarvoor de melding gebeurde voor 1 maart 1993;
- of, die op 1 januari 1993 niet ingedeeld waren, en het tengevolge een wijziging van of aanvulling op de indelingslijst nadien wel werden of worden, en die op dat ogenblik reeds in uitbating of gebruik waren of zijn.
- "nieuwe ingedeelde inrichting":
```

### flemish-vlarem-ii-1995 p-e76e9843b113dddfa4e23507 (context by lk-23c27a0f-3e8b-432b-aa61-9e2e6359447e)

```text
-« muziek » : alle vormen van muziekemissie, elektronisch versterkt en voortkomend uit blijvende of tijdelijke geluidsbronnen;
- « muziekactiviteit » : elke activiteit, al dan niet ingedeeld, waarbij muziek wordt geproduceerd;
- « bijzondere gelegenheid » : zoals kermis, carnaval, muziekfestival, fuif, schoolfeest, jaarfeest van een vereniging, huwelijksfeest, jubileumviering en andere bijzondere feesten en festiviteiten;
-"drempelwaarde": waarde van Lden of Lnight, en waar passend Lday en Levening, als bepaald door de Vlaamse Regering, bij overschrijding waarvan de bevoegde instanties beperkingsmaatregelen in overweging nemen of opleggen; de drempelwaarden kunnen verschillend zijn voor verschillende typen lawaai (lawaai door weg-, spoorweg- of luchtverkeer, industrielawaai enz.), verschillende omgevingen en verschillende gevoeligheden van bevolkingsgroepen voor lawaai; zij kunnen ook verschillend zijn voor bestaande en nieuwe situaties (bij verandering van de situatie wat de geluidsbron of het omgevingsgebruik betreft);
Voorwaarden voor laad- en losverrichtingen voor bepaalde inrichtingen, ingedeeld volgens rubriek 16.3.1 (afdeling 4.5.7)
1° laad- en losverrichtingen : de verrichtingen die bestaan uit het laden en lossen van goederen én het manoeuvreren van de vrachtwagen om de inrichtingen, vermeld in artikel 4.5.7.0.1, te bevoorraden;
2° het laden en lossen van goederen : het laden en lossen van goederen uit een geparkeerde vrachtwagen aan de bedrijfseigen laad- en losplaats, inclusief de handelingen die dit mogelijk moeten maken, zoals het openen en sluiten van deuren en poorten. Pauzes en andere onderbrekingen worden hierbij niet omvat;
3° manoeuvreren van de vrachtwagen : de bewegingen en manoeuvres van de vrachtwagen op het perceel of de percelen, gebruikt door de inrichting, met als doel de bedrijfseigen laad- en losplaats te bereiken om goederen te laden en te lossen of het terrein na het laden en lossen van goederen aan de laad- en losplaats te verlaten, inclusief het stilleggen en het opstarten van de motor en het stationair draaien van de motor in afwachting van de uitvoering van bewegingen en manoeuvres;
4° dagrand :
a) ochtenddagrand : de periode van 6 tot 7 uur;
b) avonddagrand : de periode van 19 tot 23 uur;
5° een inpandige laad- en losplaats : een laad- en losplaats in een afgesloten gebouw, waarbij de volledige vrachtwagen in dat gebouw geparkeerd wordt en waarbij goederen alleen geladen en gelost worden als de toegangspoorten van het gebouw gesloten zijn;
6° een overdekte laad- en losplaats : een laad- en losplaats met een overkapping die altijd minstens de volledige laadruimte van de vrachtwagen overdekt;
7° een laad- en losplaats in open lucht : een laad- en losplaats die geen overdekte of inpandige laad- en losplaats is;
8° laad- en losverrichtingen met geluidsarm materieel : de laad- en losverrichtingen waarbij materiaal gebruikt wordt overeenkomstig de criteria, vermeld in bijlage 4.5.7.4;
9° één belevering : de uitvoering van laad- en losverrichtingen waarbij één vrachtwagen de inrichting bevoorraadt met één lading van goederen;
10° de dichtstbijzijnde woningen : de woningen waar ter hoogte van de ramen het hoogste geluidsniveau wordt verwacht ten gevolge van de laad- en losverrichtingen;
DEFINITIES GENETISCH GEMODIFICEERDE EN/OF PATHOGENE ORGANISMEN
- "pathogeen micro-organisme of organisme": het geheel van menselijke, fytopathogene en zoöpathogene agentia van risiconiveau 2, 3 en 4, bedoeld in artikel 5.51.3.1, § 2, van dit besluit;
- "organismen die zich actief kunnen verspreiden": de eukaryoten die behoren tot de insecten, de ongewervelde dieren, de vissen, de vogels, de knaagdieren, de lagomorfen en de planten die kunnen bestuiven;
```

### flemish-vlarem-ii-1995 p-2a4c5550dfc1173989d4f4f4 (cited by lk-23c27a0f-3e8b-432b-aa61-9e2e6359447e)

```text
- "ongeval": elk incident tijdens het ingeperkt gebruik waarbij onbedoeld een significante hoeveelheid pathogene en/ of genetisch gemodificeerde micro-organismen of organismen vrijkomt waardoor de menselijke gezondheid of het milieu onmiddellijk of op termijn in gevaar kan worden gebracht.
- "gebruiker" : elke natuurlijke of rechtspersoon die verantwoordelijk is voor het ingeperkte gebruik van GGO's of pathogene organismen;
- "genetisch gemodificeerd micro-organisme (GGM) of organisme (GGO)" : een micro-organisme of een organisme waarvan het genetische materiaal gewijzigd is op een wijze die van nature of door voortplanting of natuurlijke recombinatie niet mogelijk is. Volgens deze definitie vindt genetische modificatie plaats als een van de technieken, vermeld in bijlage 1.5.1.1. A, deel 1, wordt toegepast, met uitzondering van de technieken, opgesomd in bijlage 1.5.1.1. A, deel 2;
- "technisch deskundige" : de sectie Bioveiligheid en Biotechnologie van het Wetenschappelijk Instituut voor Volksgezondheid (SBB), vermeld in artikel 4 van het samenwerkingsakkoord van 25 april 1997 tussen de Federale Staat en de Gewesten betreffende de administratieve en wetenschappelijke coördinatie inzake bioveiligheid, die conform artikel 12, § 2, van het voormelde samenwerkingsakkoord, op basis van een bevoegdheidsdelegatie de evaluatie van de bioveiligheid uitvoert;
- "bevoegde instantie" : de afdeling milieu, bevoegd voor de omgevingsvergunning.
DEFINITIES GEVAARLIJKE PRODUCTEN EN BRANDBARE VLOEISTOFFEN (Hoofdstukken 4.1., 5.17. en 6.5. en afdelingen 5.6.2 en 5.6.3)
- ALGEMENE DEFINITIES
1° brandbare vloeistoffen : de vloeistoffen die op basis van de etikettering niet gekenmerkt zijn door een gevarenpictogram volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C, of de vloeibare brandstoffen die op basis van de etikettering niet gekenmerkt zijn door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C;
2° CLP-verordening : verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van Verordening (EG) nr. 1907/2006;
3° gevaarlijke gassen : de samengeperste, vloeibaar gemaakte, in oplossing gehouden of sterk gekoelde vloeibare gassen volgens de CLP-verordening;
4° gevaarlijke producten : de stoffen en mengsels, vermeld in artikel 3 van de CLP-verordening;
5° gevarencategorie : een onderverdeling naar de ernst van het gevaar binnen elke gevarenklasse op basis van de criteria volgens de CLP-verordening;
6° gevarenklasse : de aard van het fysische, gezondheids- of milieugevaar, volgens de CLP-verordening;
7° gevarenpictogram : de grafische voorstelling die bestaat uit een symbool en andere grafische elementen, zoals een kader, een achtergrondpatroon of -kleur, bedoeld om specifieke informatie over het gevaar in kwestie te verstrekken, volgens de CLP-verordening;
8° opslagplaats : de ruimten of plaatsen in gebouwen, ondergronds of in de openlucht, waarin de gevaarlijke producten of de brandbare vloeistoffen, vermeld in dit besluit, in vaste houders, in verplaatsbare recipiënten of onverpakt zijn opgeslagen in een hoeveelheid die het dagverbruik per 24 uur overschrijdt. Daarbij wordt verstaan onder :
a) vaste houders : de houders die worden gevuld of bijgevuld op de plaats van gebruik;
b) verplaatsbare recipiënten : de houders die worden gevuld of bijgevuld op een andere plaats dan de plaats van gebruik;
De volgende ruimten of plaatsen worden niet beschouwd als opslagplaats als vermeld in punt 8° :
a) transportvoertuigen;
b) fabricagetoestellen waarin de producten een bewerking moeten ondergaan, en de pompen en buffervaten, gekoppeld aan de productie;
```

### flemish-vlarem-ii-1995 p-9d6ec49501613d70f7803e6a (cited by lk-23c27a0f-3e8b-432b-aa61-9e2e6359447e)

```text
c) winkelruimten, voor het publiek toegankelijk, voor de verkoop van gevaarlijke producten in verpakkingen met een inhoudsvermogen van maximaal 30 l of 30 kg, met uitzondering van producten, gekenmerkt door gevarenpictogram GHS01;
d) geïntegreerde brandstoftanks bij vast opgestelde motoren, zoals bij aggregaten, pompen, noodgeneratoren en dergelijke, met een maximale waterinhoud van 2000 l;
e) de vaste houders (onder andere bladdertanks) voor de opslag van blus- of schuimmiddelen, aangesloten op een blus- of sprinklerinstallatie;
Gevaarlijke gassen
- "open opslagplaats": een opslagplaats in open lucht of in een ruimte die maximum voor drie vierde van de omtrek van de opslagplaats gesloten is;
- "gesloten opslagplaats": een opslagplaats in een gesloten lokaal of in een ruimte die voor meer dan drie vierde van de omtrek van de opslagplaats gesloten is;
- "opslagcapaciteit": het totaal waterinhoudsvermogen van de recipiënten, zowel de volle als de ledige, die maximaal opgeslagen worden zoals opgegeven in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of in de melding;
- "stockeringszone": in de inrichting voorziene zone voor het stockeren van verplaatsbare recipiënten;
- "veiligheidsscherm (opslag van gassen in verplaatsbare recipiënten)": scherm dat tot doel heeft de opslagplaats voor een brand van buitenaf te beschermen; het gaat ofwel om een tussenmuur ofwel om één of meerdere muren van de opslagplaats of de stockeringszone.
- "inhoudsvermogen van de houders": hun waterinhoudsvermogen;
- "veiligheidsscherm (opslag van gassen in vaste houders)":
a) voor opslagplaatsen met een gezamenlijk waterinhoudsvermogen van meer dan 3000 l: wand of muur ofwel van metselwerk met een dikte van tenminste 18 cm, ofwel van beton met een dikte van tenminste 10 cm, ofwel van enig ander materiaal met een dikte die een equivalente vuurweerstandscoëfficient heeft; dit scherm heeft een hoogte van minimaal 2 m en moet de maximale hoogte van de gashouder met minimaal 0,5 m overschrijden;
b) Voor opslagplaatsen met een gezamenlijk waterinhoudsvermogen tot en met 3000 l: dicht en onbrandbaar scherm; dit scherm heeft een hoogte van minimaal 2 m en moet de maximale hoogte van de gashouder met minimaal 0,5 m overschrijden. “;
- “lpg-reservoir”: vaste houder voor de opslag van onder druk vloeibaar gemaakte petroleumgassen, zijnde gassen of mengsels van gassen die rechtstreeks kunnen gevormd worden uit de raffinage van ruwe olie.
Gevaarlijke vloeistoffen en vaste stoffen en brandbare vloeistoffen
- "vlampunt": temperatuur, bepaald volgens de voorschriften van de normen NBN T 52-900, NBN t 52-110 en NBN T 52.075;
- "niet-brandbare materialen": een materiaal wordt niet-brandbaar genoemd (NBN S21-201) wanneer het geen enkel uitwendig verschijnsel van merkbare warmte-ontwikkeling vertoont tijdens een genormaliseerde proef waarbij het aan een voorgeschreven verhitting blootgesteld wordt;
- "vloeistofdicht/ondoordringbaar": met een zodanig kleine doorlatendheid ten opzichte van de te weerhouden producten dat verontreiniging van bodem, grond- en oppervlaktewater uitgesloten is;
- "inkuiping": een kuipvormige uitgevoerde vloeistofdichte constructie uit niet-brandbare materialen, die in staat is om de lekvloeistof te weerhouden; onder deze definitie valt tevens de "opvanglade" bedoeld in het besluit van de Vlaamse regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones;
- "groeve": een ondergrondse constructie in metselwerk of beton die geen deel uitmaakt van een gebouw en die begrensd is door een vloer, wanden en eventueel een dakplaat, waarin houders zijn geplaatst en die in staat is om de lekvloeistof te weerhouden, derwijze opgevat dat:
```

### flemish-vlarem-ii-1995 p-e8ce2e1eb0d0e72cd9d78dae (context by lk-23c27a0f-3e8b-432b-aa61-9e2e6359447e)

```text
a) de erin geplaatste houder(s) zich beneden het peil van de belendende grond bevindt(en) zodanig dat het bovenste gedeelte van de houder(s) op ten minste 50 cm onder vermeld peil is gelegen;
b) geen grondwater in de groeve kan terechtkomen;
c) geen hemelwater in de groeve kan terechtkomen of indien de groeve niet is afgedekt, deze is uitgerust met een systeem dat toelaat het water te verwijderen, nadat is vastgesteld dat hierin geen van de opgeslagen producten aanwezig is;
- "permanent lekdetectiesysteem": een bestendig aanwezig systeem dat toelaat op een gemakkelijke manier lekken vast te stellen;
- "tankenpark": een verzameling van één of meer bovengrondse houders binnen één inkuiping en met een totale capaci-teit van meer dan 250 m3;
- "erkend technicus": milieudeskundige, erkend in de discipline verwarmingsinstallaties die gevoed zijn met vloeibare brandstof, in het bezit van een geldig en erkend attest inzake de controle en het onderhoud van stookolietanks als bedoeld in artikel 6.5.6.3;
- "bevoegd deskundige": een aan een inrichting verbonden deskundige waarvan de bevoegdheid voor de bouw, beveili-ging, onderhoud en controle van houders, leidingen en toebehoren overeenkomstig bijlage 5.17.8. bij dit besluit door de afdeling, bevoegd voor erkenningen is aanvaard;
- "benzine": een aardoliederivaat, met of zonder additieven, met een volgens de Reidmethode bepaalde dampdruk van 27,6 kilopascal of meer, dat voor gebruik als brandstof voor motorvoertuigen is bestemd, met uitzondering van vloeibaar petroleumgas (LPG);
- "mobiele tank": een over de weg, per spoor of over het water vervoerde houder met uitzondering van zeeschepen die wordt gebruikt voor de overbrenging van gevaarlijke vloeistoffen;
- « schip » : een binnenschip als gedefinieerd in artikel 1.01 van bijlage II van het koninklijk besluit van 19 maart 2009 betreffende de technische voorschriften voor binnenschepen;
- "verdeelinstallatie": een installatie waar gevaarlijke vloeistoffen overgeladen worden van een vaste houder naar een mobiele tank of naar verplaatsbare recipinten;
- “gevaarlijke vloeistoffen van groep 1”: ontvlambare vloeistoffen van gevarencategorie 1, 2 en 3 volgens de CLP-verordening met een vlampunt lager dan 55 °C;
- “gevaarlijke vloeistoffen van groep 2”:
a) ontvlambare vloeistoffen van gevarencategorie 3, uitsluitend gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening, met een vlampunt gelijk aan of hoger dan 55 °C, en
b) vloeibare brandstoffen en petroleumproducten gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt gelijk aan of hoger dan 55 °C;
- “gevaarlijke vloeistoffen van groep 3”: vloeistoffen gekenmerkt door minstens één gevarenpictogram volgens de CLP-verordening, andere dan gevaarlijke vloeistoffen van groep 1 en groep 2;
- “erkende stookolietechnicus”: erkende stookolietechnicus, zoals vermeld in artikel 6, 2°, d) van het VLAREL
Beheersing van de uitstoot van vluchtige organische stoffen (VOS) (afdeling 5.17.4)
-"damp, benzinedamp" : een gasvormige, uit benzine vervluchtigende verbinding;
- "opslaginstallatie": één of meerdere vaste houders die op een terminal voor de opslag van benzine wordt gebruikt;
```

### flemish-vlarem-ii-1995 p-7031adb5640329e6c78901f1 (context by lk-290a6499-51fa-4200-9775-9b45211ccaf0)

```text
ART 6.9.1.1bis. (vanaf 2019-10-01)
De gebruiker van de grondwaterwinning neemt alle voorzorgen teneinde schade aan onroerende goederen binnen de invloedstraal van een grondwaterwinning te vermijden.
```

### flemish-vlarem-ii-1995 p-c67e0db8ea46bb7d9310854e (cited by lk-290a6499-51fa-4200-9775-9b45211ccaf0)

```text
ART 6.9.1.1ter. (vanaf 2019-10-01)
Het is verboden grondwaterwinningen en boringen, met uitzondering van peilputten, aan te leggen of te gebruiken als deze zich dieper dan 2,5 m onder het maaiveld bevinden en geheel of gedeeltelijk liggen in een beschermingszone van het type I of II van grondwaterwinningen, bestemd voor de openbare watervoorziening, zoals afgebakend in uitvoering van het besluit van de Vlaamse Regering van 27 maart 1985 houdende nadere regelen voor de afbakening van waterwingebieden en beschermingszones.
```

### flemish-vlarem-ii-1995 p-a9c123f096449e8f9ccf302e (context by lk-290a6499-51fa-4200-9775-9b45211ccaf0)

```text
ART. 1.2.3.1. (vanaf 2020-04-03)
```

### flemish-vlarem-ii-1995 p-e3b915f8b49a954309af79ea (context by lk-290a6499-51fa-4200-9775-9b45211ccaf0)

```text
§ 7. Ventilatie- en andere openingen zijn voorzien van roos­ters en/of vliegengaas.
```

### flemish-vlarem-ii-1995 p-3891b22d79b716bd4e93370d (cited by lk-290a6499-51fa-4200-9775-9b45211ccaf0)

```text
ART. 6.9.0.1. (vanaf 2010-03-05)
Dit hoofdstuk is van toepassing op niet ingedeelde lozingen in grondwater, winning van grondwater en boringen.
```

### flemish-vlarem-ii-1995 p-06e50ffb12389ad913b211ba (context by lk-290a6499-51fa-4200-9775-9b45211ccaf0)

```text
ART. 6.9.1.2. (vanaf 2010-03-05)
Het boorgat wordt bovenaan afgedicht om verontreiniging van de grondwaterlagen te voorkomen. Het is verboden om verschillende watervoerende lagen met elkaar in verbinding te brengen, zowel via meerdere filters in één boorgat als via de ruimte tussen de boorput en de wand van het boorgat. Het plaatsen van kleistoppen ter hoogte van de scheidende lagen of het cementeren van de ruimte tussen de ingebrachte buizen en de wand van het boorgat is verplicht.
BIJLAGE 4.2.5.2.(deel 2) (vanaf 2010-03-05)
Pesticiden
Organochloorpesticiden (OCP)
α-hexachloorcyclohexaan (alpha-HCH) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
β-hexachloorcyclohexaan (ss-HCH) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
γ-hexachloorcyclohexaan (gamma-HCH, lindaan) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
δ-hexachloorcyclohexaan (delta-HCH) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
aldrin | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
isodrin | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
dieldrin | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
endrin | 1000 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
telodrin | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
hexachloorbenzeen (HCB) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
heptachloor | 500 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
heptachloorepoxide | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
α-endosulfan | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
β-endosulfan | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
endosulfansulfaat | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
```

### flemish-vlarem-ii-1995 p-2baa2427b24a0171c9ae06fb (context by lk-2a2ca13d-80ad-407d-9928-14c72c57f101)

```text
ART. 5.17.3.2.11. (vanaf 2015-06-01)
Verplaatsbare recipiënten<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
Subafdeling 5.16.4.2 is van toepassing op de verplaatsbare recipiënten aanwezig of opgeslagen in de inrichting.
```

### flemish-vlarem-ii-1995 p-057439a9494883b3b4b750ab (cited by lk-2a2ca13d-80ad-407d-9928-14c72c57f101)

```text
ART. 5.17.3.3.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-aebfeaa35e2e35ad48ad398b (cited by lk-2a2ca13d-80ad-407d-9928-14c72c57f101)

```text
§1. Met behoud van de toepasing van het koninklijk besluit van 21 oktober 1968 betreffende de opslagplaatsen voor vloeibaar gemaakte handelspropaan, handelsbutaan of mengsels daarvan in vaste ongekoelde houders, gewijzigd bij latere koninklijke besluiten, is deze subafdeling van toepassing op de opslagplaatsen voor gevaarlijke gassen, vermeld in rubriek 17.1.2.2 van de indelingslijst, in vaste houders.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-bb132bcccdcf5aa0f9698a4a (cited by lk-2a2ca13d-80ad-407d-9928-14c72c57f101)

```text
§2. Behoudens wat bepaald is in artikel 5.17.3.3.17, is deze subafdeling niet van toepassing op de op 1 mei 1999 bestaande opslagplaatsen.
```

### flemish-vlarem-ii-1995 p-fe78480dc4a2bd4933e81a44 (cited by lk-2a2ca13d-80ad-407d-9928-14c72c57f101)

```text
ART. 5.17.3.3.2. (vanaf 2015-06-01)
Inrichting opslagplaatsen<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-32516b8808a4cc800890d9b7 (cited by lk-2a2ca13d-80ad-407d-9928-14c72c57f101)

```text
§1. Als er in de inrichting gassen gerangschikt in verschillende van de groepen, vermeld in artikel 5.17.3.1.1, §4, worden opgeslagen, wordt de opslagplaats verdeeld in verschillende compartimenten, waarbij in elk compartiment alleen gassen gerangschikt in eenzelfde groep mogen worden opgeslagen.
Tussen deze verschillende compartimenten bestaan minimum de afstanden, vermeld in artikel 5.17.3.3.3.
```

### flemish-vlarem-ii-1995 p-e92807ab558357bc2f583004 (cited by lk-2a2ca13d-80ad-407d-9928-14c72c57f101)

```text
§2. In afwijking van paragraaf 1 mogen gassen gerangschikt in verschillende van de groepen, vermeld in artikel 5.17.3.1.1, §4, wel samen in eenzelfde compartiment worden opgeslagen op voorwaarde dat de minimumafstand, vermeld in artikel 5.17.3.3.3, tussen deze groepen nul meter bedraagt.
```

### flemish-vlarem-ii-1995 p-0cd32d96f43fa77ac217e2da (cited by lk-2a2ca13d-80ad-407d-9928-14c72c57f101)

```text
§3. In de opslagplaatsen en in de zones die begrensd zijn door de scheidingsafstanden en de schermen, vermeld in artikel 5.17.3.3.3, is het verboden overtappingsoperaties in verplaatsbare recipiënten uit te voeren.
```

### flemish-vlarem-ii-1995 p-a334f56fc28a46f47841e213 (context by lk-2a2ca13d-80ad-407d-9928-14c72c57f101)

```text
ART. 5.17.3.3.4. (vanaf 2015-06-01)
Bouw van houders voor gassen andere dan vloeibaar gemaakt handelspropaan, handelsbutaan of mengsels daarvan
De bouw van de al of niet vacuüm-geïsoleerde houders voor gassen andere dan vloeibaar gemaakt handelspropaan, handelsbutaan of mengsels daarvan, is aangepast aan het gas dat ze bevatten volgens een code van goede praktijk.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-5e6c12d37dc06a8a44cb0ee7 (context by lk-2a2ca13d-80ad-407d-9928-14c72c57f101)

```text
ART. 5.17.3.3.16. (vanaf 2017-02-23)
Inbedrijfstelling van de opslagplaatsen
De opslagplaatsen mogen niet in bedrijf gesteld worden alvorens de exploitant in het bezit is van een verslag, opgesteld door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, waaruit blijkt dat de opslagplaats voldoet aan de voorschriften van dit besluit alsmede aan de voorwaarden opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
De exploitant houdt het attest van goedkeuring van de houder en het verslag van onderzoek ter beschikking van de burgemeester en van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-5aaf83faa9b0096411424869 (cited by lk-2a2ca13d-80ad-407d-9928-14c72c57f101)

```text
ART. 5.17.3.3.17. (vanaf 2017-02-23)
Bestaande opslagplaatsen
De opslagplaatsen voor gevaarlijke gassen, vermeld in artikel 5.17.3.3.1, §2, beantwoorden aan de voorschriften van artikel 5.17.3.3.1, 5.17.3.3.2, 5.17.3.3.3, 5.17.3.3.8, 5.17.3.3.9, 5.17.3.3.10, 5.17.3.3.11, §§ 4, 5, 6, 7, 8 en 9, 5.17.3.3.12, 5.17.3.3.13, 5.17.3.3.14 en 5.17.3.3.15, alsook aan de volgende voorschriften:
1° de houder draagt de volgende identificatiemerken: nummer, maximum dienstdruk, proefdruk, letter E gevolgd door de datum van de proef en door de ijkstempel van de erkende milieudeskundige; deze merken worden er ten laatste ter gelegenheid van het eerste onderzoek van de erkende milieudeskundige op aangebracht, tenzij de houder reeds bij de bouw door een erkend milieudeskundige werd nagezien en voorzien is van de voormelde letter E gevolgd door de datum van de proef en de ijkstempel van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen; dit eerste onderzoek moet ten laatste binnen de termijnen, vermeld in artikel 5.17.3.3.8, na de datum van inwerkingtreding van dit besluit plaatshebben;
2° het onderzoek, vermeld in punt 1°, omvat:
a) het nazicht van de naleving van de voorschriften van dit besluit en van de voorwaarden opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit;
b) het nazien van de veiligheidstoestellen;
c) het onderzoek van de houder om zich ervan te verzekeren dat hij voldoende veiligheidswaarborgen biedt;
3° met het oog op dat eerste onderzoek bezorgt de eigenaar van de houder aan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen alle documenten die het mogelijk kunnen maken over de veiligheid van de houders te oordelen; bij gebrek aan bewijskrachtige documenten gaat de erkende milieudeskundige over tot een grondig onderzoek van de houder en tot elke andere controle die hij nodig acht; ter gelegenheid van dat onderzoek stelt de milieudeskundige een verslag op met zijn vaststellingen betreffende de naleving van de reglementaire voorschriften en van de opgelegde voorwaarden; hij bepaalt in dat verslag de termijn gedurende dewelke, naar zijn mening, de houder nog veilig kan gebruikt worden voordat hij aan een nieuw onderzoek moet onderworpen worden;
4° de exploitant houdt het eventuele attest van goedkeuring van de houder en het verslag van onderzoek ter beschikking van de burgemeester en van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-a1634b1c944b114de6e20a7b (context by lk-2a2ca13d-80ad-407d-9928-14c72c57f101)

```text
ART. 5.17.4.1.4. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-628a88590184136c92f453f6 (cited by lk-2a2ca13d-80ad-407d-9928-14c72c57f101, lk-318f3654-b53f-4e72-a4b7-08db1be633d3)

```text
16.9. | d) | niet voor publiek toegankelijke aardgasafleverinstallaties met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet en een maximale aardgasopslag met een waterinhoud tot en met 3000 l | | | | | 2
16.9. | e) | andere inrichtingen voor de bevoorrading van motorvoertuigen met aardgas dan de inrichtingen, vermeld in rubriek 16.9, c), en 16.9, d) | | | | | 1 | | B | M2
| f) | commerciële winning van aardgas als de gewonnen hoeveelheid meer dan 500.000 Nm³ aardgas per dag bedraagt | | | | | 1 | E,N | A | M2
| g) | winning van andere koolwaterstoffen dan de gasvormige koolwaterstoffen, vermeld in rubriek 16.9, f), zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond | | | | | 1 | E,N | A | M2
16.10. | ondergrondse opslag van gasvormige brandstoffen met een opslagcapaciteit :
16.10. | 1° | tot en met 1000 m3 | | | | | 3
16.10. | 2° | van meer dan 1000 m3 tot en met 10.000 m3 | | | | | 2
16.10. | 3° | van meer dan 10.000 m3 | | | | | 1 | | A | M2
16.11. | ondergrondse opslag van koolstofdioxide: opslaglocaties als vermeld in het decreet van 8 mei 2009 betreffende de diepe ondergrond | | | | | | 1 | N,W,Yk | | M1
16.12. | installaties die met het oog op de geologische opslag overeenkomstig het decreet van 8 mei 2009 betreffende de diepe ondergrond of richtlijn 2009/31/EG van het Europees Parlement en de Raad van 23 april 2009 betreffende de geologische opslag van kooldioxide en tot wijziging van Richtlijn 85/337/EEG van de Raad, de Richtlijnen 2000/60/EG, 2001/80/EG, 2004/35/EG, 2006/12/EG en 2008/1/EG en Verordening (EG) nr. 1013/2006 van het Europees Parlement en de Raad:
16.12. | 1° koolstofdioxidestromen afvangen | | | | | | 1 | N | A | M2
16.12. | 2° koolstofdioxidestromen afvangen, afkomstig van installaties die met een X zijn aangeduid in de vierde kolom van de indelingslijst | | | | | | 1 | M,N,X | A | M1
16.12. | 3° broeikasgassen afvangen, afkomstig van installaties die met een Y zijn aangeduid in de vierde kolom van de indelingslijst | | | | | | 1 | N,Yk | A | M1
17. | Gevaarlijke stoffen Voor de toepassing van deze rubriek worden als “gevaarlijke producten” beschouwd de stoffen en de mengsels, vermeld in de CLP-verordening. Als uitzondering daarop vallen alle aerosolen waarop minstens een gevarenpictogram is aangebracht, echter altijd onder deze rubriek. De aerosolen worden alleen ingedeeld in rubriek 17.1.1 en, in voorkomend geval, ook in rubriek 17.2. Met uitzondering van rubriek 17.2 vallen onder de toepassing van deze rubriek alleen de gevaarlijke producten die gekenmerkt worden door minstens een gevarenpictogram als etiketteringselement volgens de CLP-verordening. Onder “gekenmerkt zijn als gevaarlijk product door minstens één gevarenpictogram” wordt verstaan: a) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement op het etiket b) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatieblad. Voor een gevaarlijke vloeistof of vaste stof die op basis van etikettering gekenmerkt wordt door verschillende gevarenpictogrammen, geldt in subrubriek 17.3 een meervoudige subrubricering. Voor de subrubricering van vloeibare brandstoffen moet evenwel uitsluitend met het gevarenpictogram GHS02 rekening gehouden worden. Vloeibare brandstoffen die niet gekenmerkt worden door gevarenpictogram GHS02, worden ingedeeld in rubriek 6.4 in plaats van in rubriek 17.3.
17.1. | opslagplaatsen voor aerosolen waarop minstens één gevarenpictogram is aangebracht, en opslagplaatsen voor gevaarlijke gassen
17.1.1. | opslagplaatsen voor aerosolen waarop minstens één gevarenpictogram is aangebracht, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een gezamenlijke netto-inhoud van:
| 1° | 300 liter tot en met 3000 liter | | | | | 3
| 2° | meer dan 3000 liter tot en met 30.000 liter | | | | | 2 | T
| 3° | meer dan 30.000 liter | | | | | 1 | T | B | M2
17.1.2. | opslagplaatsen voor gevaarlijke gassen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17.1.1
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-eebc543041c06a7aaa448dce (cited by lk-2a2ca13d-80ad-407d-9928-14c72c57f101, lk-318f3654-b53f-4e72-a4b7-08db1be633d3)

```text
17.1.2.1. | opslagplaatsen voor gevaarlijke gassen in verplaatsbare recipiënten, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een gezamenlijk waterinhoudsvermogen van: Opmerking: De gebruikte verplaatsbare recipiënten moeten worden meegeteld voor de bepaling van het gezamenlijke waterinhoudsvermogen. Verplaatsbare recipiënten aangeschakeld aan verplaatsbare verbruikstoestellen, worden niet meegeteld. Verplaatsbare recipiënten aangeschakeld aan vaste verbruikstoestellen, worden evenmin meegeteld als het waterinhoudsvermogen van de recipiënt of van de flessenbatterij minder dan 300 liter bedraagt.
17.1.2.1. | 1° | 300 liter tot en met 1000 liter | | | | | 3
17.1.2.1. | 2° | meer dan 1000 liter tot en met 10.000 liter | | | | | 2 | T
17.1.2.1. | 3° | meer dan 10.000 liter | | | | | 1 | T | B | M2
17.1.2.2. | opslagplaatsen voor gevaarlijke gassen in vaste reservoirs, uitgezonderd de opslagplaatsen van drukvaten die deel uitmaken van compressoren, en uitgezonderd buffervaten (reserve aan koelmiddel in een opslagtank waarvan de afnameleiding afgesloten is van het koelcircuit, is wel ingedeeld), met een gezamenlijk waterinhoudsvermogen:
17.1.2.2. | 1° | tot en met 3000 liter | | | | | 3
17.1.2.2. | 2° | van meer dan 3000 liter tot en met 10.000 liter | | | | | 2 | T
17.1.2.2. | 3° | van meer dan 10.000 liter | | | | | 1 | T | B | M2
17.2. | inrichtingen met risico’s voor zware ongevallen, waarbij gevaarlijke stoffen zijn betrokken (EU-richtlijn 2012/18/EU van 4 juli 2012 betreffende de beheersing van de gevaren van zware ongevallen waarbij gevaarlijke stoffen zijn betrokken)
17.2.1. | inrichting waar gevaarlijke producten in hoeveelheden die gelijk zijn aan of groter zijn dan de hoeveelheid, vermeld in bijlage 5, deel 1 en 2, kolom 2, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel, vermeld in noot 4 bij bijlage 5, deel 1 en deel 2 noot: lagedrempelinrichting | | | | | | 1 | G | A | M2 | B
17.2.2. | VR-plichtige inrichting waar gevaarlijke producten in hoeveelheden die gelijk zijn aan of groter zijn dan de hoeveelheid, vermeld in bijlage 5, deel 1 en 2, kolom 3, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel, vermeld in noot 4 bij bijlage 5, deel 1 en deel 2 noot: hogedrempelinrichting | | | | | | 1 | G | A | M2 | B
17.3. | opslagplaatsen voor gevaarlijke vloeistoffen en vaste stoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17.1, 17.4 en rubriek 48 opmerking De omschrijving van de rubrieken wordt telkens voorafgegaan door een titel die de rubriek zo accuraat mogelijk duidt. Die titel geeft een eerste indicatie van de draagwijdte van de subrubriek, maar moet altijd nader gespecificeerd worden aan de hand van gevarenpictogram GHS01 tot en met GHS09.
17.3.1. | ontploffingsgevaarlijke vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS01 ( ), met een gezamenlijke opslagcapaciteit van:
17.3.1. | 1° | meer dan1 kg tot en met 100 kg | | | | | 3
17.3.1. | 2° | meer dan 100 kg tot en met 1 ton | | | | | 2 | | | | A
17.3.1. | 3° | meer dan 1 ton | | | | | 1 | G | B | M2 | B
17.3.2. | brandgevaarlijke vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS02 ( )
17.3.2.1. | ontvlambare vloeistoffen van gevarencategorie 3
17.3.2.1.1. | gasolie, diesel, lichte stookolie en gelijkaardige vloeistoffen met een vlampunt ≥ 55 °C met een gezamenlijke opslagcapaciteit van:
17.3.2.1.1. | 1° | a) | | | 5 ton tot en met 20 ton als de inrichting hoort bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | 3
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-979e99f35465cf5f126c90a1 (cited by lk-2a2ca13d-80ad-407d-9928-14c72c57f101, lk-318f3654-b53f-4e72-a4b7-08db1be633d3)

```text
17.3.2.1.1. | | b) | | | 100 kg tot en met 20 ton voor andere inrichtingen dan de inrichtingen, vermeld in punt a | | 3
17.3.2.1.1. | 2° | meer dan 20 ton tot en met 500 ton | | | | | 2 | | | | A*
17.3.2.1.1. | 3° | meer dan 500 ton | | | | | 1 | | B | M2 | B*
17.3.2.1.2. | overige ontvlambare vloeistoffen van gevarencategorie 3 met een gezamenlijke opslagcapaciteit van:
17.3.2.1.2. | 1° | 100 kg tot en met 10 ton | | | | | 3
17.3.2.1.2. | 2° | meer dan 10 ton tot en met 200 ton | | | | | 2 | | | | A
17.3.2.1.2. | 3° | meer dan 200 ton | | | | | 1 | | B | M2 | B
17.3.2.2. | ontvlambare vloeistoffen van gevarencategorie 1 en 2 met een gezamenlijke opslagcapaciteit van:
17.3.2.2. | 1° | | | | 50 kg tot en met 2 ton | | 3
17.3.2.2. | 2° | a) | | | meer dan 2 ton tot en met 90 ton voor opslag in uitsluitend ondergrondse houders | | 2 | | | | A
17.3.2.2. | | b) | | | meer dan 2 ton tot en met 50 ton, als de inrichting volledig is gelegen in industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | | 2 | | | | A*
17.3.2.2. | | c) | | | meer dan 2 ton tot en met 30 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | | 2 | | | | A*
17.3.2.2. | 3° | a) | | | meer dan 90 ton voor opslag in uitsluitend ondergrondse houders | | 1 | | B | M2 | B
17.3.2.2. | | b) | | | meer dan 50 ton, als de inrichting volledig is gelegen in industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | | 1 | | B | M2 | B*
17.3.2.2. | | c) | | | meer dan 30 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | | 1 | | B | M2 | B*
17.3.2.3. | overige brandgevaarlijke vloeistoffen en vaste stoffen, niet vermeld in rubriek 17.3.2.1 en 17.3.2.2, met een gezamenlijke opslagcapaciteit van:
17.3.2.3. | 1° | a) | | | 50 kg tot en met 1 ton, als de inrichting volledig is gelegen in industriegebied | | 3
17.3.2.3. | | b) | | | 50 kg tot en met 500 kg, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 3
17.3.2.3. | 2° | a) | | | meer dan 1 ton tot en met 50 ton, als de inrichting volledig is gelegen in industriegebied | | 2 | | | | A*
17.3.2.3. | | b) | | | meer dan 500 kg tot en met 50 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 2 | | | | A*
```

### flemish-vlarem-ii-1995 p-c6ae632584b3dad89292cb6d (context by lk-2a600532-88b4-42c4-bcb0-160650067ecc)

```text
ART. 5.53.3.1. (vanaf 2022-11-26)
De grondwaterwinning, tenzij deze enkel wordt geëxploiteerd via een hand-, voet- of neuspomp, wordt uitgerust met een meetinrichting, die geplaatst wordt voor het eerste aftappunt van het gewonnen grondwater. De meetinrichtingen worden zodanig voorzien dat het opgepompte volume grondwater per watervoerende laag getotaliseerd kan worden.
Indien zich tussen de debietmeter en de kop van de put enig verwijderbaar stuk bevindt kan dit door de met toezicht belaste ambtenaren verzegeld worden. Na elke debietmeter wordt een kraan geplaatst met een inwendige schroefdraad geschikt voor de aansluiting van een buis met uitwendige diameter van één duim.
```

### flemish-vlarem-ii-1995 p-57d5ade63fb89a6a55777762 (cited by lk-2a600532-88b4-42c4-bcb0-160650067ecc)

```text
ART. 5.53.5.2. (vanaf 2022-11-26)
De toezichthoudende overheid wordt minimaal twee dagen vooraf op de hoogte gebracht van het aanleggen of opvullen van een vergunnings- en meldingsplichtige grondwaterwinning en de bijbehorende peilputten, zodat haar toezichthouders mogelijk aanwezig kunnen zijn.
```

### flemish-vlarem-ii-1995 p-6f7271307964007dca9a3bd2 (context by lk-2a600532-88b4-42c4-bcb0-160650067ecc)

```text
ART. 5.54.1. (vanaf 2022-11-26)
```

### flemish-vlarem-ii-1995 p-fb9d2ac2e18bdd79802a42e4 (context by lk-2be12d60-bb2b-4165-bc4d-9dc1122b63ec)

```text
De onderstaande symbolen zijn gekozen ter uitvoering van het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming (Bodemdecreet) en het besluit van de Vlaamse Regering van 14 december 2007 betreffende de bodemsanering en de bodembescherming (VLAREBO).
O = inrichting of activiteit waarvoor conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement
A = inrichting of activiteit waarvoor conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar
B = inrichting of activiteit waarvoor conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar
S = inrichting of activiteit waarvoor conform artikel 33bis van het Bodemdecreet en artikel 17 van het decreet van 25 mei 2012 tot wijziging van het decreet van 28 juni 1985 betreffende de milieuvergunning, het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming met het oog op de omzetting van de Richtlijn 2010/75/EU van het Europees Parlement en de Raad van 24 november 2010 inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging), de exploitant onder leiding van een bodemsaneringsdeskundige een oriënterend bodemonderzoek uitvoert en het verslag ervan aan de OVAM bezorgt op het volgende tijdstip:
1° als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag bij de vergunningverlenende overheid wordt ingediend en de inrichting in gebruik genomen wordt op of na 20 september 2013: vóór de milieuvergunningsaanvraag bij de vergunningverlenende overheid wordt ingediend;
2° als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag bij de vergunningverlenende overheid is ingediend en de inrichting in gebruik genomen is vóór 20 september 2013, of als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag bij de vergunningverlenende overheid na 6 januari 2013 en vóór 20 september 2013 is ingediend en de inrichting in gebruik genomen wordt op of na 20 september 2013: vóór 7 januari 2014. In afwijking daarvan is het oriënterend bodemonderzoek verplicht vóór 7 juli 2015 als het gaat om een inrichting die ingedeeld is onder een van de volgende rubrieken:
a) 2.4.1 en 2.4.2 voor activiteiten die niet vallen onder rubriek 2.2.4.g), 2.2.7, 2.3.4.4, 2.3.8, 2.3.9.b) en c) en 2.3.10, zoals geldig vóór 20 september 2013;
b) 2.4.3.a), iii) tot en met v);
c) 2.4.3.b);
d) 2.4.5;
e) 2.4.6;
f) 3.6.7;
g)19.4.4°;
h) 20.1.3.b);
i) 5.5 voor activiteiten betreffende productie door biologische omzetting;
j) 7.11 voor activiteiten betreffende productie door biologische omzetting;
k) 43.3.2°. voor activiteiten met een nominaal thermisch ingangsvermogen van 50 MW of meer;
3° als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag vóór 7 januari 2013 bij de vergunningverlenende overheid is ingediend en de inrichting nog niet in gebruik genomen is op 20 september 2013: vóór de inrichting in gebruik genomen wordt.
A*= inrichting of activiteit waarvoor:
```

### flemish-vlarem-ii-1995 p-32a956e5f9a96d92793b5555 (cited by lk-2be12d60-bb2b-4165-bc4d-9dc1122b63ec)

```text
a) bij uitsluitend bovengrondse opslag conform het Bodemdecreet en het VLAREBO een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en failissement;
b) bij ondergrondse opslag of bij combinatie van ondergrondse of bovengrondse opslag conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en failissement, en om de twintig jaar.
B*= inrichting of activiteit waarvoor:
a) bij uitsluitend bovengrondse opslag conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en failissement, en om de twintig jaar;
b) bij ondergrondse opslag of bij combinatie van ondergrondse of bovengrondse opslag conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en failissement, en om de tien jaar.
Definitie van het begrip gebied in de hieronder vermelde indelingsrubrieken
De gebieden, vermeld in indelingsrubriek 4.3, rubriek 6.1, rubriek 6.2, rubriek 8, rubriek 9, rubriek 10, rubriek 11, rubriek 12.1, rubriek 12.4, rubriek 13.2, rubriek 14, rubriek 15, rubriek 16.3, rubriek 17, rubriek 19, rubriek 20.3.1, rubriek 20.3.3, rubriek 20.3.5, rubriek 21, rubriek 22, rubriek 23.2, rubriek 23.3, rubriek 25, rubriek 26, rubriek 28.2, rubriek 28.4, rubriek 29, rubriek 30, rubriek 31.1, rubriek 33, rubriek 34, rubriek 36, rubriek 40, rubriek 41, rubriek 42, 43.1, rubriek 44, rubriek 45 en rubriek 46 en rubriek 53.2 zijn de gebieden zoals bepaald door de stedenbouwkundige voorschriften van een goedgekeurd plan van aanleg, een ruimtelijk uitvoeringsplan of een behoorlijk vergunde, niet-vervallen verkavelingsvergunning of omgevingsvergunning voor het verkavelen van gronden.
Als de bestemming is vastgelegd in een ruimtelijk uitvoeringsplan, wordt onder "industriegebied" de categorie van gebiedsaanduiding "bedrijvigheid" verstaan, met uitzondering van de volgende gebiedsaanduidingen die onder deze categorie vallen :
- specifiek regionaal bedrijventerrein voor kantoren;
- specifiek regionaal bedrijventerrein voor kleinhandel;
- buffer voor bedrijventerreinen.
Als de bestemming is vastgelegd in een ruimtelijk uitvoeringsplan, wordt onder "woongebied met landelijk karakter" de subcategorie van gebiedsaanduiding "gebied voor wonen en landbouw" verstaan
Art. Rubriek 1 tot 2.3.4.1. (vanaf 2026-11-03)
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | MBS | VLAREBO
1. | Aardolie of aardolieproducten
1.1. | Niet in rubriek 20.1.2 begrepen inrichtingen voor de verwerking van aardolie of aardolieproducten (voor het raffineren van aardolie: zie rubriek 20.1.2) | 1 | M | A | M2 | B
1.2. | opslagplaats voor aardpek, teer, asfalt, pek en dergelijke stoffen van meer dan 5000 kg uitzondering: de tijdelijke opslag op een bouwplaats is niet ingedeeld. | 2 | | | | A
1.3. | commerciële winning van aardolie als de gewonnen hoeveelheid meer dan 500 ton aardolie per dag bedraagt | 1 | E,N | A | M2 | B
1.4. | ...
1.5. | winning van andere vloeibare koolwaterstoffen dan de vloeibare koolwaterstoffen, vermeld in 1.3, zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond | 1 | E,N | A | M2 | B
```

### flemish-vlarem-ii-1995 p-313e72fbca6825a3a6c88a65 (context by lk-2be12d60-bb2b-4165-bc4d-9dc1122b63ec; excerpt; retrieve the complete passage with source.passages)

```text
2. | Afvalstoffen inrichtingen of activiteiten voor de verwerking van afvalstoffen overeenkomstig het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen (Materialendecreet) en de uitvoeringsbesluiten ervan opmerkingen: De hieronder vermelde drempelwaarden hebben in het algemeen betrekking op de productiecapaciteit, op het vermogen, of op de opslagcapaciteit. Als de exploitant in dezelfde milieutechnische eenheid verscheidene activiteiten van dezelfde rubriek verricht, worden de capaciteiten van de activiteiten bij elkaar opgeteld. Opslagcapaciteit: waar opslagcapaciteit wordt gebruikt, wordt de som bedoeld van alle capaciteiten voor opslag van de verschillende soorten afvalstoffen (bijvoorbeeld de gerecupereerde afvalstoffen, de restfracties). Gevaarlijke afvalstoffen zijn alle afvalstoffen die overeenkomstig het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen als gevaarlijke afvalstoffen zijn gedefinieerd. Niet-gevaarlijke afvalstoffen zijn alle afvalstoffen die overeenkomstig het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen niet als gevaarlijke afvalstoffen zijn gedefinieerd. Voor de begrippen verwijdering en nuttige toepassing gelden de definities van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen. uitzonderingen: De volgende inrichtingen of activiteiten maken onder de vermelde voorwaarden deel uit van de inzameling- en transportketen van afvalstoffen. Ze zijn, tenzij anders bepaald in deze bijlage, geen inrichtingen of activiteiten voor de verwerking van afvalstoffen of handelingen die aan de verwerking van afvalstoffen voorafgaan: 1. het demonteren, klieven, knippen, persen of zagen van afvalstoffen op de plaats van de productie, voorafgaand aan elke inzameling, als de mechanische behandelingen gebeuren in functie van een georganiseerde regelmatige afvoer van afvalstoffen; 2. de voorlopige opslag en het sorteren van afvalstoffen op hun plaats van productie, als de opslag en het sorteren gebeuren in functie van een georganiseerde regelmatige afvoer van de afvalstoffen. Als de producent van de afvalstoffen zijn normale bedrijfsactiviteit op externe locaties uitoefent, wordt voor toepassing van deze bepaling de exploitatiezetel of bedrijfszetel van de producent beschouwd als de plaats waar de afvalstoffen zijn geproduceerd; 3. de voorlopige opslag en het sorteren, op een exploitatiezetel, van bedrijfsafvalstoffen die afkomstig zijn van verschillende exploitatiezetels van dezelfde natuurlijke persoon of rechtspersoon, als de opslag en sortering gebeuren in functie van een georganiseerde regelmatige afvoer van de afvalstoffen. Deze uitzondering geldt evenwel niet voor afvalstoffen die beheerd of geproduceerd worden door verwerkers van afvalstoffen of door inzamelaars, afvalstoffenhandelaars of -makelaars. Deze uitzondering geldt ook niet voor dierlijke bijproducten die beheerd of geproduceerd worden door verwerkers van dierlijke bijproducten, maar is wel van toepassing voor dierlijke bijproducten die beheerd of geproduceerd worden door inzamelaars, handelaars of makelaars van dierlijke bijproducten; 4. de voorlopige opslag en het sorteren van afvalstoffen in het kader van de aanvaardingsplicht, de terugnameplicht of de vrijwillige terugname van lege verpakkingen of afgedankte goederen, bij de eindverkoper, tussenhandelaar, producent of invoerder van de goederen als de opslag en sortering gebeuren in functie van een georganiseerde regelmatige afvoer van de afvalstoffen; dit geldt eveneens voor wie in opdracht van de eindverkoper, tussenhandelaar, producent of invoerder instaat voor de levering van de goederen; 5. de op- en overslag van afval in gesloten containers, inclusief tankcontainers en cubitainers, in functie van multimodaal vervoer; 6. de opslag van afgedankte draagbare batterijen, zoals gedefinieerd in het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen (VLAREMA), op een inzamelpunt waar alleen eindgebruikers ze kunnen inleveren als dat gekoppeld is aan educatieve acties inzake preventies; 7. hergebruikcentra voor EEA waar uitsluitend afgedankte EEA die een visuele voorselectie op herbruikbaarheid hebben ondergaan, worden opgeslagen, gesorteerd, getest en, als dat nodig is, worden gereinigd of hersteld; 8. de opslag van heel kleine huishoudelijke afgedankte elektrische en elektronische apparaten als vermeld in artikel 1.2.1, § 3/1, 7°, van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, met uitzondering van lampen en rookmelders als er cumulatief aan de volgende voorwaarden wordt voldaan: 1° de opslag vindt plaats in een geschikt recipiënt op een plaats waar maximaal tweemaal per jaar gedurende maximaal zeven aansluitende kalenderdagen heel kleine huishoudelijke afgedankte elektrische en elektronische apparaten worden opgeslagen; 2° uiterlijk drie werkdagen na de afsluiting van de periode, vermeld in punt 1°, wordt alles opgehaald door een geregistreerde inzamelaar, afvalstoffenhandelaar of -makelaar, die daarover een overeenkomst heeft gesloten met een beheersorgaan ter uitvoering van een milieubeleidsovereenkomst of met een producent die beschikt over een goedgekeurd individueel afvalpreventie- en afvalbeheerplan; 3° de inzamelactie is goedgekeurd door de OVAM of georganiseerd door het beheersorgaan ter uitvoering van een milieubeleidsovereenkomst of van een producent die beschikt over een goedgekeurd individueel afvalpreventie- en afvalbeheerplan als vermeld in artikel 5.2.5.5 van het besluit van de Vlaamse 
[... 3988 more characters]
```

### flemish-vlarem-ii-1995 p-798f11a8784aabc0e5ac34fc (context by lk-2be12d60-bb2b-4165-bc4d-9dc1122b63ec)

```text
§2. ...
```

### flemish-vlarem-ii-1995 p-c4bee0f9e7e53cc4cea14e48 (cited by lk-2be12d60-bb2b-4165-bc4d-9dc1122b63ec)

```text
§3. Als een installatie een belangrijke wijziging ondergaat, of als een installatie na een belangrijke wijziging voor het eerst onder de bepalingen van dit hoofdstuk valt, of als voor een wijziging een nieuwe vergunning moet worden verleend overeenkomstig de bepalingen van het decreet van 25 april 2014, gelden voor het deel van de installatie dat de belangrijke wijziging ondergaat, de voorwaarden voor nieuwe installaties.
Art. Toelichting (vanaf 2026-11-03)
BIJLAGE 1.
INDELINGSLIJST
Lijst, vastgesteld overeenkomstig artikel 5.2.1, §1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, die bestaat uit rubrieken die een omschrijving omvatten van de inrichtingen en activiteiten waarvan de exploitatie ernstige risico’s of hinder voor de mens en het milieu kunnen inhouden.
De inrichtingen en activiteiten die opgenomen zijn in deze lijst, worden als hinderlijk ingedeeld in drie klassen, aangegeven in de derde kolom van de onderstaande tabel. De inrichtingen of activiteiten van de eerste klasse brengen de grootste risico’s of hinder mee. De inrichtingen of activiteiten van de derde klasse brengen de minste risico’s of hinder mee.
De drempelwaarden, vermeld in de indelingslijst, hebben in het algemeen betrekking op de productiecapaciteit of op het vermogen. Als een exploitant in dezelfde ingedeelde inrichting of activiteit op een bepaalde locatie verscheidene inrichtingen of activiteiten van dezelfde rubriek verricht, worden de capaciteiten van de inrichtingen of activiteiten bij elkaar opgeteld.
Onderzoeksactiviteiten, ontwikkelingsactiviteiten of het testen van nieuwe producten en processen worden geacht niet ingedeeld te zijn:
1° onder een rubriek met de vermelding X of Y;
2° onder de rubriek 59.
Verklaring van de symbolen die gebruikt worden in kolom 4 tot en met 7:
Kolom 4 "opmerkingen"
E =inrichtingof activiteit waarvoor het Vlaams Energie- en Klimaatagentschap advies verstrekt
G = inrichting of activiteit waarvoor het Departement Zorg, advies verstrekt
M = inrichting of activiteit waarvoor de entiteit van de Vlaamse Milieumaatschappij, bevoegd voor advisering over het afvalwater of voor advisering over lucht, advies verstrekt
O = inrichting of activiteit waarvoor de Openbare Vlaamse Afvalstoffenmaatschappij advies verstrekt
T = inrichting of activiteit waarvoor een tijdelijke vergunning kan worden verkregen
W = inrichting of activiteit waarvoor de entiteit van de Vlaamse Milieumaatschappij, bevoegd voor advisering grondwater, advies verstrekt
N = inrichting of activiteit waarvoor de afdeling, bevoegd voor natuurlijke rijkdommen, advies verstrekt
X = GPBV-installatie als vermeld in artikel 5.1.1, 6°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid
```

### flemish-vlarem-ii-1995 p-37b7a3974f7eb33e52dd0c1d (context by lk-2be12d60-bb2b-4165-bc4d-9dc1122b63ec)

```text
Y = een BKG-installatie als vermeld in artikel 49, tweede lid, van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning. Als blijkt dat een Y-rubriek van toepassing is, behoren alle eenheden waarin brandstoffen worden verbrand, met uitzondering van eenheden voor de verbranding van gevaarlijke afvalstoffen of stedelijk afval, tot de BKG-installatie. Onder verbranden wordt het oxideren van brandstoffen, ongeacht de wijze waarop de warmte, de elektrische of de mechanische energie die tijdens dat proces vrijkomt wordt gebruikt, en andere rechtstreeks daarmee verband houdende activiteiten, met inbegrip van rookgasreiniging, verstaan.
De subindexen hebben betrekking op het soort broeikasgas waarvoor de verplichtingen, vermeld in titel II van het VLAREM, gelden:
a) Yk heeft betrekking op de emissies van koolstofdioxide (CO2);
b) Ym heeft betrekking op de emissies van methaan (CH4);
c) Yd heeft betrekking op de emissies van distikstofoxide (N2O);
d) Yf heeft betrekking op de emissies van fluorkoolwaterstoffen (HFK’s);
e) Yp heeft betrekking op de emissies van perfluorkoolstoffen (PFK’s);
f) Yz heeft betrekking op de emissies van zwavelhexafluoride (SF6).
Installaties waarbij in de voorbije vijfjarige periode, als vermeld in artikel 11, lid 1, tweede alinea van de Richtlijn 2003/87/EG van het Europees Parlement en de Raad, gemiddeld meer dan 95% van de totale gemiddelde broeikasgasemissies bestaat uit emissies als gevolg van de verbranding van biomassa die voldoet aan de criteria die zijn vastgesteld op grond van artikel 14 van de Richtlijn 2003/87/EG van het Europees Parlement en de Raad , worden geacht niet ingedeeld te zijn met de vermelding Y. Het voldoen aan deze criteria wordt aangetoond door een bewijs van duurzaamheid als vermeld in artikel 4.10.1.5, §2bis, eerste lid, of voor biomassa die wordt gebruikt van 1 januari 2026 tot en met 31 december 2026 als vermeld in artikel 4.10.1.5, §2bis, tweede lid.
Rubrieken, aangeduid met de letter Y, kunnen overlappen met andere rubrieken.
Als het totale nominaal thermisch ingangsvermogen van een installatie wordt berekend met betrekking tot een rubriek die aangeduid is met de vermelding Y, wordt het nominaal thermisch ingangsvermogen van alle technische eenheden die deel uitmaken van de installatie en waarin brandstoffen worden verbrand, bij elkaar opgeteld. Die eenheden kunnen onder andere alle soorten stook- of verwarmingsketels, branders, turbines, verwarmingstoestellen, (smelt)ovens, verbrandingsovens, gloeiovens, draai- of keramiekovens, droog- en bakovens, drogers, motoren, brandstofcellen, chemische looping-verbrandingseenheden, fakkels en thermische of katalytische naverbranders omvatten. Eenheden met een nominaal thermisch ingangsvermogen van minder dan 3 MW en eenheden waarbij in de voorbije vijfjarige periode, als vermeld in artikel 11, lid 1, tweede alinea van de Richtlijn 2003/87/EG van het Europees Parlement en de Raad, gemiddeld meer dan 95% van de totale gemiddelde broeikasgasemissies bestaat uit emissies als gevolg van de verbranding van biomassa die voldoet aan de criteria die zijn vastgesteld op grond van artikel 14 van de Richtlijn 2003/87/EG van het Europees Parlement en de Raad, worden bij de berekening buiten beschouwing gelaten.
Biomassa wordt onder deze hoofding steeds geïnterpreteerd als biomassa die voldoet aan de criteria die zijn vastgesteld op grond van artikel 14 van de Richtlijn 2003/87/EG van het Europees Parlement en de Raad.
Kolom 5 "coördinator"
A = inrichting of activiteit waarvoor overeenkomstig dit besluit een milieucoördinator van het eerste niveau moet worden aangesteld
B = inrichting of activiteit waarvoor overeenkomstig dit besluit een milieucoördinator van het tweede niveau moet worden aangesteld
N = inrichting of activiteit waarvoor overeenkomstig dit besluit vrijstelling is verleend van de verplichting tot aanstelling van een milieucoördinator
Kolom 6 "milieubeheersystemen"
M1 = inrichting of activiteit waarvoor de exploitant conform artikel 3.3.2 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid verplicht is om een milieubeheersysteem toe te passen dat gecontroleerd is door een externe auditor
M2 = inrichting of activiteit waarvoor de exploitant conform artikel 3.3.2 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid verplicht is om een milieubeheersysteem toe te passen
Kolom 7 “VLAREBO”
```

### flemish-vlarem-ii-1995 p-9e61a5bce0b1ccc30e76113a (cited by lk-318f3654-b53f-4e72-a4b7-08db1be633d3)

```text
ART. 5.6.1.3.7. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-3f709bf2fed2513da2c35910 (cited by lk-318f3654-b53f-4e72-a4b7-08db1be633d3)

```text
§1. Voor opslagplaatsen in vaste houders of verplaatsbare recipiënten gelegen binnen een waterwingebied of beschermingszone, is de minimale capaciteit van de inkuiping gelijk aan het totale waterinhoudsvermogen van alle erin geplaatste houders of recipiënten.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-fda706a37f6bce5908d8dbc2 (cited by lk-318f3654-b53f-4e72-a4b7-08db1be633d3)

```text
§2. Voor opslagplaatsen in vaste houders, gelegen buiten een waterwingebied of beschermingszone dient de minimale capaciteit van de inkuiping het waterinhoudsvermogen van de grootste houder te kunnen bevatten. Dubbelwandige houders uitgerust met een permanent lekdetectiesysteem hoeven niet in rekening te worden gebracht.
Als uit een risicoanalyse van de exploitant blijkt dat producten in opgeslagen toestand over een voldoende hoge dynamische viscositeit (zoals bijvoorbeeld extra zware stookolie) beschikken, volstaat echter een opstaande rand.
Bij opslag van brandbare vloeistoffen samen met gevaarlijke vloeistoffen ingedeeld in rubriek 17 in één inkuiping worden de strengste voorschriften nageleefd.
```

### flemish-vlarem-ii-1995 p-bc30cc60d5c9a4cc6a569292 (cited by lk-318f3654-b53f-4e72-a4b7-08db1be633d3)

```text
§3. Voor de opslagplaatsen gelegen buiten een waterwingebied of beschermingszone van brandbare vloeistoffen in verplaatsbare recipiënten mag de capaciteit van de inkuiping worden beperkt tot 10% van het totale waterinhoudsvermogen van de erin opgeslagen recipiënten. In ieder geval is de capaciteit van de inkuiping minstens gelijk aan het inhoudsvermogen van het grootste recipiënt geplaatst in de inkuiping.
```

### flemish-vlarem-ii-1995 p-2fac2781995b20d44ec1be77 (context by lk-318f3654-b53f-4e72-a4b7-08db1be633d3)

```text
ART. 5.6.1.3.9. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-b4b858bd3d792b75befebdbd (context by lk-318f3654-b53f-4e72-a4b7-08db1be633d3)

```text
§6. Als de inkuiping breder is dan 30 meter worden de reddingsladders of -trappen zo geplaatst dat een persoon die vlucht geen grotere afstand moet afleggen dan de halve breedte van de inkuiping plus 15 meter om een reddingsladder of -trap te bereiken.
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-a9bf651e42ad60929745d4da (context by lk-318f3654-b53f-4e72-a4b7-08db1be633d3)

```text
4.3. | c) | andere inrichtingen voor het mechanisch, pneumatisch of elektrostatisch aanbrengen van bedekkingsmiddelen dan de inrichtingen, vermeld in a) en b), met een geïnstalleerde totale drijfkracht van:
4.3. | c) | 1° | | | i) | 5 kW tot en met 25 kW, als de inrichting volledig is gelegen in een industriegebied | | 3 | | | | A
4.3. | c) | 1° | | | ii) | 5 kW tot en met 10 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | | 3 | | | | A
4.3. | c) | 2° | | | i) | meer dan 25 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | 2 | T | | | A
4.3. | c) | 2° | | | ii) | meer dan 10 kW tot en met 200 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | | 2 | T | | | A
4.3. | c) | 3° | | | | meer dan 200 kW | | 2 | T,G | A | | A
4.4. | inrichtingen voor het thermisch behandelen (bij een temperatuur van 100 °C of meer) van voorwerpen, bedekt met bedekkingsmiddelen, als het inwendige volume van de ovens groter is dan 0,25 m3 | | | | | | | 2 | | | | A
4.5. | opslagplaatsen voor meer dan 10 ton bedekkingsmiddelen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17 en 48 | | | | | | | 2 | T | | | A
4.6. | de oppervlaktebehandeling van stoffen, voorwerpen of producten met behulp van organische oplosmiddelen, in het bijzonder voor het appreteren, bedrukken, het aanbrengen van een laag, het ontvetten, het vochtdicht maken, lijmen, verven reinigen of impregneren, met een verbruikscapaciteit van : Er kan overlapping zijn met deelrubrieken van rubriek 29 en 41
4.6. | a) meer dan 150 kg organisch oplosmiddel per uur | | | | | | | 1 | G,M,T,X | A | M1 | B,S
4.6. | b) meer dan 200 ton per jaar | | | | | | | 1 | G,M,T,X | A | M1 | B,S
5. | Pesticiden (biociden en gewasbeschermingsmiddelen)
5.1. | inrichtingen voor het bereiden of het formuleren van pesticiden | | | | | | | 1 | G,M | A | M2 | B
5.2. | inrichtingen voor het verpakken van pesticiden | | | | | | | 2 | G | | | B
5.3. | opslagplaatsen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17 en 48, voor pesticiden van:
5.3. | 1° | a) | | meer dan 0,5 ton tot en met 1 ton | | | | 3
5.3. | | b) | | meer dan 1 ton tot en met 2 ton | | | | 3 | | | | A
5.3. | 2° | meer dan 2 ton | | | | | | 2 | G,T | | | A
5.4. | [...]
5.5. | fabricage van pesticiden (Onder fabricage in de zin van deze rubriek wordt verstaan de fabricage van de stoffen of groepen stoffen, vermeld in deze rubriek, op industriële schaal door chemische of biologische omzetting.) | | | | | | | 1 | G,M,X | A | M1 | B,S
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-c91c23bcbc4e1b8c95d727cb (cited by lk-318f3654-b53f-4e72-a4b7-08db1be633d3)

```text
5.6. | inrichtingen voor het schoonmaken van apparatuur, met uitzondering van hand- en rugspuitapparatuur, voor de toepassing van gewasbeschermingsmiddelen, die horen bij een inrichting voor de opslag en het behandelen van restvloeistoffen | | | | | | | 2 | G,T
6. | Brandstoffen en brandbare vloeistoffen
6.1. | inrichtingen voor het mechanisch behandelen en verwerken van vaste brandstoffen met een geïnstalleerde totale drijfkracht van:
6.1. | 1° | a) | | | 5 kW tot en met 200 kW, alsde inrichting volledig is gelegen in een industriegebied | | | 3 | | | | O
6.1. | 1° | b) | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 3 | | | | O
6.1. | 2° | a) | | | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | 2 | T | | | A
6.1. | 2° | b) | | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 2 | T | | | A
6.1. | 3° | a) | | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | 1 | T | B | M2 | A
6.1. | 3° | b) | | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 1 | T | B | M2 | A
6.2. | opslagplaatsen voor vaste brandstoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 19.6 en rubriek 48:
6.2. | 1° | in woon- en woonuitbreidingsgebieden, opslagplaatsen met een capaciteit van meer dan 5 ton en met een oppervlakte van:
6.2. | 1° | a) | | | maximaal 2,5 ha | | | 2 | | | | O
6.2. | 1° | b) | | | meer dan 2,5 ha | | | 1 | | B | M2 | A
6.2. | 2° | in andere gebieden, opslagplaatsen met een capaciteit van meer dan 20 ton en met een oppervlakte van:
6.2. | 2° | a) | | | maximaal 10 ha | | | 2 | | | | O
6.2. | 2° | b) | | | meer dan 10 ha | | | 1 | | B | M2 | A
6.3. | [...]
6.4. | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:
| 1° | | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | | | | 3
| 2° | | meer dan 50.000 l tot en met 5.000.000 l | | | | | 2 | | | | A*
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-f6349bf9bb4aa7fb25ab0519 (cited by lk-318f3654-b53f-4e72-a4b7-08db1be633d3)

```text
| 3° | | meer dan 5.000.000 l | | | | | 1 | | B | M2 | B*
6.5. | brandstofverdeelinstallaties voor motorvoertuigen, namelijk installaties voor het vullen van brandstoftanks van motorvoertuigen met vloeibare koolwaterstoffen, bestemd voor de voeding van de erop geïnstalleerde motor(en):
6.5. | 1° | | inrichtingen met maximaal 2 verdeelslangen | | | | | 3
6.5. | 2° | | overige inrichtingen | | | | | 2 | | B | | B
7. | Chemicaliën (zie ook rubriek 17)
7.1. | Inrichtingen of activiteiten die niet elders ingedeeld zijn voor de productie of behandeling van organische of anorganische chemicaliën, waarbij gebruikgemaakt wordt van:· · distillatie · extractie · solvatie · menging met een jaarcapaciteit:
7.1. | 1° | tot en met 1000 ton | | | | | | 3 | | | | B
7.1. | 2° | van meer dan 1000 ton tot en met 10.000 ton | | | | | | 2 | G | | | B
7.1. | 3° | van meer dan 10.000 ton | | | | | | 1 | G,M | A | M2 | B
7.2. | [...]
7.3. | [...]
7.4. | [...]
7.5. | [...]
7.6. | [...]
7.7. | [...]
7.8. | [...]
7.9. | [...]
7.10. | [...]
7.11. | De fabricage van: (Er kan een overlapping zijn met de deelrubrieken van rubriek 7, 13 en 38. Onder fabricage in de zin van deze rubriek wordt verstaan de fabricage van de stoffen of groepen van stoffen, vermeld in deze rubriek, op industriële schaal door chemische of biologische omzetting.)
7.11. | 1° | organisch-chemische producten, zoals:
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-c9055f4e3e0f69fb42ba29a5 (context by lk-318f3654-b53f-4e72-a4b7-08db1be633d3)

```text
7.11. | | a) | | | eenvoudige koolwaterstoffen (lineaire of cyclische, verzadigde of onverzadigde, alifatische of aromatische) | | | 1 | G,M,X | A | M1 | B,S
7.11. | | b) | | | zuurstofhoudende koolwaterstoffen, zoals alcoholen, aldehyden, ketonen, carbonzuren, esters en mengsels van esters, acetaten, ethers, peroxiden, epoxyharsen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | c) | | | zwavelhoudende koolwaterstoffen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | d) | | | stikstofhoudende koolwaterstoffen, zoals aminen, amiden, nitroso-, nitro- en nitraatverbindingen, nitrillen, cyanaten, isocyanaten | | | 1 | G,M,X | A | M1 | B,S
7.11. | | e) | | | fosforhoudende koolwaterstoffen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | f) | | | halogeenhoudende koolwaterstoffen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | g) | | | Organometaalverbindingen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | h) | | | kunststofmaterialen (polymeren, kunstvezels, cellulosevezels) | | | 1 | G,M,X | A | M1 | B,S
7.11. | | i) | | | synthetische rubber | | | 1 | G,M,X | A | M1 | B,S
7.11. | | j) | | | kleurstoffen en pigmenten | | | 1 | G,M,X | A | M1 | B,S
7.11. | | k) | | | tensioactieve stoffen en tensiden | | | 1 | G,M,X | A | M1 | B,S
7.11. | 2° | anorganisch-chemische producten, zoals:
7.11. | | a) | | | van gassen, zoals ammoniak, chloor of chloorwaterstof, fluor of fluorwaterstof, kooloxiden, zwavelverbindingen, stikstofoxiden, waterstof, zwaveldioxide, carbonylchloride | | | 1 | G,M,X | A | M1 | B,S
7.11. | | b) | | | van zuren, zoals chroomzuur, fluorwaterstofzuur, fosforzuur, salpeterzuur, zoutzuur, zwavelzuur, oleum, zwaveligzuur | | | 1 | G,M,X | A | M1 | B,S
7.11. | | c) | | | van basen, zoals ammoniumhydroxide, kaliumhydroxide, natriumhydroxide | | | 1 | G,M,X | A | M1 | B,S
7.11. | | d) | | | van zouten, zoals ammoniumchloride, kaliumchloraat, kaliumcarbonaat, natriumcarbonaat, perboraat, zilvernitraat | | | 1 | G,M,X | A | M1 | B,S
7.11. | | e) | | | van niet-metalen, metaaloxiden of andere anorganische verbindingen, zoals calciumcarbide, silicium, siliciumcarbide, titaandioxide | | | 1 | G,M,X | A | M1 | B,S
7.11. | 3° | fosfaat-, stikstof- of kaliumhoudende meststoffen (enkelvoudige of samengestelde meststoffen) | | | | | | 1 | G,M,X | A | M1 | B,S
7.11. | 4° | farmaceutische producten met inbegrip van tussenproducten | | | | | | 1 | G,M,X | A | M1 | B,S
7.11. | 5° | explosieven | | | | | | 1 | G,M,X | A | M1 | B,S
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-432deb3289d9f7977a22b3e8 (context by lk-318f3654-b53f-4e72-a4b7-08db1be633d3)

```text
-« muziek » : alle vormen van muziekemissie, elektronisch versterkt en voortkomend uit blijvende of tijdelijke geluidsbronnen;
- « muziekactiviteit » : elke activiteit, al dan niet ingedeeld, waarbij muziek wordt geproduceerd;
- « bijzondere gelegenheid » : zoals kermis, carnaval, muziekfestival, fuif, schoolfeest, jaarfeest van een vereniging, huwelijksfeest, jubileumviering en andere bijzondere feesten en festiviteiten;
-"drempelwaarde": waarde van Lden of Lnight, en waar passend Lday en Levening, als bepaald door de Vlaamse Regering, bij overschrijding waarvan de bevoegde instanties beperkingsmaatregelen in overweging nemen of opleggen; de drempelwaarden kunnen verschillend zijn voor verschillende typen lawaai (lawaai door weg-, spoorweg- of luchtverkeer, industrielawaai enz.), verschillende omgevingen en verschillende gevoeligheden van bevolkingsgroepen voor lawaai; zij kunnen ook verschillend zijn voor bestaande en nieuwe situaties (bij verandering van de situatie wat de geluidsbron of het omgevingsgebruik betreft);
Voorwaarden voor laad- en losverrichtingen voor bepaalde inrichtingen, ingedeeld volgens rubriek 16.3.1 (afdeling 4.5.7)
1° laad- en losverrichtingen : de verrichtingen die bestaan uit het laden en lossen van goederen én het manoeuvreren van de vrachtwagen om de inrichtingen, vermeld in artikel 4.5.7.0.1, te bevoorraden;
2° het laden en lossen van goederen : het laden en lossen van goederen uit een geparkeerde vrachtwagen aan de bedrijfseigen laad- en losplaats, inclusief de handelingen die dit mogelijk moeten maken, zoals het openen en sluiten van deuren en poorten. Pauzes en andere onderbrekingen worden hierbij niet omvat;
3° manoeuvreren van de vrachtwagen : de bewegingen en manoeuvres van de vrachtwagen op het perceel of de percelen, gebruikt door de inrichting, met als doel de bedrijfseigen laad- en losplaats te bereiken om goederen te laden en te lossen of het terrein na het laden en lossen van goederen aan de laad- en losplaats te verlaten, inclusief het stilleggen en het opstarten van de motor en het stationair draaien van de motor in afwachting van de uitvoering van bewegingen en manoeuvres;
4° dagrand :
a) ochtenddagrand : de periode van 6 tot 7 uur;
b) avonddagrand : de periode van 19 tot 23 uur;
5° een inpandige laad- en losplaats : een laad- en losplaats in een afgesloten gebouw, waarbij de volledige vrachtwagen in dat gebouw geparkeerd wordt en waarbij goederen alleen geladen en gelost worden als de toegangspoorten van het gebouw gesloten zijn;
6° een overdekte laad- en losplaats : een laad- en losplaats met een overkapping die altijd minstens de volledige laadruimte van de vrachtwagen overdekt;
7° een laad- en losplaats in open lucht : een laad- en losplaats die geen overdekte of inpandige laad- en losplaats is;
8° laad- en losverrichtingen met geluidsarm materieel : de laad- en losverrichtingen waarbij materiaal gebruikt wordt overeenkomstig de criteria, vermeld in bijlage 4.5.7.4;
9° één belevering : de uitvoering van laad- en losverrichtingen waarbij één vrachtwagen de inrichting bevoorraadt met één lading van goederen;
10° de dichtstbijzijnde woningen : de woningen waar ter hoogte van de ramen het hoogste geluidsniveau wordt verwacht ten gevolge van de laad- en losverrichtingen;
DEFINITIES GENETISCH GEMODIFICEERDE EN/OF PATHOGENE ORGANISMEN
- "pathogeen micro-organisme of organisme": het geheel van menselijke, fytopathogene en zoöpathogene agentia van risiconiveau 2, 3 en 4, bedoeld in artikel 5.51.3.1, § 2, van dit besluit;
- "organismen die zich actief kunnen verspreiden": de eukaryoten die behoren tot de insecten, de ongewervelde dieren, de vissen, de vogels, de knaagdieren, de lagomorfen en de planten die kunnen bestuiven;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-7b65af48da4eb66b8d6bf2f2 (cited by lk-318f3654-b53f-4e72-a4b7-08db1be633d3)

```text
- "ongeval": elk incident tijdens het ingeperkt gebruik waarbij onbedoeld een significante hoeveelheid pathogene en/ of genetisch gemodificeerde micro-organismen of organismen vrijkomt waardoor de menselijke gezondheid of het milieu onmiddellijk of op termijn in gevaar kan worden gebracht.
- "gebruiker" : elke natuurlijke of rechtspersoon die verantwoordelijk is voor het ingeperkte gebruik van GGO's of pathogene organismen;
- "genetisch gemodificeerd micro-organisme (GGM) of organisme (GGO)" : een micro-organisme of een organisme waarvan het genetische materiaal gewijzigd is op een wijze die van nature of door voortplanting of natuurlijke recombinatie niet mogelijk is. Volgens deze definitie vindt genetische modificatie plaats als een van de technieken, vermeld in bijlage 1.5.1.1. A, deel 1, wordt toegepast, met uitzondering van de technieken, opgesomd in bijlage 1.5.1.1. A, deel 2;
- "technisch deskundige" : de sectie Bioveiligheid en Biotechnologie van het Wetenschappelijk Instituut voor Volksgezondheid (SBB), vermeld in artikel 4 van het samenwerkingsakkoord van 25 april 1997 tussen de Federale Staat en de Gewesten betreffende de administratieve en wetenschappelijke coördinatie inzake bioveiligheid, die conform artikel 12, § 2, van het voormelde samenwerkingsakkoord, op basis van een bevoegdheidsdelegatie de evaluatie van de bioveiligheid uitvoert;
- "bevoegde instantie" : de afdeling milieu, bevoegd voor de omgevingsvergunning.
DEFINITIES GEVAARLIJKE PRODUCTEN EN BRANDBARE VLOEISTOFFEN (Hoofdstukken 4.1., 5.17. en 6.5. en afdelingen 5.6.2 en 5.6.3)
- ALGEMENE DEFINITIES
1° brandbare vloeistoffen : de vloeistoffen die op basis van de etikettering niet gekenmerkt zijn door een gevarenpictogram volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C, of de vloeibare brandstoffen die op basis van de etikettering niet gekenmerkt zijn door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C;
2° CLP-verordening : verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van Verordening (EG) nr. 1907/2006;
3° gevaarlijke gassen : de samengeperste, vloeibaar gemaakte, in oplossing gehouden of sterk gekoelde vloeibare gassen volgens de CLP-verordening;
4° gevaarlijke producten : de stoffen en mengsels, vermeld in artikel 3 van de CLP-verordening;
5° gevarencategorie : een onderverdeling naar de ernst van het gevaar binnen elke gevarenklasse op basis van de criteria volgens de CLP-verordening;
6° gevarenklasse : de aard van het fysische, gezondheids- of milieugevaar, volgens de CLP-verordening;
7° gevarenpictogram : de grafische voorstelling die bestaat uit een symbool en andere grafische elementen, zoals een kader, een achtergrondpatroon of -kleur, bedoeld om specifieke informatie over het gevaar in kwestie te verstrekken, volgens de CLP-verordening;
8° opslagplaats : de ruimten of plaatsen in gebouwen, ondergronds of in de openlucht, waarin de gevaarlijke producten of de brandbare vloeistoffen, vermeld in dit besluit, in vaste houders, in verplaatsbare recipiënten of onverpakt zijn opgeslagen in een hoeveelheid die het dagverbruik per 24 uur overschrijdt. Daarbij wordt verstaan onder :
a) vaste houders : de houders die worden gevuld of bijgevuld op de plaats van gebruik;
b) verplaatsbare recipiënten : de houders die worden gevuld of bijgevuld op een andere plaats dan de plaats van gebruik;
De volgende ruimten of plaatsen worden niet beschouwd als opslagplaats als vermeld in punt 8° :
a) transportvoertuigen;
b) fabricagetoestellen waarin de producten een bewerking moeten ondergaan, en de pompen en buffervaten, gekoppeld aan de productie;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-ee0fe76b5c0553a5cfea86c9 (context by lk-318f3654-b53f-4e72-a4b7-08db1be633d3)

```text
c) winkelruimten, voor het publiek toegankelijk, voor de verkoop van gevaarlijke producten in verpakkingen met een inhoudsvermogen van maximaal 30 l of 30 kg, met uitzondering van producten, gekenmerkt door gevarenpictogram GHS01;
d) geïntegreerde brandstoftanks bij vast opgestelde motoren, zoals bij aggregaten, pompen, noodgeneratoren en dergelijke, met een maximale waterinhoud van 2000 l;
e) de vaste houders (onder andere bladdertanks) voor de opslag van blus- of schuimmiddelen, aangesloten op een blus- of sprinklerinstallatie;
Gevaarlijke gassen
- "open opslagplaats": een opslagplaats in open lucht of in een ruimte die maximum voor drie vierde van de omtrek van de opslagplaats gesloten is;
- "gesloten opslagplaats": een opslagplaats in een gesloten lokaal of in een ruimte die voor meer dan drie vierde van de omtrek van de opslagplaats gesloten is;
- "opslagcapaciteit": het totaal waterinhoudsvermogen van de recipiënten, zowel de volle als de ledige, die maximaal opgeslagen worden zoals opgegeven in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of in de melding;
- "stockeringszone": in de inrichting voorziene zone voor het stockeren van verplaatsbare recipiënten;
- "veiligheidsscherm (opslag van gassen in verplaatsbare recipiënten)": scherm dat tot doel heeft de opslagplaats voor een brand van buitenaf te beschermen; het gaat ofwel om een tussenmuur ofwel om één of meerdere muren van de opslagplaats of de stockeringszone.
- "inhoudsvermogen van de houders": hun waterinhoudsvermogen;
- "veiligheidsscherm (opslag van gassen in vaste houders)":
a) voor opslagplaatsen met een gezamenlijk waterinhoudsvermogen van meer dan 3000 l: wand of muur ofwel van metselwerk met een dikte van tenminste 18 cm, ofwel van beton met een dikte van tenminste 10 cm, ofwel van enig ander materiaal met een dikte die een equivalente vuurweerstandscoëfficient heeft; dit scherm heeft een hoogte van minimaal 2 m en moet de maximale hoogte van de gashouder met minimaal 0,5 m overschrijden;
b) Voor opslagplaatsen met een gezamenlijk waterinhoudsvermogen tot en met 3000 l: dicht en onbrandbaar scherm; dit scherm heeft een hoogte van minimaal 2 m en moet de maximale hoogte van de gashouder met minimaal 0,5 m overschrijden. “;
- “lpg-reservoir”: vaste houder voor de opslag van onder druk vloeibaar gemaakte petroleumgassen, zijnde gassen of mengsels van gassen die rechtstreeks kunnen gevormd worden uit de raffinage van ruwe olie.
Gevaarlijke vloeistoffen en vaste stoffen en brandbare vloeistoffen
- "vlampunt": temperatuur, bepaald volgens de voorschriften van de normen NBN T 52-900, NBN t 52-110 en NBN T 52.075;
- "niet-brandbare materialen": een materiaal wordt niet-brandbaar genoemd (NBN S21-201) wanneer het geen enkel uitwendig verschijnsel van merkbare warmte-ontwikkeling vertoont tijdens een genormaliseerde proef waarbij het aan een voorgeschreven verhitting blootgesteld wordt;
- "vloeistofdicht/ondoordringbaar": met een zodanig kleine doorlatendheid ten opzichte van de te weerhouden producten dat verontreiniging van bodem, grond- en oppervlaktewater uitgesloten is;
- "inkuiping": een kuipvormige uitgevoerde vloeistofdichte constructie uit niet-brandbare materialen, die in staat is om de lekvloeistof te weerhouden; onder deze definitie valt tevens de "opvanglade" bedoeld in het besluit van de Vlaamse regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones;
- "groeve": een ondergrondse constructie in metselwerk of beton die geen deel uitmaakt van een gebouw en die begrensd is door een vloer, wanden en eventueel een dakplaat, waarin houders zijn geplaatst en die in staat is om de lekvloeistof te weerhouden, derwijze opgevat dat:
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-1da3ef29fe149a95025b832b (context by lk-318f3654-b53f-4e72-a4b7-08db1be633d3)

```text
16.3. | | | | a) 5 kW tot en met 200 kW | | | 3
16.3. | | | | b) meer dan 200 kW | | | 2 | T
16.3. | 3° Installaties voor de vloeibaarmaking van koolstofdioxide, inclusief bijhorende installaties voor de zuivering van koolstofdioxide, voor het vervoer van koolstofdioxidestromen voor geologische opslag | | | | | | 1 | N, Yk | | M1
16.4. | inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten en voor de bevoorrading van motorvoertuigen, met uitzondering van de inrichtingen, vermeld in rubriek 16.9, met:
16.4. | 1° | gevaarlijke gassen, op basis van de etikettering gekenmerkt door het gevarenpictogram GHS02 ( ) of GHS06 ( ) | | | | | 1 | | B | M2
16.4. | 2° | andere gassen dan de gevaarlijke gassen, vermeld in punt 1° | | | | | 2
16.4. | Opmerking Onder “gekenmerkt zijn door een gevarenpictogram” wordt verstaan: a) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement op het etiket b) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatieblad.
16.5. | ontspanningsstations voor gassen, met een maximumdebiet van meer dan 20.000 Nm3/h | | | | | | 1 | | B | M2
16.6. | gasautoklaven met een inhoudsvermogen van:
16.6. | 1° | 25 tot en met 500 l | | | | | 2 | | N
16.6. | 2° | meer dan 500 l | | | | | 1 | | N
16.7. | […]
16.8. | […]
16.9. | aardgas:
16.9. | a) | inrichting voor de bovengrondse opslag of overslag van aardgas, niet ingedeeld in rubriek 17 met een opslagcapaciteit:
16.9. | a) | 1° | | tot en met 1000 m³ | | | 3
16.9. | a) | 2° | | van meer dan 1000 m³ tot en met 10.000 m³ | | | 2
16.9. | a) | 3° | | van meer dan 10.000 m³ | | | 1 | | A | M2
16.9. | b) | ondergronds aangelegde opslagplaatsen van aardgas, niet ingedeeld in rubriek 17 | | | | | 1 | E,N | A | M2
16.9. | c) | niet voor publiek toegankelijke aardgasaflevereenheden ("homecompressors") met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet | | | | | 3
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-3fa0e166a226a0e54c523dab (context by lk-318f3654-b53f-4e72-a4b7-08db1be633d3)

```text
17.3.2.3. | 3° | meer dan 50 ton | | | | | 1 | | B | M2 | B*
17.3.3. | oxiderende vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS03 ( ), met een gezamenlijke opslagcapaciteit van:
17.3.3. | 1° | a) | | 200 kg tot en met 20 ton, als de inrichting volledig is gelegen in industriegebied | | | 3
17.3.3. | 1° | b) | | 200 kg tot en met 2 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 3
17.3.3. | 2° | a) | | meer dan 20 ton tot en met 50 ton, als de inrichting volledig is gelegen in industriegebied | | | 2 | | | | A
17.3.3. | 2° | b) | | meer dan 2 ton tot en met 50 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 2 | | | | A
17.3.3. | 3° | meer dan 50 ton | | | | | 1 | | B | P, M2 | B
17.3.4. | bijtende vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS05 ( ), met een gezamenlijke opslagcapaciteit van:
17.3.4. | 1° | a) | | 200 kg tot en met 20 ton, als de inrichting volledig is gelegen in industriegebied | | | 3
17.3.4. | 1° | b) | | 200 kg tot en met 2 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 3
17.3.4. | 2° | a) | | meer dan 20 ton tot en met 100 ton, als de inrichting volledig is gelegen in industriegebied | | | 2 | | | | A
17.3.4. | 2° | b) | | meer dan 2 ton tot en met 100 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 2 | | | | A
17.3.4. | 3° | meer dan 100 ton | | | | | 1 | | B | M2 | B
17.3.5. | giftige vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS06 ( ), met een gezamenlijke opslagcapaciteit van:
17.3.5. | 1° | a) | 10 kg tot en met 2 ton, als de inrichting volledig is gelegen in industriegebied | | | | 3
17.3.5. | | b) | 10 kg tot en met 200 kg, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | 3
17.3.5. | 2° | a) | meer dan 2 ton tot en met 5 ton, als de inrichting volledig is gelegen in industriegebied | | | | 2 | | | | A
17.3.5. | | b) | meer dan 200 kg tot en met 5 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | 2 | | | | A
| 3° | meer dan 5 ton | | | | | 1 | G | B | M2 | B
17.3.6. | schadelijke vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS07 ( ) met een gezamenlijke opslagcapaciteit van:
```

### flemish-water-catchment-delineation-decree-1985 p-06a4d3f37d70d8fe496ab93f (context by lk-318f3654-b53f-4e72-a4b7-08db1be633d3)

```text
[... (opgeh. B.V.R. 12 januari 1999, art. 80, I: 1 juni 1999) ]
```

### flemish-water-catchment-delineation-decree-1985 p-e47f66dc6ed1b579c3bc5169 (cited by lk-318f3654-b53f-4e72-a4b7-08db1be633d3)

```text
Een waterwingebied wordt begrensd door de lijn die op maximaal 20 m afstand ligt van de buitengrenzen van de kunstwerken en inrichtingen, bestemd voor het winnen en verzamelen van grondwater.
```

### flemish-water-catchment-delineation-decree-1985 p-49095dc5291bd9b2a616870d (cited by lk-318f3654-b53f-4e72-a4b7-08db1be633d3)

```text
De beschermingszones worden afgebakend als volgt:
1° de beschermingszones type I: door het geheel der punten, vanwaar het water de putten, opvangplaatsen, enz. van het waterwingebied kan bereiken na een tijd die kleiner is dan 24 uur en met als minimale buitengrens voor deze zone, de grens van het waterwingebied;
2° de beschermingszone type II, "bacteriologische zone": door het geheel der punten vanwaar het water de putten, opvangplaatsen, enz. van het waterwingebied kan bereiken na een tijd van minder dan zestig dagen, met als buitenste maximale grens een lijn, gelegen op 150 m voor artesische grondwaterwinningen en 300 m voor alle andere;
3° de beschermingszone type III, "chemische zone": door het geheel der punten van het voedingsgebied van de grondwaterwinning, met voor freatische waterlagen als een buitenste grens, een lijn gelegen op maximum 2 000 m van de grens van het waterwingebied.
```

### flemish-water-catchment-delineation-decree-1985 p-e36b14b9bb98104d413e0a91 (context by lk-318f3654-b53f-4e72-a4b7-08db1be633d3)

```text
Voor de bepaling van de tijd, die het grondwater nodig heeft om de winplaats te bereiken, wordt geen rekening gehouden met de tijd, die het water nodig heeft om in een oppervlaktelaag van 0,60 m dikte door de dringen in groengebieden, agrarische gebieden en bosgebieden en van 3 m in woon- en industriezones en ambachtelijke zones.
De begrenzing en afbakening van de beschermingszones mag natuurlijke of kunstmatige topografische richtpunten zoals wegen, waterlopen, afsluitingen, of administratieve grenzen zoals kadastrale secties omvatten, die dienstig kunnen zijn bij het zich oriënteren ter plaatse, zelfs wanneer hun ligging niet strikt beantwoordt aan de bepalingen van artikel 20.
```

### flemish-vlarem-ii-1995 p-f9fb10f1e3e08219f3e41c81 (context by lk-318f3654-b53f-4e72-a4b7-08db1be633d3)

```text
ART. 5.6.1.1.1. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-3635f90ffdd36990cb507b64 (cited by lk-318f3654-b53f-4e72-a4b7-08db1be633d3)

```text
§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-deeabd71f8da32adc8be24fc (context by lk-318f3654-b53f-4e72-a4b7-08db1be633d3)

```text
§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit.
Wanneer de vloeistoffen, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke vloeistoffen kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-cd7a472c724eaf25867d4089 (context by lk-323308df-b344-4dbf-b49a-d8e89417c98a)

```text
Fenolindex | 1
DOC (**) | 500
TDS (***) | 4000
(*) als de afvalstoffen niet aan deze waarden voor sulfaat voldoen, kunnen ze toch als in overeenstemming zijnde met de aanvaardingscriteria worden beschouwd als de uitloging een van de volgende waarden niet overschrijden 1 500 mg/l uitgedrukt als C0 bij L/S 0,1 l/kg en 6 000 mg/kg bij L/S = 10 l/kg. Er zal een kolomproef nodig zijn om de grenswaarde te bepalen bij L/S = 0,1 l/kg onder omstandigheden van initieel evenwicht, terwijl de waarde bij L/S = 10 l/kg kan worden bepaald door ofwel een schudproef ofwel een kolomproef onder omstandigheden die lokaal evenwicht benaderen.
(**) als de afvalstoffen hij hun eigen pH-waarde niet aan deze waarden voor DOC voldoen, kunnen ze eventueel worden getest bij L/S = 10 l/kg en een pH tussen 7,5 en 8,0. De afvalstoffen kunnen worden beschouwd als zijnde in overeenstemming met de aanvaardingscriteria voor DOC, als het resultaat van deze bepaling niet hoger is dan 500 mg/kg. (Er is een ontwerpmethode beschikbaar op basis van de voorlopige EN 14429.)
(***) de waarde voor totaal opgeloste vaste stoffen (« Totaal Opgeloste Vaste Stoffen » (TDS)) kan als alternatief voor de waarden voor sulfaat en chloride worden gebruikt.
2° Grenswaarden voor het totaalgehalte van organische parameters
Behalve aan de grenswaarden voor uitloging, vermeld in punt 1°, moeten inerte afvalstoffen aan de volgende aanvullende grenswaarden voldoen:
Parameter | Waarde mg/kg droge stof
TOC (totaal organische koolstof) | 30000 (*)
BTEX Benzeen Ethylbenzeen Styreen Tolueen Xyleen BTEX som | 0,5 5 1,5 6 6 Som < 6
PCB's (polychloorbifenylen, 7 congeneren) | 1
Minerale olie (C10 t/m C40) | 500
PAK's (polycyclische aromatische koolwaterstoffen): Benzo(a)antraceen Benzo(a)pyreen Benzo(ghi)peryleen Benzo(b)fluoranteen Benzo(k)fluoranteen Chryseen Fenantreen Fluoranteen Indeno(1,2,3cd)pyreen Naftaleen Acenafteen Acenaftyleen Antraceen Dibenzo(a,h)antraceen Fluoreen Pyreen | 30 7.2 10 4.4 10 20 30 30 15 6 6.2 1.2 10 3.2 20 46
(*) In geval van grond kan in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit een hogere grenswaarde worden toegestaan als voor DOC een waarde van 500 mg/kg niet overschreden wordt bij L/S 10 l/kg en de pH-waarde van de grond zelf dan wel een pH tussen 7,5 en 8 heeft.
```

### flemish-vlarem-ii-1995 p-ce326a3f14c1d5a266fc4916 (cited by lk-323308df-b344-4dbf-b49a-d8e89417c98a)

```text
ART. 5.2.4.1.8. (vanaf 2024-04-08)
Criteria voor stortplaatsen voor niet gevaarlijke afvalstoffen
```

### flemish-vlarem-ii-1995 p-c8a7cad1cb5727602dbde0f6 (cited by lk-323308df-b344-4dbf-b49a-d8e89417c98a)

```text
§ 1. Onverminderd de bepalingen van artikel 5.2.4.1.2, § 1, 5.2.4.1.9 en 5.2.4.1.10 kunnen op een stortplaats van categorie 2, bedoeld in subrubriek 2.3.6, b) van de indelingslijst, de volgende afvalstoffen van huishoudelijke of andere herkomst, worden gestort :
1° huishoudelijke afvalstoffen die langs de normale ophaalbeurten door de gemeente of in haar opdracht worden opgehaald, met uitzondering van de afvalstoffen die gezien de recuperatieverplichtingen selectief werden ingezameld of opgehaald;
2° met huishoudelijke afvalstoffen gelijkgestelde afvalstoffen;
3° bedrijfsafvalstoffen die omwille van aard of samenstelling vergelijkbaar zijn met huishoudelijke afvalstoffen;
4° volgende afvalstoffen :
a) steekvaste afvalstoffen afkomstig van vetvangers van huishoudelijke aard;
b) steekvaste afvalstoffen afkomstig van het normaal onderhoud van openbare rioleringsnetten;
c) zand en roostergoed van rioolwaterzuiveringsinstallaties;
d) zuiveringsslib van het behandelen of bereiden van drinkwater;
e) zuiveringsslib van het biologisch behandelen van afvalwater en rioolwater;
f) bodemas van de verbranding van huishoudelijke afvalstoffen met uitzondering van de vliegas en andere afvalstoffen afkomstig van de afgasbehandelingsinstallatie;
5° andere biologisch afbreekbare afvalstoffen van de levensmiddelensector; plantsoenafval, tuinafval, boom- en wortelstronken;
6° puin, afbraakmaterialen met uitzondering van asbesthoudende afvalstoffen;
7° niet-risicohoudend medisch afval, afkomstig van de geneeskundige praktijk;
8° niet gevaarlijke afvalstoffen van ieder andere oorsprong die voldoen aan de aanvaardingscriteria voor de aanvaarding van afvalstoffen op stortplaatsen voor niet gevaarlijk afval;
9° stabiele, niet-reactieve gevaarlijke afvalstoffen (bijV. - verharde of verglaasde afvalstoffen) met een uitlooggedrag dat gelijkwaardig is aan dat van de niet gevaarlijke afvalstoffen en die voldoen aan de vastgestelde criteria voor de aanvaarding van afvalstoffen op stortplaatsen voor niet gevaarlijk afval; deze gevaarlijke afvalstoffen worden niet gestort in cellen die zijn bestemd voor biologisch afbreekbare niet gevaarlijke afvalstoffen.
```

### flemish-vlarem-ii-1995 p-5d664b78767ab5c1c0962a9c (context by lk-323308df-b344-4dbf-b49a-d8e89417c98a)

```text
§ 2. Als beperking op § 1 mogen op een stortplaats van categorie 2 slechts die afvalstoffen worden aanvaard die uitdrukkelijk in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn toegelaten.
```

### flemish-vlarem-ii-1995 p-0d831405a68e10b3f11cc7df (context by lk-3252d8e5-419a-4ed0-8676-cb28c267fde8)

```text
§ 4. De afwatering van de gebouwen, de installatie en het terrein wordt zó uitgevoerd dat de verontreiniging van het hemelwater zoveel mogelijk wordt voorkomen en dat het niet verontreinigd hemelwater kan afvloeien of worden weggepompt. Niet verontreinigd hemelwater mag in geen geval worden gemengd met ander nog te behandelen afvalwater. Daar waar mogelijk wordt het hemelwater gebruikt voor de waterbevoorrading van de inrichting. Het opgevangen hemelwater wordt daartoe gestockeerd. Overtollig hemelwater wordt geloosd in oppervlaktewater. De lozing in riool kan slechts worden aanvaard indien geen lozing in oppervlaktewater mogelijk is en op voorwaarde dat het in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit is toegelaten.
```

### flemish-vlarem-ii-1995 p-932f3fe31ae03908c22a466d (cited by lk-3252d8e5-419a-4ed0-8676-cb28c267fde8)

```text
§ 5. Verontreinigd hemelwater moet worden opgevangen en behandeld zoals het overige afvalwater van de inrichting.
Behalve in geval van andersluidende bepalingen als vermeld in dit hoofdstuk, voorzien inrichtingen voor de opslag van afvalstoffen, vermeld in rubriek 2.1.1, 2.1.2, 2.2.1 en 2.2.2 van de indelingslijst, met uitzondering van inrichtingen voor de opslag van inerte afvalstoffen en niet-teerhoudend asfalt, de niet-overdekte buitenopslag van afvalstoffen minimaal van een slibvang en een KWS-afscheider voor de behandeling van het verontreinigd hemelwater, afkomstig van deze opslagplaats tenzij het afvalwater al gezuiverd wordt via een eigen waterzuiveringsinstallatie. De koolwaterstofafscheider werkt en wordt onderhouden conform afdeling 4.2.3bis.
Voor de lozing van verontreinigd hemelwater dat afkomstig is van de inrichtingen, vermeld in het tweede lid, waarvan de niet-overdekte buitenopslag van de afvalstoffen, met uitzondering van de opslag van de inerte afvalstoffen en niet-teerhoudend asfalt, een opslagcapaciteit van meer dan 4000 ton betreft, zijn, behalve als dat anders is bepaald in de vergunning, de sectorale normen, vermeld in bijlage 5.3.2, 48°, van toepassing. De opslagcapaciteit van de inrichting wordt bepaald overeenkomstig de vergunning en bij ontstentenis overeenkomstig het goedgekeurde werkplan.
Voor de lozing van verontreinigd hemelwater dat afkomstig is van de inrichtingen, vermeld in het tweede lid, waarvan de niet-overdekte buitenopslag van de afvalstoffen, met uitzondering van de opslag van de inerte afvalstoffen en niet-teerhoudend asfalt, een opslagcapaciteit van 4000 ton of minder betreft, moet er voldaan worden aan de nodige preventieve maatregelen.
Voor ingedeelde inrichtingen of activiteiten die voor 26 september 2022 vergund zijn, gelden de verplichtingen, vermeld in het tweede lid, vanaf 26 september 2023.
```

### flemish-vlarem-ii-1995 p-f29cdfa6390b49635705acd0 (cited by lk-3252d8e5-419a-4ed0-8676-cb28c267fde8)

```text
§6. Tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of tenzij het afvalwater gezuiverd wordt via een eigen waterzuiveringsinstallatie worden de afvalstoffen in de lijst, vermeld in bijlage 5.2.1.7, die bij dit besluit is gevoegd, overdekt opgeslagen. De minister kan bijlage 5.2.1.7 aanvullen of wijzigen.
Voor inrichtingen die voor 1 oktober 2019 vergund zijn, gelden de verplichtingen, vermeld in het eerste lid, vanaf 1 oktober 2022.
```

### flemish-vlarem-ii-1995 p-6148294db56429603348ce44 (context by lk-3252d8e5-419a-4ed0-8676-cb28c267fde8)

```text
ART. 5.2.2.1.1. (vanaf 2022-11-26)
```

### flemish-vlarem-ii-1995 p-fd76128f3e8b032d22383fab (context by lk-3252d8e5-419a-4ed0-8676-cb28c267fde8)

```text
§ 1. Vaste inrichtingen voor het laden van batterijen zijn minstens 2,5 meter verwijderd van bouwmaterialen die niet voldoen aan de brandklasse A1 of van brandbare goederen, of zijn ondergebracht in een afzonderlijk lokaal, zoals vereist voor vast opgestelde batterijen conform artikel 6.13.2.3.
```

### flemish-vlarem-ii-1995 p-fe38a89c61bd96dcf5a9d92d (cited by lk-3252d8e5-419a-4ed0-8676-cb28c267fde8)

```text
§ 2. Tussen de bovengrondse opslag van gevaarlijke producten die worden gekenmerkt door het gevarenpictogram GHS02 conform de CLP-verordening, en brandbare vloeistoffen enerzijds, en de plaats om het voertuig te stationeren tijdens het laden door een inrichting met een geïnstalleerd vermogen van meer dan 10 kW anderzijds, wordt een scheidingsafstand van vijf meter gerespecteerd.
Tussen een bovengrondse opslagplaats van een gas van groep 1 in verplaatsbare recipiënten met opslagcapaciteit van meer dan 5000 liter of in een vast ongekoeld gasreservoir met een opslagcapaciteit van meer dan 10.000 liter enerzijds en de plaats om het voertuig te stationeren tijdens het laden door een inrichting met een geïnstalleerd vermogen van meer dan 10 kW anderzijds, wordt een scheidingsafstand van 7,5 meter gerespecteerd.
BIJLAGE 5.3.2. 48° (vanaf 2022-11-26)
48. Verontreinigd hemelwater van inrichtingen voor de opslag van afvalstoffen (de inrichtingen, vermeld in rubriek 2.1.1, 2.1.2, 2.2.1 en 2.2.2 van de indelingslijst), waarvan de niet-overdekte buitenopslag van de afvalstoffen, met uitzondering van de opslag van de inerte afvalstoffen en niet-teerhoudend asfalt, een opslagcapaciteit van meer dan 4000 ton betreft, overeenkomstig de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of bij ontstentenis overeenkomstig het goedgekeurde werkplan:
a) lozing in oppervlaktewater:
parameters, in mg/l tenzij anders vermeld | zijn direct van toepassing (*)
ondergrens pH pH-eenheid | 6,5
bovengrens pH pH-eenheid | 9,0
temperatuur in ° C | 30,0
zwevende stoffen | 60,0 met een gemiddelde van 40,0 (**)
bezinkbare stoffen ml/l | 0,50
perchloorethyleen extraheerbare apolaire stoffen | 5,0
som van anionische, niet-ionogene en kationische oppervlakteactieve stoffen | 3,0
olie en vet | n.v.w.b.
totaal stikstof | 15
totaal fosfor | 2
BZV mg O2/l | 25,0
CZV mg O2/l | 125,0
totaal koper | 0,15 met een gemiddelde van 0,075 (**)
totaal nikkel | 0,09 met een gemiddelde van 0,060 (**)
```

### flemish-vlarem-ii-1995 p-6cfe6869f60d72bfb88586fa (context by lk-3252d8e5-419a-4ed0-8676-cb28c267fde8)

```text
totaal lood | 0,1 met een gemiddelde van 0,075 (**)
totaal zink | 1,4 met een gemiddelde van 0,8 (**)
barium | 0,210 met een gemiddelde van 0,105 (**)
boor | 3,5 met een gemiddelde van 2,1 (**)
fenantreen | 0,002 met een gemiddelde van 0,0008 (**)
fluoranteen | 0,002 met een gemiddelde van 0,0008 (**)
benzo(a)antraceen | 0,0006 met een gemiddelde van 0,0003 (**)
som benzo(b+k)fluoranteen | 0,0024 met een gemiddelde van 0,0004 (**)
benzo(a)pyreen | 0,0005 met een gemiddelde van 0,00025 (**)
som benzo(ghi)peryleen + ideno (1,2,3-c,d)pyreen | 0,0024 met een gemiddelde van 0,0003 (**)
acenafteen | 0,0006 met een gemiddelde van 0,0003 (**)
antraceen | 0,0005 met een gemiddelde van 0,0002 (**)
pyreen | 0,002 met een gemiddelde van 0,0006 (**)
(*) Op de datum van de inwerkingtreding van deze voorwaarden hebben de voorwaarden voorrang op de bijzondere voorwaarden die dezelfde problematiek regelen. In afwijking daarvan blijven de strengere bijzondere milieuvoorwaarden uit de op die datum lopende vergunning verder gelden. Dat is conform artikel 5.4.7 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
(**) Het gemiddelde betreft het voortschrijdende rekenkundige jaargemiddelde per lozingspunt van minimaal een maandelijkse debietsproportionele 24 uurmonstername en analyse, uitgevoerd conform subafdeling 4.2.5.3 (twaalf keer per jaar volgens programma: 1° lozingsdag van de maand).
b) lozing in riolering
parameters, in mg/l tenzij anders vermeld | zijn direct van toepassing (*)
ondergrens pH pH-eenheid | 6,0
bovengrens pH pH-eenheid | 9,5
temperatuur in ° C | 45,0
```

