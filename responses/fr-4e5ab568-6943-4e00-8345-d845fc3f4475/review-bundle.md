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
  "seconds": 13.8,
  "detail": "run by the remote factory executor at 14b240e4c81919f5ef41bf28b9d3f241151c1ad0"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.9,
  "detail": "run by the remote factory executor at 14b240e4c81919f5ef41bf28b9d3f241151c1ad0"
 }
]
```

## lk-bf284f5c-2b18-45f1-bf56-000000000008

- inputSha256: `812ef373fd226a39053698c6b4c070355b67fe35f27cea65fd38594979566340`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-031de7e92e38c98ccdaa4db1 (context), eu-clp-regulation-1272-2008/p-c80f6d410add0d2bf97c736c (cited), eu-clp-regulation-1272-2008/p-9cc20957eedf3667c063d726 (context), eu-clp-regulation-1272-2008/p-a9868fb69f7516fdea69d605 (context), eu-clp-regulation-1272-2008/p-999d4913b9797b9ff332b9ae (cited), eu-clp-regulation-1272-2008/p-16b522b7b7ce0d12b6b758a8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bf284f5c-2b18-45f1-bf56-000000000008","kind":"reference","title":"CLP Annex IV Part 2: P377 Dutch translation","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c80f6d410add0d2bf97c736c","quote":"| NL | Brand door lekkend gas: niet blussen, tenzij het lek veilig gedicht kan worden."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-999d4913b9797b9ff332b9ae","quote":"De titels II, III en IV zijn voor stoffen van toepassing met ingang van 1 december 2010 en voor mengsels met ingang van 1 juni 2015."}],"actor":{"text":"Label localisation implementer","evidenceIds":["e1"]},"action":{"text":"Identify the Dutch wording of the continuing P377 translation block for label localisation; consult the preceding passage for the identifier and Part 1 for selection.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-c5a7249c2798dea292e377bc81780f5d. Verify authentic publication, amendments, referenced provisions and actor-specific applicability.","Annex and footnote content is not Article 62 despite inherited index labels. No automatic chemical classification, workplace safety instruction, or executable rule. Verify precise identity, complete table and parent provision, and product-specific safety data sheets."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e2"],"note":"Day from which Title III (labelling) of Regulation (EC) No 1272/2008 applied to mixtures as well as substances (Art. 62). For substances it already applied from 1 December 2010. The quoted lines of Annex IV, part 2, are original text (mark B) in the archived consolidated version."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-cd5ab61d-78a1-4b1f-8907-c5f266803c11

- inputSha256: `bbcd1b6897bd0039200f0d7b34a581ac9f09a926c03e7854b031a277e51ebd8b`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-055cdb1a735521cd9f4ec5c9 (context), eu-clp-regulation-1272-2008/p-0043acb9c7df6ba2f5bf894b (cited), eu-clp-regulation-1272-2008/p-150b8ce94630305d6bb3b9ed (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (cited), eu-clp-regulation-1272-2008/p-a18ed797936fc5af00a04180 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cd5ab61d-78a1-4b1f-8907-c5f266803c11","kind":"definition","title":"CLP Annex VI: mineral wool versus refractory ceramic fibres","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-0043acb9c7df6ba2f5bf894b","quote":"650-016-00-2 | minerale wol, tenzij elders in deze bijlage vermeld; [kunstmatige (silicaat)glasvezels met een willekeurige oriëntatie en een gehalte aan alkali- en aardalkalioxiden (Na2O + K2O + CaO + MgO + BaO) van meer dan 18 gewichtsprocent] | — | — | Carc. 2 | H351 | GHS08 Wng | H351 | | | AQR"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-0043acb9c7df6ba2f5bf894b","quote":"650-017-00-8 | vuurvaste keramische vezels, vezels voor speciale toepassingen, tenzij elders in deze bijlage vermeld; [kunstmatige (silicaat)glasvezels met een willekeurige oriëntatie en een gehalte aan alkali- en aardalkalioxiden (Na2O + K2O + CaO + MgO + BaO) van ten hoogste 18 gewichtsprocent] | — | — | Carc. 1B | H350i | GHS08 Dgr | H350i | | | AR"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-405a94abb1020db31e984abe","quote":"►M16 | VERORDENING (EU) 2018/669 VAN DE COMMISSIE van 16 april 2018 | L 115 | 1 | 4.5.2018"}],"actor":{"text":"Classifier","evidenceIds":["e1","e2"]},"action":{"text":"Distinguish entries 650-016-00-2 and 650-017-00-8 by their defined composition and respective classifications; verify notes A, Q and R as applicable.","evidenceIds":["e1","e2"]},"conditions":[{"text":"These entries concern specified man-made silicate fibres, unless listed elsewhere; do not infer product-specific classification solely from a generic trade name.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"Mineral wool entry: oxide sum greater than 18% by weight; refractory ceramic fibre entry: at most 18%.","evidenceIds":["e1","e2"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-beea1d156676c6d7d0ad6fcd1800856e. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex VI entries and Annex VIII wording are not Article 62 despite inherited index labels. No automatic classification of mixtures, workplace exposure threshold, or executable rule. Construction use of a purchased product does not itself establish importer or downstream-user placing-on-market status. Empty arrays do not establish absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e3","e4"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The wording rests on Regulation (EU) 2018/669 (M16, published 4 May 2018). The start clause of this act is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d32a58ba-be39-4eb6-84d0-41dafc1c2487

- inputSha256: `1b4cc0f31dbbd987ddae5ed6637b67cbe793f898ec736be12e63af3597ac623b`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-56a9c60914e1af4826c31190 (context), eu-clp-regulation-1272-2008/p-d7d0c19e82d84893d7ec086d (cited), eu-clp-regulation-1272-2008/p-77162c2f852fa4276dc7b85b (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (cited), eu-clp-regulation-1272-2008/p-a18ed797936fc5af00a04180 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d32a58ba-be39-4eb6-84d0-41dafc1c2487","kind":"definition","title":"CLP Annex VI: mercury entry","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d7d0c19e82d84893d7ec086d","quote":"080-001-00-0 | kwik | 231-106-7 | 7439-97-6 | Repr. 1B Acute Tox. 2 * STOT RE 1 Aquatic Acute 1 Aquatic Chronic 1 | H360D*** H330 H372** H400 H410 | GHS06 GHS08 GHS09 Dgr | H360D*** H330 H372** H410"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-405a94abb1020db31e984abe","quote":"►M16 | VERORDENING (EU) 2018/669 VAN DE COMMISSIE van 16 april 2018 | L 115 | 1 | 4.5.2018"}],"actor":{"text":"Classifier","evidenceIds":["e1"]},"action":{"text":"Identify mercury entry 080-001-00-0 (CAS 7439-97-6), including listed Repr. 1B and STOT RE 1 classifications; separately check workplace, waste and mercury restrictions.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-22841224c3fe06574c0d00e9255691e9. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex VI wording is not Article 62 despite inherited index labels. No automatic classification of mixtures, workplace exposure threshold, or executable rule. Verify precise substance identity, applicable entry notes, product-specific safety data sheets and role. Empty arrays do not establish absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e2","e3"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The wording rests on Regulation (EU) 2018/669 (M16, published 4 May 2018). The start clause of this act is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ddf6f2cf-a305-4b72-a0b6-9aa4cb8716fa

- inputSha256: `7d2dfd96800de85388d865b87ba45a94ba918395b834e921dfac174b22a7c69f`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-0ad60925a15c7cbbb290abae (context), eu-clp-regulation-1272-2008/p-56a9c60914e1af4826c31190 (cited), eu-clp-regulation-1272-2008/p-d7d0c19e82d84893d7ec086d (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (cited), eu-clp-regulation-1272-2008/p-a18ed797936fc5af00a04180 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ddf6f2cf-a305-4b72-a0b6-9aa4cb8716fa","kind":"definition","title":"CLP Annex VI: barium salts group entry","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-56a9c60914e1af4826c31190","quote":"056-002-00-7 | bariumzouten met uitzondering van bariumsulfaat, van zouten van 1-azo-2-hydroxynaftalenyl-arylsulfonzuur en van elders in deze bijlage vermelde zouten | — | — | Acute Tox. 4 * Acute Tox. 4 * | H332 H302 | GHS07 Wng | H332 H302 | | * | A1"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-405a94abb1020db31e984abe","quote":"►M16 | VERORDENING (EU) 2018/669 VAN DE COMMISSIE van 16 april 2018 | L 115 | 1 | 4.5.2018"}],"actor":{"text":"Classifier","evidenceIds":["e1"]},"action":{"text":"Identify barium salts group entry 056-002-00-7 and its exclusions, including barium sulphate and salts listed elsewhere.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-22841224c3fe06574c0d00e9255691e9. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex VI wording is not Article 62 despite inherited index labels. No automatic classification of mixtures, workplace exposure threshold, or executable rule. Verify precise substance identity, applicable entry notes, product-specific safety data sheets and role. Empty arrays do not establish absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e2","e3"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The wording rests on Regulation (EU) 2018/669 (M16, published 4 May 2018). The start clause of this act is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e0a8c124-ce30-4015-962b-5564a07cb65d

- inputSha256: `c9a06c2da990d5a65e48bcd25e275b9d4f3edd3c3690abc94ade4c10b847ffcf`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-1d26c6510913d677eaebb3c6 (context), eu-clp-regulation-1272-2008/p-0ad60925a15c7cbbb290abae (cited), eu-clp-regulation-1272-2008/p-56a9c60914e1af4826c31190 (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (cited), eu-clp-regulation-1272-2008/p-a18ed797936fc5af00a04180 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e0a8c124-ce30-4015-962b-5564a07cb65d","kind":"definition","title":"CLP Annex VI: antimony trioxide entry","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-0ad60925a15c7cbbb290abae","quote":"051-005-00-X | diantimoontrioxide | 215-175-0 | 1309-64-4 | Carc. 2 | H351 | GHS08 Wng | H351"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-405a94abb1020db31e984abe","quote":"►M16 | VERORDENING (EU) 2018/669 VAN DE COMMISSIE van 16 april 2018 | L 115 | 1 | 4.5.2018"}],"actor":{"text":"Classifier","evidenceIds":["e1"]},"action":{"text":"Identify diantimony trioxide entry 051-005-00-X (CAS 1309-64-4), listed Carc. 2.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-22841224c3fe06574c0d00e9255691e9. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex VI wording is not Article 62 despite inherited index labels. No automatic classification of mixtures, workplace exposure threshold, or executable rule. Verify precise substance identity, applicable entry notes, product-specific safety data sheets and role. Empty arrays do not establish absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e2","e3"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The wording rests on Regulation (EU) 2018/669 (M16, published 4 May 2018). The start clause of this act is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e19307e4-c795-49e3-9436-524d9eb01b78

- inputSha256: `13985d6c9b8620ba8120f01bb4c447ac09d984819b472a81deb209c4742002b9`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-8a7fa4be1a6abfaca509ad56 (context), eu-clp-regulation-1272-2008/p-12d41c9d7b0c551719a8df73 (cited), eu-clp-regulation-1272-2008/p-fdde5280676a246e50af76aa (cited), eu-clp-regulation-1272-2008/p-d0f41771cba642cd320a7318 (context), eu-clp-regulation-1272-2008/p-42af2978fd14645258f6be37 (cited), eu-clp-regulation-1272-2008/p-8e8b133d626665d0406ae3b0 (context), eu-clp-regulation-1272-2008/p-61cd2a31e9b52b3136954791 (context), eu-clp-regulation-1272-2008/p-d96e06a8aeaa6bdf07a449d1 (cited), eu-clp-regulation-1272-2008/p-6cae4502e68066d33c1d5a58 (context), eu-clp-regulation-1272-2008/p-417778be035ac2f740483f60 (context), eu-clp-regulation-1272-2008/p-d888a7efaf28becda4cd1329 (cited), eu-clp-regulation-1272-2008/p-1b918ac944b9370e7e20fa24 (context), eu-clp-regulation-1272-2008/p-4be11a0cf21bf10898bda2e7 (context), eu-clp-regulation-1272-2008/p-b6da3914aba2e8f2ef022249 (context), eu-clp-regulation-1272-2008/p-fe7d606871564549a6b095a3 (cited), eu-clp-regulation-1272-2008/p-be0633f716eaf9637aada202 (context), eu-clp-regulation-1272-2008/p-245c0898b0b47fbb345ce186 (context), eu-clp-regulation-1272-2008/p-d146310f1f6688d219cf0aa9 (cited), eu-clp-regulation-1272-2008/p-9c820443c607e016e306e9c1 (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (cited), eu-clp-regulation-1272-2008/p-a18ed797936fc5af00a04180 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e19307e4-c795-49e3-9436-524d9eb01b78","kind":"obligation","title":"CLP Annex IV: a supplier that uses P501 (\"Dispose of contents/container to …\") on the label must specify disposal in accordance with the applicable rules and whether it concerns the contents, the container or both","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-12d41c9d7b0c551719a8df73","quote":"P501 | Inhoud/verpakking afvoeren naar … | Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3 | … overeenkomstig de plaatselijke/regionale/nationale/internationale voorschriften (specificeren). De fabrikant/leverancier moet specificeren of verwijderingsverplichtingen van toepassing zijn op inhoud, container of beide."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-42af2978fd14645258f6be37","quote":"26. „leverancier”: een fabrikant, importeur, downstreamgebruiker of distributeur die een stof als zodanig, of in een mengsel, of een mengsel in de handel brengt;"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"4. Indien een stof of mengsel als gevaarlijk is ingedeeld, zorgen de leveranciers ervoor dat die stof of dat mengsel geëtiketteerd en verpakt wordt overeenkomstig de titels III en IV voordat zij het in de handel brengen."},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d888a7efaf28becda4cd1329","quote":"Drie punten […] in de tekst van een veiligheidsaanbeveling in kolom 2 worden gebruikt om aan te geven dat details over de te verstrekken gegevens te vinden zijn in kolom 5."},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d888a7efaf28becda4cd1329","quote":"Een schuine streep [/] in de tekst van een veiligheidsaanbeveling in de kolom (2) geeft aan dat tussen de door die schuine streep gescheiden woorden of woordgroepen moet worden gekozen overeenkomstig de aanwijzingen van kolom (5)."},{"id":"e6","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-12d41c9d7b0c551719a8df73","quote":"Zelfontledende stoffen en mengsels (afdeling 2.8) | Typen A, B, C, D, E, F\nStoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2, 3\nOxiderende vloeistoffen (afdeling 2.13) | 1, 2, 3\nOxiderende vaste stoffen (afdeling 2.14) | 1, 2, 3\nOrganische peroxiden (afdeling 2.15) | Typen A, B, C, D, E, F\nOngevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 1, 2, 3, 4\nAcute orale toxiciteit (afdeling 3.1) | 1, 2, 3, 4\nAcute dermale toxiciteit (afdeling 3.1) | 1, 2, 3, 4\nAcute toxiciteit bij inademing (afdeling 3.1) | 1, 2, 3"},{"id":"e7","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-fdde5280676a246e50af76aa","quote":"Huidcorrosie (afdeling 3.2) | 1, 1A, 1B, 1C\nSensibilisatie van de luchtwegen (afdeling 3.4) | 1, 1A, 1B\nHuidsensibilisatie (afdeling 3.4) | 1, 1A, 1B\nMutageniteit in geslachtscellen (afdeling 3.5) | 1A, 1B, 2\nKankerverwekkendheid (afdeling 3.6) | 1A, 1B, 2\nVoortplantingstoxiciteit (afdeling 3.7) | 1A, 1B, 2\nSpecifieke doelorgaantoxiciteit bij eenmalige blootstelling (afdeling 3.8) | 1, 2\nSpecifieke doelorgaantoxiciteit bij eenmalige blootstelling; irritatie van de luchtwegen (afdeling 3.8) | 3\nSpecifieke doelorgaantoxiciteit bij eenmalige blootstelling; narcotische werking (afdeling 3.8) | 3\nSpecifieke doelorgaantoxiciteit bij herhaalde blootstelling (afdeling 3.9) | 1, 2\nAspiratiegevaar (afdeling 3.10) | 1\nGevaar voor het aquatisch milieu, acuut aquatisch gevaar (afdeling 4.1) | 1\nGevaar voor het aquatisch milieu, chronisch aquatisch gevaar (afdeling 4.1) | 1, 2, 3, 4"},{"id":"e8","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-fe7d606871564549a6b095a3","quote":"3. De veiligheidsaanbevelingen worden gekozen aan de hand van de criteria in bijlage IV, deel 1, met inachtneming van de gevarenaanduidingen en de beoogde of geïdentificeerde vormen van gebruik van de stof of het mengsel."},{"id":"e9","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d146310f1f6688d219cf0aa9","quote":"1. Indien de keuze van de veiligheidsaanbevelingen ertoe leidt dat bepaalde veiligheidsaanbevelingen duidelijk overbodig dan wel voor de stof, het mengsel of de verpakking in kwestie duidelijk onnodig zijn, worden die veiligheidsaanbevelingen niet op het etiket vermeld."},{"id":"e10","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d146310f1f6688d219cf0aa9","quote":"2. Indien de stof of het mengsel aan het publiek wordt aangeboden, wordt één veiligheidsaanbeveling betreffende de verwijdering van die stof of dat mengsel alsook betreffende de verwijdering van de verpakking, op het etiket vermeld, tenzij dit niet vereist is uit hoofde van artikel 22 van deze verordening."},{"id":"e11","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d146310f1f6688d219cf0aa9","quote":"In alle andere gevallen zijn veiligheidsaanbevelingen betreffende verwijdering niet vereist als duidelijk is dat de verwijdering van de stof of het mengsel of de verpakking geen gevaar voor de gezondheid van de mens of voor het milieu oplevert."},{"id":"e12","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e13","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"►M4 | VERORDENING (EU) Nr. 487/2013 VAN DE COMMISSIE van 8 mei 2013 | L 149 | 1 | 1.6.2013"},{"id":"e14","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"►M12 | VERORDENING (EU) 2016/918 VAN DE COMMISSIE van 19 mei 2016 | L 156 | 1 | 14.6.2016"},{"id":"e15","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-405a94abb1020db31e984abe","quote":"►M19 | VERORDENING (EU) 2019/521 VAN DE COMMISSIE van 27 maart 2019 | L 86 | 1 | 28.3.2019"}],"actor":{"text":"Supplier: the manufacturer, importer, downstream user or distributor that places the substance or mixture on the market (Art. 2(26)); it must have a hazardous product labelled before doing so (Art. 4(4)).","evidenceIds":["e2","e3"]},"action":{"text":"Must complete P501 at the three dots in accordance with local, regional, national or international regulations (to be specified), and must specify whether disposal requirements apply to the contents, the container or both.","evidenceIds":["e1","e4","e5"]},"conditions":[{"text":"Annex IV lists P501 for these physical hazards: flammable liquids (section 2.6) category 1, 2 or 3; self-reactive substances and mixtures (2.8) types A to F; substances and mixtures which in contact with water emit flammable gases (2.12) category 1, 2 or 3; oxidising liquids (2.13) and oxidising solids (2.14) category 1, 2 or 3; organic peroxides (2.15) types A to F; and desensitised explosives (2.17) category 1, 2, 3 or 4.","evidenceIds":["e1","e6"]},{"text":"Annex IV lists P501 for these health hazards: acute oral and dermal toxicity (3.1) category 1, 2, 3 or 4, and by inhalation category 1, 2 or 3; skin corrosion (3.2) category 1, 1A, 1B or 1C; respiratory and skin sensitisation (3.4) category 1, 1A or 1B; germ cell mutagenicity (3.5), carcinogenicity (3.6) and reproductive toxicity (3.7) category 1A, 1B or 2; specific target organ toxicity after single exposure (3.8) category 1 or 2, and category 3 for respiratory tract irritation or narcotic effects; after repeated exposure (3.9) category 1 or 2; and aspiration hazard (3.10) category 1.","evidenceIds":["e6","e7"]},{"text":"Annex IV lists P501 for these environmental hazards: hazardous to the aquatic environment (4.1), acute category 1 and chronic category 1, 2, 3 or 4.","evidenceIds":["e7"]},{"text":"The statement is chosen for the label with the Annex IV part 1 criteria, taking account of the hazard statements and the intended or identified uses (Art. 22(3)); a statement that is clearly redundant or clearly unnecessary for the product or packaging is left off the label (Art. 28(1)). The duty concerns labels on which P501 is used.","evidenceIds":["e8","e9"]}],"exceptions":[{"text":"Supplied to the general public: the label carries one precautionary statement on disposal of the substance or mixture and on disposal of the packaging, unless this is not required under Article 22 (Art. 28(2), first subparagraph).","evidenceIds":["e10"]},{"text":"In all other cases, disposal statements are not required when it is clear that disposal of the substance, the mixture or the packaging presents no hazard to human health or the environment (Art. 28(2), second subparagraph).","evidenceIds":["e11"]}],"limitations":["Read in the archived Dutch consolidated text of 1 July 2026 (source eu-clp-regulation-1272-2008; research package rq-c5a7249c2798dea292e377bc81780f5d). That copy states that it is for information only and not legally binding. The authentic Official Journal texts of the Regulation and of the acts amending Annex IV are not archived and were not read.","The archived plain-text copy prints the column 5 instruction once, on the first row of the entry. It is read as covering every class listed, because it completes the three dots and the choice \"contents/container\" in the wording of the statement itself. The original table layout was not read.","Which local, regional, national or international disposal rules apply must be determined separately; Belgian regional waste rules were not analysed here. The record does not tell a user of the product how to dispose of it.","The archive labels Annex IV passages \"Art. 62\" by inheritance; the actual place is Annex IV. Not an automatic chemical classification, workplace safety instruction, risk assessment or executable rule; the product-specific label and safety data sheet decide which statements apply to a product. Empty arrays do not establish absence of conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b26-im2): the complete entry was quoted and the hazard classes were listed as conditions, Art. 28(2) was added as an exception, and the working note that stood as a condition was moved to the limitations. Not yet independently reviewed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e12","e13","e14","e15"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The wording rests on Regulation (EU) No 487/2013 (M4, published 1 June 2013); Regulation (EU) 2016/918 (M12, published 14 June 2016); Regulation (EU) 2019/521 (M19, published 28 March 2019). The start clause of these acts is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e2c34b72-116c-4111-8a09-9c741ba5d8d1

- inputSha256: `d5979cf870e894014bfd101f6de418c4c549fe390a640c2a051ca995a89045c9`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-d0494d9ac4fd4a532938c27c (context), eu-clp-regulation-1272-2008/p-4600ade59813e454d9e494d6 (cited), eu-clp-regulation-1272-2008/p-28fe0b25061c460bb1f0c89f (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (cited), eu-clp-regulation-1272-2008/p-a18ed797936fc5af00a04180 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e2c34b72-116c-4111-8a09-9c741ba5d8d1","kind":"definition","title":"CLP Annex VI: molybdenum trioxide entry","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-4600ade59813e454d9e494d6","quote":"042-001-00-9 | molybdeentrioxide | 215-204-7 | 1313-27-5 | Carc. 2 Eye Irrit. 2 STOT SE 3 | H351 H319 H335 | GHS08 GHS07 Wng | H351 H319 H335"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-405a94abb1020db31e984abe","quote":"►M16 | VERORDENING (EU) 2018/669 VAN DE COMMISSIE van 16 april 2018 | L 115 | 1 | 4.5.2018"}],"actor":{"text":"Classifier","evidenceIds":["e1"]},"action":{"text":"Identify molybdenum trioxide entry 042-001-00-9 (CAS 1313-27-5), including listed Carc. 2, Eye Irrit. 2 and STOT SE 3 classifications.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-22841224c3fe06574c0d00e9255691e9. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex VI wording is not Article 62 despite inherited index labels. No automatic classification of mixtures, workplace exposure threshold, or executable rule. Verify precise substance identity, applicable entry notes, product-specific safety data sheets and role. Empty arrays do not establish absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e2","e3"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The wording rests on Regulation (EU) 2018/669 (M16, published 4 May 2018). The start clause of this act is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ec956ca8-f50a-4a30-a06e-df0c7088258e

- inputSha256: `b2b38c3518ffdbb22b2a53026a347ff33ebc9398d4daee4f856b6f38bf928499`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-b95c6d8b01ccfc43f7cfd13e (context), eu-clp-regulation-1272-2008/p-b73a9d8954a2854fa1779546 (cited), eu-clp-regulation-1272-2008/p-5ed8a0a317a0ffa490bdd851 (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (cited), eu-clp-regulation-1272-2008/p-a18ed797936fc5af00a04180 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ec956ca8-f50a-4a30-a06e-df0c7088258e","kind":"definition","title":"CLP Annex VI: chromium VI group entry","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-b73a9d8954a2854fa1779546","quote":"024-017-00-8 | chroom(VI)verbindingen met uitzondering van bariumchromaat en van elders in deze bijlage vermelde verbindingen | — | — | Carc. 1B Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H350i H317 H400 H410 | GHS08 GHS07 GHS09 Dgr | H350i H317 H410 | | | A"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-405a94abb1020db31e984abe","quote":"►M16 | VERORDENING (EU) 2018/669 VAN DE COMMISSIE van 16 april 2018 | L 115 | 1 | 4.5.2018"}],"actor":{"text":"Classifier","evidenceIds":["e1"]},"action":{"text":"Identify the chromium(VI) compounds group entry 024-017-00-8, excluding barium chromate and compounds listed elsewhere; check its listed carcinogenicity, sensitisation and aquatic hazard classes.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-22841224c3fe06574c0d00e9255691e9. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex VI wording is not Article 62 despite inherited index labels. No automatic classification of mixtures, workplace exposure threshold, or executable rule. Verify precise substance identity, applicable entry notes, product-specific safety data sheets and role. Empty arrays do not establish absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e2","e3"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The wording rests on Regulation (EU) 2018/669 (M16, published 4 May 2018). The start clause of this act is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f2740921-8c61-42c7-a1ab-7e524ac8372b

- inputSha256: `83f3b891eaecc4afbe4c3b38dc2f5dd13a355ff95118535b9739bc9281cb8cee`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-a0b3355eee7dfeec6b5a7846 (context), eu-clp-regulation-1272-2008/p-b61c16bc80b24b5b2bcc4854 (cited), eu-clp-regulation-1272-2008/p-32063df0c5d5f81a557f9b08 (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (cited), eu-clp-regulation-1272-2008/p-a18ed797936fc5af00a04180 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f2740921-8c61-42c7-a1ab-7e524ac8372b","kind":"exception","title":"CLP Annex IV: conditional omission of P332","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-b61c16bc80b24b5b2bcc4854","quote":"P332 | Bij huidirritatie: | Huidirritatie (afdeling 3.2) | 2 | mag weggelaten worden als P333 op het etiket staat."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-405a94abb1020db31e984abe","quote":"►M19 | VERORDENING (EU) 2019/521 VAN DE COMMISSIE van 27 maart 2019 | L 86 | 1 | 28.3.2019"}],"actor":{"text":"Supplier preparing a CLP label","evidenceIds":["e1"]},"action":{"text":"May omit P332 when P333 is on the label.","evidenceIds":["e1"]},"conditions":[{"text":"Skin irritation category 2.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-c5a7249c2798dea292e377bc81780f5d. Verify authentic publication, surrounding provisions, referenced annexes, exceptions, amendments and actor-specific applicability. Empty exceptions does not establish that none exist.","Annex table and section wording is not Article 62 merely because the mechanical index carries that label. A construction company using a purchased product is not automatically a manufacturer, importer or notification submitter. No verified effective period or executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e2","e3"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The wording rests on Regulation (EU) 2019/521 (M19, published 28 March 2019). The start clause of this act is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f2e095d4-8a61-4721-8c12-78bbf69e9a80

- inputSha256: `08c7e679f5d5c2da79890c9556fdca13f0296f5529f321502226e25196ef179b`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-ecb82b8362d676659ec3d81b (context), eu-clp-regulation-1272-2008/p-f3af5d321870723d883f551c (cited), eu-clp-regulation-1272-2008/p-7288f0a9fb729d8ee5017510 (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (cited), eu-clp-regulation-1272-2008/p-a18ed797936fc5af00a04180 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f2e095d4-8a61-4721-8c12-78bbf69e9a80","kind":"definition","title":"CLP Annex VI: sulphuric acid entry","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f3af5d321870723d883f551c","quote":"016-020-00-8 | zwavelzuur … % | 231-639-5 | 7664-93-9 | Skin Corr. 1A | H314 | GHS05 Dgr | H314 | | Skin Corr. 1A; H314: C ≥ 15 % Skin Irrit. 2; H315: 5 % ≤ C < 15 % Eye Irrit. 2; H319: 5 % ≤ C < 15 % | B"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-405a94abb1020db31e984abe","quote":"►M16 | VERORDENING (EU) 2018/669 VAN DE COMMISSIE van 16 april 2018 | L 115 | 1 | 4.5.2018"}],"actor":{"text":"Classifier","evidenceIds":["e1"]},"action":{"text":"Identify sulphuric acid entry 016-020-00-8 (CAS 7664-93-9), including its Skin Corr. 1A classification; use the relevant concentration and entry notes for solutions.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-22841224c3fe06574c0d00e9255691e9. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex VI wording is not Article 62 despite inherited index labels. No automatic classification of mixtures, workplace exposure threshold, or executable rule. Verify precise substance identity, applicable entry notes, product-specific safety data sheets and role. Empty arrays do not establish absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e2","e3"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The wording rests on Regulation (EU) 2018/669 (M16, published 4 May 2018). The start clause of this act is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-fe4662a1-ec75-4af4-912b-0914fbc51f0f

- inputSha256: `238067177439dfd15bd8bd65096b606078f5ec99e4d025627baf13231a437808`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-930f6f0e953276d4233783d4 (context), eu-clp-regulation-1272-2008/p-bc725bdef10cab3ee3818411 (cited), eu-clp-regulation-1272-2008/p-6a5e88047de7e6da52a8fab3 (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (cited), eu-clp-regulation-1272-2008/p-a18ed797936fc5af00a04180 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fe4662a1-ec75-4af4-912b-0914fbc51f0f","kind":"exception","title":"CLP Annex VI Note R: fibre diameter evidence","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-bc725bdef10cab3ee3818411","quote":"De geharmoniseerde indeling van een stof als kankerverwekkend is van toepassing, behalve in het geval van vezels waarvan het naar lengte gewogen meetkundig gemiddelde van de diameter (Length Weighted Geometric Mean Diameter — LWGMD), minus twee keer de meetkundige standaardfout, groter is dan 6 μm, zoals gemeten overeenkomstig testmethode A.22 in de bijlage bij Verordening (EG) nr. 440/2008 van de Commissie ( *4 )."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-405a94abb1020db31e984abe","quote":"►M27 | GEDELEGEERDE VERORDENING (EU) 2021/643 VAN DE COMMISSIE van 3 februari 2021 | L 133 | 5 | 20.4.2021"}],"actor":{"text":"Classifier","evidenceIds":["e1"]},"action":{"text":"Apply the harmonised carcinogenic classification for an entry carrying Note R unless the stated fibre-diameter criterion measured by method A.22 is met.","evidenceIds":["e1"]},"quantities":[{"text":"Length-weighted geometric mean diameter minus twice the geometric standard error greater than 6 μm.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-22841224c3fe06574c0d00e9255691e9. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex VI wording is not Article 62 despite inherited index labels. No automatic classification of mixtures, workplace exposure threshold, or executable rule. Verify precise substance identity, applicable entry notes, product-specific safety data sheets and role. Empty arrays do not establish absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e2","e3"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The wording rests on Regulation (EU) 2021/643 (M27, published 20 April 2021). The start clause of this act is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-03ab801d-b19c-4c57-b16f-81208327df37

- inputSha256: `bbf96ad5695555e408d2f488f15f35b399529b87f27cc606d8a1e7cf1837549e`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-beeea5eba69581b7c5cfa682 (context), eu-construction-products-regulation-2024-3110/p-320a8505a42e5bb00e5bee08 (cited), eu-construction-products-regulation-2024-3110/p-2cec8bf166c51c191bf282e8 (context), eu-construction-products-regulation-2024-3110/p-a0e7fd422e46bd34110ee851 (context), eu-construction-products-regulation-2024-3110/p-d092721a41fab0b38bc03787 (cited), eu-construction-products-regulation-2024-3110/p-a15a9059c4e1af7f0f0083fe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-03ab801d-b19c-4c57-b16f-81208327df37","kind":"deadline","title":"CPR Article 5(8): activation of mandatory harmonised performance standard","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-320a8505a42e5bb00e5bee08","quote":"8. Wanneer een geharmoniseerde norm in overeenstemming is met de toepasselijke wettelijke eisen en voldoet aan de eisen waaraan moet worden voldaan met betrekking tot de in het normalisatieverzoek vastgestelde basisbeginselen en referentiepunten, alsook met betrekking tot de essentiële kenmerken die moeten worden bestreken in het licht van de fundamentele eisen voor bouwwerken, stelt de Commissie onverwijld een uitvoeringshandeling vast waarbij die norm verplicht wordt gesteld. Een jaar na die vaststelling wordt de geharmoniseerde prestatienorm verplicht voor de toepassing van deze verordening, tenzij in de uitvoeringshandeling een latere toepassingsdatum is vastgesteld. Een latere toepassingsdatum wordt alleen vastgesteld in uitzonderlijke gevallen en het gebruik ervan wordt naar behoren met redenen omkleed. Een geharmoniseerde prestatienorm kan vrijwillig worden toegepast vanaf de datum van vaststelling van de uitvoeringshandeling."},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-d092721a41fab0b38bc03787","quote":"Zij is van toepassing met ingang van 8 januari 2026, met uitzondering van de artikelen 1 tot en met artikel 4, artikel 5, leden 1 tot en met 7, artikel 7, lid 1, artikel 9, artikel 10, artikel 12, lid 1, eerste alinea, artikel 16, lid 3, artikel 37, lid 4, artikel 63, artikel 89 en artikel 90, en bijlagen I, II, III, IV, VII, IX en X daarbij, die van toepassing zijn met ingang van 7 januari 2025, en artikel 92, dat van toepassing is met ingang van 8 januari 2027."}],"actor":{"text":"Commission; economic operator assessing applicable product requirements","evidenceIds":["e1"]},"action":{"text":"Distinguish adoption of the implementing act from the date the harmonised performance standard becomes mandatory.","evidenceIds":["e1"]},"timing":[{"text":"Normally one year after adoption; a later date is possible in justified exceptional cases. Voluntary use from adoption.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-b9cbda1ceed651839f59458d4f602379. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-08","evidenceIds":["e2"],"note":"General date of application in Article 96, second paragraph, of Regulation (EU) 2024/3110; Article 5(8) is not among the exceptions. Only Article 5(1) to (7) applies earlier. No implementing act under Article 5(8) is archived, so the start for a given standard is unknown. The archived text is the Official Journal version; corrigenda and amending acts are not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-05378dd6-112b-421f-b610-2c3643d9d536

- inputSha256: `92dc85f48c963ab44fc17a8e521617e813aa22136a7761e5e9c189e5721cc2dd`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-7722e71ec22463df2ae39136 (context), eu-construction-products-regulation-2024-3110/p-03b40845f39c9fa6a288216c (cited), eu-construction-products-regulation-2024-3110/p-5067b230d2c4acb54322596e (context), eu-construction-products-regulation-2024-3110/p-d280928a2a8c580ab0ff56da (context), eu-construction-products-regulation-2024-3110/p-6c6e992fbe69df93d9286223 (cited), eu-construction-products-regulation-2024-3110/p-040198ac32462e24fce4bb1a (context), eu-construction-products-regulation-2024-3110/p-b00b697c73e5c88ab1c28501 (context), eu-construction-products-regulation-2024-3110/p-a0e7fd422e46bd34110ee851 (cited), eu-construction-products-regulation-2024-3110/p-d092721a41fab0b38bc03787 (cited), eu-construction-products-regulation-2024-3110/p-a15a9059c4e1af7f0f0083fe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-05378dd6-112b-421f-b610-2c3643d9d536","kind":"definition","title":"CPR Article 20(1): the Chapter III duties of economic operators apply only to products covered by a harmonised technical specification or CE-marked on the basis of a European technical assessment","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-03b40845f39c9fa6a288216c","quote":"De verplichtingen van marktdeelnemers uit hoofde van dit hoofdstuk zijn alleen van toepassing op producten die onder een geharmoniseerde technische specificatie vallen of op producten die op basis van een Europese technische beoordeling een CE-markering hebben gekregen."},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-6c6e992fbe69df93d9286223","quote":"“marktdeelnemer”: de fabrikant, de gemachtigde, de importeur, de distributeur, de fulfilmentdienstverlener of een andere natuurlijke of rechtspersoon die onder deze verordening valt met betrekking tot de vervaardiging of herproductie van producten, met inbegrip van te hergebruiken producten, of het op de markt aanbieden van die producten, overeenkomstig deze verordening;"},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"De in de hoofdstukken I tot en met III vastgestelde vereisten en verplichtingen voor marktdeelnemers zijn alleen van toepassing op een bepaalde productfamilie of een bepaalde productcategorie binnen een dergelijke familie vanaf één jaar na de datum van vaststelling van een in artikel 5, lid 8, bedoelde uitvoeringshandeling die een geharmoniseerde norm verplicht stelt of een in artikel 6, lid 1, bedoelde uitvoeringshandeling die betrekking heeft op die productfamilie of -categorie, tenzij in de uitvoeringshandeling een latere toepassingsdatum is vastgesteld."},{"id":"e4","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Marktdeelnemers kunnen er niettemin voor kiezen die geharmoniseerde technische specificaties vanaf de inwerkingtreding ervan toe te passen door de procedure te volgen die tot een prestatie- en conformiteitsverklaring leidt."},{"id":"e5","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-d092721a41fab0b38bc03787","quote":"Zij is van toepassing met ingang van 8 januari 2026, met uitzondering van de artikelen 1 tot en met artikel 4, artikel 5, leden 1 tot en met 7, artikel 7, lid 1, artikel 9, artikel 10, artikel 12, lid 1, eerste alinea, artikel 16, lid 3, artikel 37, lid 4, artikel 63, artikel 89 en artikel 90, en bijlagen I, II, III, IV, VII, IX en X daarbij, die van toepassing zijn met ingang van 7 januari 2025, en artikel 92, dat van toepassing is met ingang van 8 januari 2027."}],"actor":{"text":"Economic operators: the manufacturer, authorised representative, importer, distributor, fulfilment service provider or any other natural or legal person subject to the Regulation in relation to manufacturing or remanufacturing products or making them available on the market (Article 3(9)).","evidenceIds":["e1","e2"]},"action":{"text":"The duties that Chapter III places on economic operators apply only to (a) products covered by a harmonised technical specification, or (b) products that have been CE-marked on the basis of a European technical assessment. For a product in neither group, the Chapter III duties do not apply.","evidenceIds":["e1"]},"conditions":[{"text":"The two product groups are alternatives (OR): either one is enough.","evidenceIds":["e1"]}],"timing":[{"text":"Article 95(9): the requirements and obligations for economic operators in Chapters I to III apply to a product family, or to a product category within it, only from one year after the adoption of the implementing act under Article 5(8) (making a harmonised standard mandatory) or under Article 6(1) that covers that family or category, unless that act sets a later application date. Economic operators may choose to apply those harmonised technical specifications earlier, from their entry into force, by following the procedure that leads to a declaration of performance and conformity.","evidenceIds":["e3","e4"]}],"limitations":["Read in the archived Dutch text of Regulation (EU) 2024/3110 as published in the Official Journal; package rq-fe90abdb231098dfe13292eeb1992892. Corrigenda and amending acts are not archived, so later changes are not excluded. The English wording is a translation.","Article 20(1) limits Chapter III only. It does not decide whether rules in other chapters or other law apply to the product. Article 95(9) is a second test that must also be met: a product inside one of the two groups is subject to the duties only once they apply to its product family or category.","UNKNOWN: the start date for any particular product family or category. No implementing act under Article 5(8) or 6(1) is archived. The general application date in Article 96 (8 January 2026) does not by itself start these duties for a product family. Products still placed on the market under Regulation (EU) No 305/2011 are outside this record. Article 95(9) names only the acts under Articles 5(8) and 6(1); how it applies to a product CE-marked solely on the basis of a European technical assessment is UNKNOWN.","Which acts count as harmonised technical specifications follows from Article 3(42). A construction company that only buys or installs products is not automatically an economic operator; its actual role must be established.","No executable rule. Empty arrays do not establish absence of conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b28-im2): the action now states the scope rule itself, the two groups are marked as alternatives, and the Article 95(9) timing and the definition of economic operator were added with evidence. Not yet independently reviewed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-08","evidenceIds":["e5"],"note":"General date of application in Article 96, second paragraph, of Regulation (EU) 2024/3110; Article 20 is not among the exceptions. This dates the scope rule only. Under Article 95(9) the duties themselves start later for each product family or category; that start is unknown (see timing). The definition in Article 3 that the record also quotes applies from 7 January 2025. The archived text is the Official Journal version; corrigenda and amending acts are not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-33a8d6ac-8a09-4e16-a1fc-89a8deac9d3e

- inputSha256: `fafbbb267778ae3fc39bee811a640a4b52edf8864f65f2269f91947b9c925a72`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-9f2e520caaf4f4752866a3d3 (context), eu-construction-products-regulation-2024-3110/p-32ffde030c717707203b6f99 (cited), eu-construction-products-regulation-2024-3110/p-bdda08d5f4ea468f5408a29f (context), eu-construction-products-regulation-2024-3110/p-a0e7fd422e46bd34110ee851 (context), eu-construction-products-regulation-2024-3110/p-d092721a41fab0b38bc03787 (cited), eu-construction-products-regulation-2024-3110/p-a15a9059c4e1af7f0f0083fe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-33a8d6ac-8a09-4e16-a1fc-89a8deac9d3e","kind":"exception","title":"CPR Article 76: exemption from digital product passport","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-32ffde030c717707203b6f99","quote":"Producten waarvoor de vrijstelling van artikel 14 geldt, zijn eveneens vrijgesteld van de verplichting om een digitaal productpaspoort aan te bieden."},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-d092721a41fab0b38bc03787","quote":"Zij is van toepassing met ingang van 8 januari 2026, met uitzondering van de artikelen 1 tot en met artikel 4, artikel 5, leden 1 tot en met 7, artikel 7, lid 1, artikel 9, artikel 10, artikel 12, lid 1, eerste alinea, artikel 16, lid 3, artikel 37, lid 4, artikel 63, artikel 89 en artikel 90, en bijlagen I, II, III, IV, VII, IX en X daarbij, die van toepassing zijn met ingang van 7 januari 2025, en artikel 92, dat van toepassing is met ingang van 8 januari 2027."}],"actor":{"text":"Economic operator supplying exempt products","evidenceIds":["e1"]},"action":{"text":"No obligation to offer a digital product passport for products covered by Article 14 exemption.","evidenceIds":["e1"]},"conditions":[{"text":"Article 14 exemption applies.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-ec8d7467131c46c441a132990f1a075d. Verify authentic publication, surrounding provisions, referenced annexes, exceptions, amendments and actor-specific applicability. Empty exceptions does not establish that none exist.","Verify Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates before applying requirements. A contractor is not automatically an economic operator subject to every manufacturer duty. No verified product-specific effective period or executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-08","evidenceIds":["e2"],"note":"General date of application in Article 96, second paragraph, of Regulation (EU) 2024/3110; Article 76 is not among the exceptions. The same date applies to Article 14, on which the exemption depends. The passport duty itself still depends on the delegated act of Article 75(1), which is not archived. The archived text is the Official Journal version; corrigenda and amending acts are not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4c216ce8-4270-4ee1-bb88-6ee35e871197

- inputSha256: `497736fbd88e8a233edcfd8c1f2f25256a24d434ef6dcb523d22b396ac36fe2f`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-b7b42960d84f0e265c4c0031 (context), eu-construction-products-regulation-2024-3110/p-d280928a2a8c580ab0ff56da (cited), eu-construction-products-regulation-2024-3110/p-6c6e992fbe69df93d9286223 (context), eu-construction-products-regulation-2024-3110/p-a0e7fd422e46bd34110ee851 (context), eu-construction-products-regulation-2024-3110/p-d092721a41fab0b38bc03787 (cited), eu-construction-products-regulation-2024-3110/p-a15a9059c4e1af7f0f0083fe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4c216ce8-4270-4ee1-bb88-6ee35e871197","kind":"definition","title":"CPR Article 3(4–5): making available versus placing on the market","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-d280928a2a8c580ab0ff56da","quote":"“op de markt aanbieden”: het in het kader van een handelsactiviteit, al dan niet tegen betaling, verstrekken van een product met het oog op distributie of gebruik op de markt van de Unie, ongeacht of dat in het kader van het verlenen van een dienst plaatsvindt;"},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-d280928a2a8c580ab0ff56da","quote":"“in de handel brengen”: het voor het eerst in de Unie op de markt aanbieden van een product of het voor het eerst op de Uniemarkt aanbieden van een gebruikt product na de de-installatie ervan;"},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-d092721a41fab0b38bc03787","quote":"Zij is van toepassing met ingang van 8 januari 2026, met uitzondering van de artikelen 1 tot en met artikel 4, artikel 5, leden 1 tot en met 7, artikel 7, lid 1, artikel 9, artikel 10, artikel 12, lid 1, eerste alinea, artikel 16, lid 3, artikel 37, lid 4, artikel 63, artikel 89 en artikel 90, en bijlagen I, II, III, IV, VII, IX en X daarbij, die van toepassing zijn met ingang van 7 januari 2025, en artikel 92, dat van toepassing is met ingang van 8 januari 2027."}],"actor":{"text":"Economic operator or applicability assessor","evidenceIds":["e1","e2"]},"action":{"text":"Distinguish commercial supply for EU distribution or use, with or without payment and including service provision, from first making available in the EU or first making a used product available after de-installation.","evidenceIds":["e1","e2"]},"limitations":["Draft reading of archived CPR Dutch text as published; package rq-b9cbda1ceed651839f59458d4f602379. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-07","evidenceIds":["e3"],"note":"Article 3 (definitions, points 4 and 5) of Regulation (EU) 2024/3110 is among the provisions that Article 96, second paragraph, applies from 7 January 2025; most of the Regulation applies only from 8 January 2026. The archived text is the Official Journal version; corrigenda and amending acts are not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-clp-regulation-1272-2008 p-031de7e92e38c98ccdaa4db1 (context by lk-bf284f5c-2b18-45f1-bf56-000000000008)

```text
| HU | Meg kell szüntetni a szivárgást, ha ez biztonságosan megtehető.
| MT | Waqqaf it-tnixxija jekk ma jkunx hemm periklu.
| NL | Het lek dichten als dat veilig gedaan kan worden.
| PL | Jeżeli jest to bezpieczne zahamować wyciek.
| PT | Deter a fuga se tal puder ser feito em segurança.
| RO | Opriți scurgerea, dacă acest lucru se poate face în siguranță.
| SK | Zastavte únik, ak je to bezpečné.
| SL | Zaustaviti puščanje, če je varno.
| FI | Sulje vuoto, jos sen voi tehdä turvallisesti.
| SV | Stoppa läckan om det kan göras på ett säkert sätt.
P377 | Taal
| BG | Пожар от изтекъл газ: Не гасете освен при възможност за безопасно отстраняване на теча.
| ES | Fuga de gas en llamas: No apagar, salvo si la fuga puede detenerse sin peligro.
| CS | Požár unikajícího plynu: Nehaste, nelze-li únik bezpečně zastavit.
| DA | Brand fra udsivende gas: Sluk ikke, medmindre det er sikkert at stoppe lækagen.
| DE | Brand von ausströmendem Gas: Nicht löschen, bis Undichtigkeit gefahrlos beseitigt werden kann.
| ET | Lekkiva gaasi põlemise korral mitte kustutada, välja arvatud juhul, kui leket on võimalik ohutult peatada.
| EL | Διαρροή φλεγόμενου αερίου: Μην την σβήσετε, εκτός εάν μπορείτε να σταματήσετε τη διαρροή χωρίς κίνδυνο.
| EN | Leaking gas fire: Do not extinguish, unless leak can be stopped safely.
| FR | Fuite de gaz enflammé: Ne pas éteindre si la fuite ne peut pas être arrêtée sans danger.
```

### eu-clp-regulation-1272-2008 p-c80f6d410add0d2bf97c736c (cited by lk-bf284f5c-2b18-45f1-bf56-000000000008)

```text
| GA | Tine gháis ag sceitheadh: Ná múch, mura i ndán agus gur féidir stop a chur leis an sceitheadh go sábháilte.
▼M5
| HR | Požar zbog istjecanja plina: ne gasiti ako nije moguće sa sigurnošću zaustaviti istjecanje.
▼B
| IT | In caso d’incendio dovuto a perdita di gas, non estinguere a meno che non sia possibile bloccare la perdita senza pericolo.
| LV | Degšanas gāzes noplūde: Nedzēst, ja vien noplūdi var apstādināt drošā veidā.
| LT | Dujų nuotėkio sukeltas gaisras: Negesinti, nebent nuotėkį būtų galima saugiai sustabdyti.
| HU | Égő szivárgó gáz: Csak akkor szabad a tüzet oltani, ha a szivárgás biztonságosan megszüntethető.
| MT | Tnixxija ta' gass tan-nar: Tippruvax titfiha, sakemm it-tnixxija ma tkunx tista' titwaqqaf bla periklu.
| NL | Brand door lekkend gas: niet blussen, tenzij het lek veilig gedicht kan worden.
| PL | W przypadku płonięcia wyciekającego gazu: Nie gasić, jeżeli nie można bezpiecznie zahamować wycieku.
| PT | Incêndio por fuga de gás: não apagar, a menos que se possa deter a fuga em segurança.
| RO | Incendiu cauzat de o scurgere de gaz: nu încercați să stingeți, decât dacă scurgerea poate fi oprită în siguranță.
| SK | Požiar unikajúceho plynu: Nehaste, pokiaľ únik nemožno bezpečne zastaviť.
| SL | Požar zaradi uhajanja plina: Ne gasiti, če puščanja ni mogoče varno zaustaviti.
| FI | Vuotavasta kaasusta johtuva palo: Ei saa sammuttaa, jollei vuotoa voida pysäyttää turvallisesti.
| SV | Läckande gas som brinner: Försök inte släcka branden om inte läckan kan stoppas på ett säkert sätt.
▼M4
P378 | Taal
| BG | Използвайте…, за да загасите.
```

### eu-clp-regulation-1272-2008 p-9cc20957eedf3667c063d726 (context by lk-bf284f5c-2b18-45f1-bf56-000000000008)

```text
| ES | Utilizar… para la extinción.
| CS | K uhašení použijte…
| DA | Anvend…til brandslukning.
| DE | … zum Löschen verwenden.
| ET | Kustutamiseks kasutada…
| EL | Χρησιμοποιείστε… για να κατασβήσετε.
| EN | Use… to extinguish.
| FR | Utiliser… pour l’extinction.
| GA | Úsáid … le haghaidh múchta.
▼M8
| HR | Za gašenje rabiti …
▼M4
| IT | Utilizzare….per estinguere.
| LV | Dzēšanai izmantojiet ….
| LT | Gesinimui naudoti …
| HU | Oltásra …használandó.
| MT | Uża… biex titfi.
| NL | Blussen met …
| PL | Użyć… do gaszenia.
| PT | Para extinguir utilizar….
```

### eu-clp-regulation-1272-2008 p-a9868fb69f7516fdea69d605 (context by lk-bf284f5c-2b18-45f1-bf56-000000000008)

```text
Artikel 61
Overgangsbepalingen
1. Tot 1 december 2010 worden stoffen ingedeeld, geëtiketteerd en verpakt overeenkomstig Richtlijn 67/548/EEG.
Tot 1 juni 2015 worden mengsels ingedeeld, geëtiketteerd en verpakt overeenkomstig Richtlijn 1999/45/EG.
2. In afwijking van artikel 62, tweede alinea, van deze verordening en in aanvulling op de voorschriften van lid 1 van dit artikel, mogen stoffen en mengsels respectievelijk vóór 1 december 2010 en 1 juni 2015 overeenkomstig deze verordening worden ingedeeld, geëtiketteerd en verpakt. In dat geval zijn de etiketterings- en verpakkingsbepalingen van de Richtlijnen 67/548/EEG en 1999/45/EG niet van toepassing.
3. Van 1 december 2010 tot en met 1 juni 2015 worden stoffen zowel overeenkomstig Richtlijn 67/548/EEG als overeenkomstig deze verordening ingedeeld. Zij worden overeenkomstig deze verordening geëtiketteerd en verpakt.
4. In afwijking van artikel 62, tweede alinea, van deze verordening, behoeven stoffen die overeenkomstig Richtlijn 67/548/EEG zijn ingedeeld, verpakt en geëtiketteerd en reeds vóór 1 december 2010 op de markt zijn gebracht, tot 1 december 2012 niet overeenkomstig deze verordening opnieuw te worden geëtiketteerd of verpakt.
In afwijking van artikel 62, tweede alinea, van deze verordening hoeven mengsels die overeenkomstig Richtlijn 1999/45/EG zijn ingedeeld, verpakt en geëtiketteerd en reeds vóór 1 juni 2015 op de markt zijn gebracht, tot 1 juni 2017 niet overeenkomstig deze verordening opnieuw te worden geëtiketteerd of verpakt.
5. Indien een stof of mengsel vóór 1 december 2010 respectievelijk 1 juni 2015 al overeenkomstig Richtlijn 67/548/EEG of Richtlijn 1999/45/EG is ingedeeld, kunnen fabrikanten, importeurs en downstreamgebruikers de indeling van de stof of het mengsel wijzigen met behulp van de omzettingstabel in bijlage VII.
6. De lidstaten kunnen tot 1 december 2011 bestaande en striktere indelings- en etiketteringsstelsels voor in bijlage VI, deel 3, van deze verordening vermelde stoffen handhaven, mits van die indelingen en etiketteringselementen overeenkomstig de vrijwaringsclausule van Richtlijn 67/548/EEG vóór 20 januari 2009 aan de Commissie kennis is gegeven en de lidstaat vóór 1 juni 2009 bij het Agentschap overeenkomstig artikel 37, lid 1, van deze verordening een voorstel voor harmonisering van de betrokken indeling en etikettering indient.
Als voorwaarde geldt dat de Commissie, overeenkomstig de vrijwaringclausule van Richtlijn 67/548/EEG, vóór 20 januari 2009 over het voorstel voor indeling en etikettering nog geen besluit heeft genomen.
Indien het in de eerste alinea bedoelde voorstel voor geharmoniseerde indeling en etikettering niet, dan wel in een gewijzigde vorm, overeenkomstig artikel 37, lid 5, is vermeld in deel 3 van bijlage VI, geldt de in de eerste alinea genoemde vrijstelling niet meer.
▼M37
7. Voor stoffen en mengsels die zijn ingedeeld, geëtiketteerd en verpakt overeenkomstig artikel 5, artikel 6, leden 3 en 4, artikel 9, leden 3 en 4, artikel 10, artikel 25, lid 3, artikel 29, en punt 1.5.1.2 van bijlage I, punt 1.5.2.4.1 van bijlage I, zoals van toepassing op9 december 2024, en die in de handel zijn gebracht vóór 1 juli 2026 is niet vereist dat zij worden ingedeeld, geëtiketteerd en verpakt overeenkomstig deze verordening zoals gewijzigd door Verordening (EU) 2024/2865 van het Europees Parlement en de Raad ( 7 ) tot 1 juli 2028.
8. Voor stoffen en mengsels die zijn ingedeeld, geëtiketteerd en verpakt overeenkomstig artikel 18, lid 3, artikel 31, lid 3, en punt 1.2.1 van bijlage I zoals van toepassing op 9 december 2024 en die vóór 1 januari 2027 in de handel zijn gebracht, is niet vereist dat zij worden ingedeeld, geëtiketteerd en verpakt overeenkomstig deze verordening zoals gewijzigd door Verordening (EU) 2024/2865 (7) uiterlijk op 1 januari 2029.
▼B
```

### eu-clp-regulation-1272-2008 p-999d4913b9797b9ff332b9ae (cited by lk-bf284f5c-2b18-45f1-bf56-000000000008)

```text
Artikel 62
Inwerkingtreding
Deze verordening treedt in werking op de twintigste dag volgende op die van haar bekendmaking in het Publicatieblad van de Europese Unie.
De titels II, III en IV zijn voor stoffen van toepassing met ingang van 1 december 2010 en voor mengsels met ingang van 1 juni 2015.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
BIJLAGE I
VOORSCHRIFTEN VOOR DE INDELING EN ETIKETTERING VAN GEVAARLIJKE STOFFEN EN MENGSELS
Deze bijlage bevat de criteria voor de indeling in gevarenklassen en in onderverdelingen daarvan, alsmede nadere bepalingen voor de toepassing van die criteria.
1. DEEL 1: ALGEMENE BEGINSELEN VOOR DE INDELING EN ETIKETTERING
1.0. Definities
Gas: een stof die
i) bij 50 oC een dampspanning heeft van meer dan 300 kPa (absoluut); of
ii) bij 20 oC volledig gasvormig is bij een standaarddruk van 101,3 kPa;
Vloeistof: een stof die of een mengsel dat
i) bij 50 oC een dampspanning heeft van maximaal 300 kPa (3 bar);
ii) bij 20 oC en een standaarddruk van 101,3 kPa niet volledig gasvormig is;
iii) en een smeltpunt of beginsmeltpunt heeft van 20 oC of minder bij een standaarddruk van 101,3 kPa;
Vaste stof: een stof die of een mengsel dat niet beantwoordt aan de definities van vloeistof of gas.
1.1. Indeling van stoffen en mengsels
1.1.0. Samenwerking om aan de voorschriften van deze verordening te voldoen
```

### eu-clp-regulation-1272-2008 p-16b522b7b7ce0d12b6b758a8 (context by lk-bf284f5c-2b18-45f1-bf56-000000000008; excerpt; retrieve the complete passage with source.passages)

```text
Leveranciers in een toeleveringsketen werken samen om aan de indelings-, etiketterings- en verpakkingsvoorschriften vastgelegd in deze verordening te voldoen.
Leveranciers in een bedrijfstak mogen samenwerken om de overgangsregelingen bedoeld in artikel 61 voor in de handel gebrachte stoffen en mengsels te beheren.
Leveranciers in een bedrijfstak mogen door middel van de vorming van een netwerk of via andere middelen samenwerken om gegevens en deskundigheid te delen bij de indeling van stoffen en mengsels overeenkomstig Titel II van deze verordening. In dit geval leggen leveranciers in een bedrijfstak de basis waarop indelingsbeslissingen worden genomen volledig vast in documenten en stellen zij de documentatie, samen met de gegevens en informatie waarop de indelingen zijn gebaseerd, ter beschikking van de bevoegde autoriteiten en, op verzoek, aan de handhavingsautoriteiten. Wanneer leveranciers in een bedrijfstak aldus samenwerken, blijft iedere leverancier evenwel volledig verantwoordelijk voor de indeling, etikettering en verpakking van de stoffen en mengsels die hij in de handel brengt, en voor de naleving van alle andere voorschriften van deze verordening.
Het netwerk kan ook worden gebruikt om informatie en beste praktijken uit te wisselen met het oog op vereenvoudiging van de nakoming van de kennisgevingsverplichtingen.
1.1.1. Rol en gebruik van de mening van deskundigen en bepaling van de bewijskracht
1.1.1.1. Indien de criteria niet rechtstreeks op de beschikbare geïnventariseerde informatie kunnen worden toegepast, of indien uitsluitend de in artikel 6, lid 5, bedoelde informatie beschikbaar is, wordt overeenkomstig respectievelijk artikel 9, lid 3, of artikel 9, lid 4, de bewijskracht bepaald met behulp van de mening van deskundigen.
1.1.1.2. Voor de indeling van mengsels kan de mening van deskundigen op een aantal gebieden worden gebruikt, zodat bestaande informatie voor zoveel mogelijk mengsels ter bescherming van de gezondheid van de mens en het milieu kan worden gebruikt. Deskundig advies kan ook nodig zijn bij het interpreteren van gegevens voor de gevarenindeling van stoffen, vooral wanneer er beoordeling van de bewijskracht nodig is.
▼M37
1.1.1.3. Het bepalen van de bewijskracht houdt in dat alle beschikbare relevante informatie over het gevaar naast elkaar wordt gelegd, bijvoorbeeld de resultaten van relevante in-vitrotests, relevante gegevens over dieren, ervaringen bij mensen, zoals beroepsgegevens en gegevens uit ongevallendatabanken, epidemiologische en klinische studies, en goed gedocumenteerde casusverslagen en waarnemingen. Voor stoffen wordt ook de informatie afkomstig uit de categoriebenadering (groepering, “read-across”) en (Q)SAR-resultaten in aanmerking genomen. Aan de kwaliteit en de consistentie van de gegevens wordt een passend gewicht toegekend. Er wordt rekening gehouden met relevante informatie over stoffen die verwant zijn aan de stof die wordt ingedeeld, waar passend. Informatie over stoffen of mengsels die verwant zijn met het mengsel dat wordt ingedeeld, wordt overeenkomstig artikel 9, lid 4, in aanmerking genomen. Ook wordt rekening gehouden met de in onderzoeksresultaten vervatte informatie inzake de werkingsplaats en het werkingsmechanisme of de werkingswijze. In de bepaling van de bewijskracht moeten tegelijkertijd de positieve en de negatieve resultaten worden betrokken.
▼B
1.1.1.4. Voor de indeling van gezondheidsgevaren (Deel 3) geldt dat gevaarlijke gevolgen die zijn vastgesteld in passende dierproeven of bij de ervaring met mensen en die consistent zijn met de indelingscriteria normaliter indeling rechtvaardigen. Wanneer er gegevens over zowel mensen als dieren beschikbaar zijn en deze elkaar tegenspreken, worden de kwaliteit en de betrouwbaarheid van de gegevens uit beide bronnen geëvalueerd om een besluit over de indeling te nemen. Over het algemeen hebben adequate, betrouwbare en representatieve gegevens over mensen (waaronder epidemiologische studies, wetenschappelijk gefundeerde casestudies als omschreven in deze bijlage of statistisch onderbouwde ervaring) voorrang op andere gegevens. Het is echter mogelijk dat aan correct opgezette en uitgevoerde epidemiologische studies onvoldoende proefpersonen deelnemen om relatief zeldzame, maar niettemin significante effecten te kunnen opsporen teneinde mogelijk verstorende factoren te beoordelen. Positieve resultaten van correct uitgevoerde dierproeven worden dan ook niet noodzakelijkerwijs ontkracht door een gebrek aan positieve ervaring bij mensen, maar vereisen een beoordeling van de degelijkheid, kwaliteit en het statistische onderscheidingsvermogen van zowel de gegevens over mensen als die over dieren.
1.1.1.5. Bij de indeling van gezondheidsgevaren (Deel 3) zijn de blootstellingsroute, mechanistische informatie en stofwisselingsonderzoeken van belang voor de bepaling van de relevantie van een effect bij mensen. Wanneer dergelijke informatie twijfel doet rijzen omtrent de relevantie bij mensen en de degelijkheid en kwaliteit van die gegevens is bevestigd, kan een lagere indeling gerechtvaardigd zijn. Wanneer er wetenschappelijke bewijzen zijn dat het werkingsmechanisme of de werkingswijze niet relevant is voor mensen, wordt de stof of het mengsel niet ingedeeld.
1.1.2. Specifieke concentratiegrenzen, vermenigvuldigingsfactoren M en algemene ondergrenzen
1.1.2.1. Specifieke concentratiegrenzen of vermenigvuldigingsfactoren worden toegepast overeenkomstig artikel 10.
1.1.2.2. Ondergrenzen
1.1.2.2.1. Ondergrenzen geven aan wanneer met de aanwezigheid van een stof rekening moet worden gehouden met het oog op indeling van een stof die of een mengsel dat de betreffende gevaarlijke stof bevat, als geïdentificeerde verontreiniging, additief of afzonderlijk bestanddeel (zie artikel 11).
1.1.2.2.2. De in artikel 11 bedoelde ondergrenzen zijn als volgt:
a) Voor de gezondheids- en milieugevaren in de delen 3, 4 en 5 van deze bijlage:
i) voor stoffen waarvoor een specifieke concentratiegrens is bepaa
[... 872 more characters]
```

### eu-clp-regulation-1272-2008 p-055cdb1a735521cd9f4ec5c9 (context by lk-cd5ab61d-78a1-4b1f-8907-c5f266803c11; excerpt; retrieve the complete passage with source.passages)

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

### eu-clp-regulation-1272-2008 p-0043acb9c7df6ba2f5bf894b (cited by lk-cd5ab61d-78a1-4b1f-8907-c5f266803c11)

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

### eu-clp-regulation-1272-2008 p-150b8ce94630305d6bb3b9ed (context by lk-cd5ab61d-78a1-4b1f-8907-c5f266803c11)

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

### eu-clp-regulation-1272-2008 p-f6d19ee175f54fe6a7e9e417 (cited by lk-cd5ab61d-78a1-4b1f-8907-c5f266803c11, lk-d32a58ba-be39-4eb6-84d0-41dafc1c2487, lk-ddf6f2cf-a305-4b72-a0b6-9aa4cb8716fa, lk-e0a8c124-ce30-4015-962b-5564a07cb65d, lk-e19307e4-c795-49e3-9436-524d9eb01b78, lk-e2c34b72-116c-4111-8a09-9c741ba5d8d1, lk-ec956ca8-f50a-4a30-a06e-df0c7088258e, lk-f2740921-8c61-42c7-a1ab-7e524ac8372b, lk-f2e095d4-8a61-4721-8c12-78bbf69e9a80, lk-fe4662a1-ec75-4af4-912b-0914fbc51f0f)

```text
<?xml version="1.0" encoding="UTF-8"?><!DOCTYPE html PUBLIC "-//W3C//DTD XHTML//EN" "xhtml-strict.dtd">
02008R1272 — NL — 01.07.2026 — 031.001
Onderstaande tekst dient louter ter informatie en is juridisch niet bindend. De EU-instellingen zijn niet aansprakelijk voor de inhoud. Alleen de besluiten die zijn gepubliceerd in het Publicatieblad van de Europese Unie (te raadplegen in EUR-Lex) zijn authentiek. Deze officiële versies zijn rechtstreeks toegankelijk via de links in dit document
►B | ►C8 VERORDENING (EG) Nr. 1272/2008 VAN HET EUROPEES PARLEMENT EN DE RAAD van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels, tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van Verordening (EG) nr. 1907/2006 ◄ (Voor de EER relevante tekst) (PB L 353 van 31.12.2008, blz. 1)
Gewijzigd bij:
| | Publicatieblad
nr. | blz. | datum
►M1 | VERORDENING (EG) Nr. 790/2009 VAN DE COMMISSIE van 10 augustus 2009 | L 235 | 1 | 5.9.2009
►M2 | VERORDENING (EU) nr. 286/2011 van de Commissie van 10 maart 2011 | L 83 | 1 | 30.3.2011
M3 | VERORDENING (EU) Nr. 618/2012 VAN DE COMMISSIE van 10 juli 2012 | L 179 | 3 | 11.7.2012
►M4 | VERORDENING (EU) Nr. 487/2013 VAN DE COMMISSIE van 8 mei 2013 | L 149 | 1 | 1.6.2013
►M5 | VERORDENING (EU) Nr. 517/2013 VAN DE RAAD van 13 mei 2013 | L 158 | 1 | 10.6.2013
M6 | VERORDENING (EU) Nr. 758/2013 VAN DE COMMISSIE van 7 augustus 2013 | L 216 | 1 | 10.8.2013
M7 | VERORDENING (EU) Nr. 944/2013 VAN DE COMMISSIE van 2 oktober 2013 | L 261 | 5 | 3.10.2013
►M8 | VERORDENING (EU) Nr. 605/2014 VAN DE COMMISSIE van 5 juni 2014 | L 167 | 36 | 6.6.2014
M9 | Gewijzigd bij: VERORDENING (EU) 2015/491 VAN DE COMMISSIE van 23 maart 2015 | L 78 | 12 | 24.3.2015
►M10 | VERORDENING (EU) Nr. 1297/2014 VAN DE COMMISSIE van 5 december 2014 | L 350 | 1 | 6.12.2014
►M11 | VERORDENING (EU) 2015/1221 VAN DE COMMISSIE van 24 juli 2015 | L 197 | 10 | 25.7.2015
►M12 | VERORDENING (EU) 2016/918 VAN DE COMMISSIE van 19 mei 2016 | L 156 | 1 | 14.6.2016
►M13 | VERORDENING (EU) 2016/1179 VAN DE COMMISSIE van 19 juli 2016 | L 195 | 11 | 20.7.2016
```

### eu-clp-regulation-1272-2008 p-405a94abb1020db31e984abe (cited by lk-cd5ab61d-78a1-4b1f-8907-c5f266803c11, lk-d32a58ba-be39-4eb6-84d0-41dafc1c2487, lk-ddf6f2cf-a305-4b72-a0b6-9aa4cb8716fa, lk-e0a8c124-ce30-4015-962b-5564a07cb65d, lk-e19307e4-c795-49e3-9436-524d9eb01b78, lk-e2c34b72-116c-4111-8a09-9c741ba5d8d1, lk-ec956ca8-f50a-4a30-a06e-df0c7088258e, lk-f2740921-8c61-42c7-a1ab-7e524ac8372b, lk-f2e095d4-8a61-4721-8c12-78bbf69e9a80, lk-fe4662a1-ec75-4af4-912b-0914fbc51f0f)

```text
M14 | VERORDENING (EU) 2017/542 VAN DE COMMISSIE van 22 maart 2017 | L 78 | 1 | 23.3.2017
►M15 | VERORDENING (EU) 2017/776 VAN DE COMMISSIE van 4 mei 2017 | L 116 | 1 | 5.5.2017
►M16 | VERORDENING (EU) 2018/669 VAN DE COMMISSIE van 16 april 2018 | L 115 | 1 | 4.5.2018
M17 | Bericht betreffende de indeling van pek, koolteer, hoge temperatuur als Aquatic Acute 1 en Aquatic Chronic 1 overeenkomstig Verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad 2018/C 239/03 | C 239 | 3 | 9.7.2018
►M18 | VERORDENING (EU) 2018/1480 VAN DE COMMISSIE van 4 oktober 2018 | L 251 | 1 | 5.10.2018
►M19 | VERORDENING (EU) 2019/521 VAN DE COMMISSIE van 27 maart 2019 | L 86 | 1 | 28.3.2019
►M20 | VERORDENING (EU) 2019/1243 VAN HET EUROPEES PARLEMENT EN DE RAAD van 20 juni 2019 | L 198 | 241 | 25.7.2019
►M21 | GEDELEGEERDE VERORDENING (EU) 2020/11 VAN DE COMMISSIE van 29 oktober 2019 | L 6 | 8 | 10.1.2020
►M22 | GEDELEGEERDE VERORDENING (EU) 2020/217 van de Commissie van 4 oktober 2019 | L 44 | 1 | 18.2.2020
►M23 | GEDELEGEERDE VERORDENING (EU) 2020/1182 VAN DE COMMISSIE van 19 mei 2020 | L 261 | 2 | 11.8.2020
M24 | GEDELEGEERDE VERORDENING (EU) 2020/1413 VAN DE COMMISSIE van 29 juni 2020 | L 326 | 1 | 8.10.2020
►M25 | GEDELEGEERDE VERORDENING (EU) 2020/1676 VAN DE COMMISSIE van 31 augustus 2020 | L 379 | 1 | 13.11.2020
►M26 | GEDELEGEERDE VERORDENING (EU) 2020/1677 VAN DE COMMISSIE van 31 augustus 2020 | L 379 | 3 | 13.11.2020
►M27 | GEDELEGEERDE VERORDENING (EU) 2021/643 VAN DE COMMISSIE van 3 februari 2021 | L 133 | 5 | 20.4.2021
M28 | GEDELEGEERDE VERORDENING (EU) 2021/797 VAN DE COMMISSIE van 8 maart 2021 | L 176 | 1 | 19.5.2021
►M29 | GEDELEGEERDE VERORDENING (EU) 2021/849 VAN DE COMMISSIE van 11 maart 2021 | L 188 | 27 | 28.5.2021
M30 | GEDELEGEERDE VERORDENING (EU) 2021/1962 VAN DE COMMISSIE van 12 augustus 2021 | L 400 | 16 | 12.11.2021
►M31 | GEDELEGEERDE VERORDENING (EU) 2022/692 VAN DE COMMISSIE van 16 februari 2022 | L 129 | 1 | 3.5.2022
►M32 | GEDELEGEERDE VERORDENING (EU) 2023/707 VAN DE COMMISSIE van 19 december 2022 | L 93 | 7 | 31.3.2023
►M33 | GEDELEGEERDE VERORDENING (EU) 2023/1434 VAN DE COMMISSIE van 25 april 2023 | L 176 | 3 | 11.7.2023
```

### eu-clp-regulation-1272-2008 p-a18ed797936fc5af00a04180 (context by lk-cd5ab61d-78a1-4b1f-8907-c5f266803c11, lk-d32a58ba-be39-4eb6-84d0-41dafc1c2487, lk-ddf6f2cf-a305-4b72-a0b6-9aa4cb8716fa, lk-e0a8c124-ce30-4015-962b-5564a07cb65d, lk-e19307e4-c795-49e3-9436-524d9eb01b78, lk-e2c34b72-116c-4111-8a09-9c741ba5d8d1, lk-ec956ca8-f50a-4a30-a06e-df0c7088258e, lk-f2740921-8c61-42c7-a1ab-7e524ac8372b, lk-f2e095d4-8a61-4721-8c12-78bbf69e9a80, lk-fe4662a1-ec75-4af4-912b-0914fbc51f0f)

```text
►M34 | GEDELEGEERDE VERORDENING (EU) 2023/1435 VAN DE COMMISSIE van 2 mei 2023 | L 176 | 6 | 11.7.2023
►M35 | GEDELEGEERDE VERORDENING (EU) 2024/197 VAN DE COMMISSIE van 19 oktober 2023 | L 197 | 1 | 5.1.2024
►M36 | GEDELEGEERDE VERORDENING (EU) 2024/2564 VAN DE COMMISSIE van 19 juni 2024 | L 2564 | 1 | 30.9.2024
►M37 | VERORDENING (EU) 2024/2865 VAN HET EUROPEES PARLEMENT EN DE RAAD van 23 oktober 2024 | L 2865 | 1 | 20.11.2024
Gerectificeerd bij:
►C1 | Rectificatie, PB L 016, 20.1.2011, blz. 1 (1272/2008)
C2 | Rectificatie, PB L 138, 26.5.2011, blz. 66 (286/2011)
►C3 | Rectificatie, PB L 246, 23.9.2011, blz. 34 (286/2011)
►C4 | Rectificatie, PB L 106, 9.4.2014, blz. 50 (487/2013)
►C5 | Rectificatie, PB L 349, 21.12.2016, blz. 1 (1272/2008)
►C6 | Rectificatie, PB L 089, 1.4.2017, blz. 18 (2016/1179)
►C7 | Rectificatie, PB L 342, 21.12.2017, blz. 85 (2017/776)
►C8 | Rectificatie, PB L 249, 4.10.2018, blz. 19 (nr. 1272/2008)
►C9 | Rectificatie, PB L 117, 3.5.2019, blz. 8 (1272/2008)
C10 | Rectificatie, PB L 125, 14.5.2019, blz. 26 (nr. 487/2013)
C11 | Rectificatie, PB L 051, 25.2.2020, blz. 13 (2020/217)
►C12 | Rectificatie, PB L 214, 17.6.2021, blz. 72 (2020/217)
C13 | Rectificatie, PB L 146, 25.5.2022, blz. 150 (2022/692)
►C14 | Rectificatie, PB L 90120, 23.11.2023, blz. 1 ((EU) 2020/217)
►C15 | Rectificatie, PB L 90724, 18.11.2024, blz. 1 ((EU) 2023/707)
```

### eu-clp-regulation-1272-2008 p-56a9c60914e1af4826c31190 (cited by lk-d32a58ba-be39-4eb6-84d0-41dafc1c2487, lk-ddf6f2cf-a305-4b72-a0b6-9aa4cb8716fa, lk-e0a8c124-ce30-4015-962b-5564a07cb65d)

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

### eu-clp-regulation-1272-2008 p-0ad60925a15c7cbbb290abae (cited by lk-ddf6f2cf-a305-4b72-a0b6-9aa4cb8716fa, lk-e0a8c124-ce30-4015-962b-5564a07cb65d)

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

### eu-clp-regulation-1272-2008 p-1d26c6510913d677eaebb3c6 (context by lk-e0a8c124-ce30-4015-962b-5564a07cb65d)

```text
050-017-00-2 | fenbutatin-oxide (ISO); bis(tris(2-fenyl-2-methylpropyl)tin)oxide | 236-407-7 | 13356-08-6 | Acute Tox. 2 * Eye Irrit. 2 Skin Irrit. 2 Aquatic Acute 1 Aquatic Chronic 1 | H330 H319 H315 H400 H410 | GHS06 GHS09 Dgr | H330 H319 H315 H410
050-018-00-8 | tin(II)methaansulfonaat | 401-640-7 | 53408-94-9 | Skin Corr. 1B Acute Tox. 4 * Skin Sens. 1 Aquatic Chronic 2 | H314 H302 H317 H411 | GHS05 GHS07 GHS09 Dgr | H314 H302 H317 H411
050-019-00-3 | azocyclotin (ISO); 1-(tricyclohexylstannyl)-1H-1,2,4-triazool; | 255-209-1 | 41083-11-8 | Acute Tox. 2 * Acute Tox. 3 * STOT SE 3 Skin Irrit. 2 Eye Dam. 1 Aquatic Acute 1 Aquatic Chronic 1 | H330 H301 H335 H315 H318 H400 H410 | GHS06 GHS05 GHS09 Dgr | H330 H301 H335 H315 H318 H410
050-020-00-9 | trioctylstannaan | 413-320-4 | 869-59-0 | STOT RE 1 Skin Irrit. 2 Aquatic Chronic 4 | H372 ** H315 H413 | GHS08 GHS07 Dgr | H372 ** H315 H413
▼M23
050-021-00-4 | dichloordioctylstannaan | 222-583-2 | 3542-36-7 | Repr. 1B Acute Tox. 2 STOT RE 1 Aquatic Chronic 3 | H360D H330 H372 ** H412 | GHS08 GHS06 Dgr | H360D H330 H372 ** H412 | | Repr. 1B; H360 D: C ≥ 0,03 % inademing: ATE = 0,098 mg/l (stofdeeltjes of nevels)
▼M16
050-022-00-X | dibutyltindichloride; (DBTC) | 211-670-0 | 683-18-1 | Muta. 2 Repr. 1B Acute Tox. 2 * Acute Tox. 3 * Acute Tox. 4 * STOT RE 1 Skin Corr. 1B Aquatic Acute 1 Aquatic Chronic 1 | H341 H360FD H330 H301 H312 H372** H314 H400 H410 | GHS06 GHS05 GHS08 GHS09 Dgr | H341 H360FD H330 H301 H312 H372** H314 H410 | | Skin Corr. 1B; H314: C ≥ 5 % Skin Irrit. 2; H315: 0,01 % ≤ C < 5 % Eye Dam.1; H318: 3 % ≤ C < 5 % Eye Irrit. 2; H319: 0,01 % ≤ C < 3 % M=10
050-023-00-5 | reactiemassa van: bis[(2-ethyl-1-oxohexyl)oxy]dioctylstannaan; bis[((2-ethyl-1-oxohexyl)oxy)dioctylstannyl]oxide; bis(1-fenyl-1,3-decaandionyl)dioctylstannaan; ((2-ethyl-1-oxohexyl)oxy)-(1-fenyl-1,3-decaandionyl)dioctylstannaan | 422-920-5 | — | STOT RE 2 * Aquatic Acute 1 Aquatic Chronic 1 | H373** H400 H410 | GHS08 GHS09 Wng | H373** H410 | | M=10
050-024-00-0 | reactiemassa van: tri-p-tolyltinhydroxide; hexa-p-tolyldistannoxaan | 432-230-6 | — | STOT RE 1 Acute Tox. 4 * Skin Irrit. 2 Eye Dam. 1 Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H372** H302 H315 H318 H317 H400 H410 | GHS05 GHS08 GHS07 GHS09 Dgr | H372** H302 H315 H318 H317 H410
050-025-00-6 | trichloormethylstannaan | 213-608-8 | 993-16-8 | Repr. 2 | H361d | GHS08 Wng | H361d
050-026-00-1 | 2-ethylhexyl-10-ethyl-4-[[2-[(2-ethylhexyl)oxy]-2-oxoethyl]thio]-4-methyl-7-oxo-8-oxa-3,5-dithia-4-stannatetradecanoaat | 260-828-5 | 57583-34-3 | Repr. 2 | H361d | GHS08 Wng | H361d
▼M23
050-027-00-7 | 2-ethylhexyl-10-ethyl-4,4-dioctyl-7-oxo-8-oxa-3,5-dithia-4-stannatetradecanoaat; [DOTE] | 239-622-4 | 15571-58-1 | Repr. 1B STOT RE 1 Aquatic Acute 1 Aquatic Chronic 1 | H360D H372 (immuunsysteem) H400 H410 | GHS08 GHS09 Dgr | H360D H372 (immuunsysteem) H410
▼M16
050-028-00-2 | 2-ethylhexyl-10-ethyl-4,4-dimethyl-7-oxo-8-oxa-3,5-dithia-4-stannatetradecanoaat | 260-829-0 | 57583-35-4 | Repr. 2 Acute Tox. 4 STOT RE 1 Skin Sens. 1A | H361d H302 H372 (zenuwstelsel, immuunsysteem) H317 | GHS08 GHS07 Dgr | H361d H302 H372 (zenuwstelsel, immuunsysteem) H317
050-029-00-8 | dimethyltindichloride | 212-039-2 | 753-73-1 | Repr. 2 Acute Tox. 2 Acute Tox. 3 Acute Tox. 3 STOT RE 1 Skin Corr. 1B | H361d H330 H301 H311 H372 (zenuwstelsel, immuunsysteem) H314 | GHS08 GHS06 GHS05 Dgr | H361d H330 H301 H311 H372 (zenuwstelsel, immuunsysteem) H314 | EUH071
▼M15
050-030-00-3 | dibutyltindilauraat; dibutyl[bis(dodecanoyloxy)]stannaan | 201-039-8 | 77-58-7 | Muta. 2 Repr. 1B STOT RE 1 | H341 H360FD H372 (immuunsysteem) | GHS08 Dgr | H341 H360FD H372 (immuunsysteem)
▼M23
```

### eu-clp-regulation-1272-2008 p-8a7fa4be1a6abfaca509ad56 (context by lk-e19307e4-c795-49e3-9436-524d9eb01b78)

```text
Organische peroxiden (sectie 2.15) | Typen A, B, C, D, E, F
▼M12
P411 | Bij maximaal …°C/…°F bewaren. | Zelfontledende stoffen en mengsels (afdeling 2.8) | Typen A, B, C, D, E, F | — indien temperatuurregeling vereist is (overeenkomstig bijlage I, punt 2.8.2.4 of punt 2.15.2.3) of anderszins nodig wordt geacht. …Temperatuur door fabrikant/leverancier te specificeren, met gebruik van de juiste temperatuurschaal.
Organische peroxiden (afdeling 2.15) | Typen A, B, C, D, E, F
P412 | Niet blootstellen aan temperaturen boven 50 °C/122 °F. | Aerosolen (afdeling 2.3) | 1, 2, 3 | …De fabrikant/leverancier moet de juiste temperatuurschaal gebruiken.
P413 | Bulkmateriaal, indien meer dan … kg, bij temperaturen van maximaal …°C/…°F bewaren. | Voor zelfverhitting vatbare stoffen en mengsels (afdeling 2.11) | 1, 2 | … Gewicht en temperatuur door fabrikant/leverancier te specificeren, met gebruik van de juiste schaal.
P420 | Gescheiden bewaren. | Zelfontledende stoffen en mengsels (afdeling 2.8) | Typen A, B, C, D, E, F
Voor zelfverhitting vatbare stoffen en mengsels (afdeling 2.11) | 1, 2
Oxiderende vloeistoffen (afdeling 2.13) | 1
Oxiderende vaste stoffen (afdeling 2.14) | 1
Organische peroxiden (afdeling 2.15) | Typen A,B,C,D,E,F
▼M12 —————
▼B
P402 + P404 | Op een droge plaats bewaren. In gesloten verpakking bewaren. | Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2, 3
▼M12
P403 + P233 | Op een goed geventileerde plaats bewaren. In goed gesloten verpakking bewaren. | Acute toxiciteit bij inademing (afdeling 3.1) | 1, 2, 3 | — indien door de vluchtigheid van de stof of het mengsel een gevaarlijke atmosfeer kan ontstaan.
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; irritatie van de luchtwegen (afdeling 3.8) | 3
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; narcotische werking (afdeling 3.8) | 3
P403 + P235 | Op een goed geventileerde plaats bewaren. Koel bewaren. | Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3 | — voor ontvlambare vloeistoffen uit categorie 1 en andere ontvlambare vloeistoffen waarbij door de vluchtigheid van de vloeistof een explosieve omgeving kan ontstaan.
P410 + P403 | Tegen zonlicht beschermen. Op een goed geventileerde plaats bewaren. | Gassen onder druk (afdeling 2.5) | Samengeperst gas | — P410 mag weggelaten worden bij gassen in verplaatsbare gasflessen overeenkomstig verpakkingsinstructie P200 van de UN RTDG, tenzij deze gassen de neiging hebben (langzaam) te ontleden of polymeriseren.
```

### eu-clp-regulation-1272-2008 p-12d41c9d7b0c551719a8df73 (cited by lk-e19307e4-c795-49e3-9436-524d9eb01b78)

```text
Vloeibaar gemaakt gas
Opgelost gas
P410 + P412 | Tegen zonlicht beschermen. Niet blootstellen aan temperaturen boven 50 °C/122 °F. | Aerosolen (afdeling 2.3) | 1, 2, 3 | De fabrikant/leverancier moet de juiste temperatuur-schaal gebruiken.
▼M12 —————
▼M2
Tabel 6.5
Voorzorgsmaatregelen i.v.m. verwijdering
Code | Voorzorgsmaatregelen i.v.m. verwijdering | Gevarenklasse | Gevarencategorie | Voorwaarden voor gebruik
(1) | (2) | (3) | (4) | (5)
▼M19
P501 | Inhoud/verpakking afvoeren naar … | Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3 | … overeenkomstig de plaatselijke/regionale/nationale/internationale voorschriften (specificeren). De fabrikant/leverancier moet specificeren of verwijderingsverplichtingen van toepassing zijn op inhoud, container of beide.
Zelfontledende stoffen en mengsels (afdeling 2.8) | Typen A, B, C, D, E, F
Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2, 3
Oxiderende vloeistoffen (afdeling 2.13) | 1, 2, 3
Oxiderende vaste stoffen (afdeling 2.14) | 1, 2, 3
Organische peroxiden (afdeling 2.15) | Typen A, B, C, D, E, F
Ongevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 1, 2, 3, 4
Acute orale toxiciteit (afdeling 3.1) | 1, 2, 3, 4
Acute dermale toxiciteit (afdeling 3.1) | 1, 2, 3, 4
Acute toxiciteit bij inademing (afdeling 3.1) | 1, 2, 3
```

### eu-clp-regulation-1272-2008 p-fdde5280676a246e50af76aa (cited by lk-e19307e4-c795-49e3-9436-524d9eb01b78)

```text
Huidcorrosie (afdeling 3.2) | 1, 1A, 1B, 1C
Sensibilisatie van de luchtwegen (afdeling 3.4) | 1, 1A, 1B
Huidsensibilisatie (afdeling 3.4) | 1, 1A, 1B
Mutageniteit in geslachtscellen (afdeling 3.5) | 1A, 1B, 2
Kankerverwekkendheid (afdeling 3.6) | 1A, 1B, 2
Voortplantingstoxiciteit (afdeling 3.7) | 1A, 1B, 2
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling (afdeling 3.8) | 1, 2
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; irritatie van de luchtwegen (afdeling 3.8) | 3
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; narcotische werking (afdeling 3.8) | 3
Specifieke doelorgaantoxiciteit bij herhaalde blootstelling (afdeling 3.9) | 1, 2
Aspiratiegevaar (afdeling 3.10) | 1
Gevaar voor het aquatisch milieu, acuut aquatisch gevaar (afdeling 4.1) | 1
Gevaar voor het aquatisch milieu, chronisch aquatisch gevaar (afdeling 4.1) | 1, 2, 3, 4
▼M12
P502 | Raadpleeg fabrikant of leverancier voor informatie over terugwinning of recycling | Gevaar voor de ozonlaag (afdeling 5.1) | 1
▼M19
P503 | Raadpleeg fabrikant/leverancier voor informatie over verwijdering/terugwinning/recycling. | Ontplofbare stoffen (afdeling 2.1) | Instabiele ontplofbare stoffen en subklassen 1.1, 1.2, 1.3, 1.4, 1.5 | … De fabrikant/leverancier moet de passende informatiebron specificeren, in overeenstemming met de toepasselijke plaatselijke/nationale/internationale voorschriften.
▼B
2. Deel 2: voorzorgsmaatregelen
De hierna vermelde voorzorgsmaatregelen worden overeenkomstig deel 1 gekozen.
```

### eu-clp-regulation-1272-2008 p-d0f41771cba642cd320a7318 (context by lk-e19307e4-c795-49e3-9436-524d9eb01b78)

```text
Artikel 2
Definities
Voor de toepassing van deze verordening gelden de volgende definities:
1. „gevarenklasse”: de aard van het fysische, gezondheids- of milieugevaar;
2. „gevarencategorie”: onderverdeling naar de ernst van het gevaar binnen elke gevarenklasse aan de hand van criteria;
3. „gevarenpictogram”: grafische voorstelling bestaande uit een symbool en andere grafische elementen zoals een kader, een achtergrondpatroon of -kleur, bedoeld om specifieke informatie over het betrokken gevaar te verstrekken;
4. „signaalwoord”: woord ter aanduiding van de relatieve ernst van het gevaar, teneinde de lezer voor een mogelijk gevaar te waarschuwen; de volgende twee niveaus worden onderscheiden:
a) „gevaar”: signaalwoord ter aanduiding van de ernstigere gevarencategorieën;
b) „waarschuwing”: signaalwoord ter aanduiding van de minder ernstige gevarencategorieën;
5. „gevarenaanduiding”: een woordcombinatie die geldt voor een gevarenklasse en -categorie, die de aard van de gevaren van een gevaarlijke stof of een gevaarlijk mengsel omschrijft en, in voorkomend geval, de ernst van het gevaar;
6. „veiligheidsaanbeveling”: een woordcombinatie die omschrijft welke de aanbevolen maatregelen zijn om de schadelijke gevolgen van blootstelling aan een gevaarlijke stof of een gevaarlijk mengsel bij gebruik of verwijdering daarvan zo klein mogelijk te maken of te voorkomen;
7. „stof”: een chemisch element en de verbindingen ervan, zoals zij voorkomen in natuurlijke toestand of bij de vervaardiging ontstaan, met inbegrip van alle additieven die nodig zijn voor het behoud van de stabiliteit ervan en alle onzuiverheden ten gevolge van het toegepaste procedé, doch met uitzondering van elk oplosmiddel dat kan worden afgescheiden zonder aantasting van de stabiliteit van de stof of wijziging van de samenstelling ervan;
8. „mengsel”: een mengsel of oplossing bestaande uit twee of meer stoffen;
9. „voorwerp”: een object waaraan tijdens de productie een speciale vorm, oppervlak of patroon wordt gegeven waardoor zijn functie in hogere mate wordt bepaald dan door zijn chemische samenstelling;
10. „producent van een voorwerp”: elke natuurlijke of rechtspersoon die een voorwerp in de Gemeenschap produceert of assembleert;
11. „polymeer”: een stof die bestaat uit moleculen welke worden gekenmerkt door een opeenvolging van een of meer soorten monomeereenheden. Die moleculen moeten over een reeks molecuulgewichten verdeeld zijn, waarbij de verschillen in molecuulgewicht in de eerste plaats het gevolg zijn van verschillen in het aantal monomeereenheden. Een polymeer bevat het volgende:
a) een gewichtsmeerderheid van moleculen die bestaan uit ten minste drie monomeereenheden die op covalente wijze aan ten minste een andere monomeereenheid of andere reactieve stof zijn gebonden;
b) minder dan een gewichtsmeerderheid aan moleculen van hetzelfde molecuulgewicht.
In deze definitie betekent „monomeereenheid” de gereageerde vorm van een monomeer in een polymeer;
12. „monomeer”: een stof die covalente bindingen kan vormen door herhaalde koppeling van soortgelijke of ongelijke moleculen onder de voorwaarden van de voor dat proces gebruikte polymerisatiereactie;
```

### eu-clp-regulation-1272-2008 p-42af2978fd14645258f6be37 (cited by lk-e19307e4-c795-49e3-9436-524d9eb01b78)

```text
13. „registrant”: de fabrikant, of importeur van een stof, dan wel de producent of importeur van een voorwerp, die een registratie voor een stof indient overeenkomstig Verordening (EG) nr. 1907/2006;
14. „vervaardiging”: productie of extractie van stoffen in natuurlijke toestand;
15. „fabrikant”: een in de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon die in de Gemeenschap een stof vervaardigt;
16. „invoer”: het binnen het douanegebied van de Gemeenschap brengen;
17. „importeur”: een in de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon die voor de invoer verantwoordelijk is;
18. „in de handel brengen”: het aan een derde leveren of beschikbaar stellen, ongeacht of dit tegen betaling dan wel om niet geschiedt. Invoer wordt beschouwd als in de handel brengen;
19. „downstreamgebruiker”: elke in de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon, met uitzondering van de fabrikant en de importeur, die een stof als zodanig, of in een mengsel, gebruikt bij zijn industriële activiteiten of beroepsactiviteiten. Distributeurs en consumenten zijn geen downstreamgebruikers. Wederimporteurs die vrijgesteld zijn krachtens artikel 2, lid 7, onder c), van Verordening (EG) nr. 1907/2006, worden als downstreamgebruikers beschouwd;
20. „distributeur”: elke in de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon, met inbegrip van detailhandelaren, die een stof, als zodanig of in een mengsel, uitsluitend bewaart en in de handel brengt ten behoeve van derden;
21. „tussenproduct”: een stof die vervaardigd wordt voor en verbruikt wordt in of gebruikt wordt voor een chemische reactie, om omgezet te worden in een andere stof (hierna „synthese” genoemd);
22. „niet-geïsoleerd tussenproduct”: een tussenproduct dat tijdens de synthese niet opzettelijk wordt verwijderd (behalve voor bemonstering) uit de apparatuur waarin de synthese plaatsvindt. Deze apparatuur omvat het reactievat, de bijbehorende apparatuur en alle apparatuur waar de stof of stoffen tijdens een continue stroming of een batchprocedé doorheen gaan alsook het buizenstelsel voor de overbrenging van het ene vat naar het andere ten behoeve van de volgende reactiestap, maar omvat niet de tanks of andere vaten waarin de stof of stoffen na de vervaardiging worden bewaard;
23. „Agentschap”: het Europees Agentschap voor chemische stoffen, opgericht bij Verordening (EG) nr. 1907/2006;
24. „bevoegde instantie”: de instantie, instanties of organen die de lidstaten hebben aangewezen om de uit deze verordening voortvloeiende verplichtingen uit te voeren;
25. „gebruik”: elke vorm van verwerking, formulering, consumptie, opslag, bewaring, behandeling, overbrenging in containers, overbrenging van de ene container naar de andere, vermenging, vervaardiging van een voorwerp of elke andere toepassing;
26. „leverancier”: een fabrikant, importeur, downstreamgebruiker of distributeur die een stof als zodanig, of in een mengsel, of een mengsel in de handel brengt;
27. „metaallegering”: een macroscopisch homogeen metaal dat bestaat uit twee of meer chemische elementen die dusdanig met elkaar zijn verbonden dat zij niet vlot via mechanische middelen kunnen worden gescheiden. Voor de toepassing van deze verordening worden metaallegeringen als mengsels beschouwd;
28. „UN RTDG”: aanbevelingen van de Verenigde Naties over het vervoer van gevaarlijke goederen;
29. „informatieverstrekker”: de fabrikant of importeur, dan wel de groep fabrikanten of importeurs die informatie verstrekt aan het Agentschap;
30. „wetenschappelijk onderzoek en wetenschappelijke ontwikkeling”: wetenschappelijke proefneming, analyse of chemisch onderzoek in gecontroleerde omstandigheden;
31. „ondergrens”: grenswaarde voor ingedeelde verontreinigingen, additieven of afzonderlijke bestanddelen van een stof of een mengsel, boven welke zij mede bepalen of de stof, respectievelijk het mengsel moet worden ingedeeld;
32. „concentratiegrens”: drempel voor verontreinigingen, additieven of afzonderlijke bestanddelen van een stof of een mengsel, die doorslaggevend kan zijn voor de indeling van de stof, respectievelijk het mengsel;
```

### eu-clp-regulation-1272-2008 p-8e8b133d626665d0406ae3b0 (context by lk-e19307e4-c795-49e3-9436-524d9eb01b78)

```text
33. „onderverdeling”: onderscheid binnen gevarenklassen op basis van de blootstellingsroute of de aard van de effecten;
34. „M-factor”: een vermenigvuldigingsfactor. Deze is van toepassing op de concentratie van een stof die ingedeeld is als gevaarlijk voor het aquatisch milieu, acuut categorie 1 of chronisch categorie 1, en die gebruikt wordt om middels de sommatiemethode de indeling te bepalen van een mengsel waarin de stof aanwezig is;
35. „pakket”: het volledige verpakkingsproduct, bestaande uit de verpakking en de inhoud;
36. „verpakking”: een of meer houders en andere onderdelen of materialen die nodig zijn om de inhoud te bevatten en andere veiligheidsfuncties te vervullen;
37. „tussenverpakking”: verpakkingsmiddel tussen de binnenverpakkingen of de voorwerpen en de buitenverpakking;
▼M37
38. “acutetoxiciteitsschattingen”: numerieke waarden die worden gebruikt om stoffen en mengsels in te delen in een van de vier acutetoxiciteitscategorieën op basis van de orale of dermale blootstellingsroute of blootstellingsroute via inademing;
39. “gegevensdrager”: een streepjescode die, een tweedimensionaal symbool dat of een ander medium voor het automatisch identificeren en lezen van gegevens dat met een apparaat kan worden gelezen;
40. “navulling”: handeling waarbij een consument of een professionele gebruiker een verpakking vult met een gevaarlijke stof die of een gevaarlijk mengsel dat door een leverancier wordt aangeboden in het kader van een handelsactiviteit, al dan niet tegen betaling;
41. “navulpunt”: een plaats waar een leverancier gevaarlijke stoffen of mengsels aanbiedt die consumenten of professionele gebruikers door middel van navulling kunnen kopen, ofwel handmatig ofwel door middel van automatische of semi-automatische apparatuur.
▼B
```

### eu-clp-regulation-1272-2008 p-61cd2a31e9b52b3136954791 (context by lk-e19307e4-c795-49e3-9436-524d9eb01b78)

```text
Artikel 3
Gevaarlijke stoffen en mengsels en specificatie van de gevarenklassen
Een stof of mengsel waarvoor de criteria voor fysische gevaren, gezondheidsgevaren of milieugevaren van de delen 2 tot en met 5 van bijlage I vervuld zijn, is gevaarlijk en wordt ingedeeld in de toepasselijke gevarenklassen van die bijlage.
Indien in bijlage I de gevarenklassen onderverdeeld zijn op grond van de blootstellingsroute of de aard van de effecten, wordt de stof of het mengsel volgens die onderverdeling ingedeeld.
```

### eu-clp-regulation-1272-2008 p-d96e06a8aeaa6bdf07a449d1 (cited by lk-e19307e4-c795-49e3-9436-524d9eb01b78)

```text
Artikel 4
Algemene indelings-, etiketterings- en verpakkingsverplichtingen
1. Fabrikanten, importeurs en downstreamgebruikers delen stoffen en mengsels in overeenkomstig titel II alvorens zij ze in de handel brengen.
2. Onverminderd de in lid 1 bedoelde verplichtingen, delen fabrikanten, producenten van voorwerpen en importeurs stoffen die niet op de markt verkrijgbaar zijn in overeenkomstig titel II:
a) indien een stof op grond van artikel 6, artikel 7, lid 1 of lid 5, artikel 17 of artikel 18 van Verordening (EG) nr. 1907/2006 moet worden geregistreerd;
b) indien een stof op grond van artikel 7, lid 2, of artikel 9 van Verordening (EG) nr. 1907/2006 moet worden aangemeld.
▼M37
3. Indien voor een stof een geharmoniseerde indeling en etikettering overeenkomstig titel V geldt op grond van een vermelding in deel 3 van bijlage VI wordt de stof overeenkomstig die vermelding ingedeeld en wordt de indeling van de stof overeenkomstig titel II voor de onder die vermelding vallende gevarenklassen, onderverdelingen, of vormen of fysische toestanden niet bepaald.
De geharmoniseerde indeling van die stof is van toepassing op alle vormen of fysische toestanden ervan, tenzij een vermelding in deel 3 van bijlage VI bepaalt dat een geharmoniseerde indeling van toepassing is op een specifieke vorm of fysische toestand van die stof.
Wanneer de stof echter ook binnen een of meer gevarenklassen of onderverdelingen daarvan valt of zich in een vorm of fysische toestand bevindt die niet onder een vermelding in bijlage VI, deel 3, valt, wordt voor die gevarenklassen, onderverdelingen en vormen of fysische toestanden de indeling van die stof bepaald overeenkomstig titel II.
▼B
4. Indien een stof of mengsel als gevaarlijk is ingedeeld, zorgen de leveranciers ervoor dat die stof of dat mengsel geëtiketteerd en verpakt wordt overeenkomstig de titels III en IV voordat zij het in de handel brengen.
5. Bij het vervullen van hun verantwoordelijkheden als bedoeld in lid 4, kunnen distributeurs de indeling van een stof of mengsel gebruiken zoals die overeenkomstig titel II door een actor in de toeleveringsketen is bepaald.
6. Bij het vervullen van hun verantwoordelijkheden als bedoeld in de leden 1 en 4, kunnen downstreamgebruikers de indeling van een stof of mengsel gebruiken zoals die overeenkomstig titel II door een actor in de toeleveringsketen is bepaald, mits zij de samenstelling van de stof of het mengsel niet wijzigen.
7. Een mengsel als bedoeld in bijlage II, deel 2, dat een stof bevat die als gevaarlijk is ingedeeld, mag niet in de handel worden gebracht, tenzij het overeenkomstig titel III is geëtiketteerd.
8. Voor de toepassing van deze verordening worden de in bijlage I, punt 2.1, bedoelde voorwerpen ingedeeld, geëtiketteerd en verpakt overeenkomstig de voorschriften voor stoffen en mengsels, voordat zij in de handel worden gebracht.
9. Leveranciers in een toeleveringsketen werken samen om aan de indelings-, etiketterings- en verpakkingsverplichtingen van deze verordening te voldoen.
10. Stoffen en mengsels worden uitsluitend in de handel gebracht indien zij voldoen aan deze verordening.
▼M37
11. Een stof of mengsel wordt alleen in de handel gebracht als een in de Unie gevestigde leverancier die op het etiket wordt vermeld, tijdens een industriële of beroepsactiviteit voldoet aan de voorschriften van deze verordening met betrekking tot de desbetreffende stoffen of het desbetreffende mengsel.
```

### eu-clp-regulation-1272-2008 p-6cae4502e68066d33c1d5a58 (context by lk-e19307e4-c795-49e3-9436-524d9eb01b78)

```text
▼B
TITEL II
GEVARENINDELING
HOOFDSTUK 1
Inventarisatie en bestudering van informatie
```

### eu-clp-regulation-1272-2008 p-417778be035ac2f740483f60 (context by lk-e19307e4-c795-49e3-9436-524d9eb01b78)

```text
| EN | To avoid risks to human health and the environment, comply with the instructions for use.
| FR | Respectez les instructions d’utilisation pour éviter les risques pour la santé humaine et l’environnement.
| GA | Chun contúirtí do shláinte an duine agus don timpeallacht a sheachaint, clóigh leis na treoracha maidir le húsáid.
▼M5
| HR | Da bi se izbjegli rizici za zdravlje ljudi i okoliš, treba se pridržavati uputa za uporabu.
▼B
| IT | Per evitare rischi per la salute umana e per l'ambiente, seguire le istruzioni per l'uso.
| LT | Siekiant išvengti neigiamo poveikio žmonių sveikatai ir aplinkai, laikytis naudojimo instrukcijų.
| LV | Lai izvairītos no riska cilvēku veselībai un videi, ievērojiet lietošanas pamācību.
| HU | Az emberi egészség és a környezet veszélyeztetésének elkerülése érdekében be kell tartani a használati utasítás előírásait.
| MT | Biex jiġu evitati r-riskji għal saħħet il-bniedem u għall-ambjent, ħares l-istruzzjonijiet dwar l-użu.
| NL | Volg de gebruiksaanwijzing om gevaar voor de menselijke gezondheid en het milieu te voorkomen.
| PL | W celu uniknięcia zagrożeń dla zdrowia ludzi i środowiska, należy stosować się do instrukcji użycia.
| PT | Para evitar riscos para a saúde humana e para o ambiente, respeitar as instruções de utilização.
| RO | Pentru a evita riscurile pentru sănătatea umană și mediul înconjurător, respectați instrucțiunile de utilizare.
| SK | Dodržiavajte návod na používanie, aby ste zabránili vzniku rizík pre ľudské zdravie a životné prostredie.
| SL | Da bi se izognili tveganjem za ljudi in okolje, ravnajte v skladu z navodili za uporabo.
| FI | Noudata käyttöohjeita ihmisen terveydelle ja ympäristölle aiheutuvien vaarojen välttämiseksi.
| SV | För att undvika risker för människors hälsa och för miljön, följ bruksanvisningen.
BIJLAGE IV
```

### eu-clp-regulation-1272-2008 p-d888a7efaf28becda4cd1329 (cited by lk-e19307e4-c795-49e3-9436-524d9eb01b78)

```text
LIJST VAN VOORZORGSMAATREGELEN
▼M19
In deze bijlage wordt een matrix uiteengezet met daarin de aanbevolen veiligheidsaanbevelingen voor elke gevarenklasse en gevarencategorie per type veiligheidsaanbeveling. De matrix dient als leidraad om passende veiligheidsaanbevelingen te kiezen en bevat elementen voor alle categorieën veiligheidsaanbeveling. Alle specifieke elementen die verband houden met een bepaalde gevarenklasse, moeten worden gebruikt. Daarnaast worden zo nodig ook algemene, niet aan een specifieke gevarenklasse of -categorie verbonden veiligheidsaanbevelingen gebruikt.
Om bij de toepassing van veiligheidsaanbevelingen voor flexibiliteit te zorgen, wordt het combineren of consolideren van veiligheidsaanbevelingen aanbevolen om op het etiket ruimte te sparen en de leesbaarheid te verhogen. De matrix en de tabellen in deel 1 van deze bijlage bevatten een aantal gecombineerde veiligheidsaanbevelingen. Dit zijn echter slechts voorbeelden; leveranciers mogen de teksten van veiligheidsaanbevelingen verder combineren en consolideren daar waar dit de helderheid en begrijpelijkheid van informatie op etiketten verhoogt, overeenkomstig artikel 22 en artikel 28, lid 3.
Niettegenstaande artikel 22 mag de tekst van veiligheidsaanbevelingen die voorkomen op etiketten en veiligheidsinformatiebladen, enigszins afwijken van de in deze bijlage uiteengezette tekst, mits dergelijke afwijkingen bevorderlijk zijn voor de communicatie van veiligheidsinformatie en het veiligheidsadvies niet wordt afgezwakt of in het gedrang komt. Hierbij zijn inbegrepen spellingsvarianten, synoniemen en andere equivalente termen die passend zijn in de regio waar het product wordt geleverd en gebruikt.
▼M4
In de veiligheidsaanbevelingen worden vierkante haakjes […] gebruikt om aan te geven dat de tekst daartussen niet altijd van toepassing is, en alleen in bepaalde omstandigheden moet worden gebruikt. In zulke gevallen worden de voorwaarden voor gebruik van de tekst in kolom 5 uiteengezet.
▼M12
Een schuine streep [/] in de tekst van een veiligheidsaanbeveling in de kolom (2) geeft aan dat tussen de door die schuine streep gescheiden woorden of woordgroepen moet worden gekozen overeenkomstig de aanwijzingen van kolom (5).
▼M4
Drie punten […] in de tekst van een veiligheidsaanbeveling in kolom 2 worden gebruikt om aan te geven dat details over de te verstrekken gegevens te vinden zijn in kolom 5.
▼M12
Wanneer in de tekst in kolom 5 is aangegeven dat een veiligheidsaanbeveling kan worden weggelaten indien er een andere veiligheidsaanbeveling is vermeld op het etiket, kan deze informatie worden gebruikt voor de selectie van veiligheidsaanbeveling overeenkomstig de artikelen 22 en 28.
▼B
1. Deel 1: criteria voor de keuze van voorzorgsmaatregelen
Tabel 6.1
Algemene voorzorgsmaatregelen
Code | Algemene voorzorgsmaatregelen | Gevarenklasse | Gevarencategorie | Voorwaarden voor gebruik
(1) | (2) | (3) | (4) | (5)
P101 | Bij het inwinnen van medisch advies de verpakking of het etiket meenemen. | naar gelang van het geval | | Consumentenproducten
```

### eu-clp-regulation-1272-2008 p-1b918ac944b9370e7e20fa24 (context by lk-e19307e4-c795-49e3-9436-524d9eb01b78)

```text
P102 | Buiten bereik van kinderen houden. | naar gelang van het geval | | Consumentenproducten
▼M19
P103 | Lees aandachtig en volg alle instructies op | naargelang van het geval | | Consumentenproducten — weglaten waar P202 wordt gebruikt
▼B
Tabel 6.2
Voorzorgsmaatregelen i.v.m. preventie
Code | Voorzorgsmaatregelen i.v.m. preventie | Gevarenklasse | Gevarencategorie | Voorwaarden voor gebruik
(1) | (2) | (3) | (4) | (5)
▼M19
P201 | Vóór gebruik speciale aanwijzingen raadplegen. | Ontplofbare stoffen (afdeling 2.1) | Instabiele ontplofbare stoffen
Mutageniteit in geslachtscellen (afdeling 3.5) | 1A, 1B, 2 | Consumentenproducten — weglaten waar P202 wordt gebruikt
Kankerverwekkendheid (afdeling 3.6) | 1A, 1B, 2
Voortplantingstoxiciteit (afdeling 3.7) | 1A, 1B, 2
Voortplantingstoxiciteit — effecten op of via lactatie (afdeling 3.7) | Aanvullende categorie
P202 | Pas gebruiken nadat u alle veiligheidsvoorschriften gelezen en begrepen heeft. | Ontvlambare gassen (afdeling 2.2) | A, B (chemisch instabiele gassen)
Mutageniteit in geslachtscellen (afdeling 3.5) | 1A, 1B, 2
Kankerverwekkendheid (afdeling 3.6) | 1A, 1B, 2
Voortplantingstoxiciteit (afdeling 3.7) | 1A, 1B, 2
Voortplantingstoxiciteit — effecten op of via lactatie (afdeling 3.7) | Aanvullende categorie
P210 | Verwijderd houden van warmte, hete oppervlakken, vonken, open vuur en andere ontstekingsbronnen. Niet roken. | Ontplofbare stoffen (afdeling 2.1) | Subklassen 1.1, 1.2, 1.3, 1.4, 1.5
```

### eu-clp-regulation-1272-2008 p-4be11a0cf21bf10898bda2e7 (context by lk-e19307e4-c795-49e3-9436-524d9eb01b78)

```text
Tabel 1.1
Voorzorgsmaatregelen — Algemeen
P101 | Taal
| BG | При необходимост от медицинска помощ, носете опаковката или етикета на продукта.
| ES | Si se necesita consejo médico, tener a mano el envase o la etiqueta.
| CS | Je-li nutná lékařská pomoc, mějte po ruce obal nebo štítek výrobku.
| DA | Hvis der er brug for lægehjælp, medbring da beholderen eller etiketten.
| DE | Ist ärztlicher Rat erforderlich, Verpackung oder Kennzeichnungsetikett bereithalten.
| ET | Arsti poole pöördudes võtta kaasa toote pakend või etikett.
| EL | Εάν ζητήσετε ιατρική συμβουλή, να έχετε μαζί σας τον περιέκτη του προϊόντος ή την ετικέτα.
| EN | If medical advice is needed, have product container or label at hand.
| FR | En cas de consultation d’un médecin, garder à disposition le récipient ou l’étiquette.
| GA | Más gá comhairle liachta, bíodh coimeádán nó lipéad an táirge ina aice láimhe.
▼M5
| HR | Ako je potrebna liječnička pomoć pokazati spremnik ili naljepnicu.
▼B
| IT | In caso di consultazione di un medico, tenere a disposizione il contenitore o l'etichetta del prodotto.
| LV | Medicīniska padoma nepieciešamības gadījumā attiecīgā informācija ir norādīta uz iepakojuma vai etiķetes.
| LT | Jei reikalinga gydytojo konsultacija, su savimi turėkite produkto talpyklą ar jo etiketę.
| HU | Orvosi tanácsadás esetén tartsa kéznél a termék edényét vagy címkéjét.
```

### eu-clp-regulation-1272-2008 p-b6da3914aba2e8f2ef022249 (context by lk-e19307e4-c795-49e3-9436-524d9eb01b78)

```text
Artikel 21
Gevarenaanduidingen
1. Op het etiket worden de toepasselijke gevarenaanduidingen vermeld overeenkomstig de indeling van de gevaarlijke stof of het gevaarlijk mengsel.
2. Voor elke indeling zijn de toepasselijke gevarenaanduidingen aangegeven in de tabellen met de etiketteringselementen voor elke gevarenklasse in bijlage I, delen 2 tot en met 5.
3. Indien een stof in bijlage VI, deel 3, is opgenomen, wordt de gevarenaanduiding voor elke specifieke indeling onder de vermelding in dat deel op het etiket gebruikt, samen met de in lid 2 bedoelde gevarenaanduidingen voor elke andere indeling die niet onder de bedoelde vermelding valt.
4. De te gebruiken gevarenaanduidingen staan vermeld in bijlage III.
```

### eu-clp-regulation-1272-2008 p-fe7d606871564549a6b095a3 (cited by lk-e19307e4-c795-49e3-9436-524d9eb01b78)

```text
Artikel 22
Veiligheidsaanbevelingen
1. Op het etiket worden de toepasselijke veiligheidsaanbevelingen vermeld.
2. De veiligheidsaanbevelingen worden gekozen uit die welke zijn vermeld in de tabellen met de etiketteringselementen voor elke gevarenklasse in bijlage I, delen 2 tot en met 5.
3. De veiligheidsaanbevelingen worden gekozen aan de hand van de criteria in bijlage IV, deel 1, met inachtneming van de gevarenaanduidingen en de beoogde of geïdentificeerde vormen van gebruik van de stof of het mengsel.
4. De te gebruiken veiligheidsaanbevelingen staan vermeld in bijlage IV, deel 2.
```

### eu-clp-regulation-1272-2008 p-be0633f716eaf9637aada202 (context by lk-e19307e4-c795-49e3-9436-524d9eb01b78)

```text
Artikel 23
Afwijkingen van de van de etiketteringsvoorschriften in bijzondere gevallen
De specifieke etiketteringsvoorschriften van bijlage I, punt 1.3, gelden voor:
a) verplaatsbare gasflessen;
b) gasflessen bedoeld voor propaan, butaan of vloeibaar petroleumgas;
c) aërosolen en van een vaste verstuiver voorziene houders die stoffen of mengsels bevatten die als gevaarlijk bij aspiratie zijn ingedeeld;
d) metalen in massieve vorm, legeringen, mengsels die polymeren bevatten, mengsels die elastomeren bevatten;
e) ontplofbare stoffen als bedoeld in bijlage I, punt 2.1, die in de handel worden gebracht met het oog op hun explosieve of pyrotechnische eigenschappen;
▼M12
f) stoffen en mengsels die zijn ingedeeld als bijtend voor metalen, maar niet zijn ingedeeld voor huidcorrosie of ernstig oogletsel (categorie 1);
▼M37
g) munitie als gedefinieerd in artikel 1, lid 1, punt 3), van Richtlijn (EU) 2021/555 van het Europees Parlement en de Raad ( 3 ), tenzij het een voorwerp is dat binnen het toepassingsgebied van artikel 4, lid 8, van de onderhavige verordening valt.
▼B
```

### eu-clp-regulation-1272-2008 p-245c0898b0b47fbb345ce186 (context by lk-e19307e4-c795-49e3-9436-524d9eb01b78)

```text
Artikel 27
Voorrangsbeginselen voor gevarenaanduidingen
Indien een stof of mengsel in verscheidene gevarenklassen of in verscheidene onderverdelingen van een gevarenklasse is ingedeeld, worden op het etiket alle uit de indeling voortvloeiende gevarenaanduidingen aangebracht, tenzij dat onmiskenbaar leidt tot dubbele of overbodige aanduidingen.
```

### eu-clp-regulation-1272-2008 p-d146310f1f6688d219cf0aa9 (cited by lk-e19307e4-c795-49e3-9436-524d9eb01b78)

```text
Artikel 28
Voorrangsbeginselen voor veiligheidsaanbevelingen
1. Indien de keuze van de veiligheidsaanbevelingen ertoe leidt dat bepaalde veiligheidsaanbevelingen duidelijk overbodig dan wel voor de stof, het mengsel of de verpakking in kwestie duidelijk onnodig zijn, worden die veiligheidsaanbevelingen niet op het etiket vermeld.
2. Indien de stof of het mengsel aan het publiek wordt aangeboden, wordt één veiligheidsaanbeveling betreffende de verwijdering van die stof of dat mengsel alsook betreffende de verwijdering van de verpakking, op het etiket vermeld, tenzij dit niet vereist is uit hoofde van artikel 22 van deze verordening.
In alle andere gevallen zijn veiligheidsaanbevelingen betreffende verwijdering niet vereist als duidelijk is dat de verwijdering van de stof of het mengsel of de verpakking geen gevaar voor de gezondheid van de mens of voor het milieu oplevert.
3. Op het etiket worden niet meer dan zes veiligheidsaanbevelingen vermeld, tenzij dat nodig is om de aard en de ernst van de gevaren aan te geven.
```

### eu-clp-regulation-1272-2008 p-9c820443c607e016e306e9c1 (context by lk-e19307e4-c795-49e3-9436-524d9eb01b78)

```text
Artikel 29
Vrijstelling van de voorschriften voor het etiketteren en verpakken
▼M37
1. Indien de vorm van de verpakking van die aard is, of de verpakking dermate klein is, dat onmogelijk kan worden voldaan aan de in artikel 31 vastgestelde voorschriften voor een etiket gesteld in de officiële talen van de lidstaat waar de stof of het mengsel in de handel wordt gebracht, worden de etiketteringselementen als bedoeld in artikel 17, lid 1, verstrekt overeenkomstig punt 1.5.1 van bijlage I.
▼B
2. Indien niet alle informatie op het etiket kan worden verstrekt zoals in lid 1 is vermeld, mag de informatie op het etiket worden beperkt overeenkomstig bijlage I, afdeling 1.5.2.
▼M37
3. Indien een gevaarlijke stof of gevaarlijk mengsel als bedoeld in deel 5 van bijlage II aan het publiek wordt aangeboden zonder verpakking, wordt de etiketteringsinformatie verstrekt overeenkomstig de bepaling die in dat deel naar die stof of dat mengsel verwijst.
▼B
4. Voor bepaalde als gevaarlijk voor het milieu ingedeelde mengsels kan in uitzonderingen op bepaalde voorschriften inzake milieuetikettering of in specifieke voorschriften met betrekking tot milieuetikettering worden voorzien overeenkomstig de in artikel 53 bedoelde procedure, indien een beperking van de milieueffecten kan worden aangetoond. Die uitzonderingen of specifieke voorschriften worden omschreven in bijlage II, deel 2.
▼M21
4 bis.
Wanneer de indiener krachtens bijlage VIII een unieke formule-identificatie creëert, kan de indiener ervoor kiezen deze niet op te nemen in de aanvullende informatie op het etiket, maar op een andere manier te vermelden die op grond van deel A, punt 5, van die bijlage is toegestaan.
▼M37
4 ter.
In afwijking van artikel 17, lid 1, is het etiketteringsvoorschrift van dat artikel niet van toepassing op de verpakking van munitie die is bestemd voor gebruik door de strijdkrachten, indien etikettering overeenkomstig dat voorschrift een onaanvaardbaar veiligheidsrisico voor de munitie, het militair personeel of het burgerpersoneel zou inhouden en er niet voor voldoende camouflage kan worden gezorgd.
In het in de eerste alinea van dit lid bedoelde geval verstrekken fabrikanten, importeurs en downstreamgebruikers aan de strijdkrachten het veiligheidsinformatieblad of, indien er geen veiligheidsinformatieblad vereist is, een kopie van de etiketteringselementen zoals bepaald in artikel 17.
▼B
5. De Commissie kan het Agentschap verzoeken nadere ontwerpen voor vrijstelling van de etiketterings- en verpakkingsvoorschriften op te stellen en die aan haar voor te leggen.
▼M37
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

