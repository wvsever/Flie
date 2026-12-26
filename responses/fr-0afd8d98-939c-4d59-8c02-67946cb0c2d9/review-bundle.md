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
  "detail": "run by the remote factory executor at bd9c6cbda859ee4ecb764148af068e4b39305cd0"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.6,
  "detail": "run by the remote factory executor at bd9c6cbda859ee4ecb764148af068e4b39305cd0"
 }
]
```

## lk-52d7f63b-13ac-49e2-b1e4-8cf053a90003

- inputSha256: `53bd18cc379edad979bc1a81378f4366ec1892b1c0848626437b37ebb022176c`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-da71c7dfde916c5deccfc776 (context), eu-tachograph-regulation-165-2014/p-405db8705bb88fbe72bb0fce (cited), eu-tachograph-regulation-165-2014/p-46e1c27b037befa23a7c573e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-52d7f63b-13ac-49e2-b1e4-8cf053a90003","kind":"amendment","title":"Historical extension of distances in Article 13 of Regulation 561/2006","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-405db8705bb88fbe72bb0fce","quote":"in de punten d), f) en p) worden de woorden „50 km” of „50 km” vervangen door de woorden „100 km”;"}],"actor":{"text":"EU legislature","evidenceIds":["e1"]},"action":{"text":"Article 45 historically replaced the 50 km references in Article 13(1)(d), (f) and (p) with 100 km references.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify authentic current law, applicable equipment, vehicle scope, transitional provisions, national procedures and referenced sections. Technical equipment and authority duties are not automatically fleet-operator obligations.","Historical amendment only; verify current consolidated Article 13 and Belgian implementation before applying derogations.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-52d7f63b-13ac-49e2-b1e4-8cf053a90004

- inputSha256: `2cc98e461847bf8ebb134df97f5b09b0fdfedef9ae103004da0f98bdf1984665`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-ead12ac5d76b15863689d31b (context), eu-tachograph-regulation-165-2014/p-667c3011a2b3a46e4605904e (cited), eu-tachograph-regulation-165-2014/p-6aabadef603f58ecdcb8b14c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-52d7f63b-13ac-49e2-b1e4-8cf053a90004","kind":"deadline","title":"Original application dates of Regulation 165/2014","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-667c3011a2b3a46e4605904e","quote":"Zij is, onder voorbehoud van de in artikel 46 bedoelde overgangsmaatregelen, van toepassing met ingang van 2 maart 2016. De artikelen 24, 34 en 45 zijn van toepassing met ingang van 2 maart 2015."}],"actor":{"text":"Regulation 165/2014","evidenceIds":["e1"]},"action":{"text":"Original application date was 2 March 2016, subject to Article 46 transitional measures; Articles 24, 34 and 45 applied from 2 March 2015.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify authentic current law, applicable equipment, vehicle scope, transitional provisions, national procedures and referenced sections. Technical equipment and authority duties are not automatically fleet-operator obligations.","Original application dates only; not a current compliance deadline.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000b

- inputSha256: `6c72229c7ddf04c31e79cb9e2161d76a4ecbd6cee5d1e9dcc85d0c8e8b1b98e7`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-566c3ddd1951db5170d8a415 (context), eu-tachograph-regulation-165-2014/p-3d8d67315d948140dcccb9e4 (cited), eu-tachograph-regulation-165-2014/p-5969262064311f44eb63fdb0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000b","kind":"obligation","title":"Written justification of analogue tachograph seal breakage","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-3d8d67315d948140dcccb9e4","quote":"Iedere verbreking van deze zegels moet schriftelijk worden gemotiveerd; deze motivering dient ter beschikking van het bevoegde gezag te worden gehouden."}],"actor":{"text":"Person removing seals specified in Annex I V(4)(b),(c),(e)","evidenceIds":["e1"]},"action":{"text":"Document every breakage of the specified seals in writing and keep the justification available to the competent authority.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify authentic current law, applicable equipment, vehicle scope, transitional provisions, national procedures and referenced sections. Technical equipment and authority duties are not automatically fleet-operator obligations.","Removal is restricted to the specified emergency or road-safety work circumstances. Verify Article 22 and applicable seal procedures before use.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000d

- inputSha256: `7e71bfe9b2735ac2ebd3087b8d67a598306ca7aecfbbb683441e8c98341ec18a`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-5969262064311f44eb63fdb0 (context), eu-tachograph-regulation-165-2014/p-3fea6d344a7b6b25847aa1f6 (cited), eu-tachograph-regulation-165-2014/p-eb6124a18e25189f0849321a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000d","kind":"deadline","title":"Analogue tachograph in-use accuracy inspection interval","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-3fea6d344a7b6b25847aa1f6","quote":"b) Een controle op de naleving van de voorschriften van deel III, onder f), punt 3, betreffende de maximaal toelaatbare fouten in gebruik moet ten minste eens in de zes jaar worden uitgevoerd; iedere lidstaat kan echter voor de op zijn grondgebied ingeschreven voertuigen een kortere controle termijn voorschrijven. Bij deze controle moet het installatieplaatje worden vervangen."}],"actor":{"text":"Analogue tachograph inspection operator","evidenceIds":["e1"]},"action":{"text":"Check conformity with in-use maximum permitted errors at least every six years; Member States may prescribe shorter intervals for vehicles registered on their territory; replace installation plate at this inspection.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify authentic current law, applicable equipment, vehicle scope, transitional provisions, national procedures and referenced sections. Technical equipment and authority duties are not automatically fleet-operator obligations.","Specific Annex I accuracy test, not a replacement for Article 23 or the separate two-year periodic inspection.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-71d05cb8-fba3-4e96-a614-935b2f7c8e01

- inputSha256: `1f79235a6164c817586e9f9a1542b432e9c17025351fa377e7876cad95a25f7a`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-ec7c391134630582e6f1f026 (context), eu-tachograph-regulation-165-2014/p-74dceaf0e2e68304a6702714 (cited), eu-tachograph-regulation-165-2014/p-b8f412735317ded89dea9fb2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-71d05cb8-fba3-4e96-a614-935b2f7c8e01","kind":"obligation","title":"Analogue tachograph roadside inspection evidence","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-74dceaf0e2e68304a6702714","quote":"Een bestuurder die rijdt met een voertuig dat is uitgerust met een analoge tachograaf, moet op verzoek van de voor controle bevoegde ambtenaar het volgende kunnen overleggen:"},{"id":"e2","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-74dceaf0e2e68304a6702714","quote":"de registratiebladen van de lopende dag en van de voorgaande 56 dagen;"},{"id":"e3","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-74dceaf0e2e68304a6702714","quote":"alle handmatig opgetekende gegevens en alle afdrukken van de lopende dag en van de voorgaande 56 dagen."},{"id":"e4","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-74dceaf0e2e68304a6702714","quote":"de bestuurderskaart, indien hij houder is van een dergelijke kaart, en"}],"actor":{"text":"Driver of a vehicle fitted with an analogue tachograph","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Produce, on request by an authorised officer, the record sheets of the current day and the preceding 56 days, the driver card if the driver holds one, and all manual records and printouts of the current day and the preceding 56 days.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"On request of the authorised inspection officer.","evidenceIds":["e1"]}],"timing":[{"text":"Current day plus preceding 56 days.","evidenceIds":["e2","e3"]}],"limitations":["Archived consolidation dated 31 December 2024. Verify current scope, Regulation 561/2006, Belgian derogations and amendments before applying to a particular vehicle or journey. Annex I equipment requirements are not driver duties.","Unreviewed research; no effective period or final applicability decision asserted."]}
```

