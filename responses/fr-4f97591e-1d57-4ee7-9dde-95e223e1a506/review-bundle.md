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
  "seconds": 16.4,
  "detail": "run by the remote factory executor at 928ea0a30fd8a8f6df582ea38fb9e835fe4833f8"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 10.3,
  "detail": "run by the remote factory executor at 928ea0a30fd8a8f6df582ea38fb9e835fe4833f8"
 }
]
```

## lk-1f30ead0-ad14-4960-b144-4017b8d51c1f

- inputSha256: `09ac71eba2d1e458fe52af75a4822c6442c124a9ddf6e310d8c620224ec9b992`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d0738024aea3cd3244d4e5b0 (context), flemish-vlarem-ii-1995/p-1f30ead0ad14996071444017 (cited), flemish-vlarem-ii-1995/p-5a1087e678330f8392145bde (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1f30ead0-ad14-4960-b144-4017b8d51c1f","kind":"prohibition","title":"Brominated flame retardant or antimony process bath discharge","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1f30ead0ad14996071444017","versionStart":"2009-03-01","quote":"§ 4. Procesbaden met broomhoudende vlamvertragers of antimoon mogen niet worden geloosd."}],"actor":{"text":"Operator in scope of article 5.41.1.5","evidenceIds":["e1"]},"action":{"text":"Do not discharge process baths containing brominated flame retardants or antimony.","evidenceIds":["e1"]},"limitations":["Draft reading of archived VLAREM II only. Verify original, applicable version, scope, referenced provisions, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule."]}
```

## lk-2004d9b3-c754-40de-aca5-6af1a7c49b23

- inputSha256: `617f317d9964b023c01230773c9dff0ef7fb6161beff8267c0c25d5193683224`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d72ab8a6af570589a25fd358 (context), flemish-vlarem-ii-1995/p-2004d9b3c754b0decca56af1 (cited), flemish-vlarem-ii-1995/p-ca022fc51bd765aac53b02b3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2004d9b3-c754-40de-aca5-6af1a7c49b23","kind":"obligation","title":"Fuel tank anchorage against flotation","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2004d9b3c754b0decca56af1","versionStart":"2009-03-01","quote":"Voor zover er een risico van oplichting van de houder ten gevolge van een onderdompeling in (grond)water bestaat, dient de houder stevig en onvervormbaar bevestigd aan een fundering of ballast waarvan het gewicht groter is dan de grootst mogelijk optredende opwaartse kracht."}],"actor":{"text":"Party installing a tank subject to uplift risk from immersion in groundwater or water","evidenceIds":["e1"]},"action":{"text":"Secure tank rigidly and firmly to a foundation or ballast heavier than the greatest possible upward force.","evidenceIds":["e1"]},"conditions":[{"text":"Risk of tank uplift from immersion.","evidenceIds":["e1"]}],"limitations":["Draft reading of the archived plain-text VLAREM II version; article scope, current consolidated and authentic publication, permit conditions, amendments, referenced annexes and transitional rules require verification. The role may be implicit in the passage; confirm the responsible actor. Empty arrays are not findings of absence. No executable rule."]}
```

## lk-2120cfb3-6ecb-476a-ba64-ad80b8d51c1d

- inputSha256: `3587955f85ed27c34e5bf66e7b2eff2b278ff5226e944044eca617855bb6c66d`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d552c45d03d3b6d875316c0a (context), flemish-vlarem-ii-1995/p-2120cfb36ecbd76aaa64ad80 (cited), flemish-vlarem-ii-1995/p-f1f4d7ddbbcae6c739923629 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2120cfb3-6ecb-476a-ba64-ad80b8d51c1d","kind":"obligation","title":"Manure treatment and processing register","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2120cfb36ecbd76aaa64ad80","versionStart":"2009-03-01","quote":"De exploitant houdt een register bij van de mestbewerking en/of mestverwerking."}],"actor":{"text":"Operator treating or processing manure","evidenceIds":["e1"]},"action":{"text":"Maintain a register of manure treatment and/or processing.","evidenceIds":["e1"]},"limitations":["Draft reading of archived VLAREM II only. Verify original, applicable version, scope, referenced provisions, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule."]}
```

## lk-220ba3ed-d12c-4a32-bfa0-17a2b8d51c02