### eu-clp-regulation-1272-2008 p-a0b3355eee7dfeec6b5a7846 (context by lk-f2740921-8c61-42c7-a1ab-7e524ac8372b)

```text
Mutageniteit in geslachtscellen (afdeling 3.5) | 1A, 1B, 2
Kankerverwekkendheid (afdeling 3.6) | 1A, 1B, 2
Voortplantingstoxiciteit (afdeling 3.7) | 1A, 1B, 2
Voortplantingstoxiciteit — effecten op of via lactatie (afdeling 3.7) | Aanvullende categorie
▼B
P314 | Bij onwel voelen een arts raadplegen. | Specifieke doelorgaantoxiciteit bij herhaalde blootstelling (afdeling 3.9) | 1, 2
P315 | Onmiddellijk een arts raadplegen. | Gassen onder druk (afdeling 2.5) | Sterk gekoeld vloeibaar gas
▼M12
P320 | Specifieke behandeling dringend vereist (zie … op dit etiket). | Acute toxiciteit bij inademing (afdeling 3.1) | 1, 2 | — indien onmiddellijk een antidotum moet worden toegediend. … Verwijzen naar aanvullende eerstehulpmaatregel.
P321 | Specifieke behandeling vereist (zie … op dit etiket). | Acute toxiciteit bij orale blootstelling (afdeling 3.1) | 1, 2, 3 | — indien onmiddellijk een antidotum moet worden toegediend. … Verwijzen naar aanvullende eerstehulpmaatregel.
Acute dermale toxiciteit (afdeling 3.1) | 1, 2, 3, 4 | — indien aangeraden wordt onmiddellijk maatregelen te nemen, bijvoorbeeld een specifiek reinigingsmiddel te gebruiken. … Verwijzen naar aanvullende eerstehulpmaatregel.
Acute toxiciteit bij inademing (afdeling 3.1) | 3 | — indien onmiddellijk specifieke maatregelen moeten worden genomen. … Verwijzen naar aanvullende eerstehulpmaatregel.
Huidcorrosie (afdeling 3.2) | 1, 1A, 1B, 1C | … Verwijzen naar aanvullende eerstehulpmaatregel. De fabrikant/leverancier kan in voorkomend geval een reinigingsmiddel specificeren.
Huidirritatie (afdeling 3.2) | 2
Huidsensibilisatie (afdeling 3.4) | 1, 1A, 1B
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling (afdeling 3.8) | 1 | — indien onmiddellijk maatregelen moeten worden genomen. … Verwijzen naar aanvullende eerstehulpmaatregel.
▼M4 —————
▼B
P330 | De mond spoelen. | Acute orale toxiciteit (afdeling 3.1) | 1, 2, 3, 4
Huidcorrosie (afdeling 3.2) | 1A, 1B, 1C
```