## lk-9b1e6f4a-3c72-46d8-8ba5-01d2f7c39e64

- inputSha256: `fe02b81b46ceea2020f699ae13453edba253a44456434302d97d031e9eb35594`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-b2a2f8c2de38ff3dea5fe30b (context), eu-tachograph-regulation-165-2014/p-5dd9dcbd9d05f24e844b3013 (cited), eu-tachograph-regulation-165-2014/p-d381903e3d2e080597308407 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9b1e6f4a-3c72-46d8-8ba5-01d2f7c39e64","kind":"obligation","title":"Transport undertaking tachograph record retention","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-5dd9dcbd9d05f24e844b3013","quote":"De registratiebladen en in voorkomend geval de in artikel 35 bedoelde afdrukken worden door de vervoersondernemingen ten minste één jaar na het gebruik in chronologische volgorde en leesbare vorm bewaard; de onderneming verstrekt de betrokken bestuurder op diens verzoek een kopie."}],"actor":{"text":"Transport undertakings","evidenceIds":["e1"]},"action":{"text":"Keep record sheets and applicable Article 35 printouts in chronological order and legible form; provide the driver a copy on request.","evidenceIds":["e1"]},"timing":[{"text":"At least one year after use.","evidenceIds":["e1"]}],"limitations":["Archived consolidation dated 31 December 2024. Verify current scope, Regulation 561/2006, Belgian derogations and amendments before applying to a particular vehicle or journey. Annex I equipment requirements are not driver duties.","Unreviewed research; no effective period or final applicability decision asserted."]}
```

## lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0003

- inputSha256: `79394efa0a65bdb1ee72d5291ec2174e3817b8e4ea38bc3d392d7014647544fb`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-88d6af229c06efae5dd03e33 (context), eu-tachograph-regulation-165-2014/p-93c49f6942fd4bcef9ac5fa6 (cited), eu-tachograph-regulation-165-2014/p-37ce49504010cb6081c1cbc4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0003","kind":"threshold","title":"Driver card maximum validity","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-93c49f6942fd4bcef9ac5fa6","quote":"De bestuurderskaart is ten hoogste vijf jaar geldig."}],"actor":{"text":"Driver card","evidenceIds":["e1"]},"action":{"text":"Validity is no more than five years.","evidenceIds":["e1"]},"timing":[{"text":"Maximum five years.","evidenceIds":["e1"]}],"limitations":["Archived Dutch consolidation of 31 December 2024. Verify current law, Regulation 561/2006 scope, national procedures, derogations, amendments and cross-references; this proposition does not establish that a specific construction journey is in scope.","Research only; no effective period established. Empty claim arrays do not establish absence of conditions or exceptions."]}
```

## lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0004

- inputSha256: `7a3e47baff615e9f62b000d13984d2459b9c7408e91c241e643d120c05840e36`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-37ce49504010cb6081c1cbc4 (context), eu-tachograph-regulation-165-2014/p-9d59b55bd15f713238df5fbe (cited), eu-tachograph-regulation-165-2014/p-8d39a9e7e6dbd788df7ba00c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0004","kind":"prohibition","title":"Personal valid driver card only","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-9d59b55bd15f713238df5fbe","quote":"Een bestuurder mag niet meer dan één geldige bestuurderskaart bezitten en mag uitsluitend zijn eigen gepersonaliseerde bestuurderskaart gebruiken. Hij mag geen defecte of verlopen kaart gebruiken."}],"actor":{"text":"Driver","evidenceIds":["e1"]},"action":{"text":"Possess at most one valid driver card, use only own personalised card, and do not use a defective or expired card.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify current law, Regulation 561/2006 scope, national procedures, derogations, amendments and cross-references; this proposition does not establish that a specific construction journey is in scope.","Research only; no effective period established. Empty claim arrays do not establish absence of conditions or exceptions."]}
```

## lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0005

- inputSha256: `09c0c35d07b72ccd4a8af9880071eda68b102abe00050226cec61f9daf91d0df`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-9d59b55bd15f713238df5fbe (context), eu-tachograph-regulation-165-2014/p-8d39a9e7e6dbd788df7ba00c (cited), eu-tachograph-regulation-165-2014/p-0af81d151156b3b8cc50725d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0005","kind":"deadline","title":"Driver card renewal request","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-8d39a9e7e6dbd788df7ba00c","quote":"De bestuurder die zijn bestuurderskaart wenst te vernieuwen richt daartoe een verzoek aan de bevoegde autoriteiten van de lidstaat waar hij zijn gewone verblijfplaats heeft, uiterlijk 15 werkdagen vóór de datum waarop de kaart verstrijkt."}],"actor":{"text":"Driver seeking renewal","evidenceIds":["e1"]},"action":{"text":"Submit renewal to the competent authority of the Member State of ordinary residence at least 15 working days before expiry.","evidenceIds":["e1"]},"timing":[{"text":"No later than 15 working days before expiry.","evidenceIds":["e1"]}],"limitations":["Archived Dutch consolidation of 31 December 2024. Verify current law, Regulation 561/2006 scope, national procedures, derogations, amendments and cross-references; this proposition does not establish that a specific construction journey is in scope.","Research only; no effective period established. Empty claim arrays do not establish absence of conditions or exceptions."]}
```

## lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0006