- inputSha256: `412d3eca7865d50dd50ce65e0413b72e22e9c80a86bbcb453d9775149ad175bb`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-53fc571570c220c1f8f84a0f (context), flemish-vlarem-ii-1995/p-220ba3edd12c3a323fa017a2 (cited), flemish-vlarem-ii-1995/p-31a049f4069572aeab43f106 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-220ba3ed-d12c-4a32-bfa0-17a2b8d51c02","kind":"prohibition","title":"Archived model aircraft ban in designated nature and forest areas","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-220ba3edd12c3a323fa017a2","quote":"Alle activiteiten met modelvlieg­tuigen zijn ­verboden in na­tuur- en bosgebieden zoals be­doeld in het ko­ninklijk besluit van 28 december 1972 betreffen­de de inrichting en de toepas­sing van de ontwerp-ge­west­plannen en gewestplannen, in het bosdecreet van 13 juli 1990 en in de wet van 12 juli 1973 op het na­tuur­behoud."}],"actor":{"text":"Party operating model aircraft","evidenceIds":["e1"]},"action":{"text":"Do not operate model aircraft in the nature and forest areas defined in the cited instruments.","evidenceIds":["e1"]},"limitations":["Draft reading of archived VLAREM II only. Verify original, applicable version, scope, referenced provisions, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule."]}
```

## lk-23094e71-cba3-420e-b667-b22bb8d51c27

- inputSha256: `3f637b1043483b7c0e143a4693c80389c1d8d50e7f337fe6ef7c5feaaf7ba164`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e3d40c90cd82269f0c755a94 (context), flemish-vlarem-ii-1995/p-23094e71cba3420ea667b22b (cited), flemish-vlarem-ii-1995/p-a5b2d4253c9ab4500d4cfbaf (context)

```json
{"schemaVersion":"1.2.0","id":"lk-23094e71-cba3-420e-b667-b22bb8d51c27","kind":"definition","title":"Water sediment guideline values and remediation distinction","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-23094e71cba3420ea667b22b","versionStart":"2011-01-21","quote":"Als basismilieukwaliteitsnormen voor waterbodems gelden de richtwaarden, vermeld in artikel 2.2.4 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, opgenomen in bijlage 2.3.1bis."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-23094e71cba3420ea667b22b","versionStart":"2011-01-21","quote":"De richtwaarden bepalen het milieukwaliteitsniveau dat zo veel mogelijk moet worden bereikt of gehandhaafd. Ze gelden niet als saneringscriterium, noch als saneringsdoel als vermeld in het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-23094e71cba3420ea667b22b","versionStart":"2011-01-21","quote":"De Vlaamse Regering zal op gezette tijden en minstens bij de herziening van de stroomgebiedbeheerplannen de milieukwaliteitsnormen evalueren en in voorkomend geval aanpassen, zoals bepaald in artikel 2.2.3, § 4, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid."}],"actor":{"text":"Party assessing water sediment quality","evidenceIds":["e1","e2","e3"]},"action":{"text":"Treat referenced guideline values as environmental quality objectives to achieve or maintain as far as possible, not as soil remediation criteria or objectives; Flemish Government evaluates and where appropriate adjusts standards.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"Review at least when river basin management plans are revised.","evidenceIds":["e1","e2","e3"]}],"limitations":["Draft reading of archived VLAREM II only. Verify original, applicable version, scope, referenced provisions, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule."]}
```

## lk-26697241-2698-43d3-ade2-bc06a7c49b08

- inputSha256: `e9eaedbf396874af0452ed184515641ab6fe9c489ae8b67a3a55778a00c581aa`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-304fc4986021f55039ae74ac (context), flemish-vlarem-ii-1995/p-26697241269883d3ade2bc06 (cited), flemish-vlarem-ii-1995/p-2d933bc60009bab031c911f6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-26697241-2698-43d3-ade2-bc06a7c49b08","kind":"threshold","title":"Archived asbestos emission sampling leak test","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-26697241269883d3ade2bc06","quote":"6.1. Over de hele bemonsteringslijn moeten luchtdichtheidstests worden uitgevoerd zodat er geen meetfouten ontstaan ten gevolge van eventuele lekken. De bemonsteringskop wordt zorgvuldig afgedicht en de bemonsteringspomp in bedrijf gesteld. Het lekverlies mag niet meer bedragen dan 1% van het normale bemonsteringsdebiet."}],"actor":{"text":"Party conducting the referenced asbestos emission sampling procedure","evidenceIds":["e1"]},"action":{"text":"Perform airtightness tests along the entire sampling line to avoid measurement errors.","evidenceIds":["e1"]},"conditions":[{"text":"Technical sampling procedure, not a general demolition-site measurement rule.","evidenceIds":["e1"]}],"quantities":[{"text":"Leak loss must not exceed 1% of the normal sampling flow.","evidenceIds":["e1"]}],"limitations":["Draft reading of the archived plain-text VLAREM II version; article scope, current consolidated and authentic publication, permit conditions, amendments, referenced annexes and transitional rules require verification. The role may be implicit in the passage; confirm the responsible actor. Empty arrays are not findings of absence. No executable rule.","Technical annex passage with inherited, unreliable article label; confirm annex identity and applicability in the original before use."]}
```

## lk-26697241-2698-43d3-ade2-bc06a7c49b09

