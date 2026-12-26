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

## lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0007

- inputSha256: `08a91ab692bccfeb60814e88bb7e5f11fc20dd823cf761fe80cb614c7634530d`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-8d39a9e7e6dbd788df7ba00c (context), eu-tachograph-regulation-165-2014/p-0af81d151156b3b8cc50725d (cited), eu-tachograph-regulation-165-2014/p-9f04403be525c3644a10137e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0007","kind":"deadline","title":"Driver card replacement request","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-0af81d151156b3b8cc50725d","quote":"Bij beschadiging, defect, verlies of diefstal van de bestuurderskaart verzoekt de bestuurder de bevoegde autoriteiten van de lidstaat van zijn gewone verblijfplaats binnen zeven kalenderdagen om vervanging van de kaart."}],"actor":{"text":"Driver with damaged, defective, lost or stolen driver card","evidenceIds":["e1"]},"action":{"text":"Request replacement from authorities in ordinary-residence Member State within seven calendar days.","evidenceIds":["e1"]},"timing":[{"text":"Within seven calendar days.","evidenceIds":["e1"]}],"limitations":["Archived Dutch consolidation of 31 December 2024. Verify current law, Regulation 561/2006 scope, national procedures, derogations, amendments and cross-references; this proposition does not establish that a specific construction journey is in scope.","Research only; no effective period established. Empty claim arrays do not establish absence of conditions or exceptions."]}
```

## lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0009

- inputSha256: `84359322eee36fc827b406aff1eff45420ff74c2b647f7717ccfae299e6a14d8`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-8d39a9e7e6dbd788df7ba00c (context), eu-tachograph-regulation-165-2014/p-0af81d151156b3b8cc50725d (cited), eu-tachograph-regulation-165-2014/p-9f04403be525c3644a10137e (context), eu-tachograph-regulation-165-2014/p-df2db74d0b8b34e1e274e169 (context), eu-tachograph-regulation-165-2014/p-ec7c391134630582e6f1f026 (cited), eu-tachograph-regulation-165-2014/p-74dceaf0e2e68304a6702714 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0009","kind":"exception","title":"Limited driving without driver card","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-0af81d151156b3b8cc50725d","quote":"Onder de in lid 4 genoemde omstandigheden kan de bestuurder gedurende ten hoogste 15 kalenderdagen, of gedurende een langere termijn als dit noodzakelijk is om het voertuig naar het bedrijf terug te rijden, zonder kaart blijven rijden, mits de bestuurder kan aantonen dat hij binnen die termijn de kaart niet kan overleggen of gebruiken."},{"id":"e2","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-ec7c391134630582e6f1f026","quote":"Indien de bestuurderskaart beschadigd, defect, verloren of gestolen is, maakt de bestuurder:"},{"id":"e3","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-ec7c391134630582e6f1f026","quote":"aan het begin van de rit een afdruk van de gegevens van het door hem bestuurde voertuig"},{"id":"e4","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-ec7c391134630582e6f1f026","quote":"aan het eind van de rit een afdruk van de gegevens betreffende de tijden die door de tachograaf zijn geregistreerd"}],"actor":{"text":"Driver in Article 29(4) circumstances","evidenceIds":["e1"]},"action":{"text":"May continue without card for up to 15 calendar days, or longer where necessary to return vehicle to premises, provided inability to present or use the card can be demonstrated.","evidenceIds":["e1"]},"conditions":[{"text":"Article 29(4) circumstances and demonstrable inability to present or use card.","evidenceIds":["e1"]},{"text":"While driving without the card, the driver makes a printout of the vehicle data at the start of the journey and another at the end, with identification and signature (Article 35(2)).","evidenceIds":["e2","e3","e4"]}],"exceptions":[{"text":"Longer than 15 calendar days only when necessary to return the vehicle to the undertaking.","evidenceIds":["e1"]}],"limitations":["Archived Dutch consolidation of 31 December 2024. Verify current law, Regulation 561/2006 scope, national procedures, derogations, amendments and cross-references; this proposition does not establish that a specific construction journey is in scope.","Research only; no effective period established. Empty claim arrays do not establish absence of conditions or exceptions."]}
```

## lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0011

- inputSha256: `23445aba7f32510094414efeaea01844d257a5ecb8ac69f78a0f434c8e30a85f`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-88d6af229c06efae5dd03e33 (context), eu-tachograph-regulation-165-2014/p-93c49f6942fd4bcef9ac5fa6 (cited), eu-tachograph-regulation-165-2014/p-37ce49504010cb6081c1cbc4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0011","kind":"definition","title":"Ordinary residence for driver card","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-93c49f6942fd4bcef9ac5fa6","quote":"In dit artikel wordt onder „gewone verblijfplaats” verstaan, de plaats waar een natuurlijke persoon gewoonlijk, dat wil zeggen ten minste 185 dagen per kalenderjaar, verblijft omdat hij daar persoonlijk en beroepsmatig mee verbonden is, of omdat hij er niet beroepsmatig mee verbonden is, doch wel in persoonlijk opzicht kennelijk sterke banden mee heeft."}],"actor":{"text":"Natural person applying for a driver card","evidenceIds":["e1"]},"action":{"text":"Ordinary residence generally means the place where the person normally lives for at least 185 days per calendar year because of personal and occupational ties, or close personal ties where occupational ties are absent.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify current law, Regulation 561/2006 scope, national procedures, derogations and cross-references; does not establish a specific construction journey is in scope.","Article 26(2) also contains a special rule for people whose personal and professional ties are in different places; read the following paragraph.","Research only; no effective period established. Empty claim arrays do not establish absence of conditions or exceptions."]}
```

## lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0012

- inputSha256: `dee0adca0d3754db2aca2af51ff77784366433d7a8c19e4f3ce6b6d75db03c03`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-8d39a9e7e6dbd788df7ba00c (context), eu-tachograph-regulation-165-2014/p-0af81d151156b3b8cc50725d (cited), eu-tachograph-regulation-165-2014/p-9f04403be525c3644a10137e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0012","kind":"obligation","title":"Return damaged or defective driver card","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-0af81d151156b3b8cc50725d","quote":"Beschadigde of defecte bestuurderskaarten worden door de bestuurder teruggezonden naar de bevoegde autoriteit van de lidstaat waar hij zijn gewone verblijfplaats heeft."}],"actor":{"text":"Driver with damaged or defective driver card","evidenceIds":["e1"]},"action":{"text":"Return the card to the competent authority in the Member State of ordinary residence.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify current law, Regulation 561/2006 scope, national procedures, derogations and cross-references; does not establish a specific construction journey is in scope.","Research only; no effective period established. Empty claim arrays do not establish absence of conditions or exceptions."]}
```

## lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0014

- inputSha256: `97eb6b81bc75a776fb7be7ba0b80f5d9e4ae9542dabec847c57a7431d44a4450`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-37ce49504010cb6081c1cbc4 (context), eu-tachograph-regulation-165-2014/p-9d59b55bd15f713238df5fbe (cited), eu-tachograph-regulation-165-2014/p-8d39a9e7e6dbd788df7ba00c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0014","kind":"definition","title":"Personal driver card","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-9d59b55bd15f713238df5fbe","quote":"De bestuurderskaart is persoonlijk."}],"actor":{"text":"Driver card","evidenceIds":["e1"]},"action":{"text":"The driver card is personal.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify current law, Regulation 561/2006 scope, national procedures, derogations and cross-references; does not establish a specific construction journey is in scope.","Research only; no effective period established. Empty claim arrays do not establish absence of conditions or exceptions."]}
```

## lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0018

- inputSha256: `562c27fb4684b2f6351e3f0ffd3a3b97d5207981cb280462183132ba54950f6c`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-81ea1865bb480c5a06a73166 (context), eu-tachograph-regulation-165-2014/p-b2a2f8c2de38ff3dea5fe30b (cited), eu-tachograph-regulation-165-2014/p-5dd9dcbd9d05f24e844b3013 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0018","kind":"obligation","title":"Correct operation of tachographs","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-b2a2f8c2de38ff3dea5fe30b","quote":"Vervoersondernemingen en bestuurders zorgen ervoor dat digitale tachografen en bestuurderskaarten correct werken en correct worden gebruikt. Vervoersondernemingen en bestuurders die gebruikmaken van analoge tachografen, zorgen ervoor dat deze correct werken en dat de registratiebladen correct wordt gebruikt."}],"actor":{"text":"Transport undertakings and drivers","evidenceIds":["e1"]},"action":{"text":"Ensure digital tachographs and driver cards operate correctly and are used correctly; for analogue equipment ensure correct operation and use of record sheets.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify current law, Regulation 561/2006 scope, national procedures, derogations and cross-references; does not establish a specific construction journey is in scope.","Research only; no effective period established. Empty claim arrays do not establish absence of conditions or exceptions."]}
```

## lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0019

- inputSha256: `400dc97b92f6bba97de2ea2a56104a386c6038ec03514ae7c2aa8a26e1af6b81`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-b2a2f8c2de38ff3dea5fe30b (context), eu-tachograph-regulation-165-2014/p-5dd9dcbd9d05f24e844b3013 (cited), eu-tachograph-regulation-165-2014/p-d381903e3d2e080597308407 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0019","kind":"obligation","title":"Supply approved analogue record sheets","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-5dd9dcbd9d05f24e844b3013","quote":"Vervoersondernemingen voorzien dat de bestuurder van een voertuig uitgerust met analoge tachografen met voldoende registratiebladen, rekening houdend met het persoonlijke karakter van deze bladen, de duur van de dienst en de mogelijkheid om eventueel beschadigde of door een bevoegde controleambtenaar in beslag genomen registratiebladen te vervangen. Vervoersondernemingen verstrekken de bestuurders slechts de registratiebladen van een goedgekeurd model, die geschikt zijn voor gebruik in het in het voertuig geïnstalleerde apparaat."}],"actor":{"text":"Transport undertakings operating vehicles with analogue tachographs","evidenceIds":["e1"]},"action":{"text":"Supply sufficient sheets, accounting for personal character, service duration, damage and seizure; use only approved models compatible with the installed equipment.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify current law, Regulation 561/2006 scope, national procedures, derogations and cross-references; does not establish a specific construction journey is in scope.","Research only; no effective period established. Empty claim arrays do not establish absence of conditions or exceptions."]}
```

## lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001a

- inputSha256: `5499ef52340fe5643072fc3439357f6f65d6f901df558e92075e733835e00983`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-b2a2f8c2de38ff3dea5fe30b (context), eu-tachograph-regulation-165-2014/p-5dd9dcbd9d05f24e844b3013 (cited), eu-tachograph-regulation-165-2014/p-d381903e3d2e080597308407 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001a","kind":"obligation","title":"Digital tachograph printout readiness","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-5dd9dcbd9d05f24e844b3013","quote":"Indien een voertuig is uitgerust met een digitale tachograaf zien de vervoersonderneming en de bestuurder erop toe dat, rekening houdend met de duur van de dienst, de afdruk van gegevens van de tachograaf op verzoek van een controlerend ambtenaar in geval van controle correct kan worden gemaakt."}],"actor":{"text":"Transport undertaking and driver","evidenceIds":["e1"]},"action":{"text":"Ensure a digital tachograph printout can be correctly produced on a control officer's request, taking account of service duration.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify current law, Regulation 561/2006 scope, national procedures, derogations and cross-references; does not establish a specific construction journey is in scope.","Research only; no effective period established. Empty claim arrays do not establish absence of conditions or exceptions."]}
```

## lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001b

