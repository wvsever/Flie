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
  "seconds": 10.0,
  "detail": "run by the remote factory executor at 726c20695c3f1d61bc45541da464e5dbe41ed2e1"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.3,
  "detail": "run by the remote factory executor at 726c20695c3f1d61bc45541da464e5dbe41ed2e1"
 }
]
```

## lk-f52c9128-6e8d-4c45-8847-1da915c0bb07

- inputSha256: `25308542dec110ce27e006882fe7334715a73a506e9d71fd2fb6761a54300060`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-f1967d9ff5385049f5cbd53a (context), eu-reach-regulation-1907-2006/p-32d749ff62005a73ad427020 (cited), eu-reach-regulation-1907-2006/p-f29fffdd246ff3ce5bafc743 (context), eu-reach-regulation-1907-2006/p-68ce7d4b9541d89bf537a728 (context), eu-reach-regulation-1907-2006/p-8cca7611dc25f0337878d39b (cited), eu-reach-regulation-1907-2006/p-060a4a4a72f8f00eeb732569 (context), eu-reach-regulation-1907-2006/p-bed4ea6bff2eabf9d0d47c4e (context), eu-reach-regulation-1907-2006/p-2f0deba64ba7d009ad29073c (cited), eu-reach-regulation-1907-2006/p-fcb72f4013916f2e350f5bdb (cited), eu-reach-regulation-1907-2006/p-106710999fcf41d45aa88ed5 (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (cited), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f52c9128-6e8d-4c45-8847-1da915c0bb07","kind":"reference","title":"REACH Annex XVII, Appendix 1 (entry 28, carcinogenic substances, category 1A) lists acid-treated heavy paraffinic petroleum base oil, CAS 64742-20-7","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-32d749ff62005a73ad427020","quote":"Destillaten (aardolie), zuurbehandelde zware paraffinehoudende; niet of licht geraffineerde basisolie"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-32d749ff62005a73ad427020","quote":"649-056-00-3"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-32d749ff62005a73ad427020","quote":"265-119-4"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-32d749ff62005a73ad427020","quote":"64742-20-7"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-32d749ff62005a73ad427020","quote":"Destillaten (aardolie), zuurbehandelde zware paraffinehoudende; niet of licht geraffineerde basisolie\n(Een complexe verzameling koolwaterstoffen die wordt verkregen als het raffinaat uit een zwavelzuurbehandelingsproces. Bestaat voornamelijk uit verzadigde koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit die minstens 19 10-6 m2.s-1 is bij 40 °C.)\n649-056-00-3\n265-119-4\n64742-20-7"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-8cca7611dc25f0337878d39b","quote":"Aanhangsel 1\n▼M61\nVermelding 28 — Kankerverwekkende stoffen: categorie 1A"},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2f0deba64ba7d009ad29073c","quote":"28. Stoffen die in bijlage VI, deel 3, van Verordening (EG) nr. 1272/2008 als kankerverwekkende stof van categorie 1A of 1B zijn ingedeeld en in respectievelijk aanhangsel 1 of 2 zijn opgenomen."},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2f0deba64ba7d009ad29073c","quote":"1. Mogen niet in de handel worden gebracht of worden gebruikt:\n— als stof,\n— als bestanddeel van andere stoffen, of\n— in mengsels,\nvoor levering aan het grote publiek, in afzonderlijke concentraties gelijk aan of groter dan:\n— hetzij de in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 vastgestelde desbetreffende specifieke concentratiegrens,\n►M3\n— hetzij de in deel 3 van bijlage I bij Verordening (EG) nr. 1272/2008 vastgestelde desbetreffende algemene concentratiegrens."},{"id":"e9","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2f0deba64ba7d009ad29073c","quote":"Onverminderd de toepassing van andere communautaire bepalingen inzake de indeling, verpakking en etikettering van stoffen en mengsels zorgen de leveranciers er vóór het in de handel brengen voor dat op de verpakking van dergelijke stoffen en mengsels zichtbaar, leesbaar en onuitwisbaar het volgende wordt vermeld:"},{"id":"e10","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-fcb72f4013916f2e350f5bdb","quote":"„Uitsluitend voor gebruik door professionele gebruiker”."},{"id":"e11","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-fcb72f4013916f2e350f5bdb","quote":"2. Punt 1 is echter niet van toepassing op:\na) geneesmiddelen voor menselijk of diergeneeskundig gebruik in de zin van Richtlijn 2001/82/EG en Richtlijn 2001/83/EG;\nb) cosmetische producten in de zin van Richtlijn 76/768/EEG;\nc) de volgende brandstoffen en olieproducten:\n— brandstoffen als bedoeld in Richtlijn 98/70/EG,\n— derivaten van minerale oliën, bestemd voor gebruik als brandstof in mobiele of vaste verbrandingsinstallaties,\n— brandstoffen die in een gesloten systeem worden verkocht (bijvoorbeeld flessen vloeibaar gas);\n►M3\nd) kunstschilderverven die onder Verordening (EG) nr. 1272/2008 vallen; ◄ ►M14\ne) de in aanhangsel 11, kolom 1, vermelde stoffen voor de in kolom 2 van dat aanhangsel vermelde toepassingen. Indien in kolom 2 van aanhangsel 11 een datum wordt vermeld, geldt de afwijking tot en met die datum; ◄ ►M61\nf) hulpmiddelen die onder Verordening (EU) 2017/745 vallen."},{"id":"e12","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-cbffb5f457b22c7c3009a9e7","quote":"22.06.2026"}],"actor":{"text":"Anyone checking whether a substance is listed. The entry 28 restriction itself addresses those who place the substance on the market or use it for supply to the general public, and its labelling duty addresses suppliers.","evidenceIds":["e5","e8","e9"]},"action":{"text":"The table of Appendix 1 lists this substance under index 649-056-00-3, EC 265-119-4 and CAS 64742-20-7. Appendix 1 belongs to entry 28: carcinogenic substances, category 1A.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"The listing has effect through entry 28 point 1: the substance may not be placed on the market or used, as a substance, as a constituent of other substances or in mixtures, for supply to the general public in an individual concentration at or above the relevant specific or general concentration limit of Regulation (EC) No 1272/2008.","evidenceIds":["e7","e8"]},{"text":"Suppliers must ensure before placing on the market that the packaging of such substances and mixtures is visibly, legibly and indelibly marked \"Uitsluitend voor gebruik door professionele gebruiker\" (for professional users only).","evidenceIds":["e9","e10"]}],"exceptions":[{"text":"Entry 28 point 1 does not apply to: medicinal products for human or veterinary use; cosmetic products; motor fuels under Directive 98/70/EC, mineral oil products intended as fuel in mobile or fixed combustion plants, and fuels sold in closed systems; artists' paints covered by Regulation (EC) No 1272/2008; substances for the uses listed in Appendix 11, until the date given there; and devices covered by Regulation (EU) 2017/745.","evidenceIds":["e11"]}],"limitations":["Identity evidence only. A match does not establish that a specific product contains the substance, or its concentration. Entry 28 point 1 is limited to supply to the general public: it is not a universal ban, not a restriction on articles and not a permission for professional use. The applicable concentration limit, classification and safety data sheet must be checked for the actual product.","The archived row shows no note. The note L qualification that applies to other petroleum entries must not be applied to this one.","Archived Dutch consolidated wording only (REACH and CLP); verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-22","evidenceIds":["e12"],"note":"Date of the archived EUR-Lex consolidation of the REACH Regulation (22 June 2026), so the entry 28 listing in Annex XVII and its appendix applies in this wording from this day at the latest. The text carries marks of earlier amendments and an earlier start is likely, but the start clauses of the amending regulations are not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f52c9128-6e8d-4c45-8847-1da915c0bb08

- inputSha256: `cd1960658eaa60636cd0c06d2a6317bb6a1627071bb94de2353920e20ed70165`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-32d749ff62005a73ad427020 (context), eu-reach-regulation-1907-2006/p-f29fffdd246ff3ce5bafc743 (cited), eu-reach-regulation-1907-2006/p-804d56b616c05a832817d66c (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (cited), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f52c9128-6e8d-4c45-8847-1da915c0bb08","kind":"reference","title":"REACH Annex XVII substance identity: Chemically neutralized heavy naphthenic base oil","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f29fffdd246ff3ce5bafc743","quote":"Destillaten (aardolie), chemisch geneutraliseerde zware nafteenhoudende; niet of licht geraffineerde basisolie"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f29fffdd246ff3ce5bafc743","quote":"649-060-00-5"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f29fffdd246ff3ce5bafc743","quote":"265-135-1"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f29fffdd246ff3ce5bafc743","quote":"64742-34-3"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-cbffb5f457b22c7c3009a9e7","quote":"22.06.2026"}],"actor":{"text":"Actor assessing chemical identity for procurement or classification.","evidenceIds":["e1"]},"action":{"text":"Match the archived substance entry by name and identifiers: index 649-060-00-5, EC 265-135-1, CAS 64742-34-3.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Identity reference only. Confirm the governing appendix, classification, concentration limits, applicable notes and derogations before deriving a restriction. An identity match alone does not establish product composition, prohibition or permission for professional use.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-22","evidenceIds":["e5"],"note":"Date of the archived EUR-Lex consolidation of the REACH Regulation (22 June 2026), so the entry 28 listing in Annex XVII and its appendix applies in this wording from this day at the latest. The text carries marks of earlier amendments and an earlier start is likely, but the start clauses of the amending regulations are not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f52c9128-6e8d-4c45-8847-1da915c0bb09

- inputSha256: `459c7cd58d08008e3a8806d3ac87669fac46a20bbacc71cce84115b5148f4396`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-c36ff17f3850c8b3ed873315 (cited), eu-reach-regulation-1907-2006/p-c7f2a5171df9677d542430ac (cited), eu-reach-regulation-1907-2006/p-259d41c2948c8db7450f4aa7 (context), eu-reach-regulation-1907-2006/p-e9e0b7ecdd4cefffaad70803 (context), eu-reach-regulation-1907-2006/p-bed4ea6bff2eabf9d0d47c4e (context), eu-reach-regulation-1907-2006/p-2f0deba64ba7d009ad29073c (cited), eu-reach-regulation-1907-2006/p-fcb72f4013916f2e350f5bdb (cited), eu-reach-regulation-1907-2006/p-106710999fcf41d45aa88ed5 (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (cited), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f52c9128-6e8d-4c45-8847-1da915c0bb09","kind":"reference","title":"REACH Annex XVII, Appendix 2 (entry 28, carcinogenic substances, category 1B) lists beryllium oxide, CAS 1304-56-9","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c7f2a5171df9677d542430ac","quote":"Berylliumoxide"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c7f2a5171df9677d542430ac","quote":"004-003-00-8"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c7f2a5171df9677d542430ac","quote":"215-133-1"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c7f2a5171df9677d542430ac","quote":"1304-56-9"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c7f2a5171df9677d542430ac","quote":"Berylliumoxide\n004-003-00-8\n215-133-1\n1304-56-9"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c36ff17f3850c8b3ed873315","quote":"Aanhangsel 2\n▼M61\nVermelding 28 — Kankerverwekkende stoffen: categorie 1B"},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2f0deba64ba7d009ad29073c","quote":"28. Stoffen die in bijlage VI, deel 3, van Verordening (EG) nr. 1272/2008 als kankerverwekkende stof van categorie 1A of 1B zijn ingedeeld en in respectievelijk aanhangsel 1 of 2 zijn opgenomen."},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2f0deba64ba7d009ad29073c","quote":"1. Mogen niet in de handel worden gebracht of worden gebruikt:\n— als stof,\n— als bestanddeel van andere stoffen, of\n— in mengsels,\nvoor levering aan het grote publiek, in afzonderlijke concentraties gelijk aan of groter dan:\n— hetzij de in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 vastgestelde desbetreffende specifieke concentratiegrens,\n►M3\n— hetzij de in deel 3 van bijlage I bij Verordening (EG) nr. 1272/2008 vastgestelde desbetreffende algemene concentratiegrens."},{"id":"e9","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2f0deba64ba7d009ad29073c","quote":"Onverminderd de toepassing van andere communautaire bepalingen inzake de indeling, verpakking en etikettering van stoffen en mengsels zorgen de leveranciers er vóór het in de handel brengen voor dat op de verpakking van dergelijke stoffen en mengsels zichtbaar, leesbaar en onuitwisbaar het volgende wordt vermeld:"},{"id":"e10","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-fcb72f4013916f2e350f5bdb","quote":"„Uitsluitend voor gebruik door professionele gebruiker”."},{"id":"e11","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-fcb72f4013916f2e350f5bdb","quote":"2. Punt 1 is echter niet van toepassing op:\na) geneesmiddelen voor menselijk of diergeneeskundig gebruik in de zin van Richtlijn 2001/82/EG en Richtlijn 2001/83/EG;\nb) cosmetische producten in de zin van Richtlijn 76/768/EEG;\nc) de volgende brandstoffen en olieproducten:\n— brandstoffen als bedoeld in Richtlijn 98/70/EG,\n— derivaten van minerale oliën, bestemd voor gebruik als brandstof in mobiele of vaste verbrandingsinstallaties,\n— brandstoffen die in een gesloten systeem worden verkocht (bijvoorbeeld flessen vloeibaar gas);\n►M3\nd) kunstschilderverven die onder Verordening (EG) nr. 1272/2008 vallen; ◄ ►M14\ne) de in aanhangsel 11, kolom 1, vermelde stoffen voor de in kolom 2 van dat aanhangsel vermelde toepassingen. Indien in kolom 2 van aanhangsel 11 een datum wordt vermeld, geldt de afwijking tot en met die datum; ◄ ►M61\nf) hulpmiddelen die onder Verordening (EU) 2017/745 vallen."},{"id":"e12","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-cbffb5f457b22c7c3009a9e7","quote":"22.06.2026"}],"actor":{"text":"Anyone checking whether a substance is listed. The entry 28 restriction itself addresses those who place the substance on the market or use it for supply to the general public, and its labelling duty addresses suppliers.","evidenceIds":["e5","e8","e9"]},"action":{"text":"The table of Appendix 2 lists this substance under index 004-003-00-8, EC 215-133-1 and CAS 1304-56-9. Appendix 2 belongs to entry 28: carcinogenic substances, category 1B.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"The listing has effect through entry 28 point 1: the substance may not be placed on the market or used, as a substance, as a constituent of other substances or in mixtures, for supply to the general public in an individual concentration at or above the relevant specific or general concentration limit of Regulation (EC) No 1272/2008.","evidenceIds":["e7","e8"]},{"text":"Suppliers must ensure before placing on the market that the packaging of such substances and mixtures is visibly, legibly and indelibly marked \"Uitsluitend voor gebruik door professionele gebruiker\" (for professional users only).","evidenceIds":["e9","e10"]}],"exceptions":[{"text":"Entry 28 point 1 does not apply to: medicinal products for human or veterinary use; cosmetic products; motor fuels under Directive 98/70/EC, mineral oil products intended as fuel in mobile or fixed combustion plants, and fuels sold in closed systems; artists' paints covered by Regulation (EC) No 1272/2008; substances for the uses listed in Appendix 11, until the date given there; and devices covered by Regulation (EU) 2017/745.","evidenceIds":["e11"]}],"limitations":["Identity evidence only. A match does not establish that a specific product contains the substance, or its concentration. Entry 28 point 1 is limited to supply to the general public: it is not a universal ban, not a restriction on articles and not a permission for professional use. The applicable concentration limit, classification and safety data sheet must be checked for the actual product.","Archived Dutch consolidated wording only (REACH and CLP); verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-22","evidenceIds":["e12"],"note":"Date of the archived EUR-Lex consolidation of the REACH Regulation (22 June 2026), so the entry 28 listing in Annex XVII and its appendix applies in this wording from this day at the latest. The text carries marks of earlier amendments and an earlier start is likely, but the start clauses of the amending regulations are not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f52c9128-6e8d-4c45-8847-1da915c0bb10

- inputSha256: `95286d515e31f188747c37f7f64fb97897450ad7ddc90bddddac616d7e9ee053`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-630908fe656cfc28f83af993 (context), eu-reach-regulation-1907-2006/p-936677fa0105997b51203488 (cited), eu-reach-regulation-1907-2006/p-4a5d4412d336e7df78357fbe (context), eu-reach-regulation-1907-2006/p-e9e0b7ecdd4cefffaad70803 (context), eu-reach-regulation-1907-2006/p-c36ff17f3850c8b3ed873315 (cited), eu-reach-regulation-1907-2006/p-c7f2a5171df9677d542430ac (context), eu-reach-regulation-1907-2006/p-bed4ea6bff2eabf9d0d47c4e (context), eu-reach-regulation-1907-2006/p-2f0deba64ba7d009ad29073c (cited), eu-reach-regulation-1907-2006/p-fcb72f4013916f2e350f5bdb (cited), eu-reach-regulation-1907-2006/p-106710999fcf41d45aa88ed5 (context), eu-reach-regulation-1907-2006/p-2399c27e59ca3d5809a82f23 (context), eu-reach-regulation-1907-2006/p-94ac4500d1d9125217be0072 (cited), eu-reach-regulation-1907-2006/p-f3207fa3663a32a40df6ee91 (context), eu-reach-regulation-1907-2006/p-dab95ad580a7c6765e4b71fd (context), eu-reach-regulation-1907-2006/p-bf7f32856e988350df6d8149 (cited), eu-reach-regulation-1907-2006/p-c7992d1ccb61992838ce131f (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (cited), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f52c9128-6e8d-4c45-8847-1da915c0bb10","kind":"reference","title":"REACH Annex XVII, Appendix 2 (entry 28, carcinogenic substances, category 1B) lists strontium chromate, CAS 7789-06-2","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-936677fa0105997b51203488","quote":"Strontiumchromaat"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-936677fa0105997b51203488","quote":"024-009-00-4"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-936677fa0105997b51203488","quote":"232-142-6"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-936677fa0105997b51203488","quote":"7789-06-2"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-936677fa0105997b51203488","quote":"Strontiumchromaat\n024-009-00-4\n232-142-6\n7789-06-2"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c36ff17f3850c8b3ed873315","quote":"Aanhangsel 2\n▼M61\nVermelding 28 — Kankerverwekkende stoffen: categorie 1B"},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2f0deba64ba7d009ad29073c","quote":"28. Stoffen die in bijlage VI, deel 3, van Verordening (EG) nr. 1272/2008 als kankerverwekkende stof van categorie 1A of 1B zijn ingedeeld en in respectievelijk aanhangsel 1 of 2 zijn opgenomen."},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2f0deba64ba7d009ad29073c","quote":"1. Mogen niet in de handel worden gebracht of worden gebruikt:\n— als stof,\n— als bestanddeel van andere stoffen, of\n— in mengsels,\nvoor levering aan het grote publiek, in afzonderlijke concentraties gelijk aan of groter dan:\n— hetzij de in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 vastgestelde desbetreffende specifieke concentratiegrens,\n►M3\n— hetzij de in deel 3 van bijlage I bij Verordening (EG) nr. 1272/2008 vastgestelde desbetreffende algemene concentratiegrens."},{"id":"e9","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2f0deba64ba7d009ad29073c","quote":"Onverminderd de toepassing van andere communautaire bepalingen inzake de indeling, verpakking en etikettering van stoffen en mengsels zorgen de leveranciers er vóór het in de handel brengen voor dat op de verpakking van dergelijke stoffen en mengsels zichtbaar, leesbaar en onuitwisbaar het volgende wordt vermeld:"},{"id":"e10","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-fcb72f4013916f2e350f5bdb","quote":"„Uitsluitend voor gebruik door professionele gebruiker”."},{"id":"e11","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-fcb72f4013916f2e350f5bdb","quote":"2. Punt 1 is echter niet van toepassing op:\na) geneesmiddelen voor menselijk of diergeneeskundig gebruik in de zin van Richtlijn 2001/82/EG en Richtlijn 2001/83/EG;\nb) cosmetische producten in de zin van Richtlijn 76/768/EEG;\nc) de volgende brandstoffen en olieproducten:\n— brandstoffen als bedoeld in Richtlijn 98/70/EG,\n— derivaten van minerale oliën, bestemd voor gebruik als brandstof in mobiele of vaste verbrandingsinstallaties,\n— brandstoffen die in een gesloten systeem worden verkocht (bijvoorbeeld flessen vloeibaar gas);\n►M3\nd) kunstschilderverven die onder Verordening (EG) nr. 1272/2008 vallen; ◄ ►M14\ne) de in aanhangsel 11, kolom 1, vermelde stoffen voor de in kolom 2 van dat aanhangsel vermelde toepassingen. Indien in kolom 2 van aanhangsel 11 een datum wordt vermeld, geldt de afwijking tot en met die datum; ◄ ►M61\nf) hulpmiddelen die onder Verordening (EU) 2017/745 vallen."},{"id":"e12","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-94ac4500d1d9125217be0072","quote":"BIJLAGE XIV\nLIJST VAN AUTORISATIEPLICHTIGE STOFFEN"},{"id":"e13","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-bf7f32856e988350df6d8149","quote":"29.\nStrontiumchromaat\nEG-nr.: 232-142-6\nCAS-nr.: 7789-06-2\nKankerverwekkend\n(categorie 1B)"},{"id":"e14","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-cbffb5f457b22c7c3009a9e7","quote":"22.06.2026"}],"actor":{"text":"Anyone checking whether a substance is listed. The entry 28 restriction itself addresses those who place the substance on the market or use it for supply to the general public, and its labelling duty addresses suppliers.","evidenceIds":["e5","e8","e9"]},"action":{"text":"The table of Appendix 2 lists this substance under index 024-009-00-4, EC 232-142-6 and CAS 7789-06-2. Appendix 2 belongs to entry 28: carcinogenic substances, category 1B. Separately, Annex XIV (substances subject to authorisation) lists it as entry 29 (carcinogenic category 1B).","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e12","e13"]},"conditions":[{"text":"The listing has effect through entry 28 point 1: the substance may not be placed on the market or used, as a substance, as a constituent of other substances or in mixtures, for supply to the general public in an individual concentration at or above the relevant specific or general concentration limit of Regulation (EC) No 1272/2008.","evidenceIds":["e7","e8"]},{"text":"Suppliers must ensure before placing on the market that the packaging of such substances and mixtures is visibly, legibly and indelibly marked \"Uitsluitend voor gebruik door professionele gebruiker\" (for professional users only).","evidenceIds":["e9","e10"]}],"exceptions":[{"text":"Entry 28 point 1 does not apply to: medicinal products for human or veterinary use; cosmetic products; motor fuels under Directive 98/70/EC, mineral oil products intended as fuel in mobile or fixed combustion plants, and fuels sold in closed systems; artists' paints covered by Regulation (EC) No 1272/2008; substances for the uses listed in Appendix 11, until the date given there; and devices covered by Regulation (EU) 2017/745.","evidenceIds":["e11"]}],"limitations":["Identity evidence only. A match does not establish that a specific product contains the substance, or its concentration. Entry 28 point 1 is limited to supply to the general public: it is not a universal ban, not a restriction on articles and not a permission for professional use. The applicable concentration limit, classification and safety data sheet must be checked for the actual product.","The Annex XIV authorisation regime is separate from the entry 28 restriction on supply to the general public. Its dates, exempted uses and granted authorisations were not examined here.","Archived Dutch consolidated wording only (REACH and CLP); verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-22","evidenceIds":["e14"],"note":"Date of the archived EUR-Lex consolidation of the REACH Regulation (22 June 2026), so the entry 28 listing in Annex XVII and its appendix applies in this wording from this day at the latest. The text carries marks of earlier amendments and an earlier start is likely, but the start clauses of the amending regulations are not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f52c9128-6e8d-4c45-8847-1da915c0bb11

- inputSha256: `e4245af1c81bb331b76ada59a35c94a7e69cf8cdafbedfd13ef421637a381d0e`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-40e8e67ab3fd330ebcb22d32 (context), eu-reach-regulation-1907-2006/p-a07c9f138dfc7b36ad469023 (cited), eu-reach-regulation-1907-2006/p-1fb2240571361a22422f66f4 (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (cited), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f52c9128-6e8d-4c45-8847-1da915c0bb11","kind":"reference","title":"REACH Annex XVII substance identity: Heavy anthracene oil coal tar distillate","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a07c9f138dfc7b36ad469023","quote":"Destillaten (koolteer); zware antraceenolie"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a07c9f138dfc7b36ad469023","quote":"648-047-00-1"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a07c9f138dfc7b36ad469023","quote":"266-027-7"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a07c9f138dfc7b36ad469023","quote":"65996-92-1"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-cbffb5f457b22c7c3009a9e7","quote":"22.06.2026"}],"actor":{"text":"Actor assessing chemical identity for procurement or classification.","evidenceIds":["e1"]},"action":{"text":"Match the archived substance entry by name and identifiers: index 648-047-00-1, EC 266-027-7, CAS 65996-92-1.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Identity reference only. Confirm the governing appendix, classification, concentration limits, applicable notes and derogations before deriving a restriction. An identity match alone does not establish product composition, prohibition or permission for professional use.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-22","evidenceIds":["e5"],"note":"Date of the archived EUR-Lex consolidation of the REACH Regulation (22 June 2026), so the entry 28 listing in Annex XVII and its appendix applies in this wording from this day at the latest. The text carries marks of earlier amendments and an earlier start is likely, but the start clauses of the amending regulations are not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f52c9128-6e8d-4c45-8847-1da915c0bb12

- inputSha256: `f21557e857634161a3c3924d54963a58f94fcd81da44e6c4a6d805d52392b087`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-83498585d16588c619b56914 (context), eu-reach-regulation-1907-2006/p-292e74b3e0471f0fbdf411e2 (cited), eu-reach-regulation-1907-2006/p-5e4f8f92c945eb4f7733f606 (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (cited), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f52c9128-6e8d-4c45-8847-1da915c0bb12","kind":"reference","title":"REACH Annex XVII substance identity: Heavy paraffinic distillate solvent extract","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-292e74b3e0471f0fbdf411e2","quote":"Extracten (aardolie), zwaar paraffinehoudend destillaatsolvent"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-292e74b3e0471f0fbdf411e2","quote":"649-002-00-9"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-292e74b3e0471f0fbdf411e2","quote":"265-103-7"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-292e74b3e0471f0fbdf411e2","quote":"64742-04-7"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-cbffb5f457b22c7c3009a9e7","quote":"22.06.2026"}],"actor":{"text":"Actor assessing chemical identity for procurement or classification.","evidenceIds":["e1"]},"action":{"text":"Match the archived substance entry by name and identifiers: index 649-002-00-9, EC 265-103-7, CAS 64742-04-7.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Identity reference only. Confirm the governing appendix, classification, concentration limits, applicable notes and derogations before deriving a restriction. An identity match alone does not establish product composition, prohibition or permission for professional use.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-22","evidenceIds":["e5"],"note":"Date of the archived EUR-Lex consolidation of the REACH Regulation (22 June 2026), so the entry 28 listing in Annex XVII and its appendix applies in this wording from this day at the latest. The text carries marks of earlier amendments and an earlier start is likely, but the start clauses of the amending regulations are not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f7738340-e560-4d7a-9232-113c839d0115

- inputSha256: `1fd534623d64fc2a4590f3fa924f0425711cafbbb3f3e26459b28aa885de1a5d`
- dependencyDigests: `{"lk-e3d1db20-1294-4f85-87fb-b8797cb21f32": "31092f2794e0172b8da00eb2f285c6770aacf7b349ecc708d1714df6d1ebbd57"}`
- passages: eu-reach-regulation-1907-2006/p-ca5978705e2a22911784e130 (cited), eu-reach-regulation-1907-2006/p-5cdce40254c4a95eda91574f (cited), eu-reach-regulation-1907-2006/p-b24307b2de743611584f52ee (cited), eu-reach-regulation-1907-2006/p-e8f7c5027fe3de318d2941c2 (context), eu-reach-regulation-1907-2006/p-5c7a6b0b5a2585121cf54f8d (cited), eu-reach-regulation-1907-2006/p-47766ef72cf4b5a7667e94d4 (context), wellbeing-at-work-code-2017/p-44eaf19339b2822e6b3f6a27 (context), wellbeing-at-work-code-2017/p-b57d005042e78362282c4565 (cited), wellbeing-at-work-code-2017/p-bab7fd6afb7948387b197b1b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f7738340-e560-4d7a-9232-113c839d0115","kind":"obligation","title":"REACH Annex XVII entry 74: diisocyanate training must be given by an occupational safety and health expert and cover the levels set for the type of use","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-5cdce40254c4a95eda91574f","quote":"De opleiding wordt gegeven door een deskundige op het gebied van veiligheid en gezondheid op het werk die de benodigde competenties via een relevante beroepsopleiding heeft opgedaan."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-5cdce40254c4a95eda91574f","quote":"de in punt 5, onder a), genoemde opleidingsonderdelen voor alle vormen van industrieel en beroepsmatig gebruik;"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-5cdce40254c4a95eda91574f","quote":"de in punt 5, onder a) en b), genoemde opleidingsonderdelen voor de volgende vormen van gebruik:"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-5cdce40254c4a95eda91574f","quote":"de in punt 5, onder a), b) en c), genoemde opleidingsonderdelen voor de volgende vormen van gebruik:"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-ca5978705e2a22911784e130","quote":"1. Mogen na 24 augustus 2023 niet als stoffen als zodanig, als bestanddeel in andere stoffen of in mengsels voor industrieel en beroepsmatig gebruik worden gebruikt, tenzij:"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-ca5978705e2a22911784e130","quote":"b) de werkgever of de zelfstandige ervoor zorgt dat industriële of beroepsmatige gebruikers vóór het gebruik van de stof(fen) of mengsel(s) met succes een opleiding over het veilig gebruik van diisocyanaten hebben voltooid."},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-5cdce40254c4a95eda91574f","quote":"b) de in punt 5, onder a) en b), genoemde opleidingsonderdelen voor de volgende vormen van gebruik:\n— omgang met open mengsels bij omgevingstemperatuur (met inbegrip van schuimtunnels);\n— spuiten in een geventileerde spuitcabine;\n— aanbrengen met roller;\n— aanbrengen met kwast;\n— aanbrengen door onderdompeling en gieten;\n— mechanische nabehandeling (bv. snijden) van niet volledig uitgeharde artikelen die niet meer warm zijn;\n— schoonmaken en afval;\n— alle andere toepassingen waarbij zich vergelijkbare blootstelling via de huid en/of door inademing kan voordoen;"},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-5cdce40254c4a95eda91574f","quote":"c) de in punt 5, onder a), b) en c), genoemde opleidingsonderdelen voor de volgende vormen van gebruik:\n— werken met niet volledig uitgeharde artikelen (bv. pas uitgehard, nog warm);\n— toepassingen in gieterijen;\n— onderhoud en reparaties waarvoor toegang tot apparatuur nodig is;\n— open hantering van warme of hete formuleringen (> 45 °C);\n— spuiten in de open lucht, met beperkte of alleen natuurlijke ventilatie (hieronder vallen ook grote bedrijfshallen) en hoogenergetische spuitprocessen (bv. schuim, elastomeren),\n— en alle andere toepassingen waarbij zich vergelijkbare blootstelling via de huid en/of door inademing kan voordoen."},{"id":"e9","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-5cdce40254c4a95eda91574f","quote":"De in punt 1, onder b), bedoelde opleiding omvat de instructies over het onder controle houden van de blootstelling aan diisocyanaten via de huid en de luchtwegen op de werkplek, onverminderd eventuele nationale grenswaarden voor beroepsmatige blootstelling of andere passende risicobeheersmaatregelen op nationaal niveau."},{"id":"e10","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b24307b2de743611584f52ee","quote":"5. Onderdelen van de opleiding:\na) een basisopleiding, met inbegrip van online-opleiding, over:"},{"id":"e11","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-5c7a6b0b5a2585121cf54f8d","quote":"b) opleiding op een middelhoog niveau, met inbegrip van onlineopleiding, over:"},{"id":"e12","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-5c7a6b0b5a2585121cf54f8d","quote":"c) opleiding op een hoger niveau, met inbegrip van onlineopleiding, over:"},{"id":"e13","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-5c7a6b0b5a2585121cf54f8d","quote":"6. De opleiding moet voldoen aan de eisen van de lidstaat waar de industriële of beroepsmatige gebruiker(s) actief is/zijn. De lidstaten mogen hun eigen nationale voorschriften betreffende het gebruik van de stoffen of mengsels toepassen of blijven toepassen mits aan de in de punten 4 en 5 vastgestelde minimumvoorschriften wordt voldaan."},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b57d005042e78362282c4565","quote":"Voor diisocyanaten moet de opleiding eveneens voldoen aan de eisen, opgenomen in bijlage XVII bij Verordening (EG) nr. 1907/2006."},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b57d005042e78362282c4565","quote":"(1)<KB 2023-11-16/13, art. 5, 026; Inwerkingtreding : 14-12-2023>"}],"actor":{"text":"Employer, or self-employed person, who must ensure the training under point 1(b); the training itself is given by the expert.","evidenceIds":["e6","e1"]},"action":{"text":"The training required by point 1(b) must be given by an expert in occupational safety and health who acquired the necessary competence through relevant vocational training. It must cover control of skin and respiratory exposure at the workplace and at least the training elements set for the type of use.","evidenceIds":["e1","e9","e2","e3","e4"]},"conditions":[{"text":"The training is required under point 1(b): industrial or professional use after 24 August 2023 to which the exception for less than 0.1% by weight does not apply.","evidenceIds":["e5","e6"]},{"text":"All industrial and professional uses: at least the basic training of point 5(a).","evidenceIds":["e2","e10"]},{"text":"Basic and intermediate training (point 5(a) and (b)) for: handling open mixtures at ambient temperature, including foam tunnels; spraying in a ventilated booth; application by roller; application by brush; application by dipping and pouring; mechanical post-treatment, such as cutting, of not fully cured articles that are no longer warm; cleaning and waste; and any other use with similar exposure through the skin and/or by inhalation.","evidenceIds":["e7","e11"]},{"text":"Basic, intermediate and advanced training (point 5(a), (b) and (c)) for: handling incompletely cured articles, such as freshly cured and still warm ones; foundry applications; maintenance and repair that requires access to equipment; open handling of warm or hot formulations above 45 °C; spraying in open air, with limited or only natural ventilation, including large industrial halls, and high-energy spraying such as foam and elastomers; and any other use with similar exposure through the skin and/or by inhalation.","evidenceIds":["e8","e12"]},{"text":"The training must meet the requirements of the Member State where the user works. A Member State may apply its own national rules if the minimum requirements of points 4 and 5 are met. In Belgium, article VI.1-27 of the Codex on well-being at work requires diisocyanate training to meet the requirements of Annex XVII as well.","evidenceIds":["e13","e14"]}],"quantities":[{"text":"Open handling of formulations above 45 °C calls for the advanced level.","evidenceIds":["e8"]}],"limitations":["Entry 74 points 4 to 6. The subjects of each level are listed in point 5 and are not reproduced in full. Both use lists end with a residual group of uses with similar exposure, so a use that is not named still has to be assessed. A certificate by itself does not establish that the training matches the use.","The supplier's separate duty to provide training material and courses (point 7) is not covered. Belgian requirements beyond article VI.1-27 of the Codex were not verified.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."],"relationships":[{"type":"DEPENDS_ON","target":"lk-e3d1db20-1294-4f85-87fb-b8797cb21f32","evidenceIds":["e5","e6"],"note":"Point 1(b) sets the training duty whose content and level point 4 defines."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-12-14","evidenceIds":["e5","e14","e15"],"note":"Latest start of the parts stated: art. VI.1-27 of the Code on well-being at work refers to these training requirements since 14 December 2023 (Justel note 1; the amending royal decree is not archived). The training requirement of REACH Annex XVII, entry 74, point 1 itself applies to use after 24 August 2023, so from 25 August 2023."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-fa24e709-8a7b-4c75-81b1-67f301e39be4

- inputSha256: `ab88ef89862aabbdc8caed1c4e1ca1628254068d90aa4f318d68ab2ecd3088c7`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-849977615451b4d27b3eb68d (context), eu-reach-regulation-1907-2006/p-89839e4a77ceaea6c07e64e6 (cited), eu-reach-regulation-1907-2006/p-0f63a696e13edbd75bad9733 (cited), eu-reach-regulation-1907-2006/p-f2bc2a893a5cdad158f2fcfe (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (cited), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fa24e709-8a7b-4c75-81b1-67f301e39be4","kind":"prohibition","title":"REACH Annex XVII entry 46(1): nonylphenol and its ethoxylates may not be placed on the market or used at 0.1% or more for industrial and institutional cleaning, with two exceptions","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-89839e4a77ceaea6c07e64e6","quote":"Mogen niet in de handel worden gebracht of worden gebruikt als stof of in mengsels in een concentratie van 0,1 gewichtsprocent of meer voor de volgende toepassingen:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-89839e4a77ceaea6c07e64e6","quote":"industriële en institutionele reiniging, behalve:"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-89839e4a77ceaea6c07e64e6","quote":"reiniging in systemen waarbij het wasmiddel in een speciale behandeling wordt gerecycled of verbrand;"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-89839e4a77ceaea6c07e64e6","quote":"— chemische reiniging in gecontroleerde gesloten systemen met recycling of verbranding van het wasmiddel;"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-89839e4a77ceaea6c07e64e6","quote":"46.\na) Nonylfenol\nC6H4(OH)C9H19\nb) Nonylfenolethoxylaten\n(C2H4O)nC15H24O"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0f63a696e13edbd75bad9733","quote":"2. huishoudelijke reiniging;"},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-cbffb5f457b22c7c3009a9e7","quote":"22.06.2026"}],"actor":{"text":"Anyone placing on the market or using nonylphenol or nonylphenol ethoxylates for industrial or institutional cleaning.","evidenceIds":["e1","e2","e5"]},"action":{"text":"May not place these substances on the market or use them, as substances or in mixtures at 0.1% or more by weight, for industrial and institutional cleaning.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The substance is nonylphenol, C6H4(OH)C9H19, or a nonylphenol ethoxylate, (C2H4O)nC15H24O.","evidenceIds":["e5"]},{"text":"The use is industrial or institutional cleaning. Domestic cleaning is listed separately in point 2 and has no exception there.","evidenceIds":["e2","e6"]}],"exceptions":[{"text":"Controlled closed dry cleaning systems where the washing liquid is recycled or incinerated.","evidenceIds":["e4"]},{"text":"OR cleaning systems with special treatment where the washing liquid is recycled or incinerated.","evidenceIds":["e3"]}],"quantities":[{"text":"0.1% or more by weight.","evidenceIds":["e1"]}],"limitations":["Entry 46 point 1. Either exception is enough, but there is no general exemption for professional site cleaners: ordinary cleaning without such a system is not excepted. The other listed uses (points 2 to 9) and entry 46bis on textile articles are not stated here.","Article 67(1) separately exempts scientific research and development (record lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840).","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Correction of 23 December 2026: read in the archived Dutch consolidation of 22 June 2026 (version 069.002), which states that it has no legal force. The authentic Official Journal texts of the regulation and its amendments were not read."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-22","evidenceIds":["e7"],"note":"Date of the archived EUR-Lex consolidation of the REACH Regulation (22 June 2026), so entry 46 of Annex XVII applies in this wording from this day at the latest. The text comes from much earlier amendments and very probably applied years before; their start clauses are not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-fd40c0dd-b350-47bb-a938-c0045cc4c4a9

- inputSha256: `ee2664444374afe00242a90080552f9e295527e4673a8f29c0465b9371c3fec4`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-3f88be25e6ffe35ff092e1f2 (context), eu-reach-regulation-1907-2006/p-de39ea0b83fb4ff53d85752c (cited), eu-reach-regulation-1907-2006/p-844b6dc5e3cf6223ca5e45b9 (context), eu-reach-regulation-1907-2006/p-e9e0b7ecdd4cefffaad70803 (context), eu-reach-regulation-1907-2006/p-c36ff17f3850c8b3ed873315 (cited), eu-reach-regulation-1907-2006/p-c7f2a5171df9677d542430ac (context), eu-reach-regulation-1907-2006/p-bed4ea6bff2eabf9d0d47c4e (context), eu-reach-regulation-1907-2006/p-2f0deba64ba7d009ad29073c (cited), eu-reach-regulation-1907-2006/p-fcb72f4013916f2e350f5bdb (cited), eu-reach-regulation-1907-2006/p-106710999fcf41d45aa88ed5 (context), eu-reach-regulation-1907-2006/p-065d8ed642552929bcfaf6f0 (context), eu-reach-regulation-1907-2006/p-68ce7d4b9541d89bf537a728 (cited), eu-reach-regulation-1907-2006/p-8cca7611dc25f0337878d39b (context), eu-clp-regulation-1272-2008/p-448cc3f543ca53a8d02bfbe8 (context), eu-clp-regulation-1272-2008/p-930f6f0e953276d4233783d4 (cited), eu-clp-regulation-1272-2008/p-bc725bdef10cab3ee3818411 (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (cited), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fd40c0dd-b350-47bb-a938-c0045cc4c4a9","kind":"reference","title":"REACH Annex XVII, Appendix 2 (entry 28, carcinogenic substances, category 1B) lists solvent-deasphalted residual petroleum base oil, CAS 64741-95-3, with note L","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-de39ea0b83fb4ff53d85752c","quote":"Residuoliën (aardolie), solventgedeasfalteerd; basisolie — niet gespecificeerd"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-de39ea0b83fb4ff53d85752c","quote":"64741-95-3"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-de39ea0b83fb4ff53d85752c","quote":"265-096-0"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-de39ea0b83fb4ff53d85752c","quote":"649-456-00-8"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-de39ea0b83fb4ff53d85752c","quote":"Residuoliën (aardolie), solventgedeasfalteerd; basisolie — niet gespecificeerd\n(Een complexe verzameling koolwaterstoffen, verkregen als de solventoplosbase fractie bij het C3-C4-solventdeasfalteren van een residu. Bestaat uit koolwaterstoffen, overwegend groter dan C25, en kookt boven ongeveer 400 °C.)\n649-456-00-8\n265-096-0\n64741-95-3\nL"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c36ff17f3850c8b3ed873315","quote":"Aanhangsel 2\n▼M61\nVermelding 28 — Kankerverwekkende stoffen: categorie 1B"},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2f0deba64ba7d009ad29073c","quote":"28. Stoffen die in bijlage VI, deel 3, van Verordening (EG) nr. 1272/2008 als kankerverwekkende stof van categorie 1A of 1B zijn ingedeeld en in respectievelijk aanhangsel 1 of 2 zijn opgenomen."},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2f0deba64ba7d009ad29073c","quote":"1. Mogen niet in de handel worden gebracht of worden gebruikt:\n— als stof,\n— als bestanddeel van andere stoffen, of\n— in mengsels,\nvoor levering aan het grote publiek, in afzonderlijke concentraties gelijk aan of groter dan:\n— hetzij de in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 vastgestelde desbetreffende specifieke concentratiegrens,\n►M3\n— hetzij de in deel 3 van bijlage I bij Verordening (EG) nr. 1272/2008 vastgestelde desbetreffende algemene concentratiegrens."},{"id":"e9","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2f0deba64ba7d009ad29073c","quote":"Onverminderd de toepassing van andere communautaire bepalingen inzake de indeling, verpakking en etikettering van stoffen en mengsels zorgen de leveranciers er vóór het in de handel brengen voor dat op de verpakking van dergelijke stoffen en mengsels zichtbaar, leesbaar en onuitwisbaar het volgende wordt vermeld:"},{"id":"e10","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-fcb72f4013916f2e350f5bdb","quote":"„Uitsluitend voor gebruik door professionele gebruiker”."},{"id":"e11","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-fcb72f4013916f2e350f5bdb","quote":"2. Punt 1 is echter niet van toepassing op:\na) geneesmiddelen voor menselijk of diergeneeskundig gebruik in de zin van Richtlijn 2001/82/EG en Richtlijn 2001/83/EG;\nb) cosmetische producten in de zin van Richtlijn 76/768/EEG;\nc) de volgende brandstoffen en olieproducten:\n— brandstoffen als bedoeld in Richtlijn 98/70/EG,\n— derivaten van minerale oliën, bestemd voor gebruik als brandstof in mobiele of vaste verbrandingsinstallaties,\n— brandstoffen die in een gesloten systeem worden verkocht (bijvoorbeeld flessen vloeibaar gas);\n►M3\nd) kunstschilderverven die onder Verordening (EG) nr. 1272/2008 vallen; ◄ ►M14\ne) de in aanhangsel 11, kolom 1, vermelde stoffen voor de in kolom 2 van dat aanhangsel vermelde toepassingen. Indien in kolom 2 van aanhangsel 11 een datum wordt vermeld, geldt de afwijking tot en met die datum; ◄ ►M61\nf) hulpmiddelen die onder Verordening (EU) 2017/745 vallen."},{"id":"e12","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-68ce7d4b9541d89bf537a728","quote":"Noot L:\nDe stof hoeft niet als kankerverwekkend te worden ingedeeld als kan worden aangetoond dat zij minder dan 3 % DMSO-extract bevat, gemeten volgens IP 346."},{"id":"e13","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-930f6f0e953276d4233783d4","quote":"Noot L\nDe geharmoniseerde indeling van de stof als kankerverwekkend is van toepassing, tenzij kan worden aangetoond dat zij minder dan 3 % dimethylsulfoxide-extract bevat, gemeten volgens IP 346 („Determination of polycyclic aromatics in unused lubricating base oils and asphaltene free petroleum fractions — Dimethyl sulphoxide extraction refractive index method”, Institute of Petroleum, Londen), in welk geval ook voor die gevarenklasse de stof overeenkomstig titel II van deze verordening wordt ingedeeld."},{"id":"e14","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"01.07.2026"},{"id":"e15","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-cbffb5f457b22c7c3009a9e7","quote":"22.06.2026"}],"actor":{"text":"Anyone checking whether a substance is listed. The entry 28 restriction itself addresses those who place the substance on the market or use it for supply to the general public, and its labelling duty addresses suppliers.","evidenceIds":["e5","e8","e9"]},"action":{"text":"The table of Appendix 2 lists this substance under index 649-456-00-8, EC 265-096-0 and CAS 64741-95-3, with note L in the notes column. Appendix 2 belongs to entry 28: carcinogenic substances, category 1B.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"The listing has effect through entry 28 point 1: the substance may not be placed on the market or used, as a substance, as a constituent of other substances or in mixtures, for supply to the general public in an individual concentration at or above the relevant specific or general concentration limit of Regulation (EC) No 1272/2008.","evidenceIds":["e7","e8"]},{"text":"Suppliers must ensure before placing on the market that the packaging of such substances and mixtures is visibly, legibly and indelibly marked \"Uitsluitend voor gebruik door professionele gebruiker\" (for professional users only).","evidenceIds":["e9","e10"]},{"text":"Note L: the harmonised classification as carcinogenic applies unless it can be shown that the substance contains less than 3% DMSO extract measured by IP 346. If that is shown, this hazard class too is classified under Title II of Regulation (EC) No 1272/2008.","evidenceIds":["e5","e12","e13"]}],"exceptions":[{"text":"Entry 28 point 1 does not apply to: medicinal products for human or veterinary use; cosmetic products; motor fuels under Directive 98/70/EC, mineral oil products intended as fuel in mobile or fixed combustion plants, and fuels sold in closed systems; artists' paints covered by Regulation (EC) No 1272/2008; substances for the uses listed in Appendix 11, until the date given there; and devices covered by Regulation (EU) 2017/745.","evidenceIds":["e11"]}],"quantities":[{"text":"Less than 3% DMSO extract, measured by IP 346 (note L). Exactly 3% does not meet it.","evidenceIds":["e12","e13"]}],"limitations":["Identity evidence only. A match does not establish that a specific product contains the substance, or its concentration. Entry 28 point 1 is limited to supply to the general public: it is not a universal ban, not a restriction on articles and not a permission for professional use. The applicable concentration limit, classification and safety data sheet must be checked for the actual product.","No actual product is assumed to meet the note L test; without evidence of the measured DMSO extract the listed classification stands.","Archived Dutch consolidated wording only (REACH and CLP); verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e14","e15"],"note":"The later of the two archived EUR-Lex consolidation dates: REACH Annex XVII, Appendix 2 (22 June 2026) and the CLP Regulation with the wording of note L (1 July 2026). Listing and note apply in this wording from this day at the latest. An earlier start is likely, but the start clauses of the amending regulations are not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-09282ccc-7808-48e1-ba61-06e4f3a1f61f

- inputSha256: `841208aca37bb89a67f74bdeee1d466d7a016a479476937578ff3c8023eedfc9`
- dependencyDigests: `{}`
- passages: flemish-enforcement-framework-decree-2023/p-0684d32fe3afaa69f10edd69 (cited), flemish-enforcement-framework-decree-2023/p-c1c60852399454e8235df631 (cited), flemish-enforcement-framework-decree-2023/p-2efb5373fe74b6cf206e3fe9 (cited), flemish-enforcement-framework-decree-2023/p-ca7022450b594b80a6158abf (cited), flemish-enforcement-framework-decree-2023/p-a27b275d2acb2c0364e7b5eb (cited), flemish-enforcement-framework-decree-2023/p-af3af8cefeba3c8616d7a09f (context), flemish-enforcement-framework-decree-2023-codex/p-ae30707fc1d340844903a841 (context), flemish-enforcement-framework-decree-2023-codex/p-7e1d5f2e47488076b39aea8d (cited), flemish-enforcement-framework-decree-2023-codex/p-b16a5fd3de136445c50c0e55 (context), flemish-enforcement-framework-decree-2023-codex/p-4cff9ec03c5788b5721a1552 (cited), flemish-enforcement-framework-decree-2023-codex/p-ea073d52161b654c9adae582 (context), flemish-enforcement-second-implementation-decree-2026/p-bb2b191c47812d7059e5047f (context), flemish-enforcement-second-implementation-decree-2026/p-75636d087e62fe55d9bdc559 (cited), flemish-enforcement-second-implementation-decree-2026/p-df4e6a0d241bf603e0a566a2 (context), flemish-enforcement-framework-decree-2023/p-3ef2416e7e6f31b79f75d3f7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-09282ccc-7808-48e1-ba61-06e4f3a1f61f","kind":"obligation","title":"Flemish enforcement documents made only electronically with qualified e-signature, kept in a tamper-evident digital archive, shared as sealed derived copies without the author's national register number","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-c1c60852399454e8235df631","quote":"uitsluitend opgemaakt in elektronische vorm, en voorzien van een gekwalificeerde elektronische handtekening"},{"id":"e2","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-c1c60852399454e8235df631","quote":"De in het eerste lid vermelde bestuursdocumenten worden bewaard in een digitaal klassement dat door de Vlaamse Regering ter beschikking wordt gesteld."},{"id":"e3","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-c1c60852399454e8235df631","quote":"3° er geen wijzigingen doorgevoerd kunnen worden;"},{"id":"e4","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-c1c60852399454e8235df631","quote":"5° elke actie die impact kan hebben op de integriteit en de authenticiteit van het bestuursdocument, wordt geregistreerd"},{"id":"e5","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-2efb5373fe74b6cf206e3fe9","quote":"1° het bevat geen rijksregisternummer van de persoon die het originele bestuursdocument, vermeld in paragraaf 1, eerste lid, heeft opgesteld en ondertekend;"},{"id":"e6","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-2efb5373fe74b6cf206e3fe9","quote":"wordt alleen een afgeleide van het originele bestuursdocument ter beschikking gesteld, dat dezelfde bewijskracht heeft als het origineel"},{"id":"e7","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-ca7022450b594b80a6158abf","quote":"[1 6° de verslagen over audits rond premies, subsidies of andere rechten en voordelen die verleend zijn op basis van Vlaamse regelgeving]1."},{"id":"e8","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-a27b275d2acb2c0364e7b5eb","quote":"(1)<DVR 2026-06-05/07, art. 69, 006; Inwerkingtreding : 08-09-2026>"},{"id":"e9","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-7e1d5f2e47488076b39aea8d","versionId":"1544787","versionStart":"2026-09-08","quote":"6° de verslagen over audits rond premies, subsidies of andere rechten en voordelen die verleend zijn op basis van Vlaamse regelgeving."},{"id":"e10","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-4cff9ec03c5788b5721a1552","versionId":"1544787","versionStart":"2026-09-08","quote":"Behoudens technische onmogelijkheid worden de toegankelijkheid en kennisgeving van de bestuursdocumenten, vermeld in paragraaf 1 en 2, voor bestuurlijke overheden en het openbaar ministerie, verzekerd op elektronische wijze, via een beveiligd portaal."},{"id":"e11","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-c1c60852399454e8235df631","quote":"1° de schriftelijke raadgevingen en de waarschuwingen, vermeld in artikel 10;"},{"id":"e12","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-c1c60852399454e8235df631","quote":"2° de processen-verbaal, de verslagen van vaststelling, de controleverslagen"},{"id":"e13","sourceId":"flemish-enforcement-second-implementation-decree-2026","passageId":"p-75636d087e62fe55d9bdc559","versionId":"1544548","versionStart":"2026-09-08","quote":"Dit decreet treedt in werking op 8 september 2026, met uitzondering van:"},{"id":"e14","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-0684d32fe3afaa69f10edd69","quote":"Dit decreet is volledig of gedeeltelijk van toepassing op Vlaamse regelgeving als dat bij decreet wordt bepaald en conform de voorwaarden die bepaald zijn in dat voormelde decreet."}],"actor":{"text":"Flemish government bodies drafting enforcement documents.","evidenceIds":["e1"]},"action":{"text":"Draw up warnings, official reports, sanction decisions and similar enforcement documents only electronically with a qualified electronic signature and store them in the government's digital archive, which must prevent changes and log every integrity-relevant action.","evidenceIds":["e1","e11","e12","e2","e3","e4"]},"conditions":[{"text":"Access and notification for authorities and the public prosecutor go through a secured portal; only a derived copy with equal evidential value, without the author's national register number and sealed by the Justice and Enforcement entity, is made available.","evidenceIds":["e10","e6","e5"]}],"exceptions":[{"text":"Paper copies remain possible and technical impossibility is excepted.","evidenceIds":["e1"]}],"timing":[{"text":"From 8 September 2026 audit reports on premiums, subsidies and other benefits are added to the list.","evidenceIds":["e7","e8","e9"]}],"limitations":["Research package(s) rq-c46ab11bdf880ca1659216c9c4b75a47, rq-58bd8f6fb4582a80ba4490a0b73a7a02. Sources: archived Justel consolidated Dutch text of the Flemish framework decree of 14 July 2023 on the enforcement of Flemish regulation (Kaderdecreet Vlaamse Handhaving; decree, LEGISLATION; title block: published 29 August 2023, in force 8 September 2023, text updated to 12 June 2026) and, where cited, the Codex Vlaanderen consolidated JSON of the same decree (publisher article-version IDs and dates are metadata, not verified). Passages headed 'TOEKOMSTIG RECHT' in Justel carry the amendments of the decree of 5 June 2026 with entry into force 8 September 2026 per their footnotes.","Scope: under article 3 the decree applies to a body of Flemish regulation only where a decree declares it applicable (arts. 25, 26 and 84 apply to all Flemish regulation; arts. 4, 6 and 77-83 when the Flemish Government so decides). Which Flemish rules relevant to construction companies (environment, spatial planning, soil, waste, energy, heritage) have been brought under it was not checked.","Article 4, current and future versions. Applies to the government, not to companies; relevant to how an inspected company receives documents. Article 4 applies only where the Flemish Government so decides (art. 3).","Current applicability and effective period are unverified beyond the archived footnotes and Codex version dates; check the authentic publication, the implementing decrees and the sectoral decree that declares this framework applicable. No executable rule; empty collections do not imply absence.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-enforcement-framework-decree-2023 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-08","evidenceIds":["e8","e9","e13","e14"],"note":"Latest start of the parts stated: item 6° on audit reports in art. 4 of the Flemish framework decree on enforcement. Inserted or amended by art. 69 of the decree of 5 June 2026, which art. 87 of that decree starts on 8 September 2026. The other parts may have applied in earlier wording since 8 September 2023. Art. 3 makes the decree apply to a body of Flemish rules only once another decree says so; this is therefore the start of the provision in the framework decree itself, not the start for each policy field."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0b6f571f-84b7-4689-8682-5cecda7a8a4f

- inputSha256: `c64f79f1db750e57ef3165a7b3d265e98d34f44ff47e62a7255debb45def2f87`
- dependencyDigests: `{}`
- passages: flemish-enforcement-framework-decree-2023/p-1417ddfc7bfa27768abb48a8 (context), flemish-enforcement-framework-decree-2023/p-bf42ff51af49705fb805ac38 (cited), flemish-enforcement-framework-decree-2023/p-8d1df8f6155c7cd5ec8f8c81 (context), flemish-enforcement-framework-decree-2023-codex/p-0da898db09cdc81e9979bea8 (context), flemish-enforcement-framework-decree-2023-codex/p-651b21429096b56b45b8d572 (cited), flemish-enforcement-framework-decree-2023-codex/p-b7a13fbea9f4d273a499f72c (context), flemish-enforcement-framework-decree-2023-codex/p-e0d39d4464715becb150c1e0 (cited), flemish-enforcement-framework-decree-2023-codex/p-2dd1a6db68b7114b2e9bcd1f (context), flemish-enforcement-framework-decree-2023/p-9f9fff56f7ca029bfb6bca34 (context), flemish-enforcement-framework-decree-2023/p-88397e6bff2ecebfddbbea12 (cited), flemish-enforcement-framework-decree-2023/p-4c38f424da73938e9e06beb6 (context), flemish-enforcement-framework-decree-2023/p-3ef2416e7e6f31b79f75d3f7 (context), flemish-enforcement-framework-decree-2023/p-0684d32fe3afaa69f10edd69 (cited), flemish-enforcement-framework-decree-2023/p-c1c60852399454e8235df631 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b6f571f-84b7-4689-8682-5cecda7a8a4f","kind":"amendment","title":"Transition when a regulation is brought under the decree: pending procedures continue under the old rules; prescription rules apply immediately","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-bf42ff51af49705fb805ac38","quote":"die al formeel waren opgestart vóór dit decreet op de Vlaamse regelgeving in kwestie van toepassing werd, afgehandeld volgens de toen geldende procedurele regels"},{"id":"e2","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-bf42ff51af49705fb805ac38","quote":"De verjaringsregels, vervat in artikel 35, 2°, en artikel 50, zijn, met inbegrip van het geval, vermeld in paragraaf 2, onmiddellijk van toepassing"},{"id":"e3","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-bf42ff51af49705fb805ac38","quote":"De totale duur van de verjaringstermijn mag evenwel de verjaringstermijn die van toepassing is op dat recht voor artikel 50 van dit decreet erop van toepassing werd, niet overschrijden"},{"id":"e4","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-651b21429096b56b45b8d572","versionId":"1483394","versionStart":"2023-09-08","quote":"afgehandeld volgens de toen geldende procedurele regels, door de instanties die op dat ogenblik bevoegd waren."},{"id":"e5","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-e0d39d4464715becb150c1e0","versionId":"1483394","versionStart":"2023-09-08","quote":"worden beoordeeld volgens de regels van dit decreet, zonder dat de herstelvordering moet worden hernomen of de motivering ervan moet worden aangepast."},{"id":"e6","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-88397e6bff2ecebfddbbea12","quote":"Inwerkingtreding : 8 september 2023"},{"id":"e7","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-0684d32fe3afaa69f10edd69","quote":"Dit decreet is volledig of gedeeltelijk van toepassing op Vlaamse regelgeving als dat bij decreet wordt bepaald en conform de voorwaarden die bepaald zijn in dat voormelde decreet."}],"actor":{"text":"Enforcement authorities once a body of Flemish regulation is brought under the decree.","evidenceIds":["e1"]},"action":{"text":"Handle procedures formally started before then under the old procedural rules and authorities; restoration claims already before the courts are judged under the decree without being refiled.","evidenceIds":["e1","e4","e5"]},"timing":[{"text":"Prescription rules (arts. 35, 2°, and 50) apply immediately unless already lapsed, with periods running from the day art. 50 became applicable and never longer than the old period.","evidenceIds":["e2","e3"]}],"limitations":["Research package(s) rq-d64a1211036631394c2001701637275f, rq-58bd8f6fb4582a80ba4490a0b73a7a02. Sources: archived Justel consolidated Dutch text of the Flemish framework decree of 14 July 2023 on the enforcement of Flemish regulation (Kaderdecreet Vlaamse Handhaving; decree, LEGISLATION; title block: published 29 August 2023, in force 8 September 2023, text updated to 12 June 2026) and, where cited, the Codex Vlaanderen consolidated JSON of the same decree (publisher article-version IDs and dates are metadata, not verified). Passages headed 'TOEKOMSTIG RECHT' in Justel carry the amendments of the decree of 5 June 2026 with entry into force 8 September 2026 per their footnotes.","Scope: under article 3 the decree applies to a body of Flemish regulation only where a decree declares it applicable (arts. 25, 26 and 84 apply to all Flemish regulation; arts. 4, 6 and 77-83 when the Flemish Government so decides). Which Flemish rules relevant to construction companies (environment, spatial planning, soil, waste, energy, heritage) have been brought under it was not checked.","Article 105 §§ 1-4. § 5 (reports to the competent inspection service for regulation outside the decree) not separately claimed.","Current applicability and effective period are unverified beyond the archived footnotes and Codex version dates; check the authentic publication, the implementing decrees and the sectoral decree that declares this framework applicable. No executable rule; empty collections do not imply absence.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-enforcement-framework-decree-2023 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-09-08","evidenceIds":["e4","e5","e6","e7"],"note":"Start of the Flemish framework decree on enforcement of 14 July 2023 (Justel header). The archived text shows no later amendment of the parts of art. 105 stated here. Art. 3 makes the decree apply to a body of Flemish rules only once another decree says so; this is therefore the start of the provision in the framework decree itself, not the start for each policy field."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-135869ca-8725-4822-a46c-ca9c96366458

- inputSha256: `c5b6ff46a3ca31fe68113a2ff64f4448c5cb69eab4e37ac8c2f9864275d2a842`
- dependencyDigests: `{}`
- passages: flemish-enforcement-framework-decree-2023/p-9ca34ffa82693ec86ad62f08 (context), flemish-enforcement-framework-decree-2023/p-a8822be21cc6903229e7902d (cited), flemish-enforcement-framework-decree-2023/p-51dccc1fa9d93f0798381866 (context), flemish-enforcement-framework-decree-2023-codex/p-ac8a6ee7eda9417c0f118f4d (context), flemish-enforcement-framework-decree-2023-codex/p-5231b2bf803b03b7369d53c6 (cited), flemish-enforcement-framework-decree-2023-codex/p-34131872484d69ad637f4257 (context), flemish-enforcement-framework-decree-2023/p-9f9fff56f7ca029bfb6bca34 (context), flemish-enforcement-framework-decree-2023/p-88397e6bff2ecebfddbbea12 (cited), flemish-enforcement-framework-decree-2023/p-4c38f424da73938e9e06beb6 (context), flemish-enforcement-framework-decree-2023/p-3ef2416e7e6f31b79f75d3f7 (context), flemish-enforcement-framework-decree-2023/p-0684d32fe3afaa69f10edd69 (cited), flemish-enforcement-framework-decree-2023/p-c1c60852399454e8235df631 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-135869ca-8725-4822-a46c-ca9c96366458","kind":"obligation","title":"Supervisors may check goods and works, take samples and require the holder's technical means and staff free of charge, for up to three weeks","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-a8822be21cc6903229e7902d","quote":"3° de stand van uitvoering van de gefinancierde werkzaamheden en investeringen, en het gebruik en de bestemming van de uitgevoerde investeringen te controleren en te verifiëren;"},{"id":"e2","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-a8822be21cc6903229e7902d","quote":"Toezichthouders mogen de technische middelen en het personeel om de controle, bemonstering of verificatie uit te voeren kosteloos opvorderen van de houder van de te onderzoeken zaken en dieren."},{"id":"e3","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-a8822be21cc6903229e7902d","quote":"De onderzoeksmaatregelen, vermeld in het tweede tot en met vierde lid, mogen niet langer duren dan drie weken"},{"id":"e4","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-5231b2bf803b03b7369d53c6","versionId":"1483304","versionStart":"2023-09-08","quote":"2° monsters te nemen of te laten nemen en metingen, proeven en analyses uit te voeren of te laten uitvoeren;"},{"id":"e5","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-a8822be21cc6903229e7902d","quote":"Toezichthouders hebben het recht gedurende de tijd die noodzakelijk is voor het onderzoek het vervoer, het gebruik, de verhandeling en de verwerking van zaken en dieren te verbieden"},{"id":"e6","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-88397e6bff2ecebfddbbea12","quote":"Inwerkingtreding : 8 september 2023"},{"id":"e7","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-0684d32fe3afaa69f10edd69","quote":"Dit decreet is volledig of gedeeltelijk van toepassing op Vlaamse regelgeving als dat bij decreet wordt bepaald en conform de voorwaarden die bepaald zijn in dat voormelde decreet."}],"actor":{"text":"Holder of goods or works under supervision.","evidenceIds":["e2"]},"action":{"text":"Must provide, free of charge, the technical means and personnel needed for a supervisor's check, sampling or verification.","evidenceIds":["e2"]},"conditions":[{"text":"Supervisors may check goods and activities, take samples and measurements, verify the progress of funded works and subsidised projects, take items away against receipt and prohibit their transport or use during the investigation.","evidenceIds":["e1","e4","e5"]}],"quantities":[{"text":"Investigation measures last at most three weeks unless special reasons are communicated before expiry.","evidenceIds":["e3"]}],"limitations":["Research package(s) rq-04c89736bd9f1c398f1b09faaf38d46d, rq-80340dbdbdf3f6437f19e1dce05c8d66. Sources: archived Justel consolidated Dutch text of the Flemish framework decree of 14 July 2023 on the enforcement of Flemish regulation (Kaderdecreet Vlaamse Handhaving; decree, LEGISLATION; title block: published 29 August 2023, in force 8 September 2023, text updated to 12 June 2026) and, where cited, the Codex Vlaanderen consolidated JSON of the same decree (publisher article-version IDs and dates are metadata, not verified). Passages headed 'TOEKOMSTIG RECHT' in Justel carry the amendments of the decree of 5 June 2026 with entry into force 8 September 2026 per their footnotes.","Scope: under article 3 the decree applies to a body of Flemish regulation only where a decree declares it applicable (arts. 25, 26 and 84 apply to all Flemish regulation; arts. 4, 6 and 77-83 when the Flemish Government so decides). Which Flemish rules relevant to construction companies (environment, spatial planning, soil, waste, energy, heritage) have been brought under it was not checked.","Article 15 § 1.","Current applicability and effective period are unverified beyond the archived footnotes and Codex version dates; check the authentic publication, the implementing decrees and the sectoral decree that declares this framework applicable. No executable rule; empty collections do not imply absence.","Refined for environmental enforcement by annex 2 to the Omgevingshandhavingsbesluit of 23 May 2025 (from 1 April 2026; proposition lk-534f0f60): samples are taken in two identical sealed parts with one part for a counter-analysis at the cost of the person concerned, and the sampling report is sent within five working days.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-enforcement-framework-decree-2023 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-09-08","evidenceIds":["e4","e6","e7"],"note":"Start of the Flemish framework decree on enforcement of 14 July 2023 (Justel header). The archived text shows no later amendment of the parts of art. 15 stated here. Art. 3 makes the decree apply to a body of Flemish rules only once another decree says so; this is therefore the start of the provision in the framework decree itself, not the start for each policy field."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-18b4daa6-c8b1-4170-92cf-d43b20e1da37

- inputSha256: `ca3e12ba9dc0fbebeb28b676facaee753920b6ccc3e0d2c328bdd2970b7ab7a5`
- dependencyDigests: `{}`
- passages: flemish-enforcement-framework-decree-2023/p-a52a327e2e055e740903b4bb (context), flemish-enforcement-framework-decree-2023/p-4afd6041582b60248bdea64e (cited), flemish-enforcement-framework-decree-2023/p-f744e31c03d8860b622c3226 (context), flemish-enforcement-framework-decree-2023/p-3ef2416e7e6f31b79f75d3f7 (context), flemish-enforcement-framework-decree-2023/p-0684d32fe3afaa69f10edd69 (cited), flemish-enforcement-framework-decree-2023/p-c1c60852399454e8235df631 (context), flemish-enforcement-framework-decree-2023/p-9f9fff56f7ca029bfb6bca34 (context), flemish-enforcement-framework-decree-2023/p-88397e6bff2ecebfddbbea12 (cited), flemish-enforcement-framework-decree-2023/p-4c38f424da73938e9e06beb6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-18b4daa6-c8b1-4170-92cf-d43b20e1da37","kind":"obligation","title":"Flemish enforcement decree art. 85 § 4: on a transfer of a real right the notary records in a separate deed that final public restoration measures rest on the property, as long as no certificate of cancellation is registered; the transferor pays","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-4afd6041582b60248bdea64e","quote":"moet de instrumenterende ambtenaar naar aanleiding van een authentieke akte die strekt tot de overdracht van een zakelijk recht, in een afzonderlijke akte er melding van maken dat er definitieve publieke herstelmaatregelen rusten op het over te dragen goed of recht."},{"id":"e2","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-4afd6041582b60248bdea64e","quote":"De instrumenterende ambtenaar stuurt een afschrift van die akte naar de bevoegde herstelinstantie"},{"id":"e3","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-0684d32fe3afaa69f10edd69","quote":"Dit decreet is volledig of gedeeltelijk van toepassing op Vlaamse regelgeving als dat bij decreet wordt bepaald en conform de voorwaarden die bepaald zijn in dat voormelde decreet."},{"id":"e4","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-4afd6041582b60248bdea64e","quote":"Zolang geen attest van doorhaling als vermeld in paragraaf 3, is ingeschreven"},{"id":"e5","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-4afd6041582b60248bdea64e","quote":"Wanneer, in toepassing van het eerste lid, het in het maatregelenregister opgenomen document niet wordt overgeschreven, blijft de instrumenterende ambtenaar verplicht de afzonderlijke akte, vermeld in paragraaf 4, te verlijden, zolang het attest van doorhaling, vermeld in paragraaf 3, niet is opgenomen in het maatregelenregister."},{"id":"e6","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-4afd6041582b60248bdea64e","quote":"De kosten die verbonden zijn aan de afzonderlijke akte, vermeld in het eerste lid, vallen altijd ten laste van de overdrager van het zakelijk recht."},{"id":"e7","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-88397e6bff2ecebfddbbea12","quote":"Inwerkingtreding : 8 september 2023"}],"actor":{"text":"The officer who draws up the authentic deed ('instrumenterende ambtenaar', such as a notary).","evidenceIds":["e1"]},"action":{"text":"Records in a separate deed, on the occasion of an authentic deed transferring a real right, that final public restoration measures rest on the property or right to be transferred; sends a copy to the competent restoration authority.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The decree applies to a body of Flemish regulation only where another decree says so, in full or in part and under the conditions of that decree (art. 3).","evidenceIds":["e3"]},{"text":"No certificate of cancellation has been registered under the registration of the final decision.","evidenceIds":["e4"]},{"text":"Where the document is in the register of measures and was therefore not transcribed, the duty remains until the certificate of cancellation is in that register (§ 5, third paragraph).","evidenceIds":["e5"]}],"quantities":[{"text":"The costs of the separate deed are always borne by the transferor of the real right.","evidenceIds":["e6"]}],"limitations":["Research package(s) rq-d64a1211036631394c2001701637275f. Sources: archived Justel consolidated Dutch text of the Flemish framework decree of 14 July 2023 on the enforcement of Flemish regulation (Kaderdecreet Vlaamse Handhaving; decree, LEGISLATION; title block: published 29 August 2023, in force 8 September 2023, text updated to 12 June 2026) and, where cited, the Codex Vlaanderen consolidated JSON of the same decree (publisher article-version IDs and dates are metadata, not verified). Passages headed 'TOEKOMSTIG RECHT' in Justel carry the amendments of the decree of 5 June 2026 with entry into force 8 September 2026 per their footnotes.","Current applicability and effective period are unverified beyond the archived footnotes and Codex version dates; check the authentic publication, the implementing decrees and the sectoral decree that declares this framework applicable. No executable rule; empty collections do not imply absence.","The records on Flemish rules that have been brought under this decree were not checked (environment, spatial planning, soil, waste, energy, heritage).","The deed gives the restoration authority the right to carry out the measures in place of the new holder and at its cost, under the conditions of § 4; that effect is not worked out here.","Split on 23 December 2026 from lk-5e79b77f-b0c8-4b2a-9e26-6427841de80f; this record states only the notary's separate deed on a transfer (art. 85 § 4).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-5e79b77f-b0c8-4b2a-9e26-6427841de80f","evidenceIds":["e1"],"note":"Atomic successor: the notary's separate deed on a transfer (art. 85 § 4)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-09-08","evidenceIds":["e7","e3"],"note":"Start of the Flemish framework decree on enforcement of 14 July 2023 (Justel header). The archived text shows no later amendment of the parts of art. 85 § 4 stated here. The amendment of art. 85 of 8 September 2026 concerns § 1, not § 4 stated here. Art. 3 makes the decree apply to a body of Flemish rules only once another decree says so; this is therefore the start of the provision in the framework decree itself, not the start for each policy field."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-19c45514-4f95-44f9-9623-12566348beed

- inputSha256: `8ace4630b30b417c53195d698cb175edab38575710f011c450259a2797c9d883`
- dependencyDigests: `{}`
- passages: flemish-enforcement-framework-decree-2023/p-e570d89e0b52a657cfb5da18 (context), flemish-enforcement-framework-decree-2023/p-cdbf79913782c39f7e1094a7 (cited), flemish-enforcement-framework-decree-2023/p-7f1f87e79c4e28b5046e569c (context), flemish-enforcement-framework-decree-2023/p-3ef2416e7e6f31b79f75d3f7 (context), flemish-enforcement-framework-decree-2023/p-0684d32fe3afaa69f10edd69 (cited), flemish-enforcement-framework-decree-2023/p-c1c60852399454e8235df631 (context), flemish-enforcement-framework-decree-2023/p-9f9fff56f7ca029bfb6bca34 (context), flemish-enforcement-framework-decree-2023/p-88397e6bff2ecebfddbbea12 (cited), flemish-enforcement-framework-decree-2023/p-4c38f424da73938e9e06beb6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-19c45514-4f95-44f9-9623-12566348beed","kind":"exception","title":"Flemish enforcement decree art. 51: administratively imposed public restoration measures may be lifted or changed; once final, only if ineffective, no longer current or needing adaptation to changed circumstances","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-cdbf79913782c39f7e1094a7","quote":"Bestuurlijk opgelegde publieke herstelmaatregelen kunnen worden opgeheven of gewijzigd door een bevoegde herstelinstantie van hetzelfde bestuursniveau als de herstelinstantie die de maatregel heeft opgelegd."},{"id":"e2","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-0684d32fe3afaa69f10edd69","quote":"Dit decreet is volledig of gedeeltelijk van toepassing op Vlaamse regelgeving als dat bij decreet wordt bepaald en conform de voorwaarden die bepaald zijn in dat voormelde decreet."},{"id":"e3","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-cdbf79913782c39f7e1094a7","quote":"Wanneer de maatregelen, vermeld in het eerste lid, zijn opgenomen in een beslissing die niet meer vatbaar is voor een georganiseerd administratief beroep of een jurisdictioneel beroep, kunnen de maatregelen enkel nog worden opgeheven of gewijzigd in een van de volgende omstandigheden:"},{"id":"e4","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-cdbf79913782c39f7e1094a7","quote":"1° de maatregel blijkt niet werkzaam;"},{"id":"e5","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-cdbf79913782c39f7e1094a7","quote":"2° de maatregel is niet langer actueel;"},{"id":"e6","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-cdbf79913782c39f7e1094a7","quote":"3° de maatregel moet worden aangepast aan gewijzigde omstandigheden."},{"id":"e7","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-88397e6bff2ecebfddbbea12","quote":"Inwerkingtreding : 8 september 2023"}],"actor":{"text":"A competent restoration authority of the same administrative level as the authority that imposed the measure.","evidenceIds":["e1"]},"action":{"text":"May lift or change administratively imposed public restoration measures.","evidenceIds":["e1"]},"conditions":[{"text":"The decree applies to a body of Flemish regulation only where another decree says so, in full or in part and under the conditions of that decree (art. 3).","evidenceIds":["e2"]},{"text":"If the measures are in a decision that is no longer open to an organised administrative appeal or a judicial appeal, they may be lifted or changed only if the measure proves ineffective, is no longer current, or must be adapted to changed circumstances.","evidenceIds":["e3","e4","e5","e6"]}],"limitations":["Research package(s) rq-04c89736bd9f1c398f1b09faaf38d46d, rq-6bbccecc1b253002cb5175f4b72d7b49, rq-bd59536a23915fc452b179c4719fec67. Sources: archived Justel consolidated Dutch text of the Flemish framework decree of 14 July 2023 on the enforcement of Flemish regulation (Kaderdecreet Vlaamse Handhaving; decree, LEGISLATION; title block: published 29 August 2023, in force 8 September 2023, text updated to 12 June 2026) and, where cited, the Codex Vlaanderen consolidated JSON of the same decree (publisher article-version IDs and dates are metadata, not verified). Passages headed 'TOEKOMSTIG RECHT' in Justel carry the amendments of the decree of 5 June 2026 with entry into force 8 September 2026 per their footnotes.","Current applicability and effective period are unverified beyond the archived footnotes and Codex version dates; check the authentic publication, the implementing decrees and the sectoral decree that declares this framework applicable. No executable rule; empty collections do not imply absence.","The records on Flemish rules that have been brought under this decree were not checked (environment, spatial planning, soil, waste, energy, heritage).","Split on 23 December 2026 from lk-54c4cbd5-6d6e-4f8f-96f2-c5cbed3e26c9; this record states only lifting or changing an administrative restoration measure (art. 51).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-54c4cbd5-6d6e-4f8f-96f2-c5cbed3e26c9","evidenceIds":["e1"],"note":"Atomic successor: lifting or changing an administrative restoration measure (art. 51)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-09-08","evidenceIds":["e7","e2"],"note":"Start of the Flemish framework decree on enforcement of 14 July 2023 (Justel header). The archived text shows no later amendment of the parts of art. 51 stated here. Art. 3 makes the decree apply to a body of Flemish rules only once another decree says so; this is therefore the start of the provision in the framework decree itself, not the start for each policy field."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-20738ef2-4e8d-434d-a446-e814fe9fbc7e

- inputSha256: `fbeaba349cdfcdfe930b191caebad3860fc13592607e6a57c62dd58da6c27a2d`
- dependencyDigests: `{}`
- passages: flemish-enforcement-framework-decree-2023/p-f76f722d82328fadfe2d6ec6 (context), flemish-enforcement-framework-decree-2023/p-c6a18f67ee000db57905456b (cited), flemish-enforcement-framework-decree-2023/p-9a55c7caf3991104602f4824 (cited), flemish-enforcement-framework-decree-2023/p-57821b6440c4df6e7a537145 (context), flemish-enforcement-framework-decree-2023-codex/p-83a3f0eef79812e4e4a69df8 (context), flemish-enforcement-framework-decree-2023-codex/p-51b62b2076717ffd37f8b057 (cited), flemish-enforcement-framework-decree-2023-codex/p-d26dc63a76546396fdf3b556 (context), flemish-enforcement-framework-decree-2023-codex/p-2397bff5169689f7acb93518 (context), flemish-enforcement-framework-decree-2023-codex/p-8990efc7f81756f4735c351f (cited), flemish-enforcement-framework-decree-2023/p-9f9fff56f7ca029bfb6bca34 (context), flemish-enforcement-framework-decree-2023/p-88397e6bff2ecebfddbbea12 (cited), flemish-enforcement-framework-decree-2023/p-4c38f424da73938e9e06beb6 (context), flemish-enforcement-framework-decree-2023/p-3ef2416e7e6f31b79f75d3f7 (context), flemish-enforcement-framework-decree-2023/p-0684d32fe3afaa69f10edd69 (cited), flemish-enforcement-framework-decree-2023/p-c1c60852399454e8235df631 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-20738ef2-4e8d-434d-a446-e814fe9fbc7e","kind":"threshold","title":"Simplified sanction procedure for infringements fined at most EUR 1,000: fine without prior defence, objection within thirty days","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-c6a18f67ee000db57905456b","quote":"De vereenvoudigde bestuurlijke sanctieprocedure is van toepassing op inbreuken die sanctioneerbaar zijn met een bestuurlijke geldboete van maximaal 1000 euro."},{"id":"e2","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-9a55c7caf3991104602f4824","quote":"een bestuurlijke geldboete op op basis van het bestuurlijk sanctiedossier, zonder hen voorafgaandelijk in de gelegenheid te stellen een verweer te voeren."},{"id":"e3","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-9a55c7caf3991104602f4824","quote":"1° om de aanvullende sancties, vermeld in artikel 29 en 30, op te leggen;"},{"id":"e4","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-51b62b2076717ffd37f8b057","versionId":"1483333","versionStart":"2023-09-08","quote":"de mogelijkheid om binnen een vervaltermijn van dertig dagen na de kennisgeving van de sanctiebeslissing bezwaar aan te tekenen, en daarbij een schriftelijk verweer te voegen."},{"id":"e5","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-8990efc7f81756f4735c351f","versionId":"1483332","versionStart":"2023-09-08","quote":"De vereenvoudigde bestuurlijke sanctieprocedure is van toepassing op inbreuken die sanctioneerbaar zijn met een bestuurlijke geldboete van maximaal 1000 euro."},{"id":"e6","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-88397e6bff2ecebfddbbea12","quote":"Inwerkingtreding : 8 september 2023"},{"id":"e7","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-0684d32fe3afaa69f10edd69","quote":"Dit decreet is volledig of gedeeltelijk van toepassing op Vlaamse regelgeving als dat bij decreet wordt bepaald en conform de voorwaarden die bepaald zijn in dat voormelde decreet."}],"actor":{"text":"Fining authority and the infringer (and undertaking of art. 27 § 3).","evidenceIds":["e2"]},"action":{"text":"For infringements fined at most EUR 1,000 the authority may impose the fine directly on the basis of the file without a prior defence.","evidenceIds":["e1","e2","e5"]},"exceptions":[{"text":"No additional sanctions (arts. 29-30) or probation conditions in this procedure.","evidenceIds":["e3"]}],"timing":[{"text":"Objection with written defence within a 30-day time bar from notification of the decision.","evidenceIds":["e4"]}],"quantities":[{"text":"Applies to infringements with a maximum administrative fine of EUR 1,000.","evidenceIds":["e1"]}],"limitations":["Research package(s) rq-04c89736bd9f1c398f1b09faaf38d46d, rq-80340dbdbdf3f6437f19e1dce05c8d66. Sources: archived Justel consolidated Dutch text of the Flemish framework decree of 14 July 2023 on the enforcement of Flemish regulation (Kaderdecreet Vlaamse Handhaving; decree, LEGISLATION; title block: published 29 August 2023, in force 8 September 2023, text updated to 12 June 2026) and, where cited, the Codex Vlaanderen consolidated JSON of the same decree (publisher article-version IDs and dates are metadata, not verified). Passages headed 'TOEKOMSTIG RECHT' in Justel carry the amendments of the decree of 5 June 2026 with entry into force 8 September 2026 per their footnotes.","Scope: under article 3 the decree applies to a body of Flemish regulation only where a decree declares it applicable (arts. 25, 26 and 84 apply to all Flemish regulation; arts. 4, 6 and 77-83 when the Flemish Government so decides). Which Flemish rules relevant to construction companies (environment, spatial planning, soil, waste, energy, heritage) have been brought under it was not checked.","Articles 43 and 44. Applies to infringements (administrative only), not offences.","Current applicability and effective period are unverified beyond the archived footnotes and Codex version dates; check the authentic publication, the implementing decrees and the sectoral decree that declares this framework applicable. No executable rule; empty collections do not imply absence.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-enforcement-framework-decree-2023 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-09-08","evidenceIds":["e4","e5","e6","e7"],"note":"Start of the Flemish framework decree on enforcement of 14 July 2023 (Justel header). The archived text shows no later amendment of the parts of arts. 43 and 44 stated here. Art. 3 makes the decree apply to a body of Flemish rules only once another decree says so; this is therefore the start of the provision in the framework decree itself, not the start for each policy field."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-reach-regulation-1907-2006 p-f1967d9ff5385049f5cbd53a (context by lk-f52c9128-6e8d-4c45-8847-1da915c0bb07)

```text
649-050-00-0
265-051-5
64741-50-0
Destillaten (aardolie), zware paraffinehoudende; niet of licht geraffineerde basisolie
(Een complexe verzameling koolwaterstoffen verkregen door vacuümdestillatie van het residu van de atmosferische destillatie van ruwe olie. Bestaat uit koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit van minstens 19 10-6 m2.s-1 bij 40 °C. Bevat een relatief grote hoeveelheid alifatische koolwaterstoffen.)
649-051-00-6
265-052-0
64741-51-1
Destillaten (aardolie), lichte nafteenhoudende; niet of licht geraffineerde basisolie
(Een complexe verzameling koolwaterstoffen verkregen door vacuümdestillatie van het residu van de atmosferische destillatie van ruwe olie. Bestaat uit koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit die minder is dan 19 10-6 m2.s-1 bij 40 °C. Bevat relatief weinig normale paraffinen.)
649-052-00-1
265-053-6
64741-52-2
Destillaten (aardolie), zware nafteenhoudende; niet of licht geraffineerde basisolie
(Een complexe verzameling koolwaterstoffen verkregen door vacuümdestillatie van het residu van de atmosferische destillatie van ruwe olie. Bestaat uit koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit van minstens 19 10-6 m2.s-1 bij 40 °C. Bevat relatief weinig normale paraffinen.)
649-053-00-7
265-054-1
64741-53-3
Destillaten (aardolie), met zuur behandelde zware nafteenhoudende fractie; niet of licht geraffineerde basisolie
(Een complexe verzameling koolwaterstoffen verkregen als het raffinaat uit een zwavelzuurbehandelingsproces. Bestaat uit koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit van minstens 19 10-6 m2.s-1 bij 40 °C. Bevat relatief weinig normale paraffinen.)
```

### eu-reach-regulation-1907-2006 p-32d749ff62005a73ad427020 (cited by lk-f52c9128-6e8d-4c45-8847-1da915c0bb07, lk-f52c9128-6e8d-4c45-8847-1da915c0bb08)

```text
649-054-00-2
265-117-3
64742-18-3
Destillaten (aardolie), zuurbehandelde lichte nafteenhoudende; niet of licht geraffineerde basisolie
(Een complexe verzameling koolwaterstoffen die wordt verkregen als het raffinaat uit een zwavelzuurbehandelingsproces. Bestaat uit koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit die kleiner is dan 19 10-6 m2.s-1 bij 40 °C. Bevat relatief weinig normale paraffinen.)
649-055-00-8
265-118-9
64742-19-4
Destillaten (aardolie), zuurbehandelde zware paraffinehoudende; niet of licht geraffineerde basisolie
(Een complexe verzameling koolwaterstoffen die wordt verkregen als het raffinaat uit een zwavelzuurbehandelingsproces. Bestaat voornamelijk uit verzadigde koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit die minstens 19 10-6 m2.s-1 is bij 40 °C.)
649-056-00-3
265-119-4
64742-20-7
Destillaten (aardolie), zuurbehandelde lichte paraffinehoudende; niet of licht geraffineerde basisolie
(Een complexe verzameling koolwaterstoffen die wordt verkregen als het raffinaat uit een zwavelzuurbehandelingsproces. Bestaat voornamelijk uit verzadigde koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit die kleiner is dan 19 10-6 m2.s-1 bij 40 °C.)
649-057-00-9
265-121-5
64742-21-8
Destillaten (aardolie), chemisch geneutraliseerde zware paraffinehoudende; niet of licht geraffineerde basisolie
(Een complexe verzameling koolwaterstoffen die wordt verkregen uit een behandelingsproces waarbij zure materialen worden verwijderd. Bestaat voornamelijk uit koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit die minstens 19 10-6 m2.s-1 is bij 40 °C. Bevat een relatief grote hoeveelheid alifatische koolwaterstoffen.)
```

### eu-reach-regulation-1907-2006 p-f29fffdd246ff3ce5bafc743 (cited by lk-f52c9128-6e8d-4c45-8847-1da915c0bb07, lk-f52c9128-6e8d-4c45-8847-1da915c0bb08)

```text
649-058-00-4
265-127-8
64742-27-4
Destillaten (aardolie), chemisch geneutraliseerde lichte paraffinehoudende; niet of licht geraffineerde basisolie
(Een complexe verzameling koolwaterstoffen die wordt verkregen uit een behandelingsproces waarbij zure materialen worden verwijderd. Bestaat uit koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit die kleiner is dan 19 10-6 m2.s-1 bij 40 °C.)
649-059-00-X
265-128-3
64742-28-5
Destillaten (aardolie), chemisch geneutraliseerde zware nafteenhoudende; niet of licht geraffineerde basisolie
(Een complexe verzameling koolwaterstoffen die wordt verkregen uit een behandelingsproces waarbij zure materialen worden verwijderd. Bestaat uit koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit die minstens 19 10-6 m2.s-1 is bij 40 °C. Bevat relatief weinig normale paraffinen.)
649-060-00-5
265-135-1
64742-34-3
Destillaten (aardolie), chemisch geneutraliseerde lichte nafteenhoudende; niet of licht geraffineerde basisolie
(Een complexe verzameling koolwaterstoffen die wordt verkregen uit een behandelingsproces waarbij zure materialen worden verwijderd. Bestaat uit koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit die kleiner is dan 19 10-6 m2.s-1 bij 40 °C. Bevat relatief weinig normale paraffinen.)
649-061-00-0
265-136-7
64742-35-4
Gassen (aardolie), katalytisch gekraakte nafta depropanisator-topproducten, C3-rijke zuurvrije; Petroleumgas
(Een complexe verzameling koolwaterstoffen, verkregen door fractionering van katalytisch gekraakte koolwaterstoffen en behandeld om zure onzuiverheden te verwijderen. Bestaat uit koolwaterstoffen, met carbonaatnummers tussen C2 tot en met C4, overwegend C3.)
```

### eu-reach-regulation-1907-2006 p-68ce7d4b9541d89bf537a728 (cited by lk-f52c9128-6e8d-4c45-8847-1da915c0bb07, lk-fd40c0dd-b350-47bb-a938-c0045cc4c4a9)

```text
Noot A
Onverminderd artikel 17, lid 2, van Verordening (EG) nr. 1272/2008 moet op het etiket als naam van de stof een van de benamingen uit deel 3 van bijlage VI bij die verordening worden gebruikt.
In dat deel 3 wordt soms een algemene benaming gebruikt, zoals „verbindingen” of „zouten”. In dat geval moet de leverancier die de stof in de handel brengt, op het etiket de juiste naam vermelden, met inachtneming van sectie 1.1.1.4 van bijlage VI bij Verordening (EG) nr. 1272/2008.
▼M14
Noot B
Sommige stoffen (zoals zuren en basen) worden als waterige oplossingen met uiteenlopende concentraties op de markt gebracht en deze oplossingen moeten derhalve, al naar het aan iedere concentratie verbonden gevaar, anders worden ingedeeld en geëtiketteerd.
▼M5
Noot C
Sommige organische stoffen kunnen in de vorm van een specifiek isomeer of als mengsel van verschillende isomeren in de handel worden gebracht.
Noot D
Sommige stoffen die spontaan kunnen polymeriseren of ontleden, worden meestal in een gestabiliseerde vorm in de handel gebracht. In deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 zijn die stoffen in gestabiliseerde vorm opgenomen.
Dergelijke stoffen worden echter soms in een niet-gestabiliseerde vorm in de handel gebracht. In dat geval moet de leverancier die een dergelijke stof in de handel brengt, op het etiket de naam van de stof met daaraan toegevoegd de vermelding „niet-gestabiliseerd” aangeven.
Noot J
De stof hoeft niet als kankerverwekkend of mutageen te worden ingedeeld als kan worden aangetoond dat zij minder dan 0,1 gewichtsprocent benzeen (EG-nr. 200-753-7) bevat.
Noot K
De stof hoeft niet als kankerverwekkend of mutageen te worden ingedeeld als kan worden aangetoond dat zij minder dan 0,1 gewichtsprocent buta-1,3-dieen (EG-nr. 203-450-8) bevat.
Noot L:
De stof hoeft niet als kankerverwekkend te worden ingedeeld als kan worden aangetoond dat zij minder dan 3 % DMSO-extract bevat, gemeten volgens IP 346.
Noot M:
De stof hoeft niet als kankerverwekkend te worden ingedeeld als kan worden aangetoond dat zij minder dan 0,005 gewichtsprocent benzo[a]pyreen (EG-nr. 200-028-5) bevat.
```

### eu-reach-regulation-1907-2006 p-8cca7611dc25f0337878d39b (cited by lk-f52c9128-6e8d-4c45-8847-1da915c0bb07, lk-fd40c0dd-b350-47bb-a938-c0045cc4c4a9)

```text
Noot N:
De stof hoeft niet als kankerverwekkend te worden ingedeeld als volledig bekend is hoe de raffinage daarvan is verlopen en kan worden aangetoond dat zij is geproduceerd uit een stof die niet kankerverwekkend is.
Noot P:
De stof hoeft niet als kankerverwekkend of mutageen te worden ingedeeld als kan worden aangetoond dat zij minder dan 0,1 gewichtsprocent benzeen (EG-nr. 200-753-7) bevat.
Noot R:
Indeling als kankerverwekkend is niet noodzakelijk voor vezels waarvan de naar de lengte gewogen meetkundig gemiddelde diameter, minus tweemaal de standaardfout, groter is dan 6 μm.
▼C1
Aanhangsel 1
▼M61
Vermelding 28 — Kankerverwekkende stoffen: categorie 1A
▼C1
Stoffen
Catalogus-nummer
EG-nummer
CAS-nummer
Nota’s
Chroom (VI) trioxide
024-001-00-0
215-607-8
1333-82-0
```

### eu-reach-regulation-1907-2006 p-060a4a4a72f8f00eeb732569 (context by lk-f52c9128-6e8d-4c45-8847-1da915c0bb07)

```text
►M5 — ◄
Zinkchromaat met inbegrip van zinkkaliumchromaat
024-007-00-3
▼M14
Nikkelmonoxide; [1]
028-003-00-2
215-215-7 [1]
1313-99-1 [1]
Nikkeloxide; [2]
234-323-5 [2]
11099-02-8 [2]
Bunseniet; [3]
- [3]
34492-97-2 [3]
Nikkeldioxide
028-004-00-8
234-823-3
12035-36-8
Dinikkeltrioxide
028-005-00-3
```

### eu-reach-regulation-1907-2006 p-bed4ea6bff2eabf9d0d47c4e (context by lk-f52c9128-6e8d-4c45-8847-1da915c0bb07, lk-f52c9128-6e8d-4c45-8847-1da915c0bb09, lk-f52c9128-6e8d-4c45-8847-1da915c0bb10, lk-fd40c0dd-b350-47bb-a938-c0045cc4c4a9)

```text
b) het onderhoud van installaties en apparaten die op 18 juni 1994 reeds in een lidstaat in bedrijf waren.
Voor de toepassing van punt a) mogen de lidstaten ter wille van de bescherming van de gezondheid en het milieu het gebruik op hun grondgebied van deze installaties of apparaten vóór hun afdanking verbieden.
25. Monomethyldichloordifenylmethaan
Handelsnaam: Ugilec 121
Ugilec 21
Mag niet in de handel worden gebracht of worden gebruikt als stof of in mengsels.
Voorwerpen die deze stof bevatten, mogen niet in de handel worden gebracht.
26. Monomethyldibroomdifenylmethaan, broombenzylbroomtolueen, mengsel van isomeren
Handelsnaam: DBBT
CAS-nr. 99688-47-8
Mag niet in de handel worden gebracht of worden gebruikt als stof of in mengsels.
Voorwerpen die deze stof bevatten, mogen niet in de handel worden gebracht.
27. Nikkel
CAS-nr. 7440-02-0
EG-nr. 231-111-4 en nikkelverbindingen
1. Mogen niet worden gebruikt:
a) in staafjes die in gaatjes in de oren en in andere delen van het menselijke lichaam worden geplaatst, tenzij de hoeveelheid nikkel die uit dergelijke staafjes vrijkomt, niet groter is dan 0,2 μg/cm2/week (migratielimiet);
b) in voorwerpen bestemd om in direct en langdurig contact met de huid te komen, zoals:
— oorbellen,
— halskettingen, armbanden en kettingen, enkelringen en vingerringen,
```

### eu-reach-regulation-1907-2006 p-2f0deba64ba7d009ad29073c (cited by lk-f52c9128-6e8d-4c45-8847-1da915c0bb07, lk-f52c9128-6e8d-4c45-8847-1da915c0bb09, lk-f52c9128-6e8d-4c45-8847-1da915c0bb10, lk-fd40c0dd-b350-47bb-a938-c0045cc4c4a9)

```text
— armbandhorlogekasten, horlogebanden en -sluitingen,
— drukknopen, sluitingen, klinknagels, ritssluitingen en metalen merktekens, wanneer deze in kleding worden gebruikt,
indien de hoeveelheid nikkel die vrijkomt uit delen van deze voorwerpen die in direct en langdurig contact met de huid komen, groter is dan 0,5 μg/cm2/week;
c) in voorwerpen zoals de onder b) genoemde, wanneer deze een niet-nikkelen coating hebben, tenzij deze coating voldoende is om ervoor te zorgen dat de hoeveelheid nikkel die vrijkomt uit de delen van dergelijke voorwerpen die in direct en langdurig contact met de huid komen, niet groter is dan 0,5 μg/cm2/week gedurende een periode van ten minste twee jaar van normaal gebruik van het voorwerp.
2. Voorwerpen die onder punt 1 vallen, mogen niet in de handel worden gebracht tenzij zij voldoen aan de in dat punt genoemde voorschriften.
3. De door het Europees Comité voor Normalisatie (CEN) vastgestelde normen worden gebruikt als testmethoden om aan te tonen dat voorwerpen aan de punten 1 en 2 voldoen.
►M49 28. Stoffen die in bijlage VI, deel 3, van Verordening (EG) nr. 1272/2008 als kankerverwekkende stof van categorie 1A of 1B zijn ingedeeld en in respectievelijk aanhangsel 1 of 2 zijn opgenomen.
29. Stoffen die in bijlage VI, deel 3, van Verordening (EG) nr. 1272/2008 als in geslachtscellen mutagene stof van categorie 1A of 1B zijn ingedeeld en in respectievelijk aanhangsel 3 of 4 zijn opgenomen.
30. Stoffen die in bijlage VI, deel 3, van Verordening (EG) nr. 1272/2008 als voor de voortplanting giftige stof van categorie 1A of 1B zijn ingedeeld en in respectievelijk aanhangsel 5 of 6 zijn opgenomen. ◄
Onverminderd de andere delen van deze bijlage is het volgende op de vermeldingen 28 tot en met 30 van toepassing:
1. Mogen niet in de handel worden gebracht of worden gebruikt:
— als stof,
— als bestanddeel van andere stoffen, of
— in mengsels,
voor levering aan het grote publiek, in afzonderlijke concentraties gelijk aan of groter dan:
— hetzij de in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 vastgestelde desbetreffende specifieke concentratiegrens,
►M3
— hetzij de in deel 3 van bijlage I bij Verordening (EG) nr. 1272/2008 vastgestelde desbetreffende algemene concentratiegrens.
◄
Onverminderd de toepassing van andere communautaire bepalingen inzake de indeling, verpakking en etikettering van stoffen en mengsels zorgen de leveranciers er vóór het in de handel brengen voor dat op de verpakking van dergelijke stoffen en mengsels zichtbaar, leesbaar en onuitwisbaar het volgende wordt vermeld:
```

### eu-reach-regulation-1907-2006 p-fcb72f4013916f2e350f5bdb (cited by lk-f52c9128-6e8d-4c45-8847-1da915c0bb07, lk-f52c9128-6e8d-4c45-8847-1da915c0bb09, lk-f52c9128-6e8d-4c45-8847-1da915c0bb10, lk-fd40c0dd-b350-47bb-a938-c0045cc4c4a9)

```text
„Uitsluitend voor gebruik door professionele gebruiker”.
2. Punt 1 is echter niet van toepassing op:
a) geneesmiddelen voor menselijk of diergeneeskundig gebruik in de zin van Richtlijn 2001/82/EG en Richtlijn 2001/83/EG;
b) cosmetische producten in de zin van Richtlijn 76/768/EEG;
c) de volgende brandstoffen en olieproducten:
— brandstoffen als bedoeld in Richtlijn 98/70/EG,
— derivaten van minerale oliën, bestemd voor gebruik als brandstof in mobiele of vaste verbrandingsinstallaties,
— brandstoffen die in een gesloten systeem worden verkocht (bijvoorbeeld flessen vloeibaar gas);
►M3
d) kunstschilderverven die onder Verordening (EG) nr. 1272/2008 vallen; ◄ ►M14
e) de in aanhangsel 11, kolom 1, vermelde stoffen voor de in kolom 2 van dat aanhangsel vermelde toepassingen. Indien in kolom 2 van aanhangsel 11 een datum wordt vermeld, geldt de afwijking tot en met die datum; ◄ ►M61
f) hulpmiddelen die onder Verordening (EU) 2017/745 vallen. ◄
31.
a) Creosoot; benzol-wasolie
CAS-nr. 8001-58-9
EG-nr. 232-287-5
b) Creosootolie; benzol-wasolie
CAS-nr. 61789-28-4
EG-nr. 263-047-8
c) Destillaten (koolteer), naftaleenoliën; naftaleenolie
```

### eu-reach-regulation-1907-2006 p-106710999fcf41d45aa88ed5 (context by lk-f52c9128-6e8d-4c45-8847-1da915c0bb07, lk-f52c9128-6e8d-4c45-8847-1da915c0bb09, lk-f52c9128-6e8d-4c45-8847-1da915c0bb10, lk-fd40c0dd-b350-47bb-a938-c0045cc4c4a9)

```text
CAS-nr. 84650-04-4
EG-nr. 283-484-8
d) Creosootolie, acenafteenfractie; benzol-wasolie
CAS-nr. 90640-84-9
EG-nr. 283-484-8EG-nr. 292-605-3
e) Destillaten (koolteer), bovenste; zware antraceenolie
CAS-nr. 65996-91-0
EG-nr. 266-026-1
f) Antraceenolie
CAS-nr. 90640-80-5
EG-nr. 292-602-7
g) Teerzuren, kool, ruw; ruwe fenolen
CAS-nr. 65996-85-2
EG-nr. 266-019-3
h) Creosoot, hout
CAS-nr. 8021-39-4
EG-nr. 232-419-1
i) Lagetemperatuurkoolteerolie, alkalische; extractieresiduen (kool), lagetemperatuurkoolteer-alkalische
CAS-nr. 122384-78-5
EG-nr. 310-191-5
```

### eu-reach-regulation-1907-2006 p-cbffb5f457b22c7c3009a9e7 (cited by lk-f52c9128-6e8d-4c45-8847-1da915c0bb07, lk-f52c9128-6e8d-4c45-8847-1da915c0bb08, lk-f52c9128-6e8d-4c45-8847-1da915c0bb09, lk-f52c9128-6e8d-4c45-8847-1da915c0bb10, lk-f52c9128-6e8d-4c45-8847-1da915c0bb11, lk-f52c9128-6e8d-4c45-8847-1da915c0bb12, lk-fa24e709-8a7b-4c75-81b1-67f301e39be4, lk-fd40c0dd-b350-47bb-a938-c0045cc4c4a9)

```text
02006R1907 — NL — 22.06.2026 — 069.002
Onderstaande tekst dient louter ter informatie en is juridisch niet bindend. De EU-instellingen zijn niet aansprakelijk voor de inhoud. Alleen de besluiten die zijn gepubliceerd in het Publicatieblad van de Europese Unie (te raadplegen in EUR-Lex) zijn authentiek. Deze officiële versies zijn rechtstreeks toegankelijk via de links in dit document
►B
▼C1
VERORDENING (EG) Nr. 1907/2006 VAN HET EUROPEES PARLEMENT EN DE RAAD
van 18 december 2006
inzake de registratie en beoordeling van en de autorisatie en beperkingen ten aanzien van chemische stoffen (REACH), tot oprichting van een Europees Agentschap voor chemische stoffen, houdende wijziging van Richtlijn 1999/45/EG en houdende intrekking van Verordening (EEG) nr. 793/93 van de Raad en Verordening (EG) nr. 1488/94 van de Commissie alsmede Richtlijn 76/769/EEG van de Raad en de Richtlijnen 91/155/EEG, 93/67/EEG, 93/105/EG en 2000/21/EG van de Commissie
(Voor de EER relevante tekst)
▼B
(PB L 396 van 30.12.2006, blz. 1)
Gewijzigd bij:
Publicatieblad
nr.
blz.
datum
M1
VERORDENING (EG) Nr. 1354/2007 VAN DE RAAD van 15 november 2007
L 304
1
22.11.2007
```

### eu-reach-regulation-1907-2006 p-b3cd4f746183c5f904dffe22 (context by lk-f52c9128-6e8d-4c45-8847-1da915c0bb07, lk-f52c9128-6e8d-4c45-8847-1da915c0bb08, lk-f52c9128-6e8d-4c45-8847-1da915c0bb09, lk-f52c9128-6e8d-4c45-8847-1da915c0bb10, lk-f52c9128-6e8d-4c45-8847-1da915c0bb11, lk-f52c9128-6e8d-4c45-8847-1da915c0bb12, lk-fa24e709-8a7b-4c75-81b1-67f301e39be4, lk-fd40c0dd-b350-47bb-a938-c0045cc4c4a9)

```text
►M2
VERORDENING (EG) Nr. 987/2008 VAN DE COMMISSIE van 8 oktober 2008
L 268
14
9.10.2008
►M3
VERORDENING (EG) Nr. 1272/2008 VAN HET EUROPEES PARLEMENT EN DE RAAD van 16 december 2008
L 353
1
31.12.2008
►M4
VERORDENING (EG) Nr. 134/2009 VAN DE COMMISSIE van 16 februari 2009
L 46
3
17.2.2009
►M5
VERORDENING (EG) Nr. 552/2009 VAN DE COMMISSIE van 22 juni 2009
L 164
7
26.6.2009
```

### eu-reach-regulation-1907-2006 p-804d56b616c05a832817d66c (context by lk-f52c9128-6e8d-4c45-8847-1da915c0bb08)

```text
649-062-00-6
270-755-0
68477-73-6
►M5 — ◄ K
Gassen (aardolie), katalytische kraker; Petroleumgas
(Een complexe verzameling koolwaterstoffen, verkregen door de destillatie van de producten van een katalytisch kraakproces. Bestaat voornamelijk uit alifatische koolwaterstoffen, met carbonaatnummers overwegend tussen C1 tot en met C6.)
649-063-00-1
270-756-6
68477-74-7
►M5 — ◄ K
Gassen (aardolie), katalytische kraker, C1-5-rijk; Petroleumgas
(Een complexe verzameling koolwaterstoffen, verkregen door de destillatie van de producten van een katalytisch kraakproces. Bevat alifatische koolwaterstoffen, met carbonaatnummers tussen C1 tot en met C6, overwegend C1 tot en met C5.)
649-064-00-7
270-757-1
68477-75-8
►M5 — ◄ K
Gassen (aardolie), katalytisch gepolymeriseerde nafta-stabilisator topfractie, C2-4-rijk; Petroleumgas
(Een complexe verzameling koolwaterstoffen, verkregen door de fractioneringsstabilisatie van katalytisch gepolymeriseerde nafta. Bevat alifatische koolwaterstoffen, met carbonaatnummers C2 tot en met C6, overwegend C2 tot en met C4.)
649-065-00-2
270-758-7
```

### eu-reach-regulation-1907-2006 p-c36ff17f3850c8b3ed873315 (cited by lk-f52c9128-6e8d-4c45-8847-1da915c0bb09, lk-f52c9128-6e8d-4c45-8847-1da915c0bb10, lk-fd40c0dd-b350-47bb-a938-c0045cc4c4a9)

```text
►M5 — ◄ K
Erioniet
650-012-00-0
12510-42-8
Asbest
650-013-00-6
12001-29-5
12001-28-4
132207-32-0
12172-73-5
77536-66-4
77536-68-6
77536-67-5
Aanhangsel 2
▼M61
Vermelding 28 — Kankerverwekkende stoffen: categorie 1B
▼C1
Stoffen
Catalogusnummer
EG-nummer
```

### eu-reach-regulation-1907-2006 p-c7f2a5171df9677d542430ac (cited by lk-f52c9128-6e8d-4c45-8847-1da915c0bb09, lk-f52c9128-6e8d-4c45-8847-1da915c0bb10, lk-fd40c0dd-b350-47bb-a938-c0045cc4c4a9)

```text
CAS-nummer
Nota’s
Beryllium
004-001-00-7
231-150-7
7440-41-7
Berylliumverbindingen met uitzondering van beryllium-aluminiumsilicaat
004-002-00-2
Berylliumoxide
004-003-00-8
215-133-1
1304-56-9
►M5 — ◄
▼M82
Diuron (ISO); 3-(3,4-Dichloorfenyl)-1,1-dimethylureum
006-015-00-9
206-354-4
330-54-1
▼C1
Sulfallaat (ISO); 2-chloorallyldiethyldithiocarbamaat
```

### eu-reach-regulation-1907-2006 p-259d41c2948c8db7450f4aa7 (context by lk-f52c9128-6e8d-4c45-8847-1da915c0bb09)

```text
006-038-00-4
202-388-9
95-06-7
Dimethylcarbamoylchloride
006-041-00-0
201-208-6
79-44-7
Diazomethaan
006-068-00-8
206-382-7
334-88-3
▼M14
O-Isobutyl-N-ethoxycarbonylthiocarbamaat
006-094-00-X
434-350-4
103122-66-3
O-hexyl-N-ethoxycarbonylthiocarbamaat
006-102-00-1
432-750-3
—
```

### eu-reach-regulation-1907-2006 p-e9e0b7ecdd4cefffaad70803 (context by lk-f52c9128-6e8d-4c45-8847-1da915c0bb09, lk-f52c9128-6e8d-4c45-8847-1da915c0bb10, lk-fd40c0dd-b350-47bb-a938-c0045cc4c4a9)

```text
270-751-9
68477-70-3
►M5 — ◄ K
Gassen (aardolie), bodemfracties uit depropanisator van katalytisch gekraakte gasolie, C4-rijk zuurvrij; Petroleumgas
(Een complexe verzameling koolwaterstoffen, verkregen door de fractionering van katalytisch gekraakte gasolie-koolwaterstofstroom en behandeld om waterstofsulfide en andere zure bestanddelen te verwijderen. Bestaat uit koolwaterstoffen, C3 tot en met C5, overwegend C4.)
649-208-00-9
270-752-4
68477-71-4
►M5 — ◄ K
Gassen (aardolie), katalytisch gekraakte nafta onderste debutanisatorfracties, C3-5-rijk; Petroleumgas
(Een complexe verzameling koolwaterstoffen, verkregen door de stabilisatie van katalytisch gekraakte nafta. Bestaat uit alifatische koolwaterstoffen, overwegend C3 tot en met C5.)
649-209-00-4
270-754-5
68477-72-5
►M5 — ◄ K
Restgas (aardolie), geïsomeriseerde nafta fractioneringsstabilisator; Petroleumgas
(Een complexe verzameling koolwaterstoffen, verkregen uit de fractioneringsstabilisatieproducten van geïsomeriseerde nafta. Bestaat voornamelijk uit koolwaterstoffen, overwegend C1 tot en met C4.)
649-210-00-X
269-628-2
68308-08-7
```

### eu-reach-regulation-1907-2006 p-630908fe656cfc28f83af993 (context by lk-f52c9128-6e8d-4c45-8847-1da915c0bb10)

```text
Kaliumdichromaat
024-002-00-6
231-906-6
7778-50-9
►M5 — ◄
Ammoniumdichromaat
024-003-00-1
232-143-1
7789-09-5
►M5 — ◄
▼M14
Natriumdichromaat
024-004-00-7
234-190-3
10588-01-9
▼M14 —————
▼C1
Chromyldichloride
024-005-00-2
239-056-8
```

### eu-reach-regulation-1907-2006 p-936677fa0105997b51203488 (cited by lk-f52c9128-6e8d-4c45-8847-1da915c0bb10)

```text
14977-61-8
Kaliumchromaat
024-006-00-8
232-140-5
7789-00-6
Calciumchromaat
024-008-00-9
237-366-8
13765-19-0
Strontiumchromaat
024-009-00-4
232-142-6
7789-06-2
Chroom (III) chromaat; chromichromaat; chroom (III) zout van chroom (VI) zuur
024-010-00-X
246-356-2
24613-89-6
Chroom (VI) verbindingen, met uitzondering van bariumchromaat en die verbindingen die elders in ►M5 bijlage VI bij Verordening (EG) nr. 1272/2008 ◄ genoemd worden
024-017-00-8
—
```

### eu-reach-regulation-1907-2006 p-4a5d4412d336e7df78357fbe (context by lk-f52c9128-6e8d-4c45-8847-1da915c0bb10)

```text
—
Natriumchromaat
024-018-00-3
231-889-5
7775-11-3
►M5 — ◄
▼M61
Kobalt
027-001-00-9
231-158-0
7440-48-4
▼C1
Kobaltdichloride
027-004-00-5
231-589-4
7646-79-9
►M5 — ◄
Kobaltsulfaat
027-005-00-0
233-334-2
```

### eu-reach-regulation-1907-2006 p-2399c27e59ca3d5809a82f23 (context by lk-f52c9128-6e8d-4c45-8847-1da915c0bb10)

```text
b)
andere informatie over het bioaccumulatiepotentieel, mits de geschiktheid en betrouwbaarheid ervan redelijkerwijze kunnen worden aangetoond, zoals:
—
resultaten van een bioaccumulatieonderzoek aan terrestrische soorten;
—
gegevens uit wetenschappelijke analyses van menselijke lichaamsvochten of weefsels, zoals bloed, melk of vet;
—
detectie van een verhoogd niveau in biota, met name in bedreigde diersoorten of in kwetsbare populaties, vergeleken met het niveau in het omringende milieu;
—
resultaten van een onderzoek naar de chronische toxiciteit bij dieren;
—
beoordeling van het toxicokinetisch gedrag van de stof;
c)
informatie over het vermogen van de stof tot biomagnificatie in de voedselketen, voor zover mogelijk uitgedrukt door biomagnificatiefactoren of trofische magnificatiefactoren.
3.2.3. Beoordeling van T-eigenschappen:
a)
resultaten van onderzoek naar toxiciteit op lange termijn bij ongewervelde dieren overeenkomstig punt 9.1.5 van bijlage IX;
b)
resultaten van onderzoek naar toxiciteit op lange termijn bij vissen overeenkomstig punt 9.1.6 van bijlage IX;
c)
```

### eu-reach-regulation-1907-2006 p-94ac4500d1d9125217be0072 (cited by lk-f52c9128-6e8d-4c45-8847-1da915c0bb10)

```text
resultaten van groeiremmingsonderzoek bij waterplanten overeenkomstig punt 9.1.2 van bijlage VII;
d)
de stof voldoet aan de criteria om te worden ingedeeld als „kankerverwekkend” van categorie 1A of 1B (toegekende waarschuwingszinnen: H350 of H350i), „mutageen voor kiemcellen” van categorie 1A of 1B (toegekende waarschuwingszin: H340), „giftig voor de voortplanting” van categorie 1A, 1B en/of 2 (toegekende waarschuwingszinnen: H360, H360F, H360D, H360FD, H360Fd, H360fD, H361, H361f, H361d of H361fd) of „toxisch voor specifieke doelorganen na herhaalde dosis” van categorie 1 of 2 (toegekende waarschuwingszinnen: H372 of H373) overeenkomstig Verordening (EG) nr. 1272/2008;
e)
resultaten van onderzoek naar toxiciteit op lange termijn of giftigheid voor de voortplanting bij vogels overeenkomstig punt 9.6.1 van bijlage X;
f)
andere informatie, mits de geschiktheid en betrouwbaarheid ervan redelijkerwijze kunnen worden aangetoond.
▼C1
BIJLAGE XIV
LIJST VAN AUTORISATIEPLICHTIGE STOFFEN
▼C4
Vermelding nr.
Stof
Intrinsieke eigenschap(pen) bedoeld in artikel 57
Overgangsregelingen
Vrijgestelde (categorieën van) vormen van gebruik
Herbeoordelingsperioden
Uiterste aanvraagdatum (1)
Verbodsdatum (2)
1.
```

### eu-reach-regulation-1907-2006 p-f3207fa3663a32a40df6ee91 (context by lk-f52c9128-6e8d-4c45-8847-1da915c0bb10)

```text
5-tert-butyl-2,4,6-trinitro-m-xyleen
(Muskusxyleen)
EG-nr.: 201-329-4
CAS-nr.: 81-15-2
zPzB
21 februari 2013
21 augustus 2014
—
—
2.
4,4’-diaminodifenylmethaan
(MDA)
EG-nr.: 202-974-4
CAS-nr.: 101-77-9
Kankerverwekkend
(categorie 1B)
21 februari 2013
21 augustus 2014
—
—
```

### eu-reach-regulation-1907-2006 p-dab95ad580a7c6765e4b71fd (context by lk-f52c9128-6e8d-4c45-8847-1da915c0bb10)

```text
(categorie 1B)
22 mei 2016
22 november 2017
—
—
27.
2,2′-Dichloor-4,4′-methyleendianiline (MOCA)
EG-nr.: 202-918-9
CAS-nr.: 101-14-4
Kankerverwekkend
(categorie 1B)
22 mei 2016 ►M43 (*1) ◄
22 november 2017 ►M43 (*2) ◄
—
—
28.
Dichroomtris(chromaat)
EG-nr.: 246-356-2
CAS-nr.: 24613-89-6
Kankerverwekkend
```

### eu-reach-regulation-1907-2006 p-bf7f32856e988350df6d8149 (cited by lk-f52c9128-6e8d-4c45-8847-1da915c0bb10)

```text
(categorie 1B)
22 juli 2017 ►M43 (*1) ◄
22 januari 2019 ►M43 (*2) ◄
—
—
29.
Strontiumchromaat
EG-nr.: 232-142-6
CAS-nr.: 7789-06-2
Kankerverwekkend
(categorie 1B)
22 juli 2017 ►M43 (*1) ◄
22 januari 2019 ►M43 (*2) ◄
—
—
30.
Kaliumhydroxyoctaoxodizinkaatdichromaat
EG-nr.: 234-329-8
CAS-nr.: 11103-86-9
Kankerverwekkend
```

### eu-reach-regulation-1907-2006 p-c7992d1ccb61992838ce131f (context by lk-f52c9128-6e8d-4c45-8847-1da915c0bb10)

```text
(categorie 1A)
22 juli 2017 ►M43 (*1) ◄
22 januari 2019 ►M43 (*2) ◄
—
—
31.
Pentazinkchromaatoctahydroxide
EG-nr.: 256-418-0
CAS-nr.: 49663-84-5
Kankerverwekkend
(categorie 1A)
22 juli 2017 ►M43 (*1) ◄
22 januari 2019 ►M43 (*2) ◄
—
—
▼M43
32.
1-Broompropaan (n-propylbromide)
EG-nr: 203-445-0
CAS-nr: 106-94-5
```

### eu-reach-regulation-1907-2006 p-40e8e67ab3fd330ebcb22d32 (context by lk-f52c9128-6e8d-4c45-8847-1da915c0bb11)

```text
284-900-00-0
84989-11-7
M
▼M14
Creosootolie, acenafteenfractie, acenafteenvrij;
Wasolie, herdestillaat;
[De olie die resteert na verwijdering door een kristallisatieproces van acenafteen uit acenafteenolie afkomstig uit koolteer. Bestaat voornamelijk uit naftaleen en alkylnaftalenen.]
648-043-00-X
292-606-9
90640-85-0
M
▼C1
Destillaten (koolteer), zware oliën; zware antraceenolie
(Destillaten die worden verkregen uit de gefractioneerde destillatie van koolteer uit bitumineuze kool, met een kooktraject van ongeveer 240 °C tot 400 °C. Voornamelijk samengesteld uit tri- en polynucleaire koolwaterstoffen en heterocyclische verbindingen.)
648-044-00-5
292-607-4
90640-86-1
Antraceenolie, zuurextract; antraceenolie, extractieresidu
(Een complexe verzameling koolwaterstoffen uit de van base ontdane fractie verkregen door de destillatie van koolteer, met een kooktraject van ongeveer 325 °C tot 365 °C. Bevat voornamelijk antraceen, fenantreen en alkylderivaten daarvan.)
648-046-00-6
```

### eu-reach-regulation-1907-2006 p-a07c9f138dfc7b36ad469023 (cited by lk-f52c9128-6e8d-4c45-8847-1da915c0bb11)

```text
295-274-3
91995-14-1
M
Destillaten (koolteer); zware antraceenolie
(Het destillaat van koolteer met een destillatietraject van ongeveer 100 °C tot 450 °C. Voornamelijk samengesteld uit aromatische koolwaterstoffen met twee- tot viervoudig gecondenseerde ringen, fenolhoudende verbindingen en aromatische stikstofbasen.)
648-047-00-1
266-027-7
65996-92-1
M
Destillaten (koolteer), pek, zware oliën; zware antraceenolie
(Het destillaat dat afkomstig is uit de destillatie van de pek die wordt verkregen uit bitumineuze hogetemperatuurteer. Voornamelijk samengesteld uit tri- en polynucleaire aromatische koolwaterstoffen, met een kooktraject van ongeveer 300 °C tot 470 °C. Het product kan tevens heteroatomen bevatten.)
648-048-00-7
295-312-9
91995-51-6
M
Destillaten (koolteer), pek; zware antraceenolie
(De olie die wordt verkregen uit de condensatie van de dampen uit de warmtebehandeling van pek. Voornamelijk samengesteld uit aromatische verbindingen met twee tot vier ringen en met een kooktraject van ongeveer 200 °C tot meer dan 400 °C.)
648-049-00-2
309-855-7
101316-49-8
```

### eu-reach-regulation-1907-2006 p-1fb2240571361a22422f66f4 (context by lk-f52c9128-6e8d-4c45-8847-1da915c0bb11)

```text
M
Destillaten (koolteer), zware oliën, pyreenfractie; zware antraceenolie, destillaat
(Het herdestillaat dat wordt verkregen uit de gefractioneerde destillatie van pekdestillaat met een kooktraject van ongeveer 350 °C tot 400 °C. Bestaat voornamelijk uit tri- en polynucleaire aromaten en heterocyclische koolwaterstoffen.)
648-050-00-8
295-304-5
91995-42-5
M
Destillaten (koolteer), pek, pyreenfractie; zware antraceenolie, destillaat
(Het herdestillaat dat wordt verkregen uit de gefractioneerde destillatie van pekdestillaat en een kooktraject heeft van ongeveer 380 °C tot 410 °C. Voornamelijk samengesteld uit tri- en polynucleaire aromatische koolwaterstoffen en heterocyclische verbindingen.)
648-051-00-3
295-313-4
91995-52-7
M
Paraffinewassen (kool), bruinkool-hogetemperatuurteer, behandeld met kool; steenkoolteerextract
(Een complexe verzameling koolwaterstoffen die wordt verkregen door de behandeling van lignietcarbonisatieteer met geactiveerde kool om sporenbestanddelen en onzuiverheden te verwijderen. Bestaat voornamelijk uit verzadigde vertakte en niet-vertakte koolwaterstoffen, overwegend groter dan C12.)
648-052-00-9
308-296-6
97926-76-6
M
Paraffinewassen (kool), bruinkool-hogetemperatuurteer, behandeld met kool; steenkoolteerextract
```

### eu-reach-regulation-1907-2006 p-83498585d16588c619b56914 (context by lk-f52c9128-6e8d-4c45-8847-1da915c0bb12)

```text
94114-54-2
J
Gasolie (kool), solventextractie, met waterstof gekraakte nafta
(Motorbrandstof, geproduceerd door het omvormen van de gezuiverde naftafractie van de producten van het met waterstof kraken van koolextract of de oplossing geproduceerd door het vloeibaarsolventextractie- of het superkritisch gas-extractieproces, met een kooktraject van ongeveer 30 °C tot 180 °C. Bestaat voornamelijk uit aromatische en naftenische verbindingen en alkylderivaten daarvan en alkylkoolwaterstoffen, overwegend C4 tot en met C9.)
648-151-00-7
302-691-7
94114-55-3
J
Destillaten (kool), solventextractie met waterstof gekraakte middenfractie
(Destillaat, verkregen door het met waterstof kraken van koolextract of de oplossing geproduceerd door het vloeibaarsolventextractie- of het superkritisch gas-extractieproces, met een kooktraject van ongeveer 180 °C tot 300 °C. Bestaat voornamelijk uit aromatische verbindingen met twee ringen, gehydrogeneerde aromatische en naftenische verbindingen en alkylderivaten daarvan en alkanen, overwegend C9 tot en met C14. Stikstof, zwavel en zuurstof bevattende verbindingen zijn eveneens aanwezig.)
648-152-00-2
302-692-2
94114-56-4
J
Destillaten (kool), solventextractie met waterstof gekraakte gehydrogeneerde middenfractie
(Destillaat, verkregen door de hydrogenering van de met waterstof gekraakte middenfractie van koolextract of de oplossing geproduceerd door het vloeibaarsolventextractie- of het superkritisch gas-extractieproces, met een kooktraject van ongeveer 180 °C tot 280 °C. Bestaat voornamelijk uit gehydrogeneerde aromatische verbindingen met twee ringen en alkylderivaten daarvan en alkanen, overwegend C9 tot en met C14.)
648-153-00-8
302-693-8
94114-57-5
J
```

### eu-reach-regulation-1907-2006 p-292e74b3e0471f0fbdf411e2 (cited by lk-f52c9128-6e8d-4c45-8847-1da915c0bb12)

```text
Lichte olie (kool), semi-verkooksingsproces; lichte olie
(De vluchtige organische vloeistof die wordt gecondenseerd uit het gas dat vrijkomt bij de destructieve destillatie van kool bij lage temperatuur (minder dan 700 °C). Voornamelijk samengesteld uit C6-10-koolwaterstoffen.)
648-156-00-4
292-635-7
90641-11-5
J
Extracten (aardolie), licht nafteenhoudend destillaatsolvent
649-001-00-3
265-102-1
64742-03-6
►M5 — ◄
Extracten (aardolie), zwaar paraffinehoudend destillaatsolvent
649-002-00-9
265-103-7
64742-04-7
►M5 — ◄
Extracten (aardolie), licht paraffinehoudend destillaatsolvent
649-003-00-4
265-104-2
64742-05-8
```

### eu-reach-regulation-1907-2006 p-5e4f8f92c945eb4f7733f606 (context by lk-f52c9128-6e8d-4c45-8847-1da915c0bb12)

```text
►M5 — ◄
Extracten (aardolie), zwaar nafteenhoudend destillaatsolvent
649-004-00-X
265-111-0
64742-11-6
►M5 — ◄
Extracten (aardolie), licht vacuümgasoliesolvent
649-005-00-5
295-341-7
91995-78-7
►M5 — ◄
Koolwaterstoffen, C26-55-, rijk aan aromaten
649-006-00-0
307-753-7
97722-04-8
►M5 — ◄
Residuen (aardolie), atmosferische destillatietoren; stookolie
(Een complex residu, verkregen door atmosferische destillatie van ruwe olie. Bestaat uit koolwaterstoffen, overwegend groter dan C20 en kokend boven ongeveer 350 °C. Deze stroom bevat waarschijnlijk 5 of meer gewichtsprocenten aromatische koolwaterstoffen met vier- tot zesvoudig gecondenseerde ringen.)
649-008-00-1
265-045-2
```

### eu-reach-regulation-1907-2006 p-ca5978705e2a22911784e130 (cited by lk-f7738340-e560-4d7a-9232-113c839d0115)

```text
5. Punt 1, onder b), is niet van toepassing op wegwerptextielwaren. Onder „wegwerptextielwaren” worden textielwaren verstaan die zijn ontworpen om slechts eenmaal of voor een beperkte tijdsduur te worden gebruikt en niet zijn bestemd voor later gebruik voor dezelfde of een vergelijkbare toepassing.
6. De punten 1 en 2 zijn van toepassing onverminderd de toepassing van eventuele strengere beperkingen die in deze bijlage of in andere toepasselijke wetgeving van de Unie zijn opgenomen.
7. De Commissie herziet de vrijstelling van punt 3, onder d), en, indien zij dat passend acht, wijzigt dat punt dienovereenkomstig.
(*) Verordening (EU) 2016/425 van het Europees Parlement en de Raad van 9 maart 2016 betreffende persoonlijke beschermingsmiddelen en tot intrekking van Richtlijn 89/686/EEG van de Raad (PB L 81 van 31.3.2016, blz. 51).
(**) Verordening (EU) 2017/745 van het Europees Parlement en de Raad van 5 april 2017 betreffende medische hulpmiddelen, tot wijziging van Richtlijn 2001/83/EG, Verordening (EG) nr. 178/2002 en Verordening (EG) nr. 1223/2009, en tot intrekking van Richtlijnen 90/385/EEG en 93/42/EEG van de Raad (PB L 117 van 5.5.2017, blz. 1).
▼M53
73. (3,3,4,4,5,5,6,6,7,7,8,8,8-tridecafluoroctyl)silaantriol
Mono-, di- of tri-O-(alkyl)-derivaten daarvan (TDFA's)
1. Mogen niet in de handel worden gebracht voor levering aan het grote publiek na 2 januari 2021, afzonderlijk of in combinatie, in een concentratie gelijk aan of groter dan 2 ppb op basis van het gewicht van de organische oplosmiddelen bevattende mengsels, in sprayproducten.
2. Voor de toepassing van deze vermelding wordt onder „sprayproducten” verstaan: aerosolen, pompsprays en verstuivers die in de handel worden gebracht voor spraytoepassingen voor het waterdicht maken of impregneren.
3. Onverminderd de toepassing van andere EU-bepalingen inzake de indeling, verpakking en etikettering van stoffen en mengsels moet op de verpakking van sprayproducten die (3,3,4,4,5,5,6,6,7,7,8,8,8-tridecafluoroctyl)silaantriol en/of TDFA's bevatten in combinatie met organische oplosmiddelen als bedoeld in punt 1 en die in de handel worden gebracht voor professioneel gebruik duidelijk leesbaar en onuitwisbaar zijn vermeld: „Uitsluitend bestemd voor professionele gebruikers” en „Dodelijk bij inademing” met een afbeelding van het pictogram GHS06.
4. Punt 2.3 van het veiligheidsinformatieblad bevat de volgende informatie: „mengsels van (3,3,4,4,5,5,6,6,7,7,8,8,8-tridecafluoroctyl)silaantriol en/of elk van de mono-, di- of tri-O-(alkyl)-derivaten daarvan in een concentratie gelijk aan of groter dan 2 ppb en organische oplosmiddelen in sprayproducten zijn alleen bedoeld voor professionele gebruikers en worden gemarkeerd met het opschrift „Dodelijk bij inademing”.”
5. Onder de in de punten 1, 3 en 4 bedoelde organische oplosmiddelen vallen ook organische oplosmiddelen gebruikt als aerosoldrijfgas.
▼M59
74. Diisocyanaten, O=C=N-R-N=C=O, waarbij R een alifatische of aromatische koolwaterstofeenheid van onbepaalde lengte is
1. Mogen na 24 augustus 2023 niet als stoffen als zodanig, als bestanddeel in andere stoffen of in mengsels voor industrieel en beroepsmatig gebruik worden gebruikt, tenzij:
a) de concentratie aan diisocyanaten, afzonderlijk en in combinaties, lager is dan 0,1 gewichtsprocent, of
b) de werkgever of de zelfstandige ervoor zorgt dat industriële of beroepsmatige gebruikers vóór het gebruik van de stof(fen) of mengsel(s) met succes een opleiding over het veilig gebruik van diisocyanaten hebben voltooid.
2. Mogen na 24 februari 2022 niet als stoffen als zodanig, als bestanddeel in andere stoffen of in mengsels voor industrieel en beroepsmatig gebruik in de handel worden gebracht, tenzij:
a) de concentratie aan diisocyanaten, afzonderlijk en in combinaties, lager is dan 0,1 gewichtsprocent, of
```

### eu-reach-regulation-1907-2006 p-5cdce40254c4a95eda91574f (cited by lk-f7738340-e560-4d7a-9232-113c839d0115)

```text
b) de leverancier ervoor zorgt dat de ontvanger van de stof(fen) of mengsel(s) wordt voorzien van informatie over de voorschriften als bedoeld in punt 1, onder b), en dat op de verpakking, duidelijk te onderscheiden van de overige informatie op het etiket, de volgende tekst wordt aangebracht: “per 24 augustus 2023 moet voor industrieel of beroepsmatig gebruik een passende opleiding zijn voltooid”.
3. Voor de toepassing van deze vermelding wordt onder “industriële en beroepsmatige gebruiker(s)” verstaan: alle werknemers en zelfstandigen die met diisocyanaten als zodanig, als bestanddeel in andere stoffen of in mengsels voor industrieel en beroepsmatig gebruik werken, of toezicht houden op deze taken.
4. De in punt 1, onder b), bedoelde opleiding omvat de instructies over het onder controle houden van de blootstelling aan diisocyanaten via de huid en de luchtwegen op de werkplek, onverminderd eventuele nationale grenswaarden voor beroepsmatige blootstelling of andere passende risicobeheersmaatregelen op nationaal niveau. De opleiding wordt gegeven door een deskundige op het gebied van veiligheid en gezondheid op het werk die de benodigde competenties via een relevante beroepsopleiding heeft opgedaan. De opleiding omvat ten minste:
a) de in punt 5, onder a), genoemde opleidingsonderdelen voor alle vormen van industrieel en beroepsmatig gebruik;
b) de in punt 5, onder a) en b), genoemde opleidingsonderdelen voor de volgende vormen van gebruik:
— omgang met open mengsels bij omgevingstemperatuur (met inbegrip van schuimtunnels);
— spuiten in een geventileerde spuitcabine;
— aanbrengen met roller;
— aanbrengen met kwast;
— aanbrengen door onderdompeling en gieten;
— mechanische nabehandeling (bv. snijden) van niet volledig uitgeharde artikelen die niet meer warm zijn;
— schoonmaken en afval;
— alle andere toepassingen waarbij zich vergelijkbare blootstelling via de huid en/of door inademing kan voordoen;
c) de in punt 5, onder a), b) en c), genoemde opleidingsonderdelen voor de volgende vormen van gebruik:
— werken met niet volledig uitgeharde artikelen (bv. pas uitgehard, nog warm);
— toepassingen in gieterijen;
— onderhoud en reparaties waarvoor toegang tot apparatuur nodig is;
— open hantering van warme of hete formuleringen (> 45 °C);
— spuiten in de open lucht, met beperkte of alleen natuurlijke ventilatie (hieronder vallen ook grote bedrijfshallen) en hoogenergetische spuitprocessen (bv. schuim, elastomeren),
— en alle andere toepassingen waarbij zich vergelijkbare blootstelling via de huid en/of door inademing kan voordoen.
```

### eu-reach-regulation-1907-2006 p-b24307b2de743611584f52ee (cited by lk-f7738340-e560-4d7a-9232-113c839d0115)

```text
5. Onderdelen van de opleiding:
a) een basisopleiding, met inbegrip van online-opleiding, over:
— de chemische samenstelling van diisocyanaten;
— de toxicologische risico’s (waaronder acute toxiciteit);
— blootstelling aan diisocyanaten;
— grenswaarden voor beroepsmatige blootstelling;
— hoe sensibilisatie zich kan ontwikkelen;
— geur als indicatie van gevaar;
— het verband tussen vluchtigheid en risico’s;
— de viscositeit, de temperatuur en het moleculair gewicht van diisocyanaten;
— persoonlijke hygiëne;
— de benodigde persoonlijke beschermingsmiddelen, met instructies over het correcte gebruik en de beperkingen daarvan;
— de risico’s bij contact met de huid en blootstelling via inademing;
— het verband tussen de gekozen toepassing en de risico’s;
— huid- en ademhalingsbescherming;
— ventilatie;
— schoonmaken, lekkages, onderhoud;
— verwijdering van lege verpakkingen;
— bescherming van omstanders;
— het onderscheiden van de kritieke stadia in de omgang met het materiaal;
```

### eu-reach-regulation-1907-2006 p-e8f7c5027fe3de318d2941c2 (context by lk-f7738340-e560-4d7a-9232-113c839d0115)

```text
(NMP)
CAS-nr. 872-50-4
EG-nr. 212-828-1
1. Mag niet in de handel worden gebracht als stof als zodanig of in mengsels in een concentratie gelijk aan of groter dan 0,3 % na 9 mei 2020, tenzij de fabrikanten, importeurs en downstreamgebruikers afgeleide doses zonder effect (DNEL's) voor blootstelling van werknemers van 14,4 mg/m3 voor blootstelling via inademing en 4,8 mg/kg/dag bij dermale blootstelling hebben opgenomen in de desbetreffende chemische veiligheidsrapporten en veiligheidsinformatiebladen.
2. Mag niet worden vervaardigd of worden gebruikt als stof als zodanig of in mengsels in een concentratie gelijk aan of groter dan 0,3 % na 9 mei 2020, tenzij de fabrikanten en downstreamgebruikers passende risicobeheersmaatregelen nemen en zorgen voor operationele omstandigheden die garanderen dat de blootstelling van werknemers lager is dan de DNEL's overeenkomstig punt 1.
3. In afwijking van de punten 1 en 2 zijn de daarin vervatte verplichtingen met ingang van 9 mei 2024 van toepassing op het in de handel brengen voor gebruik als of het gebruik als oplosmiddel of reactieve stof bij het coaten van kabels.
▼M50
72. De in kolom 1 van de tabel in aanhangsel 12 vermelde stoffen:
1. Mogen na 1 november 2020 niet in de handel worden gebracht in:
a) kledingstukken of -accessoires;
b) andere textielwaren dan kledingstukken, die onder normale of redelijkerwijs te verwachten gebruiksomstandigheden in vergelijkbare mate als kledingstukken in aanraking komen met de menselijke huid, en
c) schoeisel;
indien de kledingstukken en -accessoires, andere textielwaren dan kledingstukken, of schoeisel bestemd zijn voor gebruik door consumenten en de stof aanwezig is in een concentratie, gemeten in homogeen materiaal, die gelijk is aan of groter is dan de voor die stof in aanhangsel 12 gespecificeerde concentratie.
2. Bij wijze van afwijking en in verband met het in de handel brengen van formaldehyde [CAS-nr. 50-00-0] in jassen, mantels of bekleding van meubels, bedraagt de voor de toepassing van punt 1 relevante concentratie gedurende de periode tussen 1 november 2020 en 1 november 2023 300 mg/kg. Daarna is de in aanhangsel 12 vermelde concentratie van toepassing.
3. Punt 1 is niet van toepassing op:
a) kledingstukken en -accessoires of schoeisel, of delen daarvan, die volledig zijn vervaardigd uit natuurlijk leder, vachten of huiden;
b) decoratieve bevestigingsmiddelen en verbindingsmiddelen van andere materialen dan textiel;
c) tweedehands kledingstukken en -accessoires en andere textielwaren dan kledingstukken of schoeisel;
d) kamerbrede tapijten en vloerbedekkingen van textiel voor gebruik binnenshuis, vloerkleden en lopers.
4. Punt 1 is niet van toepassing op kledingstukken en -accessoires, andere textielwaren dan kledingstukken, of schoeisel die binnen het toepassingsgebied van Verordening (EU) 2016/425 van het Europees Parlement en de Raad (*) of dat van Verordening (EU) 2017/745 van het Europees Parlement en de Raad (**) vallen.
```

### eu-reach-regulation-1907-2006 p-5c7a6b0b5a2585121cf54f8d (cited by lk-f7738340-e560-4d7a-9232-113c839d0115)

```text
— specifieke nationale codesystemen (indien van toepassing);
— veiligheid door gedrag;
— certificaten of schriftelijke stukken die aantonen dat een opleiding met succes is voltooid;
b) opleiding op een middelhoog niveau, met inbegrip van onlineopleiding, over:
— aanvullende gedragsgerelateerde aspecten;
— onderhoud;
— veranderingsmanagement;
— evaluatie van bestaande veiligheidsvoorschriften;
— het verband tussen de gekozen toepassing en de risico’s;
— certificaten of schriftelijke stukken die aantonen dat een opleiding met succes is voltooid;
c) opleiding op een hoger niveau, met inbegrip van onlineopleiding, over:
— alle benodigde aanvullende certificering voor de behandelde specifieke toepassingen;
— spuiten buiten een spuitcabine;
— open hantering van hete of warme formuleringen (> 45 °C);
— certificaten of schriftelijke stukken die aantonen dat een opleiding met succes is voltooid.
6. De opleiding moet voldoen aan de eisen van de lidstaat waar de industriële of beroepsmatige gebruiker(s) actief is/zijn. De lidstaten mogen hun eigen nationale voorschriften betreffende het gebruik van de stoffen of mengsels toepassen of blijven toepassen mits aan de in de punten 4 en 5 vastgestelde minimumvoorschriften wordt voldaan.
7. De in punt 2, onder b), genoemde leverancier zorgt ervoor dat de ontvangers opleidingsmateriaal en cursussen overeenkomstig de punten 4 en 5 krijgen in een officiële taal van de lidstaat waar de stof(fen) of het/de mengsel(s) worden geleverd. De opleiding is afgestemd op de specifieke kenmerken van de geleverde producten, waaronder de samenstelling, de verpakking en het ontwerp daarvan.
8. Het succesvol voltooien van de in de punten 4 en 5 bedoelde opleiding moet door de werkgever of de zelfstandige worden gedocumenteerd. De opleiding wordt ten minste om de vijf jaar vernieuwd.
9. De lidstaten nemen in hun verslagen uit hoofde van artikel 117, lid 1, de volgende informatie op:
a) alle eventueel door hen gestelde opleidingseisen en andere risicobeheersmaatregelen in verband met het industrieel en beroepsmatig gebruik van diisocyanaten waarin de nationale wetgeving voorziet;
```

### eu-reach-regulation-1907-2006 p-47766ef72cf4b5a7667e94d4 (context by lk-f7738340-e560-4d7a-9232-113c839d0115)

```text
b) het jaarlijkse aantal gemelde en erkende, aan diisocyanaten gerelateerde gevallen van beroepsastma en van beroepsaandoeningen van de luchtwegen en de huid;
c) de nationale grenzen voor beroepsmatige blootstelling voor diisocyanaten, in voorkomend geval;
d) informatie over handhavingsactiviteiten met betrekking tot deze beperking.
10. Deze beperking geldt onverminderd andere wetgeving van de Unie inzake de bescherming van de veiligheid en de gezondheid van werknemers op de werkplek.
▼M60
75.
Stoffen die:
a) in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 zijn ingedeeld:
— als kankerverwekkende stof, categorie 1A, 1B of 2, of mutageen voor geslachtscellen, categorie 1A, 1B of 2, behalve als de indeling van die stoffen uitsluitend is gebaseerd op de gevolgen van blootstelling door inademing;
— als voor de voortplanting giftig, categorie 1A, 1B of 2, behalve als de indeling van die stoffen uitsluitend is gebaseerd op de gevolgen van blootstelling door inademing;
— als huidallergeen van categorie 1, 1A of 1B;
— als bijtend voor de huid categorie 1, 1A, 1B of 1C, of irriterend voor de huid, categorie 2;
— wegens ernstig oogletsel, categorie 1 of irriterend voor de ogen, categorie 2, en/of
b) in bijlage II bij Verordening (EG) nr. 1223/2009 van het Europees Parlement en de Raad (*22) zijn opgenomen, en/of
c) met een voorwaarde in ten minste een van de kolommen g, h en i van de tabel in bijlage IV bij Verordening (EG) nr. 1223/2009 zijn opgenomen, en/of
d) in aanhangsel 13 bij deze bijlage zijn genoemd.
De aanvullende voorschriften in de punten 7 en 8 van kolom 2 van deze vermelding zijn van toepassing op alle voor tatoeagedoeleinden te gebruiken mengsels, ongeacht of zij een stof bevatten die onder a) tot en met d) van deze vermelding valt.
1. Mogen niet in de handel worden gebracht in mengsels voor tatoeagedoeleinden, en mengsels die dergelijke stoffen bevatten, mogen niet voor tatoeagedoeleinden worden gebruikt na 4 januari 2022 indien de stof(fen) in kwestie aanwezig is(zijn) of indien de volgende omstandigheden zich voordoen:
a) in het geval van een stof die in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 is ingedeeld als kankerverwekkende stof van categorie 1A, 1B of 2, of als voor geslachtscellen mutagene stof van categorie 1A, 1B of 2, de concentratie van die stof in het mengsel gelijk is aan of groter is dan 0,00005 gewichtspercent;
b) in het geval van een stof die in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 is ingedeeld als giftig voor de voortplanting, categorie 1A, 1B of 2, de concentratie van die stof in het mengsel gelijk is aan of groter is dan 0,001 gewichtspercent;
```

### wellbeing-at-work-code-2017 p-44eaf19339b2822e6b3f6a27 (context by lk-f7738340-e560-4d7a-9232-113c839d0115)

```text
Art. VI.1-26. De werkgever draagt er zorg voor dat informatie over noodmaatregelen terzake van gevaarlijke chemische agentia beschikbaar is.
De interne en externe diensten die bij ongevallen en noodsituaties optreden ontvangen een afschrift van deze informatie, die is vastgesteld in een document, dat deel uitmaakt van het noodplan.
Deze informatie omvat :
1� voorafgaande melding van relevante gevaren van de werkzaamheid, maatregelen voor het vaststellen van gevaren, voorzorgsmaatregelen en ter zake doende procedures, zodat de nooddiensten hun eigen procedures om in te grijpen en voorzorgsmaatregelen kunnen voorbereiden en
2� alle beschikbare informatie over specifieke gevaren die ontstaan of vermoedelijk zullen ontstaan bij een ongeval of noodsituatie, met inbegrip van informatie over procedures die overeenkomstig de artikelen VI.1-21 tot VI.1-26 zijn vastgesteld.
HOOFDSTUK VI. Informatie en opleiding van de werknemers
```

### wellbeing-at-work-code-2017 p-b57d005042e78362282c4565 (cited by lk-f7738340-e560-4d7a-9232-113c839d0115)

```text
Art. VI.1-27.De werkgever draagt er zorg voor dat het Comit� en de betrokken werknemers worden voorzien van :
1� de overeenkomstig artikel VI.1-6 tot VI.1-10 verkregen gegevens, en dat ze opnieuw op de hoogte worden gebracht telkens wanneer een verandering op de arbeidsplaats een wijziging van die gegevens ten gevolge heeft;
2� informatie over gevaarlijke chemische agentia op de arbeidsplaats, zoals hun identiteit en de plaats waar ze zich bevinden, de risico's voor [2 het welzijn]2, desbetreffende grenswaarden voor beroepsmatige blootstelling en andere wettelijke bepalingen;
3� opleiding en informatie over passende voorzorgsmaatregelen en over maatregelen om zichzelf en de andere werknemers op de arbeidsplaats te beschermen;
4� toegang tot elk veiligheidsinformatieblad bedoeld in artikel 31 van Verordening (EG) nr. 1907/2006, in het koninklijk besluit van 7 september 2012 tot vaststelling van de taal op het etiket en op het veiligheidsinformatieblad van stoffen en mengsels, en tot aanwijzing van het Nationaal Centrum ter voorkoming en behandeling van intoxicaties als orgaan bedoeld in artikel 45 van Verordening (EG) nr. 1272/2008, en tot de informatie bedoeld in artikel 7 van de wet van 21 december 1998 betreffende de productnormen ter bevordering van duurzame productie- en consumptiepatronen en ter bescherming van het leefmilieu, de volksgezondheid en de werknemers, en verkregen van de leverancier. Op eenvoudig verzoek van de werknemersvertegenwoordigers in het Comit� wordt hen hiervan een afschrift bezorgd;
5� het verslag van de metingen bedoeld in artikel VI.1-57.
Deze voorlichting :
1� wordt verstrekt op een wijze die past bij de uitslag van de in de artikelen VI.1-6 tot VI.1-10 bedoelde risicoanalyse : van mondelinge communicatie tot individueel onderricht en opleiding, ondersteund met schriftelijke informatie, afhankelijk van de aard en de omvang van het risico dat is gebleken bij de in voornoemde bepalingen voorgeschreven risicoanalyse;
2� wordt steeds aangepast aan gewijzigde omstandigheden.
[1 Voor diisocyanaten moet de opleiding eveneens voldoen aan de eisen, opgenomen in bijlage XVII bij Verordening (EG) nr. 1907/2006.]1
----------
(1)<KB 2023-11-16/13, art. 5, 026; Inwerkingtreding : 14-12-2023>
(2)<KB 2024-05-12/20, art. 112, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-bab7fd6afb7948387b197b1b (context by lk-f7738340-e560-4d7a-9232-113c839d0115)