- inputSha256: `5b6f55fc52029411fb27efd81812c2de4af10e52df800519df846b2028ca3ed3`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-304fc4986021f55039ae74ac (context), flemish-vlarem-ii-1995/p-26697241269883d3ade2bc06 (cited), flemish-vlarem-ii-1995/p-2d933bc60009bab031c911f6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-26697241-2698-43d3-ade2-bc06a7c49b09","kind":"threshold","title":"Archived asbestos emission sampling filter loading","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-26697241269883d3ade2bc06","quote":"6.3. De duur van de bemonstering hangt af van het te controleren procestype en de grootte van het bemonsteringsmondstuk. De bemonsteringsperiode moet lang genoeg zijn om te waarborgen dat het bemonsteringsfilter 100 à 600 telbare asbestvezels per mm2 opvangt. Zij dient representatief te zijn voor het gehele gecontroleerde proces."}],"actor":{"text":"Party conducting the referenced asbestos emission sampling procedure","evidenceIds":["e1"]},"action":{"text":"Choose a sampling duration representative of the monitored process and sufficient to achieve the prescribed filter loading.","evidenceIds":["e1"]},"conditions":[{"text":"Duration depends on process type and sampling nozzle size.","evidenceIds":["e1"]}],"quantities":[{"text":"100–600 countable asbestos fibres per square millimetre.","evidenceIds":["e1"]}],"limitations":["Draft reading of the archived plain-text VLAREM II version; article scope, current consolidated and authentic publication, permit conditions, amendments, referenced annexes and transitional rules require verification. The role may be implicit in the passage; confirm the responsible actor. Empty arrays are not findings of absence. No executable rule.","Technical annex passage with inherited, unreliable article label; confirm annex identity and applicability in the original before use."]}
```

## lk-27e88419-b2eb-4cd2-adae-86f2c9e62d16

- inputSha256: `56ad49064e94b5e4001a61ba7ed27bfe897ee85960076adcb9b4592dcf7eb631`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-5f9540d15d9cedbbc9d285a4 (context), flemish-vlarem-ii-1995/p-27e88419b2eb1cd22dae86f2 (cited), flemish-vlarem-ii-1995/p-e8e9ccdbc3482429f339e048 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-27e88419-b2eb-4cd2-adae-86f2c9e62d16","kind":"exception","title":"Archived dredged material landfill acceptance limit derogation","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-27e88419b2eb1cd22dae86f2","versionStart":"2009-07-25","quote":"Deze subafdeling beschrijft de criteria voor het aanvaarden van baggerspecie in elke stortplaatscategorie."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-27e88419b2eb1cd22dae86f2","versionStart":"2009-07-25","quote":"In bepaalde gevallen zijn maximaal driemaal zo hoge grenswaarden toegestaan voor de specifieke parameters, vermeld in deze subafdeling, als aan de volgende twee voorwaarden is voldaan :"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-27e88419b2eb1cd22dae86f2","versionStart":"2009-07-25","quote":"1° dit is bepaald in de afvalspecifieke vergunning voor de ontvangende stortplaats, waarbij rekening wordt gehouden met de kenmerken van de stortplaats en haar omgeving;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-27e88419b2eb1cd22dae86f2","versionStart":"2009-07-25","quote":"2° de emissies (inclusief percolaat) van de stortplaats, rekening houdend met de grenswaarden voor die specifieke parameters, vermeld in dit deel, zullen, op basis van een risicoanalyse, geen extra risico voor het milieu opleveren."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-27e88419b2eb1cd22dae86f2","versionStart":"2009-07-25","quote":"De voorziene toelating, van maximaal driemaal zo hoge grenswaarden, vermeld in het tweede lid, geldt niet voor :"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-27e88419b2eb1cd22dae86f2","versionStart":"2009-07-25","quote":"- opgeloste organische koolstof (\"Dissolved Organic Carbon\" of \"DOC\"), vermeld in artikel 5.2.5.3.2, § 2, en in artikel 5.2.5.3.3;"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-27e88419b2eb1cd22dae86f2","versionStart":"2009-07-25","quote":"- totaal organische koolstof (\"Total Organic Carbon\" of \"TOC\"), vermeld in artikel 5.2.5.3.3;"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-27e88419b2eb1cd22dae86f2","versionStart":"2009-07-25","quote":"- pH, vermeld in artikel 5.2.5.3.3;"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-27e88419b2eb1cd22dae86f2","versionStart":"2009-07-25","quote":"- gewichtsverlies bij gloeien (\"Loss on Ignition\" of \"LOI\"), vermeld in artikel 5.2.5.3.3."}],"actor":{"text":"Party responsible for receiving landfill acceptance","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9"]},"action":{"text":"Higher specified parameter limits may be authorised where waste-specific permit provides for them taking account of site and surroundings and risk assessment shows no additional environmental risk from emissions including leachate.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9"]},"exceptions":[{"text":"Listed DOC, TOC, pH and LOI parameters excluded.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9"]}],"quantities":[{"text":"Maximum three times the limits.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9"]}],"limitations":["Draft archived reading only; verify original, applicable version, sector scope, references, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule."]}
```

## lk-291f901e-b886-4f8f-befb-11ffb8d51c0f

