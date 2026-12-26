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
  "seconds": 11.1,
  "detail": "run by the remote factory executor at 3b7e8085dc1fc615ad708b37df197672408a19b6"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.1,
  "detail": "run by the remote factory executor at 3b7e8085dc1fc615ad708b37df197672408a19b6"
 }
]
```

## lk-c47f390a-5a92-4b74-b7c3-6db941cd3e09

- inputSha256: `2936cb38b267e32b434d034303f7bbee00d1c40f81e43cad306b9eb2ad4baf44`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-924d622110d8cc3fc69d64a1 (context), eu-clp-regulation-1272-2008/p-3efd81747f64b514160325d5 (cited), eu-clp-regulation-1272-2008/p-ae97b754e397babd9922e77b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c47f390a-5a92-4b74-b7c3-6db941cd3e09","kind":"obligation","title":"CLP Annex I 3.1.3.2: multiple acute toxicity exposure routes","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-3efd81747f64b514160325d5","quote":"Zijn er wel relevante gegevens die duiden op toxiciteit via meerdere blootstellingsroutes, dan wordt de indeling gebaseerd op alle toepasselijke blootstellingsroutes."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-3efd81747f64b514160325d5","quote":"Het pictogram en het signaalwoord worden gekozen op basis van de ernstigste gevarencategorie en alle toepasselijke gevarenaanduidingen moeten worden gebruikt."}],"actor":{"text":"Supplier responsible for classification and labels.","evidenceIds":["e1","e2"]},"action":{"text":"Account for all applicable exposure routes where relevant data indicate multiple routes; preserve all applicable hazard statements.","evidenceIds":["e1","e2"]},"limitations":["No independent toxicological calculations; read full section including single-route condition.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-c47f390d-5a92-4b74-b7c3-6db941cd3e0c

- inputSha256: `a1441bc43c3d7f9fe6ecb93c43347ab8673e97632daf5257ef3a2b2ee6812929`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-09ecdca4e50110c21970af8b (context), eu-clp-regulation-1272-2008/p-cfed5fd737d229a8cd0eb885 (cited), eu-clp-regulation-1272-2008/p-347eab8a29d66e35e443bd1a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c47f390d-5a92-4b74-b7c3-6db941cd3e0c","kind":"obligation","title":"CLP Annex I 3.1.4.2: acute toxicity route-specific SDS and label communication","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cfed5fd737d229a8cd0eb885","quote":"Als een stof of mengsel op grond van meer dan één wijze van blootstelling wordt ingedeeld, dan moeten alle relevante indelingen worden vermeld op het veiligheidsinformatieblad zoals omschreven in bijlage II bij Verordening (EG) nr. 1907/2006 en in de relevante gevarenvoorlichtingselementen op het etiket zoals omschreven in punt 3.1.3.2."}],"actor":{"text":"Supplier responsible for SDS and labels.","evidenceIds":["e1"]},"action":{"text":"Include all relevant classifications for multiple exposure routes in SDS and applicable label elements.","evidenceIds":["e1"]},"limitations":["Read current REACH Annex II and CLP section 3.1.3.2; retain source documentation.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-c47f390e-5a92-4b74-b7c3-6db941cd3e0d

- inputSha256: `0629244c9bd3ff5f37cd2b6b38582c28d46375fc23b8a8139ba05ffb9d0256c0`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-cfed5fd737d229a8cd0eb885 (context), eu-clp-regulation-1272-2008/p-347eab8a29d66e35e443bd1a (cited), eu-clp-regulation-1272-2008/p-36233dfcfcf3440177e16d5c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c47f390e-5a92-4b74-b7c3-6db941cd3e0d","kind":"reference","title":"CLP Annex I 3.2.2: skin corrosion category granularity","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-347eab8a29d66e35e443bd1a","quote":"Bijtende stoffen worden in categorie 1 ingedeeld als er onvoldoende gegevens voor een verdere onderverdeling in een van de subcategorieën zijn."}],"actor":{"text":"Qualified classifier or safety professional recording supplier data.","evidenceIds":["e1"]},"action":{"text":"Preserve category 1 without a subcategory where supplier evidence is insufficient for subdivision.","evidenceIds":["e1"]},"limitations":["Do not infer missing subcategories or perform tests.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-c47f3910-5a92-4b74-b7c3-6db941cd3e0f

- inputSha256: `f367e2447467e44eea8a26ee342cc5f1bf106c11dc8511f048c43310e1f87280`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-36233dfcfcf3440177e16d5c (context), eu-clp-regulation-1272-2008/p-2feeb3bed86c4ad02a9375ae (cited), eu-clp-regulation-1272-2008/p-dc72c750215c3aa09ca7d180 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c47f3910-5a92-4b74-b7c3-6db941cd3e0f","kind":"definition","title":"CLP Annex I 3.3.1.1: serious eye damage and irritation","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-2feeb3bed86c4ad02a9375ae","quote":"Onder „ernstig oogletsel” wordt verstaan dat er na blootstelling van het oog aan een stof of mengsel sprake is van niet volledig omkeerbare weefselbeschadiging in het oog of niet volledig omkeerbare ernstige fysieke gezichtsvermindering."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-2feeb3bed86c4ad02a9375ae","quote":"Onder „oogirritatie” wordt verstaan dat er na blootstelling van het oog aan een stof of mengsel sprake is van veranderingen in het oog die volledig omkeerbaar zijn."}],"actor":{"text":"Safety professional recording supplier hazards.","evidenceIds":["e1","e2"]},"action":{"text":"Distinguish serious eye damage from reversible eye irritation.","evidenceIds":["e1","e2"]},"limitations":["Not diagnostic guidance; preserve authoritative classification and SDS.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-c8d19b0f-f8af-4532-b875-948d31bfc008

- inputSha256: `3547893c23d5b1f4e75806105c76f31de3c7f8e51b842570389f01931ea5789d`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-9cc939fa2516b7c405892521 (context), eu-clp-regulation-1272-2008/p-5a02a2746f02d8be13946bee (cited), eu-clp-regulation-1272-2008/p-5f11788dd8c44567c7244e4c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c8d19b0f-f8af-4532-b875-948d31bfc008","kind":"obligation","title":"CLP Article 25(7): UFI in supplementary label information","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-5a02a2746f02d8be13946bee","quote":"Wanneer de indiener krachtens bijlage VIII een unieke formule-identificatie (Unique Formula Identifier) creëert, moet deze overeenkomstig deel A, punt 5, van die bijlage in de aanvullende informatie op het etiket worden vermeld."}],"actor":{"text":"Submitter creating a unique formula identifier under Annex VIII.","evidenceIds":["e1"]},"action":{"text":"Include the UFI in supplementary label information in accordance with Annex VIII Part A point 5.","evidenceIds":["e1"]},"conditions":[{"text":"A UFI is created pursuant to Annex VIII.","evidenceIds":["e1"]}],"limitations":["Read Article 29(4 bis) alternative placement, Annex VIII and sector-specific exceptions; not a general UFI creation duty.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-d08befb2-7c2b-4ad4-98d2-9c0e87a04b1b

- inputSha256: `666044ce9116e6385b50491d26733b047a33288152f4c567c7da96560d30a21c`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-84cb9aff4dccf35bf40ed49b (context), eu-clp-regulation-1272-2008/p-a9868fb69f7516fdea69d605 (cited), eu-clp-regulation-1272-2008/p-999d4913b9797b9ff332b9ae (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d08befb2-7c2b-4ad4-98d2-9c0e87a04b1b","kind":"exception","title":"CLP Article 61(7): legacy stock transition","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a9868fb69f7516fdea69d605","quote":"Voor stoffen en mengsels die zijn ingedeeld, geëtiketteerd en verpakt overeenkomstig artikel 5, artikel 6, leden 3 en 4, artikel 9, leden 3 en 4, artikel 10, artikel 25, lid 3, artikel 29, en punt 1.5.1.2 van bijlage I, punt 1.5.2.4.1 van bijlage I, zoals van toepassing op9 december 2024, en die in de handel zijn gebracht vóór 1 juli 2026 is niet vereist dat zij worden ingedeeld, geëtiketteerd en verpakt overeenkomstig deze verordening zoals gewijzigd door Verordening (EU) 2024/2865"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a9868fb69f7516fdea69d605","quote":"tot 1 juli 2028."}],"actor":{"text":"Suppliers of qualifying substances and mixtures.","evidenceIds":["e1","e2"]},"action":{"text":"May rely on transition for provisions enumerated in Article 61(7).","evidenceIds":["e1","e2"]},"conditions":[{"text":"Qualifying classification, labelling and packaging under listed provisions; placed on market before 1 July 2026.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Until 1 July 2028 in archived wording.","evidenceIds":["e1","e2"]}],"limitations":["Verify full list and reference date, later amendments and product facts; no blanket stock exemption.","Archived consolidated wording only; effective period, authentic publication, amendments, exceptions and company applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-d2394544-0c57-4c55-8e6e-d0502f71b7e9

- inputSha256: `3a31bdd7ea7a1199a8642331eb99375cf994f0cdf1258fdc715e0bbd79ab6618`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-1ab5be143e9220eee8f5cdea (cited), eu-clp-regulation-1272-2008/p-7b78ec5238529ccc199054db (cited), eu-clp-regulation-1272-2008/p-bb86ebb53a2fbf949d5983c7 (context), eu-clp-regulation-1272-2008/p-7dad0d12521d48082e2d49d8 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d2394544-0c57-4c55-8e6e-d0502f71b7e9","kind":"deadline","title":"CLP Annex I 4.4.4.3: PMT and vPvM mixture labelling transition","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-7b78ec5238529ccc199054db","quote":"Uiterlijk vanaf 1 mei 2026 worden mengsels overeenkomstig punt 4.4.4.1 geëtiketteerd."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-7b78ec5238529ccc199054db","quote":"Mengsels die vóór 1 mei 2026 in de handel zijn gebracht, hoeven echter tot 1 mei 2028 niet te worden geëtiketteerd overeenkomstig punt 4.4.4.1."},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-1ab5be143e9220eee8f5cdea","quote":"Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse (PMT- en zPzM-eigenschappen) voldoen, worden de in tabel 4.4.1 vermelde etiketteringselementen gebruikt."}],"actor":{"text":"Suppliers of mixtures meeting the PMT or vPvM criteria to which the label elements of Annex I point 4.4.4.1 apply.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Label qualifying mixtures according to point 4.4.4.1.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Mixtures placed on market before 1 May 2026 have specified transition.","evidenceIds":["e1","e2"]}],"timing":[{"text":"From 1 May 2026; qualifying legacy mixtures until 1 May 2028.","evidenceIds":["e1","e2"]}],"limitations":["Verify scope and current application before using dates.","Archived consolidated wording only; effective period, authentic publication, amendments, exceptions and company applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-d58a4a03-6b93-4c85-a8d4-5ec852de4f02

- inputSha256: `266c31854bdd191f567d442580a3474794d8c4657d379277701ea38a2fe0b556`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-68bcdb43a8b64e7b311550e6 (context), eu-clp-regulation-1272-2008/p-cf4971b1c02682aa25ae24e1 (cited), eu-clp-regulation-1272-2008/p-995baa8d6423291a42e6ed6c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d58a4a03-6b93-4c85-a8d4-5ec852de4f02","kind":"reference","title":"CLP Annex I 3.5.2.3.2: mutagenicity hazard versus risk","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cf4971b1c02682aa25ae24e1","quote":"Het systeem is gebaseerd op gevaren en deelt stoffen in op grond van hun intrinsieke vermogen om mutaties in geslachtscellen te veroorzaken. Dit betekent dat het niet bedoeld is voor de (kwantitatieve) risicobeoordeling van stoffen."}],"actor":{"text":"Safety professional interpreting germ-cell mutagenicity classification.","evidenceIds":["e1"]},"action":{"text":"Distinguish intrinsic hazard classification from quantitative risk assessment.","evidenceIds":["e1"]},"limitations":["Read preceding sentence and applicable workplace risk-assessment law.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-d58a4a0f-6b93-4c85-a8d4-5ec852de4f0e

- inputSha256: `86c897c47f94bd769919923e5a62652c48e9bdda0e2d99ac735b46f8eef8c98b`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-985ef429ea8d26c519ce31e7 (context), eu-clp-regulation-1272-2008/p-dba3a405b9ff10781e7da85b (cited), eu-clp-regulation-1272-2008/p-cea07afca17f0c50500d3a31 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d58a4a0f-6b93-4c85-a8d4-5ec852de4f0e","kind":"obligation","title":"CLP Annex I 3.8.4.1: single-exposure target organ label elements","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-dba3a405b9ff10781e7da85b","quote":"Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 3.8.4., vermelde etiketteringselementen gebruikt."}],"actor":{"text":"Supplier responsible for hazard communication.","evidenceIds":["e1"]},"action":{"text":"Use applicable table 3.8.4 label elements for classified substances and mixtures.","evidenceIds":["e1"]},"limitations":["Preserve authoritative supplier labels; no independent classification.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-e69b5b01-7c94-4d96-b9e5-4fd963ef5000

- inputSha256: `8adde1f4be4bc68504a32297ed12cd715cf533859b532090e73f33fec9234a9a`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-0ed5aebb58b9c497af03b6fc (context), eu-clp-regulation-1272-2008/p-6bc7e291cf9ca9767e659e84 (cited), eu-clp-regulation-1272-2008/p-6ddde2d322ae7d5e9a70d0ff (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e69b5b01-7c94-4d96-b9e5-4fd963ef5000","kind":"obligation","title":"CLP Annex I 3.9.4.1: repeated-exposure target organ label elements","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-6bc7e291cf9ca9767e659e84","quote":"Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 3.9.5 vermelde etiketteringselementen gebruikt."}],"actor":{"text":"Supplier responsible for hazard communication.","evidenceIds":["e1"]},"action":{"text":"Use applicable table 3.9.5 label elements for classified substances and mixtures.","evidenceIds":["e1"]},"limitations":["Use supplier classification; do not infer occupational exposure limits.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-clp-regulation-1272-2008 p-924d622110d8cc3fc69d64a1 (context by lk-c47f390a-5a92-4b74-b7c3-6db941cd3e09)

```text
▼M2
Blootstellingsroute | Categorie 1 | Categorie 2 | Categorie 3 | Categorie 4
Oraal (mg/kg lichaamsgewicht) | ATE ≤ 5 | 5 < ATE ≤ 50 | 50 < ATE ≤ 300 | 300 < ATE ≤ 2 000
Zie: | noot a) noot b)
Dermaal (mg/kg lichaamsgewicht) | ATE ≤ 50 | 50 < ATE ≤ 200 | 200 < ATE ≤ 1 000 | 1 000 < ATE ≤ 2 000
Zie: | noot a) noot b)
Gassen (ppmV (1)) | ATE ≤ 100 | 100 < ATE ≤ 500 | 500 < ATE ≤ 2 500 | 2 500 < ATE ≤ 20 000
Zie: | noot a) noot b) noot c)
Dampen (mg/l) | ATE ≤ 0,5 | 0,5 < ATE ≤ 2,0 | 2,0 < ATE ≤ 10,0 | 10,0 < ATE ≤ 20,0
Zie: | noot a) noot b) noot c) noot d)
Stofdeeltjes en nevels (mg/l) | ATE ≤ 0,05 | 0,05 < ATE ≤ 0,5 | 0,5 < ATE ≤ 1,0 | 1,0 < ATE ≤ 5,0
zie | noot a) noot b) noot c)
(1) Gasconcentraties worden uitgedrukt in volumedelen per miljoen (ppmV).
Noten bij tabel 3.1.1:
a) De acute toxiciteitsschatting (ATE) voor de indeling van een stof wordt gebaseerd op de LD50/LC50-waarde, indien beschikbaar.
b) De acute toxiciteitsschatting (ATE) voor de indeling van een stof in een mengsel wordt gebaseerd op:
— de LD50/LC50-waarde, indien beschikbaar,
— de conversiewaarde in tabel 3.1.2 voor de resultaten van een test naar het toxische bereik, of
— de conversiewaarde in tabel 3.1.2 voor een indelingscategorie.
▼M4
```

### eu-clp-regulation-1272-2008 p-3efd81747f64b514160325d5 (cited by lk-c47f390a-5a92-4b74-b7c3-6db941cd3e09)

```text
c) De in de tabel gebruikte bereiken van ATE-waarden (acute toxiciteitsschattingen) voor toxiciteit bij inademing zijn gebaseerd op proefblootstellingen van vier uur. Bestaande gegevens over toxiciteit bij inademing die zijn verkregen bij blootstelling gedurende een uur, kunnen worden omgerekend door de waarden te delen door twee (in geval van gassen en dampen) of vier (in geval van stofdeeltjes en nevels).
▼M2
d) Sommige stoffen worden niet in een atmosfeer van uitsluitend damp getest, maar in een mengsel van vloeistof- en dampfase. Andere stoffen worden getest in een atmosfeer bestaande uit een damp die zich bijna in de gasfase bevindt. Laatstgenoemde stoffen en mengsels worden als volgt op basis van hun concentratie ingedeeld: categorie 1 (100 ppmV), categorie 2 (500 ppmV), categorie 3 (2 500 ppmV), categorie 4 (20 000 ppmV).
De begrippen „stofdeeltjes”, „nevels” en „dampen” worden als volgt gedefinieerd:
— stofdeeltjes: vaste deeltjes van stoffen of mengsels die zijn gesuspendeerd in een gas (doorgaans lucht);
— nevels: vloeibare druppels van stoffen of mengsels die zijn gesuspendeerd in een gas (doorgaans lucht);
— dampen: de gasvorm van stoffen of mengsels die uit de vloeistof- of vaste fase zijn vrijgekomen.
Stofdeeltjes worden gewoonlijk met mechanische procedés gevormd. Nevels worden gewoonlijk gevormd door condensatie van oververzadigde dampen of fysieke verneveling van vloeistoffen. De grootte van stofdeeltjes en nevels ligt gewoonlijk tussen kleiner dan 1 en ongeveer 100 μm.
▼B
3.1.2.2. Specifieke overwegingen voor indeling als acuut toxische stof
3.1.2.2.1. Voor de evaluatie van de acute toxiciteit bij orale blootstelling en inademing worden bij voorkeur ratten gebruikt, en voor de evaluatie van de acute dermale toxiciteit bij voorkeur ratten of konijnen. Wanneer experimentele gegevens over de acute toxiciteit bij verschillende diersoorten bekend zijn, wordt op wetenschappelijke gronden besloten welke LD50–waarde, voortvloeiend uit valide, correct uitgevoerde tests, wordt gekozen.
3.1.2.3. Specifieke overwegingen voor indeling als bij inademing acuut toxische stof
3.1.2.3.1. De eenheid voor de toxiciteit bij inademing hangt af van de vorm van het ingeademde materiaal. De waarden voor stofdeeltjes en nevels worden uitgedrukt in mg/l. De waarden voor gassen worden uitgedrukt in ppmV. De waarden voor dampen zijn in de tabel uitgedrukt in mg/l, al wordt erkend het testen van dampen in sommige gevallen problematisch kan zijn, omdat zij uit mengsels van vloeistof- en dampfasen kunnen bestaan. De indeling van dampen die zich bijna in de gasfase bevinden, moet echter worden gebaseerd op een waarde uitgedrukt in ppmV.
3.1.2.3.2. ►M12 Het is van bijzonder belang dat correct uitgedrukte waarden worden gebruikt bij de indeling van stofdeeltjes en nevels in de hoogste gevarencategorieën voor inademing. ◄ Ingeademde deeltjes met een massa-mediane aerodynamische diameter (Mmad) tussen 1 en 4 micrometer slaan neer in alle delen van de luchtwegen van de rat. Dit groottebereik komt overeen met een maximumdosis van ongeveer 2 mg/l. Om dierproeven te kunnen toepassen op blootstelling van mensen, zouden de stofdeeltjes en nevels die op ratten worden getest idealiter van deze afmetingen moeten zijn.
3.1.2.3.3. Indien gegevens beschikbaar zijn waaruit blijkt dat de toxiciteit voortvloeit uit een bijtende werking, wordt de stof of het mengsel, naast de indeling voor toxiciteit bij inademing, ook geëtiketteerd als „bijtend voor de luchtwegen” (zie noot 1 in 3.1.4.1). Een stof of mengsel is bijtend voor de luchtwegen als het luchtwegweefsel na één beperkte blootstellingsperiode, analoog aan de huidcorrosie wordt aangetast; ook aantasting van het slijmvlies wordt hieronder begrepen. De evaluatie van de bijtende werking kan op de mening van deskundigen worden gebaseerd aan de hand van bijvoorbeeld: ervaring bij mensen en dieren, bestaande (in-vitro)gegevens, pH-waarden en informatie over soortgelijke stoffen of andere relevante gegevens.
3.1.3. Indelingscriteria voor mengsels
3.1.3.1. De criteria voor de indeling van stoffen op basis van hun acute toxiciteit in punt 3.1.2 zijn gebaseerd op (experimentele of afgeleide) gegevens over de letale dosis. Voor mengsels moet zodanige informatie worden verkregen of afgeleid dat de indelingscriteria kunnen worden toegepast. De acute toxiciteitsindeling vindt plaats volgens een gefaseerde aanpak, afhankelijk van de hoeveelheid informatie die over het mengsel en de bestanddelen beschikbaar is. De procedure is weergegeven in het stroomschema van figuur 3.1.1.
▼M2
3.1.3.2. Voor de indeling van mengsels op basis van hun acute toxiciteit wordt elke blootstellingsroute in aanmerking genomen; slechts één blootstellingsroute is echter noodzakelijk, mits deze route voor alle bestanddelen wordt gevolgd (op basis van schattingen of tests) en er geen relevante gegevens zijn die duiden op acute toxiciteit via meerdere blootstellingsroutes. Zijn er wel relevante gegevens die duiden op toxiciteit via meerdere blootstellingsroutes, dan wordt de indeling gebaseerd op alle toepasselijke blootstellingsroutes. Alle beschikbare informatie moet in aanmerking worden genomen. Het pictogram en het signaalwoord worden gekozen op basis van de ernstigste gevarencategorie en alle toepasselijke gevarenaanduidingen moeten worden gebruikt.
▼B
```

### eu-clp-regulation-1272-2008 p-ae97b754e397babd9922e77b (context by lk-c47f390a-5a92-4b74-b7c3-6db941cd3e09)

```text
3.1.3.3. Om bij de gevarenindeling van mengsels gebruik te kunnen maken van alle beschikbare gegevens, zijn bepaalde uitgangspunten geformuleerd die bij de gefaseerde aanpak in voorkomend geval worden gevolgd:
a) de „relevante bestanddelen” van een mengsel zijn de bestanddelen die in concentraties van ten minste 1 % (gewichtspercent voor vaste stoffen, vloeistoffen, stofdeeltjes, nevels en dampen; volumepercent voor gassen) aanwezig zijn, tenzij er redenen zijn om te vermoeden dat een bestanddeel dat in een lagere concentratie dan 1 % aanwezig is, toch relevant is voor de acute toxiciteitsindeling van het mengsel. (Zie tabel 1.1)
b) wanneer een ingedeeld mengsel als bestanddeel van een ander mengsel wordt gebruikt, mag de feitelijke of afgeleide acute toxiciteitsschatting (ATE) van dat mengsel worden gebruikt bij de berekening van de indeling van het nieuwe mengsel met de formules in de punten 3.1.3.6.1 en 3.1.3.6.2.3.
▼M2
c) als de omgerekende acute toxiciteitsschattingen voor alle bestanddelen van een mengsel in dezelfde categorie liggen, wordt het mengsel in die categorie ingedeeld
d) als voor bestanddelen in een mengsel alleen gegevens over het toxische bereik (of informatie over de gevarencategorie voor acute toxiciteit) beschikbaar zijn, mogen die aan de hand van tabel 3.1.2 in puntschattingen worden omgezet bij de berekening van de indeling van het nieuwe mengsel met de formules in de punten 3.1.3.6.1 en 3.1.3.6.2.3.
▼B
Figuur 3.1.1
Gefaseerde aanpak voor de acute toxiciteitsindeling van mengsels
[image: image]
Tekst van het beeld
Testgegevens voor het mengsel als geheel
Nee
Ja
Voldoende gegevens over soortgelijke mengsels om de gevaren te kunnen inschatten?
Ja
Extrapolatieprincipes van afdeling 1.1.3 toepassen
INDELEN
Nee
Gegevens voor alle bestanddelen?
```

### eu-clp-regulation-1272-2008 p-09ecdca4e50110c21970af8b (context by lk-c47f390d-5a92-4b74-b7c3-6db941cd3e0c)

```text
Noot 1:
Deze waarden zijn bedoeld voor de berekening van de ATE van een mengsel met het oog op indeling op basis van de bestanddelen, en vertegenwoordigen geen testresultaten.
3.1.4. Voorlichting over de gevaren
3.1.4.1. Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 3.1.3 vermelde etiketteringselementen gebruikt. ►M2 Onverminderd artikel 27 mogen gecombineerde gevarenaanduidingen worden gebruikt overeenkomstig bijlage III. ◄
▼M4
Tabel 3.1.3.
Etiketteringselementen voor acute toxiciteit
Indeling | Categorie 1 | Categorie 2 | Categorie 3 | Categorie 4
GHS-pictogrammen | [image: image] | [image: image] | [image: image] | [image: image]
Signaalwoord | Gevaar | Gevaar | Gevaar | Waarschuwing
Gevarenaanduiding: — Oraal | H300: Dodelijk bij inslikken | H300: Dodelijk bij inslikken | H301: Giftig bij inslikken | H302: Schadelijk bij inslikken
— Dermaal | H310: Dodelijk bij contact met de huid | H310: Dodelijk bij contact met de huid | H311: Giftig bij contact met de huid | H312: Schadelijk bij contact met de huid
— Inademing (zie noot 1) | H330: Dodelijk bij inademing | H330: Dodelijk bij inademing | H331: Giftig bij inademing | H332: Schadelijk bij inademing
Veiligheidsaanbevelingen i.v.m. preventie (oraal) | P264 P270 | P264 P270 | P264 P270 | P264 P270
Veiligheidsaanbevelingen i.v.m. reactie (oraal) | P301 + P310 P321 P330 | P301 + P310 P321 P330 | P301 + P310 P321 P330 | P301 + P312 P330
Veiligheidsaanbevelingen i.v.m. opslag (oraal) | P405 | P405 | P405
Veiligheidsaanbevelingen i.v.m. verwijdering (oraal) | P501 | P501 | P501 | P501
Veiligheidsaanbevelingen i.v.m. preventie (dermaal) | P262 P264 P270 P280 | P262 P264 P270 P280 | P280 | P280
Veiligheidsaanbevelingen i.v.m. reactie (dermaal) | P302 + P352 P310 P321 P361 + P364 | P302 + P352 P310 P321 P361 + P364 | P302 + P352 P312 P321 P361 + P364 | P302 + P352 P312 P321 P362 + P364
Veiligheidsaanbevelingen i.v.m. opslag (dermaal) | P405 | P405 | P405
```

### eu-clp-regulation-1272-2008 p-cfed5fd737d229a8cd0eb885 (cited by lk-c47f390d-5a92-4b74-b7c3-6db941cd3e0c, lk-c47f390e-5a92-4b74-b7c3-6db941cd3e0d)

```text
Veiligheidsaanbevelingen i.v.m. verwijdering (dermaal) | P501 | P501 | P501 | P501
Veiligheidsaanbevelingen i.v.m. preventie (inademing) | P260 P271 P284 | P260 P271 P284 | P261 P271 | P261 P271
Veiligheidsaanbevelingen i.v.m. reactie (inademing) | P304 + P340 P310 P320 | P304 + P340 P310 P320 | P304 + P340 P311 P321 | P304 + P340 P312
Veiligheidsaanbevelingen i.v.m. opslag (inademing) | P403 + P233 P405 | P403 + P233 P405 | P403 + P233 P405
Veiligheidsaanbevelingen i.v.m. verwijdering (inademing) | P501 | P501 | P501
▼B
Noot 1:
Indien gegevens beschikbaar zijn waaruit blijkt dat de toxiciteit voortvloeit uit een bijtende werking, wordt de stof of het mengsel, naast de indeling voor toxiciteit bij inademing, ook geëtiketteerd als EUH071: „bijtend voor de luchtwegen” — zie aanwijzingen in punt 3.1.2.3.3. Naast een desbetreffend pictogram inzake de acute toxiciteit kan een pictogram inzake de bijtende werking (gebruikt voor bijtende uitwerking op huid en ogen) worden toegevoegd vergezeld van de mededeling „bijtend voor de luchtwegen”.
Noot 2:
Wanneer een bestanddeel waarover in het geheel geen bruikbare informatie beschikbaar is, in een concentratie van ten minste 1 % in een mengsel wordt gebruikt, wordt op het etiket van het mengsel de volgende aanvullende tekst vermeld: „Het mengsel bestaat voor x procent uit bestanddelen waarvan de giftigheid niet bekend is” — zie advies onder 3.1.3.6.2.2;
▼M4
3.1.4.2. Bij de aanduidingen over het acute toxiciteitsgevaar wordt onderscheid gemaakt naar de wijze van blootstelling. Dit onderscheid moet ook in de voorlichting over de acute toxiciteitsindeling tot uitdrukking komen. Als een stof of mengsel op grond van meer dan één wijze van blootstelling wordt ingedeeld, dan moeten alle relevante indelingen worden vermeld op het veiligheidsinformatieblad zoals omschreven in bijlage II bij Verordening (EG) nr. 1907/2006 en in de relevante gevarenvoorlichtingselementen op het etiket zoals omschreven in punt 3.1.3.2. Als het mengsel voor x procent bestaat uit een of meer bestanddelen waarvan de acute toxiciteit niet bekend is en dit zoals voorgeschreven in punt 3.1.3.6.2.2 in de voorlichting wordt gemeld, dan kan dit gegeven in het veiligheidsinformatieblad ook verder naar wijze van blootstelling worden uitgesplitst. Dit kan bijvoorbeeld als volgt: „het mengsel bestaat voor x procent uit een of meer bestanddelen waarvan de acute orale toxiciteit niet bekend is” en „het mengsel bestaat voor x procent uit een of meer bestanddelen waarvan de acute dermale toxiciteit niet bekend is”.
▼M12
3.2. Huidcorrosie/-irritatie
3.2.1. Definities en algemene overwegingen
▼M19
3.2.1.1. | Onder „huidcorrosie” wordt verstaan dat de huid onomkeerbaar wordt beschadigd; dat wil zeggen dat er na blootstelling aan een stof of mengsel sprake is van zichtbare necrose door de epidermis heen tot in de dermis. Onder „huidirritatie” wordt verstaan omkeerbare beschadiging van de huid na blootstelling aan een stof of mengsel.
▼M12
3.2.1.2. | Bij een gefaseerde aanpak moet primair de nadruk liggen op de bestaande gegevens over mensen, vervolgens op bestaande gegevens over dieren, vervolgens op in-vitrogegevens en vervolgens op andere informatiebronnen. De indeling vindt plaats zodra de gegevens voldoen aan de criteria. In sommige gevallen wordt een stof of een mengsel ingedeeld op basis van de bewijskracht van de informatie in een fase. Bij een aanpak op basis van de totale bewijskracht wordt alle beschikbare informatie die van belang is voor de bepaling van huidcorrosie/-irritatie naast elkaar gelegd, met inbegrip van de resultaten van passende gevalideerde in-vitrotesten, relevante gegevens over dieren en gegevens over mensen, zoals epidemiologische en klinische studies, en goed gedocumenteerde casusverslagen en waarnemingen (zie bijlage I, deel 1, punten 1.1.1.3, 1.1.1.4 en 1.1.1.5).
3.2.2. Indelingscriteria voor stoffen
```

### eu-clp-regulation-1272-2008 p-347eab8a29d66e35e443bd1a (cited by lk-c47f390d-5a92-4b74-b7c3-6db941cd3e0c, lk-c47f390e-5a92-4b74-b7c3-6db941cd3e0d)

```text
Stoffen worden toegewezen aan een van de volgende twee categorieën binnen deze gevarenklasse:
a) Categorie 1 (huidcorrosie)
Deze categorie is verder onderverdeeld in drie subcategorieën (1A, 1B, 1C). Bijtende stoffen worden in categorie 1 ingedeeld als er onvoldoende gegevens voor een verdere onderverdeling in een van de subcategorieën zijn. Wanneer er voldoende gegevens zijn, worden de stoffen ingedeeld in een van de drie subcategorieën 1A, 1B of 1C (zie tabel 3.2.1)
b) Categorie 2 (irriterend voor de huid) (zie tabel 3.2.2).
3.2.2.1. Indeling op basis van standaard dierproefgegevens
3.2.2.1.1. Huidcorrosie
3.2.2.1.1.1. Een stof is bijtend voor de huid wanneer bij ten minste één getest dier het huidweefsel wordt aangetast, dat wil zeggen dat na blootstelling gedurende maximaal 4 uur zichtbare necrose optreedt door de epidermis heen in de dermis.
3.2.2.1.1.2. Bijtende stoffen worden in categorie 1 ingedeeld als er onvoldoende gegevens voor een verdere onderverdeling in een van de subcategorieën zijn.
3.2.2.1.1.3. Wanneer er voldoende gegevens zijn, worden de stoffen ingedeeld in een van de drie subcategorieën 1A, 1B of 1C, overeenkomstig de criteria in tabel 3.2.1.
3.2.2.1.1.4. De categorie voor huidcorrosie is onderverdeeld in drie subcategorieën: subcategorie 1A — na blootstelling gedurende maximaal 3 minuten, binnen 1 uur corrosie waargenomen; subcategorie 1B: na blootstelling gedurende meer dan 3 minuten en maximaal 1 uur, binnen 14 dagen corrosie waargenomen, en subcategorie 1C: na blootstelling gedurende meer dan 1 uur en maximaal 4 uur, binnen 14 dagen corrosie waargenomen.
Tabel 3.2.1
Categorie en subcategorieën voor huidcorrosie
Categorie | Criteria
Categorie 1 (1) | Aantasting van het huidweefsel bij ten minste één getest dier, dat wil zeggen dat na blootstelling gedurende ≤ 4 uur zichtbare necrose optreedt door de epidermis heen in de dermis
Subcategorie 1A | Na blootstelling gedurende ≤ 3 minuten, binnen een waarnemingsperiode van ≤ 1 uur bij ten minste één dier corrosie waargenomen
Subcategorie 1B | Na blootstelling gedurende > 3 minuten en ≤ 1 uur, binnen ≤ 14 dagen bij ten minste één dier corrosie waargenomen
Subcategorie 1C | Na blootstelling gedurende > 1 en ≤ 4 uur, binnen 14 dagen bij ten minste één dier corrosie waargenomen
(1) Zie de voorwaarden voor het gebruik van categorie 1 in punt 3.2.2, onder a).
3.2.2.1.1.5. Het gebruik van gegevens over de mens wordt behandeld in de punten 3.2.1.2 en 3.2.2.2, alsmede in de punten 1.1.1.3, 1.1.1.4 en 1.1.1.5.
3.2.2.1.2. Huidirritatie
```

### eu-clp-regulation-1272-2008 p-36233dfcfcf3440177e16d5c (context by lk-c47f390e-5a92-4b74-b7c3-6db941cd3e0d, lk-c47f3910-5a92-4b74-b7c3-6db941cd3e0f)

```text
3.2.2.1.2.1. Een stof is irriterend voor de huid wanneer een omkeerbare beschadiging van de huid ontstaat na het aanbrengen ervan gedurende maximaal 4 uur. Het belangrijkste criterium voor de categorie voor irritatie is dat ten minste twee van drie geteste dieren een gemiddelde score vertonen van ≥ 2,3 en ≤ 4,0.
3.2.2.1.2.2. Tabel 3.2.2 bevat één categorie voor irritatie (categorie 2) op basis van de resultaten van dierproeven.
3.2.2.1.2.3. Bij de evaluatie van de irritatie wordt ook rekening gehouden met de omkeerbaarheid van het huidletsel. Wanneer de ontsteking aan het einde van de observatieperiode bij twee of meer proefdieren voortduurt, gelet op alopecia (beperkt gebied), hyperkeratose, hyperplasie en schilfering, wordt het materiaal beschouwd als irriterend.
3.2.2.1.2.4. De huidirritatie kan, net als de huidcorrosie, per proefdier verschillen. Er is een speciaal criterium voor gevallen waarin significante irritatie optreedt, maar de gemiddelde score desondanks niet aan het criterium voor een positieve test voldoet. Een testmateriaal kan bijvoorbeeld als irriterend worden bestempeld indien ten minste één van de drie geteste dieren gedurende het hele onderzoek een zeer hoge gemiddelde score vertoont, met letsel dat blijft bestaan na afloop van een observatieperiode van gewoonlijk 14 dagen. Andere reacties kunnen eveneens aan dit criterium voldoen. Er dient echter vast te worden gesteld dat de reacties het gevolg zijn van blootstelling aan chemische stoffen.
Tabel 3.2.2
Categorie voor huidirritatie ()
Categorie | Criteria
Irriterend (categorie 2) | 1) Gemiddelde waarde van ≥ 2,3 en ≤ 4,0 voor erytheem/eschara of voor oedeem bij ten minste twee van de drie geteste dieren bij meting na 24, 48 en 72 uur na verwijdering van de pleister, of bij vertraagde reactie, bij meting op drie achtereenvolgende dagen na de eerste huidreacties, of 2) bij ten minste twee dieren persisterende ontsteking tot het einde van de observatieperiode van gewoonlijk 14 dagen, waarbij met name gelet wordt op alopecia (beperkt gebied), hyperkeratose, hyperplasie en schilfering, of 3) in sommige gevallen, wanneer de reactie per dier sterk verschilt, zeer duidelijke positieve effecten van de chemische blootstelling bij één dier, die echter niet aan bovenstaande criteria voldoen.
(1) Indelingscriteria zoals omschreven in Verordening (EG) nr. 440/2008.
3.2.2.1.2.5. Het gebruik van gegevens over de mens wordt behandeld in de punten 3.2.1.2 en 3.2.2.2, alsmede in de punten 1.1.1.3, 1.1.1.4 en 1.1.1.5.
3.2.2.2. Indeling met behulp van een gefaseerde aanpak
3.2.2.2.1. | Voor de evaluatie van de initiële informatie wordt in voorkomend geval overwogen een gefaseerde aanpak te volgen, waarbij wordt erkend dat mogelijk niet alle elementen relevant zijn.
3.2.2.2.2. | De evaluatie wordt in eerste instantie gebaseerd op bestaande gegevens over mensen en dieren, met inbegrip van informatie over eenmalige of herhaalde blootstelling, omdat deze informatie rechtstreeks van belang is voor de effecten op de huid.
3.2.2.2.3. | Gegevens over de acute dermale toxiciteit kunnen gebruikt worden voor de indeling. Voor stoffen met een hoge dermale toxiciteit kan geen studie naar huidcorrosie/-irritatie worden uitgevoerd, aangezien de aan te brengen hoeveelheid teststof de toxische dosis verre overschrijdt en de dieren bijgevolg zouden sterven. Wanneer bij acute toxiciteitsstudies wordt waargenomen dat stoffen bijtend of irriterend voor de huid zijn bij doses tot de limiet, kunnen deze gegevens gebruikt worden voor de indeling mits de gebruikte verdunningen en de geteste dieren gelijk zijn. Vaste stoffen (poeders) kunnen bijtend of irriterend worden wanneer zij vochtig worden of in contact komen met vochtige huid of slijmvliezen.
3.2.2.2.4. | Gevalideerde en aanvaarde in-vitroalternatieven worden gebruikt als hulp bij het nemen van de beslissing over de indeling.
3.2.2.2.5. | Ook kunnen extreme pH-waarden, zoals ≤ 2 en ≥ 11,5, duiden op mogelijke huideffecten, met name als zij samengaan met een significante zuur-/alkalireserve (buffercapaciteit). Over het algemeen kan worden verwacht dat dergelijke stoffen significante effecten op de huid hebben. Bij ontbreken van andere informatie wordt een stof beschouwd als bijtend voor de huid (bijtend voor de huid, categorie 1) als het een pH-waarde van 2 of lager, dan wel van 11,5 of hoger heeft. Indien echter op basis van de zuur-/alkalireserve wordt vermoed dat de stof ondanks de hoge of lage pH-waarde niet bijtend is, dient dit te worden bevestigd door andere gegevens (bij voorkeur gegevens uit een passende gevalideerde in-vitrotest).
3.2.2.2.6. | In sommige gevallen is uit qua structuur verwante stoffen wellicht voldoende informatie beschikbaar om een beslissing over de indeling te nemen.
3.2.2.2.7. | De gefaseerde aanpak omvat richtsnoeren voor de ordening van de bestaande informatie over een stof en voor de bepaling van de bewijskracht van de informatie met het oog op de gevarenbeoordeling en -indeling. Hoewel binnen een fase informatie op de evaluatie van één parameter kan worden gebaseerd (zie punt 3.2.2.2.1), moet de totale hoeveelheid beschikbare informatie in aanmerking worden genomen en de bewijskracht van alle informatie worden bepaald. Dit geldt in het bijzonder wanneer voor sommige parameters tegenstrijdige informatie beschikbaar is.
3.2.3. Indelingscriteria voor mengsels
3.2.3.1. Indeling van mengsels wanneer gegevens over het mengsel als geheel beschikbaar zijn
```

### eu-clp-regulation-1272-2008 p-2feeb3bed86c4ad02a9375ae (cited by lk-c47f3910-5a92-4b74-b7c3-6db941cd3e0f; excerpt; retrieve the complete passage with source.passages)

```text
[... 7524 characters before]
or huidcorrosie/huidirritatie, wanneer de somaanpak niet van toepassing is Bestanddeel: | Concentratie: | Mengsel wordt ingedeeld voor: Zuur met pH ≤ 2 | ≥ 1 % | Huidcorrosie, categorie 1 Base met pH ≥ 11,5 | ≥ 1 % | Huidcorrosie, categorie 1 Andere bestanddelen die bijtend zijn voor de huid (subcategorie 1A, 1B, 1C of categorie 1) | ≥ 1 % | Huidcorrosie, categorie 1 Andere bestanddelen die irriterend voor de huid zijn (categorie 2), waaronder zuren en basen | ≥ 3 % | Huidirritatie, categorie 2
3.2.4. Voorlichting over de gevaren
3.2.4.1. | Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 3.2.5 vermelde etiketteringselementen gebruikt. Tabel 3.2.5 Etiketteringselementen voor stoffen en mengsels die bijtend of irriterend zijn voor de huid Indeling | Subcategorieën 1A/1B/1C en categorie 1 | Categorie 2 GHS-pictogrammen | [image: image] | [image: image] Signaalwoord | Gevaar | Waarschuwing Gevarenaanduiding | H314: Veroorzaakt ernstige brandwonden en oogletsel | H315: Veroorzaakt huid irritatie Veiligheidsaanbevelingen i.v.m. preventie | P260 P264 P280 | P264 P280 Veiligheidsaanbevelingen i.v.m. reactie | P301 + P330 + P331 P303 + P361 + P353 P363 P304 + P340 P310 P321 P305 + P351 + P338 | P302 + P352 P321 P332 + P313 P362 + P364 Veiligheidsaanbevelingen i.v.m. opslag | P405 Veiligheidsaanbevelingen i.v.m. verwijdering | P501
3.3. Ernstig oogletsel/oogirritatie
3.3.1. Definities en algemene overwegingen
▼M19
3.3.1.1. | Onder „ernstig oogletsel” wordt verstaan dat er na blootstelling van het oog aan een stof of mengsel sprake is van niet volledig omkeerbare weefselbeschadiging in het oog of niet volledig omkeerbare ernstige fysieke gezichtsvermindering. Onder „oogirritatie” wordt verstaan dat er na blootstelling van het oog aan een stof of mengsel sprake is van veranderingen in het oog die volledig omkeerbaar zijn.
▼M12
```

### eu-clp-regulation-1272-2008 p-dc72c750215c3aa09ca7d180 (context by lk-c47f3910-5a92-4b74-b7c3-6db941cd3e0f)

```text
3.3.1.2. | Over het algemeen moet primair de nadruk liggen op de bestaande gegevens over mensen, vervolgens op gegevens over dieren, vervolgens op in-vitrogegevens en vervolgens op andere informatiebronnen. De indeling vindt plaats zodra de gegevens voldoen aan de criteria. In andere gevallen wordt een stof of een mengsel ingedeeld op basis van de bewijskracht van de informatie in een fase. Bij een aanpak op basis van de totale bewijskracht wordt alle beschikbare informatie die van belang is voor de bepaling van ernstig oogletsel/oogirritatie naast elkaar gelegd, met inbegrip van de resultaten van passende gevalideerde in-vitrotesten, relevante gegevens over dieren en gegevens over mensen, zoals epidemiologische en klinische studies, en goed gedocumenteerde casusverslagen en waarnemingen (zie bijlage I, deel 1, punt 1.1.1.3).
3.3.2. Indelingscriteria voor stoffen
Stoffen worden op de volgende wijze ingedeeld in een van de categorieën binnen deze gevarenklasse, categorie 1 (ernstig oogletsel) of categorie 2 (oogirritatie):
a) Categorie 1 (ernstig oogletsel):
stoffen die ernstig oogletsel kunnen veroorzaken (zie tabel 3.3.1);
b) Categorie 2 (oogirritatie):
stoffen die omkeerbare oogirritatie kunnen veroorzaken (zie tabel 3.3.2).
3.3.2.1. Indeling op basis van standaard dierproefgegevens
3.3.2.1.1. Ernstig oogletsel (categorie 1)
3.3.2.1.1.1. Er is één gevarencategorie (categorie 1) voor stoffen die ernstig oogletsel kunnen veroorzaken. Deze gevarencategorie omvat de in tabel 3.3.1 vermelde waarnemingen als criteria. Hierbij wordt gelet op vierdegraads letsel aan het hoornvlies en andere ernstige reacties (zoals vernietiging van het hoornvlies) op enig moment tijdens de test, persisterende vertroebeling van het hoornvlies, verkleuring van het hoornvlies door een verfstof, verkleving, pannus en interferentie met de functie van de iris of andere effecten die het gezichtsvermogen schaden. In dit verband wordt met persisterend letsel bedoeld dat het letsel tijdens een observatieperiode van gewoonlijk 21 dagen niet volledig omkeerbaar is. De gevarenindeling in categorie 1 omvat ook stoffen die voldoen aan de criteria van de ogentest waarbij een waarde van ten minste 3 oplevert voor vertroebeling van het hoornvlies of een waarde van meer dan 1,5 voor iritis is waargenomen bij ten minste 2 van 3 geteste dieren, aangezien een dergelijk ernstig letsel gewoonlijk niet binnen een observatieperiode van 21 dagen omkeerbaar is.
3.3.2.1.1.2. Het gebruik van gegevens over de mens wordt behandeld in punt 3.3.2.2, alsmede in de punten 1.1.1.3, 1.1.1.4 en 1.1.1.5.
Tabel 3.3.1
Ernstig oogletsel ()
Categorie | Criteria
Categorie 1 | Een stof die: a) ten minste bij één dier effecten heeft op het hoornvlies, de iris of het oogbindvlies waarvan niet wordt verwacht dat zij omkeerbaar zijn of die niet binnen een observatieperiode van gewoonlijk 21 dagen volledig omkeerbaar zijn gebleken, en/of b) bij ten minste 2 van 3 geteste dieren een positieve reactie oplevert van: i) vertroebeling van het hoornvlies ≥ 3, en/of ii) > 1,5 voor iritis, berekend als de gemiddelde waarde van metingen 24, 48 en 72 uur na instillatie van het testmateriaal.
(1) Indelingscriteria zoals omschreven in Verordening (EG) nr. 440/2008.
3.3.2.1.2. Oogirritatie (categorie 2)
3.3.2.1.2.1. Stoffen die omkeerbare oogirritatie kunnen veroorzaken, worden ingedeeld in categorie 2 (oogirritatie).
3.3.2.1.2.2. Als de reacties bij dieren sterk variëren, wordt bij de indeling rekening gehouden met deze informatie.
3.3.2.1.2.3. Het gebruik van gegevens over de mens wordt behandeld in punt 3.3.2.2, alsmede in de punten 1.1.1.3, 1.1.1.4 en 1.1.1.5.
```

### eu-clp-regulation-1272-2008 p-9cc939fa2516b7c405892521 (context by lk-c8d19b0f-f8af-4532-b875-948d31bfc008)

```text
Artikel 24
Verzoek tot gebruik van een andere chemische naam
1. De fabrikant, importeur of downstreamgebruiker van een stof in een mengsel kan het Agentschap verzoeken een andere chemische naam voor die stof in een mengsel die de belangrijkste functionele groepen aangeeft dan wel een andere benaming te mogen gebruiken, indien de stof voldoet aan de criteria van bijlage I, deel 1, en indien hij kan aantonen dat bekendmaking van de chemische identiteit van die stof op het etiket of het veiligheidsinformatieblad de vertrouwelijkheid van zijn werkzaamheden, en in het bijzonder zijn intellectuele eigendom, in gevaar zou brengen.
2. De in lid 1 van dit artikel bedoelde verzoeken worden gedaan in het in artikel 111 van Verordening (EG) nr. 1907/2006 bedoelde formaat; voor deze verzoeken wordt een vergoeding geheven.
▼M37
De hoogte van de vergoedingen wordt door de Commissie door middel van uitvoeringshandelingen vastgesteld. Die uitvoeringshandelingen worden volgens de in artikel 54, lid 2, van deze verordening bedoelde onderzoeksprocedure vastgesteld.
▼B
Voor het MKB wordt een lagere vergoeding vastgesteld.
3. Het Agentschap kan de fabrikant, importeur of downstreamgebruiker die het verzoek heeft ingediend om nadere informatie vragen indien dat nodig is om een besluit te nemen. Indien het Agentschap binnen zes weken na het verzoek of de ontvangst van nadere informatie geen bezwaar aantekent, wordt het gebruik van de naam waarom is verzocht, geacht te zijn toegestaan.
4. Indien het Agentschap het verzoek niet aanvaardt, zijn de praktische regelingen bedoeld in artikel 118, lid 3, van Verordening (EG) nr. 1907/2006 van toepassing.
5. Het Agentschap stelt de bevoegde autoriteiten in overeenstemming met lid 3 of lid 4, in kennis van het resultaat van het verzoek en verstrekt hen de door de fabrikant, importeur of downstreamgebruiker ingediende informatie.
6. Ingeval uit nieuwe informatie blijkt dat het gebruik van een andere chemische naam niet voldoende informatie verschaft voor de nodige veiligheidsaanbevelingen inzake gezondheid en veiligheid op het werk en voor minimalisatie van de risico's van het omgaan met het mengsel, herbeziet het Agentschap zijn besluit betreffende het gebruik van de andere chemische naam. Het Agentschap kan zijn besluit intrekken of wijzigen bij een besluit waarin het specificeert welke andere chemische naam mag worden gebruikt. Indien het Agentschap zijn besluit intrekt of wijzigt, zijn de praktische regelingen bedoeld in artikel 118, lid 3, van Verordening (EG) nr. 1907/2006 van toepassing.
7. Indien het gebruik van een andere chemische naam is toegestaan maar de indeling van de stof in een mengsel waarvoor de naam is gebruikt niet langer aan de criteria vastgelegd in bijlage I, afdeling 1.4.1, voldoet, gebruikt de leverancier van die stof in een mengsel de productidentificatie van de stof, overeenkomstig artikel 18, op het etiket en in het veiligheidsblad, en niet de andere chemische naam.
8. Voor stoffen, als zodanig of in een mengsel, waarvoor een verantwoording overeenkomstig artikel 10, onder a), xi), van Verordening (EG) nr. 1907/2006 betreffende informatie als bedoeld in artikel 119, lid 2, onder f) of onder g), van die verordening door het Agentschap als geldig is aanvaard, mag de fabrikant, importeur of downstreamgebruiker op het etiket en in het veiligheidsblad een naam gebruiken die op het internet openbaar wordt gemaakt. Voor stoffen in een mengsel waarvoor artikel 119, lid 2, onder f) of onder g), van die verordening niet langer van toepassing is, mag de fabrikant, importeur of downstreamgebruiker het Agentschap verzoeken een andere chemische naam, als beschreven in lid 1 van dit artikel, te mogen gebruiken.
9. Indien de leverancier van een mengsel vóór 1 juni 2015 overeenkomstig artikel 15 van Richtlijn 1999/45/EG heeft aangetoond dat bekendmaking van de chemische identiteit van een stof in een mengsel de vertrouwelijke aard van zijn werkzaamheden in gevaar zou brengen, kan hij voor de toepassing van deze verordening van de overeengekomen andere naam gebruik blijven maken.
```

### eu-clp-regulation-1272-2008 p-5a02a2746f02d8be13946bee (cited by lk-c8d19b0f-f8af-4532-b875-948d31bfc008)

```text
Artikel 25
Aanvullende informatie op het etiket
1. Indien als gevaarlijk ingedeelde stoffen of mengsels de in bijlage II, punten 1.1 en 1.2, bedoelde fysische of gezondheidseigenschappen hebben, wordt een vermelding opgenomen in de rubriek voor aanvullende informatie op het etiket.
De te gebruiken vermeldingen zijn opgenomen in bijlage II, punten 1.1 en 1.2, en bijlage III, deel 2.
Indien een stof is opgenomen in bijlage VI, deel 3, worden de daarin voor die stof opgenomen aanvullende gevarenaanduidingen opgenomen in de rubriek voor aanvullende informatie op het etiket.
2. Indien als gevaarlijk ingedeelde stoffen of mengsels binnen de werkingssfeer van Richtlijn 91/414/EEG vallen, wordt een vermelding opgenomen in de rubriek voor aanvullende informatie op het etiket.
De vermelding wordt geformuleerd overeenkomstig bijlage II, deel 4, en bijlage III, deel 3, bij deze verordening.
▼M37
3. De leverancier kan in de rubriek voor aanvullende informatie op het etiket andere aanvullende informatie dan bedoeld in de leden 1, 2, en 6 tot en met 9, opnemen, mits die informatie het niet moeilijker maakt de in artikel 17, lid 1, punten a) tot en met g), genoemde etiketteringselementen te onderscheiden en die informatie nadere bijzonderheden verstrekt en niet in tegenspraak is met of twijfel zaait over de geldigheid van de met die etiketteringselementen verstrekte informatie.
▼B
4. Vermeldingen zoals „niet toxisch”, „onschadelijk”, „niet vervuilend”, „milieuvriendelijk” of andere vermeldingen die aangeven dat een stof of mengsel niet gevaarlijk is dan wel andere aanduidingen of aanbevelingen die niet stroken met de indeling van die stof of dat mengsel, mogen niet op het etiket of de verpakking van stoffen en mengsels worden aangebracht.
▼M2 —————
▼B
6. ►M37 De speciale etiketteringsvoorschriften van deel 2 van bijlage II zijn van toepassing op mengsels die stoffen als bedoeld in deel 2 van die bijlage bevatten. ◄
De aanduidingen worden geformuleerd overeenkomstig bijlage III, deel 3, en worden in de rubriek voor aanvullende informatie van het etiket geplaatst.
Op het etiket wordt voorts de in artikel 18 bedoelde productidentificatie vermeld, alsmede de naam, het adres en het telefoonnummer van de leverancier van het mengsel.
▼M21
7. Wanneer de indiener krachtens bijlage VIII een unieke formule-identificatie (Unique Formula Identifier) creëert, moet deze overeenkomstig deel A, punt 5, van die bijlage in de aanvullende informatie op het etiket worden vermeld.
▼M25
8. In het geval van een naar wens bereide verf waarvoor geen indiening overeenkomstig bijlage VIII heeft plaatsgevonden en geen overeenkomstige unieke formule-identificatie is aangemaakt, worden de unieke formule-identificaties van alle in een concentratie van meer dan 0,1 % in de naar wens bereide verf voorkomende mengsels die krachtens artikel 45 moeten worden gemeld, opgenomen in de aanvullende informatie op het etiket van de naar wens bereide verf, bij elkaar en in afnemende volgorde van de concentratie van de mengsels in de naar wens bereide verf, overeenkomstig de bepalingen van bijlage VIII, deel A, punt 5.
```

### eu-clp-regulation-1272-2008 p-5f11788dd8c44567c7244e4c (context by lk-c8d19b0f-f8af-4532-b875-948d31bfc008)

```text
In een geval als bedoeld in de eerste alinea wordt, wanneer de concentratie van een mengsel met een unieke formule-identificatie in de naar wens bereide verf meer dan 5 % bedraagt, de concentratie van dat mengsel ook opgenomen in de aanvullende informatie op het etiket van de naar wens bereide verf, naast de unieke formule-identificatie ervan, overeenkomstig bijlage VIII, deel B, punt 3.4.
Voor de toepassing van dit lid wordt onder “naar wens bereide verf” verstaan: een verf die op de plaats van verkoop in beperkte hoeveelheden voor een individuele consument of een professionele gebruiker naar wens wordt geformuleerd door middel van tinten of kleurmenging.
▼M37
9. Etiketteringselementen die voortvloeien uit voorschriften van andere handelingen van de Unie, worden geplaatst in de rubriek voor aanvullende informatie op het etiket.
▼B
```

### eu-clp-regulation-1272-2008 p-84cb9aff4dccf35bf40ed49b (context by lk-d08befb2-7c2b-4ad4-98d2-9c0e87a04b1b)

```text
Artikel 60
Intrekking
Richtlijn 67/548/EEG en Richtlijn 1999/45/EG worden met ingang van 1 juni 2015 ingetrokken.
```

### eu-clp-regulation-1272-2008 p-a9868fb69f7516fdea69d605 (cited by lk-d08befb2-7c2b-4ad4-98d2-9c0e87a04b1b)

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

### eu-clp-regulation-1272-2008 p-999d4913b9797b9ff332b9ae (context by lk-d08befb2-7c2b-4ad4-98d2-9c0e87a04b1b)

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

### eu-clp-regulation-1272-2008 p-1ab5be143e9220eee8f5cdea (cited by lk-d2394544-0c57-4c55-8e6e-d0502f71b7e9)

```text
i) aquatische toxiciteit op korte termijn (bv. resultaten van onderzoek naar acute toxiciteit bij ongewervelde dieren, algen of waterplanten of vissen, in-vitro-onderzoek naar acute toxiciteit met viscellijn);
ii) andere informatie, mits de geschiktheid en betrouwbaarheid ervan redelijkerwijze kunnen worden aangetoond;
4.4.2.5. Toepassing in de tijd
Uiterlijk vanaf 1 mei 2025 worden stoffen op grond van de criteria van de punten 4.4.2.1 tot en met 4.4.2.4 ingedeeld.
Stoffen die vóór 1 mei 2025 in de handel zijn gebracht, hoeven echter tot 1 november 2026 niet op grond van de criteria van de punten 4.4.2.1 tot en met 4.4.2.4 te worden ingedeeld.
4.4.3. Indelingscriteria voor mengsels
4.4.3.1. Een mengsel wordt als PMT of zPzM ingedeeld als ten minste één bestanddeel ervan is ingedeeld als PMT of zPzM en ten minste in een hoeveelheid aanwezig is die overeenstemt met 0,1 gewichtsprocent.
4.4.3.2. Toepassing in de tijd
Uiterlijk vanaf 1 mei 2026 worden mengsels op grond van de criteria van punt 4.4.3.1 ingedeeld.
Mengsels die vóór 1 mei 2026 in de handel zijn gebracht, hoeven echter tot 1 mei 2028 niet op grond van de criteria van punt 4.4.3.1 te worden ingedeeld.
4.4.4. Voorlichting over de gevaren
4.4.4.1. Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse (PMT- en zPzM-eigenschappen) voldoen, worden de in tabel 4.4.1 vermelde etiketteringselementen gebruikt.
Tabel 4.4.1
Etiketteringselementen voor PMT- en zPzM-eigenschappen
| PMT | zPzM
Symbool/pictogram
Signaalwoord | Gevaar | Gevaar
Gevarenaanduiding | ►C15 EUH450: Kan langdurige en diffuse verontreiniging van watervoorraden veroorzaken ◄ | ►C15 EUH451: Kan zeer langdurige en diffuse verontreiniging van watervoorraden veroorzaken ◄
Veiligheidsaanbevelingen i.v.m. preventie | P201 P202 P273 | P201 P202 P273
Veiligheidsaanbevelingen i.v.m. reactie | P391 | P391
```

### eu-clp-regulation-1272-2008 p-7b78ec5238529ccc199054db (cited by lk-d2394544-0c57-4c55-8e6e-d0502f71b7e9)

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

### eu-clp-regulation-1272-2008 p-bb86ebb53a2fbf949d5983c7 (context by lk-d2394544-0c57-4c55-8e6e-d0502f71b7e9)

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

### eu-clp-regulation-1272-2008 p-7dad0d12521d48082e2d49d8 (context by lk-d2394544-0c57-4c55-8e6e-d0502f71b7e9)

```text
4.4.2.4.1. Bij de toepassing van de bepaling van de bewijskracht met behulp van de mening van deskundigen, zoals bedoeld in punt 1.1.1, worden alle beschikbare relevante wetenschappelijke gegevens tezamen genomen, zoals:
a) in-vivostudies of andere studies (bv. in vitro, in silico);
b) informatie afkomstig uit de categoriebenadering (groepering, „read-across”);
c) gegevens van analoge stoffen waarop structuur-activiteitsrelaties (SAR) worden toegepast, en die informatie verschaffen over P-, zP-, M-, zM- en T-eigenschappen;
d) resultaten van monitoring en modellering;
e) ervaringen bij mensen, zoals beroepsgegevens en gegevens uit ongevallendatabanken;
f) epidemiologische en klinische studies;
g) goed gedocumenteerde casusverslagen, collegiaal getoetste gepubliceerde studies en waarnemingen;
h) alle aanvullende aanvaardbare gegevens.
Aan de kwaliteit en de consistentie van de gegevens wordt een passend gewicht toegekend. Bij de bepaling van de bewijskracht worden alle beschikbare resultaten, ongeacht de conclusies waartoe deze afzonderlijk kunnen leiden, meegenomen.
4.4.2.4.2. Bij de toepassing van de bepaling van de bewijskracht wordt, naast de in de punten 4.4.2.3.1, 4.4.2.3.2 en 4.4.2.3.3 bedoelde informatie, de volgende informatie in aanmerking genomen als onderdeel van de wetenschappelijke beoordeling van de informatie die relevant is voor de P-, zP-, M-, zM- en T-eigenschappen:
a) indicatie van P- of zP-eigenschappen:
i) resultaten van testen op gemakkelijke biologische afbreekbaarheid;
ii) resultaten van andere screeningtesten voor afbraak (bv. de „enhanced ready test”, testen voor intrinsieke biologische afbreekbaarheid);
iii) resultaten van goed ontwikkelde en betrouwbare (Q)SAR-modellen voor biodegradatie;
iv) andere informatie, mits de geschiktheid en betrouwbaarheid ervan redelijkerwijze kunnen worden aangetoond;
b) informatie die relevant is voor de M- of zM-eigenschappen:
i) de verdelingscoëfficiënt organische koolstof/water (Koc), geraamd aan de hand van goed ontwikkelde en betrouwbare (Q)SAR-modellen;
ii) andere informatie, mits de geschiktheid en betrouwbaarheid ervan redelijkerwijze kunnen worden aangetoond;
c) informatie die relevant is voor de T-eigenschappen:
```

### eu-clp-regulation-1272-2008 p-68bcdb43a8b64e7b311550e6 (context by lk-d58a4a03-6b93-4c85-a8d4-5ec852de4f02)

```text
Signaalwoord | Gevaar | Waarschuwing
Gevarenaanduiding | H334: Kan bij inademing allergie- of astmasymptomen of ademhalingsmoeilijkheden veroorzaken | H317: Kan een allergische huidreactie veroorzaken
Veiligheidsaanbevelingen i.v.m. preventie | P261 P284 | P261 P272 P280
Veiligheidsaanbevelingen i.v.m. reactie | P304 + P340 P342 + P311 | P302 + P352 P333 + P313 P321 P362 + P364
Veiligheidsaanbevelingen i.v.m. opslag
Veiligheidsaanbevelingen i.v.m. verwijdering | P501 | P501
▼B
3.5. Mutageniteit in geslachtscellen
3.5.1. Definities en algemene overwegingen
▼M19
3.5.1.1. Onder „mutageniteit in geslachtscellen” wordt verstaan erfelijke genetische mutaties, waaronder erfelijke structurele en numerieke chromosomale afwijkingen van geslachtscellen die zich voordoen na blootstelling aan een stof of mengsel.
▼M19
3.5.1.2. De algemenere begrippen „genotoxisch” en „genotoxiciteit” worden gebruikt voor stoffen of processen die de structuur, de informatie of de segregatie van DNA veranderen, waaronder ook stoffen en processen die DNA-beschadigingen opleveren doordat zij de normale replicatieprocessen beïnvloeden of die op niet-fysiologische wijze de DNA-replicatie (tijdelijk) veranderen. Resultaten van genotoxiciteitstests worden gewoonlijk beschouwd als indicatoren van mutagene effecten.
3.5.1.3. De algemenere begrippen „genotoxisch” en „genotoxiciteit” worden gebruikt voor stoffen of processen die de structuur, de informatie of de segregatie van DNA veranderen, waaronder ook stoffen en processen die DNA-beschadigingen opleveren doordat zij de normale replicatieprocessen beïnvloeden of die op niet-fysiologische wijze de DNA-replicatie (tijdelijk) veranderen. Resultaten van genotoxiciteitstests worden gewoonlijk beschouwd als indicatoren van mutagene effecten.
▼B
3.5.2. Indelingscriteria voor stoffen
3.5.2.1. Onder deze gevarenklasse vallen voornamelijk stoffen die erfelijk overdraagbare mutaties in de geslachtscellen van mensen kunnen veroorzaken. Bij de indeling van stoffen en mengsels in deze gevarenklasse wordt echter ook rekening gehouden met de resultaten van tests op mutageniteit of genotoxiciteit die in vitro of in vivo in somatische en geslachtscellen van zoogdieren worden uitgevoerd.
3.5.2.2. Stoffen worden overeenkomstig tabel 3.5.1 in een van de twee categorieën voor mutageniteit in geslachtscellen ingedeeld.
Tabel 3.5.1
Gevarencategorieën voor mutagene stoffen in geslachtscellen
```

### eu-clp-regulation-1272-2008 p-cf4971b1c02682aa25ae24e1 (cited by lk-d58a4a03-6b93-4c85-a8d4-5ec852de4f02)

```text
Categorieën | Criteria
CATEGORIE 1: | Stoffen waarvan bekend is dat zij erfelijke mutaties veroorzaken of die beschouwd moeten worden als stoffen die erfelijke mutaties veroorzaken in de geslachtscellen van mensen. Stoffen waarvan bekend is dat zij erfelijke mutaties in de geslachtscellen van mensen veroorzaken.
Categorie 1A: | De indeling in categorie 1A wordt gebaseerd op positieve bewijzen van epidemiologische studies bij mensen. Stoffen die beschouwd moeten worden als stoffen die erfelijke mutaties in de geslachtscellen van mensen veroorzaken.
Categorie 1B: | De indeling in categorie 1B wordt gebaseerd op: — een of meer positieve resultaten van in-vivotests op erfelijke mutageniteit in geslachtscellen van zoogdieren; of — een of meer positieve resultaten van in-vivotests op mutageniteit in somatische cellen van zoogdieren, in combinatie met enige bewijzen dat de stof mutaties van geslachtscellen kan veroorzaken. Dit ondersteunende bewijs kan ontleend worden aan in-vivotests op mutageniteit of genotoxiciteit in geslachtscellen, of berusten op het aantonen dat de stof of een of meer metabolieten ervan een interactie met het genetisch materiaal van geslachtscellen kunnen aangaan; of — positieve testresultaten die wijzen op mutagene effecten in de geslachtscellen van mensen, zonder dat aangetoond is dat deze erfelijk overdraagbaar zijn; bijvoorbeeld een toegenomen frequentie van aneuploïdie in de spermacellen van blootgestelde personen.
CATEGORIE 2: | Stoffen die reden geven tot bezorgdheid voor de mens omdat zij mogelijk erfelijke mutaties in de geslachtscellen van mensen veroorzaken De indeling in categorie 2 wordt gebaseerd op: — positieve bewijzen op basis van proeven bij zoogdieren en/of in sommige gevallen op basis van in-vitroproeven, verkregen uit: — — in-vivotests op mutageniteit in somatische cellen van zoogdieren; of — andere in-vivotests op genotoxiciteit in somatische cellen die worden bevestigd door positieve resultaten van in-vitrotests op mutageniteit. Noot: Stoffen die positief zijn bij in-vitrotests op mutageniteit bij zoogdieren en tevens een soortgelijke chemische structuur-activiteitsrelatie hebben als stoffen waarvan bekend is dat zij mutageen zijn in geslachtscellen, komen in aanmerking voor indeling als mutagene stoffen van categorie 2.
3.5.2.3. Specifieke overwegingen voor indeling als stof die mutageen is in geslachtscellen
3.5.2.3.1. Voor de indeling worden de resultaten beoordeeld van proeven ter bepaling van de mutagene en/of genotoxische effecten in geslachtscellen en/of somatische cellen van blootgestelde dieren. Ook mutagene en/of genotoxische effecten die bij in-vitrotests zijn vastgesteld, worden in de beoordeling verwerkt.
3.5.2.3.2. Het systeem is gebaseerd op gevaren en deelt stoffen in op grond van hun intrinsieke vermogen om mutaties in geslachtscellen te veroorzaken. Dit betekent dat het niet bedoeld is voor de (kwantitatieve) risicobeoordeling van stoffen.
3.5.2.3.3. De indeling voor erfelijke effecten in menselijke geslachtscellen vindt plaats op basis van correct uitgevoerde, voldoende gevalideerde tests, bij voorkeur overeenkomstig Verordening (EG) nr. 440/2008 die is aangenomen overeenkomstig artikel 13, lid 3, van Verordening (EG) nr. 1907/2006 („verordening testmethoden”), zoals de in de volgende punten opgesomde tests. De testresultaten worden beoordeeld aan de hand van de mening van deskundigen, en alle beschikbare gegevens worden gewogen met het oog op de indeling.
3.5.2.3.4. In-vivotests op erfelijke mutageniteit in geslachtscellen zoals:
— dominant-letaal-mutatietest bij knaagdieren;
— overerfbare-translokatietest bij muizen;
▼M19
3.5.2.3.5. In-vivotests op mutageniteit in somatische cellen zoals:
— test op chromosoomafwijkingen in beenmergcellen van zoogdieren;
— micronucleustest bij erytrocyten van zoogdieren.
▼B
3.5.2.3.6. Mutageniteits/genotoxiciteitstests in geslachtscellen zoals:
a) Mutageniteitstests:
— test op chromosoomafwijkingen in spermatogonia van zoogdieren;
```

### eu-clp-regulation-1272-2008 p-995baa8d6423291a42e6ed6c (context by lk-d58a4a03-6b93-4c85-a8d4-5ec852de4f02)

```text
— spermatide micronucleustest;
b) Genotoxiciteitstests:
— Zusterchromatiden-uitwisselingstest in spermatogonia
— DNA-herstelsynthesetest (UDS) in zaadcellen
3.5.2.3.7. Genotoxiciteitstests in somatische cellen zoals:
— in-vivoherstelsynthesetest (UDS) in levercellen;
— zusterchromatiden-uitwisselingstest in beenmergcellen van zoogdieren (SCE);
3.5.2.3.8. In vitro mutageniteitstests zoals:
— in-vitrotest op chromosoomafwijkingen in zoogdiercellen;
— in-vitrogenmutatietest met zoogdiercellen;
— terugmutatietests met bacteriën.
3.5.2.3.9. De indeling van afzonderlijke stoffen wordt gebaseerd op de totale bewijskracht, aan de hand van de mening van deskundigen (zie punt 1.1.1). Wanneer één correct uitgevoerde test voor de indeling wordt gebruikt, moet deze duidelijke, ondubbelzinnige positieve resultaten hebben opgeleverd. Nieuwe, terdege gevalideerde tests mogen eveneens worden gebruikt in de totale in aanmerking te nemen bewijskracht. Er wordt ook rekening gehouden met de relevantie van de in de studie gebruikte blootstellingsroute ten opzichte van de route waarlangs de mens wordt blootgesteld.
3.5.3. Indelingscriteria voor mengsels
3.5.3.1. Indeling van mengsels wanneer gegevens over alle of sommige bestanddelen beschikbaar zijn
3.5.3.1.1. Het mengsel wordt als mutagene stof ingedeeld wanneer ten minste één bestanddeel als mutagene stof van categorie 1A, 1B of 2 is ingedeeld en ten minste in een hoeveelheid van de in tabel 3.5.2 vermelde algemene concentratiegrens voor respectievelijk categorie 1A, categorie1B en categorie 2 aanwezig is.
▼M4
Tabel 3.5.2.
Algemene concentratiegrenzen voor als mutageen in geslachtscellen ingedeelde bestanddelen van een mengsel waarbij het mengsel wordt ingedeeld
Bestanddeel ingedeeld in: | Concentratiegrenzen waarbij het mengsel wordt ingedeeld voor:
Mutageen, categorie 1 | Mutageen, categorie 2
```

### eu-clp-regulation-1272-2008 p-985ef429ea8d26c519ce31e7 (context by lk-d58a4a0f-6b93-4c85-a8d4-5ec852de4f0e)

```text
3.8.2.2. Stoffen van categorie 3: Tijdelijke effecten op doelorganen
3.8.2.2.1. Criteria voor irritatie van de luchtwegen
De criteria voor de indeling van stoffen in categorie 3 voor irritatie van de luchtwegen zijn:
a) er wordt rekening gehouden met irriterende effecten op de luchtwegen (die blijken uit lokale roodheid, oedeem, pruritus en/of pijn) die de functie aantasten, met symptomen als hoesten, pijn, verstikking en ademhalingsmoeilijkheden. Deze evaluatie wordt primair op gegevens over de mens gebaseerd.
b) subjectieve waarnemingen bij mensen kunnen worden bevestigd door objectieve metingen van duidelijke irritatie van de luchtwegen (bv. elektrofysiologische respons, ontstekingsbiomarkers in nasale of bronchoalveolaire lavagevloeistof);
c) de bij mensen waargenomen symptomen zijn typerend voor de blootgestelde populatie, en zijn geen geïsoleerde idiosyncratische reactie of respons die zich uitsluitend bij personen met overgevoelige luchtwegen voordoet. Meerduidige meldingen van „irritatie” als zodanig worden buiten beschouwing gelaten, aangezien dit begrip vaak wordt gebruikt voor zeer uiteenlopende zintuiglijke waarnemingen, zoals geur, onaangename smaak, kriebelend gevoel en droogte, waarop de indeling voor irritatie van de luchtwegen geen betrekking heeft;
d) er zijn momenteel geen gevalideerde dierproeven die specifiek betrekking hebben op irritatie van de luchtwegen, maar de toxiciteitstests voor eenmalige en herhaalde inademing kunnen nuttige informatie opleveren. Zo kunnen dierproeven nuttige informatie verschaffen in de zin van klinische symptomen van toxiciteit (dyspneu, rhinitis, enz.) en histopathologie (bij voorbeeld hyperemie, oedeem, minimale ontsteking, verdikte slijmlaag) die omkeerbaar zijn en kunnen samenhangen met de kenmerkende hierboven beschreven klinische symptomen. Dergelijke dierproeven kunnen in aanmerking worden genomen bij het bepalen van de bewijskracht;
e) deze bijzondere indeling vindt alleen plaats wanneer geen ernstigere effecten op organen, waaronder de luchtwegen, zijn waargenomen.
3.8.2.2.2. Citeria voor narcotische werking
De criteria voor de indeling van stoffen in categorie 3 voor narcotische werking zijn:
a) er wordt rekening gehouden met depressie van het centrale zenuwstelsel, met inbegrip van narcotische werking bij mensen zoals slaperigheid, narcose, verminderde waakzaamheid, verlies van reflexen, gebrek aan coördinatie en duizeligheid. Deze effecten kunnen zich ook voordoen als ernstige hoofdpijn of misselijkheid, en kunnen leiden tot een verminderd beoordelingsvermogen, duizeligheid, geïrriteerdheid, vermoeidheid, aantasting van de geheugenfunctie, verminderde waarneming en coördinatie, reactietijd of slaperigheid;
b) De narcotische werking die in dierproeven wordt waargenomen, kan betrekking hebben op lethargie, gebrek aan coördinatie, verlies van de oprichtreflex, en ataxie. Als deze effecten niet van tijdelijke aard zijn, dan worden zij geacht indeling in categorie 1 of 2, specifieke doelorgaantoxiciteit bij eenmalige blootstelling, te ondersteunen.
3.8.3. Indelingscriteria voor mengsels
3.8.3.1. Voor de indeling van mengsels worden dezelfde criteria gebruikt als voor stoffen, of wordt onderstaande procedure gevolgd. Mengsels worden, net als stoffen, ingedeeld voor specifieke doelorgaantoxiciteit bij eenmalige blootstelling.
3.8.3.2. Indeling van mengsels wanneer gegevens over het mengsel als geheel beschikbaar zijn
3.8.3.2.1. Wanneer voor het mengsel betrouwbare, kwalitatief goede gegevens op basis van ervaringen van mensen of passende dierproeven beschikbaar zijn, zoals beschreven in de criteria voor stoffen, wordt het ingedeeld op grond van de bepaling van de bewijskracht van deze gegevens (zie punt 1.1.1.4). Bij de evaluatie van de gegevens over mengsels wordt erop gelet dat de dosis, duur, waarneming of analyse niet zodanig is dat de resultaten niet overtuigend zijn.
3.8.3.3. Indeling van mengsels wanneer geen gegevens over het mengsel als geheel beschikbaar zijn: extrapolatieprincipes
3.8.3.3.1. Wanneer het mengsel zelf niet op specifieke doelorgaantoxiciteit is getest, maar wel voldoende gegevens over de afzonderlijke bestanddelen en over soortgelijke geteste mengsels beschikbaar zijn om de gevaren van het mengsel adequaat te typeren, worden deze gegevens gebruikt overeenkomstig de extrapolatieprincipes in punt 1.1.3.
3.8.3.4. Indeling van mengsels wanneer gegevens over alle of sommige bestanddelen beschikbaar zijn
▼M19
```

### eu-clp-regulation-1272-2008 p-dba3a405b9ff10781e7da85b (cited by lk-d58a4a0f-6b93-4c85-a8d4-5ec852de4f0e)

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

### eu-clp-regulation-1272-2008 p-cea07afca17f0c50500d3a31 (context by lk-d58a4a0f-6b93-4c85-a8d4-5ec852de4f0e)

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

### eu-clp-regulation-1272-2008 p-0ed5aebb58b9c497af03b6fc (context by lk-e69b5b01-7c94-4d96-b9e5-4fd963ef5000)

```text
3.9.2.9.8. De in de punten 3.9.2.9.6 en 3.9.2.9.7 vermelde richtwaarden zijn uitsluitend bedoeld als leidraad, dat wil zeggen om te worden gebruikt bij het bepalen van de bewijskracht en om het nemen van een beslissing over de indeling te vergemakkelijken. Zij zijn niet bedoeld als strikte grenswaarden.
▼M4
3.9.2.9.9. Het is bijgevolg denkbaar dat een specifiek toxiciteitsprofiel in dierproeven met herhaalde blootstelling zich voordoet bij een dosis/concentratie onder de richtwaarde, bijvoorbeeld < 100 mg/kg lichaamsgewicht/dag bij orale blootstelling, maar dat vanwege de aard van het effect, bijvoorbeeld nefrotoxiciteit die alleen bij mannetjesratten van een bepaalde, voor dit effect vatbare stam is waargenomen, toch besloten wordt de stof niet in te delen. Anderzijds kan een specifiek toxiciteitsprofiel bij dierproeven worden waargenomen bij of boven een richtwaarde, bijvoorbeeld ≥ 100 mg/kg lichaamsgewicht/dag bij orale blootstelling, terwijl aanvullende informatie uit andere bronnen, bijvoorbeeld andere studies met langdurige toediening of ervaringen bij mensen, de conclusie rechtvaardigt dat de stof in het licht van de bewijskracht voorzichtigheidshalve moet worden ingedeeld.
▼B
3.9.2.10. Andere overwegingen
3.9.2.10.1. Wanneer een stof uitsluitend op grond van gegevens over dieren wordt getypeerd (dit is de normale situatie voor nieuwe stoffen, maar het geldt ook voor veel bestaande stoffen), wordt bij de indeling verwezen naar richtwaarden voor doses/concentraties als een van de elementen die bijdragen tot de bepaling van de bewijskracht.
3.9.2.10.2. Wanneer goed onderbouwde gegevens over de mens beschikbaar zijn waaruit specifieke doelorgaantoxiciteit blijkt die met zekerheid kan worden toegeschreven aan een herhaalde of langdurige blootstelling aan een stof, wordt die stof normaliter ingedeeld. Positieve gegevens over de mens prevaleren, ongeacht de waarschijnlijke dosis, boven gegevens over dieren. Dit betekent dat wanneer een stof niet is ingedeeld omdat bij of onder de richtwaarde voor de dosis/concentratie voor dierproeven geen specifieke doelorgaantoxiciteit is waargenomen en later gegevens over incidenten bij mensen beschikbaar komen waaruit een specifieke doelorgaantoxiciteit blijkt, de stof wordt ingedeeld.
3.9.2.10.3. Een stof die niet op specifieke doelorgaantoxiciteit is getest, kan, wanneer dit passend is, ingedeeld worden op grond van gegevens van een gevalideerde structuur-activiteitsrelatie en extrapolatie, op basis van de mening van deskundigen, van een eerder ingedeelde stof met een verwante structuur, gecombineerd met substantiële ondersteuning op grond van de overweging van andere belangrijke factoren, zoals de vorming van gemeenschappelijke belangrijke metabolieten.
3.9.2.10.4. De verzadigde dampconcentratie wordt, wanneer dit passend is, als aanvullend element gebruikt om specifieke gezondheids- en veiligheidsmaatregelen te nemen.
3.9.3. Indelingscriteria voor mengsels
3.9.3.1. Voor de indeling van mengsels worden dezelfde criteria gebruikt als voor stoffen, of wordt onderstaande procedure gevolgd. Mengsels worden, net als stoffen, ingedeeld voor specifieke doelorgaantoxiciteit bij herhaalde blootstelling.
3.9.3.2. Indeling van mengsels wanneer gegevens over het mengsel als geheel beschikbaar zijn
3.9.3.2.1. Wanneer voor het mengsel betrouwbare, kwalitatief goede gegevens op basis van ervaringen van mensen of passende dierproeven beschikbaar zijn, zoals beschreven in de criteria voor stoffen (zie punt 1.1.1.4), dan wordt het ingedeeld op grond van de bepaling van de bewijskracht van deze gegevens. Bij de evaluatie van de gegevens over mengsels wordt erop gelet dat de dosis, duur, waarneming of analyse niet zodanig is dat de resultaten niet overtuigend zijn.
3.9.3.3. Indeling van mengsels wanneer geen gegevens over het mengsel als geheel beschikbaar zijn: extrapolatieprincipes
3.9.3.3.1. Wanneer het mengsel zelf niet op specifieke doelorgaantoxiciteit is getest, maar wel voldoende gegevens over de afzonderlijke bestanddelen en over soortgelijke geteste mengsels beschikbaar zijn om de gevaren van het mengsel adequaat te typeren, worden deze gegevens gebruikt overeenkomstig de extrapolatieprincipes in punt 1.1.3.
3.9.3.4. Indeling van mengsels wanneer gegevens over alle of sommige bestanddelen beschikbaar zijn
▼M19
3.9.3.4.1. Wanneer er geen betrouwbare bewijzen of testgegevens voor het specifieke mengsel zijn en de extrapolatieprincipes niet voor de indeling kunnen worden toegepast, wordt de indeling van het mengsel gebaseerd op de indeling van de samenstellende stoffen. In dat geval wordt het mengsel zelf als toxisch voor specifieke (met name genoemde) doelorganen bij herhaalde blootstelling ingedeeld als ten minste één bestanddeel als toxisch voor specifieke doelorganen, categorie 1 of 2 (herhaalde blootstelling), is ingedeeld en ten minste in een hoeveelheid van de toepasselijke in tabel 3.9.4 vermelde algemene concentratiegrens voor respectievelijk categorie 1 of 2 in het mengsel aanwezig is.
▼B
Tabel 3.9.4.
```

### eu-clp-regulation-1272-2008 p-6bc7e291cf9ca9767e659e84 (cited by lk-e69b5b01-7c94-4d96-b9e5-4fd963ef5000)

```text
Algemene concentratiegrenzen voor als toxisch voor specifieke doelorganen ingedeelde bestanddelen van een mengsel waarbij het mengsel wordt ingedeeld
Bestanddeel ingedeeld in: | Algemene concentratiegrenzen die bepalen of het mengsel wordt ingedeeld bij:
Categorie 1 | Categorie 2
Categorie 1 toxisch voor specifieke doelorganen | Concentratie ≥ 10 % | 1,0 % ≤ Concentratie < 10 %
Categorie 2 toxisch voor specifieke doelorganen | | Concentratie ≥ 10 % [(Noot 1)]
Noot 1
Als een stof die toxisch is voor specifieke doelorganen van categorie 2 in een concentratie ≥ 1,0 % in het mengsel aanwezig is, dan moet op aanvraag een veiligheidsinformatieblad voor het mengsel beschikbaar zijn.
3.9.3.4.2. Deze algemene concentratiegrenzen en de daaruit voortvloeiende indeling zijn van toepassing op stoffen die bij herhaalde blootstelling toxisch zijn voor specifieke doelorganen.
3.9.3.4.3. Mengsels worden onafhankelijk ingedeeld voor eenmalige of herhaalde blootstelling, of voor beide.
3.9.3.4.4. Wanneer toxische stoffen worden gecombineerd die meer dan een orgaansysteem aantasten, wordt zorgvuldig rekening gehouden met versterkende en synergistische interacties, omdat bepaalde stoffen bij een concentratie van minder dan 1 % toxiciteit voor doelorganen kunnen veroorzaken wanneer andere bestanddelen van het mengsel de toxische effecten ervan versterken.
3.9.4. Voorlichting over de gevaren
3.9.4.1. Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 3.9.5 vermelde etiketteringselementen gebruikt.
Tabel 3.9.5
Etiketteringselementen voor specifieke doelorgaantoxiciteit bij herhaalde blootstelling
Indeling | Categorie 1 | Categorie 2
GHS-pictogrammen | [image: image] | [image: image]
Signaalwoord | Gevaarlijk | Waarschuwing
Gevarenaanduiding | H372: Veroorzaakt schade aan organen (of alle betrokken organen vermelden indien bekend) bij langdurige of herhaalde blootstelling (blootstellingsroute vermelden indien overtuigend bewezen is dat het gevaar bij andere blootstellingsroutes niet aanwezig is). | H373: Kan schade aan organen (of alle betrokken organen vermelden indien bekend) veroorzaken bij langdurige of herhaalde blootstelling (blootstellingsroute vermelden indien overtuigend bewezen is dat het gevaar bij andere blootstellingsroutes niet aanwezig is).
Voorzorgsmaatregelen i.v.m. reactie | P260 P264 P270 | P260
Voorzorgsmaatregelen i.v.m. reactie | P314 | P314
```

### eu-clp-regulation-1272-2008 p-6ddde2d322ae7d5e9a70d0ff (context by lk-e69b5b01-7c94-4d96-b9e5-4fd963ef5000)

```text
Voorzorgsmaatregelen i.v.m. opslag
Voorzorgsmaatregelen i.v.m. reactie | P501 | P501
3.10. Aspiratiegevaar
3.10.1. Definities en algemene bepalingen
3.10.1.1. Aan de hand van deze criteria kunnen stoffen of mengsels worden ingedeeld die wegens aspiratietoxiciteit mogelijk een gevaar voor mensen vormen.
3.10.1.2. Onder „aspiratie” wordt verstaan het in de luchtpijp en de onderste luchtwegen binnendringen van vloeibare of vaste stoffen of mengsels, hetzij rechtstreeks via de mond- of neusholte, hetzij indirect door braken.
▼M19
3.10.1.3. Onder „aspiratiegevaar” wordt verstaan ernstige acute effecten, zoals chemische longontsteking, longschade of dood na aspiratie van een stof of mengsel.
▼B
3.10.1.4. De aspiratie begint op het moment van inademing, in de tijd die nodig is om één keer adem te halen, wanneer het veroorzakende materiaal zich in de laryngofaryngale zone bevindt ter hoogte van het punt waar de bovenste luchtwegen op het spijsverteringskanaal aansluiten.
3.10.1.5. Een stof of mengsel kan worden geaspireerd bij braken na opname door de mond. Dit heeft gevolgen voor de etikettering, in het bijzonder wanneer in verband met acute toxiciteit wordt overwogen aan te bevelen na opname door de mond braken op te wekken. Als de stof of het mengsel echter tevens wegens aspiratietoxiciteit een gevaar vormt, wordt de aanbeveling om braken op te wekken gewijzigd.
3.10.1.6. Specifieke overwegingen
3.10.1.6.1. Uit de medische literatuur over chemische aspiratie blijkt dat sommige koolwaterstoffen (aardoliedestillaten) en bepaalde chloorkoolwaterstoffen een aspiratiegevaar voor mensen vormen.
3.10.1.6.2. In de indelingscriteria wordt verwezen naar kinematische viscositeit. Met de volgende formule kan dynamische viscositeit worden omgerekend naar kinematische viscositeit:
[image: image]
▼M2
3.10.1.6.2 bis. Hoewel het binnendringen van vaste stoffen in de luchtwegen onder de definitie van aspiratie in punt 3.10.1.2 valt, geldt de indeling overeenkomstig punt b) in tabel 3.10.1 voor categorie 1 alleen voor vloeibare stoffen en mengsels.
▼B
3.10.1.6.3. Indeling van producten in aerosol- of nevelvorm
Aerosol- en nevelvormen van stoffen of mengsels (producten) worden gewoonlijk gedistribueerd in houders zoals houders onder constante druk en trekker- en pompspuitbussen. Het belangrijkste indelingscriterium voor deze producten vormt de vraag of zich in de mond een vloeibare productmassa kan vormen, die vervolgens kan worden geaspireerd. Als de nevel of de aerosol uit een houder onder druk fijn is, kan zich geen vloeibare massa vormen. Als de houder onder druk het product echter in een stroom vrijgeeft, kan zich wel een vloeibare massa vormen, die vervolgens kan worden geaspireerd. Trekker- en pompspuitbussen produceren gewoonlijk een grove nevel, waardoor zich een vloeibare massa kan vormen, die vervolgens kan worden geaspireerd. Wanneer het pompmechanisme kan worden verwijderd en de inhoud door de mond kan worden opgenomen, dan moet worden overwogen de stof of het mengsel in te delen.
```