```text
Art. VI.1-28.Wanneer recipi�nten en leidingen voor op de arbeidsplaats gebruikte gevaarlijke chemische agentia niet zijn voorzien van veiligheidsaanduidingen overeenkomstig Verordening (EG) nr. 1272/2008, dan zorgt de werkgever ervoor dat onverminderd de afwijkingen die in bovengenoemde wetgeving zijn voorzien, de inhoud van deze recipi�nten en leidingen, samen met de aard van die inhoud en daarmee verband houdende gevaren, duidelijk aangeduid worden door middel van een eensluidende veiligheidsaanduiding als deze voorzien in de voornoemde verordening.
Voor vaste tanks met een inhoud van meer dan 500 liter wordt hieraan voldaan wanneer aan iedere aftapinrichting een etiket aangebracht is met de naam van de stof of het mengsel, het gevarenpictogram, de gevarenaanduidingen (H-zinnen) en de veiligheidsaanbevelingen (P-zinnen).
Voor laboratoriumglaswerk wordt hieraan voldaan wanneer het gemarkeerd wordt op een zodanige manier dat informatie over de inhoud en de eventuele gevaren ervan onmiddellijk beschikbaar is voor de werknemers.
HOOFDSTUK VII. - Verbodsbepalingen
```

### eu-reach-regulation-1907-2006 p-849977615451b4d27b3eb68d (context by lk-fa24e709-8a7b-4c75-81b1-67f301e39be4)