### eu-clp-regulation-1272-2008 p-b61c16bc80b24b5b2bcc4854 (cited by lk-f2740921-8c61-42c7-a1ab-7e524ac8372b)

```text
P331 | GEEN braken opwekken. | Huidcorrosie (afdeling 3.2) | 1A, 1B, 1C
Aspiratiegevaar (afdeling 3.10) | 1
▼M19
P332 | Bij huidirritatie: | Huidirritatie (afdeling 3.2) | 2 | mag weggelaten worden als P333 op het etiket staat.
▼M2
P333 | Bij huidirritatie of uitslag: | Huidsensibilisatie (afdeling 3.4) | 1, 1A, 1B
▼M12
P334 | In koud water onderdompelen [of nat verband aanbrengen]. | Pyrofore vloeistoffen (afdeling 2.9) | 1 | — de tekst tussen vierkante haakjes moet gebruikt worden voor pyrofore vloeistoffen en pyrofore vaste stoffen
Pyrofore vaste stoffen (afdeling 2.10) | 1
Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2 | Alleen „in koud water onderdompelen” gebruiken. De tekst tussen vierkante haakjes moet niet worden gebruikt.
▼B
P335 | Losse deeltjes van de huid afvegen. | Pyrofore vaste stoffen (afdeling 2.10) | 1
Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2
P336 | Bevroren lichaamsdelen met lauw water ontdooien. Niet wrijven. | Gassen onder druk (afdeling 2.5) | Sterk gekoeld vloeibaar gas
P337 | Bij aanhoudende oogirritatie: | Oogirritatie (afdeling 3.3) | 2
P338 | Contactlenzen verwijderen, indien mogelijk; blijven spoelen. | Huidcorrosie (afdeling 3.2) | 1A, 1B, 1C
Ernstig oogletsel/oogirritatie (afdeling 3.3) | 1
Oogirritatie (afdeling 3.3) | 2
▼M4
P340 | De persoon in de frisse lucht brengen en ervoor zorgen dat deze gemakkelijk kan ademen. | Acute toxiciteit bij inademing (sectie 3.1) | 1, 2, 3, 4
```

