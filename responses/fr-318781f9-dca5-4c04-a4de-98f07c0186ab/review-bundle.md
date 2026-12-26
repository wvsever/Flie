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
  "seconds": 17.8,
  "detail": "run by the remote factory executor at fb40c26d15f56871ca0b797d6a73f5a5fe3d2b1a"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 10.4,
  "detail": "run by the remote factory executor at fb40c26d15f56871ca0b797d6a73f5a5fe3d2b1a"
 }
]
```

## lk-e69b5b08-7c94-4d96-b9e5-4fd963ef5007

- inputSha256: `988add5c393fa13dfbd5ca1bcf56819e52e9cb04d5fa91db369b6955c68d19f6`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-78eabc3c9c249102542f8d2e (context), eu-clp-regulation-1272-2008/p-278f2f9bc1ffc1fc8aeb3b1c (cited), eu-clp-regulation-1272-2008/p-a5da1ef971fb17cf8841a5d9 (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e69b5b08-7c94-4d96-b9e5-4fd963ef5007","kind":"definition","title":"CLP Annex I 4.1.1.1: acute aquatic toxicity","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-278f2f9bc1ffc1fc8aeb3b1c","quote":"Onder „acute aquatische toxiciteit” wordt verstaan de intrinsieke eigenschap van een stof om bij korte aquatische blootstelling schade aan een waterorganisme te berokkenen."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"►M2 | VERORDENING (EU) nr. 286/2011 van de Commissie van 10 maart 2011 | L 83 | 1 | 30.3.2011"}],"actor":{"text":"Safety professional recording environmental hazards.","evidenceIds":["e1"]},"action":{"text":"Recognise acute aquatic toxicity as intrinsic short-exposure harm to aquatic organisms.","evidenceIds":["e1"]},"limitations":["Not a discharge limit or permission to release a substance.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e2","e3"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The quoted wording of Annex I, point 4.1.1.1(a), comes from Regulation (EU) No 286/2011 (M2, published 30 March 2011). The start clause of this act is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-e69b5b0d-7c94-4d96-b9e5-4fd963ef500c

- inputSha256: `a6941cba89b0f9d4621882180e73a96fdcaec88f3724871167dad1eac99c1cce`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-38ebcd2024b08b45db52df28 (context), eu-clp-regulation-1272-2008/p-9c950b060ede42e4f8eccea9 (cited), eu-clp-regulation-1272-2008/p-ac73333b91d61249bc65f767 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e69b5b0d-7c94-4d96-b9e5-4fd963ef500c","kind":"obligation","title":"CLP Annex I 4.2.4.1: environmental endocrine disruption labels","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-9c950b060ede42e4f8eccea9","quote":"Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse (Hormoonontregeling met gevolgen voor het milieu) voldoen, worden de in tabel 4.2.3 vermelde etiketteringselementen gebruikt."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-9c950b060ede42e4f8eccea9","quote":"Uiterlijk vanaf 1 mei 2025 worden stoffen overeenkomstig punt 4.2.4.1 geëtiketteerd."},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-9c950b060ede42e4f8eccea9","quote":"Stoffen die vóór 1 mei 2025 in de handel zijn gebracht, hoeven echter tot 1 november 2026 niet te worden geëtiketteerd overeenkomstig punt 4.2.4.1."},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-9c950b060ede42e4f8eccea9","quote":"Uiterlijk vanaf 1 mei 2026 worden mengsels overeenkomstig punt 4.2.4.1 geëtiketteerd."},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-9c950b060ede42e4f8eccea9","quote":"Mengsels die vóór 1 mei 2026 in de handel zijn gebracht, hoeven echter tot 1 mei 2028 niet te worden geëtiketteerd overeenkomstig punt 4.2.4.1."}],"actor":{"text":"Supplier responsible for hazard communication.","evidenceIds":["e1"]},"action":{"text":"Use applicable table 4.2.3 label elements for classified substances and mixtures.","evidenceIds":["e1"]},"timing":[{"text":"Substances: labelled this way from 1 May 2025 at the latest; substances placed on the market before 1 May 2025 need not be labelled this way until 1 November 2026.","evidenceIds":["e2","e3"]},{"text":"Mixtures: labelled this way from 1 May 2026 at the latest; mixtures placed on the market before 1 May 2026 need not be labelled this way until 1 May 2028.","evidenceIds":["e4","e5"]}],"limitations":["Verify transition dates and supplier evidence.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-05-01","evidenceIds":["e4","e2"],"note":"Annex I, point 4.2.4.3, of Regulation (EC) No 1272/2008: mixtures are labelled this way from 1 May 2026 at the latest. For substances the day is 1 May 2025 (point 4.2.4.2); the later of the two is used. The exemption for substances already on the market before 1 May 2025 ended on 1 November 2026; the one for mixtures on the market before 1 May 2026 runs until 1 May 2028. Section 4.2 was inserted by Delegated Regulation (EU) 2023/707 (M32), so voluntary earlier use is possible."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-e69b5b11-7c94-4d96-b9e5-4fd963ef5010

- inputSha256: `736acd3131eb2035160e8a8f62f38093a22c2535cea9213a9d135f736ed6154c`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-6897d85eed5ceb3f05afce46 (context), eu-clp-regulation-1272-2008/p-c068a7f1465d4125135a13c5 (cited), eu-clp-regulation-1272-2008/p-7e29e119da830b4f9823cda8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e69b5b11-7c94-4d96-b9e5-4fd963ef5010","kind":"obligation","title":"CLP Annex I 4.3.4.1: PBT and vPvB label elements","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c068a7f1465d4125135a13c5","quote":"Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 4.3.1 vermelde etiketteringselementen gebruikt."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c068a7f1465d4125135a13c5","quote":"Uiterlijk vanaf 1 mei 2025 worden stoffen overeenkomstig punt 4.3.4.1 geëtiketteerd."},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c068a7f1465d4125135a13c5","quote":"Stoffen die vóór 1 mei 2025 in de handel zijn gebracht, hoeven echter tot 1 november 2026 niet te worden geëtiketteerd overeenkomstig punt 4.3.4.1."},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c068a7f1465d4125135a13c5","quote":"Uiterlijk vanaf 1 mei 2026 worden mengsels overeenkomstig punt 4.3.4.1 geëtiketteerd."},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c068a7f1465d4125135a13c5","quote":"Mengsels die vóór 1 mei 2026 in de handel zijn gebracht, hoeven echter tot 1 mei 2028 niet te worden geëtiketteerd overeenkomstig punt 4.3.4.1."}],"actor":{"text":"Supplier responsible for hazard communication.","evidenceIds":["e1"]},"action":{"text":"Use applicable table 4.3.1 label elements.","evidenceIds":["e1"]},"timing":[{"text":"Substances: labelled this way from 1 May 2025 at the latest; substances placed on the market before 1 May 2025 need not be labelled this way until 1 November 2026.","evidenceIds":["e2","e3"]},{"text":"Mixtures: labelled this way from 1 May 2026 at the latest; mixtures placed on the market before 1 May 2026 need not be labelled this way until 1 May 2028.","evidenceIds":["e4","e5"]}],"limitations":["Check effective dates and current classification.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-05-01","evidenceIds":["e4","e2"],"note":"Annex I, point 4.3.4.3, of Regulation (EC) No 1272/2008: mixtures are labelled this way from 1 May 2026 at the latest. For substances the day is 1 May 2025 (point 4.3.4.2); the later of the two is used. The exemption for substances already on the market before 1 May 2025 ended on 1 November 2026; the one for mixtures on the market before 1 May 2026 runs until 1 May 2028. Section 4.3 was inserted by Delegated Regulation (EU) 2023/707 (M32), so voluntary earlier use is possible. The Dutch hazard statements in table 4.3.1 were corrected in the Official Journal of 18 November 2024 (C15), before this day."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-e69b5b15-7c94-4d96-b9e5-4fd963ef5014

- inputSha256: `e55185647dcb5d1f90feb791bfdd193d2633143e2e07b7a963aef8247bae0276`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-7b78ec5238529ccc199054db (context), eu-clp-regulation-1272-2008/p-bb86ebb53a2fbf949d5983c7 (cited), eu-clp-regulation-1272-2008/p-106f9f5a605d16125a55633d (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (cited), eu-clp-regulation-1272-2008/p-a18ed797936fc5af00a04180 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e69b5b15-7c94-4d96-b9e5-4fd963ef5014","kind":"reference","title":"CLP Annex II Part 1: supplementary hazard statement scope","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-bb86ebb53a2fbf949d5983c7","quote":"De aanduidingen in de punten 1.1 en 1.2 worden overeenkomstig artikel 25, lid 1, toegekend aan stoffen en mengsels die vanwege materiële, gezondheids- of milieugevaren worden ingedeeld."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-405a94abb1020db31e984abe","quote":"►M19 | VERORDENING (EU) 2019/521 VAN DE COMMISSIE van 27 maart 2019 | L 86 | 1 | 28.3.2019"}],"actor":{"text":"Supplier responsible for labels.","evidenceIds":["e1"]},"action":{"text":"Consult the specified supplementary hazard information under Article 25(1).","evidenceIds":["e1"]},"limitations":["Read complete Annex II and current application dates; no independent classification.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e2","e3"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The quoted sentence of Annex II, Part 1, is original text (mark B), as is Art. 25(1), but it points to the lists in points 1.1 and 1.2, and the list in point 1.1 has its present form from Regulation (EU) 2019/521 (M19, published 28 March 2019). The start clause of this act is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-e69b5b16-7c94-4d96-b9e5-4fd963ef5015

- inputSha256: `2598665797fd2445616064c82f4c0262c8e26370be7f77ebd62093dbba46d1db`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-bb86ebb53a2fbf949d5983c7 (context), eu-clp-regulation-1272-2008/p-106f9f5a605d16125a55633d (cited), eu-clp-regulation-1272-2008/p-ffc0f3590158c7e51d0f438d (context), eu-clp-regulation-1272-2008/p-a9868fb69f7516fdea69d605 (context), eu-clp-regulation-1272-2008/p-999d4913b9797b9ff332b9ae (cited), eu-clp-regulation-1272-2008/p-16b522b7b7ce0d12b6b758a8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e69b5b16-7c94-4d96-b9e5-4fd963ef5015","kind":"reference","title":"CLP Annex II 1.2.4: EUH066 skin warning","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-106f9f5a605d16125a55633d","quote":"Herhaalde blootstelling kan een droge of een gebarsten huid veroorzaken"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-999d4913b9797b9ff332b9ae","quote":"De titels II, III en IV zijn voor stoffen van toepassing met ingang van 1 december 2010 en voor mengsels met ingang van 1 juni 2015."}],"actor":{"text":"Safety professional recording supplier label warnings.","evidenceIds":["e1"]},"action":{"text":"Preserve EUH066 supplementary skin warning where assigned by supplier.","evidenceIds":["e1"]},"limitations":["Consult full applicability criteria and SDS.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e2"],"note":"Day from which Title III (labelling) of Regulation (EC) No 1272/2008 applied to mixtures as well as substances (Art. 62); for substances it already applied from 1 December 2010. Annex II, point 1.2.4, supplies the statement to which Art. 25(1), in Title III, refers. The quoted text is original (mark B) in the archived consolidated version. The skin irritation criteria to which point 1.2.4 also refers were reworded later; this record does not state them."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-e69b5b1f-7c94-4d96-b9e5-4fd963ef501e

- inputSha256: `3284e0ae1082c7ff14de682da6400cfc828753c105699a2a2debf544a22bf244`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-b469c6ed6ddff88836564fd9 (context), eu-clp-regulation-1272-2008/p-fff14ff085951ee329b2d473 (cited), eu-clp-regulation-1272-2008/p-6175e4918db0aae39a98f2b5 (context), eu-clp-regulation-1272-2008/p-a9868fb69f7516fdea69d605 (context), eu-clp-regulation-1272-2008/p-999d4913b9797b9ff332b9ae (cited), eu-clp-regulation-1272-2008/p-16b522b7b7ce0d12b6b758a8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e69b5b1f-7c94-4d96-b9e5-4fd963ef501e","kind":"reference","title":"CLP Annex III: Dutch lead warning wording","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-fff14ff085951ee329b2d473","quote":"Bevat lood. Mag niet worden gebruikt voor voorwerpen waarin kinderen kunnen bijten of waaraan kinderen kunnen zuigen. Let op! Bevat lood."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-999d4913b9797b9ff332b9ae","quote":"De titels II, III en IV zijn voor stoffen van toepassing met ingang van 1 december 2010 en voor mengsels met ingang van 1 juni 2015."}],"actor":{"text":"Supplier or safety professional recording official supplementary label wording.","evidenceIds":["e1"]},"action":{"text":"Locate Dutch lead warning formulations; retain correct statement variant for the supplier's label.","evidenceIds":["e1"]},"limitations":["Annex III translation table; apply Annex II 2.1 conditions separately.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e2"],"note":"Day from which Title III (labelling) of Regulation (EC) No 1272/2008 applied to mixtures as well as substances (Art. 62); for substances it already applied from 1 December 2010. The statements EUH201 and EUH201A are for mixtures. The quoted Dutch line of Annex III, part 3, is original text (mark B); the marks M2 in that row show only something taken out next to it."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-e69b5b20-7c94-4d96-b9e5-4fd963ef501f

- inputSha256: `26803894a130df6d078b22808754d82eadcb0b0b1106c80d9723fd0a9eb4a655`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-fff14ff085951ee329b2d473 (context), eu-clp-regulation-1272-2008/p-6175e4918db0aae39a98f2b5 (cited), eu-clp-regulation-1272-2008/p-38794e193aacf59316b6e429 (context), eu-clp-regulation-1272-2008/p-a9868fb69f7516fdea69d605 (context), eu-clp-regulation-1272-2008/p-999d4913b9797b9ff332b9ae (cited), eu-clp-regulation-1272-2008/p-16b522b7b7ce0d12b6b758a8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e69b5b20-7c94-4d96-b9e5-4fd963ef501f","kind":"reference","title":"CLP Annex III: French cyanoacrylate warning wording","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-6175e4918db0aae39a98f2b5","quote":"Cyanoacrylate. Danger. Colle à la peau et aux yeux en quelques secondes. À conserver hors de portée des enfants."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-999d4913b9797b9ff332b9ae","quote":"De titels II, III en IV zijn voor stoffen van toepassing met ingang van 1 december 2010 en voor mengsels met ingang van 1 juni 2015."}],"actor":{"text":"Supplier or safety professional recording official supplementary label wording.","evidenceIds":["e1"]},"action":{"text":"Locate the official French cyanoacrylate warning wording.","evidenceIds":["e1"]},"limitations":["Use language rules and Annex II 2.2; do not independently generate a substitute label.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e2"],"note":"Day from which Title III (labelling) of Regulation (EC) No 1272/2008 applied to mixtures as well as substances (Art. 62); for substances it already applied from 1 December 2010. Statement EUH202 is for mixtures. The quoted French line of Annex III, part 3, is original text (mark B) in the archived consolidated version."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-e69b5b21-7c94-4d96-b9e5-4fd963ef5020

- inputSha256: `e68fb05d36c6ec71af4435e5ea9dfa3ab1d1d51f98fc88d72f5dbd8218dfb89e`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-0d8087c1851dfc3386961632 (context), eu-clp-regulation-1272-2008/p-3c19dad646279121077cda98 (cited), eu-clp-regulation-1272-2008/p-017c1742d269b2140b8e8841 (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e69b5b21-7c94-4d96-b9e5-4fd963ef5020","kind":"reference","title":"CLP Annex IV: P251 aerosol precaution","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-3c19dad646279121077cda98","quote":"Ook na gebruik niet doorboren of verbranden."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"►M4 | VERORDENING (EU) Nr. 487/2013 VAN DE COMMISSIE van 8 mei 2013 | L 149 | 1 | 1.6.2013"}],"actor":{"text":"Safety professional recording supplier precautionary statements.","evidenceIds":["e1"]},"action":{"text":"Preserve applicable P251 warning for aerosols.","evidenceIds":["e1"]},"limitations":["Reference to official wording; not independent assignment of statements.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e2","e3"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The quoted row P251 of Annex IV, part 1, comes from Regulation (EU) No 487/2013 (M4, published 1 June 2013). The start clause of this act is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-e69b5b22-7c94-4d96-b9e5-4fd963ef5021

- inputSha256: `f6958cc40265b013684dcf09bda7cb6aee9b7c2df1fdda507a34efe5f5a40825`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-1b918ac944b9370e7e20fa24 (context), eu-clp-regulation-1272-2008/p-7c946bf293af6800b68d8551 (cited), eu-clp-regulation-1272-2008/p-ca1832bf6e0daeaaa5becd1f (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e69b5b22-7c94-4d96-b9e5-4fd963ef5021","kind":"reference","title":"CLP Annex IV: P211 aerosol precaution","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-7c946bf293af6800b68d8551","quote":"Niet in open vuur of op andere ontstekingsbronnen spuiten."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"►M4 | VERORDENING (EU) Nr. 487/2013 VAN DE COMMISSIE van 8 mei 2013 | L 149 | 1 | 1.6.2013"}],"actor":{"text":"Safety professional recording supplier precautionary statements.","evidenceIds":["e1"]},"action":{"text":"Preserve applicable P211 warning.","evidenceIds":["e1"]},"limitations":["Check assigned category and supplier label.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e2","e3"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The quoted row P211 of Annex IV, part 1, comes from Regulation (EU) No 487/2013 (M4, published 1 June 2013). The start clause of this act is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-e69b5b23-7c94-4d96-b9e5-4fd963ef5022

- inputSha256: `9278730367ab66870d7e2af5c60744362bc78b0041a75da4ddf3e5ecd7eb1c7f`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-7c946bf293af6800b68d8551 (context), eu-clp-regulation-1272-2008/p-ca1832bf6e0daeaaa5becd1f (cited), eu-clp-regulation-1272-2008/p-0d8087c1851dfc3386961632 (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e69b5b23-7c94-4d96-b9e5-4fd963ef5022","kind":"reference","title":"CLP Annex IV: P223 water-contact precaution","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-ca1832bf6e0daeaaa5becd1f","quote":"Contact met water vermijden."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"►M12 | VERORDENING (EU) 2016/918 VAN DE COMMISSIE van 19 mei 2016 | L 156 | 1 | 14.6.2016"}],"actor":{"text":"Safety professional recording supplier precautionary statements.","evidenceIds":["e1"]},"action":{"text":"Preserve applicable P223 warning where assigned.","evidenceIds":["e1"]},"limitations":["Read selection conditions and SDS; no chemical test or handling procedure inferred.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e2","e3"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The quoted row P223 of Annex IV, part 1, comes from Regulation (EU) 2016/918 (M12, published 14 June 2016). The start clause of this act is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-e69b5b24-7c94-4d96-b9e5-4fd963ef5023

- inputSha256: `45f2f76af2911098f8871dd15ad67e04c649fcd9df3882890c7b68d07b9b81dc`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-3c19dad646279121077cda98 (context), eu-clp-regulation-1272-2008/p-017c1742d269b2140b8e8841 (cited), eu-clp-regulation-1272-2008/p-d0f6b1d98a007ff485762545 (context), eu-clp-regulation-1272-2008/p-a9868fb69f7516fdea69d605 (context), eu-clp-regulation-1272-2008/p-999d4913b9797b9ff332b9ae (cited), eu-clp-regulation-1272-2008/p-16b522b7b7ce0d12b6b758a8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e69b5b24-7c94-4d96-b9e5-4fd963ef5023","kind":"reference","title":"CLP Annex IV: P270 hygiene precaution","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-017c1742d269b2140b8e8841","quote":"Niet eten, drinken of roken tijdens het gebruik van dit product."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-999d4913b9797b9ff332b9ae","quote":"De titels II, III en IV zijn voor stoffen van toepassing met ingang van 1 december 2010 en voor mengsels met ingang van 1 juni 2015."}],"actor":{"text":"Safety professional recording supplier precautionary statements.","evidenceIds":["e1"]},"action":{"text":"Preserve applicable P270 hygiene warning.","evidenceIds":["e1"]},"limitations":["Do not replace site risk assessment with label wording alone.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e2"],"note":"Day from which Title III (labelling) of Regulation (EC) No 1272/2008 applied to mixtures as well as substances (Art. 62); for substances it already applied from 1 December 2010. Annex IV holds the precautionary statements to which Art. 22, in Title III, refers. The quoted row P270 is original text (mark B) in the archived consolidated version."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-e69b5b25-7c94-4d96-b9e5-4fd963ef5024

- inputSha256: `24f2cd5fe79adfe5b2d5ecf82e85f1f1a4076a085e95763ec6ab905604ea737b`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-d0f6b1d98a007ff485762545 (context), eu-clp-regulation-1272-2008/p-4e0cb3aaa7e42c5d94519f43 (cited), eu-clp-regulation-1272-2008/p-8059c4014a72371ac2c05d87 (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (cited), eu-clp-regulation-1272-2008/p-a18ed797936fc5af00a04180 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e69b5b25-7c94-4d96-b9e5-4fd963ef5024","kind":"reference","title":"CLP Annex IV: supplier specification of protective equipment","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-4e0cb3aaa7e42c5d94519f43","quote":"beschermende handschoenen/kleding en oog-/gelaatsbescherming specificeren. De fabrikant/leverancier kan in voorkomend geval het soort bescherming nader specificeren."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-405a94abb1020db31e984abe","quote":"►M19 | VERORDENING (EU) 2019/521 VAN DE COMMISSIE van 27 maart 2019 | L 86 | 1 | 28.3.2019"}],"actor":{"text":"Supplier selecting applicable protective-equipment precaution for skin corrosion.","evidenceIds":["e1"]},"action":{"text":"Specify the applicable protective equipment in the label context.","evidenceIds":["e1"]},"limitations":["Consult complete table and SDS; PPE selection at work requires competent risk assessment.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e2","e3"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The quoted part of row P280 of Annex IV, part 1 (skin corrosion), comes from Regulation (EU) 2019/521 (M19, published 28 March 2019). The start clause of this act is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-e69b5b27-7c94-4d96-b9e5-4fd963ef5026

- inputSha256: `61f178217a433ce32ead586172624a96268b437e7e22e48fcba9ab86f532a047`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-67f46975c306a76f96a25d43 (context), eu-clp-regulation-1272-2008/p-7087a1f822f460abb6f42631 (cited), eu-clp-regulation-1272-2008/p-a0b3355eee7dfeec6b5a7846 (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e69b5b27-7c94-4d96-b9e5-4fd963ef5026","kind":"reference","title":"CLP Annex IV: P310 emergency advice source","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-7087a1f822f460abb6f42631","quote":"De fabrikant/leverancier moet een geschikte bron van spoedeisend medisch advies specificeren."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"►M4 | VERORDENING (EU) Nr. 487/2013 VAN DE COMMISSIE van 8 mei 2013 | L 149 | 1 | 1.6.2013"}],"actor":{"text":"Supplier selecting the applicable P310 emergency advice statement.","evidenceIds":["e1"]},"action":{"text":"Specify suitable emergency medical advice source for the selected statement.","evidenceIds":["e1"]},"limitations":["Consult full applicable table, SDS and local emergency arrangements.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e2","e3"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The quoted row P310 of Annex IV, part 1, comes from Regulation (EU) No 487/2013 (M4, published 1 June 2013). The start clause of this act is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56

- inputSha256: `38bd20572066ea2510f179fdaa98b0bd3009ad05b5ba0605c66b0998daf46087`
- dependencyDigests: `{"lk-b35272e3-2f28-42e6-9992-e1d41796d4b3": "b49e9e9c448caddf18d21300aff655c5d09aab78fb787ce4c6b3fb0d6afdef6b", "lk-f5f2c746-fa6a-48d0-97b0-02ea5da6f597": "00aeb6beb337e94d82fe2a7e30ffd481f853569f2c902c7eff0533c14e0cbbf1"}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-34fc72a794ef32b0eb20e226 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-7f3ee4ef34cf42ca67fcc971 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-4cb2de3a3e14936a67e2471e (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-a2544eca13cd09b72fab724f (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-3f4ff264ea5735b07ab2361b (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-5997df877459836bd079ce46 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-ae9918abe3a303bb68aa618a (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-b3f67cdee910d8691a07e614 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-39779a8500c38b2897914121 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-2d464084862f2c296fc92d1b (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-eca84831ece0a920659eb2c4 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-57adbe842b691d31d3ebb11a (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-9b814a6366796b4627e7fb4f (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-03288790f59fac47d915894f (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-85cf009726543395cffa4a18 (context), flemish-dabm-decree-1995/p-e928c9f19b3a897496966bce (context), flemish-dabm-decree-1995/p-77dfa1b9752c21bcd7357a64 (cited), flemish-dabm-decree-1995/p-e4a4d481b0eb47d8cf9f8d15 (context), flemish-vlarema-2012/p-2f2263cf8b0863d7091434ac (context), flemish-vlarema-2012/p-887ef9ee5f3af76f8174bb5e (cited), flemish-vlarema-2012/p-5ce9bb5596f7135d25bb54a3 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-719608b09d9c15d0d8e33506 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-7a3b7d9c4ceabaf187d71e15 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-4c9897f575ba170c8670cff4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56","kind":"obligation","title":"Omgevingshandhavingsbesluit annex 1, art. 24 (versions from 1 April and 23 July 2026): it is an administrative infringement for a waste producer included in OVAM's annual selection (VLAREMA art. 7.3.1.1) not to report on the waste produced in the previous calendar year, or for a raw-material producer that does not operate a licensed waste-processing installation not to report on the raw materials produced in the previous calendar year (VLAREMA art. 7.3.1.2, § 1)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7f3ee4ef34cf42ca67fcc971","versionStart":"2026-07-23","quote":"ART 24. (vanaf 2026-07-23)"},{"id":"e2","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7f3ee4ef34cf42ca67fcc971","versionStart":"2026-07-23","quote":"Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, wordt beschouwd als een inbreuk:"},{"id":"e3","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-3f4ff264ea5735b07ab2361b","versionStart":"2026-07-23","quote":"7.3.1.2, § 1 | De afvalstoffenproducenten die zijn opgenomen in de selectie, vermeld in artikel 7.3.1.1, eerste lid, brengen verslag uit over de afvalstoffen die in het vorige kalenderjaar geproduceerd zijn. De grondstoffenproducenten die geen vergunde inrichting uitbaten voor de verwerking van afvalstoffen, brengen verslag uit over de grondstoffen die in het vorige kalenderjaar geproduceerd zijn."},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-b3f67cdee910d8691a07e614","versionStart":"2026-04-01","quote":"Art. 24. Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, wordt beschouwd als een inbreuk:"},{"id":"e5","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-eca84831ece0a920659eb2c4","versionStart":"2026-04-01","quote":"7.3.1.2, § 1 | De afvalstoffenproducenten die zijn opgenomen in de selectie, vermeld in artikel 7.3.1.1, eerste lid, brengen verslag uit over de afvalstoffen die in het vorige kalenderjaar geproduceerd zijn. De grondstoffenproducenten die geen vergunde inrichting uitbaten voor de verwerking van afvalstoffen, brengen verslag uit over de grondstoffen die in het vorige kalenderjaar geproduceerd zijn."},{"id":"e6","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-03288790f59fac47d915894f","versionStart":"2026-04-01","quote":"De lijst van inbreuken in het kader van milieuhandhaving, vermeld in artikel 16.6.6, §1, van het decreet van 5 april 1995, is opgenomen in bijlage 1, die bij dit besluit is gevoegd."},{"id":"e7","sourceId":"flemish-dabm-decree-1995","passageId":"p-77dfa1b9752c21bcd7357a64","versionStart":"2026-04-01","quote":"§2. De inbreuken, vermeld in paragraaf 1, eerste lid, worden gesanctioneerd met een bestuurlijke geldboete van 50 euro tot 400.000 euro."},{"id":"e8","sourceId":"flemish-vlarema-2012","passageId":"p-887ef9ee5f3af76f8174bb5e","versionId":"1191504","versionStart":"2012-06-01","quote":"De OVAM maakt jaarlijks op basis van statistische criteria een selectie van afvalstoffenproducenten van bedrijfsafvalstoffen en van grondstoffenproducenten om gegevens te verzamelen over de productie van bedrijfsafvalstoffen en grondstoffen."},{"id":"e9","sourceId":"flemish-vlarema-2012","passageId":"p-887ef9ee5f3af76f8174bb5e","versionId":"1191504","versionStart":"2012-06-01","quote":"De OVAM publiceert de lijst van de selectie, vermeld in het eerste lid, op haar website uiterlijk op 31 december van het jaar dat voorafgaat aan het jaar waarin de rapporteringsplicht van toepassing is."},{"id":"e10","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"De volgende regelgevende teksten treden in werking op 1 april 2026:"},{"id":"e11","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"3° dit besluit, met uitzondering van artikel 18, dat in werking treedt op de dag die volgt op de bekendmaking ervan in het Belgisch Staatsblad."}],"actor":{"text":"Producers of business waste included in OVAM's selection under VLAREMA art. 7.3.1.1, first paragraph; raw-material producers that do not operate a licensed waste-processing installation.","evidenceIds":["e3","e8"]},"action":{"text":"Failing to report on the waste (or, for those raw-material producers, the raw materials) produced in the previous calendar year, as required by VLAREMA art. 7.3.1.2, § 1, is listed as an administrative infringement.","evidenceIds":["e2","e3","e5","e6"]},"conditions":[{"text":"For waste producers: inclusion in the selection that OVAM makes each year on statistical criteria and publishes on its website by 31 December of the year before the reporting year.","evidenceIds":["e3","e8","e9"]}],"timing":[{"text":"The report covers the previous calendar year.","evidenceIds":["e3"]},{"text":"The row has the same wording in the annex 1, art. 24 version from 1 April 2026 and in the version from 23 July 2026.","evidenceIds":["e1","e3","e4","e5"]}],"quantities":[{"text":"Listed infringements are sanctioned with an administrative fine of EUR 50 to 400,000 (DABM art. 16.6.6, § 2).","evidenceIds":["e6","e7"]}],"limitations":["Successor of lk-32b7c52c-c59e-4f59-8800-471756cac39b (split in LR5 improvement 2026-12-17): covers only the annex 1, art. 24 row for VLAREMA art. 7.3.1.2, § 1.. Data on simple request (art. 7.1.3) is in lk-2bc9e849-2d4b-4925-ba68-f8aaf4a91d4c; change notices of registered actors in lk-0b6b381a-d7d0-4f1b-99f1-1fb2aabe2be9.","The second sentence of the row (raw-material producers) does not itself refer to the selection; VLAREMA art. 7.3.1.1 says OVAM selects producers of business waste and of raw materials, so whether a raw-material producer outside the selection must report is not settled by the row and was not analysed. The reporting date and the content of the report (VLAREMA art. 7.3.1.2, §§ 2-3 and following articles) are not part of the listed row; see lk-f5f2c746-fa6a-48d0-97b0-02ea5da6f597. VLAREMA arts. 7.3.1.1 (version from 1 June 2012) and 7.3.1.2 (version from 8 April 2024) are the archived versions and are not mentioned in the VLAREMA amending decree of 5 June 2026.","Annex 1 lists provisions whose breach 'wordt beschouwd als een inbreuk' (an administrative infringement under DABM art. 16.6.6, with Omgevingshandhavingsbesluit art. 5); DABM art. 16.6.6, § 2 sets the administrative fine range of EUR 50 to 400,000 (record lk-b35272e3-2f28-42e6-9992-e1d41796d4b3). The annex sets no amount per row. A provision that is not on the list is not thereby lawful or unpunished: other breaches of environmental rules can be offences (misdrijven) under DABM title XVI, which were not researched here.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). Annex 1, art. 24 is archived in a version from 1 April 2026 (inside 'BIJLAGE 1 (vanaf 2026-04-01)') and in a version headed 'ART 24. (vanaf 2026-07-23)'; the cited row has the same wording in both. The later annex versions in the archive (from 3 November and 11 December 2026) do not contain art. 24. The authentic Gazette text, corrections and amendments after the archive date were not verified.","LR5 improvement 2026-12-17: created as an atomic successor of lk-32b7c52c-c59e-4f59-8800-471756cac39b after two blind Opus initial reviews (run-lr5-opus-w24-85c2-a and -b) found the original compound; both annex versions are now cited and the raw-material sentence of the row, omitted before, is stated.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-32b7c52c-c59e-4f59-8800-471756cac39b","evidenceIds":["e2","e3"],"note":"Atomic successor: annex 1, art. 24 row for VLAREMA art. 7.3.1.2, § 1."},{"type":"DEPENDS_ON","target":"lk-b35272e3-2f28-42e6-9992-e1d41796d4b3","evidenceIds":["e6","e7"],"note":"Infringement regime and fine range of DABM art. 16.6.6, §§ 1-2 (EUR 50 to 400,000) with Omgevingshandhavingsbesluit art. 5, recorded in that record."},{"type":"DEPENDS_ON","target":"lk-f5f2c746-fa6a-48d0-97b0-02ea5da6f597","evidenceIds":["e8","e9"],"note":"OVAM selection (VLAREMA art. 7.3.1.1) and report content recorded in that record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-01","evidenceIds":["e1","e3","e4","e5","e6","e7","e10","e11"],"note":"Art. 25 of the Flemish Government decree of 23 May 2025 (Omgevingshandhavingsbesluit) brings the decree, with annex 1, into force on 1 April 2026. The row for VLAREMA art. 7.3.1.2, § 1 is in the annex version of that day and, in the same words, in the version of art. 24 from 23 July 2026. That is the latest version of art. 24 in the archive, so it is the one for today and, as far as archived, for 1 January 2027. The fine range of DABM art. 16.6.6, § 2 also starts on 1 April 2026. The duty to report is older (VLAREMA art. 7.3.1.2, archived from 8 April 2024); how breaches before 1 April 2026 were punished is not covered."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-clp-regulation-1272-2008 p-78eabc3c9c249102542f8d2e (context by lk-e69b5b08-7c94-4d96-b9e5-4fd963ef5007)

```text
Algemene concentratiegrenzen voor als hormoonontregelaar met gevolgen voor de menselijke gezondheid ingedeelde bestanddelen van een mengsel waarbij het mengsel wordt ingedeeld
Bestanddeel ingedeeld als: | Algemene concentratiegrenzen waarbij het mengsel wordt ingedeeld als:
Hormoonontregelaar met gevolgen voor de menselijke gezondheid, categorie 1 | Hormoonontregelaar met gevolgen voor de menselijke gezondheid, categorie 2
Hormoonontregelaar met gevolgen voor de menselijke gezondheid, categorie 1 | ≥ 0,1 %
Hormoonontregelaar met gevolgen voor de menselijke gezondheid, categorie 2 | | ≥ 1 % [Noot 1]
Noot: de concentratiegrenzen in deze tabel zijn van toepassing op vaste stoffen en vloeistoffen (gewichtspercent) alsmede op gassen (volumepercent).
Noot 1: Als een hormoonontregelaar met gevolgen voor de menselijke gezondheid van categorie 2 in een concentratie ≥ 0,1 % in het mengsel aanwezig is, dan moet op aanvraag een veiligheidsinformatieblad voor het mengsel beschikbaar zijn.
3.11.3.2. Indeling van mengsels wanneer gegevens over het mengsel als geheel beschikbaar zijn
3.11.3.2.1. De indeling van mengsels wordt gebaseerd op de beschikbare testgegevens over de afzonderlijke bestanddelen van het mengsel, met gebruikmaking van de concentratiegrenzen voor de bestanddelen die als hormoonontregelaar met gevolgen voor de menselijke gezondheid zijn ingedeeld. Per geval kan worden overwogen testgegevens over het mengsel als geheel voor de indeling te gebruiken wanneer die een hormoonontregeling met gevolgen voor de menselijke gezondheid aantonen die niet uit de beoordeling op basis van de afzonderlijke bestanddelen blijkt. In dergelijke gevallen moet aangetoond zijn dat uit de testresultaten voor het mengsel als geheel een conclusie kan worden getrokken, rekening houdend met de dosis (concentratie) en andere factoren zoals duur, waarnemingen, gevoeligheid en statistische analyses van de testsystemen. Passende documentatie die de indeling onderbouwt, wordt bewaard en op verzoek ter beschikking gesteld om te worden bestudeerd.
3.11.3.3. Indeling van mengsels wanneer geen gegevens over het mengsel als geheel beschikbaar zijn: extrapolatieprincipes
3.11.3.3.1. Wanneer het mengsel zelf niet op hormoonontregeling met gevolgen voor de menselijke gezondheid is getest, maar wel voldoende gegevens over de afzonderlijke bestanddelen en over soortgelijke geteste mengsels beschikbaar zijn (waarvoor punt 3.11.3.2.1 geldt) om de gevaren van het mengsel adequaat te typeren, worden die gegevens gebruikt overeenkomstig de extrapolatiebeginselen in punt 1.1.3.
3.11.3.4. Toepassing in de tijd
Uiterlijk vanaf 1 mei 2026 worden mengsels op grond van de criteria van de punten 3.11.3.1, 3.11.3.2 en 3.11.3.3 ingedeeld.
Mengsels die vóór 1 mei 2026 in de handel zijn gebracht, hoeven echter tot 1 mei 2028 niet op grond van de criteria van de punten 3.11.3.1, 3.11.3.2 en 3.11.3.3 te worden ingedeeld.
3.11.4. Voorlichting over de gevaren
3.11.4.1. Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse (Hormoonontregeling met gevolgen voor de menselijke gezondheid) voldoen, worden de in tabel 3.11.3 vermelde etiketteringselementen gebruikt.
Tabel 3.11.3
Etiketteringselementen voor hormoonontregeling met gevolgen voor de menselijke gezondheid
Indeling | Categorie 1 | Categorie 2
Symbool/pictogram
```

### eu-clp-regulation-1272-2008 p-278f2f9bc1ffc1fc8aeb3b1c (cited by lk-e69b5b08-7c94-4d96-b9e5-4fd963ef5007)

```text
Signaalwoord | Gevaar | Waarschuwing
Gevarenaanduiding | EUH380: Kan hormoonontregeling bij de mens veroorzaken | EUH381: Wordt ervan verdacht hormoonontregeling bij de mens te veroorzaken
Veiligheidsaanbevelingen i.v.m. preventie | P201 P202 P263 P280 | P201 P202 P263 P280
Veiligheidsaanbevelingen i.v.m. reactie | P308 + P313 | P308 + P313
Veiligheidsaanbeveling i.v.m. opslag | P405 | P405
Veiligheidsaanbeveling i.v.m. verwijdering | P501 | P501
3.11.4.2. Toepassing in de tijd voor stoffen
Uiterlijk vanaf 1 mei 2025 worden stoffen overeenkomstig punt 3.11.4.1 geëtiketteerd.
Stoffen die vóór 1 mei 2025 in de handel zijn gebracht, hoeven echter tot 1 november 2026 niet te worden geëtiketteerd overeenkomstig punt 3.11.4.1.
3.11.4.3. Toepassing in de tijd voor mengsels
Uiterlijk vanaf 1 mei 2026 worden mengsels overeenkomstig punt 3.11.4.1 geëtiketteerd.
Mengsels die vóór 1 mei 2026 in de handel zijn gebracht, hoeven echter tot 1 mei 2028 niet te worden geëtiketteerd overeenkomstig punt 3.11.4.1.
▼M2
4. DEEL 4: MILIEUGEVAREN
4.1. Gevaar voor het aquatisch milieu
4.1.1. Definities en algemene overwegingen
4.1.1.1. Definities
a) Onder „acute aquatische toxiciteit” wordt verstaan de intrinsieke eigenschap van een stof om bij korte aquatische blootstelling schade aan een waterorganisme te berokkenen.
b) Onder „ ►M12 (acuut) gevaar op korte termijn ◄ ” wordt met het oog op de indeling verstaan het gevaar van een stof of mengsel als gevolg van de acute toxiciteit daarvan voor een organisme bij korte aquatische blootstelling aan die stof of dat mengsel.
c) Onder de „beschikbaarheid” van een stof wordt verstaan de mate waarin de stof een oplosbare of afsplitsbare vorm krijgt. Voor metalen is dit de mate waarin het metaalion van de metaalverbinding (M°) zich van de rest van de verbinding (het molecuul) kan losmaken.
```

### eu-clp-regulation-1272-2008 p-a5da1ef971fb17cf8841a5d9 (context by lk-e69b5b08-7c94-4d96-b9e5-4fd963ef5007; excerpt; retrieve the complete passage with source.passages)

```text
d) Onder „biobeschikbaarheid” (of „biologische beschikbaarheid”) wordt verstaan de mate waarin een stof door een organisme wordt opgenomen en zich in een deel van het organisme verspreidt. Dit is afhankelijk van de fysisch-chemische eigenschappen van de stof, de anatomie en fysiologie van het organisme, de farmacokinetiek en de blootstellingsroute. Beschikbaarheid is geen voorwaarde voor biobeschikbaarheid.
e) Onder „bioaccumulatie” wordt verstaan het nettoresultaat van de opname, transformatie en eliminatie van een stof in een organisme als gevolg van alle blootstellingsroutes (d.w.z. lucht, water, sediment/bodem en voedsel).
f) Onder „bioconcentratie” wordt verstaan het nettoresultaat van de opname, transformatie en eliminatie van een stof in een organisme als gevolg van blootstelling via water.
g) Onder „chronische aquatische toxiciteit” word verstaan de intrinsieke schadelijke eigenschap van een stof voor aquatische organismen bij aquatische blootstelling, vastgesteld in relatie tot de levenscyclus van het organisme.
h) Onder „afbraak” wordt verstaan de ontleding van organische moleculen in kleinere moleculen en uiteindelijk in koolstofdioxide, water en zouten.
i) Onder „ECx” wordt verstaan de effectconcentratie waarbij een respons van x % optreedt.
j) Onder „ ►M12 (chronisch) gevaar op lange termijn ◄ ” wordt met het oog op de indeling verstaan het gevaar van een stof of mengsel als gevolg van de chronische toxiciteit daarvan na langdurige blootstelling in het aquatisch milieu.
k) Onder „concentratie zonder waargenomen effecten” (NOEC = No Observed Effect Concentration) wordt verstaan de testconcentratie die direct onder de laagste geteste concentratie ligt waarbij een statistisch significant schadelijk effect optreedt. Bij de NOEC treedt geen statistisch significant schadelijk effect op in vergelijking met de controle.
4.1.1.2. Basiselementen
4.1.1.2.0. | ►M12 De gevarenklasse gevaar voor het aquatisch milieu is onderverdeeld in: — (acuut) aquatisch gevaar op korte termijn; — (chronisch) aquatisch gevaar op lange termijn. ◄
4.1.1.2.1. | De basiselementen voor de indeling voor aquatisch milieugevaar zijn: — acute aquatische toxiciteit; — chronische aquatische toxiciteit; — potentiële of feitelijke bioaccumulatie, en — (biotische of abiotische) afbraak van organische chemische stoffen.
4.1.1.2.2. | De gegevens worden bij voorkeur verkregen volgens de in artikel 8, lid 3, bedoelde gestandaardiseerde testmethoden. In de praktijk moeten ook met andere gestandaardiseerde testmethoden, zoals nationale methoden, verkregen gegevens worden gebruikt wanneer deze methoden gelijkwaardig worden geacht. Bij de indeling wordt rekening gehouden met de beschikbare valide gegevens die met niet-standaardmethoden of zonder testmethoden zijn verkregen, mits deze aan de voorschriften van punt 1 van bijlage XI bij Verordening (EG) nr. 1907/2006 voldoen. In het algemeen worden toxiciteitsgegevens voor zowel zoetwaterdieren als zeedieren beschouwd als geschikt voor gebruik bij de indeling, op voorwaarde dat de gebruikte testmethoden gelijkwaardig zijn. Wanneer dergelijke gegevens niet beschikbaar zijn, wordt de indeling gebaseerd op de beste beschikbare gegevens. Zie ook deel 1 van deze bijlage.
4.1.1.3. Andere overwegingen
4.1.1.3.1. | Voor de milieugevaarindeling van stoffen en mengsels moet worden vastgesteld welke gevaren zij vormen voor het aquatisch milieu. ►M12 Het aquatisch milieu wordt beschouwd aan de hand van de in het water levende organismen en het aquatische ecosysteem waarvan zij deel uitmaken. Het (acute) gevaar op korte termijn en het (chronische) gevaar op lange termijn worden derhalve bepaald aan de hand van de aquatische toxiciteit van de stof of het mengsel, hoewel in voorkomend geval ook rekening wordt gehouden met nadere informatie over de afbraak en de bioaccumulatie. ◄
4.1.1.3.2. | Het indelingssysteem is van toepassing op alle stoffen en mengsels, maar het Europees Agentschap voor chemische stoffen heeft richtsnoeren gepubliceerd voor bijzondere gevallen (bijvoorbeeld metalen).
4.1.2. Indelingscriteria voor stoffen
4.1.2.1. | ►M12 Het indelingssysteem gaat ervan uit dat het intrinsieke gevaar voor aquatische organismen tot uiting komt in de acute en chronische toxiciteit van een stof. Voor het (chronisch) gevaar op lange termijn zijn aparte gevarencategorieën gedefinieerd die de ernst van het geconstateerde gevaar weergeven. ◄ Normaliter wordt bij de bepaling van de geschikte gevarencategorie(ën) de laagste van de beschikbare toxiciteitswaarden tussen en binnen de verschillende trofische niveaus (vissen, schaaldieren, algen/waterplanten) gebruikt. In bepaalde omstandigheden is het echter passend de bewijskracht van de beschikbare gegevens te bepalen.
4.1.2.2. | ►M12 Het basisindelingssysteem voor stoffen omvat één categorie voor (acuut) gevaar op korte termijn en drie categorieën voor (chronisch) gevaar op lange termijn. De categorieën voor (acuut) gevaar op korte termijn en (chronisch) gevaar op lange termijn worden onafhankelijk van elkaar toegepast. ◄
4.1.2.3. | ►M12 De indelingscriteria voor categorie 1 voor acute toxiciteit berusten uitsluitend op gegevens over de acute aquatische toxiciteit (EC50 of LC50). De criteria voor de indeling van een stof in de categorieën 1 tot en met 3 voor chronische toxiciteit behelzen een gefaseerde aanpak, waarbij in eerste instantie wordt nagegaan of de beschikbare informatie over de chronische toxiciteit een indeling voor (chronisch) gevaar op lange termijn rechtvaardigt. Bij ontbreken van adequate gegevens over de chronische toxiciteit worden twee soorten informatie in aanmerking genomen: gegevens over de acute aquatische toxiciteit en gegevens over de lotgevallen in het milieu (afbraak- en bioaccumulatiegegevens) (zie figuur 4.1.1). ◄ Figuur 4.1.1 ▼M12 Categorieën voor stoffen met (chronisch) gevaar op lange termijn voor het aquatisch milieu ▼M2 [image: image] Tekst van het beeld Zijn er adequate chronische toxiciteitsgegevens beschikbaar v
[... 1069 more characters]
```

### eu-clp-regulation-1272-2008 p-f6d19ee175f54fe6a7e9e417 (cited by lk-e69b5b08-7c94-4d96-b9e5-4fd963ef5007, lk-e69b5b15-7c94-4d96-b9e5-4fd963ef5014, lk-e69b5b21-7c94-4d96-b9e5-4fd963ef5020, lk-e69b5b22-7c94-4d96-b9e5-4fd963ef5021, lk-e69b5b23-7c94-4d96-b9e5-4fd963ef5022, lk-e69b5b25-7c94-4d96-b9e5-4fd963ef5024, lk-e69b5b27-7c94-4d96-b9e5-4fd963ef5026)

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

### eu-clp-regulation-1272-2008 p-405a94abb1020db31e984abe (cited by lk-e69b5b08-7c94-4d96-b9e5-4fd963ef5007, lk-e69b5b15-7c94-4d96-b9e5-4fd963ef5014, lk-e69b5b21-7c94-4d96-b9e5-4fd963ef5020, lk-e69b5b22-7c94-4d96-b9e5-4fd963ef5021, lk-e69b5b23-7c94-4d96-b9e5-4fd963ef5022, lk-e69b5b25-7c94-4d96-b9e5-4fd963ef5024, lk-e69b5b27-7c94-4d96-b9e5-4fd963ef5026)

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

### eu-clp-regulation-1272-2008 p-38ebcd2024b08b45db52df28 (context by lk-e69b5b0d-7c94-4d96-b9e5-4fd963ef500c)

```text
4.2.2.4. Toepassing in de tijd
Uiterlijk vanaf 1 mei 2025 worden stoffen op grond van de criteria van de punten 4.2.2.1 tot en met 4.2.2.3 ingedeeld.
Stoffen die vóór 1 mei 2025 in de handel zijn gebracht, hoeven echter tot 1 november 2026 niet op grond van de criteria van de punten 4.2.2.1 tot en met 4.2.2.3 te worden ingedeeld.
4.2.3. Indelingscriteria voor mengsels
4.2.3.1. Indeling van mengsels wanneer gegevens over alle of sommige bestanddelen beschikbaar zijn
4.2.3.1.1. Een mengsel wordt als hormoonontregelaar met gevolgen voor het milieu ingedeeld als ten minste één bestanddeel als hormoonontregelaar met gevolgen voor het milieu, categorie 1 of 2, is ingedeeld en ten minste in een hoeveelheid van de toepasselijke in tabel 4.2.2 vermelde algemene concentratiegrens voor respectievelijk categorie 1 of categorie 2 in het mengsel aanwezig is.
Tabel 4.2.2.
Algemene concentratiegrenzen voor als hormoonontregelaar met gevolgen voor het milieu ingedeelde bestanddelen van een mengsel waarbij het mengsel wordt ingedeeld
Bestanddeel ingedeeld als: | Algemene concentratiegrenzen waarbij het mengsel wordt ingedeeld als:
Hormoonontregelaar met gevolgen voor het milieu, categorie 1 | Hormoonontregelaar met gevolgen voor het milieu, categorie 2
Hormoonontregelaar met gevolgen voor het milieu, categorie 1 | ≥ 0,1 %
Hormoonontregelaar met gevolgen voor het milieu, categorie 2 | | ≥ 1 % [Noot 1 ]
Noot: de concentratiegrenzen in deze tabel zijn van toepassing op vaste stoffen en vloeistoffen (gewichtspercent) alsmede op gassen (volumepercent).
Noot 1: Als een hormoonontregelaar met gevolgen voor het milieu van categorie 2 in een concentratie ≥ 0,1 % in het mengsel aanwezig is, dan moet op aanvraag een veiligheidsinformatieblad voor het mengsel beschikbaar zijn.
4.2.3.2. Indeling van mengsels wanneer gegevens over het mengsel als geheel beschikbaar zijn
4.2.3.2.1.
De indeling van mengsels wordt gebaseerd op de beschikbare testgegevens over de afzonderlijke bestanddelen van het mengsel, met gebruikmaking van de concentratiegrenzen voor de bestanddelen die als hormoonontregelaar met gevolgen voor het milieu zijn ingedeeld. Per geval kan worden overwogen testgegevens over het mengsel als geheel voor de indeling te gebruiken wanneer die een hormoonontregeling met gevolgen voor het milieu aantonen die niet uit de beoordeling op basis van de afzonderlijke bestanddelen blijkt. In dergelijke gevallen moet aangetoond zijn dat uit de testresultaten voor het mengsel als geheel een conclusie kan worden getrokken, rekening houdend met de dosis (concentratie) en andere factoren zoals duur, waarnemingen, gevoeligheid en statistische analyses van de testsystemen. Passende documentatie die de indeling onderbouwt, wordt bewaard en op verzoek ter beschikking gesteld om te worden bestudeerd.
4.2.3.3. Indeling van mengsels wanneer geen gegevens over het mengsel als geheel beschikbaar zijn: extrapolatieprincipes
4.2.3.3.1. Wanneer het mengsel zelf niet op hormoonontregeling met gevolgen voor het milieu is getest, maar wel voldoende gegevens over de afzonderlijke bestanddelen en over soortgelijke geteste mengsels beschikbaar zijn (waarvoor punt 4.2.3.2.1 geldt) om de gevaren van het mengsel adequaat te typeren, worden die gegevens gebruikt overeenkomstig de extrapolatiebeginselen in punt 1.1.3.
4.2.3.4. Toepassing in de tijd
```

### eu-clp-regulation-1272-2008 p-9c950b060ede42e4f8eccea9 (cited by lk-e69b5b0d-7c94-4d96-b9e5-4fd963ef500c)

```text
Uiterlijk vanaf 1 mei 2026 worden mengsels op grond van de criteria van de punten 4.2.3.1 tot en met 4.2.3.3 ingedeeld.
Mengsels die vóór 1 mei 2026 in de handel zijn gebracht, hoeven echter tot 1 mei 2028 niet op grond van de criteria van de punten 4.2.3.1, 4.2.3.2 en 4.2.3.3 te worden ingedeeld.
4.2.4. Voorlichting over de gevaren
4.2.4.1. Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse (Hormoonontregeling met gevolgen voor het milieu) voldoen, worden de in tabel 4.2.3 vermelde etiketteringselementen gebruikt.
Tabel 4.2.3
Etiketteringselementen voor hormoonontregeling met gevolgen voor het milieu
Indeling | Categorie 1 | Categorie 2
Symbool/pictogram
Signaalwoord | Gevaar | Waarschuwing
Gevarenaanduiding | EUH430: Kan hormoonontregeling in het milieu veroorzaken | EUH431: Wordt ervan verdacht hormoonontregeling in het milieu te veroorzaken
Veiligheidsaanbevelingen i.v.m. preventie | P201 P202 P273 | P201 P202 P273
Veiligheidsaanbevelingen i.v.m. reactie | P391 | P391
Veiligheidsaanbeveling i.v.m. opslag | P405 | P405
Veiligheidsaanbeveling i.v.m. verwijdering | P501 | P501
4.2.4.2. Toepassing in de tijd voor stoffen
Uiterlijk vanaf 1 mei 2025 worden stoffen overeenkomstig punt 4.2.4.1 geëtiketteerd.
Stoffen die vóór 1 mei 2025 in de handel zijn gebracht, hoeven echter tot 1 november 2026 niet te worden geëtiketteerd overeenkomstig punt 4.2.4.1.
4.2.4.3. Toepassing in de tijd voor mengsels
Uiterlijk vanaf 1 mei 2026 worden mengsels overeenkomstig punt 4.2.4.1 geëtiketteerd.
Mengsels die vóór 1 mei 2026 in de handel zijn gebracht, hoeven echter tot 1 mei 2028 niet te worden geëtiketteerd overeenkomstig punt 4.2.4.1.
```

### eu-clp-regulation-1272-2008 p-ac73333b91d61249bc65f767 (context by lk-e69b5b0d-7c94-4d96-b9e5-4fd963ef500c)

```text
4.3. Persistente, bioaccumulerende en toxische of zeer persistente, zeer bioaccumulerende eigenschappen
4.3.1. Definities en algemene overwegingen
4.3.1.1. Voor de toepassing van punt 4.3 wordt verstaan onder:
„PBT”: een persistente, bioaccumulerende en toxische stof die of een persistent, bioaccumulerend en toxisch mengsel dat voldoet aan de indelingscriteria van punt 4.3.2.1;
„zPzB”: een zeer persistente en zeer bioaccumulerende stof die of een zeer persistent en zeer bioaccumulerend mengsel dat voldoet aan de indelingscriteria van punt 4.3.2.2.
4.3.1.2. De gevarenklasse „persistente, bioaccumulerende en toxische of zeer persistente, zeer bioaccumulerende eigenschappen” wordt onderverdeeld in:
— PBT-eigenschappen en
— zPzB-eigenschappen.
4.3.2. Indelingscriteria voor stoffen
4.3.2.1. Indelingscriteria voor PBT
Een stof wordt als PBT-stof beschouwd wanneer zij aan de persistentie-, bioaccumulatie- en toxiciteitscriteria van de punten 4.3.2.1.1 tot en met 4.3.2.1.3 voldoet, en overeenkomstig punt 4.3.2.3 is beoordeeld.
4.3.2.1.1. Persistentie
Een stof wordt geacht te voldoen aan het persistentiecriterium (P) wanneer aan een van de volgende voorwaarden is voldaan:
a) de halfwaardetijd in zeewater is langer dan 60 dagen;
b) de halfwaardetijd in zoet of estuarien water is langer dan 40 dagen;
c) de halfwaardetijd in marien sediment is langer dan 180 dagen;
d) de halfwaardetijd in zoetwatersediment of sediment van estuaria is langer dan 120 dagen;
e) de halfwaardetijd in de bodem is langer dan 120 dagen.
4.3.2.1.2. Bioaccumulatie
Een stof wordt geacht te voldoen aan het bioaccumulatiecriterium (B) wanneer de bioconcentratiefactor bij aquatische soorten groter is dan 2 000 .
```

### eu-clp-regulation-1272-2008 p-6897d85eed5ceb3f05afce46 (context by lk-e69b5b11-7c94-4d96-b9e5-4fd963ef5010)

```text
a) indicatie van P- of zP-eigenschappen:
i) resultaten van testen op gemakkelijke biologische afbreekbaarheid;
ii) resultaten van andere screeningtesten voor afbraak (bv. de „enhanced ready test”, testen voor intrinsieke biologische afbreekbaarheid);
iii) resultaten van goed ontwikkelde en betrouwbare (Q)SAR-modellen voor biodegradatie;
iv) andere informatie, mits de geschiktheid en betrouwbaarheid ervan redelijkerwijze kunnen worden aangetoond;
b) indicatie van B- of zB-eigenschappen:
i) de verdelingscoëfficiënt octanol/water, proefondervindelijk bepaald of geraamd aan de hand van goed ontwikkelde en betrouwbare (Q)SAR-modellen;
ii) andere informatie, mits de geschiktheid en betrouwbaarheid ervan redelijkerwijze kunnen worden aangetoond;
c) indicatie van T-eigenschappen:
i) aquatische toxiciteit op korte termijn (bv. resultaten van onderzoek naar acute toxiciteit bij ongewervelde dieren, algen of waterplanten of vissen, in-vitro-onderzoek naar acute toxiciteit met viscellijn);
ii) andere informatie, mits de geschiktheid en betrouwbaarheid ervan redelijkerwijze kunnen worden aangetoond;
4.3.2.5. Toepassing in de tijd
Uiterlijk vanaf 1 mei 2025 worden stoffen op grond van de criteria van de punten 4.3.2.1 tot en met 4.3.2.4 ingedeeld.
Stoffen die vóór 1 mei 2025 in de handel zijn gebracht, hoeven echter tot 1 november 2026 niet op grond van de criteria van de punten 4.3.2.1 tot en met 4.3.2.4 te worden ingedeeld.
4.3.3. Indelingscriteria voor mengsels
4.3.3.1. Een mengsel wordt respectievelijk als PBT of zPzB ingedeeld als ten minste één bestanddeel in het mengsel is ingedeeld als respectievelijk PBT of zPzB en ten minste in een hoeveelheid aanwezig is die overeenstemt met 0,1 gewichtsprocent.
4.3.3.2. Toepassing in de tijd
Uiterlijk vanaf 1 mei 2026 worden mengsels op grond van de criteria van punt 4.3.3.1 ingedeeld.
Mengsels die vóór 1 mei 2026 in de handel zijn gebracht, hoeven echter tot 1 mei 2028 niet op grond van de criteria van punt 4.3.3.1 te worden ingedeeld.
4.3.4. Voorlichting over de gevaren
```

### eu-clp-regulation-1272-2008 p-c068a7f1465d4125135a13c5 (cited by lk-e69b5b11-7c94-4d96-b9e5-4fd963ef5010)

```text
4.3.4.1. Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 4.3.1 vermelde etiketteringselementen gebruikt.
Tabel 4.3.1
Etiketteringselementen voor PBT- en zPzB-eigenschappen
| PBT | zPzB
Symbool/pictogram
Signaalwoord | Gevaar | Gevaar
Gevarenaanduiding | ►C15 EUH440: Accumulatie in het milieu en levende organismen, met inbegrip van mensen ◄ | ►C15 EUH441: Sterke accumulatie in het milieu en levende organismen, met inbegrip van mensen ◄
Veiligheidsaanbevelingen i.v.m. preventie | P201 P202 P273 | P201 P202 P273
Veiligheidsaanbevelingen i.v.m. reactie | P391 | P391
Veiligheidsaanbeveling i.v.m. verwijdering | P501 | P501
4.3.4.2. Toepassing in de tijd voor stoffen
Uiterlijk vanaf 1 mei 2025 worden stoffen overeenkomstig punt 4.3.4.1 geëtiketteerd.
Stoffen die vóór 1 mei 2025 in de handel zijn gebracht, hoeven echter tot 1 november 2026 niet te worden geëtiketteerd overeenkomstig punt 4.3.4.1.
4.3.4.3. Toepassing in de tijd voor mengsels
Uiterlijk vanaf 1 mei 2026 worden mengsels overeenkomstig punt 4.3.4.1 geëtiketteerd.
Mengsels die vóór 1 mei 2026 in de handel zijn gebracht, hoeven echter tot 1 mei 2028 niet te worden geëtiketteerd overeenkomstig punt 4.3.4.1.
4.4. Persistente, mobiele en toxische of zeer persistente, zeer mobiele eigenschappen
4.4.1. Definities en algemene overwegingen
4.4.1.1. Voor de toepassing van punt 4.4 wordt verstaan onder:
„PMT”: een persistente, mobiele en toxische stof die of een persistent, mobiel en toxisch mengsel dat voldoet aan de indelingscriteria van punt 4.4.2.1;
```

### eu-clp-regulation-1272-2008 p-7e29e119da830b4f9823cda8 (context by lk-e69b5b11-7c94-4d96-b9e5-4fd963ef5010)

```text
„zPzM”: een zeer persistente en zeer mobiele stof die of een zeer persistent en zeer mobiel mengsel dat voldoet aan de indelingscriteria van punt 4.4.2.2;
„log Koc ”: de briggse logaritme van de verdelingscoëfficiënt organische koolstof/water (d.w.z. Koc).
4.4.1.2. De gevarenklasse „persistente, mobiele en toxische of zeer persistente, zeer mobiele eigenschappen” wordt onderverdeeld in:
— PMT-eigenschappen en
— zPzM-eigenschappen.
4.4.2. Indelingscriteria voor stoffen
4.4.2.1. Indelingscriteria voor PMT
Een stof wordt als PMT-stof beschouwd wanneer zij aan de persistentie-, mobiliteits- en toxiciteitscriteria van de punten 4.4.2.1.1, 4.4.2.1.2 en 4.4.2.1.3 voldoet, en overeenkomstig punt 4.4.2.3 is beoordeeld.
4.4.2.1.1. Persistentie
Een stof wordt geacht te voldoen aan het persistentiecriterium (P) in een van de volgende situaties:
a) de halfwaardetijd in zeewater is langer dan 60 dagen;
b) de halfwaardetijd in zoet of estuarien water is langer dan 40 dagen;
c) de halfwaardetijd in marien sediment is langer dan 180 dagen;
d) de halfwaardetijd in zoetwatersediment of sediment van estuaria is langer dan 120 dagen;
e) de halfwaardetijd in de bodem is langer dan 120 dagen.
4.4.2.1.2. Mobiliteit
Een stof wordt geacht te voldoen aan het mobiliteitscriterium (M) wanneer log Koc lager is dan 3. Voor een ioniseerbare stof wordt geacht aan het mobiliteitscriterium te zijn voldaan wanneer de laagste log Koc-waarde bij een pH-waarde tussen 4 en 9 lager is dan 3.
4.4.2.1.3. Toxiciteit
Een stof wordt geacht te voldoen aan het toxiciteitscriterium (T) in een van de volgende situaties:
a) de langetermijn-NOEC (no-observed-effect concentration, concentratie waarbij geen effect meer wordt waargenomen) of ECx (bv. EC10) voor mariene of zoetwaterorganismen is lager dan 0,01 mg/l;
```

### eu-clp-regulation-1272-2008 p-7b78ec5238529ccc199054db (context by lk-e69b5b15-7c94-4d96-b9e5-4fd963ef5014)

```text
Veiligheidsaanbevelingen i.v.m. verwijdering | P501 | P501
4.4.4.2. Toepassing in de tijd voor stoffen
Uiterlijk vanaf 1 mei 2025 worden stoffen overeenkomstig punt 4.4.4.1 geëtiketteerd.
Stoffen die vóór 1 mei 2025 in de handel zijn gebracht, hoeven echter tot 1 november 2026 niet te worden geëtiketteerd overeenkomstig punt 4.4.4.1.
4.4.4.3. Toepassing in de tijd voor mengsels
Uiterlijk vanaf 1 mei 2026 worden mengsels overeenkomstig punt 4.4.4.1 geëtiketteerd.
Mengsels die vóór 1 mei 2026 in de handel zijn gebracht, hoeven echter tot 1 mei 2028 niet te worden geëtiketteerd overeenkomstig punt 4.4.4.1.
▼M2
5. DEEL 5: VERDERE GEVAREN
5.1. Gevaar voor de ozonlaag
5.1.1. Definities en algemene overwegingen
5.1.1.1. | Het ozonafbrekend vermogen (ODP, ozone depleting potential) is een geïntegreerde grootheid die voor elke gehalogeneerde koolwaterstof verschilt en de mate van ozonafbraak in de stratosfeer aangeeft die de gehalogeneerde koolwaterstof naar verwachting op massabasis in vergelijking met CFC-11 zal veroorzaken. De formele definitie van de ODP is de verhouding tussen de geïntegreerde verstoringen en de totale hoeveelheid ozon, voor een differentiële massa-emissie van een bepaalde verbinding ten opzichte van een even grote emissie van CFC-11. Onder „stoffen die gevaarlijk zijn voor de ozonlaag” worden verstaan stoffen die op basis van de beschikbare gegevens over hun eigenschappen en hun voorspelde of waargenomen gedrag en uiteindelijke plaats en vorm in het milieu een gevaar kunnen vormen voor de structuur en/of werking van de ozonlaag. Hieronder vallen de stoffen die zijn opgenomen in bijlage I bij Verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen ( 19 ).
5.1.2. Indelingscriteria voor stoffen
5.1.2.1. | Stoffen worden ingedeeld als gevaarlijk voor de ozonlaag (categorie 1) wanneer de beschikbare gegevens over hun eigenschappen en hun voorspelde of waargenomen gedrag en uiteindelijke plaats en vorm in het milieu uitwijzen dat zij een gevaar kunnen vormen voor de structuur en/of werking van de ozonlaag.
5.1.3. Indelingscriteria voor mengsels
5.1.3.1. | Mengsels worden overeenkomstig tabel 5.1 ingedeeld als gevaarlijk voor de ozonlaag (categorie 1) op basis van de afzonderlijke concentratie van de als gevaarlijk voor de ozonlaag (categorie 1) ingedeeld stoffen die zij bevatten. Tabel 5.1 Algemene concentratiegrenzen voor als gevaarlijk voor de ozonlaag (categorie 1) ingedeelde stoffen (in een mengsel) waarbij het mengsel als gevaarlijk voor de ozonlaag (categorie 1) wordt ingedeeld Indeling van de stof | Indeling van het mengsel Gevaar voor de ozonlaag (categorie 1) | C ≥ 0,1 %
5.1.4. Voorlichting over de gevaren
5.1.4.1. | Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 5.2 vermelde etiketteringselementen gebruikt. Tabel 5.2 Etiketteringselementen voor gevaar voor de ozonlaag Symbool/pictogram | [image: image] Signaalwoord | Waarschuwing Gevarenaanduiding | H420: Schadelijk voor de volksgezondheid en het milieu door afbraak van ozon in de bovenste lagen van de atmosfeer Voorzorgsmaatregelen | P502
▼B
BIJLAGE II
```

### eu-clp-regulation-1272-2008 p-bb86ebb53a2fbf949d5983c7 (cited by lk-e69b5b15-7c94-4d96-b9e5-4fd963ef5014, lk-e69b5b16-7c94-4d96-b9e5-4fd963ef5015)

```text
SPECIALE VOORSCHRIFTEN VOOR DE ETIKETTERING EN VERPAKKING VAN BEPAALDE STOFFEN EN MENGSELS
De bijlage bestaat uit vijf delen.
— deel 1 bevat speciale voorschriften voor de etikettering van bepaalde ingedeelde stoffen en mengsels;
— deel 2 bevat de voorschriften voor nadere gevarenaanduidingen die op het etiket van bepaalde mengsels moeten worden aangebracht
— deel 3 bevat speciale voorschriften voor de verpakking;
— deel 4 bevat een speciaal voorschrift voor de etikettering van gewasbeschermingsmiddelen.
— deel 5 bevat een lijst van gevaarlijke stoffen en mengsels waarop artikel 29, lid 3, van toepassing is.
1. DEEL 1: AANVULLENDE GEVARENINFORMATIE
De aanduidingen in de punten 1.1 en 1.2 worden overeenkomstig artikel 25, lid 1, toegekend aan stoffen en mengsels die vanwege materiële, gezondheids- of milieugevaren worden ingedeeld.
1.1. Materiële eigenschappen
▼M19 —————
▼M4 —————
▼B
►M19 1.1.1. ◄ EUH014 — „Reageert heftig met water”
Stoffen en mengsels die heftig met water reageren, bijvoorbeeld acetylchloride, alkalimetalen, titaantetrachloride.
►M19 1.1.2. ◄ EUH018 — „Kan bij gebruik een ontvlambaar/ontplofbaar damp-luchtmengsel vormen”
Stoffen en mengsels die zelf niet als ontvlambaar zijn ingedeeld maar die ontvlambare/ontplofbare damp-luchtmengsels kunnen vormen. Voor stoffen kan dit het geval zijn bij gehalogeneerde koolwaterstoffen en voor mengsels kan dit het geval zijn als gevolg van een vluchtig ontvlambaar bestanddeel of als gevolg van het ontsnappen van een vluchtig niet-ontvlambaar bestanddeel.
►M19 1.1.3. ◄ EUH019 — „Kan ontplofbare peroxiden vormen”
Stoffen en mengsels die tijdens opslag peroxiden kunnen vormen, bijvoorbeeld diethylether, 1,4-dioxaan.
►M19 1.1.4. ◄ EUH044 — „Ontploffingsgevaar bij verwarming in afgesloten toestand”
```

### eu-clp-regulation-1272-2008 p-106f9f5a605d16125a55633d (cited by lk-e69b5b15-7c94-4d96-b9e5-4fd963ef5014, lk-e69b5b16-7c94-4d96-b9e5-4fd963ef5015)

```text
Stoffen en mengsels, als zodanig volgens punt 2.1 van bijlage I niet als ontplofbaar ingedeeld, die echter in de praktijk bij verhitting in voldoende afgesloten toestand explosief gedrag kunnen vertonen. Zo zullen met name bepaalde stoffen die bij verhitting in een stalen vat explosief ontleden, dit in een minder stevige verpakking niet doen.
1.2. Gezondheidseigenschappen
1.2.1. EUH029 — „Vormt giftig gas in contact met water”
Stoffen en mengsels die in contact met water of vochtige lucht een mogelijkerwijs gevaarlijke hoeveelheid gas dat voor acute toxiciteit is ingedeeld in categorie 1, 2 of 3 ontwikkelen, bijvoorbeeld aluminiumfosfide, fosforpentasulfide.
1.2.2. EUH031 — „Vormt giftig gas in contact met zuren”
Stoffen en mengsels die met zuren reageren en daarbij een gevaarlijke hoeveelheid gas dat voor acute toxiciteit is ingedeeld in categorie 3 ontwikkelen, bijvoorbeeld natriumhypochloriet, bariumpolysulfide.
1.2.3. EUH032 — „Vormt zeer giftig gas in contact met zuren”
Stoffen en mengsels die met zuren reageren en daarbij een gevaarlijke hoeveelheid gas dat voor acute toxiciteit is ingedeeld in categorie 1 of 2 ontwikkelen, bijvoorbeeld cyaniden, natriumazide.
1.2.4. EUH066 — „Herhaalde blootstelling kan een droge of een gebarsten huid veroorzaken”
Stoffen en preparaten die reden kunnen geven tot bezorgdheid als gevolg van droge huid, schilferen of kloven maar niet voldoen aan de criteria voor huidirritatie in bijlage I, punt 3.2, op basis van:
— waarnemingen, of
— relevante aanwijzingen betreffende hun voorspelde effecten op de huid.
1.2.5. EUH070 — „Giftig bij oogcontact”
Stoffen of mengsels waarbij een oogirritatietest duidelijk wijst op systemische toxiciteit of leidt tot sterfte bij de proefdieren en dit waarschijnlijk wordt veroorzaakt door opname van de stof of het mengsel via de slijmvliezen van de ogen. De vermelding wordt ook gebruikt als er aanwijzingen zijn voor het optreden van systemische toxiciteit na oogcontact bij mensen.
De vermelding wordt ook gebruikt als een stof of mengsel een andere stof bevat die hiervoor is geëtiketteerd, als de concentratie van deze stof gelijk is aan of groter dan 0,1 %, tenzij anders aangegeven in deel 3 van bijlage VI.
1.2.6. EUH071 — „Bijtend voor de luchtwegen”
Stoffen en mengsels waarvoor gegevens beschikbaar zijn waaruit blijkt dat de toxiciteit, naast de indeling voor toxiciteit bij inademing, berust op een bijtende werking, overeenkomstig bijlage I, punt 3.1.2.3.3 en noot 1 van tabel 3.1.3.
Stoffen en mengsels waarvoor, naast de indeling voor huidcorrosie, geen testgegevens over acute toxiciteit bij inademing beschikbaar zijn en die kunnen worden ingeademd.
2. DEEL 2: SPECIALE VOORSCHRIFTEN VOOR AANVULLENDE ETIKETTERINGSELEMENTEN VOOR BEPAALDE MENGSELS
▼M22
```

### eu-clp-regulation-1272-2008 p-a18ed797936fc5af00a04180 (context by lk-e69b5b15-7c94-4d96-b9e5-4fd963ef5014, lk-e69b5b25-7c94-4d96-b9e5-4fd963ef5024)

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

### eu-clp-regulation-1272-2008 p-ffc0f3590158c7e51d0f438d (context by lk-e69b5b16-7c94-4d96-b9e5-4fd963ef5015)

```text
De vermeldingen in de punten 2.1 tot en met 2.10 en 2.12 worden toegekend aan mengsels overeenkomstig artikel 25, lid 6.
▼B
2.1. Loodhoudende mengsels
Op het etiket van de verpakking van verven en vernissen met een volgens ISO-norm 6503/1984 vastgesteld totaal loodgehalte van meer dan 0,15 % (uitgedrukt in gewicht van het metaal) van het totale gewicht van het mengsel, wordt de volgende vermelding aangebracht:
EUH201 — „Bevat lood. Mag niet worden gebruikt voor voorwerpen waarin kinderen kunnen bijten of waaraan kinderen kunnen zuigen.”
Bij verpakkingen met een inhoud van minder dan 125 ml luidt de vermelding als volgt:
EUH201A — „Let op! Bevat lood.”.
2.2. Mengsels die cyanoacrylaat bevatten
Op het etiket van de verpakking die lijm op basis van cyanoacrylaat direct omsluit, wordt de volgende vermelding aangebracht:
EUH202 — „Cyanoacrylaat. Gevaarlijk. Kleeft binnen enkele seconden huid en oogleden aan elkaar. Buiten het bereik van kinderen houden.”.
Bij de verpakking dienen passende veiligheidsaanbevelingen te worden gevoegd.
2.3. Cement en cementmengsels
Tenzij cement of cementmengsels al zijn ingedeeld en geëtiketteerd als sensibiliserende stof met de gevarenaanduiding H317, „Kan een allergische huidreactie veroorzaken”, wordt op het etiket van de verpakking van cement en cementmengsels met een hoeveelheid oplosbaar zeswaardig chroom van meer dan 0,0002 % van het totale drooggewicht van het cement de volgende vermelding aangebracht:
EUH203 — „Bevat zeswaardig chroom. Kan een allergische reactie veroorzaken.”
Indien reductiemiddelen worden gebruikt, wordt op de verpakking van het cement of de cementmengsels de verpakkingsdatum vermeld en informatie gegeven over de juiste opslagomstandigheden en opslagduur om de activiteit van het reductiemiddel in stand te houden en het gehalte aan oplosbaar zeswaardig chroom onder de 0,0002 % te houden.
2.4. Mengsels die isocyanaten bevatten
Tenzij dit al op het etiket van de verpakking van mengsels die isocyanaten (monomeer, oligomeer, prepolymeer enz., als zodanig of in een mengsel) bevatten, is aangegeven, wordt de volgende vermelding aangebracht:
EUH204 — „Bevat isocyanaten. Kan een allergische reactie veroorzaken.”
2.5. Mengsels die epoxyverbindingen met een gemiddeld molecuulgewicht van ten hoogste 700 bevatten
Tenzij dit al op het etiket van de verpakking van mengsels die epoxyverbindingen met een gemiddeld molecuulgewicht van 700 of lager bevatten, is aangegeven, wordt de volgende vermelding aangebracht:
```

### eu-clp-regulation-1272-2008 p-a9868fb69f7516fdea69d605 (context by lk-e69b5b16-7c94-4d96-b9e5-4fd963ef5015, lk-e69b5b1f-7c94-4d96-b9e5-4fd963ef501e, lk-e69b5b20-7c94-4d96-b9e5-4fd963ef501f, lk-e69b5b24-7c94-4d96-b9e5-4fd963ef5023)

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

### eu-clp-regulation-1272-2008 p-999d4913b9797b9ff332b9ae (cited by lk-e69b5b16-7c94-4d96-b9e5-4fd963ef5015, lk-e69b5b1f-7c94-4d96-b9e5-4fd963ef501e, lk-e69b5b20-7c94-4d96-b9e5-4fd963ef501f, lk-e69b5b24-7c94-4d96-b9e5-4fd963ef5023)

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

### eu-clp-regulation-1272-2008 p-16b522b7b7ce0d12b6b758a8 (context by lk-e69b5b16-7c94-4d96-b9e5-4fd963ef5015, lk-e69b5b1f-7c94-4d96-b9e5-4fd963ef501e, lk-e69b5b20-7c94-4d96-b9e5-4fd963ef501f, lk-e69b5b24-7c94-4d96-b9e5-4fd963ef5023; excerpt; retrieve the complete passage with source.passages)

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

### eu-clp-regulation-1272-2008 p-b469c6ed6ddff88836564fd9 (context by lk-e69b5b1f-7c94-4d96-b9e5-4fd963ef501e)

```text
| PL | Działa żrąco na drogi oddechowe.
| PT | Corrosivo para as vias respiratórias.
| RO | Corosiv pentru căile respiratorii.
| SK | Žieravá pre dýchacie cesty.
| SL | Jedko za dihalne poti.
| FI | Hengityselimiä syövyttävää.
| SV | Frätande på luftvägarna.
▼M2 —————
▼B
3. Deel 3: aanvullende etiketteringselementen/informatie over bepaalde ►M2 ————— ◄ mengsels
EUH 201/ 201A | Taal
►M2 — ◄ ►M2 — ◄ | BG | Съдържа олово. Да не се използва върху повърхност, която евентуално може да се дъвче или смуче от деца. Внимание! Съдържа олово.
►M2 — ◄ ►M2 — ◄ | ES | Contiene plomo. No utilizar en superficies que los niños puedan masticar o chupar. ¡Atención! Contiene plomo.
►M2 — ◄ ►M2 — ◄ | CS | Obsahuje olovo. Nemá se používat na povrchy, které mohou okusovat nebo olizovat děti. Pozor! Obsahuje olovo.
►M2 — ◄ ►M2 — ◄ | DA | Indeholder bly. Må ikke anvendes på genstande, som børn kan tygge eller sutte på. Advarsel! Indeholder bly.
►M2 — ◄ ►M2 — ◄ | DE | Enthält Blei. Nicht auf Gegenständen verwenden, die von Kindern gekaut oder gelutscht werden könnten. Warnung! Enthält Blei.
►M2 — ◄ ►M2 — ◄ | ET | ►C5 Sisaldab pliid. Mitte kasutada pindadel, mida lapsed võivad närida või imeda. Hoiatus! Sisaldab pliid. ◄
►M2 — ◄ ►M2 — ◄ | EL | Περιέχει μόλυβδο. Να μη χρησιμοποιείται σε επιφάνειες τις οποίες είναι πιθανόν να μασήσουν ή να πιπιλίσουν τα παιδιά. Προσοχή! Περιέχει μόλυβδο.
►M2 — ◄ ►M2 — ◄ | EN | Contains lead. Should not be used on surfaces liable to be chewed or sucked by children. Warning! Contains lead.
►M2 — ◄ ►M2 — ◄ | FR | Contient du plomb. Ne pas utiliser sur les objets susceptibles d’être mâchés ou sucés par des enfants. Attention! Contient du plomb.
```

### eu-clp-regulation-1272-2008 p-fff14ff085951ee329b2d473 (cited by lk-e69b5b1f-7c94-4d96-b9e5-4fd963ef501e, lk-e69b5b20-7c94-4d96-b9e5-4fd963ef501f)

```text
►M2 — ◄ ►M2 — ◄ | GA | Luaidhe ann. Níor chóir a úsáid ar dhromchlaí a d'fhéadfadh a bheith á gcogaint nó á sú ag leanaí. Rabhadh! Luaidhe ann.
▼M5
| HR | Sadrži olovo. Ne smije se koristiti na površinama koje mogu žvakati ili sisati djeca. Upozorenje! Sadrži olovo.
▼B
►M2 — ◄ ►M2 — ◄ | IT | Contiene piombo. Non utilizzare su oggetti che possono essere masticati o succhiati dai bambini. Attenzione! Contiene piombo.
►M2 — ◄ ►M2 — ◄ | LV | Satur svinu. Nedrīkst lietot uz virsmām, kuras var nonākt bērnam mutē. Brīdinājums! Satur svinu.
►M2 — ◄ ►M2 — ◄ | LT | Sudėtyje yra švino. Neturėtų būti naudojama paviršiams, kuriuos galėtų kramtyti arba čiulpti vaikai. Dėmesio! Sudėtyje yra švino.
►M2 — ◄ ►M2 — ◄ | HU | Ólmot tartalmaz. Tilos olyan tárgyakon használni, amelyeket gyermekek megrághatnak, megnyalhatnak, szájukba vehetnek. Figyelem! Ólmot tartalmaz.
►M2 — ◄ ►M2 — ◄ | MT | Fih iċ-ċomb. M'għandux jintuża' fuq uċuh li x'aktarx jomogħduhom jew jerdgħuhom it-tfal. Twissija! Fih iċ-ċomb.
►M2 — ◄ ►M2 — ◄ | NL | Bevat lood. Mag niet worden gebruikt voor voorwerpen waarin kinderen kunnen bijten of waaraan kinderen kunnen zuigen. Let op! Bevat lood.
►M2 — ◄ ►M2 — ◄ | PL | Zawiera ołów. Nie należy stosować na powierzchniach, które mogą być gryzione lub ssane przez dzieci. Uwaga! Zawiera ołów.
►M2 — ◄ ►M2 — ◄ | PT | Contém chumbo. Não utilizar em superfícies que possam ser mordidas ou chupadas por crianças. Atenção! Contém chumbo.
►M2 — ◄ ►M2 — ◄ | RO | Conține plumb. A nu se utiliza pe obiecte care pot fi mestecate sau supte de copii. Atenție! Conține plumb.
►M2 — ◄ ►M2 — ◄ | SK | Obsahuje olovo. Nemala by sa nanášať na povrchy, ktoré by mohli žuť alebo oblizovať deti. Pozor! Obsahuje olovo.
►M2 — ◄ ►M2 — ◄ | SL | Vsebuje svinec. Ne sme se nanašati na površine, ki bi jih lahko žvečili ali sesali otroci. Pozor! Vsebuje svinec.
►M2 — ◄ ►M2 — ◄ | FI | Sisältää lyijyä. Ei saa käyttää pintoihin, joita lapset voivat pureskella tai imeä. Varoitus! Sisältää lyijyä.
►M2 — ◄ ►M2 — ◄ | SV | Innehåller bly. Bör inte användas på ytor där barn kan komma åt att tugga eller suga. Varning! Innehåller bly.
EUH 202 | Taal
| BG | Цианокрилат. Опасно. Залепва кожата и очите за секунди. Дръжте далеч от обсега на деца.
| ES | Cianoacrilato. Peligro. Se adhiere a la piel y a los ojos en pocos segundos. Manténgase fuera del alcance de los niños.
```

### eu-clp-regulation-1272-2008 p-6175e4918db0aae39a98f2b5 (cited by lk-e69b5b1f-7c94-4d96-b9e5-4fd963ef501e, lk-e69b5b20-7c94-4d96-b9e5-4fd963ef501f)

```text
| CS | Kyanakrylát. Nebezpečí. Okamžitě lepí kůži a oči. Uchovávejte mimo dosah dětí.
| DA | Cyanocrylat. Farligt. Klæber til huden og øjnene på få sekunder. Opbevares utilgængeligt for børn.
| DE | Cyanacrylat. Gefahr. Klebt innerhalb von Sekunden Haut und Augenlider zusammen. Darf nicht in die Hände von Kindern gelangen.
| ET | Tsüanoakrülaat. Ohtlik. Liimib naha ja silmad hetkega. Hoida lastele kättesaamatus kohas.
| EL | Κυανοακρυλική ένωση. Κίνδυνος. Κολλάει στην επιδερμίδα και στα μάτια μέσα σε δευτερόλεπτα. Να φυλάσσεται μακριά από παιδιά.
| EN | Cyanoacrylate. Danger. Bonds skin and eyes in seconds. Keep out of the reach of children.
| FR | Cyanoacrylate. Danger. Colle à la peau et aux yeux en quelques secondes. À conserver hors de portée des enfants.
| GA | Cianaicrioláit. Dainséar. Nascann craiceann agus súile laistigh de shoicindí. Coimeád as aimsiú leanaí.
▼M5
| HR | Cianoakrilat. Opasnost. Trenutno lijepi kožu i oči. Čuvati izvan dohvata djece.
▼B
| IT | Cianoacrilato. Pericolo. Si incolla alla pelle e agli occhi in pochi secondi. Tenere fuori dalla portata dei bambini.
| LV | Ciānakrilāts. Bīstami. Iedarbība uz acīm un ādu tūlītēja. Sargāt no bērniem.
| LT | Cianakrilatas. Pavojus. Suklijuoja odą ir akis per kelias sekundes. Laikyti vaikams nepasiekiamoje vietoje.
| HU | Cianoakrilát. Veszély! Néhány másodperc alatt a bőrre és a szembe ragad. Gyermekektől elzárva tartandó.
| MT | Cyanoacrylate. Periklu. Iwaħħal il-ġilda u l-għajnejn f’sekondi. Żommu ‘l bogħod minn fejn jistgħu jilħquh it-tfal.
| NL | Cyanoacrylaat. Gevaarlijk. Kleeft binnen enkele seconden aan huid en oogleden. Buiten het bereik van kinderen houden.
| PL | Cyjanoakrylan. Niebezpieczeństwo. Spaja skórę i oczy w przeciągu sekund. Chronić przed dziećmi.
| PT | Cianoacrilato. Perigo. Cola à pele e aos olhos em poucos segundos. Manter fora do alcance das crianças.
| RO | Cianoacrilat. Pericol. Se lipește de piele și ochi în câteva secunde. A nu se lăsa la îndemâna copiilor.
```

### eu-clp-regulation-1272-2008 p-38794e193aacf59316b6e429 (context by lk-e69b5b20-7c94-4d96-b9e5-4fd963ef501f)

```text
| SK | Kyanoakrylát. Nebezpečenstvo. V priebehu niekoľkých sekúnd zlepí pokožku a oči. Uchovávajte mimo dosahu detí.
| SL | Cianoakrilat. Nevarno. Kožo in oči zlepi v nekaj sekundah. Hraniti zunaj dosega otrok.
| FI | Syanoakrylaattia. Vaara. Liimaa ihon ja silmät hetkessä. Säilytettävä lasten ulottumattomissa.
| SV | Cyanoakrylat. Fara. Fäster snabbt. Farligt för hud och ögon. Förvaras oåtkomligt för barn.
EUH 203 | Taal
| BG | Съдържа хром (VI). Може да причини алергична реакция.
| ES | Contiene cromo (VI). Puede provocar una reacción alérgica.
| CS | Obsahuje chrom (VI). Může vyvolat alergickou reakci.
| DA | Indeholder krom (VI). Kan udløse allergisk reaktion.
| DE | Enthält Chrom (VI). Kann allergische Reaktionen hervorrufen.
| ET | Sisaldab kroomi (VI). Võib esile kutsuda allergilise reaktsiooni.
| EL | Περιέχει χρώμιο (VI). Μπορεί να προκαλέσει αλλεργική αντίδραση.
| EN | Contains chromium (VI). May produce an allergic reaction.
| FR | Contient du chrome (VI). Peut déclencher une réaction allergique.
| GA | Cróimiam ann (VI). D’fhéadfadh a bheith ina chúis fhrithghnímh ailléirgigh.
▼M5
| HR | Sadrži krom (VI). Može izazvati alergijsku reakciju.
▼B
| IT | Contiene cromo (VI). Può provocare una reazione allergica.
| LV | Satur hromu (VI). Var izraisīt alerģisku reakciju.
```

### eu-clp-regulation-1272-2008 p-0d8087c1851dfc3386961632 (context by lk-e69b5b21-7c94-4d96-b9e5-4fd963ef5020, lk-e69b5b23-7c94-4d96-b9e5-4fd963ef5022)

```text
Acute toxiciteit bij inademing (afdeling 3.1) | 1, 2, 3 | — indien de chemische stof vluchtig is en er daardoor een gevaarlijke omgeving kan ontstaan
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; irritatie van de luchtwegen (afdeling 3.8) | 3
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; narcotische werking (afdeling 3.8) | 3
▼M12
P234 | Uitsluitend in de oorspronkelijke verpakking bewaren. | Ontplofbare stoffen (afdeling 2.1) | Subklassen 1.1, 1.2, 1.3, 1.4, 1.5
Zelfontledende stoffen en mengsels (afdeling 2.8) | Typen A, B, C, D, E, F
Organische peroxiden (afdeling 2.15) | Typen A, B, C, D, E, F
Bijtend voor metalen (afdeling 2.16) | 1
P235 | Koel bewaren. | Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3 | — voor ontvlambare vloeistoffen uit categorie 1 en andere ontvlambare vloeistoffen waarbij door de vluchtigheid van de vloeistof een explosieve omgeving kan ontstaan
Zelfontledende stoffen en mengsels (afdeling 2.8) | Typen A, B, C, D, E, F | — mag weggelaten worden als P411 op het etiket staat
Voor zelfverhitting vatbare stoffen en mengsels (afdeling 2.11) | 1, 2 | — mag weggelaten worden als P413 op het etiket staat
Organische peroxiden (afdeling 2.15) | Typen A, B, C, D, E, F | — mag weggelaten worden als P411 op het etiket staat
P240 | Opslag- en opvangreservoir aarden. | Ontplofbare stoffen (afdeling 2.1) | Subklassen 1.1, 1.2, 1.3, 1.4, 1.5 | — indien de ontplofbare stof gevoelig is voor elektrostatische lading
Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3 | — indien door de vluchtigheid van de vloeistof een explosieve omgeving kan ontstaan
Ontvlambare vaste stoffen (afdeling 2.7) | 1, 2 | — indien de vaste stof gevoelig is voor elektrostatische lading
Zelfontledende stoffen en mengsels (afdeling 2.8) | Typen A,B,C, D, E, F | — indien gevoelig voor elektrostatische lading en in staat een explosieve omgeving te veroorzaken
Organische peroxiden (afdeling 2.15)
P241 | Explosieveilige [elektrische/ventilatie-/verlichtings-/…]apparatuur gebruiken. | Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3 | — indien door de vluchtigheid van de vloeistof een explosieve omgeving kan ontstaan. — de tekst tussen vierkante haakjes kan worden gebruikt om specifieke elektrische, ventilatie-, verlichtings-, of andere apparatuur te specificeren, indien nodig en indien van toepassing.
Ontvlambare vaste stoffen (afdeling 2.7) | 1, 2 | — indien zich stofwolken kunnen vormen. — de tekst tussen vierkante haakjes kan worden gebruikt om specifieke elektrische, ventilatie-, verlichtings-, of andere apparatuur te specificeren, indien nodig en indien van toepassing.
P242 | Vonkvrij gereedschap gebruiken. | Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3 | — indien door de vluchtigheid van de vloeistof een explosieve omgeving kan ontstaan en de minimale ontstekingsenergie zeer laag is (dit is van toepassing op stoffen en mengsels waarvoor de ontstekingsenergie < 0,1 mJ is, bv. koolstofdisulfide (zwavelkoolstof)).
```

### eu-clp-regulation-1272-2008 p-3c19dad646279121077cda98 (cited by lk-e69b5b21-7c94-4d96-b9e5-4fd963ef5020, lk-e69b5b24-7c94-4d96-b9e5-4fd963ef5023)

```text
P243 | Maatregelen treffen om ontladingen van statische elektriciteit te voorkomen. | Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3 | — indien door de vluchtigheid van de vloeistof een explosieve omgeving kan ontstaan.
▼M4
P244 | Houd afsluiters en fittingen vrij van olie en vet. | Oxiderende gassen (sectie 2.4) | 1
▼M12
P250 | Malen/schokken/wrijving/… vermijden. | Ontplofbare stoffen (afdeling 2.1) | Ontplofbare stoffen en subklassen 1.1, 1.2, 1.3, 1.4, 1.5 | — indien de ontplofbare stof mechanisch gevoelig is …Toepasselijke ruwe behandeling door fabrikant/leverancier te specificeren.
▼M4
P251 | Ook na gebruik niet doorboren of verbranden. | Aerosolen (sectie 2.3) | 1, 2, 3
▼B
P260 | Stof/rook/gas/nevel/damp/spuitnevel niet inademen. | Acute toxiciteit bij inademing (afdeling 3.1) | 1, 2 | Toepasselijke voorwaarden door fabrikant/leverancier te specificeren.
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling (afdeling 3.8) | 1, 2
Specifieke doelorgaantoxiciteit bij herhaalde blootstelling (afdeling 3.9) | 1, 2
Huidcorrosie (afdeling 3.2) | 1A, 1B, 1C | — vermelden: stof of nevel niet inademen. — indien bij het gebruik stofdeeltjes of nevels kunnen worden ingeademd.
Voortplantingstoxiciteit — effecten op of via lactatie (afdeling 3.7) | Aanvullende categorie
▼M12
P261 | Inademing van stof/rook/gas/nevel/dampen/spuitnevel vermijden. | Acute toxiciteit bij inademing (afdeling 3.1) | 3, 4 | — mag weggelaten worden als P260 op het etiket staat De fabrikant/leverancier moet toepasselijke voorwaarden aangeven.
Sensibilisatie van de luchtwegen (afdeling 3.4) | 1, 1A, 1B
Huidsensibilisatie (afdeling 3.4) | 1, 1A, 1B
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; irritatie van de luchtwegen (afdeling 3.8) | 3
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; narcotische werking (afdeling 3.8) | 3
▼B
```

### eu-clp-regulation-1272-2008 p-017c1742d269b2140b8e8841 (cited by lk-e69b5b21-7c94-4d96-b9e5-4fd963ef5020, lk-e69b5b24-7c94-4d96-b9e5-4fd963ef5023)

```text
P262 | Mag niet in de ogen, op de huid of op de kleding komen. | Acute dermale toxiciteit (afdeling 3.1) | 1, 2
▼M12
P263 | Bij zwangerschap of borstvoeding aanraking vermijden. | Voortplantingstoxiciteit — effecten op of via lactatie (afdeling 3.7) | Aanvullende categorie
▼B
P264 | Na het werken met dit product … grondig wassen. | Acute orale toxiciteit (afdeling 3.1) | 1, 2, 3, 4 | Na behandeling te wassen lichaamsdelen door fabrikant/leverancier te specificeren.
Acute dermale toxiciteit (afdeling 3.1) | 1, 2
Huidcorrosie (afdeling 3.2) | 1A, 1B, 1C
Huidirritatie (afdeling 3.2) | 2
Oogirritatie (afdeling 3.3) | 2
Voortplantingstoxiciteit — effecten op of via lactatie (afdeling 3.7) | Aanvullende categorie
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling (afdeling 3.8) | 1, 2
Specifieke doelorgaantoxiciteit bij herhaalde blootstelling (afdeling 3.9) | 1
P270 | Niet eten, drinken of roken tijdens het gebruik van dit product. | Acute orale toxiciteit (afdeling 3.1) | 1, 2, 3, 4
Acute dermale toxiciteit (afdeling 3.1) | 1, 2
Voortplantingstoxiciteit — effecten op of via lactatie (afdeling 3.7) | Aanvullende categorie
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling (afdeling 3.8) | 1, 2
Specifieke doelorgaantoxiciteit bij herhaalde blootstelling (afdeling 3.9) | 1
P271 | Alleen buiten of in een goed geventileerde ruimte gebruiken. | Acute toxiciteit bij inademing (afdeling 3.1) | 1, 2, 3, 4
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; irritatie van de luchtwegen (afdeling 3.8) | 3
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; narcotische werking (afdeling 3.8) | 3
```

### eu-clp-regulation-1272-2008 p-1b918ac944b9370e7e20fa24 (context by lk-e69b5b22-7c94-4d96-b9e5-4fd963ef5021)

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

### eu-clp-regulation-1272-2008 p-7c946bf293af6800b68d8551 (cited by lk-e69b5b22-7c94-4d96-b9e5-4fd963ef5021, lk-e69b5b23-7c94-4d96-b9e5-4fd963ef5022)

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

### eu-clp-regulation-1272-2008 p-ca1832bf6e0daeaaa5becd1f (cited by lk-e69b5b22-7c94-4d96-b9e5-4fd963ef5021, lk-e69b5b23-7c94-4d96-b9e5-4fd963ef5022)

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

### eu-clp-regulation-1272-2008 p-d0f6b1d98a007ff485762545 (context by lk-e69b5b24-7c94-4d96-b9e5-4fd963ef5023, lk-e69b5b25-7c94-4d96-b9e5-4fd963ef5024)

```text
▼M2
P272 | Verontreinigde werkkleding mag de werkruimte niet verlaten. | Huidsensibilisatie (afdeling 3.4) | 1, 1A, 1B
▼B
P273 | Voorkom lozing in het milieu. | Gevaar voor het aquatisch milieu, acute aquatische toxiciteit (afdeling 4.1) | 1 | — indien dit niet het beoogde gebruik is.
Gevaar voor het aquatisch milieu, ►M2 aquatisch gevaar op lange termijn (afdeling 4.1) ◄ | 1, 2, 3, 4
▼M12 —————
▼M19
P280 | Draag beschermende handschoenen/beschermende kleding/oogbescherming/gelaatsbescherming/gehoorbescherming ... | Ontplofbare stoffen (afdeling 2.1) | Instabiele ontplofbare stoffen en subklassen 1.1, 1.2, 1.3, 1.4, 1.5 | Juiste soort persoonlijke beschermingsmiddel door fabrikant/leverancier te specificeren.
Ontvlambare gassen (afdeling 2.2) | Pyrofore gassen
Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3
Ontvlambare vaste stoffen (afdeling 2.7) | 1, 2
Zelfontledende stoffen en mengsels (afdeling 2.8) | Typen A, B, C, D, E, F
Pyrofore vloeistoffen (afdeling 2.9) | 1
Pyrofore vaste stoffen (afdeling 2.10) | 1
Voor zelfverhitting vatbare stoffen en mengsels (afdeling 2.11) | 1, 2
Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2, 3
Oxiderende vloeistoffen (afdeling 2.13) | 1, 2, 3
Oxiderende vaste stoffen (afdeling 2.14) | 1, 2, 3
Organische peroxiden (afdeling 2.15) | Typen A, B, C, D, E, F
Ongevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 1, 2, 3, 4
```

### eu-clp-regulation-1272-2008 p-4e0cb3aaa7e42c5d94519f43 (cited by lk-e69b5b25-7c94-4d96-b9e5-4fd963ef5024)

```text
Acute dermale toxiciteit (afdeling 3.1) | 1, 2, 3, 4 | — beschermende handschoenen/kleding specificeren. De fabrikant/leverancier kan in voorkomend geval het soort bescherming nader specificeren.
Huidcorrosie (afdeling 3.2) | 1A, 1B, 1C | — beschermende handschoenen/kleding en oog-/gelaatsbescherming specificeren. De fabrikant/leverancier kan in voorkomend geval het soort bescherming nader specificeren.
Huidirritatie (afdeling 3.2) | 2 | — beschermende handschoenen specificeren. De fabrikant/leverancier kan in voorkomend geval het soort bescherming nader specificeren.
Huidsensibilisatie (afdeling 3.4) | 1, 1A, 1B
Ernstig oogletsel (afdeling 3.3) | 1 | — oog-/gelaatsbescherming specificeren. De fabrikant/leverancier kan in voorkomend geval het soort bescherming nader specificeren.
Oogirritatie (afdeling 3.3) | 2
Mutageniteit in geslachtscellen (afdeling 3.5) | 1A, 1B, 2 | Juiste soort bescherming door fabrikant/leverancier te specificeren.
Kankerverwekkendheid (afdeling 3.6) | 1A, 1B, 2
Voortplantingstoxiciteit (afdeling 3.7) | 1A, 1B, 2
▼M4 —————
▼M12
P282 | Koude-isolerende handschoenen en hetzij gelaatsbescherming hetzij oogbescherming dragen. | Gassen onder druk (afdeling 2.5) | Sterk gekoeld vloeibaar gas
P283 | Vuurbestendige of vlamvertragende kleding dragen. | Oxiderende vloeistoffen (afdeling 2.13) | 1
Oxiderende vaste stoffen (afdeling 2.14) | 1
P284 | [Bij ontoereikende ventilatie] adembescherming dragen. | Acute toxiciteit bij inademing (afdeling 3.1) | 1, 2 | — de tekst tussen vierkante haakjes mag worden gebruikt als er op het punt van gebruik aanvullende informatie met de stof wordt verstrekt die aangeeft welke soort ventilatie toereikend zou zijn voor veilig gebruik. Bescherming door fabrikant/leverancier te specificeren.
Sensibilisatie van de luchtwegen (afdeling 3.4) | 1, 1A, 1B
▼M4 —————
▼M12
P231 + P232 | Inhoud onder inert gas/… gebruiken en bewaren. Tegen vocht beschermen. | Pyrofore vloeistoffen (afdeling 2.9) | 1 | …Geschikt(e) vloeistof of gas door fabrikant/leverancier te specificeren, indien „inert gas” niet van toepassing is.
Pyrofore vaste stoffen (afdeling 2.10) | 1
```

### eu-clp-regulation-1272-2008 p-8059c4014a72371ac2c05d87 (context by lk-e69b5b25-7c94-4d96-b9e5-4fd963ef5024)

```text
Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2, 3 | — indien de stof of het mengsel gemakkelijk reageert met het vocht in de lucht. … Geschikt(e) vloeistof of gas door fabrikant/leverancier te specificeren, indien „inert gas” niet van toepassing is.
▼M12 —————
▼B
Tabel 6.3
Voorzorgsmaatregelen i.v.m. reactie
Code | Voorzorgsmaatregelen i.v.m. reactie | Gevarenklasse | Gevarencategorie | Voorwaarden voor gebruik
(1) | (2) | (3) | (4) | (5)
▼M19
P301 | NA INSLIKKEN: | Acute orale toxiciteit (afdeling 3.1) | 1, 2, 3, 4
Huidcorrosie (afdeling 3.2) | 1, 1A, 1B, 1C
Aspiratiegevaar (afdeling 3.10) | 1
P302 | BIJ CONTACT MET DE HUID: | Pyrofore vloeistoffen (afdeling 2.9) | 1
Pyrofore vaste stoffen (afdeling 2.10) | 1
Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2
Acute dermale toxiciteit (afdeling 3.1) | 1, 2, 3, 4
Huidirritatie (afdeling 3.2) | 2
Huidsensibilisatie (afdeling 3.4) | 1, 1A, 1B
▼B
P303 | BIJ CONTACT MET DE HUID (of het haar): | Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3
Huidcorrosie (afdeling 3.2) | 1A, 1B, 1C
```

### eu-clp-regulation-1272-2008 p-67f46975c306a76f96a25d43 (context by lk-e69b5b27-7c94-4d96-b9e5-4fd963ef5026)

```text
▼M2
P304 | NA INADEMING: | Acute toxiciteit bij inademing (afdeling 3.1) | 1, 2, 3, 4
Huidcorrosie (afdeling 3.2) | 1A, 1B, 1C
Sensibilisatie van de luchtwegen (afdeling 3.4) | 1, 1A, 1B
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; irritatie van de luchtwegen (afdeling 3.8) | 3
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; narcotische werking (afdeling 3.8) | 3
▼B
P305 | BIJ CONTACT MET DE OGEN: | Huidcorrosie (afdeling 3.2) | 1A, 1B, 1C
Ernstig oogletsel/oogirritatie (afdeling 3.3) | 1
Oogirritatie (afdeling 3.3) | 2
P306 | NA MORSEN OP KLEDING: | Oxiderende vloeistoffen (afdeling 2.13) | 1
Oxiderende vaste stoffen (afdeling 2.14) | 1
▼M4 —————
▼M4
P308 | NA (mogelijke) blootstelling: | Mutageniteit in geslachtscellen (sectie 3.5) | 1A, 1B, 2
Kankerverwekkendheid (sectie 3.6) | 1A, 1B, 2
Voortplantingstoxiciteit (sectie 3.7) | 1A, 1B, 2
Voortplantingstoxiciteit — effecten op of via lactatie (sectie 3.7) | Aanvullende categorie
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling (sectie 3.8) | 1, 2
▼M4 —————
```

### eu-clp-regulation-1272-2008 p-7087a1f822f460abb6f42631 (cited by lk-e69b5b27-7c94-4d96-b9e5-4fd963ef5026)

```text
▼M4
P310 | Onmiddellijk een ANTIGIFCENTRUM/arts/… raadplegen | Acute orale toxiciteit (sectie 3.1) | 1, 2, 3 | … De fabrikant/leverancier moet een geschikte bron van spoedeisend medisch advies specificeren.
Acute dermale toxiciteit (sectie 3.1) | 1, 2
Acute toxiciteit bij inademing (sectie 3.1) | 1, 2
Huidcorrosie (sectie 3.2) | 1A, 1B, 1C
Ernstig oogletsel/oogirritatie (punt 3.3) | 1
Aspiratiegevaar (sectie 3.10) | 1
P311 | Een ANTIGIFCENTRUM/arts/… raadplegen | Acute toxiciteit bij inademing (sectie 3.1) | 3 | … De fabrikant/leverancier moet een geschikte bron van spoedeisend medisch advies specificeren.
Sensibilisatie van de luchtwegen (sectie 3.4) | 1, 1A, 1B
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling (sectie 3.8) | 1, 2
▼M12
P312 | Bij onwel voelen een ANTIGIFCENTRUM/arts/… raadplegen. | Acute toxiciteit bij orale blootstelling (afdeling 3.1) | 4 | …De fabrikant/leverancier moet een geschikte bron van spoedeisend medisch advies specificeren.
Acute dermale toxiciteit (afdeling 3.1) | 3, 4
Acute toxiciteit bij inademing (afdeling 3.1) | 4
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; irritatie van de luchtwegen (afdeling 3.8) | 3
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; narcotische werking (afdeling 3.8) | 3
▼M2
P313 | Een arts raadplegen. | Huidirritatie (afdeling 3.2) | 2, 3
Oogirritatie (afdeling 3.3) | 2
Huidsensibilisatie (afdeling 3.4) | 1, 1A, 1B
```

### eu-clp-regulation-1272-2008 p-a0b3355eee7dfeec6b5a7846 (context by lk-e69b5b27-7c94-4d96-b9e5-4fd963ef5026)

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

### flemish-environmental-enforcement-government-decree-2025-05-23 p-34fc72a794ef32b0eb20e226 (context by lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56)

```text
19° verordening (EU) nr. 1179/2012 van de Commissie van 10 december 2012 tot vaststelling van criteria die bepalen wanneer kringloopglas overeenkomstig Richtlijn 2008/98/EG van het Europees Parlement en de Raad niet langer als afval wordt aangemerkt;
20° verordening (EU) nr. 715/2013 van de Commissie van 25 juli 2013 tot vaststelling van criteria die bepalen wanneer koperschroot overeenkomstig Richtlijn 2008/98/EG van het Europees Parlement en de Raad niet langer als afval wordt aangemerkt;
21° verordening (EU) nr. 1257/2013 van het Europees Parlement en de Raad van 20 november 2013 inzake scheepsrecycling, en tot wijziging van Verordening (EG) nr. 1013/2006 en van Richtlijn 2009/16/EG;
22° verordening (EU) nr. 511/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende voor gebruikers bestemde nalevingsmaatregelen uit het Protocol van Nagoya inzake toegang tot genetische rijkdommen en de eerlijke en billijke verdeling van voordelen voortvloeiende uit hun gebruik in de Unie;
23° verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van Verordening (EG) nr. 842/2006;
24° verordening (EU) nr. 1143/2014 van het Europees Parlement en de Raad van 22 oktober 2014 betreffende de preventie en beheersing van de introductie en verspreiding van invasieve uitheemse soorten;
25° verordening (EU) nr. 1357/2014 van de Commissie van 18 december 2014 ter vervanging van bijlage III bij Richtlijn 2008/98/EG van het Europees Parlement en de Raad betreffende afvalstoffen en tot intrekking van een aantal richtlijnen;
26° verordening (EU) 2017/852 van het Europees Parlement en de Raad van 17 mei 2017 betreffende kwik, en tot intrekking van Verordening (EG) nr. 1102/2008;
27° uitvoeringsverordening (EU) 2018/2066 van de Commissie van 19 december 2018 inzake de monitoring en rapportage van de emissies van broeikasgassen overeenkomstig Richtlijn 2003/87/EG van het Europees Parlement en de Raad en tot wijziging van Verordening (EU) nr. 601/2012 van de Commissie;
28° verordening (EU) 2019/1021 van het Europees Parlement en de Raad van 20 juni 2019 betreffende persistente organische verontreinigende stoffen;
29° gedelegeerde verordening (EU) 2019/1666 van de Commissie van 24 juni 2019 tot aanvulling van Verordening (EU) 2017/625 van het Europees Parlement en de Raad wat betreft de voorwaarden voor de monitoring van het vervoer en de aankomst van zendingen van bepaalde goederen van de grenscontrolepost van aankomst tot de inrichting op de plaats van bestemming in de Unie;
30° verordening (EU) 2024/573 van het Europees Parlement en de Raad van 7 februari 2024 betreffende gefluoreerde broeikasgassen, tot wijziging van Richtlijn (EU) 2019/1937 en tot intrekking van Verordening (EU) nr. 517/2014;
31° verordening (EU) 2024/590 van het Europees Parlement en de Raad van 7 februari 2024 betreffende stoffen die de ozonlaag afbreken, en tot intrekking van Verordening (EG) nr. 1005/2009;
32° verordening (EU) 2024/1157 van het Europees Parlement en de Raad van 11 april 2024 betreffende de overbrenging van afvalstoffen, tot wijziging van de Verordeningen (EU) nr. 1257/2013 en (EU) 2020/1056 en tot intrekking van Verordening (EG) nr. 1013/2006;
33° verordening (EU) 2023/1542 van het Europees Parlement en de Raad van 12 juli 2023 inzake batterijen en afgedankte batterijen, tot wijziging van Richtlijn 2008/98/EG en Verordening (EU) 2019/1020 en tot intrekking van Richtlijn 2006/66/EG;
34° verordening (EU) 2024/1781 van het Europees Parlement en de Raad van 13 juni 2024 betreffende de totstandbrenging van een kader voor het vaststellen van vereisten inzake ecologisch ontwerp voor duurzame producten, tot wijziging van Richtlijn (EU) 2020/1828 en Verordening (EU) 2023/1542, en tot intrekking van Richtlijn 2009/125/EG.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-7f3ee4ef34cf42ca67fcc971 (cited by lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56; excerpt; retrieve the complete passage with source.passages)

```text
ART 24. (vanaf 2026-07-23)
Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, wordt beschouwd als een inbreuk:
Artikel | Wettelijke verplichting
3.2.1.1, § 6 | Het gedeelte van de kostprijs van een product dat wordt doorgerekend om de kosten te dekken die verbonden zijn aan de uitvoering van de aanvaardingsplicht, moet zichtbaar worden vermeld op de factuur, tenzij het anders is bepaald in dit besluit, in de aanvaardingsplichtconvenant of in het individuele aanvaardingsplichtplan.
3.2.1.1, § 7 | De eindverkoper van producten waarvoor de aanvaardingsplicht geldt, moet op een duidelijk zichtbare plaats in elk van zijn verkooppunten een bericht aanbrengen waarop is aangegeven op welke wijze hij voldoet aan de bepalingen van dit besluit en op welke wijze de koper het product kan laten herstellen of zich kan ontdoen van zijn afgedankte product. Ook bij verkoop buiten een verkoopsruimte moet de consument daarover geïnformeerd worden.
3.2.1.2, § 1 | De wijze waarop aan de aanvaardingsplicht wordt voldaan, wordt vastgelegd in een van de volgende documenten: 1° een individueel aanvaardingsplichtplan als vermeld in paragraaf 2 en onderafdeling 3.2.3; 2° een aanvaardingsplichtconvenant als vermeld in paragraaf 2 en artikel 3.2.2.1/1.
3.2.1.2, § 1/1 | De producent waarvoor de aanvaardingsplicht geldt, kan aan de aanvaardingsplicht voldoen door: 1° te beschikken over een door de OVAM goedgekeurd individueel aanvaardingsplichtplan; 2° rechtstreeks of onrechtstreeks, via hun organisatie, door een toetredingsovereenkomst, aangesloten te zijn bij een beheersorganisme als vermeld in artikel 3.2.2.1, o
[... 8766 characters after]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-4cb2de3a3e14936a67e2471e (context by lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56; excerpt; retrieve the complete passage with source.passages)

```text
3.2.2.1/1, § 3 | Een aanvaardingsplichtconvenant is verbindend voor de partijen. Naargelang van wat bepaald is in de aanvaardingsplichtconvenant, is ze ook verbindend voor al de leden van de organisaties van ondernemingen die conform paragraaf 1, tweede lid, een mandaat hebben gegeven, tenzij een producent via een individueel aanvaardingsplichtplan of een andere aanvaardingsplichtconvenant aan zijn aanvaardingsplicht voldoet.
3.2.2.2, § 1, eerste lid | Alle documenten die in het kader van de uitvoering van een aanvaardingsplichtconvenant moeten worden opgesteld en die van strategisch belang zijn, worden ter goedkeuring voorgelegd aan de OVAM. Dat zijn ten minste het beheersplan, de lastenboeken en het communicatieplan.
3.2.2.2, § 2, eerste lid | In afwijking van paragraaf 1 worden het financieel plan en de toetredingsovereenkomst voor advies voorgelegd.
3.2.3.4 | De houder van de goedkeuring, vermeld in artikel 3.2.3.2, 3°, is verplicht om, wijzigingen van de volgende gegevens in zijn dossier onmiddellijk mee te delen aan de OVAM met een beveiligde zending: 1° naam, rechtsvorm, zetel en nummer van het handelsregister of een overeenstemmend registratie- en ondernemingsnummer; 2° zijn woonplaats, adres of fax- en telefoonnummer en, in voorkomend geval, adres, fax- en telefoonnummer van de maatschappelijke zetels, de administratieve zetels en de exploitatiezetels of van de standplaats binnen het Vlaamse Gewest; 3° het voorwerp van het goedgekeurde individuele aanvaardingsplichtplan; 4° de verbintenissen in het goedgekeurde individuele aanvaardingsplichtplan.
3.3.1, eerste lid, tweede zin | Elke individuele producent die gevat wordt door deze uitgebreide producentenverantwoordelijkheid moet toetreden tot een collectief plan.
3.3.2, eerste en tweede zin | Ter uitvoering van het collectieve plan stellen de producenten jaarlijks een actieplan op. Het actieplan wordt jaarlijks ingediend voor 1 oktober van het jaar voorafgaand aan het jaar waarop het actieplan betrekking heeft.
3.3.3, eerste lid | Het collectieve plan en het jaarlijks actieplan moeten ter goedkeuring worden voorgelegd aan de OVAM.
3.3.5 | Jaarlijks wordt voor 1 april gerapporteerd over de uitvoering van het collectieve plan gedurende het voorgaande kalenderjaar.
3.4.1.2, eerste lid | De sector van de uitgevers van gratis regionale pers: 1° stelt gratis stickers ter beschikking van de mensen die dat willen ter beperking van de verspreiding van ongewenst reclamedrukwerk en gratis regionale pers; 2° rapporteert aan de OVAM over het aantal verdeelde stickers en het gebruik van de stickers.
3.4.2.5, eerste lid | De voertuigproducenten verschaffen aan de erkende centra voor het depollueren, ontmantelen en vernietigen van afgedankte voertuigen binnen zes maanden nadat een nieuw voertuigtype in de handel is gebracht, alle demontage-informatie. In die informatie worden de verschillende voertuigonderdelen en -materialen en de plaats van alle gevaarlijke stoffen in de voertuigen aangegeven.
3.4.2.5, tweede lid | De producenten van voertuigonderdelen verschaffen op verzoek van de erkende centra voor het depollueren, ontmantelen en vernietigen van afgedankte voertuigen, rekening houdend met de vertrouwelijkheid van commerciële en industriële gegevens, ook demontage-informatie, informatie over de opslag en informatie over het testen van onderdelen die opnieuw kunnen worden gebruikt.
3.4.3.4, eerste lid | De eindverkoper van banden of de organisatie die hiervoor is aangeduid, bezorgt de OVAM voor 1 juli van elk jaar een overzicht van de totale hoeveelheid afvalbanden uitgedrukt in kilogram en soorten, die in het kader van de uitoefening van de aanvaardingsplicht in ontvangst werd genomen gedurende het voorgaande kalenderjaar.
3.4.3.4, tweede lid | De tussenhandelaar in banden of de organisatie die hiervoor is aangeduid, bezorgt de OVAM voor 1 juli van elk jaar een overzicht van de totale hoeveelheid afvalbanden, inclusief die welke in aanmerking komen voor hergebruik, uitgedrukt in kilogram en soorten die in het kader van de uitoefening van de aanvaardingsplicht in ontvangst werd genomen gedurende het voorgaande kalenderjaar.
3.4.3.4, derde lid | De producent van banden of de organisatie die hiervoor is aangeduid, stelt voor 1 juli van elk jaar de volgende gegevens over het voorgaande kalenderjaar ter beschikking van de OVAM : 1° de totale hoeveelheid banden, uitgedrukt in kilogram, soorten en aantallen, die in het Vlaamse Gewest in omloop werd gebracht; 2° de totale hoeveelheid afvalbanden, inclusief die welke in aanmerking komen voor hergebruik, uitgedrukt in kilogram en soorten, die in het kader van de uitoefening van de aanvaardingsplicht werd ingezameld; 3° de inrichtingen waar en de wijze waarop de ingezamelde afvalbanden werden verwerkt; 4° de totale hoeveelheid afvalbanden, uitgedrukt in kilogram, die: a) werd uitgesorteerd voor hergebruik; b) een nieuw loopvlak kreeg; c) werd gebruikt voor materiaalrecyclage; d) energetisch werd gevaloriseerd; 5° de totale hoeveelheden rubber, staal en textiel afkomstig van de recyclage van afvalbanden die gebruikt zijn, opgedeeld per toepassing.
3.4.4.7, derde lid | De doelstellingen, vermeld in het eerste en het tweede lid, gelden voor elk van de categorieën, vermeld in artikel 3.4.4.2, en worden jaarlijks gerapporteerd aan de OVAM voor 1 juli overeenkomstig artikel 3.4.4.12 en 5.2.5.4.
3.4.4.9 | De producenten van EEA zorgen ervoor, in het bijzonder met voorlichtingscampagnes, dat de eindgebruikers volledig worden geïnformeerd over: 1° de verplichting om EEA selectief aan te bieden; 2° de voor hen beschikbare inzamelings- en recyclagesystemen; 3° hun rol bij de bevordering van hergebruik, recyclage en andere nuttige toepassing van afgedankte EEA; 4° de mogelijke gevolgen voor het milieu en de volksgezondheid van de aanwezigheid van gevaarlijke bestanddelen in EEA; 5° de betekenis van het symbool van de doorgestreepte vuilnisbak op wieltjes.
3.4.4.10 | De producenten van EEA, of de organisatie die ze
[... 4420 more characters]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-a2544eca13cd09b72fab724f (context by lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56; excerpt; retrieve the complete passage with source.passages)

```text
3.4.4.14 | De producenten van EEA of de organisatie die ze daarvoor hebben aangewezen, organiseren minimaal tweemaal per jaar een overleg met de verwerkers en hergebruikcentra met het oog op hergebruik en een betere recycleerbaarheid van de EEA.
3.4.5.5 | De producenten van batterijen en accu's zorgen ervoor, in het bijzonder door middel van voorlichtingscampagnes, dat de eindgebruikers volledig worden geïnformeerd over: 1° de potentiële effecten van in batterijen en accu's gebruikte stoffen op het milieu en de menselijke gezondheid; 2° de wenselijkheid dat afgedankte batterijen en accu's niet als ongesorteerd huishoudelijk en vergelijkbaar afval worden weggegooid, en dat wordt deelgenomen aan de gescheiden inzameling ervan, om de verwerking en recycling te vergemakkelijken; 3° de voor hen beschikbare inzamelings- en recyclingsystemen; 4° hun rol bij de recycling van afgedankte batterijen en accu's; 5° de betekenis van het symbool van de doorgestreepte vuilnisbak op wieltjes en van de chemische symbolen Hg, Cd en Pb.
3.4.5.5/1, eerste lid | De producenten van batterijen en accu's worden eenmalig geregistreerd en krijgen bij registratie een registratienummer toegekend. Voor de registratie stellen de producenten de volgende gegevens ter beschikking van de OVAM of van de organisatie die ze daarvoor hebben aangewezen: 1° de naam van de producent en, in voorkomend geval, de commerciële benamingen waaronder hij zijn activiteiten ontplooit; 2° de adres(sen) van de producent: postcode en plaats, straatnaam en huisnummer, land, URL en telefoonnummer, alsook, in voorkomend geval, de contactpersoon, het fax en het e-mailadres van de producent; 3° de vermelding van het type batterijen of accu's dat door de producent op de markt wordt gebracht: draagbare batterijen en accu's, industriële batterijen en accu's of autobatterijen en -accu's; 4° de informatie over de wijze waarop de producent zijn verantwoordelijkheden nakomt: met een individuele of een collectieve regeling; 5° de datum van de registratieaanvraag; 6° de nationale identificatiecode van de producent, inclusief Europees belastingnummer of nationaal belastingnummer van de producent (facultatief); 7° de verklaring dat de verstrekte informatie waarheidsgetrouw is.
3.4.5.5/1, tweede lid | Bij wijziging van de geregistreerde gegevens moeten de producenten van batterijen en accu's de OVAM of de organisatie die is aangewezen voor de uitvoering van de registratie, daarvan uiterlijk een maand na de wijziging op de hoogte brengen. Als producenten niet langer actief zijn, moeten ze zich uitschrijven uit het register met een kennisgeving aan de OVAM of aan de organisatie die is aangewezen om van de registratie uit te voeren.
3.4.5.6 | De producenten van batterijen en accu's of de organisatie die zij hiervoor hebben aangeduid, stellen voor 1 april van elk jaar de volgende gegevens over het voorgaande kalenderjaar ter beschikking van de OVAM: 1° de totale hoeveelheid batterijen en accu's, uitgedrukt in kilogram, die in het Vlaamse Gewest op de markt werd gebracht, opgesplitst in de categorieën draagbare, industriële en autobatterijen en -accu's en de volgende soorten: a) zink-bruinsteenbatterijen en -accu's; b) alkali-mangaanbatterijen en -accu's; c) zilveroxidebatterijen en -accu's; d) zink-luchtbatterijen en -accu's; e) primaire lithiumbatterijen en -accu's; f) nikkel-cadmiumbatterijen en -accu's; g) loodhoudende batterijen en -accu's; h) nikkelmetaalhydride batterijen en -accu's; i) herlaadbare lithiumbatterijen en -accu's; j) overige batterijen en -accu's; 2° de totale hoeveelheid afgedankte batterijen en accu's, uitgedrukt in kilogram, die in het kader van de uitoefening van de aanvaardingsplicht werd ingezameld, opgesplitst in de volgende soorten: a) afgedankte knoopcellen; b) afgedankte alkali-mangaan- en zink-bruinsteenbatterijen en -accu's en andere vergelijkbare afgedankte batterijen en accu's; c) afgedankte primaire lithiumbatterijen en -accu's; d) afgedankte nikkel-cadmiumbatterijen en -accu's; e) afgedankte loodbatterijen en accu's; f) afgedankte nikkel-metaalhydridebatterijen en -accu's; g) afgedankte herlaadbare lithiumbatterijen en -accu's; h) andere afgedankte batterijen en accu's. i) het inzamelpercentage voor draagbare batterijen en accu's, met vermelding van de berekeningswijze en de wijze waarop de benodigde gegevens voor de berekening van het inzamelpercentage zijn verkregen; 3° de inrichtingen en de wijze waarop de ingezamelde batterijen en accu's werden verwerkt of werden voorbereid voor hergebruik of opnieuw werden gebruikt als batterij of accu in eenzelfde of een andere toepassing; 4° het gehaalde recyclageniveau voor loodzuurbatterijen en accu's, nikkel-cadmiumbatterijen en -accu's, en andere afgedankte batterijen en accu's : hoeveelheid ingezamelde batterijen waarop recycling is toegepast; 5° het recyclagepercentage voor loodzuurbatterijen en -accu's, nikkel-cadmiumbatterijen en -accu's, en andere afgedankte batterijen en accu's, berekend overeenkomstig Verordening (EG) 493/2012 van 11 juni 2012 houdende nadere bepalingen voor de berekening van de recyclingrendementen van de recyclingprocessen van afgedankte batterijen en accu's overeenkomstig Richtlijn 2006/66/EG van het Europees Parlement en de Raad; 6° een overzicht van de acties voor preventie en de acties om gebruikte batterijen in eenzelfde of andere toepassing opnieuw op de markt te brengen.
3.4.6.4, eerste lid | De eindverkoper en de tussenhandelaar van olie of de organisatie die hiervoor is aangeduid, bezorgen de OVAM voor 1 juli van elk jaar een overzicht van de totale hoeveelheid afvalolie, uitgedrukt in liter, die in het kader van de uitoefening van de aanvaardingsplicht in ontvangst werd genomen gedurende het voorgaande kalenderjaar.
3.4.6.4, tweede lid | De producent van olie of de organisatie die hij hiervoor heeft aangeduid, stelt voor 1 juli van elk jaar de volgende gegevens over het voorgaande kalenderjaar ter beschikking van de OVAM: 1° de totale hoeveelheid 
[... 9828 more characters]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-3f4ff264ea5735b07ab2361b (cited by lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56; excerpt; retrieve the complete passage with source.passages)