- inputSha256: `b90ff730ea6dda6070e55f277563a0335ae7bf5026ec299d4bc9907eaa384397`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-80247a0dbdb50fba90773656 (context), flemish-vlarem-ii-1995/p-291f901eb8866f8f2efb11ff (cited), flemish-vlarem-ii-1995/p-68ca1dfd2e8d66f27330c037 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-291f901e-b886-4f8f-befb-11ffb8d51c0f","kind":"obligation","title":"Environmental warning and alarm phase notifications","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-291f901eb8866f8f2efb11ff","versionStart":"2008-05-21","quote":"De Afdeling, bevoegd voor milieuhandhaving deelt aan de betrokken exploitanten mee wanneer de waarschu-wingsfase of de alarmfase ingaan en ook wanneer ze eindigen. Deze gegevens worden tegelijkertijd meegedeeld aan de andere gewesten, aan de buurlanden en aan de pers."}],"actor":{"text":"Environmental enforcement division","evidenceIds":["e1"]},"action":{"text":"Notify affected operators of beginning and ending of warning or alarm phases; communicate simultaneously to other regions, neighbouring countries and press.","evidenceIds":["e1"]},"limitations":["Draft reading of archived VLAREM II only. Verify original, applicable version, scope, referenced provisions, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule."]}
```

## lk-2d1c489e-e4e6-4196-ac7d-95aac9e62d07

- inputSha256: `d04f748e5f6385abb96040df51a3d5ecb7eb84f7d095fb1837a49be19c03222d`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-cd78b4a4489c53a25b36bde0 (context), flemish-vlarem-ii-1995/p-2d1c489ee4e671969c7d95aa (cited), flemish-vlarem-ii-1995/p-8db45183dea6a1df78ade146 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2d1c489e-e4e6-4196-ac7d-95aac9e62d07","kind":"deadline","title":"Archived OVAM asbestos directive reporting","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2d1c489ee4e671969c7d95aa","versionStart":"2008-05-21","quote":"De EU-Commissie wordt overeenkomstig de Richtlijn 87/217/EEG door de Openbare Vlaamse Afvalstoffenmaatschappij via de geigende kanalen:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2d1c489ee4e671969c7d95aa","versionStart":"2008-05-21","quote":"- driejaarlijks ingelicht over de tenuitvoerlegging van deze Richtlijn."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2d1c489ee4e671969c7d95aa","versionStart":"2008-05-21","quote":"- in kennis gesteld van de voor de bepaling van de asbestconcentraties gebruikte monsternemings- en analyseprocedures en -methoden alsmede van informatie die van belang is om de doelmatigheid hiervan te beoordelen."}],"actor":{"text":"OVAM","evidenceIds":["e1","e2","e3"]},"action":{"text":"Inform European Commission through proper channels of directive implementation and asbestos concentration sampling and analysis methods and relevant effectiveness information.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"Implementation report every three years.","evidenceIds":["e1","e2","e3"]}],"limitations":["Draft archived reading only; verify original, applicable version, sector scope, references, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-d0738024aea3cd3244d4e5b0 (context by lk-1f30ead0-ad14-4960-b144-4017b8d51c1f)

```text
§ 3. Onderstaande stoffen mogen niet gebruikt worden :
1° kankerverwekkende azo-kleurstoffen en azo-kleurstoffen die onder reductieve omstandigheden kankerverwekkende aromatische amines afsplitsen.
2° pentachloorfenol (PCP) houdende kleurstoffen
3° Cr VI voor oxidatie van zwavel en kuipkleurstoffen.
4° arseen, pentachloorfenol en organotinverbindingen voor rotwerende, motwerende en antimijtbehandelingen.
5° ethyleendiaminetetraazijnzuur (EDTA) en diethyleentriaminepentaazijnzuur (DTPA) voor het ontharden van proceswater.
6° distearyldimethylammoniumchloride (DSDMAC), di(geharde talk)dimethylammoniumchloride (DHTDMAC) en bis (gehydrogeneerde talkalkyl) dimethylammoniumchloride (DTDMAC).
```

### flemish-vlarem-ii-1995 p-1f30ead0ad14996071444017 (cited by lk-1f30ead0-ad14-4960-b144-4017b8d51c1f)

```text
§ 4. Procesbaden met broomhoudende vlamvertragers of antimoon mogen niet worden geloosd.
```

### flemish-vlarem-ii-1995 p-5a1087e678330f8392145bde (context by lk-1f30ead0-ad14-4960-b144-4017b8d51c1f)

```text
ART. 5bis.19.8.4.5.10. (vanaf 2009-03-01)
...
```

### flemish-vlarem-ii-1995 p-d72ab8a6af570589a25fd358 (context by lk-2004d9b3-c754-40de-aca5-6af1a7c49b23)

```text
ART. 6.5.3.3. (vanaf 2009-03-01)
De houder dient zich te bevinden op ten minste 1 m van de grenzen van de percelen van derden en op meer dan 0,75 m van ondergrondse constructies die niet tot de opslaginstallatie behoren. De onderlinge afstand tussen de houders dient minstens 0,50 m te bedragen.
De groeve mag alleen de houder en zijn toebehoren omvatten. Enkel de leidingen vereist voor de exploitatie van de houders mogen door de wanden van de groeve gevoerd worden en wel boven het peil dat bereikt zou zijn wanneer de groeve gevuld zou zijn met de totale nominale inhoud van de erin geplaatste houders, rekening houdend met het eventuele aanvullingsmateriaal. Wanneer de houder een inhoud heeft van meer dan 2.000 liter, moet tussen de wanden van de houder en de wanden van de groeve een vrije ruimte bestaan van minstens 0,50 m breedte om het onderzoek van de houder mogelijk te maken; indien de groeve wordt opgevuld dient deze ruimte minstens 0,30 m te bedragen.
```

### flemish-vlarem-ii-1995 p-2004d9b3c754b0decca56af1 (cited by lk-2004d9b3-c754-40de-aca5-6af1a7c49b23)

```text
ART. 6.5.3.4. (vanaf 2009-03-01)
Voor zover er een risico van oplichting van de houder ten gevolge van een onderdompeling in (grond)water bestaat, dient de houder stevig en onvervormbaar bevestigd aan een fundering of ballast waarvan het gewicht groter is dan de grootst mogelijk optredende opwaartse kracht.
```

### flemish-vlarem-ii-1995 p-ca022fc51bd765aac53b02b3 (context by lk-2004d9b3-c754-40de-aca5-6af1a7c49b23)

```text
ART. 6.5.3.5. (vanaf 2009-03-01)
De houder moet afhellen onder een helling van minstens 1cm/m in de richting van het mangat of de vul- of peilopening. Van zodra de waterinhoud van de houder gelijk is aan of groter is dan 3.000 liter moet een mangat aanwezig zijn met een opening waarvan de ingeschreven cirkel een diameter van ten minste 0,50 m heeft.
BIJLAGE 4.8. (vanaf 2009-03-01)
...
BIJLAGE 5.16.4. (vanaf 2009-03-01)
...
```

### flemish-vlarem-ii-1995 p-d552c45d03d3b6d875316c0a (context by lk-2120cfb3-6ecb-476a-ba64-ad80b8d51c1d)

```text
§ 3. De geproduceerde dierlijke mest dient overeenkomstig het decreet van 22 december 2006 houdende de bescherming van water tegen de verontreiniging door nitraten uit agrarische bronnen en zijn uitvoeringsbesluiten afgezet op een ecologisch verantwoorde wijze.
```

### flemish-vlarem-ii-1995 p-2120cfb36ecbd76aaa64ad80 (cited by lk-2120cfb3-6ecb-476a-ba64-ad80b8d51c1d)

```text
ART. 5.9.11.1. (vanaf 2009-03-01)
De exploitant houdt een register bij van de mestbewerking en/of mestverwerking.
```

### flemish-vlarem-ii-1995 p-f1f4d7ddbbcae6c739923629 (context by lk-2120cfb3-6ecb-476a-ba64-ad80b8d51c1d)

```text
ART. 5.16.1.3. (vanaf 2009-03-01)
De in dit hoofdstuk opgelegde voorschriften inzake de bouw van drukapparaten, lekdichtheidstest en de veiligheidsvoorzieningen van drukapparaten worden geacht geëerbiedigd te zijn voor de drukapparaten of samenstellen waarvoor een EG-verklaring van overeenstemming voor handen is en die tevens is voorzien van de CE-markering, tenzij een keuringsdienst van gebruikers de EG-verklaring heeft opgesteld.
Voor de drukapparaten of samenstellen met een EG-verklaring van overeenstemming dienen de wettelijke bepalingen in verband met de markering en etikettering ook na de inbedrijfstelling geëerbiedigd te blijven.
```

### flemish-vlarem-ii-1995 p-53fc571570c220c1f8f84a0f (context by lk-220ba3ed-d12c-4a32-bfa0-17a2b8d51c02)

```text
ART. 5.32.6.1. (vanaf )
De bepalingen van deze afdeling zijn van toepas­sing op de inrich­tin­gen bedoeld in subru­briek 32.6 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-220ba3edd12c3a323fa017a2 (cited by lk-220ba3ed-d12c-4a32-bfa0-17a2b8d51c02)