- inputSha256: `ca88be01f8c96b42674c7452fc7a1b6e43411ce00077405f59d92c3553df86a2`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-8d39a9e7e6dbd788df7ba00c (context), eu-tachograph-regulation-165-2014/p-0af81d151156b3b8cc50725d (cited), eu-tachograph-regulation-165-2014/p-9f04403be525c3644a10137e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0006","kind":"obligation","title":"Reporting lost or stolen driver cards","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-0af81d151156b3b8cc50725d","quote":"Van diefstal van de kaart wordt aangifte gedaan bij de bevoegde autoriteiten van het land waar de diefstal heeft plaatsgevonden."},{"id":"e2","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-0af81d151156b3b8cc50725d","quote":"Van elk verlies van de bestuurderskaart wordt formeel aangifte gedaan bij de bevoegde autoriteiten van de lidstaat van afgifte, en bij die van de lidstaat waar de bestuurder zijn gewone verblijfplaats heeft, als het verschillende lidstaten betreft."}],"actor":{"text":"Driver whose card is lost or stolen","evidenceIds":["e1","e2"]},"action":{"text":"Report theft to authorities in the country of theft; formally report loss to issuing and ordinary-residence Member State authorities if different.","evidenceIds":["e1","e2"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify current law, Regulation 561/2006 scope, national procedures, derogations, amendments and cross-references; this proposition does not establish that a specific construction journey is in scope.","Research only; no effective period established. Empty claim arrays do not establish absence of conditions or exceptions."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-tachograph-regulation-165-2014 p-da71c7dfde916c5deccfc776 (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a90003)

```text
Artikel 45
Wijziging van Verordening (EG) nr. 561/2006
Verordening (EG) nr. 561/2006 wordt als volgt gewijzigd:
1)
In artikel 3 wordt het volgende punt ingevoegd na punt a):
„a bis)
voertuigen of combinaties van voertuigen met een toegestane maximummassa van niet meer dan 7,5 ton die gebruikt worden voor het vervoer van materiaal, uitrusting of machines die de bestuurder nodig heeft voor de uitoefening van zijn beroep en die enkel binnen een straal van 100 km rond de vestigingsplaats van de onderneming worden gebruikt en op voorwaarde dat het besturen van het voertuig niet de hoofdactiviteit van de bestuurder is.”.
2)
```

### eu-tachograph-regulation-165-2014 p-405db8705bb88fbe72bb0fce (cited by lk-52d7f63b-13ac-49e2-b1e4-8cf053a90003)

```text
Artikel 13, lid 1, wordt als volgt gewijzigd:
a)
in de punten d), f) en p) worden de woorden „50 km” of „50 km” vervangen door de woorden „100 km”;
b)
de eerste alinea van punt d) wordt vervangen door:
„d)
voertuigen of combinaties van voertuigen met een toegestane maximummasse van ten hoogste 7,5 ton, die worden gebruikt door leveranciers van de universele dienst als gedefinieed in artikel 2, lid 13, van Richtlijn 97/67/EG van het Europees Parlement en de Raad van 15 december 1997 betreffende gemeenschappelijke regels voor de ontwikkeling van de interne markt voor postdiensten in de Gemeenschap en de verbetering van de kwaliteit van de dienst ( *1 ) voor het bezorgen van goederen in het kader van de universele dienst.
```

### eu-tachograph-regulation-165-2014 p-46e1c27b037befa23a7c573e (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a90003)

```text
Artikel 46
Overgangsmaatregelen
Zolang de in deze verordening genoemde uitvoeringshandelingen niet zijn vastgesteld en zij niet voor de uitvoering van deze verordening kunnen worden toegepast, blijven de bepalingen van Verordening (EEG) nr. 3821/85 en in bijlage IB daarvan, als overgangsmaatregel van toepassing, tot de datum waarop de in deze verordening genoemde uitvoeringshandelingen van toepassing worden.
```

### eu-tachograph-regulation-165-2014 p-ead12ac5d76b15863689d31b (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a90004)

```text
Artikel 47
Intrekking
Verordening (EEG) nr. 3821/85 wordt ingetrokken. Verwijzingen naar de ingetrokken verordening gelden als verwijzingen naar de onderhavige verordening.
```

### eu-tachograph-regulation-165-2014 p-667c3011a2b3a46e4605904e (cited by lk-52d7f63b-13ac-49e2-b1e4-8cf053a90004)

```text
Artikel 48
Inwerkingtreding
Deze verordening treedt in werking op de dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
Zij is, onder voorbehoud van de in artikel 46 bedoelde overgangsmaatregelen, van toepassing met ingang van 2 maart 2016. De artikelen 24, 34 en 45 zijn van toepassing met ingang van 2 maart 2015.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
BIJLAGE I
CONSTRUCTIE-, BEPROEVINGS-, INSTALLATIE- EN CONTROLEVOORSCHRIFTEN VOOR ANALOGE TACHOGRAFEN
I. DEFINITIES
In deze bijlage wordt verstaan onder:
a)
„controleapparaat” of „analoge tachograaf” : in wegvoertuigen in te bouwen apparaat om gegevens betreffende het rijden van deze voertuigen en bepaalde werktijden van hun bestuurders te tonen en automatisch of semi-automatisch te registreren;
b)
„constante van het controleapparaat” : het getal dat de waarde aangeeft van het ingangssignaal dat nodig is ter aan wijzing en registratie van een afgelegde afstand van één kilometer; deze constante moet hetzij in omwentelingen per kilometer (k = … omw/km), hetzij in impulsen per kilometer (k = … imp/km) worden uitgedrukt;
c)
„kenmerkende coëfficiënten” : getal dat de waarde aangeeft van het uitgangssignaal van het op het voertuig aangebrachte onderdeel voor de aansluiting op het controleapparaat (uitgaande as van de versnellingsbak of wiel van het voertuig), wanneer het voertuig de afstand van één kilometer aflegt, gemeten onder normale beproevingsomstandigheden (zie deel VI, punt 4, van deze bijlage). De kenmerkende coëfficiënt wordt hetzij in omwentelingen per kilometer (w = … omw/km), hetzij in impulsen per kilometer (k = … imp/km) uitgedrukt;
d)
„effectieve omtrek der wielbanden” : gemiddelde der afstanden, afgelegd door elk der het voertuig aandrijvende wielen (aandrijfwielen) bij een volledige omwenteling. Het meten van deze afstanden moet plaats vinden onder normale beproevingsomstandigheden (zie deel VI, punt 4, van deze bijlage) en wordt als volgt uitgedrukt: 1 = … mm.
II. ALGEMENE KENMERKERN EN FUNCTIES VAN HET CONTROLEAPPARAAT
Het apparaat moet onderstaande gegevens registreren:
1.
```

### eu-tachograph-regulation-165-2014 p-6aabadef603f58ecdcb8b14c (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a90004)

