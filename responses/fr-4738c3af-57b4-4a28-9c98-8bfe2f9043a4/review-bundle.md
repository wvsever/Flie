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
  "seconds": 13.3,
  "detail": "run by the remote factory executor at 14b240e4c81919f5ef41bf28b9d3f241151c1ad0"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.2,
  "detail": "run by the remote factory executor at 14b240e4c81919f5ef41bf28b9d3f241151c1ad0"
 }
]
```

## lk-81f55eb6-e44e-4e42-9cab-b0683eb9766b

- inputSha256: `46f17c7a36f43e0dfe06c1a92fbe33c8ed806f3bcc5bf4355958cdeff2320a47`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-4089a6334741fce21ab2c5bb (context), eu-clp-regulation-1272-2008/p-8a7fa4be1a6abfaca509ad56 (cited), eu-clp-regulation-1272-2008/p-12d41c9d7b0c551719a8df73 (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-81f55eb6-e44e-4e42-9cab-b0683eb9766b","kind":"threshold","title":"CLP Annex IV: P412 aerosol temperature statement","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-8a7fa4be1a6abfaca509ad56","quote":"P412 | Niet blootstellen aan temperaturen boven 50 °C/122 °F. | Aerosolen (afdeling 2.3) | 1, 2, 3 | …De fabrikant/leverancier moet de juiste temperatuurschaal gebruiken."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"►M12 | VERORDENING (EU) 2016/918 VAN DE COMMISSIE van 19 mei 2016 | L 156 | 1 | 14.6.2016"}],"actor":{"text":"Manufacturer or supplier selecting precautionary statements","evidenceIds":["e1"]},"action":{"text":"Identify the P412 maximum-temperature precaution for aerosol categories 1, 2 and 3 and use the correct temperature scale.","evidenceIds":["e1"]},"quantities":[{"text":"50 °C / 122 °F.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-c5a7249c2798dea292e377bc81780f5d. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex IV and VI wording is not Article 62 despite inherited index labels. Label selection is not a standalone workplace instruction, site-specific risk assessment or automatic chemical classification. Check product-specific safety data sheets, Belgian requirements and supplier role. Empty arrays do not establish absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e2","e3"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The wording rests on Regulation (EU) 2016/918 (M12, published 14 June 2016). The start clause of this act is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-86ca88fa-c347-48c8-9d8e-9efafcf48ae4

- inputSha256: `5ca097dd22923163ebe583b06eaba74d584a7ca81af4ee3a1f95ad023e087810`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-e8755adbb1493d1bcf56f9eb (context), eu-clp-regulation-1272-2008/p-055cdb1a735521cd9f4ec5c9 (cited), eu-clp-regulation-1272-2008/p-0043acb9c7df6ba2f5bf894b (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (cited), eu-clp-regulation-1272-2008/p-a18ed797936fc5af00a04180 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-86ca88fa-c347-48c8-9d8e-9efafcf48ae4","kind":"definition","title":"CLP Annex VI: turpentine oil entry","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-055cdb1a735521cd9f4ec5c9","quote":"650-002-00-6 | terpentijn, olie | 232-350-7 | 8006-64-2 | Flam. Liq. 3 Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * Asp. Tox. 1 Eye Irrit. 2 Skin Irrit. 2 Skin Sens. 1 Aquatic Chronic 2 | H226 H332 H312 H302 H304 H319 H315 H317 H411 | GHS02 GHS08 GHS07 GHS09 Dgr | H226 H332 H312 H302 H304 H319 H315 H317 H411"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-405a94abb1020db31e984abe","quote":"►M16 | VERORDENING (EU) 2018/669 VAN DE COMMISSIE van 16 april 2018 | L 115 | 1 | 4.5.2018"}],"actor":{"text":"Classifier","evidenceIds":["e1"]},"action":{"text":"Identify entry 650-002-00-6 (CAS 8006-64-2) and its listed hazard classifications; check minimum-classification asterisks.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-beea1d156676c6d7d0ad6fcd1800856e. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex VI entries and Annex VIII wording are not Article 62 despite inherited index labels. No automatic classification of mixtures, workplace exposure threshold, or executable rule. Construction use of a purchased product does not itself establish importer or downstream-user placing-on-market status. Empty arrays do not establish absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e2","e3"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The wording rests on Regulation (EU) 2018/669 (M16, published 4 May 2018). The start clause of this act is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-87dc80a0-2248-48ad-87cc-469673e90c21

- inputSha256: `95bfa8e55fdf22b4510e86ea232f60039c193d907d6c35577647bfdaccdc7492`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-4600ade59813e454d9e494d6 (context), eu-clp-regulation-1272-2008/p-28fe0b25061c460bb1f0c89f (cited), eu-clp-regulation-1272-2008/p-07af55f9c637ee2429014c91 (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (context), eu-clp-regulation-1272-2008/p-a18ed797936fc5af00a04180 (cited), eu-clp-regulation-1272-2008/p-769d9662a5b2c3624a051268 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-87dc80a0-2248-48ad-87cc-469673e90c21","kind":"definition","title":"CLP Annex VI: silver form-specific entries","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-28fe0b25061c460bb1f0c89f","quote":"047-004-00-9 | massief zilver: [deeltjesdiameter ≥ 1 mm] | 231-131-3 | 7440-22-4 | Repr. 2 STOT RE 2 | H361f H373 (zenuwstelsel) | GHS08 Wng | H361f H373 (zenuwstelsel)"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-28fe0b25061c460bb1f0c89f","quote":"047-005-00-4 | zilverpoeder: [deeltjesdiameter > 100 nm < 1 mm] | 231-131-3 | 7440-22-4 | Repr. 2 STOT RE 2 Aquatic Acute 1 Aquatic Chronic 1 | H361f H373 (zenuwstelsel) H400 H410 | GHS08 GHS09 Wng | H361f H373 (zenuwstelsel) H410 | | M = 10 M = 10"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-28fe0b25061c460bb1f0c89f","quote":"047-006-00-X | nanozilver: [deeltjesdiameter > 1 nm ≤ 100 nm] | 231-131-3 | 7440-22-4 | Repr. 2 STOT RE 2 Aquatic Acute 1 Aquatic Chronic 1 | H361f H373 (zenuwstelsel) H400 H410 | GHS08 GHS09 Wng | H361f H373 (zenuwstelsel) H410 | | M = 1 000 M = 1 000"},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a18ed797936fc5af00a04180","quote":"►M36 | GEDELEGEERDE VERORDENING (EU) 2024/2564 VAN DE COMMISSIE van 19 juni 2024 | L 2564 | 1 | 30.9.2024"}],"actor":{"text":"Classifier","evidenceIds":["e1","e2","e3"]},"action":{"text":"Distinguish massive silver, silver powder and nanosilver by the exact entry definitions; common CAS/EC identity is not sufficient to choose the entry.","evidenceIds":["e1","e2","e3"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-22841224c3fe06574c0d00e9255691e9. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex VI wording is not Article 62 despite inherited index labels. No automatic classification of mixtures, workplace exposure threshold, or executable rule. Verify precise substance identity, applicable entry notes, product-specific safety data sheets and role. Empty arrays do not establish absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e4","e5"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The wording rests on Regulation (EU) 2024/2564 (M36, published 30 September 2024). The start clause of this act is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8e94a081-a3d8-4272-8a67-22b0f313962c

- inputSha256: `5ca40f969a4ce180c43da9964ce9fe4089fb3e23cdc6e19223c4f92fdbcedb78`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-b61c16bc80b24b5b2bcc4854 (context), eu-clp-regulation-1272-2008/p-32063df0c5d5f81a557f9b08 (cited), eu-clp-regulation-1272-2008/p-7f20964fac466c180cf8beac (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8e94a081-a3d8-4272-8a67-22b0f313962c","kind":"exception","title":"CLP Annex IV: P352 cleaning medium","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-32063df0c5d5f81a557f9b08","quote":"P352 | Met veel water/… wassen. | Acute dermale toxiciteit (sectie 3.1) | 1, 2, 3, 4 | … De fabrikant/leverancier kan in voorkomend geval een reinigingsmiddel specificeren, of kan in uitzonderlijke gevallen een alternatief voorstellen wanneer water duidelijk ongeschikt is."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"►M4 | VERORDENING (EU) Nr. 487/2013 VAN DE COMMISSIE van 8 mei 2013 | L 149 | 1 | 1.6.2013"}],"actor":{"text":"Manufacturer or supplier selecting precautionary statements","evidenceIds":["e1"]},"action":{"text":"When selecting P352 for the relevant hazard class, the manufacturer or supplier may, where appropriate, specify a cleaning agent, or in exceptional cases propose an alternative where water is clearly unsuitable.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-c5a7249c2798dea292e377bc81780f5d. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex IV and VI wording is not Article 62 despite inherited index labels. Label selection is not a standalone workplace instruction, site-specific risk assessment or automatic chemical classification. Check product-specific safety data sheets, Belgian requirements and supplier role. Empty arrays do not establish absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e2","e3"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The wording rests on Regulation (EU) No 487/2013 (M4, published 1 June 2013). The start clause of this act is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-938b197c-c68d-42b8-822b-144ee1d31549

- inputSha256: `8c5caf0b26d11408f53f91dc45615b5522e2a3db7a432acf1e9ad97463f84dd2`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-258151f0bea1dd32bd5e8320 (context), eu-clp-regulation-1272-2008/p-b2b3ae4700b06d86d9453d8a (cited), eu-clp-regulation-1272-2008/p-dc5fee5e8938c8fafc83f917 (context), eu-clp-regulation-1272-2008/p-d0f41771cba642cd320a7318 (context), eu-clp-regulation-1272-2008/p-42af2978fd14645258f6be37 (cited), eu-clp-regulation-1272-2008/p-8e8b133d626665d0406ae3b0 (context), eu-clp-regulation-1272-2008/p-61cd2a31e9b52b3136954791 (context), eu-clp-regulation-1272-2008/p-d96e06a8aeaa6bdf07a449d1 (cited), eu-clp-regulation-1272-2008/p-6cae4502e68066d33c1d5a58 (context), eu-clp-regulation-1272-2008/p-2badf32b04757d45c65b3390 (context), eu-clp-regulation-1272-2008/p-7a0d20632333fecef5936a43 (cited), eu-clp-regulation-1272-2008/p-eaaa084eba524abb879fbe98 (context), eu-clp-regulation-1272-2008/p-b6da3914aba2e8f2ef022249 (context), eu-clp-regulation-1272-2008/p-fe7d606871564549a6b095a3 (cited), eu-clp-regulation-1272-2008/p-be0633f716eaf9637aada202 (context), eu-clp-regulation-1272-2008/p-245c0898b0b47fbb345ce186 (context), eu-clp-regulation-1272-2008/p-d146310f1f6688d219cf0aa9 (cited), eu-clp-regulation-1272-2008/p-9c820443c607e016e306e9c1 (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-938b197c-c68d-42b8-822b-144ee1d31549","kind":"reference","title":"CLP Annex IV: P305 + P351 + P338 is the eye-contact response statement for skin corrosion category 1, 1A, 1B or 1C, serious eye damage category 1 and eye irritation category 2","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-b2b3ae4700b06d86d9453d8a","quote":"P305 + P351 + P338 | BIJ CONTACT MET DE OGEN: voorzichtig afspoelen met water gedurende een aantal minuten; contactlenzen verwijderen, indien mogelijk; blijven spoelen. | Huidcorrosie (afdeling 3.2) | 1, 1A, 1B, 1C"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-42af2978fd14645258f6be37","quote":"26. „leverancier”: een fabrikant, importeur, downstreamgebruiker of distributeur die een stof als zodanig, of in een mengsel, of een mengsel in de handel brengt;"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"4. Indien een stof of mengsel als gevaarlijk is ingedeeld, zorgen de leveranciers ervoor dat die stof of dat mengsel geëtiketteerd en verpakt wordt overeenkomstig de titels III en IV voordat zij het in de handel brengen."},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-b2b3ae4700b06d86d9453d8a","quote":"Ernstig oogletsel/oogirritatie (afdeling 3.3) | 1\nOogirritatie (afdeling 3.3) | 2"},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-7a0d20632333fecef5936a43","quote":"Veiligheidsaanbevelingen i.v.m. reactie | P305 + P351 + P338 P310 | P305 + P351 + P338 P337 + P313"},{"id":"e6","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-fe7d606871564549a6b095a3","quote":"3. De veiligheidsaanbevelingen worden gekozen aan de hand van de criteria in bijlage IV, deel 1, met inachtneming van de gevarenaanduidingen en de beoogde of geïdentificeerde vormen van gebruik van de stof of het mengsel."},{"id":"e7","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d146310f1f6688d219cf0aa9","quote":"1. Indien de keuze van de veiligheidsaanbevelingen ertoe leidt dat bepaalde veiligheidsaanbevelingen duidelijk overbodig dan wel voor de stof, het mengsel of de verpakking in kwestie duidelijk onnodig zijn, worden die veiligheidsaanbevelingen niet op het etiket vermeld."},{"id":"e8","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e9","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"►M12 | VERORDENING (EU) 2016/918 VAN DE COMMISSIE van 19 mei 2016 | L 156 | 1 | 14.6.2016"}],"actor":{"text":"Supplier: the manufacturer, importer, downstream user or distributor that places the substance or mixture on the market (Art. 2(26)); it must have a hazardous product labelled before doing so (Art. 4(4)).","evidenceIds":["e2","e3"]},"action":{"text":"Annex IV part 1 lists the combined statement P305 + P351 + P338 (in case of eye contact: rinse cautiously with water for several minutes; remove contact lenses, if possible; continue rinsing) for the three class and category sets in the conditions. The supplier uses it on the label where the statement is selected for the product.","evidenceIds":["e1","e4"]},"conditions":[{"text":"The product is classified for skin corrosion (section 3.2) category 1, 1A, 1B or 1C, or for serious eye damage/eye irritation (section 3.3) category 1, or for eye irritation (section 3.3) category 2. Annex I table 3.3.5 also lists the statement for both categories of section 3.3.","evidenceIds":["e1","e4","e5"]},{"text":"The statement is chosen for the label with the Annex IV part 1 criteria, taking account of the hazard statements and the intended or identified uses (Art. 22(3)); a statement that is clearly redundant or clearly unnecessary for the product or packaging is left off the label (Art. 28(1)).","evidenceIds":["e6","e7"]}],"limitations":["Read in the archived Dutch consolidated text of 1 July 2026 (source eu-clp-regulation-1272-2008; research package rq-c5a7249c2798dea292e377bc81780f5d). That copy states that it is for information only and not legally binding. The authentic Official Journal texts of the Regulation and of the acts amending Annex IV are not archived and were not read.","The archive labels Annex IV passages \"Art. 62\" by inheritance; the actual place is Annex IV. Not an automatic chemical classification, workplace safety instruction, risk assessment or executable rule; the product-specific label and safety data sheet decide which statements apply to a product. Empty arrays do not establish absence of conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b28-im1): the two section 3.3 rows of the entry were added and the kind was changed from definition to reference, because the entry is a precautionary statement with selection criteria. Not yet independently reviewed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e8","e9"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The wording rests on Regulation (EU) 2016/918 (M12, published 14 June 2016). The start clause of this act is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-95bdd858-f8cf-4fc6-9cd4-dfc29534df40

- inputSha256: `4763a30875a3bb4fcd7fb2d4cbf7fcf665103fd37cc1bd2a61b3c6f1aacaf6e1`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-4858eb448e92a5557dd8b977 (context), eu-clp-regulation-1272-2008/p-f0820b479ce8cfc03bd5bf42 (cited), eu-clp-regulation-1272-2008/p-f7e8df47803097d7a4dbd92c (cited), eu-clp-regulation-1272-2008/p-d0f41771cba642cd320a7318 (context), eu-clp-regulation-1272-2008/p-42af2978fd14645258f6be37 (cited), eu-clp-regulation-1272-2008/p-8e8b133d626665d0406ae3b0 (context), eu-clp-regulation-1272-2008/p-61cd2a31e9b52b3136954791 (context), eu-clp-regulation-1272-2008/p-d96e06a8aeaa6bdf07a449d1 (cited), eu-clp-regulation-1272-2008/p-6cae4502e68066d33c1d5a58 (context), eu-clp-regulation-1272-2008/p-417778be035ac2f740483f60 (context), eu-clp-regulation-1272-2008/p-d888a7efaf28becda4cd1329 (cited), eu-clp-regulation-1272-2008/p-1b918ac944b9370e7e20fa24 (context), eu-clp-regulation-1272-2008/p-408b56968f0120fe50c6f5b2 (context), eu-clp-regulation-1272-2008/p-258151f0bea1dd32bd5e8320 (context), eu-clp-regulation-1272-2008/p-b2b3ae4700b06d86d9453d8a (cited), eu-clp-regulation-1272-2008/p-dc5fee5e8938c8fafc83f917 (context), eu-clp-regulation-1272-2008/p-b6da3914aba2e8f2ef022249 (context), eu-clp-regulation-1272-2008/p-fe7d606871564549a6b095a3 (cited), eu-clp-regulation-1272-2008/p-be0633f716eaf9637aada202 (context), eu-clp-regulation-1272-2008/p-245c0898b0b47fbb345ce186 (context), eu-clp-regulation-1272-2008/p-d146310f1f6688d219cf0aa9 (cited), eu-clp-regulation-1272-2008/p-9c820443c607e016e306e9c1 (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-95bdd858-f8cf-4fc6-9cd4-dfc29534df40","kind":"obligation","title":"CLP Annex IV: a supplier that uses P378 (\"Use … to extinguish\") on the label must specify suitable extinguishing media","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f0820b479ce8cfc03bd5bf42","quote":"P378 | Blussen met … | Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3 | — indien water het risico vergroot …De fabrikant/leverancier moet geschikte middelen specificeren"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-42af2978fd14645258f6be37","quote":"26. „leverancier”: een fabrikant, importeur, downstreamgebruiker of distributeur die een stof als zodanig, of in een mengsel, of een mengsel in de handel brengt;"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"4. Indien een stof of mengsel als gevaarlijk is ingedeeld, zorgen de leveranciers ervoor dat die stof of dat mengsel geëtiketteerd en verpakt wordt overeenkomstig de titels III en IV voordat zij het in de handel brengen."},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d888a7efaf28becda4cd1329","quote":"Drie punten […] in de tekst van een veiligheidsaanbeveling in kolom 2 worden gebruikt om aan te geven dat details over de te verstrekken gegevens te vinden zijn in kolom 5."},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f0820b479ce8cfc03bd5bf42","quote":"Ontvlambare vaste stoffen (afdeling 2.7) | 1, 2\nZelfontledende stoffen en mengsels (afdeling 2.8) | Typen B, C, D, E, F\nPyrofore vloeistoffen (afdeling 2.9) | 1\nPyrofore vaste stoffen (afdeling 2.10) | 1\nStoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2, 3\nOxiderende vloeistoffen (afdeling 2.13) | 1, 2, 3\nOxiderende vaste stoffen (afdeling 2.14) | 1, 2, 3"},{"id":"e6","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f7e8df47803097d7a4dbd92c","quote":"Organische peroxiden (afdeling 2.15) | Typen B, C, D, E, F"},{"id":"e7","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-b2b3ae4700b06d86d9453d8a","quote":"[Blussen met …]. | Zelfontledende stoffen en mengsels (afdeling 2.8) | Type B | — de tekst tussen vierkante haakjes moet gebruikt worden indien water het risico vergroot."},{"id":"e8","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-fe7d606871564549a6b095a3","quote":"3. De veiligheidsaanbevelingen worden gekozen aan de hand van de criteria in bijlage IV, deel 1, met inachtneming van de gevarenaanduidingen en de beoogde of geïdentificeerde vormen van gebruik van de stof of het mengsel."},{"id":"e9","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d146310f1f6688d219cf0aa9","quote":"1. Indien de keuze van de veiligheidsaanbevelingen ertoe leidt dat bepaalde veiligheidsaanbevelingen duidelijk overbodig dan wel voor de stof, het mengsel of de verpakking in kwestie duidelijk onnodig zijn, worden die veiligheidsaanbevelingen niet op het etiket vermeld."},{"id":"e10","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e11","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"►M4 | VERORDENING (EU) Nr. 487/2013 VAN DE COMMISSIE van 8 mei 2013 | L 149 | 1 | 1.6.2013"},{"id":"e12","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"►M12 | VERORDENING (EU) 2016/918 VAN DE COMMISSIE van 19 mei 2016 | L 156 | 1 | 14.6.2016"}],"actor":{"text":"Supplier: the manufacturer, importer, downstream user or distributor that places the substance or mixture on the market (Art. 2(26)); it must have a hazardous product labelled before doing so (Art. 4(4)).","evidenceIds":["e2","e3"]},"action":{"text":"Must specify suitable extinguishing media at the three dots of P378.","evidenceIds":["e1","e4"]},"conditions":[{"text":"Annex IV lists P378 for flammable liquids (section 2.6) category 1, 2 or 3; flammable solids (2.7) category 1 or 2; self-reactive substances and mixtures (2.8) types B, C, D, E and F; pyrophoric liquids (2.9) category 1; pyrophoric solids (2.10) category 1; substances and mixtures which in contact with water emit flammable gases (2.12) category 1, 2 or 3; oxidising liquids (2.13) category 1, 2 or 3; oxidising solids (2.14) category 1, 2 or 3; and organic peroxides (2.15) types B, C, D, E and F.","evidenceIds":["e1","e5","e6"]},{"text":"The entry also carries the condition for use \"if water increases the risk\". UNKNOWN: whether this condition concerns only flammable liquids or every class listed for the statement. The archived plain-text copy prints it once, on the flammable-liquids row, in the same cell as the duty to specify suitable media, and does not show how many table rows that cell covers.","evidenceIds":["e1","e5"]},{"text":"For self-reactive substances and mixtures of type B, the combined statement P370 + P380 + P375 [+ P378] says expressly that the P378 part is used if water increases the risk.","evidenceIds":["e7"]},{"text":"The statement is chosen for the label with the Annex IV part 1 criteria, taking account of the hazard statements and the intended or identified uses (Art. 22(3)); a statement that is clearly redundant or clearly unnecessary for the product or packaging is left off the label (Art. 28(1)). The duty concerns labels on which P378 is used.","evidenceIds":["e8","e9"]}],"limitations":["Read in the archived Dutch consolidated text of 1 July 2026 (source eu-clp-regulation-1272-2008; research package rq-c5a7249c2798dea292e377bc81780f5d). That copy states that it is for information only and not legally binding. The authentic Official Journal texts of the Regulation and of the acts amending Annex IV are not archived and were not read.","Missing source: the original layout (row spans) of Annex IV table 6.3, entry P378, in Regulation (EU) 2016/918 or in the consolidated HTML or PDF. Until it is read, do not apply the water condition to flammable liquids alone, and do not apply it to the other classes as if this were settled.","In the archived Annex I label tables, P378 was found only inside combined statements (P370 + P378, and P370 + P380 + P375 [+ P378] for type B). The combined statement P370 + P378 has its own record, lk-bf284f5c-2b18-45f1-bf56-000000000003.","The archive labels Annex IV passages \"Art. 62\" by inheritance; the actual place is Annex IV. Not an automatic chemical classification, workplace safety instruction, risk assessment or executable rule; the product-specific label and safety data sheet decide which statements apply to a product. Empty arrays do not establish absence of conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b26-im2): the complete entry was quoted, the classes were listed as conditions, and the reach of the water condition was recorded as unknown instead of being tied to the flammable-liquid row. Not yet independently reviewed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e10","e11","e12"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The wording rests on Regulation (EU) No 487/2013 (M4, published 1 June 2013); Regulation (EU) 2016/918 (M12, published 14 June 2016). The start clause of these acts is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-95f954f3-206f-4115-b0aa-0eaccac81446

- inputSha256: `1b13d4281577a176d61d916735e64a4a9f96e93554666612ecdc1904ea2ea049`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-8f547678badd7ce05d5b20e1 (context), eu-clp-regulation-1272-2008/p-448cc3f543ca53a8d02bfbe8 (cited), eu-clp-regulation-1272-2008/p-930f6f0e953276d4233783d4 (context), eu-clp-regulation-1272-2008/p-6a5e88047de7e6da52a8fab3 (context), eu-clp-regulation-1272-2008/p-20a09a9fee64c7c5c3456f6c (cited), eu-clp-regulation-1272-2008/p-d520f30170dc33374bf3e302 (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (cited), eu-clp-regulation-1272-2008/p-a18ed797936fc5af00a04180 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-95f954f3-206f-4115-b0aa-0eaccac81446","kind":"definition","title":"CLP Annex VI Note 3: the stated concentration is the percentage by weight of the chromate ions dissolved in water, calculated on the total weight of the mixture","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-448cc3f543ca53a8d02bfbe8","quote":"De specifieke concentratiegrenzen en geharmoniseerde ATE's moeten door de fabrikant, importeur of downstreamgebruiker worden gebruikt voor de indeling van een mengsel dat die stof bevat."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-20a09a9fee64c7c5c3456f6c","quote":"Noot 3:\nDe vermelde concentratie is het gewichtspercentage van de in water opgeloste chromaationen, berekend ten opzichte van het totaalgewicht van het mengsel."},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-448cc3f543ca53a8d02bfbe8","quote":"De bij een stof behorende noten zijn opgenomen in de kolom „Noten”."},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-448cc3f543ca53a8d02bfbe8","quote":"Tenzij anders vermeld, worden de concentratiegrenzen uitgedrukt als gewichtspercentage van de stof, berekend ten opzichte van het totaalgewicht van het mengsel."},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e6","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-405a94abb1020db31e984abe","quote":"►M15 | VERORDENING (EU) 2017/776 VAN DE COMMISSIE van 4 mei 2017 | L 116 | 1 | 5.5.2017"}],"actor":{"text":"Manufacturer, importer or downstream user that classifies a mixture with the concentration limits of an entry carrying this note.","evidenceIds":["e1","e2"]},"action":{"text":"The concentration stated in the entry is the percentage by weight of the chromate ions dissolved in water, calculated on the total weight of the mixture.","evidenceIds":["e2"]},"conditions":[{"text":"The entry in Annex VI part 3 carries Note 3 in the \"Notes\" column.","evidenceIds":["e3","e2"]}],"exceptions":[{"text":"Counting only the chromate ions dissolved in water differs from the general rule of Annex VI 1.1.2.3, which expresses concentration limits as a percentage by weight of the substance unless stated otherwise.","evidenceIds":["e2","e4"]}],"limitations":["The note only fixes how the concentration is expressed. The limit values are in the individual entries or, where the entry gives none, in Annex I. Which entries carry Note 3 was not listed here.","Read in the archived Dutch consolidated text of 1 July 2026 (source eu-clp-regulation-1272-2008). That copy states that it is for information only and not legally binding. The authentic Official Journal texts of the Regulation and of the acts that inserted or amended this note are not archived and were not read. UNKNOWN: whether an act not yet included in that copy changes this note.","The archive labels Annex VI passages \"Art. 62\" by inheritance; the actual place is Annex VI. Not a workplace exposure limit, a permission or ban to use a substance, or an executable rule. The record does not classify any product: the exact substance, its form and the product's safety data sheet decide. Empty arrays do not establish absence of conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b28-im3): created as the Note 3 successor of lk-7b85511b-10bc-4b7f-9ea1-a7ff79d88b27, which joined Notes 1, 2, 3 and 5. Not yet independently reviewed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-7b85511b-10bc-4b7f-9ea1-a7ff79d88b27","evidenceIds":["e2"],"note":"Successor for Note 3."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e5","e6"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The wording rests on Regulation (EU) 2017/776 (M15, published 5 May 2017). The start clause of this act is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b7cd9ab9-a012-4bfc-a624-98285cb4ed79

- inputSha256: `ce36debc0585e1f33fe0ccd22a77f00606485b1249905f07a47aa8f3b80aacef`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-fe96d6f8ff8916afbb7bc01f (context), eu-clp-regulation-1272-2008/p-9293e0dff69ca68bbf12b1a6 (cited), eu-clp-regulation-1272-2008/p-f7cb615b726d8647631b3f87 (context), eu-clp-regulation-1272-2008/p-a9868fb69f7516fdea69d605 (context), eu-clp-regulation-1272-2008/p-999d4913b9797b9ff332b9ae (cited), eu-clp-regulation-1272-2008/p-16b522b7b7ce0d12b6b758a8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b7cd9ab9-a012-4bfc-a624-98285cb4ed79","kind":"definition","title":"CLP Annex VI: index number structure","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-9293e0dff69ca68bbf12b1a6","quote":"De vermeldingen in deel 3 zijn gerangschikt aan de hand van het atoomnummer van het element dat het meest kenmerkend is voor de eigenschappen van deze stoffen. Organische stoffen zijn vanwege hun verscheidenheid in klassen onderverdeeld. Het catalogusnummer van elke stof bestaat uit een reeks cijfers in het formaat ABC-RST-VW-Y. ABC komt overeen met het atoomnummer van het meest kenmerkende element of de meest kenmerkende organische groep in het molecuul. RST is het volgnummer van de stof binnen de reeks stoffen met dezelfde code ABC. VW is een code voor de vorm waarin de stof wordt geproduceerd of op de markt gebracht. Y is het controlecijfer dat volgens de methode voor de tiencijferige ISBN-methode wordt berekend. Het staat vermeld in de kolom „indexnummer”."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-999d4913b9797b9ff332b9ae","quote":"De titels II, III en IV zijn voor stoffen van toepassing met ingang van 1 december 2010 en voor mengsels met ingang van 1 juni 2015."}],"actor":{"text":"Substance identity assessor","evidenceIds":["e1"]},"action":{"text":"Interpret the index number as an ABC-RST-VW-Y identifier including characteristic element or organic group, serial number, form code and check digit.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-c5a7249c2798dea292e377bc81780f5d. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex IV and VI wording is not Article 62 despite inherited index labels. Label selection is not a standalone workplace instruction, site-specific risk assessment or automatic chemical classification. Check product-specific safety data sheets, Belgian requirements and supplier role. Empty arrays do not establish absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2010-12-01","evidenceIds":["e2"],"note":"First day on which Titles II, III and IV of Regulation (EC) No 1272/2008 applied to substances (Art. 62). The quoted text of Annex VI, part 1, is original text (mark B) in the archived consolidated version. The Regulation itself entered into force in January 2009, so this introduction to the list may have applied earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b913e246-4af3-4ba1-ac2e-60c50230f975

- inputSha256: `52d1133ff54e41aeb6aca658f294eee2a9c05d2fdb43016bbc9b7818f76d5d75`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-fe96d6f8ff8916afbb7bc01f (context), eu-clp-regulation-1272-2008/p-9293e0dff69ca68bbf12b1a6 (cited), eu-clp-regulation-1272-2008/p-f7cb615b726d8647631b3f87 (context), eu-clp-regulation-1272-2008/p-a9868fb69f7516fdea69d605 (context), eu-clp-regulation-1272-2008/p-999d4913b9797b9ff332b9ae (cited), eu-clp-regulation-1272-2008/p-16b522b7b7ce0d12b6b758a8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b913e246-4af3-4ba1-ac2e-60c50230f975","kind":"definition","title":"CLP Annex VI: CAS versus EC identity","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-9293e0dff69ca68bbf12b1a6","quote":"Tevens wordt het CAS-nummer (het nummer van de Chemical Abstracts Service) vermeld om identificatie van de stof te vergemakkelijken. Er dient te worden opgemerkt dat voor de watervrije en gehydrateerde vormen van een stof hetzelfde EINECS-nummer wordt gebruikt, terwijl de CAS-nummers voor de watervrije en gehydrateerde vormen vaak verschillen. Het vermelde CAS-nummer is uitsluitend het nummer van de watervrije vorm en vormt derhalve niet altijd een even exacte beschrijving van de stof als het EINECS-nummer. Het staat vermeld in de kolom „CAS-nummer”."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-999d4913b9797b9ff332b9ae","quote":"De titels II, III en IV zijn voor stoffen van toepassing met ingang van 1 december 2010 en voor mengsels met ingang van 1 juni 2015."}],"actor":{"text":"Substance identity assessor","evidenceIds":["e1"]},"action":{"text":"Account for differing CAS numbers for anhydrous and hydrated forms despite a common EINECS number; the listed CAS number refers to the anhydrous form.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-c5a7249c2798dea292e377bc81780f5d. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex IV and VI wording is not Article 62 despite inherited index labels. Label selection is not a standalone workplace instruction, site-specific risk assessment or automatic chemical classification. Check product-specific safety data sheets, Belgian requirements and supplier role. Empty arrays do not establish absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2010-12-01","evidenceIds":["e2"],"note":"First day on which Titles II, III and IV of Regulation (EC) No 1272/2008 applied to substances (Art. 62). The quoted text of Annex VI, part 1, is original text (mark B) in the archived consolidated version. The Regulation itself entered into force in January 2009, so this introduction to the list may have applied earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b9e71b19-a8c0-4715-81e5-2de36e0fdca8

- inputSha256: `03cdb5dc54c36f847878e5bc0d2d428fedbaf6581d92648c64410a87775f4205`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-408b56968f0120fe50c6f5b2 (context), eu-clp-regulation-1272-2008/p-991f0a8887b48f54dadb0b59 (cited), eu-clp-regulation-1272-2008/p-258151f0bea1dd32bd5e8320 (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b9e71b19-a8c0-4715-81e5-2de36e0fdca8","kind":"obligation","title":"CLP Annex IV: P342 plus P311 medical advice source","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-991f0a8887b48f54dadb0b59","quote":"P342 + P311 | Bij ademhalingssymptomen: Een ANTIGIFCENTRUM/arts/… raadplegen. | Sensibilisatie van de luchtwegen (sectie 3.4) | 1, 1A, 1B | … De fabrikant/leverancier moet een geschikte bron van spoedeisend medisch advies specificeren."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"►M4 | VERORDENING (EU) Nr. 487/2013 VAN DE COMMISSIE van 8 mei 2013 | L 149 | 1 | 1.6.2013"}],"actor":{"text":"Manufacturer or supplier selecting precautionary statements","evidenceIds":["e1"]},"action":{"text":"Specify an appropriate emergency medical advice source for the respiratory sensitisation combined statement P342+P311.","evidenceIds":["e1"]},"conditions":[{"text":"Respiratory sensitisation categories 1, 1A, 1B.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-c5a7249c2798dea292e377bc81780f5d. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex IV and VI wording is not Article 62 despite inherited index labels. Label selection is not a standalone workplace instruction, site-specific risk assessment or automatic chemical classification. Check product-specific safety data sheets, Belgian requirements and supplier role. Empty arrays do not establish absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e2","e3"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The wording rests on Regulation (EU) No 487/2013 (M4, published 1 June 2013). The start clause of this act is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-bf284f5c-2b18-45f1-bf56-000000000001

- inputSha256: `f1ad3b7faee74e48dfdf8aea8527ce25ec98c161742acd948fb1f0e188d8a53e`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-7f20964fac466c180cf8beac (context), eu-clp-regulation-1272-2008/p-4858eb448e92a5557dd8b977 (cited), eu-clp-regulation-1272-2008/p-f0820b479ce8cfc03bd5bf42 (context), eu-clp-regulation-1272-2008/p-d0f41771cba642cd320a7318 (context), eu-clp-regulation-1272-2008/p-42af2978fd14645258f6be37 (cited), eu-clp-regulation-1272-2008/p-8e8b133d626665d0406ae3b0 (context), eu-clp-regulation-1272-2008/p-61cd2a31e9b52b3136954791 (context), eu-clp-regulation-1272-2008/p-d96e06a8aeaa6bdf07a449d1 (cited), eu-clp-regulation-1272-2008/p-6cae4502e68066d33c1d5a58 (context), eu-clp-regulation-1272-2008/p-258151f0bea1dd32bd5e8320 (context), eu-clp-regulation-1272-2008/p-b2b3ae4700b06d86d9453d8a (cited), eu-clp-regulation-1272-2008/p-dc5fee5e8938c8fafc83f917 (context), eu-clp-regulation-1272-2008/p-2a56ff8fe43e2b4a656e3d66 (context), eu-clp-regulation-1272-2008/p-7335a09750685a3b206c495c (cited), eu-clp-regulation-1272-2008/p-c8aedc3091adc5e3fb52947f (context), eu-clp-regulation-1272-2008/p-aa26902f8ad12e68300d6829 (cited), eu-clp-regulation-1272-2008/p-98d75ac565ee3794e32b435b (context), eu-clp-regulation-1272-2008/p-01ada545e75ab6959d61d9e9 (context), eu-clp-regulation-1272-2008/p-8fe3897055308980fe61eea9 (cited), eu-clp-regulation-1272-2008/p-2372e2f90b6ff4e88ff1d0c6 (context), eu-clp-regulation-1272-2008/p-b6da3914aba2e8f2ef022249 (context), eu-clp-regulation-1272-2008/p-fe7d606871564549a6b095a3 (cited), eu-clp-regulation-1272-2008/p-be0633f716eaf9637aada202 (context), eu-clp-regulation-1272-2008/p-245c0898b0b47fbb345ce186 (context), eu-clp-regulation-1272-2008/p-d146310f1f6688d219cf0aa9 (cited), eu-clp-regulation-1272-2008/p-9c820443c607e016e306e9c1 (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (cited), eu-clp-regulation-1272-2008/p-a18ed797936fc5af00a04180 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bf284f5c-2b18-45f1-bf56-000000000001","kind":"reference","title":"CLP Annex IV: P371 (\"In case of major fire and large quantities:\") is listed for oxidising liquids and oxidising solids category 1 and desensitised explosives category 4, and is used in the combination P371 + P380 + P375","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-4858eb448e92a5557dd8b977","quote":"P371 | In geval van grote brand en grote hoeveelheden: | Oxiderende vloeistoffen (afdeling 2.13) | 1"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-42af2978fd14645258f6be37","quote":"26. „leverancier”: een fabrikant, importeur, downstreamgebruiker of distributeur die een stof als zodanig, of in een mengsel, of een mengsel in de handel brengt;"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"4. Indien een stof of mengsel als gevaarlijk is ingedeeld, zorgen de leveranciers ervoor dat die stof of dat mengsel geëtiketteerd en verpakt wordt overeenkomstig de titels III en IV voordat zij het in de handel brengen."},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-4858eb448e92a5557dd8b977","quote":"Oxiderende vaste stoffen (afdeling 2.14) | 1\nOngevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 4"},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-b2b3ae4700b06d86d9453d8a","quote":"P371 + P380 + P375 | In geval van grote brand en grote hoeveelheden: evacueren. Op afstand blussen in verband met ontploffingsgevaar. | Oxiderende vloeistoffen (afdeling 2.13) | 1\nOxiderende vaste stoffen (afdeling 2.14) | 1\nOngevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 4"},{"id":"e6","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-7335a09750685a3b206c495c","quote":"Veiligheidsaanbevelingen i.v.m. reactie | P306 + P360 P371 + P380 + P375 P370 + P378 | P370 + P378 | P370 + P378"},{"id":"e7","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-aa26902f8ad12e68300d6829","quote":"Veiligheidsaanbevelingen i.v.m. reactie | P306 + P360 P371 + P380 + P375 P370 + P378 | P370 + P378 | P370 + P378"},{"id":"e8","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-8fe3897055308980fe61eea9","quote":"Veiligheidsaanbevelingen i.v.m. reactie | P370+ P380+ P375 | P370+ P380+ P375 | P370+ P380+ P375 | P371+ P380 + P375"},{"id":"e9","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-fe7d606871564549a6b095a3","quote":"3. De veiligheidsaanbevelingen worden gekozen aan de hand van de criteria in bijlage IV, deel 1, met inachtneming van de gevarenaanduidingen en de beoogde of geïdentificeerde vormen van gebruik van de stof of het mengsel."},{"id":"e10","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d146310f1f6688d219cf0aa9","quote":"1. Indien de keuze van de veiligheidsaanbevelingen ertoe leidt dat bepaalde veiligheidsaanbevelingen duidelijk overbodig dan wel voor de stof, het mengsel of de verpakking in kwestie duidelijk onnodig zijn, worden die veiligheidsaanbevelingen niet op het etiket vermeld."},{"id":"e11","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e12","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"►M12 | VERORDENING (EU) 2016/918 VAN DE COMMISSIE van 19 mei 2016 | L 156 | 1 | 14.6.2016"},{"id":"e13","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-405a94abb1020db31e984abe","quote":"►M19 | VERORDENING (EU) 2019/521 VAN DE COMMISSIE van 27 maart 2019 | L 86 | 1 | 28.3.2019"}],"actor":{"text":"Supplier: the manufacturer, importer, downstream user or distributor that places the substance or mixture on the market (Art. 2(26)); it must have a hazardous product labelled before doing so (Art. 4(4)).","evidenceIds":["e2","e3"]},"action":{"text":"P371 is only an opening phrase. Annex IV lists it for the classes in the conditions and lists, for the same classes, the combined statement P371 + P380 + P375 (in case of major fire and large quantities: evacuate; fight the fire remotely because of the risk of explosion). The Annex I label tables for these classes give only that combination for P371. The supplier uses it on the label where it is selected for the product.","evidenceIds":["e1","e4","e5","e6","e7","e8"]},"conditions":[{"text":"The product is classified as an oxidising liquid (section 2.13) category 1, an oxidising solid (section 2.14) category 1 or a desensitised explosive (section 2.17) category 4.","evidenceIds":["e1","e4"]},{"text":"The statement is chosen for the label with the Annex IV part 1 criteria, taking account of the hazard statements and the intended or identified uses (Art. 22(3)); a statement that is clearly redundant or clearly unnecessary for the product or packaging is left off the label (Art. 28(1)).","evidenceIds":["e9","e10"]}],"limitations":["Read in the archived Dutch consolidated text of 1 July 2026 (source eu-clp-regulation-1272-2008; research package rq-c5a7249c2798dea292e377bc81780f5d). That copy states that it is for information only and not legally binding. The authentic Official Journal texts of the Regulation and of the acts amending Annex IV are not archived and were not read.","The archive labels Annex IV passages \"Art. 62\" by inheritance; the actual place is Annex IV. Not an automatic chemical classification, workplace safety instruction, risk assessment or executable rule; the product-specific label and safety data sheet decide which statements apply to a product. Empty arrays do not establish absence of conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b28-im1): the complete P371 entry was quoted and the combination P371 + P380 + P375 was added. Not yet independently reviewed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e11","e12","e13"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The wording rests on Regulation (EU) 2016/918 (M12, published 14 June 2016); Regulation (EU) 2019/521 (M19, published 28 March 2019). The start clause of these acts is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-bf284f5c-2b18-45f1-bf56-000000000002

- inputSha256: `72cec5bd1c90f4140c804a41169d034150bff3c38c7b820a5f644791a17454dd`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-f7e8df47803097d7a4dbd92c (context), eu-clp-regulation-1272-2008/p-408b56968f0120fe50c6f5b2 (cited), eu-clp-regulation-1272-2008/p-991f0a8887b48f54dadb0b59 (context), eu-clp-regulation-1272-2008/p-d0f41771cba642cd320a7318 (context), eu-clp-regulation-1272-2008/p-42af2978fd14645258f6be37 (cited), eu-clp-regulation-1272-2008/p-8e8b133d626665d0406ae3b0 (context), eu-clp-regulation-1272-2008/p-61cd2a31e9b52b3136954791 (context), eu-clp-regulation-1272-2008/p-d96e06a8aeaa6bdf07a449d1 (cited), eu-clp-regulation-1272-2008/p-6cae4502e68066d33c1d5a58 (context), eu-clp-regulation-1272-2008/p-417778be035ac2f740483f60 (context), eu-clp-regulation-1272-2008/p-d888a7efaf28becda4cd1329 (cited), eu-clp-regulation-1272-2008/p-1b918ac944b9370e7e20fa24 (context), eu-clp-regulation-1272-2008/p-dba3a405b9ff10781e7da85b (context), eu-clp-regulation-1272-2008/p-cea07afca17f0c50500d3a31 (cited), eu-clp-regulation-1272-2008/p-c1c902b8579efc06c042f9b6 (context), eu-clp-regulation-1272-2008/p-b6da3914aba2e8f2ef022249 (context), eu-clp-regulation-1272-2008/p-fe7d606871564549a6b095a3 (cited), eu-clp-regulation-1272-2008/p-be0633f716eaf9637aada202 (context), eu-clp-regulation-1272-2008/p-245c0898b0b47fbb345ce186 (context), eu-clp-regulation-1272-2008/p-d146310f1f6688d219cf0aa9 (cited), eu-clp-regulation-1272-2008/p-9c820443c607e016e306e9c1 (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bf284f5c-2b18-45f1-bf56-000000000002","kind":"obligation","title":"CLP Annex IV: a supplier that uses P308 + P311 on the label (specific target organ toxicity, single exposure, category 1 or 2) must specify an appropriate source of emergency medical advice","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-408b56968f0120fe50c6f5b2","quote":"P308 + P311 | NA (mogelijke) blootstelling: Een ANTIGIFCENTRUM/arts/… raadplegen. | Specifieke doelorgaantoxiciteit bij eenmalige blootstelling (sectie 3.8) | 1, 2 | … De fabrikant/leverancier moet een geschikte bron van spoedeisend medisch advies specificeren."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-42af2978fd14645258f6be37","quote":"26. „leverancier”: een fabrikant, importeur, downstreamgebruiker of distributeur die een stof als zodanig, of in een mengsel, of een mengsel in de handel brengt;"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"4. Indien een stof of mengsel als gevaarlijk is ingedeeld, zorgen de leveranciers ervoor dat die stof of dat mengsel geëtiketteerd en verpakt wordt overeenkomstig de titels III en IV voordat zij het in de handel brengen."},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d888a7efaf28becda4cd1329","quote":"Drie punten […] in de tekst van een veiligheidsaanbeveling in kolom 2 worden gebruikt om aan te geven dat details over de te verstrekken gegevens te vinden zijn in kolom 5."},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cea07afca17f0c50500d3a31","quote":"Veiligheidsaanbevelingen i.v.m. reactie | P308 + P311 P321 | P308 + P311 | P304 + P340 P312"},{"id":"e6","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-fe7d606871564549a6b095a3","quote":"3. De veiligheidsaanbevelingen worden gekozen aan de hand van de criteria in bijlage IV, deel 1, met inachtneming van de gevarenaanduidingen en de beoogde of geïdentificeerde vormen van gebruik van de stof of het mengsel."},{"id":"e7","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d146310f1f6688d219cf0aa9","quote":"1. Indien de keuze van de veiligheidsaanbevelingen ertoe leidt dat bepaalde veiligheidsaanbevelingen duidelijk overbodig dan wel voor de stof, het mengsel of de verpakking in kwestie duidelijk onnodig zijn, worden die veiligheidsaanbevelingen niet op het etiket vermeld."},{"id":"e8","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e9","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"►M4 | VERORDENING (EU) Nr. 487/2013 VAN DE COMMISSIE van 8 mei 2013 | L 149 | 1 | 1.6.2013"}],"actor":{"text":"Supplier: the manufacturer, importer, downstream user or distributor that places the substance or mixture on the market (Art. 2(26)); it must have a hazardous product labelled before doing so (Art. 4(4)).","evidenceIds":["e2","e3"]},"action":{"text":"Must specify an appropriate source of emergency medical advice at the three dots of P308 + P311 (if exposed or possibly exposed: call a poison centre, doctor or …).","evidenceIds":["e1","e4"]},"conditions":[{"text":"The product is classified for specific target organ toxicity after single exposure (section 3.8) category 1 or 2. Annex I table 3.8.4 gives P308 + P311 for these two categories and other response statements for category 3.","evidenceIds":["e1","e5"]},{"text":"The statement is chosen for the label with the Annex IV part 1 criteria, taking account of the hazard statements and the intended or identified uses (Art. 22(3)); a statement that is clearly redundant or clearly unnecessary for the product or packaging is left off the label (Art. 28(1)). The duty concerns labels on which P308 + P311 is used.","evidenceIds":["e6","e7"]}],"limitations":["Read in the archived Dutch consolidated text of 1 July 2026 (source eu-clp-regulation-1272-2008; research package rq-c5a7249c2798dea292e377bc81780f5d). That copy states that it is for information only and not legally binding. The authentic Official Journal texts of the Regulation and of the acts amending Annex IV are not archived and were not read.","The archive labels Annex IV passages \"Art. 62\" by inheritance; the actual place is Annex IV. Not an automatic chemical classification, workplace safety instruction, risk assessment or executable rule; the product-specific label and safety data sheet decide which statements apply to a product. Empty arrays do not establish absence of conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b28-im1): the hazard class, categories and label selection were added as conditions. Not yet independently reviewed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e8","e9"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The wording rests on Regulation (EU) No 487/2013 (M4, published 1 June 2013). The start clause of this act is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-bf284f5c-2b18-45f1-bf56-000000000003

- inputSha256: `be016841127da7fe024c1c5bc472823fa965cd38fb0f5de56c52b3a825ea2a02`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-991f0a8887b48f54dadb0b59 (context), eu-clp-regulation-1272-2008/p-258151f0bea1dd32bd5e8320 (cited), eu-clp-regulation-1272-2008/p-b2b3ae4700b06d86d9453d8a (context), eu-clp-regulation-1272-2008/p-d0f41771cba642cd320a7318 (context), eu-clp-regulation-1272-2008/p-42af2978fd14645258f6be37 (cited), eu-clp-regulation-1272-2008/p-8e8b133d626665d0406ae3b0 (context), eu-clp-regulation-1272-2008/p-61cd2a31e9b52b3136954791 (context), eu-clp-regulation-1272-2008/p-d96e06a8aeaa6bdf07a449d1 (cited), eu-clp-regulation-1272-2008/p-6cae4502e68066d33c1d5a58 (context), eu-clp-regulation-1272-2008/p-417778be035ac2f740483f60 (context), eu-clp-regulation-1272-2008/p-d888a7efaf28becda4cd1329 (cited), eu-clp-regulation-1272-2008/p-1b918ac944b9370e7e20fa24 (context), eu-clp-regulation-1272-2008/p-b6da3914aba2e8f2ef022249 (context), eu-clp-regulation-1272-2008/p-fe7d606871564549a6b095a3 (cited), eu-clp-regulation-1272-2008/p-be0633f716eaf9637aada202 (context), eu-clp-regulation-1272-2008/p-245c0898b0b47fbb345ce186 (context), eu-clp-regulation-1272-2008/p-d146310f1f6688d219cf0aa9 (cited), eu-clp-regulation-1272-2008/p-9c820443c607e016e306e9c1 (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bf284f5c-2b18-45f1-bf56-000000000003","kind":"obligation","title":"CLP Annex IV: a supplier that uses P370 + P378 (\"In case of fire: use … to extinguish\") on the label must specify suitable extinguishing media","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-258151f0bea1dd32bd5e8320","quote":"P370 + P378 | In geval van brand: blussen met … | Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3 | — indien water het risico vergroot. … De fabrikant/leverancier moet geschikte middelen specificeren."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-42af2978fd14645258f6be37","quote":"26. „leverancier”: een fabrikant, importeur, downstreamgebruiker of distributeur die een stof als zodanig, of in een mengsel, of een mengsel in de handel brengt;"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"4. Indien een stof of mengsel als gevaarlijk is ingedeeld, zorgen de leveranciers ervoor dat die stof of dat mengsel geëtiketteerd en verpakt wordt overeenkomstig de titels III en IV voordat zij het in de handel brengen."},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d888a7efaf28becda4cd1329","quote":"Drie punten […] in de tekst van een veiligheidsaanbeveling in kolom 2 worden gebruikt om aan te geven dat details over de te verstrekken gegevens te vinden zijn in kolom 5."},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-258151f0bea1dd32bd5e8320","quote":"Ontvlambare vaste stoffen (afdeling 2.7) | 1, 2\nZelfontledende stoffen en mengsels (afdeling 2.8) | Typen C, D, E, F\nPyrofore vloeistoffen (afdeling 2.9) | 1\nPyrofore vaste stoffen (afdeling 2.10) | 1\nStoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2, 3\nOxiderende vloeistoffen (afdeling 2.13) | 1, 2, 3\nOxiderende vaste stoffen (afdeling 2.14) | 1, 2, 3\nOrganische peroxiden (afdeling 2.15) | Typen C, D, E, F"},{"id":"e6","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-fe7d606871564549a6b095a3","quote":"3. De veiligheidsaanbevelingen worden gekozen aan de hand van de criteria in bijlage IV, deel 1, met inachtneming van de gevarenaanduidingen en de beoogde of geïdentificeerde vormen van gebruik van de stof of het mengsel."},{"id":"e7","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d146310f1f6688d219cf0aa9","quote":"1. Indien de keuze van de veiligheidsaanbevelingen ertoe leidt dat bepaalde veiligheidsaanbevelingen duidelijk overbodig dan wel voor de stof, het mengsel of de verpakking in kwestie duidelijk onnodig zijn, worden die veiligheidsaanbevelingen niet op het etiket vermeld."},{"id":"e8","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e9","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"►M4 | VERORDENING (EU) Nr. 487/2013 VAN DE COMMISSIE van 8 mei 2013 | L 149 | 1 | 1.6.2013"},{"id":"e10","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"►M12 | VERORDENING (EU) 2016/918 VAN DE COMMISSIE van 19 mei 2016 | L 156 | 1 | 14.6.2016"}],"actor":{"text":"Supplier: the manufacturer, importer, downstream user or distributor that places the substance or mixture on the market (Art. 2(26)); it must have a hazardous product labelled before doing so (Art. 4(4)).","evidenceIds":["e2","e3"]},"action":{"text":"Must specify suitable extinguishing media at the three dots of P370 + P378.","evidenceIds":["e1","e4"]},"conditions":[{"text":"Annex IV lists P370 + P378 for flammable liquids (section 2.6) category 1, 2 or 3; flammable solids (2.7) category 1 or 2; self-reactive substances and mixtures (2.8) types C, D, E and F; pyrophoric liquids (2.9) category 1; pyrophoric solids (2.10) category 1; substances and mixtures which in contact with water emit flammable gases (2.12) category 1, 2 or 3; oxidising liquids (2.13) category 1, 2 or 3; oxidising solids (2.14) category 1, 2 or 3; and organic peroxides (2.15) types C, D, E and F.","evidenceIds":["e1","e5"]},{"text":"The entry also carries the condition for use \"if water increases the risk\". UNKNOWN: whether this condition concerns only flammable liquids or every class listed for the statement. The archived plain-text copy prints it once, on the flammable-liquids row, in the same cell as the duty to specify suitable media, and does not show how many table rows that cell covers.","evidenceIds":["e1","e5"]},{"text":"The statement is chosen for the label with the Annex IV part 1 criteria, taking account of the hazard statements and the intended or identified uses (Art. 22(3)); a statement that is clearly redundant or clearly unnecessary for the product or packaging is left off the label (Art. 28(1)). The duty concerns labels on which P370 + P378 is used.","evidenceIds":["e6","e7"]}],"limitations":["Read in the archived Dutch consolidated text of 1 July 2026 (source eu-clp-regulation-1272-2008; research package rq-c5a7249c2798dea292e377bc81780f5d). That copy states that it is for information only and not legally binding. The authentic Official Journal texts of the Regulation and of the acts amending Annex IV are not archived and were not read.","Missing source: the original layout (row spans) of Annex IV table 6.3, entry P370 + P378, in Regulation (EU) 2016/918 or in the consolidated HTML or PDF. Until it is read, do not apply the water condition to flammable liquids alone, and do not apply it to the other classes as if this were settled.","The archive labels Annex IV passages \"Art. 62\" by inheritance; the actual place is Annex IV. Not an automatic chemical classification, workplace safety instruction, risk assessment or executable rule; the product-specific label and safety data sheet decide which statements apply to a product. Empty arrays do not establish absence of conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b28-im1): the complete entry was quoted, the classes were listed as conditions, and the reach of the water condition was recorded as unknown instead of being limited to flammable liquids. Not yet independently reviewed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e8","e9","e10"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The wording rests on Regulation (EU) No 487/2013 (M4, published 1 June 2013); Regulation (EU) 2016/918 (M12, published 14 June 2016). The start clause of these acts is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-bf284f5c-2b18-45f1-bf56-000000000004

- inputSha256: `044eba42fa845a037449a4dd5571489cff92d5377daa05d0553b657df8069eaf`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-12d41c9d7b0c551719a8df73 (context), eu-clp-regulation-1272-2008/p-fdde5280676a246e50af76aa (cited), eu-clp-regulation-1272-2008/p-4be11a0cf21bf10898bda2e7 (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bf284f5c-2b18-45f1-bf56-000000000004","kind":"reference","title":"CLP Annex IV: P502 recovery and recycling information","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-fdde5280676a246e50af76aa","quote":"P502 | Raadpleeg fabrikant of leverancier voor informatie over terugwinning of recycling | Gevaar voor de ozonlaag (afdeling 5.1) | 1"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"►M12 | VERORDENING (EU) 2016/918 VAN DE COMMISSIE van 19 mei 2016 | L 156 | 1 | 14.6.2016"}],"actor":{"text":"Supplier selecting precautionary statements","evidenceIds":["e1"]},"action":{"text":"Identify P502 as the recovery or recycling information label reference for ozone-layer hazard category 1.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-c5a7249c2798dea292e377bc81780f5d. Verify authentic publication, amendments, referenced provisions and actor-specific applicability.","Annex and footnote content is not Article 62 despite inherited index labels. No automatic chemical classification, workplace safety instruction, or executable rule. Verify precise identity, complete table and parent provision, and product-specific safety data sheets."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e2","e3"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The wording rests on Regulation (EU) 2016/918 (M12, published 14 June 2016). The start clause of this act is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-bf284f5c-2b18-45f1-bf56-000000000006

- inputSha256: `179e22f5c4e80fdae8961cb60e3f98cded758bb97f3a747d713fc6a3453db481`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-6fff5263bc2b08756e7764de (cited), eu-clp-regulation-1272-2008/p-32096663bd6cb37ff2541aa3 (cited), eu-clp-regulation-1272-2008/p-39562b6c55788ce061ce5393 (context), eu-clp-regulation-1272-2008/p-d0f41771cba642cd320a7318 (context), eu-clp-regulation-1272-2008/p-42af2978fd14645258f6be37 (cited), eu-clp-regulation-1272-2008/p-8e8b133d626665d0406ae3b0 (context), eu-clp-regulation-1272-2008/p-61cd2a31e9b52b3136954791 (context), eu-clp-regulation-1272-2008/p-d96e06a8aeaa6bdf07a449d1 (cited), eu-clp-regulation-1272-2008/p-6cae4502e68066d33c1d5a58 (context), eu-clp-regulation-1272-2008/p-36376c8a58ced8d274f3ebda (context), eu-clp-regulation-1272-2008/p-b6da3914aba2e8f2ef022249 (context), eu-clp-regulation-1272-2008/p-fe7d606871564549a6b095a3 (cited), eu-clp-regulation-1272-2008/p-be0633f716eaf9637aada202 (context), eu-clp-regulation-1272-2008/p-1b918ac944b9370e7e20fa24 (context), eu-clp-regulation-1272-2008/p-7c946bf293af6800b68d8551 (cited), eu-clp-regulation-1272-2008/p-ca1832bf6e0daeaaa5becd1f (context), eu-clp-regulation-1272-2008/p-245c0898b0b47fbb345ce186 (context), eu-clp-regulation-1272-2008/p-d146310f1f6688d219cf0aa9 (cited), eu-clp-regulation-1272-2008/p-9c820443c607e016e306e9c1 (context), eu-clp-regulation-1272-2008/p-417778be035ac2f740483f60 (context), eu-clp-regulation-1272-2008/p-d888a7efaf28becda4cd1329 (cited), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (cited), eu-clp-regulation-1272-2008/p-a18ed797936fc5af00a04180 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bf284f5c-2b18-45f1-bf56-000000000006","kind":"reference","title":"CLP Annex IV Part 2: P212 wording in Dutch, English and French (avoid heating under confinement or reduction of the desensitising agent), listed for desensitised explosives categories 1 to 4","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-32096663bd6cb37ff2541aa3","quote":"| EN | Avoid heating under confinement or reduction of the desensitising agent."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-32096663bd6cb37ff2541aa3","quote":"| FR | Éviter d'échauffer en milieu confiné ou en cas de diminution de la quantité d'agent désensibilisateur."},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-32096663bd6cb37ff2541aa3","quote":"| NL | Vermijd verwarming onder opsluiting of vermindering van de ongevoeligheidsagens."},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-42af2978fd14645258f6be37","quote":"26. „leverancier”: een fabrikant, importeur, downstreamgebruiker of distributeur die een stof als zodanig, of in een mengsel, of een mengsel in de handel brengt;"},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"4. Indien een stof of mengsel als gevaarlijk is ingedeeld, zorgen de leveranciers ervoor dat die stof of dat mengsel geëtiketteerd en verpakt wordt overeenkomstig de titels III en IV voordat zij het in de handel brengen."},{"id":"e6","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-6fff5263bc2b08756e7764de","quote":"P212 | Language"},{"id":"e7","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-fe7d606871564549a6b095a3","quote":"4. De te gebruiken veiligheidsaanbevelingen staan vermeld in bijlage IV, deel 2."},{"id":"e8","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-7c946bf293af6800b68d8551","quote":"P212 | Vermijd verwarming onder opsluiting of vermindering van de ongevoeligheidsagens. | Ongevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 1, 2, 3, 4"},{"id":"e9","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-fe7d606871564549a6b095a3","quote":"3. De veiligheidsaanbevelingen worden gekozen aan de hand van de criteria in bijlage IV, deel 1, met inachtneming van de gevarenaanduidingen en de beoogde of geïdentificeerde vormen van gebruik van de stof of het mengsel."},{"id":"e10","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d146310f1f6688d219cf0aa9","quote":"1. Indien de keuze van de veiligheidsaanbevelingen ertoe leidt dat bepaalde veiligheidsaanbevelingen duidelijk overbodig dan wel voor de stof, het mengsel of de verpakking in kwestie duidelijk onnodig zijn, worden die veiligheidsaanbevelingen niet op het etiket vermeld."},{"id":"e11","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d888a7efaf28becda4cd1329","quote":"Niettegenstaande artikel 22 mag de tekst van veiligheidsaanbevelingen die voorkomen op etiketten en veiligheidsinformatiebladen, enigszins afwijken van de in deze bijlage uiteengezette tekst, mits dergelijke afwijkingen bevorderlijk zijn voor de communicatie van veiligheidsinformatie en het veiligheidsadvies niet wordt afgezwakt of in het gedrang komt."},{"id":"e12","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e13","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-405a94abb1020db31e984abe","quote":"►M19 | VERORDENING (EU) 2019/521 VAN DE COMMISSIE van 27 maart 2019 | L 86 | 1 | 28.3.2019"}],"actor":{"text":"Supplier: the manufacturer, importer, downstream user or distributor that places the substance or mixture on the market (Art. 2(26)); it must have a hazardous product labelled before doing so (Art. 4(4)).","evidenceIds":["e4","e5"]},"action":{"text":"Annex IV part 2 gives the P212 text to be used on the label (Art. 22(4)): Dutch \"Vermijd verwarming onder opsluiting of vermindering van de ongevoeligheidsagens.\", English \"Avoid heating under confinement or reduction of the desensitising agent.\" and French \"Éviter d'échauffer en milieu confiné ou en cas de diminution de la quantité d'agent désensibilisateur.\"","evidenceIds":["e6","e3","e1","e2","e7"]},"conditions":[{"text":"Annex IV part 1 lists P212 for desensitised explosives (section 2.17) categories 1, 2, 3 and 4, with the same Dutch sentence.","evidenceIds":["e8"]},{"text":"The statement is chosen for the label with the Annex IV part 1 criteria, taking account of the hazard statements and the intended or identified uses (Art. 22(3)); a statement that is clearly redundant or clearly unnecessary for the product or packaging is left off the label (Art. 28(1)).","evidenceIds":["e9","e10"]}],"exceptions":[{"text":"The label text may differ slightly from the Annex IV text if this helps to communicate the safety information and does not weaken or compromise the safety advice.","evidenceIds":["e11"]}],"limitations":["Read in the archived Dutch consolidated text of 1 July 2026 (source eu-clp-regulation-1272-2008; research package rq-c5a7249c2798dea292e377bc81780f5d). That copy states that it is for information only and not legally binding. The authentic Official Journal texts of the Regulation and of the acts amending Annex IV are not archived and were not read.","The archive labels Annex IV passages \"Art. 62\" by inheritance; the actual place is Annex IV. Not an automatic chemical classification, workplace safety instruction, risk assessment or executable rule; the product-specific label and safety data sheet decide which statements apply to a product. Empty arrays do not establish absence of conditions or exceptions.","The heading \"P212 | Language\" stands in the passage before the Dutch, English and French lines; the archived text runs on without another heading. The other languages were not compared. Text for translation work only: it does not show that a product needs P212.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b28-im1): the statement was identified as P212 from its heading and from part 1; the supplier replaces \"label localisation implementer\", which is not a role in the Regulation. Not yet independently reviewed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e12","e13"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The wording rests on Regulation (EU) 2019/521 (M19, published 28 March 2019). The start clause of this act is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-bf284f5c-2b18-45f1-bf56-000000000007

- inputSha256: `151fb943f18a1b76fa5fd4f93a3345448cd4154d08cc7ecc0b805bff91af233b`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-3a6d5e031295d00f09a6ddc4 (context), eu-clp-regulation-1272-2008/p-031de7e92e38c98ccdaa4db1 (cited), eu-clp-regulation-1272-2008/p-c80f6d410add0d2bf97c736c (context), eu-clp-regulation-1272-2008/p-a9868fb69f7516fdea69d605 (context), eu-clp-regulation-1272-2008/p-999d4913b9797b9ff332b9ae (cited), eu-clp-regulation-1272-2008/p-16b522b7b7ce0d12b6b758a8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bf284f5c-2b18-45f1-bf56-000000000007","kind":"reference","title":"CLP Annex IV Part 2: P377 English and French translations","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-031de7e92e38c98ccdaa4db1","quote":"P377 | Taal"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-031de7e92e38c98ccdaa4db1","quote":"| EN | Leaking gas fire: Do not extinguish, unless leak can be stopped safely."},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-031de7e92e38c98ccdaa4db1","quote":"| FR | Fuite de gaz enflammé: Ne pas éteindre si la fuite ne peut pas être arrêtée sans danger."},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-999d4913b9797b9ff332b9ae","quote":"De titels II, III en IV zijn voor stoffen van toepassing met ingang van 1 december 2010 en voor mengsels met ingang van 1 juni 2015."}],"actor":{"text":"Label localisation implementer","evidenceIds":["e1","e2","e3"]},"action":{"text":"Identify the archived English and French P377 wording for label localisation; the translation is not an independent applicability rule or emergency response plan.","evidenceIds":["e1","e2","e3"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-c5a7249c2798dea292e377bc81780f5d. Verify authentic publication, amendments, referenced provisions and actor-specific applicability.","Annex and footnote content is not Article 62 despite inherited index labels. No automatic chemical classification, workplace safety instruction, or executable rule. Verify precise identity, complete table and parent provision, and product-specific safety data sheets."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e4"],"note":"Day from which Title III (labelling) of Regulation (EC) No 1272/2008 applied to mixtures as well as substances (Art. 62). For substances it already applied from 1 December 2010. The quoted lines of Annex IV, part 2, are original text (mark B) in the archived consolidated version."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-clp-regulation-1272-2008 p-4089a6334741fce21ab2c5bb (context by lk-81f55eb6-e44e-4e42-9cab-b0683eb9766b)

```text
▼B
P404 | In gesloten verpakking bewaren. | Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2, 3
P405 | Achter slot bewaren. | Acute orale toxiciteit (afdeling 3.1) | 1, 2, 3
Acute dermale toxiciteit (afdeling 3.1) | 1, 2, 3
Acute toxiciteit bij inademing (afdeling 3.1) | 1, 2, 3
Huidcorrosie (afdeling 3.2) | 1A, 1B, 1C
Mutageniteit in geslachtscellen (afdeling 3.5) | 1A, 1B, 2
Kankerverwekkendheid (afdeling 3.6) | 1A, 1B, 2
Voortplantingstoxiciteit (afdeling 3.7) | 1A, 1B, 2
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling (afdeling 3.8) | 1, 2
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; irritatie van de luchtwegen (afdeling 3.8) | 3
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; narcotische werking (afdeling 3.8) | 3
Aspiratiegevaar (afdeling 3.10) | 1
▼M12
P406 | In corrosiebestendige/… houder met corrosiebestendige binnenbekleding bewaren. | Bijtend voor metalen (afdeling 2.16) | 1 | — mag weggelaten worden als P234 op het etiket staat …Fabrikant/leverancier moet de andere stoffen aangeven waarmee contact vermeden dient te worden.
P407 | Ruimte laten tussen stapels of pallets. | Voor zelfverhitting vatbare stoffen en mengsels (afdeling 2.11) | 1, 2
▼M4
P410 | Tegen zonlicht beschermen. | Aerosolen (sectie 2.3) | 1, 2, 3
Gassen onder druk (sectie 2.5) | Samengeperst gas Vloeibaar gemaakt gas Opgelost gas | — Mag weggelaten worden bij gassen in verplaatsbare gasflessen overeenkomstig verpakkingsinstructie P200 van de UN RTDG, Model Regulations, tenzij deze gassen de neiging hebben (langzaam) te ontleden of polymeriseren
Voor zelfverhitting vatbare stoffen en mengsels (sectie 2.11) | 1, 2
```

### eu-clp-regulation-1272-2008 p-8a7fa4be1a6abfaca509ad56 (cited by lk-81f55eb6-e44e-4e42-9cab-b0683eb9766b)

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

### eu-clp-regulation-1272-2008 p-12d41c9d7b0c551719a8df73 (context by lk-81f55eb6-e44e-4e42-9cab-b0683eb9766b, lk-bf284f5c-2b18-45f1-bf56-000000000004)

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

### eu-clp-regulation-1272-2008 p-f6d19ee175f54fe6a7e9e417 (cited by lk-81f55eb6-e44e-4e42-9cab-b0683eb9766b, lk-86ca88fa-c347-48c8-9d8e-9efafcf48ae4, lk-87dc80a0-2248-48ad-87cc-469673e90c21, lk-8e94a081-a3d8-4272-8a67-22b0f313962c, lk-938b197c-c68d-42b8-822b-144ee1d31549, lk-95bdd858-f8cf-4fc6-9cd4-dfc29534df40, lk-95f954f3-206f-4115-b0aa-0eaccac81446, lk-b9e71b19-a8c0-4715-81e5-2de36e0fdca8, lk-bf284f5c-2b18-45f1-bf56-000000000001, lk-bf284f5c-2b18-45f1-bf56-000000000002, lk-bf284f5c-2b18-45f1-bf56-000000000003, lk-bf284f5c-2b18-45f1-bf56-000000000004, lk-bf284f5c-2b18-45f1-bf56-000000000006)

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

### eu-clp-regulation-1272-2008 p-405a94abb1020db31e984abe (cited by lk-81f55eb6-e44e-4e42-9cab-b0683eb9766b, lk-86ca88fa-c347-48c8-9d8e-9efafcf48ae4, lk-87dc80a0-2248-48ad-87cc-469673e90c21, lk-8e94a081-a3d8-4272-8a67-22b0f313962c, lk-938b197c-c68d-42b8-822b-144ee1d31549, lk-95bdd858-f8cf-4fc6-9cd4-dfc29534df40, lk-95f954f3-206f-4115-b0aa-0eaccac81446, lk-b9e71b19-a8c0-4715-81e5-2de36e0fdca8, lk-bf284f5c-2b18-45f1-bf56-000000000001, lk-bf284f5c-2b18-45f1-bf56-000000000002, lk-bf284f5c-2b18-45f1-bf56-000000000003, lk-bf284f5c-2b18-45f1-bf56-000000000004, lk-bf284f5c-2b18-45f1-bf56-000000000006)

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

### eu-clp-regulation-1272-2008 p-e8755adbb1493d1bcf56f9eb (context by lk-86ca88fa-c347-48c8-9d8e-9efafcf48ae4; excerpt; retrieve the complete passage with source.passages)

```text
649-512-00-1 | destillaten (aardolie), waterstofgekraakte met oplosmiddel geraffineerde lichte; basisolie — niet gespecifieerd; [een complexe verzameling koolwaterstoffen die wordt verkregen door de behandeling met oplosmiddel van een destillaat van waterstofgekraakte aardoliedestillaten. Bestaat voornamelijk uit koolwaterstoffen, overwegend C18 tot en met C27, met een kooktraject van ongeveer 370 oC tot 450 oC (698 oF tot 842 oF).] | 307-010-7 | 97488-73-8 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-513-00-7 | destillaten (aardolie), met oplosmiddel geraffineerde gehydrogeneerde zware; basisolie — niet gespecifieerd; [een complexe verzameling koolwaterstoffen die wordt verkregen door de behandeling van een gehydrogeneerd aardoliedestillaat met een oplosmiddel. Bestaat voornamelijk uit koolwaterstoffen, overwegend C19 tot en met C40, met een kooktraject van ongeveer 390 oC tot 550 oC (734 oF tot 1 022 oF).] | 307-011-2 | 97488-74-9 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-514-00-2 | smeeroliën (aardolie), C18-27-, waterstofgekraakte met oplosmiddel van was ontdane; basisolie — niet gespecifieerd; | 307-034-8 | 97488-95-4 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-515-00-8 | koolwaterstoffen, C17-30-, met waterstof behandeld met oplosmiddel gedeasfalteerd residu van de atmosferische destillatie, lichte destillatiefracties; basisolie — niet gespecifieerd; [een complexe verzameling koolwaterstoffen die wordt verkregen als de eerste fracties uit de vacuümdestillatie van de vloeistoffen die worden verkregen bij de behandeling van een met oplosmiddel gedeasfalteerd kleverig residu met waterstof in aanwezigheid van een katalysator. Bestaat voornamelijk uit koolwaterstoffen, overwegend C17 tot en met C30, met een kooktraject van ongeveer 300 oC tot 400 oC (572 oF tot 752 oF). Vormt een voltooide olie met een viscositeit van 4 cSt bij ongeveer 100 oC (212 oF).] | 307-661-7 | 97675-87-1 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-516-00-3 | koolwaterstoffen, C17-40-, met waterstof behandeld met oplosmiddel gedeasfalteerd destillatieresidu, lichte vacuümdestillatiefracties; basisolie — niet gespecifieerd; [een complexe verzameling koolwaterstoffen die wordt verkregen als de eerste fracties uit de vacuümdestillatie van de vloeistoffen die worden verkregen door de katalytische behandeling met waterstof van een met oplosmiddel gedeasfalteerd kleverig residu met een viscositeit van 8 cSt bij ongeveer 100 oC (212 oF). Bestaat voornamelijk uit koolwaterstoffen, overwegend C17 tot en met C40, met een kooktraject van ongeveer 300 oC tot 500 oC (592 oF tot 932 oF).] | 307-755-8 | 97722-06-0 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-517-00-9 | koolwaterstoffen, C13-27-, met oplosmiddel geëxtraheerde lichte naftenische; basisolie — niet gespecifieerd; [een complexe verzameling koolwaterstoffen die wordt verkregen door extractie van de aromaten uit een naftenisch licht destillaat met een viscositeit van 9,5 cSt bij 40 oC (104 oF). Bestaat voornamelijk uit koolwaterstoffen, overwegend C13 tot en met C27, met een kooktraject van ongeveer 240 oC tot 400 oC (464 oF tot 752 oF).] | 307-758-4 | 97722-09-3 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-518-00-4 | koolwaterstoffen, C14-29-, met oplosmiddel geëxtraheerde lichte naftenische; basisolie — niet gespecifieerd; [een complexe verzameling koolwaterstoffen die wordt verkregen door extractie van de aromaten uit een naftenisch licht destillaat met een viscositeit van 16 cSt bij 40 oC (104 oF). Bestaat voornamelijk uit koolwaterstoffen, overwegend C14 tot en met C29, met een kooktraject van ongeveer 250 oC tot 425 oC (482 oF tot 797 oF).] | 307-760-5 | 97722-10-6 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-519-00-X | koolwaterstoffen, C27-42-, gedearomatiseerd; basisolie — niet gespecifieerd; | 308-131-8 | 97862-81-2 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-520-00-5 | koolwaterstoffen, C17-30-, met waterstof behandelde destillaten, lichte destillatiefracties; basisolie — niet gespecifieerd; | 308-132-3 | 97862-82-3 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-521-00-0 | koolwaterstoffen, C27-45-, naftenische vacuümdestillatie-; basisolie — niet gespecifieerd; | 308-133-9 | 97862-83-4 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-522-00-6 | koolwaterstoffen, C27-45-, gedearomatiseerd; basisolie — niet gespecifieerd; | 308-287-7 | 97926-68-6 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-523-00-1 | koolwaterstoffen, C20-58-, met waterstof behandeld; basisolie — niet gespecifieerd; | 308-289-8 | 97926-70-0 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-524-00-7 | koolwaterstoffen, C27-42-, naftenisch; basisolie — niet gespecifieerd; | 308-290-3 | 97926-71-1 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-525-00-2 | residuoliën (aardolie), behandeld met koolstof en met oplosmiddel van was ontdaan; basisolie — niet gespecifieerd; [een complexe verzameling koolwaterstoffen die wordt verkregen door de behandeling van met oplosmiddel van was ontdane residuoliën uit aardolie met geactiveerde kool teneinde sporen van polaire bestanddelen en onzuiverheden te verwijderen.] | 309-710-8 | 100684-37-5 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-526-00-8 | residuoliën (aardolie), behandeld met klei en met oplosmiddel van was ontdaan; basisolie — niet gespecifieerd; [een complexe verzameling koolwaterstoffen die wordt verkregen door de behandeling van met oplosmiddel van was ontdane residuoliën uit aardolie met bleekaarde teneinde sporen van polaire bestanddelen en onzuiverheden te verwijderen.] | 309-711-3 | 100684-38-6 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-527-00-3 | smeeroliën (aardolie), C>25, met oplosmiddel geëxtraheerd, gedeasfalteerd, van was ontdaan, gehydrogeneerd; basisolie — niet gespecifieerd; [een complexe verzameling koolwaterstoffen die wordt verkregen door oplosmiddelextractie en hydrogenering van vacuümdestillatieresiduen. Bestaat voornamelijk uit koolwaterstoffen, overwegend groter dan C25
[... 2111 more characters]
```

### eu-clp-regulation-1272-2008 p-055cdb1a735521cd9f4ec5c9 (cited by lk-86ca88fa-c347-48c8-9d8e-9efafcf48ae4; excerpt; retrieve the complete passage with source.passages)

```text
[... 8746 characters before]
del-, behandeld met koolstof; aromatisch extract van destillaat (bewerkt); [een complexe verzameling koolwaterstoffen die wordt verkregen door oplosmiddelextractie van lichte vacuümgasolie uit aardolie, behandeld met geactiveerde kool teneinde sporen van polaire bestanddelen en onzuiverheden te verwijderen. Bestaat voornamelijk uit aromatische koolwaterstoffen, overwegend C13 tot en met C30.] | 309-674-3 | 100684-04-6 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-548-00-8 | extracten (aardolie), lichte vacuümgasolie oplosmiddel-, behandeld met klei; aromatisch extract van destillaat (bewerkt); [een complexe verzameling koolwaterstoffen die wordt verkregen door oplosmiddelextractie van lichte vacuümgasoliën uit aardolie, behandeld met bleekaarde teneinde sporen van polaire bestanddelen en onzuiverheden te verwijderen. Bestaat voornamelijk uit aromatische koolwaterstoffen, overwegend C13 tot en met C30.] | 309-675-9 | 100684-05-7 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-549-00-3 | bezinkselolie (aardolie); bezinkselolie; [een complexe verzameling koolwaterstoffen die wordt verkregen als de oliefractie uit een oplosmiddel-olieverwijderings- of een wasuitzwetingsproces. Bestaat voornamelijk uit vertakte koolwaterstoffen, overwegend C20 tot en met C50.] | 265-171-8 | 64742-67-2 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-550-00-9 | bezinkselolie (aardolie), met waterstof behandeld; bezinkselolie | 295-394-6 | 92045-12-0 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
650-002-00-6 | terpentijn, olie | 232-350-7 | 8006-64-2 | Flam. Liq. 3 Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * Asp. Tox. 1 Eye Irrit. 2 Skin Irrit. 2 Skin Sens. 1 Aquatic Chronic 2 | H226 H332 H312 H302 H304 H319 H315 H317 H411 | GHS02 GHS08 GHS07 GHS09 Dgr | H226 H332 H312 H302 H304 H319 H315 H317 H411
```

### eu-clp-regulation-1272-2008 p-0043acb9c7df6ba2f5bf894b (context by lk-86ca88fa-c347-48c8-9d8e-9efafcf48ae4)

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

### eu-clp-regulation-1272-2008 p-a18ed797936fc5af00a04180 (cited by lk-86ca88fa-c347-48c8-9d8e-9efafcf48ae4, lk-87dc80a0-2248-48ad-87cc-469673e90c21, lk-95f954f3-206f-4115-b0aa-0eaccac81446, lk-bf284f5c-2b18-45f1-bf56-000000000001, lk-bf284f5c-2b18-45f1-bf56-000000000006)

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

### eu-clp-regulation-1272-2008 p-4600ade59813e454d9e494d6 (context by lk-87dc80a0-2248-48ad-87cc-469673e90c21)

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

### eu-clp-regulation-1272-2008 p-28fe0b25061c460bb1f0c89f (cited by lk-87dc80a0-2248-48ad-87cc-469673e90c21)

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

### eu-clp-regulation-1272-2008 p-07af55f9c637ee2429014c91 (context by lk-87dc80a0-2248-48ad-87cc-469673e90c21)

```text
▼M15
048-012-00-5 | cadmiumcarbonaat | 208-168-9 | 513-78-0 | Carc. 1B Muta. 1B Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * STOT RE 1 Aquatic Acute 1 Aquatic Chronic 1 | H350 H340 H332 H312 H302 H372 (nier, bot) H400 H410 | GHS08 GHS07 GHS09 Dgr | H350 H340 H332 H312 H302 H372 (nier, bot) H410 | | | A1
048-013-00-0 | cadmiumhydroxide; cadmiumdihydroxide | 244-168-5 | 21041-95-2 | Carc. 1B Muta. 1B Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * STOT RE 1 Aquatic Acute 1 Aquatic Chronic 1 | H350 H340 H332 H312 H302 H372 (nier, bot) H400 H410 | GHS08 GHS07 GHS09 Dgr | H350 H340 H332 H312 H302 H372 (nier, bot) H410 | | | A1
048-014-00-6 | cadmiumnitraat; cadmiumdinitraat | 233-710-6 | 10325-94-7 | Carc. 1B Muta. 1B Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * STOT RE 1 Aquatic Acute 1 Aquatic Chronic 1 | H350 H340 H332 H312 H302 H372 (nier, bot) H400 H410 | GHS08 GHS07 GHS09 Dgr | H350 H340 H332 H312 H302 H372 (nier, bot) H410 | | Carc. 1B; H350: C ≥ 0,01 % | A1
▼M16
050-001-00-5 | tintetrachloride; tin(IV)chloride | 231-588-9 | 7646-78-8 | Skin Corr. 1B Aquatic Chronic 3 | H314 H412 | GHS05 Dgr | H314 H412 | | STOT SE 3; H335:C≥5 %
050-002-00-0 | cyhexatin (ISO); hydroxytricyclohexylstannaan; tri(cyclohexyl)tinhydroxide | 236-049-1 | 13121-70-5 | Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H332 H312 H302 H400 H410 | GHS07 GHS09 Wng | H332 H312 H302 H410 | | M=1000
050-003-00-6 | fentin-acetaat (ISO); trifenyltinacetaat | 212-984-0 | 900-95-8 | Carc. 2 Repr. 2 Acute Tox. 2 * Acute Tox. 3 * Acute Tox. 3 * STOT RE 1 STOT SE 3 Skin Irrit. 2 Eye Dam. 1 Aquatic Acute 1 Aquatic Chronic 1 | H351 H361d*** H330 H311 H301 H372** H335 H315 H318 H400 H410 | GHS06 GHS05 GHS08 GHS09 Dgr | H351 H361d*** H330 H311 H301 H372** H335 H315 H318 H410 | | M=10
050-004-00-1 | fentin-hydroxide (ISO); trifenyltinhydroxide | 200-990-6 | 76-87-9 | Carc. 2 Repr. 2 Acute Tox. 2 * Acute Tox. 3 * Acute Tox. 3 * STOT RE 1 STOT SE 3 Skin Irrit. 2 Eye Dam. 1 Aquatic Acute 1 Aquatic Chronic 1 | H351 H361d*** H330 H311 H301 H372** H335 H315 H318 H400 H410 | GHS06 GHS05 GHS08 GHS09 Dgr | H351 H361d*** H330 H311 H301 H372** H335 H315 H318 H410 | | M=10
050-005-00-7 | trimethyltinverbindingen, tenzij elders in deze bijlage vermeld | — | — | Acute Tox. 2 * Acute Tox. 1 Acute Tox. 2 * Aquatic Acute 1 Aquatic Chronic 1 | H330 H310 H300 H400 H410 | GHS06 GHS09 Dgr | H330 H310 H300 H410 | | * | A1
050-006-00-2 | triëthyltinverbindingen, tenzij elders in deze bijlage vermeld | — | — | Acute Tox. 2 * Acute Tox. 1 Acute Tox. 2 * Aquatic Acute 1 Aquatic Chronic 1 | H330 H310 H300 H400 H410 | GHS06 GHS09 Dgr | H330 H310 H300 H410 | | * | A1
050-007-00-8 | tripropyltinverbindingen, tenzij elders in deze bijlage vermeld | — | — | Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * Aquatic Acute 1 Aquatic Chronic 1 | H331 H311 H301 H400 H410 | GHS06 GHS09 Dgr | H331 H311 H301 H410 | | * | A1
▼M11
050-008-00-3 | tributyltinverbindingen, met uitzondering van de elders in deze bijlage met name genoemde | — | — | Repr. 1B Acute tox. 3 Acute tox. 4* STOT RE 1 Huidirrit. 2 Oogirrit. 2 Aquatisch acuut 1 Aquatisch chronisch 1 | H360FD H301 H312 H372** H315 H319 H400 H410 | GHS08 GHS06 GHS09 Dgr | H360FD H301 H312 H372** H315 H319 H410 | | * STOT RE 1; H372: C ≥ 1 % STOT RE 2; H373: 0,25 % ≤ C < 1 % Huidirrit. 2; H315: C ≥ 1 % Oogirrit. 2; H319: C ≥ 1 % M = 10 | A 1
▼M16
050-009-00-9 | fluortripentylstannaan; [1] hexapentyldistannoxaan [2] | 243-546-7 [1] 247-143-7 [2] | 20153-49-5 [1] 25637-27-8 [2] | Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H332 H312 H302 H400 H410 | GHS07 GHS09 Wng | H332 H312 H302 H410 | | * | 1
050-010-00-4 | fluortrihexylstannaan | 243-547-2 | 20153-50-8 | Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H332 H312 H302 H400 H410 | GHS07 GHS09 Wng | H332 H312 H302 H410 | | * | 1
050-011-00-X | trifenyltinverbindingen, tenzij elders in deze bijlage vermeld | — | — | Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * Aquatic Acute 1 Aquatic Chronic 1 | H331 H311 H301 H400 H410 | GHS06 GHS09 Dgr | H331 H311 H301 H410 | | * M=100 | A1
050-012-00-5 | tetracyclohexylstannaan; [1] chloortricyclohexylstannaan; [2] butyltricyclohexylstannaan [3] | 215-910-5 [1] 221-437-5 [2] 230-358-5 [3] | 1449-55-4 [1] 3091-32-5 [2] 7067-44-9 [3] | Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H332 H312 H302 H400 H410 | GHS07 GHS09 Wng | H332 H312 H302 H410 | | * | A1
050-013-00-0 | trioctyltinverbindingen, tenzij elders in deze bijlage vermeld | — | — | Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 Aquatic Chronic 4 | H319 H335 H315 H413 | GHS07 Wng | H319 H335 H315 H413 | | Skin Irrit. 2; H315: C ≥ 1 % Eye Irrit.2; H319: C ≥ 1 % STOT SE 3; H335: C ≥ 1 % | A1
```

### eu-clp-regulation-1272-2008 p-769d9662a5b2c3624a051268 (context by lk-87dc80a0-2248-48ad-87cc-469673e90c21)

```text
►C16 | Rectificatie, PB L 90529, 25.6.2025, blz. 1 (2024/2865)
►C17 | Rectificatie, PB L 90734, 22.9.2025, blz. 1 (2024/1972024/197)
▼B
▼C8
VERORDENING (EG) Nr. 1272/2008 VAN HET EUROPEES PARLEMENT EN DE RAAD
van 16 december 2008
betreffende de indeling, etikettering en verpakking van stoffen en mengsels, tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van Verordening (EG) nr. 1907/2006
▼B
(Voor de EER relevante tekst)
TITEL I
ALGEMENE ASPECTEN
```

### eu-clp-regulation-1272-2008 p-b61c16bc80b24b5b2bcc4854 (context by lk-8e94a081-a3d8-4272-8a67-22b0f313962c)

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

### eu-clp-regulation-1272-2008 p-32063df0c5d5f81a557f9b08 (cited by lk-8e94a081-a3d8-4272-8a67-22b0f313962c)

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

### eu-clp-regulation-1272-2008 p-7f20964fac466c180cf8beac (context by lk-8e94a081-a3d8-4272-8a67-22b0f313962c, lk-bf284f5c-2b18-45f1-bf56-000000000001)

```text
P360 | Verontreinigde kleding en huid onmiddellijk met veel water afspoelen en pas daarna kleding uittrekken. | Oxiderende vloeistoffen (afdeling 2.13) | 1
Oxiderende vaste stoffen (afdeling 2.14) | 1
▼M4
P361 | Verontreinigde kleding onmiddellijk uittrekken. | Ontvlambare vloeistoffen (sectie 2.6) | 1, 2, 3
Acute dermale toxiciteit (sectie 3.1) | 1, 2, 3
Huidcorrosie (sectie 3.2) | 1A, 1B, 1C
P362 | Verontreinigde kleding uittrekken. | Acute dermale toxiciteit (sectie 3.1) | 4
Huidirritatie (sectie 3.2) | 2
Huidsensibilisatie (sectie 3.4) | 1, 1A, 1B
P363 | Verontreinigde kleding wassen alvorens deze opnieuw te gebruiken. | Huidcorrosie (sectie 3.2) | 1A, 1B, 1C
▼M4
P364 | En wassen alvorens deze opnieuw te gebruiken. | Acute dermale toxiciteit (sectie 3.1) | 1, 2, 3, 4
Huidirritatie (sectie 3.2) | 2
Huidsensibilisatie (sectie 3.4) | 1, 1A, 1B
▼M19
P370 | In geval van brand: | Ontplofbare stoffen (afdeling 2.1) | Instabiele ontplofbare stoffen en subklassen 1.1, 1.2, 1.3, 1.4, 1.5
Oxiderende gassen (afdeling 2.4) | 1
Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3
Ontvlambare vaste stoffen (afdeling 2.7) | 1, 2
Zelfontledende stoffen en mengsels (afdeling 2.8) | Typen A, B, C, D, E, F
```

### eu-clp-regulation-1272-2008 p-258151f0bea1dd32bd5e8320 (cited by lk-938b197c-c68d-42b8-822b-144ee1d31549, lk-95bdd858-f8cf-4fc6-9cd4-dfc29534df40, lk-b9e71b19-a8c0-4715-81e5-2de36e0fdca8, lk-bf284f5c-2b18-45f1-bf56-000000000001, lk-bf284f5c-2b18-45f1-bf56-000000000003)

```text
Huidirritatie (sectie 3.2) | 2
Huidsensibilisatie (sectie 3.4) | 1, 1A, 1B
▼B
P370 + P376 | In geval van brand: het lek dichten als dat veilig gedaan kan worden. | Oxiderende gassen (afdeling 2.4) | 1
▼M12
P370 + P378 | In geval van brand: blussen met … | Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3 | — indien water het risico vergroot. … De fabrikant/leverancier moet geschikte middelen specificeren.
Ontvlambare vaste stoffen (afdeling 2.7) | 1, 2
Zelfontledende stoffen en mengsels (afdeling 2.8) | Typen C, D, E, F
Pyrofore vloeistoffen (afdeling 2.9) | 1
Pyrofore vaste stoffen (afdeling 2.10) | 1
Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2, 3
Oxiderende vloeistoffen (afdeling 2.13) | 1, 2, 3
Oxiderende vaste stoffen (afdeling 2.14) | 1, 2, 3
Organische peroxiden (afdeling 2.15) | Typen C, D, E, F
▼M12
P301 + P330 + P331 | NA INSLIKKEN: de mond spoelen. GEEN braken opwekken. | Huidcorrosie (afdeling 3.2) | 1, 1A, 1B, 1C
P302 + P335 + P334 | BIJ CONTACT MET DE HUID: losse deeltjes van de huid afvegen. In koud water onderdompelen [of nat verband aanbrengen]. | Pyrofore vaste stoffen (afdeling 2.10) | 1 | — de tekst tussen vierkante haakjes moet gebruikt worden voor pyrofore vaste stoffen
Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2 | — alleen „In koud water onderdompelen” gebruiken. De tekst tussen vierkante haakjes moet niet worden gebruikt.
P303 + P361 + P353 | BIJ CONTACT MET DE HUID (of het haar): verontreinigde kleding onmiddellijk uittrekken. Huid met water afspoelen [of afdouchen]. | Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3 | — de tekst tussen vierkante haakjes moet worden opgenomen wanneer de fabrikant/leverancier dit van toepassing acht voor de specifieke chemische stof.
Huidcorrosie (afdeling 3.2) | 1, 1A, 1B, 1C
```

### eu-clp-regulation-1272-2008 p-b2b3ae4700b06d86d9453d8a (cited by lk-938b197c-c68d-42b8-822b-144ee1d31549, lk-95bdd858-f8cf-4fc6-9cd4-dfc29534df40, lk-bf284f5c-2b18-45f1-bf56-000000000001, lk-bf284f5c-2b18-45f1-bf56-000000000003)

```text
P305 + P351 + P338 | BIJ CONTACT MET DE OGEN: voorzichtig afspoelen met water gedurende een aantal minuten; contactlenzen verwijderen, indien mogelijk; blijven spoelen. | Huidcorrosie (afdeling 3.2) | 1, 1A, 1B, 1C
Ernstig oogletsel/oogirritatie (afdeling 3.3) | 1
Oogirritatie (afdeling 3.3) | 2
▼M12 —————
▼M19
P370 + P380 + P375 | In geval van brand: evacueren. Op afstand blussen in verband met ontploffingsgevaar. | Ontplofbare stoffen (afdeling 2.1) | Subklasse 1.4 | — voor ontplofbare stoffen van subklasse 1.4 (compatibiliteitsgroep S) in transportverpakking
Ongevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 1, 2, 3
P371 + P380 + P375 | In geval van grote brand en grote hoeveelheden: evacueren. Op afstand blussen in verband met ontploffingsgevaar. | Oxiderende vloeistoffen (afdeling 2.13) | 1
Oxiderende vaste stoffen (afdeling 2.14) | 1
Ongevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 4
▼M12
P370 + P372 + P380 + P373 | In geval van brand: ontploffingsgevaar. Evacueren. NIET blussen wanneer het vuur de ontplofbare stoffen bereikt | Ontplofbare stoffen (afdeling 2.1) | Instabiele ontplofbare stoffen en subklassen 1.1, 1.2, 1.3 en 1.5
Subklasse 1.4 | — met uitzondering van ontplofbare stoffen van subklasse 1.4 (compatibiliteitsgroep S) in transportverpakking.
Zelfontledende stoffen en mengsels (afdeling 2.8) | Type A
Organische peroxiden (afdeling 2.15) | Type A
P370 + P380 + P375 + [P378] | In geval van brand: evacueren. Op afstand blussen in verband met ontploffingsgevaar. [Blussen met …]. | Zelfontledende stoffen en mengsels (afdeling 2.8) | Type B | — de tekst tussen vierkante haakjes moet gebruikt worden indien water het risico vergroot. …De fabrikant/leverancier moet geschikte middelen specificeren.
Organische peroxiden (afdeling 2.15) | Type B
▼B
Tabel 6.4
Voorzorgsmaatregelen i.v.m. opslag
```

### eu-clp-regulation-1272-2008 p-dc5fee5e8938c8fafc83f917 (context by lk-938b197c-c68d-42b8-822b-144ee1d31549, lk-95bdd858-f8cf-4fc6-9cd4-dfc29534df40, lk-bf284f5c-2b18-45f1-bf56-000000000001)

```text
Code | Voorzorgsmaatregelen i.v.m. opslag | Gevarenklasse | Gevarencategorie | Voorwaarden voor gebruik
(1) | (2) | (3) | (4) | (5)
▼M19
P401 | Overeenkomstig … bewaren. | Ontplofbare stoffen (afdeling 2.1) | Instabiele ontplofbare stoffen en subklassen 1.1, 1.2, 1.3, 1.4, 1.5 | … De fabrikant/leverancier moet de toepasselijke plaatselijke/regionale/nationale/internationale voorschriften specificeren.
Ongevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 1, 2, 3, 4
▼B
P402 | Op een droge plaats bewaren. | Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2, 3
▼M19
P403 | Op een goed geventileerde plaats bewaren. | Ontvlambare gassen (afdeling 2.2) | 1A, 1B, 2
Oxiderende gassen (afdeling 2.4) | 1
Gassen onder druk (afdeling 2.5) | Samengeperst gas
Vloeibaar gemaakt gas
Sterk gekoeld vloeibaar gas
Opgelost gas
Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3 | — voor ontvlambare vloeistoffen uit categorie 1 en andere ontvlambare vloeistoffen waarbij door de vluchtigheid van de vloeistof een explosieve omgeving kan ontstaan.
Zelfontledende stoffen en mengsels (afdeling 2.8) | Typen A, B, C, D, E, F | — met uitzondering van temperatuurgereguleerde zelfontledende stoffen en mengsels of organische peroxiden aangezien condensatie en daaropvolgend bevriezing kan optreden.
Organische peroxiden (afdeling 2.15)
Acute toxiciteit bij inademing (afdeling 3.1) | 1, 2, 3 | — indien de stof of het mengsel vluchtig is en er daardoor een gevaarlijke omgeving kan ontstaan.
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; irritatie van de luchtwegen (afdeling 3.8) | 3
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; narcotische werking (afdeling 3.8) | 3
```

### eu-clp-regulation-1272-2008 p-d0f41771cba642cd320a7318 (context by lk-938b197c-c68d-42b8-822b-144ee1d31549, lk-95bdd858-f8cf-4fc6-9cd4-dfc29534df40, lk-bf284f5c-2b18-45f1-bf56-000000000001, lk-bf284f5c-2b18-45f1-bf56-000000000002, lk-bf284f5c-2b18-45f1-bf56-000000000003, lk-bf284f5c-2b18-45f1-bf56-000000000006)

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

### eu-clp-regulation-1272-2008 p-42af2978fd14645258f6be37 (cited by lk-938b197c-c68d-42b8-822b-144ee1d31549, lk-95bdd858-f8cf-4fc6-9cd4-dfc29534df40, lk-bf284f5c-2b18-45f1-bf56-000000000001, lk-bf284f5c-2b18-45f1-bf56-000000000002, lk-bf284f5c-2b18-45f1-bf56-000000000003, lk-bf284f5c-2b18-45f1-bf56-000000000006)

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

### eu-clp-regulation-1272-2008 p-8e8b133d626665d0406ae3b0 (context by lk-938b197c-c68d-42b8-822b-144ee1d31549, lk-95bdd858-f8cf-4fc6-9cd4-dfc29534df40, lk-bf284f5c-2b18-45f1-bf56-000000000001, lk-bf284f5c-2b18-45f1-bf56-000000000002, lk-bf284f5c-2b18-45f1-bf56-000000000003, lk-bf284f5c-2b18-45f1-bf56-000000000006)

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

### eu-clp-regulation-1272-2008 p-61cd2a31e9b52b3136954791 (context by lk-938b197c-c68d-42b8-822b-144ee1d31549, lk-95bdd858-f8cf-4fc6-9cd4-dfc29534df40, lk-bf284f5c-2b18-45f1-bf56-000000000001, lk-bf284f5c-2b18-45f1-bf56-000000000002, lk-bf284f5c-2b18-45f1-bf56-000000000003, lk-bf284f5c-2b18-45f1-bf56-000000000006)

```text
Artikel 3
Gevaarlijke stoffen en mengsels en specificatie van de gevarenklassen
Een stof of mengsel waarvoor de criteria voor fysische gevaren, gezondheidsgevaren of milieugevaren van de delen 2 tot en met 5 van bijlage I vervuld zijn, is gevaarlijk en wordt ingedeeld in de toepasselijke gevarenklassen van die bijlage.
Indien in bijlage I de gevarenklassen onderverdeeld zijn op grond van de blootstellingsroute of de aard van de effecten, wordt de stof of het mengsel volgens die onderverdeling ingedeeld.
```

### eu-clp-regulation-1272-2008 p-d96e06a8aeaa6bdf07a449d1 (cited by lk-938b197c-c68d-42b8-822b-144ee1d31549, lk-95bdd858-f8cf-4fc6-9cd4-dfc29534df40, lk-bf284f5c-2b18-45f1-bf56-000000000001, lk-bf284f5c-2b18-45f1-bf56-000000000002, lk-bf284f5c-2b18-45f1-bf56-000000000003, lk-bf284f5c-2b18-45f1-bf56-000000000006)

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

### eu-clp-regulation-1272-2008 p-6cae4502e68066d33c1d5a58 (context by lk-938b197c-c68d-42b8-822b-144ee1d31549, lk-95bdd858-f8cf-4fc6-9cd4-dfc29534df40, lk-bf284f5c-2b18-45f1-bf56-000000000001, lk-bf284f5c-2b18-45f1-bf56-000000000002, lk-bf284f5c-2b18-45f1-bf56-000000000003, lk-bf284f5c-2b18-45f1-bf56-000000000006)

```text
▼B
TITEL II
GEVARENINDELING
HOOFDSTUK 1
Inventarisatie en bestudering van informatie
```

### eu-clp-regulation-1272-2008 p-2badf32b04757d45c65b3390 (context by lk-938b197c-c68d-42b8-822b-144ee1d31549)

```text
3.3.3.3.2. | Wanneer gegevens over de bestanddelen van een mengsel beschikbaar zijn, maar niet over het mengsel als geheel, wordt de indeling van het mengsel als ernstig oogletsel veroorzakend of als irriterend voor de ogen in het algemeen gebaseerd op de somtheorie, dat wil zeggen dat elk bestanddeel dat bijtend is voor de huid, ernstig oogletsel veroorzaakt of irriterend is voor de ogen naar rato van zijn potentie en concentratie bijdraagt tot de algehele eigenschappen van het mengsel wat ernstig oogletsel/oogirritatie betreft. Een wegingsfactor van 10 wordt toegepast voor bestanddelen die bijtend zijn voor de huid of ernstig oogletsel veroorzaken en die in een concentratie onder de algemene concentratiegrens voor indeling in categorie 1 aanwezig zijn, maar wel in een concentratie die bijdraagt tot de indeling van het mengsel als irriterend voor de ogen. Het mengsel wordt als ernstig oogletsel veroorzakend of als irriterend voor de ogen ingedeeld als de som van de concentraties van dergelijke bestanddelen een concentratiegrens overschrijdt.
3.3.3.3.3. | In tabel 3.3.3 zijn de algemene concentratiegrenzen vermeld voor de indeling van mengsels als ernstig oogletsel veroorzakend of als irriterend voor de ogen.
3.3.3.3.4.1. | Aan de indeling van bepaalde soorten mengsels, die stoffen als zuren en basen, anorganische zouten, aldehyden, fenolen en oppervlakteactieve stoffen bevatten, moet bijzondere zorg worden besteed. De aanpak die beschreven is in de punten 3.3.3.3.1 en 3.3.3.3.2, is mogelijk niet bruikbaar omdat dergelijke stoffen veelal ernstig oogletsel veroorzaken of irriterend zijn voor de ogen bij concentraties van minder dan 1 %.
3.3.3.3.4.2. | Voor mengsels die sterke zuren of basen bevatten, wordt de pH-waarde als indelingscriterium gebruikt (zie punt 3.3.3.1.2) omdat deze een betere indicator voor ernstig oogletsel is (op basis van de zuur-/alkalireserve) dan de algemene concentratiegrenzen in tabel 3.3.3.
3.3.3.3.4.3. | Een mengsel dat bestanddelen bevat die bijtend zijn voor de huid of ernstig oogletsel veroorzaken/irriterend voor de ogen zijn en dat niet volgens de somaanpak (tabel 3.3.3) kan worden ingedeeld omdat deze aanpak wegens chemische eigenschappen onwerkbaar is, wordt ingedeeld als ernstig oogletsel veroorzakend (categorie 1) als het voor ten minste 1 % bestaat uit een bestanddeel dat is ingedeeld als bijtend voor de huid of oogletsel veroorzakend en als irriterend voor de ogen (categorie 2) als het voor ten minste 3 % bestaat uit een bestanddeel dat irriterend is voor de ogen. De indeling van mengsels met bestanddelen waarvoor de aanpak van tabel 3.3.3 ongeschikt is, is samengevat in tabel 3.3.4.
3.3.3.3.5. | Het kan voorkomen dat betrouwbare gegevens uitwijzen dat de effecten van ernstig oogletsel/oogirritatie van een bestanddeel zich niet voordoen wanneer het bestanddeel aanwezig is in een hoeveelheid gelijk aan of boven de algemene concentratiegrenzen in de tabellen 3.3.3 en 3.3.4 in punt 3.3.3.3.6. In deze gevallen wordt het mengsel overeenkomstig die gegevens ingedeeld (zie ook de artikelen 10 en 11). In andere gevallen, wanneer verwacht wordt dat het gevaar voor huidcorrosie/-irritatie of de effecten van ernstig oogletsel/oogirritatie van een bestanddeel zich niet voordoen wanneer het bestanddeel aanwezig is in een hoeveelheid gelijk aan of boven de algemene concentratiegrenzen in de tabellen 3.3.3 en 3.3.4, moet worden overwogen het mengsel te testen. In deze gevallen wordt een gefaseerde aanpak op basis van bewijskracht gevolgd.
3.3.3.3.6. | Als er gegevens zijn waaruit blijkt dat een of meer bestanddelen bijtend voor de huid zijn of ernstig oogletsel veroorzaken/irriterend zijn voor de ogen bij een concentratie van minder dan 1 % (bijtend voor de huid of ernstig oogletsel veroorzakend) of minder dan 3 % (irriterend voor de ogen), wordt het mengsel dienovereenkomstig ingedeeld.
Tabel 3.3.3
Algemene concentratiegrenzen voor voor huidcorrosie (categorie 1, 1A, 1B of 1C) en/of ernstig oogletsel (categorie 1) of oogirritatie (categorie 2) ingedeelde bestanddelen die bepalen of het mengsel wordt ingedeeld voor ernstig oogletsel/oogirritatie, wanneer de somaanpak van toepassing is
Som van bestanddelen ingedeeld in: | Concentratie waarbij het mengsel wordt ingedeeld voor:
Ernstig oogletsel | Oogirritatie
Categorie 1 | Categorie 2
Subcategorie 1A, 1B, 1C of categorie 1 (huidcorrosie) + ernstig oogletsel (categorie 1) () | ≥ 3 % | ≥ 1 % maar < 3 %
Oogirritatie (categorie 2) | | ≥ 10 %
10 × (Subcategorie 1A, 1B, 1C of categorie 1 (huidcorrosie) + ernstig oogletsel (categorie 1)) + oogirritatie (categorie 2) | | ≥ 10 %
(1) Als een bestanddeel wordt ingedeeld in zowel subcategorie 1A, 1B, 1C of categorie 1 (huidcorrosie) als ernstig oogletsel (categorie 1), wordt de concentratie ervan slechts eenmaal opgenomen in de berekening.
Tabel 3.3.4
Algemene concentratiegrenzen voor bestanddelen die bepalen of het mengsel wordt ingedeeld voor ernstig oogletsel (categorie 1) of oogirritatie (categorie 2), wanneer de somaanpak niet van toepassing is
Bestanddeel | Concentratie | Mengsel wordt ingedeeld voor:
Zuur met pH ≤ 2 | ≥ 1 % | Ernstig oogletsel (categorie 1)
```

### eu-clp-regulation-1272-2008 p-7a0d20632333fecef5936a43 (cited by lk-938b197c-c68d-42b8-822b-144ee1d31549)

```text
Base met pH ≥ 11,5 | ≥ 1 % | Ernstig oogletsel (categorie 1)
Andere bestanddelen die zijn ingedeeld voor huidcorrosie (subcategorie 1A, 1B of 1C of categorie 1) of ernstig oogletsel (categorie 1) | ≥ 1 % | Ernstig oogletsel (categorie 1)
Andere bestanddelen die zijn ingedeeld voor oogirritatie (categorie 2) | ≥ 3 % | Oogirritatie (categorie 2)
3.3.4. Voorlichting over de gevaren
3.3.4.1. | Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 3.3.5 vermelde etiketteringselementen gebruikt. Tabel 3.3.5 Etiketteringselementen voor ernstig oogletsel/oogirritatie () Indeling | Categorie 1 | Categorie 2 GHS-pictogrammen | [image: image] | [image: image] Signaalwoord | Gevaar | Waarschuwing Gevarenaanduiding | H318: Veroorzaakt ernstig oogletsel | H319: Veroorzaakt ernstige oogirritatie Veiligheidsaanbevelingen i.v.m. preventie | P280 | P264 P280 Veiligheidsaanbevelingen i.v.m. reactie | P305 + P351 + P338 P310 | P305 + P351 + P338 P337 + P313 Veiligheidsaanbevelingen i.v.m. opslag Veiligheidsaanbevelingen i.v.m. verwijdering (1) Wanneer een chemische stof is ingedeeld in subcategorie 1A, 1B, 1C of categorie 1 (huidcorrosie), kan de etikettering voor ernstig oogletsel/oogirritatie worden weggelaten, aangezien deze informatie al is opgenomen in gevarenaanduiding voor categorie 1 (huidcorrosie) (H314).
▼B
3.4. Sensibilisatie van de luchtwegen of van de huid
3.4.1. Definities en algemene overwegingen
▼M19
3.4.1.1. Onder „sensibilisatie van de luchtwegen” wordt verstaan overgevoeligheid van de luchtwegen na inademing van een stof of mengsel.
3.4.1.2. Onder „sensibilisatie van de huid” wordt verstaan een allergische reactie die optreedt nadat de huid in contact komt met een stof of mengsel.
▼B
3.4.1.3. Voor de toepassing van punt 3.4 omvat de sensibilisatie twee fasen: de eerste fase betreft de inductie van een gespecialiseerd immunologisch geheugen bij een individu door blootstelling aan een allergeen. De tweede fase betreft de elicitatie, dat wil zeggen het opwekken van een celgemedieerde of antilichaamgemedieerde allergische reactie door blootstelling van een gesensibiliseerd individu aan een allergeen.
3.4.1.4. Het inductiepatroon waarop de elicitatiefase volgt, is voor sensibilisatie van de luchtwegen hetzelfde als voor huidsensibilisatie. Voor huidsensibilisatie is een inductiefase vereist waarin het immuunsysteem leert te reageren; vervolgens kunnen zich klinische symptomen voordoen wanneer de blootstelling voldoende is om een zichtbare huidreactie te bewerkstelligen (elicitatiefase). Voorspellende tests volgen dan ook gewoonlijk dit patroon, waarbij er eerst een inductiefase is, en vervolgens de respons op de inductie wordt gemeten in een genormaliseerde elicitatiefase, gewoonlijk met gebruikmaking van een patchtest. Een uitzondering hierop vormt de lokale lymfkliertest, waarbij de inductierespons rechtstreeks wordt gemeten. Bij mensen wordt de huidsensibilisatie gewoonlijk met een diagnostische patchtest gemeten.
3.4.1.5. Voor zowel huid- als luchtwegsensibilisatie zijn doorgaans lagere niveaus vereist voor de elicitatie dan voor de inductie. ►M2 Bijlage II, punt 2.8 ◄ bevat bepalingen betreffende het waarschuwen van gesensibiliseerde individuen voor de aanwezigheid van een bepaald allergeen in een mengsel.
3.4.1.6. De gevarenklasse sensibilisatie van de luchtwegen of van de huid is onderverdeeld in:
— sensibilisatie van de luchtwegen; ►M2 en ◄
— sensibilisatie van de huid.
▼M2
3.4.2. Indelingscriteria voor stoffen
```

### eu-clp-regulation-1272-2008 p-eaaa084eba524abb879fbe98 (context by lk-938b197c-c68d-42b8-822b-144ee1d31549)

```text
3.4.2.1. Inhalatieallergenen
3.4.2.1.1. Gevarencategorieën
3.4.2.1.1.1. | Inhalatieallergenen worden in categorie 1 ingedeeld als er onvoldoende gegevens voor een nadere indeling in een van de subcategorieën zijn.
3.4.2.1.1.2. | Als er wel voldoende gegevens zijn, worden inhalatieallergenen aan de hand van een verfijnde beoordeling overeenkomstig 3.4.2.1.1.3 ingedeeld in subcategorie 1A (sterke allergenen) of 1B (overige inhalatieallergenen).
3.4.2.1.1.3. | De indeling van inhalatieallergenen wordt normaal gesproken gebaseerd op effecten bij mens of dier, met inachtneming van de bewijskracht. Stoffen kunnen subcategorie 1A of 1B worden ingedeeld aan de hand van de bewijskracht overeenkomstig de criteria in tabel 3.4.1 en op grond van betrouwbare, kwalitatief goede gegevens over gevallen bij mensen of epidemiologische studies en/of waarnemingen uit geschikte dierproeven.
3.4.2.1.1.4. | Stoffen worden op grond van de in tabel 3.4.1 aangegeven criteria als inhalatieallergenen ingedeeld: Tabel 3.4.1 Gevarencategorie en subcategorieën voor inhalatieallergenen Categorie | Criteria Categorie 1 | Stoffen worden op grond van de volgende criteria als inhalatieallergenen (categorie 1) ingedeeld indien er onvoldoende gegevens voor een indeling in een van de subcategorieën zijn: a) gegevens bij de mens dat de stof specifieke overgevoeligheid van de luchtwegen kan veroorzaken en/of b) positieve resultaten van een geschikte dierproef. Subcategorie 1A | Stoffen waarvoor sensibilisatie bij mensen in hoge frequentie optreedt of waarvoor de kans op sensibilisatie op grond van dierproeven of andere tests groot wordt geacht (*1). De ernst van de reactie kan ook in aanmerking worden genomen. Subcategorie 1B | Stoffen waarvoor sensibilisatie bij mensen met lage tot matige frequentie optreedt of waarvoor de kans op sensibilisatie op grond van dierproeven of andere tests laag tot matig wordt geacht (*1). De ernst van de reactie kan ook in aanmerking worden genomen. (*1) Momenteel zijn geen erkende en gevalideerde diermodellen beschikbaar voor het testen van overgevoeligheid van de luchtwegen. Onder bepaalde omstandigheden kunnen gegevens uit dierproeven nuttige informatie opleveren bij een beoordeling op basis van de bewijskracht.
3.4.2.1.2. Gegevens bij de mens
3.4.2.1.2.1. | Gegevens dat een stof tot specifieke overgevoeligheid van de luchtwegen kan leiden, zullen gewoonlijk gebaseerd zijn op waarnemingen bij de mens. In deze context wordt bij overgevoeligheid doorgaans aan astma gedacht, maar ook andere overgevoeligheidsreacties, zoals rinitis/conjunctivitis en alveolitis, moeten in beschouwing worden genomen. De aandoening moet het klinisch karakter van een allergische reactie hebben. Immunologische mechanismen behoeven echter niet te worden aangetoond.
3.4.2.1.2.2. | Bij de evaluatie van de gegevens over de mens moet, alvorens een beslissing wordt genomen over de indeling van de stof, ook rekening worden gehouden met: a) de omvang van de blootgestelde populatie; b) de mate van blootstelling. Het gebruik van gegevens over de mens wordt behandeld in de punten 1.1.1.3, 1.1.1.4 en 1.1.1.5.
3.4.2.1.2.3. | Met bovengenoemde gegevens wordt bedoeld: a) klinische voorgeschiedenis en resultaten van geschikte longfunctieproeven met betrekking tot de blootstelling aan de stof, bevestigd door aanvullende bewijzen zoals: i) immunologische in-vivotests (bv. huidprikken); ii) immunologische in-vitrotests (bv. serologische analyse); iii) wanneer immunologische werkingsmechanismen niet zijn aangetoond, studies die wijzen op andere specifieke overgevoeligheidsreacties, bv. irritatie bij herhaalde toediening in lage concentratie, farmacologisch genedieerde effecten; iv) een chemische structuur die verwant is aan de structuur van stoffen waarvan bekend is dat zij overgevoeligheid van de luchtwegen veroorzaken; b) resultaten van een of meer positieve bronchiale provocatietests met de stof, verricht overeenkomstig aanvaarde richtsnoeren voor de bepaling van specifieke overgevoeligheidsreacties.
3.4.2.1.2.4. | De klinische voorgeschiedenis omvat zowel het medische als het beroepsverleden, zodat het verband kan worden vastgesteld tussen de blootstelling aan een specifieke stof en het ontstaan van overgevoeligheid van de luchtwegen. Tot de relevante informatie behoren eveneens verergerende factoren thuis en op het werk, het begin en het verloop van de ziekte, familiale voorgeschiedenis en medische voorgeschiedenis van de patiënt. In de medische voorgeschiedenis wordt ook vermeld of er vanaf de kinderjaren andere allergische reacties of aandoeningen van de luchtwegen zijn voorgekomen en of men roker is (geweest).
3.4.2.1.2.5. | De resultaten van positieve bronchiale provocatietests worden op zich als voldoende bewijs voor de indeling beschouwd. In de praktijk zullen echter al een groot aantal van bovengenoemde tests zijn verricht.
3.4.2.1.3. Dierproeven
▼M19
3.4.2.1.3.1. | Tot de gegevens van passende dierproeven ( 15 ) die indicatief kunnen zijn voor mogelijke overgevoeligheidsreacties van de mens ( 16 ) bij inademing, behoren de resultaten van: a) metingen van immunoglobuline E (IgE) en andere specifieke immunologische parameters, bijvoorbeeld bij muizen; b) specifieke pulmonaire reacties bij cavia's.
▼M2
3.4.2.2. Huidallergenen
3.4.2.2.1. Gevarencategorieën
3.4.2.2.1.1. | Huidallergenen worden in categorie 1 ingedeeld als er onvoldoende gegevens voor een nadere indeling in een van de subcategorieën zijn.
3.4.2.2.1.2. | Als er wel voldoende gegevens zijn, worden huidallergenen aan de hand van een verfijnde beoordeling overeenkomstig punt 3.4.2.2.1.3 ingedeeld in subcategorie 1A (sterke allergenen) of 1B (overige huidallergenen).
```

### eu-clp-regulation-1272-2008 p-b6da3914aba2e8f2ef022249 (context by lk-938b197c-c68d-42b8-822b-144ee1d31549, lk-95bdd858-f8cf-4fc6-9cd4-dfc29534df40, lk-bf284f5c-2b18-45f1-bf56-000000000001, lk-bf284f5c-2b18-45f1-bf56-000000000002, lk-bf284f5c-2b18-45f1-bf56-000000000003, lk-bf284f5c-2b18-45f1-bf56-000000000006)

```text
Artikel 21
Gevarenaanduidingen
1. Op het etiket worden de toepasselijke gevarenaanduidingen vermeld overeenkomstig de indeling van de gevaarlijke stof of het gevaarlijk mengsel.
2. Voor elke indeling zijn de toepasselijke gevarenaanduidingen aangegeven in de tabellen met de etiketteringselementen voor elke gevarenklasse in bijlage I, delen 2 tot en met 5.
3. Indien een stof in bijlage VI, deel 3, is opgenomen, wordt de gevarenaanduiding voor elke specifieke indeling onder de vermelding in dat deel op het etiket gebruikt, samen met de in lid 2 bedoelde gevarenaanduidingen voor elke andere indeling die niet onder de bedoelde vermelding valt.
4. De te gebruiken gevarenaanduidingen staan vermeld in bijlage III.
```

### eu-clp-regulation-1272-2008 p-fe7d606871564549a6b095a3 (cited by lk-938b197c-c68d-42b8-822b-144ee1d31549, lk-95bdd858-f8cf-4fc6-9cd4-dfc29534df40, lk-bf284f5c-2b18-45f1-bf56-000000000001, lk-bf284f5c-2b18-45f1-bf56-000000000002, lk-bf284f5c-2b18-45f1-bf56-000000000003, lk-bf284f5c-2b18-45f1-bf56-000000000006)

```text
Artikel 22
Veiligheidsaanbevelingen
1. Op het etiket worden de toepasselijke veiligheidsaanbevelingen vermeld.
2. De veiligheidsaanbevelingen worden gekozen uit die welke zijn vermeld in de tabellen met de etiketteringselementen voor elke gevarenklasse in bijlage I, delen 2 tot en met 5.
3. De veiligheidsaanbevelingen worden gekozen aan de hand van de criteria in bijlage IV, deel 1, met inachtneming van de gevarenaanduidingen en de beoogde of geïdentificeerde vormen van gebruik van de stof of het mengsel.
4. De te gebruiken veiligheidsaanbevelingen staan vermeld in bijlage IV, deel 2.
```

### eu-clp-regulation-1272-2008 p-be0633f716eaf9637aada202 (context by lk-938b197c-c68d-42b8-822b-144ee1d31549, lk-95bdd858-f8cf-4fc6-9cd4-dfc29534df40, lk-bf284f5c-2b18-45f1-bf56-000000000001, lk-bf284f5c-2b18-45f1-bf56-000000000002, lk-bf284f5c-2b18-45f1-bf56-000000000003, lk-bf284f5c-2b18-45f1-bf56-000000000006)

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

### eu-clp-regulation-1272-2008 p-245c0898b0b47fbb345ce186 (context by lk-938b197c-c68d-42b8-822b-144ee1d31549, lk-95bdd858-f8cf-4fc6-9cd4-dfc29534df40, lk-bf284f5c-2b18-45f1-bf56-000000000001, lk-bf284f5c-2b18-45f1-bf56-000000000002, lk-bf284f5c-2b18-45f1-bf56-000000000003, lk-bf284f5c-2b18-45f1-bf56-000000000006)

```text
Artikel 27
Voorrangsbeginselen voor gevarenaanduidingen
Indien een stof of mengsel in verscheidene gevarenklassen of in verscheidene onderverdelingen van een gevarenklasse is ingedeeld, worden op het etiket alle uit de indeling voortvloeiende gevarenaanduidingen aangebracht, tenzij dat onmiskenbaar leidt tot dubbele of overbodige aanduidingen.
```

### eu-clp-regulation-1272-2008 p-d146310f1f6688d219cf0aa9 (cited by lk-938b197c-c68d-42b8-822b-144ee1d31549, lk-95bdd858-f8cf-4fc6-9cd4-dfc29534df40, lk-bf284f5c-2b18-45f1-bf56-000000000001, lk-bf284f5c-2b18-45f1-bf56-000000000002, lk-bf284f5c-2b18-45f1-bf56-000000000003, lk-bf284f5c-2b18-45f1-bf56-000000000006)

```text
Artikel 28
Voorrangsbeginselen voor veiligheidsaanbevelingen
1. Indien de keuze van de veiligheidsaanbevelingen ertoe leidt dat bepaalde veiligheidsaanbevelingen duidelijk overbodig dan wel voor de stof, het mengsel of de verpakking in kwestie duidelijk onnodig zijn, worden die veiligheidsaanbevelingen niet op het etiket vermeld.
2. Indien de stof of het mengsel aan het publiek wordt aangeboden, wordt één veiligheidsaanbeveling betreffende de verwijdering van die stof of dat mengsel alsook betreffende de verwijdering van de verpakking, op het etiket vermeld, tenzij dit niet vereist is uit hoofde van artikel 22 van deze verordening.
In alle andere gevallen zijn veiligheidsaanbevelingen betreffende verwijdering niet vereist als duidelijk is dat de verwijdering van de stof of het mengsel of de verpakking geen gevaar voor de gezondheid van de mens of voor het milieu oplevert.
3. Op het etiket worden niet meer dan zes veiligheidsaanbevelingen vermeld, tenzij dat nodig is om de aard en de ernst van de gevaren aan te geven.
```

### eu-clp-regulation-1272-2008 p-9c820443c607e016e306e9c1 (context by lk-938b197c-c68d-42b8-822b-144ee1d31549, lk-95bdd858-f8cf-4fc6-9cd4-dfc29534df40, lk-bf284f5c-2b18-45f1-bf56-000000000001, lk-bf284f5c-2b18-45f1-bf56-000000000002, lk-bf284f5c-2b18-45f1-bf56-000000000003, lk-bf284f5c-2b18-45f1-bf56-000000000006)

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

### eu-clp-regulation-1272-2008 p-4858eb448e92a5557dd8b977 (cited by lk-95bdd858-f8cf-4fc6-9cd4-dfc29534df40, lk-bf284f5c-2b18-45f1-bf56-000000000001)

```text
Pyrofore vloeistoffen (afdeling 2.9) | 1
Pyrofore vaste stoffen (afdeling 2.10) | 1
Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2, 3
Oxiderende vloeistoffen (afdeling 2.13) | 1, 2, 3
Oxiderende vaste stoffen (afdeling 2.14) | 1, 2, 3
Organische peroxiden (afdeling 2.15) | Typen A, B, C, D, E, F
Ongevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 1, 2, 3
P371 | In geval van grote brand en grote hoeveelheden: | Oxiderende vloeistoffen (afdeling 2.13) | 1
Oxiderende vaste stoffen (afdeling 2.14) | 1
Ongevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 4
▼M12
P372 | Ontploffingsgevaar. | Ontplofbare stoffen (afdeling 2.1) | Instabiele ontplofbare stoffen en subklassen 1.1, 1.2, 1.3 en 1.5
Subklasse 1.4 | — met uitzondering van ontplofbare stoffen van subklasse 1.4 (compatibiliteitsgroep S) in transportverpakking.
Zelfontledende stoffen en mengsels (afdeling 2.8) | Type A
Organische peroxiden (afdeling 2.15) | Type A
P373 | NIET blussen wanneer het vuur de ontplofbare stoffen bereikt. | Ontplofbare stoffen (afdeling 2.1) | Instabiele ontplofbare stoffen en subklassen 1.1, 1.2, 1.3, 1.5
Subklasse 1.4 | — met uitzondering van ontplofbare stoffen van subklasse 1.4 (compatibiliteitsgroep S) in transportverpakking.
Zelfontledende stoffen en mengsels (afdeling 2.8) | Type A
Organische peroxiden (afdeling 2.15) | Type A
▼M12 —————
```

### eu-clp-regulation-1272-2008 p-f0820b479ce8cfc03bd5bf42 (cited by lk-95bdd858-f8cf-4fc6-9cd4-dfc29534df40, lk-bf284f5c-2b18-45f1-bf56-000000000001)

```text
▼M19
P375 | Op afstand blussen in verband met ontploffingsgevaar. | Ontplofbare stoffen (afdeling 2.1) | Subklasse 1.4 | — voor ontplofbare stoffen van subklasse 1.4 (compatibiliteitsgroep S) in transportverpakking.
Zelfontledende stoffen en mengsels (afdeling 2.8) | Type B
Oxiderende vloeistoffen (afdeling 2.13) | 1
Oxiderende vaste stoffen (afdeling 2.14) | 1
Organische peroxiden (afdeling 2.15) | Type B
Ongevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 1, 2, 3, 4
▼B
P376 | Het lek dichten als dat veilig gedaan kan worden. | Oxiderende gassen (afdeling 2.4) | 1
▼M19
P377 | Brand door lekkend gas: niet blussen, tenzij het lek veilig gedicht kan worden. | Ontvlambare gassen (afdeling 2.2) | 1A, 1B, 2
▼M12
P378 | Blussen met … | Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3 | — indien water het risico vergroot …De fabrikant/leverancier moet geschikte middelen specificeren
Ontvlambare vaste stoffen (afdeling 2.7) | 1, 2
Zelfontledende stoffen en mengsels (afdeling 2.8) | Typen B, C, D, E, F
Pyrofore vloeistoffen (afdeling 2.9) | 1
Pyrofore vaste stoffen (afdeling 2.10) | 1
Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2, 3
Oxiderende vloeistoffen (afdeling 2.13) | 1, 2, 3
Oxiderende vaste stoffen (afdeling 2.14) | 1, 2, 3
```

### eu-clp-regulation-1272-2008 p-f7e8df47803097d7a4dbd92c (cited by lk-95bdd858-f8cf-4fc6-9cd4-dfc29534df40, lk-bf284f5c-2b18-45f1-bf56-000000000002)

```text
Organische peroxiden (afdeling 2.15) | Typen B, C, D, E, F
▼M19
P380 | Evacueren. | Ontplofbare stoffen (afdeling 2.1) | Instabiele ontplofbare stoffen en subklassen 1.1, 1.2, 1.3, 1.4, 1.5
Zelfontledende stoffen en mengsels (afdeling 2.8) | Typen A, B
Oxiderende vloeistoffen (afdeling 2.13) | 1
Oxiderende vaste stoffen (afdeling 2.14) | 1
Organische peroxiden (afdeling 2.15) | Typen A, B
Ongevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 1, 2, 3, 4
P381 | In geval van lekkage alle ontstekingsbronnen wegnemen. | Ontvlambare gassen (afdeling 2.2) | 1A, 1B, 2
▼B
P390 | Gelekte/gemorste stof opnemen om materiële schade te vermijden. | Voor metalen bijtend (afdeling 2.16) | 1
P391 | Gelekte/gemorste stof opruimen. | Gevaar voor het aquatisch milieu — acuut aquatisch gevaar (afdeling 4.1) | 1
Gevaar voor het aquatisch milieu — ►M2 aquatisch gevaar op lange termijn (afdeling 4.1) ◄ | 1, 2
▼M4
P301 + P310 | NA INSLIKKEN: Onmiddellijk een ANTIGIFCENTRUM/arts/… raadplegen. | Acute orale toxiciteit (sectie 3.1) | 1, 2, 3 | … De fabrikant/leverancier moet een geschikte bron van spoedeisend medisch advies specificeren.
Aspiratiegevaar (sectie 3.10) | 1
▼M19
P301 + P312 | NA INSLIKKEN: bij onwel voelen een ANTIGIFCENTRUM/arts/…raadplegen. | Acute orale toxiciteit (afdeling 3.1) | 4 | De fabrikant/leverancier moet een geschikte bron van spoedeisend medisch advies specificeren
▼M12 —————
▼M12
```

### eu-clp-regulation-1272-2008 p-417778be035ac2f740483f60 (context by lk-95bdd858-f8cf-4fc6-9cd4-dfc29534df40, lk-bf284f5c-2b18-45f1-bf56-000000000002, lk-bf284f5c-2b18-45f1-bf56-000000000003, lk-bf284f5c-2b18-45f1-bf56-000000000006)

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

### eu-clp-regulation-1272-2008 p-d888a7efaf28becda4cd1329 (cited by lk-95bdd858-f8cf-4fc6-9cd4-dfc29534df40, lk-bf284f5c-2b18-45f1-bf56-000000000002, lk-bf284f5c-2b18-45f1-bf56-000000000003, lk-bf284f5c-2b18-45f1-bf56-000000000006)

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

### eu-clp-regulation-1272-2008 p-1b918ac944b9370e7e20fa24 (context by lk-95bdd858-f8cf-4fc6-9cd4-dfc29534df40, lk-bf284f5c-2b18-45f1-bf56-000000000002, lk-bf284f5c-2b18-45f1-bf56-000000000003, lk-bf284f5c-2b18-45f1-bf56-000000000006)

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

### eu-clp-regulation-1272-2008 p-408b56968f0120fe50c6f5b2 (cited by lk-95bdd858-f8cf-4fc6-9cd4-dfc29534df40, lk-b9e71b19-a8c0-4715-81e5-2de36e0fdca8, lk-bf284f5c-2b18-45f1-bf56-000000000002)

```text
P302 + P334 | BIJ CONTACT MET DE HUID: In koud water onderdompelen of nat verband aanbrengen. | Pyrofore vloeistoffen (afdeling 2.9) | 1
▼M4 —————
▼M4
P302 + P352 | BIJ CONTACT MET DE HUID: Met veel water/… wassen | Acute dermale toxiciteit (sectie 3.1) | 1, 2, 3, 4 | … De fabrikant/leverancier kan in voorkomend geval een reinigingsmiddel specificeren, of kan in uitzonderlijke gevallen een alternatief voorstellen wanneer water duidelijk ongeschikt is.
Huidirritatie (sectie 3.2) | 2
Huidsensibilisatie (sectie 3.4) | 1, 1A, 1B
▼M12 —————
▼M4
P304 + P340 | NA INADEMING: de persoon in de frisse lucht brengen en ervoor zorgen dat deze gemakkelijk kan ademen. | Acute toxiciteit bij inademing (sectie 3.1) | 1, 2, 3, 4
Huidcorrosie (sectie 3.2) | 1A, 1B, 1C
Sensibilisatie van de luchtwegen (sectie 3.4) | 1, 1A, 1B
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; irritatie van de luchtwegen (sectie 3.8) | 3
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; narcotische werking (sectie 3.8) | 3
▼M4 —————
▼M12 —————
▼B
P306 + P360 | NA MORSEN OP KLEDING: verontreinigde kleding en huid onmiddellijk met veel water afspoelen en pas daarna kleding uittrekken. | Oxiderende vloeistoffen (afdeling 2.13) | 1
Oxiderende vaste stoffen (afdeling 2.14) | 1
▼M4
P308 + P311 | NA (mogelijke) blootstelling: Een ANTIGIFCENTRUM/arts/… raadplegen. | Specifieke doelorgaantoxiciteit bij eenmalige blootstelling (sectie 3.8) | 1, 2 | … De fabrikant/leverancier moet een geschikte bron van spoedeisend medisch advies specificeren.
```

### eu-clp-regulation-1272-2008 p-8f547678badd7ce05d5b20e1 (context by lk-95f954f3-206f-4115-b0aa-0eaccac81446)

```text
Gevaarlijk voor de ozonlaag | ►M2 ►C3 Ozone 1 ◄ ◄
(*1) Zie noot U in 1.1.3.
▼B
1.1.2.1.2. Codes voor gevarenaanduidingen
▼M4
De gevarenaanduidingen die overeenkomstig artikel 13, onder b), zijn toegekend, zijn aangegeven overeenkomstig bijlage III. Voor bepaalde gevarenaanduidingen zijn bovendien aan de driecijferige gevarenaanduidingcodes letters toegevoegd. De volgende aanvullende codes worden gebruikt:
▼B
H350i | Kan kanker veroorzaken bij inademing.
H360F | Kan de vruchtbaarheid schaden.
H360D | Kan het ongeboren kind schaden.
H361f | Wordt ervan verdacht de vruchtbaarheid te schaden.
H361d | Wordt ervan verdacht het ongeboren kind te schaden.
H360FD | Kan de vruchtbaarheid schaden. Kan het ongeboren kind schaden.
H361fd | Wordt ervan verdacht de vruchtbaarheid te schaden. Wordt ervan verdacht het ongeboren kind te schaden.
H360Fd | Kan de vruchtbaarheid schaden. Wordt ervan verdacht het ongeboren kind te schaden.
H360Df | Kan het ongeboren kind schaden. Wordt ervan verdacht de vruchtbaarheid te schaden.
1.1.2.2. Etiketteringscodes
In de kolom voor de etikettering zijn de volgende elementen aangegeven:
i) de gevarenpictogramcodes zoals beschreven in bijlage V, overeenkomstig de voorrangsregels in artikel 26;
ii) de signaalwoordcode „Gvr” voor „Gevaar” of „Wrschwng” voor „Waarschuwing”, overeenkomstig de voorrangsregel in artikel 20, lid 3;
```

### eu-clp-regulation-1272-2008 p-448cc3f543ca53a8d02bfbe8 (cited by lk-95f954f3-206f-4115-b0aa-0eaccac81446)

```text
iii) de gevarenaanduidingscodes zoals beschreven in bijlage III, overeenkomstig de indeling;
iv) de codes voor de bijkomende aanduidingen die zijn toegewezen overeenkomstig artikel 25, lid 1, en de regels beschreven in bijlage II, deel 1.
▼M15
1.1.2.3. Specifieke concentratiegrenzen, M-factoren en acute toxiciteitsschattingen (ATE's)
Indien er voor een bepaalde categorie specifieke concentratiegrenzen zijn die verschillen van de algemene concentratiegrenzen in bijlage I, zijn deze in een aparte kolom aangegeven, met de bijbehorende indeling; hiervoor zijn dezelfde codes gebruikt als in sectie 1.1.2.1.1. In diezelfde kolom van tabel 3 worden ook geharmoniseerde ATE's weergegeven. De specifieke concentratiegrenzen en geharmoniseerde ATE's moeten door de fabrikant, importeur of downstreamgebruiker worden gebruikt voor de indeling van een mengsel dat die stof bevat. Wanneer een ATE wordt gebruikt, moet de in punt 3.1.3.6 van bijlage I omschreven somformule worden toegepast. Indien in deze bijlage geen specifieke concentratiegrenzen voor een bepaalde categorie zijn aangegeven, gelden de algemene concentratiegrenzen van bijlage I voor de indeling van stoffen die bepaalde verontreinigingen, additieven of afzonderlijke bestanddelen bevatten, of voor mengsels. Wanneer geen geharmoniseerde ATE's beschikbaar zijn, wordt de correcte waarde vastgesteld aan de hand van de beschikbare gegevens.
Tenzij anders vermeld, worden de concentratiegrenzen uitgedrukt als gewichtspercentage van de stof, berekend ten opzichte van het totaalgewicht van het mengsel.
Indien voor stoffen die als gevaarlijk voor het aquatisch milieu zijn ingedeeld in de categorieën Aquatic Acute 1 of Aquatic Chronic 1 een M-factor geharmoniseerd is, is die M-factor in tabel 3 aangegeven in dezelfde kolom als de specifieke concentratiegrenzen. Indien zowel voor Aquatic Acute 1 als voor Aquatic Chronic 1 een M-factor geharmoniseerd is, wordt elke M-factor op dezelfde regel vermeld als de bijbehorende onderverdeling. Indien in tabel 3 slechts één M-factor staat en de stof als Aquatic Acute 1 en Aquatic Chronic 1 is ingedeeld, gebruikt de fabrikant, importeur of downstreamgebruiker die M-factor voor de indeling van een mengsel dat deze stof bevat voor acuut aquatisch gevaar en aquatisch gevaar op lange termijn met de optelmethode. Is in tabel 3 geen M-factor aangegeven, dan bepaalt de fabrikant, importeur of downstreamgebruiker op basis van de voor de stof beschikbare gegevens een of meer M-factoren. Voor de bepaling en het gebruik van M-factoren, zie punt 4.1.3.5.5.5 van bijlage I.
▼B
1.1.3. Noten
De bij een stof behorende noten zijn opgenomen in de kolom „Noten”. Deze noten worden hieronder toegelicht.
1.1.3.1. Noten betreffende de identificatie, indeling en etikettering van stoffen
Noot A
Onverminderd artikel 17, lid 2, moet op het etiket als naam van de stof een van de benamingen uit deel 3 worden gebruikt.
In deel 3 wordt soms een algemene benaming gebruikt, zoals „verbindingen” of „zouten”. In dat geval moet de leverancier op het etiket de juiste naam vermelden, met inachtneming van sectie 1.1.1.4.
Noot B
Sommige stoffen (zoals zuren en basen) worden als waterige oplossingen met uiteenlopende concentraties op de markt gebracht en deze oplossingen moeten derhalve, al naar het aan iedere concentratie verbonden gevaar, anders worden ingedeeld en geëtiketteerd.
Wanneer in deel 3 noot B wordt vermeld, wordt een algemene benaming gebruikt zoals: „salpeterzuur … %”.
In dat geval moet de leverancier op het etiket de concentratie in procenten vermelden. Tenzij dit anders wordt vermeld, wordt aangenomen dat de concentratie is berekend op basis van het gewichtspercentage.
Noot C
Sommige organische stoffen kunnen in de vorm van een specifiek isomeer of als mengsel van verschillende isomeren op de markt worden gebracht.
```

### eu-clp-regulation-1272-2008 p-930f6f0e953276d4233783d4 (context by lk-95f954f3-206f-4115-b0aa-0eaccac81446)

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

### eu-clp-regulation-1272-2008 p-6a5e88047de7e6da52a8fab3 (context by lk-95f954f3-206f-4115-b0aa-0eaccac81446)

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

### eu-clp-regulation-1272-2008 p-20a09a9fee64c7c5c3456f6c (cited by lk-95f954f3-206f-4115-b0aa-0eaccac81446)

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

### eu-clp-regulation-1272-2008 p-d520f30170dc33374bf3e302 (context by lk-95f954f3-206f-4115-b0aa-0eaccac81446)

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

### eu-clp-regulation-1272-2008 p-fe96d6f8ff8916afbb7bc01f (context by lk-b7cd9ab9-a012-4bfc-a624-98285cb4ed79, lk-b913e246-4af3-4ba1-ac2e-60c50230f975)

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

### eu-clp-regulation-1272-2008 p-9293e0dff69ca68bbf12b1a6 (cited by lk-b7cd9ab9-a012-4bfc-a624-98285cb4ed79, lk-b913e246-4af3-4ba1-ac2e-60c50230f975)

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

### eu-clp-regulation-1272-2008 p-f7cb615b726d8647631b3f87 (context by lk-b7cd9ab9-a012-4bfc-a624-98285cb4ed79, lk-b913e246-4af3-4ba1-ac2e-60c50230f975)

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

### eu-clp-regulation-1272-2008 p-a9868fb69f7516fdea69d605 (context by lk-b7cd9ab9-a012-4bfc-a624-98285cb4ed79, lk-b913e246-4af3-4ba1-ac2e-60c50230f975, lk-bf284f5c-2b18-45f1-bf56-000000000007)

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

### eu-clp-regulation-1272-2008 p-999d4913b9797b9ff332b9ae (cited by lk-b7cd9ab9-a012-4bfc-a624-98285cb4ed79, lk-b913e246-4af3-4ba1-ac2e-60c50230f975, lk-bf284f5c-2b18-45f1-bf56-000000000007)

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

### eu-clp-regulation-1272-2008 p-16b522b7b7ce0d12b6b758a8 (context by lk-b7cd9ab9-a012-4bfc-a624-98285cb4ed79, lk-b913e246-4af3-4ba1-ac2e-60c50230f975, lk-bf284f5c-2b18-45f1-bf56-000000000007; excerpt; retrieve the complete passage with source.passages)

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

### eu-clp-regulation-1272-2008 p-991f0a8887b48f54dadb0b59 (cited by lk-b9e71b19-a8c0-4715-81e5-2de36e0fdca8, lk-bf284f5c-2b18-45f1-bf56-000000000002, lk-bf284f5c-2b18-45f1-bf56-000000000003)

```text
▼B
P308 + P313 | NA (mogelijke) blootstelling: een arts raadplegen. | Mutageniteit in geslachtscellen (afdeling 3.5) | 1A, 1B, 2
Kankerverwekkendheid (afdeling 3.6) | 1A, 1B, 2
Voortplantingstoxiciteit (afdeling 3.7) | 1A, 1B, 2
Voortplantingstoxiciteit — effecten op of via lactatie (afdeling 3.7) | Aanvullende categorie
▼M4 —————
▼M12
P332 + P313 | Bij huidirritatie: een arts raadplegen. | Huidirritatie (afdeling 3.2) | 2 | — mag weggelaten worden als P333 + P313 op het etiket staat.
▼M2
P333 + P313 | Bij huidirritatie of uitslag: een arts raadplegen. | Huidsensibilisatie (afdeling 3.4) | 1, 1A, 1B
▼M12
P336 + P315 | Bevroren lichaamsdelen met lauw water ontdooien. Niet wrijven. Onmiddellijk een arts raadplegen. | Gassen onder druk (afdeling 2.5) | Sterk gekoeld vloeibaar gas
▼M12 —————
▼B
P337 + P313 | Bij aanhoudende oogirritatie: een arts raadplegen. | Oogirritatie (afdeling 3.3) | 2
▼M4
P342 + P311 | Bij ademhalingssymptomen: Een ANTIGIFCENTRUM/arts/… raadplegen. | Sensibilisatie van de luchtwegen (sectie 3.4) | 1, 1A, 1B | … De fabrikant/leverancier moet een geschikte bron van spoedeisend medisch advies specificeren.
▼M4
P361 + P364 | Verontreinigde kleding onmiddellijk uittrekken en wassen alvorens deze opnieuw te gebruiken. | Acute dermale toxiciteit (sectie 3.1) | 1, 2, 3
P362 + P364 | Verontreinigde kleding uittrekken en wassen alvorens deze opnieuw te gebruiken. | Acute dermale toxiciteit (sectie 3.1) | 4
```

### eu-clp-regulation-1272-2008 p-2a56ff8fe43e2b4a656e3d66 (context by lk-bf284f5c-2b18-45f1-bf56-000000000001)

```text
c) bekend is dat de stof of het mengsel in water oplosbaar is en dan een stabiel mengsel vormt.
2.13. Oxiderende vloeistoffen
2.13.1. Definitie
Onder „oxiderende vloeistoffen” worden verstaan vloeibare stoffen en mengsels die, zonder dat zij zelf brandbaar hoeven te zijn, gewoonlijk door het afstaan van zuurstof, de verbranding van ander materiaal kunnen veroorzaken of bevorderen.
2.13.2. Indelingscriteria
2.13.2.1. Een oxiderende vloeistof wordt overeenkomstig tabel 2.13.1 in een van de drie categorieën van deze klasse ingedeeld aan de hand van test O.2 in deel III, onderafdeling 34.4.2, van de ►M4 UN RTDG ◄ , Manual of Tests and Criteria.
Tabel 2.13.1.
Criteria voor oxiderende vloeistoffen
Categorie | Criteria
1 | Stoffen en mengsels die in een massaverhouding van 1:1 gemengd met cellulose spontaan ontbranden; of die in een massaverhouding van 1:1 gemengd met cellulose een lagere gemiddelde tijdsduur voor de drukverhoging vertonen dan een mengsel van 50 % perchloorzuur en cellulose in een massaverhouding van 1:1.
2 | Stoffen en mengsels die in een massaverhouding van 1:1 gemengd met cellulose een gelijke of lagere gemiddelde tijdsduur voor de drukverhoging vertonen dan een mengsel van 40 % natriumchloraatoplossing in water en cellulose in een massaverhouding van 1:1; en niet aan de criteria voor categorie 1 voldoen.
3 | Stoffen en mengsels die in een massaverhouding van 1:1 gemengd met cellulose een gelijke of lagere gemiddelde tijdsduur voor de drukverhoging vertonen dan een mengsel van 65 % salpeterzuuroplossing in water en cellulose in een massaverhouding van 1:1; en niet aan de criteria voor de categorieën 1 en 2 voldoen.
2.13.3. Voorlichting over de gevaren
Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 2.13.2 vermelde etiketteringselementen gebruikt.
▼M12
Tabel 2.13.2.
Etiketteringselementen voor oxiderende vloeistoffen
Indeling | Categorie 1 | Categorie 2 | Categorie 3
GHS-pictogrammen | [image: image] | [image: image] | [image: image]
Signaalwoord | Gevaar | Gevaar | Waarschuwing
```

### eu-clp-regulation-1272-2008 p-7335a09750685a3b206c495c (cited by lk-bf284f5c-2b18-45f1-bf56-000000000001)

```text
Gevarenaanduiding | H271: Kan brand veroorzaken of bevorderen; sterk oxiderend | H272: Kan brand bevorderen; oxyderend | H272: Kan brand bevorderen; oxyderend
Veiligheidsaanbevelingen i.v.m. preventie | P210 P220 P280 P283 | P210 P220 P280 | P210 P220 P280
Veiligheidsaanbevelingen i.v.m. reactie | P306 + P360 P371 + P380 + P375 P370 + P378 | P370 + P378 | P370 + P378
Veiligheidsaanbevelingen i.v.m. opslag | P420
Veiligheidsaanbevelingen i.v.m. verwijdering | P501 | P501 | P501
▼B
2.13.4. Aanvullende overwegingen bij de indeling
2.13.4.1. Voor organische stoffen en mengsels is de indelingsprocedure voor deze klasse niet van toepassing als:
a) de stof of het mengsel geen zuurstof, fluor of chloor bevat; of
b) de stof of het mengsel zuurstof, fluor of chloor bevat en deze elementen uitsluitend chemisch gebonden zijn aan koolstof of waterstof.
2.13.4.2. Voor anorganische stoffen of mengsels is de indelingsprocedure voor deze klasse niet van toepassing als zij geen zuurstof- of halogeenatomen bevatten.
2.13.4.3. Als de testresultaten afwijken van de bestaande ervaring met de verwerking en het gebruik van stoffen of mengsels, die uitwijst dat zij oxiderend zijn, weegt de evaluatie op grond van bestaande ervaring zwaarder dan de testresultaten.
2.13.4.4. Als stoffen of mengsels een drukverhoging veroorzaken (te hoog of te laag) als gevolg van chemische reacties die niet typerend zijn voor de oxiderende eigenschappen van de stof of het mengsel, wordt de test in deel III, onderafdeling 34.4.2, van de ►M4 UN RTDG ◄ , Manual of Tests and Criteria herhaald met een inerte stof, zoals diatomiet (kieselgoer), in plaats van de cellulose teneinde meer duidelijkheid te krijgen over de aard van de reactie en na te gaan of er sprake is van vals-positieve resultaten.
2.14. Oxiderende vaste stoffen
2.14.1. Definitie
Onder „oxiderende vaste stoffen” worden verstaan vaste stoffen en mengsels die, zonder dat zij zelf brandbaar hoeven te zijn, gewoonlijk door het afstaan van zuurstof, de verbranding van ander materiaal kunnen veroorzaken of bevorderen.
2.14.2. Indelingscriteria
2.14.2.1. ►M12 Een oxiderende vaste stof wordt overeenkomstig tabel 2.14.1 in een van de drie categorieën van deze klasse ingedeeld aan de hand van test O.1 in deel III, onderafdeling 34.4.1, of test O.3 in deel III, onderafdeling 34.4.3 van de UN RTDG, Manual of Tests and Criteria: ◄
▼M12
Tabel 2.14.1.
```

### eu-clp-regulation-1272-2008 p-c8aedc3091adc5e3fb52947f (context by lk-bf284f5c-2b18-45f1-bf56-000000000001)

```text
Criteria voor oxiderende vaste stoffen
Categorie | Criteria bij gebruik van test O.1 | Criteria bij gebruik van test O.3
1 | Stoffen en mengsels die in een massaverhouding van 4:1 of 1:1 gemengd met cellulose een lagere gemiddelde brandduur vertonen dan een mengsel van kaliumbromaat en cellulose in een massaverhouding van 3:2. | Stoffen en mengsels die in een massaverhouding van 4:1 of 1:1 gemengd met cellulose een grotere gemiddelde verbrandingssnelheid vertonen dan een mengsel van calciumperoxide en cellulose in een massaverhouding van 3:1.
2 | Stoffen en mengsels die in een massaverhouding van 4:1 of 1:1 gemengd met cellulose een gelijke of lagere gemiddelde brandduur vertonen dan een mengsel van kaliumbromaat en cellulose in een massaverhouding van 2:3, en niet aan de criteria voor categorie 1 voldoen. | Stoffen en mengsels die in een massaverhouding van 4:1 of 1:1 gemengd met cellulose een gelijke of grotere gemiddelde verbrandingssnelheid vertonen dan een mengsel van calciumperoxide en cellulose in een massaverhouding van 1:1, en niet aan de criteria voor categorie 1 voldoen.
3 | Stoffen en mengsels die in een massaverhouding van 4:1 of 1:1 gemengd met cellulose een gelijke of lagere gemiddelde brandduur vertonen dan een mengsel van kaliumbromaat en cellulose in een massaverhouding van 3:7, en niet aan de criteria voor de categorieën 1 en 2 voldoen. | Stoffen en mengsels die in een massaverhouding van 4:1 of 1:1 gemengd met cellulose een gelijke of grotere gemiddelde verbrandingssnelheid vertonen dan een mengsel van calciumperoxide en cellulose in een massaverhouding van 1:2, en niet aan de criteria voor de categorieën 1 en 2 voldoen.
▼B
Noot 1:
Sommige oxiderende vaste stoffen leveren ook onder bepaalde omstandigheden ontploffingsgevaar op (wanneer zij in grote hoeveelheden worden bewaard). Sommige soorten ammoniumnitraat leveren bij extreme omstandigheden ontploffingsgevaar op; dit gevaar kan worden beoordeeld met de „Resistance to detonation test” ►M12 (IMSBC-code (International Maritime Solid Bulk Cargoes Code, IMO), aanhangsel 2, punt 5) ◄ . Op het veiligheidsinformatieblad moet relevante informatie worden gegeven.
Noot 2:
De test wordt uitgevoerd op de stof of het mengsel in de aangeboden fysische vorm. Als een bepaalde chemische stof bijvoorbeeld voor levering of opslag wordt aangeboden in een andere fysische vorm dan degene waarin zij is getest en het waarschijnlijk wordt geacht dat deze vorm gevolgen voor de resultaten van de stof in een indelingstest heeft, wordt de stof ook in de nieuwe vorm getest.
2.14.3. Voorlichting over de gevaren
Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 2.14.2 vermelde etiketteringselementen gebruikt.
▼M12
Tabel 2.14.2.
Etiketteringselementen voor oxiderende vaste stoffen
| Categorie 1 | Categorie 2 | Categorie 3
GHS-pictogrammen | [image: image] | [image: image] | [image: image]
Signaalwoord | Gevaar | Gevaar | Waarschuwing
Gevarenaanduiding | H271: Kan brand of ontploffingen veroorzaken; sterk oxiderend | H272: Kan brand bevorderen; oxyderend | H272: Kan brand bevorderen; oxyderend
Veiligheidsaanbevelingen i.v.m. preventie | P210 P220 P280 P283 | P210 P220 P280 | P210 P220 P280
```

### eu-clp-regulation-1272-2008 p-aa26902f8ad12e68300d6829 (cited by lk-bf284f5c-2b18-45f1-bf56-000000000001)

```text
Veiligheidsaanbevelingen i.v.m. reactie | P306 + P360 P371 + P380 + P375 P370 + P378 | P370 + P378 | P370 + P378
Veiligheidsaanbevelingen i.v.m. opslag | P420
Veiligheidsaanbevelingen i.v.m. verwijdering | P501 | P501 | P501
▼B
2.14.4. Aanvullende overwegingen bij de indeling
2.14.4.1. Voor organische stoffen en mengsels is de indelingsprocedure voor deze klasse niet van toepassing als:
a) de stof of het mengsel geen zuurstof, fluor of chloor bevat; of
b) de stof of het mengsel zuurstof, fluor of chloor bevat en deze elementen uitsluitend chemisch gebonden zijn aan koolstof of waterstof.
2.14.4.2. Voor anorganische stoffen of mengsels is de indelingsprocedure voor deze klasse niet van toepassing als zij geen zuurstof- of halogeenatomen bevatten.
2.14.4.3. Als de testresultaten afwijken van de bestaande ervaring met de verwerking en het gebruik van stoffen of mengsels, die uitwijst dat zij oxiderend zijn, weegt de evaluatie op grond van bestaande ervaring zwaarder dan de testresultaten.
2.15. Organische peroxiden
2.15.1. Definitie
2.15.1.1. Onder „organische peroxiden” worden verstaan vloeibare of vaste organische stoffen die het bivalente structuurelement -O-O- bevatten en als derivaten van waterstofperoxide kunnen worden beschouwd, waarin één of beide waterstofatomen vervangen zijn door organische radicalen. Hieronder worden ook begrepen organische peroxidemengsels (samenstellingen) die ten minste één organisch peroxide bevatten. Organische peroxiden zijn stoffen en mengsels die thermisch instabiel zijn en vatbaar zijn voor exotherme zelfversnellende ontleding. Daarnaast kunnen zij een of meer van de volgende eigenschappen bezitten:
i) vatbaar zijn voor explosieve ontleding;
ii) snel verbranden;
iii) schok- of wrijvingsgevoelig zijn;
iv) gevaarlijk reageren met andere stoffen.
2.15.1.2. Organische peroxiden worden geacht explosieve eigenschappen te hebben wanneer laboratoriumproeven uitwijzen dat het mengsel (de formulering) kan detoneren, snel explosief kan verbranden of bij verwarming onder opsluiting een heftige reactie kan vertonen.
2.15.2. Indelingscriteria
2.15.2.1. Indeling in deze klasse wordt overwogen voor alle organische peroxiden, tenzij zij:
```

### eu-clp-regulation-1272-2008 p-98d75ac565ee3794e32b435b (context by lk-bf284f5c-2b18-45f1-bf56-000000000001)

```text
a) niet meer dan 1,0 % beschikbare zuurstof afkomstig van de organische peroxiden bevatten, wanneer zij niet meer dan 1,0 % waterstofperoxide bevatten; of
b) niet meer dan 0,5 % beschikbare zuurstof afkomstig van de organische peroxiden bevatten, wanneer zij meer dan 1,0 %, maar niet meer dan 7,0 % waterstofperoxide bevatten.
Opmerking
Het beschikbare zuurstofgehalte ( %) van een organisch peroxidemengsel wordt gegeven door de formule:
[image: image]
waarbij:
ni | = | het aantal peroxygroepen per molecuul organisch peroxide i;
ci | = | de concentratie (gewichtspercent) van organisch peroxide i;
mi | = | de molecuulmassa van organisch peroxide i.
2.15.2.2. Organische peroxiden worden volgens de volgende principes ingedeeld in een van de zeven categorieën (typen A tot en met G) van deze klasse:
a) organische peroxiden die in de verpakking kunnen detoneren of snel explosief kunnen verbranden, worden ingedeeld als organisch peroxide van TYPE A;
b) organische peroxiden met explosieve eigenschappen die in de verpakking niet kunnen detoneren of snel explosief kunnen verbranden, maar wel onder invloed van warmte in de verpakking kunnen ontploffen, worden ingedeeld als organisch peroxide van TYPE B;
c) organische peroxiden met explosieve eigenschappen die in de verpakking niet kunnen detoneren, snel explosief kunnen verbranden of onder invloed van warmte kunnen ontploffen, worden ingedeeld als organisch peroxide van TYPE C;
d) organische peroxiden die bij laboratoriumproeven:
i) gedeeltelijk detoneren, niet snel explosief verbranden en bij verwarming onder opsluiting geen heftige reactie vertonen; of
ii) in het geheel niet detoneren, langzaam explosief verbranden en bij verwarming onder opsluiting geen heftige reactie vertonen; of
iii) in het geheel niet detoneren of explosief verbranden en bij verwarming onder opsluiting een matige reactie vertonen,
worden ingedeeld als organisch peroxide van TYPE D;
e) organische peroxiden die bij laboratoriumproeven in het geheel niet detoneren of explosief verbranden en bij verwarming onder opsluiting een geringe of geen reactie vertonen, worden ingedeeld als organisch peroxide van TYPE E;
f) organische peroxiden die bij laboratoriumproeven niet onder invloed van cavitatie detoneren, in het geheel niet explosief verbranden, een geringe of geen reactie vertonen bij verwarming onder opsluiting en een gering of geen explosief vermogen bezitten, worden ingedeeld als organisch peroxide van TYPE F;
```

### eu-clp-regulation-1272-2008 p-01ada545e75ab6959d61d9e9 (context by lk-bf284f5c-2b18-45f1-bf56-000000000001)

```text
▼M4
Noot:
Op stoffen of mengsels die zijn ingedeeld als bijtend voor metalen doch niet als bijtend voor de huid en/of de ogen zijn de in punt 1.3.6 beschreven etiketteringsvoorschriften van toepassing.
▼B
2.16.4. Aanvullende overwegingen bij de indeling
2.16.4.1. De corrosiesnelheid kan worden gemeten volgens de testmethode van deel III, onderafdeling 37.4, van de ►M4 UN RTDG ◄ , Manual of tests and Criteria. De monsters die voor de test worden gebruikt, bestaan uit de volgende materialen:
a) voor de test op staal, de typen:
— S235JR + CR (1.0037 resp.St 37-2),
— S275J2G3 + CR (1.0144 resp. St 44-3), ISO 3574 zoals gewijzigd, Unified Numbering System (UNS) G 10200, of SAE 1020;
b) voor de test op aluminium: de niet-geanodiseerde typen 7075-T6 of AZ5GU-T6.
▼M19
2.17. Ongevoelig gemaakte ontplofbare stoffen
2.17.1. Definities en algemene overwegingen
2.17.1.1. | Ongevoelig gemaakte ontplofbare stoffen zijn vaste of vloeibare ontplofbare stoffen of mengsels die zijn geflegmatiseerd om hun explosieve eigenschappen zodanig te onderdrukken dat er geen gevaar van massaexplosie is en dat zij niet te snel branden, waardoor zij niet in de gevarenklasse „Ontplofbare stoffen” hoeven worden ingedeeld (zie ook punt 2.1.4.1, derde alinea) ( 13 )
2.17.1.2. | Onder de gevarenklasse ontplofbare stoffen vallen: a) vaste ongevoelig gemaakte ontplofbare stoffen: ontplofbare stoffen en mengsels die met water of alcohol worden bevochtigd of met andere stoffen worden verdund tot een vast homogeen mengsel om hun explosieve eigenschappen te onderdrukken; OPMERKING: Ongevoeligmaking door vorming van hydraten van de stoffen is hierbij inbegrepen. b) vloeibare ongevoelig gemaakte ontplofbare stoffen: ontplofbare stoffen en mengsels die worden opgelost of in suspensie gebracht in water of een andere vloeistof om een homogeen vloeistofmengsel te vormen om hun explosieve eigenschappen te onderdrukken.
2.17.2. Indelingscriteria
2.17.2.1. | Ontplofbare stoffen die ongevoelig zijn gemaakt kunnen in deze klasse worden ingedeeld tenzij in die toestand: a) het de bedoeling is een praktisch explosief of pyrotechnisch effect te produceren; b) er een gevaar voor massa-explosie bestaat volgens testseries 6a) of 6b) of de gecorrigeerde brandsnelheid volgens de in deel V, deel 51.4 van de UN Recommendations on the Transport of Dangerous Goods beschreven brandsnelheidstest groter is dan 1 200 kg/min, of c) de exotherme ontledingsenergie lager is dan 300 J/g. NOOT 1: Stoffen of mengsels die in ongevoelig gemaakte staat voldoen aan criterium a) of b), worden ingedeeld als ontplofbare stoffen (zie afdeling 2.1). Stoffen of mengsels die voldoen aan criterium c), kunnen vallen binnen het toepassingsgebied van andere fysische gevarenklassen. NOOT 2: De exotherme ontledingsenergie kan worden geschat met een geschikte calorimetrische techniek (zie deel 20, onderafdeling 20.3.3.3, van deel II van de UN Recommendations on the Transport of Dangerous Goods, Manual of Tests and Criteria).
2.17.2.2. | Ongevoelig gemaakte ontplofbare stoffen worden in een van de vier categorieën van deze klasse ingedeeld en verpakt voor levering en gebruik op grond van de gecorrigeerde brandsnelheid (Ac), waarbij de brandsnelheid wordt bepaald aan de hand van de in deel V, onderafdeling 51.4, van de UN Recommendations on the Transport of Dangerous Goods, Manual of Tests and Criteria beschreven brandsnelheidstest „burning rate test (external fire)” volgens tabel 2.17.1: Tabel 2.17.1 Criteria voor ongevoelig gemaakte ontplofbare stoffen Categorie | Criteria 1 | Ongevoelig gemaakte ontplofbare stoffen met gecorrigeerde brandsnelheid (Ac) gelijk aan of groter dan 300 kg/min maar niet meer dan 1 200 kg/min 2 | Ongevoelig gemaakte ontplofbare stoffen met gecorrigeerde brandsnelheid (Ac) gelijk aan of groter dan 140 kg/min maar minder dan 300 kg/min 3 | Ongevoelig gemaakte ontplofbare stoffen met gecorrigeerde brandsnelheid (Ac) gelijk aan of groter dan 60 kg/min maar minder dan 140 kg/min 4 | Ongevoelig gemaakte ontplofbare stoffen met gecorrigeerde brandsnelheid (Ac) van minder dan 60 kg/min Noot 1: Ongevoelig gemaakte ontplofbare stoffen moeten zo worden voorbereid dat zij homogeen blijven en niet gaan scheiden tijdens normale opslag en verwerking, met name als zij door middel van bevochtiging ongevoelig zijn gemaakt. De fabrikant/leverancier moet daarom in het veiligheidsinformatieblad informatie verstrekken over de houdbaarheid en over manieren om de ongevoeligheid te verifiëren. Onder bepaalde omstandigheden kan het gehalte aan ongevoeligheidsagentia (bv. flegmatisator, bevochtigingsmiddel of behandeling) tijdens levering en gebruik afnemen, en kan het gevaar van de ongevoelig gemaakte ontplofbare stof toenemen. Bovendien moet het veiligheidsinformatieblad aanbevelingen bevatten voor het vermijden van het gevaar op brand, luchtdrukwerking of scherfwerking wanneer de stof of het mengsel niet voldoende ongevoelig gemaakt is. Noot 2: De explosieve eigenschappen van ongevoelig gemaakte ontplofbare stoffen worden bepaald aan de hand van testserie 2 van de UN Recommendations on the Transport of Dangerous Goods, Manual of Tests and Criteria, en worden vermeld op het veiligheidsinformatieblad. Noot 3: Wat opslag, levering en gebruik betreft, vallen ongevoelig gemaakte ontplofbare stoffen niet tevens onder afdelingen 2.1 (ontvlambare stoffen), 2.6 (ontvlambare vloeistoffen) en 2.7 (ontvlambare vaste stoffen).
2.17.3. Voorlichting over de gevaren
Voor vaste of vloeibare stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 2.17.2 vermelde etiketteringselementen gebruikt.
```

### eu-clp-regulation-1272-2008 p-8fe3897055308980fe61eea9 (cited by lk-bf284f5c-2b18-45f1-bf56-000000000001)

```text
Tabel 2.17.2
Etiketteringselementen voor ongevoelig gemaakte ontplofbare stoffen
| Categorie 1 | Categorie 2 | Categorie 3 | Categorie 4
GHS-pictogram | [image: image] | [image: image] | [image: image] | [image: image]
Signaalwoord | Gevaar | Gevaar | Waarschuwing | Waarschuwing
Gevarenaanduiding | H206: Gevaar voor brand, luchtdrukwerking of scherfwerking; toegenomen ontploffingsgevaar als de ongevoeligheidsagens wordt verminderd | H207: Gevaar voor brand of scherfwerking; toegenomen ontploffingsgevaar als de ongevoeligheidsagens wordt verminderd | H207: Gevaar voor brand of scherfwerking; toegenomen ontploffingsgevaar als de ongevoeligheidsagens wordt verminderd | H208: Gevaar voor brand; toegenomen ontploffingsgevaar als de ongevoeligheidsagens wordt verminderd
Veiligheidsaanbeveling Preventie | P210 P212 P230 P233 P280 | P210 P212 P230 P233 P280 | P210 P212 P230 P233 P280 | P210 P212 P230 P233 P280
Veiligheidsaanbevelingen i.v.m. reactie | P370+ P380+ P375 | P370+ P380+ P375 | P370+ P380+ P375 | P371+ P380 + P375
Veiligheidsaanbeveling i.v.m. opslag | P401 | P401 | P401 | P401
Veiligheidsaanbeveling i.v.m. verwijdering | P501 | P501 | P501 | P501
2.17.4. Aanvullende overwegingen bij de indeling
[image: image]
Tekst van het beeld
Nee
Is de exotherme ontledingsenergie minder dan 300 J/g ?
Ontplofbaar
subklasse 1.1
Ontplofbaar
subklasse 1.1
Gevarenklasse "Ontplofbare stoffen" (zie de criteria in punt 2.1)
```

### eu-clp-regulation-1272-2008 p-2372e2f90b6ff4e88ff1d0c6 (context by lk-bf284f5c-2b18-45f1-bf56-000000000001)

```text
Ja
Nee
Niet ingedeeld als ongevoelig gemaakte ontplofbare stof
Valt mogelijk binnen het toepassingsgebied van andere fysische gevarenklassen
Ja
Ja
Gevaar
Gevaar
Ja
Is het resultaat een massaexplosie?
Test 6(a), 6(b)
Bevat de stof/het mengsel een ontplofbare stof of mengsel die/dat is geflegmatiseerd om de ontplofbare eigenschappen te onderdrukken?
Is de stof/het mengsel vast of vloeibaar?
Nee
Ja
Nee
AC &gt; 1 200 kg/min?
Is het resultaat een massaexplosie?
Brandsnelheidstest
(deel V, onderafdeling 51.4)
```

### eu-clp-regulation-1272-2008 p-dba3a405b9ff10781e7da85b (context by lk-bf284f5c-2b18-45f1-bf56-000000000002)

```text
3.8.3.4.1. Wanneer er geen betrouwbare bewijzen of testgegevens voor het specifieke mengsel zijn en de extrapolatieprincipes niet voor de indeling kunnen worden toegepast, wordt de indeling van het mengsel gebaseerd op de indeling van de samenstellende stoffen. In dat geval wordt het mengsel zelf als toxisch voor specifieke (met name genoemde) doelorganen bij eenmalige blootstelling ingedeeld als ten minste één bestanddeel als toxisch voor specifieke doelorganen, categorie 1 of 2 (eenmalige blootstelling), is ingedeeld en ten minste in een hoeveelheid van de toepasselijke in tabel 3.8.3 vermelde algemene concentratiegrens voor respectievelijk categorie 1 of 2 in het mengsel aanwezig is.
▼B
3.8.3.4.2. Deze algemene concentratiegrenzen en de daaruit voortvloeiende indeling worden op passende wijze toegepast op stoffen toegepast die bij eenmalige blootstelling toxisch zijn voor specifieke doelorganen.
3.8.3.4.3. Mengsels worden onafhankelijk ingedeeld voor eenmalige of herhaalde blootstelling, of voor beide.
Tabel 3.8.3
Algemene concentratiegrenzen voor als toxisch voor specifieke doelorganen ingedeelde bestanddelen van een mengsel die bepalen of het mengsel bij categorie 1 of 2 wordt ingedeeld
Bestanddeel ingedeeld in: | Algemene concentratiegrenzen die bepalen of het mengsel wordt ingedeeld bij:
Categorie 1 | Categorie 2
Categorie 1 toxisch voor specifieke doelorganen | Concentratie ≥ 10 % | 1,0 % ≤ Concentratie < 10 %
Categorie 2 toxisch voor specifieke doelorganen | | Concentratie ≥ 10 % [(Noot 1)]
Noot 1:
Als een stof die toxisch is voor specifieke doelorganen van categorie 2 in een concentratie ≥ 1,0 % in het mengsel aanwezig is, dan moet op aanvraag een veiligheidsinformatieblad voor het mengsel beschikbaar zijn.
3.8.3.4.4. Wanneer toxische stoffen worden gecombineerd die meer dan een orgaansysteem aantasten, wordt zorgvuldig rekening gehouden met versterkende en synergistische interacties, omdat bepaalde stoffen bij een concentratie van minder dan 1 % toxiciteit voor doelorganen kunnen veroorzaken wanneer andere bestanddelen van het mengsel de toxische effecten ervan versterken.
3.8.3.4.5. Zorgvuldigheid wordt betracht bij de extrapolatie van de toxiciteit van een mengsel dat een of meer bestanddelen van categorie 3 bevat. Een algemene concentratiegrens van 20 % is passend; erkend moet echter worden dat deze concentratiegrens afhankelijk van de bestanddelen van categorie 3 hoger of lager kan zijn en dat sommige effecten, zoals irritatie van de luchtwegen, zich mogelijk niet onder een bepaalde concentratie voordoen, terwijl andere effecten, zoals een narcotische werking, zich wel onder deze grens van 20 % kunnen voordoen. Hierbij wordt gebruikgemaakt van de mening van deskundigen. ►M2 Irritatie van de luchtwegen en narcotische werking moeten afzonderlijk geëvalueerd worden aan de hand van de criteria in punt 3.8.2.2. Bij de indeling voor deze gevaren worden de bijdragen van de verschillende bestanddelen opgeteld, tenzij er aanwijzingen zijn dat de effecten niet additief zijn. ◄
▼M19
3.8.3.4.6. Indien voor ingrediënten van categorie 3 de somaanpak wordt gebruikt, zijn de „relevante bestanddelen” van een mengsel de bestanddelen die in concentraties ≥ 1 % (gewichtspercent voor vaste stoffen, vloeistoffen, stofdeeltjes, nevels en dampen; volumepercent voor gassen) aanwezig zijn, tenzij er redenen zijn om te vermoeden dat een bestanddeel dat in een concentratie < 1 % aanwezig is, toch relevant is bij indeling van het mengsel naar irritatie van de luchtwegen of narcotische werking.
▼B
3.8.4. Voorlichting over de gevaren
3.8.4.1. Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 3.8.4., vermelde etiketteringselementen gebruikt.
▼M4
```

### eu-clp-regulation-1272-2008 p-cea07afca17f0c50500d3a31 (cited by lk-bf284f5c-2b18-45f1-bf56-000000000002)

```text
Tabel 3.8.4.
Etiketteringselementen voor specifieke doelorgaantoxiciteit na eenmalige blootstelling
Indeling | Categorie 1 | Categorie 2 | Categorie 3
GHS-pictogrammen | [image: image] | [image: image] | [image: image]
Signaalwoord | Gevaar | Waarschuwing | Waarschuwing
Gevarenaanduiding | H370: Veroorzaakt schade aan organen (of alle betrokken organen vermelden indien bekend) (blootstellingsroute vermelden indien overtuigend bewezen is dat het gevaar bij andere blootstellingsroutes niet aanwezig is) | H371: Kan schade aan organen (of alle betrokken organen vermelden indien bekend) veroorzaken (blootstellingsroute vermelden indien overtuigend bewezen is dat het gevaar bij andere blootstellingsroutes niet aanwezig is) | H335: Kan irritatie van de luchtwegen veroorzaken, of H336: Kan slaperigheid of duizeligheid veroorzaken
Veiligheidsaanbevelingen i.v.m. preventie | P260 P264 P270 | P260 P264 P270 | P261 P271
Veiligheidsaanbevelingen i.v.m. reactie | P308 + P311 P321 | P308 + P311 | P304 + P340 P312
Veiligheidsaanbevelingen i.v.m. opslag | P405 | P405 | P403 + P233 P405
Veiligheidsaanbevelingen i.v.m. verwijdering | P501 | P501 | P501
▼B
3.9. Specifieke doelorgaantoxiciteit bij herhaalde blootstelling
3.9.1. Definities en algemene bepalingen
▼M19
3.9.1.1. Onder „specifieke doelorgaantoxiciteit bij herhaalde blootstelling” wordt verstaan specifieke toxische effecten op doelorganen die zich voordoen na herhaalde blootstelling aan een stof of mengsel. Hieronder vallen alle significante gezondheidseffecten die lichaamsfuncties kunnen aantasten, ongeacht of zij al dan niet omkeerbaar zijn en onmiddellijk en/of vertraagd optreden. Andere specifieke toxische effecten die specifiek behandeld zijn in de afdelingen 3.1 tot en met 3.8 en afdeling 3.10, vallen hier echter niet onder.
▼B
3.9.1.2. Indeling voor doelorgaantoxiciteit bij herhaalde blootstelling betekent dat een stof ►M2 of mengsel ◄ toxisch is voor specifieke doelorganen en derhalve bij blootgestelde mensen schadelijke gezondheidseffecten kan veroorzaken.
3.9.1.3. Onder deze schadelijke gezondheidseffecten vallen consistente, identificeerbare toxische effecten bij mensen, of toxicologisch significante, voor de gezondheid van de mens relevante verandering bij proefdieren die de functie of de morfologie van een weefsel of orgaan hebben aangetast of ernstige biochemische of hematologische veranderingen bij het organisme hebben veroorzaakt.
3.9.1.4. Bij de beoordeling wordt niet alleen rekening gehouden met significante veranderingen in één orgaan of biologisch systeem, maar ook met minder specifieke veranderingen van minder ernstige aard in verscheidene organen.
3.9.1.5. Specifieke doelorgaantoxiciteit kan optreden bij elke voor mensen relevante route, dat wil zeggen met name orale of dermale blootstelling of inademing.
```

### eu-clp-regulation-1272-2008 p-c1c902b8579efc06c042f9b6 (context by lk-bf284f5c-2b18-45f1-bf56-000000000002)

```text
3.9.1.6. Niet-letale toxische effecten die na eenmalige blootstelling zijn waargenomen, worden ingedeeld overeenkomstig punt 3.8 (Specifieke doelorgaantoxiciteit bij eenmalige blootstelling) en vallen niet onder punt 3.9.
3.9.2. Indelingscriteria voor stoffen
3.9.2.1. Stoffen worden voor specifieke doelorgaantoxiciteit bij herhaalde blootstelling ingedeeld op basis van de bewijskracht van alle beschikbare gegevens (zie punt 1.1.1), waarbij gebruik wordt gemaakt van de mening van deskundigen en van de aanbevolen richtwaarden, die rekening houden met de blootstellingsduur en de dosis/concentratie waarbij de effecten optreden (zie punt 3.9.2.9), en worden afhankelijk van de aard en de ernst van de waargenomen effecten in een van beide categorieën ondergebracht (zie tabel 3.9.1).
Tabel 3.9.1
Categorieën voor specifieke doelorgaantoxiciteit bij herhaalde blootstelling
Categorieën | Criteria
Categorie 1 | Stoffen die significante toxiciteit bij mensen hebben veroorzaakt of waarvan op grond van dierproefgegevens kan worden verondersteld dat zij significante toxiciteit bij mensen kunnen veroorzaken bij herhaalde blootstelling. Stoffen worden in categorie 1 voor doelorgaantoxiciteit bij herhaalde blootstelling ingedeeld op basis van: — betrouwbare gegevens van goede kwaliteit over gevallen bij mensen of afkomstig van epidemiologische studies; of — waarnemingen in passende dierproeven waaruit blijkt dat zich, over het algemeen bij lage blootstellingsconcentraties, significante en/of ernstige toxische effecten voordeden die voor de gezondheid van de mens van belang zijn. Hieronder worden richtwaarden voor doses/concentraties gegeven die bij het bepalen van de bewijskracht kunnen worden gebruikt (zie punt 3.9.2.9).
categorie 2 | Stoffen waarvan op grond van dierproefgegevens kan worden verondersteld dat zij schadelijk kunnen zijn voor de gezondheid van de mens bij herhaalde blootstelling. Stoffen worden in categorie 2 voor doelorgaantoxiciteit bij herhaalde blootstelling ingedeeld op basis van waarnemingen in passende dierproeven waaruit blijkt dat zich, over het algemeen bij matige blootstellingsconcentraties, significante toxische effecten voordeden die voor de gezondheid van de mens van belang zijn. Hieronder worden richtwaarden voor doses/concentraties gegeven om de indeling te vergemakkelijken (zie punt 3.9.2.9). In uitzonderlijke gevallen kunnen ook gegevens bij de mens worden gebruikt om een stof in categorie 2 in te delen (zie punt 3.9.2.6).
Noot:
Geprobeerd wordt te bepalen welk doelorgaan primair wordt aangetast en de stof dienovereenkomstig in te delen, bijvoorbeeld als levertoxische of neurotoxische stof. De gegevens worden nauwgezet geëvalueerd en zo mogelijk worden neveneffecten buitengesloten (zo kan een levertoxische stof neveneffecten in het zenuwstelsel of het maagdarmstelsel veroorzaken).
3.9.2.2. Vastgesteld wordt langs welke blootstellingsroute(s) de ingedeelde stof schade veroorzaakt.
3.9.2.3. De indeling vindt plaats op basis van de bewijskracht van alle beschikbare gegevens, waarbij gebruik wordt gemaakt van de mening van deskundigen (zie punt 1.1.1) en de onderstaande richtsnoeren.
3.9.2.4. Van alle gegevens, waaronder gegevens over incidenten bij mensen, epidemiologische studies en dierproeven, wordt de bewijskracht bepaald (zie punt 1.1.1) om toxische effecten op specifieke doelorganen te onderbouwen die indeling noodzakelijk maken. Deze gegevens worden ontleend aan het aanzienlijke toxicologische gegevensbestand dat de industrie in de loop der jaren heeft opgebouwd. De evaluatie wordt gebaseerd op alle bestaande gegevens, met inbegrip van collegiaal getoetste gepubliceerde studies en aanvullende aanvaardbare gegevens.
3.9.2.5. De informatie die voor de evaluatie van de specifieke doelorgaantoxiciteit nodig is, betreft herhaalde blootstelling van mensen (bv. thuis, op het werk of via het milieu) of is afkomstig van dierproeven. De standaarddierproeven bij ratten of muizen die deze informatie opleveren, zijn studies met een duur van 28 dagen, 90 dagen of de volledige levensduur (maximaal 2 jaar), die hematologisch, klinisch-chemisch en gedetailleerd macro- en microscopisch onderzoek omvatten, waarmee de toxische effecten op de doelweefsels/-organen kunnen worden vastgesteld. Indien gegevens van op andere diersoorten uitgevoerde studies met herhaalde toediening beschikbaar zijn, worden die eveneens gebruikt. Andere studies met langdurige blootstelling, bijvoorbeeld in verband met kankerverwekkendheid, neurotoxiciteit of voortplantingstoxiciteit, kunnen ook bewijzen van specifieke doelorgaantoxiciteit opleveren die bij de beoordeling van de indeling kunnen worden gebruikt.
3.9.2.6. In uitzonderlijke gevallen is het passend bepaalde stoffen waarvoor specifieke doelorgaantoxiciteit blijkt uit gegevens bij de mens, op basis van de mening van deskundigen in categorie 2 in te delen:
a) wanneer de bewijskracht van de gegevens bij de mens onvoldoende is voor indeling in categorie 1; en/of
b) op grond van de aard en ernst van de effecten.
Bij de indeling wordt geen rekening gehouden met de doses/concentraties bij mensen en de eventueel beschikbare dierproefgegevens moeten consistent zijn met de indeling in categorie 2. Met andere woorden, als tevens dierproefgegevens over de stof beschikbaar zijn die indeling in categorie 1 rechtvaardigen, wordt de stof in categorie 1 ingedeeld.
3.9.2.7. Effecten die de indeling voor specifieke doelorgaantoxiciteit bij herhaalde blootstelling kunnen ondersteunen
3.9.2.7.1. De indeling wordt ondersteund door betrouwbare bewijzen die aantonen dat herhaalde blootstelling aan de stof een consistent en identificeerbaar toxisch effect veroorzaakt.
```

### eu-clp-regulation-1272-2008 p-fdde5280676a246e50af76aa (cited by lk-bf284f5c-2b18-45f1-bf56-000000000004)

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

### eu-clp-regulation-1272-2008 p-4be11a0cf21bf10898bda2e7 (context by lk-bf284f5c-2b18-45f1-bf56-000000000004)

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

### eu-clp-regulation-1272-2008 p-6fff5263bc2b08756e7764de (cited by lk-bf284f5c-2b18-45f1-bf56-000000000006)

```text
| HR | Ne prskati u otvoreni plamen ili drugi izvor paljenja.
▼B
| IT | Non vaporizzare su una fiamma libera o altra fonte di accensione.
| LV | Neizsmidzināt uz atklātas uguns vai citiem aizdegšanās avotiem.
| LT | Nepurkšti į atvirą liepsną arba kitus degimo šaltinius.
| HU | Tilos nyílt lángra vagy más gyújtóforrásra permetezni.
| MT | Tisprejjax fuq fjamma mikxufa jew sors ieħor li jaqbad.
| NL | Niet in een open vuur of op andere ontstekingsbronnen spuiten.
| PL | Nie rozpylać nad otwartym ogniem lub innym źródłem zapłonu.
| PT | Não pulverizar sobre chama aberta ou outra fonte de ignição.
| RO | Nu pulverizați deasupra unei flăcări deschise sau unei alte surse de aprindere.
| SK | Nestriekajte na otvorený oheň ani iný zdroj zapálenia.
| SL | Ne pršiti proti odprtemu ognju ali drugemu viru vžiga.
| FI | Ei saa suihkuttaa avotuleen tai muuhun sytytyslähteeseen.
| SV | Spreja inte över öppen låga eller andra antändningskällor.
▼M19
P212 | Language
| BG | Да се избягва нагряване в затворено пространство или понижаване на съдържанието на десенсибилизиращия агент.
| ES | Evitar el calentamiento en condiciones de aislamiento o la reducción del agente insensibilizante.
| CS | Zamezte zahřívání v uzavřeném obalu nebo snížení objemu znecitlivujícího prostředku.
```

### eu-clp-regulation-1272-2008 p-32096663bd6cb37ff2541aa3 (cited by lk-bf284f5c-2b18-45f1-bf56-000000000006)

```text
| DA | Undgå opvarmning under indeslutning eller reduktion af det desensibiliserende middel.
| DE | Erhitzen unter Einschluss und Reduzierung des Desensibilisierungsmittels vermeiden.
| ET | Vältida suletuna kuumutamist ja desensibilisaatori vähenemist.
| EL | Να αποφεύγεται η θέρμανση σε περιορισμένο χώρο και η μείωση του παράγοντα απευαισθητοποίησης.
| EN | Avoid heating under confinement or reduction of the desensitising agent.
| FR | Éviter d'échauffer en milieu confiné ou en cas de diminution de la quantité d'agent désensibilisateur.
| GA | Seachain an téamh i limistéar iata nó i gcás laghdú ar an dí-íogróir.
| HR | Izbjegavati zagrijavanje u zatvorenom prostoru ili smanjenje udjela desenzitirajućeg agensa.
| IT | Evitare di riscaldare sotto confinamento o di ridurre l'agente desensibilizzante.
| LV | Nepieļaut karsēšanu slēgtā vidē vai desensibilizējošā aģenta daudzuma samazināšanos.
| LT | Vengti kaitimo uždaroje talpykloje arba desensibilizacijos veiksnio poveikio sumažėjimo.
| HU | Kerülje a hevítést zárt térben vagy a deszenzibilizáló szer mennyiségének csökkenése esetén.
| MT | Evita t-tisħin fil-magħluq jew it-tnaqqis tal-aġenti disensitizzanti.
| NL | Vermijd verwarming onder opsluiting of vermindering van de ongevoeligheidsagens.
| PL | Unikać ogrzewania pod zamknięciem lub w sytuacji zmniejszonej zawartości środka odczulającego.
| PT | Evitar o aquecimento em ambiente fechado ou a redução do agente dessensibilizado.
| RO | A se evita încălzirea în mediu confinat sau în caz de scădere a agentului de desensibilizare.
| SK | Zabráňte zahrievaniu v ohraničenom priestore alebo zníženiu obsahu desenzibilizačného činidla.
| SL | Izogibati se segrevanju v zaprtem prostoru ali zmanjšanju vsebnosti desenzibilizatorja.
| FI | Vältettävä kuumentamista suljetussa astiassa tai flegmatointiaineen vähentämistä.
```

### eu-clp-regulation-1272-2008 p-39562b6c55788ce061ce5393 (context by lk-bf284f5c-2b18-45f1-bf56-000000000006)

```text
| SV | Undvik uppvärmning i sluten behållare eller reducering av det okänsliggörande ämnet.
▼M12
P220 | Taal
| BG | Да се държи далеч от облекло и други горими материали.
| ES | Mantener alejado de la ropa y otros materiales combustibles.
| CS | Uchovávejte odděleně od oděvů a jiných hořlavých materiálů.
| DA | Holdes væk fra beklædningsgenstande og andre brændbare materialer.
| DE | Von Kleidung und anderen brennbaren Materialien fernhalten.
| ET | Hoida eemal rõivastest ja muust süttivast materjalist.
| EL | Να φυλάσσεται μακριά από ενδύματα και άλλα καύσιμα υλικά.
| EN | Keep away from clothing and other combustible materials.
| FR | Tenir à l'écart des vêtements et d'autres matières combustibles.
| GA | Coimeád glan ar éadaí agus ar ábhair indóite eile.
| HR | Čuvati odvojeno od odjeće i drugih zapaljivih materijala.
| IT | Tenere lontano da indumenti e altri materiali combustibili.
| LV | Nepieļaut saskari ar apģērbu un citiem uzliesmojošiem materiāliem.
| LT | Laikyti atokiau nuo drabužių bei kitų degiųjų medžiagų.
| HU | Ruhától és más éghető anyagoktól távol tartandó.
| MT | Żomm 'il bogħod mill-ħwejjeġ u materjali oħra li jaqbdu.
| NL | Verwijderd houden van kleding en andere brandbare materialen.
```

### eu-clp-regulation-1272-2008 p-36376c8a58ced8d274f3ebda (context by lk-bf284f5c-2b18-45f1-bf56-000000000006)

```text
| PL | Przechowywać z dala od źródeł ciepła, gorących powierzchni, źródeł iskrzenia, otwartego ognia i innych źródeł zapłonu. Nie palić.
| PT | Manter afastado do calor, superfícies quentes, faísca, chama aberta e outras fontes de ignição. Não fumar.
| RO | A se păstra departe de surse de căldură, suprafețe fierbinți, scântei, flăcări și alte surse de aprindere. Fumatul interzis.
| SK | Uchovávajte mimo dosahu tepla, horúcich povrchov, iskier, otvoreného ohňa a iných zdrojov zapálenia. Nefajčite.
| SL | Hraniti ločeno od vročine, vročih površin, isker, odprtega ognja in drugih virov vžiga. Kajenje prepovedano.
| FI | Suojaa lämmöltä, kuumilta pinnoilta, kipinöiltä, avotulelta ja muilta sytytyslähteiltä. Tupakointi kielletty.
| SV | Får inte utsättas för värme, heta ytor, gnistor, öppen låga eller andra antändningskällor. Rökning förbjuden.
▼B
P211 | Taal
| BG | Да не се пръска към открит пламък или друг източник на запалване.
| ES | No pulverizar sobre una llama abierta u otra fuente de ignición.
| CS | Nestříkejte do otevřeného ohně nebo jiných zdrojů zapálení.
| DA | Spray ikke mod åben ild eller andre antændelseskilder.
| DE | Nicht gegen offene Flamme oder andere Zündquelle sprühen.
| ET | Mitte pihustada leekidesse või muusse süüteallikasse.
| EL | Μην ψεκάζετε κοντά σε γυμνή φλόγα ή άλλη πηγή ανάφλεξης.
| EN | Do not spray on an open flame or other ignition source.
| FR | Ne pas vaporiser sur une flamme nue ou sur toute autre source d’ignition.
| GA | Ná spraeáil ar lasair gan chosaint ná ar fhoinse eile adhainte.
▼M5
```

### eu-clp-regulation-1272-2008 p-7c946bf293af6800b68d8551 (cited by lk-bf284f5c-2b18-45f1-bf56-000000000006)

```text
Ontvlambare gassen (afdeling 2.2) | 1A, 1B, 2
Aerosolen (afdeling 2.3) | 1, 2, 3
Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3
Ontvlambare vaste stoffen (afdeling 2.7) | 1, 2
Zelfontledende stoffen en mengsels (afdeling 2.8) | Typen A, B, C, D, E, F
Pyrofore vloeistoffen (afdeling 2.9) | 1
Pyrofore vaste stoffen (afdeling 2.10) | 1
Oxiderende vloeistoffen (afdeling 2.13) | 1, 2, 3
Oxiderende vaste stoffen (afdeling 2.14) | 1, 2, 3
Organische peroxiden (afdeling 2.15) | Typen A, B, C, D, E, F
Ongevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 1, 2, 3, 4
▼M4
P211 | Niet in open vuur of op andere ontstekingsbronnen spuiten. | Aerosolen (sectie 2.3) | 1, 2
▼M19
P212 | Vermijd verwarming onder opsluiting of vermindering van de ongevoeligheidsagens. | Ongevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 1, 2, 3, 4
▼M12
P220 | Verwijderd houden van kleding en andere brandbare materialen. | Oxiderende gassen (afdeling 2.4) | 1
Oxiderende vloeistoffen (afdeling 2.13) | 1, 2, 3
Oxiderende vaste stoffen (afdeling 2.14) | 1, 2, 3
▼M12 —————
```

### eu-clp-regulation-1272-2008 p-ca1832bf6e0daeaaa5becd1f (context by lk-bf284f5c-2b18-45f1-bf56-000000000006)

```text
▼M19
P222 | Blootstelling aan lucht vermijden. | Ontvlambare gassen (afdeling 2.2) | Pyrofore gassen | — als het benadrukken van de gevarenaanduiding nodig wordt geacht.
Pyrofore vloeistoffen (afdeling 2.9) | 1
Pyrofore vaste stoffen (afdeling 2.10) | 1
▼M12
P223 | Contact met water vermijden. | Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2 | — als het benadrukken van de gevarenaanduiding nodig wordt geacht
▼M19
P230 | Vochtig houden met ... | Ontplofbare stoffen (afdeling 2.1) | Subklassen 1.1, 1.2, 1.3 en 1.5 | De fabrikant/leverancier moet geschikt materiaal specificeren — voor stoffen en mengsels die zijn bevochtigd, verdund, opgelost of gesuspendeerd met een flegmatisator om hun explosieve eigenschappen te onderdrukken
Ongevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 1, 2, 3, 4 | De fabrikant/leverancier moet geschikt materiaal specificeren
▼M12
P231 | Inhoud onder inert gas/… gebruiken en bewaren. | Pyrofore vloeistoffen (afdeling 2.9) | 1 | …Geschikt(e) vloeistof of gas door fabrikant/leverancier te specificeren, indien „inert gas” niet van toepassing is.
Pyrofore vaste stoffen (afdeling 2.10) | 1
Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2, 3 | — indien de stof of het mengsel gemakkelijk reageert met het vocht in de lucht. …Geschikt(e) vloeistof of gas door fabrikant/leverancier te specificeren, indien „inert gas” niet van toepassing is.
▼B
P232 | Tegen vocht beschermen. | Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2, 3
▼M19
P233 | In goed gesloten verpakking bewaren. | Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3 | — als de vloeistof vluchtig is en er daardoor een ontplofbare omgeving kan ontstaan
Pyrofore vloeistoffen (afdeling 2.9) | 1
Pyrofore vaste stoffen (afdeling 2.10) | 1
Ongevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 1, 2, 3, 4
```

### eu-clp-regulation-1272-2008 p-3a6d5e031295d00f09a6ddc4 (context by lk-bf284f5c-2b18-45f1-bf56-000000000007)

```text
| SL | Gasiti z večje razdalje zaradi nevarnosti eksplozije.
| FI | Sammuta palo etäältä räjähdysvaaran takia.
| SV | Bekämpa branden på avstånd på grund av explosionsrisken.
P376 | Taal
| BG | Спрете теча, ако е безопасно.
| ES | Detener la fuga, si no hay peligro en hacerlo.
| CS | Zastavte únik, můžete-li tak učinit bez rizika.
| DA | Stands lækagen, hvis dette er sikkert.
| DE | Undichtigkeit beseitigen, wenn gefahrlos möglich.
| ET | Leke peatada, kui seda on võimalik teha ohutult.
| EL | Σταματήστε τη διαρροή, εφόσον δεν υπάρχει κίνδυνος.
| EN | Stop leak if safe to do so.
| FR | Obturer la fuite si cela peut se faire sans danger.
| GA | Cuir stop leis an sceitheadh má tá sé sábháilte é sin a dhéanamh.
▼M5
| HR | Ako je sigurno, zaustaviti istjecanje.
▼B
| IT | Bloccare la perdita se non c’è pericolo.
| LV | Apstādināt noplūdi, ja to var izdarīt drošā veidā.
| LT | Sustabdyti nuotėkį, jeigu galima saugiai tai padaryti.
```

### eu-clp-regulation-1272-2008 p-031de7e92e38c98ccdaa4db1 (cited by lk-bf284f5c-2b18-45f1-bf56-000000000007)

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

### eu-clp-regulation-1272-2008 p-c80f6d410add0d2bf97c736c (context by lk-bf284f5c-2b18-45f1-bf56-000000000007)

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

