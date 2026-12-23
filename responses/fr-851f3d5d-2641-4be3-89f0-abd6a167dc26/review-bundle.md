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
  "seconds": 29.7,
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

## lk-727c97a5-36e0-40e1-921a-10185950f5ec

- inputSha256: `bdc7b043e5d005dce8a527f25ecf933b12e89c13da92e5feac9e89f87d0a98e3`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-bd691e957b30648241956734 (context), eu-regulation-2017-1151/p-996a23a89e00c37f411096f2 (cited), eu-regulation-2017-1151/p-9d81a102e5e0534b926929ea (context)

```json
{"schemaVersion":"1.1.0","id":"lk-727c97a5-36e0-40e1-921a-10185950f5ec","kind":"definition","title":"EU 2017/1151: Euro 6-2 OBD norm meaning","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-996a23a89e00c37f411096f2","quote":"OBD-norm „Euro 6-2” = alle OBD-voorschriften van Euro 6 maar met definitieve OBD-grenswaarden zoals bepaald in punt 2.3.3 van bijlage XI;"}],"actor":{"text":"Type-approval classification users.","evidenceIds":["e1"]},"action":{"text":"Interpret Euro 6-2 OBD designation as Euro 6 OBD requirements with definitive limits in Annex XI point 2.3.3.","evidenceIds":["e1"]},"limitations":["The OBD norm is not the same as the vehicle emission classification, registration status or regional low-emission-zone eligibility.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-8e5c4d2a-b671-4af0-9c12-134aa490e101

- inputSha256: `23ff74a9d9d172f95b2fbf3a6c68d0c4b9633f0c914a8d97139f5f907bfa03ef`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-d3fd9f2432dbfcab35bf7eaf (context), eu-regulation-2017-1151/p-32f1957a2b8bb5fb1b66459d (cited), eu-regulation-2017-1151/p-f8d61ee6c98e226edc5dbc1d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8e5c4d2a-b671-4af0-9c12-134aa490e101","kind":"reference","title":"Regulation 2017/1151 Article 2: bifuel and flexfuel distinction","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-32f1957a2b8bb5fb1b66459d","quote":"voertuig met twee afzonderlijke brandstofopslagsystemen dat volgens het ontwerp meestal in de eerste plaats op slechts één brandstof tegelijkertijd rijdt;"},{"id":"e2","sourceId":"eu-regulation-2017-1151","passageId":"p-32f1957a2b8bb5fb1b66459d","quote":"voertuig met één brandstofopslagsysteem dat op verschillende mengsels van twee of meer brandstoffen kan rijden;"}],"actor":{"text":"Actor identifying vehicle fuel configuration.","evidenceIds":["e1"]},"action":{"text":"Distinguish a bifuel vehicle with two separate storage systems from a flexfuel vehicle with one storage system permitting mixtures of multiple fuels.","evidenceIds":["e1","e2"]},"limitations":["Article 2 points 11 and 13. Definitions for type-approval analysis, not a basis for inferring taxation or Belgian LEZ eligibility.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-8e5c4d2a-b671-4af0-9c12-134aa490e106

- inputSha256: `ed23db6edca91da49c5022aeaf4c790923317684455a9e5798fdacb1422ee5bb`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-8f3061e41f0f1113c1244c60 (context), eu-regulation-2017-1151/p-35843028f4aa60c138c1b6cc (cited), eu-regulation-2017-1151/p-a2afba4c6f1d696adad24758 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8e5c4d2a-b671-4af0-9c12-134aa490e106","kind":"reference","title":"Regulation 2017/1151 Article 2: real driving emissions definition","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-35843028f4aa60c138c1b6cc","quote":"de emissies van een voertuig onder normale gebruiksomstandigheden;"}],"actor":{"text":"Actor assessing vehicle emissions evidence.","evidenceIds":["e1"]},"action":{"text":"Distinguish real driving emissions under normal vehicle use conditions from other emissions test results.","evidenceIds":["e1"]},"limitations":["Article 2 point 41. Apply the operative RDE testing conditions and limits separately; definition alone does not determine compliance.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-bc51185e-f36e-4e79-845f-7704a932bf02

- inputSha256: `aa32c78cc100226f32ac2cb0ba5eba7a8de47949789f5a7d032da661d0133a25`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-844b6dc5e3cf6223ca5e45b9 (context), eu-reach-regulation-1907-2006/p-3798714e1290a6474354a1e9 (cited), eu-reach-regulation-1907-2006/p-35db514da60a7c337a0d6b1e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bc51185e-f36e-4e79-845f-7704a932bf02","kind":"reference","title":"REACH Annex XVII substance identity: Hydrotreated heavy naphthenic base oil","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3798714e1290a6474354a1e9","quote":"Destillaten (aardolie), met waterstof behandelde zware nafteenhoudende; basisolie — niet gespecificeerd"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3798714e1290a6474354a1e9","quote":"649-465-00-7"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3798714e1290a6474354a1e9","quote":"265-155-0"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3798714e1290a6474354a1e9","quote":"64742-52-5"}],"actor":{"text":"Actor assessing chemical identity for procurement or classification.","evidenceIds":["e1"]},"action":{"text":"Match the archived substance entry by name and identifiers: index 649-465-00-7, EC 265-155-0, CAS 64742-52-5.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["The sampled table row includes note L. Consult the full note, matching CLP entry and proof of the DMSO extract criterion. Identity alone does not demonstrate carcinogenic classification or qualification for an exemption.","An identity match does not establish that a specific product contains this substance, that public supply is prohibited, or that professional use is allowed. Check supplier safety data and relevant operative provisions.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. No executable rule."]}
```