```text
de afstand, afgelegd door het voertuig,
2.
de snelheid van het voertuig,
3.
de rijtijd,
4.
de overige werktijden en perioden van beschikbaarheid van de bestuurder(s),
5.
de arbeidsonderbrekingen en dagelijkse rusttijden,
6.
het openen van de kast die het registratieblad bevat,
7.
voor elektronische controleapparaten, zijnde apparaten die functioneren via signalen die vanaf de afstands- en snelheidsopnemer elektronisch worden overgebracht, elke onderbreking van meer dan 100 milliseconden in de stroomvoorziening van een controleapparaat (verlichting uitgezonderd) en in de stroomvoorziening van de afstands- en snelheidsopnemer, en elke onderbreking van de signaalverbinding naar de afstands- en snelheidsopnemer.
Bij voertuigen die worden gebruikt door twee bestuurders, moeten de onder 3, 4 en 5 van de eerste alinea genoemde gegevens voor twee bestuurders gelijktijdig en onderscheidbaar op twee aparte registratiebladen door het apparaat kunnen worden geregistreerd.
III. CONSTRUCTIE-EISEN VAN HET CONTROLEAPPARAAT
a) Algemeen
1. De volgende inrichtingen zijn voor het controleapparaat voorgeschreven:
1.1.
Afleesinstrumenten die het volgende aangeven:
—
```

### eu-tachograph-regulation-165-2014 p-566c3ddd1951db5170d8a415 (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000b)

```text
1.
De controleapparaten moeten zodanig in de voertuigen worden geïnstalleerd dat enerzijds de bestuurder gemakkelijk vanaf zijn zitplaats de aanwijsinrichting voor de snelheid, de totaalteller en het uurwerk kan controleren en anderzijds alle elementen ervan, met inbegrip van de overbrengingsorganen, zijn beschermd tegen toevallige beschadiging.
2.
De constante van het controleapparaat moet kunnen worden aangepast aan de kenmerkende coëfficiënt van het voertuig door middel van een daartoe geschikte inrichting, de adapter.
Voertuigen met verschillende brugoverbrenging moeten zijn voorzien van een schakelorgaan om deze verschillende overbrengingen automatisch terug te brengen tot de overbrenging waarop het toestel door de adapter op het voertuig is ingesteld.
3.
Na de eerste ijking moet op het voertuig, in de nabijheid van of op het apparaat, een goed zichtbaar installatieplaatje worden bevestigd. Na elke door een erkende installateur of erkende werkplaats verrichte werkzaamheid, waarbij de regeling van de installatie als zodanig moet worden gewijzigd, dient een nieuw installatieplaatje te worden aangebracht, dat het oude vervangt.
Op het installatieplaatje moeten ten minste de volgende gegevens zijn aangebracht:
—
naam, adres of handelsnaam van de erkende installateur, werkplaats of voertuigfabrikant,
—
kenmerkende coëfficiënt van het voertuig in de vorm „w = … omw/km” of „w = … imp/km”,
—
de effectieve omtrek der wielbanden, in de vorm „1 = … mm”,
—
datum waarop de kenmerkende coëfficiënt van het voertuig is vastgesteld en de effectieve cirkelomtrek van de wielbanden is gemeten.
4.
Verzegeling
De volgende onderdelen moeten worden verzegeld:
a)
```

### eu-tachograph-regulation-165-2014 p-3d8d67315d948140dcccb9e4 (cited by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000b)

```text
het installatieplaatje, tenzij het zodanig is aangebracht dat het niet kan worden verwijderd zonder de daarop aangebrachte aanduidingen te vernietigen;
b)
de uiteinden van de verbinding tussen het eigenlijke controleapparaat en het voertuig;
c)
de adapter zelf en de aansluiting ervan op het circuit;
d)
het schakelorgaan voor voertuigen met verschillende brugoverbrengingen;
e)
de verbindingen van de adapter en het schakelorgaan met de overige delen van de installatie;
f)
de in deel III, onder a), punt 7.2, genoemde omhulsels;
g)
ieder omhulsel dat toegang verschaft tot de middelen om de constante van het controleapparaat aan de kenmerkende coëfficiënt van het voertuig aan te passen.
In bijzondere gevallen kunnen andere verzegelingen worden geëist bij de goedkeuring van het model van het apparaat en de plaats van deze verzegelingen moet op het goedkeuringscertificaat worden vermeld.
De onder b), c) en e) van de eerste alinea genoemde verzegelingen mogen worden verwijderd:
—
in noodgevallen;
—
voor het plaatsen, afstellen of repareren van een snelheidsbegrenzer of om het even welke andere tot de verkeersveiligheid bijdragende inrichting;
op voorwaarde dat het controleapparaat op betrouwbare en juiste wijze blijft functioneren en door een erkende installateur of werkplaats onmiddellijk na het plaatsen van de snelheidsbegrenzer dan wel om het even welke andere tot de verkeersveiligheid bijdragende inrichting of in andere gevallen binnen zeven dagen opnieuw wordt verzegeld. Iedere verbreking van deze zegels moet schriftelijk worden gemotiveerd; deze motivering dient ter beschikking van het bevoegde gezag te worden gehouden.
```

### eu-tachograph-regulation-165-2014 p-5969262064311f44eb63fdb0 (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000b, lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000d)