- inputSha256: `3d0f0d5d0712815e1c86c0b6c2421e57a7d9d9ded060655c436ce681fb17547b`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-5dd9dcbd9d05f24e844b3013 (context), eu-tachograph-regulation-165-2014/p-d381903e3d2e080597308407 (cited), eu-tachograph-regulation-165-2014/p-df90a8facb09d087c9dd5b32 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001b","kind":"obligation","title":"Protect tachograph record sheets","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-d381903e3d2e080597308407","quote":"De bestuurder zorgt voor een passende bescherming van de registratiebladen en gebruikt geen bevuilde of beschadigde registratiebladen of bestuurderskaarten."}],"actor":{"text":"Driver","evidenceIds":["e1"]},"action":{"text":"Protect record sheets and do not use dirty or damaged record sheets or driver cards.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify current law, Regulation 561/2006 scope, national procedures, derogations and cross-references; does not establish a specific construction journey is in scope.","Research only; no effective period established. Empty claim arrays do not establish absence of conditions or exceptions."]}
```

## lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001c

- inputSha256: `f49fc917fe0248cde118c95dc986fb8d0620b05012db0c13ce329f0b2f4accc0`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-5dd9dcbd9d05f24e844b3013 (context), eu-tachograph-regulation-165-2014/p-d381903e3d2e080597308407 (cited), eu-tachograph-regulation-165-2014/p-df90a8facb09d087c9dd5b32 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001c","kind":"obligation","title":"Multi-driver digital tachograph card placement","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-d381903e3d2e080597308407","quote":"Indien het voertuig dat met een digitale tachograaf is uitgerust, door meer dan één bestuurder wordt bemand, zorgt elke bestuurder ervoor dat zijn bestuurderskaart in de juiste lezer in de tachograaf is ingebracht."}],"actor":{"text":"Each driver in a multi-manned vehicle equipped with a digital tachograph","evidenceIds":["e1"]},"action":{"text":"Ensure their driver card is inserted into the correct tachograph reader.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify current law, Regulation 561/2006 scope, national procedures, derogations and cross-references; does not establish a specific construction journey is in scope.","Research only; no effective period established. Empty claim arrays do not establish absence of conditions or exceptions."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-tachograph-regulation-165-2014 p-8d39a9e7e6dbd788df7ba00c (context by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0007, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0009, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0012, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0014)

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

### eu-tachograph-regulation-165-2014 p-0af81d151156b3b8cc50725d (cited by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0007, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0009, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0012)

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

### eu-tachograph-regulation-165-2014 p-9f04403be525c3644a10137e (context by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0007, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0009, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0012)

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

### eu-tachograph-regulation-165-2014 p-df2db74d0b8b34e1e274e169 (context by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0009)

```text
De bestuurder vermeldt in de digitale tachograaf het symbool van het land waar de werkperiode van de dag respectievelijk is begonnen en geëindigd.
Met ingang van 2 februari 2022 vermeldt de bestuurder ook het symbool van het land dat hij binnenrijdt nadat hij een grens van een lidstaat heeft overschreden, bij het begin van zijn eerste stop in die lidstaat. Die eerste stop wordt gemaakt bij de dichtstbijzijnde stopplaats aan of voorbij de grens. Wanneer de overschrijding van de grens van een lidstaat plaatsvindt op een veerboot of een trein, vermeldt de bestuurder het landsymbool aan de haven of het station van aankomst.
Een lidstaat kan de bestuurder van voertuigen die op zijn grondgebied binnenlands vervoer verrichten echter verplichten bij het landsymbool nadere geografische gegevens te verstrekken, mits deze nadere geografische gegevens door de betrokken lidstaat vóór 1 april 1998 aan de Commissie zijn meegedeeld.
De bestuurder is niet verplicht de gegevens bedoeld in de eerste alinea in te voeren als de tachograaf overeenkomstig artikel 8 de locatiegegevens automatisch registreert.
▼B
```

### eu-tachograph-regulation-165-2014 p-ec7c391134630582e6f1f026 (cited by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0009)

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

### eu-tachograph-regulation-165-2014 p-74dceaf0e2e68304a6702714 (context by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0009)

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

### eu-tachograph-regulation-165-2014 p-88d6af229c06efae5dd03e33 (context by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0011)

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

### eu-tachograph-regulation-165-2014 p-93c49f6942fd4bcef9ac5fa6 (cited by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0011)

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

### eu-tachograph-regulation-165-2014 p-37ce49504010cb6081c1cbc4 (context by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0011, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0014)

```text
De bevoegde autoriteiten van de lidstaat van afgifte kunnen een bestuurder ertoe verplichten de bestuurderskaart door een nieuwe te vervangen indien dit noodzakelijk is om aan de toepasselijke technische specificaties te voldoen.
▼B
8.
De lidstaten nemen alle nodige maatregelen om te voorkomen dat bestuurderskaarten worden vervalst.
9.
Dit artikel staat er niet aan in de weg dat een lidstaat een bestuurderskaart afgeeft aan een bestuurder die zijn gewone verblijfplaats heeft in een deel van het grondgebied van die lidstaat waar het Verdrag betreffende de Europese Unie en het Verdrag betreffende de werking van de Europese Unie niet van toepassing zijn, op voorwaarde dat desbetreffende bepalingen van deze verordening in dergelijke gevallen worden toegepast.
```

### eu-tachograph-regulation-165-2014 p-9d59b55bd15f713238df5fbe (cited by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0014)

```text
Artikel 27
Gebruik van bestuurderskaarten
1.
De bestuurderskaart is persoonlijk.
2.
Een bestuurder mag niet meer dan één geldige bestuurderskaart bezitten en mag uitsluitend zijn eigen gepersonaliseerde bestuurderskaart gebruiken. Hij mag geen defecte of verlopen kaart gebruiken.
```

### eu-tachograph-regulation-165-2014 p-81ea1865bb480c5a06a73166 (context by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0018)

```text
5.
De Commissie stelt door middel van uitvoeringshandelingen de gemeenschappelijke procedures en specificaties voor de in lid 2 bedoelde verbinding vast, waaronder het formaat van de uitgewisselde gegevens, de technische procedures voor elektronische raadpleging van de nationale elektronische registers, de toegangsprocedures en de beveiligingsmechanismen. De uitvoeringshandelingen worden volgens de in artikel 42, lid 3, bedoelde onderzoeksprocedure vastgesteld.
HOOFDSTUK VI
GEBRUIK VAN APPARATUUR
```

### eu-tachograph-regulation-165-2014 p-b2a2f8c2de38ff3dea5fe30b (cited by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0018, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0019, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001a)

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

### eu-tachograph-regulation-165-2014 p-5dd9dcbd9d05f24e844b3013 (cited by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0018, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0019, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001a, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001b, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001c)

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

### eu-tachograph-regulation-165-2014 p-d381903e3d2e080597308407 (cited by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0019, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001a, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001b, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001c)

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

### eu-tachograph-regulation-165-2014 p-df90a8facb09d087c9dd5b32 (context by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001b, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001c)

```text
a)
erop toezien dat de tijdsaanduiding op het registratieblad overeenkomt met de wettelijke tijd in het land waar het voertuig is ingeschreven;
b)
de schakelorganen bedienen met behulp waarvan de volgende te registreren tijden kunnen worden onderscheiden:
i)
onder het teken: rijtijd,
ii)
onder het teken: „andere werkzaamheden”, waaronder wordt verstaan de tijd die wordt besteed aan alle andere bezigheden in de zin van artikel 3, punt a), van Richtlijn 2002/15/EG, behalve aan het rijden, alsmede aan alle werkzaamheden voor dezelfde of een andere werkgever in of buiten de vervoerssector,
iii)
onder het teken: „beschikbaarheidstijd” in de zin van artikel 3, punt b), van Richtlijn 2002/15/EG,
▼M1
iv)
onder het teken : onderbrekingen, rust, jaarlijks verlof of ziekteverlof,
▼M1
v)
onder het teken voor “veerboot/trein”: Naast het teken : de op een veerboot of trein doorgebrachte rusttijd als vereist in artikel 9 van Verordening (EG) nr. 561/2006.
▼B
6.
Elke bestuurder van een voertuig uitgerust met een analoge tachograaf, brengt op zijn registratieblad de volgende gegevens aan:
a)
```