## lk-bc51185e-f36e-4e79-845f-7704a932bf03

- inputSha256: `63d2e36d5bb130a0f557ff4111fda250b4e48a7bbc30a1fe8780bb70f470642c`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-3798714e1290a6474354a1e9 (context), eu-reach-regulation-1907-2006/p-35db514da60a7c337a0d6b1e (cited), eu-reach-regulation-1907-2006/p-d097b9efb435ac669d157855 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bc51185e-f36e-4e79-845f-7704a932bf03","kind":"reference","title":"REACH Annex XVII substance identity: Hydrotreated heavy paraffinic base oil","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-35db514da60a7c337a0d6b1e","quote":"Destillaten (aardolie), met waterstof behandelde zware paraffinehoudende; basisolie — niet gespecificeerd"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-35db514da60a7c337a0d6b1e","quote":"649-467-00-8"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-35db514da60a7c337a0d6b1e","quote":"265-157-1"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-35db514da60a7c337a0d6b1e","quote":"64742-54-7"}],"actor":{"text":"Actor assessing chemical identity for procurement or classification.","evidenceIds":["e1"]},"action":{"text":"Match the archived substance entry by name and identifiers: index 649-467-00-8, EC 265-157-1, CAS 64742-54-7.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["The sampled table row includes note L. Consult the full note, matching CLP entry and proof of the DMSO extract criterion. Identity alone does not demonstrate carcinogenic classification or qualification for an exemption.","An identity match does not establish that a specific product contains this substance, that public supply is prohibited, or that professional use is allowed. Check supplier safety data and relevant operative provisions.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. No executable rule."]}
```

## lk-bc51185e-f36e-4e79-845f-7704a932bf04

- inputSha256: `b80ef9816dd447f7de0affad4c27e882714b30ee669b121c2e1dd50ecec2f56c`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-d097b9efb435ac669d157855 (context), eu-reach-regulation-1907-2006/p-4c87669bdd7732c307cb0b7e (cited), eu-reach-regulation-1907-2006/p-895660e7a42e4a259637913f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bc51185e-f36e-4e79-845f-7704a932bf04","kind":"reference","title":"REACH Annex XVII substance identity: Solvent-dewaxed paraffinic base oil","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-4c87669bdd7732c307cb0b7e","quote":"Destillaten (aardolie), met solvent van was ontdane paraffinehoudende; basisolie — niet gespecificeerd"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-4c87669bdd7732c307cb0b7e","quote":"649-474-00-6"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-4c87669bdd7732c307cb0b7e","quote":"265-169-7"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-4c87669bdd7732c307cb0b7e","quote":"64742-65-0"}],"actor":{"text":"Actor assessing chemical identity for procurement or classification.","evidenceIds":["e1"]},"action":{"text":"Match the archived substance entry by name and identifiers: index 649-474-00-6, EC 265-169-7, CAS 64742-65-0.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["The sampled table row includes note L. Consult the full note, matching CLP entry and proof of the DMSO extract criterion. Identity alone does not demonstrate carcinogenic classification or qualification for an exemption.","An identity match does not establish that a specific product contains this substance, that public supply is prohibited, or that professional use is allowed. Check supplier safety data and relevant operative provisions.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. No executable rule."]}
```

## lk-f52c9128-6e8d-4c45-8847-1da915c0bb05

- inputSha256: `ae41272a83d2bb71f1eb60b59c3206ffa63bca618e60a595ed49a148d79f1316`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-3d5301e32a764a5d3e94ead3 (context), eu-reach-regulation-1907-2006/p-a78d7d52d8f27c3080a090d7 (cited), eu-reach-regulation-1907-2006/p-f1967d9ff5385049f5cbd53a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f52c9128-6e8d-4c45-8847-1da915c0bb05","kind":"reference","title":"REACH Annex XVII substance identity: Lignite tar","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a78d7d52d8f27c3080a090d7","quote":"Teer, bruinkool"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a78d7d52d8f27c3080a090d7","quote":"648-145-00-4"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a78d7d52d8f27c3080a090d7","quote":"309-885-0"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a78d7d52d8f27c3080a090d7","quote":"101316-83-0"}],"actor":{"text":"Actor assessing chemical identity for procurement or classification.","evidenceIds":["e1"]},"action":{"text":"Match the archived substance entry by name and identifiers: index 648-145-00-4, EC 309-885-0, CAS 101316-83-0.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Identity reference only. Confirm the governing appendix, classification, concentration limits, applicable notes and derogations before deriving a restriction. An identity match alone does not establish product composition, prohibition or permission for professional use.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-f52c9128-6e8d-4c45-8847-1da915c0bb06

- inputSha256: `bd58d544146c0d9085e1cb224605adeb3d36c84d007cecede4f005f3ff2f755f`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-a78d7d52d8f27c3080a090d7 (context), eu-reach-regulation-1907-2006/p-f1967d9ff5385049f5cbd53a (cited), eu-reach-regulation-1907-2006/p-32d749ff62005a73ad427020 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f52c9128-6e8d-4c45-8847-1da915c0bb06","kind":"reference","title":"REACH Annex XVII substance identity: Heavy paraffinic unrefined or mildly refined base oil","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f1967d9ff5385049f5cbd53a","quote":"Destillaten (aardolie), zware paraffinehoudende; niet of licht geraffineerde basisolie"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f1967d9ff5385049f5cbd53a","quote":"649-051-00-6"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f1967d9ff5385049f5cbd53a","quote":"265-052-0"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f1967d9ff5385049f5cbd53a","quote":"64741-51-1"}],"actor":{"text":"Actor assessing chemical identity for procurement or classification.","evidenceIds":["e1"]},"action":{"text":"Match the archived substance entry by name and identifiers: index 649-051-00-6, EC 265-052-0, CAS 64741-51-1.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Identity reference only. Confirm the governing appendix, classification, concentration limits, applicable notes and derogations before deriving a restriction. An identity match alone does not establish product composition, prohibition or permission for professional use.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-regulation-2017-1151 p-bd691e957b30648241956734 (context by lk-727c97a5-36e0-40e1-921a-10185950f5ec)

```text
Brandstofcel
28.5.2029
AT
n.v.t.
n.v.t.
M1, N1 SVM (2)
Brandstofcel
30.6.2030
AT
n.v.t.
n.v.t.
M2, N2 SVM (3)
Brandstofcel
30.6.2031
AZ
n.v.t.
n.v.t.
M1- en N1-voertuigen met een certificaat overeenkomstig punt 2.1.1 van bijlage I
PI, CI
30.6.2030
```

### eu-regulation-2017-1151 p-996a23a89e00c37f411096f2 (cited by lk-727c97a5-36e0-40e1-921a-10185950f5ec)

```text
AZ
n.v.t.
n.v.t.
M2- en N2-voertuigen met een certificaat overeenkomstig punt 2.1.1 van bijlage I
PI, CI
30.6.2031
(1)
Deze beperking is niet van toepassing indien voor een voertuig typegoedkeuring is verleend in overeenstemming met de voorschriften van Verordening (EG) nr. 715/2007 en de uitvoeringsbepalingen daarvan vóór 1 september 2017 in geval van voertuigen uit de categorieën M en N1, klasse I, of vóór 1 september 2018 in geval van voertuigen uit categorie N1, klassen II en III, en categorie N2, overeenkomstig de laatste alinea van artikel 15, lid 4.
▼M6
(2)
Voertuigen van de categorieën M1 en N1 die worden gebouwd door kleine fabrikanten zoals gedefinieerd in artikel 3, punt 48, van Verordening (EU) 2024/1257 of door zeer kleine fabrikanten zoals gedefinieerd in artikel 3, punt 49, van Verordening (EU) 2024/1257.
(3)
Voertuigen van de categorieën M2 en N2 die worden gebouwd door kleine fabrikanten zoals gedefinieerd in artikel 3, punt 48, van Verordening (EU) 2024/1257 of door zeer kleine fabrikanten zoals gedefinieerd in artikel 3, punt 49, van Verordening (EU) 2024/1257.
Verklaring:
OBD-norm „Euro 6-1” = alle OBD-voorschriften van Euro 6 maar met voorlopige OBD-grenswaarden zoals bepaald in punt 2.3.4 van bijlage XI en gedeeltelijk versoepelde IUPR;
OBD-norm „Euro 6-2” = alle OBD-voorschriften van Euro 6 maar met definitieve OBD-grenswaarden zoals bepaald in punt 2.3.3 van bijlage XI;
emissienorm „Euro 6b” = Euro 6-emissievoorschriften, inclusief herziene meetprocedure voor deeltjes, deeltjesaantalnormen (voorlopige waarden voor PI directie inspuiting);
emissienorm „Euro 6c” = RDE-NOx-tests uitsluitend voor monitoringdoeleinden (geen toepassing van niet te overschrijden emissiegrenswaarden), anders alle Euro 6-uitlaatemissievoorschriften (met inbegrip van PN RDE);
emissienorm „Euro 6c-EVAP” = RDE-NOx-tests uitsluitend voor monitoringdoeleinden (geen toepassing van niet te overschrijden emissiegrenswaarden), anders alle Euro 6-uitlaatemissievoorschriften (met inbegrip van PN RDE), herziene testprocedure voor verdampingsemissies;
emissienorm „Euro 6d-TEMP” = RDE-NOx-tests met tijdelijke conformiteitsfactoren, anders alle Euro 6-uitlaatemissievoorschriften (met inbegrip van PN RDE);
```

### eu-regulation-2017-1151 p-9d81a102e5e0534b926929ea (context by lk-727c97a5-36e0-40e1-921a-10185950f5ec)

```text
▼M3
emissienorm „Euro 6d-TEMP-ISP” = RDE-tests met tijdelijke conformiteitsfactoren, alle Euro 6-emissievoorschriften (met inbegrip van PN RDE) en nieuwe ISC-procedure;
emissienorm „Euro 6d-TEMP-EVAP-ISC” = RDE-NOx-tests met tijdelijke conformiteitsfactoren, alle Euro 6-uitlaatemissievoorschriften (met inbegrip van PN RDE), 48H-testprocedure voor verdampingsemissies en nieuwe ISC-procedure;
▼M2
emissienorm „Euro 6d-TEMP-EVAP” = RDE-NOx-tests met tijdelijke conformiteitsfactoren, anders alle Euro 6-uitlaatemissievoorschriften (met inbegrip van PN RDE), herziene testprocedure voor verdampingsemissies;
emissienorm „Euro 6d” = RDE-tests met definitieve conformiteitsfactoren, anders alle Euro 6-uitlaatemissievoorschriften, herziene testprocedure voor verdampingsemissies;
▼M3
emissienorm „Euro 6d-ISC” = RDE-NOx-tests met definitieve conformiteitsfactoren, alle Euro 6-uitlaatemissievoorschriften, 48H-testprocedure voor verdampingsemissies en nieuwe ISC-procedure;
emissienorm „Euro 6d-ISC-FCM” = RDE-NOx-tests met definitieve conformiteitsfactoren, alle Euro 6-uitlaatemissievoorschriften, 48H-testprocedure voor verdampingsemissies, voorzieningen voor monitoring van het brandstofverbruik en/of het elektrische-energieverbruik en nieuwe ISC-procedure;
▼M5
„Euro 6e” = zoals hierboven + RDE-naleving met inachtname van bijgewerkte PEMS-marges, OBFCM voor N2-voertuigen;
„Euro 6e-bis” = zoals hierboven + verhoogde uitgebreide omgevingsomstandigheden voor RDE-naleving + AES-markering + gebruiksfactor op basis van dneb (zie punt 3.2 van bijlage XXI);
„Euro 6e-bis-FCM” Euro 6e-bis-FCMzoals hierboven + gebruiksfactor op basis van dnec (zie punt 3.2. van bijlage XXI).(1)(1) In het geval dat de waarde van dnec verandert na de herziening van 2024 zal een andere letter worden toegewezen aan de voertuigentypen die worden goedgekeurd met de herziene dnec.
zoals hierboven + gebruiksfactor op basis van dnec (zie punt 3.2. van bijlage XXI).(1)
(1) In het geval dat de waarde van dnec verandert na de herziening van 2024 zal een andere letter worden toegewezen aan de voertuigentypen die worden goedgekeurd met de herziene dnec.
▼M2
▼M5
2.
VOORBEELDEN VAN TYPEGOEDKEURINGSNUMMERS
2.1. Onderstaand nummer is een voorbeeld van een typegoedkeuring van een lichte personenauto die voldoet aan Euro 6, met betrekking tot emissienorm „Euro 6d” en OBD-norm „Euro 6-2”, overeenkomstig tabel 1 aangeduid door de letters AJ. De goedkeuring is verleend krachtens de Verordening (EG) nr. 715/2007 (de basisverordening) en Verordening (EU) 2017/1151, die tot uitvoering daarvan strekt. Het is de 17e goedkeuring van deze soort die door Luxemburg wordt afgegeven, aangeduid met de code e13, zonder uitbreidingen. Het vierde en het vijfde onderdeel van het certificaatnummer zijn dus respectievelijk 0017 en 00.
```

### eu-regulation-2017-1151 p-d3fd9f2432dbfcab35bf7eaf (context by lk-8e5c4d2a-b671-4af0-9c12-134aa490e101)

```text
7)
„originele vervangingsvoorziening voor verontreinigingsbeheersing” : een voorziening voor verontreinigingsbeheersing of een samenstel van dergelijke voorzieningen waarvan de verschillende typen in aanhangsel 4 van bijlage I zijn aangegeven, maar die door de houder van de typegoedkeuring van het voertuig als technische eenheid in de handel worden gebracht;
8)
„type voorziening voor verontreinigingsbeheersing” :
katalysatoren en deeltjesfilters die niet van elkaar verschillen op de volgende essentiële punten:
▼M5
a)
aantal en soort substraten, structuur en materiaal;
▼B
b)
type activiteit van elk substraat;
c)
volume, verhouding tussen het frontale gebied en de lengte van het substraat;
d)
hoeveelheid katalytisch materiaal;
e)
relatieve concentratie katalytisch materiaal;
f)
celdichtheid;
g)
```

### eu-regulation-2017-1151 p-32f1957a2b8bb5fb1b66459d (cited by lk-8e5c4d2a-b671-4af0-9c12-134aa490e101)

```text
afmetingen en vorm;
h)
thermische beveiliging;
▼M5
i)
vereist reagens (indien van toepassing);
▼B
9)
„monofuelvoertuig” : voertuig dat ontworpen is om in de eerste plaats op één type brandstof rijden;
▼M5
10)
„monofuelvoertuig op gas” : monofuelvoertuig dat in de eerste plaats op lpg, aardgas/biomethaan of waterstof rijdt, maar dat ook een benzinetank mag hebben voor noodgevallen of alleen voor het starten van de motor, op voorwaarde dat de inhoud van deze tank niet meer dan 15 l bedraagt;
11)
„bifuelvoertuig” : voertuig met twee afzonderlijke brandstofopslagsystemen dat volgens het ontwerp meestal in de eerste plaats op slechts één brandstof tegelijkertijd rijdt;
▼M3
12)
„bifuelvoertuig op gas” : bifuelvoertuig met als twee brandstoffen benzine (benzinemodus) en hetzij lpg, hetzij aardgas/biomethaan, hetzij waterstof;
▼B
13)
„flexfuelvoertuig” : voertuig met één brandstofopslagsysteem dat op verschillende mengsels van twee of meer brandstoffen kan rijden;
```

### eu-regulation-2017-1151 p-f8d61ee6c98e226edc5dbc1d (context by lk-8e5c4d2a-b671-4af0-9c12-134aa490e101)

```text
14)
„flexfuelvoertuig op ethanol” : flexfuelvoertuig dat zowel op benzine als op een mengsel van benzine en ethanol met maximaal 85 % ethanol (E85) kan rijden;
15)
„flexfuelvoertuig op biodiesel” : flexfuelvoertuig dat zowel op minerale diesel als op een mengsel van minerale diesel en biodiesel kan rijden;
16)
„hybride elektrisch voertuig” (HEV) : een hybride voertuig waarbij een van de energieomzetters voor de aandrijving een elektrische machine is;
▼M5
17)
„in goede staat van onderhoud en gebruik” : betekent, in verband met een testvoertuig, dat het voertuig voldoet aan de criteria voor aanvaarding van een geselecteerd voertuig, zoals vastgesteld in aanhangsel 1 van bijlage II;
▼B
18)
„systeem voor emissiebeheersing” : in verband met het OBD-systeem, het elektronische motormanagement en alle emissiegerelateerde onderdelen van het uitlaat- en het verdampingssysteem die ingangssignalen leveren aan of uitgangssignalen ontvangen van het motormanagement;
19)
„storingsindicator” (MI) : optische of akoestische indicator die de bestuurder van het voertuig duidelijk op de hoogte brengt van een storing in een van de emissiegerelateerde onderdelen die op het OBD-systeem zijn aangesloten, of in het OBD-systeem zelf;
▼M5
20)
„storing” : een fout in een emissiegerelateerd onderdeel of systeem die ertoe kan leiden dat de emissies de drempelwaarden in tabel 4A van punt 6.8.2 van VN-Reglement nr. 154 overschrijden of een situatie waarin het OBD-systeem niet aan de fundamentele bewakingsvoorschriften van bijlage C5 bij VN-Reglement nr. 154 kan voldoen;
▼B
21)
„secundaire lucht” : lucht die door middel van een pomp, aanzuigklep of ander systeem in het uitlaatsysteem wordt gebracht en die de oxidatie van koolwaterstoffen en CO in de uitlaatgasstroom moet bevorderen;
```

### eu-regulation-2017-1151 p-8f3061e41f0f1113c1244c60 (context by lk-8e5c4d2a-b671-4af0-9c12-134aa490e106)

```text
„eigen ontwerpcentrum” : een faciliteit waar het volledige voertuig wordt ontworpen en ontwikkeld en die door de fabrikant wordt beheerd en gebruikt;
32 quater)
„zeer kleine fabrikant” : een kleine fabrikant in de zin van punt 32 die voor het jaar voorafgaand aan dat waarvoor typegoedkeuring wordt verleend, minder dan 1 000 voertuigen in de Unie heeft geregistreerd;
▼M2 —————
▼M3
33)
„puur-ICE-voertuig” : voertuig waarbij alle aandrijfenergieomzetters interne verbrandingsmotoren (internal combustion engines — ICE's) zijn;
▼B
34)
„puur elektrisch voertuig” (PEV) : een voertuig met een aandrijflijn die uitsluitend elektrische machines als aandrijfenergieomzetters en uitsluitend oplaadbare elektrische-energieopslagsystemen als aandrijfenergieopslagsystemen omvat;
35)
„brandstofcel” : een energieomzetter die chemische energie (input) omzet in elektrische energie (output) of omgekeerd;
36)
„brandstofcelvoertuig” (FCV) : een voertuig met een aandrijflijn die uitsluitend een of meer brandstofcellen en elektrische machines als aandrijfenergieomzetters omvat;
37)
„nettovermogen” : het vermogen dat op een testbank wordt vastgesteld aan het uiteinde van de krukas of het equivalent ervan bij het overeenkomstige motortoerental, met hulpapparatuur, getest overeenkomstig bijlage XX (Meting van het nettovermogen en het maximumvermogen gedurende 30 minuten van de elektrische aandrijflijn) en bepaald onder atmosferische referentieomstandigheden;
▼M3
38)
„nominaal motorvermogen” (Prated) : maximaal nettovermogen van de motor in kW, gemeten volgens de voorschriften van bijlage XX;
▼B
```

### eu-regulation-2017-1151 p-35843028f4aa60c138c1b6cc (cited by lk-8e5c4d2a-b671-4af0-9c12-134aa490e106)

```text
39)
„maximumvermogen gedurende 30 minuten” : het maximale nettovermogen, vastgesteld overeenkomstig punt 5.3.2 van VN/ECE-Reglement nr. 85 ( 4 ), dat een elektrische aandrijving bij gelijkstroomspanning kan leveren;
40)
„koudstart” : in het kader van de bewaking van de verhouding van de prestaties tijdens het gebruik van OBD-bewakingsfuncties, een motorkoelmiddeltemperatuur (of gelijkwaardige temperatuur) bij het starten van de motor van 35 °C of minder en maximaal 7 °C hoger dan de omgevingstemperatuur, indien bekend;
41)
„emissies onder reële rijomstandigheden” (RDE) : de emissies van een voertuig onder normale gebruiksomstandigheden;
42)
„draagbaar emissiemeetsysteem” (PEMS) : draagbaar emissiemeetsysteem dat voldoet aan de voorschriften van aanhangsel 1 van bijlage IIIA;
43)
„primaire emissiestrategie” : een emissiestrategie die over het hele toerental- en belastingsbereik van het voertuig actief is, tenzij een aanvullende emissiestrategie is geactiveerd;
44)
„aanvullende emissiestrategie” : een emissiestrategie die naar aanleiding van een specifieke reeks omgevings- of bedrijfsomstandigheden actief wordt en een primaire emissiestrategie vervangt of wijzigt met een specifiek doeleinde, en die alleen operationeel blijft zolang deze omstandigheden zich voordoen;
▼M3
45)
„brandstoftanksysteem” : systeem voor de opslag van brandstof, bestaande uit de brandstoftank, de brandstofvuller, de tankdop en de brandstofpomp, wanneer die in of op de brandstoftank gemonteerd is;
46)
„permeabiliteitsfactor” (PF) : de factor die bepaald wordt op basis van de koolwaterstofverliezen gedurende een periode en die gebruikt wordt om de definitieve verdampingsemissies te bepalen;
47)
„eenlagige niet-metalen tank” : een brandstoftank gebouwd met één laag niet-metalen materiaal, met inbegrip van gefluoreerde/gesulfoneerde materialen;
48)
```

### eu-regulation-2017-1151 p-a2afba4c6f1d696adad24758 (context by lk-8e5c4d2a-b671-4af0-9c12-134aa490e106)

```text
„meerlagige tank” : een brandstoftank gebouwd met ten minste twee verschillende lagen materialen, waarvan één een barrièremateriaal tegen koolwaterstoffen is;
▼M2
49)
„traagheidscategorie” : een categorie testmassa's van het voertuig die overeenkomt met een gelijkwaardige traagheid, zoals bepaald in tabel A4a/3 van bijlage 4a bij VN/ECE-Reglement nr. 83, wanneer de testmassa gelijk is aan de referentiemassa.
▼B
```

### eu-reach-regulation-1907-2006 p-844b6dc5e3cf6223ca5e45b9 (context by lk-bc51185e-f36e-4e79-845f-7704a932bf02)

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

### eu-reach-regulation-1907-2006 p-3798714e1290a6474354a1e9 (cited by lk-bc51185e-f36e-4e79-845f-7704a932bf02, lk-bc51185e-f36e-4e79-845f-7704a932bf03)

```text
265-143-5
64742-41-2
L
Destillaten (aardolie), met klei behandeld zware nafteenhoudende fractie; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen, verkregen uit de behandeling van een aardoliefractie met een natuurlijke of gemodificeerde klei in een contact- of een filtratieproces waarbij sporen van polaire verbindingen en aanwezige onzuiverheden worden verwijderd. Bestaat uit koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit van minstens 19 10-6 m2.s-1 bij 40 °C. Bevat relatief weinig normale paraffinen.)
649-463-00-6
265-146-1
64742-44-5
L
Destillaten (aardolie), met klei behandelde lichte nafteenhoudende; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen die wordt verkregen door behandeling van een aardoliefractie met een natuurlijke of gemodificeerde klei in een contact- of een filtratieproces waarbij sporen van polaire verbindingen en aanwezige onzuiverheden worden verwijderd. Bestaat uit koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit die kleiner is dan 19 10-6 m2.s-1 bij 40 °C. Bevat relatief weinig normale paraffinen.)
649-464-00-1
265-147-7
64742-45-6
L
Destillaten (aardolie), met waterstof behandelde zware nafteenhoudende; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen die wordt verkregen door de behandeling van een aardoliefractie met waterstof in de aanwezigheid van een katalysator. Bestaat uit koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit die minstens 19 10-6 m2.s-1 is bij 40 °C. Bevat relatief weinig normale paraffinen.)
649-465-00-7
265-155-0
64742-52-5
```

### eu-reach-regulation-1907-2006 p-35db514da60a7c337a0d6b1e (cited by lk-bc51185e-f36e-4e79-845f-7704a932bf02, lk-bc51185e-f36e-4e79-845f-7704a932bf03)

```text
L
Destillaten (aardolie), met waterstof behandelde lichte nafteenhoudende; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen die wordt verkregen door de behandeling van een aardoliefractie met waterstof in de aanwezigheid van een katalysator. Bestaat uit koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit die kleiner is dan 19 10-6 m2.s-1 bij 40 °C. Bevat relatief weinig normale paraffinen.)
649-466-00-2
265-156-6
64742-53-6
L
Destillaten (aardolie), met waterstof behandelde zware paraffinehoudende; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen die wordt verkregen door de behandeling van een aardoliefractie met waterstof in de aanwezigheid van een katalysator. Bestaat uit koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit die minstens 19 10-6 m2.s-1 is bij 40 °C. Bevat een relatief grote hoeveelheid verzadigde koolwaterstoffen.)
649-467-00-8
265-157-1
64742-54-7
L
Destillaten (aardolie), met waterstof behandelde lichte paraffinehoudende; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen die wordt verkregen door de behandeling van een aardoliefractie met waterstof in de aanwezigheid van een katalysator. Bestaat uit koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit die kleiner is dan 19 10-6 m2.s-1 bij 40 °C. Bevat een relatief grote hoeveelheid verzadigde koolwaterstoffen.)
649-468-00-3
265-158-7
64742-55-8
L
Destillaten (aardolie), met solvent van was ontdane lichte paraffinehoudende; basisolie — niet gespecificeerd
```

### eu-reach-regulation-1907-2006 p-d097b9efb435ac669d157855 (context by lk-bc51185e-f36e-4e79-845f-7704a932bf03, lk-bc51185e-f36e-4e79-845f-7704a932bf04)

```text
(Een complexe verzameling koolwaterstoffen die wordt verkregen door de verwijdering van normale paraffinen uit een aardoliefractie door solventkristallisatie. Bestaat uit koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit die kleiner is dan 19 10-6 m2.s-1 bij 40 °C.)
649-469-00-9
265-159-2
64742-56-9
L
Residuoliën (aardolie), met waterstof behandeld; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen, verkregen door behandeling van een aardoliefractie met waterstof in de aanwezigheid van een katalysator. Bestaat uit koolwaterstoffen, overwegend groter dan C25, en kookt boven ongeveer 400 °C.)
649-470-00-4
265-160-8
64742-57-0
L
Residuoliën (aardolie), met solvent van was ontdaan; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen, verkregen door de verwijdering van lange koolwaterstoffen met vertakte ketens uit een residuolie door middel van solventkristallisatie. Bestaat uit koolwaterstoffen, overwegend groter dan C25, en kookt boven ongeveer 400 °C.)
649-471-00-X
265-166-0
64742-62-7
L
Destillaten (aardolie), met solvent van was ontdane zware nafteenhoudende; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen die wordt verkregen door verwijdering van normale paraffinen uit een aardoliefractie door solventkristallisatie. Bestaat uit koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit die niet minder is dan 19 10-6 m2.s-1 bij 40 °C. Bevat relatief weinig normale paraffinen.)
649-472-00-5
```

### eu-reach-regulation-1907-2006 p-4c87669bdd7732c307cb0b7e (cited by lk-bc51185e-f36e-4e79-845f-7704a932bf04)

```text
265-167-6
64742-63-8
L
Destillaten (aardolie), met solvent van was ontdane lichte nafteenhoudende; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen die wordt verkregen door verwijdering van normale paraffinen uit een aardoliefractie door solventkristallisatie. Bestaat uit koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit die kleiner is dan 19 10-6 m2.s-1 bij 40 °C. Bevat relatief weinig normale paraffinen.)
649-473-00-0
265-168-1
64742-64-9
L
Destillaten (aardolie), met solvent van was ontdane paraffinehoudende; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen die wordt verkregen door verwijdering van normale paraffinen uit een aardoliefractie door solventkristallisatie. Bestaat voornamelijk uit koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit die niet minder is dan 19 10-6 m2.s-1 bij 40 °C.)
649-474-00-6
265-169-7
64742-65-0
L
Nafteenhoudende oliën (aardolie), katalytisch van was ontdane zware; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen die wordt verkregen uit een katalytisch wasverwijderend proces. Bestaat voornamelijk uit koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit die minstens 19 10-6 m2.s-1 is bij 40 °C. Bevat relatief weinig normale paraffinen.)
649-475-00-1
265-172-3
64742-68-3
```

### eu-reach-regulation-1907-2006 p-895660e7a42e4a259637913f (context by lk-bc51185e-f36e-4e79-845f-7704a932bf04)

```text
L
Nafteenhoudende oliën (aardolie), katalytisch van was ontdane lichte; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen die wordt verkregen uit een katalytisch wasverwijderend proces. Bestaat uit koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit die kleiner is dan 19 10-6 m2.s-1 bij 40 °C. Bevat relatief weinig normale paraffinen.)
649-476-00-7
265-173-9
64742-69-4
L
Paraffinehoudende oliën (aardolie), katalytisch van was ontdane zware; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen die wordt verkregen uit een katalytisch wasverwijderend proces. Bestaat uit koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit die minstens 19 10-6 m2.s-1 is bij 40 °C.)
649-477-00-2
265-174-4
64742-70-7
L
Paraffineoliën (aardolie), katalytisch van was ontdane lichte; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen die wordt verkregen uit een katalytisch wasverwijderend proces. Bestaat voornamelijk uit koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit die kleiner is dan 19 10-6 m2.s-1 bij 40 °C.)
649-478-00-8
265-176-5
64742-71-8
L
Nafteenhoudende oliën (aardolie), complexe van was ontdane zware; basisolie — niet gespecificeerd
```

### eu-reach-regulation-1907-2006 p-3d5301e32a764a5d3e94ead3 (context by lk-f52c9128-6e8d-4c45-8847-1da915c0bb05)

```text
Bifenyl-4-ylamine; xenylamine; 4-aminobifenyl
612-072-00-6
202-177-1
92-67-1
Zouten van bifenyl-4-ylamine; zouten van xenylamine; zouten van 4-aminobifenyl
612-073-00-1
▼M26
Pek, koolteer, hoge temperatuur;
(Het residu dat wordt verkregen bij de destillatie van bij hoge temperatuur verkregen koolteer. Een zwarte vaste stof met een verwekingstraject van bij benadering 30 °C tot 180 °C. Bestaat voornamelijk uit een complex mengsel van aromatische koolwaterstoffen met drie of meer gecondenseerde ringen.)
648-055-00-5
266-028-2
65996-93-2
▼C1
Teer, steenkool; koolteer
(Het bijproduct van de destructieve destillatie van steenkool. Nagenoeg zwarte halfvaste stof. Een complexe verzameling van aromatische koolwaterstoffen, fenolische verbindingen, stikstofbasen en thiofeen.)
648-081-00-7
232-361-7
8007-45-2
Teer, kool, hoge temperatuur; koolteer
(Het condensatieproduct dat wordt verkregen door afkoeling tot ongeveer de omgevingstemperatuur van het gas dat vrijkomt bij de destructieve destillatie van kool bij hoge temperatuur (hoger dan 700 °C). Een zwarte viskeuze vloeistof met een dichtheid groter dan water. Voornamelijk samengesteld uit een complex mengsel van aromatische koolwaterstoffen met gecondenseerde ringen. Kan ondergeschikte hoeveelheden fenolhoudende verbindingen en aromatische stikstofbasen bevatten.)
```

### eu-reach-regulation-1907-2006 p-a78d7d52d8f27c3080a090d7 (cited by lk-f52c9128-6e8d-4c45-8847-1da915c0bb05, lk-f52c9128-6e8d-4c45-8847-1da915c0bb06)

```text
648-082-00-2
266-024-0
65996-89-6
Teer, kool, lage temperatuur; petroleum
(Het condensatieproduct dat wordt verkregen door afkoeling tot ongeveer de omgevingstemperatuur van het gas dat vrijkomt bij de destructieve destillatie van kool bij lage temperatuur (lager dan 700 °C). Een zwarte viskeuze vloeistof met een grotere dichtheid dan water. Voornamelijk samengesteld uit aromatische koolwaterstoffen met gecondenseerde ringen, fenolhoudende verbindingen en aromatische stikstofbasen en hun alkylderivaten.)
648-083-00-8
266-025-6
65996-90-9
Teer, bruinkool
(Een olie die is gedestilleerd uit bruinkoolteer. Voornamelijk samengesteld uit alifatische, naftenische en één- tot drierings aromatische koolwaterstoffen, de alkylderivaten daarvan, heteroaromaten en één- en tweeringsfenolen, met een kooktraject van ongeveer 150 °C tot 360 °C.)
648-145-00-4
309-885-0
101316-83-0
Teer, bruinkool, lage temperatuur
(Een teer die wordt verkregen uit de carbonisatie bij lage temperatuur en vergassing bij lage temperatuur van bruinkool. Voornamelijk samengesteld uit alifatische, naftenische en cyclische aromatische koolwaterstoffen, heteroaromatische koolwaterstoffen en cyclische fenolen.)
648-146-00-X
309-886-6
101316-84-1
Destillaten (aardolie), lichte paraffinehoudende; niet of licht geraffineerde basisolie
(Een complexe verzameling koolwaterstoffen verkregen door vacuümdestillatie van het residu van de atmosferische destillatie van ruwe olie. Bestaat uit koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit van minder dan 19 10-6 m2.s-1 bij 40 °C. Bevat een relatief grote hoeveelheid alifatische koolwaterstoffen die normaal aanwezig zijn in dit destillatietraject van ruwe olie.)
```

### eu-reach-regulation-1907-2006 p-f1967d9ff5385049f5cbd53a (cited by lk-f52c9128-6e8d-4c45-8847-1da915c0bb05, lk-f52c9128-6e8d-4c45-8847-1da915c0bb06)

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

### eu-reach-regulation-1907-2006 p-32d749ff62005a73ad427020 (context by lk-f52c9128-6e8d-4c45-8847-1da915c0bb06)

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