```text
[... 6130 characters before]
teit tussen het centrale systeem voor de elektronische indiening en uitwisseling van informatie en documenten met betrekking tot de overbrenging van afvalstoffen en andere systemen of software, evenals andere technische en organisatorische vereisten die nodig zijn voor de praktische uitvoering van dergelijke elektronische indiening en uitwisseling van informatie en documenten. Wanneer de kennisgever geen zetel heeft in het land waar de afvalstoffen vertrekken, verloopt de indiening van een kennisgevingsdossier, de uitwisseling van informatie voor overbrengingen die vallen onder de voorafgaande schriftelijke kennisgeving en toestemming en het invullen van de vervoersdocumenten, vermeld in artikel 4 van verordening (EU) 2024/1157, via de systemen die de Europese Commissie aanbiedt. Voor overbrengingen die vallen onder de algemene informatieverplichtingen, vermeld in artikel 4 van verordening (EU) 2024/1157, wordt de informatie uitgewisseld via de systemen die de Europese Commissie aanbiedt.
7.1.3, eerste lid | Tenzij het anders bepaald is in dit hoofdstuk, zijn de volgende actoren ertoe gehouden afvalstoffen- en materiaalgegevens te verschaffen op eenvoudig verzoek van de OVAM: 1° de inzamelaar, afvalstoffenhandelaar of -makelaar; 2° de inrichtingen voor het verwerken van afvalstoffen; 3° de afvalstoffenproducenten van bedrijfsafvalstoffen; 4° de gemeenten en de verenigingen van gemeenten, belast met afvalstoffenbeheer; 5° de grondstoffenproducent; 6° de grondstoffengebruiker.
7.3.1.2, § 1 | De afvalstoffenproducenten die zijn opgenomen in de selectie, vermeld in artikel 7.3.1.1, eerste lid, brengen verslag uit over de afvalstoffen die in het vorige kalenderjaar geproduceerd zijn. De grondstoffenproducenten die geen vergunde inrichting uitbaten voor de verwerking van afvalstoffen, brengen verslag uit over de grondstoffen die in het vorige kalenderjaar geproduceerd zijn.
7.3.1.2, § 2 | De verslaggeving heeft betrekking op alle bedrijfsafvalstoffen, met uitzondering van de met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen die door of in opdracht van de gemeente zijn ingezameld of opgehaald. De verslaggeving bevat jaartotalen uit het register van geproduceerde afvalstoffen, vermeld in artikel 7.2.1.1. Voor bedrijfsafvalstoffen die in aard, samenstelling, verwerkingswijze, afvalstoffeninzamelaar, afvalstoffenhandelaar of -makelaar of afvalstoffenverwerker verschillen, moeten per exploitatiezetel afzonderlijke totalen worden ingevuld.
7.3.1.2, § 3 | De verslaggeving heeft betrekking op alle geproduceerde grondstoffen. De verslaggeving bevat de jaartotalen uit het uitgaande materialenregister, vermeld in artikel 7.2.2.2. Voor materialen die in aard, samenstelling, toepassingswijze of bestemming verschillen, moeten afzonderlijke totalen worden ingevuld.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-5997df877459836bd079ce46 (context by lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56; excerpt; retrieve the complete passage with source.passages)

```text
7.3.1.3 | De verslaggeving over de productie van bedrijfsafvalstoffen kan verlopen overeenkomstig artikel 2 en 3 van het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag, voor de datum die daarin wordt bepaald, en door middel van het deelformulier "Identificatiegegevens" en, het deelformulier "Afvalstoffenmelding voor producenten" van het integrale milieujaarverslag, waarvan het model als bijlage I bij het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag is gevoegd. De verslaggeving over de productie van grondstoffen kan gebeuren via het webloket van het integrale milieujaarverslag voor de datum die wordt bepaald in artikel 2 en 3 van het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag.
7.3.2.1 | De gemeentelijke overheden of de verenigingen van gemeenten, belast met het afvalstoffenbeheer, melden driemaandelijks aan de OVAM gegevens over de door hen of in hun opdracht ingezamelde huishoudelijke afvalstoffen en daarmee vergelijkbare bedrijfsafvalstoffen en de inzameling van huishoudelijk restafval door privaatrechtelijke inzamelaars op het grondgebied van de gemeente. De gemeentelijke overheden of de verenigingen van gemeenten, belast met het afvalstoffenbeheer, kunnen de uitvoering van die meldingen geheel of gedeeltelijk delegeren aan andere instanties. Ze brengen de OVAM voor het begin van elk kwartaal op de hoogte van de wijzigingen in die delegaties. Ze blijven wel verantwoordelijk voor de correcte en tijdige melding van de gegevens. Een kwartaal is een periode van drie opeenvolgende kalendermaanden. Het eerste kwartaal van een jaar start op 1 januari van dat jaar, het tweede kwartaal start op 1 april, het derde kwartaal start op 1 juli en het vierde kwartaal start op 1 oktober. De meldingen van inzamelingen die plaats vonden in een hierboven gespecificeerd kwartaal, moeten uiterlijk gedaan worden op de laatste dag van de tweede maand volgend op dat kwartaal.
7.3.2.2, eerste en tweede lid | De driemaandelijkse meldingen, vermeld in artikel 7.3.2.1, worden elektronisch bezorgd aan de OVAM en bevatten kwartaaltotalen of meer gedetailleerde gegevens die samen de kwartaaltotalen vormen, uit het afvalstoffenregister van de afvalstoffen die de gemeente ingezameld heeft of die in opdracht van de gemeente ingezameld zijn, vermeld in artikel 7.2.1.3, en kwartaaltotalen of meer gedetailleerde gegevens die samen de kwartaaltotalen vormen, van het ingezamelde huishoudelijk restafval door privaatrechtelijke inzamelaars op het grondgebied van de gemeente. De driemaandelijkse meldingen van gegevens, vermeld in artikel 7.3.2.1, hebben betrekking op de oorsprong, de aard, de hoeveelheid, de inzamelwijze, de verwerkingswijze en de bestemming van de afvalstoffen. Verder hebben ze betrekking op de identificatie van de melding, de periode waarin de afvalstoffen zijn ingezameld, en, als dat van toepassing is, de identificatie van de inzamelaar, afvalstoffenhandelaar of makelaar.
7.3.3.1 | De geregistreerde inzamelaars, afvalstoffenhandelaars of -makelaars van afvalstoffen melden driemaandelijks aan de OVAM gegevens over de andere afvalstoffen dan huishoudelijke afvalstoffen en met huishoudelijke afvalstoffen vergelijkbare afvalstoffen die ze in het Vlaamse Gewest ingezameld hebben. Ze kunnen de uitvoering van de meldingen delegeren aan een derde partij, maar ze blijven zelf verantwoordelijk voor de tijdige uitvoering van alle meldingen. Een kwartaal is een periode van drie opeenvolgende kalendermaanden. Het eerste kwartaal van een jaar start op 1 januari van dat jaar, het tweede kwartaal start op 1 april, het derde kwartaal start op 1 juli en het vierde kwartaal start op 1 oktober. De meldingen van inzamelingen van afvalstoffen die plaats vonden in een hierboven gespecificeerd kwartaal, moeten uiterlijk gebeuren op de laatste dag van de tweede maand volgend op dat kwartaal.
7.3.3.2, eerste en tweede lid | De driemaandelijkse meldingen, vermeld in artikel 7.3.3.1, worden elektronisch bezorgd aan de OVAM en bevatten kwartaaltotalen of meer gedetailleerde gegevens die samen de kwartaaltotalen vormen, uit de afvalstoffenregisters, vermeld in artikel 7.2.1.2. De driemaandelijkse meldingen van gegevens, vermeld in artikel 7.3.3.1, hebben betrekking op de oorsprong, de aard, de hoeveelheid, de geregistreerde vervoerder, de verwerkingswijze en de bestemming van de ingezamelde afvalstoffen. Verder hebben ze betrekking op de identificatie van de melding en de periode waarin de afvalstoffen zijn ingezameld.
7.3.4.1 | De exploitanten van een vergunde inrichting voor het verwerken van afvalstoffen melden driemaandelijks aan de OVAM gegevens over de door hen geproduceerde grondstoffen. Ze kunnen de uitvoering van de meldingen delegeren aan een derde partij, maar ze blijven zelf verantwoordelijk voor de tijdige uitvoering van alle meldingen. Een kwartaal is een periode van drie opeenvolgende kalendermaanden. Het eerste kwartaal van een jaar start op 1 januari van dat jaar, het tweede kwartaal start op 1 april, het derde kwartaal start op 1 juli en het vierde kwartaal start op 1 oktober. De meldingen van de geproduceerde grondstoffen die afgevoerd werden in een hierboven gespecificeerd kwartaal moeten uiterlijk gebeuren op de laatste dag van de tweede maand volgend op dat kwartaal.
7.3.4.2, eerste en tweede lid | De driemaandelijkse meldingen, vermeld in artikel 7.3.5.1, worden elektronisch bezorgd aan de OVAM en bevatten kwartaaltotalen of meer gedetailleerde gegevens die samen de kwartaaltotalen vormen, uit het materialenregister, vermeld in artikel 7.2.2.2. De driemaandelijkse meldingen van gegevens, vermeld in artikel 7.3.5.1, hebben betrekking op de aard, de hoeveelheid, de toepassingswijze en de bestemming van de geproduceerde grondstoffen. Verder hebben ze betrekking op de identificatie van de melding, de periode waarin de grondstoffen afgevoerd werden, en, als dat
[... 2555 more characters]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-ae9918abe3a303bb68aa618a (context by lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56)