```text
— imitatiespinnenwebben (fopartikel);
— stinkbommen (schertsartikel).
2. Onverminderd de toepassing van andere communautaire bepalingen inzake de indeling, verpakking en etikettering van stoffen zorgen de leveranciers er vóór het in de handel brengen voor dat op de verpakking van de bovenbedoelde aerosolen zichtbaar, leesbaar en onuitwisbaar het volgende wordt vermeld:
„Uitsluitend bestemd voor professionele gebruikers”.
3. De punten 1 en 2 gelden echter niet voor aerosolen als bedoeld in artikel 8, lid 1 bis, van Richtlijn 75/324/EEG van de Raad (*2).
4. De in de punten 1 en 2 bedoelde aerosolen mogen niet in de handel worden gebracht, tenzij zij voldoen aan de in die punten genoemde voorschriften.
41. Hexachloorethaan
CAS-nr. 67-72-1
EG-nr. 200-666-4
Mag niet in de handel worden gebracht of worden gebruikt als stof of in mengsels, indien de stof of het mengsel bestemd is om te worden gebruikt bij de fabricage of bewerking van non-ferrometalen.
▼M21 —————
▼M5
43. Azokleurstoffen
1. Azokleurstoffen die door reductieve splitsing van een of meer azogroepen een of meer van de in aanhangsel 8 genoemde amines kunnen afgeven in aantoonbare concentraties, d.w.z. hoger dan 30 mg/kg (0,003 gewichtsprocent) in het voorwerp of in de geverfde onderdelen daarvan, bepaald volgens de in aanhangsel 10 vermelde testmethoden, mogen niet worden gebruikt in voorwerpen van textiel en leder die langdurig rechtstreeks in aanraking kunnen komen met de menselijke huid of mondholte, zoals:
— kleding, beddengoed, handdoeken, haarstukjes, pruiken, hoeden, luiers en andere toiletartikelen, slaapzakken;
— schoeisel, handschoenen, horlogebandjes, handtassen, portemonnees en portefeuilles, aktetassen, stoelbekleding en nektasjes;
— speelgoed van textiel of leder en speelgoed met kledingstukken van textiel of leder;
— garen en weefsels bestemd voor de eindgebruiker.
2. Voorts mogen de in punt 1 bedoelde voorwerpen van textiel en leder uitsluitend in de handel worden gebracht indien zij aan de in dat punt genoemde eisen voldoen.
3. Azokleurstoffen, vermeld in aanhangsel 9, „Lijst van azokleurstoffen”, mogen niet in de handel worden gebracht of worden gebruikt als stof of in mengsels in een concentratie van meer dan 0,1 gewichtsprocent, indien de stof of het mengsel bestemd is voor het verven van voorwerpen van textiel en leder.
```