```text
5.
De kabels waarmee de impulsoverbrenger op het controleapparaat wordt aangesloten, moeten worden beschermd met een naadloos met kunststof bekleed roestvrij stalen omhulsel met krimpverbindingen, tenzij een zelfde mate van bescherming tegen manipulatie wordt verkregen met een andere methode (zoals elektronische beveiliging van de kabels door bijvoorbeeld signaalencryptie), waarmee de aanwezigheid kan worden gedetecteerd van elke inrichting die niet noodzakelijk is voor de goede werking van het controleapparaat en die tot doel heeft de juiste werking van het controleapparaat te verhinderen door kortsluiting, onderbreking of wijziging van de elektronische signalen afkomstig van de snelheids- en afstandsopnemer. Een uit verzegelde verbindingen bestaande aansluiting wordt als naadloos in de zin van deze verordening beschouwd.
Bovengenoemde elektronische beveiliging mag worden vervangen door een elektronische voorziening die ervoor zorgt dat het controleapparaat alle bewegingen van het voertuig, onafhankelijk van het signaal van de snelheids- en afstandsopnemer kan vastleggen.
Voor de toepassing van dit punt zijn voertuigen van de categorieën M1- en N1-voertuigen in de zin van bijlage II, deel A, bij Richtlijn 2007/46/EG van het Europees Parlement en de Raad ( 12 ). Voor dergelijke voertuigen die overeenkomstig deze verordening zijn uitgerust met tachografen en niet zijn ontworpen op de installatie van een gepantserde kabel tussen de afstands- en snelheidssensoren en het controleapparaat, wordt een adapter zo dicht mogelijk bij de afstands- en snelheidssensoren gemonteerd.
De gepantserde kabel wordt gemonteerd tussen de adapter en het controleapparaat.
VI. IJKINGEN EN CONTROLES
De lidstaten wijzen de autoriteiten aan die de ijkingen en controles moeten verrichten.
1. Waarmerking van nieuwe of gerepareerde apparaten
De goede werking en de nauwkeurigheid van de aanwijzingen en registraties, binnen de in deel III, onder f), punt 1, vastgestelde toleranties, moeten voor elk nieuw of gerepareerd apparaat afzonderlijk worden gewaarmerkt met de in deel V, punt 4, eerste paragraaf, onder f), voorgeschreven verzegeling.
De lidstaten kunnen daartoe de eerste ijk invoeren, die de controle en de vaststelling van de overeenstemming van een nieuw of vernieuwd apparaat met het goedgekeurde model en/of met de eisen van deze verordening omvat, of het waarmerken delegeren aan de fabrikanten of hun gemachtigden.
2. Installatie
Bij de installatie in een voertuig moeten het apparaat en de installatie in haar geheel voldoen aan de voorschriften betreffende de maximaal toelaatbare fouten vastgesteld in deel III, onder f), punt 2.
De desbetreffende controleproeven worden door de erkende installateur of werkplaats op hun eigen verantwoordelijkheid uitgevoerd.
3. Periodieke controles
a) Periodieke controles van de in de voertuigen geïnstalleerde apparaten dienen minstens om de twee jaar te geschieden en kunnen onder andere worden uitgevoerd in het kader van de technische inspecties van auto’s.
Deze inspectie omvatten de volgende controles:
—
de goede werking van het apparaat,
—
de aanwezigheid van het goedkeuringsteken op het apparaat,
```

### eu-tachograph-regulation-165-2014 p-3fea6d344a7b6b25847aa1f6 (cited by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000d)

```text
—
de aanwezigheid van het installatieplaatje,
—
de ongeschonden staat van de zegels van het apparaat en van de andere installatieonderdelen,
—
de effectieve omtrek van de banden.
b) Een controle op de naleving van de voorschriften van deel III, onder f), punt 3, betreffende de maximaal toelaatbare fouten in gebruik moet ten minste eens in de zes jaar worden uitgevoerd; iedere lidstaat kan echter voor de op zijn grondgebied ingeschreven voertuigen een kortere controle termijn voorschrijven. Bij deze controle moet het installatieplaatje worden vervangen.
4. Vaststelling van afwijkingen
De vaststelling van de afwijkingen bij installatie en gebruik geschiedt onder de volgende omstandigheden, die beschouwd moeten worden als normale beproevingsvoorwaarden:
—
onbelast voertuig, in normale rij-omstandigheden,
—
bandenspanning overeenkomstig de door de fabrikant verstrekte gegevens,
—
slijtage van de banden binnen de door de geldende voorschriften toegestane grenzen,
—
voortbeweging van het voertuig: het voertuig moet zich, aangedreven door zijn eigen motor, in rechte lijn over een plat vlak bewegen met een snelheid van 50 ± 5 km/h; de controle kan ook plaatsvinden op een daartoe geschikte proefbank, op voorwaarde dat de uitslag ervan een vergelijkbare nauwkeurigheid bezit.
BIJLAGE II
GOEDKEURINGSMERK EN GOEDKEURINGSCERTIFICAAT
I. GOEDKEURINGSMERK
```

### eu-tachograph-regulation-165-2014 p-eb6124a18e25189f0849321a (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000d)

```text
1. Het goedkeuringsmerk bestaat uit:
a)
een rechthoek waarbinnen een kleine letter „e” is aangebracht, gevolgd door een onderscheidingsnummer of een onderscheidingsletter van het land waar de goedkeuring werd afgegeven:
België
6,
Bulgarije
34,
Tsjechië
8,
Denemarken
18,
Duitsland
1,
Estland
29,
Ierland
24,
Griekenland
23,
Spanje
```

### eu-tachograph-regulation-165-2014 p-ec7c391134630582e6f1f026 (context by lk-71d05cb8-fba3-4e96-a614-935b2f7c8e01)

```text
Artikel 35
Beschadigde bestuurderskaarten en registratiebladen
1.
In geval van beschadiging van een registratieblad waarop gegevens zijn geregistreerd of van een bestuurderskaart, wordt het registratieblad of de bestuurderskaart door de bestuurders bewaard, samen met elk reserveblad dat als vervanging wordt gebruikt.
2.
Indien de bestuurderskaart beschadigd, defect, verloren of gestolen is, maakt de bestuurder:
a)
aan het begin van de rit een afdruk van de gegevens van het door hem bestuurde voertuig, waarop hij melding maakt van:
i)
gegevens waarmee hij kan worden geïdentificeerd (naam, nummer van de bestuurderskaart of het rijbewijs), voorzien van zijn handtekening;
ii)
de in artikel 34, lid 5, onder b), punten ii), iii) en iv), bedoelde tijden;
b)
aan het eind van de rit een afdruk van de gegevens betreffende de tijden die door de tachograaf zijn geregistreerd, tekent hij alle tijden op die aan andere werkzaamheden, beschikbaarheid en rust zijn besteed na de aan het begin van de rit gemaakte afdruk, indien deze niet door de tachograaf zijn geregistreerd, en vermeldt hij in dat document gegevens die zijn identificatie mogelijk maken (naam, nummer van de bestuurderskaart of het rijbewijs), voorzien van zijn handtekening.
```

### eu-tachograph-regulation-165-2014 p-74dceaf0e2e68304a6702714 (cited by lk-71d05cb8-fba3-4e96-a614-935b2f7c8e01)

```text
Artikel 36
Documenten waarvan de bestuurder in het bezit moet zijn
1.
Een bestuurder die rijdt met een voertuig dat is uitgerust met een analoge tachograaf, moet op verzoek van de voor controle bevoegde ambtenaar het volgende kunnen overleggen:
▼M1
i)
de registratiebladen van de lopende dag en van de voorgaande 56 dagen;
▼B
ii)
de bestuurderskaart, indien hij houder is van een dergelijke kaart, en
▼M1
iii)
alle handmatig opgetekende gegevens en alle afdrukken van de lopende dag en van de voorgaande 56 dagen.
▼B
2.
De bestuurder die rijdt met een voertuig dat is uitgerust met een digitale tachograaf, legt op verzoek van de erkende controleambtenaar het volgende over:
i)
de bestuurderskaart;
▼M1
ii)
```