```text
Art. 23. Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 15 juli 2011 tot uitvoering van het decreet van 8 mei 2009 betreffende de diepe ondergrond en tot wijziging van diverse besluiten, wordt beschouwd als een inbreuk:
artikel | wettelijke verplichting
11, § 4, eerste en tweede volzin | Tijdens de duur van de winningsvergunning voor koolwaterstoffen en de eerste vijf jaar na het beëindigen van de winning wordt het meetplan jaarlijks geactualiseerd, en daarna vijfjaarlijks. Die actualiseringen worden met een beveiligde zending aan de minister gemeld.
11, § 5, tweede lid | De resultaten van de metingen worden jaarlijks met een beveiligde zending aan de minister gerapporteerd.
14, § 1, eerste lid | De houder van een winningsvergunning voor koolwaterstoffen dient jaarlijks voor het einde van de derde maand na het aflopen van een winningsperiode per beveiligde zending een aangifte in bij de minister met daarin een opgave van de in de voorbije winningsperiode gewonnen hoeveelheid koolwaterstoffen, in voorkomend geval onverdeeld per type koolwaterstof.
14, § 1, tweede lid | De vergunninghouder noteert maandelijks de gewonnen hoeveelheid koolwaterstoffen, in voorkomend geval onderverdeeld per type koolwaterstof, in een daartoe bijgehouden register. Als hij daar om verzocht wordt, legt de vergunninghouder alle documenten en gegevens voor die nodig zijn om de juistheid van de aangegeven gewonnen hoeveelheid koolwaterstoffen te controleren.
14/38, § 4, eerste en tweede volzin | Tijdens de duur van de opsporingsvergunning voor aardwarmte wordt het meetplan tweejaarlijks geactualiseerd, en tijdens de duur van de winningsvergunning voor aardwarmte wordt het meetplan vijfjaarlijks geactualiseerd. Die actualiseringen worden met een beveiligde zending aan de minister gemeld.
14/38, § 5, tweede lid | De resultaten van de metingen worden jaarlijks aan de minister gerapporteerd.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-b3f67cdee910d8691a07e614 (cited by lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56; excerpt; retrieve the complete passage with source.passages)

```text
Art. 24. Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, wordt beschouwd als een inbreuk:
Artikel | Wettelijke verplichting
3.2.1.1, § 6 | Het gedeelte van de kostprijs van een product dat wordt doorgerekend om de kosten te dekken die verbonden zijn aan de uitvoering van de aanvaardingsplicht, moet zichtbaar worden vermeld op de factuur, tenzij het anders is bepaald in dit besluit, in de aanvaardingsplichtconvenant of in het individuele aanvaardingsplichtplan.
3.2.1.1, § 7 | De eindverkoper van producten waarvoor de aanvaardingsplicht geldt, moet op een duidelijk zichtbare plaats in elk van zijn verkooppunten een bericht aanbrengen waarop is aangegeven op welke wijze hij voldoet aan de bepalingen van dit besluit en op welke wijze de koper het product kan laten herstellen of zich kan ontdoen van zijn afgedankte product. Ook bij verkoop buiten een verkoopsruimte moet de consument daarover geïnformeerd worden.
3.2.1.2, § 1 | De wijze waarop aan de aanvaardingsplicht wordt voldaan, wordt vastgelegd in een van de volgende documenten: 1° een individueel aanvaardingsplichtplan als vermeld in paragraaf 2 en onderafdeling 3.2.3; 2° een aanvaardingsplichtconvenant als vermeld in paragraaf 2 en artikel 3.2.2.1/1.
3.2.1.2, § 1/1 | De producent waarvoor de aanvaardingsplicht geldt, kan aan de aanvaardingsplicht voldoen door: 1° te beschikken over een door de OVAM goedgekeurd individueel aanvaardingsplichtplan; 2° rechtstreeks of onrechtstreeks, via hun organisatie, door een toetredingsovereenkomst, aangesloten te zijn bij een beheersorganisme als vermeld in artikel 3.2.2.1, o
[... 9196 characters after]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-39779a8500c38b2897914121 (context by lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56; excerpt; retrieve the complete passage with source.passages)

