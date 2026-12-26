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

## lk-4e72a1b6-9c30-4d58-bf64-821e5ad907c3

- inputSha256: `78f80c92478e052a11e3ca7438ecbf6281883840788850fe09249664f568e0d7`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-b2a2f8c2de38ff3dea5fe30b (context), eu-tachograph-regulation-165-2014/p-5dd9dcbd9d05f24e844b3013 (cited), eu-tachograph-regulation-165-2014/p-d381903e3d2e080597308407 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4e72a1b6-9c30-4d58-bf64-821e5ad907c3","kind":"obligation","title":"Transport undertaking driver training and checks","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-5dd9dcbd9d05f24e844b3013","quote":"Vervoersondernemingen zijn verantwoordelijk voor het waarborgen dat hun bestuurders goed zijn opgeleid en geïnstrueerd met betrekking tot de correcte werking van digitale of analoge tachografen"},{"id":"e2","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-5dd9dcbd9d05f24e844b3013","quote":"voeren regelmatig controles uit om zich ervan te vergewissen dat hun bestuurders de tachograaf correct gebruiken"},{"id":"e3","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-5dd9dcbd9d05f24e844b3013","quote":"mag haar bestuurders niet direct of indirect aanzetten tot misbruik van tachografen."}],"actor":{"text":"Transport undertakings","evidenceIds":["e1","e2","e3"]},"action":{"text":"Ensure drivers are trained and instructed on correct tachograph operation; perform regular checks and do not encourage misuse.","evidenceIds":["e1","e2","e3"]},"limitations":["Archived consolidation dated 31 December 2024. Verify current scope, Regulation 561/2006, Belgian derogations and amendments before applying to a particular vehicle or journey. Annex I equipment requirements are not driver duties.","Unreviewed research; no effective period or final applicability decision asserted."]}
```

## lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380001

- inputSha256: `0bf4bb0d6b8311156b682ce9a4c5577872914028d5aa09d6c1cbdf4b8040bf5d`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-6eb37227a242840f9c76421a (context), eu-tachograph-regulation-165-2014/p-b8afba4faf79fe1b54df16ad (cited), eu-tachograph-regulation-165-2014/p-04bc9560e46f9ed37d21638d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380001","kind":"obligation","title":"Tachograph construction installation use and testing compliance","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-b8afba4faf79fe1b54df16ad","quote":"De constructie, de installatie, het gebruik en het testen van tachografen moeten aan de voorschriften van deze verordening voldoen."}],"actor":{"text":"Tachograph manufacturers, installers, users and testers","evidenceIds":["e1"]},"action":{"text":"Comply with Regulation 165/2014 when constructing, installing, using or testing tachographs.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify authentic current law, Regulation 561/2006 scope, national procedures, equipment generation, derogations and cross-references. Definitions and manufacturer/authority requirements are not automatically fleet-operator duties.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380002

- inputSha256: `191e230d1211ef916e6ddf6c17564b4c730bfc3ed02ada89241d5c3c165440bf`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-b8afba4faf79fe1b54df16ad (context), eu-tachograph-regulation-165-2014/p-04bc9560e46f9ed37d21638d (cited), eu-tachograph-regulation-165-2014/p-7d16188b0e9457b6de9675bb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380002","kind":"definition","title":"Tachograph driver card definition","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-04bc9560e46f9ed37d21638d","quote":"„bestuurderskaart” : een door de autoriteiten van een lidstaat aan elke bestuurder afzonderlijk afgegeven tachograafkaart die de bestuurder identificeert en de activiteiten van de bestuurder registreert;"}],"actor":{"text":"Driver card","evidenceIds":["e1"]},"action":{"text":"A tachograph card issued individually by Member State authorities, identifying the driver and recording driver activities.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify authentic current law, Regulation 561/2006 scope, national procedures, equipment generation, derogations and cross-references. Definitions and manufacturer/authority requirements are not automatically fleet-operator duties.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380003

- inputSha256: `a37edf8679bbb0c50202bb7b202045bbda5ef660c558306354d28b2604c8dfaf`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-04bc9560e46f9ed37d21638d (context), eu-tachograph-regulation-165-2014/p-7d16188b0e9457b6de9675bb (cited), eu-tachograph-regulation-165-2014/p-506532382832644847f0cab1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380003","kind":"definition","title":"Tachograph company card definition","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-7d16188b0e9457b6de9675bb","quote":"„bedrijfskaart” : een tachograafkaart die door de autoriteiten van een lidstaat is afgegeven aan een vervoersonderneming welke met de tachografen uitgeruste voertuigen moet gebruiken, die de vervoersonderneming identificeert en waarmee de in de tachografen opgeslagen gegevens, die door de vervoersonderneming zijn versleuteld, kunnen worden weergegeven, gedownload en afgedrukt;"}],"actor":{"text":"Company card","evidenceIds":["e1"]},"action":{"text":"A card issued to a transport undertaking using tachograph-equipped vehicles, identifying it and enabling display, download and printing of tachograph data locked by the undertaking.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify authentic current law, Regulation 561/2006 scope, national procedures, equipment generation, derogations and cross-references. Definitions and manufacturer/authority requirements are not automatically fleet-operator duties.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380004

- inputSha256: `ae4e1d16661a9c50968078be46eb8d57f57f19f5c3ceb87bdd7c33893c6779f5`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-04bc9560e46f9ed37d21638d (context), eu-tachograph-regulation-165-2014/p-7d16188b0e9457b6de9675bb (cited), eu-tachograph-regulation-165-2014/p-506532382832644847f0cab1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380004","kind":"definition","title":"Digital tachograph download preserves stored data","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-7d16188b0e9457b6de9675bb","quote":"„het downloaden” van een digitale tachograaf : het kopiëren, samen met een digitale handtekening, van (een gedeelte van) de gegevensbestanden die in het geheugen van de voertuigunit of in het geheugen van de tachograafkaart zijn geregistreerd, op voorwaarde dat dit proces geen opgeslagen gegevens wijzigt of vernietigt;"}],"actor":{"text":"Digital tachograph download procedure","evidenceIds":["e1"]},"action":{"text":"Downloading means copying some or all recorded data files from the vehicle unit or card with a digital signature, without altering or destroying stored data.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify authentic current law, Regulation 561/2006 scope, national procedures, equipment generation, derogations and cross-references. Definitions and manufacturer/authority requirements are not automatically fleet-operator duties.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380007

- inputSha256: `5b8a4355ee2d3b3bcd3628a21f62895b5977c9df4225c8b6283472f7c09536d5`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-49e61812548c0d5b686a8832 (context), eu-tachograph-regulation-165-2014/p-86c9fb5414a30ab39e7ff152 (cited), eu-tachograph-regulation-165-2014/p-385bcba031ccc40fa740f305 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380007","kind":"obligation","title":"Digital tachograph core monitoring functions","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-86c9fb5414a30ab39e7ff152","quote":"Digitale tachografen moeten onderstaande functies kunnen uitvoeren:"},{"id":"e2","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-86c9fb5414a30ab39e7ff152","quote":"opnemen van snelheid en afstand;"},{"id":"e3","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-86c9fb5414a30ab39e7ff152","quote":"bewaking van bestuurdersactiviteiten en -status;"},{"id":"e4","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-86c9fb5414a30ab39e7ff152","quote":"bewaking van het inbrengen en uitnemen van tachograafkaarten;"},{"id":"e5","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-86c9fb5414a30ab39e7ff152","quote":"registratie van handmatige invoer door de bestuurders;"}],"actor":{"text":"Digital tachograph equipment","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Support speed and distance recording, driver activity and status monitoring, insertion and removal monitoring of cards, and manual driver input recording; these are a subset of Article 5 functions.","evidenceIds":["e1","e2","e3","e4","e5"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify authentic current law, Regulation 561/2006 scope, national procedures, equipment generation, derogations and cross-references. Definitions and manufacturer/authority requirements are not automatically fleet-operator duties.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd38000a

- inputSha256: `e45ccc91072e4065a6536ccd88801a3d66c3e8bdd435825e43d1c331ffde069a`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-cd6fd9aa815113bafdbb4531 (context), eu-tachograph-regulation-165-2014/p-bc3c3ecdbbd73986fa61c972 (cited), eu-tachograph-regulation-165-2014/p-e96bd0cece09bd59ea0d9a0e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd38000a","kind":"obligation","title":"Tachograph field test driver obligations","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-bc3c3ecdbbd73986fa61c972","quote":"Bestuurders en vervoersondernemingen die aan een praktijktest deelnemen, moeten aan de eisen van Verordening (EG) nr. 561/2006 voldoen. Om aan te tonen dat zij aan deze eisen voldoen, volgen de bestuurders de in artikel 35, lid 2, van deze verordening bepaalde procedure."}],"actor":{"text":"Drivers and transport undertakings participating in field tests","evidenceIds":["e1"]},"action":{"text":"Comply with Regulation 561/2006; drivers must demonstrate compliance using the procedure under Article 35(2) of Regulation 165/2014.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify authentic current law, Regulation 561/2006 scope, national procedures, equipment generation, derogations and cross-references. Definitions and manufacturer/authority requirements are not automatically fleet-operator duties.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd38000b

- inputSha256: `4fcf758519142a347d3ec96172679dfc6f4862d9c1d236ff0ee31117d1913e03`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-93c49f6942fd4bcef9ac5fa6 (context), eu-tachograph-regulation-165-2014/p-37ce49504010cb6081c1cbc4 (cited), eu-tachograph-regulation-165-2014/p-9d59b55bd15f713238df5fbe (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd38000b","kind":"exception","title":"Technical driver card replacement requirement","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-37ce49504010cb6081c1cbc4","quote":"De bevoegde autoriteiten van de lidstaat van afgifte kunnen een bestuurder ertoe verplichten de bestuurderskaart door een nieuwe te vervangen indien dit noodzakelijk is om aan de toepasselijke technische specificaties te voldoen."}],"actor":{"text":"Issuing Member State competent authorities","evidenceIds":["e1"]},"action":{"text":"May require a driver to replace the driver card when necessary to comply with applicable technical specifications.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify authentic current law, Regulation 561/2006 scope, national procedures, equipment generation, derogations and cross-references. Definitions and manufacturer/authority requirements are not automatically fleet-operator duties.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd38000c

- inputSha256: `a18d96d11b0cf3ff01e4220cf8591c4ca220a73368b39999b72660ea734a1dd2`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-f4880697382ed902393e8f8f (context), eu-tachograph-regulation-165-2014/p-3625fde65ce0f62f3427e092 (cited), eu-tachograph-regulation-165-2014/p-480152fdff10a4d67adce12c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd38000c","kind":"reference","title":"Referral to approved workshop upon suspected tachograph fraud","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-3625fde65ce0f62f3427e092","quote":"Indien controleambtenaren na het uitvoeren van een controle voldoende bewijs hebben gevonden voor een gegrond vermoeden van fraude, zijn zij bevoegd om het voertuig door te verwijzen naar een erkende werkplaats om aanvullende tests te verrichten en met name om na te gaan dat de tachograaf:"},{"id":"e2","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-3625fde65ce0f62f3427e092","quote":"correct werkt;"},{"id":"e3","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-3625fde65ce0f62f3427e092","quote":"correct gegevens registreert en opslaat, en dat de ijkparameters correct zijn."}],"actor":{"text":"Tachograph control officers","evidenceIds":["e1","e2","e3"]},"action":{"text":"If sufficient evidence gives reasonable suspicion of fraud after an inspection, control officers may refer the vehicle to an approved workshop for additional tests to check proper functioning and accurate recording, storage and calibration.","evidenceIds":["e1","e2","e3"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify authentic current law, Regulation 561/2006 scope, national procedures, equipment generation, derogations and cross-references. Definitions and manufacturer/authority requirements are not automatically fleet-operator duties.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-52d7f63b-13ac-49e2-b1e4-8cf053a90002

- inputSha256: `32ebde1fea426887bfbecc6daa555573fb24fb5f2c3c2386d41c35ab49d40e85`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-a6c4230d14cc18760e6902c7 (context), eu-tachograph-regulation-165-2014/p-da71c7dfde916c5deccfc776 (cited), eu-tachograph-regulation-165-2014/p-405db8705bb88fbe72bb0fce (context)

```json
{"schemaVersion":"1.1.0","id":"lk-52d7f63b-13ac-49e2-b1e4-8cf053a90002","kind":"amendment","title":"Historical insertion of craft transport exemption in Regulation 561/2006","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-da71c7dfde916c5deccfc776","quote":"voertuigen of combinaties van voertuigen met een toegestane maximummassa van niet meer dan 7,5 ton die gebruikt worden voor het vervoer van materiaal, uitrusting of machines die de bestuurder nodig heeft voor de uitoefening van zijn beroep en die enkel binnen een straal van 100 km rond de vestigingsplaats van de onderneming worden gebruikt en op voorwaarde dat het besturen van het voertuig niet de hoofdactiviteit van de bestuurder is."}],"actor":{"text":"EU legislature","evidenceIds":["e1"]},"action":{"text":"Article 45 historically inserted Article 3(a bis) for vehicles or combinations up to 7.5 tonnes carrying material, equipment or machinery needed for the driver's profession within 100 km of the undertaking's establishment, provided driving is not the driver's main activity.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify authentic current law, applicable equipment, vehicle scope, transitional provisions, national procedures and referenced sections. Technical equipment and authority duties are not automatically fleet-operator obligations.","Historical amending text only. Verify current Article 3(a bis) of Regulation 561/2006 including subsequent amendments and additional conditions before relying on any exemption.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-tachograph-regulation-165-2014 p-b2a2f8c2de38ff3dea5fe30b (context by lk-4e72a1b6-9c30-4d58-bf64-821e5ad907c3)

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

### eu-tachograph-regulation-165-2014 p-5dd9dcbd9d05f24e844b3013 (cited by lk-4e72a1b6-9c30-4d58-bf64-821e5ad907c3)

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

### eu-tachograph-regulation-165-2014 p-d381903e3d2e080597308407 (context by lk-4e72a1b6-9c30-4d58-bf64-821e5ad907c3)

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

### eu-tachograph-regulation-165-2014 p-6eb37227a242840f9c76421a (context by lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380001)

```text
L 1230
1
29.4.2024
▼B
VERORDENING (EU) Nr. 165/2014 VAN HET EUROPEES PARLEMENT EN VAN DE RAAD
van 4 februari 2014
betreffende tachografen in het wegvervoer, tot intrekking van Verordening (EEG) nr. 3821/85 van de Raad betreffende het controleapparaat in het wegvervoer en tot wijziging van Verordening (EG) nr. 561/2006 van het Europees Parlement en de Raad tot harmonisatie van bepaalde voorschriften van sociale aard voor het wegvervoer
(Voor de EER relevante tekst)
HOOFDSTUK I
BEGINSELEN, TOEPASSINGSGEBIED EN VOORSCHRIFTEN
```

### eu-tachograph-regulation-165-2014 p-b8afba4faf79fe1b54df16ad (cited by lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380001, lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380002)

```text
Artikel 1
Onderwerp en beginselen
▼M1
1.
Deze verordening bepaalt de verplichtingen en voorschriften met betrekking tot de constructie, de installatie, het gebruik, het testen en de controle van tachografen die in het wegvervoer worden gebruikt om de naleving te verifiëren van Verordening (EG) nr. 561/2006, Verordeningen (EG) nr. 1071/2009 ( 1 ), (EG) nr. 1072/2009 ( 2 ), (EG) nr. 1073/2009 ( 3 ) van het Europees Parlement en de Raad, en Richtlijn 2002/15/EG van het Europees Parlement en de Raad ( 4 ), en Richtlijnen 92/6/EEG ( 5 ) en 92/106/EEG ( 6 ) van de Raad en, voor wat de detachering van werknemers in het wegvervoer betreft, Richtlijnen 96/71/EG ( 7 ), 2014/67/EU ( 8 ) en (EU) 2020/1057 ( 9 ) van het Europees Parlement en de Raad.
▼B
De constructie, de installatie, het gebruik en het testen van tachografen moeten aan de voorschriften van deze verordening voldoen.
2.
Deze verordening bepaalt de voorwaarden en voorschriften waaronder de door de tachograaf geregistreerde, verwerkte of opgeslagen informatie en gegevens, niet zijnde persoonsgegevens, gebruikt mogen worden voor andere doeleinden dan de verificatie van de naleving van de handelingen bedoeld in lid 1.
```

### eu-tachograph-regulation-165-2014 p-04bc9560e46f9ed37d21638d (cited by lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380001, lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380002, lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380003, lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380004)

```text
Artikel 2
Definities
1.
In deze verordening gelden de definities van artikel 4 van Verordening (EG) nr. 561/2006.
2.
Naast de in lid 1 bedoelde definities wordt, voor de toepassing van deze verordening verstaan onder:
a)
„tachograaf of controleapparaat” : het in wegvoertuigen in te bouwen apparaat om gegevens betreffende het rijden en de snelheid van deze voertuigen automatisch of semiautomatisch weer te geven, te registreren, af te drukken, op te slaan of door te geven overeenkomstig artikel 4, lid 3, evenals details over bepaalde werktijden van de bestuurder;
b)
„voertuigunit” : de tachograaf met uitzondering van de bewegingssensor en de kabels waarmee de bewegingssensor aangesloten is. De voertuigunit mag één enkele unit zijn, of bestaan uit verscheidene units verspreid over het voertuig, op voorwaarde dat de voertuigunit aan de beveiligingsvoorschriften van deze verordening voldoet; de voertuigunit bestaat uit onder meer een verwerkingseenheid, een geheugen, een tijdmetingsfunctie, twee smartcard-interfaces (bestuurder en bijrijder), een printer, een leesvenster, verbindingen en voorzieningen voor de invoer van de gebruikersgegevens;
c)
„bewegingssensor” : deel van de tachograaf dat een signaal geeft betreffende de snelheid van het voertuig en/of de afgelegde afstand;
d)
„tachograafkaart” : smartcard voor gebruik in de tachograaf waardoor de tachograaf de taak van de kaarthouder kan vaststellen en gegevens kan verzenden en opslaan;
e)
„registratieblad” : een blad dat ontworpen is om gegevens op te nemen en vast te leggen, dat dient te worden aangebracht in een analoge tachograaf en waarop de schrijfstiften van de analoge tachograaf continu de te registreren gegevens optekenen;
f)
„bestuurderskaart” : een door de autoriteiten van een lidstaat aan elke bestuurder afzonderlijk afgegeven tachograafkaart die de bestuurder identificeert en de activiteiten van de bestuurder registreert;
g)
„analoge tachograaf” : een tachograaf waarbij een registratieblad overeenkomstig deze verordening, wordt gebruikt;
```

### eu-tachograph-regulation-165-2014 p-7d16188b0e9457b6de9675bb (cited by lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380002, lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380003, lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380004)

```text
h)
„digitale tachograaf” : een tachograaf waarbij een tachograafkaart overeenkomstig deze verordening wordt gebruikt;
i)
„controlekaart” : een door de autoriteiten van een lidstaat aan een nationale bevoegde controleautoriteit afgegeven tachograafkaart die de controleautoriteiten en, eventueel, de controlerend ambtenaar identificeert; en die toegang verschaft tot de in het geheugen, op de bestuurderskaart en, eventueel, op de werkplaatskaart opgeslagen gegevens om deze te lezen, af te drukken en/of te downloaden;
j)
„bedrijfskaart” : een tachograafkaart die door de autoriteiten van een lidstaat is afgegeven aan een vervoersonderneming welke met de tachografen uitgeruste voertuigen moet gebruiken, die de vervoersonderneming identificeert en waarmee de in de tachografen opgeslagen gegevens, die door de vervoersonderneming zijn versleuteld, kunnen worden weergegeven, gedownload en afgedrukt;
k)
„werkplaatskaart” : een tachograafkaart, afgegeven door de autoriteiten van een lidstaat aan door die lidstaat erkende aangewezen personeelsleden van een fabrikant van tachografen, installateur, voertuigfabrikant of werkplaats, die de kaarthouder identificeert en waarmee tachografen kunnen worden getest, gekalibreerd en geactiveerd en/of waarmee gegevens kunnen worden gedownload;
l)
„activering” : de fase waarin de tachograaf volledig operationeel wordt en alle functies, inclusief de veiligheidsfuncties, uitvoert, met gebruikmaking van een werkplaatskaart;
m)
„kalibratie” van de digitale tachograaf : het bijwerken of bevestigen van voertuigparameters, met inbegrip van de identificatie van het voertuig en de voertuigkenmerken, die in het geheugen moeten worden opgeslagen met gebruikmaking van een werkplaatskaart;
n)
„het downloaden” van een digitale tachograaf : het kopiëren, samen met een digitale handtekening, van (een gedeelte van) de gegevensbestanden die in het geheugen van de voertuigunit of in het geheugen van de tachograafkaart zijn geregistreerd, op voorwaarde dat dit proces geen opgeslagen gegevens wijzigt of vernietigt;
o)
„voorval” : een door de digitale tachograaf gedetecteerd abnormaal functioneren dat mogelijk het gevolg is van een fraudepoging;
p)
„fout” : een door de digitale tachograaf gedetecteerd abnormaal functioneren dat mogelijk het gevolg is van een slechte werking van of storing in het apparaat;
q)
„installatie” : het plaatsen van de tachograaf in een voertuig;
```

### eu-tachograph-regulation-165-2014 p-506532382832644847f0cab1 (context by lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380003, lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380004)

```text
r)
„ongeldige kaart” : een kaart die gebrekkig is gebleken of waarvan de eerste authenticatie is mislukt, of waarvan de geldigheidsduur nog niet begonnen of reeds verstreken is;
s)
„periodieke controle” : een reeks verrichtingen die worden uitgevoerd om te controleren of de tachograaf goed werkt en de instellingen overeenkomen met de voertuigparameters en of er geen manipulatieapparatuur aan de tachograaf is bevestigd;
t)
„reparatie” : reparatie van een bewegingssensor of van een voertuigunit waarvoor de loskoppeling van de stroomvoorziening of, zijn loskoppeling van andere componenten van de tachograaf, of het openen van de bewegingssensor of de voertuigunit, nodig is;
u)
„typegoedkeuring” : een proces ter certificering, door een lidstaat, overeenkomstig artikel 13, dat de tachograaf, de belangrijke componenten ervan of de op de markt in te voeren tachograafkaart voldoen aan de eisen van deze verordening;
v)
„interoperabiliteit” : het vermogen van systemen en van de daaraan ten grondslag liggende bedrijfsprocessen om onderling gegevens uit te wisselen en informatie te delen;
w)
„interface” : een installatie tussen systemen die de communicatiemiddelen verschaft waardoor deze systemen zich met elkaar in verbinding kunnen stellen en met elkaar in wisselwerking kunnen treden;
x)
„tijdmeting” : een permanente digitale vastlegging van de gecoördineerde universele datum en tijd (UTC);
y)
„tijdafstelling” : een automatische afstelling van de lopende tijd met geregelde tussenpozen en binnen een maximale tolerantie van één minuut of een afstelling tijdens een kalibrering;
z)
„open norm” : een norm vastgelegd in een normspecificatiedocument, vrij van of tegen geringe kosten verkrijgbaar en die gratis of voor een gering bedrag gekopieerd, verspreid en gebruikt mag worden.
```

### eu-tachograph-regulation-165-2014 p-49e61812548c0d5b686a8832 (context by lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380007)

```text
a)
de bevoegde controleautoriteiten;
b)
de betreffende vervoersonderneming zodat zij kan voldoen aan haar wettelijke verplichtingen, in het bijzonder als vastgesteld in de artikelen 32 en 33.
6.
Het downloaden van gegevens moet gebeuren met minimale vertraging voor vervoersondernemingen of bestuurders.
7.
Door de tachograaf vastgelegde gegevens die draadloos of elektronisch in of uit de tachograaf kunnen worden doorgegeven, hebben de vorm van openbaar beschikbare protocollen zoals omschreven in open normen.
8.
Om te waarborgen dat tachografen en tachograafkaarten voldoen aan de beginselen en vereisten van deze verordening, en in het bijzonder van dit artikel, stelt de Commissie, via uitvoeringshandelingen, gedetailleerde bepalingen vast die nodig zijn voor de eenvormige uitvoering van dit artikel, in het bijzonder bepalingen die de technische middelen bieden inzake hoe aan de vereisten moet worden voldaan. Die uitvoeringshandelingen worden volgens de in artikel 42, lid 3, bedoelde onderzoeksprocedure vastgesteld.
9.
Die gedetailleerde bepalingen bedoeld in lid 8 zijn, in voorkomend geval, gebaseerd op normen en waarborgen de interoperabiliteit en compatibiliteit tussen de verschillende generaties van voertuigunits en alle tachograafkaarten.
```

### eu-tachograph-regulation-165-2014 p-86c9fb5414a30ab39e7ff152 (cited by lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380007)

```text
Artikel 5
Functies van de digitale tachograaf
Digitale tachografen moeten onderstaande functies kunnen uitvoeren:
—
opnemen van snelheid en afstand;
—
bewaking van bestuurdersactiviteiten en -status;
—
bewaking van het inbrengen en uitnemen van tachograafkaarten;
—
registratie van handmatige invoer door de bestuurders;
—
kalibrering;
—
automatische vastlegging van positioneringspunten zoals bedoeld in artikel 8, lid 1;
—
bewaken van controleactiviteiten;
—
detecteren en vastleggen van voorvallen en fouten;
—
```

### eu-tachograph-regulation-165-2014 p-385bcba031ccc40fa740f305 (context by lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380007)

```text
lezen van geheugens en vastlegging en opslag in geheugens;
—
lezen van tachograafkaarten en vastlegging en opslag in tachograafkaarten;
—
gegevens tonen op een leesvenster, waarschuwen, gegevens printen en downloaden naar externe inrichtingen;
—
tijdsafstelling en -meting;
—
communicatie op afstand;
—
beheer van de bedrijfsvergrendelingen;
—
ingebouwde tests en zelftests.
```

### eu-tachograph-regulation-165-2014 p-cd6fd9aa815113bafdbb4531 (context by lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd38000a)

```text
Artikel 20
Veiligheid
1.
De fabrikant ontwerpt, test en controleert de geproduceerde voertuigunits, bewegingssensoren en tachograafkaarten dusdanig dat eventuele zwakke punten, in alle fasen van de levensduur van het product, worden opgespoord en mogelijk misbruik daarvan wordt voorkomen en bestreden. De frequentie van de testen, die ten minste eenmaal om de twee jaar worden uitgevoerd, wordt vastgesteld door de lidstaat die het goedkeuringscertificaat heeft verleend.
2.
Hiertoe dienen fabrikanten bij de in artikel 12, lid 3, bedoelde certificeringsautoriteit, de voor een kwetsbaarheidsanalyse benodigde documentatie in.
3.
Voor de toepassing van lid 1 voert de in artikel 12, lid 3, bedoelde certificeringsautoriteit testen uit op voertuigunits, bewegingssensoren en tachograafkaarten om te bevestigen dat bekende zwakke punten niet kunnen worden misbruikt door personen die over algemeen toegankelijke kennis beschikken.
4.
Indien bij de testen, bedoeld in lid 1, zwakke punten in systeemonderdelen (voertuigunits, bewegingssensoren en tachograafkaarten) aan het licht komen, worden die onderdelen niet in de handel gebracht. Indien er tijdens de in lid 3 bedoelde testen zwakke punten worden ontdekt bij reeds in de handel zijnde onderdelen, stellen de fabrikant of de certificeringsautoriteit de bevoegde autoriteiten van de lidstaat die de typegoedkeuring heeft afgegeven, op de hoogte. Die bevoegde autoriteiten nemen alle noodzakelijke maatregelen om ervoor te zorgen dat het probleem wordt aangepakt, met name door de fabrikant, en informeert de Commissie onverwijld over de opgespoorde zwakke punten en de beoogde of getroffen maatregelen, met inbegrip van, indien nodig, de intrekking van de typegoedkeuring overeenkomstig artikel 16, lid 2.
```

### eu-tachograph-regulation-165-2014 p-bc3c3ecdbbd73986fa61c972 (cited by lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd38000a)

```text
Artikel 21
Praktijktests
1.
De lidstaten kunnen praktijktesten toestaan met betrekking tot tachografen waarvoor nog geen typegoedkeuring is verleend. De lidstaten moeten de door hen toegestane praktijktesten wederzijds erkennen.
2.
Bestuurders en vervoersondernemingen die aan een praktijktest deelnemen, moeten aan de eisen van Verordening (EG) nr. 561/2006 voldoen. Om aan te tonen dat zij aan deze eisen voldoen, volgen de bestuurders de in artikel 35, lid 2, van deze verordening bepaalde procedure.
3.
De Commissie kan door middel van uitvoeringshandelingen bepalen welke procedures bij het uitvoeren van die praktijktesten moeten worden gevolgd en welke formulieren voor het toezicht op deze testen moeten worden gebruikt. De uitvoeringshandelingen worden volgens de in artikel 42, lid 3, bedoelde onderzoeksprocedure vastgesteld.
HOOFDSTUK IV
INSTALLATIE EN CONTROLE
```

### eu-tachograph-regulation-165-2014 p-e96bd0cece09bd59ea0d9a0e (context by lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd38000a)

```text
Artikel 22
Installatie en herstelling
1.
De tachograaf mag uitsluitend worden geïnstalleerd of hersteld door een installateur, werkplaats of voertuigfabrikant die overeenkomstig artikel 24 daartoe door de bevoegde autoriteiten van de lidstaten is erkend.
2.
Erkende installateurs, werkplaatsen of voertuigfabrikanten verzegelen de tachograaf in overeenstemming met de specificaties van het typegoedkeuringscertificaat, bedoeld in artikel 15, na te hebben gecontroleerd of deze correct werkt en, in het bijzonder, op een zodanige wijze dat de geregistreerde gegevens niet door manipulatie kunnen worden vervalst of gewijzigd.
3.
De erkende installateur, werkplaats of voertuigfabrikant brengt een speciaal merkteken aan op de verzegeling en voert, in het geval van digitale tachografen, de elektronische beveiligingsgegevens in waarmee echtheidscontrole kan worden verricht. De bevoegde autoriteiten van elke lidstaat zenden de Commissie een register van gebruikte merken en van elektronische veiligheidsgegevens alsmede de noodzakelijke elementen met betrekking tot de gebruikte elektronische veiligheidsgegevens. De Commissie geeft de lidstaten op verzoek toegang tot die informatie.
4.
Het bewijs dat de tachograaf in overeenstemming met de voorschriften van deze verordening is geïnstalleerd, wordt geleverd door een installatieplaatje op een zichtbare en gemakkelijk toegankelijke wijze aan te brengen.
5.
Tachograafonderdelen worden verzegeld zoals aangegeven in het typegoedkeuringscertificaat. Aansluitingen aan de tachograaf waarmee kan worden geknoeid, zoals de aansluiting van de bewegingssensor op de versnellingsbak en, waar van toepassing, het installatieplaatje, worden verzegeld.
Een verzegeling wordt alleen verwijderd of verbroken:
—
door installateurs of werkplaatsen die door de bevoegde instanties, overeenkomstig artikel 24, zijn erkend voor herstelling, onderhoud of ijking van de tachograaf of door controleambtenaren die goed zijn opgeleid en, indien nodig, gemachtigd voor controledoeleinden;
—
voor herstel of wijziging van het voertuig waardoor de verzegeling wordt aangetast. In dergelijke gevallen wordt in het voertuig een verklaring bewaard met vermelding van de datum en het tijdstip waarop de verzegeling is verbroken en van de redenen voor de verwijdering van de verzegeling. De Commissie ontwikkelt via uitvoeringshandelingen een standaardformulier voor een dergelijke verklaring.
▼M1
De verwijderde of verbroken verzegelingen worden door een erkende installateur of werkplaats zonder onnodige vertraging en binnen zeven dagen vanaf de verwijdering of verbreking ervan, vervangen. Wanneer de zegels voor controledoeleinden zijn verwijderd of verbroken, kunnen zij zonder onnodige vertraging worden vervangen door een controlerend ambtenaar die is uitgerust met verzegelingsapparatuur en een uniek speciaal merkteken.
Wanneer een controlerend ambtenaar een verzegeling verwijdert, wordt de controlekaart in de tachograaf ingebracht vanaf de verwijdering van de verzegeling tot de voltooiing van de inspectie, ook wanneer een nieuwe verzegeling wordt aangebracht. De controlerend ambtenaar verschaft een schriftelijke verklaring die minstens de volgende informatie bevat:
```

### eu-tachograph-regulation-165-2014 p-93c49f6942fd4bcef9ac5fa6 (context by lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd38000b)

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

### eu-tachograph-regulation-165-2014 p-37ce49504010cb6081c1cbc4 (cited by lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd38000b)

```text
De bevoegde autoriteiten van de lidstaat van afgifte kunnen een bestuurder ertoe verplichten de bestuurderskaart door een nieuwe te vervangen indien dit noodzakelijk is om aan de toepasselijke technische specificaties te voldoen.
▼B
8.
De lidstaten nemen alle nodige maatregelen om te voorkomen dat bestuurderskaarten worden vervalst.
9.
Dit artikel staat er niet aan in de weg dat een lidstaat een bestuurderskaart afgeeft aan een bestuurder die zijn gewone verblijfplaats heeft in een deel van het grondgebied van die lidstaat waar het Verdrag betreffende de Europese Unie en het Verdrag betreffende de werking van de Europese Unie niet van toepassing zijn, op voorwaarde dat desbetreffende bepalingen van deze verordening in dergelijke gevallen worden toegepast.
```

### eu-tachograph-regulation-165-2014 p-9d59b55bd15f713238df5fbe (context by lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd38000b)

```text
Artikel 27
Gebruik van bestuurderskaarten
1.
De bestuurderskaart is persoonlijk.
2.
Een bestuurder mag niet meer dan één geldige bestuurderskaart bezitten en mag uitsluitend zijn eigen gepersonaliseerde bestuurderskaart gebruiken. Hij mag geen defecte of verlopen kaart gebruiken.
```

### eu-tachograph-regulation-165-2014 p-f4880697382ed902393e8f8f (context by lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd38000c)

```text
Artikel 37
Procedures in het geval van defecte apparaten
1.
Ingeval een tachograaf niet of gebrekkig werkt, laat de vervoersonderneming het apparaat door een erkende installateur of werkplaats herstellen zodra de omstandigheden dit toelaten.
Indien het voertuig niet binnen een week nadat het defect is opgetreden naar de vervoersonderneming kan terugkeren, wordt de herstelling onderweg uitgevoerd.
De lidstaten zullen in overeenstemming met artikel 41 bepalen dat de bevoegde autoriteiten het gebruik van het voertuig mogen verbieden, indien de problemen met het defect aan het apparaat niet overeenkomstig de eerste en de tweede alinea van dit artikel zijn opgelost, voor zover dit strookt met de nationale wetgeving in de desbetreffende lidstaat.
2.
Zolang de tachograaf onbruikbaar of defect is, tekent de bestuurder de gegevens op, aan de hand waarvan hij kan worden geïdentificeerd (naam, nummer van de bestuurderskaart of het rijbewijs) — voorzien van zijn handtekening — alsmede gegevens voor de verschillende tijden die niet meer correct zijn geregistreerd of afgedrukt door de tachograaf:
a)
op het registratieblad of de registratiebladen, of
b)
op een tijdelijk blad dat aan het registratieblad wordt gehecht of dat samen met de bestuurderskaart wordt bewaard.
HOOFDSTUK VII
HANDHAVING EN SANCTIES
```

### eu-tachograph-regulation-165-2014 p-3625fde65ce0f62f3427e092 (cited by lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd38000c)

```text
Artikel 38
Controleambtenaren
1.
Om naleving van deze verordening doeltreffend te kunnen controleren, dienen alle erkende controleambtenaren over voldoende uitrusting en passende wettelijke bevoegdheden te beschikken om hun taken overeenkomstig deze verordening uit te kunnen voeren. Die uitrusting omvat met name:
a)
controlekaarten die toegang geven tot de op tachografen en tachograafkaarten, en desgewenst werkplaatskaarten, geregistreerde gegevens;
b)
de vereiste instrumenten om gegevensbestanden van de voertuigunit en tachograafkaarten te downloaden en om die gegevensbestanden en afdrukken van de digitale tachografen in combinatie met registratiebladen of kaarten van de analoge tachografen te analyseren.
2.
Indien controleambtenaren na het uitvoeren van een controle voldoende bewijs hebben gevonden voor een gegrond vermoeden van fraude, zijn zij bevoegd om het voertuig door te verwijzen naar een erkende werkplaats om aanvullende tests te verrichten en met name om na te gaan dat de tachograaf:
a)
correct werkt;
b)
correct gegevens registreert en opslaat, en dat de ijkparameters correct zijn.
3.
Controleambtenaren krijgen de bevoegdheid om erkende werkplaatsen te verzoeken de in lid 2 bedoelde testen en specifieke testen uit te voeren om na te gaan of er manipulatie-instrumenten aanwezig zijn. Indien manipulatie-instrumenten worden ontdekt, kunnen de apparatuur, inclusief het instrument zelf, de voertuigunit of de onderdelen daarvan en de bestuurderskaart, uit het voertuig worden verwijderd en als bewijsmateriaal worden gebruikt overeenkomstig de nationale regelgeving betreffende procedures voor het behandelen van dergelijk bewijsmateriaal.
4.
Bij een controle op het terrein van een onderneming maken controleambtenaren, waar toepasselijk, gebruik van de mogelijkheid tachografen en bestuurderskaarten die ter plaatse aanwezig zijn, te controleren.
```

### eu-tachograph-regulation-165-2014 p-480152fdff10a4d67adce12c (context by lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd38000c)

```text
Artikel 39
Scholing van de controleambtenaren
1.
Teneinde efficiënte en geharmoniseerde controle en handhaving te bewerkstelligen, zorgen de lidstaten ervoor dat de controleambtenaren terdege worden geschoold in het analyseren van de geregistreerde gegevens en in het controleren van tachografen.
2.
De lidstaten stellen de Commissie uiterlijk op 2 september 2016 in kennis van de scholingsvereisten voor hun controleambtenaren.
3.
De Commissie stelt door middel van uitvoeringshandelingen de inhoud van de basisopleiding en de bijscholing van de controleambtenaren vast, met inbegrip van een opleiding met betrekking tot technieken inzake gerichte controle en voor het opsporen van manipulatie en fraude. Die maatregelen omvatten richtsnoeren voor de uitvoering van de relevante bepalingen van deze verordening en van Verordening (EG) nr. 561/2006. De uitvoeringshandelingen worden volgens de in artikel 42, lid 3, bedoelde onderzoeksprocedure vastgesteld.
4.
De lidstaten nemen in de aan controleambtenaren te gegeven opleidingen de door de Commissie gespecificeerde inhoud op.
```

### eu-tachograph-regulation-165-2014 p-a6c4230d14cc18760e6902c7 (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a90002)

```text
Artikel 44
Mededeling van nationale maatregelen
De lidstaten delen de Commissie de tekst mede van de wettelijke en bestuursrechtelijke bepalingen die zij op het onder deze verordening vallende gebied vaststellen, binnen dertig dagen na de vaststelling van die bepalingen, en voor het eerst uiterlijk op 2 maart 2015.
```

### eu-tachograph-regulation-165-2014 p-da71c7dfde916c5deccfc776 (cited by lk-52d7f63b-13ac-49e2-b1e4-8cf053a90002)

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

### eu-tachograph-regulation-165-2014 p-405db8705bb88fbe72bb0fce (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a90002)

```text
Artikel 13, lid 1, wordt als volgt gewijzigd:
a)
in de punten d), f) en p) worden de woorden „50 km” of „50 km” vervangen door de woorden „100 km”;
b)
de eerste alinea van punt d) wordt vervangen door:
„d)
voertuigen of combinaties van voertuigen met een toegestane maximummasse van ten hoogste 7,5 ton, die worden gebruikt door leveranciers van de universele dienst als gedefinieed in artikel 2, lid 13, van Richtlijn 97/67/EG van het Europees Parlement en de Raad van 15 december 1997 betreffende gemeenschappelijke regels voor de ontwikkeling van de interne markt voor postdiensten in de Gemeenschap en de verbetering van de kwaliteit van de dienst ( *1 ) voor het bezorgen van goederen in het kader van de universele dienst.
```