```text
ART. 5.32.6.3. (vanaf )
Alle activiteiten met modelvlieg­tuigen zijn ­verboden in na­tuur- en bosgebieden zoals be­doeld in het ko­ninklijk besluit van 28 december 1972 betreffen­de de inrichting en de toepas­sing van de ontwerp-ge­west­plannen en gewestplannen, in het bosdecreet van 13 juli 1990 en in de wet van 12 juli 1973 op het na­tuur­behoud.
```

### flemish-vlarem-ii-1995 p-31a049f4069572aeab43f106 (context by lk-220ba3ed-d12c-4a32-bfa0-17a2b8d51c02)

```text
ART. 5.33.0.1. (vanaf )
De bepalingen van dit hoofdstuk zijn van toepas­sing op de inrichtin­gen bedoeld in rubriek 33 van de inde­lingslijst.
```

### flemish-vlarem-ii-1995 p-e3d40c90cd82269f0c755a94 (context by lk-23094e71-cba3-420e-b667-b22bb8d51c27)

```text
ART. 2.3.1.2. (vanaf 2011-01-21)
De basismilieukwaliteitsnormen, vermeld in artikel 2.3.1.1, gelden ook voor de oppervlaktewateren vermeld in afdeling 2.3.2, 2.3.3, 2.3.4 en 2.3.5, als ze de voor die wateren geldende, bijzondere milieukwaliteitsnormen aanvullen of verstrengen.
```

### flemish-vlarem-ii-1995 p-23094e71cba3420ea667b22b (cited by lk-23094e71-cba3-420e-b667-b22bb8d51c27)

```text
ART. 2.3.1bis/1. (vanaf 2011-01-21)
Als basismilieukwaliteitsnormen voor waterbodems gelden de richtwaarden, vermeld in artikel 2.2.4 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, opgenomen in bijlage 2.3.1bis.
De richtwaarden bepalen het milieukwaliteitsniveau dat zo veel mogelijk moet worden bereikt of gehandhaafd. Ze gelden niet als saneringscriterium, noch als saneringsdoel als vermeld in het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming.
De Vlaamse Regering zal op gezette tijden en minstens bij de herziening van de stroomgebiedbeheerplannen de milieukwaliteitsnormen evalueren en in voorkomend geval aanpassen, zoals bepaald in artikel 2.2.3, § 4, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
```

### flemish-vlarem-ii-1995 p-a5b2d4253c9ab4500d4cfbaf (context by lk-23094e71-cba3-420e-b667-b22bb8d51c27)

```text
ART. 2.14.3.1. (vanaf 2011-01-23)
De minister stelt de meetprocedure en de meetstrategie voor elektromagnetische golven vast.
```

### flemish-vlarem-ii-1995 p-304fc4986021f55039ae74ac (context by lk-26697241-2698-43d3-ade2-bc06a7c49b08, lk-26697241-2698-43d3-ade2-bc06a7c49b09)