### eu-reach-regulation-1907-2006 p-89839e4a77ceaea6c07e64e6 (cited by lk-fa24e709-8a7b-4c75-81b1-67f301e39be4)

```text
▼M9 —————
▼M5
45. Difenylether, octabroomderivaat
C12H2Br8O
1. Mag niet in de handel worden gebracht of worden gebruikt:
— als stof,
— als bestanddeel van andere stoffen of van mengsels, in een concentratie van meer dan 0,1 gewichtsprocent.
2. Voorwerpen mogen niet in de handel worden gebracht indien zij, ofwel brandvertragende onderdelen daarvan, een concentratie van meer dan 0,1 gewichtsprocent van deze stof bevatten.
3. Punt 2 is echter niet van toepassing op:
— voorwerpen die vóór 15 augustus 2004 in de Gemeenschap in gebruik waren;
— elektrische en elektronische apparatuur die onder Richtlijn 2002/95/EG valt.
46.
a) Nonylfenol
C6H4(OH)C9H19
b) Nonylfenolethoxylaten
(C2H4O)nC15H24O
Mogen niet in de handel worden gebracht of worden gebruikt als stof of in mengsels in een concentratie van 0,1 gewichtsprocent of meer voor de volgende toepassingen:
1. industriële en institutionele reiniging, behalve:
— chemische reiniging in gecontroleerde gesloten systemen met recycling of verbranding van het wasmiddel;
— reiniging in systemen waarbij het wasmiddel in een speciale behandeling wordt gerecycled of verbrand;
```

