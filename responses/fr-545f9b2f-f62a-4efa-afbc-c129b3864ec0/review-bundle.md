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
  "seconds": 13.4,
  "detail": "run by the remote factory executor at 3d160566c4c3407e3b12db3596947ba60d385f72"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.9,
  "detail": "run by the remote factory executor at 3d160566c4c3407e3b12db3596947ba60d385f72"
 }
]
```

## lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380001

- inputSha256: `ef03d3ea8cf13219f906d9e84f1542ce76cd3acb21b6a824f37f4073678fc6e6`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-6eb37227a242840f9c76421a (context), eu-tachograph-regulation-165-2014/p-b8afba4faf79fe1b54df16ad (cited), eu-tachograph-regulation-165-2014/p-04bc9560e46f9ed37d21638d (context), eu-tachograph-regulation-165-2014/p-ead12ac5d76b15863689d31b (context), eu-tachograph-regulation-165-2014/p-667c3011a2b3a46e4605904e (cited), eu-tachograph-regulation-165-2014/p-6aabadef603f58ecdcb8b14c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380001","kind":"obligation","title":"Tachograph construction installation use and testing compliance","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-b8afba4faf79fe1b54df16ad","quote":"De constructie, de installatie, het gebruik en het testen van tachografen moeten aan de voorschriften van deze verordening voldoen."},{"id":"e2","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-667c3011a2b3a46e4605904e","quote":"Zij is, onder voorbehoud van de in artikel 46 bedoelde overgangsmaatregelen, van toepassing met ingang van 2 maart 2016. De artikelen 24, 34 en 45 zijn van toepassing met ingang van 2 maart 2015."}],"actor":{"text":"Tachograph manufacturers, installers, users and testers","evidenceIds":["e1"]},"action":{"text":"Comply with Regulation 165/2014 when constructing, installing, using or testing tachographs.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify authentic current law, Regulation 561/2006 scope, national procedures, equipment generation, derogations and cross-references. Definitions and manufacturer/authority requirements are not automatically fleet-operator duties.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-03-02","evidenceIds":["e2"],"note":"Art. 48 of Regulation (EU) No 165/2014 makes the Regulation apply from 2 March 2016, subject to the transitional measures of Art. 46; Art. 1 is not among the articles that applied from 2 March 2015. The consolidation marks the quoted text as original text (▼B). An earlier regulation, (EEC) No 3821/85, may have held a similar rule before."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; changes after the consolidation of 31 December 2024 not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380002

- inputSha256: `f0e051bb3b7a16afd1d178fff198c5a857c9e0f7e4525208bd2d2747e47c2209`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-b8afba4faf79fe1b54df16ad (context), eu-tachograph-regulation-165-2014/p-04bc9560e46f9ed37d21638d (cited), eu-tachograph-regulation-165-2014/p-7d16188b0e9457b6de9675bb (context), eu-tachograph-regulation-165-2014/p-ead12ac5d76b15863689d31b (context), eu-tachograph-regulation-165-2014/p-667c3011a2b3a46e4605904e (cited), eu-tachograph-regulation-165-2014/p-6aabadef603f58ecdcb8b14c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380002","kind":"definition","title":"Tachograph driver card definition","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-04bc9560e46f9ed37d21638d","quote":"„bestuurderskaart” : een door de autoriteiten van een lidstaat aan elke bestuurder afzonderlijk afgegeven tachograafkaart die de bestuurder identificeert en de activiteiten van de bestuurder registreert;"},{"id":"e2","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-667c3011a2b3a46e4605904e","quote":"Zij is, onder voorbehoud van de in artikel 46 bedoelde overgangsmaatregelen, van toepassing met ingang van 2 maart 2016. De artikelen 24, 34 en 45 zijn van toepassing met ingang van 2 maart 2015."}],"actor":{"text":"Driver card","evidenceIds":["e1"]},"action":{"text":"A tachograph card issued individually by Member State authorities, identifying the driver and recording driver activities.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify authentic current law, Regulation 561/2006 scope, national procedures, equipment generation, derogations and cross-references. Definitions and manufacturer/authority requirements are not automatically fleet-operator duties.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-03-02","evidenceIds":["e2"],"note":"Art. 48 of Regulation (EU) No 165/2014 makes the Regulation apply from 2 March 2016, subject to the transitional measures of Art. 46; Art. 2(2)(f) is not among the articles that applied from 2 March 2015. The consolidation marks the quoted text as original text (▼B). An earlier regulation, (EEC) No 3821/85, may have held a similar rule before."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; changes after the consolidation of 31 December 2024 not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380003

- inputSha256: `92e99997b3efe5c6cecb68821f8c561b65050c264d819d8e5b3c2ee7d0cb984f`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-04bc9560e46f9ed37d21638d (context), eu-tachograph-regulation-165-2014/p-7d16188b0e9457b6de9675bb (cited), eu-tachograph-regulation-165-2014/p-506532382832644847f0cab1 (context), eu-tachograph-regulation-165-2014/p-ead12ac5d76b15863689d31b (context), eu-tachograph-regulation-165-2014/p-667c3011a2b3a46e4605904e (cited), eu-tachograph-regulation-165-2014/p-6aabadef603f58ecdcb8b14c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380003","kind":"definition","title":"Tachograph company card definition","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-7d16188b0e9457b6de9675bb","quote":"„bedrijfskaart” : een tachograafkaart die door de autoriteiten van een lidstaat is afgegeven aan een vervoersonderneming welke met de tachografen uitgeruste voertuigen moet gebruiken, die de vervoersonderneming identificeert en waarmee de in de tachografen opgeslagen gegevens, die door de vervoersonderneming zijn versleuteld, kunnen worden weergegeven, gedownload en afgedrukt;"},{"id":"e2","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-667c3011a2b3a46e4605904e","quote":"Zij is, onder voorbehoud van de in artikel 46 bedoelde overgangsmaatregelen, van toepassing met ingang van 2 maart 2016. De artikelen 24, 34 en 45 zijn van toepassing met ingang van 2 maart 2015."}],"actor":{"text":"Company card","evidenceIds":["e1"]},"action":{"text":"A card issued to a transport undertaking using tachograph-equipped vehicles, identifying it and enabling display, download and printing of tachograph data locked by the undertaking.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify authentic current law, Regulation 561/2006 scope, national procedures, equipment generation, derogations and cross-references. Definitions and manufacturer/authority requirements are not automatically fleet-operator duties.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-03-02","evidenceIds":["e2"],"note":"Art. 48 of Regulation (EU) No 165/2014 makes the Regulation apply from 2 March 2016, subject to the transitional measures of Art. 46; Art. 2(2)(j) is not among the articles that applied from 2 March 2015. The consolidation marks the quoted text as original text (▼B). An earlier regulation, (EEC) No 3821/85, may have held a similar rule before."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; changes after the consolidation of 31 December 2024 not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380004

- inputSha256: `3ff6737beeadc842c6d75206ce3ee7872066564ac94136c63f07c05fd5836c00`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-04bc9560e46f9ed37d21638d (context), eu-tachograph-regulation-165-2014/p-7d16188b0e9457b6de9675bb (cited), eu-tachograph-regulation-165-2014/p-506532382832644847f0cab1 (context), eu-tachograph-regulation-165-2014/p-ead12ac5d76b15863689d31b (context), eu-tachograph-regulation-165-2014/p-667c3011a2b3a46e4605904e (cited), eu-tachograph-regulation-165-2014/p-6aabadef603f58ecdcb8b14c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380004","kind":"definition","title":"Digital tachograph download preserves stored data","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-7d16188b0e9457b6de9675bb","quote":"„het downloaden” van een digitale tachograaf : het kopiëren, samen met een digitale handtekening, van (een gedeelte van) de gegevensbestanden die in het geheugen van de voertuigunit of in het geheugen van de tachograafkaart zijn geregistreerd, op voorwaarde dat dit proces geen opgeslagen gegevens wijzigt of vernietigt;"},{"id":"e2","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-667c3011a2b3a46e4605904e","quote":"Zij is, onder voorbehoud van de in artikel 46 bedoelde overgangsmaatregelen, van toepassing met ingang van 2 maart 2016. De artikelen 24, 34 en 45 zijn van toepassing met ingang van 2 maart 2015."}],"actor":{"text":"Digital tachograph download procedure","evidenceIds":["e1"]},"action":{"text":"Downloading means copying some or all recorded data files from the vehicle unit or card with a digital signature, without altering or destroying stored data.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify authentic current law, Regulation 561/2006 scope, national procedures, equipment generation, derogations and cross-references. Definitions and manufacturer/authority requirements are not automatically fleet-operator duties.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-03-02","evidenceIds":["e2"],"note":"Art. 48 of Regulation (EU) No 165/2014 makes the Regulation apply from 2 March 2016, subject to the transitional measures of Art. 46; Art. 2(2)(n) is not among the articles that applied from 2 March 2015. The consolidation marks the quoted text as original text (▼B). An earlier regulation, (EEC) No 3821/85, may have held a similar rule before."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; changes after the consolidation of 31 December 2024 not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380007

- inputSha256: `05bd17abed1860060ada80578476dc884c158e9f612c7cd3bcb3f2c5c85024c7`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-49e61812548c0d5b686a8832 (context), eu-tachograph-regulation-165-2014/p-86c9fb5414a30ab39e7ff152 (cited), eu-tachograph-regulation-165-2014/p-385bcba031ccc40fa740f305 (context), eu-tachograph-regulation-165-2014/p-ead12ac5d76b15863689d31b (context), eu-tachograph-regulation-165-2014/p-667c3011a2b3a46e4605904e (cited), eu-tachograph-regulation-165-2014/p-6aabadef603f58ecdcb8b14c (context), eu-tachograph-regulation-165-2014/p-405db8705bb88fbe72bb0fce (context), eu-tachograph-regulation-165-2014/p-46e1c27b037befa23a7c573e (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380007","kind":"obligation","title":"Digital tachograph core monitoring functions","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-86c9fb5414a30ab39e7ff152","quote":"Digitale tachografen moeten onderstaande functies kunnen uitvoeren:"},{"id":"e2","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-86c9fb5414a30ab39e7ff152","quote":"opnemen van snelheid en afstand;"},{"id":"e3","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-86c9fb5414a30ab39e7ff152","quote":"bewaking van bestuurdersactiviteiten en -status;"},{"id":"e4","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-86c9fb5414a30ab39e7ff152","quote":"bewaking van het inbrengen en uitnemen van tachograafkaarten;"},{"id":"e5","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-86c9fb5414a30ab39e7ff152","quote":"registratie van handmatige invoer door de bestuurders;"},{"id":"e6","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-667c3011a2b3a46e4605904e","quote":"Zij is, onder voorbehoud van de in artikel 46 bedoelde overgangsmaatregelen, van toepassing met ingang van 2 maart 2016. De artikelen 24, 34 en 45 zijn van toepassing met ingang van 2 maart 2015."},{"id":"e7","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-46e1c27b037befa23a7c573e","quote":"Zolang de in deze verordening genoemde uitvoeringshandelingen niet zijn vastgesteld en zij niet voor de uitvoering van deze verordening kunnen worden toegepast, blijven de bepalingen van Verordening (EEG) nr. 3821/85 en in bijlage IB daarvan, als overgangsmaatregel van toepassing, tot de datum waarop de in deze verordening genoemde uitvoeringshandelingen van toepassing worden."}],"actor":{"text":"Digital tachograph equipment","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Support speed and distance recording, driver activity and status monitoring, insertion and removal monitoring of cards, and manual driver input recording; these are a subset of Article 5 functions.","evidenceIds":["e1","e2","e3","e4","e5"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify authentic current law, Regulation 561/2006 scope, national procedures, equipment generation, derogations and cross-references. Definitions and manufacturer/authority requirements are not automatically fleet-operator duties.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-03-02","evidenceIds":["e6","e7"],"note":"Art. 48 of Regulation (EU) No 165/2014 makes the Regulation apply from 2 March 2016, subject to the transitional measures of Art. 46; Art. 5 is not among the articles that applied from 2 March 2015. The consolidation marks the quoted text as original text (▼B). Art. 46 keeps the older rules in place only as long as implementing acts named in the Regulation were missing; Art. 5 itself names none, but whether older rules still governed equipment for a time after 2 March 2016 is not shown in the archive. An earlier regulation, (EEC) No 3821/85, may have held a similar rule before."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; changes after the consolidation of 31 December 2024 not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd38000a

- inputSha256: `775903177516df185cd2b397cbbd76fb985234c5dd27e0e579c87e45acd5eebd`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-cd6fd9aa815113bafdbb4531 (context), eu-tachograph-regulation-165-2014/p-bc3c3ecdbbd73986fa61c972 (cited), eu-tachograph-regulation-165-2014/p-e96bd0cece09bd59ea0d9a0e (context), eu-tachograph-regulation-165-2014/p-ead12ac5d76b15863689d31b (context), eu-tachograph-regulation-165-2014/p-667c3011a2b3a46e4605904e (cited), eu-tachograph-regulation-165-2014/p-6aabadef603f58ecdcb8b14c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd38000a","kind":"obligation","title":"Tachograph field test driver obligations","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-bc3c3ecdbbd73986fa61c972","quote":"Bestuurders en vervoersondernemingen die aan een praktijktest deelnemen, moeten aan de eisen van Verordening (EG) nr. 561/2006 voldoen. Om aan te tonen dat zij aan deze eisen voldoen, volgen de bestuurders de in artikel 35, lid 2, van deze verordening bepaalde procedure."},{"id":"e2","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-667c3011a2b3a46e4605904e","quote":"Zij is, onder voorbehoud van de in artikel 46 bedoelde overgangsmaatregelen, van toepassing met ingang van 2 maart 2016. De artikelen 24, 34 en 45 zijn van toepassing met ingang van 2 maart 2015."}],"actor":{"text":"Drivers and transport undertakings participating in field tests","evidenceIds":["e1"]},"action":{"text":"Comply with Regulation 561/2006; drivers must demonstrate compliance using the procedure under Article 35(2) of Regulation 165/2014.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify authentic current law, Regulation 561/2006 scope, national procedures, equipment generation, derogations and cross-references. Definitions and manufacturer/authority requirements are not automatically fleet-operator duties.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-03-02","evidenceIds":["e2"],"note":"Art. 48 of Regulation (EU) No 165/2014 makes the Regulation apply from 2 March 2016, subject to the transitional measures of Art. 46; Art. 21(2) is not among the articles that applied from 2 March 2015. The consolidation marks the quoted text as original text (▼B). An earlier regulation, (EEC) No 3821/85, may have held a similar rule before."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; changes after the consolidation of 31 December 2024 not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd38000b

- inputSha256: `7c3ad18c6dfcd76300215908f6d6ef05b904344743b1f463e923a4cbc77a70ec`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-93c49f6942fd4bcef9ac5fa6 (context), eu-tachograph-regulation-165-2014/p-37ce49504010cb6081c1cbc4 (cited), eu-tachograph-regulation-165-2014/p-9d59b55bd15f713238df5fbe (context), eu-tachograph-regulation-165-2014/p-25f7eafceac9b6d7f8e22de2 (cited), eu-tachograph-regulation-165-2014/p-6eb37227a242840f9c76421a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd38000b","kind":"exception","title":"Technical driver card replacement requirement","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-37ce49504010cb6081c1cbc4","quote":"De bevoegde autoriteiten van de lidstaat van afgifte kunnen een bestuurder ertoe verplichten de bestuurderskaart door een nieuwe te vervangen indien dit noodzakelijk is om aan de toepasselijke technische specificaties te voldoen."},{"id":"e2","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-25f7eafceac9b6d7f8e22de2","quote":"02014R0165 — NL — 31.12.2024 — 003.001"}],"actor":{"text":"Issuing Member State competent authorities","evidenceIds":["e1"]},"action":{"text":"May require a driver to replace the driver card when necessary to comply with applicable technical specifications.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify authentic current law, Regulation 561/2006 scope, national procedures, equipment generation, derogations and cross-references. Definitions and manufacturer/authority requirements are not automatically fleet-operator duties.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-12-31","evidenceIds":["e2"],"note":"Date of the archived EUR-Lex consolidation of Regulation (EU) No 165/2014, so the wording applies from this day at the latest. Art. 26(7a) is marked as text of Regulation (EU) 2020/1054 (▼M1), published on 31 July 2020, whose start clause is not archived. The wording very probably applied earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; changes after the consolidation of 31 December 2024 not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd38000c

- inputSha256: `144b7584fb0d3ee87b364c04ce69ebd42a63794551a9622df960ee75705d3d5f`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-f4880697382ed902393e8f8f (context), eu-tachograph-regulation-165-2014/p-3625fde65ce0f62f3427e092 (cited), eu-tachograph-regulation-165-2014/p-480152fdff10a4d67adce12c (context), eu-tachograph-regulation-165-2014/p-ead12ac5d76b15863689d31b (context), eu-tachograph-regulation-165-2014/p-667c3011a2b3a46e4605904e (cited), eu-tachograph-regulation-165-2014/p-6aabadef603f58ecdcb8b14c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd38000c","kind":"reference","title":"Referral to approved workshop upon suspected tachograph fraud","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-3625fde65ce0f62f3427e092","quote":"Indien controleambtenaren na het uitvoeren van een controle voldoende bewijs hebben gevonden voor een gegrond vermoeden van fraude, zijn zij bevoegd om het voertuig door te verwijzen naar een erkende werkplaats om aanvullende tests te verrichten en met name om na te gaan dat de tachograaf:"},{"id":"e2","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-3625fde65ce0f62f3427e092","quote":"correct werkt;"},{"id":"e3","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-3625fde65ce0f62f3427e092","quote":"correct gegevens registreert en opslaat, en dat de ijkparameters correct zijn."},{"id":"e4","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-667c3011a2b3a46e4605904e","quote":"Zij is, onder voorbehoud van de in artikel 46 bedoelde overgangsmaatregelen, van toepassing met ingang van 2 maart 2016. De artikelen 24, 34 en 45 zijn van toepassing met ingang van 2 maart 2015."}],"actor":{"text":"Tachograph control officers","evidenceIds":["e1","e2","e3"]},"action":{"text":"If sufficient evidence gives reasonable suspicion of fraud after an inspection, control officers may refer the vehicle to an approved workshop for additional tests to check proper functioning and accurate recording, storage and calibration.","evidenceIds":["e1","e2","e3"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify authentic current law, Regulation 561/2006 scope, national procedures, equipment generation, derogations and cross-references. Definitions and manufacturer/authority requirements are not automatically fleet-operator duties.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-03-02","evidenceIds":["e4"],"note":"Art. 48 of Regulation (EU) No 165/2014 makes the Regulation apply from 2 March 2016, subject to the transitional measures of Art. 46; Art. 38(2) is not among the articles that applied from 2 March 2015. The consolidation marks the quoted text as original text (▼B). An earlier regulation, (EEC) No 3821/85, may have held a similar rule before."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; changes after the consolidation of 31 December 2024 not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-52d7f63b-13ac-49e2-b1e4-8cf053a90004

- inputSha256: `75951f2fd3899f7246c982fd9eefce913ce899474b466abd2352a71060922b78`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-ead12ac5d76b15863689d31b (context), eu-tachograph-regulation-165-2014/p-667c3011a2b3a46e4605904e (cited), eu-tachograph-regulation-165-2014/p-6aabadef603f58ecdcb8b14c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-52d7f63b-13ac-49e2-b1e4-8cf053a90004","kind":"deadline","title":"Original application dates of Regulation 165/2014","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-667c3011a2b3a46e4605904e","quote":"Zij is, onder voorbehoud van de in artikel 46 bedoelde overgangsmaatregelen, van toepassing met ingang van 2 maart 2016. De artikelen 24, 34 en 45 zijn van toepassing met ingang van 2 maart 2015."}],"actor":{"text":"Regulation 165/2014","evidenceIds":["e1"]},"action":{"text":"Original application date was 2 March 2016, subject to Article 46 transitional measures; Articles 24, 34 and 45 applied from 2 March 2015.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify authentic current law, applicable equipment, vehicle scope, transitional provisions, national procedures and referenced sections. Technical equipment and authority duties are not automatically fleet-operator obligations.","Original application dates only; not a current compliance deadline.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-03-02","evidenceIds":["e1"],"note":"Art. 48 of Regulation (EU) No 165/2014 makes the Regulation apply from 2 March 2016, subject to the transitional measures of Art. 46; Art. 48 is not among the articles that applied from 2 March 2015. The consolidation marks the quoted text as original text (▼B). The record states two dates; the later one is used here. Articles amended afterwards have later start dates for the amended wording. An earlier regulation, (EEC) No 3821/85, may have held a similar rule before."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; changes after the consolidation of 31 December 2024 not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0003

- inputSha256: `a89cb29557814fc04fcebc898b7db55d3b22c33df1f8f6a3d163ce2f99127e43`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-88d6af229c06efae5dd03e33 (context), eu-tachograph-regulation-165-2014/p-93c49f6942fd4bcef9ac5fa6 (cited), eu-tachograph-regulation-165-2014/p-37ce49504010cb6081c1cbc4 (context), eu-tachograph-regulation-165-2014/p-ead12ac5d76b15863689d31b (context), eu-tachograph-regulation-165-2014/p-667c3011a2b3a46e4605904e (cited), eu-tachograph-regulation-165-2014/p-6aabadef603f58ecdcb8b14c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0003","kind":"threshold","title":"Driver card maximum validity","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-93c49f6942fd4bcef9ac5fa6","quote":"De bestuurderskaart is ten hoogste vijf jaar geldig."},{"id":"e2","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-667c3011a2b3a46e4605904e","quote":"Zij is, onder voorbehoud van de in artikel 46 bedoelde overgangsmaatregelen, van toepassing met ingang van 2 maart 2016. De artikelen 24, 34 en 45 zijn van toepassing met ingang van 2 maart 2015."}],"actor":{"text":"Driver card","evidenceIds":["e1"]},"action":{"text":"Validity is no more than five years.","evidenceIds":["e1"]},"timing":[{"text":"Maximum five years.","evidenceIds":["e1"]}],"limitations":["Archived Dutch consolidation of 31 December 2024. Verify current law, Regulation 561/2006 scope, national procedures, derogations, amendments and cross-references; this proposition does not establish that a specific construction journey is in scope.","Research only; no effective period established. Empty claim arrays do not establish absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-03-02","evidenceIds":["e2"],"note":"Art. 48 of Regulation (EU) No 165/2014 makes the Regulation apply from 2 March 2016, subject to the transitional measures of Art. 46; Art. 26(6) is not among the articles that applied from 2 March 2015. The consolidation marks the quoted text as original text (▼B). An earlier regulation, (EEC) No 3821/85, may have held a similar rule before."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; changes after the consolidation of 31 December 2024 not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0004

- inputSha256: `ea5a816e94a4207951d189da600da31334c5c8c758f76178f9e6cd82ca218ac2`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-37ce49504010cb6081c1cbc4 (context), eu-tachograph-regulation-165-2014/p-9d59b55bd15f713238df5fbe (cited), eu-tachograph-regulation-165-2014/p-8d39a9e7e6dbd788df7ba00c (context), eu-tachograph-regulation-165-2014/p-ead12ac5d76b15863689d31b (context), eu-tachograph-regulation-165-2014/p-667c3011a2b3a46e4605904e (cited), eu-tachograph-regulation-165-2014/p-6aabadef603f58ecdcb8b14c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0004","kind":"prohibition","title":"Personal valid driver card only","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-9d59b55bd15f713238df5fbe","quote":"Een bestuurder mag niet meer dan één geldige bestuurderskaart bezitten en mag uitsluitend zijn eigen gepersonaliseerde bestuurderskaart gebruiken. Hij mag geen defecte of verlopen kaart gebruiken."},{"id":"e2","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-667c3011a2b3a46e4605904e","quote":"Zij is, onder voorbehoud van de in artikel 46 bedoelde overgangsmaatregelen, van toepassing met ingang van 2 maart 2016. De artikelen 24, 34 en 45 zijn van toepassing met ingang van 2 maart 2015."}],"actor":{"text":"Driver","evidenceIds":["e1"]},"action":{"text":"Possess at most one valid driver card, use only own personalised card, and do not use a defective or expired card.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify current law, Regulation 561/2006 scope, national procedures, derogations, amendments and cross-references; this proposition does not establish that a specific construction journey is in scope.","Research only; no effective period established. Empty claim arrays do not establish absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-03-02","evidenceIds":["e2"],"note":"Art. 48 of Regulation (EU) No 165/2014 makes the Regulation apply from 2 March 2016, subject to the transitional measures of Art. 46; Art. 27(2) is not among the articles that applied from 2 March 2015. The consolidation marks the quoted text as original text (▼B). An earlier regulation, (EEC) No 3821/85, may have held a similar rule before."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; changes after the consolidation of 31 December 2024 not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0005

- inputSha256: `7731f5de251dae9b4957080a4952f02054beb651d5e119945fde4b68c24e7f89`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-9d59b55bd15f713238df5fbe (context), eu-tachograph-regulation-165-2014/p-8d39a9e7e6dbd788df7ba00c (cited), eu-tachograph-regulation-165-2014/p-0af81d151156b3b8cc50725d (context), eu-tachograph-regulation-165-2014/p-ead12ac5d76b15863689d31b (context), eu-tachograph-regulation-165-2014/p-667c3011a2b3a46e4605904e (cited), eu-tachograph-regulation-165-2014/p-6aabadef603f58ecdcb8b14c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0005","kind":"deadline","title":"Driver card renewal request","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-8d39a9e7e6dbd788df7ba00c","quote":"De bestuurder die zijn bestuurderskaart wenst te vernieuwen richt daartoe een verzoek aan de bevoegde autoriteiten van de lidstaat waar hij zijn gewone verblijfplaats heeft, uiterlijk 15 werkdagen vóór de datum waarop de kaart verstrijkt."},{"id":"e2","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-667c3011a2b3a46e4605904e","quote":"Zij is, onder voorbehoud van de in artikel 46 bedoelde overgangsmaatregelen, van toepassing met ingang van 2 maart 2016. De artikelen 24, 34 en 45 zijn van toepassing met ingang van 2 maart 2015."}],"actor":{"text":"Driver seeking renewal","evidenceIds":["e1"]},"action":{"text":"Submit renewal to the competent authority of the Member State of ordinary residence at least 15 working days before expiry.","evidenceIds":["e1"]},"timing":[{"text":"No later than 15 working days before expiry.","evidenceIds":["e1"]}],"limitations":["Archived Dutch consolidation of 31 December 2024. Verify current law, Regulation 561/2006 scope, national procedures, derogations, amendments and cross-references; this proposition does not establish that a specific construction journey is in scope.","Research only; no effective period established. Empty claim arrays do not establish absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-03-02","evidenceIds":["e2"],"note":"Art. 48 of Regulation (EU) No 165/2014 makes the Regulation apply from 2 March 2016, subject to the transitional measures of Art. 46; Art. 28(1) is not among the articles that applied from 2 March 2015. The consolidation marks the quoted text as original text (▼B). An earlier regulation, (EEC) No 3821/85, may have held a similar rule before."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; changes after the consolidation of 31 December 2024 not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0006

- inputSha256: `e4017afeb14513e3d2436e78c419c401cda1393efb6a7f35c403e0841e7fd2a0`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-8d39a9e7e6dbd788df7ba00c (context), eu-tachograph-regulation-165-2014/p-0af81d151156b3b8cc50725d (cited), eu-tachograph-regulation-165-2014/p-9f04403be525c3644a10137e (context), eu-tachograph-regulation-165-2014/p-ead12ac5d76b15863689d31b (context), eu-tachograph-regulation-165-2014/p-667c3011a2b3a46e4605904e (cited), eu-tachograph-regulation-165-2014/p-6aabadef603f58ecdcb8b14c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0006","kind":"obligation","title":"Reporting lost or stolen driver cards","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-0af81d151156b3b8cc50725d","quote":"Van diefstal van de kaart wordt aangifte gedaan bij de bevoegde autoriteiten van het land waar de diefstal heeft plaatsgevonden."},{"id":"e2","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-0af81d151156b3b8cc50725d","quote":"Van elk verlies van de bestuurderskaart wordt formeel aangifte gedaan bij de bevoegde autoriteiten van de lidstaat van afgifte, en bij die van de lidstaat waar de bestuurder zijn gewone verblijfplaats heeft, als het verschillende lidstaten betreft."},{"id":"e3","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-667c3011a2b3a46e4605904e","quote":"Zij is, onder voorbehoud van de in artikel 46 bedoelde overgangsmaatregelen, van toepassing met ingang van 2 maart 2016. De artikelen 24, 34 en 45 zijn van toepassing met ingang van 2 maart 2015."}],"actor":{"text":"Driver whose card is lost or stolen","evidenceIds":["e1","e2"]},"action":{"text":"Report theft to authorities in the country of theft; formally report loss to issuing and ordinary-residence Member State authorities if different.","evidenceIds":["e1","e2"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify current law, Regulation 561/2006 scope, national procedures, derogations, amendments and cross-references; this proposition does not establish that a specific construction journey is in scope.","Research only; no effective period established. Empty claim arrays do not establish absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-03-02","evidenceIds":["e3"],"note":"Art. 48 of Regulation (EU) No 165/2014 makes the Regulation apply from 2 March 2016, subject to the transitional measures of Art. 46; Art. 29 is not among the articles that applied from 2 March 2015. The consolidation marks the quoted text as original text (▼B). An earlier regulation, (EEC) No 3821/85, may have held a similar rule before."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; changes after the consolidation of 31 December 2024 not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0007

- inputSha256: `8b6b0f4da6ea6a96646a480491117c04bf6e964d097df1447da936e67a8e7af5`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-8d39a9e7e6dbd788df7ba00c (context), eu-tachograph-regulation-165-2014/p-0af81d151156b3b8cc50725d (cited), eu-tachograph-regulation-165-2014/p-9f04403be525c3644a10137e (context), eu-tachograph-regulation-165-2014/p-ead12ac5d76b15863689d31b (context), eu-tachograph-regulation-165-2014/p-667c3011a2b3a46e4605904e (cited), eu-tachograph-regulation-165-2014/p-6aabadef603f58ecdcb8b14c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0007","kind":"deadline","title":"Driver card replacement request","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-0af81d151156b3b8cc50725d","quote":"Bij beschadiging, defect, verlies of diefstal van de bestuurderskaart verzoekt de bestuurder de bevoegde autoriteiten van de lidstaat van zijn gewone verblijfplaats binnen zeven kalenderdagen om vervanging van de kaart."},{"id":"e2","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-667c3011a2b3a46e4605904e","quote":"Zij is, onder voorbehoud van de in artikel 46 bedoelde overgangsmaatregelen, van toepassing met ingang van 2 maart 2016. De artikelen 24, 34 en 45 zijn van toepassing met ingang van 2 maart 2015."}],"actor":{"text":"Driver with damaged, defective, lost or stolen driver card","evidenceIds":["e1"]},"action":{"text":"Request replacement from authorities in ordinary-residence Member State within seven calendar days.","evidenceIds":["e1"]},"timing":[{"text":"Within seven calendar days.","evidenceIds":["e1"]}],"limitations":["Archived Dutch consolidation of 31 December 2024. Verify current law, Regulation 561/2006 scope, national procedures, derogations, amendments and cross-references; this proposition does not establish that a specific construction journey is in scope.","Research only; no effective period established. Empty claim arrays do not establish absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-03-02","evidenceIds":["e2"],"note":"Art. 48 of Regulation (EU) No 165/2014 makes the Regulation apply from 2 March 2016, subject to the transitional measures of Art. 46; Art. 29(4) is not among the articles that applied from 2 March 2015. The consolidation marks the quoted text as original text (▼B). An earlier regulation, (EEC) No 3821/85, may have held a similar rule before."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; changes after the consolidation of 31 December 2024 not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0012

- inputSha256: `30ee782ec240daae98e9acf126a1b50e84e8b0cbaa71769198c226d235f90652`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-8d39a9e7e6dbd788df7ba00c (context), eu-tachograph-regulation-165-2014/p-0af81d151156b3b8cc50725d (cited), eu-tachograph-regulation-165-2014/p-9f04403be525c3644a10137e (context), eu-tachograph-regulation-165-2014/p-ead12ac5d76b15863689d31b (context), eu-tachograph-regulation-165-2014/p-667c3011a2b3a46e4605904e (cited), eu-tachograph-regulation-165-2014/p-6aabadef603f58ecdcb8b14c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0012","kind":"obligation","title":"Return damaged or defective driver card","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-0af81d151156b3b8cc50725d","quote":"Beschadigde of defecte bestuurderskaarten worden door de bestuurder teruggezonden naar de bevoegde autoriteit van de lidstaat waar hij zijn gewone verblijfplaats heeft."},{"id":"e2","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-667c3011a2b3a46e4605904e","quote":"Zij is, onder voorbehoud van de in artikel 46 bedoelde overgangsmaatregelen, van toepassing met ingang van 2 maart 2016. De artikelen 24, 34 en 45 zijn van toepassing met ingang van 2 maart 2015."}],"actor":{"text":"Driver with damaged or defective driver card","evidenceIds":["e1"]},"action":{"text":"Return the card to the competent authority in the Member State of ordinary residence.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify current law, Regulation 561/2006 scope, national procedures, derogations and cross-references; does not establish a specific construction journey is in scope.","Research only; no effective period established. Empty claim arrays do not establish absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-03-02","evidenceIds":["e2"],"note":"Art. 48 of Regulation (EU) No 165/2014 makes the Regulation apply from 2 March 2016, subject to the transitional measures of Art. 46; Art. 29(2) is not among the articles that applied from 2 March 2015. The consolidation marks the quoted text as original text (▼B). An earlier regulation, (EEC) No 3821/85, may have held a similar rule before."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; changes after the consolidation of 31 December 2024 not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0014

- inputSha256: `9cf8bef194f742ae88ae46f2b5727c34af2c9256d636ee9e8dbc73975627d01c`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-37ce49504010cb6081c1cbc4 (context), eu-tachograph-regulation-165-2014/p-9d59b55bd15f713238df5fbe (cited), eu-tachograph-regulation-165-2014/p-8d39a9e7e6dbd788df7ba00c (context), eu-tachograph-regulation-165-2014/p-ead12ac5d76b15863689d31b (context), eu-tachograph-regulation-165-2014/p-667c3011a2b3a46e4605904e (cited), eu-tachograph-regulation-165-2014/p-6aabadef603f58ecdcb8b14c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0014","kind":"definition","title":"Personal driver card","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-9d59b55bd15f713238df5fbe","quote":"De bestuurderskaart is persoonlijk."},{"id":"e2","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-667c3011a2b3a46e4605904e","quote":"Zij is, onder voorbehoud van de in artikel 46 bedoelde overgangsmaatregelen, van toepassing met ingang van 2 maart 2016. De artikelen 24, 34 en 45 zijn van toepassing met ingang van 2 maart 2015."}],"actor":{"text":"Driver card","evidenceIds":["e1"]},"action":{"text":"The driver card is personal.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify current law, Regulation 561/2006 scope, national procedures, derogations and cross-references; does not establish a specific construction journey is in scope.","Research only; no effective period established. Empty claim arrays do not establish absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-03-02","evidenceIds":["e2"],"note":"Art. 48 of Regulation (EU) No 165/2014 makes the Regulation apply from 2 March 2016, subject to the transitional measures of Art. 46; Art. 27(1) is not among the articles that applied from 2 March 2015. The consolidation marks the quoted text as original text (▼B). An earlier regulation, (EEC) No 3821/85, may have held a similar rule before."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; changes after the consolidation of 31 December 2024 not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001b

- inputSha256: `3ee1f8f0006428e60ccb1fdd722ce635f5f2db25f05197954902bc6173c0e98a`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-5dd9dcbd9d05f24e844b3013 (context), eu-tachograph-regulation-165-2014/p-d381903e3d2e080597308407 (cited), eu-tachograph-regulation-165-2014/p-df90a8facb09d087c9dd5b32 (context), eu-tachograph-regulation-165-2014/p-ead12ac5d76b15863689d31b (context), eu-tachograph-regulation-165-2014/p-667c3011a2b3a46e4605904e (cited), eu-tachograph-regulation-165-2014/p-6aabadef603f58ecdcb8b14c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001b","kind":"obligation","title":"Protect tachograph record sheets","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-d381903e3d2e080597308407","quote":"De bestuurder zorgt voor een passende bescherming van de registratiebladen en gebruikt geen bevuilde of beschadigde registratiebladen of bestuurderskaarten."},{"id":"e2","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-667c3011a2b3a46e4605904e","quote":"De artikelen 24, 34 en 45 zijn van toepassing met ingang van 2 maart 2015."}],"actor":{"text":"Driver","evidenceIds":["e1"]},"action":{"text":"Protect record sheets and do not use dirty or damaged record sheets or driver cards.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify current law, Regulation 561/2006 scope, national procedures, derogations and cross-references; does not establish a specific construction journey is in scope.","Research only; no effective period established. Empty claim arrays do not establish absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-03-02","evidenceIds":["e2"],"note":"Art. 48 of Regulation (EU) No 165/2014 makes Art. 34 apply from 2 March 2015. The consolidation marks Art. 34(2) as original text (▼B). An earlier regulation, (EEC) No 3821/85, may have held a similar rule before."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; changes after the consolidation of 31 December 2024 not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-f9011f22-d116-4de8-b33a-c13dc73441b6

- inputSha256: `9a2294677a1ffb4a200822da65c69047eee80ae34a787d85d7046691b79c0f0a`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-81ea1865bb480c5a06a73166 (context), eu-tachograph-regulation-165-2014/p-b2a2f8c2de38ff3dea5fe30b (cited), eu-tachograph-regulation-165-2014/p-5dd9dcbd9d05f24e844b3013 (context), eu-tachograph-regulation-165-2014/p-ead12ac5d76b15863689d31b (context), eu-tachograph-regulation-165-2014/p-667c3011a2b3a46e4605904e (cited), eu-tachograph-regulation-165-2014/p-6aabadef603f58ecdcb8b14c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f9011f22-d116-4de8-b33a-c13dc73441b6","kind":"prohibition","title":"One tachograph per vehicle","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-b2a2f8c2de38ff3dea5fe30b","quote":"Behoudens voor de in artikel 21 bedoelde praktijktesten wordt een voertuig niet uitgerust met meer dan één tachograaf."},{"id":"e2","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-667c3011a2b3a46e4605904e","quote":"Zij is, onder voorbehoud van de in artikel 46 bedoelde overgangsmaatregelen, van toepassing met ingang van 2 maart 2016. De artikelen 24, 34 en 45 zijn van toepassing met ingang van 2 maart 2015."}],"actor":{"text":"Vehicles subject to tachograph rules","evidenceIds":["e1"]},"action":{"text":"Do not equip a vehicle with more than one tachograph, subject to the Article 21 field-test exception.","evidenceIds":["e1"]},"exceptions":[{"text":"Article 21 field tests.","evidenceIds":["e1"]}],"limitations":["Archived Dutch consolidation of 31 December 2024. Verify Regulation 561/2006 scope, national exemptions, amending acts and relevant cross-references before applying to specific transport operations. Workshop duties and authority powers are distinct from fleet-operator obligations.","Unreviewed research; no effective period established. Empty exception list is not proof of no exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-03-02","evidenceIds":["e2"],"note":"Art. 48 of Regulation (EU) No 165/2014 makes the Regulation apply from 2 March 2016, subject to the transitional measures of Art. 46; Art. 32(4) is not among the articles that applied from 2 March 2015. The consolidation marks the quoted text as original text (▼B). An earlier regulation, (EEC) No 3821/85, may have held a similar rule before."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; changes after the consolidation of 31 December 2024 not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-f9011f22-d116-4de8-b33a-c13dc73441b7

- inputSha256: `8aec24f38973c0563edacea01c7626d370a0cbd6a3f55555e97618afcc2e02e5`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-b2a2f8c2de38ff3dea5fe30b (context), eu-tachograph-regulation-165-2014/p-5dd9dcbd9d05f24e844b3013 (cited), eu-tachograph-regulation-165-2014/p-d381903e3d2e080597308407 (context), eu-tachograph-regulation-165-2014/p-ead12ac5d76b15863689d31b (context), eu-tachograph-regulation-165-2014/p-667c3011a2b3a46e4605904e (cited), eu-tachograph-regulation-165-2014/p-6aabadef603f58ecdcb8b14c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f9011f22-d116-4de8-b33a-c13dc73441b7","kind":"obligation","title":"Driver access to downloaded driver-card data","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-5dd9dcbd9d05f24e844b3013","quote":"Vervoersondernemingen verstrekken de betrokken bestuurder op diens verzoek tevens een kopie van de gedownloade gegevens van de bestuurderskaart, samen met een papieren afdruk daarvan."},{"id":"e2","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-667c3011a2b3a46e4605904e","quote":"Zij is, onder voorbehoud van de in artikel 46 bedoelde overgangsmaatregelen, van toepassing met ingang van 2 maart 2016. De artikelen 24, 34 en 45 zijn van toepassing met ingang van 2 maart 2015."}],"actor":{"text":"Transport undertakings","evidenceIds":["e1"]},"action":{"text":"Provide drivers with a copy of their downloaded driver-card data and paper printout on request.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify Regulation 561/2006 scope, national exemptions, amending acts and relevant cross-references before applying to specific transport operations. Workshop duties and authority powers are distinct from fleet-operator obligations.","Unreviewed research; no effective period established. Empty exception list is not proof of no exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-03-02","evidenceIds":["e2"],"note":"Art. 48 of Regulation (EU) No 165/2014 makes the Regulation apply from 2 March 2016, subject to the transitional measures of Art. 46; Art. 33(2) is not among the articles that applied from 2 March 2015. The consolidation marks the quoted text as original text (▼B). An earlier regulation, (EEC) No 3821/85, may have held a similar rule before."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; changes after the consolidation of 31 December 2024 not checked."},"verifiedOn":"2026-12-26"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-tachograph-regulation-165-2014 p-6eb37227a242840f9c76421a (context by lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380001, lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd38000b)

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

### eu-tachograph-regulation-165-2014 p-ead12ac5d76b15863689d31b (context by lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380001, lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380002, lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380003, lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380004, lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380007, lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd38000a, lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd38000c, lk-52d7f63b-13ac-49e2-b1e4-8cf053a90004, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0003, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0004, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0005, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0006, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0007, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0012, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0014, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001b, lk-f9011f22-d116-4de8-b33a-c13dc73441b6, lk-f9011f22-d116-4de8-b33a-c13dc73441b7)

```text
Artikel 47
Intrekking
Verordening (EEG) nr. 3821/85 wordt ingetrokken. Verwijzingen naar de ingetrokken verordening gelden als verwijzingen naar de onderhavige verordening.
```

### eu-tachograph-regulation-165-2014 p-667c3011a2b3a46e4605904e (cited by lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380001, lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380002, lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380003, lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380004, lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380007, lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd38000a, lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd38000c, lk-52d7f63b-13ac-49e2-b1e4-8cf053a90004, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0003, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0004, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0005, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0006, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0007, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0012, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0014, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001b, lk-f9011f22-d116-4de8-b33a-c13dc73441b6, lk-f9011f22-d116-4de8-b33a-c13dc73441b7)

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

### eu-tachograph-regulation-165-2014 p-6aabadef603f58ecdcb8b14c (context by lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380001, lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380002, lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380003, lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380004, lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380007, lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd38000a, lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd38000c, lk-52d7f63b-13ac-49e2-b1e4-8cf053a90004, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0003, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0004, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0005, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0006, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0007, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0012, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0014, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001b, lk-f9011f22-d116-4de8-b33a-c13dc73441b6, lk-f9011f22-d116-4de8-b33a-c13dc73441b7)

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

### eu-tachograph-regulation-165-2014 p-405db8705bb88fbe72bb0fce (context by lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380007)

```text
Artikel 13, lid 1, wordt als volgt gewijzigd:
a)
in de punten d), f) en p) worden de woorden „50 km” of „50 km” vervangen door de woorden „100 km”;
b)
de eerste alinea van punt d) wordt vervangen door:
„d)
voertuigen of combinaties van voertuigen met een toegestane maximummasse van ten hoogste 7,5 ton, die worden gebruikt door leveranciers van de universele dienst als gedefinieed in artikel 2, lid 13, van Richtlijn 97/67/EG van het Europees Parlement en de Raad van 15 december 1997 betreffende gemeenschappelijke regels voor de ontwikkeling van de interne markt voor postdiensten in de Gemeenschap en de verbetering van de kwaliteit van de dienst ( *1 ) voor het bezorgen van goederen in het kader van de universele dienst.
```

### eu-tachograph-regulation-165-2014 p-46e1c27b037befa23a7c573e (cited by lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380007)

```text
Artikel 46
Overgangsmaatregelen
Zolang de in deze verordening genoemde uitvoeringshandelingen niet zijn vastgesteld en zij niet voor de uitvoering van deze verordening kunnen worden toegepast, blijven de bepalingen van Verordening (EEG) nr. 3821/85 en in bijlage IB daarvan, als overgangsmaatregel van toepassing, tot de datum waarop de in deze verordening genoemde uitvoeringshandelingen van toepassing worden.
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