### eu-tachograph-regulation-165-2014 p-b8f412735317ded89dea9fb2 (context by lk-71d05cb8-fba3-4e96-a614-935b2f7c8e01)

```text
alle handmatig opgetekende gegevens en alle afdrukken van de lopende dag en van de voorgaande 56 dagen;
▼B
iii)
de registratiebladen voor de in punt ii) genoemde periode waarin hij heeft gereden met een voertuig dat is uitgerust met een analoge tachograaf.
3.
Een erkende controleambtenaar kan de naleving van Verordening (EG) nr. 561/2006 controleren door onderzoek van de registratiebladen, de getoonde, afgedrukte of gedownloade gegevens die door de tachograaf of de bestuurderskaart zijn geregistreerd of, bij gebreke daarvan, door onderzoek van elk ander document waarmee kan worden aangetoond dat bepalingen zoals artikel 29, lid 2, en artikel 37, lid 2, van die verordening niet in acht zijn genomen.
```

### eu-tachograph-regulation-165-2014 p-b2a2f8c2de38ff3dea5fe30b (context by lk-9b1e6f4a-3c72-46d8-8ba5-01d2f7c39e64)

```text
Artikel 32
Correct gebruik van de tachograaf
1.
Vervoersondernemingen en bestuurders zorgen ervoor dat digitale tachografen en bestuurderskaarten correct werken en correct worden gebruikt. Vervoersondernemingen en bestuurders die gebruikmaken van analoge tachografen, zorgen ervoor dat deze correct werken en dat de registratiebladen correct wordt gebruikt.
2.
Digitale tachografen mag niet zodanig ingesteld zijn dat zij automatisch overschakelen naar een specifieke activiteitencategorie wanneer de motor of de ontsteking wordt uitgeschakeld, tenzij de bestuurder in staat blijft manueel de juiste activiteitencategorie te kiezen.
3.
Het is verboden gegevens op het registratieblad, op de tachograaf of op de bestuurderskaart opgeslagen gegevens, of afdrukken van de tachograaf te vervalsen, te verbergen, uit te wissen of te vernietigen. Manipulatie van de tachograaf, het registratieblad of de bestuurderskaart die kan leiden tot het vervalsen, uitwissen of vernietigen van de gegevens en/of afgedrukte informatie is verboden. In het voertuig mag geen voorziening aanwezig zijn die met dit doel kan worden gebruikt.
4.
Behoudens voor de in artikel 21 bedoelde praktijktesten wordt een voertuig niet uitgerust met meer dan één tachograaf.
5.
De lidstaten verbieden de productie, de verdeling en de verkoop van, alsmede het maken van publiciteit voor apparaten die geconstrueerd en/of bestemd zijn voor het manipuleren van tachografen.
```

### eu-tachograph-regulation-165-2014 p-5dd9dcbd9d05f24e844b3013 (cited by lk-9b1e6f4a-3c72-46d8-8ba5-01d2f7c39e64)

```text
Artikel 33
Verantwoordelijkheden van vervoersondernemingen
1.
Vervoersondernemingen zijn verantwoordelijk voor het waarborgen dat hun bestuurders goed zijn opgeleid en geïnstrueerd met betrekking tot de correcte werking van digitale of analoge tachografen, voeren regelmatig controles uit om zich ervan te vergewissen dat hun bestuurders de tachograaf correct gebruiken, en mag haar bestuurders niet direct of indirect aanzetten tot misbruik van tachografen.
Vervoersondernemingen voorzien dat de bestuurder van een voertuig uitgerust met analoge tachografen met voldoende registratiebladen, rekening houdend met het persoonlijke karakter van deze bladen, de duur van de dienst en de mogelijkheid om eventueel beschadigde of door een bevoegde controleambtenaar in beslag genomen registratiebladen te vervangen. Vervoersondernemingen verstrekken de bestuurders slechts de registratiebladen van een goedgekeurd model, die geschikt zijn voor gebruik in het in het voertuig geïnstalleerde apparaat.
Indien een voertuig is uitgerust met een digitale tachograaf zien de vervoersonderneming en de bestuurder erop toe dat, rekening houdend met de duur van de dienst, de afdruk van gegevens van de tachograaf op verzoek van een controlerend ambtenaar in geval van controle correct kan worden gemaakt.
2.
De registratiebladen en in voorkomend geval de in artikel 35 bedoelde afdrukken worden door de vervoersondernemingen ten minste één jaar na het gebruik in chronologische volgorde en leesbare vorm bewaard; de onderneming verstrekt de betrokken bestuurder op diens verzoek een kopie. Vervoersondernemingen verstrekken de betrokken bestuurder op diens verzoek tevens een kopie van de gedownloade gegevens van de bestuurderskaart, samen met een papieren afdruk daarvan. De registratiebladen, afdrukken en overgebrachte gegevens moeten op verzoek van de met de controleambtenaren worden overgelegd of overhandigd.
3.
Vervoersondernemingen zijn aansprakelijk voor inbreuken op deze verordening die door bestuurders van het bedrijf of door ter beschikking gestelde bestuurders worden gepleegd. De lidstaten kunnen dergelijke aansprakelijkheid evenwel afhankelijk stellen van een inbreuk door de vervoersonderneming op lid 1 van dit artikel, eerste alinea, en op artikel 10, leden 1 en 2, van Verordening (EG) nr. 561/2006.
```

### eu-tachograph-regulation-165-2014 p-d381903e3d2e080597308407 (context by lk-9b1e6f4a-3c72-46d8-8ba5-01d2f7c39e64)