### eu-reach-regulation-1907-2006 p-0f63a696e13edbd75bad9733 (cited by lk-fa24e709-8a7b-4c75-81b1-67f301e39be4)

```text
2. huishoudelijke reiniging;
3. textiel- en leerbewerking, behalve:
— bewerking zonder lozing in afvalwater;
— bewerking in systemen waarbij de organische fractie in een speciale behandeling volledig uit het proceswater wordt verwijderd vóór het afvalwater biologisch wordt behandeld (ontvetting van schapenvachten);
4. emulgatoren in speendippers voor landbouwgebruik;
5. metaalbewerking, behalve:
in gecontroleerde gesloten systemen met recycling of verbranding van het wasmiddel;
6. vervaardiging van pulp en papier;
7. cosmetische producten;
8. andere persoonlijke verzorgingsproducten, behalve:
spermiciden;
9. co-formulanten in gewasbeschermingsmiddelen en biociden. In het geval van vóór 17 juli 2003 verleende nationale toelatingen voor gewasbeschermingsmiddelen of biociden die nonylfenolethoxylaten als co-formulant bevatten, geldt deze beperking echter pas vanaf het verstrijken van de toelating.
▼M34
46 bis. Nonylfenolethoxylaten (NPE)
(C2H4O)nC15H24O
1. Mogen niet meer in de handel worden gebracht na 3 februari 2021 in textielartikelen waarvan redelijkerwijs kan worden verwacht dat zij tijdens hun normale levenscyclus in water zullen worden gewassen, in concentraties gelijk aan of groter dan 0,01 gewichtsprocent van dat textielartikel of van elk onderdeel van het textielartikel.
2. Punt 1 is niet van toepassing op het in de handel brengen van tweedehandstextielartikelen of op het in de handel brengen van nieuwe textielartikelen die uitsluitend van gerecycled textiel en zonder het gebruik van NPE zijn vervaardigd.
3. Voor de toepassing van de punten 1 en 2, wordt onder „textielartikel” verstaan elk af te werken, half afgewerkt en afgewerkt product dat ten minste voor 80 gewichtsprocent uit textielvezels bestaat, of enig ander product dat een onderdeel bevat dat ten minste voor 80 gewichtsprocent uit textielvezels bestaat, waaronder producten zoals kleding, accessoires, interieurtextiel, vezels, garens, weefsels en breiwerk.
▼M5
47. Chroom(VI)verbindingen
```