```text
7.4. Indien het bemonsteringsfilter zich niet in de onmiddellijke omgeving van de bemonsteringskop bevindt, moeten de stoffen die in de bemonsteringssonde zijn neergeslagen worden verzameld.
7.5. De bemonsteringskop en het aantal punten waar de monsterneming moet plaatsvinden worden bepaald overeenkomstig de gekozen nationale norm.
8. Aard van het bemonsteringsfilter
8.1. Er moet een filter worden gekozen dat past bij de gebruikte analysetechniek. Voor de gravimetrische methode genieten glasvezelfilters de voorkeur.
8.2. Het filtreren dient te geschieden met een doeltreffendheid van ten minste 99%, bepaald met behulp van de DOP-test waarbij gebruik wordt gemaakt van een aërosol [met deeltjes van 0,3 ?m doorsnede. (verv. BVR 19 januari 1999, art. 285, I: 1 mei 1999)]
9. Weging
9.1. Er moet een geschikte precisiebalans worden gebruikt.
9.2. Ten einde de voor de weging vereiste nauwkeurigheid te bereiken moeten de fi1ters voor en na de monsterneming zorgvuldig worden behandeld.
10. Weergave van de resultaten
Behalve de meetgegevens moeten de resultaten ook de gegevens van temperatuur, druk en debiet bevatten, alsmede alle relevante informatie, zoals een eenvoudig schema waaruit de ligging van de bemonsteringspunten blijkt, alsmede de afmetingen van de leidingen, de bemonsterde volumina en de rekenmethode die voor de bepaling van de resultaten is gebruikt. Deze resultaten worden herleid tot normale temperatuur (273 K) en druk (101,3 kPa).
II. Telbare-vezelmethode
Wanneer vezeltellingsmethoden worden gebruikt om na te gaan of de grenswaarde van artikel 4 van de richtlijn in acht wordt genomen, mag, met inachtneming van de bepalingen van artikel 6, lid 3, van de richtlijn een omrekeningsfactor van 2 vezels/ml gelijk aan 0,1 mg/m3 asbeststof worden gehanteerd.
Als vezel wordt beschouwd een voorwerp met een lengte groter dan 5 ?m, een breedte van minder dan 3 ?m en een lengte/breedteverhouding van meer dan 3: 1, dat kan worden geteld door middel van optische fasecontrastmicroscopie met gebruikmaking van de in bijlage I bij Richtlijn 83/477/EEG beschreven Europese referentiemethode.
Een vezeltellingsmethode moet beantwoorden aan de volgende specificaties:
1. De methode moet geschikt zijn voor het meten van de concentratie van telbare vezels in de geëmitteerde gassen.
De controlerende autoriteiten nemen een besluit over de frequentie van deze metingen, naar gelang van de kenmerken en de produktie van de installatie, doch de metingen dienen tenminste om de 6 maanden plaats te vinden. Indien geen periodieke metingen worden verricht, is de in artikel 4 genoemde grenswaarde van toepassing op de totale stofemissie. De monsterneming moet worden uitgevoerd voordat er enige verdunning van de te meten stroom plaatsvindt.
2. Bedrijfsomstandigheden van de installatie
De metingen gelden slechts indien de monsterneming plaatsvindt terwijl de installatie onder normale bedrijfsomstandigheden werkt.
3. Monsternemingspunt
De monsterneming dient te geschieden op een punt waar de lucht ongehinderd afvloeit. Turbulenties in de afvloeiing en obstakels in de afvloeiingsstroom waardoor het afvloeiingsprofiel ongunstig wordt beïnvloed, dienen zoveel mogelijk te worden vermeden.
```

### flemish-vlarem-ii-1995 p-26697241269883d3ade2bc06 (cited by lk-26697241-2698-43d3-ade2-bc06a7c49b08, lk-26697241-2698-43d3-ade2-bc06a7c49b09)