### eu-tachograph-regulation-165-2014 p-93c49f6942fd4bcef9ac5fa6 (cited by lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd38000b, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0003)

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

### eu-tachograph-regulation-165-2014 p-37ce49504010cb6081c1cbc4 (cited by lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd38000b, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0003, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0004, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0014)

```text
De bevoegde autoriteiten van de lidstaat van afgifte kunnen een bestuurder ertoe verplichten de bestuurderskaart door een nieuwe te vervangen indien dit noodzakelijk is om aan de toepasselijke technische specificaties te voldoen.
▼B
8.
De lidstaten nemen alle nodige maatregelen om te voorkomen dat bestuurderskaarten worden vervalst.
9.
Dit artikel staat er niet aan in de weg dat een lidstaat een bestuurderskaart afgeeft aan een bestuurder die zijn gewone verblijfplaats heeft in een deel van het grondgebied van die lidstaat waar het Verdrag betreffende de Europese Unie en het Verdrag betreffende de werking van de Europese Unie niet van toepassing zijn, op voorwaarde dat desbetreffende bepalingen van deze verordening in dergelijke gevallen worden toegepast.
```

### eu-tachograph-regulation-165-2014 p-9d59b55bd15f713238df5fbe (cited by lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd38000b, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0004, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0005, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0014)