### eu-clp-regulation-1272-2008 p-32063df0c5d5f81a557f9b08 (context by lk-f2740921-8c61-42c7-a1ab-7e524ac8372b)

```text
Huidcorrosie (sectie 3.2) | 1A, 1B, 1C
Sensibilisatie van de luchtwegen (sectie 3.4) | 1, 1A, 1B
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; irritatie van de luchtwegen (sectie 3.8) | 3
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; narcotische werking (sectie 3.8) | 3
▼M4 —————
▼M2
P342 | Bij ademhalingssymptomen: | Sensibilisatie van de luchtwegen (afdeling 3.4) | 1, 1A, 1B
▼M4 —————
▼B
P351 | Voorzichtig afspoelen met water gedurende een aantal minuten. | Huidcorrosie (afdeling 3.2) | 1A, 1B, 1C
Ernstig oogletsel/oogirritatie (afdeling 3.3) | 1
Oogirritatie (afdeling 3.3) | 2
▼M4
P352 | Met veel water/… wassen. | Acute dermale toxiciteit (sectie 3.1) | 1, 2, 3, 4 | … De fabrikant/leverancier kan in voorkomend geval een reinigingsmiddel specificeren, of kan in uitzonderlijke gevallen een alternatief voorstellen wanneer water duidelijk ongeschikt is.
Huidirritatie (sectie 3.2) | 2
Huidsensibilisatie (sectie 3.4) | 1, 1A, 1B
▼M12
P353 | Huid met water afspoelen [of afdouchen]. | Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3 | — de tekst tussen vierkante haakjes moet worden opgenomen wanneer de fabrikant/leverancier dit van toepassing acht voor de specifieke chemische stof.
Huidcorrosie (afdeling 3.2) | 1, 1A, 1B, 1C
▼B
```