```text
4. Voor de monsterneming aan te brengen wijzigingen
Op de leidingen dienen op de plaats waar de monsterneming plaatsvindt de nodige openingen en platforms te worden aangebracht.
5. Vooraf uit te voeren metingen
Voordat de monsterneming begint, moeten de temperatuur en de druk van de lucht en de snelheid van de luchtstroom in de leiding worden gemeten. Temperatuur en druk worden ook onder normale debietomstandigheden geregistreerd in de bemonsteringslijn. Onder ongebruikelijke omstandigheden dient voorts de waterdampconcentratie te worden gemeten, zodat de resultaten naar behoren kunnen worden gecorrigeerd.
6. Algemene voorschriften met betrekking tot de werkwijze bij de monsterneming
Bij de te volgen werkwijze moet een luchtmonster uit een leiding waardoor de emissie van asbeststof plaatsvindt, door een filter worden gevoerd en moeten de asbestvezels in het filter achtergebleven stof worden geteld.
6.1. Over de hele bemonsteringslijn moeten luchtdichtheidstests worden uitgevoerd zodat er geen meetfouten ontstaan ten gevolge van eventuele lekken. De bemonsteringskop wordt zorgvuldig afgedicht en de bemonsteringspomp in bedrijf gesteld. Het lekverlies mag niet meer bedragen dan 1% van het normale bemonsteringsdebiet.
6.2. De bemonstering vindt binnen de emissieleiding onder isokinetische omstandigheden plaats.
6.3. De duur van de bemonstering hangt af van het te controleren procestype en de grootte van het bemonsteringsmondstuk. De bemonsteringsperiode moet lang genoeg zijn om te waarborgen dat het bemonsteringsfilter 100 à 600 telbare asbestvezels per mm2 opvangt. Zij dient representatief te zijn voor het gehele gecontroleerde proces.
6.4. De bemonsteringskop en het aantal punten waar de monsterneming moet plaatsvinden, worden bepaald overeenkomstig de gekozen nationale norm.
7 Aard van het bemonsteringsfilter
7.1. Er moet een filter worden gekozen dat past bij de gebruikte meettechniek. Voor de telbare vezelmethode dienen membraanfilters (gemengde esters van cellulose of cellulosenitraat) met een nominale poriegrootte van 5?m, met gedrukte rechthoeken en een diameter van 25 mm te worden gebruikt.
7.2. Het bemonsteringsfilter moet een filterefficiëntie van ten minste 99% van de telbare asbestvezels hebben.
8. Vezeltelling
De vezeltellingsmethode dient in overeenstemming te zijn met de Europese referentiemethode die in bijlage I van Richtlijn 83/477/EEG beschreven is.
9. Weergave van de resultaten
Behalve de meetgegevens moeten de resultaten ook de gegevens van de temperatuur, druk en debiet bevatten, alsmede alle relevante informatie, zoals een eenvoudig schema waaruit de ligging van de bemonsteringspunten blijkt, alsmede de afmetingen van de leidingen, de bemonsterde volumina en de rekenmethode die voor de bepaling van de resultaten is gebruikt. Deze resultaten worden herleid tot normale temperatuur (273 K) en druk (101,3 kPa).
(1) Zie bijlage III van Richtlijn (PB. L. 378 van 31 december 1982, blz. 1).
(2) De definities van deze termen staan in artikel 2 van Richtlijn 79/869/EEG (PB. L. 271 van 29 oktober 1979, blz. 44), gewijzigd bij Richtlijn 81/885/EEG (PB. L. 319 van 7 november 1981, blz. 16).
BIJLAGE 4.5.5. (vanaf )
```

### flemish-vlarem-ii-1995 p-2d933bc60009bab031c911f6 (context by lk-26697241-2698-43d3-ade2-bc06a7c49b08, lk-26697241-2698-43d3-ade2-bc06a7c49b09)

```text
Aard van het geluid | Richtwaarden uitgedrukt als LAeq,1s in dB(A)
overdag | ‘s avonds | ‘s nachts
- fluctuerend | toepasselijke waarde | toepasselijke waarde | toepasselijke waarde
- incidenteel | +15 | +10 | +10
- impulsachtig | toepasselijke waarde | toepasselijke waarde | toepasselijke waarde
- intermitterend | +20 | +15 | +15
Toepasselijke waarde:
voor nieuwe inrichtingen: richtwaarde in bijlage 4.5.4 verminderd met 5;
voor bestaande inrichtingen: richtwaarde in bijlage 4.5.4.
Deze richtwaarden zijn niet van toepassing op het in- en uitgaande weg- en luchtverkeer.
(verv. B.V.R. 19 januari 1999, art. 289, I: 1 mei 1999)]
BIJLAGE 5.17.4. (vanaf )
[1. Toepassingsgebied
Deze regels van goed vakmanschap regelen de uitvoering van de bepaling van de aanwezigheid van water en slib in de houder en van verontreinging buiten de houder in het kader van de periodieke onderzoeken die op de vergunningsplichtige en meldingsplichtige houders dienen uitgevoerd te worden.
2. Doel
De bepaling van de aanwezigheid van water en slib heeft tot doel de aanwezigheid van een agressief milieu in de houder te controleren. De aanwezigheid van het slib wijst per definitie op een agressief milieu. De aanwezigheid van water wijst op een agressief milieu indien de pH lager is dan 6 of indien de elektrische geleidbaarheid hoger is dan 300 µS/cm.
De bepaling van de verontreiniging buiten de houder heeft tot doel vast te stellen of vuloperaties geen aanleiding hebben gegeven tot morsingen die bodempollutie teweeg hebben gebracht.
3. Omstandigheden van uitvoering
Het eventueel aanwezig water en/of slib bevindt zich in principe op de bodem van de houder. Om een goede bemonstering te kunnen uitvoeren is het noodzakelijk dat de houder goed op afschot ligt, zodanig dat het eventueel aanwezige water en/of slib kan worden bemonsterd. De bemonstering en/of verwijdering van het slib wordt vergemakkelijkt door de aanwezigheid van een mangat.
De bepaling van de verontreiniging buiten de houder gebeurt in de nabijheid van het mangat.
```

### flemish-vlarem-ii-1995 p-5f9540d15d9cedbbc9d285a4 (context by lk-27e88419-b2eb-4cd2-adae-86f2c9e62d16)

```text
ART. 5.2.2.3bis. 4. (vanaf 2009-07-25)
De bedrijfsvoering op het terrein moet zo zijn dat :
1° de opslag en voorbehandeling gecontroleerd gebeuren waarbij de biologische processen worden stilgelegd of op zijn minst dermate beperkt dat elke vorm van geurhinder of bodemverontreiniging uitgesloten is;
2° de voorbehandeling is afgestemd op de uiteindelijke verwerking.
```

### flemish-vlarem-ii-1995 p-27e88419b2eb1cd22dae86f2 (cited by lk-27e88419-b2eb-4cd2-adae-86f2c9e62d16)

