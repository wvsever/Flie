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
  "seconds": 29.3,
  "detail": "run by the remote factory executor at 27db7f5e97e0e4426c665560bf2b433a3f11fdfe"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.8,
  "detail": "run by the remote factory executor at 27db7f5e97e0e4426c665560bf2b433a3f11fdfe"
 }
]
```

## lk-462fb810-ea2a-40c1-a74d-5e3cb43fb1fc

- inputSha256: `2869dd9a9642859ea6d0f7b7a216ef9657c4839266387ae4afec9275adc5fef4`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-835d5dcf3f6b81de83375790 (context), eu-clp-regulation-1272-2008/p-b8b1bb00491a0616b6bffb9a (cited), eu-clp-regulation-1272-2008/p-85b696d1cc51827529540d74 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-462fb810-ea2a-40c1-a74d-5e3cb43fb1fc","kind":"definition","title":"CLP Annex VI: high-temperature coal tar pitch entry","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-b8b1bb00491a0616b6bffb9a","quote":"648-055-00-5 | pek, koolteer, hoge temperatuur; [het residu dat wordt verkregen bij de destillatie van hogetemperatuurkoolteer. Het is een zwarte vaste stof met een verwekingstraject van ongeveer 30 °C tot 180 °C (86 °F tot 356 °F). Bestaat voornamelijk uit een complex mengsel van aromatische koolwaterstoffen met drie- of meervoudig gecondenseerde ringen.] | 266-028-2 | 65996-93-2 | Carc. 1A Muta. 1B Repr. 1B | H350 H340 H360FD | GHS08 Dgr | H350 H340 H360FD"}],"actor":{"text":"Classifier","evidenceIds":["e1"]},"action":{"text":"Identify the specific entry 648-055-00-5 (CAS 65996-93-2) and its listed Carc. 1A, Muta. 1B and Repr. 1B classifications.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-beea1d156676c6d7d0ad6fcd1800856e. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex VI entries and Annex VIII wording are not Article 62 despite inherited index labels. No automatic classification of mixtures, workplace exposure threshold, or executable rule. Construction use of a purchased product does not itself establish importer or downstream-user placing-on-market status. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-50fe1c42-33bc-4dcf-9567-1c3fbfd02438

- inputSha256: `c1e2cf4ed0477a0a7be2fae8a51d0c13f4d7a100528036f9871dec3bdecce000`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-055cdb1a735521cd9f4ec5c9 (context), eu-clp-regulation-1272-2008/p-0043acb9c7df6ba2f5bf894b (cited), eu-clp-regulation-1272-2008/p-150b8ce94630305d6bb3b9ed (context)

```json
{"schemaVersion":"1.1.0","id":"lk-50fe1c42-33bc-4dcf-9567-1c3fbfd02438","kind":"definition","title":"CLP Annex VI: asbestos entry","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-0043acb9c7df6ba2f5bf894b","quote":"650-013-00-6 | asbest | — — — — — — — | 12001-28-4 132207-32-0 12172-73-5 77536-66-4 77536-68-6 77536-67-5 12001-29-5 | Carc. 1A STOT RE 1 | H350 H372 ** | GHS08 Dgr | H350 H372 **"}],"actor":{"text":"Classifier","evidenceIds":["e1"]},"action":{"text":"Identify asbestos entry 650-013-00-6, listed Carc. 1A and STOT RE 1. Verify the listed CAS numbers, footnotes and applicable separate asbestos laws.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-beea1d156676c6d7d0ad6fcd1800856e. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex VI entries and Annex VIII wording are not Article 62 despite inherited index labels. No automatic classification of mixtures, workplace exposure threshold, or executable rule. Construction use of a purchased product does not itself establish importer or downstream-user placing-on-market status. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-6f5f8594-9a7a-4e16-a4cf-000000000031

- inputSha256: `c50fb6689554eed7b79c1730f57caf05b813f2ec003bed3cd44cae9213387afc`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-0eff35322a56eebebc2acec2 (context), eu-clp-regulation-1272-2008/p-bb6d3080d612132ba7f2b1a7 (cited), eu-clp-regulation-1272-2008/p-c8d5f6404208e8f6aadf0129 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6f5f8594-9a7a-4e16-a4cf-000000000031","kind":"definition","title":"CLP Annex VI: m-Xylylene diisocyanate (615-047-00-8)","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-bb6d3080d612132ba7f2b1a7","quote":"615-047-00-8 | 1,3-bis(isocyanatomethyl)benzeen; [m-XDI] | 222-852-4 | 3634-83-1 | Resp. Sens. 1 Skin Sens. 1A | H334 H317 | GHS08 Dgr | H334 H317 | | Skin Sens. 1A; H317: C ≥ 0,001 %"}],"actor":{"text":"Substance classifier","evidenceIds":["e1"]},"action":{"text":"Identify the exact Annex VI entry 615-047-00-8 for m-Xylylene diisocyanate and consider its archived classification column: Resp. Sens. 1 Skin Sens. 1A. Match the entry description, identifiers and applicable notes before relying on the classification.","evidenceIds":["e1"]},"conditions":[{"text":"Only for the substance or group as defined by this particular entry; check any identity qualifiers, exclusions and notes in the quoted row.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-928b7e43351301354e4d1b815e109d95. Verify authentic publication, amendments, referenced annexes, table geometry and applicable notes.","Annex VI entries are not Article 62 despite inherited index labels. No automatic mixture classification, workplace exposure limit, permission to use a substance, or executable rule. Verify precise substance identity, product-specific safety data sheets, separate restrictions and role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-71af59eb-02c2-447a-b7e7-572196710619

- inputSha256: `6b16dc346edaf61764a480b2dd52f8fba84bd55e500d20fd5f21e6b9ae6bc20f`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-20a09a9fee64c7c5c3456f6c (context), eu-clp-regulation-1272-2008/p-d520f30170dc33374bf3e302 (cited), eu-clp-regulation-1272-2008/p-1350f41e21f60fd637b41dbd (context)

```json
{"schemaVersion":"1.1.0","id":"lk-71af59eb-02c2-447a-b7e7-572196710619","kind":"obligation","title":"CLP Annex VI: minimum classification asterisk","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d520f30170dc33374bf3e302","quote":"Voor bepaalde gevarenklassen, o.a. acute toxiciteit en STOT (herhaalde blootstelling), komt de indeling overeenkomstig de criteria van Richtlijn 67/548/EEG niet rechtstreeks overeen met de indeling in een gevarenklasse en -categorie overeenkomstig deze verordening. In dat geval wordt de indeling in deze bijlage als minimumindeling beschouwd. Die indeling geldt als geen van de onderstaande voorwaarden van toepassing is:"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d520f30170dc33374bf3e302","quote":"— de fabrikant of importeur heeft toegang tot gegevens of andere informatie als omschreven in bijlage I, deel 1, die leidt tot indeling in een ernstigere categorie dan de minimumindeling. In dat geval geldt de indeling in de ernstigste categorie;"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d520f30170dc33374bf3e302","quote":"— de minimumindeling kan worden verfijnd met behulp van de omzettingstabel in bijlage VII als de fabrikant of importeur de fysische toestand van de stof die in de test betreffende acute toxiciteit bij inademing is gebruikt, kent. De indeling die resulteert uit bijlage VII komt dan in de plaats van de in deze bijlage vermelde minimumindeling, als die anders is."},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d520f30170dc33374bf3e302","quote":"Wanneer een minimumindeling voor een categorie geldt, is dat in de kolom „Indeling” in tabel 3 met * aangegeven."}],"actor":{"text":"Manufacturer or importer","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Treat the starred category as a minimum, applying a more severe category if supported by available data or the applicable Annex VII refinement for inhalation acute toxicity.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-22841224c3fe06574c0d00e9255691e9. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex VI wording is not Article 62 despite inherited index labels. No automatic classification of mixtures, workplace exposure threshold, or executable rule. Verify precise substance identity, applicable entry notes, product-specific safety data sheets and role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-b7cd9ab9-a012-4bfc-a624-98285cb4ed79

- inputSha256: `6d76dc331640c0832179c6f1e9ee8a08876e46fc11e58bdb4f61c22597f0fe4c`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-fe96d6f8ff8916afbb7bc01f (context), eu-clp-regulation-1272-2008/p-9293e0dff69ca68bbf12b1a6 (cited), eu-clp-regulation-1272-2008/p-f7cb615b726d8647631b3f87 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b7cd9ab9-a012-4bfc-a624-98285cb4ed79","kind":"definition","title":"CLP Annex VI: index number structure","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-9293e0dff69ca68bbf12b1a6","quote":"De vermeldingen in deel 3 zijn gerangschikt aan de hand van het atoomnummer van het element dat het meest kenmerkend is voor de eigenschappen van deze stoffen. Organische stoffen zijn vanwege hun verscheidenheid in klassen onderverdeeld. Het catalogusnummer van elke stof bestaat uit een reeks cijfers in het formaat ABC-RST-VW-Y. ABC komt overeen met het atoomnummer van het meest kenmerkende element of de meest kenmerkende organische groep in het molecuul. RST is het volgnummer van de stof binnen de reeks stoffen met dezelfde code ABC. VW is een code voor de vorm waarin de stof wordt geproduceerd of op de markt gebracht. Y is het controlecijfer dat volgens de methode voor de tiencijferige ISBN-methode wordt berekend. Het staat vermeld in de kolom „indexnummer”."}],"actor":{"text":"Substance identity assessor","evidenceIds":["e1"]},"action":{"text":"Interpret the index number as an ABC-RST-VW-Y identifier including characteristic element or organic group, serial number, form code and check digit.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-c5a7249c2798dea292e377bc81780f5d. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex IV and VI wording is not Article 62 despite inherited index labels. Label selection is not a standalone workplace instruction, site-specific risk assessment or automatic chemical classification. Check product-specific safety data sheets, Belgian requirements and supplier role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-cd5ab61d-78a1-4b1f-8907-c5f266803c11

- inputSha256: `57677c00f55be369addd8c96cac046d1442f1d517af281465f9d5ae5f8608f2e`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-055cdb1a735521cd9f4ec5c9 (context), eu-clp-regulation-1272-2008/p-0043acb9c7df6ba2f5bf894b (cited), eu-clp-regulation-1272-2008/p-150b8ce94630305d6bb3b9ed (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cd5ab61d-78a1-4b1f-8907-c5f266803c11","kind":"definition","title":"CLP Annex VI: mineral wool versus refractory ceramic fibres","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-0043acb9c7df6ba2f5bf894b","quote":"650-016-00-2 | minerale wol, tenzij elders in deze bijlage vermeld; [kunstmatige (silicaat)glasvezels met een willekeurige oriëntatie en een gehalte aan alkali- en aardalkalioxiden (Na2O + K2O + CaO + MgO + BaO) van meer dan 18 gewichtsprocent] | — | — | Carc. 2 | H351 | GHS08 Wng | H351 | | | AQR"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-0043acb9c7df6ba2f5bf894b","quote":"650-017-00-8 | vuurvaste keramische vezels, vezels voor speciale toepassingen, tenzij elders in deze bijlage vermeld; [kunstmatige (silicaat)glasvezels met een willekeurige oriëntatie en een gehalte aan alkali- en aardalkalioxiden (Na2O + K2O + CaO + MgO + BaO) van ten hoogste 18 gewichtsprocent] | — | — | Carc. 1B | H350i | GHS08 Dgr | H350i | | | AR"}],"actor":{"text":"Classifier","evidenceIds":["e1","e2"]},"action":{"text":"Distinguish entries 650-016-00-2 and 650-017-00-8 by their defined composition and respective classifications; verify notes A, Q and R as applicable.","evidenceIds":["e1","e2"]},"conditions":[{"text":"These entries concern specified man-made silicate fibres, unless listed elsewhere; do not infer product-specific classification solely from a generic trade name.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"Mineral wool entry: oxide sum greater than 18% by weight; refractory ceramic fibre entry: at most 18%.","evidenceIds":["e1","e2"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-beea1d156676c6d7d0ad6fcd1800856e. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex VI entries and Annex VIII wording are not Article 62 despite inherited index labels. No automatic classification of mixtures, workplace exposure threshold, or executable rule. Construction use of a purchased product does not itself establish importer or downstream-user placing-on-market status. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-d32a58ba-be39-4eb6-84d0-41dafc1c2487

- inputSha256: `bbd0cec0d465395a8cdf96f6a3fa1a00376edac6ebc947e4cf46d79cdc1ae819`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-56a9c60914e1af4826c31190 (context), eu-clp-regulation-1272-2008/p-d7d0c19e82d84893d7ec086d (cited), eu-clp-regulation-1272-2008/p-77162c2f852fa4276dc7b85b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d32a58ba-be39-4eb6-84d0-41dafc1c2487","kind":"definition","title":"CLP Annex VI: mercury entry","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d7d0c19e82d84893d7ec086d","quote":"080-001-00-0 | kwik | 231-106-7 | 7439-97-6 | Repr. 1B Acute Tox. 2 * STOT RE 1 Aquatic Acute 1 Aquatic Chronic 1 | H360D*** H330 H372** H400 H410 | GHS06 GHS08 GHS09 Dgr | H360D*** H330 H372** H410"}],"actor":{"text":"Classifier","evidenceIds":["e1"]},"action":{"text":"Identify mercury entry 080-001-00-0 (CAS 7439-97-6), including listed Repr. 1B and STOT RE 1 classifications; separately check workplace, waste and mercury restrictions.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-22841224c3fe06574c0d00e9255691e9. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex VI wording is not Article 62 despite inherited index labels. No automatic classification of mixtures, workplace exposure threshold, or executable rule. Verify precise substance identity, applicable entry notes, product-specific safety data sheets and role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-ddf6f2cf-a305-4b72-a0b6-9aa4cb8716fa

- inputSha256: `d3de19866711c9f3b5af651d13fe16da5ab920910e8e0b61782e931b1ac28f90`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-0ad60925a15c7cbbb290abae (context), eu-clp-regulation-1272-2008/p-56a9c60914e1af4826c31190 (cited), eu-clp-regulation-1272-2008/p-d7d0c19e82d84893d7ec086d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ddf6f2cf-a305-4b72-a0b6-9aa4cb8716fa","kind":"definition","title":"CLP Annex VI: barium salts group entry","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-56a9c60914e1af4826c31190","quote":"056-002-00-7 | bariumzouten met uitzondering van bariumsulfaat, van zouten van 1-azo-2-hydroxynaftalenyl-arylsulfonzuur en van elders in deze bijlage vermelde zouten | — | — | Acute Tox. 4 * Acute Tox. 4 * | H332 H302 | GHS07 Wng | H332 H302 | | * | A1"}],"actor":{"text":"Classifier","evidenceIds":["e1"]},"action":{"text":"Identify barium salts group entry 056-002-00-7 and its exclusions, including barium sulphate and salts listed elsewhere.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-22841224c3fe06574c0d00e9255691e9. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex VI wording is not Article 62 despite inherited index labels. No automatic classification of mixtures, workplace exposure threshold, or executable rule. Verify precise substance identity, applicable entry notes, product-specific safety data sheets and role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-e2c34b72-116c-4111-8a09-9c741ba5d8d1

- inputSha256: `9c890870f8f727b6f48cd985a7893c73c296b52b02f3580014a0823740ded2bc`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-d0494d9ac4fd4a532938c27c (context), eu-clp-regulation-1272-2008/p-4600ade59813e454d9e494d6 (cited), eu-clp-regulation-1272-2008/p-28fe0b25061c460bb1f0c89f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e2c34b72-116c-4111-8a09-9c741ba5d8d1","kind":"definition","title":"CLP Annex VI: molybdenum trioxide entry","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-4600ade59813e454d9e494d6","quote":"042-001-00-9 | molybdeentrioxide | 215-204-7 | 1313-27-5 | Carc. 2 Eye Irrit. 2 STOT SE 3 | H351 H319 H335 | GHS08 GHS07 Wng | H351 H319 H335"}],"actor":{"text":"Classifier","evidenceIds":["e1"]},"action":{"text":"Identify molybdenum trioxide entry 042-001-00-9 (CAS 1313-27-5), including listed Carc. 2, Eye Irrit. 2 and STOT SE 3 classifications.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-22841224c3fe06574c0d00e9255691e9. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex VI wording is not Article 62 despite inherited index labels. No automatic classification of mixtures, workplace exposure threshold, or executable rule. Verify precise substance identity, applicable entry notes, product-specific safety data sheets and role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-ec956ca8-f50a-4a30-a06e-df0c7088258e

- inputSha256: `f49a6d153b7c2d56254be3d6046d2823d1e9be2b7761492d7ae17e046ac3ea4a`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-b95c6d8b01ccfc43f7cfd13e (context), eu-clp-regulation-1272-2008/p-b73a9d8954a2854fa1779546 (cited), eu-clp-regulation-1272-2008/p-5ed8a0a317a0ffa490bdd851 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ec956ca8-f50a-4a30-a06e-df0c7088258e","kind":"definition","title":"CLP Annex VI: chromium VI group entry","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-b73a9d8954a2854fa1779546","quote":"024-017-00-8 | chroom(VI)verbindingen met uitzondering van bariumchromaat en van elders in deze bijlage vermelde verbindingen | — | — | Carc. 1B Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H350i H317 H400 H410 | GHS08 GHS07 GHS09 Dgr | H350i H317 H410 | | | A"}],"actor":{"text":"Classifier","evidenceIds":["e1"]},"action":{"text":"Identify the chromium(VI) compounds group entry 024-017-00-8, excluding barium chromate and compounds listed elsewhere; check its listed carcinogenicity, sensitisation and aquatic hazard classes.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-22841224c3fe06574c0d00e9255691e9. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex VI wording is not Article 62 despite inherited index labels. No automatic classification of mixtures, workplace exposure threshold, or executable rule. Verify precise substance identity, applicable entry notes, product-specific safety data sheets and role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-clp-regulation-1272-2008 p-835d5dcf3f6b81de83375790 (context by lk-462fb810-ea2a-40c1-a74d-5e3cb43fb1fc; excerpt; retrieve the complete passage with source.passages)

```text
648-029-00-3 | pyridine, alkylderivaten; ruwe teerbasen; [de complexe verzameling polygealkyleerde pyridinen, verkregen uit de destillatie van koolteer of als hoogkokend destillaat (boven ongeveer 150 oC (302 oF)) uit de reactie van ammoniak met aceetaldehyde, formaldehyde of paraformaldehyde.] | 269-929-9 | 68391-11-7 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | J
648-030-00-9 | teerbasen, kool, picolinefractie; gedestilleerde teerbasen; [pyridinebasen met een kooktraject van ongeveer 125 oC tot 160 oC (257 oF tot 320 oF) die worden verkregen door destillatie van geneutraliseerd zuurextract van de basebevattende teerfractie die wordt verkregen door de destillatie van bitumineuze koolteer. Bestaat voornamelijk uit lutidinen en picolinen.] | 295-548-2 | 92062-33-4 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | J
648-031-00-4 | teerbasen, kool, lutidinefractie; gedestilleerde teerbasen | 293-766-2 | 91082-52-9 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | J
648-032-00-X | extractieoliën (kool), teerbase, collidinefractie; gedestilleerde teerbasen; [het extract dat wordt gevormd door de zure extractie van basen uit aromatische oliën die afkomstig zijn uit ruwe koolteer, neutralisatie alsmede destillatie van de basen. Bestaat voornamelijk uit collidinen, aniline, toluïdinen, lutidinen en xylidinen.] | 273-077-3 | 68937-63-3 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | J
648-033-00-5 | teerbasen, kool, collidinefractie; gedestilleerde teerbasen; [de destillatiefractie met een kooktraject van ongeveer 181 oC tot 186 oC (356 oF tot 367 oF) die afkomstig is uit de ruwe basen die worden verkregen uit de geneutraliseerde zuurgeëxtraheerde basebevattende teerfracties die worden gevormd door de destillatie van bitumineuze koolteer. Bevat voornamelijk aniline en collidinen.] | 295-543-5 | 92062-28-7 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | J
648-034-00-0 | teerbasen, kool, anilinefractie; gedestilleerde teerbasen; [de destillatiefractie met een kooktraject van ongeveer 180 oC tot 200 oC (356 oF tot 392 oF) die afkomstig is uit de ruwe basen die worden verkregen door de verwijdering van fenolen en basen uit de gefenoliseerde olie die afkomstig is uit de destillatie van koolteer. Bevat voornamelijk aniline, collidinen, lutidinen en toluïdinen.] | 295-541-4 | 92062-27-6 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | J
648-035-00-6 | teerbasen, kool, toluïdinefractie; gedestilleerde teerbasen | 293-767-8 | 91082-53-0 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | J
648-036-00-1 | destillaten (aardolie), pyrolyseolie uit de alkeen-alkynproductie, gemengd met hogetemperatuurkoolteer, indeenfractie; geherdestilleerde fracties; [een complexe verzameling koolwaterstoffen die wordt verkregen als een herdestillaat uit de fractionele destillatie van bitumineuze hogetemperatuurkoolteer en residuoliën die zijn verkregen bij de pyrolytische productie van alkenen en alkynen uit aardolieproducten of aardgas. Bestaat voornamelijk uit indeen en heeft een kooktraject van ongeveer 160 oC tot 190 oC (320 oF tot 374 oF).] | 295-292-1 | 91995-31-2 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | J
648-037-00-7 | destillaten (kool), residuele pyrolyseoliën uit koolteer, naftaleenoliën; geherdestilleerde fracties; [het herdestillaat dat wordt verkregen uit de fractionele destillatie van bitumineuze hogetemperatuurkoolteer en residuele pyrolyseoliën, met een kooktraject van ongeveer 190 oC tot 270 oC (374 oF tot 518 oF). Bestaat voornamelijk uit gesubstitueerde bicyclische aromaten.] | 295-295-8 | 91995-35-6 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | J
648-038-00-2 | extractieoliën (kool), residuele pyrolyseoliën uit koolteer, naftaleenolie, herdestillaat; geherdestilleerde fracties; [het herdestillaat dat afkomstig is uit de fractionele destillatie van, van basen en fenolen ontdane, methylnaftaleenolie die wordt verkregen uit bitumineuze hogetemperatuurkoolteer en residuele pyrolyseoliën, met een kooktraject van ongeveer 220 oC tot 230 oC (428 oF tot 446 oF). Bestaat voornamelijk uit ongesubstitueerde en gesubstitueerde bicyclische aromatische koolwaterstoffen.] | 295-329-1 | 91995-66-3 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | J
648-039-00-8 | extractie-oliën (kool), koolteer en pyrolyse-residuoliën, naftaleenoliën; geherdestilleerde fracties; [een neutrale olie, die wordt verkregen door het van basen en fenolen ontdoen van de olie afkomstig uit de destillatie van hogetemperatuurteer en residuele pyrolyseoliën, met een kooktraject van 225 oC tot 255 oC (437 oF tot 491 oF). Bestaat voornamelijk uit gesubstitueerde bicyclische aromatische koolwaterstoffen.] | 310-170-0 | 122070-79-5 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | J
648-040-00-3 | extractieoliën (kool), koolteer en pyrolyse-residuoliën, naftaleenolie, destillatieresiduen geherdestilleerde fracties; [residu van de destillatie van, van fenolen en basen ontdane, methylnaftaleenolie (afkomstig uit bitumineuze koolteer en residuele pyrolyseoliën) met een kooktraject van 240 oC tot 260 oC (464 oF tot 500 oF). Bestaat voornamelijk uit gesubstitueerde bicyclische aromatische en heterocyclische koolwaterstoffen.] | 310-171-6 | 122070-80-8 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | J
648-041-00-9 | absorptieoliën, bicycloaromatische en heterocyclische koolwaterstoffractie; wasolie, herdestillaat; [een complexe verzameling koolwaterstoffen die wordt verkregen als een herdestillaat uit de destillatie van wasolie. Bestaat voornamelijk uit aromatische en heterocyclische koolwaterstoffen met twee ringen en heeft een kooktraject van ongeveer 260 oC tot 290 oC (500 oF tot 554 oF).] | 309-851-5 | 101316-45-4 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | M
648-042-00-4 | destillaten (koolteer), bovenste, rijk aan fluoreen; wasolie, herdestillaat; [een complexe verzameling koolwaterstof
[... 2614 more characters]
```

### eu-clp-regulation-1272-2008 p-b8b1bb00491a0616b6bffb9a (cited by lk-462fb810-ea2a-40c1-a74d-5e3cb43fb1fc; excerpt; retrieve the complete passage with source.passages)

```text
[... 825 characters before]
 | | | M
648-051-00-3 | destillaten (koolteer), pek, pyreenfractie; zware antraceenolie, herdestillaat; [het herdestillaat dat wordt verkregen uit de gefractioneerde destillatie van pekdestillaat en een kooktraject heeft van ongeveer 380 oC tot 410 oC (716 oF tot 770 oF). Bestaat voornamelijk uit tri- en polynucleaire aromatische koolwaterstoffen en heterocyclische verbindingen.] | 295-313-4 | 91995-52-7 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | M
648-052-00-9 | paraffinewassen (kool), bruinkool-hogetemperatuurteer, behandeld met kool; steenkoolteerextract; [een complexe verzameling koolwaterstoffen die wordt verkregen door de behandeling van lignietcarbonisatieteer met geactiveerde kool om sporenbestanddelen en onzuiverheden te verwijderen. Bestaat voornamelijk uit verzadigde vertakte en niet-vertakte koolwaterstoffen, overwegend groter dan C12.] | 308-296-6 | 97926-76-6 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | M
648-053-00-4 | paraffinewassen (kool), bruinkool-hogetemperatuurteer, behandeld met klei; steenkoolteerextract; [een complexe verzameling koolwaterstoffen die wordt verkregen door de behandeling van lignietcarbonisatieteer met bentoniet om sporenbestanddelen en onzuiverheden te verwijderen. Bestaat voornamelijk uit verzadigde vertakte en niet-vertakte koolwaterstoffen, overwegend groter dan C12.] | 308-297-1 | 97926-77-7 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | M
648-054-00-X | pek; pek | 263-072-4 | 61789-60-4 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | M
▼M22
648-055-00-5 | pek, koolteer, hoge temperatuur; [het residu dat wordt verkregen bij de destillatie van hogetemperatuurkoolteer. Het is een zwarte vaste stof met een verwekingstraject van ongeveer 30 °C tot 180 °C (86 °F tot 356 °F). Bestaat voornamelijk uit een complex mengsel van aromatische koolwaterstoffen met drie- of meervoudig gecondenseerde ringen.] | 266-028-2 | 65996-93-2 | Carc. 1A Muta. 1B Repr. 1B | H350 H340 H360FD | GHS08 Dgr | H350 H340 H360FD
▼M16
648-056-00-0 | pek, koolteer, hoge temperatuur, met warmte behandeld; pek; [het met warmte behandelde residu van de destillatie van hogetemperatuurkoolteer. Het is een zwarte vaste stof met een verwekingstraject van ongeveer 80 oC tot 180 oC (176 oF tot 356 oF). Bestaat voornamelijk uit een complexe verzameling van aromatische koolwaterstoffen met drie- of meervoudig gecondenseerde ringen.] | 310-162-7 | 121575-60-8 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | M
648-057-00-6 | pek, koolteer, hoge temperatuur, secundair; pek, herdestillaat; [het residu, verkregen tijdens de destillatie van hoogkokende fracties uit hogetemperatuurteer uit bitumineuze kool en/of pek-cokes-olie, met een verwekingspunt van 140 oC tot 170 oC (284 oF tot 392 oF)volgens DIN 52025. Bestaat voornamelijk uit tri- en polynucleaire aromatische verbindingen die ook heteroatomen bevatten.] | 302-650-3 | 94114-13-3 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | M
648-058-00-1 | residuen (koolteer), pekdestillatie-; pek, herdestillaat; [residu van de gefractioneerde destillatie van pekdestillaat, met een kooktraject van ongeveer 400 oC tot 470 oC (752 oF tot 846 oF). Bestaat voornamelijk uit polynucleaire aromatische koolwaterstoffen en heterocyclische verbindingen.] | 295-507-9 | 92061-94-4 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | M
648-059-00-7 | teer, kool, hoge temperatuur, destillatie- en opslagresiduen; steenkoolteer, vaste bestanddelen; [cokes en as bevattende vaste residuen die worden afgescheiden b
[... 3098 characters after]
```

### eu-clp-regulation-1272-2008 p-85b696d1cc51827529540d74 (context by lk-462fb810-ea2a-40c1-a74d-5e3cb43fb1fc; excerpt; retrieve the complete passage with source.passages)

```text
648-067-00-0 | paraffinewassen (kool), bruinkool-hogetemperatuurteer, behandeld met kiezelzuur; steenkoolteerextract; [een complexe verzameling koolwaterstoffen die wordt verkregen door de behandeling van lignietcarbonisatie teer met kiezelzuur om sporenbestanddelen en onzuiverheden te verwijderen. Bestaat voornamelijk uit verzadigde vertakte en niet-vertakte koolwaterstoffen, overwegend groter dan C12.] | 308-298-7 | 97926-78-8 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | M
648-068-00-6 | teer, kool, lage temperatuur, destillatieresiduen; teerolie, bij middentemperaturen kokend; [residuen die worden verkregen uit de fractionele destillatie van bij lage temperatuur verkregen koolteer, waarbij oliën met een kookpunt tot ongeveer 300 oC (572 oF) worden verwijderd. Bestaat voornamelijk uit aromatische verbindingen.] | 309-887-1 | 101316-85-2 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | M
648-069-00-1 | pek, koolteer, lage temperatuur; pekresidu; [een complexe zwarte vaste of halfvaste stof die wordt verkregen uit de destillatie van een lagetemperatuurkoolteer. Verweekt in het traject van ongeveer 40 oC tot 180 oC (104 oF tot 356 oF). Bestaat voornamelijk uit een complex mengsel van koolwaterstoffen.] | 292-651-4 | 90669-57-1 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | M
648-070-00-7 | pek, koolteer, lage temperatuur, geoxideerd; pekresidu, geoxideerd; [het product dat wordt verkregen door het doorblazen met lucht, bij verhoogde temperatuur, van lagetemperatuur-koolteerpek Heeft een verwekingstraject van ongeveer 70 oC tot 180 oC (158 oF tot 356 oF). Bestaat voornamelijk uit een complex mengsel van koolwaterstoffen.] | 292-654-0 | 90669-59-3 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | M
648-071-00-2 | pek, koolteer, lage temperatuur, met warmte behandeld; pekresidu, geoxideerd; pekresidu, met warmte behandeld; [een complexe zwarte vaste stof die wordt verkregen door de warmtebehandeling van lagetemperatuur-koolteerpek. Heeft een verwekingstraject van ongeveer 50 oC tot 140 oC (122 oF tot 284 oF). Bestaat voornamelijk uit een complex mengsel van aromatische verbindingen.] | 292-653-5 | 90669-58-2 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | M
648-072-00-8 | destillaten (kool-aardolie), gecondenseerde ringen aromatisch; destillaten; [het destillaat van een mengsel van koolteer en aromatische aardoliestromen, met een destillatietraject van ongeveer 220 oC tot 450 oC (428 oF tot 842 oF). Bestaat voornamelijk samengesteld uit aromatische koolwaterstoffen met drie of vier gecondenseerde ringen.] | 269-159-3 | 68188-48-7 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | M
648-073-00-3 | aromatische koolwaterstoffen, C20-28-, polycyclisch, afkomstig uit de pyrolyse van gemengde koolteerpek, polyethyleen en polypropyleen; pyrolyseproducten; [een complexe verzameling koolwaterstoffen die wordt verkregen uit de pyrolyse van gemengde koolteerpek, polyethyleen en polypropyleen. Bestaat voornamelijk uit polycyclische aromatische koolwaterstoffen, overwegend C20 tot en met C28, met een verwekingstraject van 100 oC tot 220 oC (212 oF tot 428 oF) volgens DIN 52025.]; | 309-956-6 | 101794-74-5 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | M
648-074-00-9 | aromatische koolwaterstoffen, C20-28-, polycyclisch, afkomstig uit de pyrolyse van gemengde koolteerpek en polyethyleen; pyrolyseproducten; [een complexe verzameling koolwaterstoffen die wordt verkregen uit de pyrolyse van gemengde koolteerpek en polyethyleen. Bestaat voornamelijk uit polycyclische aromatische koolwaterstoffen, overwegend C20 tot en met C28, met een verwekingstraject van 100 oC tot 220 oC (212 oF tot 428 oF) volgens DIN 52025.] | 309-957-1 | 101794-75-6 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | M
648-075-00-4 | aromatische koolwaterstoffen, C20-28-, polycyclisch, afkomstig uit de pyrolyse van gemengde koolteerpek en polystyreen; pyrolyseproducten; [een complexe verzameling koolwaterstoffen die wordt verkregen uit de pyrolyse van gemengde koolteerpek, polyethyleen en polypropyleen. Bestaat voornamelijk uit polycyclische aromatische koolwaterstoffen, overwegend C20 tot en met C28, met een verwekingstraject van 100 oC tot 220 oC (212 oF tot 428 oF) volgens DIN 52025.] | 309-958-7 | 101794-76-7 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | M
648-076-00-X | pek, koolteer-aardolie; pekresiduen; [residu uit de destillatie van een mengsel van koolteer en aromatische aardoliestromen. Het is een vaste stof met een verwekingstraject van 40 oC tot 180 oC (140 oF tot 356 oF). Bestaat voornamelijk uit een complexe verzameling van aromatische koolwaterstoffen met drie- of meervoudig gecondenseerde ringen.] | 269-109-0 | 68187-57-5 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | M
648-077-00-5 | fenantreen, destillatieresiduen; zware antraceenolie, herdestillaat; [residu dat wordt verkregen bij de destillatie van ruwe fenantreen met een kooktraject van ongeveer 340 oC tot 420 oC (644 oF tot 788 oF). Bestaat voornamelijk uit fenantreen, antraceen en carbazool.] | 310-169-5 | 122070-78-4 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | M
648-078-00-0 | destillaten (koolteer), bovenste, fluoreenvrij; wasolie, herdestillaat; [een complexe verzameling van koolwaterstoffen die wordt verkregen door de kristallisatie van teerolie. Bestaat uit aromatische polycyclische koolwaterstoffen, voornamelijk difenyl, dibenzofuran en acenafteen.] | 284-899-7 | 84989-10-6 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | M
648-079-00-6 | antraceenolie; antraceenolie; [een complexe verzameling polycyclische aromatische koolwaterstoffen die wordt verkregen uit koolteer met een destillatietraject van ongeveer 300 oC tot 400 oC (572 oF tot 752 oF). Bestaat voornamelijk uit fenantreen, antraceen en carbazool.] | 292-602-7 | 90640-80-5 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | M
648-080-00-1 | residuen (koolteer), creosootolie-destillatie; wasolie, herdestillaat; [het residu van de fractionele destillatie van wasolie, met een kooktraject van ongeveer 270 oC tot 330 oC (518 oF tot 626 oF). Bestaat voornamelijk uit bicyc
[... 2824 more characters]
```

### eu-clp-regulation-1272-2008 p-055cdb1a735521cd9f4ec5c9 (context by lk-50fe1c42-33bc-4dcf-9567-1c3fbfd02438, lk-cd5ab61d-78a1-4b1f-8907-c5f266803c11; excerpt; retrieve the complete passage with source.passages)

```text
649-532-00-0 | extracten (aardolie), met oplosmiddel geraffineerde paraffinisch zwaar destillaat-oplosmiddel-; aromatisch extract van destillaat (bewerkt); [een complexe verzameling koolwaterstoffen, verkregen als het extract van de herextractie van met oplosmiddel geraffineerd paraffinisch zwaar destillaat. Bestaat uit verzadigde en aromatische koolwaterstoffen, overwegend C20 tot en met C50.] | 272-180-0 | 68783-04-0 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-533-00-6 | extracten (aardolie), zware paraffinische destillaten, met oplosmiddel gedeasfalteerd; aromatisch extract van destillaat (bewerkt); [een complexe verzameling koolwaterstoffen die wordt verkregen als het extract van een oplosmiddelextractie van paraffinisch zwaar destillaat.] | 272-342-0 | 68814-89-1 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-534-00-1 | extracten (aardolie), naftenisch zwaar destillaat-oplosmiddel-, met waterstof behandeld; aromatisch extract van destillaat (bewerkt); [een complexe verzameling koolwaterstoffen die wordt verkregen door de behandeling van een oplosmiddelextract van naftenisch zwaar destillaat met waterstof in de aanwezigheid van een katalysator. Bestaat voornamelijk uit aromatische koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie van ten minste 19 cSt bij 40 oC (100 SUS bij 100 oF). | 292-631-5 | 90641-07-9 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-535-00-7 | extracten (aardolie), paraffinisch zwaar destillaat-oplosmiddel-, met waterstof behandeld; aromatisch extract van destillaat (bewerkt); [een complexe verzameling koolwaterstoffen die wordt gevormd door de behandeling van een oplosmiddelextract van paraffinisch zwaar destillaat met waterstof in de aanwezigheid van een katalysator. Bestaat voornamelijk uit koolwaterstoffen, overwegend C21 tot en met C33, met een kooktraject van ongeveer 350 oC tot 480 oC (662 oF tot 896 oF).] | 292-632-0 | 90641-08-0 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-536-00-2 | extracten (aardolie), licht paraffinisch destillaat oplosmiddel-, met waterstof behandeld; aromatisch extract van destillaat (bewerkt); [een complexe verzameling koolwaterstoffen die wordt gevormd door de behandeling van een oplosmiddelextract van paraffinisch licht destillaat met waterstof in de aanwezigheid van een katalysator. Bestaat voornamelijk uit koolwaterstoffen, overwegend C17 tot en met C26, met een kooktraject van ongeveer 280 oC tot 400 oC (536 oF tot 752 oF).] | 292-633-6 | 90641-09-1 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-537-00-8 | extracten (aardolie), met waterstof behandeld paraffinisch licht destillaat-oplosmiddel-; aromatisch extract van destillaat (bewerkt); [een complexe verzameling koolwaterstoffen die wordt verkregen als het extract uit oplosmiddelextractie van het middelste paraffinische, bij aftoppen verkregen, oplosmiddeldestillaat dat is behandeld met waterstof in de aanwezigheid van een katalysator. Bestaat voornamelijk uit aromatische koolwaterstoffen, overwegend C16 tot en met C36.] | 295-335-4 | 91995-73-2 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-538-00-3 | extracten (aardolie), naftenisch licht destillaat-oplosmiddel-, met waterstof ontzwaveld; aromatisch extract van destillaat (bewerkt); [een complexe verzameling koolwaterstoffen die wordt verkregen door behandeling van het, uit een oplosmiddelextractieproces verkregen, extract met waterstof in de aanwezigheid van een katalysator onder omstandigheden die primair gericht zijn op de verwijdering van zwavelverbindingen. Bestaat voornamelijk uit aromatische koolwaterstoffen, overwegend C15 tot en met C30. Deze stroom bevat waarschijnlijk 5 of meer gewichtsprocenten aromatische koolwaterstoffen met vier- tot zesvoudig gecondenseerde ringen.] | 295-338-0 | 91995-75-4 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-539-00-9 | extracten (aardolie), paraffinisch licht destillaat-oplosmiddel-, zuurbehandeld; aromatisch extract van destillaat (bewerkt); [een complexe verzameling koolwaterstoffen die wordt verkregen als een fractie uit de destillatie van een extract uit de oplosmiddelextractie van lichte paraffinische, bij aftoppen verkregen, destillaten uit aardolie dat is onderworpen aan een zuivering met zwavelzuur. Bestaat voornamelijk uit aromatische koolwaterstoffen, overwegend C16 tot en met C32.] | 295-339-6 | 91995-76-5 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-540-00-4 | extracten (aardolie), paraffinisch licht destillaat-oplosmiddel-, met waterstof ontzwaveld; aromatisch extract van destillaat (bewerkt); [een complexe verzameling koolwaterstoffen die wordt verkregen door oplosmiddelextractie van een paraffinehoudend licht destillaat en wordt behandeld met waterstof om organische zwavel om te zetten in waterstofsulfide dat wordt verwijderd. Bestaat voornamelijk uit koolwaterstoffen, overwegend C15 tot en met C40, en vormt een voltooide olie met een viscositeit groter dan 10 cSt bij 40 oC.] | 295-340-1 | 91995-77-6 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-541-00-X | extracten (aardolie), lichte vacuümgasolie oplosmiddel-, met waterstof behandeld; aromatisch extract van destillaat (bewerkt); [een complexe verzameling koolwaterstoffen die wordt verkregen door oplosmiddelextractie uit lichte vacuümgasoliën uit aardolie en behandeld met waterstof in de aanwezigheid van een katalysator. Bestaat voornamelijk uit aromatische koolwaterstoffen, overwegend C13 tot en met C30.] | 295-342-2 | 91995-79-8 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-542-00-5 | extracten (aardolie), paraffinisch zwaar destillaat-oplosmiddel-, met klei behandeld; aromatisch extract van destillaat (bewerkt); [een complexe verzameling koolwaterstoffen die wordt verkregen door behandeling van een aardoliefractie met een natuurlijke of gemodificeerde klei in een contact- of een percolatieproces waarbij sporen van polaire verbindingen en aanwezige onzuiverheden worden verwijderd. Bestaat voornamelijk uit aromatische koolwaterstoffen, overwegend C20 tot e
[... 4555 more characters]
```

### eu-clp-regulation-1272-2008 p-0043acb9c7df6ba2f5bf894b (cited by lk-50fe1c42-33bc-4dcf-9567-1c3fbfd02438, lk-cd5ab61d-78a1-4b1f-8907-c5f266803c11)

```text
650-003-00-1 | fenson (ISO); 4-chloorfenylbenzeensulfonaat; | 201-274-6 | 80-38-6 | Acute Tox. 4 * Eye Irrit. 2 Aquatic Chronic 2 | H302 H319 H411 | GHS07 GHS09 Wng | H302 H319 H411
650-004-00-7 | norbormide (ISO); 5-(α-hydroxy-α-2-pyridylbenzyl)-7-(α-2-pyridylbenzylideen)bicyclo[2.2.1]hept-5-een-2,3-dicarboximide | 213-589-6 | 991-42-4 | Acute Tox. 4 * | H302 | GHS07 Wng | H302
650-005-00-2 | (2R,6aS,12aS)-1,2,6,6a,12,12a-hexahydro-2-isopropenyl-8,9-dimethoxychromeno[3,4-b]furo[2,3-h]chromeen-6-on, rotenon | 201-501-9 | 83-79-4 | Acute Tox. 3 * Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 Aquatic Acute 1 Aquatic Chronic 1 | H301 H319 H335 H315 H400 H410 | GHS06 GHS09 Dgr | H301 H319 H335 H315 H410
650-006-00-8 | benquinox (ISO); p-benzochinon-1-benzoylhydrazon-4-oxim | 207-807-9 | 495-73-8 | Acute Tox. 3 * Acute Tox. 4 * | H301 H312 | GHS06 Dgr | H301 H312
650-007-00-3 | chloordimeform (ISO); N2-(4-chloor-o-tolyl)-N 1,N 1-dimethylformamidine | 228-200-5 | 6164-98-3 | Carc. 2 Acute Tox. 4 * Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H351 H312 H302 H400 H410 | GHS08 GHS07 GHS09 Wng | H351 H312 H302 H410
650-008-00-9 | drazoxolon (ISO); 4-(2-chloorfenylhydrazon)-3-methyl-5-isoxazolon | 227-197-8 | 5707-69-7 | Acute Tox. 3 * Aquatic Acute 1 Aquatic Chronic 1 | H301 H400 H410 | GHS06 GHS09 Dgr | H301 H410
650-009-00-4 | chloordimeform-hydrochloride; N'-(4-chloor-o-tolyl)-N,N-dimethylformamidine-monohydrochloride; N2-(4-chloor-o-tolyl)-N 1,N 1-dimethylformamidine-hydrochloride | 243-269-1 | 19750-95-9 | Carc. 2 Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H351 H302 H400 H410 | GHS08 GHS07 GHS09 Wng | H351 H302 H410
650-010-00-X | benzyl violet 4B; α-[4-(4-dimethylamino-α-{4-[ethyl(3-natriosulfonato-benzyl)amino] fenyl}benzylideen)cyclohexa-2,5-diënylideen(ethyl)ammonio]tolueen-3-sulfonaat | 216-901-9 | 1694-09-3 | Carc. 2 | H351 | GHS08 Wng | H351
650-012-00-0 | erioniet | — | 12510-42-8 | Carc. 1A | H350 | GHS08 Dgr | H350
650-013-00-6 | asbest | — — — — — — — | 12001-28-4 132207-32-0 12172-73-5 77536-66-4 77536-68-6 77536-67-5 12001-29-5 | Carc. 1A STOT RE 1 | H350 H372 ** | GHS08 Dgr | H350 H372 **
650-014-00-1 | diëthyl-2,4-dihydroxycyclodisiloxaan-2,4-diylbis(trimethyleen)difosfonaat, tetranatriumzout, reactieproducten met dinatriummetasilicaat | 401-770-4 | — | Skin Corr. 1B Acute Tox. 4 * | H314 H302 | GHS05 GHS07 Dgr | H314 H302
650-015-00-7 | pijnhars; colofonium | 232-475-7 232-484-6 277-299-1 | 8050-09-7 8052-10-6 73138-82-6 | Skin Sens. 1 | H317 | GHS07 Wng | H317
650-016-00-2 | minerale wol, tenzij elders in deze bijlage vermeld; [kunstmatige (silicaat)glasvezels met een willekeurige oriëntatie en een gehalte aan alkali- en aardalkalioxiden (Na2O + K2O + CaO + MgO + BaO) van meer dan 18 gewichtsprocent] | — | — | Carc. 2 | H351 | GHS08 Wng | H351 | | | AQR
650-017-00-8 | vuurvaste keramische vezels, vezels voor speciale toepassingen, tenzij elders in deze bijlage vermeld; [kunstmatige (silicaat)glasvezels met een willekeurige oriëntatie en een gehalte aan alkali- en aardalkalioxiden (Na2O + K2O + CaO + MgO + BaO) van ten hoogste 18 gewichtsprocent] | — | — | Carc. 1B | H350i | GHS08 Dgr | H350i | | | AR
650-018-00-3 | reactieproduct van: acetofenon, formaldehyde, cyclohexylamine, methanol en azijnzuur | 406-230-1 | — | Flam. Liq. 3 Carc. 2 Skin Corr. 1B Acute Tox. 4 * Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H226 H351 H314 H332 H317 H400 H410 | GHS02 GHS08 GHS05 GHS07 GHS09 Dgr | H226 H351 H314 H332 H317 H410
650-031-00-4 | bis(4-hydroxy-N-methylanilinium)sulfaat | 200-237-1 | 55-55-0 | Acute Tox. 4 * STOT RE 2 * Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H302 H373 ** H317 H400 H410 | GHS08 GHS07 GHS09 Wng | H302 H373 ** H317 H410
▼M15
650-032-00-X | cyproconazool (ISO); (2RS,3RS;2RS,3SR)-2-(4-chloorfenyl)-3-cyclopropyl-1-(1H-1,2,4-triazool-1-yl)butaan-2-ol | — | 94361-06-5 | Repr. 1B Acute Tox. 3 STOT RE 2 Aquatic Acute 1 Aquatic Chronic 1 | H360D H301 H373 (lever) H400 H410 | GHS08 GHS06 GHS09 Dgr | H360D H301 H373 (lever) H410 | | M = 10 M = 1
▼M1 —————
▼M16
```

### eu-clp-regulation-1272-2008 p-150b8ce94630305d6bb3b9ed (context by lk-50fe1c42-33bc-4dcf-9567-1c3fbfd02438, lk-cd5ab61d-78a1-4b1f-8907-c5f266803c11)

```text
650-041-00-9 | triasulfuron (ISO); 1-[2-(2-chloorethoxy)fenylsulfonyl]-3-(4-methoxy-6-methyl-1,3,5-triazine-2-yl)ureum | — | 82097-50-5 | Aquatic Acute 1 Aquatic Chronic 1 | H400 H410 | GHS09 Wng | H410
650-042-00-4 | reactieproduct van: polyethyleen-polyamine-(C16-C18)-alkylamiden met monothio-(C2)-alkylfosfonaten | 417-450-2 | — | Eye Irrit. 2 Skin Irrit. 2 Skin Sens. 1 Aquatic Chronic 3 | H319 H315 H317 H412 | GHS07 Wng | H319 H315 H317 H412
650-043-00-X | reactieproduct van: 3,5-bis-tert-butylsalicylzuur en aluminiumsulfaat | 420-310-3 | — | Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H302 H400 H410 | GHS07 GHS09 Wng | H302 H410
650-044-00-5 | gemengde lineaire en vertakte C14-15-alcoholen, geëthoxyleerd, reactieproduct met epichloorhydrine | 420-480-9 | 158570-99-1 | Skin Irrit. 2 Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H315 H317 H400 H410 | GHS07 GHS09 Wng | H315 H317 H410
650-045-00-0 | reactieproduct van: 1,2,3-propaantricarbonzuur, 2-hydroxy, diëthylester, 1-propanol en zirkonium-tetra-n-propanolaat | 417-110-3 | — | Flam. Liq. 2 Skin Irrit. 2 Eye Dam. 1 Aquatic Chronic 2 | H225 H315 H318 H411 | GHS02 GHS05 GHS09 Dgr | H225 H315 H318 H411
650-046-00-6 | di(tetramethylammonium)(29H,31H-ftalocyanine-N 29,N 30,N 31,N 32)disulfonamide-disulfonaat, koper(II)complex, derivaten | 416-180-2 | 12222-04-7 | Acute Tox. 4 * STOT RE 2 * Aquatic Chronic 2 | H302 H373 ** H411 | GHS08 GHS07 GHS09 Wng | H302 H373 ** H411
650-047-00-1 | dibenzylfenylsulfonium-hexafluoroantimonaat | 417-760-8 | 134164-24-2 | STOT RE 1 Acute Tox. 4 * Eye Dam. 1 Skin Sens. 1 Aquatic Chronic 2 | H372 ** H302 H318 H317 H411 | GHS08 GHS05 GHS07 GHS09 Dgr | H372 ** H302 H318 H317 H411
650-048-00-7 | reactieproduct van: borax, waterstofperoxide, azijnzuuranhydride en azijnzuur | 420-070-1 | — | Org. Perox. D **** Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * Skin Corr. 1A Aquatic Acute 1 | H242 H332 H312 H302 H314 H400 | GHS02 GHS05 GHS07 GHS09 Dgr | H242 H332 H312 H302 H314 H400
650-049-00-2 | 2-alkoyloxyethyl-hydrogeenmaleaat, waarbij alkoyl staat voor 70 tot 85 % onverzadigd octadecoyl, 0,5 tot 10 % verzadigd octadecoyl en 2 tot 18 % verzadigd hexadecoyl (in gewichtsprocenten) | 417-960-5 | — | Skin Irrit. 2 Eye Dam. 1 Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H315 H318 H317 H400 H410 | GHS05 GHS07 GHS09 Dgr | H315 H318 H317 H410
650-050-00-8 | reactiemassa van: 1-methyl-3-hydroxypropyl-3,5-[1,1-dimethylethyl]-4-hydroxydihydro-cinnamaat en/of 3-hydroxybutyl-3,5-[1,1-dimethylethyl]-4-hydroxydihydrocinnamaat; 1,3-butaandiol-bis[3-(3'-(1,1-dimethylethyl)-4'-hydroxyfenyl)propionaat]-isomeren; 1,3-butaandiol-bis[3-(3',5'-(1,1-dimethylethyl)-4'-hydroxyfenyl)propionaat]-isomeren; | 423-600-8 | — | Aquatic Chronic 2 | H411 | GHS09 | H411
650-055-00-5 | natriumzilverzirkoniumwaterstoffosfaat | 422-570-3 | 155925-27-2 | Aquatic Acute 1 Aquatic Chronic 1 | H400 H410 | GHS09 Wng | H410
▼M22
650-056-00-0 | dibutylbis(pentaan-2,4-dionato-O,O”)tin | 245-152-0 | 22673-19-4 | Repr. 1B STOT RE 1 | H360FD H372 (immuunsysteem) | GHS08 Dgr | H360FD H372 (immuunsysteem)
▼M23
650-057-00-6 | margosa-extract [koudgeperste olie van zaden van Azadirachta indica zonder dop, geëxtraheerd met superkritisch koolstofdioxide] | 283-644-7 | 84696-25-3 | Aquatic Chronic 3 | H412 | | H412
▼M31
650-058-00-1 | margosa-extract [van het zaad van Azadirachta indica, geëxtraheerd met water en verder behandeld met organische oplosmiddelen] | 283-644-7 | 84696-25-3 | Repr. 2 Skin Sens. 1 Aquatic Chronic 1 | H361d H317 H410 | GHS08 GHS07 GHS09 Wng | H361d H317 H410 | | M = 10
(*1) ATE's voor blootstellingsroutes via de mond en de huid worden uitgedrukt in mg/kg lg, wat milligram per kilogram lichaamsgewicht betekent. ▼B
▼M13 —————
▼B
```

### eu-clp-regulation-1272-2008 p-0eff35322a56eebebc2acec2 (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000031)

```text
615-015-00-3 | 1,7,7-trimethylbicyclo(2.2.1)hept-2-ylthiocyanatoacetaat; isobornylthiocyaanacetaat | 204-081-5 | 115-31-1 | Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H302 H400 H410 | GHS07 GHS09 Wng | H302 H410
615-016-00-9 | kaliumcyanaat | 209-676-3 | 590-28-3 | Acute Tox. 4 * | H302 | GHS07 Wng | H302
615-017-00-4 | calciumcyaanamide | 205-861-8 | 156-62-7 | Acute Tox. 4 * STOT SE 3 Eye Dam. 1 | H302 H335 H318 | GHS05 GHS07 Dgr | H302 H335 H318
615-018-00-X | 2-(2-butoxyethoxy)ethylthiocyanaat | 203-985-7 | 112-56-1 | Flam. Liq. 3 Acute Tox. 3 * Acute Tox. 3 * | H226 H311 H301 | GHS02 GHS06 Dgr | H226 H311 H301
615-019-00-5 | dicyclohexylcarbodiimide | 208-704-1 | 538-75-0 | Acute Tox. 3 * Acute Tox. 4 * Eye Dam. 1 Skin Sens. 1 | H311 H302 H318 H317 | GHS06 GHS05 Dgr | H311 H302 H38 H317
615-020-00-0 | methyleendithiocyanaat | 228-652-3 | 6317-18-6 | Acute Tox. 2 * Acute Tox. 3 * Skin Corr. 1B Skin Sens. 1 Aquatic Acute 1 | H330 H301 H314 H317 H400 | GHS06 GHS05 GHS09 Dgr | H330 H301 H314 H317 H400
615-021-00-6 | 1,3,5-tris(oxiranylmethyl)-1,3,5-triazine-2,4,6(1H,3H,5H)-trion; TGIC | 219-514-3 | 2451-62-9 | Muta. 1B Acute Tox. 3 * Acute Tox. 3 * STOT RE 2 * Eye Dam. 1 Skin Sens. 1 Aquatic Chronic 3 | H340 H331 H301 H373 ** H318 H317 H412 | GHS06 GHS08 GHS05 Dgr | H340 H331 H301 H373 ** H318 H317 H412
615-022-00-1 | methyl-3-isocyanatosulfonyl-2-thiofeencarboxylaat | 410-550-7 | 79277-18-2 | STOT RE 2 * Resp. Sens. 1 Skin Sens. 1 | H373** H334 H317 | GHS08 Dgr | H373** H334 H317 | EUH014
615-023-00-7 | 2-(isocyanatosulfonylmethyl)benzoëzuur-methylester; (alt.): methyl-2-(isocyanatosulfonylmethyl)benzoaat | 410-900-9 | 83056-32-0 | Flam. Liq. 3 Muta. 2 Acute Tox. 4 * STOT RE 2 * Eye Dam. 1 Resp. Sens. 1 | H226 H341 H332 H373 ** H318 H334 | GHS02 GHS08 GHS05 GHS07 Dgr | H226 H341 H332 H373 ** H318 H334 | EUH014
615-024-00-2 | 2-fenylethylisocyanaat | 413-080-0 | 1943-82-4 | Acute Tox. 3 * Acute Tox. 4 * Skin Corr. 1A Resp. Sens. 1 Skin Sens. 1 Aquatic Chronic 2 | H331 H302 H314 H334 H317 H411 | GHS06 GHS08 GHS05 GHS09 Dgr | H331 H302 H314 H334 H317 H411
615-025-00-8 | 4,4'-ethylideendifenyldicyanaat | 405-740-1 | 47073-92-7 | Acute Tox. 4 * Acute Tox. 4 * STOT RE 2 * Eye Dam. 1 Aquatic Acute 1 Aquatic Chronic 1 | H332 H302 H373 ** H318 H400 H410 | GHS08 GHS05 GHS07 GHS09 Dgr | H332 H302 H373 ** H318 H410
615-026-00-3 | 4,4'-methyleenbis(2,6-dimethylfenylcyanaat) | 405-790-4 | 101657-77-6 | Skin Sens. 1 Aquatic Chronic 3 | H317 H412 | GHS07 Wng | H317 H412
615-028-00-4 | ethyl-2-(isocyanatosulfonyl)benzoaat | 410-220-2 | 77375-79-2 | Acute Tox. 4 * STOT RE 2 * Eye Dam. 1 Resp. Sens. 1 Skin Sens. 1 | H302 H373** H318 H334 H317 | GHS05 GHS08 GHS07 Dgr | H302 H373** H318 H334 H317 | EUH014
615-029-00-X | 2,5-bis-isocyanatomethyl-bicyclo[2.2.1]heptaan | 411-280-2 | — | Acute Tox. 2 * Acute Tox. 4 * Skin Corr. 1B Resp. Sens. 1 Skin Sens. 1 Aquatic Chronic 3 | H330 H302 H314 H334 H317 H412 | GHS06 GHS08 GHS05 Dgr | H330 H302 H314 H334 H317 H412
615-030-00-5 | alkalizouten en aardalkalizouten van thiocyaanzuur, tenzij elders in deze bijlage vermeld | — | — | Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * Aquatic Chronic 3 | H332 H312 H302 H412 | GHS07 Wng | H332 H312 H302 H412 | | | A
615-031-00-0 | thalliumthiocyanaat | 222-571-7 | 3535-84-0 | Acute Tox. 2 * Acute Tox. 2 * Acute Tox. 4 * STOT RE 2 Aquatic Chronic 2 | H330 H300 H312 H373** H411 | GHS06 GHS08 GHS09 Dgr | H330 H300 H312 H373** H411
615-032-00-6 | metaalzouten van thiocyaanzuur, tenzij elders in deze bijlage vermeld | — | — | Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H332 H312 H302 H400 H410 | GHS07 GHS09 Wng | H332 H312 H302 H410 | | | A
615-033-00-1 | reactieproduct van difenylmethaandiisocyanaat, octylamine, oleylamine en cyclohexylamine (1:1,58:0,32:0,097) | 430-980-9 | — | Aquatic Chronic 4 | H413 | — | H413
615-034-00-7 | reactieproduct van difenylmethaandiisocyanaat, octylamine, 4-ethoxyaniline en ethyleendiamine (1:0,37:1,53:0,05) | 430-750-8 | — | Aquatic Chronic 4 | H413 | — | H413
615-035-00-2 | reactieproduct van difenylmethaandiisocyanaat, octylamine en oleylamine (molverhouding 1:1,86:0,14) | 430-930-6 | 122886-55-9 | Aquatic Chronic 4 | H413 | — | H413
```

### eu-clp-regulation-1272-2008 p-bb6d3080d612132ba7f2b1a7 (cited by lk-6f5f8594-9a7a-4e16-a4cf-000000000031)

```text
615-036-00-8 | reactieproduct van difenylmethaandiisocyanaat, tolueendiisocyanaat (reactie van isomeren: 65 % 2,4- en 35 % 2,6-diisocyanaat), octylamine, oleylamine en 4-ethoxyaniline (molverhouding 4:1:7:1:2) | 430-940-0 | — | Aquatic Chronic 4 | H413 | — | H413
615-037-00-3 | reactieproduct van difenylmethaandiisocyanaat, tolueendiisocyanaat (reactiemassa van isomeren: 65 % 2,4- en 35 % 2,6-diisocyanaat), octylamine en oleylamine (molverhouding 4:1:9:1) | 430-950-5 | — | Aquatic Chronic 4 | H413 | — | H413
615-038-00-9 | reactieproduct van tolueendiisocyanaat (reactiemassa van isomeren: 65 % 2,4- en 35 % 2,6-diisocyanaat) en aniline (molverhouding 1:2) | 430-960-1 | — | Aquatic Chronic 4 | H413 | — | H413
615-039-00-4 | reactieproduct van difenylmethaandiisocyanaat, tolueendiisocyanaat (reactiemassa van isomeren: 65 % 2,4- en 35 % 2,6-diisocyanaat), octylamine, oleylamine en 4-ethoxyaniline (molverhouding 3,88:1:6,38:0,47:2,91) | 430-970-4 | — | Aquatic Chronic 4 | H413 | — | H413
615-044-00-1 | 4-chloorfenylisocyanaat | 203-176-9 | 104-12-1 | Acute Tox. 2 * Acute Tox. 4 * STOT SE 3 Skin Irrit. 2 Eye Dam. 1 Resp. Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H330 H302 H335 H315 H318 H334 H400 H410 | GHS06 GHS05 GHS08 GHS09 Dgr | H330 H302 H335 H315 H318 H334 H410
615-045-00-7 | 4,4'-methyleenbis(3-chloor-2,6-diëthylfenylisocyanaat) | 420-530-1 | — | Resp. Sens. 1 Skin Sens. 1 Aquatic Chronic 4 | H334 H317 H413 | GHS08 Dgr | H334 H317 H413
▼M31
615-046-00-2 | 1,3-bis(1-isocyanato-1-methylethyl)benzeen; [m-TMXDI] | 220-474-4 | 2778-42-9 | Resp. Sens. 1 Skin Sens. 1A | H334 H317 | GHS08 Dgr | H334 H317
615-047-00-8 | 1,3-bis(isocyanatomethyl)benzeen; [m-XDI] | 222-852-4 | 3634-83-1 | Resp. Sens. 1 Skin Sens. 1A | H334 H317 | GHS08 Dgr | H334 H317 | | Skin Sens. 1A; H317: C ≥ 0,001 %
615-048-00-3 | 2,4,6-triisopropyl-m-fenyleendiisocyanaat | 218-485-4 | 2162-73-4 | Resp. Sens. 1 Skin Sens. 1 | H334 H317 | GHS08 Dgr | H334 H317
615-049-00-9 | 1,5-naftyleendiisocyanaat [met < 0,1 % (m/m) deeltjes met een aerodynamische diameter van minder dan 50 μm] | 221-641-4 | 3173-72-6 | STOT SE 3 Skin Irrit. 2 Eye Irrit. 2 Resp. Sens. 1 Skin Sens. 1A Aquatic Chronic 3 | H335 H315 H319 H334 H317 H412 | GHS07 GHS08 Dgr | H335 H315 H319 H334 H317 H412
615-050-00-4 | 1,5-naftyleendiisocyanaat [met ≥ 0,1 % (m/m) deeltjes met een aerodynamische diameter van minder dan 50 μm] | 221-641-4 | 3173-72-6 | Acute Tox. 2 STOT SE 3 Skin Irrit. 2 Eye Irrit. 2 Resp. Sens. 1 Skin Sens. 1A Aquatic Chronic 3 | H330 H335 H315 H319 H334 H317 H412 | GHS06 GHS08 Dgr | H330 H335 H315 H319 H334 H317 H412 | | inademing: ATE = 0,27 mg/L (stofdeeltjes of nevels)
▼M35
615-051-00-X | 3,3'-dimethylbifenyl-4,4'-diyldiisocyanaat | 202-112-7 | 91-97-4 | Carc. 2 Resp. Sens. 1 Skin Sens. 1A | H351 H334 H317 | GHS08 Dgr | H351 H334 H317 | | Skin Sens. 1A; H317: C ≥ 0,001 %
▼M16
616-001-00-X | N,N-dimethylformamide; dimethylformamide | 200-679-5 | 68-12-2 | Repr. 1B Acute Tox. 4 * Acute Tox. 4 * Eye Irrit. 2 | H360D *** H332 H312 H319 | GHS08 GHS07 Dgr | H360D *** H332 H312 H319
616-002-00-5 | 2-fluoraceetamide | 211-363-1 | 640-19-7 | Acute Tox. 2 * Acute Tox. 3 * | H300 H311 | GHS06 Dgr | H300 H311
616-003-00-0 | acrylamide; prop-2-eenamide | 201-173-7 | 79-06-1 | Carc. 1B Muta. 1B Repr. 2 Acute Tox. 3 * STOT RE 1 Acute Tox. 4 * Acute Tox. 4 * Eye Irrit. 2 Skin Irrit. 2 Skin Sens. 1 | H350 H340 H361f *** H301 H372 ** H332 H312 H319 H315 H317 | GHS06 GHS08 Dgr | H350 H340 H361f *** H301 H372 ** H332 H312 H319 H315 H317 | | | D
616-004-00-6 | allidochloor (ISO); N,N-diallylchlooraceetamide | 202-270-7 | 93-71-0 | Acute Tox. 4 * Acute Tox. 4 * Eye Irrit. 2 Skin Irrit. 2 Aquatic Chronic 2 | H312 H302 H319 H315 H411 | GHS07 GHS09 Wng | H312 H302 H319 H315 H411
616-005-00-1 | chloorthiamide (ISO); 2,6-dichloor (thiobenzamide) | 217-637-7 | 1918-13-4 | Acute Tox. 4 * | H302 | GHS07 Wng | H302
```

### eu-clp-regulation-1272-2008 p-c8d5f6404208e8f6aadf0129 (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000031)

```text
▼M15
616-006-00-7 | dichlofluanide (ISO); N-[(dichloorfluormethyl)thio]-N′,N′-dimethyl-N-fenylsulfamide | 214-118-7 | 1085-98-9 | Acute Tox. 4 Eye Irrit. 2 Skin Sens. 1 Aquatic Acute 1 | H332 H319 H317 H400 | GHS07 GHS09 Wng | H332 H319 H317 H400 | | M = 10
▼M16
616-007-00-2 | difenamide (ISO); 2,2-difenyl-N,N-dimethylaceetamide | 213-482-4 | 957-51-7 | Acute Tox. 4 * Aquatic Chronic 3 | H302 H412 | GHS07 Wng | H302 H412
616-008-00-8 | propachloor (ISO); 2-chloor-N-fenyl-N-isopropylaceetamide; α-chloor-N-isopropylaceetanilide | 217-638-2 | 1918-16-7 | Acute Tox. 4 * Eye Irrit. 2 Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H302 H319 H317 H400 H410 | GHS07 GHS09 Wng | H302 H319 H317 H410
616-009-00-3 | propanil (ISO); 3',4'-dichloorpropionanilide | 211-914-6 | 709-98-8 | Acute Tox. 4 * Aquatic Acute 1 | H302 H400 | GHS07 GHS09 Wng | H302 H400 | | M=10
616-010-00-9 | tosylchloramidenatrium | 204-854-7 | 127-65-1 | Acute Tox. 4 * Skin Corr. 1B Resp. Sens. 1 | H302 H314 H334 | GHS08 GHS05 GHS07 Dg | H302 H314 H334 | EUH031
▼M13
616-011-00-4 | N,N-dimethylacetamide | 204-826-4 | 127-19-5 | Repr. 1B Acute Tox. 4* Acute Tox. 4* | H360D*** H332 H312 | GHS08 GHS07 Dgr | H360D*** H332 H312
▼M16
616-012-00-X | N-(dichloorfluormethylthio)-ftaalimide; N-(fluordichloormethylthio)ftaalimide | 211-952-3 | 719-96-0 | Skin Irrit. 2 | H315 | GHS07 Wng | H315
616-013-00-5 | butyraldehydoxim | 203-792-8 | 110-69-0 | Acute Tox. 3 * Acute Tox. 4 * Eye Irrit. 2 | H311 H302 H319 | GHS06 Dgr | H311 H302 H319
▼M23
616-014-00-0 | butanonoxim; ethylmethylketoxim; ethylmethylketonoxim | 202-496-6 | 96-29-7 | Carc. 1B Acute Tox. 4 Acute Tox. 3 STOT SE 3 STOT SE 1 STOT RE 2 Skin Irrit. 2 Eye Dam. 1 Skin Sens. 1 | H350 H312 H301 H336 H370 (bovenste luchtwegen) H373 (bloed) H315 H318 H317 | GHS08 GHS06 GHS05 Dgr | H350 H312 H301 H336 H370 (bovenste luchtwegen) H373 (bloed) H315 H318 H317 | | dermaal: ATE = 1100 mg/kg lichaamsgewicht oraal: ATE = 100 mg/kg lichaamsgewicht
▼M16
616-015-00-6 | alachloor (ISO); 2-chloor-2',6'-diëthyl-N-(methoxymethyl)aceetanilide | 240-110-8 | 15972-60-8 | Carc. 2 Acute Tox. 4 * Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H351 H302 H317 H400 H410 | GHS08 GHS07 GHS09 Wng | H351 H302 H317 H410 | | M=10
616-016-00-1 | 1-(3,4-dichloorfenylimino) thiosemicarbazide | — | 5836-73-7 | Acute Tox. 2 * | H300 | GHS06 Dgr | H300
616-017-00-7 | cartaphydrochloride | 239-309-2 | 15263-52-2 | Acute Tox. 4 * Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H312 H302 H400 H410 | GHS07 GHS09 Wng | H312 H302 H410
▼M22
616-018-00-2 | diëthyltoluamide (ISO): N,N-diëthyl-m-toluamide; [deet] | 205-149-7 | 134-62-3 | Acute Tox. 4 Skin Irrit. 2 Eye Irrit. 2 | H302 H315 H319 | GHS07 Wng | H302 H315 H319 | | oraal: ATE = 1892 mg/kg lichaamsgewicht
```

### eu-clp-regulation-1272-2008 p-20a09a9fee64c7c5c3456f6c (context by lk-71af59eb-02c2-447a-b7e7-572196710619)

```text
▼M15
Noot 1:
de vermelde concentratie, of bij ontbreken daarvan de algemene concentratiegrenzen in deze verordening, is het gewichtspercentage van het metallische element, berekend ten opzichte van het totaalgewicht van het mengsel.
▼B
Noot 2:
De vermelde isocyanaatconcentratie is het gewichtspercentage van het vrije monomeer, berekend ten opzichte van het totaalgewicht van het mengsel.
Noot 3:
De vermelde concentratie is het gewichtspercentage van de in water opgeloste chromaationen, berekend ten opzichte van het totaalgewicht van het mengsel.
Noot 5:
De concentratiegrenzen voor gasvormige mengsels worden uitgedrukt in volumeprocent.
Noot 7:
Nikkelhoudende legeringen worden ingedeeld voor huidsensibilisering als de afgiftesnelheid, zoals gemeten met de referentie-testmethode van Europese norm EN 1811, hoger is dan de in deze norm vermelde grenswaarde van 0,5 μg Ni/cm2/week.
▼M27
Noot 8:
De indeling van een mengsel als kankerverwekkend is van toepassing, tenzij kan worden aangetoond dat de theoretische maximumconcentratie van formaldehyde die kan vrijkomen uit het mengsel zoals het in de handel wordt gebracht, ongeacht de bron, lager is dan 0,1 %.
Noot 9:
De indeling van een mengsel als mutageen is van toepassing, tenzij kan worden aangetoond dat de theoretische maximumconcentratie van formaldehyde die kan vrijkomen uit het mengsel zoals het in de handel wordt gebracht, ongeacht de bron, lager is dan 1 %.
▼M22
Noot 10:
De indeling als kankerverwekkende stof bij inademing is alleen van toepassing op mengsels in de vorm van poeder dat 1 % of meer titaandioxidedeeltjes in de vorm van of ingekapseld in deeltjes met een aerodynamische diameter ≤ 10 μm bevat.
```

### eu-clp-regulation-1272-2008 p-d520f30170dc33374bf3e302 (cited by lk-71af59eb-02c2-447a-b7e7-572196710619)

```text
▼M33
Noot 11:
Mengsels moeten als giftig voor de voortplanting worden ingedeeld als de som van de concentraties van afzonderlijke boorverbindingen die als giftig voor de voortplanting zijn ingedeeld in het in de handel gebrachte mengsel 0,3 % of meer bedraagt.
Noot 12:
Mengsels moeten als giftig voor de voortplanting worden ingedeeld als de som van de concentraties van de afzonderlijke stoffen die onder deze vermelding vallen in het in de handel gebrachte mengsel gelijk is aan of hoger is dan de toepasselijke algemene concentratiegrens voor de toegewezen categorie of een in deze vermelding genoemde specifieke concentratiegrens.
▼M15
1.2. Indelingen en gevarenaanduidingen in tabel 3 die voortvloeien uit de omzetting van indelingen van bijlage I bij Richtlijn 67/548/EEG
1.2.1. Minimumindeling
Voor bepaalde gevarenklassen, o.a. acute toxiciteit en STOT (herhaalde blootstelling), komt de indeling overeenkomstig de criteria van Richtlijn 67/548/EEG niet rechtstreeks overeen met de indeling in een gevarenklasse en -categorie overeenkomstig deze verordening. In dat geval wordt de indeling in deze bijlage als minimumindeling beschouwd. Die indeling geldt als geen van de onderstaande voorwaarden van toepassing is:
— de fabrikant of importeur heeft toegang tot gegevens of andere informatie als omschreven in bijlage I, deel 1, die leidt tot indeling in een ernstigere categorie dan de minimumindeling. In dat geval geldt de indeling in de ernstigste categorie;
— de minimumindeling kan worden verfijnd met behulp van de omzettingstabel in bijlage VII als de fabrikant of importeur de fysische toestand van de stof die in de test betreffende acute toxiciteit bij inademing is gebruikt, kent. De indeling die resulteert uit bijlage VII komt dan in de plaats van de in deze bijlage vermelde minimumindeling, als die anders is.
Wanneer een minimumindeling voor een categorie geldt, is dat in de kolom „Indeling” in tabel 3 met * aangegeven.
Het teken * is ook te vinden in de kolom „Specifieke concentratiegrenzen, M-factoren en ATE's”, waar het aangeeft dat de vermelding in kwestie specifieke concentratiegrenzen had overeenkomstig Richtlijn 67/548/EEG voor acute toxiciteit. Deze concentratiegrenzen kunnen niet worden omgezet in concentratiegrenzen overeenkomstig deze verordening, met name wanneer een minimumindeling is vermeld. Wanneer er een asterisk * staat, kan het nodig zijn voor deze vermelding bijzondere aandacht te besteden aan de indeling voor acute toxiciteit.
1.2.2. Blootstellingsroute kan niet worden uitgesloten
Voor bepaalde gevarenklassen, bijv. STOT, hoeft de blootstellingsroute alleen in de gevarenaanduiding te worden vermeld als afdoende bewezen is dat het gevaar overeenkomstig de criteria van bijlage I bij andere blootstellingsroutes niet aanwezig is. Krachtens Richtlijn 67/548/EEG werd de blootstellingsroute voor indelingen met R48 aangegeven als er gegevens beschikbaar waren die de indeling voor deze blootstellingsroute rechtvaardigden. De indeling overeenkomstig Richtlijn 67/548/EEG met vermelding van de blootstellingsroute is omgezet in de overeenkomstige klasse en categorie uit hoofde van deze verordening, maar met een algemene gevarenaanduiding waarin de blootstellingsroute niet wordt genoemd, aangezien de daarvoor benodigde informatie niet beschikbaar is.
Die gevarenaanduidingen zijn in tabel 3 met ** aangegeven.
1.2.3. Gevarenaanduidingen voor voortplantingstoxiciteit
De gevarenaanduidingen H360 en H361 duiden op een algemeen risico voor de vruchtbaarheid en/of ontwikkeling: „Kan de vruchtbaarheid of het ongeboren kind schaden” en „Wordt ervan verdacht de vruchtbaarheid of het ongeboren kind te schaden”. In voorkomend geval kan de algemene gevarenaanduiding worden vervangen door een specifiekere gevarenaanduiding overeenkomstig punt 1.1.2.1.2, waarin wordt aangeven om welk gevaar het gaat. Wanneer de andere onderverdeling niet wordt genoemd, is dit ofwel omdat er bewijs is dat dat gevaar niet bestaat, ofwel omdat de gegevens geen uitsluitsel geven, ofwel omdat er geen gegevens zijn. In dat geval zijn de verplichtingen van artikel 4, lid 3, van toepassing op die onderverdeling.
Om informatie betreffende geharmoniseerde indelingen voor effecten op de vruchtbaarheid en/of ontwikkelingsstoornissen overeenkomstig Richtlijn 67/548/EEG niet verloren te laten gaan, zijn de indelingen uitsluitend voor de effecten met een indeling overeenkomstig die richtlijn omgezet.
Die gevarenaanduidingen zijn in tabel 3 met *** aangegeven.
```

### eu-clp-regulation-1272-2008 p-1350f41e21f60fd637b41dbd (context by lk-71af59eb-02c2-447a-b7e7-572196710619)

```text
1.2.4. Er kon geen juiste indeling voor fysische gevaren worden vastgesteld
Voor sommige vermeldingen kon geen juiste indeling voor fysische gevaren worden vastgesteld, omdat niet voldoende gegevens beschikbaar zijn om de indelingscriteria in deze verordening toe te passen. De vermelding kan worden geplaatst in een andere (ook hogere) categorie of zelfs een andere gevarenklasse dan aangegeven. De juiste indeling wordt bevestigd door tests.
De vermeldingen met fysische gevaren die door tests moeten worden bevestigd, worden aangegeven met **** in tabel 3.
▼M37
2. DEEL 2: DOSSIERS VOOR GEHARMONISEERDE INDELINGEN EN ETIKETTERINGEN
Dit deel bevat de algemene beginselen voor het opstellen van dossiers waarin een geharmoniseerde indeling en etikettering worden voorgesteld en gemotiveerd.
Voor de opzet en het formaat van dossiers worden de desbetreffende gedeelten van de hoofdstukken 1, 2 en 3 van bijlage I bij Verordening (EG) nr. 1907/2006 gevolgd.
Voor alle dossiers wordt eventuele relevante informatie uit de registratiedossiers in aanmerking genomen en kan alle verdere beschikbare informatie worden gebruikt. Bij gebruik van informatie over de gevaren die niet eerder aan het Agentschap is voorgelegd, wordt een deugdelijke onderzoekssamenvatting in het dossier opgenomen.
Een dossier voor geharmoniseerde indeling en etikettering bevat het volgende:
— Voorstel
Het voorstel bevat de identiteit van de desbetreffende stof(fen) en de voorgestelde geharmoniseerde indeling en etikettering.
— Motivering van de voorgestelde geharmoniseerde indeling en etikettering
Rekening houdend met de algemene beginselen in deel 1 van bijlage I bij deze verordening wordt een vergelijking van de beschikbare informatie met de criteria van de delen 2 tot en met 5 opgesteld en gedocumenteerd volgens het in deel B van het chemisch veiligheidsrapport in bijlage I bij Verordening (EG) nr. 1907/2006 vastgestelde formaat.
— Motivering van de voorgestelde groepering van stoffen met het oog op een geharmoniseerde indeling en etikettering
Wanneer voor een groep stoffen een voorstel voor een geharmoniseerde indeling en etikettering wordt gedaan, bevat het dossier een wetenschappelijke onderbouwing.
— Motivering in geval van stoffen met andere effecten op Gemeenschapsniveau.
In het geval van stoffen met andere effecten dan kankerverwekkendheid, mutageniteit, voortplantingstoxiciteit, hormoonontregelende werking voor de menselijke gezondheid of het milieu, persistent, bioaccumulerend en toxisch, zeer persistent en zeer bioaccumulerend, persistent, mobiel en toxisch, zeer persistent en zeer mobiel, en sensibilisatie van de luchtwegen wordt onderbouwd dat er een aantoonbare behoefte is aan optreden op het niveau van de Unie. Dit geldt niet voor een werkzame stof in de zin van Verordening (EG) nr. 1107/2009 of Verordening (EU) nr. 528/2012.
▼M15
3. DEEL 3: GEHARMONISEERDE INDELING EN ETIKETTERING
Tabel 3
```

### eu-clp-regulation-1272-2008 p-fe96d6f8ff8916afbb7bc01f (context by lk-b7cd9ab9-a012-4bfc-a624-98285cb4ed79)

```text
Pictogram (1) | Gevarenklasse en gevarencategorie (2)
GHS08 [image: image] | Sectie 3.4 ►M2 Sensibilisatie van de luchtwegen, gevarencategorieën 1, 1A en 1B ◄ Sectie 3.5 Mutageen in geslachtscellen, gevarencategorieën 1A, 1B en 2 Sectie 3.6 Kankerverwekkend, gevarencategorieën 1A, 1B, 2 Sectie 3.7 Voortplantingstoxiciteit, gevarencategorieën 1A, 1B, 2 Sectie 3.8 Specifieke doelorgaantoxiciteit (eenmalige blootstelling), gevarencategorieën 1 en 2 Sectie 3.9 Specifieke doelorgaantoxiciteit (herhaalde blootstelling), gevarencategorieën 1 en 2 Sectie 3.10 Aspiratiegevaar, gevarencategorie 1
2.5. Voor de volgende gezondheidsgevarencategorieën is geen pictogram vereist:
Sectie 3.7: voortplantingstoxiciteit, effecten op en via lactatie, aanvullende gevarencategorie.
3. DEEL 3: MILIEUGEVAREN
▼M4
3.1. Symbool: milieu
Pictogram (1) | Gevarenklasse en gevarencategorie (2)
GHS09 [image: image] | Sectie 4.1 Gevaar voor het aquatisch milieu Categorie acute gevaren: Acuut 1 — Categorieën voor gevaar op lange termijn: chronisch 1, chronisch 2
Voor de volgende klassen en categorieën milieugevaren is geen pictogram vereist:
Sectie 4.1: Gevaar voor het aquatisch milieu, Categorieën voor gevaar op lange termijn: chronisch 3, chronisch 4.
▼M2
4. DEEL 4: VERDERE GEVAREN
4.1. Symbool: uitroepteken
Pictogram | Gevarenklasse en gevarencategorie
(1) | (2)
GHS07 [image: image] | Sectie 5.1 Gevaar voor de ozonlaag, gevarencategorie 1
▼B
BIJLAGE VI
Geharmoniseerde indeling en etikettering voor bepaalde gevaarlijke stoffen
```

### eu-clp-regulation-1272-2008 p-9293e0dff69ca68bbf12b1a6 (cited by lk-b7cd9ab9-a012-4bfc-a624-98285cb4ed79)

```text
▼M15
Deel 1 van deze bijlage is een inleiding tot de lijst van geharmoniseerde indelingen en etiketteringen, inclusief de bij elke vermelding opgenomen gegevens en bijbehorende indelingen en gevarenaanduidingen in tabel 3.
In deel 2 van deze bijlage worden algemene beginselen vastgesteld voor de voorbereiding van dossiers om geharmoniseerde indelingen en etiketteringen van stoffen op het niveau van de Unie voor te stellen en te verantwoorden.
Deel 3 van deze bijlage bevat een lijst van gevaarlijke stoffen waarvoor een geharmoniseerde indeling en etikettering op het niveau van de Unie zijn vastgelegd. In tabel 3 zijn de indeling en etikettering gebaseerd op de criteria in bijlage I bij deze verordening.
▼B
1. DEEL 1: INLEIDING TOT DE LIJST VAN GEHARMONISEERDE INDELINGEN EN ETIKETTERINGEN
1.1. Bij elke vermelding opgenomen gegevens
1.1.1. Nummering van de vermeldingen en identificatie van stoffen
1.1.1.1. Catalogusnummers
De vermeldingen in deel 3 zijn gerangschikt aan de hand van het atoomnummer van het element dat het meest kenmerkend is voor de eigenschappen van deze stoffen. Organische stoffen zijn vanwege hun verscheidenheid in klassen onderverdeeld. Het catalogusnummer van elke stof bestaat uit een reeks cijfers in het formaat ABC-RST-VW-Y. ABC komt overeen met het atoomnummer van het meest kenmerkende element of de meest kenmerkende organische groep in het molecuul. RST is het volgnummer van de stof binnen de reeks stoffen met dezelfde code ABC. VW is een code voor de vorm waarin de stof wordt geproduceerd of op de markt gebracht. Y is het controlecijfer dat volgens de methode voor de tiencijferige ISBN-methode wordt berekend. Het staat vermeld in de kolom „indexnummer”.
1.1.1.2. EC-nummer
Het EC-nummer, d.w.z. EINECS, ELINCS of NLP, is het officiële nummer van de stof binnen de Europese Unie. Het EINECS-nummer kan worden verkregen van de Europese inventaris van bestaande chemische handelsstoffen (EINECS) ( 20 ). Het ELINCS-nummer kan worden verkregen van de Europese lijst van stoffen waarvan kennisgeving is gedaan (European List of Notified Chemical Substances) (met wijzigingen) (EUR 22543 EN, Bureau voor officiële publicaties der Europese Gemeenschappen, 2006, ISSN 1018-5593). Het NLP-nummer kan worden verkregen van de lijst „No-longer-polymers” (met wijzigingen) (Document, Bureau voor officiële publicaties der Europese Gemeenschappen, 1997, ISBN 92-827-8995-0). Het EC-nummer bestaat uit zeven cijfers in het formaat XXX-XXX-X, met als eerste nummer 200-001-8 (EINECS), 400-010-9 (ELINCS) en 500-001-0 (NLP). Het staat vermeld in de kolom „EC-nummer”.
1.1.1.3. CAS-nummer
Tevens wordt het CAS-nummer (het nummer van de Chemical Abstracts Service) vermeld om identificatie van de stof te vergemakkelijken. Er dient te worden opgemerkt dat voor de watervrije en gehydrateerde vormen van een stof hetzelfde EINECS-nummer wordt gebruikt, terwijl de CAS-nummers voor de watervrije en gehydrateerde vormen vaak verschillen. Het vermelde CAS-nummer is uitsluitend het nummer van de watervrije vorm en vormt derhalve niet altijd een even exacte beschrijving van de stof als het EINECS-nummer. Het staat vermeld in de kolom „CAS-nummer”.
1.1.1.4. ►M18 Chemische naam ◄
Gevaarlijke stoffen zijn zo veel mogelijk onder hun Iupac-naam opgenomen. Stoffen die in de EINECS-, ELINCS- of „No-longer-polymers”-lijst staan, zijn onder de in de desbetreffende lijst vermelde naam opgenomen. Andere namen, zoals gewone of gebruikelijke namen, zijn in sommige gevallen opgenomen. Gewasbeschermingsmiddelen en biociden zijn zo veel mogelijk onder hun ISO-naam opgenomen.
Verontreinigingen, additieven en bestanddelen met een lage concentratie worden meestal niet vermeld, tenzij zij belangrijk zijn voor de indeling van de stof.
Bij sommige stoffen wordt voor de zuiverheidsgraad een specifiek percentage vermeld. Stoffen met een hoger gehalte aan actief materiaal (bv. een organisch peroxide) dan dat percentage vallen niet onder de in deel 3 vermelde stof en kunnen andere gevaarlijke eigenschappen hebben (bv. ontploffingsgevaar), aan de hand waarvan zij moeten worden ingedeeld en geëtiketteerd.
Wanneer specifieke concentratiegrenzen worden opgegeven, gelden deze voor de vermelde stof of stoffen. Vooral wanneer het gaat om mengsels van stoffen of stoffen waarbij voor de zuiverheidsgraad een specifiek percentage is vermeld, gelden de grenswaarden voor de stof zoals in deel 3 beschreven, en niet voor de zuivere stof.
Onverminderd artikel 17, lid 2, moet voor stoffen die in deel 3 voorkomen een van de daar gegeven benamingen als naam van de stof op het etiket worden gebruikt. Voor sommige stoffen is tussen vierkante haken aanvullende informatie vermeld om identificatie van de stof te vergemakkelijken. Deze aanvullende informatie hoeft niet op het etiket te worden vermeld.
```

### eu-clp-regulation-1272-2008 p-f7cb615b726d8647631b3f87 (context by lk-b7cd9ab9-a012-4bfc-a624-98285cb4ed79)

```text
Voor sommige stoffen worden gegevens over verontreinigingen vermeld; in dat geval wordt de naam van de stof gevolgd door de tekst: „(met ≥ xx % verontreiniging)”. In dat geval maakt de informatie tussen haakjes deel uit van de naam en moet ook deze op het etiket worden vermeld.
1.1.1.5. Groepen stoffen
In een aantal gevallen zijn stoffen als groep in deel 3 opgenomen. In die gevallen gelden de indelings- en etiketteringsvoorschriften voor alle onder de beschrijving vallende stoffen.
In sommige gevallen zijn er indelings- en etiketteringsvoorschriften voor specifieke stoffen die onder de groepsvermelding zouden vallen. In dat geval wordt de stof apart in deel 3 vermeld en wordt aan de groepsvermelding de zin „tenzij elders in deze bijlage vermeld” toegevoegd.
In sommige gevallen kunnen bepaalde stoffen onder meer dan een groepsvermelding vallen. In dat geval moet de etikettering van de stof voldoen aan de etiketteringsvoorschriften voor beide groepsvermeldingen. Wanneer verschillende indelingen voor hetzelfde gevaar worden gegeven, wordt voor de strengste indeling gekozen.
Wanneer in deel 3 zouten zijn opgenomen (onder welke benaming dan ook), vallen zowel de watervrije als de gehydrateerde vormen hieronder, tenzij anders is vermeld.
EC- of CAS-nummers worden meestal niet vermeld voor mengsels van meer dan vier verschillende stoffen.
▼M15
1.1.2. Gegevens over de indeling en etikettering van elke stof in tabel 3
▼B
1.1.2.1. Codes voor de indeling
1.1.2.1.1. Gevarenklasse en categoriecode
De indeling van elke stof is gebaseerd op de criteria van bijlage I, overeenkomstig artikel 13, onder a), en aangegeven met een code voor de gevarenklasse en de categorie of categorieën/subklassen/soorten binnen die gevarenklasse.
De gevarenklasse en de categoriecodes voor elke gevarencategorie/subklasse/soort binnen een klasse staan vermeld in tabel 1.1.
▼C1
Tabel 1.1
Gevarenklasse | Gevarenklasse en categoriecode
Ontplofbaar | Unst. Expl. Expl. 1.1 Expl. 1.2 Expl. 1.3 Expl. 1.4 Expl. 1.5 Expl. 1.6
▼M19
Ontvlambare gassen | Flam. Gas 1A Flam. Gas 1B Flam. Gas 2 Pyr. Gas Chem. Unst. Gas A Chem. Unst. Gas B
```

### eu-clp-regulation-1272-2008 p-56a9c60914e1af4826c31190 (cited by lk-d32a58ba-be39-4eb6-84d0-41dafc1c2487, lk-ddf6f2cf-a305-4b72-a0b6-9aa4cb8716fa)

```text
053-002-00-9 | waterstofjodide | 233-109-9 | 10034-85-2 | Press. Gas Skin Corr. 1A | H314 | GHS04 GHS05 Dgr | H314 | | Skin Corr. 1A; H314: C ≥ 10 % Skin Corr. 1B; H314: 0,2 % ≤ C < 10 % Skin Irrit. 2; H315: 0,02 % ≤ C < 0,2 % Eye Irrit. 2; H319: 0,02 % ≤ C < 0,2 % STOT SE 3; H335: C ≥0,02 % | U5
053-002-01-6 | waterstofjodideoplossing … % | — | — | Skin Corr. 1B | H314 | GHS05 Dgr | | | Skin Corr. 1B; H314: C ≥ 25 % Skin Irrit. 2; H315: 10 % ≤ C < 25 % Eye Irrit. 2; H319: 10 % ≤ C < 25 % | B
053-003-00-4 | jodylbenzeen | — | 696-33-3 | Expl. **** | **** | **** | ****
053-004-00-X | calciumjodylbenzoaat | — | — | Expl. **** | **** | **** | **** | | | C
053-005-00-5 | (4-(1-methylethyl)fenyl)-(4-methylfenyl)jodonium-tetrakis(pentafluorfenyl)boraat(1–) | 422-960-3 | 178233-72-2 | Acute Tox. 4 * Acute Tox. 4 * STOT RE 2 * Aquatic Acute 1 Aquatic Chronic 1 | H312 H302 H373 ** H400 H410 | GHS08 GHS07 GHS09 Wng | H312 H302 H373 ** H410
056-001-00-1 | bariumperoxide | 215-128-4 | 1304-29-6 | Ox. Sol. 2 Acute Tox. 4 * Acute Tox. 4 * | H272 H332 H302 | GHS03 GHS07 Dgr | H272 H332 H302
056-002-00-7 | bariumzouten met uitzondering van bariumsulfaat, van zouten van 1-azo-2-hydroxynaftalenyl-arylsulfonzuur en van elders in deze bijlage vermelde zouten | — | — | Acute Tox. 4 * Acute Tox. 4 * | H332 H302 | GHS07 Wng | H332 H302 | | * | A1
056-003-00-2 | bariumcarbonaat | 208-167-3 | 513-77-9 | Acute Tox. 4 * | H302 | GHS07 Wng | H302
056-004-00-8 | bariumchloride | 233-788-1 | 10361-37-2 | Acute Tox. 3 * Acute Tox. 4 * | H301 H332 | GHS06 Dgr | H301 H332
▼M31
056-005-00-3 | bariumdiboortetraoxide | 237-222-4 | 13701-59-2 | Repr. 1B Acute Tox. 4 Acute Tox. 3 | H360FD H332 H301 | GHS08 GHS06 Dgr | H360FD H332 H301 | | inademing: ATE = 1,5 mg/L (stofdeeltjes of nevels) oraal: ATE = 100 mg/kg lg
▼M16
064-001-00-8 | gadolinium(III)sulfiet-trihydraat | 456-900-2 | 51285-81-5 | Aquatic Chronic 2 | H411 | GHS09 | H411
072-001-00-4 | hafnium-tetra-n-butoxide | 411-740-2 | 22411-22-9 | Eye Dam. 1 Skin Sens. 1 | H318 H317 | GHS05 GHS07 Dgr | H318 H317
074-001-00-X | hexanatrium-diwaterstof-dodecawolframaat | 412-770-9 | 12141-67-2 | Acute Tox. 4 * Eye Dam. 1 Aquatic Chronic 3 | H302 H318 H412 | GHS05 GHS07 Dgr | H302 H318 H412
074-002-00-5 | reactieproducten van wolfraamhexachloride met 2-methylpropaan-2-ol, nonylfenol en pentaan-2,4-dion | 408-250-6 | — | Flam. Liq. 2 Acute Tox. 4 * Skin Corr. 1B Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H225 H332 H314 H317 H400 H410 | GHS02 GHS05 GHS07 GHS09 Dgr | H225 H332 H314 H317 H410
076-001-00-5 | osmiumtetraoxide; osmiumzuur | 244-058-7 | 20816-12-0 | Acute Tox. 2 * Acute Tox. 1 Acute Tox. 2 * Skin Corr. 1B | H330 H310 H300 H314 | GHS06 GHS05 Dgr | H330 H310 H300 H314
078-001-00-0 | tetrachloroplatinaten, tenzij elders in deze bijlage vermeld | — | — | Acute Tox. 3 * Eye Dam. 1 Resp. Sens. 1 Skin Sens. 1 | H301 H318 H334 H317 | GHS06 GHS05 GHS08 Dgr | H301 H318 H334 H317 | | | A
078-002-00-6 | diammoniumtetrachloroplatinaat | 237-499-1 | 13820-41-2 | Acute Tox. 3 * Skin Irrit. 2 Eye Dam. 1 Resp. Sens. 1 Skin Sens. 1 | H301 H315 H318 H334 H317 | GHS06 GHS05 GHS08 Dgr | H301 H315 H318 H334 H317
078-003-00-1 | dinatriumtetrachloroplatinaat | 233-051-4 | 10026-00-3 | Acute Tox. 3 * Skin Irrit. 2 Eye Dam. 1 Resp. Sens. 1 Skin Sens. 1 | H301 H315 H318 H334 H317 | GHS06 GHS05 GHS08 Dgr | H301 H315 H318 H334 H317
```

### eu-clp-regulation-1272-2008 p-d7d0c19e82d84893d7ec086d (cited by lk-d32a58ba-be39-4eb6-84d0-41dafc1c2487, lk-ddf6f2cf-a305-4b72-a0b6-9aa4cb8716fa)

```text
078-004-00-7 | dikaliumtetrachloroplatinaat | 233-050-9 | 10025-99-7 | Acute Tox. 3 * Skin Irrit. 2 Eye Dam. 1 Resp. Sens. 1 Skin Sens. 1 | H301 H315 H318 H334 H317 | GHS06 GHS05 GHS08 Dgr | H301 H315 H318 H334 H317
078-005-00-2 | hexachloroplatinaten, tenzij elders in deze bijlage vermeld | — | — | Acute Tox. 3 * Eye Dam. 1 Resp. Sens. 1 Skin Sens. 1 | H301 H318 H334 H317 | GHS06 GHS05 GHS08 Dgr | H301 H318 H334 H317 | | | A
078-006-00-8 | dinatriumhexachloroplatinaat | 240-983-5 | 16923-58-3 | Acute Tox. 3 * Eye Dam. 1 Resp. Sens. 1 Skin Sens. 1 | H301 H318 H334 H317 | GHS06 GHS05 GHS08 Dgr | H301 H318 H334 H317
078-007-00-3 | dikaliumhexachloroplatinaat | 240-979-3 | 16921-30-5 | Acute Tox. 3 * Eye Dam. 1 Resp. Sens. 1 Skin Sens. 1 | H301 H318 H334 H317 | GHS06 GHS05 GHS08 Dgr | H301 H318 H334 H317
078-008-00-9 | diammoniumhexachloroplatinaat | 240-973-0 | 16919-58-7 | Acute Tox. 3 * Eye Dam. 1 Resp. Sens. 1 Skin Sens. 1 | H301 H318 H334 H317 | GHS06 GHS05 GHS08 Dgr | H301 H318 H334 H317
078-009-00-4 | hexachloroplatinazuur | 241-010-7 | 16941-12-1 | Acute Tox. 3 * Skin Corr. 1B Resp. Sens. 1 Skin Sens. 1 | H301 H314 H334 H317 | GHS06 GHS05 GHS08 Dgr | H301 H314 H334 H317
078-010-00-X | tetraämmineplatina(II)- waterstofcarbonaat | 426-730-3 | 123439-82-7 | Acute Tox. 4 * Eye Dam. 1 Aquatic Chronic 3 | H302 H318 H412 | GHS05 GHS07 Dgr | H302 H318 H412
078-011-00-5 | hydroxydisulfitoplatina(II)zuur | 423-310-1 | 61420-92-6 | Acute Tox. 4 * STOT RE 2 * Skin Corr. 1A Resp. Sens. 1 Skin Sens. 1 Aquatic Chronic 3 | H302 H373 H314 H334 H317 H412 | GHS05 GHS08 GHS07 Dgr | H302 H373 H314 H334 H317 H412
078-012-00-0 | platina(IV)nitraat/salpeterzuuroplossing | 432-400-1 | — | Skin Corr. 1A Aquatic Acute 1 Aquatic Chronic 1 | H314 H400 H410 | GHS05 GHS09 Dgr | H314 H410
080-001-00-0 | kwik | 231-106-7 | 7439-97-6 | Repr. 1B Acute Tox. 2 * STOT RE 1 Aquatic Acute 1 Aquatic Chronic 1 | H360D*** H330 H372** H400 H410 | GHS06 GHS08 GHS09 Dgr | H360D*** H330 H372** H410
080-002-00-6 | anorganische kwikverbindingen met uitzondering van kwik(II)sulfide, tenzij elders in deze bijlage vermeld | — | — | Acute Tox. 2 * Acute Tox. 1 Acute Tox. 2 * STOT RE 2 * Aquatic Acute 1 Aquatic Chronic 1 | H330 H310 H300 H373 ** H400 H410 | GHS06 GHS08 GHS09 Dgr | H330 H310 H300 H373 ** H410 | | * STOT RE 2; H373: C ≥ 0,1 % | A1
080-003-00-1 | dikwikdichloride; kwik(I)chloride; calomel | 233-307-5 | 10112-91-1 | Acute Tox. 4 * Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 Aquatic Acute 1 Aquatic Chronic 1 | H302 H319 H335 H315 H400 H410 | GHS07 GHS09 Wng | H302 H319 H335 H315 H410
080-004-00-7 | organische kwikverbindingen, tenzij elders in deze bijlage vermeld | — | — | Acute Tox. 2 * Acute Tox. 1 Acute Tox. 2 * STOT RE 2 * Aquatic Acute 1 Aquatic Chronic 1 | H330 H310 H300 H373 ** H400 H410 | GHS06 GHS08 GHS09 Dgr | H330 H310 H300 H373 ** H410 | | * STOT RE 2; H373: C ≥0,1 % | A1
080-005-00-2 | kwikdifulminaat; kwik(II)fulminaat; kwikfulminaat; knalkwik; slagkwik | 211-057-8 | 628-86-4 | Unst. Expl. Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * STOT RE 2 * Aquatic Acute 1 Aquatic Chronic 1 | H200 H331 H311 H301 H373 ** H400 H410 | GHS01 GHS06 GHS08 GHS09 Dgr | H200 H331 H311 H301 H373 ** H400 H410
080-005-01-X | kwikdifulminaat; kwik(II)fulminaat; kwikfulminaat; knalkwik; slagkwik [≥ 20 % flegmatisator] | 211-057-8 | 628-86-4 | Expl. 1.1 Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * STOT RE 2 * Aquatic Acute 1 Aquatic Chronic 1 | H201 H331 H311 H301 H373 ** H400 H410 | GHS01 GHS06 GHS08 GHS09 Dgr | H201 H331 H311 H301 H373 ** H400 H410
080-006-00-8 | dikwikdicyanideoxide; kwikoxycyanide | 215-629-8 | 1335-31-5 | Expl. 1.1 Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * STOT RE 2 Aquatic Acute 1 Aquatic Chronic 1 | H201 H331 H311 H301 H373** H400 H410 | GHS01 GHS06 GHS08 GHS09 Dgr | H201 H331 H311 H301 H373** H410
080-007-00-3 | dimethylkwik; [1] diëthylkwik [2] | 209-805-3 [1] 211-000-7 [2] | 593-74-8 [1] 627-44-1 [2] | Acute Tox. 2 * Acute Tox. 1 Acute Tox. 2 * STOT RE 2 * Aquatic Acute 1 Aquatic Chronic 1 | H330 H310 H300 H373 ** H400 H410 | GHS06 GHS08 GHS09 Dgr | H330 H310 H300 H373 ** H410 | | * STOT RE 2; H373: C ≥0,05 % | 1
080-008-00-9 | fenylkwiknitraat; [1] fenylkwikhydroxide; [2] basisch fenylkwiknitraat [3] | 200-242-9 [1] 202-866-7 [2] -[3] | 55-68-5 [1] 100-57-2 [2] 8003-05-2 [3] | Acute Tox. 3 * STOT RE 1 Skin Corr. 1B Aquatic Acute 1 Aquatic Chronic 1 | H301 H372 ** H314 H400 H410 | GHS06 GHS08 GHS05 GHS09 Dgr | H301 H372 ** H314 H410
080-009-00-4 | 2-methoxyethylkwikchloride | 204-659-7 | 123-88-6 | Acute Tox. 3 * STOT RE 1 Skin Corr. 1B Aquatic Acute 1 Aquatic Chronic 1 | H301 H372 ** H314 H400 H410 | GHS06 GHS08 GHS05 GHS09 Dgr | H301 H372 ** H314 H410
080-010-00-X | kwikdichloride; kwik(II)chloride | 231-299-8 | 7487-94-7 | Muta. 2 Repr. 2 Acute Tox. 2 * STOT RE 1 Skin Corr. 1B Aquatic Acute 1 Aquatic Chronic 1 | H341 H361f*** H300 H372** H314 H400 H410 | GHS06 GHS05 GHS08 GHS09 Dgr | H341 H361f*** H300 H372** H314 H410
```

### eu-clp-regulation-1272-2008 p-77162c2f852fa4276dc7b85b (context by lk-d32a58ba-be39-4eb6-84d0-41dafc1c2487)

```text
080-011-00-5 | fenylkwikacetaat | 200-532-5 | 62-38-4 | Acute Tox. 3 * STOT RE 1 Skin Corr. 1B Aquatic Acute 1 Aquatic Chronic 1 | H301 H372 ** H314 H400 H410 | GHS06 GHS08 GHS05 GHS09 Dgr | H301 H372 ** H314 H410
▼M22
080-012-00-0 | methylkwikchloride | 204-064-2 | 115-09-3 | Carc. 2 Repr. 1A Lact. Acute Tox. 2 Acute Tox. 2 Acute Tox. 2 STOT RE 1 Aquatic Acute 1 Aquatic Chronic 1 | H351 H360Df H362 H330 H310 H300 H372 (zenuwstelsel, nieren) H400 H410 | GHS08 GHS06 GHS09 Dgr | H351 H360Df H362 H330 H310 H300 H372 (zenuwstelsel, nieren) H410 | | inademing: ATE = 0,05 mg/l (stofdeeltjes of nevel) via de huid: ATE = 50 mg/kg lichaamsgewicht oraal: ATE = 5 mg/kg lichaamsgewicht | 1
▼M16
081-001-00-3 | thallium | 231-138-1 | 7440-28-0 | Acute Tox. 2 * Acute Tox. 2 * STOT RE 2 * Aquatic Chronic 4 | H330 H300 H373 ** H413 | GHS06 GHS08 Dgr | H330 H300 H373 ** H413
081-002-00-9 | thalliumverbindingen, tenzij elders in deze bijlage vermeld | — | — | Acute Tox. 2 * Acute Tox. 2 * STOT RE 2 * Aquatic Chronic 2 | H330 H300 H373 ** H411 | GHS06 GHS08 GHS09 Dgr | H330 H300 H373 ** H411 | | | A
081-003-00-4 | dithalliumsulfaat; thalliumsulfaat | 231-201-3 | 7446-18-6 | Acute Tox. 2 * STOT RE 1 Skin Irrit. 2 Aquatic Chronic 2 | H300 H372 ** H315 H411 | GHS06 GHS08 GHS09 Dgr | H300 H372 ** H315 H411
082-001-00-6 | loodverbindingen, tenzij elders in deze bijlage vermeld | — | — | Repr. 1A Acute Tox. 4 * Acute Tox. 4 * STOT RE 2 * Aquatic Acute 1 Aquatic Chronic 1 | H360Df H332 H302 H373 ** H400 H410 | GHS08 GHS07 GHS09 Dgr | H360Df H332 H302 H373 ** H410 | | Repr.2 H361f: C ≥ 2,5 % * STOT RE 2; H373: C ≥0,5 % | A1
082-002-00-1 | loodalkylen | — | — | Repr. 1A Acute Tox. 2 * Acute Tox. 1 Acute Tox. 2 * STOT RE 2 * Aquatic Acute 1 Aquatic Chronic 1 | H360Df H330 H310 H300 H373 ** H400 H410 | GHS06 GHS08 GHS09 Dgr | H360Df H330 H310 H300 H373 ** H410 | | Repr.1A; H360D: C≥ 0,1 % * STOT RE 2; H373: C ≥0,05 % | A1
082-003-00-7 | looddiazide; loodazide | 236-542-1 | 13424-46-9 | Unst. Expl. Repr. 1A Acute Tox. 4 * Acute Tox. 4 * STOT RE 2 * Aquatic Acute 1 Aquatic Chronic 1 | H200 H360Df H332 H302 H373 ** H400 H410 | GHS01 GHS08 GHS07 GHS09 Dgr | H200 H360Df H332 H302 H373 ** H410 | | | 1
082-003-01-4 | looddiazide; loodazide [≥ 20 % flegmatisator] | 236-542-1 | 13424-46-9 | Expl. 1.1 Repr. 1A Acute Tox. 4 * Acute Tox. 4 * STOT RE 2 * Aquatic Acute 1 Aquatic Chronic 1 | H201 H360Df H332 H302 H373 ** H400 H410 | GHS01 GHS08 GHS07 GHS09 Dgr | H201 H360Df H332 H302 H373 ** H410 | | | 1
082-004-00-2 | loodchromaat | 231-846-0 | 7758-97-6 | Carc. 1B Repr. 1A STOT RE 2 Aquatic Acute 1 Aquatic Chronic 1 | H350 H360Df H373** H400 H410 | GHS08 GHS09 Dgr | H350 H360Df H373** H410 | | | 1
082-005-00-8 | looddi(acetaat) | 206-104-4 | 301-04-2 | Repr. 1A STOT RE 2 * Aquatic Acute 1 Aquatic Chronic 1 | H360Df H373 ** H400 H410 | GHS08 GHS09 Dgr | H360Df H373 ** H410 | | | 1
082-006-00-3 | triloodbis(orthofosfaat) | 231-205-5 | 7446-27-7 | Repr. 1A STOT RE 2 * Aquatic Acute 1 Aquatic Chronic 1 | H360Df H373 ** H400 H410 | GHS08 GHS09 Dgr | H360Df H373 ** H410 | | | 1
082-007-00-9 | loodacetaat, basisch | 215-630-3 | 1335-32-6 | Carc. 2 Repr. 1A STOT RE 2 * Aquatic Acute 1 Aquatic Chronic 1 | H351 H360Df H373 ** H400 H410 | GHS08 GHS09 Dgr | H351 H360Df H373 ** H410 | | | 1
082-008-00-4 | lood(II)methaansulfonaat | 401-750-5 | 17570-76-2 | Repr. 1A Acute Tox. 4 * Acute Tox. 4 * STOT RE 2 * Skin Irrit. 2 Eye Dam. 1 | H360Df H332 H302 H373 ** H315 H318 | GHS08 GHS05 GHS07 Dgr | H360Df H332 H302 H373 ** H315 H318 | | | 1
082-009-00-X | loodsulfochromaat geel; C.I. Pigment Yellow 34; [Deze stof staat beschreven in de Colour Index onder het Colour Index Constitution Number, C.I. 77603.] | 215-693-7 | 1344-37-2 | Carc. 1B Repr. 1A STOT RE 2 Aquatic Acute 1 Aquatic Chronic 1 | H350 H360Df H373** H400 H410 | GHS08 GHS09 Dgr | H350 H360Df H373** H410 | | | 1
082-010-00-5 | loodchromaatmolybdaatsulfaat rood; C.I. Pigment Red 104; [Deze stof staat beschreven in de Colour Index onder het Colour Index Constitution Number, C.I. 77605.] | 235-759-9 | 12656-85-8 | Carc. 1B Repr. 1A STOT RE 2 Aquatic Acute 1 Aquatic Chronic 1 | H350 H360Df H373** H400 H410 | GHS08 GHS09 Dgr | H350 H360Df H373** H410 | | | 1
082-011-00-0 | lood(II)waterstofarsenaat | 232-064-2 | 7784-40-9 | Carc. 1A Repr. 1A Acute Tox. 3 * Acute Tox. 3 * STOT RE 2 * Aquatic Acute 1 Aquatic Chronic 1 | H350 H360Df H331 H301 H373 ** H400 H410 | GHS06 GHS08 GHS09 Dgr | H350 H360Df H331 H301 H373 ** H410 | | | 1
082-012-00-6 | bromide/chloride/fluoride/jodide van barium/calcium/cesium/lood/samarium/strontium, europium-gedoteerd | 431-780-4 | 199876-46-5 | Acute Tox. 4 * STOT RE 2 * Aquatic Chronic 2 | H302 H373** H411 | GHS08 GHS07 GHS09 Wng | H302 H373** H411
```

### eu-clp-regulation-1272-2008 p-0ad60925a15c7cbbb290abae (context by lk-ddf6f2cf-a305-4b72-a0b6-9aa4cb8716fa)

```text
050-031-00-9 | dioctyltindilauraat; [1] stannaan, dioctyl-, bis(kokos-acyloxy)derivaten [2] | 222-883-3 [1] 293-901-5 [2] | 3648-18-8 [1] 91648-39-4 [2] | Repr. 1B STOT RE 1 | H360D H372 (immuunsysteem) | GHS08 Dgr | H360D H372 (immuunsysteem)
▼M31
050-032-00-4 | dibutyltinbis(2-ethylhexanoaat) | 220-481-2 | 2781-10-4 | Muta. 2 Repr. 1B STOT RE 1 | H341 H360FD H372 (immuunsysteem) | GHS08 Dgr | H341 H360FD H372 (immuunsysteem)
050-033-00-X | dibutyltindi(acetaat) | 213-928-8 | 1067-33-0 | Muta. 2 Repr. 1B STOT RE 1 | H341 H360FD H372 (immuunsysteem) | GHS08 Dgr | H341 H360FD H372 (immuunsysteem)
▼M35
050-034-00-5 | dibutyltinmaleaat | 201-077-5 | 78-04-6 | Muta. 2 Repr. 1B Acute Tox. 2 Acute Tox. 4 STOT RE 1 Skin Corr. 1 Eye Dam. 1 | H341 H360FD H330 H302 H372 (immuunsysteem) H314 H318 | GHS08 GHS06 GHS05 Dgr | H341 H360FD H330 H302 H372 (immuunsysteem) H314 | | inademing: ATE = 0,317 mg/l (stofdeeltjes of nevels) oraal: ATE = 510 mg/kg lg
050-035-00-0 | dibutyltinoxide | 212-449-1 | 818-08-6 | Muta. 2 Repr. 1B Acute Tox. 3 STOT RE 1 Skin Irrit. 2 Eye Dam. 1 | H341 H360FD H301 H372 (immuunsysteem) H315 H318 | GHS08 GHS06 GHS05 Dgr | H341 H360FD H301 H372 (immuunsysteem) H315 H318 | | oraal: ATE = 170 mg/kg lg
▼M16
051-001-00-8 | antimoontrichloride | 233-047-2 | 10025-91-9 | Skin Corr. 1B Aquatic Chronic 2 | H314 H411 | GHS05 GHS09 Dgr | H314 H411 | | STOT SE3; H335: C ≥ 5 %
051-002-00-3 | antimoonpentachloride | 231-601-8 | 7647-18-9 | Skin Corr. 1B Aquatic Chronic 2 | H314 H411 | GHS05 GHS09 Dgr | H314 H411 | | STOT SE 3; H335: C ≥ 5 %
051-003-00-9 | antimoonverbindingen met uitzondering van het tetroxide (Sb2O4), van het pentoxide (Sb2O5), van het trisulfide (Sb2S3) en van het pentasulfide (Sb2S5), tenzij elders in deze bijlage vermeld | — | — | Acute Tox. 4 * Acute Tox. 4 * Aquatic Chronic 2 | H332 H302 H411 | GHS07 GHS09 Wng | H332 H302 H411 | | * | A1
051-004-00-4 | antimoontrifluoride | 232-009-2 | 7783-56-4 | Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * Aquatic Chronic 2 | H331 H311 H301 H411 | GHS06 GHS09 Dgr | H331 H311 H301 H411
051-005-00-X | diantimoontrioxide | 215-175-0 | 1309-64-4 | Carc. 2 | H351 | GHS08 Wng | H351
051-006-00-5 | difenyl(4-fenylthiofenyl)sulfoniumhexafluoroantimonaat | 403-500-0 | — | Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H317 H400 H410 | GHS07 GHS09 Wng | H317 H410
051-007-00-0 | bis(4-dodecylfenyl)jodoniumhexafluoroantimonaat | 404-420-9 | 71786-70-4 | Skin Sens. 1 Aquatic Chronic 3 | H317 H412 | GHS07 Wng | H317 H412
▼M31
052-001-00-0 | telluur | 236-813-4 | 13494-80-9 | Repr. 1B Lact. | H360Df H362 | GHS08 Dgr | H360Df H362
052-002-00-6 | telluurdioxide | 231-193-1 | 7446-07-3 | Repr. 1B Lact. | H360Df H362 | GHS08 Dgr | H360Df H362
▼M16
053-001-00-3 | jood | 231-442-4 | 7553-56-2 | Acute Tox. 4 * Acute Tox. 4 * Aquatic Acute 1 | H332 H312 H400 | GHS07 GHS09 Wng | H332 H312 H400
```

### eu-clp-regulation-1272-2008 p-d0494d9ac4fd4a532938c27c (context by lk-e2c34b72-116c-4111-8a09-9c741ba5d8d1)

```text
030-005-00-3 | diamminediisocyanatozink | 401-610-3 | — | Acute Tox. 4 * Eye Dam. 1 Resp. Sens. 1 Skin Sens. 1 Aquatic Acute 1 | H302 H318 H334 H317 H400 | GHS05 GHS08 GHS07 GHS09 Dgr | H302 H318 H334 H317 H400
030-006-00-9 | zinksulfaat (gehydrateerd) (mono-, hexa- en heptahydraat); [1] zinksulfaat (watervrij) [2] | 231-793-3 [1] 231-793-3 [2] | 7446-19-7 [1] 7733-02-0 [2] | Acute Tox. 4 * Eye Dam. 1 Aquatic Acute 1 Aquatic Chronic 1 | H302 H318 H400 H410 | GHS05 GHS07 GHS09 Dgr | H302 H318 H410
030-007-00-4 | bis(3,5-di-tert-butylsalicylato-O 1,O 2)zink | 403-360-0 | 42405-40-3 | Flam. Sol. 1 Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H228 H302 H400 H410 | GHS02 GHS07 GHS09 Dgr | H228 H302 H410 | | | T
030-008-00-X | hydroxo(2-(benzeensulfonamido)benzoato)zink(II) | 403-750-0 | 113036-91-2 | Acute Tox. 4 * Aquatic Chronic 2 | H332 H411 | GHS07 GHS09 Wng | H332 H411
030-009-00-5 | zink-bis(4-(n-octyloxycarbonylamino)salicylaat)-dihydraat | 417-130-2 | — | Eye Dam. 1 Aquatic Chronic 2 | H318 H411 | GHS05 GHS09 Dgr | H318 H411
030-010-00-0 | 2-dodec-1-enylbutaandizuur, 4-methylester zinkzout | 430-740-3 | — | Aquatic Chronic 2 | H411 | GHS09 | H411
030-011-00-6 | trizinkbis(orthofosfaat) | 231-944-3 | 7779-90-0 | Aquatic Acute 1 Aquatic Chronic 1 | H400 H410 | GHS09 Wng | H410
030-012-00-1 | aluminium-magnesium-zink-carbonaat-hydroxide | 423-570-6 | 169314-88-9 | Aquatic Chronic 4 | H413 | | H413
030-013-00-7 | zinkoxide | 215-222-5 | 1314-13-2 | Aquatic Acute 1 Aquatic Chronic 1 | H400 H410 | GHS09 Wng | H410
030-015-00-8 | tetrazink(2+)bis(hexacyanokobalt(3+))diacetaat | 440-060-9 | — | Aquatic Chronic 2 | H411 | GHS09 | H411
▼M11
031-001-00-4 | galliumarsenide | 215-114-8 | 1303-00-0 | Repr. 1B Carc. 1B STOT RE 1 | H360F H350 H372 (ademhalingssysteem en hematopoëtisch systeem) | GHS08 Dgr | H360F H350 H372 (ademhalingssysteem en hematopoëtisch systeem)
▼M16
033-001-00-X | arseen | 231-148-6 | 7440-38-2 | Acute Tox. 3 * Acute Tox. 3 * Aquatic Acute 1 Aquatic Chronic 1 | H331 H301 H400 H410 | GHS06 GHS09 Dgr | H331 H301 H410
033-002-00-5 | arseenverbindingen, tenzij elders in deze bijlage vermeld | — | — | Acute Tox. 3 * Acute Tox. 3 * Aquatic Acute 1 Aquatic Chronic 1 | H331 H301 H400 H410 | GHS06 GHS09 Dgr | H331 H301 H410 | | * | A1
033-003-00-0 | diarseentrioxide; arseentrioxide | 215-481-4 | 1327-53-3 | Carc. 1A Acute Tox. 2 * Skin Corr. 1B Aquatic Acute 1 Aquatic Chronic 1 | H350 H300 H314 H400 H410 | GHS06 GHS08 GHS05 GHS09 Dgr | H350 H300 H314 H410
033-004-00-6 | diarseenpentaoxide; arseenpentaoxide; arseenoxide | 215-116-9 | 1303-28-2 | Carc. 1A Acute Tox. 3 * Acute Tox. 3 * Aquatic Acute 1 Aquatic Chronic 1 | H350 H331 H301 H400 H410 | GHS06 GHS08 GHS09 Dgr | H350 H331 H301 H410
033-005-00-1 | arseenzuur en zouten daarvan, tenzij elders in deze bijlage vermeld | — | — | Carc. 1A Acute Tox. 3 * Acute Tox. 3 * Aquatic Acute 1 Aquatic Chronic 1 | H350 H331 H301 H400 H410 | GHS06 GHS08 GHS09 Dgr | H350 H331 H301 H410 | | | A
033-006-00-7 | arsine | 232-066-3 | 7784-42-1 | Flam. Gas 1 Press. Gas Acute Tox. 2 * STOT RE 2 * Aquatic Acute 1 Aquatic Chronic 1 | H220 H330 H373 ** H400 H410 | GHS02 GHS04 GHS06 GHS08 GHS09 Dgr | H220 H330 H373 ** H410 | | | U
033-007-00-2 | tert-butylarsine | 423-320-6 | 4262-43-5 | Pyr. Liq. 1 Acute Tox. 2 * | H250 H330 | GHS02 GHS06 Dgr | H250 H330
```

### eu-clp-regulation-1272-2008 p-4600ade59813e454d9e494d6 (cited by lk-e2c34b72-116c-4111-8a09-9c741ba5d8d1)

```text
034-001-00-2 | seleen | 231-957-4 | 7782-49-2 | Acute Tox. 3 * Acute Tox. 3 * STOT RE 2 * Aquatic Chronic 4 | H331 H301 H373 ** H413 | GHS06 GHS08 Dgr | H331 H301 H373 ** H413
034-002-00-8 | seleenverbindingen met uitzondering van cadmiumsulfoselenide, tenzij elders in deze bijlage vermeld | — | — | Acute Tox. 3 * Acute Tox. 3 * STOT RE 2 Aquatic Acute 1 Aquatic Chronic 1 | H331 H301 H373** H400 H410 | GHS06 GHS08 GHS09 Dgr | H331 H301 H373** H410 | | | A
034-003-00-3 | natriumseleniet | 233-267-9 | 10102-18-8 | Acute Tox. 2 * Acute Tox. 3 * Skin Sens. 1 Aquatic Chronic 2 | H300 H331 H317 H411 | GHS06 GHS09 Dgr | H300 H331 H317 H411 | EUH031
035-001-00-5 | broom | 231-778-1 | 7726-95-6 | Acute Tox. 2 * Skin Corr. 1A Aquatic Acute 1 | H330 H314 H400 | GHS06 GHS05 GHS09 Dgr | H330 H314 H400
035-002-00-0 | waterstofbromide | 233-113-0 | 10035-10-6 | Press. Gas Skin Corr. 1A STOT SE 3 | H314 H335 | GHS04 GHS05 GHS07 Dgr | H314 H335 | | | U
035-002-01-8 | waterstofbromideoplossing … % | — | — | Skin Corr. 1B STOT SE 3 | H314 H335 | GHS05 GHS07 Dgr | H314 H335 | | Skin Corr. 1B; H314: C ≥ 40 % Skin Irrit. 2; H315: 10 % ≤ C < 40 % Eye Irrit. 2; H319: 10 % ≤ C < 40 % STOT SE 3; H335: C ≥ 10 % | B
035-003-00-6 | kaliumbromaat | 231-829-8 | 7758-01-2 | Ox. Sol. 1 Carc. 1B Acute Tox. 3 * | H271 H350 H301 | GHS03 GHS06 GHS08 Dgr | H271 H350 H301
035-004-00-1 | 2-hydroxyethylammoniumperbromide | 407-440-6 | — | Ox. Sol. 2 **** Acute Tox. 4 * Skin Corr. 1A Skin Sens. 1 Aquatic Acute 1 | H272 H302 H314 H317 H400 | GHS03 GHS05 GHS07 GHS09 Dgr | H272 H302 H314 H317 H400
▼M31
035-005-00-7 | ammoniumbromide | 235-183-8 | 12124-97-9 | Repr. 1B Lact. STOT SE 3 STOT RE 1 Eye Irrit. 2 | H360FD H362 H336 H372 (zenuwstelsel) H319 | GHS08 GHS07 Dgr | H360FD H362 H336 H372 (zenuwstelsel) H319
▼M16
040-001-00-3 | zirkoniumpoeder (pyrofoor) | 231-176-9 | 7440-67-7 | Water-react. 1 Pyr. Sol. 1 | H260 H250 | GHS02 Dgr | H260 H250 | | | T
040-002-00-9 | zirkoniumpoeder, droog (niet-pyrofoor) | — | — | Self-heat. 1 | H251 | GHS02 Dgr | H251 | | | T
040-003-00-4 | reactieproduct van 3,5-di-tert-butylsalicylzuur en zirkoniumoxychloride, gedehydreerd, basisch Zr: DTBS = 1,0: 1,0 tot en met 1.0: 1,5 | 430-610-6 | 226996-19-6 | Aquatic Acute 1 Aquatic Chronic 1 | H400 H410 | GHS09 Wng | H410
042-001-00-9 | molybdeentrioxide | 215-204-7 | 1313-27-5 | Carc. 2 Eye Irrit. 2 STOT SE 3 | H351 H319 H335 | GHS08 GHS07 Wng | H351 H319 H335
042-002-00-4 | tetrakis(dimethylditetradecylammonium)hexa-μ-oxotetra-μ3-oxodi-μ5-oxotetradecaoxoöctamolybdaat(4–) | 404-760-8 | 117342-25-3 | Acute Tox. 3 * Eye Dam. 1 | H331 H318 | GHS06 GHS05 Dgr | H331 H318
042-003-00-X | tetrakis(trimethylhexadecylammonium)hexa-μ-oxotetra-μ3-oxodi-μ5-oxotetradecaoxoöctamolybdaat(4–) | 404-860-1 | 116810-46-9 | Flam. Sol. 1 Eye Dam. 1 Aquatic Acute 1 Aquatic Chronic 1 | H228 H318 H400 H410 | GHS02 GHS05 GHS09 Dgr | H228 H318 H410 | | | T
042-004-00-5 | reactieproduct van ammoniummolybdaat en C12-C24-gediëthoxyleerd alkylamine (1:5-1:3) | 412-780-3 | — | Skin Irrit. 2 Skin Sens. 1 Aquatic Chronic 2 | H315 H317 H411 | GHS07 GHS09 Wng | H315 H317 H411
042-005-00-0 | reactiemassa van: mono- en diglycerolen van canolaolie; canolaoliezuuramide van N-[3-(tridecyloxy)propyl]-1,3-propaandiamine, vertakt N,N-diorganodithiocarbamaatmolybdeencomplex | 434-240-6 | — | Skin Sens. 1 Aquatic Chronic 2 | H317 H411 | GHS07 GHS09 Wng | H317 H411
046-001-00-X | tetraämminepalladium(II)waterstofcarbonaat | 425-270-0 | 134620-00-1 | Acute Tox. 4 * STOT RE 2 * Eye Dam. 1 Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H302 H373** H318 H317 H400 H410 | GHS05 GHS08 GHS07 GHS09 Dgr | H302 H373** H318 H317 H410
```

### eu-clp-regulation-1272-2008 p-28fe0b25061c460bb1f0c89f (context by lk-e2c34b72-116c-4111-8a09-9c741ba5d8d1)

```text
047-001-00-2 | zilvernitraat | 231-853-9 | 7761-88-8 | Ox. Sol. 2 Skin Corr. 1B Aquatic Acute 1 Aquatic Chronic 1 | H272 H314 H400 H410 | GHS03 GHS05 GHS09 Dgr | H272 H314 H410
047-002-00-8 | polyfosforzuur, koper-, natrium-, magnesium-, calcium-, zilver- en zinkzout | 416-850-4 | — | Aquatic Acute 1 Aquatic Chronic 1 | H400 H410 | GHS09 Wng | H410
▼M15
047-003-00-3 | zilverzinkzeoliet (zeoliet, type LTA, oppervlakte gewijzigd met zilver- en zinkionen) [Deze rubriek betreft zeoliet van het type LTA (Linde-type A) waarvan de oppervlakte is gewijzigd met zowel zilver- als zinkionen met de gehalten Ag+ 0,5 % — 6 %, Zn2 + 5 % — 16 %, en eventueel met fosfor, NH4+, mg2+ en/of Ca2+, telkens < 3 %] | — | 130328-20-0 | Repr. 2 Skin Irrit. 2 Eye Dam. 1 Aquatic Acute 1 Aquatic Chronic 1 | H361d H315 H318 H400 H410 | GHS08 GHS05 GHS09 Dgr | H361d H315 H318 H410 | | M = 100 M = 100
▼M36
047-004-00-9 | massief zilver: [deeltjesdiameter ≥ 1 mm] | 231-131-3 | 7440-22-4 | Repr. 2 STOT RE 2 | H361f H373 (zenuwstelsel) | GHS08 Wng | H361f H373 (zenuwstelsel)
047-005-00-4 | zilverpoeder: [deeltjesdiameter > 100 nm < 1 mm] | 231-131-3 | 7440-22-4 | Repr. 2 STOT RE 2 Aquatic Acute 1 Aquatic Chronic 1 | H361f H373 (zenuwstelsel) H400 H410 | GHS08 GHS09 Wng | H361f H373 (zenuwstelsel) H410 | | M = 10 M = 10
047-006-00-X | nanozilver: [deeltjesdiameter > 1 nm ≤ 100 nm] | 231-131-3 | 7440-22-4 | Repr. 2 STOT RE 2 Aquatic Acute 1 Aquatic Chronic 1 | H361f H373 (zenuwstelsel) H400 H410 | GHS08 GHS09 Wng | H361f H373 (zenuwstelsel) H410 | | M = 1 000 M = 1 000
▼M16
048-001-00-5 | cadmiumverbindingen met uitzondering van cadmiumsulfoselenide (xCdS.yCdSe), van reactiemassa van cadmiumsulfide met zinksulfide (xCdS.yZnS) en van reactiemassa van cadmiumsulfide met kwiksulfide (xCdS.yHgS), tenzij elders in deze bijlage vermeld | — | — | Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H332 H312 H302 H400 H410 | GHS07 GHS09 Wng | H332 H312 H302 H410 | | * | A1
048-002-00-0 | cadmium (niet-pyrofoor); [1] cadmiumoxide (niet-pyrofoor) [2] | 231-152-8 [1] 215-146-2 [2] | 7440-43-9 [1] 1306-19-0 [2] | Carc. 1B Muta. 2 Repr. 2 Acute Tox. 2 * STOT RE 1 Aquatic Acute 1 Aquatic Chronic 1 | H350 H341 H361fd H330 H372 ** H400 H410 | GHS06 GHS08 GHS09 Dgr | H350 H341 H361fd H330 H372 ** H410
048-003-00-6 | cadmiumdiformiaat; cadmiumformiaat | 224-729-0 | 4464-23-7 | Acute Tox. 3 * Acute Tox. 3 * Carc. 2 STOT RE 2 * Aquatic Acute 1 Aquatic Chronic 1 | H331 H301 H351 H373 ** H400 H410 | GHS06 GHS08 GHS09 Dgr | H331 H301 H351 H373 ** H410 | | * STOT RE 2; H373: C ≥0,25 %
048-004-00-1 | cadmiumcyanide | 208-829-1 | 542-83-6 | Acute Tox. 2 * Acute Tox. 1 Acute Tox. 2 * Carc. 2 STOT RE 2 * Aquatic Acute 1 Aquatic Chronic 1 | H330 H310 H300 H351 H373 ** H400 H410 | GHS06 GHS08 GHS09 Dgr | H330 H310 H300 H351 H373 ** H410 | EUH032 | STOT RE 2; H373: C ≥0,1 % EUH032:C≥1 %
048-005-00-7 | cadmiumhexafluorosilicaat(2–); cadmiumfluorosilica | 241-084-0 | 17010-21-8 | Acute Tox. 3 * Acute Tox. 3 * Carc. 2 STOT RE 2 * Aquatic Acute 1 Aquatic Chronic 1 | H331 H301 H351 H373 ** H400 H410 | GHS06 GHS08 GHS09 Dgr | H331 H301 H351 H373 ** H410 | | * STOT RE 2; H373: C ≥0,1 %
048-006-00-2 | cadmiumfluoride | 232-222-0 | 7790-79-6 | Carc. 1B Muta. 1B Repr. 1B Acute Tox. 2 * Acute Tox. 3 * STOT RE 1 Aquatic Acute 1 Aquatic Chronic 1 | H350 H340 H360FD H330 H301 H372 ** H400 H410 | GHS06 GHS08 GHS09 Dgr | H350 H340 H360FD H330 H301 H372 ** H410 | | Carc. 1B; H350: C ≥ 0,01 % * oral STOT RE 1; H372: C ≥ 7 % STOT RE 2: 0,1 % ≤ C <7 %
048-007-00-8 | cadmiumjodide | 232-223-6 | 7790-80-9 | Acute Tox. 3 * Acute Tox. 3 * Carc. 2 STOT RE 2 * Aquatic Acute 1 Aquatic Chronic 1 | H331 H301 H351 H373 ** H400 H410 | GHS06 GHS08 GHS09 Dgr | H331 H301 H351 H373 ** H410 | | * STOT RE 2; H373: C ≥ 0,1 %
048-008-00-3 | cadmiumchloride | 233-296-7 | 10108-64-2 | Carc. 1B Muta. 1B Repr. 1B Acute Tox. 2 * Acute Tox. 3 * STOT RE 1 Aquatic Acute 1 Aquatic Chronic 1 | H350 H340 H360FD H330 H301 H372 ** H400 H410 | GHS06 GHS08 GHS09 Dgr | H350 H340 H360FD H330 H301 H372 ** H410 | | Carc. 1B; H350: C ≥ 0,01 % * oral STOT RE 1; H372: C ≥ 7 % STOT RE 2; H373: 0,1 % ≤ C < 7 %
048-009-00-9 | cadmiumsulfaat | 233-331-6 | 10124-36-4 | Carc. 1B Muta. 1B Repr. 1B Acute Tox. 2 * Acute Tox. 3 * STOT RE 1 Aquatic Acute 1 Aquatic Chronic 1 | H350 H340 H360FD H330 H301 H372 ** H400 H410 | GHS06 GHS08 GHS09 Dgr | H350 H340 H360FD H330 H301 H372 ** H410 | | Carc. 1B; H350: C ≥ 0,01 % * oral STOT RE 1; H372: C ≥ 7 % STOT RE 2; H373 0,1 % ≤ C < 7 %
048-010-00-4 | cadmiumsulfide | 215-147-8 | 1306-23-6 | Carc. 1B Muta. 2 Repr. 2 STOT RE 1 Acute Tox. 4 * Aquatic Chronic 4 | H350 H341 H361fd H372 ** H302 H413 | GHS08 GHS07 Dgr | H350 H341 H361fd H372 ** H302 H413 | | * STOT RE 1; H372: C ≥ 10 % STOT RE 2; H373: 0,1 % ≤ C < 10 % | 1
048-011-00-X | cadmium (pyrofoor) | 231-152-8 | 7440-43-9 | Pyr. Sol. 1 Carc. 1B Muta. 2 Repr. 2 Acute Tox. 2 * STOT RE 1 Aquatic Acute 1 Aquatic Chronic 1 | H250 H350 H341 H361fd H330 H372 ** H400 H410 | GHS02 GHS06 GHS08 GHS09 Dgr | H250 H350 H341 H361fd H330 H372 ** H410
```

### eu-clp-regulation-1272-2008 p-b95c6d8b01ccfc43f7cfd13e (context by lk-ec956ca8-f50a-4a30-a06e-df0c7088258e)

```text
▼M16
020-001-00-X | calcium | 231-179-5 | 7440-70-2 | Water-react. 2 | H261 | GHS02 Dgr | H261
020-002-00-5 | calciumcyanide | 209-740-0 | 592-01-8 | Acute Tox. 2 * Aquatic Acute 1 Aquatic Chronic 1 | H300 H400 H410 | GHS06 GHS09 Dgr | H300 H410 | EUH032
020-003-00-0 | reactiemassa van: dicalcium-(bis(2-hydroxy-5-tetrapropenylfenylmethyl)methylamine)dihydroxide; tricalcium-(tris(2-hydroxy-5-tetrapropenylfenylmethyl)methylamine)trihydroxide; poly[calcium-((2-hydroxy-5-tetrapropenylfenylmethyl)methylamine)hydroxide] | 420-470-4 | — | Eye Irrit. 2 Skin Irrit. 2 Skin Sens. 1 | H319 H315 H317 | GHS07 Wng | H319 H315 H317
022-001-00-5 | titaantetrachloride | 231-441-9 | 7550-45-0 | Skin Corr. 1B | H314 | GHS05 Dgr | H314 | EUH014
022-002-00-0 | titaan(4+)oxalaat | 403-260-7 | — | Eye Dam. 1 | H318 | GHS05 Dgr | H318
022-003-00-6 | bis(η5-cyclopentadiënyl)-bis(2,6-difluor-3-[pyrrool-1-yl]-phenyl)titaan | 412-000-1 | 125051-32-3 | Flam. Sol. 1 Repr. 2 STOT RE 2 * Aquatic Chronic 2 | H228 H361f *** H373 ** H411 | GHS02 GHS08 GHS09 Dgr | H228 H361f *** H373 ** H411 | | | T
022-004-00-1 | kaliumtitaanoxide (K2Ti6O13) | 432-240-0 | 12056-51-8 | Carc. 2 | H351 | GHS08 Wng | H351
022-005-00-7 | [N-(1,1-dimethylethyl)-1,1-dimethyl-1-[(1,2,3,4,5-η)-2,3,4,5-tetramethyl-2,4-cyclopentadieen-1-yl]silanaminato(2–)-κN][1,2,3,4-η)-1,3-pentadieen]-titaan | 419-840-8 | 169104-71-6 | Flam. Sol. 1**** Skin Corr. 1B Skin Sens. 1 Aquatic Chronic 4 | H228 H314 H317 H413 | GHS02 GHS05 GHS07 Dgr | H228 H314 H317 H413
▼M22
►C12 022-006-00-2 ◄ | titaniumdioxide; [in poedervorm, bevattend: 1 % of meer deeltjes met een aërodynamische diameter ≤ 10 μm] | 236-675-5 | 13463-67-7 | Carc. 2 | H351 (inademing) | GHS08 Wng | H351 (inademing) | | | V, W, 10
▼M31
023-001-00-8 | divanadiumpentaoxide; vanadiumpentaoxide | 215-239-8 | 1314-62-1 | Muta. 2 Carc. 1B Repr. 2 Lact. Acute Tox. 3 Acute Tox. 2 STOT SE 3 STOT RE 1 Aquatic Chronic 2 | H341 H350 H361fd H362 H301 H330 H335 H372 (ademhalingswegen, inademing) H411 | GHS06 GHS08 GHS09 Dgr | H341 H350 H361fd H362 H301 H330 H335 H372 (ademhalingswegen, inademing) H411 | | inademing: ATE = 0,05 mg/L (stofdeeltjes of nevels) oraal: ATE = 220 mg/kg lg
▼M16
024-001-00-0 | chroom(VI)oxide | 215-607-8 | 1333-82-0 | Ox. Sol. 1 Carc. 1A Muta. 1B Repr. 2 Acute Tox. 2 * Acute Tox. 3 * Acute Tox. 3 * STOT RE 1 Skin Corr. 1A Resp. Sens. 1 Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H271 H350 H340 H361f *** H330 H311 H301 H372 ** H314 H334 H317 H400 H410 | GHS03 GHS06 GHS08 GHS05 GHS09 Dgr | H271 H350 H340 H361f *** H330 H311 H301 H372 ** H314 H334 H317 H410 | | STOT SE 3; H335: C ≥ 1 %
024-002-00-6 | kaliumdichromaat | 231-906-6 | 7778-50-9 | Ox. Sol. 2 Carc. 1B Muta. 1B Repr. 1B Acute Tox. 2 * Acute Tox. 3 * STOT RE 1 Acute Tox. 4 * Skin Corr. 1B Resp. Sens. 1 Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H272 H350 H340 H360FD H330 H301 H372 ** H312 H314 H334 H317 H400 H410 | GHS03 GHS06 GHS08 GHS05 GHS09 Dgr | H272 H350 H340 H360FD H330 H301 H372 ** H312 H314 H334 H317 H410 | | STOT SE 3; H335: C ≥ 5 % | 3
024-003-00-1 | ammoniumdichromaat | 232-143-1 | 7789-09-5 | Ox. Sol. 2 **** Carc. 1B Muta. 1B Repr. 1B Acute Tox. 2 * Acute Tox. 3 * STOT RE 1 Acute Tox. 4 * Skin Corr. 1B Resp. Sens. 1 Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H272 H350 H340 H360FD H330 H301 H372 ** H312 H314 H334 H317 H400 H410 | GHS03 GHS06 GHS08 GHS05 GHS09 Dgr | H272 H350 H340 H360FD H330 H301 H372 ** H312 H314 H334 H317 H410 | | STOT SE 3; H335: C ≥ 5 % Resp. Sens.; H334: C ≥0,2 % Skin Sens.; H317:C ≥0,2 % | G3
024-004-00-7 | natriumdichromaat | 234-190-3 | 10588-01-9 | Ox. Sol. 2 Carc. 1B Muta. 1B Repr. 1B Acute Tox. 2 * Acute Tox. 3 * Acute Tox. 4 * STOT RE 1 Skin Corr. 1B Resp. Sens. 1 Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H272 H350 H340 H360FD H330 H301 H312 H372** H314 H334 H317 H400 H410 | GHS03 GHS06 GHS05 GHS08 GHS09 Dgr | H272 H350 H340 H360FD H330 H301 H312 H372** H314 H334 H317 H410 | | Resp. Sens. 1; H334: C ≥ 0,2 % Skin Sens. 1; H317:C ≥0,2 % STOT SE 3; H335: C ≥ 5 % | 3
▼M1 —————
▼M16
```

### eu-clp-regulation-1272-2008 p-b73a9d8954a2854fa1779546 (cited by lk-ec956ca8-f50a-4a30-a06e-df0c7088258e)

```text
024-005-00-2 | chromyldichloride; chroomoxychloride | 239-056-8 | 14977-61-8 | Ox. Liq. 1 Carc. 1B Muta. 1B Skin Corr. 1A Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H271 H350i H340 H314 H317 H400 H410 | GHS03 GHS08 GHS05 GHS07 GHS09 Dgr | H271 H350i H340 H314 H317 H410 | | Skin Corr. 1A; H314: C ≥ 10 % Skin Corr. 1B; H314: 5 % ≤ C < 10 % Skin Irrit. 2; H315: 0,5 % ≤ C < 5 % Eye Irrit. 2; H319: 0,5 % ≤ C < 5 % STOT SE 3; H335: 0,5 % ≤ C < 5 % Skin Sens. 1; H317: C ≥ 0,5 % | T3
024-006-00-8 | kaliumchromaat | 232-140-5 | 7789-00-6 | Carc. 1B Muta. 1B Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H350i H340 H319 H335 H315 H317 H400 H410 | GHS08 GHS07 GHS09 Dgr | H350i H340 H319 H335 H315 H317 H410 | | Skin Sens. 1; H317:C ≥ 0,5 % | 3
024-007-00-3 | zinkchromaat met inbegrip van zinkkaliumchromaat | — | — | Carc. 1A Acute Tox. 4 * Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H350 H302 H317 H400 H410 | GHS08 GHS07 GHS09 Dgr | H350 H302 H317 H410 | | | A
024-008-00-9 | calciumchromaat | 237-366-8 | 13765-19-0 | Carc. 1B Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H350 H302 H400 H410 | GHS08 GHS07 GHS09 Dgr | H350 H302 H410
024-009-00-4 | strontiumchromaat | 232-142-6 | 7789-06-2 | Carc. 1B Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H350 H302 H400 H410 | GHS08 GHS07 GHS09 Dgr | H350 H302 H400 H410
024-010-00-X | dichroomtris(chromaat); chroom(III)chromaat; chromichromaat | 246-356-2 | 24613-89-6 | Ox. Sol. 1 Carc. 1B Skin Corr. 1A Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H271 H350 H314 H317 H400 H410 | GHS03 GHS08 GHS05 GHS07 GHS09 Dgr | H271 H350 H314 H317 H410 | | | T
024-011-00-5 | ammoniumbis(1-(3,5-dinitro-2-oxidofenylazo)-3-(N-fenylcarbamoyl)-2-naftolato)chromaat(1–) | 400-110-2 | 109125-51-1 | Self-react. C **** Aquatic Acute 1 Aquatic Chronic 1 | H242 H400 H410 | GHS02 GHS09 Dgr | H242 H410
024-012-00-0 | trinatriumbis(7-aceetamido-2-(4-nitro-2-oxidofenylazo)-3-sulfonato-1-naftolato)chromaat(1–) | 400-810-8 | — | Muta. 2 | H341 | GHS08 Wng | H341
024-013-00-6 | trinatrium-(6-anilino-2-(5-nitro-2-oxidofenylazo)-3-sulfonato-1-naftolato)(4-sulfonato-1,1'-azodi-2,2'naftolato)chromaat(1–) | 402-500-8 | — | Eye Dam. 1 Aquatic Chronic 2 | H318 H411 | GHS05 GHS09 Dgr | H318 H411
024-014-00-1 | trinatriumbis(2-(5-chloor-4-nitro-2-oxidofenylazo)-5-sulfonato-1-naftolato)chromaat(1–) | 402-870-0 | 93952-24-0 | Eye Dam. 1 Aquatic Chronic 3 | H318 H412 | GHS05 Dgr | H318 H412
024-015-00-7 | dinatrium(3-methyl-4-(5-nitro-2-oxidofenylazo)-1-fenylpyrazololato)(1-(3-nitro-2-oxido-5-sulfonatofenylazo)-2-naftolato)chromaat(1–) | 404-930-1 | — | Acute Tox. 4 * Eye Dam. 1 Aquatic Chronic 2 | H332 H318 H411 | GHS05 GHS07 GHS09 Dgr | H332 H318 H411
024-016-00-2 | tetradecylammoniumbis(1-(5-chloor-2-oxidofenylazo)-2-naftolato)chromaat(1–) | 405-110-6 | 88377-66-6 | STOT RE 2 * Aquatic Chronic 4 | H373 ** H413 | GHS08 Wng | H373 ** H413
024-017-00-8 | chroom(VI)verbindingen met uitzondering van bariumchromaat en van elders in deze bijlage vermelde verbindingen | — | — | Carc. 1B Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H350i H317 H400 H410 | GHS08 GHS07 GHS09 Dgr | H350i H317 H410 | | | A
024-018-00-3 | natriumchromaat | 231-889-5 | 7775-11-3 | Carc. 1B Muta. 1B Repr. 1B Acute Tox. 2 * Acute Tox. 3 * STOT RE 1 Acute Tox. 4 * Skin Corr. 1B Resp. Sens. 1 Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H350 H340 H360FD H330 H301 H372 ** H312 H314 H334 H317 H400 H410 | GHS06 GHS08 GHS05 GHS09 Dgr | H350 H340 H360FD H330 H301 H372 ** H312 H314 H334 H317 H410 | | Resp. Sens.; H334: C ≥ 0,2 % Skin Sens.; H317:C ≥ 0,2 % | 3
024-019-00-9 | hoofdbestanddeel: acetoazijnzuuranilide / 3-amino-1-hydroxybenzeen (ATAN-MAP): trinatrium {6-[(2 of 3 of 4)-amino-(4 of 5 of 6)-hydroxyfenylazo]-5'-(fenylsulfamoyl)-3-sulfonatonaftaleen-2-azobenzeen-1,2'-diolato}-{6''-[1-(fenylcarbamoyl)ethylazo]-5'-(fenylsulfamoyl)-3-sulfonatonaftaleen-2-azobenzeen-1'',2'''-diolato}chromaat(III); bijproduct 1: acetoazijnzuuranilide / acetoazijnzuuranilide (ATAN-ATAN): trinatrium-bis{6-[1-(fenylcarbamoyl)ethylazo]-5'''-(fenylsulfonyl)-3''-sulfonatonaftaleen-2-azobenzeen-1,2'-diolato}chromaat(III); bijproduct 2: 3-amino-1-hydroxybenzeen / 3-amino-1-hydroxybenzeen (MAP-MAP): trinatrium-bis{6-[(2 of 3 of 4)-amino-(4 of 5 of 6)-hydroxyfenylazo]-5'-(fenylsulfamoyl)-3-sulfonatonaftaleen-2-azobenzeen-1,2'-diolato}chromaat (III) | 419-230-1 | — | Skin Sens. 1 Aquatic Chronic 3 | H317 H412 | GHS07 Wng | H317 H412
024-020-00-4 | trinatrium-bis[(3'-nitro-5'-sulfonato(6-amino-2-[4-(2-hydroxy-1-naftylazo)fenylsulfonylamino]pyrimidine-5-azo)benzeen-2',4-diolato)]chromaat(III) | 418-220-4 | — | Skin Sens. 1 Aquatic Chronic 3 | H317 H412 | GHS07 Wng | H317 H412
024-021-00-X | kaliumtetranatriumbis[(N,N'-n)-1'-(fenylcarbamoyl)-3,5-disulfonatobenzeenazo-1'-prop-1'-een-2,2'-diolato]chromaat(III) | 425-830-4 | — | Eye Dam. 1 | H318 | GHS05 Dgr | H318
025-001-00-3 | mangaandioxide | 215-202-6 | 1313-13-9 | Acute Tox. 4 * Acute Tox. 4 * | H332 H302 | GHS07 Wng | H332 H302
▼M18
025-002-00-9 | kaliumpermanganaat | 231-760-3 | 7722-64-7 | Ox. Sol. 2 Repr. 2 Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H272 H361d H302 H400 H410 | GHS03 GHS08 GHS07 GHS09 Dgr | H272 H361d H302 H410
```

### eu-clp-regulation-1272-2008 p-5ed8a0a317a0ffa490bdd851 (context by lk-ec956ca8-f50a-4a30-a06e-df0c7088258e)

```text
▼M16
025-003-00-4 | mangaansulfaat | 232-089-9 | 7785-87-7 | STOT RE 2 * Aquatic Chronic 2 | H373 ** H411 | GHS08 GHS09 Wng | H373 ** H411
025-004-00-X | bis(N,N',N''-trimethyl-1,4,7-triazacyclononaan)-trioxo-dimangaan(IV)di(hexafluorofosfaat)-monohydraat | 411-760-1 | 116633-53-5 | Aquatic Chronic 2 | H411 | GHS09 | H411
025-005-00-5 | reactiemassa van: trinatrium[29H,31H-ftalocyanine-C, C,C-trisulfonato(6–)-N 29,N 30,N 31,N 32]manganaat(3–); tetranatrium[29H,31H-ftalocyanine-C, C,C, C-tetrasulfonato(6–)-N 29,N 30,N 31,N 32]manganaat(3–); pentanatrium[29H,31H-ftalocyanine-C, C,C, C,C-pentasulfonato(6–)-N 29,N 30,N 31,N 32]manganaat(3–) | 417-660-4 | — | Aquatic Acute 1 Aquatic Chronic 1 | H400 H410 | GHS09 Wng | H410
026-001-00-6 | (η-cumeen)-(η-cyclopentadiënyl)ijzer(II)-hexafluorantimonaat | 407-840-0 | 100011-37-8 | Acute Tox. 4 * Eye Dam. 1 Aquatic Chronic 3 | H302 H318 H412 | GHS05 GHS07 Dgr | H302 H318 H412
026-002-00-1 | (η-cumeen)-(η-cyclopentadiënyl)ijzer(II)-trifluormethaan-sulfonaat | 407-880-9 | 117549-13-0 | Acute Tox. 4 * Aquatic Chronic 3 | H302 H412 | GHS07 Wng | H302 H412
026-003-00-7 | ijzer(II)sulfaat | 231-753-5 | 7720-78-7 | Acute Tox. 4 * Eye Irrit. 2 Skin Irrit. 2 | H302 H319 H315 | GHS07 Wng | H302 H319 H315
026-003-01-4 | ijzer(II)sulfaat (1:1)-heptahydraat; zwavelzuur, ijzer(II)zout (1:1), heptahydraat; ijzersulfaat-heptahydraat | 231-753-5 | 7782-63-0 | Acute Tox. 4 * Eye Irrit. 2 Skin Irrit. 2 | H302 H319 H315 | GHS07 Wng | H302 H319 H315 | | Skin Irrit.2; H315: C ≥ 25 %
026-004-00-2 | kaliumferriet | 430-010-4 | 12160-44-0 | Skin Corr. 1B Skin Sens. 1 | H314 H317 | GHS05 GHS07 Dgr | H314 H317
▼M22
027-001-00-9 | kobalt | 231-158-0 | 7440-48-4 | Carc. 1B Muta. 2 Repr. 1B Resp. Sens. 1 Skin Sens. 1 Aquatic Chronic 4 | H350 H341 H360F H334 H317 H413 | GHS08 Dgr | H350 H341 H360F H334 H317 H413
▼M16
027-002-00-4 | kobaltoxide | 215-154-6 | 1307-96-6 | Acute Tox. 4 * Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H302 H317 H400 H410 | GHS07 GHS09 Wng | H302 H317 H410 | | M=10
027-003-00-X | kobaltsulfide | 215-273-3 | 1317-42-6 | Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H317 H400 H410 | GHS07 GHS09 Wng | H317 H410 | | M=10
027-004-00-5 | kobaltdichloride | 231-589-4 | 7646-79-9 | Carc. 1B Muta. 2 Repr. 1B Acute Tox. 4 * Resp. Sens. 1 Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H350i H341 H360F*** H302 H334 H317 H400 H410 | GHS08 GHS07 GHS09 Dgr | H350i H341 H360F*** H302 H334 H317 H410 | | Carc. 1B; H350i: C ≥ 0,01 % M=10 | 1
027-005-00-0 | kobaltsulfaat | 233-334-2 | 10124-43-3 | Carc. 1B Muta. 2 Repr. 1B Acute Tox. 4 * Resp. Sens. 1 Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H350i H341 H360F*** H302 H334 H317 H400 H410 | GHS08 GHS07 GHS09 Dgr | H350i H341 H360F*** H302 H334 H317 H410 | | Carc. 1B; H350i: C ≥ 0,01 % M=10 | 1
027-006-00-6 | kobaltdi(acetaat) | 200-755-8 | 71-48-7 | Carc. 1B Muta. 2 Repr. 1B Resp. Sens. 1 Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H350i H341 H360F*** H334 H317 H400 H410 | GHS08 GHS09 Dgr | H350i H341 H360F*** H334 H317 H410 | | Carc. 1B; H350i: C ≥ 0,01 % M = 10 | 1
027-007-00-1 | zinkhexacyaankobaltaat(III), complex met tert-butylalcohol/polypropyleenglycol | 425-240-7 | — | Eye Dam. 1 Aquatic Chronic 2 | H318 H411 | GHS05 GHS09 Dgr | H318 H411
027-008-00-7 | complex van kobalt(III)-bis(N-fenyl-4-(5-ethylsulfonyl-2-hydroxyfenylazo)-3-hydroxynaftylamide), gehydrateerd (n H2O, 2 <n <3) | 427-390-9 | — | Skin Sens. 1 | H317 | GHS07 Wng | H317
027-009-00-2 | kobaltdinitraat | 233-402-1 | 10141-05-6 | Carc. 1B Muta. 2 Repr. 1B Resp. Sens. 1 Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H350i H341 H360F*** H334 H317 H400 H410 | GHS08 GHS09 Dgr | H350i H341 H360F*** H334 H317 H410 | | Carc. 1B; H350i: C ≥ 0,01 % M = 10 | 1
```