### eu-clp-regulation-1272-2008 p-ecb82b8362d676659ec3d81b (context by lk-f2e095d4-8a61-4721-8c12-78bbf69e9a80)

```text
016-002-00-X | bariumsulfide | 244-214-4 | 21109-95-5 | Acute Tox. 4 * Acute Tox. 4 * Aquatic Acute 1 | H332 H302 H400 | GHS07 GHS09 Wng | H332 H302 H400 | EUH031
016-003-00-5 | bariumpolysulfiden | 256-814-3 | 50864-67-0 | Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 Aquatic Acute 1 | H319 H335 H315 H400 | GHS07 GHS09 Wng | H319 H335 H315 H400 | EUH031
016-004-00-0 | calciumsulfide | 243-873-5 | 20548-54-3 | Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 Aquatic Acute 1 | H319 H335 H315 H400 | GHS07 GHS09 Wng | H319 H335 H315 H400 | EUH031
016-005-00-6 | calciumpolysulfiden | 215-709-2 | 1344-81-6 | Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 Aquatic Acute 1 | H319 H335 H315 H400 | GHS07 GHS09 Wng | H319 H335 H315 H400 | EUH031
016-006-00-1 | dikaliumsulfide; kaliumsulfide | 215-197-0 | 1312-73-8 | Skin Corr. 1B Aquatic Acute 1 | H314 H400 | GHS05 GHS09 Dgr | H314 H400 | EUH031
016-007-00-7 | kaliumpolysulfiden | 253-390-1 | 37199-66-9 | Skin Corr. 1B Aquatic Acute 1 | H314 H400 | GHS05 GHS09 Dgr | H314 H400 | EUH031
016-008-00-2 | ammoniumpolysulfiden | 232-989-1 | 9080-17-5 | Skin Corr. 1B Aquatic Acute 1 | H314 H400 | GHS05 GHS09 Dgr | H314 H400 | EUH031 | EUH031: C ≥1 %
016-009-00-8 | dinatriumsulfide; natriumsulfide | 215-211-5 | 1313-82-2 | Acute Tox. 3 * Acute Tox. 4 * Skin Corr. 1B Aquatic Acute 1 | H311 H302 H314 H400 | GHS06 GHS05 GHS09 Dgr | H311 H302 H314 H400
016-010-00-3 | natriumpolysulfiden | 215-686-9 | 1344-08-7 | Acute Tox. 3 * Skin Corr. 1B Aquatic Acute 1 | H301 H314 H400 | GHS06 GHS05 GHS09 Dgr | H301 H314 H400 | EUH031
▼M35
016-011-00-9 | zwaveldioxide | 231-195-2 | 7446-09-5 | Press. Gas Acute Tox. 3 STOT SE 1 Skin. Corr. 1B | H331 H370 (luchtwegen) (inademing) H314 | GHS04 GHS06 GHS08 GHS05 Dgr | H331 H370 (luchtwegen) (inademing) H314 | | inademing: ATE = 1 000 ppmV (gassen) | U, 5
▼M16
016-012-00-4 | dizwaveldichloride; zwavelmonochloride | 233-036-2 | 10025-67-9 | Acute Tox. 3 * Acute Tox. 4 * Skin Corr. 1A Aquatic Acute 1 | H301 H332 H314 H400 | GHS06 GHS05 GHS09 Dgr | H301 H332 H314 H400 | EUH014 EUH029 | STOT SE 3; H335: C ≥ 1 %
016-013-00-X | zwaveldichloride | 234-129-0 | 10545-99-0 | Skin Corr. 1B STOT SE 3 Aquatic Acute 1 | H314 H335 H400 | GHS05 GHS07 GHS09 Dgr | H314 H335 H400 | EUH014 | STOT SE 3; H335: C ≥ 5 %
016-014-00-5 | zwaveltetrachloride | — | 13451-08-6 | Skin Corr. 1B Aquatic Acute 1 | H314 H400 | GHS05 GHS09 Dgr | H314 H400 | EUH014 | STOT SE 3; H335: C ≥ 5 %
016-015-00-0 | thionyldichloride; thionylchloride | 231-748-8 | 7719-09-7 | Acute Tox. 4 * Acute Tox. 4 * Skin Corr. 1A | H332 H302 H314 | GHS05 GHS07 Dgr | H332 H302 H314 | EUH014 EUH029 | STOT SE 3; H335: C ≥ 1 %
016-016-00-6 | sulfurylchloride | 232-245-6 | 7791-25-5 | Skin Corr. 1B STOT SE 3 | H314 H335 | GHS05 GHS07 Dgr | H314 H335 | EUH014
016-017-00-1 | chloorsulfonzuur | 232-234-6 | 7790-94-5 | Skin Corr. 1A STOT SE 3 | H314 H335 | GHS05 GHS07 Dgr | H314 H335 | EUH014
016-018-00-7 | fluorsulfonzuur | 232-149-4 | 7789-21-1 | Acute Tox. 4 * Skin Corr. 1A | H332 H314 | GHS05 GHS07 Dgr | H332 H314
016-019-00-2 | oleum (rokend zwavelzuur) … % SO3 | — | — | Skin Corr. 1A STOT SE 3 | H314 H335 | GHS05 GHS07 Dgr | H314 H335 | EUH014 | | B
```