### eu-reach-regulation-1907-2006 p-f2bc2a893a5cdad158f2fcfe (context by lk-fa24e709-8a7b-4c75-81b1-67f301e39be4)

```text
1. Cement en cementhoudende mengsels mogen niet in de handel worden gebracht of worden gebruikt indien het gehalte aan oplosbaar chroom(VI) bij de gehydrateerde vorm van het cement of het mengsel meer dan 2 mg/kg (0,0002 %) van het totale drooggewicht van het cement bedraagt.
2. Als er reductiemiddelen worden gebruikt, zorgen de leveranciers er vóór het in de handel brengen voor dat op de verpakking van cement en cementhoudende mengsels zichtbaar, leesbaar en onuitwisbaar informatie wordt vermeld over de verpakkingsdatum, de opslagomstandigheden en de opslagperiode waarbinnen de activiteit van het reductiemiddel gehandhaafd blijft en waarbinnen het gehalte oplosbaar chroom(VI) onder de in punt 1 vermelde limiet blijft, onverminderd de toepassing van andere communautaire bepalingen inzake de indeling, verpakking en etikettering van stoffen en mengsels.
3. De punten 1 en 2 gelden niet voor het in de handel brengen en het gebruik in gecontroleerde, gesloten en volledig geautomatiseerde processen waarin cement en cementhoudende mengsels alleen door machines worden behandeld en er geen kans op huidcontact bestaat. ►M21
4. De door het Europees Comité voor Normalisatie goedgekeurde norm voor het testen van het wateroplosbaar chroom (VI)-gehalte van cement en cementhoudende mengsels wordt gebruikt als de testmethode om aan te tonen dat aan het bepaalde in punt 1 wordt voldaan. ◄ ►M25
5. Lederwaren die in contact komen met de huid mogen niet in de handel worden gebracht indien het gehalte aan chroom(VI) gelijk is aan of groter is dan 3 mg/kg (0,0003 gewichtsprocenten) van het totale drooggewicht van het leer.
6. Voorwerpen met leren onderdelen die in contact komen met de huid mogen niet in de handel worden gebracht indien het gehalte aan chroom(VI) gelijk is aan of groter is dan 3 mg/kg (0,0003 gewichtsprocenten) van het totale drooggewicht van dat leren onderdeel.
7. De punten 5 en 6 zijn niet van toepassing op het in de handel brengen van tweedehandsvoorwerpen die voor 1 mei 2015 in eindgebruik waren in de Unie. ◄
48. Tolueen
CAS-nr. 108-88-3
EG-nr. 203-625-9
Mag niet in de handel worden gebracht of worden gebruikt als stof of in mengsels in een concentratie van 0,1 gewichtsprocent of meer, indien de stof of het mengsel wordt gebruikt in kleefstoffen of spuitverf die bestemd zijn voor levering aan het grote publiek.
49. Trichloorbenzeen
CAS-nr. 120-82-1
EG-nr. 204-428-0
Mag niet in de handel worden gebracht of worden gebruikt als stof of in mengsels in een concentratie van 0,1 gewichtsprocent of meer voor alle toepassingen behalve:
— als tussenproduct in syntheses, of
— als procesoplosmiddel in gesloten chemische toepassingen voor chloreerreacties, of
— bij de vervaardiging van 1,3,5-triamino-2,4,6-trinitrobenzeen (TATB).
50. Polycyclische aromatische koolwaterstoffen (pak’s):
a) benzo[a]pyreen (BaP)
```

### eu-reach-regulation-1907-2006 p-3f88be25e6ffe35ff092e1f2 (context by lk-fd40c0dd-b350-47bb-a938-c0045cc4c4a9)

```text
649-452-00-6
309-939-3
101631-14-5
Destillaten (aardolie), zwaar waterstofgekraakt; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen, verkregen door destillatie van de producten van een waterstofkraakproces. Bestaat voornamelijk uit verzadigde koolwaterstoffen, overwegend C15 tot en met C39, met een kooktraject van ongeveer 260 °C tot 600 °C.)
649-453-00-1
265-077-7
64741-76-0
L
Destillaten (aardolie), solventgeraffineerde zware paraffinische; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen, verkregen als het raffinaat van een solventextractieproces. Bestaat voornamelijk uit verzadigde koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit van minstens 19 10-6 m2.s-1 bij 40 °C.)
649-454-00-7
265-090-8
64741-88-4
L
Destillaten (aardolie), solventgeraffineerde lichte paraffinehoudende; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen, verkregen als het raffinaat uit een solventextractieproces. Bestaat voornamelijk uit verzadigde koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit van minstens 19 10-6 m2.s-1 bij 40 °C.)
649-455-00-2
265-091-3
64741-89-5
```

### eu-reach-regulation-1907-2006 p-de39ea0b83fb4ff53d85752c (cited by lk-fd40c0dd-b350-47bb-a938-c0045cc4c4a9)

```text
L
Residuoliën (aardolie), solventgedeasfalteerd; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen, verkregen als de solventoplosbase fractie bij het C3-C4-solventdeasfalteren van een residu. Bestaat uit koolwaterstoffen, overwegend groter dan C25, en kookt boven ongeveer 400 °C.)
649-456-00-8
265-096-0
64741-95-3
L
Destillaten (aardolie), met solvent geraffineerde zware nafteenhoudende fractie; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen, verkregen als het raffinaat van een solventextractieproces. Bestaat uit koolwaterstoffen, overwegend C20 tot en met C50, en levert een voltooide olie met een viscositeit van minstens 19 10-6 m2.s-1 bij 40 °C. Bevat relatief weinig normale paraffinen.)
649-457-00-3
265-097-6
64741-96-4
L
Destillaten (aardolie), solventgeraffineerde lichte nafteenhoudende; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen die wordt verkregen als het raffinaat uit een solventextractieproces. Bestaat uit koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit die kleiner is dan 19 10-6 m2.s-1 bij 40 °C. Bevat relatief weinig normale paraffinen.)
649-458-00-9
265-098-1
64741-97-5
L
Residuoliën (aardolie), solventgeraffineerd; basisolie — niet gespecificeerd
```

### eu-reach-regulation-1907-2006 p-844b6dc5e3cf6223ca5e45b9 (context by lk-fd40c0dd-b350-47bb-a938-c0045cc4c4a9)

```text
(Een complexe verzameling koolwaterstoffen, verkregen als de in solvent onoplosbare fractie van solventraffinering van een residu met behulp van een polair organisch solvent zoals fenol of furfural. Bestaat uit koolwaterstoffen, overwegend groter dan C25, en kookt boven ongeveer 400 °C.)
649-459-00-4
265-101-6
64742-01-4
L
Destillaten (aardolie), met klei behandelde zware paraffinehoudende; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen die wordt verkregen door de behandeling van een aardoliefractie met natuurlijke of gemodificeerde klei in een contact- of een filtratieproces waarbij sporen van polaire verbindingen en aanwezige onzuiverheden worden verwijderd. Bestaat uit koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit die minstens 19 10-6 m2.s-1 is bij 40 °C. Bevat een relatief grote hoeveelheid verzadigde koolwaterstoffen.)
649-460-00-X
265-137-2
64742-36-5
L
Destillaten (aardolie), met klei behandelde lichte paraffinehoudende; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen die wordt verkregen door de behandeling van een aardoliefractie met een natuurlijke of gemodificeerde klei in een contact- of een filtratieproces waarbij sporen van polaire verbindingen en aanwezige onzuiverheden worden verwijderd. Bestaat uit koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit die kleiner is dan 19 10-6 m2.s-1 bij 40 °C. Bevat een relatief grote hoeveelheid verzadigde koolwaterstoffen.)
649-461-00-5
265-138-8
64742-37-6
L
Residuoliën (aardolie), met klei behandeld; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen, verkregen door behandeling van een residu-olie met een natuurlijke of gemodificeerde klei in een contact- of een filtratieproces om sporen van polaire verbindingen en aanwezige onzuiverheden te verwijderen. Bestaat uit koolwaterstoffen, overwegend groter dan C25, en kookt boven ongeveer 400 °C.)
649-462-00-0
```

### eu-reach-regulation-1907-2006 p-065d8ed642552929bcfaf6f0 (context by lk-fd40c0dd-b350-47bb-a938-c0045cc4c4a9)

```text
▼M5
VOORWOORD
Toelichting bij de hoofdjes van de kolommen
Naam van de stof:
De naam komt overeen met de internationale chemische identificatie in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad betreffende de indeling, etikettering en verpakking van stoffen en mengsels tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van Verordening (EG) nr. 1907/2006.
Stoffen zijn zo veel mogelijk onder hun Iupac-naam opgenomen. Stoffen die in Einecs (Europese inventaris van bestaande chemische handelsstoffen), Elincs (Europese lijst van stoffen waarvan kennisgeving is gedaan) of de lijst van „no-longer polymers” staan, zijn onder de in de desbetreffende lijst gebruikte naam opgenomen. Soms zijn andere namen, zoals gangbare of triviale namen, vermeld. Gewasbeschermingsmiddelen en biociden zijn zo veel mogelijk onder hun ISO-naam opgenomen.
Groepsvermeldingen:
In deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 zijn een aantal groepsvermeldingen opgenomen. In dat geval gelden de indelingsvoorschriften voor alle stoffen die onder de beschrijving vallen.
In sommige gevallen zijn er indelingsvoorschriften voor specifieke stoffen die onder de groepsvermelding zouden vallen. In dat geval wordt de stof afzonderlijk in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 opgenomen en wordt in de groepsvermelding de volgende zin toegevoegd: „met uitzondering van stoffen die elders in bijlage VI bij Verordening (EG) nr. 1272/2008 vermeld zijn.”.
In sommige gevallen kunnen bepaalde stoffen onder meer dan één groepsvermelding vallen. In dat geval moet de indeling van de stof voldoen aan de indelingsvoorschriften voor beide groepsvermeldingen. Indien voor hetzelfde gevaar verschillende indelingen zijn gegeven, geldt de strengste indeling.
Catalogusnummer:
Het catalogusnummer is de in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 gebruikte identificatiecode. In het aanhangsel worden de stoffen volgens dit catalogusnummer gerangschikt.
EG-nummers:
Het EG-nummer (d.w.z. het Einecs-, Elincs- of NLP-nummer) is het officiële nummer van de stof in de Europese Unie. Het Einecs-nummer is te vinden in de Europese inventaris van bestaande chemische handelsstoffen (Einecs). Het Elincs-nummer is te vinden in de Europese lijst van stoffen waarvan kennisgeving is gedaan. Het NLP-nummer is te vinden in de lijst van „no-longer-polymers”. Deze lijsten worden door het Bureau voor officiële publicaties der Europese Gemeenschappen uitgebracht.
Het EG-nummer bestaat uit zeven cijfers in het formaat XXX-XXX-X, met als eerste nummer 200-001-8 (Einecs), 400-010-9 (Elincs) respectievelijk 500-001-0 (NLP). Het staat vermeld in de kolom „EG-nummer”.
CAS-nummer:
Het CAS-nummer (het nummer van de Chemical Abstracts Service) wordt vermeld om identificatie van de stof te vergemakkelijken.
Noten
De volledige tekst van de noten is te vinden in deel 1 van bijlage VI bij Verordening (EG) nr. 1272/2008.
De voor deze verordening van toepassing zijnde noten zijn:
```

### eu-clp-regulation-1272-2008 p-448cc3f543ca53a8d02bfbe8 (context by lk-fd40c0dd-b350-47bb-a938-c0045cc4c4a9)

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

### eu-clp-regulation-1272-2008 p-930f6f0e953276d4233783d4 (cited by lk-fd40c0dd-b350-47bb-a938-c0045cc4c4a9)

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

### eu-clp-regulation-1272-2008 p-bc725bdef10cab3ee3818411 (context by lk-fd40c0dd-b350-47bb-a938-c0045cc4c4a9)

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

### eu-clp-regulation-1272-2008 p-f6d19ee175f54fe6a7e9e417 (cited by lk-fd40c0dd-b350-47bb-a938-c0045cc4c4a9)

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

### eu-clp-regulation-1272-2008 p-405a94abb1020db31e984abe (context by lk-fd40c0dd-b350-47bb-a938-c0045cc4c4a9)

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

### flemish-enforcement-framework-decree-2023 p-0684d32fe3afaa69f10edd69 (cited by lk-09282ccc-7808-48e1-ba61-06e4f3a1f61f, lk-0b6f571f-84b7-4689-8682-5cecda7a8a4f, lk-135869ca-8725-4822-a46c-ca9c96366458, lk-18b4daa6-c8b1-4170-92cf-d43b20e1da37, lk-19c45514-4f95-44f9-9623-12566348beed, lk-20738ef2-4e8d-434d-a446-e814fe9fbc7e)

```text
Art. 3. Dit decreet is volledig of gedeeltelijk van toepassing op Vlaamse regelgeving als dat bij decreet wordt bepaald en conform de voorwaarden die bepaald zijn in dat voormelde decreet.
In afwijking van het eerste lid zijn artikel 25, 26 en 84 van toepassing op alle Vlaamse regelgeving.
In afwijking van het eerste lid zijn artikel 4, 6 en 77 tot en met 83 van toepassing op Vlaamse regelgeving als de Vlaamse Regering dat bepaalt conform de voorwaarden die de Vlaamse Regering bepaalt.
Dit decreet is niet van toepassing bij de uitoefening van het administratief toezicht, vermeld in artikel 7 van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen.
```

### flemish-enforcement-framework-decree-2023 p-c1c60852399454e8235df631 (cited by lk-09282ccc-7808-48e1-ba61-06e4f3a1f61f, lk-0b6f571f-84b7-4689-8682-5cecda7a8a4f, lk-135869ca-8725-4822-a46c-ca9c96366458, lk-18b4daa6-c8b1-4170-92cf-d43b20e1da37, lk-19c45514-4f95-44f9-9623-12566348beed, lk-20738ef2-4e8d-434d-a446-e814fe9fbc7e)

```text
Art. 4. § 1. Met behoud van de mogelijkheid om afschriften op analoge informatiedragers af te leveren, en behoudens technische onmogelijkheid, worden de volgende bestuursdocumenten, die worden opgesteld door de Vlaamse overheid, uitsluitend opgemaakt in elektronische vorm, en voorzien van een gekwalificeerde elektronische handtekening als vermeld in artikel 3, punt 12, van de verordening (EU) nr. 910/2014 van het Europees Parlement en de Raad van 23 juli 2014 betreffende elektronische identificatie en vertrouwensdiensten voor elektronische transacties in de interne markt en tot intrekking van Richtlijn 1999/93/EG:
1° de schriftelijke raadgevingen en de waarschuwingen, vermeld in artikel 10;
2° de processen-verbaal, de verslagen van vaststelling, de controleverslagen, vermeld in artikel 9, § 2, van dit decreet, en de administratieve verslagen, vermeld in artikel 9, § 3, van dit decreet;
3° de beslissingen en de kennisgevingen van de beboetingsinstanties, vermeld in artikel 38, § 2, eerste lid, artikel 39 tot en met 41, en artikel 44, 89 en 90 van dit decreet;
4° de geïntegreerde beslissingen, vermeld in artikel 57 van dit decreet, als de beboetingsinstantie en de herstelinstantie die de voormelde beslissingen hebben genomen, tot de Vlaamse overheid behoren;
5° de bestuursdocumenten, vermeld in artikel 82, eerste lid, 4°, van dit decreet, met uitzondering van herstelschikkingen die in een authentieke akte zijn opgenomen.
De Vlaamse Regering kan bijkomende voorwaarden opleggen voor de bestuursdocumenten, vermeld in het eerste lid, en categorieën van bestuursdocumenten uitsluiten voor bepaalde Vlaamse regelgeving. Zij bepaalt welke bestuursdocumenten, opgesteld op basis van Vlaamse regelgeving waarop dit decreet niet van toepassing is, overeenkomen met de in het eerste lid vermelde categorieën.
De in het eerste lid vermelde bestuursdocumenten worden bewaard in een digitaal klassement dat door de Vlaamse Regering ter beschikking wordt gesteld. Het digitaal klassement wordt beheerd door de entiteit die bevoegd is voor het beleidsveld Justitie en Handhaving.
Het digitaal klassement garandeert gedurende de volledige levenscyclus van de bestuursdocumenten dat:
1° er geen informatieverlies optreedt;
2° de leesbaarheid op lange termijn gegarandeerd blijft;
3° er geen wijzigingen doorgevoerd kunnen worden;
4° de vertrouwelijkheid van de persoonsgegevens gegarandeerd blijft;
5° elke actie die impact kan hebben op de integriteit en de authenticiteit van het bestuursdocument, wordt geregistreerd, met inbegrip van de gegevens die het mogelijk maken de identiteit van de dader of daders vast te stellen.
§ 2. De volgende bestuursdocumenten worden ook opgenomen in het digitaal klassement, vermeld in paragraaf 1, derde lid:
1° andere bestuursdocumenten dan de bestuursdocumenten, vermeld in paragraaf 1, die door de beboetingsinstantie of de herstelinstantie worden toegevoegd aan respectievelijk het bestuurlijk sanctiedossier of het hersteldossier;
2° de beslissingen die genomen zijn naar aanleiding van een administratief of jurisdictioneel beroep tegen de beslissingen, vermeld in paragraaf 1, eerste lid.
§ 3. Behoudens technische onmogelijkheid worden de toegankelijkheid en kennisgeving van de bestuursdocumenten, vermeld in paragraaf 1 en 2, voor bestuurlijke overheden en het openbaar ministerie, verzekerd op elektronische wijze, via een beveiligd portaal.
In de mate waarin deze registers toegang verlenen tot de bestuursdocumenten, vermeld in paragraaf 1 en 2, worden ook het bestuurlijk sanctieregister, vermeld in artikel 77, en het maatregelenregister, vermeld in artikel 81, beschouwd als een beveiligd portaal als vermeld in het eerste lid.
De overheidsinstantie die bevoegd is voor de kennisgeving of om de digitale toegang te verlenen, verifieert het recht om de bestuursdocumenten via het beveiligd portaal, vermeld in het eerste lid, te raadplegen. De voormelde verificatie gebeurt met een techniek of procedure die het gebruiksrecht van de persoon waarborgt op een aantoonbare wijze, die aan de omstandigheden is aangepast. De overheidsinstantie stelt die techniek of procedure en de daarbij geraadpleegde informatiebronnen vast.
```

### flemish-enforcement-framework-decree-2023 p-2efb5373fe74b6cf206e3fe9 (cited by lk-09282ccc-7808-48e1-ba61-06e4f3a1f61f)

```text
In het beveiligde portaal, vermeld in het eerste lid, en bij elke kennisgeving, ongeacht de wijze waarop dit gebeurt, wordt alleen een afgeleide van het originele bestuursdocument ter beschikking gesteld, dat dezelfde bewijskracht heeft als het origineel maar er op volgende punten van afwijkt:
1° het bevat geen rijksregisternummer van de persoon die het originele bestuursdocument, vermeld in paragraaf 1, eerste lid, heeft opgesteld en ondertekend;
2° het wordt voorzien van een elektronische zegel van de entiteit die bevoegd is voor het beleidsveld Justitie en Handhaving.
In afwijking van het vierde lid, 1°, kan de Vlaamse Regering beslissen dat om veiligheidsredenen alle persoonsgegevens van de persoon die het heeft opgesteld en ondertekend worden verwijderd op de afgeleide van het origineel bestuursdocument, vermeld in paragraaf 1, eerste lid, voor de Vlaamse regelgeving en de bestuursdocumenten die zij aanduidt.
Een origineel bestuursdocument dat in het digitaal archief, vermeld in paragraaf 1, derde lid, is opgenomen, wordt alleen vrijgegeven aan de rechter die, na te zijn gevat met een betwisting rond de authenticiteit of integriteit van het afgeleide document, beslist dat die vrijgave noodzakelijk is.
Het als uitvoerbaar waarmerken van bestuurlijke sanctiebeslissingen, schriftelijke bestuurlijke herstel- en beveiligingsbeslissingen, dwangbevelen, bekrachtigde herstelschikkingen en de schriftelijke neerslag van mondelinge beveiligingsbeslissingen als vermeld in artikel 71, § 1, gebeurt op basis van het afgeleide document dat is voorzien van de elektronische zegel, vermeld in het vierde lid, 2°, tenzij het originele bestuursdocument nog niet is opgenomen in het digitale archief, vermeld in paragraaf 1, derde lid.
§ 4. De entiteit, belast met de handhaving van Vlaamse regelgeving, van de functiehouder die conform dit artikel een bestuursdocument heeft opgenomen in het digitaal klassement of aan wie het werd ter kennis gegeven, heeft toegang tot dit bestuursdocument en de daaraan gerelateerde persoonsgegevens en informatie.
De entiteit van de auteur van een proces-verbaal of verslag van vaststelling kan steeds in kennis worden gesteld van navolgende beslissingen van beboetingsinstanties of herstelinstanties.
§ 5. De Vlaamse Regering kan de lokale overheden, vermeld in artikel I.3, 5°, van het Bestuursdecreet van 7 december 2018, verplichten om de bestuursdocumenten, vermeld in paragraaf 1 en 2, op te nemen in het digitaal klassement, vermeld in paragraaf 1, derde lid, onder de voorwaarden die de Vlaamse Regering bepaalt.
```

### flemish-enforcement-framework-decree-2023 p-ca7022450b594b80a6158abf (cited by lk-09282ccc-7808-48e1-ba61-06e4f3a1f61f)

```text
Art. 4 TOEKOMSTIG RECHT.
§ 1. Met behoud van de mogelijkheid om afschriften op analoge informatiedragers af te leveren, en behoudens technische onmogelijkheid, worden de volgende bestuursdocumenten, die worden opgesteld door de Vlaamse overheid, uitsluitend opgemaakt in elektronische vorm, en voorzien van een gekwalificeerde elektronische handtekening als vermeld in artikel 3, punt 12, van de verordening (EU) nr. 910/2014 van het Europees Parlement en de Raad van 23 juli 2014 betreffende elektronische identificatie en vertrouwensdiensten voor elektronische transacties in de interne markt en tot intrekking van Richtlijn 1999/93/EG:
1° de schriftelijke raadgevingen en de waarschuwingen, vermeld in artikel 10;
2° de processen-verbaal, de verslagen van vaststelling, de controleverslagen, vermeld in artikel 9, § 2, van dit decreet, en de administratieve verslagen, vermeld in artikel 9, § 3, van dit decreet;
3° de beslissingen en de kennisgevingen van de beboetingsinstanties, vermeld in artikel 38, § 2, eerste lid, artikel 39 tot en met 41, en artikel 44, 89 en 90 van dit decreet;
4° de geïntegreerde beslissingen, vermeld in artikel 57 van dit decreet, als de beboetingsinstantie en de herstelinstantie die de voormelde beslissingen hebben genomen, tot de Vlaamse overheid behoren;
5° de bestuursdocumenten, vermeld in artikel 82, eerste lid, 4°, van dit decreet, met uitzondering van herstelschikkingen die in een authentieke akte zijn opgenomen;
[1 6° de verslagen over audits rond premies, subsidies of andere rechten en voordelen die verleend zijn op basis van Vlaamse regelgeving]1.
De Vlaamse Regering kan bijkomende voorwaarden opleggen voor de bestuursdocumenten, vermeld in het eerste lid, en categorieën van bestuursdocumenten uitsluiten voor bepaalde Vlaamse regelgeving. Zij bepaalt welke bestuursdocumenten, opgesteld op basis van Vlaamse regelgeving waarop dit decreet niet van toepassing is, overeenkomen met de in het eerste lid vermelde categorieën.
De in het eerste lid vermelde bestuursdocumenten worden bewaard in een digitaal klassement dat door de Vlaamse Regering ter beschikking wordt gesteld. Het digitaal klassement wordt beheerd door de entiteit die bevoegd is voor het beleidsveld Justitie en Handhaving.
Het digitaal klassement garandeert gedurende de volledige levenscyclus van de bestuursdocumenten dat:
1° er geen informatieverlies optreedt;
2° de leesbaarheid op lange termijn gegarandeerd blijft;
3° er geen wijzigingen doorgevoerd kunnen worden;
4° de vertrouwelijkheid van de persoonsgegevens gegarandeerd blijft;
5° elke actie die impact kan hebben op de integriteit en de authenticiteit van het bestuursdocument, wordt geregistreerd, met inbegrip van de gegevens die het mogelijk maken de identiteit van de dader of daders vast te stellen.
§ 2. De volgende bestuursdocumenten worden ook opgenomen in het digitaal klassement, vermeld in paragraaf 1, derde lid:
1° andere bestuursdocumenten dan de bestuursdocumenten, vermeld in paragraaf 1, die door de beboetingsinstantie of de herstelinstantie worden toegevoegd aan respectievelijk het bestuurlijk sanctiedossier of het hersteldossier;
2° de beslissingen die genomen zijn naar aanleiding van een administratief of jurisdictioneel beroep tegen de beslissingen, vermeld in paragraaf 1, eerste lid;
[1 3° de afschriften en de informatie, vermeld in artikel 9, § 6, eerste lid, en artikel 38, § 1, van dit decreet]1.
```

### flemish-enforcement-framework-decree-2023 p-a27b275d2acb2c0364e7b5eb (cited by lk-09282ccc-7808-48e1-ba61-06e4f3a1f61f)

```text
§ 3. Behoudens technische onmogelijkheid worden de toegankelijkheid en kennisgeving van de bestuursdocumenten, vermeld in paragraaf 1 en 2, voor bestuurlijke overheden en het openbaar ministerie, verzekerd op elektronische wijze, via een beveiligd portaal.
In de mate waarin deze registers toegang verlenen tot de bestuursdocumenten, vermeld in paragraaf 1 en 2, worden ook het bestuurlijk sanctieregister, vermeld in artikel 77, en het maatregelenregister, vermeld in artikel 81, beschouwd als een beveiligd portaal als vermeld in het eerste lid.
De overheidsinstantie die bevoegd is voor de kennisgeving of om de digitale toegang te verlenen, verifieert het recht om de bestuursdocumenten via het beveiligd portaal, vermeld in het eerste lid, te raadplegen. De voormelde verificatie gebeurt met een techniek of procedure die het gebruiksrecht van de persoon waarborgt op een aantoonbare wijze, die aan de omstandigheden is aangepast. De overheidsinstantie stelt die techniek of procedure en de daarbij geraadpleegde informatiebronnen vast.
In het beveiligde portaal, vermeld in het eerste lid, en bij elke kennisgeving, ongeacht de wijze waarop dit gebeurt, wordt alleen een afgeleide van het originele bestuursdocument ter beschikking gesteld, dat dezelfde bewijskracht heeft als het origineel maar er op volgende punten van afwijkt:
1° het bevat geen rijksregisternummer van de persoon die het originele bestuursdocument, vermeld in paragraaf 1, eerste lid, heeft opgesteld en ondertekend;
2° het wordt voorzien van een elektronische zegel van de entiteit die bevoegd is voor het beleidsveld Justitie en Handhaving.
In afwijking van het vierde lid, 1°, kan de Vlaamse Regering beslissen dat om veiligheidsredenen alle persoonsgegevens van de persoon die het heeft opgesteld en ondertekend worden verwijderd op de afgeleide van het origineel bestuursdocument, vermeld in paragraaf 1, eerste lid, voor de Vlaamse regelgeving en de bestuursdocumenten die zij aanduidt.
Een origineel bestuursdocument dat in het digitaal archief, vermeld in paragraaf 1, derde lid, is opgenomen, wordt alleen vrijgegeven aan de rechter die, na te zijn gevat met een betwisting rond de authenticiteit of integriteit van het afgeleide document, beslist dat die vrijgave noodzakelijk is.
Het als uitvoerbaar waarmerken van bestuurlijke sanctiebeslissingen, schriftelijke bestuurlijke herstel- en beveiligingsbeslissingen, dwangbevelen, bekrachtigde herstelschikkingen en de schriftelijke neerslag van mondelinge beveiligingsbeslissingen als vermeld in artikel 71, § 1, gebeurt op basis van het afgeleide document dat is voorzien van de elektronische zegel, vermeld in het vierde lid, 2°, tenzij het originele bestuursdocument nog niet is opgenomen in het digitale archief, vermeld in paragraaf 1, derde lid.
§ 4. De entiteit, belast met de handhaving van Vlaamse regelgeving, van de functiehouder die conform dit artikel een bestuursdocument heeft opgenomen in het digitaal klassement of aan wie het werd ter kennis gegeven, heeft toegang tot dit bestuursdocument en de daaraan gerelateerde persoonsgegevens en informatie.
De entiteit van de auteur van een proces-verbaal of verslag van vaststelling kan steeds in kennis worden gesteld van navolgende beslissingen van beboetingsinstanties of herstelinstanties.
§ 5. De Vlaamse Regering kan de lokale overheden, vermeld in artikel I.3, 5°, van het Bestuursdecreet van 7 december 2018, [1 de havenbedrijven en de instellingen met een publieke taak, vermeld in artikel I.3, 6°, van het voormelde decreet,]1 verplichten om de bestuursdocumenten, vermeld in paragraaf 1 en 2, op te nemen in het digitaal klassement, vermeld in paragraaf 1, derde lid, onder de voorwaarden die de Vlaamse Regering bepaalt.
[1 § 6. Naar aanleiding van het bewaren van bestuursdocumenten, afschriften en informatie in het digitaal klassement, conform paragraaf 1 en 2, worden de persoonsgegevens en informatiegegevens, vermeld in artikel 78, § 1, en artikel 82, ingevoerd in het digitaal klassement voor de doeleinden, vermeld in artikel 77, derde lid, artikel 80, derde lid, en artikel 81, vierde lid, door de bestuurlijke overheden die die bestuursdocumenten hebben opgesteld of ontvangen.]1
----------
(1)<DVR 2026-06-05/07, art. 69, 006; Inwerkingtreding : 08-09-2026>
```

### flemish-enforcement-framework-decree-2023 p-af3af8cefeba3c8616d7a09f (context by lk-09282ccc-7808-48e1-ba61-06e4f3a1f61f; excerpt; retrieve the complete passage with source.passages)

