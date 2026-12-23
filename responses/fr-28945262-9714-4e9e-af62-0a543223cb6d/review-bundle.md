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
  "seconds": 15.6,
  "detail": "run by the remote factory executor at ce29bdb9cd11a2a745613fac34d7a5d2a1d1378c"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.7,
  "detail": "run by the remote factory executor at ce29bdb9cd11a2a745613fac34d7a5d2a1d1378c"
 }
]
```

## lk-bc51185e-f36e-4e79-845f-7704a932bf07

- inputSha256: `2262e66c235bba6768c30586983a5735f3271363cb78c71a74344a005cf8baef`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-46cfcccb7ea50f3bc41af7c1 (context), eu-reach-regulation-1907-2006/p-d154d42372d77ea2bf98e940 (cited), eu-reach-regulation-1907-2006/p-a4e243767ab1c2ddd3d0631a (context), eu-reach-regulation-1907-2006/p-b5dc5f00af0877233024459c (context), eu-reach-regulation-1907-2006/p-d6e55acfb667698748a6dd6e (cited), eu-reach-regulation-1907-2006/p-bed4ea6bff2eabf9d0d47c4e (context), eu-reach-regulation-1907-2006/p-2f0deba64ba7d009ad29073c (cited), eu-reach-regulation-1907-2006/p-fcb72f4013916f2e350f5bdb (cited), eu-reach-regulation-1907-2006/p-106710999fcf41d45aa88ed5 (context), eu-reach-regulation-1907-2006/p-e9e0b7ecdd4cefffaad70803 (context), eu-reach-regulation-1907-2006/p-c36ff17f3850c8b3ed873315 (cited), eu-reach-regulation-1907-2006/p-c7f2a5171df9677d542430ac (context), eu-reach-regulation-1907-2006/p-bbb0aeb818db9a9f4486cd7f (context), eu-reach-regulation-1907-2006/p-1f53a34bebd0cfca652bcf1d (cited), eu-reach-regulation-1907-2006/p-5c1bc423e37adaa2fec25507 (context), eu-reach-regulation-1907-2006/p-2399c27e59ca3d5809a82f23 (context), eu-reach-regulation-1907-2006/p-94ac4500d1d9125217be0072 (cited), eu-reach-regulation-1907-2006/p-f3207fa3663a32a40df6ee91 (context), eu-reach-regulation-1907-2006/p-463268aa669e6ac0c4e4a3e6 (context), eu-reach-regulation-1907-2006/p-53ce676ace6b1fe593d99ef8 (cited), eu-reach-regulation-1907-2006/p-eff26f1e0ea0afd5dffcceea (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bc51185e-f36e-4e79-845f-7704a932bf07","kind":"reference","title":"REACH Annex XVII, Appendix 5 (entry 30, substances toxic to reproduction, category 1A) lists lead chromate, CAS 7758-97-6","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-d154d42372d77ea2bf98e940","quote":"Loodchromaat"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-d154d42372d77ea2bf98e940","quote":"082-004-00-2"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-d154d42372d77ea2bf98e940","quote":"231-846-0"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-d154d42372d77ea2bf98e940","quote":"7758-97-6"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-d154d42372d77ea2bf98e940","quote":"Loodchromaat\n082-004-00-2\n231-846-0\n7758-97-6"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-d6e55acfb667698748a6dd6e","quote":"Aanhangsel 5\n▼M61\nVermelding 30 — Voor de voortplanting giftige stoffen: categorie 1A"},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2f0deba64ba7d009ad29073c","quote":"30. Stoffen die in bijlage VI, deel 3, van Verordening (EG) nr. 1272/2008 als voor de voortplanting giftige stof van categorie 1A of 1B zijn ingedeeld en in respectievelijk aanhangsel 5 of 6 zijn opgenomen."},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2f0deba64ba7d009ad29073c","quote":"1. Mogen niet in de handel worden gebracht of worden gebruikt:\n— als stof,\n— als bestanddeel van andere stoffen, of\n— in mengsels,\nvoor levering aan het grote publiek, in afzonderlijke concentraties gelijk aan of groter dan:\n— hetzij de in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 vastgestelde desbetreffende specifieke concentratiegrens,\n►M3\n— hetzij de in deel 3 van bijlage I bij Verordening (EG) nr. 1272/2008 vastgestelde desbetreffende algemene concentratiegrens."},{"id":"e9","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2f0deba64ba7d009ad29073c","quote":"Onverminderd de toepassing van andere communautaire bepalingen inzake de indeling, verpakking en etikettering van stoffen en mengsels zorgen de leveranciers er vóór het in de handel brengen voor dat op de verpakking van dergelijke stoffen en mengsels zichtbaar, leesbaar en onuitwisbaar het volgende wordt vermeld:"},{"id":"e10","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-fcb72f4013916f2e350f5bdb","quote":"„Uitsluitend voor gebruik door professionele gebruiker”."},{"id":"e11","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-fcb72f4013916f2e350f5bdb","quote":"2. Punt 1 is echter niet van toepassing op:\na) geneesmiddelen voor menselijk of diergeneeskundig gebruik in de zin van Richtlijn 2001/82/EG en Richtlijn 2001/83/EG;\nb) cosmetische producten in de zin van Richtlijn 76/768/EEG;\nc) de volgende brandstoffen en olieproducten:\n— brandstoffen als bedoeld in Richtlijn 98/70/EG,\n— derivaten van minerale oliën, bestemd voor gebruik als brandstof in mobiele of vaste verbrandingsinstallaties,\n— brandstoffen die in een gesloten systeem worden verkocht (bijvoorbeeld flessen vloeibaar gas);\n►M3\nd) kunstschilderverven die onder Verordening (EG) nr. 1272/2008 vallen; ◄ ►M14\ne) de in aanhangsel 11, kolom 1, vermelde stoffen voor de in kolom 2 van dat aanhangsel vermelde toepassingen. Indien in kolom 2 van aanhangsel 11 een datum wordt vermeld, geldt de afwijking tot en met die datum; ◄ ►M61\nf) hulpmiddelen die onder Verordening (EU) 2017/745 vallen."},{"id":"e12","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c36ff17f3850c8b3ed873315","quote":"Aanhangsel 2\n▼M61\nVermelding 28 — Kankerverwekkende stoffen: categorie 1B"},{"id":"e13","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-1f53a34bebd0cfca652bcf1d","quote":"Loodchromaat\n082-004-00-2\n231-846-0\n7758-97-6"},{"id":"e14","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-94ac4500d1d9125217be0072","quote":"BIJLAGE XIV\nLIJST VAN AUTORISATIEPLICHTIGE STOFFEN"},{"id":"e15","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-53ce676ace6b1fe593d99ef8","quote":"10.\nLoodchromaat\nEC-nr.: 231-846-0\nCAS-nr.: 7758-97-6\nKankerverwekkend\n(categorie 1B)\nGiftig voor de voortplanting\n(categorie 1A)"}],"actor":{"text":"Anyone checking whether a substance is listed. The entry 30 restriction itself addresses those who place the substance on the market or use it for supply to the general public, and its labelling duty addresses suppliers.","evidenceIds":["e5","e8","e9"]},"action":{"text":"The table of Appendix 5 lists this substance under index 082-004-00-2, EC 231-846-0 and CAS 7758-97-6. Appendix 5 belongs to entry 30: substances toxic to reproduction, category 1A. Separately, Appendix 2 (entry 28, carcinogenic substances, category 1B) also lists it. Separately, Annex XIV (substances subject to authorisation) lists it as entry 10 (carcinogenic category 1B and toxic to reproduction category 1A).","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e12","e13","e14","e15"]},"conditions":[{"text":"The listing has effect through entry 30 point 1: the substance may not be placed on the market or used, as a substance, as a constituent of other substances or in mixtures, for supply to the general public in an individual concentration at or above the relevant specific or general concentration limit of Regulation (EC) No 1272/2008.","evidenceIds":["e7","e8"]},{"text":"Suppliers must ensure before placing on the market that the packaging of such substances and mixtures is visibly, legibly and indelibly marked \"Uitsluitend voor gebruik door professionele gebruiker\" (for professional users only).","evidenceIds":["e9","e10"]}],"exceptions":[{"text":"Entry 30 point 1 does not apply to: medicinal products for human or veterinary use; cosmetic products; motor fuels under Directive 98/70/EC, mineral oil products intended as fuel in mobile or fixed combustion plants, and fuels sold in closed systems; artists' paints covered by Regulation (EC) No 1272/2008; substances for the uses listed in Appendix 11, until the date given there; and devices covered by Regulation (EU) 2017/745.","evidenceIds":["e11"]}],"limitations":["Identity evidence only. A match does not establish that a specific product contains the substance, or its concentration. Entry 30 point 1 is limited to supply to the general public: it is not a universal ban, not a restriction on articles and not a permission for professional use. The applicable concentration limit, classification and safety data sheet must be checked for the actual product.","The Appendix 5 listing concerns toxicity to reproduction and must not be merged with the Appendix 2 listing for carcinogenicity. The Annex XIV authorisation regime is separate from the entry 30 restriction on supply to the general public. Its dates, exempted uses and granted authorisations were not examined here.","Archived Dutch consolidated wording only (REACH and CLP); verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-bc51185e-f36e-4e79-845f-7704a932bf08

- inputSha256: `26fd3095f2204e927ca53160e472b7148b2c5e17b4bef1aa8fea5c7a71c87fd7`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-04009c1cf4ef0871aeee10e5 (context), eu-reach-regulation-1907-2006/p-0ffb5298da54bd2ad2f49d13 (cited), eu-reach-regulation-1907-2006/p-296f6f612b022b1d466e9773 (context), eu-reach-regulation-1907-2006/p-68851c6f5f02179dab635c7f (context), eu-reach-regulation-1907-2006/p-0e7d14da5fac066a01f9ffd8 (cited), eu-reach-regulation-1907-2006/p-317afd154fc75f242123dada (context), eu-reach-regulation-1907-2006/p-bed4ea6bff2eabf9d0d47c4e (context), eu-reach-regulation-1907-2006/p-2f0deba64ba7d009ad29073c (cited), eu-reach-regulation-1907-2006/p-fcb72f4013916f2e350f5bdb (cited), eu-reach-regulation-1907-2006/p-106710999fcf41d45aa88ed5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bc51185e-f36e-4e79-845f-7704a932bf08","kind":"reference","title":"REACH Annex XVII, Appendix 6 (entry 30, substances toxic to reproduction, category 1B) lists dibutyltin dichloride (DBTC), CAS 683-18-1","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0ffb5298da54bd2ad2f49d13","quote":"Dibutyltindichloride;"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0ffb5298da54bd2ad2f49d13","quote":"050-022-00-X"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0ffb5298da54bd2ad2f49d13","quote":"211-670-0"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0ffb5298da54bd2ad2f49d13","quote":"683-18-1"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0ffb5298da54bd2ad2f49d13","quote":"Dibutyltindichloride;\n(DBTC)\n050-022-00-X\n211-670-0\n683-18-1"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0e7d14da5fac066a01f9ffd8","quote":"Aanhangsel 6\n▼M61\nVermelding 30 — Voor de voortplanting giftige stoffen: categorie 1B"},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2f0deba64ba7d009ad29073c","quote":"30. Stoffen die in bijlage VI, deel 3, van Verordening (EG) nr. 1272/2008 als voor de voortplanting giftige stof van categorie 1A of 1B zijn ingedeeld en in respectievelijk aanhangsel 5 of 6 zijn opgenomen."},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2f0deba64ba7d009ad29073c","quote":"1. Mogen niet in de handel worden gebracht of worden gebruikt:\n— als stof,\n— als bestanddeel van andere stoffen, of\n— in mengsels,\nvoor levering aan het grote publiek, in afzonderlijke concentraties gelijk aan of groter dan:\n— hetzij de in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 vastgestelde desbetreffende specifieke concentratiegrens,\n►M3\n— hetzij de in deel 3 van bijlage I bij Verordening (EG) nr. 1272/2008 vastgestelde desbetreffende algemene concentratiegrens."},{"id":"e9","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2f0deba64ba7d009ad29073c","quote":"Onverminderd de toepassing van andere communautaire bepalingen inzake de indeling, verpakking en etikettering van stoffen en mengsels zorgen de leveranciers er vóór het in de handel brengen voor dat op de verpakking van dergelijke stoffen en mengsels zichtbaar, leesbaar en onuitwisbaar het volgende wordt vermeld:"},{"id":"e10","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-fcb72f4013916f2e350f5bdb","quote":"„Uitsluitend voor gebruik door professionele gebruiker”."},{"id":"e11","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-fcb72f4013916f2e350f5bdb","quote":"2. Punt 1 is echter niet van toepassing op:\na) geneesmiddelen voor menselijk of diergeneeskundig gebruik in de zin van Richtlijn 2001/82/EG en Richtlijn 2001/83/EG;\nb) cosmetische producten in de zin van Richtlijn 76/768/EEG;\nc) de volgende brandstoffen en olieproducten:\n— brandstoffen als bedoeld in Richtlijn 98/70/EG,\n— derivaten van minerale oliën, bestemd voor gebruik als brandstof in mobiele of vaste verbrandingsinstallaties,\n— brandstoffen die in een gesloten systeem worden verkocht (bijvoorbeeld flessen vloeibaar gas);\n►M3\nd) kunstschilderverven die onder Verordening (EG) nr. 1272/2008 vallen; ◄ ►M14\ne) de in aanhangsel 11, kolom 1, vermelde stoffen voor de in kolom 2 van dat aanhangsel vermelde toepassingen. Indien in kolom 2 van aanhangsel 11 een datum wordt vermeld, geldt de afwijking tot en met die datum; ◄ ►M61\nf) hulpmiddelen die onder Verordening (EU) 2017/745 vallen."}],"actor":{"text":"Anyone checking whether a substance is listed. The entry 30 restriction itself addresses those who place the substance on the market or use it for supply to the general public, and its labelling duty addresses suppliers.","evidenceIds":["e5","e8","e9"]},"action":{"text":"The table of Appendix 6 lists this substance under index 050-022-00-X, EC 211-670-0 and CAS 683-18-1. Appendix 6 belongs to entry 30: substances toxic to reproduction, category 1B.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"The listing has effect through entry 30 point 1: the substance may not be placed on the market or used, as a substance, as a constituent of other substances or in mixtures, for supply to the general public in an individual concentration at or above the relevant specific or general concentration limit of Regulation (EC) No 1272/2008.","evidenceIds":["e7","e8"]},{"text":"Suppliers must ensure before placing on the market that the packaging of such substances and mixtures is visibly, legibly and indelibly marked \"Uitsluitend voor gebruik door professionele gebruiker\" (for professional users only).","evidenceIds":["e9","e10"]}],"exceptions":[{"text":"Entry 30 point 1 does not apply to: medicinal products for human or veterinary use; cosmetic products; motor fuels under Directive 98/70/EC, mineral oil products intended as fuel in mobile or fixed combustion plants, and fuels sold in closed systems; artists' paints covered by Regulation (EC) No 1272/2008; substances for the uses listed in Appendix 11, until the date given there; and devices covered by Regulation (EU) 2017/745.","evidenceIds":["e11"]}],"limitations":["Identity evidence only. A match does not establish that a specific product contains the substance, or its concentration. Entry 30 point 1 is limited to supply to the general public: it is not a universal ban, not a restriction on articles and not a permission for professional use. The applicable concentration limit, classification and safety data sheet must be checked for the actual product.","Entry 20 point 5 of Annex XVII (passage p-62c9fc3cd4f824bc6a22ad43) is a separate restriction on dibutyltin compounds in mixtures and articles for the general public, with its own limit of the equivalent of 0.1% by weight of tin and its own derogations. It is not covered by this record and must not be merged with entry 30.","Archived Dutch consolidated wording only (REACH and CLP); verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-bc51185e-f36e-4e79-845f-7704a932bf09

- inputSha256: `b04320d1a45cb4ab93aa889493ba3797969a36d3a4e7af0ca60abc331c278b5e`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-f69ac8f52005ad40a4cff74b (context), eu-reach-regulation-1907-2006/p-3b193644abcf0ae1281f4f67 (cited), eu-reach-regulation-1907-2006/p-d6c39727bde430f1a69fc6c6 (context), eu-reach-regulation-1907-2006/p-68851c6f5f02179dab635c7f (context), eu-reach-regulation-1907-2006/p-0e7d14da5fac066a01f9ffd8 (cited), eu-reach-regulation-1907-2006/p-317afd154fc75f242123dada (context), eu-reach-regulation-1907-2006/p-bed4ea6bff2eabf9d0d47c4e (context), eu-reach-regulation-1907-2006/p-2f0deba64ba7d009ad29073c (cited), eu-reach-regulation-1907-2006/p-fcb72f4013916f2e350f5bdb (cited), eu-reach-regulation-1907-2006/p-106710999fcf41d45aa88ed5 (context), eu-reach-regulation-1907-2006/p-2399c27e59ca3d5809a82f23 (context), eu-reach-regulation-1907-2006/p-94ac4500d1d9125217be0072 (cited), eu-reach-regulation-1907-2006/p-f3207fa3663a32a40df6ee91 (context), eu-reach-regulation-1907-2006/p-1eb473c750f066cd81c0381a (context), eu-reach-regulation-1907-2006/p-fada2ab2d2ffa6ff4dfe9464 (cited), eu-reach-regulation-1907-2006/p-dedbea4136cf8ffc573ddd36 (context), eu-reach-regulation-1907-2006/p-d71e9d9c83ce5d61dc3c413d (context), eu-reach-regulation-1907-2006/p-06c92744c0f87913aca1e54a (cited), eu-reach-regulation-1907-2006/p-3428d27d31383d3aec51d3bd (context), eu-reach-regulation-1907-2006/p-1ba855cf14571c9387e12bf4 (context), eu-reach-regulation-1907-2006/p-3595f3af248d9f1a3d473032 (cited), eu-reach-regulation-1907-2006/p-2850dfdffa6af7a326a1b263 (context), eu-reach-regulation-1907-2006/p-b4224420f6ce9f66bd090de3 (context), eu-reach-regulation-1907-2006/p-e8f7c5027fe3de318d2941c2 (cited), eu-reach-regulation-1907-2006/p-ca5978705e2a22911784e130 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bc51185e-f36e-4e79-845f-7704a932bf09","kind":"reference","title":"REACH Annex XVII, Appendix 6 (entry 30, substances toxic to reproduction, category 1B) lists bis(2-methoxyethyl) phthalate, CAS 117-82-8","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3b193644abcf0ae1281f4f67","quote":"Bis(2-methoxyethyl)ftalaat"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3b193644abcf0ae1281f4f67","quote":"607-228-00-5"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3b193644abcf0ae1281f4f67","quote":"204-212-6"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3b193644abcf0ae1281f4f67","quote":"117-82-8"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3b193644abcf0ae1281f4f67","quote":"Bis(2-methoxyethyl)ftalaat\n607-228-00-5\n204-212-6\n117-82-8"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0e7d14da5fac066a01f9ffd8","quote":"Aanhangsel 6\n▼M61\nVermelding 30 — Voor de voortplanting giftige stoffen: categorie 1B"},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2f0deba64ba7d009ad29073c","quote":"30. Stoffen die in bijlage VI, deel 3, van Verordening (EG) nr. 1272/2008 als voor de voortplanting giftige stof van categorie 1A of 1B zijn ingedeeld en in respectievelijk aanhangsel 5 of 6 zijn opgenomen."},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2f0deba64ba7d009ad29073c","quote":"1. Mogen niet in de handel worden gebracht of worden gebruikt:\n— als stof,\n— als bestanddeel van andere stoffen, of\n— in mengsels,\nvoor levering aan het grote publiek, in afzonderlijke concentraties gelijk aan of groter dan:\n— hetzij de in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 vastgestelde desbetreffende specifieke concentratiegrens,\n►M3\n— hetzij de in deel 3 van bijlage I bij Verordening (EG) nr. 1272/2008 vastgestelde desbetreffende algemene concentratiegrens."},{"id":"e9","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2f0deba64ba7d009ad29073c","quote":"Onverminderd de toepassing van andere communautaire bepalingen inzake de indeling, verpakking en etikettering van stoffen en mengsels zorgen de leveranciers er vóór het in de handel brengen voor dat op de verpakking van dergelijke stoffen en mengsels zichtbaar, leesbaar en onuitwisbaar het volgende wordt vermeld:"},{"id":"e10","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-fcb72f4013916f2e350f5bdb","quote":"„Uitsluitend voor gebruik door professionele gebruiker”."},{"id":"e11","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-fcb72f4013916f2e350f5bdb","quote":"2. Punt 1 is echter niet van toepassing op:\na) geneesmiddelen voor menselijk of diergeneeskundig gebruik in de zin van Richtlijn 2001/82/EG en Richtlijn 2001/83/EG;\nb) cosmetische producten in de zin van Richtlijn 76/768/EEG;\nc) de volgende brandstoffen en olieproducten:\n— brandstoffen als bedoeld in Richtlijn 98/70/EG,\n— derivaten van minerale oliën, bestemd voor gebruik als brandstof in mobiele of vaste verbrandingsinstallaties,\n— brandstoffen die in een gesloten systeem worden verkocht (bijvoorbeeld flessen vloeibaar gas);\n►M3\nd) kunstschilderverven die onder Verordening (EG) nr. 1272/2008 vallen; ◄ ►M14\ne) de in aanhangsel 11, kolom 1, vermelde stoffen voor de in kolom 2 van dat aanhangsel vermelde toepassingen. Indien in kolom 2 van aanhangsel 11 een datum wordt vermeld, geldt de afwijking tot en met die datum; ◄ ►M61\nf) hulpmiddelen die onder Verordening (EU) 2017/745 vallen."},{"id":"e12","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-94ac4500d1d9125217be0072","quote":"BIJLAGE XIV\nLIJST VAN AUTORISATIEPLICHTIGE STOFFEN"},{"id":"e13","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-fada2ab2d2ffa6ff4dfe9464","quote":"37.\nBis(2-methoxyethyl)ftalaat\nEG-nr: 204-212-6\nCAS-nr: 117-82-8\nGiftig voor de voortplanting\n(categorie 1B)"},{"id":"e14","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-06c92744c0f87913aca1e54a","quote":"Aanhangsel 12\nVermelding 72 — stoffen waarvoor beperkingen gelden en maximale concentratiegrenswaarden per gewicht in homogene materialen:"},{"id":"e15","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3595f3af248d9f1a3d473032","quote":"Bis(2-methoxyethyl)ftalaat\n607-228-00-5\n117-82-8\n204-212-6"},{"id":"e16","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e8f7c5027fe3de318d2941c2","quote":"72. De in kolom 1 van de tabel in aanhangsel 12 vermelde stoffen:\n1. Mogen na 1 november 2020 niet in de handel worden gebracht in:\na) kledingstukken of -accessoires;\nb) andere textielwaren dan kledingstukken, die onder normale of redelijkerwijs te verwachten gebruiksomstandigheden in vergelijkbare mate als kledingstukken in aanraking komen met de menselijke huid, en\nc) schoeisel;"}],"actor":{"text":"Anyone checking whether a substance is listed. The entry 30 restriction itself addresses those who place the substance on the market or use it for supply to the general public, and its labelling duty addresses suppliers.","evidenceIds":["e5","e8","e9"]},"action":{"text":"The table of Appendix 6 lists this substance under index 607-228-00-5, EC 204-212-6 and CAS 117-82-8. Appendix 6 belongs to entry 30: substances toxic to reproduction, category 1B. Separately, Annex XIV (substances subject to authorisation) lists it as entry 37 (toxic to reproduction category 1B). Appendix 12, which belongs to the entry 72 restriction on clothing, other textiles and footwear, lists it too.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e12","e13","e14","e15","e16"]},"conditions":[{"text":"The listing has effect through entry 30 point 1: the substance may not be placed on the market or used, as a substance, as a constituent of other substances or in mixtures, for supply to the general public in an individual concentration at or above the relevant specific or general concentration limit of Regulation (EC) No 1272/2008.","evidenceIds":["e7","e8"]},{"text":"Suppliers must ensure before placing on the market that the packaging of such substances and mixtures is visibly, legibly and indelibly marked \"Uitsluitend voor gebruik door professionele gebruiker\" (for professional users only).","evidenceIds":["e9","e10"]}],"exceptions":[{"text":"Entry 30 point 1 does not apply to: medicinal products for human or veterinary use; cosmetic products; motor fuels under Directive 98/70/EC, mineral oil products intended as fuel in mobile or fixed combustion plants, and fuels sold in closed systems; artists' paints covered by Regulation (EC) No 1272/2008; substances for the uses listed in Appendix 11, until the date given there; and devices covered by Regulation (EU) 2017/745.","evidenceIds":["e11"]}],"limitations":["Identity evidence only. A match does not establish that a specific product contains the substance, or its concentration. Entry 30 point 1 is limited to supply to the general public: it is not a universal ban, not a restriction on articles and not a permission for professional use. The applicable concentration limit, classification and safety data sheet must be checked for the actual product.","The entry 72 textile restriction has its own scope, limit and exceptions and is not covered here; no general prohibition in construction follows from it. The Annex XIV authorisation regime is separate from the entry 30 restriction on supply to the general public. Its dates, exempted uses and granted authorisations were not examined here.","Archived Dutch consolidated wording only (REACH and CLP); verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-f52c9128-6e8d-4c45-8847-1da915c0bb04

- inputSha256: `a4f5f626218f323565295bcac08aa8339d3ea50d2e57bbf948ae445c0e08be20`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-f32a53269678cecaf5c0ecb8 (context), eu-reach-regulation-1907-2006/p-caa92ddd72c29d14b84a7047 (cited), eu-reach-regulation-1907-2006/p-55a02e2e1febcf39b65a3824 (context), eu-reach-regulation-1907-2006/p-68ce7d4b9541d89bf537a728 (context), eu-reach-regulation-1907-2006/p-8cca7611dc25f0337878d39b (cited), eu-reach-regulation-1907-2006/p-060a4a4a72f8f00eeb732569 (context), eu-reach-regulation-1907-2006/p-bed4ea6bff2eabf9d0d47c4e (context), eu-reach-regulation-1907-2006/p-2f0deba64ba7d009ad29073c (cited), eu-reach-regulation-1907-2006/p-fcb72f4013916f2e350f5bdb (cited), eu-reach-regulation-1907-2006/p-106710999fcf41d45aa88ed5 (context), eu-reach-regulation-1907-2006/p-2399c27e59ca3d5809a82f23 (context), eu-reach-regulation-1907-2006/p-94ac4500d1d9125217be0072 (cited), eu-reach-regulation-1907-2006/p-f3207fa3663a32a40df6ee91 (context), eu-reach-regulation-1907-2006/p-1d69d2e9076448b9fdbbce4a (context), eu-reach-regulation-1907-2006/p-463268aa669e6ac0c4e4a3e6 (cited), eu-reach-regulation-1907-2006/p-53ce676ace6b1fe593d99ef8 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f52c9128-6e8d-4c45-8847-1da915c0bb04","kind":"reference","title":"REACH Annex XVII, Appendix 1 (entry 28, carcinogenic substances, category 1A) lists arsenic trioxide, CAS 1327-53-3","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-caa92ddd72c29d14b84a7047","quote":"Diarseentrioxide; arseentrioxide"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-caa92ddd72c29d14b84a7047","quote":"033-003-00-0"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-caa92ddd72c29d14b84a7047","quote":"215-481-4"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-caa92ddd72c29d14b84a7047","quote":"1327-53-3"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-caa92ddd72c29d14b84a7047","quote":"Diarseentrioxide; arseentrioxide\n033-003-00-0\n215-481-4\n1327-53-3"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-8cca7611dc25f0337878d39b","quote":"Aanhangsel 1\n▼M61\nVermelding 28 — Kankerverwekkende stoffen: categorie 1A"},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2f0deba64ba7d009ad29073c","quote":"28. Stoffen die in bijlage VI, deel 3, van Verordening (EG) nr. 1272/2008 als kankerverwekkende stof van categorie 1A of 1B zijn ingedeeld en in respectievelijk aanhangsel 1 of 2 zijn opgenomen."},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2f0deba64ba7d009ad29073c","quote":"1. Mogen niet in de handel worden gebracht of worden gebruikt:\n— als stof,\n— als bestanddeel van andere stoffen, of\n— in mengsels,\nvoor levering aan het grote publiek, in afzonderlijke concentraties gelijk aan of groter dan:\n— hetzij de in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 vastgestelde desbetreffende specifieke concentratiegrens,\n►M3\n— hetzij de in deel 3 van bijlage I bij Verordening (EG) nr. 1272/2008 vastgestelde desbetreffende algemene concentratiegrens."},{"id":"e9","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2f0deba64ba7d009ad29073c","quote":"Onverminderd de toepassing van andere communautaire bepalingen inzake de indeling, verpakking en etikettering van stoffen en mengsels zorgen de leveranciers er vóór het in de handel brengen voor dat op de verpakking van dergelijke stoffen en mengsels zichtbaar, leesbaar en onuitwisbaar het volgende wordt vermeld:"},{"id":"e10","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-fcb72f4013916f2e350f5bdb","quote":"„Uitsluitend voor gebruik door professionele gebruiker”."},{"id":"e11","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-fcb72f4013916f2e350f5bdb","quote":"2. Punt 1 is echter niet van toepassing op:\na) geneesmiddelen voor menselijk of diergeneeskundig gebruik in de zin van Richtlijn 2001/82/EG en Richtlijn 2001/83/EG;\nb) cosmetische producten in de zin van Richtlijn 76/768/EEG;\nc) de volgende brandstoffen en olieproducten:\n— brandstoffen als bedoeld in Richtlijn 98/70/EG,\n— derivaten van minerale oliën, bestemd voor gebruik als brandstof in mobiele of vaste verbrandingsinstallaties,\n— brandstoffen die in een gesloten systeem worden verkocht (bijvoorbeeld flessen vloeibaar gas);\n►M3\nd) kunstschilderverven die onder Verordening (EG) nr. 1272/2008 vallen; ◄ ►M14\ne) de in aanhangsel 11, kolom 1, vermelde stoffen voor de in kolom 2 van dat aanhangsel vermelde toepassingen. Indien in kolom 2 van aanhangsel 11 een datum wordt vermeld, geldt de afwijking tot en met die datum; ◄ ►M61\nf) hulpmiddelen die onder Verordening (EU) 2017/745 vallen."},{"id":"e12","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-94ac4500d1d9125217be0072","quote":"BIJLAGE XIV\nLIJST VAN AUTORISATIEPLICHTIGE STOFFEN"},{"id":"e13","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-463268aa669e6ac0c4e4a3e6","quote":"8.\nDiarseentrioxide\nEC-nr.: 215-481-4\nCAS-nr.: 1327-53-3\nKankerverwekkend\n(categorie 1A)"}],"actor":{"text":"Anyone checking whether a substance is listed. The entry 28 restriction itself addresses those who place the substance on the market or use it for supply to the general public, and its labelling duty addresses suppliers.","evidenceIds":["e5","e8","e9"]},"action":{"text":"The table of Appendix 1 lists this substance under index 033-003-00-0, EC 215-481-4 and CAS 1327-53-3. Appendix 1 belongs to entry 28: carcinogenic substances, category 1A. Separately, Annex XIV (substances subject to authorisation) lists it as entry 8 (carcinogenic category 1A).","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e12","e13"]},"conditions":[{"text":"The listing has effect through entry 28 point 1: the substance may not be placed on the market or used, as a substance, as a constituent of other substances or in mixtures, for supply to the general public in an individual concentration at or above the relevant specific or general concentration limit of Regulation (EC) No 1272/2008.","evidenceIds":["e7","e8"]},{"text":"Suppliers must ensure before placing on the market that the packaging of such substances and mixtures is visibly, legibly and indelibly marked \"Uitsluitend voor gebruik door professionele gebruiker\" (for professional users only).","evidenceIds":["e9","e10"]}],"exceptions":[{"text":"Entry 28 point 1 does not apply to: medicinal products for human or veterinary use; cosmetic products; motor fuels under Directive 98/70/EC, mineral oil products intended as fuel in mobile or fixed combustion plants, and fuels sold in closed systems; artists' paints covered by Regulation (EC) No 1272/2008; substances for the uses listed in Appendix 11, until the date given there; and devices covered by Regulation (EU) 2017/745.","evidenceIds":["e11"]}],"limitations":["Identity evidence only. A match does not establish that a specific product contains the substance, or its concentration. Entry 28 point 1 is limited to supply to the general public: it is not a universal ban, not a restriction on articles and not a permission for professional use. The applicable concentration limit, classification and safety data sheet must be checked for the actual product.","The Annex XIV authorisation regime is separate from the entry 28 restriction on supply to the general public. Its dates, exempted uses and granted authorisations were not examined here.","Archived Dutch consolidated wording only (REACH and CLP); verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-f52c9128-6e8d-4c45-8847-1da915c0bb07

- inputSha256: `31320fe422349d2302298d2c082e2b7136f4f2ed4660941e6dedaf23339d9cac`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-f1967d9ff5385049f5cbd53a (context), eu-reach-regulation-1907-2006/p-32d749ff62005a73ad427020 (cited), eu-reach-regulation-1907-2006/p-f29fffdd246ff3ce5bafc743 (context), eu-reach-regulation-1907-2006/p-68ce7d4b9541d89bf537a728 (context), eu-reach-regulation-1907-2006/p-8cca7611dc25f0337878d39b (cited), eu-reach-regulation-1907-2006/p-060a4a4a72f8f00eeb732569 (context), eu-reach-regulation-1907-2006/p-bed4ea6bff2eabf9d0d47c4e (context), eu-reach-regulation-1907-2006/p-2f0deba64ba7d009ad29073c (cited), eu-reach-regulation-1907-2006/p-fcb72f4013916f2e350f5bdb (cited), eu-reach-regulation-1907-2006/p-106710999fcf41d45aa88ed5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f52c9128-6e8d-4c45-8847-1da915c0bb07","kind":"reference","title":"REACH Annex XVII, Appendix 1 (entry 28, carcinogenic substances, category 1A) lists acid-treated heavy paraffinic petroleum base oil, CAS 64742-20-7","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-32d749ff62005a73ad427020","quote":"Destillaten (aardolie), zuurbehandelde zware paraffinehoudende; niet of licht geraffineerde basisolie"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-32d749ff62005a73ad427020","quote":"649-056-00-3"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-32d749ff62005a73ad427020","quote":"265-119-4"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-32d749ff62005a73ad427020","quote":"64742-20-7"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-32d749ff62005a73ad427020","quote":"Destillaten (aardolie), zuurbehandelde zware paraffinehoudende; niet of licht geraffineerde basisolie\n(Een complexe verzameling koolwaterstoffen die wordt verkregen als het raffinaat uit een zwavelzuurbehandelingsproces. Bestaat voornamelijk uit verzadigde koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit die minstens 19 10-6 m2.s-1 is bij 40 °C.)\n649-056-00-3\n265-119-4\n64742-20-7"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-8cca7611dc25f0337878d39b","quote":"Aanhangsel 1\n▼M61\nVermelding 28 — Kankerverwekkende stoffen: categorie 1A"},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2f0deba64ba7d009ad29073c","quote":"28. Stoffen die in bijlage VI, deel 3, van Verordening (EG) nr. 1272/2008 als kankerverwekkende stof van categorie 1A of 1B zijn ingedeeld en in respectievelijk aanhangsel 1 of 2 zijn opgenomen."},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2f0deba64ba7d009ad29073c","quote":"1. Mogen niet in de handel worden gebracht of worden gebruikt:\n— als stof,\n— als bestanddeel van andere stoffen, of\n— in mengsels,\nvoor levering aan het grote publiek, in afzonderlijke concentraties gelijk aan of groter dan:\n— hetzij de in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 vastgestelde desbetreffende specifieke concentratiegrens,\n►M3\n— hetzij de in deel 3 van bijlage I bij Verordening (EG) nr. 1272/2008 vastgestelde desbetreffende algemene concentratiegrens."},{"id":"e9","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2f0deba64ba7d009ad29073c","quote":"Onverminderd de toepassing van andere communautaire bepalingen inzake de indeling, verpakking en etikettering van stoffen en mengsels zorgen de leveranciers er vóór het in de handel brengen voor dat op de verpakking van dergelijke stoffen en mengsels zichtbaar, leesbaar en onuitwisbaar het volgende wordt vermeld:"},{"id":"e10","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-fcb72f4013916f2e350f5bdb","quote":"„Uitsluitend voor gebruik door professionele gebruiker”."},{"id":"e11","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-fcb72f4013916f2e350f5bdb","quote":"2. Punt 1 is echter niet van toepassing op:\na) geneesmiddelen voor menselijk of diergeneeskundig gebruik in de zin van Richtlijn 2001/82/EG en Richtlijn 2001/83/EG;\nb) cosmetische producten in de zin van Richtlijn 76/768/EEG;\nc) de volgende brandstoffen en olieproducten:\n— brandstoffen als bedoeld in Richtlijn 98/70/EG,\n— derivaten van minerale oliën, bestemd voor gebruik als brandstof in mobiele of vaste verbrandingsinstallaties,\n— brandstoffen die in een gesloten systeem worden verkocht (bijvoorbeeld flessen vloeibaar gas);\n►M3\nd) kunstschilderverven die onder Verordening (EG) nr. 1272/2008 vallen; ◄ ►M14\ne) de in aanhangsel 11, kolom 1, vermelde stoffen voor de in kolom 2 van dat aanhangsel vermelde toepassingen. Indien in kolom 2 van aanhangsel 11 een datum wordt vermeld, geldt de afwijking tot en met die datum; ◄ ►M61\nf) hulpmiddelen die onder Verordening (EU) 2017/745 vallen."}],"actor":{"text":"Anyone checking whether a substance is listed. The entry 28 restriction itself addresses those who place the substance on the market or use it for supply to the general public, and its labelling duty addresses suppliers.","evidenceIds":["e5","e8","e9"]},"action":{"text":"The table of Appendix 1 lists this substance under index 649-056-00-3, EC 265-119-4 and CAS 64742-20-7. Appendix 1 belongs to entry 28: carcinogenic substances, category 1A.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"The listing has effect through entry 28 point 1: the substance may not be placed on the market or used, as a substance, as a constituent of other substances or in mixtures, for supply to the general public in an individual concentration at or above the relevant specific or general concentration limit of Regulation (EC) No 1272/2008.","evidenceIds":["e7","e8"]},{"text":"Suppliers must ensure before placing on the market that the packaging of such substances and mixtures is visibly, legibly and indelibly marked \"Uitsluitend voor gebruik door professionele gebruiker\" (for professional users only).","evidenceIds":["e9","e10"]}],"exceptions":[{"text":"Entry 28 point 1 does not apply to: medicinal products for human or veterinary use; cosmetic products; motor fuels under Directive 98/70/EC, mineral oil products intended as fuel in mobile or fixed combustion plants, and fuels sold in closed systems; artists' paints covered by Regulation (EC) No 1272/2008; substances for the uses listed in Appendix 11, until the date given there; and devices covered by Regulation (EU) 2017/745.","evidenceIds":["e11"]}],"limitations":["Identity evidence only. A match does not establish that a specific product contains the substance, or its concentration. Entry 28 point 1 is limited to supply to the general public: it is not a universal ban, not a restriction on articles and not a permission for professional use. The applicable concentration limit, classification and safety data sheet must be checked for the actual product.","The archived row shows no note. The note L qualification that applies to other petroleum entries must not be applied to this one.","Archived Dutch consolidated wording only (REACH and CLP); verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-f52c9128-6e8d-4c45-8847-1da915c0bb09

- inputSha256: `457f7da1a33a657b04bd39f23249134934571f6def054f8858218a2d2b6e8d93`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-c36ff17f3850c8b3ed873315 (cited), eu-reach-regulation-1907-2006/p-c7f2a5171df9677d542430ac (cited), eu-reach-regulation-1907-2006/p-259d41c2948c8db7450f4aa7 (context), eu-reach-regulation-1907-2006/p-e9e0b7ecdd4cefffaad70803 (context), eu-reach-regulation-1907-2006/p-bed4ea6bff2eabf9d0d47c4e (context), eu-reach-regulation-1907-2006/p-2f0deba64ba7d009ad29073c (cited), eu-reach-regulation-1907-2006/p-fcb72f4013916f2e350f5bdb (cited), eu-reach-regulation-1907-2006/p-106710999fcf41d45aa88ed5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f52c9128-6e8d-4c45-8847-1da915c0bb09","kind":"reference","title":"REACH Annex XVII, Appendix 2 (entry 28, carcinogenic substances, category 1B) lists beryllium oxide, CAS 1304-56-9","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c7f2a5171df9677d542430ac","quote":"Berylliumoxide"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c7f2a5171df9677d542430ac","quote":"004-003-00-8"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c7f2a5171df9677d542430ac","quote":"215-133-1"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c7f2a5171df9677d542430ac","quote":"1304-56-9"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c7f2a5171df9677d542430ac","quote":"Berylliumoxide\n004-003-00-8\n215-133-1\n1304-56-9"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c36ff17f3850c8b3ed873315","quote":"Aanhangsel 2\n▼M61\nVermelding 28 — Kankerverwekkende stoffen: categorie 1B"},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2f0deba64ba7d009ad29073c","quote":"28. Stoffen die in bijlage VI, deel 3, van Verordening (EG) nr. 1272/2008 als kankerverwekkende stof van categorie 1A of 1B zijn ingedeeld en in respectievelijk aanhangsel 1 of 2 zijn opgenomen."},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2f0deba64ba7d009ad29073c","quote":"1. Mogen niet in de handel worden gebracht of worden gebruikt:\n— als stof,\n— als bestanddeel van andere stoffen, of\n— in mengsels,\nvoor levering aan het grote publiek, in afzonderlijke concentraties gelijk aan of groter dan:\n— hetzij de in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 vastgestelde desbetreffende specifieke concentratiegrens,\n►M3\n— hetzij de in deel 3 van bijlage I bij Verordening (EG) nr. 1272/2008 vastgestelde desbetreffende algemene concentratiegrens."},{"id":"e9","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2f0deba64ba7d009ad29073c","quote":"Onverminderd de toepassing van andere communautaire bepalingen inzake de indeling, verpakking en etikettering van stoffen en mengsels zorgen de leveranciers er vóór het in de handel brengen voor dat op de verpakking van dergelijke stoffen en mengsels zichtbaar, leesbaar en onuitwisbaar het volgende wordt vermeld:"},{"id":"e10","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-fcb72f4013916f2e350f5bdb","quote":"„Uitsluitend voor gebruik door professionele gebruiker”."},{"id":"e11","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-fcb72f4013916f2e350f5bdb","quote":"2. Punt 1 is echter niet van toepassing op:\na) geneesmiddelen voor menselijk of diergeneeskundig gebruik in de zin van Richtlijn 2001/82/EG en Richtlijn 2001/83/EG;\nb) cosmetische producten in de zin van Richtlijn 76/768/EEG;\nc) de volgende brandstoffen en olieproducten:\n— brandstoffen als bedoeld in Richtlijn 98/70/EG,\n— derivaten van minerale oliën, bestemd voor gebruik als brandstof in mobiele of vaste verbrandingsinstallaties,\n— brandstoffen die in een gesloten systeem worden verkocht (bijvoorbeeld flessen vloeibaar gas);\n►M3\nd) kunstschilderverven die onder Verordening (EG) nr. 1272/2008 vallen; ◄ ►M14\ne) de in aanhangsel 11, kolom 1, vermelde stoffen voor de in kolom 2 van dat aanhangsel vermelde toepassingen. Indien in kolom 2 van aanhangsel 11 een datum wordt vermeld, geldt de afwijking tot en met die datum; ◄ ►M61\nf) hulpmiddelen die onder Verordening (EU) 2017/745 vallen."}],"actor":{"text":"Anyone checking whether a substance is listed. The entry 28 restriction itself addresses those who place the substance on the market or use it for supply to the general public, and its labelling duty addresses suppliers.","evidenceIds":["e5","e8","e9"]},"action":{"text":"The table of Appendix 2 lists this substance under index 004-003-00-8, EC 215-133-1 and CAS 1304-56-9. Appendix 2 belongs to entry 28: carcinogenic substances, category 1B.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"The listing has effect through entry 28 point 1: the substance may not be placed on the market or used, as a substance, as a constituent of other substances or in mixtures, for supply to the general public in an individual concentration at or above the relevant specific or general concentration limit of Regulation (EC) No 1272/2008.","evidenceIds":["e7","e8"]},{"text":"Suppliers must ensure before placing on the market that the packaging of such substances and mixtures is visibly, legibly and indelibly marked \"Uitsluitend voor gebruik door professionele gebruiker\" (for professional users only).","evidenceIds":["e9","e10"]}],"exceptions":[{"text":"Entry 28 point 1 does not apply to: medicinal products for human or veterinary use; cosmetic products; motor fuels under Directive 98/70/EC, mineral oil products intended as fuel in mobile or fixed combustion plants, and fuels sold in closed systems; artists' paints covered by Regulation (EC) No 1272/2008; substances for the uses listed in Appendix 11, until the date given there; and devices covered by Regulation (EU) 2017/745.","evidenceIds":["e11"]}],"limitations":["Identity evidence only. A match does not establish that a specific product contains the substance, or its concentration. Entry 28 point 1 is limited to supply to the general public: it is not a universal ban, not a restriction on articles and not a permission for professional use. The applicable concentration limit, classification and safety data sheet must be checked for the actual product.","Archived Dutch consolidated wording only (REACH and CLP); verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-f52c9128-6e8d-4c45-8847-1da915c0bb10

- inputSha256: `7b9c178ebda0b8d429e6e4740f2c0bd452b1ff3975b0815a1244a7bd55289d1e`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-630908fe656cfc28f83af993 (context), eu-reach-regulation-1907-2006/p-936677fa0105997b51203488 (cited), eu-reach-regulation-1907-2006/p-4a5d4412d336e7df78357fbe (context), eu-reach-regulation-1907-2006/p-e9e0b7ecdd4cefffaad70803 (context), eu-reach-regulation-1907-2006/p-c36ff17f3850c8b3ed873315 (cited), eu-reach-regulation-1907-2006/p-c7f2a5171df9677d542430ac (context), eu-reach-regulation-1907-2006/p-bed4ea6bff2eabf9d0d47c4e (context), eu-reach-regulation-1907-2006/p-2f0deba64ba7d009ad29073c (cited), eu-reach-regulation-1907-2006/p-fcb72f4013916f2e350f5bdb (cited), eu-reach-regulation-1907-2006/p-106710999fcf41d45aa88ed5 (context), eu-reach-regulation-1907-2006/p-2399c27e59ca3d5809a82f23 (context), eu-reach-regulation-1907-2006/p-94ac4500d1d9125217be0072 (cited), eu-reach-regulation-1907-2006/p-f3207fa3663a32a40df6ee91 (context), eu-reach-regulation-1907-2006/p-dab95ad580a7c6765e4b71fd (context), eu-reach-regulation-1907-2006/p-bf7f32856e988350df6d8149 (cited), eu-reach-regulation-1907-2006/p-c7992d1ccb61992838ce131f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f52c9128-6e8d-4c45-8847-1da915c0bb10","kind":"reference","title":"REACH Annex XVII, Appendix 2 (entry 28, carcinogenic substances, category 1B) lists strontium chromate, CAS 7789-06-2","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-936677fa0105997b51203488","quote":"Strontiumchromaat"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-936677fa0105997b51203488","quote":"024-009-00-4"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-936677fa0105997b51203488","quote":"232-142-6"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-936677fa0105997b51203488","quote":"7789-06-2"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-936677fa0105997b51203488","quote":"Strontiumchromaat\n024-009-00-4\n232-142-6\n7789-06-2"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c36ff17f3850c8b3ed873315","quote":"Aanhangsel 2\n▼M61\nVermelding 28 — Kankerverwekkende stoffen: categorie 1B"},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2f0deba64ba7d009ad29073c","quote":"28. Stoffen die in bijlage VI, deel 3, van Verordening (EG) nr. 1272/2008 als kankerverwekkende stof van categorie 1A of 1B zijn ingedeeld en in respectievelijk aanhangsel 1 of 2 zijn opgenomen."},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2f0deba64ba7d009ad29073c","quote":"1. Mogen niet in de handel worden gebracht of worden gebruikt:\n— als stof,\n— als bestanddeel van andere stoffen, of\n— in mengsels,\nvoor levering aan het grote publiek, in afzonderlijke concentraties gelijk aan of groter dan:\n— hetzij de in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 vastgestelde desbetreffende specifieke concentratiegrens,\n►M3\n— hetzij de in deel 3 van bijlage I bij Verordening (EG) nr. 1272/2008 vastgestelde desbetreffende algemene concentratiegrens."},{"id":"e9","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2f0deba64ba7d009ad29073c","quote":"Onverminderd de toepassing van andere communautaire bepalingen inzake de indeling, verpakking en etikettering van stoffen en mengsels zorgen de leveranciers er vóór het in de handel brengen voor dat op de verpakking van dergelijke stoffen en mengsels zichtbaar, leesbaar en onuitwisbaar het volgende wordt vermeld:"},{"id":"e10","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-fcb72f4013916f2e350f5bdb","quote":"„Uitsluitend voor gebruik door professionele gebruiker”."},{"id":"e11","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-fcb72f4013916f2e350f5bdb","quote":"2. Punt 1 is echter niet van toepassing op:\na) geneesmiddelen voor menselijk of diergeneeskundig gebruik in de zin van Richtlijn 2001/82/EG en Richtlijn 2001/83/EG;\nb) cosmetische producten in de zin van Richtlijn 76/768/EEG;\nc) de volgende brandstoffen en olieproducten:\n— brandstoffen als bedoeld in Richtlijn 98/70/EG,\n— derivaten van minerale oliën, bestemd voor gebruik als brandstof in mobiele of vaste verbrandingsinstallaties,\n— brandstoffen die in een gesloten systeem worden verkocht (bijvoorbeeld flessen vloeibaar gas);\n►M3\nd) kunstschilderverven die onder Verordening (EG) nr. 1272/2008 vallen; ◄ ►M14\ne) de in aanhangsel 11, kolom 1, vermelde stoffen voor de in kolom 2 van dat aanhangsel vermelde toepassingen. Indien in kolom 2 van aanhangsel 11 een datum wordt vermeld, geldt de afwijking tot en met die datum; ◄ ►M61\nf) hulpmiddelen die onder Verordening (EU) 2017/745 vallen."},{"id":"e12","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-94ac4500d1d9125217be0072","quote":"BIJLAGE XIV\nLIJST VAN AUTORISATIEPLICHTIGE STOFFEN"},{"id":"e13","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-bf7f32856e988350df6d8149","quote":"29.\nStrontiumchromaat\nEG-nr.: 232-142-6\nCAS-nr.: 7789-06-2\nKankerverwekkend\n(categorie 1B)"}],"actor":{"text":"Anyone checking whether a substance is listed. The entry 28 restriction itself addresses those who place the substance on the market or use it for supply to the general public, and its labelling duty addresses suppliers.","evidenceIds":["e5","e8","e9"]},"action":{"text":"The table of Appendix 2 lists this substance under index 024-009-00-4, EC 232-142-6 and CAS 7789-06-2. Appendix 2 belongs to entry 28: carcinogenic substances, category 1B. Separately, Annex XIV (substances subject to authorisation) lists it as entry 29 (carcinogenic category 1B).","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e12","e13"]},"conditions":[{"text":"The listing has effect through entry 28 point 1: the substance may not be placed on the market or used, as a substance, as a constituent of other substances or in mixtures, for supply to the general public in an individual concentration at or above the relevant specific or general concentration limit of Regulation (EC) No 1272/2008.","evidenceIds":["e7","e8"]},{"text":"Suppliers must ensure before placing on the market that the packaging of such substances and mixtures is visibly, legibly and indelibly marked \"Uitsluitend voor gebruik door professionele gebruiker\" (for professional users only).","evidenceIds":["e9","e10"]}],"exceptions":[{"text":"Entry 28 point 1 does not apply to: medicinal products for human or veterinary use; cosmetic products; motor fuels under Directive 98/70/EC, mineral oil products intended as fuel in mobile or fixed combustion plants, and fuels sold in closed systems; artists' paints covered by Regulation (EC) No 1272/2008; substances for the uses listed in Appendix 11, until the date given there; and devices covered by Regulation (EU) 2017/745.","evidenceIds":["e11"]}],"limitations":["Identity evidence only. A match does not establish that a specific product contains the substance, or its concentration. Entry 28 point 1 is limited to supply to the general public: it is not a universal ban, not a restriction on articles and not a permission for professional use. The applicable concentration limit, classification and safety data sheet must be checked for the actual product.","The Annex XIV authorisation regime is separate from the entry 28 restriction on supply to the general public. Its dates, exempted uses and granted authorisations were not examined here.","Archived Dutch consolidated wording only (REACH and CLP); verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-reach-regulation-1907-2006 p-46cfcccb7ea50f3bc41af7c1 (context by lk-bc51185e-f36e-4e79-845f-7704a932bf07)

```text
211-128-3
630-08-0
Loodhexafluorsilicaat
009-014-00-1
247-278-1
25808-74-6
▼M14
Afvalslik en bezinksel, elektrolytische koperzuivering, ontkoperd
028-015-00-8
305-433-1
94551-87-8
Kiezelzuur, loodnikkelzout
028-050-00-9
—
68130-19-8
▼M61
Methylkwikchloride
080-012-00-0
204-064-2
115-09-3
```

### eu-reach-regulation-1907-2006 p-d154d42372d77ea2bf98e940 (cited by lk-bc51185e-f36e-4e79-845f-7704a932bf07)

```text
▼M73
Loodverbindingen, met uitzondering van stoffen die elders in bijlage VI bij Verordening (EG) nr. 1272/2008 zijn vermeld
082-001-00-6
—
—
A
▼C1
Loodalkylen
082-002-00-1
A ►M5 — ◄
Loodazide
082-003-00-7
236-542-1
13424-46-9
Loodchromaat
082-004-00-2
231-846-0
7758-97-6
Looddi(acetaat)
082-005-00-8
```

### eu-reach-regulation-1907-2006 p-a4e243767ab1c2ddd3d0631a (context by lk-bc51185e-f36e-4e79-845f-7704a932bf07)

```text
206-104-4
301-04-2
Triloodbis(orthofosfaat)
082-006-00-3
231-205-5
7446-27-7
Loodacetaat, basisch
082-007-00-9
215-630-3
1335-32-6
Lood(II)methaansulfonaat
082-008-00-4
401-750-5
17570-76-2
Loodsulfochromaat geel
(Deze stof staat beschreven in de Colour Index onder het Colour Index Constitution Number C.I. 77603.)
082-009-00-X
215-693-7
1344-37-2
Loodchromaatmolybdaatsulfaat rood
```

### eu-reach-regulation-1907-2006 p-b5dc5f00af0877233024459c (context by lk-bc51185e-f36e-4e79-845f-7704a932bf07)

```text
310-013-6
102110-15-6
P
Residuen (aardolie), stoomgekraakte lichte, aromatisch;
Nafta met laag kookpunt – niet gespecificeerd;
[Een complexe verzameling koolwaterstoffen, verkregen door destillatie van de producten uit stoomkraak- of vergelijkbare processen, na verwijdering van de zeer lichte producten, resulterend in een residu dat begint met koolwaterstoffen groter dan C5. Bestaat voornamelijk uit aromatische koolwaterstoffen groter dan C5 en kookt boven ongeveer 40 °C (104 °F).]
649-400-00-2
310-057-6
102110-55-4
P
Koolwaterstoffen, C≥5-, rijk aan C5-6;
Nafta met laag kookpunt – niet gespecificeerd
649-401-00-8
270-690-8
68476-50-6
P
Koolwaterstoffen, rijk aan C5;
Nafta met laag kookpunt – niet gespecificeerd
649-402-00-3
270-695-5
```

### eu-reach-regulation-1907-2006 p-d6e55acfb667698748a6dd6e (cited by lk-bc51185e-f36e-4e79-845f-7704a932bf07)

```text
68476-55-1
P
Aromatische koolwaterstoffen, C8-10-;
Nafta met laag kookpunt – niet gespecificeerd
649-403-00-9
292-695-4
90989-39-2
P
▼C1
Aanhangsel 5
▼M61
Vermelding 30 — Voor de voortplanting giftige stoffen: categorie 1A
▼C1
Stoffen
Catalogusnummer
EG-nummer
CAS-nummer
Nota’s
Koolmonoxide
006-001-00-2
```

### eu-reach-regulation-1907-2006 p-bed4ea6bff2eabf9d0d47c4e (context by lk-bc51185e-f36e-4e79-845f-7704a932bf07, lk-bc51185e-f36e-4e79-845f-7704a932bf08, lk-bc51185e-f36e-4e79-845f-7704a932bf09, lk-f52c9128-6e8d-4c45-8847-1da915c0bb04, lk-f52c9128-6e8d-4c45-8847-1da915c0bb07, lk-f52c9128-6e8d-4c45-8847-1da915c0bb09, lk-f52c9128-6e8d-4c45-8847-1da915c0bb10)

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

### eu-reach-regulation-1907-2006 p-2f0deba64ba7d009ad29073c (cited by lk-bc51185e-f36e-4e79-845f-7704a932bf07, lk-bc51185e-f36e-4e79-845f-7704a932bf08, lk-bc51185e-f36e-4e79-845f-7704a932bf09, lk-f52c9128-6e8d-4c45-8847-1da915c0bb04, lk-f52c9128-6e8d-4c45-8847-1da915c0bb07, lk-f52c9128-6e8d-4c45-8847-1da915c0bb09, lk-f52c9128-6e8d-4c45-8847-1da915c0bb10)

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

### eu-reach-regulation-1907-2006 p-fcb72f4013916f2e350f5bdb (cited by lk-bc51185e-f36e-4e79-845f-7704a932bf07, lk-bc51185e-f36e-4e79-845f-7704a932bf08, lk-bc51185e-f36e-4e79-845f-7704a932bf09, lk-f52c9128-6e8d-4c45-8847-1da915c0bb04, lk-f52c9128-6e8d-4c45-8847-1da915c0bb07, lk-f52c9128-6e8d-4c45-8847-1da915c0bb09, lk-f52c9128-6e8d-4c45-8847-1da915c0bb10)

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

### eu-reach-regulation-1907-2006 p-106710999fcf41d45aa88ed5 (context by lk-bc51185e-f36e-4e79-845f-7704a932bf07, lk-bc51185e-f36e-4e79-845f-7704a932bf08, lk-bc51185e-f36e-4e79-845f-7704a932bf09, lk-f52c9128-6e8d-4c45-8847-1da915c0bb04, lk-f52c9128-6e8d-4c45-8847-1da915c0bb07, lk-f52c9128-6e8d-4c45-8847-1da915c0bb09, lk-f52c9128-6e8d-4c45-8847-1da915c0bb10)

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

### eu-reach-regulation-1907-2006 p-e9e0b7ecdd4cefffaad70803 (context by lk-bc51185e-f36e-4e79-845f-7704a932bf07, lk-f52c9128-6e8d-4c45-8847-1da915c0bb09, lk-f52c9128-6e8d-4c45-8847-1da915c0bb10)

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

### eu-reach-regulation-1907-2006 p-c36ff17f3850c8b3ed873315 (cited by lk-bc51185e-f36e-4e79-845f-7704a932bf07, lk-f52c9128-6e8d-4c45-8847-1da915c0bb09, lk-f52c9128-6e8d-4c45-8847-1da915c0bb10)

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

### eu-reach-regulation-1907-2006 p-c7f2a5171df9677d542430ac (cited by lk-bc51185e-f36e-4e79-845f-7704a932bf07, lk-f52c9128-6e8d-4c45-8847-1da915c0bb09, lk-f52c9128-6e8d-4c45-8847-1da915c0bb10)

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

### eu-reach-regulation-1907-2006 p-bbb0aeb818db9a9f4486cd7f (context by lk-bc51185e-f36e-4e79-845f-7704a932bf07)

```text
Cadmiumsulfaat
048-009-00-9
233-331-6
10124-36-4
►M5 — ◄
Cadmiumsulfide
048-010-00-4
215-147-8
1306-23-6
►M5 — ◄
Cadmium (pyrofoor)
048-011-00-X
231-152-8
7440-43-9
►M5 — ◄
▼M49
Cadmiumcarbonaat
048-012-00-5
208-168-9
513-78-0
```

### eu-reach-regulation-1907-2006 p-1f53a34bebd0cfca652bcf1d (cited by lk-bc51185e-f36e-4e79-845f-7704a932bf07)

```text
Cadmiumhydroxide; cadmiumdihydroxide
048-013-00-0
244-168-5
21041-95-2
Cadmiumnitraat; cadmiumdinitraat
048-014-00-6
233-710-6
10325-94-7
▼M14
Loodchromaat
082-004-00-2
231-846-0
7758-97-6
Loodsulfochromaat geel;
C.I. Pigment Yellow 34;
[Deze stof staat beschreven in de Colour Index onder het Colour Index Constitution Number, C.I. 77603.]
082-009-00-X
215-693-7
1344-37-2
Loodchromaatmolybdaatsulfaat rood
```

### eu-reach-regulation-1907-2006 p-5c1bc423e37adaa2fec25507 (context by lk-bc51185e-f36e-4e79-845f-7704a932bf07)

```text
C.I. Pigment Red 104;
[Deze stof staat beschreven in de Colour Index onder het Colour Index Constitution Number, C.I. 77605.]
082-010-00-5
235-759-9
12656-85-8
▼C1
Isopreen (gestabiliseerd)
2-methyl-1,3-butadieen
601-014-00-5
201-143-3
78-79-5
D
▼M73
Cumeen
601-024-00-X
202-704-5
98-82-8
▼C1
Benzoapyreen; benzod, e,fchryseen
601-032-00-3
```

### eu-reach-regulation-1907-2006 p-2399c27e59ca3d5809a82f23 (context by lk-bc51185e-f36e-4e79-845f-7704a932bf07, lk-bc51185e-f36e-4e79-845f-7704a932bf09, lk-f52c9128-6e8d-4c45-8847-1da915c0bb04, lk-f52c9128-6e8d-4c45-8847-1da915c0bb10)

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

### eu-reach-regulation-1907-2006 p-94ac4500d1d9125217be0072 (cited by lk-bc51185e-f36e-4e79-845f-7704a932bf07, lk-bc51185e-f36e-4e79-845f-7704a932bf09, lk-f52c9128-6e8d-4c45-8847-1da915c0bb04, lk-f52c9128-6e8d-4c45-8847-1da915c0bb10)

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

### eu-reach-regulation-1907-2006 p-f3207fa3663a32a40df6ee91 (context by lk-bc51185e-f36e-4e79-845f-7704a932bf07, lk-bc51185e-f36e-4e79-845f-7704a932bf09, lk-f52c9128-6e8d-4c45-8847-1da915c0bb04, lk-f52c9128-6e8d-4c45-8847-1da915c0bb10)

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

### eu-reach-regulation-1907-2006 p-463268aa669e6ac0c4e4a3e6 (cited by lk-bc51185e-f36e-4e79-845f-7704a932bf07, lk-f52c9128-6e8d-4c45-8847-1da915c0bb04)

```text
14 juni 2023 voor vormen van gebruik in mengsels met een DIBP-gehalte van 0,1 gewichtsprocent of meer en minder dan 0,3 gewichtsprocent.
a) 21 februari 2015**
b) In afwijking van het bepaalde in punt a):
14 december 2024 voor vormen van gebruik in mengsels met een DIBP-gehalte van 0,1 gewichtsprocent of meer en minder dan 0,3 gewichtsprocent.
—
—
▼M15
8.
Diarseentrioxide
EC-nr.: 215-481-4
CAS-nr.: 1327-53-3
Kankerverwekkend
(categorie 1A)
21 november 2013
21 mei 2015
—
—
9.
Diarseenpentaoxide
EC-nr.: 215-116-9
```

### eu-reach-regulation-1907-2006 p-53ce676ace6b1fe593d99ef8 (cited by lk-bc51185e-f36e-4e79-845f-7704a932bf07, lk-f52c9128-6e8d-4c45-8847-1da915c0bb04)

```text
CAS-nr.: 1303-28-2
Kankerverwekkend
(categorie 1A)
21 november 2013
21 mei 2015
—
—
10.
Loodchromaat
EC-nr.: 231-846-0
CAS-nr.: 7758-97-6
Kankerverwekkend
(categorie 1B)
Giftig voor de voortplanting
(categorie 1A)
21 november 2013 ►M43 (*1) ◄
21 mei 2015 ►M43 (*2) ◄
—
—
11.
```

### eu-reach-regulation-1907-2006 p-eff26f1e0ea0afd5dffcceea (context by lk-bc51185e-f36e-4e79-845f-7704a932bf07)

```text
Loodsulfochromaat geel
(C.I. Pigment Yellow 34)
EC-nr.: 215-693-7
CAS-nr.: 1344-37-2
Kankerverwekkend
(categorie 1B)
Giftig voor de voortplanting
(categorie 1A)
21 november 2013 ►M43 (*1) ◄
21 mei 2015 ►M43 (*2) ◄
—
—
12.
Loodchromaatmolybdaatsulfaat rood
(C. I. Pigment Red 104)
EC-nr.: 235-759-9
CAS-nr.: 12656-85-8
Kankerverwekkend
(categorie 1B)
Giftig voor de voortplanting
```

### eu-reach-regulation-1907-2006 p-04009c1cf4ef0871aeee10e5 (context by lk-bc51185e-f36e-4e79-845f-7704a932bf08)

```text
031-001-00-4
215-114-8
1303-00-0
▼M73
Ammoniumbromide
035-005-00-7
235-183-8
12124-97-9
▼C1
Cadmiumfluoride
048-006-00-2
232-222-0
7790-79-6
►M5 — ◄
Cadmiumchloride
048-008-00-3
233-296-7
10108-64-2
►M5 — ◄
Cadmiumsulfaat
```

### eu-reach-regulation-1907-2006 p-0ffb5298da54bd2ad2f49d13 (cited by lk-bc51185e-f36e-4e79-845f-7704a932bf08)

```text
048-009-00-9
233-331-6
10124-36-4
►M5 — ◄
▼M73
Tributyltinverbindingen, met uitzondering van stoffen die elders in bijlage VI bij Verordening (EG) nr. 1272/2008 zijn vermeld
050-008-00-3
—
—
▼M69
Dichloordioctylstannaan
050-021-00-4
222-583-2
3542-36-7
▼M14
Dibutyltindichloride;
(DBTC)
050-022-00-X
211-670-0
683-18-1
```

### eu-reach-regulation-1907-2006 p-296f6f612b022b1d466e9773 (context by lk-bc51185e-f36e-4e79-845f-7704a932bf08)

```text
▼M26
2-ethylhexyl-10-ethyl-4,4-dioctyl-7-oxo-8-oxa-3,5-dithia-4-stannatetradecanoaat
050-027-00-7
239-622-4
15571-58-1
▼M49
Dibutyltindilauraat; ibutyl[bis(dodecanoyloxy)]stannaan
050-030-00-3
201-039-8
77-58-7
▼M69
Dioctyltindilauraat; [1]
stannaan, dioctyl-, bis(kokos-acyloxy)derivaten [2]
050-031-00-9
222-883-3 [1]
293-901-5 [2]
3648-18-8 [1]
91648-39-4 [2]
▼M73
Dibutyltinbis(2-ethylhexanoaat)
```

### eu-reach-regulation-1907-2006 p-68851c6f5f02179dab635c7f (context by lk-bc51185e-f36e-4e79-845f-7704a932bf08, lk-bc51185e-f36e-4e79-845f-7704a932bf09)

```text
1,2-Dibroom-3-chloorpropaan
602-021-00-6
202-479-3
96-12-8
2-Broompropaan
602-085-00-5
200-855-1
75-26-3
►M5 — ◄
▼M45
Warfarine (ISO);
4-hydroxy-3-(3-oxo-1-fenylbutyl)-2H-chromeen-2-on; [1]
(S)-4-hydroxy-3-(3-oxo-1-fenylbutyl)-2-benzopyron; [2]
(R)-4-hydroxy-3-(3-oxo-1-fenylbutyl)-2-benzopyron [3]
607-056-00-0
201-377-6 [1]
226-907-3 [2]
226-908-9 [3]
81-81-2 [1]
5543-57-7 [2]
```

### eu-reach-regulation-1907-2006 p-0e7d14da5fac066a01f9ffd8 (cited by lk-bc51185e-f36e-4e79-845f-7704a932bf08, lk-bc51185e-f36e-4e79-845f-7704a932bf09)

```text
5543-58-8 [3]
▼M45
Brodifacoum (ISO);
4-hydroxy-3-(3-(4′-broom-4-bifenylyl)-1,2,3,4-tetrahydro-1-naftyl)cumarine
607-172-00-1
259-980-5
56073-10-0
▼C1
Loodtrinitroresocinaat
609-019-00-4
239-290-0
15245-44-0
Aanhangsel 6
▼M61
Vermelding 30 — Voor de voortplanting giftige stoffen: categorie 1B
▼C1
Stoffen
Catalogusnummer
EG-nummer
CAS-nummer
```

### eu-reach-regulation-1907-2006 p-317afd154fc75f242123dada (context by lk-bc51185e-f36e-4e79-845f-7704a932bf08, lk-bc51185e-f36e-4e79-845f-7704a932bf09)

```text
Nota’s
▼M14
Dibutyltinhydrogeenboraat
005-006-00-7
401-040-5
75113-37-0
Boorzuur; [1]
005-007-00-2
233-139-2 [1]
10043-35-3 [1]
Boorzuur, ruw, natuurlijk, met een gehalte aan H3BO3 van niet meer dan 85 gewichtsprocent, berekend op de droge stof [2]
234-343-4 [2]
11113-50-1 [2]
Diboortrioxide;
Booroxide
005-008-00-8
215-125-8
1303-86-2
Dinatriumtetraboraat, watervrij;
005-011-00-4
```

### eu-reach-regulation-1907-2006 p-f69ac8f52005ad40a4cff74b (context by lk-bc51185e-f36e-4e79-845f-7704a932bf09)

```text
2-Methoxyethylacetaat; ethyleenglycolmonomethyletheracetaat; methylglycolacetaat
607-036-00-1
203-772-9
110-49-6
2-Ethoxyethylacetaat; ethyleenglycolmonoethyletheracetaat; ethylglycolacetaat
607-037-00-7
203-839-2
111-15-9
▼M45
Cumatetralyl (ISO); 3-(1,2,3,4-tetrahydro-1-naftyl)-4-hydroxycumarine
607-059-00-7
227-424-0
5836-29-3
▼M49
2,3-epoxypropylmethacrylaat;
Glycidylmethacrylaat
607-123-00-4
203-441-9
106-91-2
▼M45
```

### eu-reach-regulation-1907-2006 p-3b193644abcf0ae1281f4f67 (cited by lk-bc51185e-f36e-4e79-845f-7704a932bf09)

```text
Difenacum (ISO); 3-(3-bifenyl-4-yl-1,2,3,4-tetrahydro-1-naftyl)-4-hydroxycumarine
607-157-00-X
259-978-4
56073-07-5
▼C1
2-Ethylhexyl-3,5-bis(1,1-dimethylethyl)-4-hydroxyfenyl methyl thio acetaat
607-203-00-9
279-452-8
80387-97-9
Bis(2-methoxyethyl)ftalaat
607-228-00-5
204-212-6
117-82-8
▼M73
2-Ethylhexaanzuur en zouten daarvan, met uitzondering van stoffen die elders in bijlage VI bij Verordening (EG) nr. 1272/2008 zijn vermeld
607-230-00-6
—
—
▼C1
2-Methoxypropylacetaat
```

### eu-reach-regulation-1907-2006 p-d6c39727bde430f1a69fc6c6 (context by lk-bc51185e-f36e-4e79-845f-7704a932bf09)

```text
607-251-00-0
274-724-2
70657-70-4
Fluazifop-butyl (ISO); butyl (RS)-2-4-(5-trifluormethyl-2-pyridyloxy)fenoxypropionaat
607-304-00-8
274-125-6
69806-50-4
Vinclozolin (ISO); N-3,5-dichloorfenyl-5-methyl-5-vinyl-1,3-oxazolidine-2,4-dion
607-307-00-4
256-599-6
50471-44-8
Methoxyazijnzuur
607-312-00-1
210-894-6
625-45-6
►M5 — ◄
Bis(2-ethylhexyl)ftalaat; Di-(2-ethylhexyl)ftalaat; DEHP
607-317-00-9
204-211-0
117-81-7
```

### eu-reach-regulation-1907-2006 p-1eb473c750f066cd81c0381a (context by lk-bc51185e-f36e-4e79-845f-7704a932bf09)

```text
Giftig voor de voortplanting
(categorie 1B)
4 januari 2019 ►M56 (*1) ◄
4 juli 2020 ►M56 (*2) ◄
—
—
35.
1,2-Benzeendicarbonzuur, di-C7-11-vertakte en niet-vertakte alkylesters
EG-nr: 271-084-6
CAS-nr: 68515-42-4
Giftig voor de voortplanting
(categorie 1B)
4 januari 2019 ►M56 (*1) ◄
4 juli 2020 ►M56 (*2) ◄
—
—
36.
1,2-Benzeendicarbonzuur, dipentylester, vertakt en niet-vertakt
EG-nr: 284-032-2
CAS-nr: 84777-06-0
```

### eu-reach-regulation-1907-2006 p-fada2ab2d2ffa6ff4dfe9464 (cited by lk-bc51185e-f36e-4e79-845f-7704a932bf09)

```text
Giftig voor de voortplanting
(categorie 1B)
4 januari 2019 ►M56 (*1) ◄
4 juli 2020 ►M56 (*2) ◄
—
—
37.
Bis(2-methoxyethyl)ftalaat
EG-nr: 204-212-6
CAS-nr: 117-82-8
Giftig voor de voortplanting
(categorie 1B)
4 januari 2019 ►M56 (*1) ◄
4 juli 2020 ►M56 (*2) ◄
—
—
38.
Dipentylftalaat
EG-nr: 205-017-9
CAS-nr: 131-18-0
```

### eu-reach-regulation-1907-2006 p-dedbea4136cf8ffc573ddd36 (context by lk-bc51185e-f36e-4e79-845f-7704a932bf09)

```text
Giftig voor de voortplanting
(categorie 1B)
4 januari 2019 ►M56 (*1) ◄
4 juli 2020 ►M56 (*2) ◄
—
—
39.
N-Pentyl-isopentylftalaat
EG-nr: —
CAS-nr: 776297-69-9
Giftig voor de voortplanting
(categorie 1B)
4 januari 2019 ►M56 (*1) ◄
4 juli 2020 ►M56 (*2) ◄
—
—
40.
Antraceenolie
EG-nr: 292-602-7
CAS-nr: 90640-80-5
```

### eu-reach-regulation-1907-2006 p-d71e9d9c83ce5d61dc3c413d (context by lk-bc51185e-f36e-4e79-845f-7704a932bf09)

```text
Leer — Chemische beproevingen voor de bepaling van zekere azokleurstoffen in geverfd leer — Deel 1: Bepaling van bepaalde aromatische amines van azokleurstoffen
EN ISO 17234-1:2010
CEN
EN ISO 17234-2:2011
Leer — Chemische beproevingen voor de bepaling van zekere azokleurstoffen in geverfd leer — Deel 2: Bepaling van 4-aminoazobenzeen
CEN ISO/TS 17234:2003
CEN
EN ISO 14362-1:2017
Textiel — Methoden voor de bepaling van bepaalde aromatische amines afgeleid van azokleurstoffen — Deel 1: Detectie van het gebruik van bepaalde met en zonder extractie van de vezels toegankelijke azokleurstoffen
EN 14362-1:2012
CEN
EN ISO 14362-3:2017
Textiel — Methoden voor de bepaling van bepaalde aromatische amines afgeleid van azokleurstoffen — Deel 3: Detectie van het gebruik van bepaalde azokleurstoffen, die 4-aminoazobenzeen kunnen afgeven
EN 14362-3:2012
▼M14
Aanhangsel 11
Vermeldingen 28 tot en met 30 — Afwijkingen voor bepaalde stoffen
Stoffen
Afwijkingen
1.
```

### eu-reach-regulation-1907-2006 p-06c92744c0f87913aca1e54a (cited by lk-bc51185e-f36e-4e79-845f-7704a932bf09)

```text
a) Natriumperboraat; perboorzuur, natriumzout; perboorzuur, natriumzout, monohydraat; natriumperoxometaboraat; perboorzuur (HBO(O2)), natriumzout, monohydraat; natriumperoxoboraat
CAS-nr. 15120-21-5; 11138-47-9; 12040-72-1; 7632-04-4; 10332-33-9
EG-nr. 239-172-9; 234-390-0; 231-556-4
b) Perboorzuur (H3BO2(O2)), mononatriumzout, trihydraat; perboorzuur, natriumzout, tetrahydraat; perboorzuur (HBO(O2)), natriumzout, tetrahydraat; natriumperoxoboraat-hexahydraat
CAS-nr. 13517-20-9; 37244-98-7; 10486-00-7
EG-nr. 239-172-9; 234-390-0; 231-556-4
Detergentia als gedefinieerd in Verordening (EG) nr. 648/2004 (1). Deze afwijking is van toepassing tot en met 1 juni 2013.
▼M82
2. Cumeen
CAS-nr. 98-82-8
EG-nr. 202-704-5
Als stof als zodanig of als bestanddeel van andere stoffen in:
(a) kerosine die wordt gebruikt als vliegtuigbrandstof die in overeenstemming is met DEF STAN 91-091, ASTM-specificatie D1655 of gelijkwaardige erkende normen en in de handel wordt gebracht onder benamingen als JET-A, JET-A1 of JP-(x);
(b) benzine die wordt gebruikt als vliegtuigbrandstof die in overeenstemming is met DEF STAN 91-090, ASTM D910, ASTM D7547 of gelijkwaardige erkende normen.
(1)
PB L 104 van 8.4.2004, blz. 1.
▼M50
Aanhangsel 12
Vermelding 72 — stoffen waarvoor beperkingen gelden en maximale concentratiegrenswaarden per gewicht in homogene materialen:
Stoffen
```

### eu-reach-regulation-1907-2006 p-3428d27d31383d3aec51d3bd (context by lk-bc51185e-f36e-4e79-845f-7704a932bf09)

```text
Catalogusnr.
CAS-nr.
EG-nr.
Concentratiegrenswaarde per gewicht
Cadmium en cadmiumverbindingen (vermeld in bijlage XVII, vermeldingen 28, 29, 30, aanhangsels 1-6)
—
—
—
1 mg/kg na extractie (uitgedrukt als Cd metaal dat uit het materiaal kan worden verkregen)
Chroom(VI)-verbindingen (vermeld in bijlage XVII, vermeldingen 28, 29, 30, aanhangsels 1-6)
—
—
—
1 mg/kg na extractie (uitgedrukt als Cr VI dat uit het materiaal kan worden verkregen)
Arseenverbindingen (vermeld in bijlage XVII, vermeldingen 28, 29, 30, aanhangsels 1-6)
—
—
—
1 mg/kg na extractie (uitgedrukt als As metaal dat uit het materiaal kan worden verkregen)
Lood en loodverbindingen (vermeld in bijlage XVII, vermeldingen 28, 29, 30, aanhangsels 1-6)
```

### eu-reach-regulation-1907-2006 p-1ba855cf14571c9387e12bf4 (context by lk-bc51185e-f36e-4e79-845f-7704a932bf09)

```text
601-048-00-0
218-01-9
205-923-4
1 mg/kg
Dibenzo[a,h]antraceen
601-041-00-2
53-70-3
200-181-8
1 mg/kg
α, α, α, 4-Tetrachloortolueen; p-chloorbenzotrichloride
602-093-00-9
5216-25-1
226-009-1
1 mg/kg
α, α, α-Trichloortolueen; benzotrichloride
602-038-00-9
98-07-7
202-634-5
1 mg/kg
α-Chloortolueen; benzylchloride
```

### eu-reach-regulation-1907-2006 p-3595f3af248d9f1a3d473032 (cited by lk-bc51185e-f36e-4e79-845f-7704a932bf09)

```text
602-037-00-3
100-44-7
202-853-6
1 mg/kg
Formaldehyde
605-001-00-5
50-00-0
200-001-8
75 mg/kg
1,2-Benzeendicarbonzuur; di-C6-8-vertakte alkylesters, C7-rijk
607-483-00-2
71888-89-6
276-158-1
1 000 mg/kg (afzonderlijk of in combinatie met andere ftalaten in deze vermelding of in andere vermeldingen in bijlage XVII die in bijlage VI, deel 3, bij Verordening (EG) nr. 1272/2008 in een van de gevarenklassen kankerverwekkendheid, mutageniteit in geslachtscellen of voortplantingstoxiciteit, categorie 1A of 1B, zijn ingedeeld.
Bis(2-methoxyethyl)ftalaat
607-228-00-5
117-82-8
204-212-6
1 000 mg/kg (afzonderlijk of in combinatie met andere ftalaten in deze vermelding of in andere vermeldingen in bijlage XVII die in bijlage VI, deel 3, bij Verordening (EG) nr. 1272/2008 in een van de gevarenklassen kankerverwekkendheid, mutageniteit in geslachtscellen of voortplantingstoxiciteit, categorie 1A of 1B, zijn ingedeeld.
Diisopentylftalaat
```

### eu-reach-regulation-1907-2006 p-2850dfdffa6af7a326a1b263 (context by lk-bc51185e-f36e-4e79-845f-7704a932bf09)

```text
607-426-00-1
605-50-5
210-088-4
1 000 mg/kg (afzonderlijk of in combinatie met andere ftalaten in deze vermelding of in andere vermeldingen in bijlage XVII die in bijlage VI, deel 3, bij Verordening (EG) nr. 1272/2008 in een van de gevarenklassen kankerverwekkendheid, mutageniteit in geslachtscellen of voortplantingstoxiciteit, categorie 1A of 1B, zijn ingedeeld.
Di-n-pentylftalaat (DPP)
607-426-00-1
131-18-0
205-017-9
1 000 mg/kg (afzonderlijk of in combinatie met andere ftalaten in deze vermelding of in andere vermeldingen in bijlage XVII die in bijlage VI, deel 3, bij Verordening (EG) nr. 1272/2008 in een van de gevarenklassen kankerverwekkendheid, mutageniteit in geslachtscellen of voortplantingstoxiciteit, categorie 1A of 1B, zijn ingedeeld.
Di-n-hexylftalaat (DPP)
607-702-00-1
84-75-3
201-559-5
1 000 mg/kg (afzonderlijk of in combinatie met andere ftalaten in deze vermelding of in andere vermeldingen in bijlage XVII die in bijlage VI, deel 3, bij Verordening (EG) nr. 1272/2008 in een van de gevarenklassen kankerverwekkendheid, mutageniteit in geslachtscellen of voortplantingstoxiciteit, categorie 1A of 1B, zijn ingedeeld.
N-Methyl-2-pyrrolidon; 1-methyl-2-pyrrolidon (NMP)
606-021-00-7
872-50-4
212-828-1
3 000 mg/kg
N,N-Dimethylaceetamide (DMAC)
```

### eu-reach-regulation-1907-2006 p-b4224420f6ce9f66bd090de3 (context by lk-bc51185e-f36e-4e79-845f-7704a932bf09)

```text
b) het in de handel brengen van D5 en D6 voor gebruik als hulpmiddelen, zoals gedefinieerd in artikel 1, lid 4, van Verordening (EU) 2017/745, voor de behandeling en verzorging van littekens en wonden, het voorkomen van wonden en de verzorging van stoma’s;
c) het in de handel brengen van D5 voor professioneel gebruik bij het reinigen of herstellen van kunstvoorwerpen en antiquiteiten;
d) het in de handel brengen van D4, D5 en D6 voor gebruik als laboratoriumreagens bij onderzoeks- en ontwikkelingsactiviteiten die onder gecontroleerde omstandigheden worden uitgevoerd.
5. Bij wijze van afwijking is punt 1, b), niet van toepassing op het in de handel brengen van D4, D5 en D6:
— als bestanddeel van een siliconenpolymeer als stof als zodanig;
— als bestanddeel van een siliconenpolymeer in een mengsel waarvoor een vrijstelling krachtens punt 6 geldt.
6. Bij wijze van afwijking is punt 1, c), niet van toepassing op het in de handel brengen van mengsels die D4, D5 of D6 als residuen van siliconenpolymeren bevatten, onder de volgende voorwaarden:
a) D4, D5 of D6 in een concentratie gelijk aan of kleiner dan 1 gewichtsprocent van de desbetreffende stof in het mengsel, voor gebruik bij hechting, afdichting, lijmen en gieten;
b) D4 in een concentratie gelijk aan of kleiner dan 0,5 gewichtsprocent, of D5 of D6 in een concentratie gelijk aan of kleiner dan 0,3 gewichtsprocent van een van beide stoffen in het mengsel, voor gebruik als beschermende coatings (met inbegrip van mariene coatings);
c) D4, D5 of D6 in een concentratie gelijk aan of kleiner dan 0,2 gewichtsprocent van de desbetreffende stof in het mengsel, voor gebruik als hulpmiddelen zoals gedefinieerd in artikel 1, lid 4, van Verordening (EU) 2017/745 en in artikel 1, lid 2, van Verordening (EU) 2017/746, anders dan de in punt 6, d), genoemde hulpmiddelen;
d) D5 in een concentratie gelijk aan of kleiner dan 0,3 gewichtsprocent in het mengsel of D6 in een concentratie gelijk aan of kleiner dan 1 gewichtsprocent in het mengsel, voor gebruik als hulpmiddelen zoals gedefinieerd in artikel 1, lid 4, van Verordening (EU) 2017/745, voor het maken van tandafdrukken;
e) D4 in een concentratie gelijk aan of kleiner dan 0,2 gewichtsprocent in het mengsel, of D5 of D6 in een concentratie gelijk aan of kleiner dan 1 gewichtsprocent van een van beide stoffen in het mengsel, voor gebruik als silicone inlegzolen voor paarden, of als hoefijzers;
f) D4, D5 of D6 in een concentratie gelijk aan of kleiner dan 0,5 gewichtsprocent van de desbetreffende stof in het mengsel, voor gebruik als hechtingsbevorderende middelen;
g) D4, D5 of D6 in een concentratie gelijk aan of kleiner dan 1 gewichtsprocent van de desbetreffende stof in het mengsel, voor gebruik bij 3D-printen;
h) D5 in een concentratie gelijk aan of kleiner dan 1 gewichtsprocent in het mengsel of D6 in een concentratie gelijk aan of kleiner dan 3 gewichtsprocent in het mengsel, voor snelle prototyping en het maken van gietvormen, of hoogwaardige toepassingen met stabilisering met behulp van kwartsvulstof;
i) D5 of D6 in een concentratie gelijk aan of kleiner dan 1 gewichtsprocent van een van beide stoffen in het mengsel, voor gebruik bij tampondruk of de vervaardiging van druktampons;
j) D6 in een concentratie gelijk aan of kleiner dan 1 gewichtsprocent van het mengsel, voor professioneel gebruik bij het reinigen of herstellen van kunstvoorwerpen en antiquiteiten.
7. Bij wijze van afwijking zijn de punten 1 en 2 niet van toepassing op het in de handel brengen voor gebruik, of op het gebruik, van D5 als oplosmiddel voor de chemische reiniging van textiel, leder en bont in strikt gecontroleerde gesloten systemen met recycling of verbranding van het reinigingsoplosmiddel.
▼M47
71. 1-methyl-2-pyrrolidon
```

### eu-reach-regulation-1907-2006 p-e8f7c5027fe3de318d2941c2 (cited by lk-bc51185e-f36e-4e79-845f-7704a932bf09)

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

### eu-reach-regulation-1907-2006 p-ca5978705e2a22911784e130 (context by lk-bc51185e-f36e-4e79-845f-7704a932bf09)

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

### eu-reach-regulation-1907-2006 p-f32a53269678cecaf5c0ecb8 (context by lk-f52c9128-6e8d-4c45-8847-1da915c0bb04)

```text
Kobaltdimolybdeennikkeloctaoxide; [5]
268-169-5 [5]
68016-03-5 [5]
Nikkelzirkoniumtrioxide; [6]
274-755-1 [6]
70692-93-2 [6]
Molybdeennikkeltetraoxide; [7]
238-034-5 [7]
14177-55-0 [7]
Nikkelwolfraamtetraoxide; [8]
238-032-4 [8]
14177-51-6 [8]
Olivijn, groene nikkel- [9]
271-112-7 [9]
68515-84-4 [9]
Lithiumnikkeldioxide; [10]
- [10]
12031-65-1 [10]
Molybdeennikkeloxide; [11]
- [11]
```

### eu-reach-regulation-1907-2006 p-caa92ddd72c29d14b84a7047 (cited by lk-f52c9128-6e8d-4c45-8847-1da915c0bb04)

```text
12673-58-4 [11]
Kobaltlithiumnikkeloxide
028-058-00-2
442-750-5
—
▼C1
Diarseentrioxide; arseentrioxide
033-003-00-0
215-481-4
1327-53-3
Diarseenpentaoxide
033-004-00-6
215-116-9
1303-28-2
▼M73
Arseenzuur en zouten daarvan, met uitzondering van stoffen die elders in bijlage VI bij Verordening (EG) nr. 1272/2008 zijn vermeld
033-005-00-1
—
—
A
```

### eu-reach-regulation-1907-2006 p-55a02e2e1febcf39b65a3824 (context by lk-f52c9128-6e8d-4c45-8847-1da915c0bb04)

```text
▼C1
Loodhydrogeenarsenaat
082-011-00-0
232-064-2
7784-40-9
Butaan met ≥ 0,1 % butadieen (203-450-8) [1]
601-004-01-8
203-448-7 [1]
106-97-8 [1]
C ►M5 — ◄
Isobutaan met ≥ 0,1 % butadieen (203-450-8) [2]
200-857-2 [2]
75-28-5 [2]
1,3-butadieen; buta-1,3-dieen
601-013-00-X
203-450-8
106-99-0
D
Benzeen
601-020-00-8
```

### eu-reach-regulation-1907-2006 p-68ce7d4b9541d89bf537a728 (context by lk-f52c9128-6e8d-4c45-8847-1da915c0bb04, lk-f52c9128-6e8d-4c45-8847-1da915c0bb07)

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

### eu-reach-regulation-1907-2006 p-8cca7611dc25f0337878d39b (cited by lk-f52c9128-6e8d-4c45-8847-1da915c0bb04, lk-f52c9128-6e8d-4c45-8847-1da915c0bb07)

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

### eu-reach-regulation-1907-2006 p-060a4a4a72f8f00eeb732569 (context by lk-f52c9128-6e8d-4c45-8847-1da915c0bb04, lk-f52c9128-6e8d-4c45-8847-1da915c0bb07)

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

### eu-reach-regulation-1907-2006 p-1d69d2e9076448b9fdbbce4a (context by lk-f52c9128-6e8d-4c45-8847-1da915c0bb04)

```text
14 juni 2023 voor vormen van gebruik in:
— de primaire verpakking van geneesmiddelen die onder Verordening (EG) nr. 726/2004, Richtlijn 2001/82/EG en/of Richtlijn 2001/83/EG vallen;
— mengsels met een DBP-gehalte van 0,1 gewichtsprocent of meer en minder dan 0,3 gewichtsprocent.
a) 21 februari 2015**
b) In afwijking van het bepaalde in punt a):
14 december 2024 voor vormen van gebruik in:
— de primaire verpakking van geneesmiddelen die onder Verordening (EG) nr. 726/2004, Richtlijn 2001/82/EG en/of Richtlijn 2001/83/EG vallen;
— mengsels met een DBP-gehalte van 0,1 gewichtsprocent of meer en minder dan 0,3 gewichtsprocent.
—
—
7.
Diisobutylftalaat
(DIBP)
EG-nr.: 201-553-2
CAS-nr.: 84-69-5
Giftig voor de voortplanting
(categorie 1B)
Hormoonontregelende eigenschappen (artikel 57, punt f) — gezondheid van de mens)
a) 21 augustus 2013*
b) In afwijking van het bepaalde in punt a):
```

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

### eu-reach-regulation-1907-2006 p-32d749ff62005a73ad427020 (cited by lk-f52c9128-6e8d-4c45-8847-1da915c0bb07)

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

### eu-reach-regulation-1907-2006 p-f29fffdd246ff3ce5bafc743 (context by lk-f52c9128-6e8d-4c45-8847-1da915c0bb07)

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