### eu-clp-regulation-1272-2008 p-f3af5d321870723d883f551c (cited by lk-f2e095d4-8a61-4721-8c12-78bbf69e9a80)

```text
016-020-00-8 | zwavelzuur … % | 231-639-5 | 7664-93-9 | Skin Corr. 1A | H314 | GHS05 Dgr | H314 | | Skin Corr. 1A; H314: C ≥ 15 % Skin Irrit. 2; H315: 5 % ≤ C < 15 % Eye Irrit. 2; H319: 5 % ≤ C < 15 % | B
016-021-00-3 | methaanthiol; methylmercaptaan | 200-822-1 | 74-93-1 | Flam. Gas. 1 Press. Gas Acute Tox. 3 * Aquatic Acute 1 Aquatic Chronic 1 | H220 H331 H400 H410 | GHS02 GHS04 GHS06 GHS09 Dgr | H220 H331 H410 | | | U
▼M36
016-022-00-9 | ethaanthiol; ethylmercaptaan | 200-837-3 | 75-08-1 | Flam. Liq. 1 Acute Tox. 3 Acute Tox. 4 Aquatic Acute 1 Aquatic Chronic 1 | H224 H331 H302 H400 H410 | GHS02 GHS06 GHS09 Dgr | H224 H331 H302 H410 | | inademing: ATE = 7,1 mg/l (dampen) oraal: ATE = 680 mg/kg lg
▼M16
016-023-00-4 | dimethylsulfaat | 201-058-1 | 77-78-1 | Carc. 1B Muta. 2 Acute Tox. 2 * Acute Tox. 3 * Skin Corr. 1B Skin Sens. 1 | H350 H341 H330 H301 H314 H317 | GHS06 GHS08 GHS05 Dgr | H350 H341 H330 H301 H314 H317 | | Carc. 1B; H350: C ≥ 0,01 % Muta. 2 H341: C ≥ 0,01 % STOT SE 3; H335: C ≥ 5 %
016-024-00-X | dimexano (ISO); bis(methoxythiocarbonyl)disulfide | 215-993-8 | 1468-37-7 | Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H302 H400 H410 | GHS07 GHS09 Wng | H302 H410
016-025-00-5 | disul (ISO); 2-(2,4-dichloorfenoxy)ethylwaterstofsulfaat; 2,4-DES | 205-259-5 | 149-26-8 | Acute Tox. 4 * Skin Irrit. 2 Eye Dam. 1 | H302 H315 H318 | GHS05 GHS07 Dgr | H302 H315 H318
016-026-00-0 | sulfamidezuur; sulfaminezuur; amidosulfonzuur | 226-218-8 | 5329-14-6 | Eye Irrit. 2 Skin Irrit. 2 Aquatic Chronic 3 | H319 H315 H412 | GHS07 Wng | H319 H315 H412
016-027-00-6 | diëthylsulfaat | 200-589-6 | 64-67-5 | Carc. 1B Muta. 1B Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * Skin Corr. 1B | H350 H340 H332 H312 H302 H314 | GHS05 GHS08 GHS07 Dgr | H350 H340 H332 H312 H302 H314
016-028-00-1 | natriumdithioniet; natriumhydrosulfiet | 231-890-0 | 7775-14-6 | Self-heat. 1 Acute Tox. 4 * | H251 H302 | GHS02 GHS07 Dgr | H251 H302 | EUH031
016-029-00-7 | p-tolueensulfonzuur, (met meer dan 5 % H2SO4) | — | — | Skin Corr. 1B | H314 | GHS05 Dgr | H314 | | Skin Corr. 1B; H314: C ≥ 25 % Skin Irrit. 2; H315: 10 % ≤ C < 25 % Eye Irrit. 2; H319: 10 % ≤ C < 25 %
016-030-00-2 | p-tolueensulfonzuur (met ten hoogste 5 % H2SO4) | 203-180-0 | 104-15-4 | Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 | H319 H335 H315 | GHS07 Wng | H319 H335 H315 | | STOT SE 3; H335: C ≥ 20 %
016-031-00-8 | tetrahydrothiofeen-1,1-dioxide; sulfolaan | 204-783-1 | 126-33-0 | Acute Tox. 4 * | H302 | GHS07 Wng | H302
016-032-00-3 | 1,3-propaansulton; 1,2-oxathiolaan-2,2-dioxide | 214-317-9 | 1120-71-4 | Carc. 1B Acute Tox. 4 * Acute Tox. 4 * | H350 H312 H302 | GHS08 GHS07 Dgr | H350 H312 H302 | | Carc. 1B; H350: C ≥ 0,01 %
016-033-00-9 | dimethylsulfamoylchloride | 236-412-4 | 13360-57-1 | Carc. 1B Acute Tox. 2 * Acute Tox. 4 * Acute Tox. 4 * Skin Corr. 1B | H350 H330 H312 H302 H314 | GHS06 GHS05 GHS08 Dgr | H350 H330 H312 H302 H314
016-034-00-4 | tetranatrium-3,3'-(piperazine-1,4-diylbis((6-chloor-1,3,5-triazine-4,2-diyl)imino(2-aceetamido)-4,1-fenyleenazo))bis(naftaleen-1,5- disulfonaat) | 400-010-9 | 81898-60-4 | Skin Sens. 1 | H317 | GHS07 Wng | H317
016-035-00-X | pentanatrium-5-anilino-3-(4-(4-(6-chloor-4-(3-sulfonatoanilino)-1,3,5-triazine-2-ylamino)-2,5-dimethylfenylazo)-2,5-disulfonatofenylazo)-4-hydroxynaftaleen-2,7-disulfonaat | 400-120-7 | — | Eye Irrit. 2 | H319 | GHS07 Wng | H319
016-036-00-5 | tetranatrium-5-(4,6-dichloor-5-cyaanpyrimidine-2-ylamino)-4-hydroxy-2,3-azodinaftaleen-1,2,5,7-disulfonaat | 400-130-1 | — | Resp. Sens. 1 Aquatic Chronic 2 | H334 H411 | GHS08 GHS09 Dgr | H334 H411
016-037-00-0 | dinatrium-1-amino-4-(4-benzeensulfonamido-3-sulfonatoanilino)antrachinon-2-sulfonaat | 400-350-8 | 85153-93-1 | Eye Dam. 1 Aquatic Chronic 3 | H318 H412 | GHS05 Dgr | H318 H412
```

### eu-clp-regulation-1272-2008 p-7288f0a9fb729d8ee5017510 (context by lk-f2e095d4-8a61-4721-8c12-78bbf69e9a80)

```text
016-038-00-6 | dinatrium-6-((4-chloor-6-(N-methyl)-2-toluïdino)-1,3,5-triazine-2-ylamino)-1-hydroxy-2-(4-methoxy-2-sulfonatofenylazo)naftaleen-3-sulfonaat | 400-380-1 | 86393-35-3 | Skin Sens. 1 | H317 | GHS07 Wng | H317
016-039-00-1 | tetranatrium-2-(6-chloor-4-(4-(2,5-dimethyl-4-(2,5-disulfonatofenylazo)fenylazo)-3-ureïdoanilino)-1,3,5-triazine-2-ylamino)benzeen-1,4-disulfonaat | 400-430-2 | — | Skin Sens. 1 | H317 | GHS07 Wng | H317
016-040-00-7 | reactiemassa van dinatrium-6-(2,4-dihydroxyfenylazo)-3-(4-(4-(2,4-dihydroxyfenylazo)anilino)-3-sulfonatofenylazo)-4-hydroxynaftaleen-2-sulfonaat en dinatrium-6-(2,4-diaminofenylazo)-3-(4-(4-(2,4-diaminofenylazo)anilino)-3-sulfonatofenylazo)-4-hydroxynaftaleen-2-sulfonaat en trinatrium-6-(2,4-dihydroxyfenylazo)-3-(4-(4-(7-(2,4-dihydroxyfenylazo)-1-hydroxy-3-sulfonato-2-naftylazo)anilino)-3-sulfonatofenylazo)-4-hydroxynaftaleen-2-sulfonaat | 400-570-4 | — | Eye Irrit. 2 | H319 | GHS07 Wng | H319
016-041-00-2 | calcium-2,5-dichloor-4-(4-((5-chloor-4-methyl-2-sulfonatofenyl)azo)-5-hydroxy-3-methylpyrazool-1-yl)benzeensulfonaat | 400-710-4 | — | Acute Tox. 4 * | H332 | GHS07 Wng | H332
016-042-00-8 | tetranatrium-5-benzamido-3-(5-(4-fluor-6-(1-sulfonato-2-naftylamino)-1,3,5-triazine-2-ylamino)-2-sulfonatofenylazo)-4-hydroxynaftaleen-2,7- disulfonaat | 400-790-0 | 85665-97-0 | Eye Irrit. 2 Skin Irrit. 2 Skin Sens. 1 | H319 H315 H317 | GHS07 Wng | H319 H315 H317
016-043-00-3 | dilithium-6-aceetamido-4-hydroxy-3-(4-((2-sulfonatoöxy)ethylsulfonyl)fenylazo)naftaleen-2-sulfonaat | 401-010-1 | — | Skin Sens. 1 | H317 | GHS07 Wng | H317
016-044-00-9 | dinatrium-S,S-hexaan-1,6-diyldi(thiosulfaat)-dihydraat | 401-320-7 | — | Skin Sens. 1 Aquatic Chronic 3 | H317 H412 | GHS07 Wng | H317 H412
016-045-00-4 | lithium-natrium-waterstof-4-amino-6-(5-(5-chloor-2,6-difluorpyrimidine-4-ylamino)-2-sulfonatofenylazo)-5-hydroxy-3-(4-(2-(sulfonatoöxy)ethylsulfonyl)fenylazo)naftaleen-2,7-disulfonaat | 401-560-2 | 108624-00-6 | Skin Sens. 1 | H317 | GHS07 Wng | H317
016-046-00-X | natriumwaterstofsulfaat | 231-665-7 | 7681-38-1 | Eye Dam. 1 | H318 | GHS05 Dgr | H318
016-047-00-5 | hexanatrium-7-(4-(4-(4-(2,5-disulfonatoanilino)-6-fluor-1,3,5-triazine-2-ylamino)-2-methylfenylazo)-7-sulfonatonaftylazo)naftaleen-1,3,5- trisulfonaat | 401-650-1 | 85665-96-9 | Skin Sens. 1 | H317 | GHS07 Wng | H317
016-048-00-0 | natrium-3,5-dichloor-2-(5-cyaan-2,6-bis(3-hydroxypropylamino)-4-methylpyridine-3-ylazo)benzeensulfonaat | 401-870-8 | — | Eye Dam. 1 Aquatic Chronic 3 | H318 H412 | GHS05 Dgr | H318 H412
016-049-00-6 | calciumoctadecylxyleensulfonaat | 402-040-8 | — | Skin Corr. 1B Aquatic Chronic 2 | H314 H411 | GHS05 GHS09 Dgr | H314 H411
016-050-00-1 | kaliumnatrium-5-(4-chloor-6-(N-(4-(4-chloor-6-(5-hydroxy-2,7-disulfonato-6-(2-sulfonatofenylazo)-4-naftylamino)-1,3,5-triazine-2-ylamino)fenyl-N-methyl)amino)-1,3,5-triazine-2-ylamino)-4-hydroxy-3-(2-sulfonatofenylazo)naftaleen-2,7-disulfonaat | 402-150-6 | — | Eye Irrit. 2 Skin Sens. 1 | H319 H317 | GHS07 Wng | H319 H317
016-051-00-7 | trinatrium-7-(4-(6-fluor-4-(2-(2-vinylsulfonylethoxy)ethylamino)-1,3,5-triazine-2-ylamino)-2-ureïdofenylazo)naftaleen-1,3,6- trisulfonaat | 402-170-5 | 106359-91-5 | Skin Sens. 1 | H317 | GHS07 Wng | H317
016-052-00-2 | benzyltributylammonium-4-hydroxynaftaleen-1-sulfonaat | 402-240-5 | 102561-46-6 | Acute Tox. 4 * Aquatic Chronic 2 | H332 H411 | GHS07 GHS09 Wng | H332 H411
016-053-00-8 | (C16 of C18-n-alkyl)(C16 of C18-n-alkyl)ammonium-2-((C16 of C18-n-alkyl)(C16 of C18-n-alkyl)carbamoyl)benzeensulfonaat | 402-460-1 | — | Skin Irrit. 2 Skin Sens. 1 Aquatic Chronic 4 | H315 H317 H413 | GHS07 Wng | H315 H317 H413
016-054-00-3 | natrium-4-(2,4,4-trimethylpentylcarbonyloxy)benzeensulfonaat | 400-030-8 | — | Acute Tox. 3 * STOT RE 1 Acute Tox. 4 * Eye Irrit. 2 STOT SE 3 Skin Sens. 1 | H331 H372 ** H302 H319 H335 H317 | GHS06 GHS08 Dgr | H331 H372 ** H302 H319 H335 H317
016-055-00-9 | tetranatrium-4-amino-3,6-bis(5-(6-chloor-4-(2-hydroxyethylamino)-1,3,5-triazine-2-ylamino)-2-sulfonatofenylazo)-5-hydroxynaftaleen-2,7-sulfonaat (met > 35 % natriumchloride en natriumacetaat) | 400-510-7 | — | Eye Dam. 1 Skin Sens. 1 | H318 H317 | GHS05 GHS07 Dgr | H318 H317
016-056-00-4 | kaliumwaterstofsulfaat | 231-594-1 | 7646-93-7 | Skin Corr. 1B STOT SE 3 | H314 H335 | GHS05 GHS07 Dgr | H314 H335
016-057-00-X | styreen-4-sulfonylchloride | 404-770-2 | 2633-67-2 | Skin Irrit. 2 Eye Dam. 1 Skin Sens. 1 | H315 H318 H317 | GHS05 GHS07 Dgr | H315 H318 H317
```

### eu-clp-regulation-1272-2008 p-930f6f0e953276d4233783d4 (context by lk-fe4662a1-ec75-4af4-912b-0914fbc51f0f)

```text
In dat geval moet de leverancier op het etiket vermelden of de stof een specifiek isomeer of een mengsel van isomeren is.
Noot D
Sommige stoffen die spontaan kunnen polymeriseren of ontleden, worden meestal in een gestabiliseerde vorm op de markt gebracht. In deel 3 zijn die stoffen in gestabiliseerde vorm opgenomen.
Dergelijke stoffen worden echter soms in een niet-gestabiliseerde vorm in de handel gebracht. In dat geval moet de leverancier op het etiket de naam van de stof met daaraan toegevoegd de vermelding „niet-gestabiliseerd” aangeven.
▼M15 —————
▼B
Noot F
Deze stof kan een stabilisator bevatten. Indien de gevaarlijke eigenschappen van de stof, zoals vermeld bij de indeling in deel 3, door de toevoeging van deze stabilisator veranderen, moeten voor de indeling en etikettering de voorschriften voor de indeling en etikettering van gevaarlijke mengsels worden gevolgd.
Noot G
Deze stof kan in een ontplofbare vorm op de markt worden gebracht, in welk geval zij met behulp van de onderzoekmethoden daarvoor moet worden beoordeeld. Uit de indeling blijkt het ontploffingsgevaar en op het etiket wordt dit gevaar vermeld.
▼M2 —————
▼M27
Noot J
De geharmoniseerde indeling van de stof als kankerverwekkend of mutageen is van toepassing, tenzij kan worden aangetoond dat zij minder dan 0,1 % (g/g) benzeen (Einecs-nr. 200-753-7) bevat, in welk geval ook voor die gevarenklassen de stof overeenkomstig titel II van deze verordening wordt ingedeeld.
Noot K
De geharmoniseerde indeling van de stof als kankerverwekkend of mutageen is van toepassing, tenzij kan worden aangetoond dat zij minder dan 0,1 % (g/g) 1,3-butadieen (Einecs-nr. 203-450-8) bevat, in welk geval ook voor die gevarenklassen de stof overeenkomstig titel II van deze verordening wordt ingedeeld. Als de stof niet als kankerverwekkend of mutageen wordt ingedeeld, gelden hiervoor minimaal de voorzorgsmaatregelen (P102-)P210-P403.
Noot L
De geharmoniseerde indeling van de stof als kankerverwekkend is van toepassing, tenzij kan worden aangetoond dat zij minder dan 3 % dimethylsulfoxide-extract bevat, gemeten volgens IP 346 („Determination of polycyclic aromatics in unused lubricating base oils and asphaltene free petroleum fractions — Dimethyl sulphoxide extraction refractive index method”, Institute of Petroleum, Londen), in welk geval ook voor die gevarenklasse de stof overeenkomstig titel II van deze verordening wordt ingedeeld.
Noot M
De geharmoniseerde indeling van de stof als kankerverwekkend is van toepassing, tenzij kan worden aangetoond dat zij minder dan 0,005 % (g/g) benzo(a)pyreen (Einecs-nr. 200-028-5) bevat, in welk geval ook voor die gevarenklasse de stof overeenkomstig titel II van deze verordening wordt ingedeeld.
```

### eu-clp-regulation-1272-2008 p-bc725bdef10cab3ee3818411 (cited by lk-fe4662a1-ec75-4af4-912b-0914fbc51f0f)

```text
Noot N
De geharmoniseerde indeling van de stof als kankerverwekkend is van toepassing, tenzij kan worden aangetoond dat volledig bekend is hoe de raffinage daarvan is verlopen en kan worden aangetoond dat zij is geproduceerd uit een stof die niet kankerverwekkend is, in welk geval ook voor die gevarenklasse de stof overeenkomstig titel II van deze verordening wordt ingedeeld.
Noot P
De geharmoniseerde indeling van de stof als kankerverwekkend of mutageen is van toepassing, tenzij kan worden aangetoond dat zij minder dan 0,1 % (g/g) benzeen (Einecs-nr. 200-753-7) bevat, in welk geval ook voor die gevarenklassen de stof overeenkomstig titel II van deze verordening wordt ingedeeld.
Als de stof niet als kankerverwekkend of mutageen wordt ingedeeld, gelden hiervoor minimaal de voorzorgsmaatregelen (P102-)P260-P262-P301 + P310-P331.
Noot Q
De geharmoniseerde indeling van de stof als kankerverwekkend is van toepassing, tenzij zij aan een van de volgende voorwaarden voldoet:
— bij bepaling van de biologische persistentie in een kortdurende inhalatietest is gebleken dat de vezels met een lengte van meer dan 20 μm een gewogen halfwaardetijd van minder dan tien dagen hebben, of
— bij bepaling van de biologische persistentie in een kortdurende intratracheale instillatietest is gebleken dat de vezels langer dan 20 μm een gewogen halfwaardetijd van minder dan 40
dagen hebben, of
— uit een adequate intraperitoneale test is geen bovenmatige kankerverwekkendheid gebleken, of
— afwezigheid van substantiële pathogeniteit of neoplastische veranderingen in een geschikte inhalatietest op lange termijn.
Noot R
De geharmoniseerde indeling van een stof als kankerverwekkend is van toepassing, behalve in het geval van vezels waarvan het naar lengte gewogen meetkundig gemiddelde van de diameter (Length Weighted Geometric Mean Diameter — LWGMD), minus twee keer de meetkundige standaardfout, groter is dan 6 μm, zoals gemeten overeenkomstig testmethode A.22 in de bijlage bij Verordening (EG) nr. 440/2008 van de Commissie ( *4 ).
▼M15
Noot S
Voor deze stof is eventueel geen etiket overeenkomstig artikel 17 vereist (zie punt 1.3 van bijlage I) (tabel 3).
▼B
Noot T
Deze stof mag in de handel worden gebracht in een vorm die niet de fysische gevaren heeft die overeenkomen met de indeling in deel 3. Als uit de resultaten van de desbetreffende methode(n) overeenkomstig deel 2 van Bijlage I bij deze verordening blijkt dat de specifieke vorm waarin de stof in de handel gebracht wordt, deze fysische eigenschap of dit fysisch gevaar niet vertoont, wordt de stof ingedeeld aan de hand van de uitkomst van deze test(s). In het veiligheidsinformatieblad worden hierover gegevens verstrekt, waaronder een verwijzing naar de testmethode(n).
```

### eu-clp-regulation-1272-2008 p-6a5e88047de7e6da52a8fab3 (context by lk-fe4662a1-ec75-4af4-912b-0914fbc51f0f)