```text
3.2.2.2, § 1, eerste lid | Alle documenten die in het kader van de uitvoering van een aanvaardingsplichtconvenant moeten worden opgesteld en die van strategisch belang zijn, worden ter goedkeuring voorgelegd aan de OVAM. Dat zijn ten minste het beheersplan, de lastenboeken en het communicatieplan.
3.2.2.2, § 2, eerste lid | In afwijking van paragraaf 1 worden het financieel plan en de toetredingsovereenkomst voor advies voorgelegd.
3.2.3.4 | De houder van de goedkeuring, vermeld in artikel 3.2.3.2, 3°, is verplicht om, wijzigingen van de volgende gegevens in zijn dossier onmiddellijk mee te delen aan de OVAM met een beveiligde zending: 1° naam, rechtsvorm, zetel en nummer van het handelsregister of een overeenstemmend registratie- en ondernemingsnummer; 2° zijn woonplaats, adres of fax- en telefoonnummer en, in voorkomend geval, adres, fax- en telefoonnummer van de maatschappelijke zetels, de administratieve zetels en de exploitatiezetels of van de standplaats binnen het Vlaamse Gewest; 3° het voorwerp van het goedgekeurde individuele aanvaardingsplichtplan; 4° de verbintenissen in het goedgekeurde individuele aanvaardingsplichtplan.
3.3.1, eerste lid, tweede zin | Elke individuele producent die gevat wordt door deze uitgebreide producentenverantwoordelijkheid moet toetreden tot een collectief plan.
3.3.2, eerste en tweede zin | Ter uitvoering van het collectieve plan stellen de producenten jaarlijks een actieplan op. Het actieplan wordt jaarlijks ingediend voor 1 oktober van het jaar voorafgaand aan het jaar waarop het actieplan betrekking heeft.
3.3.3, eerste lid | Het collectieve plan en het jaarlijks actieplan moeten ter goedkeuring worden voorgelegd aan de OVAM.
3.3.5 | Jaarlijks wordt voor 1 april gerapporteerd over de uitvoering van het collectieve plan gedurende het voorgaande kalenderjaar.
3.4.1.2, eerste lid | De sector van de uitgevers van gratis regionale pers: 1° stelt gratis stickers ter beschikking van de mensen die dat willen ter beperking van de verspreiding van ongewenst reclamedrukwerk en gratis regionale pers; 2° rapporteert aan de OVAM over het aantal verdeelde stickers en het gebruik van de stickers.
3.4.2.5, eerste lid | De voertuigproducenten verschaffen aan de erkende centra voor het depollueren, ontmantelen en vernietigen van afgedankte voertuigen binnen zes maanden nadat een nieuw voertuigtype in de handel is gebracht, alle demontage-informatie. In die informatie worden de verschillende voertuigonderdelen en -materialen en de plaats van alle gevaarlijke stoffen in de voertuigen aangegeven.
3.4.2.5, tweede lid | De producenten van voertuigonderdelen verschaffen op verzoek van de erkende centra voor het depollueren, ontmantelen en vernietigen van afgedankte voertuigen, rekening houdend met de vertrouwelijkheid van commerciële en industriële gegevens, ook demontage-informatie, informatie over de opslag en informatie over het testen van onderdelen die opnieuw kunnen worden gebruikt.
3.4.3.4, eerste lid | De eindverkoper van banden of de organisatie die hiervoor is aangeduid, bezorgt de OVAM voor 1 juli van elk jaar een overzicht van de totale hoeveelheid afvalbanden uitgedrukt in kilogram en soorten, die in het kader van de uitoefening van de aanvaardingsplicht in ontvangst werd genomen gedurende het voorgaande kalenderjaar.
3.4.3.4, tweede lid | De tussenhandelaar in banden of de organisatie die hiervoor is aangeduid, bezorgt de OVAM voor 1 juli van elk jaar een overzicht van de totale hoeveelheid afvalbanden, inclusief die welke in aanmerking komen voor hergebruik, uitgedrukt in kilogram en soorten die in het kader van de uitoefening van de aanvaardingsplicht in ontvangst werd genomen gedurende het voorgaande kalenderjaar.
3.4.3.4, derde lid | De producent van banden of de organisatie die hiervoor is aangeduid, stelt voor 1 juli van elk jaar de volgende gegevens over het voorgaande kalenderjaar ter beschikking van de OVAM : 1° de totale hoeveelheid banden, uitgedrukt in kilogram, soorten en aantallen, die in het Vlaamse Gewest in omloop werd gebracht; 2° de totale hoeveelheid afvalbanden, inclusief die welke in aanmerking komen voor hergebruik, uitgedrukt in kilogram en soorten, die in het kader van de uitoefening van de aanvaardingsplicht werd ingezameld; 3° de inrichtingen waar en de wijze waarop de ingezamelde afvalbanden werden verwerkt; 4° de totale hoeveelheid afvalbanden, uitgedrukt in kilogram, die: a) werd uitgesorteerd voor hergebruik; b) een nieuw loopvlak kreeg; c) werd gebruikt voor materiaalrecyclage; d) energetisch werd gevaloriseerd; 5° de totale hoeveelheden rubber, staal en textiel afkomstig van de recyclage van afvalbanden die gebruikt zijn, opgedeeld per toepassing.
3.4.4.7, derde lid | De doelstellingen, vermeld in het eerste en het tweede lid, gelden voor elk van de categorieën, vermeld in artikel 3.4.4.2, en worden jaarlijks gerapporteerd aan de OVAM voor 1 juli overeenkomstig artikel 3.4.4.12 en 5.2.5.4.
3.4.4.9 | De producenten van EEA zorgen ervoor, in het bijzonder met voorlichtingscampagnes, dat de eindgebruikers volledig worden geïnformeerd over: 1° de verplichting om EEA selectief aan te bieden; 2° de voor hen beschikbare inzamelings- en recyclagesystemen; 3° hun rol bij de bevordering van hergebruik, recyclage en andere nuttige toepassing van afgedankte EEA; 4° de mogelijke gevolgen voor het milieu en de volksgezondheid van de aanwezigheid van gevaarlijke bestanddelen in EEA; 5° de betekenis van het symbool van de doorgestreepte vuilnisbak op wieltjes.
3.4.4.10 | De producenten van EEA, of de organisatie die ze daarvoor hebben aangewezen, registreren zich. Daarvoor stellen ze de volgende gegevens ter beschikking van de OVAM of van de organisatie die ze daarvoor hebben aangewezen: 1° de naam van de producent of gevolmachtigde, het postnummer en de plaats, de straatnaam en het nummer, het land, het telefoon- en faxnummer, het e-mailadres en de voor- en achternaam van een contactpersoon. In geval van een gevolmachtigde als vermeld in a
[... 4236 more characters]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-2d464084862f2c296fc92d1b (context by lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56; excerpt; retrieve the complete passage with source.passages)

```text
3.4.5.5 | De producenten van batterijen en accu's zorgen ervoor, in het bijzonder door middel van voorlichtingscampagnes, dat de eindgebruikers volledig worden geïnformeerd over: 1° de potentiële effecten van in batterijen en accu's gebruikte stoffen op het milieu en de menselijke gezondheid; 2° de wenselijkheid dat afgedankte batterijen en accu's niet als ongesorteerd huishoudelijk en vergelijkbaar afval worden weggegooid, en dat wordt deelgenomen aan de gescheiden inzameling ervan, om de verwerking en recycling te vergemakkelijken; 3° de voor hen beschikbare inzamelings- en recyclingsystemen; 4° hun rol bij de recycling van afgedankte batterijen en accu's; 5° de betekenis van het symbool van de doorgestreepte vuilnisbak op wieltjes en van de chemische symbolen Hg, Cd en Pb.
3.4.5.5/1, eerste lid | De producenten van batterijen en accu's worden eenmalig geregistreerd en krijgen bij registratie een registratienummer toegekend. Voor de registratie stellen de producenten de volgende gegevens ter beschikking van de OVAM of van de organisatie die ze daarvoor hebben aangewezen: 1° de naam van de producent en, in voorkomend geval, de commerciële benamingen waaronder hij zijn activiteiten ontplooit; 2° de adres(sen) van de producent: postcode en plaats, straatnaam en huisnummer, land, URL en telefoonnummer, alsook, in voorkomend geval, de contactpersoon, het fax en het e-mailadres van de producent; 3° de vermelding van het type batterijen of accu's dat door de producent op de markt wordt gebracht: draagbare batterijen en accu's, industriële batterijen en accu's of autobatterijen en -accu's; 4° de informatie over de wijze waarop de producent zijn verantwoordelijkheden nakomt: met een individuele of een collectieve regeling; 5° de datum van de registratieaanvraag; 6° de nationale identificatiecode van de producent, inclusief Europees belastingnummer of nationaal belastingnummer van de producent (facultatief); 7° de verklaring dat de verstrekte informatie waarheidsgetrouw is.
3.4.5.5/1, tweede lid | Bij wijziging van de geregistreerde gegevens moeten de producenten van batterijen en accu's de OVAM of de organisatie die is aangewezen voor de uitvoering van de registratie, daarvan uiterlijk een maand na de wijziging op de hoogte brengen. Als producenten niet langer actief zijn, moeten ze zich uitschrijven uit het register met een kennisgeving aan de OVAM of aan de organisatie die is aangewezen om van de registratie uit te voeren.
3.4.5.6 | De producenten van batterijen en accu's of de organisatie die zij hiervoor hebben aangeduid, stellen voor 1 april van elk jaar de volgende gegevens over het voorgaande kalenderjaar ter beschikking van de OVAM: 1° de totale hoeveelheid batterijen en accu's, uitgedrukt in kilogram, die in het Vlaamse Gewest op de markt werd gebracht, opgesplitst in de categorieën draagbare, industriële en autobatterijen en -accu's en de volgende soorten: a) zink-bruinsteenbatterijen en -accu's; b) alkali-mangaanbatterijen en -accu's; c) zilveroxidebatterijen en -accu's; d) zink-luchtbatterijen en -accu's; e) primaire lithiumbatterijen en -accu's; f) nikkel-cadmiumbatterijen en -accu's; g) loodhoudende batterijen en -accu's; h) nikkelmetaalhydride batterijen en -accu's; i) herlaadbare lithiumbatterijen en -accu's; j) overige batterijen en -accu's; 2° de totale hoeveelheid afgedankte batterijen en accu's, uitgedrukt in kilogram, die in het kader van de uitoefening van de aanvaardingsplicht werd ingezameld, opgesplitst in de volgende soorten: a) afgedankte knoopcellen; b) afgedankte alkali-mangaan- en zink-bruinsteenbatterijen en -accu's en andere vergelijkbare afgedankte batterijen en accu's; c) afgedankte primaire lithiumbatterijen en -accu's; d) afgedankte nikkel-cadmiumbatterijen en -accu's; e) afgedankte loodbatterijen en accu's; f) afgedankte nikkel-metaalhydridebatterijen en -accu's; g) afgedankte herlaadbare lithiumbatterijen en -accu's; h) andere afgedankte batterijen en accu's. i) het inzamelpercentage voor draagbare batterijen en accu's, met vermelding van de berekeningswijze en de wijze waarop de benodigde gegevens voor de berekening van het inzamelpercentage zijn verkregen; 3° de inrichtingen en de wijze waarop de ingezamelde batterijen en accu's werden verwerkt of werden voorbereid voor hergebruik of opnieuw werden gebruikt als batterij of accu in eenzelfde of een andere toepassing; 4° het gehaalde recyclageniveau voor loodzuurbatterijen en accu's, nikkel-cadmiumbatterijen en -accu's, en andere afgedankte batterijen en accu's : hoeveelheid ingezamelde batterijen waarop recycling is toegepast; 5° het recyclagepercentage voor loodzuurbatterijen en -accu's, nikkel-cadmiumbatterijen en -accu's, en andere afgedankte batterijen en accu's, berekend overeenkomstig Verordening (EG) 493/2012 van 11 juni 2012 houdende nadere bepalingen voor de berekening van de recyclingrendementen van de recyclingprocessen van afgedankte batterijen en accu's overeenkomstig Richtlijn 2006/66/EG van het Europees Parlement en de Raad; 6° een overzicht van de acties voor preventie en de acties om gebruikte batterijen in eenzelfde of andere toepassing opnieuw op de markt te brengen.
3.4.6.4, eerste lid | De eindverkoper en de tussenhandelaar van olie of de organisatie die hiervoor is aangeduid, bezorgen de OVAM voor 1 juli van elk jaar een overzicht van de totale hoeveelheid afvalolie, uitgedrukt in liter, die in het kader van de uitoefening van de aanvaardingsplicht in ontvangst werd genomen gedurende het voorgaande kalenderjaar.
3.4.6.4, tweede lid | De producent van olie of de organisatie die hij hiervoor heeft aangeduid, stelt voor 1 juli van elk jaar de volgende gegevens over het voorgaande kalenderjaar ter beschikking van de OVAM: 1° de totale hoeveelheid olie, uitgedrukt in liter, die in het Vlaamse Gewest op de markt is gebracht; 2° de totale hoeveelheid afvalolie, uitgedrukt in liter, die in het kader van de uitoefening van de aanvaardingsplicht werd ingezameld. Hij geeft daarbij op een gemotiv
[... 10251 more characters]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-eca84831ece0a920659eb2c4 (cited by lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56; excerpt; retrieve the complete passage with source.passages)