```text
Artikel 34
Gebruik van bestuurderskaarten en registratiebladen
▼M1
1.
Voor iedere dag dat hij rijdt, vanaf het tijdstip waarop hij het voertuig overneemt, gebruikt de bestuurder registratiebladen of bestuurderskaarten. Het registratieblad of de bestuurderskaart wordt niet vóór het einde van de dagelijkse werktijd uit het apparaat genomen, tenzij dit anderszins is toegestaan of noodzakelijk is om na een grensoverschrijding het landsymbool in te voeren. Het registratieblad of de bestuurderskaart mag niet worden gebruikt voor een langere periode dan die waarvoor het blad of de kaart bestemd is.
▼B
2.
De bestuurder zorgt voor een passende bescherming van de registratiebladen en gebruikt geen bevuilde of beschadigde registratiebladen of bestuurderskaarten.
3.
Ingeval de bestuurder zich niet bij het voertuig bevindt en daardoor de tachograaf waarmee het voertuig is uitgerust, niet kan bedienen, worden de in lid 5, onder b), punten ii), iii) en iv), bedoelde tijden:
a)
als het voertuig is uitgerust met een analoge tachograaf, met de hand, door automatische registratie of anderszins, leesbaar op het registratieblad opgetekend zonder dat dit wordt bevuild, of
b)
als het voertuig is uitgerust met een digitale tachograaf, op de bestuurderskaart geregistreerd met behulp van de voorziening voor handmatige invoer waarmee de tachograaf is uitgerust.
De lidstaten mogen de bestuurders niet verplichten tot het overleggen van documenten ter staving van hun bezigheden wanneer zij zich niet bij het voertuig bevinden.
4.
Indien het voertuig dat met een digitale tachograaf is uitgerust, door meer dan één bestuurder wordt bemand, zorgt elke bestuurder ervoor dat zijn bestuurderskaart in de juiste lezer in de tachograaf is ingebracht.
Indien het voertuig dat met een analoge tachograaf is uitgerust, door meer dan één bestuurder wordt bemand, brengen de bestuurders op de registratiebladen de nodige wijzigingen aan zodat de relevante gegevens worden geregistreerd op het blad van de bestuurder die daadwerkelijk het voertuig bestuurt.
5.
De bestuurders moeten:
```

### eu-tachograph-regulation-165-2014 p-88d6af229c06efae5dd03e33 (context by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0003)

```text
Artikel 25
Werkplaatskaarten
1.
De geldigheidsduur van de werkplaatskaart is ten hoogste één jaar. In geval van verlenging ziet de bevoegde autoriteit erop toe dat de installateur, werkplaats of voertuigfabrikant voldoet aan de in artikel 24, lid 2, bepaalde criteria.
2.
De bevoegde autoriteit vernieuwt de werkplaatskaart binnen 15 werkdagen na ontvangst van een geldig verzoek daartoe en van alle noodzakelijke documentatie. In geval van beschadiging, defect, verlies of diefstal van de werkplaatskaart wordt door de bevoegde autoriteit, binnen vijf werkdagen na ontvangst van een gemotiveerd verzoek, een nieuwe kaart verstrekt. De bevoegde autoriteiten die de kaart uitreiken, houden een register bij van de verloren, gestolen of defecte kaarten.
3.
Indien een lidstaat de in artikel 24 bedoelde erkenning van een installateur, werkplaats of voertuigfabrikant intrekt, trekt hij tevens de daarna uitgegeven werkplaatskaarten in.
4.
De lidstaten nemen alle noodzakelijke maatregelen om te voorkomen dat de aan de erkende installateur, werkplaats en voertuigfabrikanten verstrekte werkplaatskaarten worden vervalst.
HOOFDSTUK V
BESTUURDERSKAART
```

### eu-tachograph-regulation-165-2014 p-93c49f6942fd4bcef9ac5fa6 (cited by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0003)

```text
Artikel 26
Afgifte van de bestuurderskaart
1.
De bestuurderskaart wordt op verzoek van de bestuurder afgegeven door de bevoegde autoriteit van de lidstaat waar de bestuurder zijn gewone verblijfplaats heeft. Zij wordt binnen één maand na ontvangst van het verzoek en mits alle nodige documenten binnengekomen zijn, door de bevoegde autoriteit afgegeven.
2.
In dit artikel wordt onder „gewone verblijfplaats” verstaan, de plaats waar een natuurlijke persoon gewoonlijk, dat wil zeggen ten minste 185 dagen per kalenderjaar, verblijft omdat hij daar persoonlijk en beroepsmatig mee verbonden is, of omdat hij er niet beroepsmatig mee verbonden is, doch wel in persoonlijk opzicht kennelijk sterke banden mee heeft.
De gewone verblijfplaats van een natuurlijke persoon die beroepsmatig verbonden is met een andere plaats dan die waar hij in persoonlijk opzicht mee verbonden is en die dientengevolge afwisselend in twee of meer lidstaten verblijft, wordt geacht de plaats te zijn waarmee hij in persoonlijk opzicht verbonden is, op voorwaarde dat hij er regelmatig terugkeert. Deze laatste voorwaarde vervalt ingeval de betrokkene in een lidstaat verblijft om een opdracht van bepaalde duur te vervullen.
3.
De gewone verblijfplaats van de bestuurder wordt aangetoond met passende middelen, met name zijn identiteitskaart of een andere legitimatie. De bevoegde autoriteiten van de lidstaat waar de bestuurderskaart is afgegeven, kunnen, in geval van twijfel aangaande de juistheid van een verklaring inzake de gewone verblijfplaats, of met het oog op specifieke controles, om aanvullende inlichtingen of bewijsstukken verzoeken.
4.
De lidstaten kunnen op goede gronden en in uitzonderlijke gevallen een tijdelijke, niet-vernieuwbare bestuurderskaart afgeven voor een termijn van ten hoogste 185 dagen aan een bestuurder die niet zijn gewone verblijfplaats heeft in een lidstaat of een staat die partij is bij AETR-overeenkomst, op voorwaarde dat tussen de bestuurder en een in de lidstaat van afgifte gevestigde vervoersonderneming een arbeidsrechtelijke verhouding bestaat, en, voor zover Verordening (EG) nr. 1072/2009 van het Europees Parlement en de Raad ( 11 ) van toepassing is, over een bestuurdersattest in de zin van die verordening voorlegt.
Op basis van door de lidstaten verstrekte gegevens ziet de Commissie nauwlettend toe op de toepassing van dit lid. De Commissie doet iedere twee jaar verslag van haar bevindingen aan het Europees Parlement en de Raad en gaat met name na of de tijdelijke bestuurderskaarten negatieve effecten hebben op de arbeidsmarkt en of de tijdelijke kaarten gewoonlijk worden uitgegeven aan genoemde bestuurders bij meer dan één gelegenheid. De Commissie kan een passend wetgevingsvoorstel maken om dit lid te herzien.
5.
De bevoegde autoriteiten van de lidstaat van afgifte nemen passende maatregelen om zich ervan te vergewissen dat een aanvrager niet reeds houder is van een geldige bestuurderskaart en personaliseren de bestuurderskaart en zorgen ervoor dat de gegevens zichtbaar en nauwkeurig zijn.
6.
De bestuurderskaart is ten hoogste vijf jaar geldig.
7.
Een geldige bestuurderskaart wordt uitsluitend ingetrokken of geschorst als de bevoegde autoriteiten van een lidstaat vaststellen dat de kaart is vervalst of de bestuurder een kaart gebruikt waarvan hij niet de houder is, of dat de kaart is verkregen aan de hand van valse verklaringen en/of vervalste documenten. Indien de kaart door een andere lidstaat dan de lidstaat van afgifte wordt geschorst of ingetrokken, zendt de lidstaat die de kaart schorst of intrekt deze met opgave van redenen zo spoedig mogelijk terug naar de autoriteiten van de lidstaat van afgifte. Indien terugzending van de kaart vermoedelijk meer dan twee weken in beslag neemt, deelt de lidstaat die de kaart schorst of intrekt de lidstaat van afgifte binnen die termijn de redenen voor de schorsing of de intrekking mee.
▼M1
7 bis.
```