```text
▼M15
Noot U (tabel 3)
▼M12
Als zij in de handel worden gebracht, moeten gassen worden ingedeeld als „gassen onder druk”, in een van de groepen samengeperst gas, vloeibaar gas, sterk gekoeld vloeibaar gas of opgelost gas. De groep hangt af van de fysische toestand waarin het gas is verpakt en moet daarom per geval worden toegewezen. De volgende codes worden toegekend:
Press. Gas (Comp.)
Press. Gas (Liq.)
Press. Gas (Ref. Liq.)
Press. Gas (Diss.)
Aerosolen worden niet als gassen onder druk ingedeeld (zie bijlage I, deel 2, punt 2.3.2.1, noot 2).
▼M22
Noot V
Als de stof in de handel wordt gebracht in de vorm van vezels (met diameter < 3 μm, lengte > 5 μm en dimensieverhouding ≥ 3:1), in de vorm van deeltjes van de stof die aan de vezelcriteria van de WHO voldoen, in de vorm van deeltjes met gemodificeerde oppervlaktechemie, moeten hun gevaarlijke eigenschappen worden geëvalueerd overeenkomstig titel II van deze verordening om te beoordelen of een hogere categorie (kankerverwekkendheid categorie 1B of 1A) en/of aanvullende blootstellingsroutes (oraal of via de huid) moeten worden toegepast.
Noot W
Er is vastgesteld dat de kankerverwekkendheid van deze stof ontstaat wanneer inhaleerbaar stof wordt ingeademd in hoeveelheden die leiden tot een aanzienlijke aantasting van de mechanismen in de longen die verantwoordelijk zijn voor het verwijderen van deeltjes.
Deze noot is bedoeld om de specifieke toxiciteit van de stof te beschrijven en vormt geen criterium voor indeling in de zin van deze verordening.
▼M33
Noot X
De indeling voor de gevarenklasse(n) in deze vermelding is uitsluitend gebaseerd op de gevaarlijke eigenschappen van het deel van de stof dat alle stoffen in de vermelding gemeen hebben. De gevaarlijke eigenschappen van stoffen in de vermelding hangen ook af van de eigenschappen van het deel van de stof dat niet in alle stoffen in de groep voorkomt. Dit laatste moet worden geëvalueerd om te beoordelen of voor de gevarenklasse(n) in de vermelding (een) strengere indeling(en) (d.w.z. een hogere categorie) of een bredere indeling (aanvullende onderverdeling, doelorganen en/of gevarenaanduidingen) gerechtvaardigd is.
▼B
1.1.3.2. Noten betreffende de indeling en etikettering van mengsels
```

### eu-construction-products-regulation-2024-3110 p-beeea5eba69581b7c5cfa682 (context by lk-03ab801d-b19c-4c57-b16f-81208327df37)

```text
Artikel 4
Werkplan en voorbereidende fase voor de ontwikkeling van geharmoniseerde technische specificaties
1. De Commissie wordt ondersteund door een deskundigengroep (de “deskundigengroep voor het acquis bouwproductenverordening”). De deskundigengroep voor het acquis bouwproductenverordening bestaat op zijn minst uit door de lidstaten aangewezen deskundigen en vertegenwoordigers van Europese normalisatieorganisaties en van relevante Europese organisaties van belanghebbenden die financiering van de Unie ontvangen uit hoofde van Verordening (EU) nr. 1025/2012. De deskundigengroep voor het acquis bouwproductenverordening ondersteunt de Commissie bij de verwerking van verzoeken van de lidstaten om harmonisatie op Unieniveau door middel van geharmoniseerde technische specificaties. De deskundigengroep voor het acquis bouwproductenverordening staat de Commissie met name bij bij het opstellen en bijwerken van een werkplan voor de ontwikkeling van geharmoniseerde technische specificaties, bij het voorbereiden van de technische inhoud van geharmoniseerde technische specificaties, bij het nemen van besluiten over de noodzaak om procedures in te leiden met betrekking tot geharmoniseerde technische specificaties die tekortkomingen vertonen, niet beschikbaar zijn of niet geschikt zijn om onmiddellijke regelgevingsbehoeften te dekken, en bij het bepalen van de opname van gebruikte producten in geharmoniseerde technische specificaties.
2. Na raadpleging van de deskundigengroep voor het acquis bouwproductenverordening stelt de Commissie een werkplan op voor de ontwikkeling van geharmoniseerde technische specificaties voor de in bijlage VII vermelde productfamilies, met inbegrip van productvereisten alsook algemene productinformatie, gebruiksaanwijzingen en veiligheidsinformatie, voor ten minste de volgende periode van drie jaar. Voor de bepaling van de prioriteiten van het werkplan maakt de Commissie gebruik van een transparante en evenwichtige methode, die samen met het werkplan wordt bekendgemaakt. Die methode weerspiegelt ten minste de regelgevingsbehoeften van de lidstaten, de veiligheidskwesties in verband met bouwwerken en -producten en de doelstellingen van de Unie op het gebied van klimaat en circulaire economie.
De Commissie maakt het eerste werkplan uiterlijk op 8 januari 2026 bekend.
De Commissie vernieuwt en actualiseert het werkplan ten minste om de drie jaar. Zij maakt het werkplan voor de volgende periode van drie jaar, een jaar voordat het actuele werkplan afloopt, bekend.
De Commissie informeert het Europees Parlement en de lidstaten jaarlijks over de bij de uitvoering van het werkplan geboekte vooruitgang.
Indien de Commissie van mening is dat zij de in het werkplan bepaalde doelstellingen niet kan verwezenlijken, past zij het werkplan zonder onnodige vertraging dienovereenkomstig aan en brengt zij het Europees Parlement en de lidstaten op de hoogte van de redenen daarvoor.
3. Op basis van het uit hoofde van lid 2 vastgestelde werkplan delen de lidstaten de Commissie en de deskundigengroep voor het acquis bouwproductenverordening de essentiële kenmerken mee die zij voor een productfamilie of -categorie vereisen, met de beoordelingsmethoden, drempelniveaus of prestatieklassen, alsook de productvereisten, die zij noodzakelijk achten.
Wanneer de lidstaten hun regelgevingsbehoeften op grond van de eerste alinea meedelen aan de Commissie, neemt de Commissie die op of geeft zij de redenen op waarom dat niet mogelijk is.
4. Op basis van de in bijlage I vermelde fundamentele eisen voor bouwwerken en rekening houdend met de regelgevingsbehoeften die de lidstaten overeenkomstig lid 3 van dit artikel hebben meegedeeld, alsook met de veiligheids-, milieu-, circulariteits- en klimaatdoelstellingen van de Unie, stelt de Commissie, met de steun van de deskundigengroep voor het acquis bouwproductenverordening, vast welke technische aspecten nodig zijn om normalisatieverzoeken op te stellen, met inbegrip van de relevante essentiële kenmerken. Die essentiële kenmerken en de in bijlage II opgenomen lijst van vooraf bepaalde essentiële milieukenmerken vormen de basis voor de opstelling van de in artikel 5, lid 2, bedoelde normalisatieverzoeken en de in artikel 6, lid 1, bedoelde uitvoeringshandelingen.
5. De Commissie zorgt ervoor dat essentiële kenmerken onder geharmoniseerde technische specificaties vallen, voor zover de ontwikkeling van dergelijke specificaties in technisch en economisch opzicht evenredig is.
6. De Commissie stelt, met de steun van de deskundigengroep voor het acquis bouwproductenverordening, de in artikel 7 bedoelde productvereisten en andere geharmoniseerde technische specificaties vast en bepaalt of gebruikte producten onder een normalisatieverzoek of een geharmoniseerde technische specificatie moeten vallen of daarvan moeten worden uitgesloten. De deskundigengroep voor het acquis bouwproductenverordening wordt met spoed geraadpleegd over kennisgevingen van de lidstaten die overeenkomstig artikel 11, lid 5, zijn gedaan.
7. De Commissie is bevoegd overeenkomstig artikel 89 gedelegeerde handelingen vast te stellen tot wijziging van:
a)
de lijst van vooraf bepaalde essentiële milieukenmerken in bijlage II om die aan te passen aan de technische vooruitgang en nieuwe milieurisico’s en om te voldoen aan de prioriteiten die op grond van lid 2 van dit artikel zijn vastgesteld op basis van de regelgevingsbehoeften van de lidstaten;
b)
de in bijlage VII vermelde productfamilies, om die aan te passen aan de technische vooruitgang en aan de regelgevingsbehoeften van de lidstaten.
```

### eu-construction-products-regulation-2024-3110 p-320a8505a42e5bb00e5bee08 (cited by lk-03ab801d-b19c-4c57-b16f-81208327df37)

```text
Artikel 5
Geharmoniseerde normen tot vaststelling van essentiële kenmerken met betrekking tot prestaties
1. De methoden en criteria voor de beoordeling van de prestaties van een product met betrekking tot de essentiële kenmerken ervan worden vastgelegd in geharmoniseerde normen die verplicht worden gesteld door middel van de in lid 8 bedoelde uitvoeringshandelingen (“geharmoniseerde prestatienormen”). Geharmoniseerde prestatienormen voorzien indien passend en zonder de nauwkeurigheid, betrouwbaarheid en bestendigheid van de testresultaten in het gedrang te brengen, in methoden om de prestaties van de producten met betrekking tot hun essentiële kenmerken te beoordelen die minder belastend zijn dan tests.
2. De Commissie verzoekt overeenkomstig artikel 10 van Verordening (EU) nr. 1025/2012 een of meer Europese normalisatieorganisaties om geharmoniseerde normen op te stellen waarin voor een of meer productfamilies of voor een of meer productcategorieën binnen een familie de essentiële kenmerken en de beoordelingsmethoden ervan worden vastgelegd. In het normalisatieverzoek worden de basisbeginselen en referentiepunten voor de vaststelling van die essentiële kenmerken en de beoordelingsmethoden ervan vastgesteld. In het normalisatieverzoek wordt uitdrukkelijk vermeld of het gebruikte producten omvat dan wel die van het toepassingsgebied van het verzoek uitsluit.
3. In het kader van de in lid 2 van dit artikel bedoelde normalisatieverzoeken kan de Commissie de Europese normalisatieorganisaties ook verzoeken de technische details te verstrekken die nodig zijn voor de uitvoering van het beoordelings- en verificatiesysteem dat overeenkomstig de in artikel 10, lid 2, bedoelde gedelegeerde handelingen moet worden toegepast.
4. De in lid 2 bedoelde normalisatieverzoeken kunnen een verzoek omvatten om een of meer van de volgende elementen voor te stellen:
a)
vrijwillige of verplichte drempelniveaus met betrekking tot de essentiële kenmerken;
b)
prestatieklassen met betrekking tot de essentiële kenmerken;
c)
de essentiële kenmerken die altijd door de fabrikanten moeten worden opgegeven.
In die normalisatieverzoeken worden de basisbeginselen en referentiepunten voor de vaststelling van de gevraagde elementen vermeld.
5. Wanneer de Commissie bij haar normalisatieverzoek een verzoek om een voorstel overeenkomstig lid 4 van dit artikel heeft gevoegd, is zij bevoegd overeenkomstig artikel 89 gedelegeerde handelingen vast te stellen om deze verordening aan te vullen door voor de productfamilies of productcategorieën en voor de elementen waarop dat verzoek betrekking heeft, de in lid 4, eerste alinea, van dit artikel bedoelde elementen te bepalen.
Na raadpleging van de deskundigengroep voor het acquis bouwproductenverordening kan de Commissie van de voorstellen van de Europese normalisatieorganisatie afwijken.
De Commissie is bevoegd om, ongeacht een voorafgaand normalisatieverzoek, maar op advies van de deskundigengroep voor het acquis bouwproductenverordening, overeenkomstig artikel 89 gedelegeerde handelingen vast te stellen om deze verordening aan te vullen door de in lid 4, eerste alinea, van dit artikel genoemde elementen te bepalen met betrekking tot een van de in bijlage X vermelde groepen essentiële kenmerken van horizontale aard.
6. Wanneer op grond van de aard of de technische kenmerken van een product blijkt dat tests onnodig of overbodig zijn, is de Commissie bevoegd overeenkomstig artikel 89 gedelegeerde handelingen vast te stellen om deze verordening aan te vullen door de voorwaarden vast te stellen waaronder een product geacht wordt aan een bepaald niveau of een bepaald drempelniveau te voldoen of in aanmerking te komen voor een prestatieklasse zonder tests of zonder verdere tests.
7. De Commissie beoordeelt of geharmoniseerde normen in overeenstemming zijn met de desbetreffende normalisatieverzoeken, met deze verordening en met ander Unierecht, met inbegrip van de algemene rechtsbeginselen. De Commissie kan beoordelen of geharmoniseerde normen voldoen aan andere geharmoniseerde normen in het kader van deze verordening of aan andere geharmoniseerde normen waarvan de referentienummers zijn bekendgemaakt in het Publicatieblad van de Europese Unie.
De Commissie voert de in de eerste alinea van dit lid bedoelde beoordeling uit en deelt haar redenen schriftelijk mee aan de betrokken Europese normalisatieorganisatie en aan de deskundigengroep voor het acquis bouwproductenverordening binnen zes maanden nadat de desbetreffende geharmoniseerde norm aan haar is toegezonden. Wanneer de Commissie van oordeel is dat een norm, of een deel daarvan, ontoereikend is, specificeert zij de tekortkomingen. Om de Commissie in staat te stellen binnen die termijn aan die verplichting te voldoen, brengen de Europese normalisatieorganisaties de Commissie regelmatig op de hoogte van de voortgang en de inhoud van het Europese normalisatieproduct overeenkomstig artikel 10, lid 5, van Verordening (EU) nr. 1025/2012.
8. Wanneer een geharmoniseerde norm in overeenstemming is met de toepasselijke wettelijke eisen en voldoet aan de eisen waaraan moet worden voldaan met betrekking tot de in het normalisatieverzoek vastgestelde basisbeginselen en referentiepunten, alsook met betrekking tot de essentiële kenmerken die moeten worden bestreken in het licht van de fundamentele eisen voor bouwwerken, stelt de Commissie onverwijld een uitvoeringshandeling vast waarbij die norm verplicht wordt gesteld. Een jaar na die vaststelling wordt de geharmoniseerde prestatienorm verplicht voor de toepassing van deze verordening, tenzij in de uitvoeringshandeling een latere toepassingsdatum is vastgesteld. Een latere toepassingsdatum wordt alleen vastgesteld in uitzonderlijke gevallen en het gebruik ervan wordt naar behoren met redenen omkleed. Een geharmoniseerde prestatienorm kan vrijwillig worden toegepast vanaf de datum van vaststelling van de uitvoeringshandeling.
```

### eu-construction-products-regulation-2024-3110 p-2cec8bf166c51c191bf282e8 (context by lk-03ab801d-b19c-4c57-b16f-81208327df37)

```text
Wanneer de Commissie een geharmoniseerde norm of een deel daarvan onbevredigend acht, kan zij een uitvoeringshandeling vaststellen waarbij die geharmoniseerde norm verplicht wordt gesteld met beperkingen.
De in de eerste en tweede alinea bedoelde uitvoeringshandelingen worden vastgesteld volgens de in artikel 90, lid 2, bedoelde raadplegingsprocedure.
Indien het niet mogelijk is een geharmoniseerde norm met beperkingen verplicht te stellen, kan de Commissie een uitvoeringshandeling vaststellen overeenkomstig artikel 6.
9. Wanneer een lidstaat, het Europees Parlement of de Commissie, de laatste met de steun van de deskundigengroep voor het acquis bouwproductenverordening, van oordeel is dat een geharmoniseerde prestatienorm niet volledig voldoet aan de toepasselijke wettelijke eisen of de eisen waaraan moet worden voldaan met betrekking tot de essentiële kenmerken die moeten worden bestreken in het licht van de fundamentele eisen voor bouwwerken, is de procedure voor formele bezwaren tegen geharmoniseerde normen van artikel 11 van Verordening (EU) nr. 1025/2012 van toepassing.
10. De Commissie is bevoegd om overeenkomstig artikel 89 gedelegeerde handelingen vast te stellen om bijlage X te wijzigen door aanvullende groepen essentiële kenmerken van horizontale aard toe te voegen.
```

### eu-construction-products-regulation-2024-3110 p-a0e7fd422e46bd34110ee851 (cited by lk-03ab801d-b19c-4c57-b16f-81208327df37, lk-05378dd6-112b-421f-b610-2c3643d9d536, lk-33a8d6ac-8a09-4e16-a1fc-89a8deac9d3e, lk-4c216ce8-4270-4ee1-bb88-6ee35e871197)

```text
Artikel 95
Afwijkingen en overgangsbepalingen
1. Uit hoofde van Verordening (EU) nr. 305/2011 aangewezen productcontactpunten voor de bouw worden ook geacht te zijn aangewezen uit hoofde van deze verordening.
2. Uit hoofde van Verordening (EU) nr. 305/2011 aangewezen of aangemelde TBI’s en aangemelde instanties worden ook geacht te zijn aangewezen of aangemeld uit hoofde van deze verordening. Zij worden echter opnieuw beoordeeld en aangewezen door de aanwijzende lidstaten in overeenstemming met hun periodieke herbeoordelingscyclus en uiterlijk op 8 januari 2030. De bezwaarprocedure van artikel 51, lid 5, van deze verordening is van toepassing.
3. Geharmoniseerde normen waarvan de referentienummers zijn opgenomen in de overeenkomstig artikel 17, lid 5, van Verordening (EU) nr. 305/2011 bekendgemaakte lijst en die op 8 januari 2026 van kracht zijn, blijven uit hoofde van Verordening (EU) nr. 305/2011 geldig totdat ze door de Commissie of anderszins worden ingetrokken.
4. Europese beoordelingsdocumenten waarvan de referentienummers uiterlijk op 8 januari 2026 in de overeenkomstig artikel 22 van Verordening (EU) nr. 305/2011 bekendgemaakte lijst zijn opgenomen, blijven geldig tot 9 januari 2031, tenzij ze om andere redenen zijn vervallen. Producten worden niet in de handel gebracht op basis van Europese technische beoordelingen die na 9 januari 2036 overeenkomstig die Europese beoordelingsdocumenten zijn afgegeven.
5. Wanneer een overeenkomstig artikel 5, lid 8, of artikel 6, lid 1, van deze verordening vastgestelde geharmoniseerde technische specificatie betrekking heeft op hetzelfde product en hetzelfde beoogde gebruik als een Europees beoordelingsdocument waarvan het referentienummer is opgenomen in de overeenkomstig artikel 22 van Verordening (EU) nr. 305/2011 bekendgemaakte lijst, wordt het Europees beoordelingsdocument niet langer gebruikt voor de toepassing van deze verordening en worden producten niet in de handel gebracht op basis van Europese technische beoordelingen die overeenkomstig dat Europees beoordelingsdocument zijn afgegeven.
6. Europese technische beoordelingen die zijn afgegeven op grond van Europese beoordelingsdocumenten waarvan de referentienummers op 8 januari 2026 niet in de overeenkomstig artikel 22 van Verordening (EU) nr. 305/2011 bekendgemaakte lijst zijn opgenomen, worden behandeld als verzoeken om Europese technische beoordeling in het kader van deze verordening. De administratieve overdracht vindt voor de fabrikant kosteloos plaats.
7. Certificaten, testverslagen en Europese technische beoordelingen die uit hoofde van Verordening (EU) nr. 305/2011 zijn afgegeven, kunnen worden gebruikt als technische basis om aan te tonen dat een product aan deze verordening voldoet wanneer het producttype overeenkomt met een producttype uit hoofde van deze verordening, en wanneer de vereisten en beoordelingsmethoden geldig zijn in het licht van de toepasselijke geharmoniseerde technische specificatie of het toepasselijke Europese beoordelingsdocument. Dergelijke documenten kunnen onder de voorwaarden van artikel 62 van deze verordening, die op overeenkomstige wijze worden toegepast, worden erkend.
8. Artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van Verordening (EU) nr. 305/2011 zijn alleen van toepassing op producten die onder de in lid 3 van dit artikel bedoelde normen vallen of op producten die onder de in lid 4 van dit artikel bedoelde Europese beoordelingsdocumenten vallen.
Voor de toepassing van artikel 5, lid 7, artikel 6, lid 1, en artikel 31, lid 2, van deze verordening worden geharmoniseerde normen waarvan de referentienummers zijn opgenomen in de overeenkomstig artikel 17, lid 5, van Verordening (EU) nr. 305/2011 bekendgemaakte lijst en die niet zijn ingetrokken, behandeld als geharmoniseerde prestatienormen.
9. De in de hoofdstukken I tot en met III vastgestelde vereisten en verplichtingen voor marktdeelnemers zijn alleen van toepassing op een bepaalde productfamilie of een bepaalde productcategorie binnen een dergelijke familie vanaf één jaar na de datum van vaststelling van een in artikel 5, lid 8, bedoelde uitvoeringshandeling die een geharmoniseerde norm verplicht stelt of een in artikel 6, lid 1, bedoelde uitvoeringshandeling die betrekking heeft op die productfamilie of -categorie, tenzij in de uitvoeringshandeling een latere toepassingsdatum is vastgesteld. Marktdeelnemers kunnen er niettemin voor kiezen die geharmoniseerde technische specificaties vanaf de inwerkingtreding ervan toe te passen door de procedure te volgen die tot een prestatie- en conformiteitsverklaring leidt.
10. Uiterlijk één jaar na de datum van toepassing van vereisten en verplichtingen met betrekking tot een bepaalde productfamilie of -categorie zoals bedoeld in lid 9 van dit artikel, schrapt de Commissie de referentienummers van geharmoniseerde normen en Europese beoordelingsdocumenten of delen daarvan, die overeenkomstig artikel 17, lid 5, en artikel 22 van Verordening (EU) nr. 305/2011 zijn bekendgemaakt, uit het Publicatieblad van de Europese Unie indien ze betrekking hebben op dezelfde productfamilie of -categorie.
```

### eu-construction-products-regulation-2024-3110 p-d092721a41fab0b38bc03787 (cited by lk-03ab801d-b19c-4c57-b16f-81208327df37, lk-05378dd6-112b-421f-b610-2c3643d9d536, lk-33a8d6ac-8a09-4e16-a1fc-89a8deac9d3e, lk-4c216ce8-4270-4ee1-bb88-6ee35e871197)

```text
Artikel 96
Inwerkingtreding
Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
Zij is van toepassing met ingang van 8 januari 2026, met uitzondering van de artikelen 1 tot en met artikel 4, artikel 5, leden 1 tot en met 7, artikel 7, lid 1, artikel 9, artikel 10, artikel 12, lid 1, eerste alinea, artikel 16, lid 3, artikel 37, lid 4, artikel 63, artikel 89 en artikel 90, en bijlagen I, II, III, IV, VII, IX en X daarbij, die van toepassing zijn met ingang van 7 januari 2025, en artikel 92, dat van toepassing is met ingang van 8 januari 2027.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
Gedaan te Straatsburg, 27 november 2024.
Voor het Europees Parlement
De voorzitter
R. METSOLA
Voor de Raad
De voorzitter
BÓKA J.
(1) PB C 75 van 28.2.2023, blz. 159.
(2) Standpunt van het Europees Parlement van 10 april 2024 (nog niet in het Publicatieblad bekendgemaakt) en besluit van de Raad van 5 november 2024.
(3) Verordening (EU) nr. 305/2011 van het Europees Parlement en de Raad van 9 maart 2011 tot vaststelling van geharmoniseerde voorwaarden voor het verhandelen van bouwproducten en tot intrekking van Richtlijn 89/106/EEG van de Raad (PB L 88 van 4.4.2011, blz. 5).
(4) PB C 474 van 24.11.2021, blz. 41.
(5) Richtlijn 2014/35/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake het op de markt aanbieden van elektrisch materiaal bestemd voor gebruik binnen bepaalde spanningsgrenzen (PB L 96 van 29.3.2014, blz. 357).
(6) Richtlijn 2014/30/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake elektromagnetische compatibiliteit (PB L 96 van 29.3.2014, blz. 79).
(7) Richtlijn 2014/53/EU van het Europees Parlement en de Raad van 16 april 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake het op de markt aanbieden van radioapparatuur en tot intrekking van Richtlijn 1999/5/EG (PB L 153 van 22.5.2014, blz. 62).
(8) Richtlijn 2001/95/EG van het Europees Parlement en de Raad van 3 december 2001 inzake algemene productveiligheid (PB L 11 van 15.1.2002, blz. 4).
```

### eu-construction-products-regulation-2024-3110 p-a15a9059c4e1af7f0f0083fe (context by lk-03ab801d-b19c-4c57-b16f-81208327df37, lk-05378dd6-112b-421f-b610-2c3643d9d536, lk-33a8d6ac-8a09-4e16-a1fc-89a8deac9d3e, lk-4c216ce8-4270-4ee1-bb88-6ee35e871197; excerpt; retrieve the complete passage with source.passages)