```text
[... 4710 characters before]
iginele vervoersdocument en het originele attest van de bankgarantie, de borgsom of de gelijkwaardige verzekering per post naar de OVAM en laadt de andere bijlagen bij het kennisgevingsformulier op in het webloket. De kennisgever voegt dan geen afschrift en geen extra exemplaar voor elk doorvoerland toe. Elke informatie-uitwisseling tussen de kennisgever en de OVAM in het kader van de behandeling van de kennisgeving gebeurt dan via het webloket; 3° de kennisgever kan, als hij akkoord gaat met de digitale indiening en behandeling van zijn dossier, gebruikmaken van het webloket dat de OVAM via haar website aanbiedt. Het kennisgevingsdocument, het transportdocument, een door de financiële instelling digitaal ondertekende bankgarantie, borgsom of gelijkwaardige verzekering en de nodige bijlagen kunnen dan via het webloket bij de OVAM worden ingediend. Elke informatie-uitwisseling tussen de kennisgever en de OVAM in het kader van de behandeling van de kennisgeving gebeurt dan via het webloket.
7.1.3, eerste lid | Tenzij het anders bepaald is in dit hoofdstuk, zijn de volgende actoren ertoe gehouden afvalstoffen- en materiaalgegevens te verschaffen op eenvoudig verzoek van de OVAM: 1° de inzamelaar, afvalstoffenhandelaar of -makelaar; 2° de inrichtingen voor het verwerken van afvalstoffen; 3° de afvalstoffenproducenten van bedrijfsafvalstoffen; 4° de gemeenten en de verenigingen van gemeenten, belast met afvalstoffenbeheer; 5° de grondstoffenproducent; 6° de grondstoffengebruiker.
7.3.1.2, § 1 | De afvalstoffenproducenten die zijn opgenomen in de selectie, vermeld in artikel 7.3.1.1, eerste lid, brengen verslag uit over de afvalstoffen die in het vorige kalenderjaar geproduceerd zijn. De grondstoffenproducenten die geen vergunde inrichting uitbaten voor de verwerking van afvalstoffen, brengen verslag uit over de grondstoffen die in het vorige kalenderjaar geproduceerd zijn.
7.3.1.2, § 2 | De verslaggeving heeft betrekking op alle bedrijfsafvalstoffen, met uitzondering van de met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen die door of in opdracht van de gemeente zijn ingezameld of opgehaald. De verslaggeving bevat jaartotalen uit het register van geproduceerde afvalstoffen, vermeld in artikel 7.2.1.1. Voor bedrijfsafvalstoffen die in aard, samenstelling, verwerkingswijze, afvalstoffeninzamelaar, afvalstoffenhandelaar of -makelaar of afvalstoffenverwerker verschillen, moeten per exploitatiezetel afzonderlijke totalen worden ingevuld.
7.3.1.2, § 3 | De verslaggeving heeft betrekking op alle geproduceerde grondstoffen. De verslaggeving bevat de jaartotalen uit het uitgaande materialenregister, vermeld in artikel 7.2.2.2. Voor materialen die in aard, samenstelling, toepassingswijze of bestemming verschillen, moeten afzonderlijke totalen worden ingevuld.
7.3.1.3 | De verslaggeving over de productie van bedrijfsafvalstoffen kan verlopen overeenkomstig artikel 2 en 3 van het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag, voor de datum die daarin wordt bepaald, en door middel van het deelformulier "Identificatiegegevens" en, het deelformulier "Afvalstoffenmelding voor producenten" van het integrale milieujaarverslag, waarvan het model als bijlage I bij het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag is gevoegd. De verslaggeving 
[... 258 characters after]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-57adbe842b691d31d3ebb11a (context by lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56; excerpt; retrieve the complete passage with source.passages)

```text
7.3.2.1 | De gemeentelijke overheden of de verenigingen van gemeenten, belast met het afvalstoffenbeheer, melden driemaandelijks aan de OVAM gegevens over de door hen of in hun opdracht ingezamelde huishoudelijke afvalstoffen en daarmee vergelijkbare bedrijfsafvalstoffen en de inzameling van huishoudelijk restafval door privaatrechtelijke inzamelaars op het grondgebied van de gemeente. De gemeentelijke overheden of de verenigingen van gemeenten, belast met het afvalstoffenbeheer, kunnen de uitvoering van die meldingen geheel of gedeeltelijk delegeren aan andere instanties. Ze brengen de OVAM voor het begin van elk kwartaal op de hoogte van de wijzigingen in die delegaties. Ze blijven wel verantwoordelijk voor de correcte en tijdige melding van de gegevens. Een kwartaal is een periode van drie opeenvolgende kalendermaanden. Het eerste kwartaal van een jaar start op 1 januari van dat jaar, het tweede kwartaal start op 1 april, het derde kwartaal start op 1 juli en het vierde kwartaal start op 1 oktober. De meldingen van inzamelingen die plaats vonden in een hierboven gespecificeerd kwartaal, moeten uiterlijk gedaan worden op de laatste dag van de tweede maand volgend op dat kwartaal.
7.3.2.2, eerste en tweede lid | De driemaandelijkse meldingen, vermeld in artikel 7.3.2.1, worden elektronisch bezorgd aan de OVAM en bevatten kwartaaltotalen of meer gedetailleerde gegevens die samen de kwartaaltotalen vormen, uit het afvalstoffenregister van de afvalstoffen die de gemeente ingezameld heeft of die in opdracht van de gemeente ingezameld zijn, vermeld in artikel 7.2.1.3, en kwartaaltotalen of meer gedetailleerde gegevens die samen de kwartaaltotalen vormen, van het ingezamelde huishoudelijk restafval door privaatrechtelijke inzamelaars op het grondgebied van de gemeente. De driemaandelijkse meldingen van gegevens, vermeld in artikel 7.3.2.1, hebben betrekking op de oorsprong, de aard, de hoeveelheid, de inzamelwijze, de verwerkingswijze en de bestemming van de afvalstoffen. Verder hebben ze betrekking op de identificatie van de melding, de periode waarin de afvalstoffen zijn ingezameld, en, als dat van toepassing is, de identificatie van de inzamelaar, afvalstoffenhandelaar of makelaar.
7.3.3.1 | De geregistreerde inzamelaars, afvalstoffenhandelaars of -makelaars van afvalstoffen melden driemaandelijks aan de OVAM gegevens over de andere afvalstoffen dan huishoudelijke afvalstoffen en met huishoudelijke afvalstoffen vergelijkbare afvalstoffen die ze in het Vlaamse Gewest ingezameld hebben. Ze kunnen de uitvoering van de meldingen delegeren aan een derde partij, maar ze blijven zelf verantwoordelijk voor de tijdige uitvoering van alle meldingen. Een kwartaal is een periode van drie opeenvolgende kalendermaanden. Het eerste kwartaal van een jaar start op 1 januari van dat jaar, het tweede kwartaal start op 1 april, het derde kwartaal start op 1 juli en het vierde kwartaal start op 1 oktober. De meldingen van inzamelingen van afvalstoffen die plaats vonden in een hierboven gespecificeerd kwartaal, moeten uiterlijk gebeuren op de laatste dag van de tweede maand volgend op dat kwartaal.
7.3.3.2, eerste en tweede lid | De driemaandelijkse meldingen, vermeld in artikel 7.3.3.1, worden elektronisch bezorgd aan de OVAM en bevatten kwartaaltotalen of meer gedetailleerde gegevens die samen de kwartaaltotalen vormen, uit de afvalstoffenregisters, vermeld in artikel 7.2.1.2. De driemaandelijkse meldingen van gegevens, vermeld in artikel 7.3.3.1, hebben betrekking op de oorsprong, de aard, de hoeveelheid, de geregistreerde vervoerder, de verwerkingswijze en de bestemming van de ingezamelde afvalstoffen. Verder hebben ze betrekking op de identificatie van de melding en de periode waarin de afvalstoffen zijn ingezameld.
7.3.4.1 | De exploitanten van een vergunde inrichting voor het verwerken van afvalstoffen melden driemaandelijks aan de OVAM gegevens over de door hen geproduceerde grondstoffen. Ze kunnen de uitvoering van de meldingen delegeren aan een derde partij, maar ze blijven zelf verantwoordelijk voor de tijdige uitvoering van alle meldingen. Een kwartaal is een periode van drie opeenvolgende kalendermaanden. Het eerste kwartaal van een jaar start op 1 januari van dat jaar, het tweede kwartaal start op 1 april, het derde kwartaal start op 1 juli en het vierde kwartaal start op 1 oktober. De meldingen van de geproduceerde grondstoffen die afgevoerd werden in een hierboven gespecificeerd kwartaal moeten uiterlijk gebeuren op de laatste dag van de tweede maand volgend op dat kwartaal.
7.3.4.2, eerste en tweede lid | De driemaandelijkse meldingen, vermeld in artikel 7.3.5.1, worden elektronisch bezorgd aan de OVAM en bevatten kwartaaltotalen of meer gedetailleerde gegevens die samen de kwartaaltotalen vormen, uit het materialenregister, vermeld in artikel 7.2.2.2. De driemaandelijkse meldingen van gegevens, vermeld in artikel 7.3.5.1, hebben betrekking op de aard, de hoeveelheid, de toepassingswijze en de bestemming van de geproduceerde grondstoffen. Verder hebben ze betrekking op de identificatie van de melding, de periode waarin de grondstoffen afgevoerd werden, en, als dat van toepassing is, de identificatie van de gebruiker van de grondstoffen.
7.4.2, § 1 | De grondstoffengebruikers die zijn opgenomen in de selectie, vermeld in artikel 7.4.1, eerste lid, brengen respectievelijk verslag uit over de in het vorige kalenderjaar gebruikte grondstoffen.
7.4.2, § 3 | De verslaggeving heeft betrekking op alle gebruikte grondstoffen die zijn opgenomen in de selectie, vermeld in artikel 7.4.1, eerste lid. De verslaggeving bevat de jaartotalen uit het inkomende materialenregister, vermeld in artikel 7.2.2.3. Voor grondstoffen die in aard, samenstelling, toepassingswijze of plaats van herkomst (binnen België het gewest, buiten België het land) verschillen, moeten afzonderlijke totalen worden ingevuld.
7.5.1 | De exploitanten van een vergunde inrichting voor het verwerken van afvalstoffen melden driemaandelijks aan
[... 1708 more characters]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-9b814a6366796b4627e7fb4f (context by lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56)