```text
Art. 5. § 1. Het bestuurlijk opsporingsonderzoek is geheim zolang het niet is afgesloten door een beslissing als vermeld in artikel 38, § 2, eerste lid, 2° en 3°, of tot aan het verval van de mogelijkheid tot het opleggen van een bestuurlijke sanctie als de voormelde beslissing niet wordt genomen.
§ 2. In afwijking van paragraaf 1 kan de beboetingsinstantie de personen die er het voorwerp van vormen, op hun met redenen omkleed verzoek inzage verlenen in de stukken van het bestuurlijk opsporingsonderzoek, of een afschrift ervan ter beschikking stellen. Uiterlijk zestig dagen na de dag waarop de beboetingsinstantie het voormelde verzoek heeft ontvangen, bezorgt ze haar beslissing met een beveiligde zending aan de verzoeker.
Als de termijn, vermeld in het eerste lid, is overschreden of de inzage die wordt gevraagd volledig of gedeeltelijk wordt geweigerd, kan de verzoeker binnen vijftien dagen na de dag waarop de termijn, vermeld in het eerste lid, is verstreken of na de dag waarop de verzoeker de weigering van de inzage heeft ontvangen, met een gemotiveerd verzoekschrift beroep instellen bij de politierechter. De griffie stuurt onmiddellijk een kopie van het verzoekschrift naar de beboetingsinstantie.
De beboetingsinstantie kan een rapport richten aan de politierechter binnen dertig dagen na de dag waarop zij het verzoekschrift, vermeld in het tweede lid, heeft ontvangen. De politierechter kan beslissen om de verzoeker, de beboetingsinstantie of hun advocaten afzonderlijk te horen.
De politierechter doet uitspraak zonder debat binnen zestig dagen na de dag waarop het verzoekschrift, vermeld in het tweede lid, is neergelegd. Tegen de beslissing van de politierechter is geen beroep mogelijk.
§ 3. Met toepassing van artikel 23, lid 1, d), e), h) en i), van de algemene verordening gegevensbescherming kan de op grond van dit decreet daartoe bevoegde overheid beslissen om de verplichtingen en de rechten, vermeld in artikel 12 tot en met 22 van de voormelde verordening, niet toe te passen bij de verwerkingen van persoonsgegevens in het kader van een onderzoek dat betrekking heeft op een welbepaalde natuurlijke persoon, als voldaan is aan de voorwaarden, vermeld in het tweede tot en met het negende lid.
De afwijkingsmogelijkheid, vermeld in het eerste lid, geldt alleen gedurende de periode waarin de betrokkene het voorwerp uitmaakt van een controle, een onderzoek of de voorbereidende werkzaamheden die daarmee verband houden, in het kader van de decretale en reglementaire opdrachten van de daartoe bevoegde overheid, op voorwaarde dat het voor het goede verloop van het onderzoek noodzakelijk is of kan zijn dat de verplichtingen en de rechten, vermeld in artikel 12 tot en met 22 van de voormelde verordening, niet worden toegepast. De duur van de voorbereidende werkzaamheden mag in voorkomend geval niet meer bedragen dan een jaar vanaf de ontvangst van een verzoek tot uitoefening van een van de rechten, vermeld in artikel 12 tot en met 22 van de voormelde verordening. De Vlaamse Regering kan hiervoor nadere regels bepalen.
De afwijkingsmogelijkheid, vermeld in het eerste lid, heeft geen betrekking op de gegevens die losstaan van het voorwerp van het onderzoek dat of van de controle die de weigering of beperking van de rechten, vermeld in het eerste lid, rechtvaardigt.
Als de betrokkene in het geval, vermeld in het eerste lid, tijdens de periode, vermeld in het tweede lid, een verzoek indient op basis van artikel 12 tot en met 22 van de voormelde verordening, bevestigt de bevoegde functionaris voor gegevensbescherming de ontvangst daarvan.
De bevoegde functionaris voor gegevensbescherming brengt de betrokkene schriftelijk, zo snel mogelijk en in elk geval binnen een maand vanaf de dag die volgt op de dag waarop hij het verzoek heeft ontvangen, op de hoogte van elke weigering of beperking van de rechten, vermeld in het eerste lid. De verdere informatie over de nadere redenen voor die weigering of die beperking hoeft niet te worden verstrekt als dat de decretale en reglementaire opdrachten van de daartoe bevoegde overheid zou ondermijnen, met behoud van de toepassing van het achtste lid. Als het nodig is, kan de voormelde termijn met twee maanden worden verlengd, rekening houdend met het aantal aanvragen en de complexiteit ervan. De verwerkingsverantwoordelijke brengt de betrokkene binnen een maand vanaf de dag die volgt op de dag waarop hij het verzoek heeft ontvangen, op de hoogte van die verlenging en van de redenen voor het uitstel.
De bevoegde functionaris voor gegevensbescherming informeert de betrokkene ook over de mogelijkheid om een verzoek in te dienen bij de Vlaamse Toezichtcommissie voor de verwerking van persoonsgegevens conform artikel 10/5 van het decreet van 18 juli 2008 betreffende het elektronische bestuurlijke gegevensverkeer en om een beroep in rechte in te stellen.
De bevoegde functionaris voor gegevensbescherming noteert de feitelijke of juridische gronden waarop de beslissing is gebaseerd. Die informatie houdt hij ter beschikking van de voormelde Vlaamse toezichtcommissie.
Nadat het onderzoek afgesloten is, worden de rechten, vermeld in artikel 13 tot en met 22 van de voormelde verordening, in voorkomend geval, conform artikel 12 van de voormelde verordening opnieuw toegepast.
Als een dossier dat persoonsgegevens als vermeld in het eerste lid, bevat, naar het openbaar ministerie of de beboetingsinstantie is gestuurd en kan leiden tot activiteiten onder leiding van het openbaar ministerie, een onderzoeksrechter of een beboetingsinstantie, en er onduidelijkheid is over het geheim van het onderzoek onder leiding van het openbaar ministerie, een onderzoeksrechter of een beboetingsinstantie, mag de bevoegde functionaris voor gegevensbescherming op verzoek van de betrokkene conform artikel 12 tot en met 22 van de voormelde verordening pas antwoorden nadat respectievelijk het openbaar ministerie, de onderzoeksrechter of de beboetingsinstantie heeft bevestigd dat een antwoord het onderzoek
[... 43 more characters]
```

### flemish-enforcement-framework-decree-2023-codex p-ae30707fc1d340844903a841 (context by lk-09282ccc-7808-48e1-ba61-06e4f3a1f61f)

```text
34° Vlaamse Toezichtcommissie voor de verwerking van persoonsgegevens: de Vlaamse Toezichtcommissie voor de verwerking van persoonsgegevens, vermeld in artikel 10/1 van het decreet van 18 juli 2008 betreffende het elektronische bestuurlijke gegevensverkeer.
```

### flemish-enforcement-framework-decree-2023-codex p-7e1d5f2e47488076b39aea8d (cited by lk-09282ccc-7808-48e1-ba61-06e4f3a1f61f)

```text
§1. Met behoud van de mogelijkheid om afschriften op analoge informatie-dragers af te leveren, en behoudens technische onmogelijkheid, worden de volgende bestuursdocumenten, die worden opgesteld door de Vlaamse overheid, uitsluitend opgemaakt in elektronische vorm, en voorzien van een gekwalificeerde elektronische handtekening als vermeld in artikel 3, punt 12, van de verordening (EU) nr. 910/2014 van het Europees Parlement en de Raad van 23 juli 2014 betreffende elektronische identificatie en vertrouwensdiensten voor elektronische transacties in de interne markt en tot intrekking van Richtlijn 1999/93/EG:
1° de schriftelijke raadgevingen en de waarschuwingen, vermeld in artikel 10;
2° de processen-verbaal, de verslagen van vaststelling, de controleverslagen, vermeld in artikel 9, §2, van dit decreet, en de administratieve verslagen, vermeld in artikel 9, §3, van dit decreet;
3° de beslissingen en de kennisgevingen van de beboetingsinstanties, vermeld in artikel 38, §2, eerste lid, artikel 39 tot en met 41, en artikel 44, 89 en 90 van dit decreet;
4° de geïntegreerde beslissingen, vermeld in artikel 57 van dit decreet, als de beboetingsinstantie en de herstelinstantie die de voormelde beslissingen hebben genomen, tot de Vlaamse overheid behoren;
5° de bestuursdocumenten, vermeld in artikel 82, eerste lid, 4°, van dit decreet, met uitzondering van herstelschikkingen die in een authentieke akte zijn opgenomen;
6° de verslagen over audits rond premies, subsidies of andere rechten en voordelen die verleend zijn op basis van Vlaamse regelgeving.
De Vlaamse Regering kan bijkomende voorwaarden opleggen voor de bestuursdocumenten, vermeld in het eerste lid, en categorieën van bestuursdocumenten uitsluiten voor bepaalde Vlaamse regelgeving. Zij bepaalt welke bestuursdocumenten, opgesteld op basis van Vlaamse regelgeving waarop dit decreet niet van toepassing is, overeenkomen met de in het eerste lid vermelde categorieën.
De in het eerste lid vermelde bestuursdocumenten worden bewaard in een digitaal klassement dat door de Vlaamse Regering ter beschikking wordt gesteld. Het digitaal klassement wordt beheerd door de entiteit die bevoegd is voor het beleidsveld Justitie en Handhaving.
Het digitaal klassement garandeert gedurende de volledige levenscyclus van de bestuursdocumenten dat:
1° er geen informatieverlies optreedt;
2° de leesbaarheid op lange termijn gegarandeerd blijft;
3° er geen wijzigingen doorgevoerd kunnen worden;
4° de vertrouwelijkheid van de persoonsgegevens gegarandeerd blijft;
5° elke actie die impact kan hebben op de integriteit en de authenticiteit van het bestuursdocument, wordt geregistreerd, met inbegrip van de gegevens die het mogelijk maken de identiteit van de dader of daders vast te stellen.
```

### flemish-enforcement-framework-decree-2023-codex p-b16a5fd3de136445c50c0e55 (context by lk-09282ccc-7808-48e1-ba61-06e4f3a1f61f)

```text
§2. De volgende bestuursdocumenten worden ook opgenomen in het digitaal klassement, vermeld in paragraaf 1, derde lid:
1° andere bestuursdocumenten dan de bestuursdocumenten, vermeld in paragraaf 1, die door de beboetingsinstantie of de herstelinstantie worden toegevoegd aan respectievelijk het bestuurlijk sanctiedossier of het hersteldossier;
2° de beslissingen die genomen zijn naar aanleiding van een administratief of jurisdictioneel beroep tegen de beslissingen, vermeld in paragraaf 1, eerste lid;
3° de afschriften en de informatie, vermeld in artikel 9, §6, eerste lid, en artikel 38, §1, van dit decreet.
```

### flemish-enforcement-framework-decree-2023-codex p-4cff9ec03c5788b5721a1552 (cited by lk-09282ccc-7808-48e1-ba61-06e4f3a1f61f)

```text
§3. Behoudens technische onmogelijkheid worden de toegankelijkheid en kennisgeving van de bestuursdocumenten, vermeld in paragraaf 1 en 2, voor bestuurlijke overheden en het openbaar ministerie, verzekerd op elektronische wijze, via een beveiligd portaal.
In de mate waarin deze registers toegang verlenen tot de bestuursdocumenten, vermeld in paragraaf 1 en 2, worden ook het bestuurlijk sanctieregister, vermeld in artikel 77, en het maatregelenregister, vermeld in artikel 81, beschouwd als een beveiligd portaal als vermeld in het eerste lid.
De overheidsinstantie die bevoegd is voor de kennisgeving of om de digitale toegang te verlenen, verifieert het recht om de bestuursdocumenten via het beveiligd portaal, vermeld in het eerste lid, te raadplegen. De voormelde verificatie gebeurt met een techniek of procedure die het gebruiksrecht van de persoon waarborgt op een aantoonbare wijze, die aan de omstandigheden is aangepast. De overheidsinstantie stelt die techniek of procedure en de daarbij geraadpleegde informatiebronnen vast.
In het beveiligde portaal, vermeld in het eerste lid, en bij elke kennisgeving, ongeacht de wijze waarop dit gebeurt, wordt alleen een afgeleide van het originele bestuursdocument ter beschikking gesteld, dat dezelfde bewijskracht heeft als het origineel maar er op volgende punten van afwijkt:
1° het bevat geen rijksregisternummer van de persoon die het originele bestuursdocument, vermeld in paragraaf 1, eerste lid, heeft opgesteld en ondertekend;
2° het wordt voorzien van een elektronische zegel van de entiteit die bevoegd is voor het beleidsveld Justitie en Handhaving.
In afwijking van het vierde lid, 1°, kan de Vlaamse Regering beslissen dat om veiligheidsredenen alle persoonsgegevens van de persoon die het heeft opgesteld en ondertekend worden verwijderd op de afgeleide van het origineel bestuursdocument, vermeld in paragraaf 1, eerste lid, voor de Vlaamse regelgeving en de bestuursdocumenten die zij aanduidt.
Een origineel bestuursdocument dat in het digitaal archief, vermeld in paragraaf 1, derde lid, is opgenomen, wordt alleen vrijgegeven aan de rechter die, na te zijn gevat met een betwisting rond de authenticiteit of integriteit van het afgeleide document, beslist dat die vrijgave noodzakelijk is.
Het als uitvoerbaar waarmerken van bestuurlijke sanctiebeslissingen, schriftelijke bestuurlijke herstel- en beveiligingsbeslissingen, dwangbevelen, bekrachtigde herstelschikkingen en de schriftelijke neerslag van mondelinge beveiligingsbeslissingen als vermeld in artikel 71, §1, gebeurt op basis van het afgeleide document dat is voorzien van de elektronische zegel, vermeld in het vierde lid, 2°, tenzij het originele bestuursdocument nog niet is opgenomen in het digitale archief, vermeld in paragraaf 1, derde lid.
```

### flemish-enforcement-framework-decree-2023-codex p-ea073d52161b654c9adae582 (context by lk-09282ccc-7808-48e1-ba61-06e4f3a1f61f)

```text
§4. De entiteit, belast met de handhaving van Vlaamse regelgeving, van de functiehouder die conform dit artikel een bestuursdocument heeft opgenomen in het digitaal klassement of aan wie het werd ter kennis gegeven, heeft toegang tot dit bestuursdocument en de daaraan gerelateerde persoonsgegevens en informatie.
De entiteit van de auteur van een proces-verbaal of verslag van vaststelling kan steeds in kennis worden gesteld van navolgende beslissingen van beboetingsinstanties of herstelinstanties.
```

### flemish-enforcement-second-implementation-decree-2026 p-bb2b191c47812d7059e5047f (context by lk-09282ccc-7808-48e1-ba61-06e4f3a1f61f)

```text
Dit decreet regelt een gemeenschaps- en gewestaangelegenheid.
```

### flemish-enforcement-second-implementation-decree-2026 p-75636d087e62fe55d9bdc559 (cited by lk-09282ccc-7808-48e1-ba61-06e4f3a1f61f)

```text
Dit decreet treedt in werking op 8 september 2026, met uitzondering van:
1° artikel 2 tot en met 8 en artikel 10 tot en met 13, die in werking treden op 1 januari 2028;
2° artikel 58 en artikel 61, 1°, die in werking treden twee jaar na de bekendmaking van dit decreet in het Belgisch Staatsblad. De Vlaamse Regering kan een datum van inwerkingtreding vaststellen die hieraan voorafgaat;
3° artikel 82, dat in werking treedt op de dag van de bekendmaking ervan in het Belgisch Staatsblad.
```

### flemish-enforcement-second-implementation-decree-2026 p-df4e6a0d241bf603e0a566a2 (context by lk-09282ccc-7808-48e1-ba61-06e4f3a1f61f)

```text
In artikel 24 van hetzelfde decreet, gewijzigd bij het decreet van 25 april 2014, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1 wordt de zinsnede “gevangenisstraf van ten minste vier maanden en ten hoogste vijf jaar en een geldboete van 300 euro tot 100.000 euro of met een van deze straffen alleen.” vervangen door de zinsnede “straf van niveau 2.”;
2° aan paragraaf 1 wordt een tweede lid toegevoegd, dat luidt als volgt:
“In afwijking van artikel 36, negende lid, artikel 38, negende lid, en artikel 52 van het Strafwetboek bedraagt de maximale geldboete altijd 800.000 euro voor het misdrijf, vermeld in het eerste lid.”;
3° in paragraaf 2 wordt de zinsnede “De in § 1 vermelde straffen worden verdubbeld” vervangen door de zinsnede “Het misdrijf, vermeld in para-graaf 1, eerste lid, wordt bestraft met een straf van niveau 3”;
4° in paragraaf 2 worden de woorden “de inbreuk” telkens vervangen door de woorden “het misdrijf”;
5° aan paragraaf 2 wordt een tweede lid toegevoegd, dat luidt als volgt:
“In afwijking van artikel 36, negende lid, artikel 38, negende lid, en artikel 52 van het Strafwetboek bedraagt de maximale geldboete altijd 1.600.000 euro.”;
6° er wordt een paragraaf 3 toegevoegd, die luidt als volgt:
“§3. De poging tot het plegen van de misdrijven, vermeld in paragraaf 1 en 2, wordt bestraft met dezelfde straf als het voltooide misdrijf.”.
```

### flemish-enforcement-framework-decree-2023 p-3ef2416e7e6f31b79f75d3f7 (context by lk-09282ccc-7808-48e1-ba61-06e4f3a1f61f, lk-0b6f571f-84b7-4689-8682-5cecda7a8a4f, lk-135869ca-8725-4822-a46c-ca9c96366458, lk-18b4daa6-c8b1-4170-92cf-d43b20e1da37, lk-19c45514-4f95-44f9-9623-12566348beed, lk-20738ef2-4e8d-434d-a446-e814fe9fbc7e)

```text
33° Vlaamse regelgeving: de normen die rechtstreeks op de rechtsonderhorige van toepassing zijn en die een aangelegenheid regelen waarvoor het Vlaamse Gewest of de Vlaamse Gemeenschap bevoegd is;
34° Vlaamse Toezichtcommissie voor de verwerking van persoonsgegevens: de Vlaamse Toezichtcommissie voor de verwerking van persoonsgegevens, vermeld in artikel 10/1 van het decreet van 18 juli 2008 betreffende het elektronische bestuurlijke gegevensverkeer.
----------
(1)<DVR 2026-06-05/07, art. 68, 006; Inwerkingtreding : 08-09-2026>
```

### flemish-enforcement-framework-decree-2023 p-1417ddfc7bfa27768abb48a8 (context by lk-0b6f571f-84b7-4689-8682-5cecda7a8a4f)

```text
Art. 104 TOEKOMSTIG RECHT.
Het verhinderen van de regelmatige inzet van toezichtrechten door toezichthouders wordt gestraft met een [1 straf van niveau 1. In afwijking van artikel 36, negende lid, en artikel 38, negende lid, van het Strafwetboek bedraagt de maximale geldboete 2.000.000 euro]1.
De personen die een verzegeling als vermeld in artikel 63, § 4, van dit decreet, doorbreken of de voorwaarden, verbonden aan de opheffing ervan, schenden, worden gestraft met de straffen, vermeld [1 artikel 666 en 667]1 van het Strafwetboek.
De personen, vermeld in artikel 65, § 4, tweede lid, worden gesanctioneerd met een bestuurlijke geldboete van 100 tot 10.000 euro.
----------
(1)<DVR 2026-06-05/07, art. 86, 006; Inwerkingtreding : 08-09-2026>
HOOFDSTUK 12. - Slotbepalingen
```

### flemish-enforcement-framework-decree-2023 p-bf42ff51af49705fb805ac38 (cited by lk-0b6f571f-84b7-4689-8682-5cecda7a8a4f)

```text
Art. 105. § 1. Vanaf de van toepassingstelling van dit decreet op Vlaamse regelgeving, wordt het recht om een bestuurlijke sanctie op te leggen wegens een schending van Vlaamse regelgeving conform de bepalingen van dit decreet uitgeoefend door de beboetingsinstantie die voor de Vlaamse regelgeving in kwestie bevoegd is.
Vanaf de van toepassingstelling van dit decreet op Vlaamse regelgeving, wordt het recht om herstelmaatregelen op te leggen of te doen opleggen met het oog op het herstel van publieke schade als gevolg van een schending van Vlaamse regelgeving uitgeoefend conform de bepalingen van dit decreet door de herstelinstantie die voor de Vlaamse regelgeving in kwestie bevoegd is.
§ 2. In afwijking van paragraaf 1 worden procedures die gericht zijn op het opleggen van bestuurlijke sancties of bestuurlijke publieke herstel- en beveiligingsmaatregelen, met inbegrip van handhavingsverzoeken, die al formeel waren opgestart vóór dit decreet op de Vlaamse regelgeving in kwestie van toepassing werd, afgehandeld volgens de toen geldende procedurele regels, door de instanties die op dat ogenblik bevoegd waren.
§ 3. De verjaringsregels, vervat in artikel 35, 2°, en artikel 50, zijn, met inbegrip van het geval, vermeld in paragraaf 2, onmiddellijk van toepassing, behalve als het recht om de bestuurlijke sanctie of de publieke herstelmaatregel op te leggen, al is vervallen voor dit decreet op de Vlaamse regelgeving in kwestie van toepassing werd.
Als het recht om publieke herstelmaatregelen op te leggen of te doen opleggen is ontstaan vooraleer artikel 50 van dit decreet erop van toepassing werd, beginnen de termijnen, vermeld in artikel 50 van dit decreet, maar te lopen vanaf de dag waarop artikel 50 van dit decreet op dat recht van toepassing werd. De totale duur van de verjaringstermijn mag evenwel de verjaringstermijn die van toepassing is op dat recht voor artikel 50 van dit decreet erop van toepassing werd, niet overschrijden, onverminderd de toepassing van artikel 26 van de wet van 17 april 1878 houdende de voorafgaande titel van het Wetboek van Strafvordering.
§ 4. Publieke herstelvorderingen die bij het parket regelmatig zijn ingeleid of bij de rechter aanhangig zijn gemaakt voor dit decreet op de Vlaamse regelgeving in kwestie van toepassing werd, worden beoordeeld volgens de regels van dit decreet, zonder dat de herstelvordering moet worden hernomen of de motivering ervan moet worden aangepast.
Jurisdictionele beroepen in procedures die gericht zijn op het opleggen van bestuurlijke sancties of bestuurlijke publieke herstel- en beveiligingsmaatregelen, met inbegrip van handhavingsverzoeken, en die al formeel waren ingesteld voor dit decreet op de Vlaamse regelgeving in kwestie van toepassing werd, worden afgehandeld volgens de toen geldende procedurele regels, door de instanties die op dat ogenblik bevoegd waren.
§ 5. Voor de toepassing van artikel 9, § 3, sturen toezichthouders die kennis krijgen van een schending van Vlaamse regelgeving waarop dit decreet niet toepassing is, hun administratief verslag naar de Vlaamse inspectiedienst die belast is met de handhaving van de geschonden Vlaamse regelgeving.
```

### flemish-enforcement-framework-decree-2023 p-8d1df8f6155c7cd5ec8f8c81 (context by lk-0b6f571f-84b7-4689-8682-5cecda7a8a4f)

```text
Art. 106. Bestuurlijke handhavingsbeslissingen die genomen zijn met toepassing van Vlaamse regelgeving voor dit decreet erop van toepassing werd, behouden hun rechtskracht en rechtsgevolgen volgens de regels die golden op het ogenblik waarop ze zijn genomen.
De uitvoerbare beslissingen, vermeld in het eerste lid, die strekken tot het opleggen van bestuurlijke sancties, worden uitgevoerd door of onder toezicht van de beboetingsinstantie die voor de Vlaamse regelgeving in kwestie bevoegd is. De uitvoerbare beslissingen, vermeld in het eerste lid, die strekken tot het opleggen van bestuurlijke herstel- of beveiligingsmaatregelen, worden uitgevoerd door de herstelinstantie die voor de Vlaamse regelgeving in kwestie bevoegd is en die van hetzelfde bestuursniveau is als het orgaan dat de beslissingen heeft genomen.
```

### flemish-enforcement-framework-decree-2023-codex p-0da898db09cdc81e9979bea8 (context by lk-0b6f571f-84b7-4689-8682-5cecda7a8a4f)

```text
§1. Vanaf de van toepassingstelling van dit decreet op Vlaamse regelgeving, wordt het recht om een bestuurlijke sanctie op te leggen wegens een schending van Vlaamse regelgeving conform de bepalingen van dit decreet uitgeoefend door de beboetingsinstantie die voor de Vlaamse regelgeving in kwestie bevoegd is.
Vanaf de van toepassingstelling van dit decreet op Vlaamse regelgeving, wordt het recht om herstelmaatregelen op te leggen of te doen opleggen met het oog op het herstel van publieke schade als gevolg van een schending van Vlaamse regelgeving uitgeoefend conform de bepalingen van dit decreet door de herstelinstantie die voor de Vlaamse regelgeving in kwestie bevoegd is.
```

### flemish-enforcement-framework-decree-2023-codex p-651b21429096b56b45b8d572 (cited by lk-0b6f571f-84b7-4689-8682-5cecda7a8a4f)

```text
§2. In afwijking van paragraaf 1 worden procedures die gericht zijn op het opleggen van bestuurlijke sancties of bestuurlijke publieke herstel- en beveiligingsmaatregelen, met inbegrip van handhavingsverzoeken, die al formeel waren opgestart vóór dit decreet op de Vlaamse regelgeving in kwestie van toepassing werd, afgehandeld volgens de toen geldende procedurele regels, door de instanties die op dat ogenblik bevoegd waren.
```

### flemish-enforcement-framework-decree-2023-codex p-b7a13fbea9f4d273a499f72c (context by lk-0b6f571f-84b7-4689-8682-5cecda7a8a4f)

```text
§3. De verjaringsregels, vervat in artikel 35, 2°, en artikel 50, zijn, met inbegrip van het geval, vermeld in paragraaf 2, onmiddellijk van toepassing, behalve als het recht om de bestuurlijke sanctie of de publieke herstelmaatregel op te leggen, al is vervallen voor dit decreet op de Vlaamse regelgeving in kwestie van toepassing werd.
Als het recht om publieke herstelmaatregelen op te leggen of te doen opleggen is ontstaan vooraleer artikel 50 van dit decreet erop van toepassing werd, beginnen de termijnen, vermeld in artikel 50 van dit decreet, maar te lopen vanaf de dag waarop artikel 50 van dit decreet op dat recht van toepassing werd. De totale duur van de verjaringstermijn mag evenwel de verjaringstermijn die van toepassing is op dat recht voor artikel 50 van dit decreet erop van toepassing werd, niet overschrijden, onverminderd de toepassing van artikel 26 van de wet van 17 april 1878 houdende de voorafgaande titel van het Wetboek van Strafvordering.
```

### flemish-enforcement-framework-decree-2023-codex p-e0d39d4464715becb150c1e0 (cited by lk-0b6f571f-84b7-4689-8682-5cecda7a8a4f)

```text
§4. Publieke herstelvorderingen die bij het parket regelmatig zijn ingeleid of bij de rechter aanhangig zijn gemaakt voor dit decreet op de Vlaamse regelgeving in kwestie van toepassing werd, worden beoordeeld volgens de regels van dit decreet, zonder dat de herstelvordering moet worden hernomen of de motivering ervan moet worden aangepast.
Jurisdictionele beroepen in procedures die gericht zijn op het opleggen van bestuurlijke sancties of bestuurlijke publieke herstel- en beveiligingsmaatregelen, met inbegrip van handhavingsverzoeken, en die al formeel waren ingesteld voor dit decreet op de Vlaamse regelgeving in kwestie van toepassing werd, worden afgehandeld volgens de toen geldende procedurele regels, door de instanties die op dat ogenblik bevoegd waren.
```

### flemish-enforcement-framework-decree-2023-codex p-2dd1a6db68b7114b2e9bcd1f (context by lk-0b6f571f-84b7-4689-8682-5cecda7a8a4f)

```text
§5. Voor de toepassing van artikel 9, §3, sturen toezichthouders die kennis krijgen van een schending van Vlaamse regelgeving waarop dit decreet niet toepassing is, hun administratief verslag naar de Vlaamse inspectiedienst die belast is met de handhaving van de geschonden Vlaamse regelgeving.
```