### eu-tachograph-regulation-165-2014 p-37ce49504010cb6081c1cbc4 (context by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0003, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0004)

```text
De bevoegde autoriteiten van de lidstaat van afgifte kunnen een bestuurder ertoe verplichten de bestuurderskaart door een nieuwe te vervangen indien dit noodzakelijk is om aan de toepasselijke technische specificaties te voldoen.
▼B
8.
De lidstaten nemen alle nodige maatregelen om te voorkomen dat bestuurderskaarten worden vervalst.
9.
Dit artikel staat er niet aan in de weg dat een lidstaat een bestuurderskaart afgeeft aan een bestuurder die zijn gewone verblijfplaats heeft in een deel van het grondgebied van die lidstaat waar het Verdrag betreffende de Europese Unie en het Verdrag betreffende de werking van de Europese Unie niet van toepassing zijn, op voorwaarde dat desbetreffende bepalingen van deze verordening in dergelijke gevallen worden toegepast.
```

### eu-tachograph-regulation-165-2014 p-9d59b55bd15f713238df5fbe (cited by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0004, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0005)

```text
Artikel 27
Gebruik van bestuurderskaarten
1.
De bestuurderskaart is persoonlijk.
2.
Een bestuurder mag niet meer dan één geldige bestuurderskaart bezitten en mag uitsluitend zijn eigen gepersonaliseerde bestuurderskaart gebruiken. Hij mag geen defecte of verlopen kaart gebruiken.
```

### eu-tachograph-regulation-165-2014 p-8d39a9e7e6dbd788df7ba00c (cited by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0004, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0005, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0006)

```text
Artikel 28
Vernieuwing van de bestuurderskaart
1.
De bestuurder die zijn bestuurderskaart wenst te vernieuwen richt daartoe een verzoek aan de bevoegde autoriteiten van de lidstaat waar hij zijn gewone verblijfplaats heeft, uiterlijk 15 werkdagen vóór de datum waarop de kaart verstrijkt.
2.
Ingeval van vernieuwingen, de autoriteiten van de lidstaat waar de bestuurder zijn gewone verblijfplaats heeft, verschillen van de autoriteiten die de bestaande kaart hebben afgegeven, en wanneer de autoriteiten van de lidstaat wordt verzocht een door andere autoriteiten afgegeven kaart te vernieuwen, brengen zij de autoriteiten die de bestaande kaart hebben afgegeven op de hoogte van de redenen voor vernieuwing.
3.
Bij verzoek om vernieuwing van een bijna verlopen kaart verstrekt de bevoegde autoriteit vóór de vervaldatum een nieuwe kaart, op voorwaarde dat het verzoek haar binnen de in lid 1 gestelde termijn is toegezonden.
```

### eu-tachograph-regulation-165-2014 p-0af81d151156b3b8cc50725d (cited by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0005, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0006)

```text
Artikel 29
Gestolen, verloren of defecte bestuurderskaart
1.
De autoriteit die de kaart afgeeft, houdt een register bij waarin afgegeven, gestolen, verloren en defecte kaarten worden opgetekend, gedurende ten minste de geldigheidstermijn van de kaarten.
2.
Beschadigde of defecte bestuurderskaarten worden door de bestuurder teruggezonden naar de bevoegde autoriteit van de lidstaat waar hij zijn gewone verblijfplaats heeft. Van diefstal van de kaart wordt aangifte gedaan bij de bevoegde autoriteiten van het land waar de diefstal heeft plaatsgevonden.
3.
Van elk verlies van de bestuurderskaart wordt formeel aangifte gedaan bij de bevoegde autoriteiten van de lidstaat van afgifte, en bij die van de lidstaat waar de bestuurder zijn gewone verblijfplaats heeft, als het verschillende lidstaten betreft.
4.
Bij beschadiging, defect, verlies of diefstal van de bestuurderskaart verzoekt de bestuurder de bevoegde autoriteiten van de lidstaat van zijn gewone verblijfplaats binnen zeven kalenderdagen om vervanging van de kaart. Door die autoriteiten wordt binnen acht werkdagen na ontvangst van het gemotiveerde verzoek een vervangende kaart verstrekt.
5.
Onder de in lid 4 genoemde omstandigheden kan de bestuurder gedurende ten hoogste 15 kalenderdagen, of gedurende een langere termijn als dit noodzakelijk is om het voertuig naar het bedrijf terug te rijden, zonder kaart blijven rijden, mits de bestuurder kan aantonen dat hij binnen die termijn de kaart niet kan overleggen of gebruiken.
```

### eu-tachograph-regulation-165-2014 p-9f04403be525c3644a10137e (context by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0006)

```text
Artikel 30
Wederzijdse erkenning en omwisseling van bestuurderskaarten
1.
De door de lidstaten afgegeven bestuurderskaarten worden onderling erkend.
2.
Ingeval de houder van een door een lidstaat afgegeven geldige bestuurderskaart zijn gewone verblijfplaats in een andere lidstaat vestigt, kan hij verzoeken zijn kaart om te wisselen tegen een gelijkwaardige bestuurderskaart. De lidstaat die de kaart omwisselt, heeft tot taak na te gaan of de ter omwisseling aangeboden kaart nog geldig is.
3.
De lidstaat die de kaart omwisselt, zendt de oude kaart met opgave van redenen terug aan de autoriteiten van de lidstaat die de kaart hebben afgegeven.
4.
Wanneer een lidstaat de bestuurderskaart vervangt of omwisselt, wordt die vervanging of omwisseling, en elke latere vervanging of omwisseling geregistreerd in die lidstaat waar de bestuurderskaart voor het eerst is vervangen of omgewisseld.
```