```text
ART 4. (vanaf 2026-04-01)
Het verdrag inzake de verzameling, afgifte en inname van afval in de Rijn- en binnenvaart, ondertekend in Straatsburg op 9 september 1996 behoort tot de internationale milieuregelgeving, vermeld in artikel 16.1.1, §1, tweede lid, van het decreet van 5 april 1995.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-03288790f59fac47d915894f (cited by lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56)

```text
ART 5. (vanaf 2026-04-01)
De lijst van inbreuken in het kader van milieuhandhaving, vermeld in artikel 16.6.6, §1, van het decreet van 5 april 1995, is opgenomen in bijlage 1, die bij dit besluit is gevoegd.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-85cf009726543395cffa4a18 (context by lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56)

```text
ART 6. (vanaf 2026-04-01)
```

### flemish-dabm-decree-1995 p-e928c9f19b3a897496966bce (context by lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56)

```text
§1. De Vlaamse Regering bepaalt de lijst van inbreuken voor de Vlaamse regelgeving waarop deze titel van toepassing is. De voormelde lijst bevat een omschrijving van de juridische basis en van de concrete wettelijke verplichting.
De inbreuken, vermeld in het eerste lid, kunnen alleen gedragingen zijn die in strijd zijn met een milieuvoorschrift en die aan al de volgende voorwaarden voldoen:
1° de gedraging betreft geen emissies als vermeld in artikel 16.6.2;
2° de gedraging betreft niet het achterlaten, beheren of overbrengen van afvalstoffen als vermeld in artikel 16.6.3;
3° de gedraging veroorzaakt geen gezondheidsschade of de dood;
4° de gedraging houdt geen schending in van de verplichting om te beschikken over een milieuvergunning, een omgevingsvergunning voor de exploitatie van een ingedeelde inrichting of activiteit, of een erkenning;
5° de gedraging houdt geen schending in van de verplichting om een veiligheids-rapport of een milieueffectrapport op te maken.
```