### flemish-enforcement-framework-decree-2023 p-9f9fff56f7ca029bfb6bca34 (context by lk-0b6f571f-84b7-4689-8682-5cecda7a8a4f, lk-135869ca-8725-4822-a46c-ca9c96366458, lk-18b4daa6-c8b1-4170-92cf-d43b20e1da37, lk-19c45514-4f95-44f9-9623-12566348beed, lk-20738ef2-4e8d-434d-a446-e814fe9fbc7e)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Justel databank
Dossiernummer : 2023071422
Naar boven
Naar boven
```

### flemish-enforcement-framework-decree-2023 p-88397e6bff2ecebfddbbea12 (cited by lk-0b6f571f-84b7-4689-8682-5cecda7a8a4f, lk-135869ca-8725-4822-a46c-ca9c96366458, lk-18b4daa6-c8b1-4170-92cf-d43b20e1da37, lk-19c45514-4f95-44f9-9623-12566348beed, lk-20738ef2-4e8d-434d-a446-e814fe9fbc7e)

```text
Titel
2023044829
14 JULI 2023. - Kaderdecreet over de handhaving van Vlaamse regelgeving(NOTA : Raadpleging van vroegere versies vanaf 29-08-2023 en tekstbijwerking tot 12-06-2026)
Bron: Vlaamse Overheid
Publicatie: 29 augustus 2023
Nummer: 2023044829
bladzijde: 70650
Dossiernummer: 2023-07-14/22
Inwerkingtreding : 8 september 2023
Deze tekst wijzigt de volgende tekst:
2019040957
5 gearchiveerde versies
9 uitvoeringbesluiten
```

### flemish-enforcement-framework-decree-2023 p-4c38f424da73938e9e06beb6 (context by lk-0b6f571f-84b7-4689-8682-5cecda7a8a4f, lk-135869ca-8725-4822-a46c-ca9c96366458, lk-18b4daa6-c8b1-4170-92cf-d43b20e1da37, lk-19c45514-4f95-44f9-9623-12566348beed, lk-20738ef2-4e8d-434d-a446-e814fe9fbc7e)

```text
Inhoudstafel
HOOFDSTUK 1. - Algemene bepalingen en definities
```

### flemish-enforcement-framework-decree-2023 p-9ca34ffa82693ec86ad62f08 (context by lk-135869ca-8725-4822-a46c-ca9c96366458)

```text
Art. 14. § 1. Toezichthouders hebben het recht om zonder voorafgaande waarschuwing de onmiddellijke voorlegging te vorderen van alle informatie, documenten en informatiedragers in geschreven, digitale of analoge vorm, met betrekking tot gereglementeerde, gesubsidieerde of van overheidswege gefinancierde activiteiten of verplichtingen.
De voorlegging, vermeld in het eerste lid, gebeurt in een verstaanbare, leesbare en kopieerbare vorm.
De voorlegging, vermeld in het eerste lid, kan op al de volgende locaties gebeuren:
1° op het kantoor van de toezichthouder;
2° op de plaats die de toezichthouder aanwijst;
3° ter plaatse.
De voorlegging, vermeld in het eerste lid, gebeurt ter plaatse als vermeld in het derde lid, 3°, als de bij het toezicht betrokken persoon redelijkerwijze aanvaardbaar maakt dat een voorlegging op het kantoor of op de aangewezen plaats als vermeld in het derde lid, 1° en 2°, niet mogelijk is.
§ 2. Toezichthouders hebben het recht om inzage te nemen in de informatie, gegevens, documenten en informatiedragers, vermeld in paragraaf 1.
§ 3. Toezichthouders kunnen zich kosteloos een kopie laten bezorgen in de vorm die ze vragen of er zelf een kopie van maken.
Als kopiëren ter plaatse niet mogelijk is, mogen toezichthouders tegen een schriftelijk bewijs dat ze afgeven, de informatiedrager en documenten bij zich houden of meenemen tijdens een periode die vereist is om ze te kopiëren of te onderzoeken. De voormelde periode mag niet langer duren dan veertien dagen, tenzij de toezichthouder voordat die periode is verstreken aan de betrokkenen de bijzondere redenen meedeelt die een langere duur verantwoorden.
```

### flemish-enforcement-framework-decree-2023 p-a8822be21cc6903229e7902d (cited by lk-135869ca-8725-4822-a46c-ca9c96366458)

```text
Art. 15. § 1. Toezichthouders hebben het recht om:
1° de aard en de omvang van de goederen of van de verrichte activiteiten, met inbegrip van de productie-, verpakkings- en verzendingssystemen en methoden te controleren en te verifiëren;
2° monsters te nemen of te laten nemen en metingen, proeven en analyses uit te voeren of te laten uitvoeren;
3° de stand van uitvoering van de gefinancierde werkzaamheden en investeringen, en het gebruik en de bestemming van de uitgevoerde investeringen te controleren en te verifiëren;
4° de financiële en technische uitvoering van gesubsidieerde projecten te controleren en te verifiëren;
5° dieren te identificeren en hun fysieke toestand te onderzoeken, en ook de omstandigheden waarin ze worden gehouden, gekweekt, verzorgd, gehuisvest, verhandeld, in- en uitgevoerd, vervoerd, gedood of aan proeven onderworpen.
Als de controles, verificaties of monsternemingen niet ter plaatse kunnen worden uitgevoerd, mogen toezichthouders de zaken en dieren, vermeld in het eerste lid, tegen een door hen af te geven schriftelijk bewijs meenemen tijdens de periode die vereist is om het onderzoek uit te voeren.
Toezichthouders mogen de technische middelen en het personeel om de controle, bemonstering of verificatie uit te voeren kosteloos opvorderen van de houder van de te onderzoeken zaken en dieren.
Toezichthouders hebben het recht gedurende de tijd die noodzakelijk is voor het onderzoek het vervoer, het gebruik, de verhandeling en de verwerking van zaken en dieren te verbieden zonder dat daarvoor kosten kunnen worden aangerekend.
De onderzoeksmaatregelen, vermeld in het tweede tot en met vierde lid, mogen niet langer duren dan drie weken, tenzij de toezichthouder de betrokkenen voor het verstrijken van die termijn de bijzondere redenen meedeelt die een langere duur verantwoorden.
§ 2. Toezichthouders zijn bevoegd om verpakkingen te openen bij de uitoefening van de rechten, vermeld in paragraaf 1.
§ 3. De Vlaamse Regering kan de nadere regels bepalen voor de monsternemingen, metingen, proeven, analyses en verificaties, vermeld in paragraaf 1, met inbegrip van het recht van de gecontroleerde om de afname van een tegenstaal te eisen. De Vlaamse Regering kan regels bepalen voor de erkenning van laboratoria en deskundigen.
```

### flemish-enforcement-framework-decree-2023 p-51dccc1fa9d93f0798381866 (context by lk-135869ca-8725-4822-a46c-ca9c96366458)

```text
Art. 16. Toezichthouders kunnen vaststellingen doen met audiovisuele middelen. De audiovisuele opname mag niet worden vervormd of gemanipuleerd.
De identificatie van het gebruikte audiovisuele middel, de start en het einde van een opname worden vermeld in het verslag van vaststelling of het proces-verbaal waarbij de opname gevoegd wordt.
Tenzij het toezicht daardoor in het gedrang zou komen, wordt iedereen die aanwezig is bij een onderzoek, op de hoogte gebracht van de inzet van audiovisuele middelen. Die kennisgeving gebeurt voorafgaand aan of op het ogenblik van het gebruik van de audiovisuele middelen.
Naast de doeleinden waarvoor zij verzameld zijn, mogen de audiovisuele vaststellingen gebruikt worden voor strafrechtelijke of bestuurlijke vervolging en het opleggen van publieke herstel- en beveiligingsmaatregelen.
De toepassing van dit artikel mag nooit leiden tot de observatie of het direct afluisteren, vermeld in artikel 47sexies en 90ter van het Wetboek van Strafvordering.
```

### flemish-enforcement-framework-decree-2023-codex p-ac8a6ee7eda9417c0f118f4d (context by lk-135869ca-8725-4822-a46c-ca9c96366458)

```text
§3. Toezichthouders kunnen zich kosteloos een kopie laten bezorgen in de vorm die ze vragen of er zelf een kopie van maken.
Als kopiëren ter plaatse niet mogelijk is, mogen toezichthouders tegen een schriftelijk bewijs dat ze afgeven, de informatiedrager en documenten bij zich houden of meenemen tijdens een periode die vereist is om ze te kopiëren of te onderzoeken. De voormelde periode mag niet langer duren dan veertien dagen, tenzij de toezichthouder voordat die periode is verstreken aan de betrokkenen de bijzondere redenen meedeelt die een langere duur verantwoorden.
```

### flemish-enforcement-framework-decree-2023-codex p-5231b2bf803b03b7369d53c6 (cited by lk-135869ca-8725-4822-a46c-ca9c96366458)

```text
§1. Toezichthouders hebben het recht om:
1° de aard en de omvang van de goederen of van de verrichte activiteiten, met inbegrip van de productie-, verpakkings- en verzendingssystemen en methoden te controleren en te verifiëren;
2° monsters te nemen of te laten nemen en metingen, proeven en analyses uit te voeren of te laten uitvoeren;
3° de stand van uitvoering van de gefinancierde werkzaamheden en investeringen, en het gebruik en de bestemming van de uitgevoerde investeringen te controleren en te verifiëren;
4° de financiële en technische uitvoering van gesubsidieerde projecten te controleren en te verifiëren;
5° dieren te identificeren en hun fysieke toestand te onderzoeken, en ook de omstandigheden waarin ze worden gehouden, gekweekt, verzorgd, gehuisvest, verhandeld, in- en uitgevoerd, vervoerd, gedood of aan proeven onderworpen.
Als de controles, verificaties of monsternemingen niet ter plaatse kunnen worden uitgevoerd, mogen toezichthouders de zaken en dieren, vermeld in het eerste lid, tegen een door hen af te geven schriftelijk bewijs meenemen tijdens de periode die vereist is om het onderzoek uit te voeren.
Toezichthouders mogen de technische middelen en het personeel om de controle, bemonstering of verificatie uit te voeren kosteloos opvorderen van de houder van de te onderzoeken zaken en dieren.
Toezichthouders hebben het recht gedurende de tijd die noodzakelijk is voor het onderzoek het vervoer, het gebruik, de verhandeling en de verwerking van zaken en dieren te verbieden zonder dat daarvoor kosten kunnen worden aangerekend.
De onderzoeksmaatregelen, vermeld in het tweede tot en met vierde lid, mogen niet langer duren dan drie weken, tenzij de toezichthouder de betrokkenen voor het verstrijken van die termijn de bijzondere redenen meedeelt die een langere duur verantwoorden.
```

### flemish-enforcement-framework-decree-2023-codex p-34131872484d69ad637f4257 (context by lk-135869ca-8725-4822-a46c-ca9c96366458)

```text
§2. Toezichthouders zijn bevoegd om verpakkingen te openen bij de uitoefening van de rechten, vermeld in paragraaf 1.
```

### flemish-enforcement-framework-decree-2023 p-a52a327e2e055e740903b4bb (context by lk-18b4daa6-c8b1-4170-92cf-d43b20e1da37)

```text
Art. 84. § 1. De entiteit die bevoegd is voor het beleidsveld Justitie en Handhaving neemt alle rechtspraak over de handhaving van Vlaamse regelgeving, met inbegrip van de beslissingen die het met toepassing van paragraaf 2 heeft ontvangen, op in een elektronische databank, die via het internet vrij raadpleegbaar is. De entiteit die bevoegd is voor het beleidsveld Justitie en Handhaving is voor deze databank de verwerkingsverantwoordelijke in de zin van artikel 4, 7), van de algemene verordening gegevensbescherming.
De arrestendatabank biedt een inzicht in de rechterlijke beoordeling van concrete acties van toezicht, opsporing, vervolging, sanctionering, beveiliging en herstel op grond van Vlaamse regelgeving, zowel voor het verleden als het heden.
De beslissingen, vermeld in het eerste lid, kunnen persoonsgegevens bevatten met betrekking tot vervolgde personen, getuigen, magistraten, deskundigen, toezichthouders of andere vaststellers, beboetingsinstanties, herstelinstanties, houders van zakelijke rechten en burgerlijke of tussenkomende partijen.
De beslissingen, vermeld in het eerste lid, worden bekendgemaakt volgens de regels die van toepassing zijn op het rechtscollege dat ze heeft gewezen. Als de voormelde regels ontbreken, worden de beslissingen, vermeld in het eerste lid geanonimiseerd, tenzij hierdoor het doel, vermeld in het tweede lid, niet kan worden bereikt. In dat laatste geval worden gepseudonimiseerde gegevens gebruikt, of, wanneer ook dit niet volstaat, niet-gepseudonimiseerde gegevens.
§ 2. De griffies van de hoven en rechtbanken bezorgen alle beslissingen op strafgebied die gegrond zijn op strafbaarstellingen in Vlaamse regelgeving aan de entiteit, vermeld in paragraaf 1.
De entiteit, vermeld in paragraaf 1, bezorgt de ontvangen beslissingen onmiddellijk aan de bevoegde administratie, die oordeelt of er burgerlijke of administratieve gevolgen aan moeten worden verbonden.
De entiteit, vermeld in paragraaf 1, houdt alleen de volgende gegevens bij over de ontvangen beslissingen:
1° de datum van ontvangst;
2° het rolnummer;
3° de datum van de beslissing;
4° de naam van het rechtscollege;
5° de datum waarop de eindbeslissing is bezorgd aan de bevoegde administratie.
Afdeling 4. - Publiciteitsverplichtingen
```

### flemish-enforcement-framework-decree-2023 p-4afd6041582b60248bdea64e (cited by lk-18b4daa6-c8b1-4170-92cf-d43b20e1da37)

```text
Art. 85. § 1. Dagvaardingen en andere gedinginleidende akten die als doel hebben om publieke herstelmaatregelen op te leggen met rechtstreekse impact op specifieke onroerende goederen of de zakelijke rechten die daaraan verbonden zijn, worden op straffe van onontvankelijkheid overgeschreven conform artikel 84 van de hypotheekwet van 16 december 1851.
Als ze een rechtstreekse impact hebben op specifieke onroerende goederen of de zakelijke rechten die daaraan verbonden zijn, worden de volgende zaken overgeschreven binnen zestig dagen na hun dagtekening:
1° kennisgevingen als vermeld in artikel 53 en 57;
2° herstelschikkingen.
Van rechtstreekse impact als vermeld in het eerste en tweede lid, is sprake als de beoogde of opgelegde herstelmaatregelen:
1° verplichten om werkzaamheden uit te voeren die principieel door Vlaamse regelgeving aan een vergunning of toelating zijn onderworpen;
2° verplichten om een activiteit te staken of te wijzigen die aan het onroerend goed verbonden is en principieel door Vlaamse regelgeving aan een vergunning of toelating is onderworpen.
§ 2. Elke bestuurlijke of gerechtelijke eindbeslissing die in de zaak gewezen is, wordt op de kant van de overschrijving, vermeld in paragraaf 1, ingeschreven. Als een overschrijving ontbreekt, wordt de eindbeslissing ingeschreven op de kant van de overschrijving van de titel van verkrijging.
§ 3. De bevoegde herstelinstantie levert, ambtshalve of op vraag van een belanghebbende of een instrumenterende ambtenaar, een attest van doorhaling af, wanneer de in een bestuurlijke of gerechtelijke eindbeslissing oplegde publieke herstelmaatregelen uitgevoerd, ingetrokken of niet langer uitvoerbaar zijn. Dat attest kan worden ingeschreven onder de kantmelding, vermeld in paragraaf 2.
Voor de toepassing van het eerste lid wordt het attest van uitvoering, vermeld in artikel 72, gelijkgesteld met een attest van doorhaling.
§ 4. Zolang geen attest van doorhaling als vermeld in paragraaf 3, is ingeschreven onder de inschrijving van de bestuurlijke of gerechtelijke eindbeslissing, moet de instrumenterende ambtenaar naar aanleiding van een authentieke akte die strekt tot de overdracht van een zakelijk recht, in een afzonderlijke akte er melding van maken dat er definitieve publieke herstelmaatregelen rusten op het over te dragen goed of recht. De akte verleent de bevoegde herstelinstantie het recht om de publieke herstelmaatregelen in de plaats en op kosten van de nieuwe titularis uit te voeren, onverminderd de verplichtingen van de personen ten aanzien van wie die maatregelen zijn bevolen, en op voorwaarde dat de titel tegen die laatsten nog altijd uitvoerbaar is.
De kosten die verbonden zijn aan de afzonderlijke akte, vermeld in het eerste lid, vallen altijd ten laste van de overdrager van het zakelijk recht. De instrumenterende ambtenaar stuurt een afschrift van die akte naar de bevoegde herstelinstantie, en is ertoe gehouden de grosse op verzoek van de bevoegde herstelinstantie af te leveren.
§ 5. De overschrijving, vermeld in paragraaf 1, is niet langer verplicht als het over te schrijven document al is opgenomen in het maatregelenregister, vermeld in artikel 81.
Zodra een overschrijving als vermeld in paragraaf 1, heeft plaatsgevonden, blijven de navolgende kantmeldingen, vermeld in paragraaf 2 en 3, verplicht, ook al zijn de te kantmelden documenten opgenomen in het maatregelenregister, vermeld in artikel 81.
Wanneer, in toepassing van het eerste lid, het in het maatregelenregister opgenomen document niet wordt overgeschreven, blijft de instrumenterende ambtenaar verplicht de afzonderlijke akte, vermeld in paragraaf 4, te verlijden, zolang het attest van doorhaling, vermeld in paragraaf 3, niet is opgenomen in het maatregelenregister.
```

### flemish-enforcement-framework-decree-2023 p-f744e31c03d8860b622c3226 (context by lk-18b4daa6-c8b1-4170-92cf-d43b20e1da37)

```text
Art. 85 TOEKOMSTIG RECHT.
§ 1. Dagvaardingen en andere gedinginleidende akten die als doel hebben om publieke herstelmaatregelen op te leggen met rechtstreekse impact op specifieke onroerende goederen of de zakelijke rechten die daaraan verbonden zijn, worden op straffe van onontvankelijkheid overgeschreven conform artikel 84 van de hypotheekwet van 16 december 1851.
Als ze een rechtstreekse impact hebben op specifieke onroerende goederen of de zakelijke rechten die daaraan verbonden zijn, worden de volgende zaken overgeschreven binnen zestig dagen na hun dagtekening:
1° kennisgevingen als vermeld in artikel 53 en 57;
2° herstelschikkingen.
Van rechtstreekse impact als vermeld in het eerste en tweede lid, is sprake als de beoogde of opgelegde herstelmaatregelen:
1° verplichten om werkzaamheden uit te voeren die principieel door Vlaamse regelgeving aan een vergunning of toelating zijn onderworpen;
2° verplichten om een activiteit te staken of te wijzigen die aan het onroerend goed verbonden is en principieel door Vlaamse regelgeving aan een vergunning of toelating is onderworpen;
[1 3° leiden tot het gedogen van een aan een onroerend goed verbonden onregelmatigheid in de zin van artikel 70, § 7]1.
§ 2. Elke bestuurlijke of gerechtelijke eindbeslissing die in de zaak gewezen is, wordt op de kant van de overschrijving, vermeld in paragraaf 1, ingeschreven. Als een overschrijving ontbreekt, wordt de eindbeslissing ingeschreven op de kant van de overschrijving van de titel van verkrijging.
§ 3. De bevoegde herstelinstantie levert, ambtshalve of op vraag van een belanghebbende of een instrumenterende ambtenaar, een attest van doorhaling af, wanneer de in een bestuurlijke of gerechtelijke eindbeslissing oplegde publieke herstelmaatregelen uitgevoerd, ingetrokken of niet langer uitvoerbaar zijn. Dat attest kan worden ingeschreven onder de kantmelding, vermeld in paragraaf 2.
Voor de toepassing van het eerste lid wordt het attest van uitvoering, vermeld in artikel 72, gelijkgesteld met een attest van doorhaling.
§ 4. Zolang geen attest van doorhaling als vermeld in paragraaf 3, is ingeschreven onder de inschrijving van de bestuurlijke of gerechtelijke eindbeslissing, moet de instrumenterende ambtenaar naar aanleiding van een authentieke akte die strekt tot de overdracht van een zakelijk recht, in een afzonderlijke akte er melding van maken dat er definitieve publieke herstelmaatregelen rusten op het over te dragen goed of recht. De akte verleent de bevoegde herstelinstantie het recht om de publieke herstelmaatregelen in de plaats en op kosten van de nieuwe titularis uit te voeren, onverminderd de verplichtingen van de personen ten aanzien van wie die maatregelen zijn bevolen, en op voorwaarde dat de titel tegen die laatsten nog altijd uitvoerbaar is.
De kosten die verbonden zijn aan de afzonderlijke akte, vermeld in het eerste lid, vallen altijd ten laste van de overdrager van het zakelijk recht. De instrumenterende ambtenaar stuurt een afschrift van die akte naar de bevoegde herstelinstantie, en is ertoe gehouden de grosse op verzoek van de bevoegde herstelinstantie af te leveren.
§ 5. De overschrijving, vermeld in paragraaf 1, is niet langer verplicht als het over te schrijven document al is opgenomen in het maatregelenregister, vermeld in artikel 81.
Zodra een overschrijving als vermeld in paragraaf 1, heeft plaatsgevonden, blijven de navolgende kantmeldingen, vermeld in paragraaf 2 en 3, verplicht, ook al zijn de te kantmelden documenten opgenomen in het maatregelenregister, vermeld in artikel 81.
Wanneer, in toepassing van het eerste lid, het in het maatregelenregister opgenomen document niet wordt overgeschreven, blijft de instrumenterende ambtenaar verplicht de afzonderlijke akte, vermeld in paragraaf 4, te verlijden, zolang het attest van doorhaling, vermeld in paragraaf 3, niet is opgenomen in het maatregelenregister.
----------
(1)<DVR 2026-06-05/07, art. 83, 006; Inwerkingtreding : 08-09-2026>
HOOFDSTUK 10. - Aanvullende bepalingen
```

### flemish-enforcement-framework-decree-2023 p-e570d89e0b52a657cfb5da18 (context by lk-19c45514-4f95-44f9-9623-12566348beed)

```text
Art. 50. § 1. Behalve als de Vlaamse regelgeving zelf verjaringstermijnen bepaalt, verjaart het recht om publieke herstelmaatregelen op te leggen of te doen leggen na vijf jaar vanaf de dag waarop de herstelinstantie via een proces-verbaal of verslag van vaststelling kennis heeft gekregen van de publieke schade of van de verzwaring ervan en de identiteit van de overtreder, vermeld in artikel 47.
Het recht, vermeld in het eerste lid, verjaart in ieder geval twintig jaar nadat het misdrijf, de inbreuk of de normschending is gepleegd.
De gemeenrechtelijke schorsings- en stuitingsgronden van burgerlijke rechtsvorderingen uit onrechtmatige daad zijn van toepassing op de verjaringstermijnen, vermeld in het eerste en tweede lid.
De verjaring van het recht om publieke herstelmaatregelen op te leggen of te doen opleggen blijft geschorst:
1° voor de publieke herstelvordering: zodra ze tijdig en regelmatig aanhangig is gemaakt bij de rechter totdat een in kracht van gewijsde gegane beslissing het geding heeft beëindigd;
2° voor bestuurlijke publieke herstelmaatregelen: gedurende de termijn waarin de bestuurlijke maatregelen het voorwerp uitmaken van een administratief of jurisdictioneel beroep;
3° gedurende de termijn, verleend voor de vrijwillige uitvoering van publieke herstelmaatregelen;
4° gedurende de termijn, bedoeld in artikel 49, tweede lid.
§ 2. In afwijking van paragraaf 1 kan het recht om publieke herstelmaatregelen op te leggen nooit verjaren voor het verval van de strafvordering of de mogelijkheid om een bestuurlijke sanctie op te leggen.
§ 3. De overschrijding van de redelijke termijn wordt in de beslissing van de rechter of de bestuurlijke herstelbeslissing vastgesteld. Waar dat nodig is, kan rechtsherstel als vermeld in artikel 41 van het Europees Verdrag tot Bescherming van de Rechten van de Mens en de Fundamentele Vrijheden geboden worden door in de beslissing te voorzien in een evenredige tussenkomst van de overheid waartoe de herstelinstantie behoort, in de kosten die verbonden zijn aan het bepalen en de uitvoering van de publieke herstelmaatregel, of door een vermindering van het te betalen bedrag, vermeld in artikel 48, § 3, van dit decreet. Hierbij wordt rekening gehouden met het rechtsherstel dat in relatie tot de vastgestelde overschrijding eventueel al is verleend door de rechter of door de beboetingsinstantie, met toepassing van artikel 33 van dit decreet of artikel 21ter van de wet van 17 april 1878 houdende de voorafgaande titel van het Wetboek van Strafvordering.
```

### flemish-enforcement-framework-decree-2023 p-cdbf79913782c39f7e1094a7 (cited by lk-19c45514-4f95-44f9-9623-12566348beed)

```text
Art. 51. Bestuurlijk opgelegde publieke herstelmaatregelen kunnen worden opgeheven of gewijzigd door een bevoegde herstelinstantie van hetzelfde bestuursniveau als de herstelinstantie die de maatregel heeft opgelegd.
Wanneer de maatregelen, vermeld in het eerste lid, zijn opgenomen in een beslissing die niet meer vatbaar is voor een georganiseerd administratief beroep of een jurisdictioneel beroep, kunnen de maatregelen enkel nog worden opgeheven of gewijzigd in een van de volgende omstandigheden:
1° de maatregel blijkt niet werkzaam;
2° de maatregel is niet langer actueel;
3° de maatregel moet worden aangepast aan gewijzigde omstandigheden.
Afdeling 2. - Bestuurlijke herstelprocedure
```

### flemish-enforcement-framework-decree-2023 p-7f1f87e79c4e28b5046e569c (context by lk-19c45514-4f95-44f9-9623-12566348beed)

```text
Art. 52. De herstelinstantie kan aan overtreders met een herstelplicht publieke herstelmaatregelen opleggen, zo nodig aangevuld met inperkende maatregelen en de betaling van kosten om de vereiste maatregelen te bepalen. Dat gebeurt via een bestuurlijke herstelbeslissing in de vorm van bestuursdwang of een bestuurlijk herstelbevel.
Bestuursdwang laat de herstelinstantie toe om onmiddellijk tot de ambtshalve uitvoering van de publieke herstelmaatregel over te gaan, in de plaats en op kosten van de overtreder. Tot bestuursdwang wordt buiten de context van een bestuurlijk herstelbevel alleen besloten als het herstel van de publieke schade, door de urgentie die er mee gepaard gaat of de specifieke aard daarvan, niet kan worden overgelaten aan de herstelplichtige, en alleen door de herstelinstantie zelf kan worden gerealiseerd.
In een bestuurlijk herstelbevel wordt aan de overtreder een hersteltermijn toegekend om de opgelegde publieke herstelmaatregel zelf uit te voeren en om daarvan het bewijs te leveren. De overschrijding van de voormelde termijn geeft aanleiding tot het verbeuren van een dwangsom of de toepassing van bestuursdwang.
Een bestuurlijk herstelbevel waarin tot een dwangsom wordt beslist als vermeld in het derde lid, vermeldt het bedrag van de dwangsom, en of de dwangsom hetzij op een bedrag ineens, hetzij op een bedrag per tijdseenheid of per overtreding wordt vastgesteld. De dwangsom kan worden verbonden aan het geheel van de oplegde maatregelen of aan elke maatregel afzonderlijk, zonder dat ze betrekking kan hebben op de betaling van geldsommen.
```

### flemish-enforcement-framework-decree-2023 p-f76f722d82328fadfe2d6ec6 (context by lk-20738ef2-4e8d-434d-a446-e814fe9fbc7e)

```text
Art. 42.[1 De Raad van State oordeelt met volle rechtsmacht over het beroep tegen de administratieve eindbeslissing over de bestuurlijke vervolging. Het beroep schorst de beslissing.
Voor de behandeling van de beroepen, vermeld in het eerste lid, heeft de Raad van State toegang tot het bestuurlijk sanctieregister, vermeld in artikel ]1.
----------
(1)<DVR 2025-12-12/26, art. 6, 004; Inwerkingtreding : 25-01-2026>
Afdeling 4. - De vereenvoudigde bestuurlijke sanctieprocedure
```

### flemish-enforcement-framework-decree-2023 p-c6a18f67ee000db57905456b (cited by lk-20738ef2-4e8d-434d-a446-e814fe9fbc7e)

```text
Art. 43. De vereenvoudigde bestuurlijke sanctieprocedure is van toepassing op inbreuken die sanctioneerbaar zijn met een bestuurlijke geldboete van maximaal 1000 euro.
```

### flemish-enforcement-framework-decree-2023 p-9a55c7caf3991104602f4824 (cited by lk-20738ef2-4e8d-434d-a446-e814fe9fbc7e)

```text
Art. 44. § 1. In de vereenvoudigde bestuurlijke sanctieprocedure legt de beboetingsinstantie aan de overtreder, en, in voorkomend geval, de onderneming, vermeld in artikel 27, § 3, een bestuurlijke geldboete op op basis van het bestuurlijk sanctiedossier, zonder hen voorafgaandelijk in de gelegenheid te stellen een verweer te voeren.
In de vereenvoudigde bestuurlijke sanctieprocedure is het niet mogelijk:
1° om de aanvullende sancties, vermeld in artikel 29 en 30, op te leggen;
2° om probatievoorwaarden te koppelen aan de beslissingen, vermeld in artikel 34.
§ 2. De overtreder, en, in voorkomend geval, de onderneming, vermeld in artikel 27, § 3, worden met een beveiligde zending op de hoogte gebracht van de beslissing van de beboetingsinstantie om een bestuurlijke geldboete op te leggen.
De beslissing, vermeld in het eerste lid, bevat al de volgende informatie:
1° de motieven waarop de beslissing gegrond is, de bestuurlijke geldboete die wordt opgelegd en de manier waarop ze moet worden voldaan;
2° de noodzakelijke gegevens voor de digitale toegang tot het bestuurlijk sanctiedossier;
3° de mogelijkheid om het bestuurlijk sanctiedossier in te zien op het adres van de beboetingsinstantie;
4° de mogelijkheid om binnen een vervaltermijn van dertig dagen na de kennisgeving van de sanctiebeslissing bezwaar aan te tekenen, en daarbij een schriftelijk verweer te voegen. Het bezwaar wordt aangetekend bij de beboetingsinstantie die de bestuurlijke geldboete heeft opgelegd, of bij het beroepsorgaan, vermeld in artikel 36, derde lid.
De vermelding van de informatie, vermeld in het tweede lid, 2° en 3°, is niet verplicht als alle stukken uit het bestuurlijk sanctiedossier gevoegd zijn bij de bestuurlijke sanctiebeslissing.
```

### flemish-enforcement-framework-decree-2023 p-57821b6440c4df6e7a537145 (context by lk-20738ef2-4e8d-434d-a446-e814fe9fbc7e)

```text
Art. 45. De uitvoerbaarheid van de sanctiebeslissing blijft geschorst vanaf het tijdig aantekenen van het bezwaar tot de kennisgeving van de beslissing over het bezwaar.
```

### flemish-enforcement-framework-decree-2023-codex p-83a3f0eef79812e4e4a69df8 (context by lk-20738ef2-4e8d-434d-a446-e814fe9fbc7e)

```text
§1. In de vereenvoudigde bestuurlijke sanctieprocedure legt de beboetingsinstantie aan de overtreder, en, in voorkomend geval, de onderneming, vermeld in artikel 27, §3, een bestuurlijke geldboete op op basis van het bestuurlijk sanctiedossier, zonder hen voorafgaandelijk in de gelegenheid te stellen een verweer te voeren.
In de vereenvoudigde bestuurlijke sanctieprocedure is het niet mogelijk:
1° om de aanvullende sancties, vermeld in artikel 29 en 30, op te leggen;
2° om probatievoorwaarden te koppelen aan de beslissingen, vermeld in artikel 34.
```

### flemish-enforcement-framework-decree-2023-codex p-51b62b2076717ffd37f8b057 (cited by lk-20738ef2-4e8d-434d-a446-e814fe9fbc7e)

```text
§2. De overtreder, en, in voorkomend geval, de onderneming, vermeld in artikel 27, §3, worden met een beveiligde zending op de hoogte gebracht van de beslissing van de beboetingsinstantie om een bestuurlijke geldboete op te leggen.
De beslissing, vermeld in het eerste lid, bevat al de volgende informatie:
1° de motieven waarop de beslissing gegrond is, de bestuurlijke geldboete die wordt opgelegd en de manier waarop ze moet worden voldaan;
2° de noodzakelijke gegevens voor de digitale toegang tot het bestuurlijk sanctiedossier;
3° de mogelijkheid om het bestuurlijk sanctiedossier in te zien op het adres van de beboetingsinstantie;
4° de mogelijkheid om binnen een vervaltermijn van dertig dagen na de kennisgeving van de sanctiebeslissing bezwaar aan te tekenen, en daarbij een schriftelijk verweer te voegen. Het bezwaar wordt aangetekend bij de beboetingsinstantie die de bestuurlijke geldboete heeft opgelegd, of bij het beroepsorgaan, vermeld in artikel 36, derde lid.
De vermelding van de informatie, vermeld in het tweede lid, 2° en 3°, is niet verplicht als alle stukken uit het bestuurlijk sanctiedossier gevoegd zijn bij de bestuurlijke sanctiebeslissing.
```

### flemish-enforcement-framework-decree-2023-codex p-d26dc63a76546396fdf3b556 (context by lk-20738ef2-4e8d-434d-a446-e814fe9fbc7e)

```text
De uitvoerbaarheid van de sanctiebeslissing blijft geschorst vanaf het tijdig aantekenen van het bezwaar tot de kennisgeving van de beslissing over het bezwaar.
```

### flemish-enforcement-framework-decree-2023-codex p-2397bff5169689f7acb93518 (context by lk-20738ef2-4e8d-434d-a446-e814fe9fbc7e)

```text
De Raad van State oordeelt met volle rechtsmacht over het beroep tegen de administratieve eindbeslissing over de bestuurlijke vervolging. Het beroep schorst de beslissing.
Voor de behandeling van de beroepen, vermeld in het eerste lid, heeft de Raad van State toegang tot het bestuurlijk sanctieregister, vermeld in artikel 77.
```

### flemish-enforcement-framework-decree-2023-codex p-8990efc7f81756f4735c351f (cited by lk-20738ef2-4e8d-434d-a446-e814fe9fbc7e)

```text
De vereenvoudigde bestuurlijke sanctieprocedure is van toepassing op inbreuken die sanctioneerbaar zijn met een bestuurlijke geldboete van maximaal 1000 euro.
```