```text
(9) Verordening (EU) nr. 1025/2012 van het Europees Parlement en de Raad van 25 oktober 2012 betreffende Europese normalisatie, tot wijziging van de Richtlijnen 89/686/EEG en 93/15/EEG van de Raad alsmede de Richtlijnen 94/9/EG, 94/25/EG, 95/16/EG, 97/23/EG, 98/34/EG, 2004/22/EG, 2007/23/EG, 2009/23/EG en 2009/105/EG van het Europees Parlement en de Raad en tot intrekking van Beschikking 87/95/EEG van de Raad en Besluit nr. 1673/2006/EG van het Europees Parlement en de Raad (PB L 316 van 14.11.2012, blz. 12).
(10) Besluit nr. 768/2008/EG van het Europees Parlement en de Raad van 9 juli 2008 betreffende een gemeenschappelijk kader voor het verhandelen van producten en tot intrekking van Besluit 93/465/EEG van de Raad (PB L 218 van 13.8.2008, blz. 82).
(11) Richtlijn 89/106/EEG van de Raad van 21 december 1988 betreffende de onderlinge aanpassing van de wettelijke en bestuursrechtelijke bepalingen der lidstaten inzake voor de bouw bestemde producten (PB L 40 van 11.2.1989, blz. 12).
(12) Verordening (EU) 2024/1781 van het Europees Parlement en de Raad van 13 juni 2024 betreffende de totstandbrenging van een kader voor het vaststellen van vereisten inzake ecologisch ontwerp voor duurzame producten, tot wijziging van Richtlijn (EU) 2020/1828 en Verordening (EU) 2023/1542, en tot intrekking van Richtlijn 2009/125/EG (PB L, 2024/1781, 28.6.2024, ELI: http://data.europa.eu/eli/reg/2024/1781/oj).
(13) Richtlijn 2008/98/EG van het Europees Parlement en de Raad van 19 november 2008 betreffende afvalstoffen en tot intrekking van een aantal richtlijnen (PB L 312 van 22.11.2008, blz. 3).
(14) Verordening (EG) nr. 765/2008 van het Europees Parlement en de Raad van 9 juli 2008 tot vaststelling van de eisen inzake accreditatie en tot intrekking van Verordening (EEG) nr. 339/93 (PB L 218 van 13.8.2008, blz. 30).
(15) Verordening (EU) 2019/1020 van het Europees Parlement en de Raad van 20 juni 2019 betreffende markttoezicht en conformiteit van producten en tot wijziging van Richtlijn 2004/42/EG en de Verordeningen (EG) nr. 765/2008 en (EU) nr. 305/2011 (PB L 169 van 25.6.2019, blz. 1).
(16) Verordening (EU) 2023/988 van het Europees Parlement en de Raad van 10 mei 2023 inzake algemene productveiligheid, tot wijziging van Verordening (EU) nr. 1025/2012 van het Europees Parlement en de Raad en Richtlijn (EU) 2020/1828 van het Europees Parlement en de Raad, en tot intrekking van Richtlijn 2001/95/EG van het Europees Parlement en de Raad en Richtlijn 87/357/EEG van de Raad (PB L 135 van 23.5.2023, blz. 1).
(17) PB L 123 van 12.5.2016, blz. 1.
(18) Verordening (EU) 2024/2748 van het Europees Parlement en de Raad van 9 oktober 2024 tot wijziging van de Verordeningen (EU) nr. 305/2011, (EU) 2016/424, (EU) 2016/425, (EU) 2016/426, (EU) 2023/988 en (EU) 2023/1230 inzake noodprocedures voor conformiteitsbeoordeling, vermoeden van conformiteit, vaststelling van gemeenschappelijke specificaties en markttoezicht in geval van noodsituaties op de interne markt (PB L, 2024/2748, 8.11.2024, ELI: http://data.europa.eu/eli/reg/2024/2748/oj).
(19) Verordening (EU) nr. 182/2011 van het Europees Parlement en de Raad van 16 februari 2011 tot vaststelling van de algemene voorschriften en beginselen die van toepassing zijn op de wijze waarop de lidstaten de uitoefening van de uitvoeringsbevoegdheden door de Commissie controleren (PB L 55 van 28.2.2011, blz. 13).
(20) Verordening (EU) nr. 910/2014 van het Europees Parlement en de Raad van 23 juli 2014 betreffende elektronische identificatie en vertrouwensdiensten voor elektronische transacties in de interne markt en tot intrekking van Richtlijn 1999/93/EG (PB L 257 van 28.8.2014, blz. 73).
(21) Richtlijn 2014/33/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake liften en veiligheidscomponenten voor liften (PB L 96 van 29.3.2014, blz. 251).
(22) Richtlijn (EU) 2020/2184 van het Europees Parlement en de Raad van 16 december 2020 betreffende de kwaliteit van voor menselijke consumptie bestemd water (PB L 435 van 23.12.2020, blz. 1).
(23) Aanbeveling 2003/361/EG van de Commissie van 6 mei 2003 betreffende de definitie van kleine, middelgrote en micro-ondernemingen (PB L 124 van 20.5.2003, blz. 36).
(24) Verordening (EU) 2024/2747 van het Europees Parlement en de Raad van 9 oktober 2024 tot vaststelling van een kader van maatregelen in verband met noodsituaties op de interne markt en met de veerkracht van de interne markt en tot wijziging van Verordening (EG) nr. 2679/98 van de Raad (Verordening inzake noodsituaties op de interne markt en veerkracht van de interne markt) (PB L, 2024/2747, 8.11.2024, ELI: http://data.europa.eu/eli/reg/2024/2747/oj).
(25) Verordening (EU) 2018/1724 van het Europees Parlement en de Raad van 2 oktober 2018 tot oprichting van één digitale toegangspoort voor informatie, procedures en diensten voor ondersteuning en probleemoplossing en houdende wijziging van Verordening (EU) nr. 1024/2012 (PB L 295 van 21.11.2018, blz. 1).
(26) Richtlijn (EU) 2015/1535 van het Europees Parlement en de Raad van 9 september 2015 betreffende een informatieprocedure op het gebied van technische voorschriften en regels betreffende de diensten van de informatiemaatschappij (PB L 241 van 17.9.2015, blz. 1).
(27) Verordening (EG) nr. 1907/2006 van het Europees Parlement en de Raad van 18 december 2006 inzake de registratie en beoordeling van en de autorisatie en beperkingen ten aanzien van chemische stoffen (REACH), tot oprichting van een Europees Agentschap voor chemische stoffen, houdende wijziging van Richtlijn 1999/45/EG en houdende intrekking van Verordening (EEG) nr. 793/93 van de Raad en Verordening (EG) nr. 1488/94 van de Commissie alsmede Richtlijn 76/769/EEG van de Raad en de Richtlijnen 91/155/EEG, 93/67/EEG, 93/105/EG en 2000/21/EG van de Commissie (PB L 396 van 30.12.2006, blz. 1).
(28) Verordening (EU) 2022/2065 van het Europees Parlement en de Raad van 19 oktober 2022 betreffende een een
[... 144 more characters]
```

### eu-construction-products-regulation-2024-3110 p-7722e71ec22463df2ae39136 (context by lk-05378dd6-112b-421f-b610-2c3643d9d536)

```text
Artikel 19
Andere markeringen en prestatieclaims
1. Andere markeringen dan de CE-markering, met inbegrip van particuliere merktekens, mogen alleen op een product worden aangebracht indien zij niet aangeven dat de prestaties van het product met betrekking tot essentiële kenmerken die onder toepasselijke geharmoniseerde technische specificaties vallen, moesten worden beoordeeld op een andere wijze dan die welke in deze verordening is vastgesteld.
Op een product mogen officieel erkende EN ISO 14024-milieukeuren van type I worden aangebracht indien zij voldoen aan het vereiste van de eerste alinea.
2. Op een product mogen markeringen die zijn toegestaan overeenkomstig lid 1 en andere markeringen waarin de Uniewetgeving voorziet, worden aangebracht, mits die de zichtbaarheid, leesbaarheid en betekenis van de CE-markering niet schaden.
3. Wanneer een product onder een geharmoniseerde technische specificatie valt, moet een claim van een marktdeelnemer over de prestaties van het product die betrekking heeft op een essentieel kenmerk dat onder die geharmoniseerde technische specificatie valt, voldoen aan de beoordelingsmethode voor dat specifieke essentiële kenmerk zoals vastgelegd in de geharmoniseerde technische specificaties.
4. Wanneer een product onder geharmoniseerde technische specificaties valt, mogen claims over de prestaties ervan met betrekking tot de essentiële kenmerken die in die geharmoniseerde technische specificaties zijn vastgesteld, alleen elders dan in de prestatie- en conformiteitsverklaring bijkomend worden verstrekt indien zij al in de prestatie- en conformiteitsverklaring worden verstrekt.
De eerste alinea geldt niet voor situaties waarin overeenkomstig artikel 14 geen prestatie- en conformiteitsverklaring is opgesteld.
HOOFDSTUK III
VERPLICHTINGEN EN RECHTEN VAN MARKTDEELNEMERS
```

### eu-construction-products-regulation-2024-3110 p-03b40845f39c9fa6a288216c (cited by lk-05378dd6-112b-421f-b610-2c3643d9d536)

```text
Artikel 20
Verplichtingen van alle marktdeelnemers
1. De verplichtingen van marktdeelnemers uit hoofde van dit hoofdstuk zijn alleen van toepassing op producten die onder een geharmoniseerde technische specificatie vallen of op producten die op basis van een Europese technische beoordeling een CE-markering hebben gekregen.
2. Een marktdeelnemer neemt alle nodige maatregelen om te zorgen voor de voortdurende naleving van deze verordening. Wanneer de niet-naleving door de marktdeelnemer of non-conformiteit van een product is vastgesteld en een markttoezichtautoriteit overeenkomstig artikel 65, lid 1, om corrigerende maatregelen heeft verzocht, dient de marktdeelnemer bij die autoriteit voortgangsverslagen in totdat die autoriteit besluit dat de corrigerende maatregel kan worden beëindigd.
3. Op verzoek van een bevoegde nationale autoriteit maakt een marktdeelnemer aan die autoriteit elke marktdeelnemer of andere actor bekend:
a)
die aan die marktdeelnemer een product, met inbegrip van componenten of reserveonderdelen van producten, heeft geleverd, en de omvang van die levering, of die aan hem een dienst heeft verleend die onder deze verordening valt;
b)
aan wie die marktdeelnemer een product, met inbegrip van componenten of reserveonderdelen van producten, heeft geleverd, en de omvang van die levering, of aan wie hij een dienst heeft verleend die onder deze verordening valt.
Bij het bekendmaken van de in de eerste alinea bedoelde marktdeelnemers of andere actoren stelt een marktdeelnemer de bevoegde nationale autoriteit in kennis van minstens het volgende:
a)
de contactgegevens, met inbegrip van adressen en e-mailadressen, van die marktdeelnemers of actoren;
b)
de belasting- en bedrijfsregistratienummers van die marktdeelnemers of actoren.
4. Een marktdeelnemer houdt alle in dit hoofdstuk bedoelde documentatie en informatie ter beschikking van de bevoegde nationale autoriteiten gedurende een periode van tien jaar nadat de marktdeelnemer het product of de dienst in kwestie heeft geleverd dan wel tien jaar na de levering ervan aan hem, tenzij de documenten of informatie beschikbaar zijn gesteld via het in artikel 76 bedoelde digitale productpaspoort. Een marktdeelnemer legt de documentatie en informatie binnen tien dagen na ontvangst van het verzoek van een bevoegde nationale autoriteit over.
5. Een marktdeelnemer kan zich in zijn respectieve nationale systeem dat overeenkomstig artikel 71, lid 5, is opgezet, registreren.
Een marktdeelnemer stelt aan consumenten en gebruikers communicatiekanalen ter beschikking, met inbegrip van telefoonnummers, e-mailadressen of specifieke rubrieken van zijn website, waarmee zij elk ongeval, elk ander incident of elk veiligheidsprobleem dat zij met het product hebben ondervonden, kunnen melden.
6. Wanneer een marktdeelnemer van mening is dat een non-conform product een risico vormt voor de gezondheid en veiligheid van personen of voor het milieu, stelt hij de bevoegde nationale autoriteiten van de lidstaten waar hij het product op de markt heeft aangeboden daarvan onmiddellijk in kennis, waarbij hij met name de non-conformiteit en alle genomen corrigerende maatregelen uitvoerig omschrijft. Een marktdeelnemer kan de bevoegde nationale autoriteiten in kennis stellen van elke andere waarschijnlijke inbreuk op deze verordening waarvan hij kennis krijgt, van de non-conformiteit en van alle genomen corrigerende maatregelen.
7. Een marktdeelnemer is aansprakelijk voor inbreuken op dit artikel of op de artikelen in dit hoofdstuk die betrekking hebben op zijn activiteiten, overeenkomstig het nationale recht inzake contractuele en niet-contractuele aansprakelijkheid.
```

### eu-construction-products-regulation-2024-3110 p-5067b230d2c4acb54322596e (context by lk-05378dd6-112b-421f-b610-2c3643d9d536)

```text
Artikel 21
Rechten van fabrikanten
1. Een fabrikant heeft het recht om van zijn leveranciers en dienstverleners om de informatie te verzoeken die nodig is met betrekking tot hun producten om aan zijn verplichtingen uit hoofde van deze verordening te voldoen.
2. Indien de fabrikant onderworpen is aan taken van derden die door een aangemelde instantie worden uitgevoerd, heeft de fabrikant het recht zijn leveranciers of dienstverleners te verzoeken dat zij die aangemelde instantie toegang verlenen tot hun documentatie en tot hun bedrijfsruimten, voor zover de aangemelde instantie die toegang nodig heeft om haar taken uit te voeren.
3. De in lid 1 vastgestelde rechten zijn ook van toepassing op een fabrikant die een gebruikt of geherproduceerd product in de handel brengt ten aanzien van de leverancier van het gebruikte product, met inbegrip van de de-installateur, indien van toepassing. De vereiste informatie kan informatie omvatten over het eerdere gebruik van het product en over het proces van de de-installatie ervan, maar is daar niet toe beperkt.
4. Een fabrikant heeft het recht zijn leveranciers en dienstverleners te verzoeken om de uit hoofde van artikel 15, lid 2, vereiste gegevens en berekeningen met betrekking tot de gedane leveringen of geleverde diensten, met inbegrip van de nodige valideringsverslagen die door een aangemelde instantie zijn afgegeven.
```

### eu-construction-products-regulation-2024-3110 p-d280928a2a8c580ab0ff56da (cited by lk-05378dd6-112b-421f-b610-2c3643d9d536, lk-4c216ce8-4270-4ee1-bb88-6ee35e871197)

```text
Artikel 3
Definities
Voor de toepassing van deze verordening wordt verstaan onder:
1)
“bouwproduct”: elk gevormd of vormloos fysiek item — met inbegrip van 3D-geprinte producten — dat of een kit die in de handel wordt gebracht, onder meer door levering op de bouwplaats, om blijvend te worden verwerkt in bouwwerken of delen daarvan, met uitzondering van items die eerst in een kit of ander bouwproduct moeten worden geïntegreerd voordat zij blijvend in bouwwerken worden verwerkt;
2)
“product”: een bouwproduct of ander item dat binnen het toepassingsgebied van deze verordening valt, zoals bepaald in artikel 2;
3)
“blijvend”: bedoeld om na voltooiing van het bouw- of renovatieproces deel te blijven uitmaken van het bouwwerk of delen daarvan;
4)
“op de markt aanbieden”: het in het kader van een handelsactiviteit, al dan niet tegen betaling, verstrekken van een product met het oog op distributie of gebruik op de markt van de Unie, ongeacht of dat in het kader van het verlenen van een dienst plaatsvindt;
5)
“in de handel brengen”: het voor het eerst in de Unie op de markt aanbieden van een product of het voor het eerst op de Uniemarkt aanbieden van een gebruikt product na de de-installatie ervan;
6)
“prestaties”: de mate waarin een product bepaalde schaalbare essentiële kenmerken heeft;
7)
“essentiële kenmerken”: de kenmerken van het product die betrekking hebben op de in bijlage I vermelde fundamentele eisen voor bouwwerken, en de kenmerken die zijn opgenomen in de lijst van vooraf bepaalde essentiële milieukenmerken in bijlage II;
8)
“productvereiste”: een kenmerk zoals opgenomen in bijlage III dat een product moet hebben voordat het in de handel kan worden gebracht;
9)
```

### eu-construction-products-regulation-2024-3110 p-6c6e992fbe69df93d9286223 (cited by lk-05378dd6-112b-421f-b610-2c3643d9d536, lk-4c216ce8-4270-4ee1-bb88-6ee35e871197)

```text
“marktdeelnemer”: de fabrikant, de gemachtigde, de importeur, de distributeur, de fulfilmentdienstverlener of een andere natuurlijke of rechtspersoon die onder deze verordening valt met betrekking tot de vervaardiging of herproductie van producten, met inbegrip van te hergebruiken producten, of het op de markt aanbieden van die producten, overeenkomstig deze verordening;
10)
“fabrikant”: een fabrikant zoals gedefinieerd in artikel 3, punt 8, van Verordening (EU) 2019/1020;
11)
“3D-dataset”: een reeks numerieke gegevens die de vorm van een object beschrijven aan de hand van de buitenafmetingen en de holten ervan;
12)
“bouwwerken”: gebouwen en civieltechnische werken die zich boven of in de grond of het water kunnen bevinden, met inbegrip van, maar niet beperkt tot, wegen, bruggen, tunnels, masten en andere voorzieningen voor het transport van elektriciteit, communicatiekabels, pijpleidingen, aquaducten, dammen, luchthavens, havens, waterwegen en installaties die de basis vormen voor spoorwegrails;
13)
“niveau”: het resultaat van de prestatiebeoordeling van een product, met betrekking tot de essentiële kenmerken daarvan, uitgedrukt in een numerieke waarde;
14)
“klasse”: een reeks niveaus voor de prestaties van een product, die wordt begrensd door een minimum- en een maximumprestatiewaarde;
15)
“drempelniveau”: een minimum- of maximumprestatieniveau van een product met betrekking tot een bepaald essentieel kenmerk;
16)
“belangrijk onderdeel”: een onderdeel dat wordt gebruikt als component of reserveonderdeel van een product en dat in een geharmoniseerde technische specificatie is gespecificeerd als essentieel voor de karakterisering, veiligheid of prestaties van een product;
17)
“kit”: een product dat door één marktdeelnemer in de handel wordt gebracht als een set van ten minste twee afzonderlijke items, die op zichzelf geen product hoeven te zijn, en die bedoeld zijn om samen in het bouwwerk te worden verwerkt;
18)
“Europees beoordelingsdocument” of “EBD”: een document dat door de organisatie van technischebeoordelingsinstanties is vastgesteld met het oog op afgifte van Europese technische beoordelingen;
19)
```

### eu-construction-products-regulation-2024-3110 p-040198ac32462e24fce4bb1a (context by lk-05378dd6-112b-421f-b610-2c3643d9d536)

```text
“Europese technische beoordeling” of “ETB”: de gedocumenteerde beoordeling van de prestaties van een product, met betrekking tot de essentiële kenmerken daarvan, overeenkomstig het desbetreffende Europese beoordelingsdocument;
20)
“gebruikt product”: een product dat geen afvalstof is of dat niet langer afvalstof is overeenkomstig Richtlijn 2008/98/EG en dat ten minste eenmaal in een bouwwerk is geïnstalleerd, en dat:
a)
geen proces heeft ondergaan dat verder gaat dan het controleren, reinigen of repareren van teruggewonnen producten, waarbij producten of componenten van producten zodanig worden bereid dat ze kunnen worden hergebruikt in de bouw zonder dat enige andere voorbehandeling nodig is, of
b)
een transformatieproces heeft ondergaan dat verder gaat dan het controleren, reinigen of repareren van teruggewonnen producten en dat volgens de toepasselijke geharmoniseerde technische specificatie wordt aangemerkt als niet-essentieel voor de prestaties van het product;
21)
“beoogd gebruik”: het doel van een product zoals omschreven in de toepasselijke geharmoniseerde technische specificaties of Europese beoordelingsdocumenten;
22)
“aangegeven gebruik”: het door de fabrikant beoogde gebruik, met inbegrip van de gebruiksvoorwaarden, zoals vastgesteld in de technische documentatie, op etiketten, in de algemene productinformatie, in de gebruiksaanwijzingen, in veiligheidsinformatie of in reclamemateriaal;
23)
“reparatie”: het proces waarbij een gebrekkig product wordt gerepareerd of de defecte componenten ervan worden vervangen, om het product in een toestand terug te brengen waarin het aan het aangegeven gebruik kan voldoen;
24)
“onderhoud”: een handeling die wordt uitgevoerd om een product in een toestand te houden waarin het volgens de specificaties kan functioneren;
25)
“geherproduceerd product”: een product dat geen afvalstof is of dat niet langer afvalstof is overeenkomstig Richtlijn 2008/98/EG, dat ten minste eenmaal in een bouwwerk is geïnstalleerd, en dat een transformatief proces heeft ondergaan dat verder gaat dan het controleren, reinigen of repareren van teruggewonnen producten en dat volgens de toepasselijke geharmoniseerde technische specificatie wordt aangemerkt als essentieel voor de prestaties van het product;
26)
“risico”: een risico zoals gedefinieerd in artikel 3, punt 18, van Verordening (EU) 2019/1020;
27)
```

### eu-construction-products-regulation-2024-3110 p-b00b697c73e5c88ab1c28501 (context by lk-05378dd6-112b-421f-b610-2c3643d9d536)

```text
Artikel 94
Intrekking
Verordening (EU) nr. 305/2011 wordt ingetrokken met ingang van 8 januari 2026, met uitzondering van artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van die verordening en de bijlagen III en V daarbij, die worden ingetrokken met ingang van 8 januari 2040.
Verwijzingen naar de ingetrokken verordening gelden als verwijzingen naar deze verordening en worden gelezen volgens de in bijlage XI bij deze verordening opgenomen concordantietabel.
```

### eu-construction-products-regulation-2024-3110 p-9f2e520caaf4f4752866a3d3 (context by lk-33a8d6ac-8a09-4e16-a1fc-89a8deac9d3e)

```text
b)
is verbonden met een of meer gegevensdragers;
c)
is elektronisch toegankelijk via de weergegeven gegevensdrager, overeenkomstig artikel 18, lid 2, punt g);
d)
stemt overeen met het producttype en de unieke identificatiecode daarvan zoals bedoeld in artikel 22, lid 5;
e)
is kosteloos toegankelijk voor alle marktdeelnemers, klanten, gebruikers en autoriteiten via de gegevensdrager;
f)
biedt verschillende niveaus van toegang tot het systeem van digitale productpaspoorten voor de bouw;
g)
stelt actoren die in het systeem van digitale productpaspoorten voor de bouw beschreven zijn, in staat om de informatie in het digitale productpaspoort in te voeren of bij te werken;
h)
is toegankelijk gedurende een bepaalde periode nadat het laatste product dat overeenkomt met het producttype in de handel is gebracht.
3. Met de in lid 2 bedoelde voorwaarden:
a)
wordt ervoor gezorgd dat actoren in de waardeketen gemakkelijk toegang hebben tot de productinformatie die voor hen van belang is en dat ze die informatie begrijpen;
b)
wordt de verificatie van de productconformiteit door de bevoegde nationale autoriteiten vergemakkelijkt, en
c)
```

### eu-construction-products-regulation-2024-3110 p-32ffde030c717707203b6f99 (cited by lk-33a8d6ac-8a09-4e16-a1fc-89a8deac9d3e)

```text
wordt de traceerbaarheid van producten in de waardeketen verbeterd.
4. Producten waarvoor de vrijstelling van artikel 14 geldt, zijn eveneens vrijgesteld van de verplichting om een digitaal productpaspoort aan te bieden.
```

### eu-construction-products-regulation-2024-3110 p-bdda08d5f4ea468f5408a29f (context by lk-33a8d6ac-8a09-4e16-a1fc-89a8deac9d3e)

```text
Artikel 77
Algemene vereisten voor het digitale productpaspoort
1. Een digitaal productpaspoort voldoet aan de volgende voorwaarden:
a)
het is via een of meer gegevensdragers verbonden met een permanente unieke identificatiecode van het producttype;
b)
de gegevensdrager wordt aangebracht overeenkomstig artikel 18, lid 2, punt g);
c)
de gegevensdrager voldoet aan de eisen van artikel 79, lid 1;
d)
alle informatie in het digitale productpaspoort is gebaseerd op open normen die in een interoperabel formaat zijn ontwikkeld en is, waar passend, machineleesbaar, gestructureerd, doorzoekbaar en overdraagbaar via een open interoperabel gegevensuitwisselingsnetwerk zonder afhankelijkheid van één aanbieder, in overeenstemming met de essentiële vereisten van artikel 78; documenten die samen met de in artikel 76, lid 2, punt a), i), bedoelde prestatie- en conformiteitsverklaring en de in artikel 76, lid 2, punt a), iii), bedoelde technische documentatie worden verstrekt, worden van die verplichting vrijgesteld indien dat om technische redenen gerechtvaardigd is;
e)
persoonsgegevens met betrekking tot de eindgebruiker van het product worden niet in het digitale productpaspoort opgeslagen zonder de uitdrukkelijke toestemming van de eindgebruiker in overeenstemming met artikel 6 van Verordening (EU) 2016/679 van het Europees Parlement en de Raad (30);
f)
de informatie in het digitale productpaspoort bevat een verwijzing naar het in artikel 76, lid 2, punt d), bedoelde producttype;
g)
de toegang tot de informatie in het digitale productpaspoort wordt in overeenstemming met de essentiële vereisten van artikel 78 gereguleerd en de specifieke toegangsrechten worden vastgesteld in overeenstemming met de toegangsniveaus van het systeem van digitale productpaspoorten voor de bouw;
h)
de in artikel 76, lid 2, punt a), i), bedoelde prestatie- en conformiteitsverklaring volgt de overeenkomstig artikel 16, lid 3, afgegeven richtsnoeren.
2. Indien andere Uniewetgeving vereist of toestaat dat er specifieke informatie in het digitale productpaspoort wordt opgenomen, kan die informatie in het digitale productpaspoort worden opgenomen overeenkomstig de in artikel 75, lid 1, bedoelde gedelegeerde handeling.
```

### eu-construction-products-regulation-2024-3110 p-b7b42960d84f0e265c4c0031 (context by lk-4c216ce8-4270-4ee1-bb88-6ee35e871197)

```text
Artikel 2
Toepassingsgebied
1. Deze verordening is van toepassing op bouwproducten, met inbegrip van gebruikte producten, en op:
a)
belangrijke onderdelen van producten; alsook
b)
onderdelen of materialen die bestemd zijn om te worden gebruikt voor onder deze verordening vallende producten, indien de fabrikant van die onderdelen of materialen daarom verzoekt.
2. Deze verordening is niet van toepassing op:
a)
liften die het voorwerp zijn van Richtlijn 2014/33/EU van het Europees Parlement en de Raad (21), roltrappen of componenten daarvan;
b)
vereisten of prestatiebeoordeling die onder Richtlijn (EU) 2020/2184 van het Europees Parlement en de Raad (22) vallen en die onder de in artikel 11, lid 8, van die richtlijn bedoelde gedelegeerde handelingen van de Commissie vallen.
3. De lidstaten kunnen binnen het toepassingsgebied van deze verordening vallende producten die in de handel worden gebracht in de ultraperifere gebieden van de Unie in de zin van artikel 349 VWEU, vrijstellen van de toepassing van deze verordening. De lidstaten stellen de Commissie en de andere lidstaten in kennis van de nationale wettelijke en bestuursrechtelijke bepalingen waarbij dergelijke vrijstellingen worden verleend. Zij zorgen ervoor dat vrijgestelde producten niet voorzien zijn van de in artikel 17 bedoelde CE-markering. Producten die op basis van die vrijstelling in de handel worden gebracht, worden niet geacht in de Unie in de handel te zijn gebracht in de zin van deze verordening.
```