### flemish-dabm-decree-1995 p-77dfa1b9752c21bcd7357a64 (cited by lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56)

```text
§2. De inbreuken, vermeld in paragraaf 1, eerste lid, worden gesanctioneerd met een bestuurlijke geldboete van 50 euro tot 400.000 euro.
```

### flemish-dabm-decree-1995 p-e4a4d481b0eb47d8cf9f8d15 (context by lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56)

```text
ART. 16.6.7. (vanaf 2026-04-01)
...
```

### flemish-vlarema-2012 p-2f2263cf8b0863d7091434ac (context by lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56)

```text
De registers, opgemaakt overeenkomstig artikel 7.2.1.1, 7.2.1.2, 7.2.1.3, 7.2.1.4, 7.2.2.2 en 7.2.2.3, worden gedurende vijf jaar door de registerplichtige actor bijgehouden. Het register ligt ter inzage op de exploitatiezetel en, voor binnenschippers, op het schip.
```

### flemish-vlarema-2012 p-887ef9ee5f3af76f8174bb5e (cited by lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56)

```text
De OVAM maakt jaarlijks op basis van statistische criteria een selectie van afvalstoffenproducenten van bedrijfsafvalstoffen en van grondstoffenproducenten om gegevens te verzamelen over de productie van bedrijfsafvalstoffen en grondstoffen.
De OVAM publiceert de lijst van de selectie, vermeld in het eerste lid, op haar website uiterlijk op 31 december van het jaar dat voorafgaat aan het jaar waarin de rapporteringsplicht van toepassing is.
De OVAM publiceert samen met de lijst de statistische verantwoording voor de samenstelling ervan op haar website.
```