```text
ART. 5.2.5.3.1. (vanaf 2009-07-25)
Deze subafdeling beschrijft de criteria voor het aanvaarden van baggerspecie in elke stortplaatscategorie.
In bepaalde gevallen zijn maximaal driemaal zo hoge grenswaarden toegestaan voor de specifieke parameters, vermeld in deze subafdeling, als aan de volgende twee voorwaarden is voldaan :
1° dit is bepaald in de afvalspecifieke vergunning voor de ontvangende stortplaats, waarbij rekening wordt gehouden met de kenmerken van de stortplaats en haar omgeving;
2° de emissies (inclusief percolaat) van de stortplaats, rekening houdend met de grenswaarden voor die specifieke parameters, vermeld in dit deel, zullen, op basis van een risicoanalyse, geen extra risico voor het milieu opleveren.
De voorziene toelating, van maximaal driemaal zo hoge grenswaarden, vermeld in het tweede lid, geldt niet voor :
- opgeloste organische koolstof ("Dissolved Organic Carbon" of "DOC"), vermeld in artikel 5.2.5.3.2, § 2, en in artikel 5.2.5.3.3;
- totaal organische koolstof ("Total Organic Carbon" of "TOC"), vermeld in artikel 5.2.5.3.3;
- pH, vermeld in artikel 5.2.5.3.3;
- gewichtsverlies bij gloeien ("Loss on Ignition" of "LOI"), vermeld in artikel 5.2.5.3.3.
```

### flemish-vlarem-ii-1995 p-e8e9ccdbc3482429f339e048 (context by lk-27e88419-b2eb-4cd2-adae-86f2c9e62d16)

```text
ART. 5.4.3.2.1. (vanaf 2009-09-07)
De bepalingen van deze subafdeling gelden met behoud van de toepassing van de bepalingen van subafdeling 5.4.3.1 en hoofdstuk 5.59. Ze zijn van toepassing op de inrichtingen, vermeld in subrubriek 59.3, 2°, van de indelingslijst. Ze zijn tevens van toepassing op de inrichtingen, vermeld in subrubriek 4.3, voor zover er de activiteit « aanbrengen van een coating op voertuigen of een deel daarvan als onderdeel van de reparatie, de bescherming of de decoratie van voertuigen buiten de fabriek » wordt uitgeoefend. De bepalingen van deze subafdeling gelden niet als de spuitactiviteiten rechtstreeks gekoppeld zijn aan de productie van nieuwe voertuigen binnen dezelfde inrichting.
```

### flemish-vlarem-ii-1995 p-80247a0dbdb50fba90773656 (context by lk-291f901e-b886-4f8f-befb-11ffb8d51c0f)

```text
§ 2. De afdeling, bevoegd voor het internationaal milieubeleid rapporteert elk derde verslagjaar via de geëigende kanalen aan de Europese Commissie over de aanvullende informatie, vermeld in artikel 16 van de Verordening.
```

### flemish-vlarem-ii-1995 p-291f901eb8866f8f2efb11ff (cited by lk-291f901e-b886-4f8f-befb-11ffb8d51c0f)

```text
ART. 4.4.5.5. (vanaf 2008-05-21)
De Afdeling, bevoegd voor milieuhandhaving deelt aan de betrokken exploitanten mee wanneer de waarschu-wingsfase of de alarmfase ingaan en ook wanneer ze eindigen. Deze gegevens worden tegelijkertijd meegedeeld aan de andere gewesten, aan de buurlanden en aan de pers.
```

### flemish-vlarem-ii-1995 p-68ca1dfd2e8d66f27330c037 (context by lk-291f901e-b886-4f8f-befb-11ffb8d51c0f)

```text
ART. 5.2.4.6.1. (vanaf 2008-05-21)
```

### flemish-vlarem-ii-1995 p-cd78b4a4489c53a25b36bde0 (context by lk-2d1c489e-e4e6-4196-ac7d-95aac9e62d07)

```text
57 | gevalideerde inactivering van effluenten van wasbakken en douches volgens een geschikte methode vóór eindafvoer | niet vereist | niet vereist | aanbevolen | vereist
BIJLAGE 5.51.6. (vanaf )
[… (opgeh. B.V.R. 6 februari 2004, art. 10, I: 1 april 2004)]
BIJLAGE 5.51.7. (vanaf )
[… (opgeh. B.V.R. 6 februari 2004, art. 10, I: 1 april 2004)]
BIJLAGE 5.51.8. (vanaf )
[… (opgeh. B.V.R. 6 februari 2004, art. 10, I: 1 april 2004)]
```

### flemish-vlarem-ii-1995 p-2d1c489ee4e671969c7d95aa (cited by lk-2d1c489e-e4e6-4196-ac7d-95aac9e62d07)

```text
ART. 2.6.0.2. (vanaf 2008-05-21)
De EU-Commissie wordt overeenkomstig de Richtlijn 87/217/EEG door de Openbare Vlaamse Afvalstoffenmaatschappij via de geigende kanalen:
- driejaarlijks ingelicht over de tenuitvoerlegging van deze Richtlijn.
- in kennis gesteld van de voor de bepaling van de asbestconcentraties gebruikte monsternemings- en analyseprocedures en -methoden alsmede van informatie die van belang is om de doelmatigheid hiervan te beoordelen.
```

### flemish-vlarem-ii-1995 p-8db45183dea6a1df78ade146 (context by lk-2d1c489e-e4e6-4196-ac7d-95aac9e62d07)

```text
ART. 2.8bis.0.3. (vanaf 2008-05-21)
```