```text
Artikel 27
Gebruik van bestuurderskaarten
1.
De bestuurderskaart is persoonlijk.
2.
Een bestuurder mag niet meer dan één geldige bestuurderskaart bezitten en mag uitsluitend zijn eigen gepersonaliseerde bestuurderskaart gebruiken. Hij mag geen defecte of verlopen kaart gebruiken.
```

### eu-tachograph-regulation-165-2014 p-25f7eafceac9b6d7f8e22de2 (cited by lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd38000b)

```text
02014R0165 — NL — 31.12.2024 — 003.001
Onderstaande tekst dient louter ter informatie en is juridisch niet bindend. De EU-instellingen zijn niet aansprakelijk voor de inhoud. Alleen de besluiten die zijn gepubliceerd in het Publicatieblad van de Europese Unie (te raadplegen in EUR-Lex) zijn authentiek. Deze officiële versies zijn rechtstreeks toegankelijk via de links in dit document
►B
VERORDENING (EU) Nr. 165/2014 VAN HET EUROPEES PARLEMENT EN VAN DE RAAD
van 4 februari 2014
betreffende tachografen in het wegvervoer, tot intrekking van Verordening (EEG) nr. 3821/85 van de Raad betreffende het controleapparaat in het wegvervoer en tot wijziging van Verordening (EG) nr. 561/2006 van het Europees Parlement en de Raad tot harmonisatie van bepaalde voorschriften van sociale aard voor het wegvervoer
(Voor de EER relevante tekst)
(PB L 060 van 28.2.2014, blz. 1)
Gewijzigd bij:
Publicatieblad
nr.
blz.
datum
►M1
VERORDENING (EU) 2020/1054 VAN HET EUROPEES PARLEMENT EN DE RAAD van 15 juli 2020
L 249
1
31.7.2020
►M2
VERORDENING (EU) 2024/1230 VAN HET EUROPEES PARLEMENT EN DE RAAD van 24 april 2024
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

### eu-tachograph-regulation-165-2014 p-8d39a9e7e6dbd788df7ba00c (cited by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0004, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0005, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0006, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0007, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0012, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0014)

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

### eu-tachograph-regulation-165-2014 p-0af81d151156b3b8cc50725d (cited by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0005, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0006, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0007, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0012)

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

### eu-tachograph-regulation-165-2014 p-9f04403be525c3644a10137e (context by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0006, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0007, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0012)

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

### eu-tachograph-regulation-165-2014 p-5dd9dcbd9d05f24e844b3013 (cited by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001b, lk-f9011f22-d116-4de8-b33a-c13dc73441b6, lk-f9011f22-d116-4de8-b33a-c13dc73441b7)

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

### eu-tachograph-regulation-165-2014 p-d381903e3d2e080597308407 (cited by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001b, lk-f9011f22-d116-4de8-b33a-c13dc73441b7)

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

### eu-tachograph-regulation-165-2014 p-df90a8facb09d087c9dd5b32 (context by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001b)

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

### eu-tachograph-regulation-165-2014 p-81ea1865bb480c5a06a73166 (context by lk-f9011f22-d116-4de8-b33a-c13dc73441b6)

```text
5.
De Commissie stelt door middel van uitvoeringshandelingen de gemeenschappelijke procedures en specificaties voor de in lid 2 bedoelde verbinding vast, waaronder het formaat van de uitgewisselde gegevens, de technische procedures voor elektronische raadpleging van de nationale elektronische registers, de toegangsprocedures en de beveiligingsmechanismen. De uitvoeringshandelingen worden volgens de in artikel 42, lid 3, bedoelde onderzoeksprocedure vastgesteld.
HOOFDSTUK VI
GEBRUIK VAN APPARATUUR
```

### eu-tachograph-regulation-165-2014 p-b2a2f8c2de38ff3dea5fe30b (cited by lk-f9011f22-d116-4de8-b33a-c13dc73441b6, lk-f9011f22-d116-4de8-b33a-c13dc73441b7)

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