### flemish-vlarema-2012 p-5ce9bb5596f7135d25bb54a3 (context by lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56)

```text
De beroepen, vermeld in artikel 55 van het Materialendecreet, moeten ingesteld worden bij de minister.
De adviescommissie, vermeld in artikel 55 van het Materialendecreet, bestaat uit :
1° een voorzitter, aangesteld in onderling overleg tussen de Vlaamse minister, bevoegd voor de financiën en de begrotingen en de minister;
2° twee ambtenaren als effectieve leden en twee ambtenaren van de Vlaamse overheid als plaatsvervangende leden, aangesteld door de minister;
3° twee ambtenaren van de Vlaamse overheid als effectieve leden en twee ambtenaren als plaatsvervangende leden, aangesteld door de Vlaamse minister, bevoegd voor de financiën en de begrotingen.
De adviescommissie hoort de OVAM of de heffingsplichtige op eigen verzoek of op verzoek van de OVAM en de heffingsplichtige.
De minister kan nadere regels bepalen voor de werking van de adviescommissie.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-719608b09d9c15d0d8e33506 (context by lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56)

```text
- De Vereniging van Vlaamse Provincies heeft een advies gegeven op 1 juli 2024.
- De Vereniging van Vlaamse Steden en Gemeenten heeft advies gegeven op 3 juli 2024.
- De Raad van State heeft advies nr. 77.080/16 gegeven op 25 november 2024.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Onderwijs, Justitie en Werk en de Vlaamse minister van Omgeving en Landbouw.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-7a3b7d9c4ceabaf187d71e15 (cited by lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56)

```text
ART 25. (vanaf 2026-04-01)
De volgende regelgevende teksten treden in werking op 1 april 2026:
1° hoofdstuk 2 tot en met 10, 12 tot en met 14, 16 tot en met 22, 24, 28 en 29 van het decreet van 26 april 2024 tot wijziging van diverse decreten, wat betreft de implementatie van het kaderdecreet Vlaamse Handhaving van 14 juli 2023;
2° artikel 57ter van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, ingevoegd bij decreet van 26 april 2019;
3° dit besluit, met uitzondering van artikel 18, dat in werking treedt op de dag die volgt op de bekendmaking ervan in het Belgisch Staatsblad.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-4c9897f575ba170c8670cff4 (context by lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56)

```text
ART 20. (vanaf 2026-04-01)
De volgende regelingen worden opgeheven:
1° het besluit van de Vlaamse regering van 28 april 2000 betreffende de administratieve geldboete voor het overtreden van een stakingsbevel, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 7 juli 2023;
2° het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het laatst gewijzigd bij besluit van de Vlaamse Regering van 31 januari 2025;
3° het besluit van de Vlaamse Regering van 4 september 2009 betreffende de selectiecriteria en de vergoedings-, presentie- en reiskostenregeling van de leden van de Hoge Raad voor de Handhavingsuitvoering, gewijzigd bij het besluit van de Vlaamse Regering van 9 februari 2018;
4° het Handhavingsbesluit Ruimtelijke Ordening van 9 februari 2018, gewijzigd bij het besluit van 7 juli 2023;
5° het ministerieel besluit van 23 juli 2020 over het model tot aanvraag van een minnelijke schikking inzake ruimtelijke ordening;
6° het ministerieel besluit van 11 februari 2022 over het model tot aanvraagformulier en herstelattest inzake ruimtelijke ordening.
```

