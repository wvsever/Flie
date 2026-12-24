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
  "seconds": 9.6,
  "detail": "run by the remote factory executor at 220400b8f71d5c35511112c2c36055dfb1392805"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.8,
  "detail": "run by the remote factory executor at 220400b8f71d5c35511112c2c36055dfb1392805"
 }
]
```

## lk-b3824891-1ad6-4824-9c25-b5c417771008

- inputSha256: `b0e4102cbcacffc9edaecba02950a43f6a58c7c087b9292d7e2fb691919770db`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-0db8b87f75a395f4ba491d6b (context), employment-contracts-act-1978/p-bd67086c57570ba91f50d38d (cited), employment-contracts-act-1978/p-4e88dd1cc1efc333a5abf3ab (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b3824891-1ad6-4824-9c25-b5c417771008","kind":"reference","title":"End-of-contract and other art. 21 documents may be sent and stored electronically by mutual agreement, with qualified archiving","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-bd67086c57570ba91f50d38d","quote":"In het kader van de individuele arbeidsrelatie tussen de werkgever en werknemer kunnen de documenten bedoeld in artikel 21 van deze wet elektronisch worden verstuurd en opgeslagen."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-bd67086c57570ba91f50d38d","quote":"Het onderlinge akkoord geldt minstens voor het lopende kalenderjaar."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-bd67086c57570ba91f50d38d","quote":"De mededeling in papieren vorm van de in de vorige paragraaf bedoelde documenten gaat in op de eerste dag van de tweede maand die volgt op de in het vorige lid bedoelde kennisgeving."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-bd67086c57570ba91f50d38d","quote":"De verlener van een elektronische archiveringsdienst bezorgt zo snel mogelijk een elektronisch ontvangstbewijs."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-bd67086c57570ba91f50d38d","quote":"<W 2022-10-07/09, art. 8, 105; Inwerkingtreding : 10-11-2022>"}],"actor":{"text":"Employer and employee.","evidenceIds":["e1"]},"action":{"text":"May agree (also electronically) which art. 21 documents are sent and stored electronically; such documents are also sent to an electronic archiving provider, which issues an electronic receipt.","evidenceIds":["e1","e4"]},"timing":[{"text":"The agreement applies at least for the current calendar year; after it, either party may unilaterally return to paper, effective the first day of the second month after notice.","evidenceIds":["e2","e3"]}],"limitations":["Research package rq-db5a08697a82ca50b51bb98d1b9cf0a0; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","Current wording of § 1 from the Act of 7 October 2022, in force 10 November 2022. Same archiving and Book XII conditions as art. 3bis.","Pending change: art. 18 of the Act of 15 January 2018 (various-labour-provisions-act-2018-01-15, passage p-799cfcf5c003805b69cb4a6b) replaces § 3 of art. 3ter (electronic archiving). According to the archived Justel title block of the Act of 3 July 1978 (p-7624e41109c28d34f01f6afb) its start date is not set. This record gives the present wording.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-10","evidenceIds":["e5"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 3ter. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-dc04cf35-9863-4808-8bd2-bf47e087581e

- inputSha256: `137e48d30f2e922c5cf47d53d55bbfdb0253a406a565b3aaabe87a0c2b3af66a`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-6b486450fa2c0652d6ea10fd (context), economic-law-code-2013/p-f7c4804c10787c0c09983f33 (cited), economic-law-code-2013/p-048ca0d4969ab32f1fcc952e (cited), economic-law-code-2013/p-c0466a7265e2ca8d1f77e705 (context), economic-law-code-2013/p-5e31d9180c5f305c5825fb75 (context), economic-law-code-2013/p-9794f1b7686cf48995297390 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-dc04cf35-9863-4808-8bd2-bf47e087581e","kind":"obligation","title":"For an electronically concluded distance contract with a payment obligation, the order button is labelled only 'bestelling met betalingsverplichting' or equivalent; otherwise the consumer is not bound (Code of Economic Law art. VI.46 § 2)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-f7c4804c10787c0c09983f33","quote":"Indien een overeenkomst op afstand die op elektronische wijze wordt gesloten een betalingsverplichting voor de consument inhoudt"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-f7c4804c10787c0c09983f33","quote":"De onderneming ziet erop toe dat de consument bij het plaatsen van zijn bestelling, uitdrukkelijk erkent dat de bestelling een betalingsverplichting inhoudt."},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-f7c4804c10787c0c09983f33","quote":"bestelling met betalingsverplichting"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-f7c4804c10787c0c09983f33","quote":"Indien aan de bepalingen van dit lid niet is voldaan is de consument niet door de overeenkomst of de bestelling gebonden."},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-f7c4804c10787c0c09983f33","quote":"wijst de onderneming de consument op duidelijke en in het oog springende manier en onmiddellijk voordat de consument zijn bestelling plaatst"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-048ca0d4969ab32f1fcc952e","quote":"<W 2026-07-22/06, art. 9, 148; Inwerkingtreding : 27-09-2026>"},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-f7c4804c10787c0c09983f33","quote":"[5 , 16� en 22�]5, genoemde informatie."},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-9794f1b7686cf48995297390","quote":"van meer dan twee jaar die het gehele goed dekt, zonder extra kosten aan de consument aanbiedt en deze informatie ter beschikking stelt van de onderneming, de informatie dat dat goed onder een dergelijke garantie valt"}],"actor":{"text":"An enterprise concluding a distance contract electronically that involves a payment obligation for the consumer.","evidenceIds":["e1"]},"action":{"text":"Draws the consumer's attention, clearly and immediately before the order, to the main characteristics, total price, duration and minimum duration and, where applicable, the producer's commercial durability guarantee of more than two years (art. VI.45 § 1, 22°), and ensures the consumer expressly acknowledges the payment obligation; an order button is labelled only with 'bestelling met betalingsverplichting' or an equivalent unambiguous wording.","evidenceIds":["e2","e3","e5","e7","e8"]},"exceptions":[{"text":"If these requirements are not met, the consumer is not bound by the contract or order.","evidenceIds":["e4"]}],"limitations":["Research package rq-077921129c6531e832feb9dd8bb9659b. The information items referred to (art. VI.45 § 1, 1°, 5°, 15° and 16°) are summarised from the reference, not quoted; item 22° is quoted in part. It applies where the producer offers the consumer the guarantee without extra cost, for the entire good, and makes the information available to the enterprise.","For Flie: if Flie ever lets a private customer accept a quotation online, the acceptance button would need such a label; Flie currently has no such customer-facing acceptance (not verified against the code).","Applies to contracts between an enterprise and a consumer; the definitions of consumer, enterprise and product (art. I.1) and the Book VI definitions (art. I.8) were not re-read in full for this batch, so whether a given customer (for example a private homeowner acting partly for a business) is a consumer is not established.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (copy updated to 4 August 2026, saved 4 December 2026). The passages have no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Current force not certified (research date 8 December 2026).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-27","evidenceIds":["e6"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VI.46. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000b

- inputSha256: `6d3acb2228e7ae554f09481d96ad943836acd5899702f49b9f9cc517602c9a15`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-319a66ef291578190b0e6c61 (context), fire-safety-royal-decree-1994/p-fa76fb3c5407806ed6242a6d (cited), fire-safety-royal-decree-1994/p-27d6753db17f3229c5b9ca96 (context), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (cited), fire-safety-royal-decree-1994/p-611a2d01d1699e8ef3873114 (context), fire-safety-royal-decree-1994/p-f0982cac7c39b2b9cf0c5204 (context), fire-safety-royal-decree-1994/p-0c0fb7880965a83132f48876 (cited), fire-safety-royal-decree-1994/p-fcc659e703cd72986f0939b7 (cited), fire-safety-royal-decree-1994/p-41c512336d42681b83131b97 (context), fire-safety-royal-decree-1994/p-d49c680e04eff7146a085b71 (cited), fire-safety-royal-decree-1994/p-e99e147582f9239107ca3408 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000b","kind":"obligation","title":"Industrial building evacuation routes kept clear","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fa76fb3c5407806ed6242a6d","quote":"De wegen naar die uitgangen worden vrij gehouden. Ze zijn zodanig ingeplant dat de aanwezige personen ongehinderd een veilige plaats kunnen bereiken."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fa76fb3c5407806ed6242a6d","quote":"Elke uitgang of ontruimingsweg kan in geval van brand onmiddellijk gebruikt worden om het gebouw te verlaten of een veilige plaats te bereiken."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;\n- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-82402def7f88840bbc03af64","quote":"geldt dat een gebouw wordt verondersteld eveneens aan bepaalde technische specificaties te voldoen indien dit gebouw aan de overeenstemmende technische specificaties voldoet die van toepassing zijn op een willekeurig gebouw van dezelfde categorie waarvoor de aanvraag voor de bouw later werd ingediend."},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"1.2.1 Deze bijlage is van toepassing op de volgende op te richten gebouwen en de volgende uitbreidingen van bestaande gebouwen, waarvoor de aanvraag voor de bouw wordt ingediend vanaf 15 augustus 2009 :\n1. de industriegebouwen;\n2. uitbreidingen die na realisatie een industriegebouw zijn;"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"1.2.2 Uitgesloten van het toepassingsgebied van deze bijlage zijn echter :"},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"bouwlaag, waarvan de totale oppervlakte kleiner dan of gelijk aan 100 m is;"},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"activiteiten die niet in gebouwen gelegen zijn;"},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"plaats vinden en waarvan de totale oppervlakte van de bouwlagen per compartiment groter is dan 100 m, behalve de delen van industriegebouwen bedoeld in punt 3 van het voormelde punt 1.2.1;"},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"4. de lokalen of delen van gebouwen bedoeld in punt 3 van het punt 0.2.1 van de bijlagen 2, 2/1, 3, 3/1, 4 en 4/1."},{"id":"e12","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"Ingevoegd bij KB 2009-03-01/42, art. 7, 007; Inwerkingtreding : 15-08-2009"},{"id":"e13","sourceId":"fire-safety-royal-decree-1994","passageId":"p-d49c680e04eff7146a085b71","quote":"KB 2016-12-07/20, art. 91, 009; Inwerkingtreding : 01-04-2017"},{"id":"e15","sourceId":"fire-safety-royal-decree-1994","passageId":"p-82402def7f88840bbc03af64","quote":"<KB 2016-12-07/20, art. 2, 009; Inwerkingtreding : 01-04-2017>"},{"id":"e16","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"<KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003>"},{"id":"e17","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fa76fb3c5407806ed6242a6d","quote":"[2 7.2.1]2 De af te leggen weg tot een uitgang wordt beperkt tot de afstand vermeld in Tabel 6."},{"id":"e18","sourceId":"fire-safety-royal-decree-1994","passageId":"p-d49c680e04eff7146a085b71","quote":"(2)<KB 2016-12-07/20, art. 92, 009; Inwerkingtreding : 01-04-2017>"}],"actor":{"text":"Duty-holder not named in the text (the person who designs, builds or operates the industrial building is an inference, not a statutory allocation).","evidenceIds":["e1","e2"]},"action":{"text":"The routes to the exits are kept clear and laid out so that the persons present can reach a safe place unhindered; every exit or evacuation route can be used immediately in a fire to leave the building or reach a safe place (annex 6 point 7.2.1).","evidenceIds":["e1","e2"]},"conditions":[{"text":"Only new buildings and extensions: the annexes apply to buildings to be erected and to extensions of existing buildings, limited to the extension; the basic standards do not apply to existing buildings (royal decree of 7 July 1994, art. 1).","evidenceIds":["e3","e4"]},{"text":"Annex 6 scope (point 1.2.1): industrial buildings to be erected and extensions of existing buildings that are an industrial building once completed, for which the building application is filed from 15 August 2009; also, under the cumulative conditions of point 1.2.1(3), rooms or parts of industrial buildings with non-industrial activities of at most 500 m2 per compartment.","evidenceIds":["e6"]}],"exceptions":[{"text":"Excluded from annex 6 (point 1.2.2): (1) single-storey industrial buildings with a total area of at most 100 m2; (2) industrial installations and activities not located in buildings; (3) parts of industrial buildings without industrial activity whose total storey area per compartment exceeds 100 m2, except the parts of point 1.2.1(3); (4) the rooms or parts of buildings referred to in point 3 of point 0.2.1 of annexes 2, 2/1, 3, 3/1, 4 and 4/1 (those annexes are not archived as text, so what they cover is unknown).","evidenceIds":["e7","e8","e9","e10","e11"]},{"text":"Alternative: a building is presumed to meet a technical specification if it meets the corresponding specification that applies to any building of the same category whose building application was filed later (art. 2, second sentence, in force 1 April 2017).","evidenceIds":["e5"]}],"timing":[{"text":"Annex 6 was inserted by the royal decree of 1 March 2009 (art. 7), in force 15 August 2009, and applies to building applications filed from 15 August 2009; its scope point 1.2 was replaced by the royal decree of 7 December 2016 (art. 91), in force 1 April 2017 (Justel footnotes). The quoted sentences carry no later amendment marker in the archived consolidation; only the point number 7.2.1 does: it comes from the same decree of 7 December 2016 (art. 92), in force 1 April 2017.","evidenceIds":["e6","e12","e13","e17","e18"]}],"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing table images must be consulted in the authentic publication. Not a design certificate.","Annex 1 (terminology, e.g. 'industriegebouw', 'veilige plaats') and annexes 2 to 4/1 are not reproduced in the archived consolidation (images or not included), so defined terms and the rooms excluded by point 1.2.2(4) stay unknown. The archived extraction drops the exponent of 'm2' in points 1.2.1-1.2.2 ('500 m', '100 m'). Regional or municipal rules and the fire service's advice may add requirements; not checked.","Research only. Empty claim arrays do not establish absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-04-01","evidenceIds":["e13","e15","e16"],"note":"Start of the wording quoted in this record. Annex 6 point 1.2 (scope and exclusions) was replaced by the royal decree of 7 December 2016 (art. 91; annex 6, footnote 1), in force 1 April 2017. The quoted sentence of art. 2 has the same start date (art. 2 of the same decree). The quoted parts of art. 1 already had their wording from 4 April 2003. Annex 6 point 7.2.1, or an earlier wording of it, may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4eee22a4-ec53-4c68-9161-a2cb0b29f035

- inputSha256: `8e3ee78c632f5f35d5d3745101aed47d5d14aa64c5565ace46e7c68aa125feae`
- dependencyDigests: `{}`
- passages: flemish-housing-code-government-decree-2021/p-3d6b0d509f8696a2e42d3185 (context), flemish-housing-code-government-decree-2021/p-0f3a6052d2fa7de8b3f4ac99 (cited), flemish-housing-code-government-decree-2021/p-50586b24aecd4a95a3122414 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4eee22a4-ec53-4c68-9161-a2cb0b29f035","kind":"threshold","title":"Besluit Vlaamse Codex Wonen van 2021 art. 5.52 (version from 10 October 2026): for permit-requiring renovation, dismantling and rebuilding the VMSW premium requires compliance with planning rules, the EPB requirements of the Energiebesluit and conditions 7°-14°; for works not requiring a permit it requires among others roof or attic insulation Rd ≥ 4.5 m²K/W, external wall insulation Rd ≥ 3, internal wall insulation R ≥ 2, floor or cellar-ceiling insulation Rd ≥ 2, windows Uw ≤ 1.5 W/m²K (opaque doors UD ≤ 2.0, glass Ug ≤ 1.0, infill panels Up ≤ 1.1) with a trickle vent or equivalent ventilation per living room under NBN D50-001 and no single glazing left in the protected volume, low-temperature emitters rated at 55/45 °C (EN 442, CE-marked) or floor heating with a design flow temperature of at most 45 °C supported by a dimensioning note, insulated distribution pipes, and asbestos removal meeting the ministerial criteria","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-4819b631-7f3c-4896-8dbc-69b6f477665c","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-0f3a6052d2fa7de8b3f4ac99","versionId":"1550867","versionStart":"2026-10-10","quote":"De woonmaatschappij komt in aanmerking voor de premiebedragen, vermeld in artikel 5.51, als voldaan is aan de stedenbouwkundige voorschriften en de EPB-eisen, vermeld in het Energiebesluit van 19 november 2010, en de voorwaarden, vermeld in het tweede lid, 7° tot en met 14°, als het gaat om vergunningsplichtige renovatiewerkzaamheden, ontmanteling en herbouw."},{"id":"e2","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-0f3a6052d2fa7de8b3f4ac99","versionId":"1550867","versionStart":"2026-10-10","quote":"De woonmaatschappij komt in aanmerking voor de premiebedragen, vermeld in artikel 5.51, als, in geval van niet-vergunningsplichtige werkzaamheden, al de volgende voorwaarden vervuld zijn:\n1° de nieuw toegevoegde dak- of zolderisolatie heeft een Rd-waarde van minstens 4,5 m²K/W en voldoet minstens aan de criteria, vermeld in artikel 2, 1°, van het ministerieel besluit van 20 mei 2022;"},{"id":"e3","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-0f3a6052d2fa7de8b3f4ac99","versionId":"1550867","versionStart":"2026-10-10","quote":"3° de nieuw toegevoegde gevelisolatie aan de buitenkant van de buitenmuur heeft een Rd-waarde van minstens 3 m²K/W"},{"id":"e4","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-0f3a6052d2fa7de8b3f4ac99","versionId":"1550867","versionStart":"2026-10-10","quote":"4° de nieuw toegevoegde isolatie aan de binnenkant van een buitenmuur heeft een warmteweerstand van minimaal 2 m²K/W"},{"id":"e5","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-0f3a6052d2fa7de8b3f4ac99","versionId":"1550867","versionStart":"2026-10-10","quote":"5° de nieuw toegevoegde vloerisolatie op volle grond of de nieuw geplaatste isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte heeft een Rd-waarde van minstens 2 m²K/W"},{"id":"e6","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-0f3a6052d2fa7de8b3f4ac99","versionId":"1550867","versionStart":"2026-10-10","quote":"6° de nieuw geplaatste raamsystemen hebben een maximale gemiddelde Uw-waarde 1,5 W/m²K, berekend als een oppervlaktegewogen gemiddelde van alle transparante scheidingsconstructies per woning, met uitzondering van deuren en poorten, lichte gevels, glasbouwstenen en andere scheidingsconstructies dan glas. Voor opake deuren bedraagt de maximale UD-waarde 2,0 W/m²K. Het glas heeft een maximale Ug-waarde van 1,0 W/m²K. De maximale Up-waarde van het ondoorschijnende vulpaneel bedraagt 1,1 W/m²K."},{"id":"e7","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-0f3a6052d2fa7de8b3f4ac99","versionId":"1550867","versionStart":"2026-10-10","quote":"In elk woonlokaal bevindt zich minstens één raamrooster of een gelijkwaardige ventilatievoorziening, conform de ventilatienorm NBN D50-001, tenzij in dat lokaal een andere ventilatievoorziening aanwezig is conform dezelfde norm. Na uitvoering van de werkzaamheden mag in geen van de lokalen van het beschermde volume nog enkele beglazing voorkomen."},{"id":"e8","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-0f3a6052d2fa7de8b3f4ac99","versionId":"1550867","versionStart":"2026-10-10","quote":"8° de warmteverdeelleidingen van het systeem, alsook kleppen, pompen, bochten en alle toebehoren worden geïsoleerd volgens de specificaties van de EPB-regelgeving"},{"id":"e9","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-0f3a6052d2fa7de8b3f4ac99","versionId":"1550867","versionStart":"2026-10-10","quote":"9° de radiatoren en de vloerverwarming zijn geschikt voor gebruik bij lage temperaturen. De verwarmingsemissies van de radiator worden berekend volgens de norm EN 442, bij een temperatuur van 55°/45° C (kamertemperatuur 20°C). De radiator is voorzien van het CE-merkteken. Voor een vloerverwarming bedraagt de ontwerpvertrektemperatuur maximaal 45°C. Een dimensioneringsnota toont aan dat bij het gekozen temperatuurregime de afgifte-elementen in staat zijn om het berekende warmteverlies te compenseren;"},{"id":"e10","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-0f3a6052d2fa7de8b3f4ac99","versionId":"1550867","versionStart":"2026-10-10","quote":"14° de werkzaamheden voor de verwijdering van asbest voldoen aan de criteria, vermeld in artikel 2, 7°, van het ministerieel besluit van 20 mei 2022."},{"id":"e11","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-0f3a6052d2fa7de8b3f4ac99","versionId":"1550867","versionStart":"2026-10-10","quote":"7° de warmtepomp voldoet minstens aan de criteria, vermeld in artikel 3, 2°, van het ministerieel besluit van 20 mei 2022;"}],"actor":{"text":"A social housing company applying for the art. 5.51 premiums; in practice the works are designed and carried out by its contractors.","evidenceIds":["e1","e2"]},"action":{"text":"Meet the planning rules and EPB requirements (permit-requiring works) or the listed minimum technical values (works not requiring a permit) to qualify for the premium.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Permit-requiring renovation, dismantling and rebuilding: planning rules, EPB requirements of the Energiebesluit of 19 November 2010, and conditions 7° to 14° of the second paragraph.","evidenceIds":["e1"]},{"text":"Works not requiring a permit: the insulation, window and ventilation values quoted, each also meeting the criteria of art. 2 of the ministerial decree of 20 May 2022.","evidenceIds":["e2","e3","e4","e5","e6","e7"]},{"text":"Heat pumps meet art. 3, 2° of the ministerial decree of 20 May 2022; distribution pipes, valves, pumps and fittings are insulated to the EPB specifications; low-temperature emitters are sized for 55/45 °C (EN 442, CE mark) or floor heating at most 45 °C, with a dimensioning note.","evidenceIds":["e8","e9","e11"]},{"text":"Asbestos removal meets art. 2, 7° of the ministerial decree of 20 May 2022.","evidenceIds":["e10"]}],"quantities":[{"text":"Rd ≥ 4.5 (roof/attic), Rd ≥ 3 (external wall), R ≥ 2 (internal wall), Rd ≥ 2 (floor/cellar ceiling) m²K/W; Uw ≤ 1.5, UD ≤ 2.0, Ug ≤ 1.0, Up ≤ 1.1 W/m²K; 55/45 °C at 20 °C room temperature; floor heating ≤ 45 °C.","evidenceIds":["e2","e3","e4","e5","e6","e9"]}],"limitations":["Besluit Vlaamse Codex Wonen van 2021 (Flemish Government decree of 11 September 2020), Codex Vlaanderen consolidation archived with SHA-256 01d95548…; art. 5.52 is quoted in its version from 10 October 2026 (version ID 1550867). Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The premium is granted by the VMSW to social housing companies (woonmaatschappijen) for social rental dwellings and student-room units (basiskoten) they own; it is not a premium for private customers. A contractor is concerned only as the party that carries out, invoices and documents the works. Flie never applies for this premium, computes its amount or tells anyone that works qualify.","The ministerial decrees of 20 May 2022 and 23 May 2022 referred to for the detailed criteria (and conditions 2°, 10°-13° not quoted here) were not read; the quoted values are minimums in this decree only.","Relevance for Flie: a contractor's quotation or work order on such a project may need to state the Rd, Uw/Ug/Up values, brands and types (see art. 5.54, documents after completion). Flie could let the office record these values as the company's own data; it must not judge whether a product meets them.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-10-10","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"],"note":"Start of the archived Codex Vlaanderen version of Art. 5.52, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-01031a80-0899-48e5-b5a6-2344465e2231

- inputSha256: `46acdf9ffc7f90e85b5119c0c322523c600752e4d92fa588000a452e07c651a3`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-eaf762d50b8054626a1a598c (context), flemish-vlarem-ii-1995/p-12d5ea81176ccf5cd56f1719 (cited), flemish-vlarem-ii-1995/p-baa7246814e9a438595fa3b9 (context), flemish-vlarem-ii-1995/p-f9fb10f1e3e08219f3e41c81 (context), flemish-vlarem-ii-1995/p-3635f90ffdd36990cb507b64 (cited), flemish-vlarem-ii-1995/p-deeabd71f8da32adc8be24fc (cited), flemish-vlarem-ii-1995/p-4a2fc2b0a87252a938eb9ad4 (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-a9bf651e42ad60929745d4da (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c91c23bcbc4e1b8c95d727cb (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-f6349bf9bb4aa7fb25ab0519 (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c9055f4e3e0f69fb42ba29a5 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-432deb3289d9f7977a22b3e8 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-7b65af48da4eb66b8d6bf2f2 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-ee0fe76b5c0553a5cfea86c9 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-1da3ef29fe149a95025b832b (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-eebc543041c06a7aaa448dce (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-58d80095f69d3ade95b76b0f (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-318b775b2aa503d04fa0bc85 (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-6e4c1f719cad6ac34098fec2 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-090402b9f017dd6a114719f9 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-bc6b5010c6c7ee9f0b1fbd9f (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-99af0f63985e75c76f06a3d9 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-3c68745423407e82addf1f99 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-df2e302690badd3223af614f (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-c70776abac14429e019c3f23 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-eed427ed5e2544b3dfa33cc1 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-7cb7485f37cde7f4bcd2e88d (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-218c7035ec8812b27da51f98 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-0cf6c5c187c96d9be2606f9c (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-981413ab8d99dbfcf43acfdd (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-dfcae8c1ac2cec15bba1487f (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-9459217f05780092264fd9a3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-01031a80-0899-48e5-b5a6-2344465e2231","kind":"prohibition","title":"VLAREM II art. 5.6.1.1.5 § 2, 2° (version from 1 June 2015), stores of flammable liquids (rubric 6.4, section 5.6.1): smoking is prohibited in rooms where flammable liquids are stored, and the ban is posted in clearly legible letters or with regulatory pictograms on the outside of the access doors and inside the rooms, unless the 'no smoking' pictogram is posted at the company entrance and the fire and smoking ban applies to the whole company","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-12d5ea81176ccf5cd56f1719","versionStart":"2015-06-01","quote":"§2. In de lokalen waar brandbare vloeistoffen worden opgeslagen:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-12d5ea81176ccf5cd56f1719","versionStart":"2015-06-01","quote":"2° is het verboden te roken; dit rookverbod wordt in goed leesbare letters of met reglementaire pictogrammen op de buitenwand van de toegangsdeuren en binnen de lokalen aangeplakt;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-12d5ea81176ccf5cd56f1719","versionStart":"2015-06-01","quote":"de verplichting tot het aanbrengen van het voorgeschreven pictogram \"rookverbod\" is niet van toepassing als dit pictogram is aangebracht bij de ingang van het bedrijf en als dit vuur- en rookverbod geldt voor het hele bedrijf;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3635f90ffdd36990cb507b64","versionStart":"2015-06-01","quote":"§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4a2fc2b0a87252a938eb9ad4","versionStart":"2015-06-01","quote":"ART. 5.6.1.1.5. (vanaf 2015-06-01)"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-deeabd71f8da32adc8be24fc","versionStart":"2015-06-01","quote":"De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit."},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-c91c23bcbc4e1b8c95d727cb","versionId":"1553163","versionStart":"2026-11-03","quote":"6.4. | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:\n| 1° | | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | | | | 3\n| 2° | | meer dan 50.000 l tot en met 5.000.000 l | | | | | 2 | | | | A*"},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-f6349bf9bb4aa7fb25ab0519","versionId":"1553163","versionStart":"2026-11-03","quote":"| 3° | | meer dan 5.000.000 l | | | | | 1 | | B | M2 | B*"},{"id":"e9","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7b65af48da4eb66b8d6bf2f2","versionId":"1533300","versionStart":"2026-12-12","quote":"1° brandbare vloeistoffen : de vloeistoffen die op basis van de etikettering niet gekenmerkt zijn door een gevarenpictogram volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C, of de vloeibare brandstoffen die op basis van de etikettering niet gekenmerkt zijn door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C;"},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-628a88590184136c92f453f6","versionId":"1553166","versionStart":"2026-11-03","quote":"Voor de subrubricering van vloeibare brandstoffen moet evenwel uitsluitend met het gevarenpictogram GHS02 rekening gehouden worden. Vloeibare brandstoffen die niet gekenmerkt worden door gevarenpictogram GHS02, worden ingedeeld in rubriek 6.4 in plaats van in rubriek 17.3."},{"id":"e11","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-58d80095f69d3ade95b76b0f","versionId":"1533300","versionStart":"2026-12-12","quote":"Deze zijn thematisch gerangschikt in functie van de betrokken tekstonderdelen, maar zijn - behoudens afwijkende bepaling - eveneens van toepassing op dezelfde termen en begrippen in andere tekstonderdelen."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn"},{"id":"e13","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-090402b9f017dd6a114719f9","quote":"In hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 17 januari 2014, wordt een hoofdstuk 5.6, dat bestaat uit artikel 5.6.1.1.1 tot en met 5.6.2.3.8, ingevoegd, vanaf 1 juni 2015, dat luidt als volgt:"},{"id":"e14","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-3c68745423407e82addf1f99","quote":"2° is het verboden te roken; dit rookverbod wordt in goed leesbare letters of met reglementaire pictogrammen op de buitenwand van de toegangsdeuren en binnen de lokalen aangeplakt;"},{"id":"e15","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-eed427ed5e2544b3dfa33cc1","quote":"3° er worden vanaf 1 juni 2015 een punt 101° tot en met 108° toegevoegd, die luiden als volgt:"},{"id":"e16","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-7cb7485f37cde7f4bcd2e88d","quote":"104° “brandbare vloeistoffen”:\nvloeistoffen op basis van etikettering niet gekenmerkt door een gevarenpictogram volgens de CLP-verordening met een vlampunt hoger dan 60 °C tot en met 250 °C of vloeibare brandstoffen op basis van etikettering niet gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt hoger dan 60 °C tot en met 250 °C."},{"id":"e17","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-981413ab8d99dbfcf43acfdd","quote":"6° in rubriek 6 worden vanaf 1 juni 2015 de volgende wijzigingen aangebracht:"},{"id":"e18","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-dfcae8c1ac2cec15bba1487f","quote":"6.4. | Opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:"}],"actor":{"text":"Anyone in a room where flammable liquids are stored in a rubric 6.4 store (smoking ban); the operator for posting the ban (the posting sentence is passive; the operator is the addressee by context).","evidenceIds":["e1","e2","e4"]},"action":{"text":"Do not smoke in the room; post the smoking ban in clearly legible letters or with regulatory pictograms on the outside of the access doors and inside the rooms.","evidenceIds":["e2"]},"conditions":[{"text":"Rooms ('lokalen') where flammable liquids are stored.","evidenceIds":["e1"]},{"text":"Scope: section 5.6.1 applies to stores of flammable liquids classified in rubric 6.4 (art. 5.6.1.1.1 § 1).","evidenceIds":["e4"]},{"text":"Rubric 6.4 covers stores of 'brandbare vloeistoffen': liquids not labelled with a CLP hazard pictogram, and liquid fuels not labelled with GHS02, with a flash point above 60 °C up to 250 °C (art. 1.1.2, version from 12 December 2026). Liquid fuels labelled GHS02 are classified under rubric 17.3 instead and follow chapter 5.17.","evidenceIds":["e9","e10","e11"]}],"exceptions":[{"text":"The posting duty for the 'no smoking' pictogram does not apply if the pictogram is posted at the company entrance and the fire and smoking ban applies to the whole company; the smoking ban itself remains.","evidenceIds":["e3"]},{"text":"Art. 5.6.1.1.1 § 2: short-term storage linked to transport (road, rail, water or air, including loading, unloading and transfer in ports, on quays or at railway yards) is not subject to VLAREM II, except stores there intended for regularly storing such liquids for a short time.","evidenceIds":["e6"]}],"timing":[{"text":"Article version from 1 June 2015.","evidenceIds":["e5"]},{"text":"Existing storage: under art. 3.2.3.3 (version from 5 September 2016), where current permit conditions were less strict on adaptation to the CLP Regulation, existing storage of dangerous products and flammable liquids had to meet the stricter rules from 1 June 2016 (art. 5.6.1.1.5 is not among the provisions deferred to 1 June 2018). Both dates have passed.","evidenceIds":["e12"]}],"quantities":[{"text":"Rubric 6.4 classes by total storage capacity: 200 l up to 50,000 l class 3 (except joint storage of less than 5 tonnes of gas oil, diesel, light heating oil and similar fuels serving a building used mainly as a dwelling); more than 50,000 l up to 5,000,000 l class 2; more than 5,000,000 l class 1.","evidenceIds":["e7","e8"]}],"limitations":["Force: Codex Vlaanderen's consolidation of 9 December 2026 shows art. 5.6.1.1.1 and art. 5.6.1.1.5 in the versions from 1 June 2015 as current, with no later or announced version; the Official Gazette texts of amending decrees were not read. Annex 1 is quoted in the version from 3 November 2026 (Codex article versions 1553163 and 1553166); art. 1.1.2 in the version from 12 December 2026 (version 1533300), which reads the same as the earlier versions for these definitions. The art. 1.1.2 heading names chapters 4.1, 5.17 and 6.5 and sections 5.6.2 and 5.6.3 but not section 5.6.1; reading it as the definition for rubric 6.4 rests on the rubric 17 note that sends liquid fuels without GHS02 to rubric 6.4.","Which rubric a stored fuel falls under depends on its label and flash point, which Flie does not know; whether a particular depot, yard or site store is classified is not concluded here. The federal Codex on well-being at work has its own rules on flammable-liquid stores (see lk-35414f01, lk-6dde8eeb, lk-f80c5fb1); how both apply together was not examined.","For Flie: no worker-screen rule; an office checklist for the company's own store could mention the sign.","Above-ground tanks, open question: art. 5.6.1.3.17 § 2 (existing tanks) and art. 5.6.1.3.18 §§ 1-2 (tanks first classified in rubric 6.4 from 1 June 2015, and their replacements) disapply the 'afstands- en verbodsregels' (distance and prohibition rules). The text does not say whether that covers this smoking ban or only bans on siting. Do not conclude from this record that the ban does or does not apply to a room with such tanks.","Split from the compound record lk-1c56c10c-1a84-4bcf-b455-712f2840d74d, which joined independently amendable rules of art. 5.6.1.1.5 §§ 2 to 4; this record states only the smoking ban in storage rooms with its posting duty and the company-entrance exception (§ 2, 2°). The section scope and its transport exclusion (art. 5.6.1.1.1) and the art. 3.2.3.3 transition come from the binding text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-1c56c10c-1a84-4bcf-b455-712f2840d74d","evidenceIds":["e2","e3"],"note":"Smoking part of the compound record. e1, e2, e3, e4, e5, e7, e8, e9, e10, e11 repeat the original's e1, e3, e4, e9, e8, e10, e11, e12, e13, e16."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e5","e13","e14","e15","e16","e17","e18"],"note":"Art. 5.6.1.1.5 stands in the quoted version from 1 June 2015 (e5); the Flemish Government decree of 16 May 2014 inserted chapter 5.6 from that date (e13) and holds the quoted rule in the same wording (e14). From the same date it added the definition of flammable liquids (e15, e16) and rubric 6.4 (e17, e18), with the same substance as stated here. The later version starts of 3 November and 12 December 2026 belong only to the archived versions of the classification list and of art. 1.1.2. For existing storage with less strict running conditions the stricter rules applied from 1 June 2016 (art. 3.2.3.3, see timing)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-16e677a0-7214-4132-b257-1fd1745abfbd

- inputSha256: `6af78fac7ae3903d933c157eb2834e9a68481b5a9396cc29d7162e438478ce4a`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-fb9d2ac2e18bdd79802a42e4 (context), flemish-vlarem-ii-1995/p-32a956e5f9a96d92793b5555 (cited), flemish-vlarem-ii-1995/p-313e72fbca6825a3a6c88a65 (cited), flemish-vlarem-ii-1995/p-be700103fc8829b8136b1ea3 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-d0fb4313ed41f1982917feb9 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-82098393bc33fb962bb40abc (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-320a489a5918e8f01b126bcd (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-11e6d3ad90ad7e477984f0f7 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-817670bd7e2c3b9626974007 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-dddbcca248128e1c23532fbe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-16e677a0-7214-4132-b257-1fd1745abfbd","kind":"threshold","title":"VLAREM II annex 1, classification list, rubric 2.1.1 (version from 3 November 2026): storage of waste not linked to waste processing is class 2 up to 100 tonnes and class 1 above (coordinator B, the class 1 row also M2); storage of mixed waste, waste mixtures and hazardous waste is class 1; capacities of the same rubric within one environmental-technical unit are added up; not for animal by-products or vehicle wrecks, and not for temporary storage at the place of production (for a contractor its operating seat) or at one seat for the same person's seats, for an organised regular removal (rubric 2 title exceptions)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-32a956e5f9a96d92793b5555","versionStart":"2026-11-03","quote":"Art. Rubriek 1 tot 2.3.4.1. (vanaf 2026-11-03)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-313e72fbca6825a3a6c88a65","versionStart":"2026-11-03","quote":"Als de exploitant in dezelfde milieutechnische eenheid verscheidene activiteiten van dezelfde rubriek verricht, worden de capaciteiten van de activiteiten bij elkaar opgeteld."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-313e72fbca6825a3a6c88a65","versionStart":"2026-11-03","quote":"Opslagcapaciteit: waar opslagcapaciteit wordt gebruikt, wordt de som bedoeld van alle capaciteiten voor opslag van de verschillende soorten afvalstoffen (bijvoorbeeld de gerecupereerde afvalstoffen, de restfracties)."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-313e72fbca6825a3a6c88a65","versionStart":"2026-11-03","quote":"2.1. | opslag en overslag van afvalstoffen opmerking: De opslag en overslag van dierlijke bijproducten die worden beschouwd als afvalstoffen als vermeld in het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, zijn ingedeeld onder de subrubriek 2.2.4 en vallen niet onder deze subrubriek 2.1. De opslag en overslag van voertuigwrakken zijn ingedeeld onder de subrubriek 2.2.2.d) en vallen niet onder deze subrubriek 2.1."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-313e72fbca6825a3a6c88a65","versionStart":"2026-11-03","quote":"2.1.1. | opslag van afvalstoffen die niet aan de verwerking van afvalstoffen verbonden zijn\na) andere afvalstoffen dan de afvalstoffen, vermeld in b)\n| 1° | maximaal 100 ton | 2 | O,T | B | | A\n| 2° | meer dan 100 ton | 1 | O,T | B | M2 | A\nb) | al dan niet een combinatie van de opslag van gemengde afvalstoffen (een lading afvalstoffen die bestaat uit duidelijk verschillende, identificeerbare afvalstoffen die volgens de geldende sorteerregels gezamenlijk ingezameld mogen worden. Ze moeten nog verder gesorteerd worden voor ze definitief verwerkt kunnen worden), mengsels van afvalstoffen (een lading afvalstoffen die bestaat uit duidelijk verschillende, identificeerbare afvalstoffen die in strijd met de geldende sorteerregels zijn samengevoegd of ingezameld) en gevaarlijke afvalstoffen | 1 | O,T | B | M2 | A"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-313e72fbca6825a3a6c88a65","versionStart":"2026-11-03","quote":"uitzonderingen: De volgende inrichtingen of activiteiten maken onder de vermelde voorwaarden deel uit van de inzameling- en transportketen van afvalstoffen. Ze zijn, tenzij anders bepaald in deze bijlage, geen inrichtingen of activiteiten voor de verwerking van afvalstoffen of handelingen die aan de verwerking van afvalstoffen voorafgaan:"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-313e72fbca6825a3a6c88a65","versionStart":"2026-11-03","quote":"2. de voorlopige opslag en het sorteren van afvalstoffen op hun plaats van productie, als de opslag en het sorteren gebeuren in functie van een georganiseerde regelmatige afvoer van de afvalstoffen. Als de producent van de afvalstoffen zijn normale bedrijfsactiviteit op externe locaties uitoefent, wordt voor toepassing van deze bepaling de exploitatiezetel of bedrijfszetel van de producent beschouwd als de plaats waar de afvalstoffen zijn geproduceerd;"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-313e72fbca6825a3a6c88a65","versionStart":"2026-11-03","quote":"3. de voorlopige opslag en het sorteren, op een exploitatiezetel, van bedrijfsafvalstoffen die afkomstig zijn van verschillende exploitatiezetels van dezelfde natuurlijke persoon of rechtspersoon, als de opslag en sortering gebeuren in functie van een georganiseerde regelmatige afvoer van de afvalstoffen. Deze uitzondering geldt evenwel niet voor afvalstoffen die beheerd of geproduceerd worden door verwerkers van afvalstoffen of door inzamelaars, afvalstoffenhandelaars of -makelaars."},{"id":"e9","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-82098393bc33fb962bb40abc","versionStart":"2026-11-03","quote":"Een aanvraag van een omgevingsvergunning of een melding over rubriek van de indelingslijst, vermeld in artikel 41 van dit besluit, die ingediend is voor de datum van de inwerkingtreding van dit besluit, wordt behandeld en er wordt over beslist op basis van de indelingslijst die opgenomen is in bijlage 1 bij het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, zoals van kracht op de dag waarop de aanvraag of melding is ingediend."},{"id":"e10","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-817670bd7e2c3b9626974007","versionStart":"2026-11-03","quote":"7° in rubriek 2.1.1, a), 2°, en b), wordt aan kolom 6 de code “M2” toegevoegd;"}],"actor":{"text":"The operator of an installation storing waste that is not linked to waste processing and is not covered by the rubric 2 title exceptions (for example a collector's or dealer's depot, or storage not serving an organised regular removal).","evidenceIds":["e5"]},"action":{"text":"Classifies the storage under rubric 2.1.1 by waste type and storage capacity, adding capacities of the same rubric within the environmental-technical unit.","evidenceIds":["e2","e5"]},"conditions":[{"text":"Other waste than that of b): up to 100 tonnes class 2, more than 100 tonnes class 1; both rows carry coordinator B, the class 1 row also M2.","evidenceIds":["e5"]},{"text":"Mixed waste, waste mixtures and hazardous waste, alone or combined (b), with the definitions of mixed waste and waste mixtures given in the row): class 1 with coordinator B and M2.","evidenceIds":["e5"]},{"text":"Capacities of the same rubric within one environmental-technical unit are added up; storage capacity means the sum of all capacities for storing the different kinds of waste.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"Rubric 2 title exceptions (unless the annex provides otherwise): temporary storage and sorting of waste at its place of production for an organised regular removal is part of the collection and transport chain and not a waste-processing installation; for a producer whose normal business activity is carried out at external locations (such as a contractor), its operating seat or head office counts as the place of production.","evidenceIds":["e6","e7"]},{"text":"Also excepted: temporary storage and sorting, at one operating seat, of business waste from several operating seats of the same natural or legal person, for an organised regular removal; this exception does not apply to waste managed or produced by waste processors, collectors, waste dealers or brokers.","evidenceIds":["e6","e8"]},{"text":"Storage of animal by-products that are waste falls under subrubric 2.2.4 and storage of vehicle wrecks under 2.2.2 d), not under 2.1.","evidenceIds":["e4"]}],"timing":[{"text":"Rubric block in its version from 3 November 2026.","evidenceIds":["e1"]}],"quantities":[{"text":"Threshold of 100 tonnes storage capacity for other waste.","evidenceIds":["e5"]}],"limitations":["Split in LR5 from lk-cdb4c753-d822-49eb-856c-689ebf9df9ff; passages: p-313e72fbca6825a3a6c88a65 (rubric 2 heading, title exceptions and rubric 2.1), p-32a956e5f9a96d92793b5555 (block header).","Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); the rubric block is headed 'Art. Rubriek 1 tot 2.3.4.1. (vanaf 2026-11-03)'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The classification list (annex 1 to VLAREM II, 'BIJLAGE 1. INDELINGSLIJST') is extracted as table rows separated by '|' (rubric | description | class | remarks | coordinator | environmental management system | VLAREBO); the passage index mechanically labels these rows 'Art. 5.59.1.2 §3', which is an extraction artefact and not the legal locator. Empty cells and row breaks were read from the extraction and must be checked in the authentic annex.","Whether a classified installation of class 1 or 2 needs an environmental permit and one of class 3 a notification follows from the decree of 25 April 2014 and DABM, not from this passage; the class shown here is not by itself proof of permit status, and an existing permit may set other conditions.","The title exceptions are also proposed on the separate annex-1 source in lk-d6c12e1c-9674-46c8-829e-599379e9cec3; what counts as an 'organised regular removal' is not settled by the text. Flie must not decide that a yard is or is not classified.","Transitional rules: the rubric block itself has none. Art. 74 of the amending decree of 1 October 2026 covers applications and notifications filed before it entered into force (see the transitional rule under legalValidity). Whether an existing permit keeps an earlier classification was not established.","Split from the compound record lk-cdb4c753-d822-49eb-856c-689ebf9df9ff, which joined two separately amendable rubrics (2.1.1 and 2.1.2) and omitted the rubric 2 title exceptions; this record states rubric 2.1.1 with the summation rule, the 2.1 exclusions and the title exceptions 2 and 3 quoted from the rubric 2 heading.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-cdb4c753-d822-49eb-856c-689ebf9df9ff","evidenceIds":["e5"],"note":"Atomic successor: rubric 2.1.1 (storage not linked to processing)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"],"note":"Start of the archived Codex Vlaanderen version of annex 1 (classification list), block \"Rubriek 1 tot 2.3.4.1\", which holds rubric 2.1.1; \"Art. 5.59.1.2\" is only the mechanical label of the passage index. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24","transitional":[{"text":"Art. 74 of the Flemish Government decree of 1 October 2026: a permit application or notification about a rubric changed by art. 41 of that decree, filed before the decree entered into force, is handled and decided under the classification list as in force on the day of filing. Art. 41 changed rubric 2.1.1 by adding code M2 to the class 1 rows.","evidenceIds":["e9","e10"]}]}}
```

## lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9

- inputSha256: `a6bdc50387d2730d82654fa61cdf9cdeb4c66c025c6fe8b0ae43441123c53883`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-8a16eb178b88f5a202741afe (context), flemish-vlarem-ii-1995/p-6b334ae5b20e77d351934b0b (cited), flemish-vlarem-ii-1995/p-77878aa4724510438b539c7d (cited), flemish-vlarem-ii-1995/p-5ef71edd6efdaf71a703d209 (context), flemish-vlarem-ii-1995/p-6d0405dc37baf452d0f5039f (context), flemish-vlarem-ii-1995/p-bed215324516fc36b4f4ceb3 (cited), flemish-vlarem-ii-1995/p-aacda7fe0e35fb1c8d864038 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9","kind":"obligation","title":"VLAREM II art. 5.17.4.1.16, first subparagraph 6°, and second to fourth subparagraphs (stores of dangerous liquids, version from 1 January 2025): the tanker standing place, grouped filling and emptying points and dispenser filling zones lie on the installation's own site, are load-bearing, resistant to the liquids and fire-resistant for group 1 or 2 liquids, with a fixed, marked liquid-tight zone of at least 8 m² under the tanker pumps and connections when filling fixed tanks, a fully liquid-tight standing place when filling tankers, liquid-tight dispenser zones and drainage to a collection system; for group 1 liquids these areas are in the open air or under a canopy with no pits, crawl spaces or rooms beneath; the permit may allow equivalents, 6° does not apply to heating-only storage or class 3 group 2 stores, and tanks permitted before 1 January 2025 keep the former fire-resistance conditions","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6b334ae5b20e77d351934b0b","versionStart":"2025-01-01","quote":"ART. 5.17.4.1.16. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6b334ae5b20e77d351934b0b","versionStart":"2025-01-01","quote":"6° de standplaats van de tankwagen of -wagon, de zones waar de vul- en lospunten van de vaste houders gegroepeerd zijn, en de vulzones bij de verdeelinstallatie bevinden zich altijd op het terrein van de inrichting, zijn voldoende draagkrachtig, bestand tegen de vloeistoffen die er verladen worden, en brandbestendig in geval van verlading van gevaarlijke vloeistoffen van groep 1 of groep 2. Om gelekte vloeistoffen te kunnen opvangen en afvoeren, en brandverspreiding tegen te gaan, zijn de voormelde zones op de volgende wijze uitgerust:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6b334ae5b20e77d351934b0b","versionStart":"2025-01-01","quote":"a) de standplaats van de tankwagen of -wagon voor het vullen van de vaste houders is uitgerust met een vaste vloeistofdichte zone van minimaal 8 m² waarboven de pompen van de tankwagen of -wagon en de aansluitingen tussen de tankwagen of -wagon en de leidingen naar de vul- en lospunten zich moeten bevinden. De voormelde vaste vloeistofdichte zone wordt duidelijk en onuitwisbaar gemarkeerd, behalve als de volledige standplaats van de tankwagen of -wagon vloeistofdicht is ingericht. De zone is voorzien van de nodige hellingen en eventueel opstaande randen, zodat alle gelekte vloeistoffen afvloeien naar een opvangsysteem, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6b334ae5b20e77d351934b0b","versionStart":"2025-01-01","quote":"b) de volledige standplaats van de tankwagen of -wagon voor het vullen van de tankwagen of -wagon is uitgerust met een vaste vloeistofdichte zone. De voormelde zone is voorzien van de nodige hellingen en eventueel opstaande randen, zodat alle gelekte vloeistoffen afvloeien naar een opvangsysteem, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6b334ae5b20e77d351934b0b","versionStart":"2025-01-01","quote":"e) de vulzones bij de verdeelinstallatie zijn vloeistofdicht uitgevoerd;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6b334ae5b20e77d351934b0b","versionStart":"2025-01-01","quote":"f) de opgevangen vloeistoffen worden verwijderd conform de reglementaire bepalingen, inzonderheid inzake de verwijdering van afvalstoffen;"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6b334ae5b20e77d351934b0b","versionStart":"2025-01-01","quote":"Voor gevaarlijke vloeistoffen van groep 1 bevinden de standplaats van de tankwagen of -wagon en de zones waar de vul- en lospunten van de vaste houders gegroepeerd zijn, en de vulzones bij de verdeelinstallatie zich steeds in open lucht of onder een luifel."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6b334ae5b20e77d351934b0b","versionStart":"2025-01-01","quote":"Onder de voormelde standplaats en zones mogen geen groeven, kruipkelders of lokalen worden ingericht. In geval van weegbruggen worden doeltreffende voorzieningen aangebracht om de verspreiding van lekken te begrenzen en om explosiegevaar te voorkomen"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-77878aa4724510438b539c7d","versionStart":"2025-01-01","quote":"In afwijking van het eerste lid, 6°, kunnen gelijkwaardige voorzieningen of maatregelen in de omgevingsvergunning worden toegelaten."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-77878aa4724510438b539c7d","versionStart":"2025-01-01","quote":"Het eerste lid, 6°, is niet van toepassing op:\n1° opslagplaatsen die uitsluitend bestemd zijn voor de verwarming van gebouwen;\n2° opslagplaatsen van gevaarlijke vloeistoffen van groep 2 die in klasse 3 zijn ingedeeld."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-77878aa4724510438b539c7d","versionStart":"2025-01-01","quote":"Voor vaste houders waarvoor de opslag van gevaarlijke vloeistoffen van groep 1 of groep 2 vergund is vóór 1 januari 2025, en nog altijd vergund is, zijn de strengere voorwaarden, vermeld in het eerste lid, 6°, voor de brandbestendigheid van de standplaats van de tankwagen of -wagon, de zones waar de vul- en lospunten van de vaste houders gegroepeerd zijn, en de vulzones bij de verdeelinstallatie niet van toepassing. De voormelde houders blijven, zonder afbreuk te doen aan de bijzondere voorwaarden, voldoen aan de voormelde sectorale voorwaarden zoals die golden vóór 1 januari 2025."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6b334ae5b20e77d351934b0b","versionStart":"2025-01-01","quote":"c) als de vul- en lospunten van de vaste houders zich buiten de inkuiping en buiten de vaste vloeistofdichte zone bevinden, is de zone rond die punten voorzien van een vaste vloeistofdichte voorziening;"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6b334ae5b20e77d351934b0b","versionStart":"2025-01-01","quote":"d) eventuele koppelingen van leidingen tussen de tankwagen of -wagon en de vul- en lospunten zijn voorzien van een vloeistofdichte voorziening, wanneer deze zich buiten de inkuiping en buiten de vaste vloeistofdichte zone bevinden;"},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bed215324516fc36b4f4ceb3","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6b334ae5b20e77d351934b0b","versionStart":"2025-01-01","quote":"ART. 5.17.4.1.16. (vanaf 2025-01-01)"},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bed215324516fc36b4f4ceb3","versionStart":"2015-06-01","quote":"ART. 5.17.4.1.1. (vanaf 2015-06-01)"},{"id":"e17","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6b334ae5b20e77d351934b0b","versionStart":"2025-01-01","quote":"g) naargelang de eigenschappen van de opgeslagen producten en de manier en frequentie van verladen, bepaalt de exploitant de capaciteit en inrichting van het opvangsysteem, en treft de exploitant de nodige bijkomende maatregelen ter bescherming van mens en milieu, rekening houdend met de bepalingen van bijlage 5.17.7, die bij dit besluit is gevoegd."}],"actor":{"text":"Operator of a classified store of dangerous liquids with a tanker standing place, grouped filling and emptying points or a dispensing installation.","evidenceIds":["e2","e14"]},"action":{"text":"Keeps the tanker standing place, grouped filling and emptying points and dispenser filling zones on the installation's own site, sufficiently load-bearing, resistant to the liquids handled and fire-resistant for group 1 or 2 liquids, and equips them to collect and drain leaked liquids.","evidenceIds":["e2"]},"conditions":[{"text":"Filling fixed tanks: a fixed liquid-tight zone of at least 8 m² under the tanker's pumps and connections, clearly and indelibly marked unless the whole standing place is liquid-tight, sloped or kerbed so all leaks run to a collection system under annex 5.17.7.","evidenceIds":["e3"]},{"text":"Filling tank vehicles: the whole standing place is a fixed liquid-tight zone draining to a collection system.","evidenceIds":["e4"]},{"text":"Dispenser filling zones are liquid-tight; collected liquids are disposed of under the waste rules.","evidenceIds":["e5","e6"]},{"text":"Group 1 liquids: the standing place, the grouped filling and emptying points and the dispenser filling zones are in the open air or under a canopy; no pits, crawl spaces or rooms may be built beneath them, and weighbridges get measures against leak spread and explosion risk.","evidenceIds":["e7","e8"]},{"text":"Filling and emptying points of the fixed tanks that lie outside the bund and outside the fixed liquid-tight zone have a fixed liquid-tight provision around them (point c); any pipe couplings between the tanker and those points that lie outside the bund and outside that zone have a liquid-tight provision (point d).","evidenceIds":["e12","e13"]},{"text":"The operator sets the capacity and layout of the collection system according to the properties of the stored products and the manner and frequency of transfer, and takes the necessary additional measures to protect people and the environment, taking annex 5.17.7 into account (point g).","evidenceIds":["e17"]}],"exceptions":[{"text":"The environmental permit may allow equivalent facilities or measures.","evidenceIds":["e9"]},{"text":"Point 6° does not apply to storage intended exclusively for heating buildings or to class 3 stores of group 2 dangerous liquids.","evidenceIds":["e10"]},{"text":"Fixed tanks permitted for group 1 or 2 liquids before 1 January 2025 and still permitted are not subject to the stricter fire-resistance conditions and keep meeting the sectoral conditions as they applied before that date.","evidenceIds":["e11"]}],"timing":[{"text":"Article version from 1 January 2025.","evidenceIds":["e1"]}],"quantities":[{"text":"Liquid-tight zone of at least 8 m².","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 5.17.4.1.16 is shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Section 5.17.4 applies to stores of dangerous liquids classified under rubric 17 (scope in art. 5.17.4.1.1, see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4); subsection 5.17.4.2 covers underground tanks and 5.17.4.3 above-ground tanks. Groups 1, 2 and 3 of dangerous liquids are defined in art. 1.1.2, which was not re-read; whether a given tank is classified, and in which class, was not verified.","Annex 5.17.7 part 3 on hydrocarbon separators and other collection systems is covered by separate propositions. The comparable rule for flammable liquids (art. 5.6.1.1.10, 6°) is lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a.","Relevant to contractors who build or pave fuel-filling areas at depots: the text sets outcomes (liquid-tight, sloped, collection), not a construction method.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e15","e16"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 5.17.4.1.16, Art. 5.17.4.1.1. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3838cabb-89b5-4db1-84d9-0f97d9e12e50

- inputSha256: `e3afe68afa6ccb2f9293df50f7dc885fa330249a8716cc663d7e4926eddc40e1`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ad2057b3fb29f367f1e29850 (context), flemish-vlarem-ii-1995/p-fd31c82a7a5c35d1e4e534e7 (cited), flemish-vlarem-ii-1995/p-da22ed0b9544e428d3702f4d (cited), flemish-vlarem-ii-1995/p-898beabcb97888fa6bf65810 (context), flemish-vlarem-ii-1995/p-8de4c898266316b00a8a4a4b (context), flemish-vlarem-ii-1995/p-477abe92d5c5e8c01d510586 (cited), flemish-vlarem-ii-1995/p-3db6330df5d8a3ab65656449 (context), flemish-vlarem-ii-1995/p-c9a210e837452422877c7c3c (context), flemish-vlarem-ii-1995/p-7e83b987aeafc0ebd7c0dbaf (cited), flemish-vlarem-ii-1995/p-86f57fe74be19f2c7f4a4ee3 (context), flemish-vlarem-ii-1995/p-789c88ce279f20c1e9b263e9 (context), flemish-vlarem-ii-1995/p-dc4532a46ae34281904ad981 (cited), flemish-vlarem-ii-1995/p-baad0e64b29a1faf9b81c653 (context), flemish-vlarem-ii-1995/p-521422fd200c1c2bbc84c1ed (context), flemish-vlarem-ii-1995/p-f23226341a3f3e74ef99d384 (cited), flemish-vlarem-ii-1995/p-f5bef836f6ddc9fc88b4faa5 (cited), flemish-vlarem-ii-1995/p-e8581e719ec0d3b64d2748f7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3838cabb-89b5-4db1-84d9-0f97d9e12e50","kind":"obligation","title":"VLAREM II annex 5.17.2, point 1 (construction and control of fixed tanks built from 1 January 2025): construction and construction control or prototype approval of these tanks for storing flammable and dangerous liquids follow the applicable Belgian or European standards or another code of good practice accepted by an expert; the annex lists eleven categories of codes whose order prevails in case of conflict, a departure from that order being allowed only on the detailed written reasoning of the expert doing the construction control or prototype test, giving equivalent protection against soil and groundwater pollution, attested, with a copy sent by the operator to the environmental permit division; superseded standards cross-referenced in a code are replaced by the current ones; series-built tanks may be controlled on one prototype per model","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fd31c82a7a5c35d1e4e534e7","versionStart":"2025-01-01","quote":"BIJLAGE 5.17.2. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fd31c82a7a5c35d1e4e534e7","versionStart":"2025-01-01","quote":"De bouw en de controle op de bouw of prototypekeuring van alle vaste houders voor opslag van brandbare vloeistoffen en gevaarlijke vloeistoffen moeten gebeuren overeenkomstig de geldende Belgische of Europese normen of een andere code van goede praktijk, aanvaard door een deskundige."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fd31c82a7a5c35d1e4e534e7","versionStart":"2025-01-01","quote":"Als in deze bijlage wordt verwezen naar een deskundige, wordt hier specifiek bedoeld een bevoegde deskundige of een milieudeskundige in de discipline houders voor gassen en gevaarlijke stoffen die erkend is in de toepasselijke (deel)domeinen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fd31c82a7a5c35d1e4e534e7","versionStart":"2025-01-01","quote":"De volgende bepalingen worden in elk geval beschouwd als code van goede praktijk in deze bijlage:"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da22ed0b9544e428d3702f4d","versionStart":"2025-01-01","quote":"In geval van onderlinge tegenstrijdigheden is de voormelde volgorde bepalend."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da22ed0b9544e428d3702f4d","versionStart":"2025-01-01","quote":"Van de voormelde volgorde kan alleen afgeweken worden na een gedetailleerde schriftelijke motivering van de deskundige die de controle op de bouw of prototypekeuring uitvoert."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da22ed0b9544e428d3702f4d","versionStart":"2025-01-01","quote":"De afwijking resulteert in een systeem dat op het vlak van bodem- en grondwaterverontreiniging gelijkwaardige bescherming als de toepassing van de bovenstaande volgorde."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da22ed0b9544e428d3702f4d","versionStart":"2025-01-01","quote":"Een kopie van het attest wordt door de exploitant bezorgd aan de afdeling Milieu, bevoegd voor de omgevingsvergunning."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da22ed0b9544e428d3702f4d","versionStart":"2025-01-01","quote":"Het attest van de motivering wordt op verzoek van de toezichthouder voorgelegd door de deskundige of de exploitant."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da22ed0b9544e428d3702f4d","versionStart":"2025-01-01","quote":"Het attest van de motivering wordt toegevoegd aan het verslag van de controle op de bouw of aan de prototypekeuring."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da22ed0b9544e428d3702f4d","versionStart":"2025-01-01","quote":"Als in een geldende constructiecode een kruisreferentie wordt gemaakt naar intussen geschrapte of gewijzigde normen, worden de vervangende normen of de meest recente normen toegepast."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fd31c82a7a5c35d1e4e534e7","versionStart":"2025-01-01","quote":"De controle op de bouw van in serie gebouwde houders mag beperkt worden tot één prototype per model."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-477abe92d5c5e8c01d510586","versionStart":"2025-01-01","quote":"§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7e83b987aeafc0ebd7c0dbaf","versionStart":"2026-12-06","quote":"§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt, gelden niet voor bestaande houders."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dc4532a46ae34281904ad981","versionStart":"2026-12-06","quote":"ART. 5.17.4.3.19. (vanaf 2026-12-06)"},{"id":"e18","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f23226341a3f3e74ef99d384","versionStart":"2025-01-01","quote":"Deze bijlage is van toepassing op houders die gebouwd zijn vanaf 1 januari 2025."},{"id":"e19","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f23226341a3f3e74ef99d384","versionStart":"2025-01-01","quote":"Behoudens andersluidende bepalingen voldoen houders die vóór 1 januari 2025 gebouwd zijn, aan de bepalingen van bijlage 5.17.2, zoals van toepassing vóór 1 januari 2025."},{"id":"e20","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f5bef836f6ddc9fc88b4faa5","versionStart":"2025-01-01","quote":"Deze bijlage is van toepassing op nieuwe prototypekeuringen die uitgevoerd worden vanaf 1 januari 2025. Lopende prototypekeuringen worden aangepast conform de eisen van deze bijlage uiterlijk 1 januari 2026."}],"actor":{"text":"The operator of fixed tanks for flammable and dangerous liquids, and the expert (a competent expert or an environmental expert in the discipline of tanks for gases and dangerous substances) who performs the construction control or prototype test.","evidenceIds":["e2","e3","e6","e8"]},"action":{"text":"Has fixed tanks built and their construction controlled or prototype-approved under the applicable Belgian or European standards or another code of good practice accepted by an expert, applying the annex's order of codes in case of conflict.","evidenceIds":["e2","e4","e5"]},"conditions":[{"text":"This version of the annex applies to tanks built from 1 January 2025 (point 6).","evidenceIds":["e18"]},{"text":"The annex lists as codes of good practice, in this order, Belgian legislation, harmonised European standards transposed as NBN, other European standards transposed as NBN, ISO standards, Belgian NBN standards, VITO guidelines, codes of European member states (such as DIN, NF), codes of non-European states (API, ASME), product-certification rules (such as Benor, KIWA, DIBt), manufacturers' rules accepted by an expert and an expert's own rules; in case of conflict this order decides.","evidenceIds":["e4","e5"]},{"text":"Where a construction code cross-references standards that have since been withdrawn or changed, the replacing or most recent standards apply.","evidenceIds":["e11"]},{"text":"The construction control of series-built tanks may be limited to one prototype per model.","evidenceIds":["e12"]}],"exceptions":[{"text":"The order may be departed from only after a detailed written reasoning by the expert who performs the construction control or prototype test; the departure must give protection against soil and groundwater pollution equivalent to applying the order; the attestation of the reasoning is shown to the inspector on request by the expert or the operator and added to the construction-control or prototype report, and the operator sends a copy of the attestation to the environmental permit division (afdeling Milieu).","evidenceIds":["e6","e7","e9","e10","e8"]},{"text":"Transitional rule for existing tanks: the distance and prohibition rules and the provisions of section 5.17.4 on the construction and installation of tanks, their pipes and the filling point do not apply to existing underground tanks (art. 5.17.4.2.11, § 3) or existing above-ground tanks (art. 5.17.4.3.19, § 3) as defined in those articles.","evidenceIds":["e13","e14"]},{"text":"Tanks built before 1 January 2025 follow annex 5.17.2 as it applied before that date, unless provided otherwise (point 6).","evidenceIds":["e19"]}],"timing":[{"text":"Annex 5.17.2 recorded as in force from 1 January 2025.","evidenceIds":["e1"]},{"text":"Prototype approvals (point 6): this version applies to new prototype approvals carried out from 1 January 2025; running prototype approvals are adapted to it by 1 January 2026 at the latest.","evidenceIds":["e20"]}],"limitations":["Split in LR5 from lk-deb5acad-1ee4-4256-906a-17370f0b9c32; passages: p-fd31c82a7a5c35d1e4e534e7 and p-da22ed0b9544e428d3702f4d (annex 5.17.2, point 1), p-f23226341a3f3e74ef99d384 and p-f5bef836f6ddc9fc88b4faa5 (annex 5.17.2, point 6), p-477abe92d5c5e8c01d510586 (art. 5.17.4.2.11, § 3), p-7e83b987aeafc0ebd7c0dbaf (art. 5.17.4.3.19, § 3).","Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text. Force (phase-2 follow-up of 2026-12-09): the Codex Vlaanderen consolidation on 9 December 2026 shows the cited versions of art. 5.17.4.1.14, 5.17.4.1.19 and 5.17.4.1.20 (from 1 June 2015) and annex 5.17.2 (from 1 January 2025) as current, with no later or future version; the Official Gazette amending decrees were not read.","By its wording the annex covers fixed tanks for flammable and dangerous liquids built from 1 January 2025; which articles refer to it (for example arts. 5.17.4.3.3 to 5.17.4.3.5 of 2025 for above-ground tanks) and whether it also binds tanks outside rubric 17 was not determined. The supplementary manhole rules (for tanks built from 1 January 2025), the double-wall rules and the content of the construction file and control in points 2 ff. were read and are not proposed here; the example drawings are images not archived. Point 6 also gives double-walled tanks built before 1 January 2025 a rule on monitored openings below the liquid level; it was read and is not stated here.","Whether the existing-tank exclusion of arts. 5.17.4.2.11, § 3 and 5.17.4.3.19, § 3 (provisions of section 5.17.4 on construction and installation) also covers the annex, which those articles do not name, was not determined and stays unknown.","This record states annex 5.17.2, point 1, with the expert's written derogation from the order, the replacement of superseded standards, the existing-tank rules and the scope and transition of point 6. The original record lk-deb5acad-1ee4-4256-906a-17370f0b9c32 keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-deb5acad-1ee4-4256-906a-17370f0b9c32","evidenceIds":["e2"],"note":"Atomic successor: annex 5.17.2, point 1 (construction codes and their order)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1","e18","e19","e15"],"note":"Start of the quoted version of annex 5.17.2, shown in its own heading (BIJLAGE 5.17.2); point 6 limits it to tanks built from that date. Art. 5.17.4.3.19, cited only for existing above-ground tanks, is quoted in its version from 6 December 2026. An earlier version of the annex applied before 1 January 2025."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7e78c83e-7bb7-4020-8d3a-16d53ab93002

- inputSha256: `87dbe28b9c63242a2391ea2dc60e8c8c795cf71b55ef6b4807d8e4c649b8778f`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-58d00983b70148a53179f1fe (context), flemish-vlarem-ii-1995/p-40254d6378318b79cb429433 (cited), flemish-vlarem-ii-1995/p-4ec796e74e46ce39361fe3e8 (cited), flemish-vlarem-ii-1995/p-59aa0bc3814fc6be0d9a62a8 (cited), flemish-vlarem-ii-1995/p-8650d85109c6ddb841583765 (cited), flemish-vlarem-ii-1995/p-e1c7d90d00c103fc8f7291b2 (context), flemish-vlarem-ii-annex-5-17-1-2015-06-01/p-10fad79515353d4647bd3442 (context), flemish-vlarem-ii-annex-5-17-1-2015-06-01/p-ed5043d2ae17b4de0d109a53 (cited), flemish-vlarem-ii-annex-5-17-1-2015-06-01/p-5d69ebd45935f092cf6ad895 (cited), flemish-vlarem-ii-annex-5-17-1-2015-06-01/p-89118c2d3f09955af212ff02 (context), flemish-vlarem-ii-annex-5-17-1-2015-06-01/p-9117f6a10a717232d14646b3 (context), flemish-vlarem-ii-annex-5-17-1-2015-06-01/p-d7bb7622496979dfc4c63119 (cited), flemish-vlarem-ii-annex-5-17-1-2015-06-01/p-691f6a9b1154ac250f77b9fa (context), flemish-vlarem-ii-1995/p-508ee31959387dcf8bf1b521 (context), flemish-vlarem-ii-1995/p-9c53f5c95fcfaf584dbafa82 (cited), flemish-vlarem-ii-1995/p-f306875d92221782b826f12f (cited), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context), flemish-vlarem-ii-1995/p-161658459248d49218d28d1e (cited), flemish-vlarem-ii-1995/p-16812f29051c0beab89aacdb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7e78c83e-7bb7-4020-8d3a-16d53ab93002","kind":"threshold","title":"Separation distances for stores of dangerous gases in fixed tanks other than liquefied commercial propane and butane (VLAREM II art. 5.17.3.3.3, version from 23 February 2017, with table C of annex 5.17.1, version from 1 June 2015): a fixed tank of one gas group keeps the distances of table C from stores of other groups and from the elements listed there; the largest applicable distance counts; a safety screen may reduce the distance if the distance measured around it still meets the minimum; the permit may set other distances for vacuum-insulated tanks. Table C (group 1 GHS02, 2 GHS06, 3 GHS03, 4 other): property boundary and rooms without an open-fire ban 3 / 5 / 7.5 m for group 1 by capacity band (up to 3,000 l, over 3,000 to 10,000 l, over 10,000 l), 7.5 m for group 2, 2 m (boundary) or 5 m (rooms) for group 3, 2 m for group 4; group 1 to group 3 5 / 5 / 7.5 m; combustible materials and above-ground flammable liquids 5 m (groups 1 and 3) or 2 m; above-ground GHS02 liquids and solids 7.5 m (groups 1 and 3) or 2 m. VLAREM II sets no distance table for propane and butane tanks","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-40254d6378318b79cb429433","versionStart":"2017-02-23","quote":"ART. 5.17.3.3.3. (vanaf 2017-02-23)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-40254d6378318b79cb429433","versionStart":"2017-02-23","quote":"Scheidingsafstanden voor opslagplaatsen van gassen andere dan vloeibaar gemaakte handelspropaan, handelsbutaan of mengsels daarvan in vaste ongekoelde houders"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4ec796e74e46ce39361fe3e8","versionStart":"2017-02-23","quote":"§1. Tussen een vast opgestelde houder voor gassen gerangschikt in een welbepaalde groep van de groepen, vermeld in artikel 5.17.3.1.1, §4. enerzijds en de opslagplaatsen voor gassen gerangschikt in andere van de groepen, vermeld in artikel 5.17.3.1.1, §4, alsmede elementen, vermeld in bijlage 5.17.1, anderzijds, bestaat een minimale scheidingsafstand, uitgedrukt in m, vermeld in de tabel in bijlage 5.17.1."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4ec796e74e46ce39361fe3e8","versionStart":"2017-02-23","quote":"De scheidingsafstand tussen twee elementen die te hanteren is, is de grootste van de afstanden aangegeven in de tabel."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-59aa0bc3814fc6be0d9a62a8","versionStart":"2017-02-23","quote":"§2. De scheidingsafstanden, vermeld in paragraaf 1, mogen verminderd worden door de constructie van een veiligheidsscherm, op voorwaarde dat de afstand die horizontaal omheen dit scherm wordt gemeten, tussen de beschouwde gashouder(s) en voornoemde zones en elementen, gelijk is aan of meer bedraagt dan de minimale scheidingsafstanden, vermeld in paragraaf 1."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8650d85109c6ddb841583765","versionStart":"2017-02-23","quote":"§3. Voor opslagplaatsen van gassen andere dan vloeibaar gemaakt handelspropaan, handelsbutaan of mengsels daarvan in vaste, vacuüm-geïsoleerde tanks kunnen in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit scheidingsafstanden worden opgelegd die afwijken van deze vermeld in paragraaf 1."},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-5-17-1-2015-06-01","passageId":"p-ed5043d2ae17b4de0d109a53","versionId":"1255941","versionStart":"2015-06-01","quote":"C. Scheidingsafstanden voor opslagplaatsen voor vaste, ongekoelde gasreservoirs, andere dan voor vloeibaar gemaakte handelspropaan, handelsbutaan of mengsels daarvan"},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-5-17-1-2015-06-01","passageId":"p-ed5043d2ae17b4de0d109a53","versionId":"1255941","versionStart":"2015-06-01","quote":"Afstand | groep 1 | groep 2 | groep 3 | groep 4\ngroep 1 | - | 0 | 1) 5 | 0\ngroep 1 | - | 0 | 2) 5 | 0\ngroep 1 | - | 0 | 3) 7,5 | 0\ngroep 2 | 0 | - | 0 | 0"},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-5-17-1-2015-06-01","passageId":"p-ed5043d2ae17b4de0d109a53","versionId":"1255941","versionStart":"2015-06-01","quote":"limieten eigendom | 1) 3 | 7,5 | 2 | 2\nlimieten eigendom | 2) 5 | 7,5 | 2 | 2\nlimieten eigendom | 3) 7,5 | 7,5 | 2 | 2\nlokalen zonder open vuurverbod | 1) 3 | 7,5 | 5 | 2\nlokalen zonder open vuurverbod | 2) 5 | 7,5 | 5 | 2\nlokalen zonder open vuurverbod | 3) 7,5 | 7,5 | 5 | 2"},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-5-17-1-2015-06-01","passageId":"p-ed5043d2ae17b4de0d109a53","versionId":"1255941","versionStart":"2015-06-01","quote":"opslag brandbare stoffen | 5 | 2 | 5 | 2\nopslag brandbare vloeistoffen bovengronds | 5 | 2 | 5 | 2\nopslag vloeistoffen en vaste stoffen gekenmerkt door GHS02 bovengronds | 7,5 | 2 | 7,5 | 2"},{"id":"e11","sourceId":"flemish-vlarem-ii-annex-5-17-1-2015-06-01","passageId":"p-5d69ebd45935f092cf6ad895","versionId":"1255941","versionStart":"2015-06-01","quote":"tank vloeibare zuurstof | 1) 5 | 2 | 2 | 2\ntank vloeibare zuurstof | 2) 7,5 | 2 | 2 | 2\ntank vloeibare zuurstof | 3) 7,5 | 2 | 2 | 2\ntank vloeibare stikstof of argon | 2 | 2 | 2 | 2"},{"id":"e12","sourceId":"flemish-vlarem-ii-annex-5-17-1-2015-06-01","passageId":"p-5d69ebd45935f092cf6ad895","versionId":"1255941","versionStart":"2015-06-01","quote":"· de minimumafstand, vermeld in punt 1), geldt voor opslagcapaciteiten tot maximum 3000 l;\n· de minimumafstand, vermeld in punt 2), geldt voor opslagcapaciteiten van meer dan 3000 l tot en met 10.000 l;\n· de minimumafstand, vermeld in punt 3), geldt voor opslagcapaciteiten van meer dan 10.000 l."},{"id":"e13","sourceId":"flemish-vlarem-ii-annex-5-17-1-2015-06-01","passageId":"p-5d69ebd45935f092cf6ad895","versionId":"1255941","versionStart":"2015-06-01","quote":"De voormelde opslagcapaciteiten betreffen de inhouden van de gasrecipiënten van de groep of de subgroep en niet van het totaal van de opgeslagen gasrecipiënten."},{"id":"e14","sourceId":"flemish-vlarem-ii-annex-5-17-1-2015-06-01","passageId":"p-d7bb7622496979dfc4c63119","versionId":"1255941","versionStart":"2015-06-01","quote":"De te hanteren scheidingsafstand tussen twee elementen is de grootste van de afstanden aangegeven in de tabellen."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9c53f5c95fcfaf584dbafa82","versionStart":"2014-10-04","quote":"Voor de toepassing van deze afdeling wordt onder bestaande opslag van gevaarlijke producten en brandbare vloeistoffen verstaan deze:\n1° die op 1 juni 2015 voor de betrokken gevaarlijke producten of brandbare vloeistoffen was vergund, of waarvoor voor 1 juni 2015 een milieuvergunningsaanvraag of mededeling kleine verandering voor de betrokken gevaarlijke producten of brandbare vloeistoffen is ingediend; of\n2° opslag die op 1 juni 2015 voor de betrokken gevaarlijke producten of brandbare vloeistoffen in bedrijf is gesteld en waarvoor de melding is gebeurd voor 1 juni 2015, wanneer het in de derde klasse ingedeelde inrichtingen voor de betrokken opslag gevaarlijke producten of brandbare vloeistoffen betreft; of\n3° opslag van gevaarlijke producten of brandbare vloeistoffen die op 1 juni 2015 aanwezig was en die vergunnings- of meldingsplichtig wordt overeenkomstig rubriek 6.4 of rubriek 17 zoals van toepassing vanaf 1 juni 2015."},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn: artikel 4.1.7.1, 4.1.7.2, §§1 en 2, 5.5.1.6, §1, 5.6.1.1.4, §§§§3, 4, 5 en 6, 5.6.1.1.10, 5.6.1.3.6, §§§§3, 4, 5, 6, 5.6.1.3.7, 5.6.1.3.8, 5.7.1.3, §3, 5.7.1.4, §1, 5.17.3.3.2, 5.17.3.3.3, 5.17.4.1.6, 5.17.4.1.7, §1, 5.17.4.1.12, 5.17.4.1.16, 5.17.4.3.6, § 3, § 4, § 5 en § 6, 5.17.4.3.7 en 5.17.4.3.8."},{"id":"e17","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f306875d92221782b826f12f","versionStart":"2014-10-04","quote":"De lopende voorwaarden met toepassing van hoofdstuk 3.3 opgelegd aan de bestaande opslag van gevaarlijke producten en brandbare vloeistoffen die strenger zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, blijven onverminderd van kracht voor de duur waarvoor ze gelden."},{"id":"e18","sourceId":"flemish-vlarem-ii-1995","passageId":"p-161658459248d49218d28d1e","versionStart":"2014-10-04","quote":"De afwijkingen die voor 1 juni 2015 zijn toegestaan en die betrekking hebben op de bestaande opslag van gevaarlijke producten en brandbare vloeistoffen, blijven tot het einde van de vergunningstermijn van toepassing overeenkomstig de voorwaarden in de afwijkingsbesluiten."}],"actor":{"text":"The operator of a store of dangerous gases in fixed tanks (rubric 17.1.2.2), for gases other than liquefied commercial propane, butane or their mixtures.","evidenceIds":["e2","e3"]},"action":{"text":"Keeps each fixed gas tank at the minimum separation distances of table C of annex 5.17.1 from stores of other gas groups and from the listed elements, applying the largest applicable distance.","evidenceIds":["e3","e4","e14"]},"conditions":[{"text":"The article and table C cover only fixed unrefrigerated tanks for gases other than liquefied commercial propane, butane or their mixtures.","evidenceIds":["e2","e7"]},{"text":"Distances depend on the stored capacity of the group or subgroup concerned, not on the total of all stored gases: band 1) up to 3,000 l, band 2) over 3,000 l up to 10,000 l, band 3) over 10,000 l.","evidenceIds":["e12","e13"]}],"exceptions":[{"text":"A safety screen may reduce the distances if the distance measured horizontally around the screen is at least the minimum distance.","evidenceIds":["e5"]},{"text":"For vacuum-insulated tanks of gases other than propane and butane, the environmental permit may impose other separation distances.","evidenceIds":["e6"]},{"text":"Existing storage: stricter running permit conditions on the CLP adaptation stay in force for their duration (art. 3.2.3.2), and derogations granted before 1 June 2015 stay in force until the end of the permit term (art. 3.2.3.4).","evidenceIds":["e17","e18"]}],"timing":[{"text":"Art. 5.17.3.3.3 recorded as in force from 23 February 2017; annex 5.17.1 in the archived Codex article version from 1 June 2015.","evidenceIds":["e1","e7"]},{"text":"Storage that existed on 1 June 2015: where its running permit conditions were less strict than the rules linked to the CLP Regulation, art. 5.17.3.3.3 applies only from 1 June 2018 (art. 3.2.3.3). Existing storage means storage that was permitted, applied for or notified before that date, or that was present on it and became subject to a permit or notification under rubric 6.4 or 17 (art. 3.2.3.1).","evidenceIds":["e15","e16"]}],"quantities":[{"text":"Between gas groups (table C, columns group 1 to 4): group 1 to group 3 5 m (bands 1 and 2) or 7.5 m (band 3); group 1 to groups 2 and 4, and group 2 to groups 3 and 4, 0 m.","evidenceIds":["e8"]},{"text":"Property boundary: group 1 3 / 5 / 7.5 m by band, group 2 7.5 m, groups 3 and 4 2 m. Rooms without an open-fire ban: group 1 3 / 5 / 7.5 m, group 2 7.5 m, group 3 5 m, group 4 2 m.","evidenceIds":["e9"]},{"text":"Combustible materials and above-ground flammable liquids: 5 m for groups 1 and 3, 2 m for groups 2 and 4; above-ground liquids and solids with GHS02: 7.5 m for groups 1 and 3, 2 m for groups 2 and 4.","evidenceIds":["e10"]},{"text":"Liquid oxygen tank: group 1 5 / 7.5 / 7.5 m by band, 2 m for groups 2 to 4; liquid nitrogen or argon tank 2 m for every group.","evidenceIds":["e11"]}],"limitations":["New in the phase-2 follow-up of P1-078 (2026-12-09). Sources: VLAREM II (flemish-vlarem-ii-1995) art. 5.17.3.3.3, passages p-40254d6378318b79cb429433, p-4ec796e74e46ce39361fe3e8, p-59aa0bc3814fc6be0d9a62a8, p-8650d85109c6ddb841583765; annex 5.17.1 as one Codex article version with readable table cells (flemish-vlarem-ii-annex-5-17-1-2015-06-01, version ID 1255941), passages p-d7bb7622496979dfc4c63119, p-ed5043d2ae17b4de0d109a53, p-5d69ebd45935f092cf6ad895.","Force: the Codex Vlaanderen consolidation on 9 December 2026 shows art. 5.17.3.3.3 (from 23 February 2017) and annex 5.17.1 (from 1 June 2015) as current (the archived copy's current-version headings were found identical to Codex on that day); the Official Gazette amending decrees were not read.","The table cells are read by column order of the header row (distance | group 1 | group 2 | group 3 | group 4); the new extraction repeats row-spanning cells, so the column positions are reliable, but read the official annex before relying on a distance. Rows for liquid hydrogen tanks (group 1 5 / 7.5 / 7.5 m, group 2 2 m, group 3 7.5 m, group 4 2 m) and underground GHS02 storage (group 1 2 m, others 0 m) were read and not quoted.","Propane and butane: art. 5.17.3.3.3 and table C exclude liquefied commercial propane, butane and their mixtures in fixed unrefrigerated tanks. Their distances are in art. 3 of the royal decree of 21 October 1968, whose force in Flanders is unsettled (see lk-0d248a2a-d1b9-4868-b39b-107d4dcc7081); this proposition gives no distance for an LPG tank.","Overlap: table D of annex 5.17.1 (solids and liquids) is proposed in lk-b6173ff4-186b-4592-96d9-35ee09030624 (P1-080); table B (gas cylinders) is cited in lk-8dbdc1a0-bb51-4252-8787-9b54b655f040 and table A (aerosols) in lk-252b781d-e992-47f0-a5d8-201f9ad1a263.","For Flie: a depot record for a fixed gas tank (for example oxygen, nitrogen, argon or CO2 for site work) could show these distances as an office reminder, with the gas group and capacity band as the office enters them and 'unknown' otherwise; Flie must not decide that a placement complies.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e1","e2","e3","e4","e5","e6","e15","e16"],"note":"New stores: start of the quoted version of art. 5.17.3.3.3. Storage that existed on 1 June 2015 with less strict running permit conditions: from 1 June 2018 (art. 3.2.3.3). This field can hold only one date. An earlier version may have applied before 23 February 2017."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77

- inputSha256: `d57b2d690ec70ec467ed524e8fabdd298239f706e8ed4b0fd5752465645d32aa`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-39b7291fbc8868f889b8e172 (context), flemish-vlarem-ii-1995/p-3fed11238640e1d08f6acfd7 (cited), flemish-vlarem-ii-1995/p-6eb43c8135d96dc4eb594228 (context), flemish-vlarem-ii-1995/p-17d982d9f9ffcef5b6650671 (context), flemish-vlarem-ii-1995/p-f1328fb63b2f550b740cbe3b (cited), flemish-vlarem-ii-1995/p-510ca9060287ff28d3f6c841 (context), flemish-vlarem-ii-1995/p-f9fb10f1e3e08219f3e41c81 (context), flemish-vlarem-ii-1995/p-3635f90ffdd36990cb507b64 (cited), flemish-vlarem-ii-1995/p-deeabd71f8da32adc8be24fc (context), flemish-vlarem-ii-1995/p-8a3f2bbbb5eb8d9759824ae6 (context), flemish-vlarem-ii-1995/p-44e9973dcf21be4c7b1a2020 (cited), flemish-vlarem-ii-1995/p-38541cd67662003d455be2d0 (context), flemish-vlarem-ii-1995/p-1b0bd9ce08a897a0098c7b03 (context), flemish-vlarem-ii-1995/p-0ff62a3fd331e5eebcc43b26 (cited), flemish-vlarem-ii-1995/p-0ecec0351acc30204b3b3fd4 (cited), flemish-vlarem-ii-1995/p-0f953bc9c6a25f629f47bff2 (context), flemish-vlarem-ii-1995/p-5d2ef5fe76f7d45d0855075e (cited), flemish-vlarem-ii-1995/p-e1961126c2102ffaadb4764c (cited), flemish-vlarem-ii-1995/p-14bb781225c6837ce1709d66 (context), flemish-vlarem-ii-1995/p-ccc2a32aaa60b4b0a82f8207 (context), flemish-vlarem-ii-1995/p-8a8d08413bff1aae8efb638f (cited), flemish-vlarem-ii-1995/p-030301d4f9e9ab5b88e93c49 (context), flemish-vlarem-ii-1995/p-4618df812c03922a2eee3461 (context), flemish-vlarem-ii-1995/p-8a40a1b7bbd188ce192e4be8 (context), flemish-vlarem-ii-1995/p-14ba36fcaf5dffc883f50f19 (cited), flemish-vlarem-ii-1995/p-de7c8eefa9398b2695673cf0 (context), flemish-permit-government-decree-2015/p-c8ff80427fa4ace6830337e0 (context), flemish-permit-government-decree-2015/p-a5848d25454a6dd101e7b01e (cited), flemish-permit-government-decree-2015/p-e36e1bf75c307948286d4b35 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-6e4c1f719cad6ac34098fec2 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-090402b9f017dd6a114719f9 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-bc6b5010c6c7ee9f0b1fbd9f (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-16a0a11837f179418d37d9da (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-f1c618143b89764e5c83b844 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-d2e47b6f0cd164b40fd48b87 (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-f5edbf4cf09c958bc445c900 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-77f544353ce16e665b9a8413 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-808ae771f55caffc4c0af464 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77","kind":"exception","title":"VLAREM II art. 5.6.1.1.4 §§ 3 and 6: the minimum separation distances of annex 5.6.1 around above-ground compartments for flammable liquids do not apply, unless the environmental permit says otherwise, to products stored in laboratories, to stores below the lower limit of rubric 6.4.1, or to stores of at most 5,000 litres of flammable liquids in packaging of at most 30 litres","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3fed11238640e1d08f6acfd7","versionStart":"2017-02-23","quote":"§3. Ten opzichte van bovengrondse compartimenten voor de opslag van brandbare vloeistoffen en gevaarlijke producten worden minimale scheidingsafstanden gerespecteerd zoals vermeld in bijlage 5.6.1."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f1328fb63b2f550b740cbe3b","versionStart":"2017-02-23","quote":"Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn de scheidingsafstanden niet van toepassing op:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f1328fb63b2f550b740cbe3b","versionStart":"2017-02-23","quote":"1° de producten opgeslagen in laboratoria;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f1328fb63b2f550b740cbe3b","versionStart":"2017-02-23","quote":"2° de producten waarvan de totale opslagcapaciteit per opslagplaats lager is dan de ondergrens vermeld in rubriek 6.4.1;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f1328fb63b2f550b740cbe3b","versionStart":"2017-02-23","quote":"3° opslagplaatsen voor maximaal 5000 liter brandbare vloeistoffen in verpakkingen met een inhoudsvermogen van maximaal 30 liter binnen de inrichting."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3635f90ffdd36990cb507b64","versionStart":"2015-06-01","quote":"§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-44e9973dcf21be4c7b1a2020","versionStart":"2026-11-03","quote":"6.4. | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:\n| 1° | 200 l tot en met 50.000 l"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0ff62a3fd331e5eebcc43b26","versionStart":"2017-02-23","quote":"§1. Voor bovengrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden, alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0ecec0351acc30204b3b3fd4","versionStart":"2017-02-23","quote":"§2. Bij vervanging van de houders, vermeld in paragraaf 1, voldoen de nieuwe houders aan alle voorschriften van deze afdeling, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e1961126c2102ffaadb4764c","versionStart":"2019-10-01","quote":"§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt gelden niet voor bestaande houders."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8a8d08413bff1aae8efb638f","versionStart":"2019-10-01","quote":"§5. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de scheidingsafstanden."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5d2ef5fe76f7d45d0855075e","versionStart":"2019-10-01","quote":"§1. Als bestaande houders voor de opslag van brandbare vloeistoffen worden beschouwd:\n1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid;\n2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijke, ongezonde of hinderlijke inrichting waren ingedeeld;\n3° houders waarvoor vóór 1 juli 1993 de melding werd gedaan overeenkomstig titel I van het VLAREM."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-14ba36fcaf5dffc883f50f19","versionStart":"2017-02-23","quote":"ART. 5.6.1.1.4. (vanaf 2017-02-23)"},{"id":"e14","sourceId":"flemish-permit-government-decree-2015","passageId":"p-a5848d25454a6dd101e7b01e","versionId":"1283957","versionStart":"2017-02-23","quote":"In artikel 5.6.1.1.4, § 5 en § 6, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord \"milieuvergunning\" vervangen door de woorden \"omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit\"."},{"id":"e15","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-090402b9f017dd6a114719f9","quote":"In hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 17 januari 2014, wordt een hoofdstuk 5.6, dat bestaat uit artikel 5.6.1.1.1 tot en met 5.6.2.3.8, ingevoegd, vanaf 1 juni 2015, dat luidt als volgt:"},{"id":"e16","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-f1c618143b89764e5c83b844","quote":"§6. Tenzij anders vermeld in de milieuvergunning zijn de scheidingsafstanden niet van toepassing op:"},{"id":"e17","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn: artikel 4.1.7.1, 4.1.7.2, §§1 en 2, 5.5.1.6, §1, 5.6.1.1.4, §§§§3, 4, 5 en 6"},{"id":"e18","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-77f544353ce16e665b9a8413","versionStart":"2026-11-03","quote":"53° in rubriek 6.4, 3°, wordt aan kolom 6 de code “M2” toegevoegd;"}],"actor":{"text":"Operator of a store of flammable liquids classified in rubric 6.4, for example a company depot that keeps liquid fuels or oils that the decree counts as flammable liquids (see the limitations).","evidenceIds":["e1","e6"]},"action":{"text":"Keep the minimum separation distances of annex 5.6.1 around above-ground compartments for flammable liquids and dangerous products, except for the stores listed in § 6.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The exemption applies unless the environmental permit for the classified installation provides otherwise.","evidenceIds":["e2"]}],"exceptions":[{"text":"Products stored in laboratories.","evidenceIds":["e3"]},{"text":"Products whose total storage capacity per store is below the lower limit of rubric 6.4.1.","evidenceIds":["e4"]},{"text":"Stores of at most 5,000 litres of flammable liquids in packaging of at most 30 litres within the installation.","evidenceIds":["e5"]},{"text":"Above-ground tanks for flammable liquids that were not classified before 1 June 2015 and are classified in rubric 6.4 from that date: the separation distances do not apply (art. 5.6.1.3.18 § 1), and they do not apply to new tanks that replace them either (§ 2).","evidenceIds":["e8","e9"]},{"text":"Existing above-ground tanks (art. 5.6.1.3.17 § 1: licensed on 1 January 1993 or with a renewal application pending on that date, in use on 1 September 1991 and not classified then, or notified before 1 July 1993): the \"afstands- en verbodsregels\" (distance and prohibition rules) do not apply (§ 2), and a new tank that replaces one need not meet the separation distances (§ 5). The text does not say whether the distance rules of § 2 include the separation distances of annex 5.6.1; that stays unknown.","evidenceIds":["e12","e10","e11"]}],"quantities":[{"text":"At most 5,000 litres in total, in packaging of at most 30 litres each.","evidenceIds":["e5"]},{"text":"Rubric 6.4, 1° starts at a total storage capacity of 200 litres (up to 50,000 litres), so the second exception concerns stores below 200 litres.","evidenceIds":["e7"]}],"limitations":["Read from the Codex Vlaanderen plain-text copy of VLAREM II (SHA-256 1acee144…), whose table of contents lists art. 5.6.1.1.4 with the version '23/02/2017 - ...' (no end date recorded in the copy); the effective period on 9 December 2026, later amendments and the authentic Belgian Official Gazette text were not verified.","Annex 5.6.1 is saved separately (source flemish-vlarem-ii-annex-5-6-1-2015-06-01, version from 1 June 2015) and was read: it gives the distances in metres between flammable liquids and products with a hazard pictogram (5 m to GHS03, 2 m to GHS06 and GHS08, 0 m to GHS02, GHS05, GHS07 and GHS09), 3 m to tanks of liquid inert gases or liquid oxygen, and 3 m to the property limits. The distances are not claimed here. §§ 4 and 5 of the article (a safety screen may reduce the distances; the permit may deviate from them) were read and are not claimed. The rubric row is quoted from the classification list (annex 1) as extracted; the index labels the passage mechanically as 'Art. 5.59.1.2' and the archive shows the annex in its version from 3 November 2026. Whether a given depot is classified depends on that list and on the product.","The parallel exemption for dangerous products in art. 5.17.4.1.6 § 4 is a separate proposition (lk-0c91575b-58c8-483a-95cd-1c84782bdeee). 'Brandbare vloeistoffen' is defined in art. 1.1.2 (read as context, passage p-2a4c5550dfc1173989d4f4f4, in the version from 3 November 2026 that Codex ends on 10 December 2026; not quoted): liquids that carry no hazard pictogram, or liquid fuels that do not carry pictogram GHS02, with a flash point above 60 °C up to 250 °C. Petrol, and paints and solvents that carry a flame pictogram, are not flammable liquids in this sense; they follow rubric 17 and section 5.17.4. Which regime a product falls under follows its label and safety data sheet. Art. 1 of the Flemish government decree of 1 October 2026 on air quality (in force 11 December 2026) replaces only the air-quality definitions of art. 1.1.2 according to docs/legal-knowledge/research-results/p1-081-085-amending-acts.md; the next version of art. 1.1.2 is not saved.","Art. 5.6.1.3.18 § 7 gives the same transitional rules to above-ground tanks licensed (or applied for) before 1 June 2015 under the former rubric 17.2 or 17.3 that came under stricter conditions in rubric 6.4; it was read but is not claimed here.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e7","e13","e14","e15","e16","e17","e18"],"note":"Start of the archived version of art. 5.6.1.1.4, which contains the rule. The decree of 27 November 2015 only changed the name of the permit in §§ 5 and 6 from that date; from 1 June 2015 the same exemption referred to the \"milieuvergunning\". For storage that already existed on 1 June 2015, stricter rules of §§ 3 to 6 applied only from 1 June 2018 (art. 3.2.3.3). The classification list (annex 1, block \"Rubriek 4 tot 7.14\"), quoted only for the scope, is printed in its version from 3 November 2026; the decree of 1 October 2026 changed only 3° of rubric 6.4."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4cd47314-13d8-4643-877e-f1afcc2f9432

- inputSha256: `4dd3ca726ddd3b8631d0a016128e7a28fc06cb0c01cf09ed76da1c72d67e0665`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-annex-5-6-1-2015-06-01/p-57b2da3e437b926776f51365 (cited), flemish-vlarem-ii-annex-5-6-1-2015-06-01/p-ffabfb94dc3c853aa7b52606 (cited), flemish-vlarem-ii-1995/p-f9fb10f1e3e08219f3e41c81 (context), flemish-vlarem-ii-1995/p-3635f90ffdd36990cb507b64 (cited), flemish-vlarem-ii-1995/p-deeabd71f8da32adc8be24fc (context), flemish-vlarem-ii-1995/p-de7c8eefa9398b2695673cf0 (context), flemish-vlarem-ii-1995/p-39b7291fbc8868f889b8e172 (cited), flemish-vlarem-ii-1995/p-3fed11238640e1d08f6acfd7 (cited), flemish-vlarem-ii-1995/p-17d982d9f9ffcef5b6650671 (cited), flemish-vlarem-ii-1995/p-f1328fb63b2f550b740cbe3b (cited), flemish-vlarem-ii-1995/p-510ca9060287ff28d3f6c841 (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-a9bf651e42ad60929745d4da (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c91c23bcbc4e1b8c95d727cb (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-f6349bf9bb4aa7fb25ab0519 (context), flemish-vlarem-ii-1995/p-6eb43c8135d96dc4eb594228 (cited), flemish-vlarem-ii-1995/p-8a40a1b7bbd188ce192e4be8 (context), flemish-vlarem-ii-1995/p-14ba36fcaf5dffc883f50f19 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-981413ab8d99dbfcf43acfdd (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-dfcae8c1ac2cec15bba1487f (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-9459217f05780092264fd9a3 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-f5edbf4cf09c958bc445c900 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-77f544353ce16e665b9a8413 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-808ae771f55caffc4c0af464 (context), flemish-vlarem-ii-1995/p-1b0bd9ce08a897a0098c7b03 (context), flemish-vlarem-ii-1995/p-0ff62a3fd331e5eebcc43b26 (cited), flemish-vlarem-ii-1995/p-0ecec0351acc30204b3b3fd4 (cited), flemish-vlarem-ii-1995/p-0f953bc9c6a25f629f47bff2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4cd47314-13d8-4643-877e-f1afcc2f9432","kind":"threshold","title":"VLAREM II annex 5.6.1 (version from 1 June 2015) with art. 5.6.1.1.4, separation distances for above-ground storage of flammable liquids (rubric 6.4): explosive products (GHS01) must be stored apart from flammable liquids, normally in a separate room unless a code of good practice allows otherwise; where the distance is 0 m products may share one compartment; the distance follows the label pictogram that takes precedence: GHS03 (oxidising) 5 m, GHS06 and GHS08 2 m, GHS02, GHS05, GHS07 and GHS09 0 m; 3 m to tanks of liquid inert gas or liquid oxygen, to more than 3,000 l of hydrogen in a battery and to the property boundary; a safety screen may shorten the distances if the distance measured around it is met; the permit may deviate; unless the permit says otherwise, the distances do not apply to laboratories, to stores below the lower limit of rubric 6.4, or to at most 5,000 l of flammable liquids in packaging of at most 30 l","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-annex-5-6-1-2015-06-01","passageId":"p-57b2da3e437b926776f51365","versionId":"1255933","versionStart":"2015-06-01","quote":"Bijlage 5.6.1. Scheidingsafstanden voor de bovengrondse opslag van brandbare vloeistoffen"},{"id":"e2","sourceId":"flemish-vlarem-ii-annex-5-6-1-2015-06-01","passageId":"p-57b2da3e437b926776f51365","versionId":"1255933","versionStart":"2015-06-01","quote":"a) de opslag van ontploffingsgevaarlijke vloeistoffen en vaste stoffen gekenmerkt door het gevarenpictogram GHS01 moet gescheiden worden van brandbare vloeistoffen. Deze scheiding betekent een afzonderlijk lokaal tenzij op basis van een code van goede praktijk voor vloeistoffen en vaste stoffen gekenmerkt door het gevarenpictogram GHS01 andere situaties kunnen toegelaten worden;"},{"id":"e3","sourceId":"flemish-vlarem-ii-annex-5-6-1-2015-06-01","passageId":"p-57b2da3e437b926776f51365","versionId":"1255933","versionStart":"2015-06-01","quote":"b) als de scheidingsafstand gelijk is aan 0 m, mogen de betrokken producten samen in één compartiment opgeslagen worden;"},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-5-6-1-2015-06-01","passageId":"p-57b2da3e437b926776f51365","versionId":"1255933","versionStart":"2015-06-01","quote":"d) Bepaal de scheidingsafstanden volgens onderstaande tabel aan de hand van het gevarenpictogram dat voorrang heeft"},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-5-6-1-2015-06-01","passageId":"p-57b2da3e437b926776f51365","versionId":"1255933","versionStart":"2015-06-01","quote":"De opslag van brandbare vloeistoffen respecteert de scheidingsafstanden (uitgedrukt in meter) in onderstaande tabel:"},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-5-6-1-2015-06-01","passageId":"p-57b2da3e437b926776f51365","versionId":"1255933","versionStart":"2015-06-01","quote":"GHS03 | 5"},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-5-6-1-2015-06-01","passageId":"p-57b2da3e437b926776f51365","versionId":"1255933","versionStart":"2015-06-01","quote":"GHS06 | 2"},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-5-6-1-2015-06-01","passageId":"p-57b2da3e437b926776f51365","versionId":"1255933","versionStart":"2015-06-01","quote":"GHS08 | 2"},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-5-6-1-2015-06-01","passageId":"p-57b2da3e437b926776f51365","versionId":"1255933","versionStart":"2015-06-01","quote":"GHS02 | 0"},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-5-6-1-2015-06-01","passageId":"p-57b2da3e437b926776f51365","versionId":"1255933","versionStart":"2015-06-01","quote":"Tank vloeibare inerte gassen (bv. N2, Ar, ...) | 3"},{"id":"e11","sourceId":"flemish-vlarem-ii-annex-5-6-1-2015-06-01","passageId":"p-ffabfb94dc3c853aa7b52606","versionId":"1255933","versionStart":"2015-06-01","quote":"Opslag van meer dan 3.000 l H2 in een batterij | 3"},{"id":"e12","sourceId":"flemish-vlarem-ii-annex-5-6-1-2015-06-01","passageId":"p-ffabfb94dc3c853aa7b52606","versionId":"1255933","versionStart":"2015-06-01","quote":"Limieten eigendom | 3"},{"id":"e13","sourceId":"flemish-vlarem-ii-annex-5-6-1-2015-06-01","passageId":"p-57b2da3e437b926776f51365","versionId":"1255933","versionStart":"2015-06-01","quote":"Scheid producten die onderling gevaarlijk kunnen reageren"},{"id":"e14","sourceId":"flemish-vlarem-ii-annex-5-6-1-2015-06-01","passageId":"p-57b2da3e437b926776f51365","versionId":"1255933","versionStart":"2015-06-01","quote":"Tank vloeibare zuurstof | 3"},{"id":"e15","sourceId":"flemish-vlarem-ii-annex-5-6-1-2015-06-01","passageId":"p-57b2da3e437b926776f51365","versionId":"1255933","versionStart":"2015-06-01","quote":"Gevaarlijk product gekenmerkt door gevarenpictogram | Brandbare vloeistoffen"},{"id":"e16","sourceId":"flemish-vlarem-ii-annex-5-6-1-2015-06-01","passageId":"p-57b2da3e437b926776f51365","versionId":"1255933","versionStart":"2015-06-01","quote":"GHS05 | 0"},{"id":"e17","sourceId":"flemish-vlarem-ii-annex-5-6-1-2015-06-01","passageId":"p-57b2da3e437b926776f51365","versionId":"1255933","versionStart":"2015-06-01","quote":"GHS07 | 0"},{"id":"e18","sourceId":"flemish-vlarem-ii-annex-5-6-1-2015-06-01","passageId":"p-57b2da3e437b926776f51365","versionId":"1255933","versionStart":"2015-06-01","quote":"GHS09 | 0"},{"id":"e19","sourceId":"flemish-vlarem-ii-annex-5-6-1-2015-06-01","passageId":"p-57b2da3e437b926776f51365","versionId":"1255933","versionStart":"2015-06-01","quote":"(pictogram: niet opgenomen)"},{"id":"e20","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3635f90ffdd36990cb507b64","versionStart":"2015-06-01","quote":"§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst."},{"id":"e21","sourceId":"flemish-vlarem-ii-1995","passageId":"p-39b7291fbc8868f889b8e172","versionStart":"2017-02-23","quote":"§2. Als in de inrichting naast brandbare vloeistoffen ook gevaarlijke producten ingedeeld in rubriek 17 worden opgeslagen, wordt de opslagplaats verdeeld in verschillende compartimenten volgens bijlage 5.6.1."},{"id":"e22","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f1328fb63b2f550b740cbe3b","versionStart":"2017-02-23","quote":"§6. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn de scheidingsafstanden niet van toepassing op:"},{"id":"e23","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f1328fb63b2f550b740cbe3b","versionStart":"2017-02-23","quote":"1° de producten opgeslagen in laboratoria;"},{"id":"e24","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f1328fb63b2f550b740cbe3b","versionStart":"2017-02-23","quote":"2° de producten waarvan de totale opslagcapaciteit per opslagplaats lager is dan de ondergrens vermeld in rubriek 6.4.1;"},{"id":"e25","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f1328fb63b2f550b740cbe3b","versionStart":"2017-02-23","quote":"3° opslagplaatsen voor maximaal 5000 liter brandbare vloeistoffen in verpakkingen met een inhoudsvermogen van maximaal 30 liter binnen de inrichting."},{"id":"e26","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-c91c23bcbc4e1b8c95d727cb","versionId":"1553163","versionStart":"2026-11-03","quote":"6.4. | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:"},{"id":"e27","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-c91c23bcbc4e1b8c95d727cb","versionId":"1553163","versionStart":"2026-11-03","quote":"| 1° | | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | | | | 3"},{"id":"e28","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3fed11238640e1d08f6acfd7","versionStart":"2017-02-23","quote":"§3. Ten opzichte van bovengrondse compartimenten voor de opslag van brandbare vloeistoffen en gevaarlijke producten worden minimale scheidingsafstanden gerespecteerd zoals vermeld in bijlage 5.6.1."},{"id":"e29","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6eb43c8135d96dc4eb594228","versionStart":"2017-02-23","quote":"§4. De afstanden, vermeld in paragraaf 3, mogen verminderd worden door de constructie van een veiligheidsscherm, op voorwaarde dat de afstand, die horizontaal omheen dit scherm wordt gemeten, tussen het beschouwde compartiment en de elementen, vermeld in bijlage 5.6.1, minstens gelijk is aan de minimale scheidingsafstanden, vermeld in paragraaf 3."},{"id":"e30","sourceId":"flemish-vlarem-ii-1995","passageId":"p-17d982d9f9ffcef5b6650671","versionStart":"2017-02-23","quote":"§5. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kan worden afgeweken van voormelde minimale scheidingsafstanden tussen brandbare vloeistoffen en gevaarlijke producten onderling:"},{"id":"e31","sourceId":"flemish-vlarem-ii-1995","passageId":"p-14ba36fcaf5dffc883f50f19","versionStart":"2017-02-23","quote":"ART. 5.6.1.1.4. (vanaf 2017-02-23)"},{"id":"e32","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-dfcae8c1ac2cec15bba1487f","quote":"200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt"},{"id":"e33","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-77f544353ce16e665b9a8413","versionStart":"2026-11-03","quote":"53° in rubriek 6.4, 3°, wordt aan kolom 6 de code “M2” toegevoegd;"},{"id":"e34","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0ff62a3fd331e5eebcc43b26","versionStart":"2017-02-23","quote":"Voor bovengrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden, alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing."},{"id":"e35","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0ecec0351acc30204b3b3fd4","versionStart":"2017-02-23","quote":"Bij vervanging van de houders, vermeld in paragraaf 1, voldoen de nieuwe houders aan alle voorschriften van deze afdeling, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden."}],"actor":{"text":"The operator of a classified above-ground storage of flammable liquids (rubric 6.4; section 5.6.1 of VLAREM II).","evidenceIds":["e1","e5","e20"]},"action":{"text":"Respects the separation distances of annex 5.6.1 between the flammable liquids and other hazardous products, gas tanks and the property boundary, divides a store that also holds rubric 17 products into compartments according to the annex, and keeps explosive (GHS01) products separate.","evidenceIds":["e2","e5","e13","e21","e28"]},"conditions":[{"text":"The distance to another hazardous product is determined by the hazard pictogram on its label that takes precedence; the precedence pictogram of point c) is not reproduced in Codex.","evidenceIds":["e4","e19"]},{"text":"Where the separation distance is 0 m, the products may be stored together in one compartment.","evidenceIds":["e3"]},{"text":"A safety screen may reduce the distances if the distance measured horizontally around the screen still meets the minimum.","evidenceIds":["e29"]}],"exceptions":[{"text":"A code of good practice for GHS01 products may allow situations other than a separate room.","evidenceIds":["e2"]},{"text":"The environmental permit may deviate from the distances between flammable liquids and hazardous products (code of good practice, safety report or risk analysis).","evidenceIds":["e30"]},{"text":"Unless the permit says otherwise, the distances do not apply to products in laboratories, to products whose total capacity per store is below the lower limit of rubric 6.4 (200 l), or to stores of at most 5,000 l of flammable liquids in packaging of at most 30 l.","evidenceIds":["e22","e23","e24","e25","e26","e27"]},{"text":"The separation distances do not apply to above-ground tanks for flammable liquids that were not classified before 1 June 2015 and are classified in rubric 6.4 from that date (art. 5.6.1.3.18 § 1). New tanks that replace them must meet the rules of the section, except the distance and prohibition rules and the separation distances (§ 2).","evidenceIds":["e34","e35"]}],"quantities":[{"text":"Column 'flammable liquids': oxidising products (GHS03) 5 m; toxic (GHS06) and health-hazard (GHS08) products 2 m; GHS02, GHS05, GHS07 and GHS09 products 0 m.","evidenceIds":["e15","e6","e7","e8","e9","e16","e17","e18"]},{"text":"Tank of liquid inert gas (e.g. N2, Ar), tank of liquid oxygen, storage of more than 3,000 l H2 in a battery, and the property boundary: 3 m.","evidenceIds":["e10","e14","e11","e12"]}],"limitations":["Research package rq-03e52981206270275c2aa4e7aca4d57c (flemish-vlarem-ii-1995). Assigned passages p-3c384c85551ff98813e18ced, p-db0eff04a22c2e2341268802. Phase 2 (9 December 2026): the annex is now quoted from the separately archived Codex article version (flemish-vlarem-ii-annex-5-6-1-2015-06-01, version ID 1255933, passages p-57b2da3e437b926776f51365 and p-ffabfb94dc3c853aa7b52606), whose extraction keeps one table row per line under the header 'Gevaarlijk product gekenmerkt door gevarenpictogram | Brandbare vloeistoffen'. Every distance of the earlier reading was checked against those rows and is unchanged; the rows GHS05, GHS07 and GHS09 (0 m) are now quoted. Art. 5.6.1.1.1 § 1 and art. 5.6.1.1.4 §§ 2-6 (context passages of flemish-vlarem-ii-1995) and rubric 6.4 of the classification list (flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03, version ID 1553163) were added.","Source: Codex Vlaanderen open data. Force: the Codex Vlaanderen consolidation, compared on 9 December 2026 (phase 2 follow-up), shows the versions quoted here of annex 5.6.1 (from 1 June 2015, version ID 1255933, no end date), art. 5.6.1.1.1 (from 1 June 2015), art. 5.6.1.1.4 (from 23 February 2017) and annex 1, rubrics 4 to 7.14 (from 3 November 2026, version ID 1553163) as current, with no later or future version; force rests on the Codex consolidation. Amending decrees (round 3 follow-up, 10 December 2026): the three VLAREM II amending decrees saved in December 2026 were read in full (Codex copies of the decrees as published): the industrial-emissions decree of 1 October 2026 (flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01, Gazette 20 November 2026, in force 3 November 2026 under its art. 76, except arts. 51 to 56, 58 to 60 and 64, which amend VLAREL from 1 January 2027), the air-quality decree of 1 October 2026 (flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01, in force 11 December 2026) and the chemical waste-gas decree of 12 September 2025 (flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12, Gazette 25 November 2025; its VLAREM II amendments apply from 5 December 2025 or, under its art. 100, from 12 December 2026). None of them amends annex 5.6.1, art. 5.6.1.1.1 or art. 5.6.1.1.4. Annex 1 in the version from 3 November 2026 is the result of arts. 40 and 41 of the industrial-emissions decree: column 6 is renamed 'MBS' (environmental management systems), its codes M1 (system checked by an external auditor) and M2 (own system), both under DABM art. 3.3.2, replace the audit letters E and P, the former column 7 (annual reporting under Regulation (EC) No 166/2006) is removed and the VLAREBO column becomes column 7. In rubric 6.4 only point 3° (more than 5,000,000 l, class 1) changes: art. 41, 53° adds the code M2; the rows of rubric 6.4 quoted here (heading and 1°) are not amended. The version from 23 February 2017 of art. 5.6.1.1.4 comes from the Flemish government decree of 27 November 2015 implementing the environmental permit decree, which is archived (flemish-permit-government-decree-2015, in force 23 February 2017 under its art. 798): its art. 338 (p-a5848d25454a6dd101e7b01e) only replaces 'milieuvergunning' by 'omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit' in §§ 5 and 6, and states that the article was inserted by the decree of 16 May 2014. That decree of 16 May 2014 is archived (flemish-environment-clp-technical-update-decree-2014-05-16): from 1 June 2015 its art. 158 inserts chapter 5.6 (p-090402b9f017dd6a114719f9) and its art. 547 inserts annex 5.6.1 (p-91cc0e54c06507ffeefa2373). The archived copy does not contain the text of the annex, so that wording still rests on Codex.","Still open: the precedence pictogram of point c) is not reproduced in Codex ('pictogram: niet opgenomen'); it would be in the Official Gazette text of the amending decree, which was not archived. Art. 5.6.1.1.4 § 6, 2° refers to 'rubriek 6.4.1', which the classification list does not number as such; it is read here as the lower limit of rubric 6.4, 1° (200 l), which is an inference. § 4 also fixes the build of the safety screen (18 cm masonry, 10 cm concrete or equivalent, at least 2 m high and 0.5 m above the containers); it is not repeated here.","Scope: section 5.6.1 applies to stores of flammable liquids classified under rubric 6.4 (art. 5.6.1.1.1 § 1); rubric 6.4, 1° (200 l to 50,000 l) is class 3, with an exclusion only for under 5 tonnes of gas oil, diesel or heating oil at a dwelling. Note that 'flammable liquids' (brandbare vloeistoffen) in VLAREM II are liquids with a flash point above 60 °C up to 250 °C not labelled with a hazard pictogram (art. 1.1.2); diesel labelled GHS02 may instead fall under rubric 17.3.2.1.1. Art. 3.1.1 § 5 (third paragraph) exempts existing storage from siting rules that became applicable or stricter only through the CLP adaptation (see lk-4183d9ab-3497-4013-acc8-fed04e61e406 and lk-3743e9a6-f647-4ec1-a247-d8727da5766f). For older above-ground tanks, art. 5.6.1.3.17 (version from 1 October 2019) must also be read: § 1 defines existing tanks by cut-off dates in 1991 and 1993 (p-5d2ef5fe76f7d45d0855075e), § 2 exempts them from the distance and prohibition rules (p-e1961126c2102ffaadb4764c) and § 5 exempts tanks that replace them from the separation distances (p-8a8d08413bff1aae8efb638f).","For Flie: a yard checklist could remind the office of these distances when it records a fuel or product store; Flie must not certify that a store complies.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e31","e32","e33"],"note":"Start of the archived version of Art. 5.6.1.1.4, the latest start among the quoted rules; annex 5.6.1 applies since 1 June 2015. The quoted wording of rubric 6.4, 1° was already in the Flemish government decree of 16 May 2014, and the change of rubric 6.4 on 3 November 2026 concerned only point 3°. An earlier version may have applied before 23 February 2017."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ca835b0c-ce69-4a9d-bce8-0c6db48a93b6

- inputSha256: `2a221c54ca98b050ebd3e90f7dc9954626ebba4cf793a986307a51cfb9f35c8e`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-fb9d2ac2e18bdd79802a42e4 (context), flemish-vlarem-ii-1995/p-32a956e5f9a96d92793b5555 (cited), flemish-vlarem-ii-1995/p-313e72fbca6825a3a6c88a65 (cited), flemish-vlarem-ii-1995/p-be700103fc8829b8136b1ea3 (cited), flemish-vlarem-ii-1995/p-e2241d167f93a8b2a551daca (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-d0fb4313ed41f1982917feb9 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-82098393bc33fb962bb40abc (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-320a489a5918e8f01b126bcd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ca835b0c-ce69-4a9d-bce8-0c6db48a93b6","kind":"threshold","title":"VLAREM II annex 1, classification list, rubric 2.2.1 a), c) and e) (storage and sorting of waste, manually or with light tools; version from 3 November 2026): sorting inert waste is class 2; separating two or more streams of non-hazardous paper, cardboard, wood, textiles, plastics, metal, glass, rubber and construction and demolition waste is class 2 up to 100 tonnes and class 1 above; hazardous waste is class 2 up to 1 tonne and class 1 above, including bonded asbestos waste (asbestos cement and similar) above 1 tonne, which needs no environmental coordinator (N); 2.2.1 lapses where sorting is part of other classified waste operations; not for temporary storage and sorting at the place of production (for a contractor its operating seat) or at one seat for the same person's seats, for an organised regular removal (rubric 2 title exceptions); subrubrics b) (recycling parks) and d) (sorting of one specific stream) are not covered","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-32a956e5f9a96d92793b5555","versionStart":"2026-11-03","quote":"Art. Rubriek 1 tot 2.3.4.1. (vanaf 2026-11-03)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-be700103fc8829b8136b1ea3","versionStart":"2026-11-03","quote":"2.2.1. | opslag en sortering van: Sorteren is de afvalstoffen manueel of met lichte gereedschappen soort bij soort voegen. Als het sorteren deel is van andere ingedeelde handelingen op afvalstoffen, valt 2.2.1 weg."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-be700103fc8829b8136b1ea3","versionStart":"2026-11-03","quote":"a) | inerte afvalstoffen | 2 | O,T | | | A"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-be700103fc8829b8136b1ea3","versionStart":"2026-11-03","quote":"c) | niet-gevaarlijke afvalstoffen, bestaande uit papier en karton, hout, textiel, kunststoffen, metaal, glas, rubber, bouw- en sloopafval, met een opslagcapaciteit van (het betreft inrichtingen waar twee of meer afvalstromen van elkaar worden gescheiden)\n| | 1° | maximaal 100 ton | 2 | O,T | | | A\n2° | meer dan 100 ton | 1 | O,T | B | M2 | B"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-be700103fc8829b8136b1ea3","versionStart":"2026-11-03","quote":"e) | gevaarlijke afvalstoffen, uitgezonderd de inrichtingen, vermeld in subrubriek 2.2.1, b), met een opslagcapaciteit van:\n1° | maximaal 1 ton andere afvalstoffen dan asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | 2 | O,T\n2° | maximaal 1 ton asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | 2 | O,T\n3° | meer dan 1 ton andere afvalstoffen dan asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | 1 | O,T | A | M2 | B\n4° | meer dan 1 ton asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | 1 | O,T | N | | B"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-313e72fbca6825a3a6c88a65","versionStart":"2026-11-03","quote":"uitzonderingen: De volgende inrichtingen of activiteiten maken onder de vermelde voorwaarden deel uit van de inzameling- en transportketen van afvalstoffen. Ze zijn, tenzij anders bepaald in deze bijlage, geen inrichtingen of activiteiten voor de verwerking van afvalstoffen of handelingen die aan de verwerking van afvalstoffen voorafgaan:"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-313e72fbca6825a3a6c88a65","versionStart":"2026-11-03","quote":"2. de voorlopige opslag en het sorteren van afvalstoffen op hun plaats van productie, als de opslag en het sorteren gebeuren in functie van een georganiseerde regelmatige afvoer van de afvalstoffen. Als de producent van de afvalstoffen zijn normale bedrijfsactiviteit op externe locaties uitoefent, wordt voor toepassing van deze bepaling de exploitatiezetel of bedrijfszetel van de producent beschouwd als de plaats waar de afvalstoffen zijn geproduceerd;"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-313e72fbca6825a3a6c88a65","versionStart":"2026-11-03","quote":"3. de voorlopige opslag en het sorteren, op een exploitatiezetel, van bedrijfsafvalstoffen die afkomstig zijn van verschillende exploitatiezetels van dezelfde natuurlijke persoon of rechtspersoon, als de opslag en sortering gebeuren in functie van een georganiseerde regelmatige afvoer van de afvalstoffen. Deze uitzondering geldt evenwel niet voor afvalstoffen die beheerd of geproduceerd worden door verwerkers van afvalstoffen of door inzamelaars, afvalstoffenhandelaars of -makelaars."},{"id":"e9","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-82098393bc33fb962bb40abc","versionStart":"2026-11-03","quote":"Een aanvraag van een omgevingsvergunning of een melding over rubriek van de indelingslijst, vermeld in artikel 41 van dit besluit, die ingediend is voor de datum van de inwerkingtreding van dit besluit, wordt behandeld en er wordt over beslist op basis van de indelingslijst die opgenomen is in bijlage 1 bij het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, zoals van kracht op de dag waarop de aanvraag of melding is ingediend."}],"actor":{"text":"The operator of an installation storing and sorting waste manually or with light tools that is not covered by the rubric 2 title exceptions (for example a waste processor, collector or dealer, or a company sorting waste not for an organised regular removal).","evidenceIds":["e2","e4"]},"action":{"text":"Classifies the sorting installation under rubric 2.2.1 by waste type and storage capacity.","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"Sorting means putting waste together type by type manually or with light tools; where sorting is part of other classified waste operations, 2.2.1 does not apply.","evidenceIds":["e2"]},{"text":"Non-hazardous mixed streams (paper, cardboard, wood, textile, plastics, metal, glass, rubber, construction and demolition waste) where two or more streams are separated: up to 100 tonnes class 2 (VLAREBO A), above 100 tonnes class 1 (coordinator B, M2, VLAREBO B).","evidenceIds":["e4"]},{"text":"Hazardous waste: up to 1 tonne class 2; above 1 tonne class 1 (other hazardous waste: coordinator A, M2; bonded asbestos waste: coordinator exemption N).","evidenceIds":["e5"]}],"exceptions":[{"text":"Rubric 2 title exceptions (unless the annex provides otherwise): temporary storage and sorting of waste at its place of production for an organised regular removal is part of the collection and transport chain and not a waste-processing installation; for a producer whose normal business activity is carried out at external locations (such as a contractor), its operating seat or head office counts as the place of production.","evidenceIds":["e6","e7"]},{"text":"Also excepted: temporary storage and sorting, at one operating seat, of business waste from several operating seats of the same natural or legal person, for an organised regular removal; this exception does not apply to waste managed or produced by waste processors, collectors, waste dealers or brokers.","evidenceIds":["e6","e8"]}],"timing":[{"text":"Rubric block in its version from 3 November 2026.","evidenceIds":["e1"]}],"quantities":[{"text":"Thresholds of 100 tonnes (non-hazardous mixed streams) and 1 tonne (hazardous waste, bonded asbestos waste).","evidenceIds":["e4","e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); the rubric block is headed 'Art. Rubriek 1 tot 2.3.4.1. (vanaf 2026-11-03)'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The classification list (annex 1 to VLAREM II, 'BIJLAGE 1. INDELINGSLIJST') is extracted as table rows separated by '|' (rubric | description | class | remarks | coordinator | environmental management system | VLAREBO); the passage index mechanically labels these rows 'Art. 5.59.1.2 §3', which is an extraction artefact and not the legal locator. Empty cells and row breaks were read from the extraction and must be checked in the authentic annex.","Mechanical treatment such as crushing and screening falls under rubric 2.2.2 (lk-03573a75-08b1-4b7e-bf72-5ffb2c3b851c, including the class 3 on-site crusher of 2.2.2 h)); subrubrics b) (recycling parks) and d) (sorting of one specific non-hazardous stream: class 2 up to 100 tonnes, class 1 above) were read but are not claimed. The rubric 2 title exceptions 2 and 3 are quoted here from the rubric 2 heading (p-313e72fbca6825a3a6c88a65) and are also proposed on the separate annex-1 source in lk-d6c12e1c-9674-46c8-829e-599379e9cec3; what counts as an 'organised regular removal' is not settled by the text, and Flie must not decide that a yard is or is not classified.","Whether a classified installation of class 1 or 2 needs an environmental permit and one of class 3 a notification follows from the decree of 25 April 2014 and DABM, not from this passage; the class shown here is not by itself proof of permit status, and an existing permit may set other conditions.","Transitional rules: art. 74 of the amending decree of 1 October 2026 covers pending applications and notifications (see the legal validity). No transitional provision for installations already operating under an earlier rubric wording was found in the rubric block; whether an existing permit keeps an earlier classification is unknown.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"],"note":"Start of the archived version of annex 1 (classification list), block \"Rubriek 1 tot 2.3.4.1\", as its own heading shows. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24","transitional":[{"text":"A permit application or notification about a rubric of the classification list named in art. 41 of the decree of 1 October 2026 that was filed before that decree entered into force is handled and decided on the basis of the classification list in force on the day of filing (art. 74).","evidenceIds":["e9"]}]}}
```

## lk-ee459143-ff74-42a6-a1e8-f0d23d6f2367

- inputSha256: `c34557f65e129262dd4bcfa7fb57be4dd902440bc637f5ca277beff80a4bd468`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-fb9d2ac2e18bdd79802a42e4 (context), flemish-vlarem-ii-1995/p-32a956e5f9a96d92793b5555 (cited), flemish-vlarem-ii-1995/p-313e72fbca6825a3a6c88a65 (cited), flemish-vlarem-ii-1995/p-be700103fc8829b8136b1ea3 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-d0fb4313ed41f1982917feb9 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-82098393bc33fb962bb40abc (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-320a489a5918e8f01b126bcd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ee459143-ff74-42a6-a1e8-f0d23d6f2367","kind":"threshold","title":"VLAREM II annex 1, classification list, rubric 2.1.2 (version from 3 November 2026): storage and transfer (overslag) of waste not linked to processing is class 2 up to 1 tonne of bonded asbestos waste, of mixed or hazardous waste or of other waste, and up to 100 tonnes of other waste; class 1 above 100 tonnes of other waste or above 1 tonne of bonded asbestos waste (asbestos cement and other building materials with asbestos in bonded form) or of mixed waste, waste mixtures and hazardous waste; capacities of the same rubric within one environmental-technical unit are added up; not for animal by-products or vehicle wrecks, and not for temporary storage at the place of production (for a contractor its operating seat) or at one seat for the same person's seats, for an organised regular removal (rubric 2 title exceptions)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-32a956e5f9a96d92793b5555","versionStart":"2026-11-03","quote":"Art. Rubriek 1 tot 2.3.4.1. (vanaf 2026-11-03)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-313e72fbca6825a3a6c88a65","versionStart":"2026-11-03","quote":"Als de exploitant in dezelfde milieutechnische eenheid verscheidene activiteiten van dezelfde rubriek verricht, worden de capaciteiten van de activiteiten bij elkaar opgeteld."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-313e72fbca6825a3a6c88a65","versionStart":"2026-11-03","quote":"Opslagcapaciteit: waar opslagcapaciteit wordt gebruikt, wordt de som bedoeld van alle capaciteiten voor opslag van de verschillende soorten afvalstoffen (bijvoorbeeld de gerecupereerde afvalstoffen, de restfracties)."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-313e72fbca6825a3a6c88a65","versionStart":"2026-11-03","quote":"2.1. | opslag en overslag van afvalstoffen opmerking: De opslag en overslag van dierlijke bijproducten die worden beschouwd als afvalstoffen als vermeld in het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, zijn ingedeeld onder de subrubriek 2.2.4 en vallen niet onder deze subrubriek 2.1. De opslag en overslag van voertuigwrakken zijn ingedeeld onder de subrubriek 2.2.2.d) en vallen niet onder deze subrubriek 2.1."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-313e72fbca6825a3a6c88a65","versionStart":"2026-11-03","quote":"2.1.2. | opslag en overslag van afvalstoffen die niet aan verwerking verbonden zijn, met een opslagcapaciteit van (overslag van afvalstoffen is het bijeenvoegen van gelijksoortige afvalstoffen in grotere recipiënten of transportmiddelen met het oog op een rendabeler transport ervan):\na) | maximaal 1 ton afvalstoffen, vermeld in d) | 2 | O,T\nb) | maximaal 1 ton afvalstoffen, vermeld in e) | 2 | O,T\nc) | maximaal 1 ton afvalstoffen, vermeld in f) | 2 | OT\nd) | meer dan 1 ton andere afvalstoffen dan de afvalstoffen, vermeld in e) en f)\n1° tot maximaal 100 ton | 2 | O,T | B | | A\n2° meer dan 100 ton | 1 | O,T | B | M2 | A\ne) | meer dan 1 ton asbesthoudend afval (afval waarvan het totaalgehalte aan asbestvezels groter is dan het bepaalde in artikel 2.3.2.1, § 1, 5°, van het VLAREMA), bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | 1 | O,T | B | M2 | A\nf) | meer dan 1 ton afvalstoffen, bestaande uit al dan niet een combinatie van gemengde afvalstoffen, zoals bepaald in rubriek 2.1.1.b), mengsels van afvalstoffen, zoals bepaald in rubriek 2.1.1.b), en gevaarlijke afvalstoffen | 1 | O,T | B | M2 | A"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-313e72fbca6825a3a6c88a65","versionStart":"2026-11-03","quote":"uitzonderingen: De volgende inrichtingen of activiteiten maken onder de vermelde voorwaarden deel uit van de inzameling- en transportketen van afvalstoffen. Ze zijn, tenzij anders bepaald in deze bijlage, geen inrichtingen of activiteiten voor de verwerking van afvalstoffen of handelingen die aan de verwerking van afvalstoffen voorafgaan:"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-313e72fbca6825a3a6c88a65","versionStart":"2026-11-03","quote":"2. de voorlopige opslag en het sorteren van afvalstoffen op hun plaats van productie, als de opslag en het sorteren gebeuren in functie van een georganiseerde regelmatige afvoer van de afvalstoffen. Als de producent van de afvalstoffen zijn normale bedrijfsactiviteit op externe locaties uitoefent, wordt voor toepassing van deze bepaling de exploitatiezetel of bedrijfszetel van de producent beschouwd als de plaats waar de afvalstoffen zijn geproduceerd;"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-313e72fbca6825a3a6c88a65","versionStart":"2026-11-03","quote":"3. de voorlopige opslag en het sorteren, op een exploitatiezetel, van bedrijfsafvalstoffen die afkomstig zijn van verschillende exploitatiezetels van dezelfde natuurlijke persoon of rechtspersoon, als de opslag en sortering gebeuren in functie van een georganiseerde regelmatige afvoer van de afvalstoffen. Deze uitzondering geldt evenwel niet voor afvalstoffen die beheerd of geproduceerd worden door verwerkers van afvalstoffen of door inzamelaars, afvalstoffenhandelaars of -makelaars."},{"id":"e9","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-82098393bc33fb962bb40abc","versionStart":"2026-11-03","quote":"Een aanvraag van een omgevingsvergunning of een melding over rubriek van de indelingslijst, vermeld in artikel 41 van dit besluit, die ingediend is voor de datum van de inwerkingtreding van dit besluit, wordt behandeld en er wordt over beslist op basis van de indelingslijst die opgenomen is in bijlage 1 bij het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, zoals van kracht op de dag waarop de aanvraag of melding is ingediend."}],"actor":{"text":"The operator of an installation storing and transferring waste (bundling similar waste into larger containers or transport for cheaper transport) not linked to processing and not covered by the rubric 2 title exceptions.","evidenceIds":["e5"]},"action":{"text":"Classifies the storage and transfer under rubric 2.1.2 by waste type and storage capacity, adding capacities of the same rubric within the environmental-technical unit.","evidenceIds":["e2","e5"]},"conditions":[{"text":"Up to 1 tonne of other waste (a), of bonded asbestos waste (b) or of mixed waste, mixtures and hazardous waste (c): class 2, no coordinator letter; more than 1 up to 100 tonnes of other waste (d) 1°): class 2 with coordinator B; more than 100 tonnes of other waste (d) 2°), more than 1 tonne of bonded asbestos waste (e) or more than 1 tonne of mixed waste, mixtures and hazardous waste (f): class 1 with coordinator B and M2.","evidenceIds":["e5"]},{"text":"Waste counts as asbestos-containing for 2.1.2 e) when its total asbestos-fibre content exceeds the limit of VLAREMA art. 2.3.2.1, § 1, 5°, and it consists of asbestos cement or other building materials with asbestos in bonded form.","evidenceIds":["e5"]},{"text":"Capacities of the same rubric within one environmental-technical unit are added up; storage capacity means the sum of all capacities for storing the different kinds of waste.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"Rubric 2 title exceptions (unless the annex provides otherwise): temporary storage and sorting of waste at its place of production for an organised regular removal is part of the collection and transport chain and not a waste-processing installation; for a producer whose normal business activity is carried out at external locations (such as a contractor), its operating seat or head office counts as the place of production.","evidenceIds":["e6","e7"]},{"text":"Also excepted: temporary storage and sorting, at one operating seat, of business waste from several operating seats of the same natural or legal person, for an organised regular removal; this exception does not apply to waste managed or produced by waste processors, collectors, waste dealers or brokers.","evidenceIds":["e6","e8"]},{"text":"Storage and transfer of animal by-products that are waste falls under subrubric 2.2.4 and of vehicle wrecks under 2.2.2 d), not under 2.1.","evidenceIds":["e4"]}],"timing":[{"text":"Rubric block in its version from 3 November 2026.","evidenceIds":["e1"]}],"quantities":[{"text":"Thresholds of 1 tonne (bonded asbestos waste, mixed waste, mixtures and hazardous waste) and 100 tonnes (other waste) storage capacity.","evidenceIds":["e5"]}],"limitations":["Split in LR5 from lk-cdb4c753-d822-49eb-856c-689ebf9df9ff; passages: p-313e72fbca6825a3a6c88a65 (rubric 2 heading, title exceptions and rubric 2.1), p-32a956e5f9a96d92793b5555 (block header).","Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); the rubric block is headed 'Art. Rubriek 1 tot 2.3.4.1. (vanaf 2026-11-03)'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The classification list (annex 1 to VLAREM II, 'BIJLAGE 1. INDELINGSLIJST') is extracted as table rows separated by '|' (rubric | description | class | remarks | coordinator | environmental management system | VLAREBO); the passage index mechanically labels these rows 'Art. 5.59.1.2 §3', which is an extraction artefact and not the legal locator. Empty cells and row breaks were read from the extraction and must be checked in the authentic annex.","Whether a classified installation of class 1 or 2 needs an environmental permit and one of class 3 a notification follows from the decree of 25 April 2014 and DABM, not from this passage; the class shown here is not by itself proof of permit status, and an existing permit may set other conditions.","The fibre-content limit of VLAREMA art. 2.3.2.1, § 1, 5° was not read for this record and stays unknown here. The title exceptions are also proposed on the separate annex-1 source in lk-d6c12e1c-9674-46c8-829e-599379e9cec3; what counts as an 'organised regular removal' is not settled by the text. Flie must not decide that a yard is or is not classified.","Transitional rules: art. 74 of the amending decree of 1 October 2026 covers pending applications and notifications (see the legal validity). No transitional provision for installations already operating under an earlier rubric wording was found in the rubric block; whether an existing permit keeps an earlier classification is unknown.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-cdb4c753-d822-49eb-856c-689ebf9df9ff","evidenceIds":["e5"],"note":"Atomic successor: rubric 2.1.2 (storage and transfer not linked to processing)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"],"note":"Start of the archived version of annex 1 (classification list), block \"Rubriek 1 tot 2.3.4.1\", as its own heading shows. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24","transitional":[{"text":"A permit application or notification about a rubric of the classification list named in art. 41 of the decree of 1 October 2026 that was filed before that decree entered into force is handled and decided on the basis of the classification list in force on the day of filing (art. 74).","evidenceIds":["e9"]}]}}
```

## lk-27646243-d5eb-4155-8b0f-4cd90d9c5791

- inputSha256: `3dc1cb4ef5ebea2aea2ef6f0bd329be45db2ef4aec7b1624e590786086c1985b`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e3c10cc98e4a645217a341a4 (context), flemish-vlarem-ii-1995/p-54ff44ac08f26944db24fb6e (cited), flemish-vlarem-ii-1995/p-4f8b3198ac9d0c083b26ed41 (cited), flemish-vlarem-ii-1995/p-ff39ed8846f1a9ed094d5f6e (context), flemish-vlarem-ii-1995/p-a2300d3a73ff4ef366d18961 (context), flemish-vlarem-ii-1995/p-a4f55eb337eb0996be2c044a (cited), flemish-vlarem-ii-1995/p-58194de3c671807a6bd4c83c (context), flemish-vlarem-ii-1995/p-0f774482b41e248fe316019b (context), flemish-vlarem-ii-1995/p-28bbdbf39532d9e4451d2714 (cited), flemish-vlarem-ii-1995/p-c2725fe15e6d8116eaf96dcb (context), flemish-vlarem-ii-1995/p-76d913b130a59cad16b0a94c (context), flemish-vlarem-ii-1995/p-9f032c885f5f4c0eaf3a4c3f (cited), flemish-vlarem-ii-1995/p-9ed01e47fe7b27bb9dc23111 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-27646243-d5eb-4155-8b0f-4cd90d9c5791","kind":"obligation","title":"VLAREM II annex 5.17.7, point 1 (systems to prevent overfilling built from 1 January 2025, version from 1 January 2025): the operator or his appointee tests the working of the overfill system every year; the check of its working is also part of the periodic inspection by the recognised environmental expert, the competent expert or the recognised technician","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-54ff44ac08f26944db24fb6e","versionStart":"2025-01-01","quote":"BIJLAGE 5.17.7. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4f8b3198ac9d0c083b26ed41","versionStart":"2025-01-01","quote":"De goede werking van het systeem tegen overvulling wordt jaarlijks getest door de exploitant of zijn aangestelde."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4f8b3198ac9d0c083b26ed41","versionStart":"2025-01-01","quote":"De controle van de goede werking van het systeem tegen overvulling maakt deel uit van het periodieke onderzoek door de erkende milieudeskundige, de bevoegde deskundige of de erkende technicus."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f55eb337eb0996be2c044a","versionStart":"2025-01-01","quote":"4° om overvulling te voorkomen, wordt bij de vaste houders in een van de volgende systemen tegen overvulling voorzien conform bijlage 5.17.7, die bij dit besluit is gevoegd:"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28bbdbf39532d9e4451d2714","versionStart":"2025-01-01","quote":"1° een van de volgende systemen conform bijlage 5.17.7:"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f55eb337eb0996be2c044a","versionStart":"2025-01-01","quote":"ART. 5.6.1.1.10. (vanaf 2025-01-01)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28bbdbf39532d9e4451d2714","versionStart":"2025-01-01","quote":"ART. 6.5.1.3. (vanaf 2025-01-01)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9f032c885f5f4c0eaf3a4c3f","versionStart":"2025-01-01","quote":"Deze bijlage is van toepassing op systemen om overvulling te voorkomen, die gebouwd zijn vanaf 1 januari 2025."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9f032c885f5f4c0eaf3a4c3f","versionStart":"2025-01-01","quote":"Behoudens andersluidende bepalingen voldoen systemen om overvulling te voorkomen die vóór 1 januari 2025 gebouwd zijn, aan de bepalingen van bijlage 5.17.7, zoals van toepassing vóór 1 januari 2025."}],"actor":{"text":"The operator (exploitant) of a tank fitted with an overfill system under the referring articles, or his appointee ('aangestelde').","evidenceIds":["e2"]},"action":{"text":"Tests the working of the overfill system every year.","evidenceIds":["e2"]},"conditions":[{"text":"Context: the check of the working of the overfill system is part of the periodic inspection by the recognised environmental expert, competent expert or recognised technician; that inspection does not replace the yearly test on the wording.","evidenceIds":["e3"]},{"text":"The annex applies to tanks that the referring articles require to have an overfill system conforming to it (for example art. 5.6.1.1.10, 4°, and art. 6.5.1.3, 1°).","evidenceIds":["e4","e5"]},{"text":"The annex applies to systems to prevent overfilling that were built from 1 January 2025 (annex 5.17.7, point 2.6).","evidenceIds":["e9"]}],"exceptions":[{"text":"Systems built before 1 January 2025 meet annex 5.17.7 as it applied before that date, unless provided otherwise (point 2.6).","evidenceIds":["e10"]}],"timing":[{"text":"Every year; annex version from 1 January 2025.","evidenceIds":["e2","e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), annex 5.17.7 in the version 'vanaf 2025-01-01', the only version in that copy. The later dated Codex copy flemish-vlarem-ii-1995-codex-2026-12-13 (versions in force on 13 December 2026) lists the same single version of annex 5.17.7, word for word identical, with no later or future version; force rests on the Codex consolidation, and the Official Gazette texts of the amending decrees were not read.","The annex applies through the articles that refer to it, for example art. 5.6.1.1.10, 4° (rubric 6.4 flammable liquids) and art. 6.5.1.3, 1° (private heating-oil tanks of chapter 6.5), both quoted here as context; other referring articles (for example art. 5.17.4.1.16 for dangerous liquids) were not re-read for this record.","Extraction anomaly: the annex text is mechanically labelled 'Art. 6.5.7.2' in the passage index because it follows that article; the annex heading in the text ('BIJLAGE 5.17.7. (vanaf 2025-01-01)') shows the real location.","The text does not say how the yearly test is recorded. For a company with its own depot tank, the yearly test is an internal recurring task Flie could schedule and record as the company's own note.","The determination of the admissible quantity before filling and the design rules of the systems are separate successors, lk-9c90e34e-76a2-4cab-befa-2a3105314825 and lk-33c517bf-b7f5-48bc-90d9-55b274939d26.","The text of annex 5.17.7 as it applied before 1 January 2025 is not archived and was not read; whether it held the same rule for older systems is unknown.","Split from the compound record lk-6d01c539-7f20-4888-a7bf-45c678918023, which joined rules of annex 5.17.7, point 1, with different addressees and triggers (yearly test, determination before each filling, design of the systems); this record states the yearly test of the overfill system.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-6d01c539-7f20-4888-a7bf-45c678918023","evidenceIds":["e2"],"note":"Atomic successor: annex 5.17.7, point 1, yearly test of the overfill system by the operator or his appointee."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e7","e8","e1","e9"],"note":"Start of the version printed in the Codex Vlaanderen text: the date in the heading of the quoted annex 5.17.7, the same as that of the quoted Art. 5.6.1.1.10 and Art. 6.5.1.3. It applies to systems built from that date; an earlier version may have applied before it."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-33c517bf-b7f5-48bc-90d9-55b274939d26

- inputSha256: `c2e29b37c1db1c72c8eab41039bc961e57eea453ebf9c77a6c33219b399d89ee`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e3c10cc98e4a645217a341a4 (context), flemish-vlarem-ii-1995/p-54ff44ac08f26944db24fb6e (cited), flemish-vlarem-ii-1995/p-4f8b3198ac9d0c083b26ed41 (cited), flemish-vlarem-ii-1995/p-ff39ed8846f1a9ed094d5f6e (context), flemish-vlarem-ii-1995/p-a2300d3a73ff4ef366d18961 (context), flemish-vlarem-ii-1995/p-a4f55eb337eb0996be2c044a (cited), flemish-vlarem-ii-1995/p-58194de3c671807a6bd4c83c (context), flemish-vlarem-ii-1995/p-0f774482b41e248fe316019b (context), flemish-vlarem-ii-1995/p-28bbdbf39532d9e4451d2714 (cited), flemish-vlarem-ii-1995/p-c2725fe15e6d8116eaf96dcb (context), flemish-vlarem-ii-1995/p-76d913b130a59cad16b0a94c (context), flemish-vlarem-ii-1995/p-9f032c885f5f4c0eaf3a4c3f (cited), flemish-vlarem-ii-1995/p-9ed01e47fe7b27bb9dc23111 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-33c517bf-b7f5-48bc-90d9-55b274939d26","kind":"obligation","title":"VLAREM II annex 5.17.7, point 1 (systems to prevent overfilling built from 1 January 2025, version from 1 January 2025): the overfill system is an emergency system that limits human error and may not be a means to reach maximum filling; the systems must be designed and tuned so that the working of the installation can be checked before filling starts; an overfill system and a level measurement are two separate, independent systems; the 95 % acoustic-warning and 98 % automatic shut-off settings that the annex describes are set by the referring articles (for example art. 5.6.1.1.10, 4°, and art. 6.5.1.3, 1°, with alarm-whistle transitions until 31 December 2027 and 31 December 2035)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-54ff44ac08f26944db24fb6e","versionStart":"2025-01-01","quote":"BIJLAGE 5.17.7. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4f8b3198ac9d0c083b26ed41","versionStart":"2025-01-01","quote":"Er wordt benadrukt dat het systeem tegen overvulling een noodsysteem is dat menselijke fouten beperkt. Het systeem tegen overvulling mag geen systeem zijn om maximale vulling van de houder te verkrijgen. Bijgevolg zal bij een correcte vuloperatie het systeem tegen overvulling niet geactiveerd worden."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4f8b3198ac9d0c083b26ed41","versionStart":"2025-01-01","quote":"De bovenvermelde systemen moeten zodanig ontworpen en afgestemd worden dat een controle van de goede werking van de installatie mogelijk is vóór het starten van de vuloperatie."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4f8b3198ac9d0c083b26ed41","versionStart":"2025-01-01","quote":"Om overvulling te voorkomen, voorziet de reglementering in de plaatsing van een systeem tegen overvulling dat ingesteld moet worden op maximaal 95% van het nominale waterinhoudsvermogen als het gaat om een waarschuwingssysteem dat een akoestisch signaal geeft, of op maximaal 98% van het nominale waterinhoudsvermogen als het gaat om een beveiligingssysteem dat automatisch de vloeistoftoevoer zal afsluiten, als de houder de maximale vullingsgraad bereikt heeft."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4f8b3198ac9d0c083b26ed41","versionStart":"2025-01-01","quote":"Een systeem tegen overvulling en een peilmeting zijn twee aparte, van elkaar onafhankelijke systemen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f55eb337eb0996be2c044a","versionStart":"2025-01-01","quote":"4° om overvulling te voorkomen, wordt bij de vaste houders in een van de volgende systemen tegen overvulling voorzien conform bijlage 5.17.7, die bij dit besluit is gevoegd:"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f55eb337eb0996be2c044a","versionStart":"2025-01-01","quote":"a) een overvulwaarschuwingssysteem met een akoestisch signaal dat verwittigt zodra de te vullen houder voor 95% is gevuld, en dat hoorbaar is voor de leverancier. Het voormelde systeem kan mechanisch of elektronisch zijn. Een houder die is geplaatst voor 1 januari 2025, met alleen een alarmfluit als waarschuwingssysteem is maar afdoende tot en met 31 december 2027 om te voldoen aan deze bepaling;"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f55eb337eb0996be2c044a","versionStart":"2025-01-01","quote":"b) een overvulbeveiligingssysteem waarbij de vloeistoftoevoer automatisch wordt afgesloten zodra de te vullen houder voor maximaal 98% is gevuld."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28bbdbf39532d9e4451d2714","versionStart":"2025-01-01","quote":"1° een van de volgende systemen conform bijlage 5.17.7:"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28bbdbf39532d9e4451d2714","versionStart":"2025-01-01","quote":"Een houder die geplaatst is voor 1 januari 2025, met alleen een alarmfluit als waarschuwingssysteem is maar afdoende tot en met 31 december 2035;"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f55eb337eb0996be2c044a","versionStart":"2025-01-01","quote":"ART. 5.6.1.1.10. (vanaf 2025-01-01)"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28bbdbf39532d9e4451d2714","versionStart":"2025-01-01","quote":"ART. 6.5.1.3. (vanaf 2025-01-01)"},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9f032c885f5f4c0eaf3a4c3f","versionStart":"2025-01-01","quote":"Deze bijlage is van toepassing op systemen om overvulling te voorkomen, die gebouwd zijn vanaf 1 januari 2025."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9f032c885f5f4c0eaf3a4c3f","versionStart":"2025-01-01","quote":"Behoudens andersluidende bepalingen voldoen systemen om overvulling te voorkomen die vóór 1 januari 2025 gebouwd zijn, aan de bepalingen van bijlage 5.17.7, zoals van toepassing vóór 1 januari 2025."}],"actor":{"text":"The annex names no actor; the design rules address whoever designs, builds and tunes the overfill system, and the referring articles require the tank to be fitted with such a system.","evidenceIds":["e3","e6","e9"]},"action":{"text":"The overfill and level-measuring systems are designed and tuned so that a check of the working of the installation is possible before filling starts, and are kept as two separate, independent systems.","evidenceIds":["e3","e5"]},"conditions":[{"text":"The overfill system is an emergency system limiting human error and must not be a system to reach maximum filling; in a correct filling it is not activated.","evidenceIds":["e2"]},{"text":"The annex describes the settings as what 'de reglementering' provides: at most 95 % of the nominal water capacity for an acoustic warning system or at most 98 % for an automatic shut-off system.","evidenceIds":["e4"]},{"text":"Art. 5.6.1.1.10, 4° (rubric 6.4 flammable liquids): an overfill warning system with an acoustic signal at 95 %, audible to the supplier, or an overfill protection system shutting off supply automatically at no more than 98 %.","evidenceIds":["e6","e7","e8"]},{"text":"Art. 6.5.1.3, 1° (chapter 6.5 private heating-oil tanks): the tank is fitted with one of the systems conforming to annex 5.17.7.","evidenceIds":["e9"]},{"text":"The annex applies to systems to prevent overfilling that were built from 1 January 2025 (annex 5.17.7, point 2.6).","evidenceIds":["e14"]}],"exceptions":[{"text":"Art. 5.6.1.1.10, 4°, a): a tank placed before 1 January 2025 with only an alarm whistle as warning system suffices until 31 December 2027.","evidenceIds":["e7"]},{"text":"Art. 6.5.1.3, 1°, a): a tank placed before 1 January 2025 with only an alarm whistle as warning system suffices until 31 December 2035.","evidenceIds":["e10"]},{"text":"Systems built before 1 January 2025 meet annex 5.17.7 as it applied before that date, unless provided otherwise (point 2.6).","evidenceIds":["e15"]}],"timing":[{"text":"Annex and articles in their versions from 1 January 2025; alarm-whistle transitions until 31 December 2027 (art. 5.6.1.1.10) and 31 December 2035 (art. 6.5.1.3).","evidenceIds":["e1","e7","e10"]}],"quantities":[{"text":"95 % (acoustic warning) and 98 % (automatic shut-off) of the nominal water capacity.","evidenceIds":["e4","e7","e8"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), annex 5.17.7 in the version 'vanaf 2025-01-01', the only version in that copy. The later dated Codex copy flemish-vlarem-ii-1995-codex-2026-12-13 (versions in force on 13 December 2026) lists the same single version of annex 5.17.7, word for word identical, with no later or future version; force rests on the Codex consolidation, and the Official Gazette texts of the amending decrees were not read. Arts. 5.6.1.1.10 and 6.5.1.3 are quoted in their versions from 1 January 2025; the dated copy of 13 December 2026 lists the same single versions.","The annex applies through the articles that refer to it, for example art. 5.6.1.1.10, 4° (rubric 6.4 flammable liquids) and art. 6.5.1.3, 1° (private heating-oil tanks of chapter 6.5), both quoted here as context; other referring articles (for example art. 5.17.4.1.16 for dangerous liquids) were not re-read for this record.","Extraction anomaly: the annex text is mechanically labelled 'Art. 6.5.7.2' in the passage index because it follows that article; the annex heading in the text ('BIJLAGE 5.17.7. (vanaf 2025-01-01)') shows the real location.","Other referring articles (for example art. 5.17.4.1.16 for dangerous liquids) may carry their own settings and transitions; they were not re-read for this record. Much of the annex addresses system builders and the experts who inspect them.","The yearly test and the determination before filling are separate successors, lk-27646243-d5eb-4155-8b0f-4cd90d9c5791 and lk-9c90e34e-76a2-4cab-befa-2a3105314825.","The text of annex 5.17.7 as it applied before 1 January 2025 is not archived and was not read; whether it held the same rule for older systems is unknown.","Split from the compound record lk-6d01c539-7f20-4888-a7bf-45c678918023, which joined rules of annex 5.17.7, point 1, with different addressees and triggers (yearly test, determination before each filling, design of the systems); this record states the design and setting rules of the systems, with the settings bound to the referring articles.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-6d01c539-7f20-4888-a7bf-45c678918023","evidenceIds":["e3","e5"],"note":"Atomic successor: annex 5.17.7, point 1, design of the overfill and level-measuring systems, settings bound to the referring articles."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e12","e13","e1","e14"],"note":"Start of the version printed in the Codex Vlaanderen text: the date in the heading of the quoted annex 5.17.7, the same as that of the quoted Art. 5.6.1.1.10 and Art. 6.5.1.3. It applies to systems built from that date; an earlier version may have applied before it."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9c90e34e-76a2-4cab-befa-2a3105314825

- inputSha256: `a7ace123a3db4031d9c37562625e92067ac87f4a5d9019a9f0ef21f559ebe4c0`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e3c10cc98e4a645217a341a4 (context), flemish-vlarem-ii-1995/p-54ff44ac08f26944db24fb6e (cited), flemish-vlarem-ii-1995/p-4f8b3198ac9d0c083b26ed41 (cited), flemish-vlarem-ii-1995/p-ff39ed8846f1a9ed094d5f6e (context), flemish-vlarem-ii-1995/p-a2300d3a73ff4ef366d18961 (context), flemish-vlarem-ii-1995/p-a4f55eb337eb0996be2c044a (cited), flemish-vlarem-ii-1995/p-58194de3c671807a6bd4c83c (context), flemish-vlarem-ii-1995/p-0f774482b41e248fe316019b (context), flemish-vlarem-ii-1995/p-28bbdbf39532d9e4451d2714 (cited), flemish-vlarem-ii-1995/p-c2725fe15e6d8116eaf96dcb (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-a950e93601835f29e927ff57 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-256b709a51b33a30e8f1e701 (cited), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-a75eb364186f783cfa3ba105 (context), flemish-vlarem-ii-1995/p-76d913b130a59cad16b0a94c (context), flemish-vlarem-ii-1995/p-9f032c885f5f4c0eaf3a4c3f (cited), flemish-vlarem-ii-1995/p-9ed01e47fe7b27bb9dc23111 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-9277940993c007a797e02c9a (cited), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-9c6e9421f3b3d5a7d74a6f7e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9c90e34e-76a2-4cab-befa-2a3105314825","kind":"obligation","title":"VLAREM II annex 5.17.7, point 1 (systems to prevent overfilling, version from 1 January 2025): before filling of a tank begins, the maximum admissible quantity of liquid to be added is determined beforehand with a suitable level-measuring system and any associated gauge table; the liquid level in the tank must therefore be available at the filling zone; the annex names no actor for this determination","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-54ff44ac08f26944db24fb6e","versionStart":"2025-01-01","quote":"BIJLAGE 5.17.7. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4f8b3198ac9d0c083b26ed41","versionStart":"2025-01-01","quote":"Voor het vullen mag beginnen, moet de maximaal toegelaten toe te voegen hoeveelheid vloeistof van een houder voorafgaandelijk bepaald worden aan de hand van een geschikt niveaumetingssysteem en de eventueel bijbehorende peiltabel. Bijgevolg moet het vloeistofniveau in de houder beschikbaar zijn ter hoogte van de vulzone."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f55eb337eb0996be2c044a","versionStart":"2025-01-01","quote":"3° elke vulverrichting gebeurt onder het toezicht van de exploitant of zijn aangestelde;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f55eb337eb0996be2c044a","versionStart":"2025-01-01","quote":"4° om overvulling te voorkomen, wordt bij de vaste houders in een van de volgende systemen tegen overvulling voorzien conform bijlage 5.17.7, die bij dit besluit is gevoegd:"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28bbdbf39532d9e4451d2714","versionStart":"2025-01-01","quote":"1° een van de volgende systemen conform bijlage 5.17.7:"},{"id":"e6","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-256b709a51b33a30e8f1e701","versionStart":"2025-01-01","quote":"Bijlage 5.17.7 bij hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 19 januari 1999 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 18 maart 2016, wordt vervangen door de bijlage die als bijlage 3 bij dit besluit is gevoegd."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f55eb337eb0996be2c044a","versionStart":"2025-01-01","quote":"ART. 5.6.1.1.10. (vanaf 2025-01-01)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28bbdbf39532d9e4451d2714","versionStart":"2025-01-01","quote":"ART. 6.5.1.3. (vanaf 2025-01-01)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9f032c885f5f4c0eaf3a4c3f","versionStart":"2025-01-01","quote":"Deze bijlage is van toepassing op systemen om overvulling te voorkomen, die gebouwd zijn vanaf 1 januari 2025.\nBehoudens andersluidende bepalingen voldoen systemen om overvulling te voorkomen die vóór 1 januari 2025 gebouwd zijn, aan de bepalingen van bijlage 5.17.7, zoals van toepassing vóór 1 januari 2025."},{"id":"e10","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-9277940993c007a797e02c9a","versionStart":"2025-01-01","quote":"Dit besluit treedt in werking op 1 januari 2025"}],"actor":{"text":"The annex sentence is passive and names no actor. Under art. 5.6.1.1.10, 3°, every filling takes place under the supervision of the operator or his appointee, so the operator or appointee and the supplier who fills are the likely persons concerned; that attribution is inferred, not stated.","evidenceIds":["e2","e3"]},"action":{"text":"Before filling starts, the maximum quantity that may be added is determined with a suitable level-measuring system and any associated gauge table, and the liquid level is available at the filling zone.","evidenceIds":["e2"]},"conditions":[{"text":"The annex applies to tanks that the referring articles require to have an overfill system conforming to it (for example art. 5.6.1.1.10, 4°, and art. 6.5.1.3, 1°).","evidenceIds":["e4","e5"]},{"text":"The annex applies to overfill-prevention systems built from 1 January 2025. Unless otherwise provided, systems built before that date meet annex 5.17.7 as it applied before 1 January 2025 (annex 5.17.7, point 2.6).","evidenceIds":["e9"]}],"timing":[{"text":"Before each filling begins; annex version from 1 January 2025.","evidenceIds":["e2","e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), annex 5.17.7 in the version 'vanaf 2025-01-01', the only version in that copy. The later dated Codex copy flemish-vlarem-ii-1995-codex-2026-12-13 (versions in force on 13 December 2026) lists the same single version of annex 5.17.7, word for word identical, with no later or future version; force rests on the Codex consolidation, and the Official Gazette texts of the amending decrees were not read.","Annex 5.17.7 as it applied before 1 January 2025 is not archived. Whether it held the same rule for systems built before that date is unknown.","The annex applies through the articles that refer to it, for example art. 5.6.1.1.10, 4° (rubric 6.4 flammable liquids) and art. 6.5.1.3, 1° (private heating-oil tanks of chapter 6.5), both quoted here as context; other referring articles (for example art. 5.17.4.1.16 for dangerous liquids) were not re-read for this record.","Extraction anomaly: the annex text is mechanically labelled 'Art. 6.5.7.2' in the passage index because it follows that article; the annex heading in the text ('BIJLAGE 5.17.7. (vanaf 2025-01-01)') shows the real location.","The yearly test and the design rules of the systems are separate successors, lk-27646243-d5eb-4155-8b0f-4cd90d9c5791 and lk-33c517bf-b7f5-48bc-90d9-55b274939d26.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-6d01c539-7f20-4888-a7bf-45c678918023","evidenceIds":["e2"],"note":"Atomic successor: annex 5.17.7, point 1, determination before filling of the maximum quantity with a level-measuring system, level available at the filling zone."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e6","e7","e8","e1","e10"],"note":"Start of annex 5.17.7 as its own heading shows. Art. 70 of the Flemish decree of 6 September 2024 replaced the annex, and that decree entered into force on 1 January 2025. The annex applies to systems built from that date (point 2.6); an earlier annex applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### employment-contracts-act-1978 p-0db8b87f75a395f4ba491d6b (context by lk-b3824891-1ad6-4824-9c25-b5c417771008)

```text
Art. 3bis.<W 2007-06-03/81, art. 5, 068; Inwerkingtreding : 02-08-2007> Een arbeidsovereenkomst ondertekend met behulp van de elektronische handtekening die wordt gecre�erd door de elektronische identiteitskaart of door middel van een elektronische handtekening die voldoet aan dezelfde veiligheidswaarborgen als de elektronische handtekening die door de elektronische identiteitskaart wordt gecre�erd, wordt gelijkgesteld met een papieren arbeidsovereenkomst ondertekend door middel van een handgeschreven handtekening.
De Koning kan bij een besluit vastgesteld na overleg in de Ministerraad en na advies van de Nationale Arbeidsraad bepalen aan welke veiligheidswaarborgen andere systemen van elektronische handtekening dan de elektronische handtekening die door de elektronische identiteitskaart wordt gecre�erd dienen te voldoen.
Alle aanbieders van een systeem voor het gebruik van de elektronische handtekening kunnen door het Beheerscomit� van de Kruispuntbank voor Sociale Zekerheid laten vaststellen dat hun systeem beantwoordt aan de voorwaarden gesteld door het in het vorige lid genoemd koninklijk besluit. Een lijst van aanbieders van een systeem voor het gebruik van de elektronische handtekening die hun vrijwillige aangifte voor een opname op deze lijst hebben gedaan en wier aangifte aanvaard is wordt door het Beheerscomit� van de Kruispuntbank voor Sociale Zekerheid opgemaakt en ter bekrachtiging doorgestuurd naar de minister die Werk onder zijn bevoegdheid heeft. Indien de minister die Werk onder zijn bevoegdheid heeft, geen opmerkingen formuleert binnen een termijn van vijftien dagen te rekenen vanaf de datum van het versturen van de lijst, wordt ze als bekrachtigd beschouwd. De lijst wordt bekendgemaakt op de website van de Kruispuntbank voor Sociale Zekerheid.
Voor de toepassing van dit artikel worden verstaan onder :
1� " aanbieder van een systeem voor het gebruik van een elektronische handtekening " : elke natuurlijke of rechtspersoon die een systeem voor het gebruik van de elektronische handtekening aanbiedt, waarbij het gebruik van de elektronische handtekening een essentieel element vormt van de aangeboden dienst;
2� " systeem voor het gebruik van een elektronische handtekening " : het geheel van middelen, gegevens, processen en technieken aan de hand waarvan een elektronische handtekening kan worden aangemaakt en geverifieerd.
De werkgever kan niet worden verplicht om het elektronisch afsluiten van arbeidsovereenkomsten in te voeren.
De werknemer kan niet worden verplicht om een arbeidsovereenkomst door middel van een elektronische handtekening aan te gaan.
Een exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst wordt eveneens bij een verlener van een elektronische archiveringsdienst opgeslagen. Deze elektronische opslag is kosteloos in hoofde van de werknemer en dient ten minste gewaarborgd te worden totdat een termijn van vijf jaar te rekenen vanaf het eindigen van de arbeidsovereenkomst is verstreken. De toegang van de werknemer tot het bewaarde exemplaar is te allen tijde gewaarborgd. Drie maanden voor het verstrijken van deze periode vraagt de verlener van de elektronische archiveringsdienst aan de werknemer, via aangetekende zending, wat er dient te gebeuren met het bij hem bewaarde exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst. Wanneer de werknemer dit wenst, maakt de verlener van de elektronische archiveringsdienst dit document, in een leesbare en gebruiksklare vorm, over aan de vzw SIGeDIS, opgericht overeenkomstig artikel 12 van het koninklijk besluit van 12 juni 2006 tot uitvoering van Titel III, hoofdstuk II, van de wet van 23 december 2005 betreffende het generatiepact, met het oog op een overname van de elektronische archiveringsdienst.
Indien de door de Koning aangewezen ambtenaren erom verzoeken en de werkgever niet beschikt over een eigen elektronisch opgeslagen exemplaar van dezelfde arbeidsovereenkomst dat onmiddellijk kan worden voorgelegd, dan moet de werkgever onmiddellijk het exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst aan de door de Koning aangewezen ambtenaren kunnen voorleggen dat opgeslagen wordt bij de verlener van een elektronische archiveringsdienst die aangewezen is conform artikel 6, � 1, 17�, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.
Voor de toepassing van dit artikel wordt onder " verlener van een elektronische archiveringsdienst " verstaan : elke natuurlijke of rechtspersoon die, op verzoek van de werkgever, een dienst verleent in verband met het bewaren van elektronische gegevens, waarbij het bewaren van die elektronische gegevens een essentieel element uitmaakt van de aangeboden dienst.
De verlener van een elektronische archiveringsdienst dient te voldoen aan de voorwaarden inzake het verlenen van diensten [1 van gekwalificeerde elektronische archivering die gesteld worden door boek XII, titel 2, van het Wetboek van economisch recht]1.
----------
(1)<W 2016-07-21/40, art. 35, 083; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>
```

### employment-contracts-act-1978 p-bd67086c57570ba91f50d38d (cited by lk-b3824891-1ad6-4824-9c25-b5c417771008)

```text
Art. 3ter.<Ingevoegd bij W 2007-06-03/81, art. 17; Inwerkingtreding : 02-08-2007> � 1. [2 In het kader van de individuele arbeidsrelatie tussen de werkgever en werknemer kunnen de documenten bedoeld in artikel 21 van deze wet elektronisch worden verstuurd en opgeslagen.]2
� 2. Bij onderling akkoord dat eveneens langs elektronische weg kan worden gesloten, bepalen de werknemer en de werkgever welke van in de vorige paragraaf bedoelde documenten elektronisch verstuurd en opgeslagen worden. Het onderlinge akkoord geldt minstens voor het lopende kalenderjaar.
Na het verstrijken van het in het vorige lid bedoelde kalenderjaar kan zowel de werknemer als de werkgever eenzijdig op het in het vorige lid bedoelde onderlinge akkoord terugkomen door op heldere en ondubbelzinnige wijze te kennen te geven dat ��n of meerdere documenten in het kader van de individuele arbeidsrelatie opnieuw in papieren vorm moet worden meegedeeld.
De mededeling in papieren vorm van de in de vorige paragraaf bedoelde documenten gaat in op de eerste dag van de tweede maand die volgt op de in het vorige lid bedoelde kennisgeving.
� 3. De in de eerste paragraaf bedoelde documenten die elektronisch worden verstuurd en opgeslagen, worden eveneens verstuurd naar en opgeslagen bij een verlener van een elektronische archiveringsdienst. De verlener van een elektronische archiveringsdienst bezorgt zo snel mogelijk een elektronisch ontvangstbewijs. Het elektronische ontvangstbewijs vermeldt de identiteit van de ontvangende werknemer, de aard van het verzonden document en het moment van ontvangst van dit document.
De elektronische opslag bij de verlener van een elektronische archiveringsdienst is kosteloos in hoofde van de werknemer en dient - zonder afbreuk te doen aan langere archiveringstermijnen die bepaald zijn bij wet, decreet of reglement - gewaarborgd te worden totdat een termijn van vijf jaar te rekenen vanaf het eindigen van de arbeidsovereenkomst is verstreken. De toegang van de werknemer tot de bewaarde documenten is te allen tijde gewaarborgd. Drie maanden voor het verstrijken van deze periode vraagt de verlener van de elektronische archiveringsdienst aan de werknemer, via aangetekende zending, wat er dient te gebeuren met de bij hem bewaarde documenten. Wanneer de werknemer dit wenst, maakt de verlener van de elektronische archiveringsdienst de documenten, in een leesbare en gebruiksklare vorm, over aan de vzw SIGeDIS, opgericht overeenkomstig artikel 12 van het koninklijk besluit van 12 juni 2006 tot uitvoering van Titel III, hoofdstuk II, van de wet van 23 december 2005 betreffende het generatiepact, met het oog op een overname van de elektronische archiveringsdienst.
Indien de door de Koning aangewezen ambtenaren erom verzoeken en de werkgever niet beschikt over een eigen elektronisch opgeslagen exemplaar van hetzelfde document dat onmiddellijk kan worden voorgelegd, dan moet de werkgever onmiddellijk aan de door de Koning aangewezen ambtenaren het exemplaar van het document kunnen voorleggen dat opgeslagen wordt bij de verlener van een elektronische archiveringsdienst die aangewezen is conform artikel 6, � 1, 17�, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.
Voor de toepassing van deze paragraaf wordt onder " verlener van een elektronische archiveringsdienst " verstaan : elke natuurlijke of rechtspersoon die, op verzoek van de werkgever, een dienst verleent in verband met het bewaren van elektronische gegevens, waarbij het bewaren van die elektronische gegevens een essentieel element uitmaakt van de aangeboden dienst.
De verlener van een elektronische archiveringsdienst dient te voldoen aan de voorwaarden inzake het verlenen van diensten [1 van gekwalificeerde elektronische archivering die gesteld worden door boek XII, titel 2, van het Wetboek van economisch recht]1.
----------
(1)<W 2016-07-21/40, art. 36, 083; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>
(2)<W 2022-10-07/09, art. 8, 105; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978 p-4e88dd1cc1efc333a5abf3ab (context by lk-b3824891-1ad6-4824-9c25-b5c417771008)

```text
Art. 3quater. <Ingevoegd bij W 2007-06-03/81, art. 18; Inwerkingtreding : 02-08-2007; neemt de inhoud op van het vorige art. 3bis> <W 10-3-1980> Iedere apotheker die beroepsarbeid verricht in een voor het publiek opengestelde apotheek, wordt geacht verbonden te zijn door een arbeidsovereenkomst voor bedienden ten aanzien van de natuurlijke of rechtspersoon die eigenaar of huurder is van de apotheek, tenzij het tegendeel wordt bewezen.
```

### economic-law-code-2013 p-6b486450fa2c0652d6ea10fd (context by lk-dc04cf35-9863-4808-8bd2-bf47e087581e)

```text
Art. VI.45/2. [1 � 1. Onverminderd de overige verplichtingen die worden opgelegd door deze afdeling biedt de onderneming aan de consument, voordat de consument door een overeenkomst op afstand gebonden is, minstens twee verschillende leveringswijzen voor de goederen die hij te koop aanbiedt.
Deze bepaling is enkel van toepassing op overeenkomsten waarbij de levering van de bestelde goederen op Belgisch grondgebied plaatsvindt.
� 2. Paragraaf 1 is niet van toepassing indien er objectieve redenen eigen aan de aangekochte goederen of eigen aan de plaats waar de aangekochte goederen geleverd of gebruikt zijn om slechts ��n leveringswijze aan te bieden. In dat geval verstrekt de onderneming objectieve informatie over de reden waarom aan de consument geen tweede leveringswijze wordt aangeboden.
Paragraaf 1 is niet van toepassing indien de enige aangeboden leveringswijze bestaat in het ophalen van het bestelde goed in een vestigingseenheid van de onderneming.
Paragraaf 1 is niet van toepassing op ondernemingen die minder dan drie jaar geleden zijn opgericht.
De Koning kan na beraadslaging in Ministerraad de goederen of de categorie�n van goederen aanwijzen waarvoor paragraaf 1 niet van toepassing is.
� 3. Vier jaar na de datum van inwerkingtreding evalueert de Federale Overheidsdienst Economie, K.M.O., Middenstand en Energie de toepassing van deze bepaling. Het verslag van deze evaluatie wordt overgemaakt aan de minister, de minister bevoegd voor Middenstand, de minister bevoegd voor Consumenten, en de minister bevoegd voor Post.]1
----------
(1)<Ingevoegd bij W 2024-02-09/19, art. 18, 129; Inwerkingtreding : 31-03-2024>
```

### economic-law-code-2013 p-f7c4804c10787c0c09983f33 (cited by lk-dc04cf35-9863-4808-8bd2-bf47e087581e)

```text
Art. VI.46.[1 � 1. De onderneming verstrekt de in artikel VI.45, � 1, genoemde informatie aan de consument of stelt deze beschikbaar, op een wijze die passend is voor de gebruikte techniek voor communicatie op afstand, in een duidelijke en begrijpelijke taal. Voor zover deze informatie op een duurzame gegevensdrager wordt verstrekt, is zij in leesbare vorm.
� 2. Indien een overeenkomst op afstand die op elektronische wijze wordt gesloten een betalingsverplichting voor de consument inhoudt, wijst de onderneming de consument op duidelijke en in het oog springende manier en onmiddellijk voordat de consument zijn bestelling plaatst, op de in artikel VI.45, � 1, 1�, 5�, 15� [5 , 16� en 22�]5, genoemde informatie.
De onderneming ziet erop toe dat de consument bij het plaatsen van zijn bestelling, uitdrukkelijk erkent dat de bestelling een betalingsverplichting inhoudt. Indien het plaatsen van een bestelling inhoudt dat een knop of een soortgelijke functie moet worden aangeklikt, wordt de knop of soortgelijke functie op een goed leesbare wijze aangemerkt met alleen de woorden "bestelling met betalingsverplichting" of een overeenkomstige ondubbelzinnige formulering waaruit blijkt dat het plaatsen van de bestelling een verplichting inhoudt om de onderneming te betalen. Indien aan de bepalingen van dit lid niet is voldaan is de consument niet door de overeenkomst of de bestelling gebonden.
� 3. Op de websites waarop handel wordt gedreven wordt uiterlijk aan het begin van het bestelproces duidelijk en leesbaar aangegeven of er beperkingen gelden voor de levering en welke betaalmiddelen worden aanvaard.
� 4. [3 Indien de overeenkomst wordt gesloten met behulp van een middel voor communicatie op afstand dat beperkte ruimte of tijd biedt voor het tonen van de informatie, verstrekt de onderneming, bij of via dat specifieke middel voordat de overeenkomst wordt gesloten, ten minste de precontractuele informatie betreffende de voornaamste kenmerken van de goederen of diensten, de identiteit van de onderneming, de totale prijs, het herroepingsrecht, de duur van de overeenkomst en, in geval van overeenkomsten voor onbepaalde tijd, de voorwaarden om de overeenkomst te be�indigen, zoals bedoeld in respectievelijk artikel VI.45, � 1, 1�, 2�, 5�, 8� en 15�, met uitzondering van het onder 8� bedoelde en in bijlage 2 bij dit boek opgenomen modelformulier voor herroeping. De overige in artikel VI.45, � 1, bedoelde informatie, met inbegrip van het modelformulier voor herroeping, wordt door de onderneming op passende wijze aan de consument verstrekt overeenkomstig paragraaf 1.]3
� 5. Onverminderd paragraaf 4 maakt de onderneming, indien zij de consument opbelt met het oogmerk een overeenkomst op afstand te sluiten, aan het begin van het gesprek met de consument, haar identiteit, en desgevallend, de identiteit van de persoon namens wie zij opbelt, alsmede het commerci�le doel van de oproep kenbaar.
� 6. De Koning kan, voor de sectoren van de professionele activiteit of voor de categorie�n van producten die Hij aanwijst, bepalen dat wanneer een overeenkomst per telefoon wordt gesloten, de onderneming het aanbod moet bevestigen aan de consument, die alleen gebonden is nadat hij het aanbod heeft getekend of zijn [2 instemming met behulp van een duurzame gegevensdrager]2 heeft gestuurd. [2 ...]2
[4 � 6/1. Wanneer een overeenkomst per telefoon wordt gesloten, moet de onderneming het aanbod bevestigen aan de consument, die alleen gebonden is nadat hij het aanbod heeft getekend of zijn instemming met behulp van een duurzame gegevensdrager heeft gestuurd voor:
1� overeenkomsten voor de levering van gas of elektriciteit, die niet gereed voor verkoop zijn gemaakt in een beperkt volume of in een bepaalde hoeveelheid, behalve indien de oorspronkelijke duurtijd gelijk blijft en de essenti�le voorwaarden niet wijzigen in het nadeel van de consument;
2� dienstenovereenkomsten of verkoopovereenkomsten betreffende regelmatige levering van goederen, tijdens een commercieel proces ge�nitieerd door de onderneming voor zover de consument nog geen bestaande contractuele relatie heeft met de onderneming.
Het eerste lid is niet van toepassing op contracten gesloten in toepassing van artikel 108, �� 2 en 3, van de wet van 13 juni 2005 betreffende de elektronische communicatie.]4
� 7. De onderneming verstrekt de consument op een duurzame gegevensdrager de bevestiging van de gesloten overeenkomst binnen een redelijke periode na sluiting van de overeenkomst en uiterlijk bij de levering van de goederen of voordat de uitvoering van de dienst begint.
Deze bevestiging omvat:
a) alle in artikel VI.45, � 1, bedoelde informatie, tenzij de onderneming die informatie al v��r de sluiting van de overeenkomst op afstand op een duurzame gegevensdrager aan de consument heeft verstrekt, en
b) desgevallend, de bevestiging van de uitdrukkelijke voorafgaande toestemming en de erkenning van de consument overeenkomstig artikel VI.53, 13�.
� 8. [3 Wanneer de consument wenst dat de verrichting van diensten of de levering van water, gas of elektriciteit, die niet gereed voor verkoop zijn gemaakt in een beperkt volume of in een bepaalde hoeveelheid, of van stadsverwarming, aanvangt tijdens de in artikel VI.47, � 2 bepaalde herroepingstermijn, en de overeenkomst voor de consument een betalingsverplichting inhoudt, vereist de onderneming dat de consument daar uitdrukkelijk om verzoekt en verzoekt de onderneming de consument te erkennen dat hij, zodra de overeenkomst volledig is uitgevoerd door de onderneming, niet meer over een herroepingsrecht zal beschikken.]3]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2018-09-20/14, art. 5, 067; Inwerkingtreding : 20-10-2018>
(3)<W 2022-05-08/01, art. 18, 107; Inwerkingtreding : 28-05-2022>
```

### economic-law-code-2013 p-048ca0d4969ab32f1fcc952e (cited by lk-dc04cf35-9863-4808-8bd2-bf47e087581e)

```text
(4)<W 2024-05-03/21, art. 5, 135; Inwerkingtreding : 10-06-2024>
(5)<W 2026-07-22/06, art. 9, 148; Inwerkingtreding : 27-09-2026>
```

### economic-law-code-2013 p-c0466a7265e2ca8d1f77e705 (context by lk-dc04cf35-9863-4808-8bd2-bf47e087581e)

```text
Art. VI.47. [1 � 1. Onverminderd artikel VI.53 beschikt de consument over een termijn van 14 dagen om de overeenkomst op afstand zonder opgave van redenen te herroepen, en zonder andere kosten te moeten dragen dan die welke in artikel VI.50, � 2, en artikel VI.51 zijn vermeld.
� 2. Onverminderd artikel VI.48, verstrijkt de in paragraaf 1 bedoelde herroepingstermijn 14 dagen na:
1� voor dienstenovereenkomsten, de dag waarop de overeenkomst wordt gesloten;
2� voor verkoopovereenkomsten, de dag waarop de consument of een door de consument aangewezen derde partij, die niet de vervoerder is, de goederen fysiek in bezit neemt of:
a) indien de consument in dezelfde bestelling meerdere goederen heeft besteld die afzonderlijk worden geleverd, de dag waarop de consument of een door de consument aangewezen derde partij, die niet de vervoerder is, het laatste goed fysiek in bezit neemt;
b) indien de levering van een goed bestaat uit verschillende zendingen of onderdelen, de dag waarop de consument of een door de consument aangewezen derde partij, die niet de vervoerder is, de laatste zending of het laatste onderdeel fysiek in bezit neemt;
c) voor overeenkomsten betreffende regelmatige levering van goederen gedurende een bepaalde periode, de dag waarop de consument of een door de consument aangewezen derde partij, die niet de vervoerder is, het eerste goed fysiek in bezit neemt.
3� wat betreft overeenkomsten voor de levering van water, gas of elektriciteit, die niet gereed voor verkoop zijn gemaakt in een beperkt volume of in een bepaalde hoeveelheid, van stadsverwarming, de dag van de sluiting van de overeenkomst.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-5e31d9180c5f305c5825fb75 (context by lk-dc04cf35-9863-4808-8bd2-bf47e087581e)

```text
Art. VI.45.[1 � 1. Voordat de consument door een overeenkomst op afstand daartoe gebonden is, verstrekt de onderneming de consument op duidelijke en begrijpelijke wijze de volgende informatie:
1� de voornaamste kenmerken van de goederen en de diensten voor zover aangepast is aan de gebruikte drager en de goederen of diensten;
2� de identiteit van de onderneming, onder meer haar ondernemingsnummer, haar handelsnaam;
3� [3 het geografisch adres waar de onderneming gevestigd is en het telefoonnummer en e-mailadres van de onderneming; daarnaast bevat de informatie, wanneer de onderneming andere vormen van online communicatie verstrekt waarmee de consument de schriftelijke correspondentie met de onderneming, waaronder de datum en het tijdstip van dergelijke correspondentie, op een duurzame gegevensdrager kan bewaren, gedetailleerde informatie over deze andere vormen; al deze door de onderneming aangeboden communicatiemethoden stellen de consument in staat snel contact met de onderneming op te nemen en effici�nt met haar te communiceren; indien van toepassing verstrekt de onderneming ook het geografische adres en de identiteit van de onderneming namens wie zij optreedt;]3
4� wanneer dat verschilt van het overeenkomstig punt 3� verstrekte adres, het geografische adres van de bedrijfsvestiging van de onderneming, en desgevallend dat van de onderneming voor wiens rekening ze optreedt, waaraan de consument eventuele klachten kan richten;
5� de totale prijs van de goederen of diensten, met inbegrip van alle belastingen, of, als door de aard van het goed of de dienst de prijs redelijkerwijs niet vooraf kan worden berekend, de manier waarop de prijs moet worden berekend, en, desgevallend, alle extra vracht-, leverings- of portokosten en eventuele andere kosten of, indien deze kosten redelijkerwijs niet vooraf kunnen worden berekend, het feit dat er eventueel dergelijke extra kosten verschuldigd kunnen zijn. In het geval van een overeenkomst van onbepaalde duur of een overeenkomst die een abonnement inhoudt, omvat de totale prijs de totale kosten per factureringsperiode. Indien voor dergelijke overeenkomsten een vast tarief van toepassing is, omvat de totale prijs ook de totale maandelijkse kosten. Indien de totale kosten niet redelijkerwijze vooraf kunnen worden berekend, wordt de manier waarop de prijs moet worden berekend, meegedeeld;
6� de kosten voor het gebruik van technieken voor communicatie op afstand voor het sluiten van de overeenkomst wanneer deze kosten op een andere grondslag dan het basistarief worden berekend;
7� de [5 regelingen voor de]5 betaling, levering [5 met inbegrip van, in voorkomend geval, milieuvriendelijke leveringsopties,]5, uitvoering, de termijn waarbinnen de onderneming zich verbindt het goed te leveren of de diensten te verlenen en, desgevallend, het beleid van de onderneming inzake klachtenbehandeling;
8� wanneer een herroepingsrecht bestaat, de voorwaarden, de termijn en de modaliteiten voor de uitoefening van dat recht overeenkomstig artikel VI.49, � 1, alsmede het modelformulier voor herroeping opgenomen als bijlage 2 bij dit boek [4 en, in voorkomend geval, informatie over de beschikbaarheid en de plaats van de herroepingsfunctie bedoeld in artikel VI.61/2]4;
9� desgevallend, het feit dat de consument de kosten van het terugzenden van de goederen zal moeten dragen in geval van herroeping en, indien de goederen door hun aard niet per gewone post kunnen worden teruggezonden, de kosten van het terugzenden van de goederen;
10� ingeval de consument het herroepingsrecht uitoefent nadat hij een verzoek overeenkomstig artikel VI.46, � 8, heeft gedaan, dat de consument gebonden is de onderneming zijn redelijke kosten te vergoeden overeenkomstig artikel VI.51, � 3;
11� indien er niet voorzien is in een herroepingsrecht overeenkomstig artikel VI.53, de informatie dat de consument geen herroepingsrecht heeft of, desgevallend, de omstandigheden waarin de consument zijn herroepingsrecht verliest;
12� een herinnering aan het bestaan van de wettelijke waarborg van conformiteit [2 van de goederen, digitale inhoud en digitale diensten, bepaald door de artikelen 1649bis tot 1649nonies en 1701/1 tot 1701/19 van het oud Burgerlijk Wetboek]2 [5 en, voor wat betreft goederen, de belangrijkste elementen ervan, met inbegrip van de duur van twee jaar, die op een in het oog springende manier wordt verstrekt met behulp van de in paragraaf 1/1 bedoelde geharmoniseerde kennisgeving]5;
13� desgevallend, het bestaan en de voorwaarden van bijstand aan de consument na verkoop, diensten na verkoop en commerci�le garanties;
14� desgevallend, het bestaan van relevante gedragscodes en hoe kopie�n daarvan verkrijgbaar zijn;
15� de duur van de overeenkomst, desgevallend, of, wanneer de overeenkomst van onbepaalde duur is of automatisch verlengd wordt, de voorwaarden voor het opzeggen van de overeenkomst;
16� desgevallend, de minimumduur van de verplichtingen van de consument uit hoofde van de overeenkomst;
17� desgevallend, het bestaan en de voorwaarden van waarborgsommen of andere financi�le garanties die de consument op verzoek van de onderneming moet betalen of bieden;
18� [3 desgevallend, de functionaliteit van goederen met digitale elementen, digitale inhoud en digitale diensten, met inbegrip van toepasselijke technische beveiligingsvoorzieningen;]3
19� [3 desgevallend, iedere relevante compatibiliteit en interoperabiliteit van goederen met digitale elementen, digitale inhoud en digitale diensten waarvan de onderneming op de hoogte is of redelijkerwijs kan worden geacht op de hoogte te zijn;]3
```

### economic-law-code-2013 p-9794f1b7686cf48995297390 (cited by lk-dc04cf35-9863-4808-8bd2-bf47e087581e)

```text
20� desgevallend, de mogelijkheid van toegang tot buitengerechtelijke klachten- en geschillenbeslechtingsprocedures waaraan de onderneming is onderworpen, en de wijze waarop daar toegang toe is;
[3 21� desgevallend, dat de prijs is gepersonaliseerd op basis van geautomatiseerde besluitvorming;]3
[5 22� indien de producent een commerci�le levensduurgarantie van meer dan twee jaar die het gehele goed dekt, zonder extra kosten aan de consument aanbiedt en deze informatie ter beschikking stelt van de onderneming, de informatie dat dat goed onder een dergelijke garantie valt, de duur daarvan en een herinnering aan het bestaan van de wettelijke conformiteitsgarantie, die op een in het oog springende manier worden verstrekt met behulp van het in paragraaf 1/1 bedoelde geharmoniseerde etiket;
23� voor goederen met digitale elementen, voor digitale inhoud en voor digitale diensten, wanneer de informatie door de producent of de aanbieder ter beschikking is gesteld van de onderneming, de minimumperiode, uitgedrukt als een tijdsduur of onder verwijzing naar een datum, waarin de producent of de aanbieder software-updates ter beschikking stelt;
24� desgevallend, de repareerbaarheidsscore voor de goederen;
25� indien de bepaling onder 24� niet van toepassing is en mits de producent de informatie ter beschikking stelt van de onderneming, informatie over de beschikbaarheid en de geraamde kostprijs van, en de procedure voor het bestellen van reserveonderdelen die noodzakelijk zijn om de goederen conform te houden, over de beschikbaarheid van reparatie- en onderhoudsinstructies en over reparatiebeperkingen.]5
[5 � 1/1. De vorm en de inhoud van de in paragraaf 1, 12�, bedoelde geharmoniseerde kennisgeving en van het in paragraaf 1, 22�, bedoelde geharmoniseerde etiket zijn identiek aan de vorm en de inhoud bepaald in de Uitvoeringsverordening (EU) 2025/1960 van de Commissie van 25 september 2025 betreffende het ontwerp en de inhoud van de geharmoniseerde kennisgeving over de wettelijke conformiteitsgarantie en van het geharmoniseerde etiket voor de commerci�le levensduurgarantie.]5
� 2. Bij een openbare veiling, kan de in paragraaf 1, onder 2�, 3� en 4�, bedoelde informatie vervangen worden door de overeenkomstige gegevens van de ministeri�le ambtenaar die belast is met de openbare verkoopverrichtingen.
� 3. De in paragraaf 1, 8�, 9� en 10�, bedoelde informatie kan worden verstrekt door middel van de modelinstructies voor herroeping vermeld in bijlage 1 bij dit boek. De onderneming die deze instructies correct ingevuld aan de consument heeft verstrekt, heeft voldaan aan de informatievoorschriften vastgelegd in paragraaf 1, 8�, 9� en 10�.
� 4. De in paragraaf 1 bedoelde informatie vormt een integraal onderdeel van de overeenkomst op afstand en wordt niet gewijzigd, tenzij de partijen bij de overeenkomst uitdrukkelijk anders overeenkomen.
� 5. Indien de onderneming niet voldaan heeft aan de informatievoorschriften betreffende extra lasten en andere kosten zoals bedoeld in paragraaf 1, 5�, of betreffende de kosten van het terugzenden van de goederen zoals bedoeld in paragraaf 1, 9�, draagt de consument deze lasten of kosten niet.
� 6. De bewijslast voor de naleving van de in dit artikel neergelegde informatievoorschriften ligt bij de onderneming.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2022-03-20/05, art. 14, 106; Inwerkingtreding : 01-06-2022>
(3)<W 2022-05-08/01, art. 16, 107; Inwerkingtreding : 28-05-2022>
(4)<W 2026-07-19/05, art. 9, 147; Inwerkingtreding : 14-08-2026>
(5)<W 2026-07-22/06, art. 8, 148; Inwerkingtreding : 27-09-2026>
Art. VI.45/1.
<Opgeheven bij W 2026-07-19/05, art. 10, 147; Inwerkingtreding : 14-08-2026>
```

### fire-safety-royal-decree-1994 p-319a66ef291578190b0e6c61 (context by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000b)

```text
6.1 Algemeenheden
Om te vermijden dat een brand tussen twee tegenoverstaande gebouwen kan overslaan, mag de straling van een brand op de tegenoverstaande gebouwen niet meer dan 15 kW/m2 bedragen.
Een industriegebouw wordt verondersteld hieraan te voldoen als de afstand ten opzichte van tegenoverstaande gebouwen - in functie van de brandweerstand van de gevel en van de openingen in de gevel - groter is dan of gelijk aan de afstand zoals bepaald in tabel 4.
(Beeld niet opgenomen om technische redenen, zie B.St. van 15-07-2009, p. 49395)
Als de tegenoverstaande gebouwen op hetzelfde perceel zijn gelegen, wordt de afstand bepaald in functie van de gevel met de hoogste brandwerendheid.
Als de tegenoverstaande gebouwen op hetzelfde perceel zijn gelegen, volstaat voor beide gevels E60 als de tussenafstand tussen beide gevels groter is dan of gelijk is aan de hoogte van de hoogste gevel.
6.2 Spiegelsymmetrie ten opzichte van de perceelsgrens
Bij de bepaling van de tussenafstand ten opzichte van gebouwen op naburige percelen dient de afstand tot aan de perceelsgrens groter of gelijk te zijn aan de helft van de minimale tussenafstand.
6.3 Brandbare gestapelde goederen
Opslag van brandbare goederen is enkel toegelaten indien deze goederen op een afstand van tegenoverstaande gebouwen liggen die minstens gelijk is aan de afstand zoals respectievelijk bepaald in punt 6.1 resp. punt 6.2.
6.4 Gebouwen uitgerust met een automatische blusinstallatie
De minimale tussenafstand bepaald in tabel 4 wordt voor de gevels van gebouwen uitgerust met een sprinklerinstallatie gehalveerd.
Indien gebouwen bovendien op hetzelfde perceel gelegen zijn en beide gebouwen uitgerust zijn met een automatische blusinstallatie, is er geen minimale tussenafstand vereist.
6.5 Gemeenschappelijke wanden
De gemeenschappelijke wanden van belendende gebouwen moeten voldoen aan de voorschriften van compartimentwanden, zoals bepaald in 3.4.
6.6 Brandgedrag van daken
De dakbedekking van het industriegebouw behoort tot klasse BROOF (t1).
[10 Deze vereiste is niet van toepassing op groendaken die beantwoorden aan de bepalingen van punt 5 van bijlage 7.]10
7. EVACUATIE
7.1 Aantal uitgangen
```

### fire-safety-royal-decree-1994 p-fa76fb3c5407806ed6242a6d (cited by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000b)

```text
7.1.1 Algemene regel
De gebruikers beschikken over ten minste twee uitgangen die toegang geven tot een veilige plaats. Het eerste gedeelte van de af te leggen weg naar deze uitgangen mag gemeenschappelijk zijn.
De uitgangen zijn gelegen in tegenovergestelde zones.
7.1.2 Slechts één uitgang
Eén uitgang is slechts noodzakelijk :
- voor de lokalen, compartimenten of bouwlagen waar tijdens de normale bedrijfsactiviteiten sporadisch een beperkt aantal personen aanwezig zijn voor onderhoud en controle van de installaties;
- wanneer voor lokalen, compartimenten of bouwlagen met minder dan 50 gebruikers, de af te leggen weg om een veilige plaats te bereiken kleiner is dan deze die gemeenschappelijk mag zijn zoals bepaald in punt 7.2.
7.1.3 Meer dan twee uitgangen
Als de ruimte van het lokaal, compartiment of bouwlaag voorzien is op een mogelijke aanwezigheid van meer dan 500 personen, dan zijn er meer dan twee uitgangen noodzakelijk. Het aantal uitgangen wordt bepaald zoals aangegeven in Tabel 5.
(Beeld niet opgenomen om technische redenen, zie B.St. van 15-07-2009, p. 49396)
7.2 Af te leggen weg tot een uitgang
[2 7.2.1]2 De af te leggen weg tot een uitgang wordt beperkt tot de afstand vermeld in Tabel 6.
(Beeld niet opgenomen om technische redenen, zie B.St. van 15-07-2009, p. 49396)
De wegen naar die uitgangen worden vrij gehouden. Ze zijn zodanig ingeplant dat de aanwezige personen ongehinderd een veilige plaats kunnen bereiken.
Elke uitgang of ontruimingsweg kan in geval van brand onmiddellijk gebruikt worden om het gebouw te verlaten of een veilige plaats te bereiken.
[2 7.2.2 In de lokalen en delen van gebouwen bedoeld in punt 3 van het punt 1.2.1 is de afstand die in geval van evacuatie dient afgelegd te worden niet hoger dan :
- 30 m tot aan een uitgang naar een veilige plaats;
- 45 m tot aan een uitgang naar een veilige plaats wanneer de toegang naar die uitgang via een evacuatieweg of een trappenhuis geschiedt en op voorwaarde dat er niet meer dan 30 m hoeft afgelegd te worden tot aan die evacuatieweg of dat trappenhuis.
Bovendien hebben de wanden van die evacuatieweg en van het trappenhuis een brandweerstand EI 60 en zijn ze uitgerust met brandwerende deuren EI1 30.]2
7.3 Breedte van de uitgangen en ontruimingswegen
```

### fire-safety-royal-decree-1994 p-27d6753db17f3229c5b9ca96 (context by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000b)

```text
De nuttige breedte van de deuren en ontruimingswegen die uitgeven naar buiten of naar een veilige plaats is minstens gelijk aan 0,8 m. Ze is groter of gelijk aan de vereiste nuttige breedte br berekend volgens bijlage 1, rekening houdende met het maximaal aantal personen die zich in normale omstandigheden in het compartiment bevinden.
Enkel deuren die in de vluchtzin opendraaien komen in aanmerking voor de bepaling van de nuttige breedte.
7.4 Veiligheidssignalering en -verlichting
De uitgangen, ontruimingswegen en brandbeveiligingsmiddelen worden aangeduid met goed waarneembare en herkenbare signalisatie die voldoet aan de bepalingen betreffende de veiligheids- en gezondheidssignalering op het werk. Ze worden uitgerust met een veiligheidsverlichting.
Het volgnummer van elke bouwlaag is duidelijk aangebracht op de overlopen en in ontruimingswegen ter hoogte van trappen en liften.
7.5 Alarm en melding
Alle gebruikers worden tijdig op de hoogte gebracht dat er brand is en dat er mogelijkerwijs tot ontruiming van het gebouw overgegaan moet worden.
De industriegebouwen met een oppervlakte groter dan of gelijk aan 500 m2 dienen daartoe uitgerust te zijn met een gepaste alarminstallatie.
In geval van brand, kunnen de gebruikers de brandweer tijdig verwittigen en kan de brandweer in contact treden met een verantwoordelijke van het industriegebouw.
8 VEILIGHEID VAN DE HULPPLOEGEN
8.1 Bereikbaarheid en toegankelijkheid
8.1.1 Algemeenheden
In de nabijheid van het industriegebouw zijn één of meerdere veilige en doelmatige opstelplaatsen ingericht die te allen tijde gemakkelijk bereikbaar zijn voor de voertuigen van de brandweer.
Het aantal en de ligging van de opstelplaatsen zijn, in akkoord met de bevoegde brandweer, zo bepaald dat :
1° de afstand van de brandweertoegang van het gebouw tot een opstelplaats beperkt is;
2° ten minste de helft van de buitenwanden van gebouwen met een [11 grondoppervlakte]11 groter dan of gelijk aan 2 500 m2 bereikbaar is;
3° alle buitenwanden van gebouwen met een [11 grondoppervlakte]11 groter dan of gelijk aan 5 000 m2 bereikbaar zijn en de toegangswegen daartoe niet doodlopend zijn;
4° het opgestelde voertuig geen schade kan oplopen door de brand.
8.1.2 Verbeterde bereikbaarheid
De toelaatbare oppervlakte van de compartimenten van de industriegebouwen kan voor bepaalde klassen (zie tabel 2) verhoogd worden indien deze compartimenten vlot bereikbaar zijn voor de brandbestrijding.
```

### fire-safety-royal-decree-1994 p-926f7104e483401b3cace260 (context by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000b)

```text
Tekst
```

### fire-safety-royal-decree-1994 p-cf0feb19503e93013f112731 (cited by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000b)

```text
Artikel 1. <KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003> De technische specificaties die opgenomen zijn in de bijlagen van dit besluit zijn van toepassing op :
- de op te richten gebouwen;
- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding.
De basisnormen zijn niet van toepassing op bestaande gebouwen.
Als " bestaande gebouwen " worden beschouwd :
- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;
- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998.
```

### fire-safety-royal-decree-1994 p-82402def7f88840bbc03af64 (cited by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000b)

```text
Art. 2.Deze technische specificaties zijn van toepassing op alle [1 ...]1 gebouwen zoals gedefinieerd in de bijlagen bij dit besluit ongeacht hun bestemming.
[1 Ongeacht of een technische specificatie een versoepeling of een verzwaring van de eis inzake brandveiligheid inhoudt, geldt dat een gebouw wordt verondersteld eveneens aan bepaalde technische specificaties te voldoen indien dit gebouw aan de overeenstemmende technische specificaties voldoet die van toepassing zijn op een willekeurig gebouw van dezelfde categorie waarvoor de aanvraag voor de bouw later werd ingediend.]1
----------
(1)<KB 2016-12-07/20, art. 2, 009; Inwerkingtreding : 01-04-2017>
```

### fire-safety-royal-decree-1994 p-611a2d01d1699e8ef3873114 (context by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000b)

```text
Art. 3.De test- en klasseringsmethoden bedoeld in de bijlagen bij dit besluit zijn van toepassing zolang zij niet zijn vervangen door technische specificaties geconcretiseerd ter uitvoering [1 van de Verordening (EU) nr. 305/2011, van het Europees parlement en de Raad van 9 maart 2011 tot vaststelling van geharmoniseerde voorwaarden voor het verhandelen van bouwproducten en tot intrekking van Richtlijn 89/106/EEG van de Raad]1.
Wanneer, gedurende diezelfde periode, met de nodige dokumenten wordt bewezen dat een produkt voldoet aan de eisen van onderhavig besluit, overeenkomstig met gelijkwaardige test- en klasseringsmethodes in een andere Lid-Staat van de E.E.G., wordt dit produkt geacht te voldoen aan de technische specificaties vastgesteld in dit besluit.
----------
(1)<KB 2016-12-07/20, art. 3, 009; Inwerkingtreding : 01-04-2017>
```

### fire-safety-royal-decree-1994 p-f0982cac7c39b2b9cf0c5204 (context by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000b)

```text
8.2 Daken van bijgebouwen.
Indien de beglaasde gevels van een gebouw uitsteken boven bouwwerken, al dan niet met inbegrip van uitspringende daken, luifels, uitkragende delen of andere dergelijke toevoegingen, dan vertonen de eindlaagmaterialen van de dakbedekking van deze bouwwerken de reactie bij brand die bepaald is in punt 8.1 over een afstand, te tellen vanaf de voet van de gevels :
- voor de HG van ten minste 8 m;
- voor de MG en de LG van ten minste 6 m.
8.3 Balkons, galerijen, terrassen
De bekleding van de balkons, galerijen en terrassen vertoont de reactie bij brand die bepaald is in punt 8.1.
[4 Een houten terras op een plat dak wordt verondersteld aan de voorschriften vermeld onder de punt 8.1 te voldoen, met andere woorden aan de klasse BROOF (t1), op voorwaarde dat er aan de volgende voorwaarden voldaan wordt:
- houten terrasplanken: minimale densiteit van 750 kg/m3, dikte van 21 tot 40 mm, minimale breedte van 120 mm, mechanische bevestiging op een houten draagstructuur, evenwijdig met of loodrecht op de dakhelling
- breedte van de voegen tussen de planken: 4 tot 6 mm
- houten draagstructuur: houten onderliggers (minimale densiteit van 750 kg/m3, sectie van 60 x 40 mm), rechtstreeks op het dak geplaatst of met tussenplaatsing van polypropyleen terrasdragers (max. 6 per m2)
- daken onder het houten terras: alle platte daken (helling van 0 tot 20° ) die tot de klasse BROOF (t1) behoren.]4
8.4 [5 ...]5
9. De onderstaande tabel V geeft de klassen weer volgens het in bijlage 5 beschreven classificatiesysteem, die aanvaard kunnen worden voor alle bouwproducten met uitzondering van de vloerbekledingen, ten opzichte van de vereisten van de tabellen I, II, III en IV van de bijlage bij dit besluit. De producten worden beproefd in hun uiteindelijke toepassingsvoorwaarden.
TABEL V
(Tabel niet opgenomen om technische redenen, zie B.St. van 21-09-2012, p. 58557)
10. De onderstaande tabel VI geeft de klassen weer volgens het in bijlage 5 beschreven classificatiesysteem die aanvaard kunnen worden voor de vloerbekledingen, ten opzichte van de voorschriften van de tabellen I, II, III en IV van de bijlage bij dit besluit.
De producten worden beproefd in hun uiteindelijke toepassingsvoorwaarden.
TABEL VI
(Tabel niet opgenomen om technische redenen, zie B.St. van 21-09-2012, p. 58558)
----------
```

### fire-safety-royal-decree-1994 p-0c0fb7880965a83132f48876 (cited by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000b)

```text
(1)<KB 2022-05-20/16, art. 24, 010; Inwerkingtreding : 01-07-2022>
(2)<KB 2022-05-20/16, art. 27, 010; Inwerkingtreding : 01-07-2022>
(3)<KB 2022-05-20/16, art. 28, 010; Inwerkingtreding : 01-07-2022>
(4)<KB 2022-05-20/16, art. 29, 010; Inwerkingtreding : 01-07-2022>
(5)<KB 2022-05-20/16, art. 30, 010; Inwerkingtreding : 01-07-2022>
Art. N6. BIJLAGE 6. - Industriegebouwen
<Ingevoegd bij KB 2009-03-01/42, art. 7, 007; Inwerkingtreding : 15-08-2009>
1. ALGEMEENHEDEN
1.1 Doelstelling
Deze bijlage bepaalt de eisen waaraan het ontwerp, de bouw en de inrichting van industriegebouwen moeten voldoen om :
a) het ontstaan, de ontwikkeling en de voortplanting van brand te voorkomen;
b) de veiligheid van de aanwezigen te waarborgen;
c) preventief het ingrijpen van de brandweer te vergemakkelijken.
1.2 [1 Toepassingsgebied
1.2.1 Deze bijlage is van toepassing op de volgende op te richten gebouwen en de volgende uitbreidingen van bestaande gebouwen, waarvoor de aanvraag voor de bouw wordt ingediend vanaf 15 augustus 2009 :
1. de industriegebouwen;
2. uitbreidingen die na realisatie een industriegebouw zijn;
3. de lokalen of delen van industriegebouwen waarin niet-industriële activiteiten plaatsvinden en waarvan de totale oppervlakte per compartiment kleiner is dan of gelijk aan 500 m, onder volgende voorwaarden :
- in het compartiment hoofdzakelijk industriële activiteiten plaats vinden; de totale oppervlakte van de lokalen voor industriële activiteit is groter dan de overblijvende oppervlakte van het compartiment;
- de niet-industriële activiteiten in deze lokalen de industriële activiteiten in hetzelfde gebouw ondersteunen;
```

### fire-safety-royal-decree-1994 p-fcc659e703cd72986f0939b7 (cited by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000b)

```text
- deze lokalen zich niet onder het evacuatieniveau bevinden;
- het compartiment waarin niet-industriële activiteiten plaats vinden, is niet bestemd voor nachtbezetting;
- het gebouw uitgerust is met een automatische branddetectie-installatie van het type [3 totale]3 bewaking en een alarminstallatie;
- de lokalen waarin niet-industriële activiteiten plaatsvinden, voldoen aan dezelfde voorschriften als diegene die voortvloeien uit de industriële activiteiten in hetzelfde compartiment, met uitzondering van in voorkomend geval de rook- en warmteafvoerinstallatie.
- de evacuatie van die lokalen met niet-industriële activiteiten gebeurt overeenkomstig punt 7.2.2.
1.2.2 Uitgesloten van het toepassingsgebied van deze bijlage zijn echter :
1. de industriegebouwen met slechts één bouwlaag, waarvan de totale oppervlakte kleiner dan of gelijk aan 100 m is;
2. de industriële installaties en industriële activiteiten die niet in gebouwen gelegen zijn;
3. de delen van industriegebouwen, waarin geen industriële activiteiten plaats vinden en waarvan de totale oppervlakte van de bouwlagen per compartiment groter is dan 100 m, behalve de delen van industriegebouwen bedoeld in punt 3 van het voormelde punt 1.2.1;
4. de lokalen of delen van gebouwen bedoeld in punt 3 van het punt 0.2.1 van de bijlagen 2, 2/1, 3, 3/1, 4 en 4/1.]1
2. INDELING VAN DE INDUSTRIEGEBOUWEN
De industriegebouwen of delen daarvan kunnen in functie van de maatgevende brandbelasting qfi,d, ingedeeld worden in de volgende klassen :
Klasse Aqfi,d = 350 MJ/m2
Klasse B 350 MJ/m2 < qfi,d = 900 MJ/m2
Klasse C 900 MJ/m2 < qfi,d
Een industriegebouw of delen daarvan, opgericht voor een bepaalde maatgevende brandbelasting of klasse, mag enkel gebruikt worden voor activiteiten met dezelfde of een lagere maatgevende brandbelasting of voor activiteiten die leiden tot de indeling in dezelfde klasse of een klasse met een lagere maatgevende brandbelasting.
Als een industriegebouw uit meerdere compartimenten bestaat, kan voor ieder compartiment afzonderlijk de overeenstemmende maatgevende brandbelasting of klasse worden bepaald en blijven de bijhorende voorschriften beperkt tot het desbetreffende compartiment.
De bouwheer bepaalt de klasse en eventueel de maatgevende brandbelasting waarin het industriegebouw of delen ervan met betrekking tot de brandbelasting worden ingedeeld.
Bij ontstentenis hiervan, wordt automatisch verondersteld dat het gebouw niet uitsluitend voor opslag wordt gebruikt en tot klasse C behoort.
3. STRUCTURELE ELEMENTEN EN GROOTTE VAN HET COMPARTIMENT
```

### fire-safety-royal-decree-1994 p-41c512336d42681b83131b97 (context by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000b)

```text
3.1 Stabiliteit bij brand van de structurele elementen
Bij de bepaling van de stabiliteit bij brand van de structurele elementen houdt men rekening met de algemene stabiliteit van het gebouw en de invloed van de structurele elementen op elkaar. Daarbij houdt men rekening met de uitzettingen en vervormingen van de structurele elementen ten gevolge van de blootstelling aan de brand.
De minimale brandweerstand van de structurele elementen type I is :
1° voor een gebouw of deel ervan van klasse A : R 60;
2° voor een gebouw of deel ervan van klasse B of C : R 120.
De structurele elementen type II mogen bij een blootstelling aan de standaard temperatuur-tijdkromme, bepaald in NBN EN 1363-1, niet bezwijken binnen een tijdspanne gelijk aan de equivalente tijdsduur te,d, bepaald op basis van de norm NBN EN 1991-1-2:2003, waarbij deltaq1 bepaald is op basis van een aanvaardbare faalkans van instorting gelijk aan 10-3 per jaar.
De brandweerstand van tussenvloeren en hun draagstructuur is ten minste gelijk aan R 30.
3.2 Grootte van de compartimenten
De oppervlakte van een industriegebouw of van een compartiment daarvan wordt beperkt zodat de totale brandbelasting per compartiment kleiner is dan of gelijk aan 5700 GJ. Indien dit gebouw gesprinklerd is bedraagt deze 34 200 GJ.
De maximaal toelaatbare oppervlakte wordt bepaald door deling van bovenvermelde energiewaarden door de maatgevende brandbelasting.
Indien in het compartiment meerdere tussenvloeren zijn, wordt de maximaal toelaatbare oppervlakte van een compartiment verminderd door vermenigvuldiging met de waarden uit tabel 1a.
(Beeld niet opgenomen om technische redenen, zie B.St. van 15-07-2009, p. 49391)
Tabel 1a - Reductiefactoren voor de toelaatbare oppervlakte van een compartiment in functie van het aantal tussenvloeren in het compartiment
Indien het gebouw of bouwdeel uit meerdere boven elkaar gelegen compartimenten bestaat, wordt de maximaal toelaatbare oppervlakte van een compartiment verminderd door vermenigvuldiging met de waarden uit tabel 1b.
(Beeld niet opgenomen om technische redenen, zie B.St. van 15-07-2009, p. 49392)
Tabel 1b - Reductiefactoren voor de toelaatbare oppervlakte van een compartiment
3.3 Typeoplossingen
Een industriegebouw met slechts één bouwlaag, of de compartimenten van dat gebouw, wordt (worden) verondersteld aan de voorschriften vermeld onder de punten 3.1 en 3.2 te voldoen als de oppervlakte ervan kleiner is dan of gelijk aan de maximaal toelaatbare oppervlakte zoals bepaald in tabel 2. Deze oppervlakte is functie van de klasse, de brandweerstand van de structurele elementen en het al dan niet aanwezig zijn van een sprinklerinstallatie.
De brandweerstand van de structurele elementen is deze van het structureel element met de laagste brandweerstand.
(Beeld niet opgenomen om technische redenen, zie B.St. van 15-07-2009, p. 49392)
```

### fire-safety-royal-decree-1994 p-d49c680e04eff7146a085b71 (cited by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000b)

```text
De volgende voorwaarden worden nageleefd :
1° het terrein waarop het gebouw gelegen is, is bereikbaar langs twee onafhankelijke ingangen; deze ingangen zijn op het perceel met elkaar verbonden door een toegangsweg voor de brandweer;
2° minstens de helft van de wanden van het compartiment zijn buitenwanden die bereikbaar zijn voor de brandweer.
8.2 Blusmiddelen en bluswatervoorziening
8.2.1 Blusmiddelen
In het industriegebouw zijn voldoende aangepaste blusmiddelen aanwezig. De aard en de hoeveelheid worden in overleg met de territoriaal bevoegde brandweer bepaald door de exploitant in functie van de aard en de omvang van het brandrisico.
8.2.2 Bluswatervoorziening
In de onmiddellijke nabijheid van het industriegebouw beschikt de brandweer over een primaire bluswatervoorziening die snel door de brandweer kan gebruikt worden.
Deze primaire bluswatervoorziening kan, in overleg met de brandweer, aangevuld worden met een secundaire en eventueel tertiaire bluswatervoorziening.
8.3 Monodisciplinaire interventieplannen
Indien de territoriaal bevoegde brandweer daarom verzoekt, dient de exploitant van het industriegebouw de nodige informatie ter beschikking te stellen van de brandweer voor de opmaak van een interventieplan voor het industriegebouw.]1
----------
(1)<KB 2016-12-07/20, art. 91, 009; Inwerkingtreding : 01-04-2017>
(2)<KB 2016-12-07/20, art. 92, 009; Inwerkingtreding : 01-04-2017>
(3)<KB 2022-05-20/16, art. 31, 010; Inwerkingtreding : 01-07-2022>
(4)<KB 2022-05-20/16, art. 35, 010; Inwerkingtreding : 01-07-2022>
(5)<KB 2022-05-20/16, art. 36, 010; Inwerkingtreding : 01-07-2022>
(6)<KB 2022-05-20/16, art. 37, 010; Inwerkingtreding : 01-07-2022>
(7)<KB 2022-05-20/16, art. 38, 010; Inwerkingtreding : 01-07-2022>
(8)<KB 2022-05-20/16, art. 39, 010; Inwerkingtreding : 01-07-2022>
```

### fire-safety-royal-decree-1994 p-e99e147582f9239107ca3408 (context by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000b)

```text
(9)<KB 2022-05-20/16, art. 40, 010; Inwerkingtreding : 01-07-2022>
(10)<KB 2022-05-20/16, art. 42, 010; Inwerkingtreding : 01-07-2022>
(11)<KB 2022-05-20/16, art. 48, 010; Inwerkingtreding : 01-07-2022>
Art. N7. Bijlage 7. Gemeenschappelijke bepalingen.
<Ingevoegd bij KB 2012-07-12/38, art. 24, 008; Inwerkingtreding : 01-12-2012>
0 ALGEMEEN
0.1 Toepassingsgebied
Deze bijlage bevat voorschriften die van toepassing zijn op de lage, middelhoge en hoge gebouwen en op industriegebouwen.
0.2 Platen
Platen 7.1a en 7.1b - Doorvoeringen van bouwelementen
Plaat 7.2 - Doorvoeringen van bouwelementen
Plaat 7.3 - Doorvoeringen van bouwelementen
Plaat 7.4 - Doorvoeringen van bouwelementen
[2 Plaat 7.5 - Relatieve positie van luchtinlaten en luchtuitlaten (principeschema's)
Plaat 7.6 - Groendaken]2
(Figuren niet opgenomen om technische redenen, zie B.St. van 21-09-2012, p. 58559)
1 DE DOORVOERINGEN VAN BOUWELEMENTEN
1.1 Toepassingsgebied
De bepalingen van het huidige hoofdstuk zijn van toepassing op de doorvoeringen doorheen bouwelementen van leidingen voor fluïda, vaste stoffen, elektriciteit of elektromagnetische golven, die de vereiste weerstand tegen brand van deze elementen niet nadelig mogen beïnvloeden.
Deze bepalingen zijn niet van toepassing op de luchtkanalen, verluchtingskokers, rookkanalen en brandwerende kleppen.
```

### flemish-housing-code-government-decree-2021 p-3d6b0d509f8696a2e42d3185 (context by lk-4eee22a4-ec53-4c68-9161-a2cb0b29f035)

```text
§4. De premiebedragen, vermeld in paragraaf 1 en 2 kunnen onderling niet worden gecumuleerd. Ze mogen wel met andere energieprestatie-bevorderende voordelen en subsidies gecumuleerd worden, als ze samen de totale gefactureerde kostprijs van de werkzaamheden die betrekking hebben op de subsidiabele maatregelen, exclusief btw, niet overschrijden. Als de premiebedragen, gecumuleerd met andere voordelen en subsidies, de totale gefactureerde kostprijs overschrijden, worden de premiebedragen verminderd tot het verschil tussen de totale gefactureerde kostprijs en de gecumuleerde andere voordelen en subsidies.
De woonmaatschappij komt alleen in aanmerking voor de premiebedragen, vermeld in paragraaf 1 en 2, als het resterend investeringsbedrag wordt gefinancierd met een marktconforme lening als vermeld in artikel 5.44, §2, en als het leningsbedrag voor de energieprestatie-bevorderende ingrepen minimaal het dubbele bedraagt van het totaal van die premiebedragen.
```

### flemish-housing-code-government-decree-2021 p-0f3a6052d2fa7de8b3f4ac99 (cited by lk-4eee22a4-ec53-4c68-9161-a2cb0b29f035)

```text
De woonmaatschappij komt in aanmerking voor de premiebedragen, vermeld in artikel 5.51, als voldaan is aan de stedenbouwkundige voorschriften en de EPB-eisen, vermeld in het Energiebesluit van 19 november 2010, en de voorwaarden, vermeld in het tweede lid, 7° tot en met 14°, als het gaat om vergunningsplichtige renovatiewerkzaamheden, ontmanteling en herbouw.
De woonmaatschappij komt in aanmerking voor de premiebedragen, vermeld in artikel 5.51, als, in geval van niet-vergunningsplichtige werkzaamheden, al de volgende voorwaarden vervuld zijn:
1° de nieuw toegevoegde dak- of zolderisolatie heeft een Rd-waarde van minstens 4,5 m²K/W en voldoet minstens aan de criteria, vermeld in artikel 2, 1°, van het ministerieel besluit van 20 mei 2022;
2° de na-isolatie van de spouw voldoet minstens aan de criteria, vermeld in artikel 2, 2°, van het ministerieel besluit van 20 mei 2022;
3° de nieuw toegevoegde gevelisolatie aan de buitenkant van de buitenmuur heeft een Rd-waarde van minstens 3 m²K/W en voldoet minstens aan de criteria, vermeld in artikel 2, 3°, van het ministerieel besluit van 20 mei 2022;
4° de nieuw toegevoegde isolatie aan de binnenkant van een buitenmuur heeft een warmteweerstand van minimaal 2 m²K/W en voldoet minstens aan de criteria, vermeld in artikel 2, 4°, van het ministerieel besluit van 20 mei 2022;
5° de nieuw toegevoegde vloerisolatie op volle grond of de nieuw geplaatste isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte heeft een Rd-waarde van minstens 2 m²K/W en voldoet minstens aan de criteria, vermeld in artikel 2, 5°, van het ministerieel besluit van 20 mei 2022;
6° de nieuw geplaatste raamsystemen hebben een maximale gemiddelde Uw-waarde 1,5 W/m²K, berekend als een oppervlaktegewogen gemiddelde van alle transparante scheidingsconstructies per woning, met uitzondering van deuren en poorten, lichte gevels, glasbouwstenen en andere scheidingsconstructies dan glas. Voor opake deuren bedraagt de maximale UD-waarde 2,0 W/m²K. Het glas heeft een maximale Ug-waarde van 1,0 W/m²K. De maximale Up-waarde van het ondoorschijnende vulpaneel bedraagt 1,1 W/m²K. In elk woonlokaal bevindt zich minstens één raamrooster of een gelijkwaardige ventilatievoorziening, conform de ventilatienorm NBN D50-001, tenzij in dat lokaal een andere ventilatievoorziening aanwezig is conform dezelfde norm. Na uitvoering van de werkzaamheden mag in geen van de lokalen van het beschermde volume nog enkele beglazing voorkomen. Ze voldoen minstens aan de criteria, vermeld in artikel 2, 6°, van het ministerieel besluit van 20 mei 2022;
7° de warmtepomp voldoet minstens aan de criteria, vermeld in artikel 3, 2°, van het ministerieel besluit van 20 mei 2022;
8° de warmteverdeelleidingen van het systeem, alsook kleppen, pompen, bochten en alle toebehoren worden geïsoleerd volgens de specificaties van de EPB-regelgeving, vermeld in hoofdstuk 3.3.11 van bijlage 18 bij het ministerieel besluit van 28 december 2018, en hoofdstuk 7.1.2 van bijlage XII bij het Energiebesluit van 19 november 2010;
9° de radiatoren en de vloerverwarming zijn geschikt voor gebruik bij lage temperaturen. De verwarmingsemissies van de radiator worden berekend volgens de norm EN 442, bij een temperatuur van 55°/45° C (kamertemperatuur 20°C). De radiator is voorzien van het CE-merkteken. Voor een vloerverwarming bedraagt de ontwerpvertrektemperatuur maximaal 45°C. Een dimensioneringsnota toont aan dat bij het gekozen temperatuurregime de afgifte-elementen in staat zijn om het berekende warmteverlies te compenseren;
10° de warmtepompboiler voldoet minstens aan de criteria, vermeld in artikel 3, 3°, van het ministerieel besluit van 20 mei 2022;
11° de zonneboiler voldoet minstens aan de criteria, vermeld in artikel 3, 1°, van het ministerieel besluit van 20 mei 2022;
12° het ventilatiesysteem voldoet minstens aan de criteria, vermeld in artikel 3 van het ministerieel besluit van 23 mei 2022;
13° de beoogde sturings- en meetapparatuur biedt minstens de volgende functionaliteiten: energiebesparende vermogensbegrenzing rekening houdend met het tijdstip en de nood aan warmtevraag van het toestel, de verlaging van het piekverbruik, het inspelen op variabele elektriciteitsprijzen, de verhoging van zelfconsumptie van lokale zonne-energie waar beschikbaar en een tool voor het predictieve onderhoud van de toestellen. Het systeem voldoet minstens aan de criteria, vermeld in artikel 4 van het ministerieel besluit van 23 mei 2022;
14° de werkzaamheden voor de verwijdering van asbest voldoen aan de criteria, vermeld in artikel 2, 7°, van het ministerieel besluit van 20 mei 2022.
```

### flemish-housing-code-government-decree-2021 p-50586b24aecd4a95a3122414 (context by lk-4eee22a4-ec53-4c68-9161-a2cb0b29f035)

```text
§1. De woonmaatschappij vraagt de premie, vermeld in artikel 5.51, aan vóór de bestelling van de werkzaamheden en na de opening van de bieding met het typeformulier dat de VMSW ter beschikking stelt.
De VMSW bezorgt een ontvangstbevestiging binnen een maand na de ontvangst van de aanvraag en controleert of de aanvraag volledig is.
De VMSW rangschikt de premieaanvragen in volgorde van indiening. Aan de eerst gerangschikte aanvragen die volledig zijn, wordt een premie verstrekt.
De VMSW betekent de goedkeuring van het aanvraagdossier aan de woonmaatschappij. Die betekening geldt als belofte voor het verstrekken van de premie. Om de premie te kunnen verkrijgen, mogen de werkzaamheden niet worden besteld vóór de betekening van de goedkeuring van het aanvraagdossier.
```

### flemish-vlarem-ii-1995 p-eaf762d50b8054626a1a598c (context by lk-01031a80-0899-48e5-b5a6-2344465e2231)

```text
§1. De verwarming van de lokalen waar brandbare vloeistoffen worden opgeslagen, mag enkel geschieden door middel van toestellen waarvan de plaatsing en het gebruik voldoende waarborgen bieden om brandrisico te voorkomen.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-12d5ea81176ccf5cd56f1719 (cited by lk-01031a80-0899-48e5-b5a6-2344465e2231)

```text
§2. In de lokalen waar brandbare vloeistoffen worden opgeslagen:
1° mogen geen werkzaamheden worden verricht die het gebruik vereisen van een toestel met open vuur of dat vonken kan verwekken, tenzij voor onderhouds- of herstellingswerken op voorwaarde dat hiervoor de nodige voorzorgsmaatregelen zijn getroffen en mits schriftelijke instructies, opgesteld of geviseerd door de preventieadviseur of door de exploitant;
2° is het verboden te roken; dit rookverbod wordt in goed leesbare letters of met reglementaire pictogrammen op de buitenwand van de toegangsdeuren en binnen de lokalen aangeplakt; de verplichting tot het aanbrengen van het voorgeschreven pictogram "rookverbod" is niet van toepassing als dit pictogram is aangebracht bij de ingang van het bedrijf en als dit vuur- en rookverbod geldt voor het hele bedrijf;
3° zijn de schoorstenen en lozingskanalen van de opgezogen dampen en uitwasemingen van onbrandbare of zelfdovende materialen.
```

### flemish-vlarem-ii-1995 p-baa7246814e9a438595fa3b9 (context by lk-01031a80-0899-48e5-b5a6-2344465e2231)

```text
§3. Het is verboden:
1° te roken, vuur te maken of brandbare stoffen op te slaan boven of nabij de houders, bij de pompen, de leidingen, de verdeelzuilen, de vulplaatsen en de losplaats voor de tankwagen binnen de grenzen van de gezoneerde plaatsen zoals weergegeven in het zoneringsplan, bepaald volgens het Algemeen Reglement op de Elektrische Installaties;
2° op de plaatsen niet toegankelijk voor het publiek, schoenen of klederen te dragen die aanleiding tot vonkoverslag kunnen geven;
```

### flemish-vlarem-ii-1995 p-f9fb10f1e3e08219f3e41c81 (context by lk-01031a80-0899-48e5-b5a6-2344465e2231, lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77, lk-4cd47314-13d8-4643-877e-f1afcc2f9432)

```text
ART. 5.6.1.1.1. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-3635f90ffdd36990cb507b64 (cited by lk-01031a80-0899-48e5-b5a6-2344465e2231, lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77, lk-4cd47314-13d8-4643-877e-f1afcc2f9432)

```text
§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-deeabd71f8da32adc8be24fc (cited by lk-01031a80-0899-48e5-b5a6-2344465e2231, lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77, lk-4cd47314-13d8-4643-877e-f1afcc2f9432)

```text
§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit.
Wanneer de vloeistoffen, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke vloeistoffen kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-4a2fc2b0a87252a938eb9ad4 (cited by lk-01031a80-0899-48e5-b5a6-2344465e2231)

```text
ART. 5.6.1.1.5. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-a9bf651e42ad60929745d4da (context by lk-01031a80-0899-48e5-b5a6-2344465e2231, lk-4cd47314-13d8-4643-877e-f1afcc2f9432)

```text
4.3. | c) | andere inrichtingen voor het mechanisch, pneumatisch of elektrostatisch aanbrengen van bedekkingsmiddelen dan de inrichtingen, vermeld in a) en b), met een geïnstalleerde totale drijfkracht van:
4.3. | c) | 1° | | | i) | 5 kW tot en met 25 kW, als de inrichting volledig is gelegen in een industriegebied | | 3 | | | | A
4.3. | c) | 1° | | | ii) | 5 kW tot en met 10 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | | 3 | | | | A
4.3. | c) | 2° | | | i) | meer dan 25 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | 2 | T | | | A
4.3. | c) | 2° | | | ii) | meer dan 10 kW tot en met 200 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | | 2 | T | | | A
4.3. | c) | 3° | | | | meer dan 200 kW | | 2 | T,G | A | | A
4.4. | inrichtingen voor het thermisch behandelen (bij een temperatuur van 100 °C of meer) van voorwerpen, bedekt met bedekkingsmiddelen, als het inwendige volume van de ovens groter is dan 0,25 m3 | | | | | | | 2 | | | | A
4.5. | opslagplaatsen voor meer dan 10 ton bedekkingsmiddelen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17 en 48 | | | | | | | 2 | T | | | A
4.6. | de oppervlaktebehandeling van stoffen, voorwerpen of producten met behulp van organische oplosmiddelen, in het bijzonder voor het appreteren, bedrukken, het aanbrengen van een laag, het ontvetten, het vochtdicht maken, lijmen, verven reinigen of impregneren, met een verbruikscapaciteit van : Er kan overlapping zijn met deelrubrieken van rubriek 29 en 41
4.6. | a) meer dan 150 kg organisch oplosmiddel per uur | | | | | | | 1 | G,M,T,X | A | M1 | B,S
4.6. | b) meer dan 200 ton per jaar | | | | | | | 1 | G,M,T,X | A | M1 | B,S
5. | Pesticiden (biociden en gewasbeschermingsmiddelen)
5.1. | inrichtingen voor het bereiden of het formuleren van pesticiden | | | | | | | 1 | G,M | A | M2 | B
5.2. | inrichtingen voor het verpakken van pesticiden | | | | | | | 2 | G | | | B
5.3. | opslagplaatsen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17 en 48, voor pesticiden van:
5.3. | 1° | a) | | meer dan 0,5 ton tot en met 1 ton | | | | 3
5.3. | | b) | | meer dan 1 ton tot en met 2 ton | | | | 3 | | | | A
5.3. | 2° | meer dan 2 ton | | | | | | 2 | G,T | | | A
5.4. | [...]
5.5. | fabricage van pesticiden (Onder fabricage in de zin van deze rubriek wordt verstaan de fabricage van de stoffen of groepen stoffen, vermeld in deze rubriek, op industriële schaal door chemische of biologische omzetting.) | | | | | | | 1 | G,M,X | A | M1 | B,S
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-c91c23bcbc4e1b8c95d727cb (cited by lk-01031a80-0899-48e5-b5a6-2344465e2231, lk-4cd47314-13d8-4643-877e-f1afcc2f9432)

```text
5.6. | inrichtingen voor het schoonmaken van apparatuur, met uitzondering van hand- en rugspuitapparatuur, voor de toepassing van gewasbeschermingsmiddelen, die horen bij een inrichting voor de opslag en het behandelen van restvloeistoffen | | | | | | | 2 | G,T
6. | Brandstoffen en brandbare vloeistoffen
6.1. | inrichtingen voor het mechanisch behandelen en verwerken van vaste brandstoffen met een geïnstalleerde totale drijfkracht van:
6.1. | 1° | a) | | | 5 kW tot en met 200 kW, alsde inrichting volledig is gelegen in een industriegebied | | | 3 | | | | O
6.1. | 1° | b) | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 3 | | | | O
6.1. | 2° | a) | | | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | 2 | T | | | A
6.1. | 2° | b) | | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 2 | T | | | A
6.1. | 3° | a) | | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | 1 | T | B | M2 | A
6.1. | 3° | b) | | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 1 | T | B | M2 | A
6.2. | opslagplaatsen voor vaste brandstoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 19.6 en rubriek 48:
6.2. | 1° | in woon- en woonuitbreidingsgebieden, opslagplaatsen met een capaciteit van meer dan 5 ton en met een oppervlakte van:
6.2. | 1° | a) | | | maximaal 2,5 ha | | | 2 | | | | O
6.2. | 1° | b) | | | meer dan 2,5 ha | | | 1 | | B | M2 | A
6.2. | 2° | in andere gebieden, opslagplaatsen met een capaciteit van meer dan 20 ton en met een oppervlakte van:
6.2. | 2° | a) | | | maximaal 10 ha | | | 2 | | | | O
6.2. | 2° | b) | | | meer dan 10 ha | | | 1 | | B | M2 | A
6.3. | [...]
6.4. | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:
| 1° | | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | | | | 3
| 2° | | meer dan 50.000 l tot en met 5.000.000 l | | | | | 2 | | | | A*
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-f6349bf9bb4aa7fb25ab0519 (cited by lk-01031a80-0899-48e5-b5a6-2344465e2231, lk-4cd47314-13d8-4643-877e-f1afcc2f9432)

```text
| 3° | | meer dan 5.000.000 l | | | | | 1 | | B | M2 | B*
6.5. | brandstofverdeelinstallaties voor motorvoertuigen, namelijk installaties voor het vullen van brandstoftanks van motorvoertuigen met vloeibare koolwaterstoffen, bestemd voor de voeding van de erop geïnstalleerde motor(en):
6.5. | 1° | | inrichtingen met maximaal 2 verdeelslangen | | | | | 3
6.5. | 2° | | overige inrichtingen | | | | | 2 | | B | | B
7. | Chemicaliën (zie ook rubriek 17)
7.1. | Inrichtingen of activiteiten die niet elders ingedeeld zijn voor de productie of behandeling van organische of anorganische chemicaliën, waarbij gebruikgemaakt wordt van:· · distillatie · extractie · solvatie · menging met een jaarcapaciteit:
7.1. | 1° | tot en met 1000 ton | | | | | | 3 | | | | B
7.1. | 2° | van meer dan 1000 ton tot en met 10.000 ton | | | | | | 2 | G | | | B
7.1. | 3° | van meer dan 10.000 ton | | | | | | 1 | G,M | A | M2 | B
7.2. | [...]
7.3. | [...]
7.4. | [...]
7.5. | [...]
7.6. | [...]
7.7. | [...]
7.8. | [...]
7.9. | [...]
7.10. | [...]
7.11. | De fabricage van: (Er kan een overlapping zijn met de deelrubrieken van rubriek 7, 13 en 38. Onder fabricage in de zin van deze rubriek wordt verstaan de fabricage van de stoffen of groepen van stoffen, vermeld in deze rubriek, op industriële schaal door chemische of biologische omzetting.)
7.11. | 1° | organisch-chemische producten, zoals:
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-c9055f4e3e0f69fb42ba29a5 (context by lk-01031a80-0899-48e5-b5a6-2344465e2231)

```text
7.11. | | a) | | | eenvoudige koolwaterstoffen (lineaire of cyclische, verzadigde of onverzadigde, alifatische of aromatische) | | | 1 | G,M,X | A | M1 | B,S
7.11. | | b) | | | zuurstofhoudende koolwaterstoffen, zoals alcoholen, aldehyden, ketonen, carbonzuren, esters en mengsels van esters, acetaten, ethers, peroxiden, epoxyharsen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | c) | | | zwavelhoudende koolwaterstoffen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | d) | | | stikstofhoudende koolwaterstoffen, zoals aminen, amiden, nitroso-, nitro- en nitraatverbindingen, nitrillen, cyanaten, isocyanaten | | | 1 | G,M,X | A | M1 | B,S
7.11. | | e) | | | fosforhoudende koolwaterstoffen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | f) | | | halogeenhoudende koolwaterstoffen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | g) | | | Organometaalverbindingen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | h) | | | kunststofmaterialen (polymeren, kunstvezels, cellulosevezels) | | | 1 | G,M,X | A | M1 | B,S
7.11. | | i) | | | synthetische rubber | | | 1 | G,M,X | A | M1 | B,S
7.11. | | j) | | | kleurstoffen en pigmenten | | | 1 | G,M,X | A | M1 | B,S
7.11. | | k) | | | tensioactieve stoffen en tensiden | | | 1 | G,M,X | A | M1 | B,S
7.11. | 2° | anorganisch-chemische producten, zoals:
7.11. | | a) | | | van gassen, zoals ammoniak, chloor of chloorwaterstof, fluor of fluorwaterstof, kooloxiden, zwavelverbindingen, stikstofoxiden, waterstof, zwaveldioxide, carbonylchloride | | | 1 | G,M,X | A | M1 | B,S
7.11. | | b) | | | van zuren, zoals chroomzuur, fluorwaterstofzuur, fosforzuur, salpeterzuur, zoutzuur, zwavelzuur, oleum, zwaveligzuur | | | 1 | G,M,X | A | M1 | B,S
7.11. | | c) | | | van basen, zoals ammoniumhydroxide, kaliumhydroxide, natriumhydroxide | | | 1 | G,M,X | A | M1 | B,S
7.11. | | d) | | | van zouten, zoals ammoniumchloride, kaliumchloraat, kaliumcarbonaat, natriumcarbonaat, perboraat, zilvernitraat | | | 1 | G,M,X | A | M1 | B,S
7.11. | | e) | | | van niet-metalen, metaaloxiden of andere anorganische verbindingen, zoals calciumcarbide, silicium, siliciumcarbide, titaandioxide | | | 1 | G,M,X | A | M1 | B,S
7.11. | 3° | fosfaat-, stikstof- of kaliumhoudende meststoffen (enkelvoudige of samengestelde meststoffen) | | | | | | 1 | G,M,X | A | M1 | B,S
7.11. | 4° | farmaceutische producten met inbegrip van tussenproducten | | | | | | 1 | G,M,X | A | M1 | B,S
7.11. | 5° | explosieven | | | | | | 1 | G,M,X | A | M1 | B,S
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-432deb3289d9f7977a22b3e8 (context by lk-01031a80-0899-48e5-b5a6-2344465e2231)

```text
-« muziek » : alle vormen van muziekemissie, elektronisch versterkt en voortkomend uit blijvende of tijdelijke geluidsbronnen;
- « muziekactiviteit » : elke activiteit, al dan niet ingedeeld, waarbij muziek wordt geproduceerd;
- « bijzondere gelegenheid » : zoals kermis, carnaval, muziekfestival, fuif, schoolfeest, jaarfeest van een vereniging, huwelijksfeest, jubileumviering en andere bijzondere feesten en festiviteiten;
-"drempelwaarde": waarde van Lden of Lnight, en waar passend Lday en Levening, als bepaald door de Vlaamse Regering, bij overschrijding waarvan de bevoegde instanties beperkingsmaatregelen in overweging nemen of opleggen; de drempelwaarden kunnen verschillend zijn voor verschillende typen lawaai (lawaai door weg-, spoorweg- of luchtverkeer, industrielawaai enz.), verschillende omgevingen en verschillende gevoeligheden van bevolkingsgroepen voor lawaai; zij kunnen ook verschillend zijn voor bestaande en nieuwe situaties (bij verandering van de situatie wat de geluidsbron of het omgevingsgebruik betreft);
Voorwaarden voor laad- en losverrichtingen voor bepaalde inrichtingen, ingedeeld volgens rubriek 16.3.1 (afdeling 4.5.7)
1° laad- en losverrichtingen : de verrichtingen die bestaan uit het laden en lossen van goederen én het manoeuvreren van de vrachtwagen om de inrichtingen, vermeld in artikel 4.5.7.0.1, te bevoorraden;
2° het laden en lossen van goederen : het laden en lossen van goederen uit een geparkeerde vrachtwagen aan de bedrijfseigen laad- en losplaats, inclusief de handelingen die dit mogelijk moeten maken, zoals het openen en sluiten van deuren en poorten. Pauzes en andere onderbrekingen worden hierbij niet omvat;
3° manoeuvreren van de vrachtwagen : de bewegingen en manoeuvres van de vrachtwagen op het perceel of de percelen, gebruikt door de inrichting, met als doel de bedrijfseigen laad- en losplaats te bereiken om goederen te laden en te lossen of het terrein na het laden en lossen van goederen aan de laad- en losplaats te verlaten, inclusief het stilleggen en het opstarten van de motor en het stationair draaien van de motor in afwachting van de uitvoering van bewegingen en manoeuvres;
4° dagrand :
a) ochtenddagrand : de periode van 6 tot 7 uur;
b) avonddagrand : de periode van 19 tot 23 uur;
5° een inpandige laad- en losplaats : een laad- en losplaats in een afgesloten gebouw, waarbij de volledige vrachtwagen in dat gebouw geparkeerd wordt en waarbij goederen alleen geladen en gelost worden als de toegangspoorten van het gebouw gesloten zijn;
6° een overdekte laad- en losplaats : een laad- en losplaats met een overkapping die altijd minstens de volledige laadruimte van de vrachtwagen overdekt;
7° een laad- en losplaats in open lucht : een laad- en losplaats die geen overdekte of inpandige laad- en losplaats is;
8° laad- en losverrichtingen met geluidsarm materieel : de laad- en losverrichtingen waarbij materiaal gebruikt wordt overeenkomstig de criteria, vermeld in bijlage 4.5.7.4;
9° één belevering : de uitvoering van laad- en losverrichtingen waarbij één vrachtwagen de inrichting bevoorraadt met één lading van goederen;
10° de dichtstbijzijnde woningen : de woningen waar ter hoogte van de ramen het hoogste geluidsniveau wordt verwacht ten gevolge van de laad- en losverrichtingen;
DEFINITIES GENETISCH GEMODIFICEERDE EN/OF PATHOGENE ORGANISMEN
- "pathogeen micro-organisme of organisme": het geheel van menselijke, fytopathogene en zoöpathogene agentia van risiconiveau 2, 3 en 4, bedoeld in artikel 5.51.3.1, § 2, van dit besluit;
- "organismen die zich actief kunnen verspreiden": de eukaryoten die behoren tot de insecten, de ongewervelde dieren, de vissen, de vogels, de knaagdieren, de lagomorfen en de planten die kunnen bestuiven;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-7b65af48da4eb66b8d6bf2f2 (cited by lk-01031a80-0899-48e5-b5a6-2344465e2231)

```text
- "ongeval": elk incident tijdens het ingeperkt gebruik waarbij onbedoeld een significante hoeveelheid pathogene en/ of genetisch gemodificeerde micro-organismen of organismen vrijkomt waardoor de menselijke gezondheid of het milieu onmiddellijk of op termijn in gevaar kan worden gebracht.
- "gebruiker" : elke natuurlijke of rechtspersoon die verantwoordelijk is voor het ingeperkte gebruik van GGO's of pathogene organismen;
- "genetisch gemodificeerd micro-organisme (GGM) of organisme (GGO)" : een micro-organisme of een organisme waarvan het genetische materiaal gewijzigd is op een wijze die van nature of door voortplanting of natuurlijke recombinatie niet mogelijk is. Volgens deze definitie vindt genetische modificatie plaats als een van de technieken, vermeld in bijlage 1.5.1.1. A, deel 1, wordt toegepast, met uitzondering van de technieken, opgesomd in bijlage 1.5.1.1. A, deel 2;
- "technisch deskundige" : de sectie Bioveiligheid en Biotechnologie van het Wetenschappelijk Instituut voor Volksgezondheid (SBB), vermeld in artikel 4 van het samenwerkingsakkoord van 25 april 1997 tussen de Federale Staat en de Gewesten betreffende de administratieve en wetenschappelijke coördinatie inzake bioveiligheid, die conform artikel 12, § 2, van het voormelde samenwerkingsakkoord, op basis van een bevoegdheidsdelegatie de evaluatie van de bioveiligheid uitvoert;
- "bevoegde instantie" : de afdeling milieu, bevoegd voor de omgevingsvergunning.
DEFINITIES GEVAARLIJKE PRODUCTEN EN BRANDBARE VLOEISTOFFEN (Hoofdstukken 4.1., 5.17. en 6.5. en afdelingen 5.6.2 en 5.6.3)
- ALGEMENE DEFINITIES
1° brandbare vloeistoffen : de vloeistoffen die op basis van de etikettering niet gekenmerkt zijn door een gevarenpictogram volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C, of de vloeibare brandstoffen die op basis van de etikettering niet gekenmerkt zijn door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C;
2° CLP-verordening : verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van Verordening (EG) nr. 1907/2006;
3° gevaarlijke gassen : de samengeperste, vloeibaar gemaakte, in oplossing gehouden of sterk gekoelde vloeibare gassen volgens de CLP-verordening;
4° gevaarlijke producten : de stoffen en mengsels, vermeld in artikel 3 van de CLP-verordening;
5° gevarencategorie : een onderverdeling naar de ernst van het gevaar binnen elke gevarenklasse op basis van de criteria volgens de CLP-verordening;
6° gevarenklasse : de aard van het fysische, gezondheids- of milieugevaar, volgens de CLP-verordening;
7° gevarenpictogram : de grafische voorstelling die bestaat uit een symbool en andere grafische elementen, zoals een kader, een achtergrondpatroon of -kleur, bedoeld om specifieke informatie over het gevaar in kwestie te verstrekken, volgens de CLP-verordening;
8° opslagplaats : de ruimten of plaatsen in gebouwen, ondergronds of in de openlucht, waarin de gevaarlijke producten of de brandbare vloeistoffen, vermeld in dit besluit, in vaste houders, in verplaatsbare recipiënten of onverpakt zijn opgeslagen in een hoeveelheid die het dagverbruik per 24 uur overschrijdt. Daarbij wordt verstaan onder :
a) vaste houders : de houders die worden gevuld of bijgevuld op de plaats van gebruik;
b) verplaatsbare recipiënten : de houders die worden gevuld of bijgevuld op een andere plaats dan de plaats van gebruik;
De volgende ruimten of plaatsen worden niet beschouwd als opslagplaats als vermeld in punt 8° :
a) transportvoertuigen;
b) fabricagetoestellen waarin de producten een bewerking moeten ondergaan, en de pompen en buffervaten, gekoppeld aan de productie;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-ee0fe76b5c0553a5cfea86c9 (context by lk-01031a80-0899-48e5-b5a6-2344465e2231)

```text
c) winkelruimten, voor het publiek toegankelijk, voor de verkoop van gevaarlijke producten in verpakkingen met een inhoudsvermogen van maximaal 30 l of 30 kg, met uitzondering van producten, gekenmerkt door gevarenpictogram GHS01;
d) geïntegreerde brandstoftanks bij vast opgestelde motoren, zoals bij aggregaten, pompen, noodgeneratoren en dergelijke, met een maximale waterinhoud van 2000 l;
e) de vaste houders (onder andere bladdertanks) voor de opslag van blus- of schuimmiddelen, aangesloten op een blus- of sprinklerinstallatie;
Gevaarlijke gassen
- "open opslagplaats": een opslagplaats in open lucht of in een ruimte die maximum voor drie vierde van de omtrek van de opslagplaats gesloten is;
- "gesloten opslagplaats": een opslagplaats in een gesloten lokaal of in een ruimte die voor meer dan drie vierde van de omtrek van de opslagplaats gesloten is;
- "opslagcapaciteit": het totaal waterinhoudsvermogen van de recipiënten, zowel de volle als de ledige, die maximaal opgeslagen worden zoals opgegeven in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of in de melding;
- "stockeringszone": in de inrichting voorziene zone voor het stockeren van verplaatsbare recipiënten;
- "veiligheidsscherm (opslag van gassen in verplaatsbare recipiënten)": scherm dat tot doel heeft de opslagplaats voor een brand van buitenaf te beschermen; het gaat ofwel om een tussenmuur ofwel om één of meerdere muren van de opslagplaats of de stockeringszone.
- "inhoudsvermogen van de houders": hun waterinhoudsvermogen;
- "veiligheidsscherm (opslag van gassen in vaste houders)":
a) voor opslagplaatsen met een gezamenlijk waterinhoudsvermogen van meer dan 3000 l: wand of muur ofwel van metselwerk met een dikte van tenminste 18 cm, ofwel van beton met een dikte van tenminste 10 cm, ofwel van enig ander materiaal met een dikte die een equivalente vuurweerstandscoëfficient heeft; dit scherm heeft een hoogte van minimaal 2 m en moet de maximale hoogte van de gashouder met minimaal 0,5 m overschrijden;
b) Voor opslagplaatsen met een gezamenlijk waterinhoudsvermogen tot en met 3000 l: dicht en onbrandbaar scherm; dit scherm heeft een hoogte van minimaal 2 m en moet de maximale hoogte van de gashouder met minimaal 0,5 m overschrijden. “;
- “lpg-reservoir”: vaste houder voor de opslag van onder druk vloeibaar gemaakte petroleumgassen, zijnde gassen of mengsels van gassen die rechtstreeks kunnen gevormd worden uit de raffinage van ruwe olie.
Gevaarlijke vloeistoffen en vaste stoffen en brandbare vloeistoffen
- "vlampunt": temperatuur, bepaald volgens de voorschriften van de normen NBN T 52-900, NBN t 52-110 en NBN T 52.075;
- "niet-brandbare materialen": een materiaal wordt niet-brandbaar genoemd (NBN S21-201) wanneer het geen enkel uitwendig verschijnsel van merkbare warmte-ontwikkeling vertoont tijdens een genormaliseerde proef waarbij het aan een voorgeschreven verhitting blootgesteld wordt;
- "vloeistofdicht/ondoordringbaar": met een zodanig kleine doorlatendheid ten opzichte van de te weerhouden producten dat verontreiniging van bodem, grond- en oppervlaktewater uitgesloten is;
- "inkuiping": een kuipvormige uitgevoerde vloeistofdichte constructie uit niet-brandbare materialen, die in staat is om de lekvloeistof te weerhouden; onder deze definitie valt tevens de "opvanglade" bedoeld in het besluit van de Vlaamse regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones;
- "groeve": een ondergrondse constructie in metselwerk of beton die geen deel uitmaakt van een gebouw en die begrensd is door een vloer, wanden en eventueel een dakplaat, waarin houders zijn geplaatst en die in staat is om de lekvloeistof te weerhouden, derwijze opgevat dat:
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-1da3ef29fe149a95025b832b (context by lk-01031a80-0899-48e5-b5a6-2344465e2231)

```text
16.3. | | | | a) 5 kW tot en met 200 kW | | | 3
16.3. | | | | b) meer dan 200 kW | | | 2 | T
16.3. | 3° Installaties voor de vloeibaarmaking van koolstofdioxide, inclusief bijhorende installaties voor de zuivering van koolstofdioxide, voor het vervoer van koolstofdioxidestromen voor geologische opslag | | | | | | 1 | N, Yk | | M1
16.4. | inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten en voor de bevoorrading van motorvoertuigen, met uitzondering van de inrichtingen, vermeld in rubriek 16.9, met:
16.4. | 1° | gevaarlijke gassen, op basis van de etikettering gekenmerkt door het gevarenpictogram GHS02 ( ) of GHS06 ( ) | | | | | 1 | | B | M2
16.4. | 2° | andere gassen dan de gevaarlijke gassen, vermeld in punt 1° | | | | | 2
16.4. | Opmerking Onder “gekenmerkt zijn door een gevarenpictogram” wordt verstaan: a) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement op het etiket b) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatieblad.
16.5. | ontspanningsstations voor gassen, met een maximumdebiet van meer dan 20.000 Nm3/h | | | | | | 1 | | B | M2
16.6. | gasautoklaven met een inhoudsvermogen van:
16.6. | 1° | 25 tot en met 500 l | | | | | 2 | | N
16.6. | 2° | meer dan 500 l | | | | | 1 | | N
16.7. | […]
16.8. | […]
16.9. | aardgas:
16.9. | a) | inrichting voor de bovengrondse opslag of overslag van aardgas, niet ingedeeld in rubriek 17 met een opslagcapaciteit:
16.9. | a) | 1° | | tot en met 1000 m³ | | | 3
16.9. | a) | 2° | | van meer dan 1000 m³ tot en met 10.000 m³ | | | 2
16.9. | a) | 3° | | van meer dan 10.000 m³ | | | 1 | | A | M2
16.9. | b) | ondergronds aangelegde opslagplaatsen van aardgas, niet ingedeeld in rubriek 17 | | | | | 1 | E,N | A | M2
16.9. | c) | niet voor publiek toegankelijke aardgasaflevereenheden ("homecompressors") met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet | | | | | 3
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-628a88590184136c92f453f6 (cited by lk-01031a80-0899-48e5-b5a6-2344465e2231)

```text
16.9. | d) | niet voor publiek toegankelijke aardgasafleverinstallaties met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet en een maximale aardgasopslag met een waterinhoud tot en met 3000 l | | | | | 2
16.9. | e) | andere inrichtingen voor de bevoorrading van motorvoertuigen met aardgas dan de inrichtingen, vermeld in rubriek 16.9, c), en 16.9, d) | | | | | 1 | | B | M2
| f) | commerciële winning van aardgas als de gewonnen hoeveelheid meer dan 500.000 Nm³ aardgas per dag bedraagt | | | | | 1 | E,N | A | M2
| g) | winning van andere koolwaterstoffen dan de gasvormige koolwaterstoffen, vermeld in rubriek 16.9, f), zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond | | | | | 1 | E,N | A | M2
16.10. | ondergrondse opslag van gasvormige brandstoffen met een opslagcapaciteit :
16.10. | 1° | tot en met 1000 m3 | | | | | 3
16.10. | 2° | van meer dan 1000 m3 tot en met 10.000 m3 | | | | | 2
16.10. | 3° | van meer dan 10.000 m3 | | | | | 1 | | A | M2
16.11. | ondergrondse opslag van koolstofdioxide: opslaglocaties als vermeld in het decreet van 8 mei 2009 betreffende de diepe ondergrond | | | | | | 1 | N,W,Yk | | M1
16.12. | installaties die met het oog op de geologische opslag overeenkomstig het decreet van 8 mei 2009 betreffende de diepe ondergrond of richtlijn 2009/31/EG van het Europees Parlement en de Raad van 23 april 2009 betreffende de geologische opslag van kooldioxide en tot wijziging van Richtlijn 85/337/EEG van de Raad, de Richtlijnen 2000/60/EG, 2001/80/EG, 2004/35/EG, 2006/12/EG en 2008/1/EG en Verordening (EG) nr. 1013/2006 van het Europees Parlement en de Raad:
16.12. | 1° koolstofdioxidestromen afvangen | | | | | | 1 | N | A | M2
16.12. | 2° koolstofdioxidestromen afvangen, afkomstig van installaties die met een X zijn aangeduid in de vierde kolom van de indelingslijst | | | | | | 1 | M,N,X | A | M1
16.12. | 3° broeikasgassen afvangen, afkomstig van installaties die met een Y zijn aangeduid in de vierde kolom van de indelingslijst | | | | | | 1 | N,Yk | A | M1
17. | Gevaarlijke stoffen Voor de toepassing van deze rubriek worden als “gevaarlijke producten” beschouwd de stoffen en de mengsels, vermeld in de CLP-verordening. Als uitzondering daarop vallen alle aerosolen waarop minstens een gevarenpictogram is aangebracht, echter altijd onder deze rubriek. De aerosolen worden alleen ingedeeld in rubriek 17.1.1 en, in voorkomend geval, ook in rubriek 17.2. Met uitzondering van rubriek 17.2 vallen onder de toepassing van deze rubriek alleen de gevaarlijke producten die gekenmerkt worden door minstens een gevarenpictogram als etiketteringselement volgens de CLP-verordening. Onder “gekenmerkt zijn als gevaarlijk product door minstens één gevarenpictogram” wordt verstaan: a) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement op het etiket b) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatieblad. Voor een gevaarlijke vloeistof of vaste stof die op basis van etikettering gekenmerkt wordt door verschillende gevarenpictogrammen, geldt in subrubriek 17.3 een meervoudige subrubricering. Voor de subrubricering van vloeibare brandstoffen moet evenwel uitsluitend met het gevarenpictogram GHS02 rekening gehouden worden. Vloeibare brandstoffen die niet gekenmerkt worden door gevarenpictogram GHS02, worden ingedeeld in rubriek 6.4 in plaats van in rubriek 17.3.
17.1. | opslagplaatsen voor aerosolen waarop minstens één gevarenpictogram is aangebracht, en opslagplaatsen voor gevaarlijke gassen
17.1.1. | opslagplaatsen voor aerosolen waarop minstens één gevarenpictogram is aangebracht, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een gezamenlijke netto-inhoud van:
| 1° | 300 liter tot en met 3000 liter | | | | | 3
| 2° | meer dan 3000 liter tot en met 30.000 liter | | | | | 2 | T
| 3° | meer dan 30.000 liter | | | | | 1 | T | B | M2
17.1.2. | opslagplaatsen voor gevaarlijke gassen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17.1.1
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-eebc543041c06a7aaa448dce (context by lk-01031a80-0899-48e5-b5a6-2344465e2231)

```text
17.1.2.1. | opslagplaatsen voor gevaarlijke gassen in verplaatsbare recipiënten, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een gezamenlijk waterinhoudsvermogen van: Opmerking: De gebruikte verplaatsbare recipiënten moeten worden meegeteld voor de bepaling van het gezamenlijke waterinhoudsvermogen. Verplaatsbare recipiënten aangeschakeld aan verplaatsbare verbruikstoestellen, worden niet meegeteld. Verplaatsbare recipiënten aangeschakeld aan vaste verbruikstoestellen, worden evenmin meegeteld als het waterinhoudsvermogen van de recipiënt of van de flessenbatterij minder dan 300 liter bedraagt.
17.1.2.1. | 1° | 300 liter tot en met 1000 liter | | | | | 3
17.1.2.1. | 2° | meer dan 1000 liter tot en met 10.000 liter | | | | | 2 | T
17.1.2.1. | 3° | meer dan 10.000 liter | | | | | 1 | T | B | M2
17.1.2.2. | opslagplaatsen voor gevaarlijke gassen in vaste reservoirs, uitgezonderd de opslagplaatsen van drukvaten die deel uitmaken van compressoren, en uitgezonderd buffervaten (reserve aan koelmiddel in een opslagtank waarvan de afnameleiding afgesloten is van het koelcircuit, is wel ingedeeld), met een gezamenlijk waterinhoudsvermogen:
17.1.2.2. | 1° | tot en met 3000 liter | | | | | 3
17.1.2.2. | 2° | van meer dan 3000 liter tot en met 10.000 liter | | | | | 2 | T
17.1.2.2. | 3° | van meer dan 10.000 liter | | | | | 1 | T | B | M2
17.2. | inrichtingen met risico’s voor zware ongevallen, waarbij gevaarlijke stoffen zijn betrokken (EU-richtlijn 2012/18/EU van 4 juli 2012 betreffende de beheersing van de gevaren van zware ongevallen waarbij gevaarlijke stoffen zijn betrokken)
17.2.1. | inrichting waar gevaarlijke producten in hoeveelheden die gelijk zijn aan of groter zijn dan de hoeveelheid, vermeld in bijlage 5, deel 1 en 2, kolom 2, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel, vermeld in noot 4 bij bijlage 5, deel 1 en deel 2 noot: lagedrempelinrichting | | | | | | 1 | G | A | M2 | B
17.2.2. | VR-plichtige inrichting waar gevaarlijke producten in hoeveelheden die gelijk zijn aan of groter zijn dan de hoeveelheid, vermeld in bijlage 5, deel 1 en 2, kolom 3, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel, vermeld in noot 4 bij bijlage 5, deel 1 en deel 2 noot: hogedrempelinrichting | | | | | | 1 | G | A | M2 | B
17.3. | opslagplaatsen voor gevaarlijke vloeistoffen en vaste stoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17.1, 17.4 en rubriek 48 opmerking De omschrijving van de rubrieken wordt telkens voorafgegaan door een titel die de rubriek zo accuraat mogelijk duidt. Die titel geeft een eerste indicatie van de draagwijdte van de subrubriek, maar moet altijd nader gespecificeerd worden aan de hand van gevarenpictogram GHS01 tot en met GHS09.
17.3.1. | ontploffingsgevaarlijke vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS01 ( ), met een gezamenlijke opslagcapaciteit van:
17.3.1. | 1° | meer dan1 kg tot en met 100 kg | | | | | 3
17.3.1. | 2° | meer dan 100 kg tot en met 1 ton | | | | | 2 | | | | A
17.3.1. | 3° | meer dan 1 ton | | | | | 1 | G | B | M2 | B
17.3.2. | brandgevaarlijke vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS02 ( )
17.3.2.1. | ontvlambare vloeistoffen van gevarencategorie 3
17.3.2.1.1. | gasolie, diesel, lichte stookolie en gelijkaardige vloeistoffen met een vlampunt ≥ 55 °C met een gezamenlijke opslagcapaciteit van:
17.3.2.1.1. | 1° | a) | | | 5 ton tot en met 20 ton als de inrichting hoort bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | 3
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-58d80095f69d3ade95b76b0f (cited by lk-01031a80-0899-48e5-b5a6-2344465e2231)

```text
Tenzij het in dit besluit andersluidend is bepaald, zijn de definities, vermeld in artikel 2 van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, ook van toepassing in dit besluit.
Voor de toepassing van dit besluit gelden bijkomend de hierna opgenomen definities. Deze zijn thematisch gerangschikt in functie van de betrokken tekstonderdelen, maar zijn - behoudens afwijkende bepaling - eveneens van toepassing op dezelfde termen en begrippen in andere tekstonderdelen.
DEFINITIES ALGEMEEN
- decreet van 25 april 2014 : het decreet van 25 april 2014 betreffende de omgevingsvergunning.
- "verontreinigingsfactoren": vaste stoffen, vloeistoffen, gassen, micro-organismen, energievormen zoals warmte, stralingen, licht, geluid en andere trillingen;
- "immissie": de wijziging van de aanwezigheid van verontreinigingsfactoren in atmosfeer, bodem of water rond één of meer bronnen van verontreiniging ten gevolge van emissie uit deze bron of bronnen;
- "waterwingebied" en "beschermingszone type I, II en III": het als dusdanig in toepassing van het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer afgebakende gebied, respectievelijk zone;
- "bijlage 2B": lijst 2B van bijlage 2 bij Titel I van het VLAREM
- "bijlage 2C": lijst 2C van bijlage 2 bij Titel I van het VLAREM
- "code van goede praktijk": geschreven en publiek toegankelijke regels met betrekking tot de bouw, het transport, het plaatsen, het uitbaten, het onderhouden en het eventueel ontmantelen van een inrichting of een onderdeel ervan, met inbegrip van de toepasselijke productnormen en de bij de betrokken beroepscategorieën algemeen aanvaarde regels van goed vakmanschap.
Worden in elk geval beschouwd als code van goede praktijk:
a. de toepasselijke bepalingen in de Belgische wetten, decreten en besluiten,
b. de Belgische normen,
c. de normen uitgegeven door het Comité Européen de Normalisation (C.E.N.),
d. de normen uitgegeven door de Vlaamse Instelling voor Technologisch Onderzoek (VITO),
e. de normen uitgegeven door de International Organisation for Standardisation (I.S.O.),
f. de regels uitgegeven door de erkende controle-instellingen of de milieudeskundigen, erkend in de toepasselijke disciplines,
g. de regels uitgegeven door de constructeurs of verdelers van installaties of onderdelen ervan;
in geval van onderlinge tegenstrijdigheden is bovenvermelde volgorde bepalend;
- "Milieutechnische eenheid": verschillende ingedeelde inrichtingen, met inbegrip van hun exploitatieterrein en de overige onroerende goederen waarmee zij verbonden zijn, die als een geheel moeten worden beschouwd met het oog op het beoordelen van het nadeel dat zij kunnen berokkenen aan mens of milieu.
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-318b775b2aa503d04fa0bc85 (context by lk-01031a80-0899-48e5-b5a6-2344465e2231)

```text
Een gegeven dat kan wijzen op de aanwezigheid van een milieutechnische eenheid is de onderlinge geografische, materiële of operationele samenhang van inrichtingen, die gepaard gaat met een relatieve afscheiding van het geheel van deze inrichtingen ten opzichte van andere inrichtingen.
Het feit dat verschillende inrichtingen een verschillend eigendomsstatuut hebben, belet niet dat zij een milieutechnische eenheid kunnen vormen.
- "bestaande ingedeelde inrichting": tenzij anders in de bepalingen (met inbegrip van de andere definities) van dit besluit vermeld, de ingedeelde inrichtingen of onderdelen van ingedeelde inrichtingen:
- waarvoor de exploitatie op 1 januari 1993 was vergund, of waarvoor vóór 1 september 1991 een vergunningsaanvraag is ingedien;
- of, die op 1 januari 1993 in bedrijf zijn gesteld, vóór 1 september 1991 niet vergunningsplichtig waren, en waarvoor voor 1 maart 1993 een vergunningsaanvraag is ingediend;
- of, wanneer het in de derde klasse ingedeelde inrichtingen betreft, die op 1 januari 1993 in bedrijf zijn gesteld en waarvoor de melding gebeurde voor 1 maart 1993;
- of, die op 1 januari 1993 niet ingedeeld waren, en het tengevolge een wijziging van of aanvulling op de indelingslijst nadien wel werden of worden, en die op dat ogenblik reeds in uitbating of gebruik waren of zijn.
- "nieuwe ingedeelde inrichting":
```

### flemish-vlarem-ii-1995 p-f687385a66d5083f9ebc7eec (context by lk-01031a80-0899-48e5-b5a6-2344465e2231, lk-7e78c83e-7bb7-4020-8d3a-16d53ab93002, lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
ART 2.8.2.2. (vanaf 2016-09-05)
De Vlaamse BBT-studies worden opgesteld of herzien door de door de Vlaamse Regering aangewezen onderzoeksinstelling.
Per Vlaamse BBT-studie wordt door de stuurgroep, vermeld in artikel 2.8.2.3, een begeleidingscomité samengesteld. Om de Vlaamse BBT-studies op te stellen, te herzien en waar nodig te actualiseren, organiseert en coördineert de door de Vlaamse Regering aangewezen onderzoeksinstelling de uitwisseling van informatie binnen het begeleidingscomité tussen de technische deskundigen die optreden als vertegenwoordigers van de adviesverlenende overheidsorganen, vermeld in artikel 20, § 1, van titel I van het VLAREM, de afdeling Milieu-Inspectie, de betrokken bedrijfstakken, de niet-gouvernementele organisaties die zich inzetten voor milieubescherming, en andere betrokken partijen.
Het begeleidingscomité komt minstens drie keer samen, één keer bij het opstarten van de Vlaamse BBT-studie en minstens twee keer om opeenvolgende ontwerpversies van de Vlaamse BBT-studie te bespreken.
Tijdens de bespreking over het pre-finale ontwerp wordt gestreefd naar consensus binnen het begeleidingscomité over de Vlaamse BBT-studie. De door de Vlaamse Regering aangewezen onderzoeksinstelling houdt rekening met de standpunten van het begeleidingscomité bij het opstellen van het finale ontwerp van de Vlaamse BBT-studie, en legt het finale ontwerp schriftelijk voor aan het begeleidingscomité. Als er binnen het begeleidingscomité geen consensus is over het finale ontwerp, worden de afwijkende standpunten en de argumentatie daarvoor vastgelegd in een bijlage van de Vlaamse BBT-studie, samen met een repliek daarop van de door de Vlaamse Regering aangewezen onderzoeksinstelling.
Het finale ontwerp wordt ook voorgelegd aan de stuurgroep, vermeld in artikel 2.8.2.3. Eventuele opmerkingen van de stuurgroep en de argumentatie daarvoor worden vastgelegd in een bijlage van de Vlaamse BBT-studie, samen met een repliek daarop van de door de Vlaamse Regering aangewezen onderzoeksinstelling.
De afgewerkte Vlaamse BBT-studie wordt toegankelijk gemaakt voor het publiek, ten minste via het internet.
```

### flemish-vlarem-ii-1995 p-893ab63fd4143c759914c6dc (cited by lk-01031a80-0899-48e5-b5a6-2344465e2231, lk-7e78c83e-7bb7-4020-8d3a-16d53ab93002, lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
ART. 3.2.3.3. (vanaf 2016-09-05)
Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn: artikel 4.1.7.1, 4.1.7.2, §§1 en 2, 5.5.1.6, §1, 5.6.1.1.4, §§§§3, 4, 5 en 6, 5.6.1.1.10, 5.6.1.3.6, §§§§3, 4, 5, 6, 5.6.1.3.7, 5.6.1.3.8, 5.7.1.3, §3, 5.7.1.4, §1, 5.17.3.3.2, 5.17.3.3.3, 5.17.4.1.6, 5.17.4.1.7, §1, 5.17.4.1.12, 5.17.4.1.16, 5.17.4.3.6, § 3, § 4, § 5 en § 6, 5.17.4.3.7 en 5.17.4.3.8.
```

### flemish-vlarem-ii-1995 p-25fe7e84b865aa59f9ef7bbe (context by lk-01031a80-0899-48e5-b5a6-2344465e2231, lk-7e78c83e-7bb7-4020-8d3a-16d53ab93002, lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
ART 4.2.8.2.2. (vanaf 2016-09-05)
Voor het lozen van huishoudelijk afvalwater, afkomstig van een tijdelijke sanitaire installatie die geplaatst wordt in openlucht bij een publiek toegankelijke inrichting, moet een uitdrukkelijke schriftelijke toelating van de exploitant van de rioolwaterzuiveringsinstallatie verkregen worden.
In de aktename van de melding kunnen bijkomende voorwaarden in functie van de optimale werking van het afwaartse rioleringsstelsel, inclusief aanwezige overstorten, en van de rioolwaterzuiveringsinstallatie worden opgelegd.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-6e4c1f719cad6ac34098fec2 (context by lk-01031a80-0899-48e5-b5a6-2344465e2231, lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
ART. 157. (vanaf )
In artikel 5.5.1.7 van hetzelfde besluit worden vanaf 1 juni 2015 de woorden “ontvlambare stoffen of producten” vervangen door de woorden “producten gekenmerkt door het gevarenpictogram GHS02 volgens de CLP-verordening”. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-090402b9f017dd6a114719f9 (cited by lk-01031a80-0899-48e5-b5a6-2344465e2231, lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
ART. 158. (vanaf )
In hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 17 januari 2014, wordt een hoofdstuk 5.6, dat bestaat uit artikel 5.6.1.1.1 tot en met 5.6.2.3.8, ingevoegd, vanaf 1 juni 2015, dat luidt als volgt:
“Hoofdstuk 5.6. Brandstoffen en brandbare vloeistoffen
Afdeling 5.6.1. Brandbare vloeistoffen
Subafdeling 5.6.1.1. Algemene bepalingen
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-bc6b5010c6c7ee9f0b1fbd9f (context by lk-01031a80-0899-48e5-b5a6-2344465e2231, lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
Art. 5.6.1.1.1. §1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-99af0f63985e75c76f06a3d9 (context by lk-01031a80-0899-48e5-b5a6-2344465e2231)

```text
Art. 5.6.1.1.5. §1. De verwarming van de lokalen waar brandbare vloeistoffen worden opgeslagen, mag enkel geschieden door middel van toestellen waarvan de plaatsing en het gebruik voldoende waarborgen bieden om brandrisico te voorkomen.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-3c68745423407e82addf1f99 (cited by lk-01031a80-0899-48e5-b5a6-2344465e2231)

```text
§2. In de lokalen waar brandbare vloeistoffen worden opgeslagen:
1° mogen geen werkzaamheden worden verricht die het gebruik vereisen van een toestel met open vuur of dat vonken kan verwekken, tenzij voor onderhouds- of herstellingswerken op voorwaarde dat hiervoor de nodige voorzorgsmaatregelen zijn getroffen en mits schriftelijke instructies, opgesteld of geviseerd door de preventieadviseur of door de exploitant;
2° is het verboden te roken; dit rookverbod wordt in goed leesbare letters of met reglementaire pictogrammen op de buitenwand van de toegangsdeuren en binnen de lokalen aangeplakt; de verplichting tot het aanbrengen van het voorgeschreven pictogram "rookverbod" is niet van toepassing als dit pictogram is aangebracht bij de ingang van het bedrijf en als dit vuur- en rookverbod geldt voor het hele bedrijf;
3° zijn de schoorstenen en lozingskanalen van de opgezogen dampen en uitwasemingen van onbrandbare of zelfdovende materialen.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-df2e302690badd3223af614f (context by lk-01031a80-0899-48e5-b5a6-2344465e2231)

```text
§3. Het is verboden:
1° te roken, vuur te maken of brandbare stoffen op te slaan boven of nabij de houders, bij de pompen, de leidingen, de verdeelzuilen, de vulplaatsen en de losplaats voor de tankwagen binnen de grenzen van de gezoneerde plaatsen zoals weergegeven in het zoneringsplan, bepaald volgens het Algemeen Reglement op de Elektrische Installaties;
2° op de plaatsen niet toegankelijk voor het publiek, schoenen of klederen te dragen die aanleiding tot vonkoverslag kunnen geven;
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-c70776abac14429e019c3f23 (context by lk-01031a80-0899-48e5-b5a6-2344465e2231)

```text
ART. 3. (vanaf )
In artikel 1 van het besluit van de Vlaamse Regering van 6 februari 1991 houdende vaststelling van het Vlaams reglement betreffende de milieuvergunning, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 7 juni 2013, worden de volgende wijzigingen aangebracht:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° vanaf 1 juni 2015 worden punt 20°, 21° en 24° opgeheven;
2° er worden een punt 87° tot en met 100° toegevoegd, die luiden als volgt:
“87° “verordening aquacultuur”:
verordening nr. 708/2007 van de Raad van 11 juni 2007 inzake het gebruik van uitheemse en plaatselijk niet-voorkomende soorten in de aquacultuur;
88° “aquacultuur”:
de kweek of teelt van aquatische organismen, waarbij technieken worden gebruikt om de aangroei van de betrokken organismen te verhogen tot boven de natuurlijke capaciteiten van het milieu; deze organismen blijven in de gehele fase van de kweek of de teelt, tot en met de oogst, eigendom van een natuurlijke persoon of rechtspersoon;
89° “open aquacultuurvoorziening”:
een voorziening waar aquacultuur wordt bedreven in een aquatisch systeem dat niet van het natuurlijke watermilieu is gescheiden door barrières die ontsnapping van gekweekte exemplaren of biologisch materiaal die kans maken op overleving en reproductie, voorkomen;
90° “gesloten aquacultuurvoorziening”:
een op het land gelegen voorziening waar:
a) aquacultuur wordt bedreven in een aquatisch systeem met waterrecirculatie;
b) de lozingen pas na zeving en filtering of percolatie en behandeling in contact komen met open water teneinde te voorkomen dat vaste afvalstoffen in de aquatische omgeving terechtkomen en dat gekweekte soorten en niet-doelsoorten die kans maken op overleving en reproductie, uit de voorziening ontsnappen;
c) verliezen van gekweekte exemplaren of niet-doelsoorten en ander biologisch materiaal, met inbegrip van pathogenen, als gevolg van factoren zoals roofdieren en overstroming worden voorkomen; zo moet de voorziening zich overeenkomstig een adequate beoordeling door de bevoegde autoriteiten op een veilige afstand van open water bevinden;
d) verliezen van gekweekte exemplaren of niet-doelsoorten en ander biologisch materiaal, met inbegrip van pathogenen, als gevolg van diefstal en vandalisme binnen de grenzen van de redelijkheid worden voorkomen; alsmede
e) de adequate verwijdering van dode organismen wordt gegarandeerd;
91° “dierlijke bijproducten”:
de niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten, vermeld in de verordening dierlijke bijproducten en haar uitvoerende verordening (EU) nr.142/2011;
92° “verdrag van Helsinki" :
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-eed427ed5e2544b3dfa33cc1 (cited by lk-01031a80-0899-48e5-b5a6-2344465e2231)

```text
het verdrag betreffende de grensoverschrijdende gevolgen van industriële ongevallen, ondertekend in Helsinki op 17 maart 1992;
93° “afdeling, bevoegd voor milieueffectrapportering”:
de afdeling Milieu-, Natuur- en Energiebeleid van het Departement, zoals thans bepaald met toepassing van artikel 10 van het besluit van de Vlaamse Regering van 10 oktober 2003 tot regeling van de delegatie van beslissingsbevoegdheden aan de hoofden van de departementen van de Vlaamse ministeries;
94° “ARBIS”:
koninklijk besluit van 20 juli 2001 houdende algemeen reglement op de bescherming van de bevolking, van de werknemers en het leefmilieu tegen het gevaar van de ioniserende stralingen.”;
95° “ingrijpende renovatie”:
renovatie waarvan de kosten hoger liggen dan 50 % van de investeringskosten voor een nieuwe vergelijkbare eenheid;
96° “kwalitatieve warmte-krachtkoppeling”:
warmte-krachtkoppeling die voldoet aan de voorwaarden voor kwalitatieve warmte-krachtkoppeling, gesteld in bijlage I bij het Energiebesluit van 19 november 2010;
97° “kosten-batenanalyse”:
een financieel-economische vergelijking tussen een installatie zonder benutting van restwarmte of aanwending van kwalitatieve warmtekrachtkoppeling en een gelijkwaardige installatie waarin restwarmte nuttig wordt gebruikt of die uitgebaat wordt als kwalitatieve warmtekrachtkoppeling, zoals beschreven in punt F19 van bijlage 4.B;
98° “aardgasopslag”:
de vaste drukhouders die dienst doen als buffer voor de opslag van aardgas of tot aardgaskwaliteit opgewaardeerd biogas, alsook de vaste drukhouders die dienst doen als aflaatreservoirs voor het aardgas of tot aardgaskwaliteit opgewaardeerd biogas bij aardgasafleverinstallaties;
99° “aardgasaflevereenheden (homecompressors)”:
traagvullende inrichtingen voor de bevoorrading van motorvoertuigen met samengeperst aardgas of tot aardgaskwaliteit opgewaardeerd biogas, zonder aardgasopslag, bestaande uit één compressor en een of meerdere afleverslang(en);
100° “aardgasafleverinstallaties”:
inrichtingen voor de bevoorrading van motorvoertuigen met samengeperst aardgas of tot aardgaskwaliteit opgewaardeerd biogas, andere dan aardgasaflevereenheden, bestaande uit een of meerdere compressor(en), een eventuele aardgasopslag, en één of meerdere aflevertoestellen;”;
3° er worden vanaf 1 juni 2015 een punt 101° tot en met 108° toegevoegd, die luiden als volgt:
101° ”CLP-verordening“:
verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van Verordening (EG) nr. 1907/2006 en haar wijzigingen;
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-7cb7485f37cde7f4bcd2e88d (cited by lk-01031a80-0899-48e5-b5a6-2344465e2231)

```text
102° “gevaarlijke producten”:
stoffen en mengsels als vermeld in artikel 3 van de CLP-verordening
103° “gevaarlijke gassen”:
samengeperste, vloeibaar gemaakte, in oplossing gehouden of sterk gekoelde vloeibare gassen volgens de CLP-verordening;
104° “brandbare vloeistoffen”:
vloeistoffen op basis van etikettering niet gekenmerkt door een gevarenpictogram volgens de CLP-verordening met een vlampunt hoger dan 60 °C tot en met 250 °C of vloeibare brandstoffen op basis van etikettering niet gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt hoger dan 60 °C tot en met 250 °C.
105° “gevarenklasse”:
de aard van het fysische, gezondheids- of milieugevaar volgens de CLP-verordening;
106° “gevarencategorie”:
onderverdeling naar de ernst van het gevaar binnen elke gevarenklasse aan de hand van criteria volgens de CLP-verordening;
107° “gevarenpictogram”:
grafische voorstelling bestaande uit een symbool en andere grafische elementen zoals een kader, een achtergrondpatroon of -kleur, bedoeld om specifieke informatie over het betrokken gevaar te verstrekken volgens de CLP-verordening;
108° "opslagplaats":
de ruimten of plaatsen in gebouwen, ondergronds of in open lucht, waarin de in dit reglement bedoelde gevaarlijke producten in vaste houders of in verplaatsbare recipiënten zijn opgeslagen in een hoeveelheid die het dagverbruik (24 uur) overschrijdt; hierbij wordt verstaan onder:
a) “vaste houders”: houders welke worden gevuld of bijgevuld op de plaats van gebruik;
b) “verplaatsbare recipiënten”: houders welke worden gevuld of bijgevuld op een plaats andere dan de plaats van gebruik;
worden niet als opslagplaats beschouwd:
a) transportvoertuigen;
b) fabricagetoestellen waarin de producten een bewerking moeten ondergaan en de pompen en buffervaten, gekoppeld aan de productie;
c) winkelruimten, voor het publiek toegankelijk, voor de verkoop van gevaarlijke producten in verpakkingen met een inhoudsvermogen van maximaal 30 l of 30 kg;
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-218c7035ec8812b27da51f98 (context by lk-01031a80-0899-48e5-b5a6-2344465e2231)

```text
d) geïntegreerde brandstoftanks bij vast opgestelde motoren zoals bij aggregaten, pompen, noodgeneratoren, en dergelijke, met een maximale waterinhoud van 1000 l.”.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-0cf6c5c187c96d9be2606f9c (context by lk-01031a80-0899-48e5-b5a6-2344465e2231)

```text
j) in rubriek 2.2.2, f), 2°, wordt in de kolom “Vlarebo” de letter “B” vervangen door de letter “A”;
k) in rubriek 2.2.2.g), 1°, wordt in de kolom “Vlarebo” de letter “A” opgeheven;
l) in rubriek 2.2.2, g), 2°, wordt in de vijfde kolom “Coördinator” de letter “A” ingevoegd”;
m) in rubriek 2.2.3, tweede lid, wordt het woord “toepassing” vervangen door het woord “aanwending”;
n) in rubriek 2.2.3, a), 3°, wordt in de kolom “Vlarebo” de letter “O” opgeheven;
o) in rubriek 2.2.3, b), 2°, wordt in de kolom “Vlarebo” de letter “O” opgeheven;
p) in rubriek 2.2.3, b), 3°, wordt in de kolom “Vlarebo” de letter “O” opgeheven;
q) in rubriek 2.2.3, c), 1°, worden in de kolom “bemerkingen” de letters “O” en “T” opgeheven;
r) in rubriek 2.2.3, c), 2°, wordt in de kolom “Vlarebo” de letter “O” opgeheven;
s) in rubriek 2.2.3, c), 3°, wordt in de kolom “Vlarebo” de letter “O” opgeheven;
t) in rubriek 2.2.3, e), wordt in de kolom “Vlarebo” de letter “O” opgeheven;
u) in rubriek 2.2.3, f), wordt in de kolom “Vlarebo” de letter “A” opgeheven;
v) rubriek 2.2.4 wordt vervangen door wat volgt:
“
2.2.4. | Dierlijke bijproducten die worden beschouwd als afvalstoffen zoals vermeld in het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen. Voor de toepassing van deze rubriek gelden de bepalingen conform de verordening dierlijke bijproducten en haar uitvoerende verordening (EU) nr. 142/2011. Voor dierlijke bijproducten, andere dan afvalstoffen: zie inzonderheid rubriek 45.18. Het composteren en vergisten van dierlijk afval valt onder de toepassing van rubriek 2.2.3. De verwijdering van krengen van gezelschapsdieren door begraving valt onder de toepassing van de rubriek 2.3.12. De verwijdering van dierlijk afval door verbranding valt onder de toepassing van de rubriek 2.3.4. De destructie of verwerking van kadavers of dierlijk afval met een verwerkingscapaciteit van meer dan 10 ton per dag valt onder de toepassing van de rubriek 2.4.7. De bewerking en verwerking van dierlijke mest vallen onder de toepassing van de rubriek 28.3. 1° op- en overslag van dierlijke bijproducten 2° Opslag en activiteiten van a) categorie 3-materiaal b) categorie 2-materiaal c) categorie 1-materiaal | 2 2 1 1 | G,O,T,A G,O,T,A G,M,O,T G,M,O,T | N N B A | P P | J J | A A A A
”;
w) in rubriek 2.2.5, e), 1°, wordt in de kolom “Vlarebo” de letter “O” opgeheven;
x) in rubriek 2.2.5, f), 1°, wordt in de kolom “Vlarebo” de letter “A” opgeheven;
y) in rubriek 2.3 wordt de zin “Het verbranden en meeverbranden van afvalstoffen al of niet met terugwinning van energie en/of stoffen, alsook het reinigen van recipiënten door uitbranden, zijn gerangschikt onder deze rubriek 2.3.” vervangen door de zin “Het verbranden en meeverbranden van afvalstoffen alsook het reinigen van recipiënten door uitbranden zijn ingedeeld onder deze rubriek 2.3., ook als die handeling als een nuttige toepassing (terugwinning van energie en/of stoffen) wordt beschouwd.”;
z) in rubriek 2.3.3, a), wordt in de kolom “Vlarebo” de letter “A” opgeheven;
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-981413ab8d99dbfcf43acfdd (cited by lk-01031a80-0899-48e5-b5a6-2344465e2231, lk-4cd47314-13d8-4643-877e-f1afcc2f9432)

```text
aa) in rubriek 2.3.4 wordt het tweede lid vervangen door wat volgt:
“Uitzondering:
De volgende activiteiten zijn niet ingedeeld:
1. het verbranden van de hierna vernoemde stoffen in toestellen, voor de verwarming van woonverblijven en werkplaatsen, in sfeerverwarmers en gelijksoortige toestellen met een nominaal thermisch vermogen van maximaal 300 kW: onbehandeld houtafval met een watergehalte van maximaal 20%, uitgezonderd zaagsel, krullen, schaafsel, stof en spanen;
2. het maken van vuur in open lucht indien nodig bij het beheer van bossen, als beheersmaatregel, als fytosanitaire maatregel of als onderdeel van een wetenschappelijk experiment, in overeenstemming met de bepalingen van het Bosdecreet van 13 juni 1990;
3. het maken van vuur in open lucht in natuurgebieden, als beheermaatregel, wanneer afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is, of als fytosanitaire maatregel;
4. de verbranding in open lucht van plantaardige afvalstoffen afkomstig van eigen bedrijfslandbouwkundige werkzaamheden, als afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is, of als dat vanuit fytosanitair oogpunt noodzakelijk is;
5. het verbranden van droog onbehandeld hout bij het maken van een open vuur;
6. het verbranden van droog onbehandeld hout of een vaste fossiele brandstof in een sfeerverwarmer;
7. het verbranden van dierlijk afval, in overeenstemming met de bepalingen, vermeld in artikel 7 van het besluit van de Vlaamse Regering van 21 juni 2013 betreffende dierlijke bijproducten en afgewerkte producten;
8. het verbranden van droog onbehandeld hout en onversierde kerstbomen in het kader van folkloristische evenementen.”;
bb) in rubriek 2.3.4.1, g), wordt in de kolom “Vlarebo” de letter “A” opgeheven;
cc) in rubriek 2.3.4.1, i), wordt in de kolom “Vlarebo” de letter “A” opgeheven;
4° in de rubrieken 3.4 en 3.6.3 wordt tussen het eerste lid en punt 1° telkens een lid ingevoegd, dat luidt als volgt:
“opmerking: indien het indelingscriterium GS voor een lozingsparameter lager ligt dan de rapportagegrens, vermeld in artikel 4 van bijlage 4.2.5.2 van titel II van het VLAREM, wordt voor deze parameter de rapportagegrens gehanteerd.”;
5° in rubriek 4.1.1 wordt in de kolom “Vlarebo” de letter “O” opgeheven;
6° in rubriek 6 worden vanaf 1 juni 2015 de volgende wijzigingen aangebracht:
a) in de hoofding wordt het woord “Brandstoffen” vervangen door de woorden “Brandstoffen en brandbare vloeistoffen”;
b) in rubriek 6.2 wordt de zinsnede “(gebieden bepaald volgens de begrippen van het koninklijk besluit van 28 december 1972 betreffende de inrichting en de toepassing van de ontwerp-gewestplannen en gewestplannen)” vervangen door de zinnen “De gebieden, vermeld in deze rubriek, betreffen de gebieden zoals bepaald door de stedenbouwkundige voorschriften van een goedgekeurd plan van aanleg, een ruimtelijk uitvoeringsplan of een behoorlijk vergunde, niet-vervallen verkavelingsvergunning.”;
c) er worden een rubriek 6.4 en 6.5 toegevoegd, die luiden als volgt:
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-dfcae8c1ac2cec15bba1487f (cited by lk-01031a80-0899-48e5-b5a6-2344465e2231, lk-4cd47314-13d8-4643-877e-f1afcc2f9432)

```text
“
6.4. | Opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:
1° | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | 3
2° | Meer dan 50.000 l tot en met 5.000.000 l | 2 | | | | | A*
3° | Meer dan 5.000.000 l | 1 | | B | | | B*
6.5. | Brandstofverdeelinstallaties voor motorvoertuigen, zijnde installaties voor het vullen van brandstoftanks van motorvoertuigen met vloeibare koolwaterstoffen bestemd voor de voeding van de erop geïnstalleerde motor(en):
1° | Inrichtingen voor de verdeling van vloeistoffen, vermeld in rubriek 17.3.2.1.1. of 6.4., met maximaal 1 verdeelslang | 3
2° | Inrichtingen voor de verdeling van vloeistoffen, vermeld in rubriek 17.3.2.1., 17.3.2.2. of 6.4., met maximaal 2 verdeelslangen waarmee uitsluitend eigen bedrijfsvoertuigen worden bevoorraad | 2
3° | Overige inrichtingen | 1 | | B | | | B
“;
7° in rubriek 9 worden de volgende wijzigingen aangebracht:
a) onder het opschrift “Dieren” worden de volgende zinnen toegevoegd:
“De gebieden, vermeld in deze rubriek, betreffen de gebieden zoals bepaald door de stedenbouwkundige voorschriften van een goedgekeurd plan van aanleg, een ruimtelijk uitvoeringsplan of een behoorlijk vergunde, niet-vervallen verkavelingsvergunning.
Als de bestemming is vastgelegd in een ruimtelijk uitvoeringsplan, wordt onder “woongebied met landelijk karakter” de subcategorie van gebiedsaanduiding “gebied voor wonen en landbouw” verstaan.”;
b) de zinsnede “(gebieden bepaald volgens de begrippen van het koninklijk besluit van 28 december 1972 betreffende de inrichting en de toepassing van de ontwerp-gewestplannen en gewestplannen)” wordt telkens opgeheven;
c) in rubriek 9.4 worden de volgende wijzigingen aangebracht:
i) het opschrift wordt vervangen door wat volgt:
“Zoogdieren, andere dan vermeld onder de rubrieken 9.2.2°, a) en e), 9.6., 9.7., 9.8. en 9.9.”;
ii) in punt 3 wordt het woord “inheemse” telkens opgeheven en worden de woorden “paarden, koeien, runderen” vervangen door de woorden “paarden en runderachtigen”;
d) in rubriek 9.5 worden de volgende wijzigingen aangebracht:
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-9459217f05780092264fd9a3 (context by lk-01031a80-0899-48e5-b5a6-2344465e2231, lk-4cd47314-13d8-4643-877e-f1afcc2f9432)

```text
i) het woord “inheemse” wordt opgeheven;
ii) aan rubriek 9.5 worden de volgende rijen toegevoegd:
“
| d) een gemengde inrichting die reeds valt onder punt a), b), of c), met onder andere als onderdeel een intensieve pluimveehouderij met meer dan 40.000 plaatsen voor pluimvee | 1 | X | N | | J,R
| e) een gemengde inrichting die reeds valt onder punt a), b), of c), met onder andere als onderdeel intensieve varkenshouderij met meer dan: 1° 2.000 plaatsen voor mestvarkens van meer dan 30 kg 2° 750 plaatsen voor zeugen | 1 | X | N | | J, R
”;
e) in rubriek 9.6 worden tussen het woord “rubrieken” en de bepaling “9.7” de woorden “9.2.2°, a) en e), en” ingevoegd;
f) in rubriek 9.7 wordt het woord “inheemse” opgeheven en worden tussen het woord “rubrieken” en de woorden “9.8 en 9.9” de woorden “9.2.2°, a), en e),” ingevoegd;
g) in rubriek 9.8 wordt het woord “Pelsdieren” vervangen door de woorden “Pelsdieren, andere dan deze vermeld onder rubrieken 9.2.2.2°, a) en e)”;
h) rubriek 9.10 wordt opgeheven;
8° in de rubriek 10.1.2°, a), 10.1.2°, b), 10.1.3°, a), 10.1.3°, b), 10.2.2°, a), 10.2.2°, b), 10.2.3°, a), 10.2.3°, b), 10.3.1° en 10.3.2°, wordt in de kolom “Vlarebo” de letter “O” telkens opgeheven;
9° in de rubriek 11 worden de volgende wijzigingen aangebracht:
a) in de rubrieken 11.1.1°, a), 11.1.1°, b), en 11.2.1°, a), wordt in de kolom “Vlarebo” de letter “O” telkens opgeheven;
b) in de rubriek 11.2.1°, b), wordt in de kolom “Vlarebo” de letter “A” opgeheven;
10° in de rubriek 12.1 worden de volgende wijzigingen aangebracht:
a) in de eerste zin wordt de zinsnede “niet in rubrieken 20.1.5, 20.1.6 en 43.2” vervangen door de zinsnede “niet in rubrieken 20.1.5. en 20.1.6.”;
b) in de rubrieken 12.1.1°, a), en 12.1.1°, b), wordt in de kolom “Vlarebo” de letter “O” opgeheven;
11° in de rubrieken 13.2.2°, a), 13.2.2°, b), 13.2.3°, a), 13.2.3°, b), en 13.3 wordt in de kolom “Vlarebo” de letter “O” opgeheven;
12° in de rubriek 15.5 worden de volgende wijzigingen aangebracht:
a) tussen het opschrift “STANDAARDGARAGES EN CAROSSERIEBEDRIJVEN” en de woorden “Garages en/of carrosseriebedrijven die:” worden vanaf 1 juni 2015 de volgende zinnen ingevoegd:
```

### flemish-vlarem-ii-1995 p-fb9d2ac2e18bdd79802a42e4 (context by lk-16e677a0-7214-4132-b257-1fd1745abfbd, lk-ca835b0c-ce69-4a9d-bce8-0c6db48a93b6, lk-ee459143-ff74-42a6-a1e8-f0d23d6f2367)

```text
De onderstaande symbolen zijn gekozen ter uitvoering van het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming (Bodemdecreet) en het besluit van de Vlaamse Regering van 14 december 2007 betreffende de bodemsanering en de bodembescherming (VLAREBO).
O = inrichting of activiteit waarvoor conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement
A = inrichting of activiteit waarvoor conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar
B = inrichting of activiteit waarvoor conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar
S = inrichting of activiteit waarvoor conform artikel 33bis van het Bodemdecreet en artikel 17 van het decreet van 25 mei 2012 tot wijziging van het decreet van 28 juni 1985 betreffende de milieuvergunning, het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming met het oog op de omzetting van de Richtlijn 2010/75/EU van het Europees Parlement en de Raad van 24 november 2010 inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging), de exploitant onder leiding van een bodemsaneringsdeskundige een oriënterend bodemonderzoek uitvoert en het verslag ervan aan de OVAM bezorgt op het volgende tijdstip:
1° als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag bij de vergunningverlenende overheid wordt ingediend en de inrichting in gebruik genomen wordt op of na 20 september 2013: vóór de milieuvergunningsaanvraag bij de vergunningverlenende overheid wordt ingediend;
2° als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag bij de vergunningverlenende overheid is ingediend en de inrichting in gebruik genomen is vóór 20 september 2013, of als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag bij de vergunningverlenende overheid na 6 januari 2013 en vóór 20 september 2013 is ingediend en de inrichting in gebruik genomen wordt op of na 20 september 2013: vóór 7 januari 2014. In afwijking daarvan is het oriënterend bodemonderzoek verplicht vóór 7 juli 2015 als het gaat om een inrichting die ingedeeld is onder een van de volgende rubrieken:
a) 2.4.1 en 2.4.2 voor activiteiten die niet vallen onder rubriek 2.2.4.g), 2.2.7, 2.3.4.4, 2.3.8, 2.3.9.b) en c) en 2.3.10, zoals geldig vóór 20 september 2013;
b) 2.4.3.a), iii) tot en met v);
c) 2.4.3.b);
d) 2.4.5;
e) 2.4.6;
f) 3.6.7;
g)19.4.4°;
h) 20.1.3.b);
i) 5.5 voor activiteiten betreffende productie door biologische omzetting;
j) 7.11 voor activiteiten betreffende productie door biologische omzetting;
k) 43.3.2°. voor activiteiten met een nominaal thermisch ingangsvermogen van 50 MW of meer;
3° als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag vóór 7 januari 2013 bij de vergunningverlenende overheid is ingediend en de inrichting nog niet in gebruik genomen is op 20 september 2013: vóór de inrichting in gebruik genomen wordt.
A*= inrichting of activiteit waarvoor:
```

### flemish-vlarem-ii-1995 p-32a956e5f9a96d92793b5555 (cited by lk-16e677a0-7214-4132-b257-1fd1745abfbd, lk-ca835b0c-ce69-4a9d-bce8-0c6db48a93b6, lk-ee459143-ff74-42a6-a1e8-f0d23d6f2367)

```text
a) bij uitsluitend bovengrondse opslag conform het Bodemdecreet en het VLAREBO een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en failissement;
b) bij ondergrondse opslag of bij combinatie van ondergrondse of bovengrondse opslag conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en failissement, en om de twintig jaar.
B*= inrichting of activiteit waarvoor:
a) bij uitsluitend bovengrondse opslag conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en failissement, en om de twintig jaar;
b) bij ondergrondse opslag of bij combinatie van ondergrondse of bovengrondse opslag conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en failissement, en om de tien jaar.
Definitie van het begrip gebied in de hieronder vermelde indelingsrubrieken
De gebieden, vermeld in indelingsrubriek 4.3, rubriek 6.1, rubriek 6.2, rubriek 8, rubriek 9, rubriek 10, rubriek 11, rubriek 12.1, rubriek 12.4, rubriek 13.2, rubriek 14, rubriek 15, rubriek 16.3, rubriek 17, rubriek 19, rubriek 20.3.1, rubriek 20.3.3, rubriek 20.3.5, rubriek 21, rubriek 22, rubriek 23.2, rubriek 23.3, rubriek 25, rubriek 26, rubriek 28.2, rubriek 28.4, rubriek 29, rubriek 30, rubriek 31.1, rubriek 33, rubriek 34, rubriek 36, rubriek 40, rubriek 41, rubriek 42, 43.1, rubriek 44, rubriek 45 en rubriek 46 en rubriek 53.2 zijn de gebieden zoals bepaald door de stedenbouwkundige voorschriften van een goedgekeurd plan van aanleg, een ruimtelijk uitvoeringsplan of een behoorlijk vergunde, niet-vervallen verkavelingsvergunning of omgevingsvergunning voor het verkavelen van gronden.
Als de bestemming is vastgelegd in een ruimtelijk uitvoeringsplan, wordt onder "industriegebied" de categorie van gebiedsaanduiding "bedrijvigheid" verstaan, met uitzondering van de volgende gebiedsaanduidingen die onder deze categorie vallen :
- specifiek regionaal bedrijventerrein voor kantoren;
- specifiek regionaal bedrijventerrein voor kleinhandel;
- buffer voor bedrijventerreinen.
Als de bestemming is vastgelegd in een ruimtelijk uitvoeringsplan, wordt onder "woongebied met landelijk karakter" de subcategorie van gebiedsaanduiding "gebied voor wonen en landbouw" verstaan
Art. Rubriek 1 tot 2.3.4.1. (vanaf 2026-11-03)
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | MBS | VLAREBO
1. | Aardolie of aardolieproducten
1.1. | Niet in rubriek 20.1.2 begrepen inrichtingen voor de verwerking van aardolie of aardolieproducten (voor het raffineren van aardolie: zie rubriek 20.1.2) | 1 | M | A | M2 | B
1.2. | opslagplaats voor aardpek, teer, asfalt, pek en dergelijke stoffen van meer dan 5000 kg uitzondering: de tijdelijke opslag op een bouwplaats is niet ingedeeld. | 2 | | | | A
1.3. | commerciële winning van aardolie als de gewonnen hoeveelheid meer dan 500 ton aardolie per dag bedraagt | 1 | E,N | A | M2 | B
1.4. | ...
1.5. | winning van andere vloeibare koolwaterstoffen dan de vloeibare koolwaterstoffen, vermeld in 1.3, zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond | 1 | E,N | A | M2 | B
```

### flemish-vlarem-ii-1995 p-313e72fbca6825a3a6c88a65 (cited by lk-16e677a0-7214-4132-b257-1fd1745abfbd, lk-ca835b0c-ce69-4a9d-bce8-0c6db48a93b6, lk-ee459143-ff74-42a6-a1e8-f0d23d6f2367; excerpt; retrieve the complete passage with source.passages)

```text
2. | Afvalstoffen inrichtingen of activiteiten voor de verwerking van afvalstoffen overeenkomstig het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen (Materialendecreet) en de uitvoeringsbesluiten ervan opmerkingen: De hieronder vermelde drempelwaarden hebben in het algemeen betrekking op de productiecapaciteit, op het vermogen, of op de opslagcapaciteit. Als de exploitant in dezelfde milieutechnische eenheid verscheidene activiteiten van dezelfde rubriek verricht, worden de capaciteiten van de activiteiten bij elkaar opgeteld. Opslagcapaciteit: waar opslagcapaciteit wordt gebruikt, wordt de som bedoeld van alle capaciteiten voor opslag van de verschillende soorten afvalstoffen (bijvoorbeeld de gerecupereerde afvalstoffen, de restfracties). Gevaarlijke afvalstoffen zijn alle afvalstoffen die overeenkomstig het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen als gevaarlijke afvalstoffen zijn gedefinieerd. Niet-gevaarlijke afvalstoffen zijn alle afvalstoffen die overeenkomstig het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen niet als gevaarlijke afvalstoffen zijn gedefinieerd. Voor de begrippen verwijdering en nuttige toepassing gelden de definities van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen. uitzonderingen: De volgende inrichtingen of activiteiten maken onder de vermelde voorwaarden deel uit van de inzameling- en transportketen van afvalstoffen. Ze zijn, tenzij anders bepaald in deze bijlage, geen inrichtingen of activiteiten voor de verwerking van afvalstoffen of handelingen die aan de verwerking van afvalstoffen voorafgaan: 1. het demonteren, klieven, knippen, persen of zagen van afvalstoffen op de plaats van de productie, voorafgaand aan elke inzameling, als de mechanische behandelingen gebeuren in functie van een georganiseerde regelmatige afvoer van afvalstoffen; 2. de voorlopige opslag en het sorteren van afvalstoffen op hun plaats van productie, als de opslag en het sorteren gebeuren in functie van een georganiseerde regelmatige afvoer van de afvalstoffen. Als de producent van de afvalstoffen zijn normale bedrijfsactiviteit op externe locaties uitoefent, wordt voor toepassing van deze bepaling de exploitatiezetel of bedrijfszetel van de producent beschouwd als de plaats waar de afvalstoffen zijn geproduceerd; 3. de voorlopige opslag en het sorteren, op een exploitatiezetel, van bedrijfsafvalstoffen die afkomstig zijn van verschillende exploitatiezetels van dezelfde natuurlijke persoon of rechtspersoon, als de opslag en sortering gebeuren in functie van een georganiseerde regelmatige afvoer van de afvalstoffen. Deze uitzondering geldt evenwel niet voor afvalstoffen die beheerd of geproduceerd worden door verwerkers van afvalstoffen of door inzamelaars, afvalstoffenhandelaars of -makelaars. Deze uitzondering geldt ook niet voor dierlijke bijproducten die beheerd of geproduceerd worden door verwerkers van dierlijke bijproducten, maar is wel van toepassing voor dierlijke bijproducten die beheerd of geproduceerd worden door inzamelaars, handelaars of makelaars van dierlijke bijproducten; 4. de voorlopige opslag en het sorteren van afvalstoffen in het kader van de aanvaardingsplicht, de terugnameplicht of de vrijwillige terugname van lege verpakkingen of afgedankte goederen, bij de eindverkoper, tussenhandelaar, producent of invoerder van de goederen als de opslag en sortering gebeuren in functie van een georganiseerde regelmatige afvoer van de afvalstoffen; dit geldt eveneens voor wie in opdracht van de eindverkoper, tussenhandelaar, producent of invoerder instaat voor de levering van de goederen; 5. de op- en overslag van afval in gesloten containers, inclusief tankcontainers en cubitainers, in functie van multimodaal vervoer; 6. de opslag van afgedankte draagbare batterijen, zoals gedefinieerd in het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen (VLAREMA), op een inzamelpunt waar alleen eindgebruikers ze kunnen inleveren als dat gekoppeld is aan educatieve acties inzake preventies; 7. hergebruikcentra voor EEA waar uitsluitend afgedankte EEA die een visuele voorselectie op herbruikbaarheid hebben ondergaan, worden opgeslagen, gesorteerd, getest en, als dat nodig is, worden gereinigd of hersteld; 8. de opslag van heel kl
[... 425 characters]
eschikt recipiënt op een plaats waar maximaal tweemaal per jaar gedurende maximaal zeven aansluitende kalenderdagen heel kleine huishoudelijke afgedankte elektrische en elektronische apparaten worden opgeslagen; 2° uiterlijk drie werkdagen na de afsluiting van de periode, vermeld in punt 1°, wordt alles opgehaald door een geregistreerde inzamelaar, afvalstoffenhandelaar of -makelaar, die daarover een overeenkomst heeft gesloten met een beheersorgaan ter uitvoering van een milieubeleidsovereenkomst of met een producent die beschikt over een goedgekeurd individueel afvalpreventie- en afvalbeheerplan; 3° de inzamelactie is goedgekeurd door de OVAM of georganiseerd door het beheersorgaan ter uitvoering van een milieubeleidsovereenkomst of van een producent die beschikt over een goedgekeurd individueel afvalpreventie- en afvalbeheerplan als vermeld in artikel 5.2.5.5 van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen; 4° de actie wordt gekoppeld aan educatieve acties inzake preventie, hergebruik en verwerking van afgedankte elektrische en elektronische apparaten; 9. de opslag van andere huishoudelijke of daarmee vergelijkbare bedrijfsafvalstoffen dan de afvalstoffen, vermeld in 6 en 8, in inzamelrecipiënten, geplaatst buiten de containerparken, vermeld in rubriek 2.2.1b, door, in opdracht van of met toelating van een gemeente of een vereniging van gemeenten.
2.1. | opslag en overslag van afvalstoffen opmerking: De opslag en overslag van dierlijke bijproducten die worden beschouwd als afvalstoffen als vermeld in het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, zijn ingedeeld onder de subrubriek 2.2.4 en vallen niet onder deze subrubriek 2.1. De opslag en overslag van voertuigwrakken zijn ingedeeld onder de subrubriek 2.2.2.d) en vallen niet onder deze subrubriek 2.1.
2.1.1. | opslag van afvalstoffen die niet aan de verwerking van afvalstoffen verbonden zijn
a) andere afvalstoffen dan de afvalstoffen, vermeld in b)
| 1° | maximaal 100 ton | 2 | O,T | B | | A
| 2° | meer dan 100 ton | 1 | O,T | B | M2 | A
b) | al dan niet een combinatie van de opslag van gemengde afvalstoffen (een lading afvalstoffen die bestaat uit duidelijk verschillende, identificeerbare afvalstoffen die volgens de geldende sorteerregels gezamenlijk ingezameld mogen worden. Ze moeten nog verder gesorteerd worden voor ze definitief verwerkt kunnen worden), mengsels van afvalstoffen (een lading afvalstoffen die bestaat uit duidelijk verschillende, identificeerbare afvalstoffen die in strijd met de geldende sorteerregels zijn samengevoegd of ingezameld) en gevaarlijke afvalstoffen | 1 | O,T | B | M2 | A
2.1.2. | opslag en overslag van afvalstoffen die niet aan verwerking verbonden zijn, met een opslagcapaciteit van (overslag van afvalstoffen is het bijeenvoegen van gelijksoortige afvalstoffen in grotere recipiënten of transportmiddelen met het oog op een rendabeler transport ervan):
a) | maximaal 1 ton afvalstoffen, vermeld in d) | 2 | O,T
b) | maximaal 1 ton afvalstoffen, vermeld in e) | 2 | O,T
c) | maximaal 1 ton afvalstoffen, vermeld in f) | 2 | OT
d) | meer dan 1 ton andere afvalstoffen dan de afvalstoffen, vermeld in e) en f)
1° tot maximaal 100 ton | 2 | O,T | B | | A
2° meer dan 100 ton | 1 | O,T | B | M2 | A
e) | meer dan 1 ton asbesthoudend afval (afval waarvan het totaalgehalte aan asbestvezels groter is dan het bepaalde in artikel 2.3.2.1, § 1, 5°, van het VLAREMA), bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | 1 | O,T | B | M2 | A
f) | meer dan 1 ton afvalstoffen, bestaande uit al dan niet een combinatie van gemengde afvalstoffen, zoals bepaald in rubriek 2.1.1.b), mengsels van afvalstoffen, zoals bepaald in rubriek 2.1.1.b), en gevaarlijke afvalstoffen | 1 | O,T | B | M2 | A
2.1.3. | tussentijdse opslagplaats voor uitgegraven bodem die niet voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007 Bijbehorende beperkte mechanische activiteiten, zoals het sorteren of zeven van uitgegraven bodem zijn begrepen in deze rubriek.
1° | met een capaciteit van maximaal 10.000 m³ | 2 | O | N | | O
2° | met een capaciteit van meer dan 10.000 m³ | 1 | O | N | | A
2.2. | opslag en nuttige toepassing van afvalstoffen Alle inrichtingen onder 2.2 zijn inrichtingen waarin handelingen gebeuren waardoor nuttige toepassing van het merendeel van de afvalstoffen mogelijk wordt. Het verbranden en meeverbranden van afvalstoffen, alsook het reinigen van recipiënten door uitbranden, zijn ingedeeld onder rubriek 2.3, ook als die handeling als een nuttige toepassing (terugwinning van energie of stoffen) wordt beschouwd.
```

### flemish-vlarem-ii-1995 p-be700103fc8829b8136b1ea3 (cited by lk-16e677a0-7214-4132-b257-1fd1745abfbd, lk-ca835b0c-ce69-4a9d-bce8-0c6db48a93b6, lk-ee459143-ff74-42a6-a1e8-f0d23d6f2367)

```text
2.2.1. | opslag en sortering van: Sorteren is de afvalstoffen manueel of met lichte gereedschappen soort bij soort voegen. Als het sorteren deel is van andere ingedeelde handelingen op afvalstoffen, valt 2.2.1 weg.
a) | inerte afvalstoffen | 2 | O,T | | | A
b) | selectief ingezamelde huishoudelijke afvalstoffen en met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen, met inbegrip van gevaarlijk afval (recyclagepark) Het is een inrichting van een exploitant die belast is met de inzameling van huishoudelijke afvalstoffen. | 2 | O,T | | | A
c) | niet-gevaarlijke afvalstoffen, bestaande uit papier en karton, hout, textiel, kunststoffen, metaal, glas, rubber, bouw- en sloopafval, met een opslagcapaciteit van (het betreft inrichtingen waar twee of meer afvalstromen van elkaar worden gescheiden)
| | 1° | maximaal 100 ton | 2 | O,T | | | A
2° | meer dan 100 ton | 1 | O,T | B | M2 | B
d) | andere niet-gevaarlijke afvalstoffen, met een opslagcapaciteit van (het betreft inrichtingen die gericht zijn op het sorteren van één specifieke afvalstroom):
1° | maximaal 100 ton | 2 | O,T | | | A
2° | meer dan 100 ton | 1 | O,T | B | M2 | A
e) | gevaarlijke afvalstoffen, uitgezonderd de inrichtingen, vermeld in subrubriek 2.2.1, b), met een opslagcapaciteit van:
1° | maximaal 1 ton andere afvalstoffen dan asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | 2 | O,T
2° | maximaal 1 ton asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | 2 | O,T
3° | meer dan 1 ton andere afvalstoffen dan asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | 1 | O,T | A | M2 | B
4° | meer dan 1 ton asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | 1 | O,T | N | | B
2.2.2. | opslag en mechanische behandeling van: Mechanisch behandelen is het behandelen van de afvalstoffen met werktuigen, zonder de chemische eigenschappen van de afvalstoffen te veranderen. Het is onder meer het breken, demonteren, hakselen, klieven, knippen, kuisen, persen, pletten, scheiden, shredderen, snijbranden, stralen, wassen, zagen, zeven. Het persen van papier, karton, textiel, kunststoffen, rubber en metaal in een perscontainer op de plaats van inzameling (containerpark) van die afvalstoffen wordt in deze context niet beschouwd als een behandeling van afvalstoffen.
a) | inerte afvalstoffen, met een opslagcapaciteit van:
1° | maximaal 1000 m3 | 2 | O,T | | | A
2° | meer dan 1000 m3 | 1 | O,T | B | M2 | A
b) | niet-gevaarlijke afvalstoffen uit 2.2.1.c, met een opslagcapaciteit van:
1° | maximaal 100 ton | 2 | O,T | | | A
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-d0fb4313ed41f1982917feb9 (context by lk-16e677a0-7214-4132-b257-1fd1745abfbd, lk-ca835b0c-ce69-4a9d-bce8-0c6db48a93b6, lk-ee459143-ff74-42a6-a1e8-f0d23d6f2367)

```text
ART 1. (vanaf 2026-11-03)
Dit besluit voorziet in de omzetting van richtlijn 2024/1785 van het Europees Parlement en de Raad van 24 april 2024 tot wijziging van Richtlijn 2010/75/EU van het Europees Parlement en de Raad inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging) en Richtlijn 1999/31/EG van de Raad betreffende het storten van afvalstoffen.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-82098393bc33fb962bb40abc (cited by lk-16e677a0-7214-4132-b257-1fd1745abfbd, lk-ca835b0c-ce69-4a9d-bce8-0c6db48a93b6, lk-ee459143-ff74-42a6-a1e8-f0d23d6f2367)

```text
ART 74. (vanaf 2026-11-03)
Een aanvraag van een omgevingsvergunning of een melding over rubriek van de indelingslijst, vermeld in artikel 41 van dit besluit, die ingediend is voor de datum van de inwerkingtreding van dit besluit, wordt behandeld en er wordt over beslist op basis van de indelingslijst die opgenomen is in bijlage 1 bij het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, zoals van kracht op de dag waarop de aanvraag of melding is ingediend.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-320a489a5918e8f01b126bcd (context by lk-16e677a0-7214-4132-b257-1fd1745abfbd, lk-ca835b0c-ce69-4a9d-bce8-0c6db48a93b6, lk-ee459143-ff74-42a6-a1e8-f0d23d6f2367)

```text
ART 75. (vanaf 2026-11-03)
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-11e6d3ad90ad7e477984f0f7 (context by lk-16e677a0-7214-4132-b257-1fd1745abfbd)

```text
ART 40. (vanaf 2026-11-03)
In bijlage 1 bij hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 27 november 2015 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 6 september 2024, worden in de inleidende tekst in “Verklaring van de symbolen die gebruikt worden in kolom 4 tot en met 8” de volgende wijzigingen aangebracht:
1° in de hoofding wordt de zinsnede “in kolom 4 tot en met 8” vervangen door de zinsnede “in kolom 4 tot en met 7”;
2° de zinsnede “Kolom 6 “audit”” wordt vervangen door de zinsnede “Kolom 6 “milieubeheersystemen””;
3° de zinsnede “E = inrichting of activiteit waarvoor overeenkomstig dit besluit door de vergunningverlenende overheid een eenmalige milieuaudit kan worden opgelegd” wordt vervangen door de zinsnede “M1 = inrichting of activiteit waarvoor de exploitant conform artikel 3.3.2 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid verplicht is om een milieubeheersysteem toe te passen dat gecontroleerd is door een externe auditor”;
4° de zinsnede “P = inrichting of activiteit waarvoor overeenkomstig dit besluit door de vergunningverlenende overheid een periodieke milieuaudit kan worden opgelegd” wordt vervangen door de zinsnede “M2 = inrichting of activiteit waarvoor de exploitant conform artikel 3.3.2 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid verplicht is om een milieubeheersysteem toe te passen”;
5° de zinsnedes “Kolom 7 “jaarverslag” en “R = inrichting of activiteit waarvoor de exploitant op grond van de verordening nr. 166/2006 van het Europees Parlement en de Raad van 18 januari 2006 jaarlijks moet rapporteren op basis van metingen, berekeningen of ramingen voor de stoffen, vermeld in de verordening, overeenkomstig de drempelwaarden, vermeld in de verordening” worden opgeheven;
6° de zinsnede “Kolom 8 “VLAREBO”” wordt vervangen door de zinsnede “Kolom 7 “VLAREBO””.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-817670bd7e2c3b9626974007 (cited by lk-16e677a0-7214-4132-b257-1fd1745abfbd)

```text
ART 41. (vanaf 2026-11-03)
In bijlage 1 bij hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 27 november 2015 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 11 september 2026, worden in de indelingslijst de volgende wijzigingen aangebracht:
1° in kolom 6 wordt het woord “audit” vervangen door de letters “MBS”;
2° kolom 7 wordt opgeheven;
3° in rubriek 1.1 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
4° in rubriek 1.3 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
5° rubriek 1.4 wordt opgeheven;
6° in rubriek 1.5 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
7° in rubriek 2.1.1, a), 2°, en b), wordt aan kolom 6 de code “M2” toegevoegd;
8° in rubriek 2.1.2, d) 2°, e) en f), wordt aan kolom 6 de code “M2” toegevoegd;
9° in rubriek 2.2.1, c), 2°, en d), 2°, wordt aan kolom 6 de code “M2” toegevoegd;
10° in rubriek 2.2.1, e), 3°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;
11° in rubriek 2.2.2, a), 2°, b), 2°, c), 4°, d), 3°, e), f), 2°, en g), 2°, wordt aan kolom 6 de code “M2” toegevoegd;
12° in rubriek 2.2.3, a), 3°, b), 3°, c), 3°, e), 2°, en f), 2°, wordt de letter “E” vervangen door de code “M2”;
13° in rubriek 2.2.3, e), 1° en f), 1°, wordt in kolom 6 de letter “E” opgeheven;
14° in rubriek 2.2.3, g) en 2.2.4, 2°, b) en c), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
15° in rubriek 2.2.5, a), 3°, en e), 3°, wordt aan kolom 6 de code “M2” toegevoegd;
16° in rubriek 2.2.5, b), 2°, c), 2°, d), 2° en f), 2°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;
17° in rubriek 2.2.6, c) en d), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
18° in rubriek 2.2.9 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-dddbcca248128e1c23532fbe (context by lk-16e677a0-7214-4132-b257-1fd1745abfbd)

```text
19° in rubriek 2.3.1, a) wordt aan kolom 6 de code “M2” toegevoegd;
20° in rubriek 2.3.1, b), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
21° in rubriek 2.3.2, a), 2°, en e), 2°, wordt aan kolom 6 de code “M2” toegevoegd;
22° in rubriek 2.3.2, b), c), d) en g), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
23° in rubriek 2.3.3, a), 2° en c), wordt aan kolom 6 de code “M2” toegevoegd;
24° in rubriek 2.3.4.1, a), 1°, 2°, a), 2°, 2° en b), wordt aan kolom 6 de code “M2” toegevoegd;
25° in rubriek 2.3.4.1, c), e), f), g), h), j), k), l) en m), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
26° in rubriek 2.3.4.1, i), wordt in kolom 6 de letter “P” opgeheven;
27° in rubriek 2.3.4.2, a), 1°, 2°, a), 2°, 2° en b), wordt aan kolom 6 de code “M2” toegevoegd;
28° in rubriek 2.3.4.2, c), d), e) en g), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
29° in rubriek 2.3.4.2, f), wordt in kolom 6 de letter “P” opgeheven;
30° in rubriek 2.3.4.3 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
31° in rubriek 2.3.4.4 wordt aan kolom 6 de code “M1” toegevoegd;
32° in rubriek 2.3.5 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
33° in rubriek 2.3.6, a), 1° en 2°, wordt aan kolom 6 de code “M2” toegevoegd;
34° in rubriek 2.3.6, b), 1° tot en met 6°, c), 1° tot en met 4°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;
35° in rubriek 2.3.7, a), wordt aan kolom 6 de code “M2” toegevoegd;
36° rubriek 2.3.9 wordt opgeheven;
37° in rubriek 2.3.11, a) en b), wordt aan kolom 6 de code “M2” toegevoegd;
38° in rubriek 2.3.13 wordt aan kolom 6 de code “M2” toegevoegd;
```

### flemish-vlarem-ii-1995 p-8a16eb178b88f5a202741afe (context by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9)

```text
ART 5.16.9.2. (vanaf 2025-01-01)
...
```

### flemish-vlarem-ii-1995 p-6b334ae5b20e77d351934b0b (cited by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9)

```text
ART. 5.17.4.1.16. (vanaf 2025-01-01)
Met betrekking tot het vullen van de vaste houders en tankwagens gelden de volgende regels :
1° de nodige maatregelen worden getroffen om het morsen van vloeistoffen en verontreiniging van de bodem, het grond- en oppervlaktewater te voorkomen;
2° de soepele slang die dient voor het bevoorraden wordt door een toestel met schroefkoppeling of een gelijkwaardig systeem met de opening van de houder of van de kanalisatie verbonden;
3° elke vulverrichting gebeurt onder het toezicht van de exploitant of zijn aangestelde; dit toezicht wordt zo georganiseerd dat de vuloperatie kan gecontroleerd worden en in geval van een incident onverwijld kan worden ingegrepen.
4° om overvulling te voorkomen, wordt bij de vaste houders in een van de volgende systemen tegen overvulling voorzien conform bijlage 5.17.7, die bij dit besluit is gevoegd:
a) een overvulwaarschuwingssysteem met een akoestisch signaal dat verwittigt zodra de te vullen houder voor 95% is gevuld en dat hoorbaar is voor de leverancier. Dit systeem kan mechanisch of elektronisch zijn. Een houder die geplaatst is voor 1 januari 2025, met alleen een alarmfluit als waarschuwingssysteem is maar afdoende tot en met 31 december 2027 om aan deze bepaling te voldoen;
b) een overvulbeveiligingssysteem waarbij de vloeistoftoevoer automatisch wordt afgesloten zodra de te vullen houder voor maximaal 98% is gevuld. Dit systeem kan mechanisch of elektronisch zijn. Bij opslagplaatsen die deel uitmaken van een brandstofverdeelinstallatie voor motorvoertuigen wordt in het voormelde overvulbeveiligingssysteem voorzien
5° elke houder wordt voorzien van een mogelijkheid tot peilmeting;
6° de standplaats van de tankwagen of -wagon, de zones waar de vul- en lospunten van de vaste houders gegroepeerd zijn, en de vulzones bij de verdeelinstallatie bevinden zich altijd op het terrein van de inrichting, zijn voldoende draagkrachtig, bestand tegen de vloeistoffen die er verladen worden, en brandbestendig in geval van verlading van gevaarlijke vloeistoffen van groep 1 of groep 2. Om gelekte vloeistoffen te kunnen opvangen en afvoeren, en brandverspreiding tegen te gaan, zijn de voormelde zones op de volgende wijze uitgerust:
a) de standplaats van de tankwagen of -wagon voor het vullen van de vaste houders is uitgerust met een vaste vloeistofdichte zone van minimaal 8 m² waarboven de pompen van de tankwagen of -wagon en de aansluitingen tussen de tankwagen of -wagon en de leidingen naar de vul- en lospunten zich moeten bevinden. De voormelde vaste vloeistofdichte zone wordt duidelijk en onuitwisbaar gemarkeerd, behalve als de volledige standplaats van de tankwagen of -wagon vloeistofdicht is ingericht. De zone is voorzien van de nodige hellingen en eventueel opstaande randen, zodat alle gelekte vloeistoffen afvloeien naar een opvangsysteem, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;
b) de volledige standplaats van de tankwagen of -wagon voor het vullen van de tankwagen of -wagon is uitgerust met een vaste vloeistofdichte zone. De voormelde zone is voorzien van de nodige hellingen en eventueel opstaande randen, zodat alle gelekte vloeistoffen afvloeien naar een opvangsysteem, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;
c) als de vul- en lospunten van de vaste houders zich buiten de inkuiping en buiten de vaste vloeistofdichte zone bevinden, is de zone rond die punten voorzien van een vaste vloeistofdichte voorziening;
d) eventuele koppelingen van leidingen tussen de tankwagen of -wagon en de vul- en lospunten zijn voorzien van een vloeistofdichte voorziening, wanneer deze zich buiten de inkuiping en buiten de vaste vloeistofdichte zone bevinden;
e) de vulzones bij de verdeelinstallatie zijn vloeistofdicht uitgevoerd;
f) de opgevangen vloeistoffen worden verwijderd conform de reglementaire bepalingen, inzonderheid inzake de verwijdering van afvalstoffen;
g) naargelang de eigenschappen van de opgeslagen producten en de manier en frequentie van verladen, bepaalt de exploitant de capaciteit en inrichting van het opvangsysteem, en treft de exploitant de nodige bijkomende maatregelen ter bescherming van mens en milieu, rekening houdend met de bepalingen van bijlage 5.17.7, die bij dit besluit is gevoegd.
Voor gevaarlijke vloeistoffen van groep 1 bevinden de standplaats van de tankwagen of -wagon en de zones waar de vul- en lospunten van de vaste houders gegroepeerd zijn, en de vulzones bij de verdeelinstallatie zich steeds in open lucht of onder een luifel.
Onder de voormelde standplaats en zones mogen geen groeven, kruipkelders of lokalen worden ingericht. In geval van weegbruggen worden doeltreffende voorzieningen aangebracht om de verspreiding van lekken te begrenzen en om explosiegevaar te voorkomen
7° tijdens het vullen met gevaarlijke vloeistoffen van groep 1 worden maatregelen getroffen tot het afvoeren van statische elektriciteit; de elektrische verbinding tussen de tankwagen en de houder wordt tot stand gebracht alvorens de vuloperatie wordt aangevangen en mag slechts worden verbroken nadat de vulslang na het vullen is afgekoppeld;
```

### flemish-vlarem-ii-1995 p-77878aa4724510438b539c7d (cited by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9)

```text
8° afdoende maatregelen worden getroffen voor het handhaven van de opslag bij atmosferische druk; het ondergronds verluchtings- en dampterugvoerleidingwerk voldoet aan dezelfde eisen als het overige leidingwerk; het bovengronds geïnstalleerd verluchtingsleidingwerk is bovendien mechanisch voldoende sterk;
9° een houder kan niet worden gevuld met een andere vloeistof dan een vloeistof waarvoor de houder is ontworpen, tenzij na een onderzoek conform bijlage 5.17.2, die bij dit besluit is gevoegd, door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, of door een bevoegde deskundige is bewezen dat die houder daarvoor geschikt is en dat de installatie voldoet aan de voorschriften, vermeld in dit besluit.
In afwijking van het eerste lid, 6°, kunnen gelijkwaardige voorzieningen of maatregelen in de omgevingsvergunning worden toegelaten.
Het eerste lid, 6°, is niet van toepassing op:
1° opslagplaatsen die uitsluitend bestemd zijn voor de verwarming van gebouwen;
2° opslagplaatsen van gevaarlijke vloeistoffen van groep 2 die in klasse 3 zijn ingedeeld.
Voor vaste houders waarvoor de opslag van gevaarlijke vloeistoffen van groep 1 of groep 2 vergund is vóór 1 januari 2025, en nog altijd vergund is, zijn de strengere voorwaarden, vermeld in het eerste lid, 6°, voor de brandbestendigheid van de standplaats van de tankwagen of -wagon, de zones waar de vul- en lospunten van de vaste houders gegroepeerd zijn, en de vulzones bij de verdeelinstallatie niet van toepassing. De voormelde houders blijven, zonder afbreuk te doen aan de bijzondere voorwaarden, voldoen aan de voormelde sectorale voorwaarden zoals die golden vóór 1 januari 2025.
```

### flemish-vlarem-ii-1995 p-5ef71edd6efdaf71a703d209 (context by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9)

```text
ART. 5.17.4.1.17. (vanaf 2025-01-01)
Het systeem tegen overvulling wordt vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd.
De controle op de bouw van een afzonderlijk gebouwd systeem tegen overvulling wordt uitgevoerd conform bijlage 5.17.7, die bij dit besluit is gevoegd. De exploitant beschikt over het verslag van de controle op de bouw, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd.
De controle op de bouw van in serie vervaardigde systemen tegen overvulling kan worden beperkt tot één prototypekeuring per model en wordt uitgevoerd conform bijlage 5.17.7, die bij dit besluit is gevoegd. De exploitant beschikt voor elk in serie gebouwd systeem tegen overvulling over een verklaring van conformiteit conform bijlage 5.17.7, die bij dit besluit is gevoegd.
Op elk systeem tegen overvulling wordt een kenplaat aangebracht conform bijlage 5.17.7, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-6d0405dc37baf452d0f5039f (context by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9)

```text
ART. 5.17.3.3.15. (vanaf 2015-06-01)
Onderhoud
De houders worden in goede staat gehouden.
Elk gebrek dat de veiligheid van de buren of het personeel in gevaar kan brengen, wordt onmiddellijk verholpen.
De beschermingsbekleding op de bovengrondse buisleidingen en houders wordt in goede staat gehouden.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-bed215324516fc36b4f4ceb3 (cited by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9)

```text
ART. 5.17.4.1.1. (vanaf 2015-06-01)
Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-aacda7fe0e35fb1c8d864038 (context by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9)

```text
ART. 5.17.4.1.2. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-ad2057b3fb29f367f1e29850 (context by lk-3838cabb-89b5-4db1-84d9-0f97d9e12e50)

```text
ART. 6.5.7.1. (vanaf 2025-01-01)
Als bestaande houders worden beschouwd de houders die vóór 1 augustus 1995 een eerste maal zijn gevuld.
Onverminderd de overige bepalingen van dit hoofdstuk zijn de bepalingen van dit hoofdstuk betreffende de verbods- en/of afstandsregels alsmede de constructie- en de installatiewijzen niet van toepassing op bestaande houders.
Bij vervanging van de bestaande houder dient de nieuwe houder aan de voorschriften van dit hoofdstuk te voldoen, behalve voor wat betreft de verbods- en/of afstandsregels.
```

### flemish-vlarem-ii-1995 p-fd31c82a7a5c35d1e4e534e7 (cited by lk-3838cabb-89b5-4db1-84d9-0f97d9e12e50)

```text
ART. 6.5.7.2. (vanaf 2025-01-01)
Opslaginstallaties met ondergrondse houders die in gebruik zijn genomen vóór 1 januari 2025, blijven, in afwijking van artikel 6.5.5.1, de datum van de eerstvolgende controle behouden.
Na de controle, vermeld in het eerste lid, worden de periodieke controles uitgevoerd conform de periodiciteit, vermeld in artikel 6.5.5.1.
BIJLAGE 5.17.2. (vanaf 2025-01-01)
Bijlage 5.17.2. Bouw en controle van vaste houders
1. Algemeen
Als in deze bijlage wordt verwezen naar een deskundige, wordt hier specifiek bedoeld een bevoegde deskundige of een milieudeskundige in de discipline houders voor gassen en gevaarlijke stoffen die erkend is in de toepasselijke (deel)domeinen.
De controle op de bouw van in serie gebouwde houders mag beperkt worden tot één prototype per model.
Afzonderlijk gebouwde houders worden individueel gecontroleerd op de bouw. Dit betreft een ‘stukkeuring’.
De bouw en de controle op de bouw of prototypekeuring van alle vaste houders voor opslag van brandbare vloeistoffen en gevaarlijke vloeistoffen moeten gebeuren overeenkomstig de geldende Belgische of Europese normen of een andere code van goede praktijk, aanvaard door een deskundige.
De volgende bepalingen worden in elk geval beschouwd als code van goede praktijk in deze bijlage:
1° de toepasselijke bepalingen in de Belgische wetten, decreten en besluiten;
2° de geharmoniseerde Europese normen, uitgegeven door het CEN op verzoek van de Europese Commissie, die in België in NBN-normen omgezet zijn;
3° de Europese normen, uitgegeven door het CEN, die in België in NBN-normen omgezet zijn;
4° de door de ISO uitgegeven standaarden;
5° de Belgische normen, uitgegeven door het NBN;
6° de (technische) richtlijnen, uitgegeven door de Vlaamse Instelling voor Technologische Onderzoek (VITO);
7° de internationale codes van goede praktijk van Europese lidstaten (onder meer DIN en NF);
8° de internationale codes van goede praktijk van niet-Europese lidstaten (API, ASME);
9° de technische voorschriften, uitgegeven in het kader van productcertificatie (onder meer Benor, KIWA, DIBt);
```

### flemish-vlarem-ii-1995 p-da22ed0b9544e428d3702f4d (cited by lk-3838cabb-89b5-4db1-84d9-0f97d9e12e50)

```text
10° de regels, uitgegeven door de constructeurs, aanvaard door een deskundige;
11° de regels, uitgegeven door een deskundige.
In geval van onderlinge tegenstrijdigheden is de voormelde volgorde bepalend.
Van de voormelde volgorde kan alleen afgeweken worden na een gedetailleerde schriftelijke motivering van de deskundige die de controle op de bouw of prototypekeuring uitvoert. De afwijking resulteert in een systeem dat op het vlak van bodem- en grondwaterverontreiniging gelijkwaardige bescherming als de toepassing van de bovenstaande volgorde. Het attest van de motivering wordt op verzoek van de toezichthouder voorgelegd door de deskundige of de exploitant. Het attest van de motivering wordt toegevoegd aan het verslag van de controle op de bouw of aan de prototypekeuring. Een kopie van het attest wordt door de exploitant bezorgd aan de afdeling Milieu, bevoegd voor de omgevingsvergunning.
Als in een geldende constructiecode een kruisreferentie wordt gemaakt naar intussen geschrapte of gewijzigde normen, worden de vervangende normen of de meest recente normen toegepast.
Supplementaire eisen:
1° ongeacht de eisen in de constructiecode wordt de houder uitgerust met ten minste één mangat per compartiment en twee mangaten zodra de mantellengte van het compartiment meer dan 10 meter bedraagt;
2° voor een horizontale houder is geen enkel punt meer dan 5 meter verwijderd van een mangat;
3° voor verticale houders met een nominale hoogte van meer dan 10 meter wordt in een mangat onderaan in de cilindrische wand voorzien (bij dubbelwandige houders is dat dubbelwandig uitgevoerd);
4° mangaten hebben een diameter van minimaal 600 millimeter, tenzij de uitvoering van de constructie dat niet toelaat;
5° voor houders met een inhoud < 3,5 m³ mag het mangat vervangen worden door een inspectieopening met een diameter tussen 120 en 300 millimeter;
6° de supplementaire eisen zijn van toepassing op houders gebouwd vanaf 1 januari 2025.
Verder wordt in een voldoende aantal buisstukken van voldoende grote diameter voorzien voor onder meer het leegpompen, de vulling, de ontluchting, het peilen, de overvulbeveiliging, de zuig- en terugvoerleiding.
Een dubbelwandige houder is een houder die voldoet aan de toepasselijke code van goede praktijk voor de bouw van houders met dubbele wand en die beschikt over een permanent lekdetectiesysteem conform bijlage 5.17.3.
Bij dubbelwandige houders worden alle aansluitingen via het dak of de bovenste beschrijvende van de houder uitgevoerd. Het is immers weinig zinvol om een houder te voorzien van een dubbele wand als die niet bewaakt doorboord wordt onder het vloeistofniveau. Als dat niet mogelijk is (onder meer omdat de houder te hoog of de vloeistof te zwaar is of door een historische opstelling), kan een aansluiting onder het vloeistofniveau gebruikt worden. Die aansluitingen onder het vloeistofniveau moeten bewaakte doorboringen zijn. Bewaakte doorboringen zijn dubbelwandig uitgevoerd waarbij de tussenruimte wordt aangesloten op een lekdetectiesysteem van de houder of een apart lekdetectiesystem. In beide gevallen wordt in een alarmsignaal voorzien en wordt de klep in de aanzuigleiding automatisch gesloten als een lek wordt gedetecteerd.
Bij aansluitingen via het dak moet hevelwerking voorkomen worden.
Aanzuigleidingen zijn bij voorkeur de enige doorvoer onder het vloeistofniveau. Het aantal bewaakte doorvoeren onder het vloeistofniveau wordt maximaal beperkt.
Voor particuliere stookolietanks met een inhoud van minder dan 5000 kilogram worden alle openingen en aansluitingen aan de houder geplaatst boven het maximumpeil van de opgeslagen brandstof, behalve voor bovengrondse houders die dienen voor verwarmingsinstallaties zonder aanzuiging, zoals kachels.
Enkele voorbeelden:
1° mangat in de zijwand
```

### flemish-vlarem-ii-1995 p-898beabcb97888fa6bf65810 (context by lk-3838cabb-89b5-4db1-84d9-0f97d9e12e50)

```text
[image]
2° doorvoer onder vloeistofniveau
[image]
Als verplaatsbare recipiënten worden ingezet als vaste houder (de houder wordt bijgevuld op de plaats van gebruik en in een hoeveelheid die het dagverbruik overschrijdt), worden ze beschouwd als vaste houder en voldoen ze aan de eisen van deze bijlage.
2. De controle van een afzonderlijk gebouwde houder
2.1. Voorafgaand onderzoek van het uitvoeringsdossier van een afzonderlijk gebouwde houder
Het uitvoeringsdossier bevat ten minste:
1° de naam en het adres van de constructielocatie;
2° de gegevens van de houder (totale afmetingen, alle belastingen die van toepassing zijn);
3° de voorgestelde constructiecode en de bijbehorende berekeningen;
4° de veiligheidsinformatiebladen en de technische fiches van de producten die opgeslagen moeten worden, of hun generieke inherente chemische eigenschappen, waarvoor de houder initieel ontworpen en berekend wordt;
5° de berekende of verwachte economische levensduur;
6° de vormgevingstechnieken;
7° het gedetailleerde constructieplan met alle las- of laminaatdetails;
8° het beschrijvende document met de vermelding van de lasmethodes, lasserkwalificaties, lasseroperatoren en lamineerderscertificaten die van toepassing zijn;
9° het beschrijvende document met alle gebruikte materialen, inclusief toevoegmaterialen, dichtingen en isolatie (als dat van toepassing is), waarbij de overeenkomstige materiaalcertificaten gevoegd moeten worden (norm, nuance en graad);
10° de resistentie van de gebruikte materialen, toevoegmaterialen, dichtingen en isolatie ten opzichte van het product dat opgeslagen moet worden;
11° het certificaat van UV-bestendigheid (als dat van toepassing is);
12° een beschrijvende lijst van ten minste de werkdrukken van de voorziene veiligheidsuitrustingen, zoals lekdetectie, overvulbeveiliging, gaswasser, over- en onderdrukventielen, vlamoverslag, peilmeting;
13° voor houders met een bekleding (in- of uitwendig) het beschrijvende document met vermelding van:
```

### flemish-vlarem-ii-1995 p-8de4c898266316b00a8a4a4b (context by lk-3838cabb-89b5-4db1-84d9-0f97d9e12e50)

```text
§2. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 3 worden beschouwd de houders waarvan de exploitatie is vergund op 1 mei 1999 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid.
Deze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-477abe92d5c5e8c01d510586 (cited by lk-3838cabb-89b5-4db1-84d9-0f97d9e12e50)

```text
§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders.
```

### flemish-vlarem-ii-1995 p-3db6330df5d8a3ab65656449 (context by lk-3838cabb-89b5-4db1-84d9-0f97d9e12e50)

```text
§4. Het algemeen onderzoek, vermeld in artikel 5.17.4.2.8, §2, wordt een eerste maal uitgevoerd uiterlijk op de data vermeld in onderstaande tabel, afhankelijk van de ligging, de aard van de opgeslagen vloeistof en de klasse:
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | Binnen | buiten
Gevaarlijke vloeistoffen van groep 1 | 1, 2, 3 | 1 augustus 1997 | 1 augustus 1999
Gevaarlijke vloeistoffen van groep 2 | 1, 2 | 1 augustus 1997 | 1 augustus 1999
Gevaarlijke vloeistoffen van groep 2 | 3 | 1 augustus 1998 | 1 augustus 2000
Gevaarlijke vloeistoffen van groep 3 | 1, 2, 3 | 1 januari 2002 | 1 januari 2003
Voor dezelfde data wordt een corrosiviteitsonderzoek conform artikel 5.17.4.2.4, §3, uitgevoerd op de volgende ingegraven metalen houders met een individueel waterinhoudsvermogen vanaf 5000 l of voor de opslag van gevaarlijke vloeistoffen van groep 2 vanaf 10.000 l evenals de leidingen die erbij horen:
1° enkelwandige houders;
2° dubbelwandige houders binnen een waterwingebied of een beschermingszone type I en II;
3° dubbelwandige houders binnen de omgeving van elektrische geleiders waar belangrijke zwerfstromen aanwezig kunnen zijn.
Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd volgens artikel 5.17.4.2.8 en 5.17.4.2.9.
In afwijking van het eerste en derde lid, worden voor bestaande houders voor de opslag van gasolie of stookolie die onder de toepassing vallen van rubriek 17.3.2.1.1, 1°, van de indelingslijst en bestemd zijn voor de verwarming van gebouwen, het algemeen onderzoek en het corrosiviteitsonderzoek of in vervanging de controlemethode zoals beschreven in artikel 5.17.4.2.8,§3, een eerste maal uitgevoerd vóór 1 augustus 2002.
```

### flemish-vlarem-ii-1995 p-c9a210e837452422877c7c3c (context by lk-3838cabb-89b5-4db1-84d9-0f97d9e12e50)

```text
§2. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 3 worden beschouwd de houders waarvan de exploitatie is vergund op datum van inwerkingtreding van dit besluit of waarvoor de aanvraag tot hernieuwing van de milieuvergunning op voornoemde datum in behandeling was bij de bevoegde overheid. Die houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-7e83b987aeafc0ebd7c0dbaf (cited by lk-3838cabb-89b5-4db1-84d9-0f97d9e12e50)

```text
§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt, gelden niet voor bestaande houders.
```

### flemish-vlarem-ii-1995 p-86f57fe74be19f2c7f4a4ee3 (context by lk-3838cabb-89b5-4db1-84d9-0f97d9e12e50)

```text
§4. Het algemeen onderzoek, vermeld in artikel 5.17.4.3.16, §2, wordt, voorzover technisch mogelijk, een eerste maal uitgevoerd uiterlijk op de data, vermeld in onderstaande tabel, afhankelijk van de ligging, de aard, de opgeslagen vloeistof en de klasse:
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | binnen | buiten
Gevaarlijke vloeistoffen van groep 1 en 2 | 1, 2, 3 | 1 augustus 1998 | 1 augustus 2000
Gevaarlijke vloeistoffen van groep 3 | 1, 2, 3 | 1 januari 2003 | 1 januari 2005
Vanaf de datum van het eerste algemene onderzoek worden de periodieke onderzoeken uitgevoerd volgens artikel 5.17.4.3.16 en 5.17.4.3.17.
In afwijking van het eerste lid, wordt voor bestaande houders voor de opslag van gasolie of stookolie die onder de toepassing vallen van rubriek 17.3.2.1.1, 1°, a), van de indelingslijst, het algemeen onderzoek een eerste maal uitgevoerd vóór 1 augustus 2003.
```

### flemish-vlarem-ii-1995 p-789c88ce279f20c1e9b263e9 (context by lk-3838cabb-89b5-4db1-84d9-0f97d9e12e50)

```text
§ 6. De kwantitatieve toestand van een grondwaterlichaam wordt bepaald door de criteria, vermeld in artikel 4 van bijlage 2.4.1.
De Vlaamse minister bevoegd voor leefmilieu stelt nadere regels vast voor de beoordeling van die criteria, zodat bepaald kan worden wanneer een grondwaterlichaam zich in een goede kwantitatieve toestand bevindt.
```

### flemish-vlarem-ii-1995 p-dc4532a46ae34281904ad981 (cited by lk-3838cabb-89b5-4db1-84d9-0f97d9e12e50)

```text
ART. 5.17.4.3.19. (vanaf 2026-12-06)
```

### flemish-vlarem-ii-1995 p-baad0e64b29a1faf9b81c653 (context by lk-3838cabb-89b5-4db1-84d9-0f97d9e12e50)

```text
§1. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 1 en 2 worden beschouwd:
1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de milieuvergunning op voornoemde datum in behandeling was bij de bevoegde overheid;
2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijke, ongezonde of hinderlijke inrichting waren ingedeeld;
3° houders waarvoor vóór 1 juli 1993 de melding werd gedaan overeenkomstig titel I van het VLAREM.
Die houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
In afwijking van het eerste lid, worden ook als bestaande houders voor de opslag van gasolie of stookolie beschouwd, de houders die onder de toepassing vallen van rubriek 17.3.2.1.1, 1°, a), van de indelingslijst en die vóór 1 augustus 1995 een eerste maal zijn gevuld.
```

### flemish-vlarem-ii-1995 p-521422fd200c1c2bbc84c1ed (context by lk-3838cabb-89b5-4db1-84d9-0f97d9e12e50)

```text
veiligheidsfactor:
afminderingsfactoren:
ontwerptemperatuur:
ontwerpdruk:
ontwerpdichtheid:
4. Deze houder is gebouwd conform het prototypekeuringsverslag nr. …, afgeleverd door de bevoegd deskundige of milieudeskundige in de discipline houders voor gassen en gevaarlijke stoffen (naam en erkenningsnummer en eventueel naam controleorgaan):
originele aanvangsdatum:
originele einddatum:
Het geldigheidsgebied van het model van de houder waarvoor de prototypekeuring is toegekend:
constructiecode:
type (horizontaal of verticaal, enkel- of dubbelwandig, rechthoekig of cilindrisch, type bodem en dak, type ondersteuning, boven- of ondergronds):
toegestane totale afmetingen:
toegestane minimale/maximale nominale inhoud:
maximale ontwerpdichtheid:
maximale ontwerpdruk:
materiaal:
toegelaten producten:
opstelling (binnen of buiten):
5. Wijzigingen/verlengingen/uitbreidingen van het geldigheidsgebied:
datum verlenging van ... tot
```

### flemish-vlarem-ii-1995 p-f23226341a3f3e74ef99d384 (cited by lk-3838cabb-89b5-4db1-84d9-0f97d9e12e50)

```text
geldigheidsgebied van de verlenging:
datum uitbreiding van … tot
geldigheidsgebied van de uitbreiding:
datum wijziging van … tot
geldigheidsgebied van de wijziging:
6. Met deze verklaring van conformiteit wordt bevestigd dat de houder, gebouwd en onderzocht in de werkplaats in …, conform is met de volgende bepalingen van titel II van het VLAREM*:
- hoofdstuk 5.6;
- afdeling 5.17.4;
- hoofdstuk 6.5;
- bijlage 5.17.2.
( *Schrap wat niet van toepassing is.)
De constructeur, (handtekening) De deskundige, (handtekening)
Bijlagen:
- een overzichtslijst met de uitrusting en beveiligingen (lekdetectie ...) met hun verklaringen van conformiteit (als dat van toepassing is);
- een instructiehandleiding voor transport, plaatsing, onderhoud en montage.
6. Overgangsbepalingen en uitzonderingen
Deze bijlage is van toepassing op houders die gebouwd zijn vanaf 1 januari 2025.
Behoudens andersluidende bepalingen voldoen houders die vóór 1 januari 2025 gebouwd zijn, aan de bepalingen van bijlage 5.17.2, zoals van toepassing vóór 1 januari 2025.
In afwijking van het vorige lid voldoen dubbelwandige houders die vóór 1 januari 2025 gebouwd zijn, vanaf het eerstvolgende algemene onderzoek na 1 januari 2026 aan de bepalingen rond bewaakte doorboringen onder het vloeistofniveau. Als alternatief voor het bewaakt uitvoeren van doorboringen onder het vloeistofniveau kan in een inkuiping voorzien worden.
Particuliere stookolietanks met een inhoud van minder dan 5000 kilogram hoeven niet te voldoen aan de bepalingen rond bewaakte doorboringen onder het vloeistofniveau.
```

### flemish-vlarem-ii-1995 p-f5bef836f6ddc9fc88b4faa5 (cited by lk-3838cabb-89b5-4db1-84d9-0f97d9e12e50)

```text
Deze bijlage is van toepassing op nieuwe prototypekeuringen die uitgevoerd worden vanaf 1 januari 2025. Lopende prototypekeuringen worden aangepast conform de eisen van deze bijlage uiterlijk 1 januari 2026.
BIJLAGE 5.17.3. (vanaf 2025-01-01)
Bijlage 5.17.3. Bouw en controle van een permanent lekdetectiesysteem
1. Algemeen
Om de aangerichte schade door en het verlies van opgeslagen product te beperken, moet een lek zo vlug mogelijk worden ontdekt en is een permanente lekcontrole noodzakelijk.
Een permanent lekdetectiesysteem is een systeem dat de houder op continue basis bewaakt en een signaal geeft zodra er een lek ontstaat in de houder. Het leksignaal van lekdetectiesystemen moet akoestisch én visueel zijn en is waarneembaar op een plaats waar personen aanwezig zijn of toezicht is verzekerd.
Een kijkglas en gelijkaardige systemen (zoals vlotters en expansievaten) worden per definitie niet beschouwd als een systeem voor permanente lekdetectie.
Als in deze bijlage wordt verwezen naar een deskundige, wordt hier specifiek bedoeld een bevoegde deskundige of een milieudeskundige in de discipline houders voor gassen en gevaarlijke stoffen, erkend in de toepasselijke (deel)domeinen.
De bouw en de controle op de bouw of prototypekeuring van alle lekdetectiesystemen voor opslag van brandbare vloeistoffen en gevaarlijke vloeistoffen moeten gebeuren overeenkomstig de geldende Belgische of Europese normen of een andere code van goede praktijk, aanvaard door een deskundige.
Voor de codes van goede praktijk die van toepassing zijn, wordt verwezen naar punt 1 van bijlage 5.17.2 en de daar aangegeven te gebruiken volgorde.
Het verkrijgen van een prototypekeuring ontslaat de constructeur niet van andere wettelijke verplichtingen.
Gezien het brand- en ontploffingsgevaar moet het lekdetectiesysteem voldoen aan de bepalingen van het Algemeen Reglement op de Elektrische Installaties (AREI).
Naast het bestendige toezicht door de exploitanten of hun aangestelden maakt het onderzoek van de goede werking van het lekdetectiesysteem deel uit van het verplichte periodieke onderzoek door de controlerende deskundigen. Bij het onderzoek kunnen ze steunen op de verder toegelichte richtlijnen voor de verschillende systemen.
Het is de taak van de constructeur en de installateur om de dikwijls moeilijk bereikbare systemen zo te ontwerpen en te bouwen dat het initiële en periodieke onderzoek op een snelle, betrouwbare en veilige manier kan verlopen zonder dat de functionaliteit ervan geschaad wordt.
Lekdetectiesystemen geven geen informatie over de staat van onderhoud van de houder of van de leidingen en sluiten de vereiste aanwezigheid van andere beveiligingen zoals de overvulbeveiliging, de kathodische bescherming, de niveaumetingen alsook een goed onderhoud niet uit.
Een lekdetectiesysteem op basis van een vloeistof, een fluïdum, in de dubbele wand van de houder is alleen toegelaten onder de volgende voorwaarden:
1° het fluïdum, waarvan de aard afhangt van het lekdetectiesysteem, mag het staal niet aantasten en mag niet stollen, zelfs niet bij de laagst mogelijke voorziene wintertemperatuur, rekening houdend met de eventuele ingraafdiepte en de plaats van het reservoir en het detectiesysteem;
2° het fluïdum is een vloeistof die door titel II van het VLAREM als niet gevaarlijk wordt beschouwd en die bodem en grondwater niet verontreinigt;
3° het fluïdum mag niet reageren met de opgeslagen vloeistof.
Bij opstelling van een houder in een zone waar geen elektriciteitsvoorziening voorhanden is, kan gebruikgemaakt worden van een lekdetectiesysteem met batterijen. In een dergelijk geval zal het lekdetectiesysteem uitgerust moeten zijn met een auditief alarm als de batterijen niet meer voldoende spanning aanleveren (low battery).
```

### flemish-vlarem-ii-1995 p-e8581e719ec0d3b64d2748f7 (context by lk-3838cabb-89b5-4db1-84d9-0f97d9e12e50)

```text
2. Controle op de bouw van een permanent lekdetectiesysteem
2.1. De controle op de bouw van een afzonderlijk gebouwd lekdetectiesysteem
2.1.1. Voorafgaand onderzoek van het uitvoeringsdossier van een afzonderlijk gebouwd lekdetectiesysteem
Het uitvoeringsdossier bevat ten minste:
1° de naam en het adres van de constructielocatie;
2° de gebruikte constructiecode of de code van goede praktijk;
3° het beschrijvende document van alle onderdelen;
4° de constructieschets van het systeem;
5° de informatie over de chemische resistentie van de onderdelen, de temperaturen waarbij het systeem ingezet wordt, de drukken die het systeem kan weerstaan, de verwachte of berekende economische levensduur;
6° de inzetbaarheid van het systeem;
7° de resultaten van een risicoanalyse waaruit buiten de geschiktheid ook de veiligheid en de potentiële functionele afwijkingen moeten blijken;
8° een standaardgebruikshandleiding, waarin op overzichtelijke wijze de inbouw-, de gebruiks-en de onderhoudsvoorschriften zijn weergegeven;
9° de omschrijving van de methode (testprocedure) waarop door de deskundige de goede werking van het systeem initieel en periodiek onderzocht moet kunnen worden, zoals vereist in deze wetgeving;
10° eventuele technische rapporten, opgesteld door daartoe bestaande Europese instellingen, kunnen het ingediende dossier mee ondersteunen.
Het uitvoeringsdossier wordt door de deskundige geëvalueerd. De evaluatie kan supplementaire eisen bevatten.
2.1.2. Controle op de bouw
Na de goedkeuring van het uitvoeringsdossier gaat de deskundige op de plaats van de constructie over tot een controle op de bouw volgens het voorgelegde dossier.
De controle op de bouw omvat ten minste de volgende controles:
1° de controle ter plaatse van de conformiteit van het lekdetectiesysteem met het ingediende dossier;
2° de controle van de goede werking van het lekdetectiesysteem.
```

### flemish-vlarem-ii-1995 p-58d00983b70148a53179f1fe (context by lk-7e78c83e-7bb7-4020-8d3a-16d53ab93002)

```text
§2. De periodieke onderzoeken, vermeld in paragraaf 1, worden, tenzij een andere termijn is bepaald overeenkomstig paragraaf 1 of in de volgende afdelingen, uitgevoerd ten minste om de vijf jaar, beginnend bij het onderzoek bij ingebruikname, en na elke belangrijke aanpassing of belangrijke herstelling van de installatie. Voor vacuümgeïsoleerde gasopslagreservoirs is de maximumtermijn evenwel zes jaar in plaats van vijf jaar.
Als in het voorgaande afgeleverde attest een kleinere maximumtermijn is opgelegd, wordt deze kleinere maximumtermijn geëerbiedigd, eventueel alleen voor de controles, bepaald in het attest.
```

### flemish-vlarem-ii-1995 p-40254d6378318b79cb429433 (cited by lk-7e78c83e-7bb7-4020-8d3a-16d53ab93002)

```text
ART. 5.17.3.3.3. (vanaf 2017-02-23)
Scheidingsafstanden voor opslagplaatsen van gassen andere dan vloeibaar gemaakte handelspropaan, handelsbutaan of mengsels daarvan in vaste ongekoelde houders
```

### flemish-vlarem-ii-1995 p-4ec796e74e46ce39361fe3e8 (cited by lk-7e78c83e-7bb7-4020-8d3a-16d53ab93002)

```text
§1. Tussen een vast opgestelde houder voor gassen gerangschikt in een welbepaalde groep van de groepen, vermeld in artikel 5.17.3.1.1, §4. enerzijds en de opslagplaatsen voor gassen gerangschikt in andere van de groepen, vermeld in artikel 5.17.3.1.1, §4, alsmede elementen, vermeld in bijlage 5.17.1, anderzijds, bestaat een minimale scheidingsafstand, uitgedrukt in m, vermeld in de tabel in bijlage 5.17.1.
Afhankelijk van de opslagcapaciteit gelden overeenkomstig bijlage 5.17.1 verschillende scheidingsafstanden.
De scheidingsafstand tussen twee elementen die te hanteren is, is de grootste van de afstanden aangegeven in de tabel.
```

### flemish-vlarem-ii-1995 p-59aa0bc3814fc6be0d9a62a8 (cited by lk-7e78c83e-7bb7-4020-8d3a-16d53ab93002)

```text
§2. De scheidingsafstanden, vermeld in paragraaf 1, mogen verminderd worden door de constructie van een veiligheidsscherm, op voorwaarde dat de afstand die horizontaal omheen dit scherm wordt gemeten, tussen de beschouwde gashouder(s) en voornoemde zones en elementen, gelijk is aan of meer bedraagt dan de minimale scheidingsafstanden, vermeld in paragraaf 1.
```

### flemish-vlarem-ii-1995 p-8650d85109c6ddb841583765 (cited by lk-7e78c83e-7bb7-4020-8d3a-16d53ab93002)

```text
§3. Voor opslagplaatsen van gassen andere dan vloeibaar gemaakt handelspropaan, handelsbutaan of mengsels daarvan in vaste, vacuüm-geïsoleerde tanks kunnen in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit scheidingsafstanden worden opgelegd die afwijken van deze vermeld in paragraaf 1.
```

### flemish-vlarem-ii-1995 p-e1c7d90d00c103fc8f7291b2 (context by lk-7e78c83e-7bb7-4020-8d3a-16d53ab93002)

```text
ART. 5.17.3.3.9. (vanaf 2017-02-23)
Vullen van de houders
```

### flemish-vlarem-ii-annex-5-17-1-2015-06-01 p-10fad79515353d4647bd3442 (context by lk-7e78c83e-7bb7-4020-8d3a-16d53ab93002)

```text
lokalen zonder open vuurverbod | 1) 3 | 7,5 | 5 | 2
lokalen zonder open vuurverbod | 2) 5 | 7,5 | 5 | 2
lokalen zonder open vuurverbod | 3) 7,5 | 7,5 | 5 | 2
opslag brandbare stoffen | 5 | 5/ 2 ** | 5 | 2
opslag brandbare vloeistoffen bovengronds | 5 | 5/ 2** | 5 | 2
opslag vloeistoffen en vaste stoffen gekenmerkt door GHS02bovengronds | 7,5 | 7,5/ 2** | 7,5 | 2
opslag vloeistoffen en vaste stoffen gekenmerkt door GHS02 ondergronds | 2 | 0 | 0 | 0
tank vloeibare zuurstof | 1) 5 | 2 | 2 | 2
tank vloeibare zuurstof | 2) 7,5 | 2 | 2 | 2
tank vloeibare zuurstof | 3) 7,5 | 2 | 2 | 2
tank vloeibare stikstof of argon | 2 | 2 | 2 | 2
tank vloeibare waterstof | 1) 5 | 7,5/ 2** | 7,5 | 2
tank vloeibare waterstof | 2) 7,5 | 7,5/ 2** | 7,5 | 2
tank vloeibare waterstof | 3) 7,5 | 7,5/ 2** | 7,5 | 2
· de onder 1) vermelde minimumafstand geldt voor opslagcapaciteiten tot maximum 1.000 l;
· de onder 2) vermelde minimumafstand geldt voor opslagcapaciteiten van meer dan 1.000 l tot en met 5.000 l;
· de onder 3) vermelde minimumafstand geldt voor opslagcapaciteiten van meer dan 5.000 l.
De voormelde opslagcapaciteiten betreffen de inhouden van de gasrecipienten van de groep of de subgroep en niet van het totaal van de opgeslagen gasrecipienten
* de afstand van 2 m geldt voor open opslagplaatsen en de afstand van 5 m geldt voor gesloten opslagplaatsen voor gassen
** de eerste afstand geldt voor acuut toxische gassen van gevarencategorie 1; de tweede afstand geldt voor de overige gevarencategorieën van groep 2
```

### flemish-vlarem-ii-annex-5-17-1-2015-06-01 p-ed5043d2ae17b4de0d109a53 (cited by lk-7e78c83e-7bb7-4020-8d3a-16d53ab93002)

```text
C. Scheidingsafstanden voor opslagplaatsen voor vaste, ongekoelde gasreservoirs, andere dan voor vloeibaar gemaakte handelspropaan, handelsbutaan of mengsels daarvan
Afstand | groep 1 | groep 2 | groep 3 | groep 4
groep 1 | - | 0 | 1) 5 | 0
groep 1 | - | 0 | 2) 5 | 0
groep 1 | - | 0 | 3) 7,5 | 0
groep 2 | 0 | - | 0 | 0
groep 3 | 1) 5 | 0 | - | 0
groep 3 | 2) 5 | 0 | - | 0
groep 3 | 3) 7,5 | 0 | - | 0
groep 4 | 0 | 0 | 0 | -
limieten eigendom | 1) 3 | 7,5 | 2 | 2
limieten eigendom | 2) 5 | 7,5 | 2 | 2
limieten eigendom | 3) 7,5 | 7,5 | 2 | 2
lokalen zonder open vuurverbod | 1) 3 | 7,5 | 5 | 2
lokalen zonder open vuurverbod | 2) 5 | 7,5 | 5 | 2
lokalen zonder open vuurverbod | 3) 7,5 | 7,5 | 5 | 2
opslag brandbare stoffen | 5 | 2 | 5 | 2
opslag brandbare vloeistoffen bovengronds | 5 | 2 | 5 | 2
opslag vloeistoffen en vaste stoffen gekenmerkt door GHS02 bovengronds | 7,5 | 2 | 7,5 | 2
opslag vloeistoffen en vaste stoffen gekenmerkt door GHS02ondergronds | 2 | 0 | 0 | 0
```

### flemish-vlarem-ii-annex-5-17-1-2015-06-01 p-5d69ebd45935f092cf6ad895 (cited by lk-7e78c83e-7bb7-4020-8d3a-16d53ab93002)

```text
tank vloeibare zuurstof | 1) 5 | 2 | 2 | 2
tank vloeibare zuurstof | 2) 7,5 | 2 | 2 | 2
tank vloeibare zuurstof | 3) 7,5 | 2 | 2 | 2
tank vloeibare stikstof of argon | 2 | 2 | 2 | 2
tank vloeibare waterstof | 1) 5 | 2 | 7,5 | 2
tank vloeibare waterstof | 2) 7,5 | 2 | 7,5 | 2
tank vloeibare waterstof | 3) 7,5 | 2 | 7,5 | 2
· de minimumafstand, vermeld in punt 1), geldt voor opslagcapaciteiten tot maximum 3000 l;
· de minimumafstand, vermeld in punt 2), geldt voor opslagcapaciteiten van meer dan 3000 l tot en met 10.000 l;
· de minimumafstand, vermeld in punt 3), geldt voor opslagcapaciteiten van meer dan 10.000 l.
De voormelde opslagcapaciteiten betreffen de inhouden van de gasrecipiënten van de groep of de subgroep en niet van het totaal van de opgeslagen gasrecipiënten.
D. Scheidingsafstanden voor de bovengrondse opslag van gevaarlijke vaste stoffen en vloeistoffen
1. Werkwijze ter bepaling van de onderlinge scheidingsafstanden voor de opslag van gevaarlijke vloeistoffen en vaste stoffen
De gevarenpictogrammen waardoor gevaarlijke producten gekenmerkt worden, vormen de basis voor de identificatie van de scheidingsafstanden. Voor de bepaling van de scheidingsafstanden wordt onderstaand schema toegepast wat impliciet een voorrangsbepaling volgens de gevaren­picto­grammen van de gevaarlijke vloeistoffen en vaste stoffen inhoudt. Hierbij is in elk geval met het volgende rekening te houden:
De opslag van ontploffingsgevaarlijke vloeistoffen en vaste stoffen gekenmerkt door het gevarenpictogram GHS01 moet gescheiden worden van andere gevaarlijke producten. Deze scheiding betekent een afzonderlijk lokaal tenzij op basis van een code van goede praktijk voor vloeistoffen en vaste stoffen gekenmerkt door het gevarenpictogram GHS01 andere situaties kunnen toegelaten worden. Een code van goede praktijk zal ook gevolgd worden voor de scheidingsafstanden tussen verschillende types van ontplofbare producten.
Niet weerhouden was vroeger n=ook niet expliciet opgenomen!De opslag van gassen (zoals typisch flessen ; aerosolen worden hiermee niet bedoeld) wordt gescheiden gehouden van de opslag van gevaarlijke vaste stoffen en vloeistoffen. Voor de scheiding van gassen ten opzichte van ontvlambare vloeistoffen en vaste stoffen wordt verwezen naar de betrokken scheidingsafstanden voor gassen.
De opslag van oxiderende vloeistoffen en vaste stoffen gekenmerkt door het gevarenpictogram GHS03 wordt gescheiden gehouden van alle brandgevaarlijke vloeistoffen en vaste stoffen gekenmerkt door gevarenpictogram GHS02 met een minimum scheidingsafstand van 5 m. Indien in de opslagplaats zowel oxiderende vloeistoffen en vaste stoffen als brandgevaarlijke vloeistoffen en vaste stoffen aanwezig zijn, wordt de scheidingsafstand groter naarmate de opslagcapaciteit van de opslagplaats groter is, en wel als volgt:
· 10 m voor een opslagcapaciteit, per opslagplaats, ingedeeld in klasse 2
· 15 m voor een opslagcapaciteit, per opslagplaats, ingedeeld in klasse 1
· 20 m voor een opslagcapaciteit, per opslagplaats, ingedeeld in rubriek 17.2.2.
```

### flemish-vlarem-ii-annex-5-17-1-2015-06-01 p-89118c2d3f09955af212ff02 (context by lk-7e78c83e-7bb7-4020-8d3a-16d53ab93002)

```text
Indien de klasse-indeling per opslagplaats verschilt voor beide categorieën van producten, wordt de strengste voorwaarde nageleefd.
Indien er geen scheidingsafstand is voorgeschreven of indien de scheidingsafstand gelijk is aan 0 m, mogen de betrokken gevaarlijke producten samen gestapeld worden.
Algemeen geldt dat bij twijfel de te hanteren scheidingsafstand de grootste is van de afstanden die uit deze bijlage volgen.
Schema ter bepaling van de onderlinge scheidingsafstanden voor de opslag van gevaarlijke vloeistoffen en vaste stoffen
(schema: niet opgenomen)
2. Overige scheidingsafstanden
De opslag van gevaarlijke producten voldoet tevens aan de scheidingsafstanden (uitgedrukt in meter) in onderstaande tabel:
Afstandentabel voor opslag van gevaarlijke vloeistoffen/vaste stoffen*
Gevaarlijk product gekenmerkt door gevarenpictogram** | GHS06 | GHS09 | GHS05 | GHS07 | GHS01 | GHS03 | GHS02 | GHS08
Tank vloeibare inerte gassen (bv. N2, Ar, ...) | 1 | 1 | 1 | 1 | 1 | 1 | 5 / 3 | 1
Tank vloeibare zuurstof | 5 / 3 | 3 | 3 | 3 | 7,5 / 5 | 1 / 0 | 5 | 5 / 3
Opslag van meer dan 3.000 l H2 in een batterij | 5 | 3 | 2 / 1 | 1 | 7,5 / 5 | 7,5 / 5 | 5 | 5
Limieten eigendom | 5 / 3 | 3 / 2 | 2 | 1 | 7,5 / 5 | 7,5 / 2 | 5 | 5 / 3
* Als er geen onderscheid is tussen de scheidingsafstanden voor vloeistoffen en vaste stoffen wordt één afstand gegeven. Als voor vloeistoffen en vaste stoffen verschillende scheidingsafstanden gelden dan worden deze beide afstanden gegeven gescheiden door een schuine streep (scheidingsafstand vloeistoffen/scheidingsafstand vaste stoffen).
** Voor gevaarlijke producten gekenmerkt door meerdere gevarenpictogrammen is de te hanteren scheidingsafstand de grootste van de afstanden die uit deze tabel volgen.
```

### flemish-vlarem-ii-annex-5-17-1-2015-06-01 p-9117f6a10a717232d14646b3 (context by lk-7e78c83e-7bb7-4020-8d3a-16d53ab93002)

```text
Bijlage 5.17.1.
```

### flemish-vlarem-ii-annex-5-17-1-2015-06-01 p-d7bb7622496979dfc4c63119 (cited by lk-7e78c83e-7bb7-4020-8d3a-16d53ab93002)

```text
§1. Voor de toepasselijke scheidingsafstand wordt rekening gehouden met alle onderstaande tabellen van scheidingsafstanden. De te hanteren scheidingsafstand tussen twee elementen is de grootste van de afstanden aangegeven in de tabellen.
```

### flemish-vlarem-ii-annex-5-17-1-2015-06-01 p-691f6a9b1154ac250f77b9fa (context by lk-7e78c83e-7bb7-4020-8d3a-16d53ab93002)

```text
§2. Alle aangeduide scheidingsafstanden zijn uitgedrukt in meter.
A. Scheidingsafstanden voor opslagplaatsen voor aerosolen
Afstand | groep 1 | groep 2 | groep 3 | groep 4
limieten eigendom | 1) 3 | 7,5 | 2 | 2
limieten eigendom | 2) 5 | 7,5 | 2 | 2
limieten eigendom | 3) 7,5 | 7,5 | 2 | 2
lokalen zonder open vuurverbod | 1) 3 | 7,5 | 5 | 2
lokalen zonder open vuurverbod | 2) 5 | 7,5 | 5 | 2
lokalen zonder open vuurverbod | 3) 7,5 | 7,5 | 5 | 2
opslag brandbare stoffen | 5 | 5/2* | 5 | 0
opslag brandbare vloeistoffen bovengronds | 5 | 5/2* | 5 | 0
opslag vloeistoffen en vaste stoffen gekenmerkt door GHS02 bovengronds | 7,5 | 7,5/2* | 7,5 | 0
opslag vloeistoffen en vaste stoffen gekenmerkt door GHS02 ondergronds | 2 | 0 | 2 | 0
opslag vloeistoffen en vaste stoffen gekenmerkt door GHS03 bovengronds | 7,5 | 0 | 0 | 0
Opslag van gevaarlijke gassen in verplaatsbare recipiënten | 2 | 2 | 2 | 2
tank vloeibare zuurstof | 1) 5 | 2 | 2 | 2
tank vloeibare zuurstof | 2) 7,5 | 2 | 2 | 2
tank vloeibare zuurstof | 3) 7,5 | 2 | 2 | 2
tank vloeibare stikstof of argon | 2 | 2 | 2 | 2
tank vloeibare waterstof | 1) 5 | 7,5/2* | 7,5 | 2
```

### flemish-vlarem-ii-1995 p-508ee31959387dcf8bf1b521 (context by lk-7e78c83e-7bb7-4020-8d3a-16d53ab93002)

```text
ART. 2.14.3.3. (vanaf 2014-10-04)
...
```

### flemish-vlarem-ii-1995 p-9c53f5c95fcfaf584dbafa82 (cited by lk-7e78c83e-7bb7-4020-8d3a-16d53ab93002)

```text
ART. 3.2.3.1. (vanaf 2014-10-04)
Voor de toepassing van deze afdeling wordt onder bestaande opslag van gevaarlijke producten en brandbare vloeistoffen verstaan deze:
1° die op 1 juni 2015 voor de betrokken gevaarlijke producten of brandbare vloeistoffen was vergund, of waarvoor voor 1 juni 2015 een milieuvergunningsaanvraag of mededeling kleine verandering voor de betrokken gevaarlijke producten of brandbare vloeistoffen is ingediend; of
2° opslag die op 1 juni 2015 voor de betrokken gevaarlijke producten of brandbare vloeistoffen in bedrijf is gesteld en waarvoor de melding is gebeurd voor 1 juni 2015, wanneer het in de derde klasse ingedeelde inrichtingen voor de betrokken opslag gevaarlijke producten of brandbare vloeistoffen betreft; of
3° opslag van gevaarlijke producten of brandbare vloeistoffen die op 1 juni 2015 aanwezig was en die vergunnings- of meldingsplichtig wordt overeenkomstig rubriek 6.4 of rubriek 17 zoals van toepassing vanaf 1 juni 2015.
```

### flemish-vlarem-ii-1995 p-f306875d92221782b826f12f (cited by lk-7e78c83e-7bb7-4020-8d3a-16d53ab93002)

```text
ART. 3.2.3.2. (vanaf 2014-10-04)
De lopende voorwaarden met toepassing van hoofdstuk 3.3 opgelegd aan de bestaande opslag van gevaarlijke producten en brandbare vloeistoffen die strenger zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, blijven onverminderd van kracht voor de duur waarvoor ze gelden.
```

### flemish-vlarem-ii-1995 p-161658459248d49218d28d1e (cited by lk-7e78c83e-7bb7-4020-8d3a-16d53ab93002)

```text
ART. 3.2.3.4. (vanaf 2014-10-04)
De afwijkingen die voor 1 juni 2015 zijn toegestaan en die betrekking hebben op de bestaande opslag van gevaarlijke producten en brandbare vloeistoffen, blijven tot het einde van de vergunningstermijn van toepassing overeenkomstig de voorwaarden in de afwijkingsbesluiten.
Deze besluiten worden door de exploitant ter inzage gehouden van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-16812f29051c0beab89aacdb (context by lk-7e78c83e-7bb7-4020-8d3a-16d53ab93002)

```text
ART. 4.1.9.2.7. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-39b7291fbc8868f889b8e172 (cited by lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77, lk-4cd47314-13d8-4643-877e-f1afcc2f9432)

```text
§2. Als in de inrichting naast brandbare vloeistoffen ook gevaarlijke producten ingedeeld in rubriek 17 worden opgeslagen, wordt de opslagplaats verdeeld in verschillende compartimenten volgens bijlage 5.6.1.
Deze compartimenten worden aangegeven door middel van wanden, veiligheidsschermen, markeringen op de grond, kettingen of vaste afbakeningen op 1 m hoogte.
```

### flemish-vlarem-ii-1995 p-3fed11238640e1d08f6acfd7 (cited by lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77, lk-4cd47314-13d8-4643-877e-f1afcc2f9432)

```text
§3. Ten opzichte van bovengrondse compartimenten voor de opslag van brandbare vloeistoffen en gevaarlijke producten worden minimale scheidingsafstanden gerespecteerd zoals vermeld in bijlage 5.6.1.
```

### flemish-vlarem-ii-1995 p-6eb43c8135d96dc4eb594228 (cited by lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77, lk-4cd47314-13d8-4643-877e-f1afcc2f9432)

```text
§4. De afstanden, vermeld in paragraaf 3, mogen verminderd worden door de constructie van een veiligheidsscherm, op voorwaarde dat de afstand, die horizontaal omheen dit scherm wordt gemeten, tussen het beschouwde compartiment en de elementen, vermeld in bijlage 5.6.1, minstens gelijk is aan de minimale scheidingsafstanden, vermeld in paragraaf 3.
Het veiligheidsscherm is ofwel van metselwerk met een dikte van ten minste 18 cm, ofwel van beton met een dikte van ten minste 10 cm, ofwel van enig ander materiaal met een zodanige dikte dat een equivalente brandweerstandscoëfficiënt verkregen wordt. Het scherm heeft een hoogte van minimaal 2 m en overschrijdt de maximale hoogte van de opgeslagen recipiënten of houders met minimaal 0,5 m.
```

### flemish-vlarem-ii-1995 p-17d982d9f9ffcef5b6650671 (cited by lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77, lk-4cd47314-13d8-4643-877e-f1afcc2f9432)

```text
§5. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kan worden afgeweken van voormelde minimale scheidingsafstanden tussen brandbare vloeistoffen en gevaarlijke producten onderling:
1° ofwel door toepassing van een code van goede praktijk aangaande scheidingsafstanden tussen gevaarlijke producten;
2° ofwel en inzonderheid steunend op de resultaten van het veiligheidsrapport of op basis van een risicoanalyse opgesteld door een VR-deskundige.
```

### flemish-vlarem-ii-1995 p-f1328fb63b2f550b740cbe3b (cited by lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77, lk-4cd47314-13d8-4643-877e-f1afcc2f9432)

```text
§6. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn de scheidingsafstanden niet van toepassing op:
1° de producten opgeslagen in laboratoria;
2° de producten waarvan de totale opslagcapaciteit per opslagplaats lager is dan de ondergrens vermeld in rubriek 6.4.1;
3° opslagplaatsen voor maximaal 5000 liter brandbare vloeistoffen in verpakkingen met een inhoudsvermogen van maximaal 30 liter binnen de inrichting.
```

### flemish-vlarem-ii-1995 p-510ca9060287ff28d3f6c841 (context by lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77, lk-4cd47314-13d8-4643-877e-f1afcc2f9432)

```text
§7. In de opslagplaatsen en in de zones die begrensd zijn door de scheidingsafstanden of veiligheidsschermen, vermeld in bijlage 5.6.1, is het verboden enige fabricatie- of andere behandelingsoperatie uit te voeren die geen betrekking heeft op de opslag en overslag van de producten.
```

### flemish-vlarem-ii-1995 p-8a3f2bbbb5eb8d9759824ae6 (context by lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
5. | Pesticiden (biociden en gewasbeschermingsmiddelen)
5.1. | inrichtingen voor het bereiden of het formuleren van pesticiden | 1 | G,M | A | M2 | B
5.2. | inrichtingen voor het verpakken van pesticiden | 2 | G | | | B
5.3. | opslagplaatsen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17 en 48, voor pesticiden van:
1° | a) | meer dan 0,5 ton tot en met 1 ton | 3
| b) | meer dan 1 ton tot en met 2 ton | 3 | | | | A
2° | meer dan 2 ton | 2 | G,T | | | A
5.4. | [...]
5.5. | fabricage van pesticiden (Onder fabricage in de zin van deze rubriek wordt verstaan de fabricage van de stoffen of groepen stoffen, vermeld in deze rubriek, op industriële schaal door chemische of biologische omzetting.) | 1 | G,M,X | A | M1 | B,S
5.6. | inrichtingen voor het schoonmaken van apparatuur, met uitzondering van hand- en rugspuitapparatuur, voor de toepassing van gewasbeschermingsmiddelen, die horen bij een inrichting voor de opslag en het behandelen van restvloeistoffen | 2 | G,T
6. | Brandstoffen en brandbare vloeistoffen
6.1. | inrichtingen voor het mechanisch behandelen en verwerken van vaste brandstoffen met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, alsde inrichting volledig is gelegen in een industriegebied | 3 | | | | O
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3 | | | | O
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | | | A
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | T | B | M2 | A
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | T | B | M2 | A
6.2. | opslagplaatsen voor vaste brandstoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 19.6 en rubriek 48:
1° | in woon- en woonuitbreidingsgebieden, opslagplaatsen met een capaciteit van meer dan 5 ton en met een oppervlakte van:
```

### flemish-vlarem-ii-1995 p-44e9973dcf21be4c7b1a2020 (cited by lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
a) | maximaal 2,5 ha | 2 | | | | O
b) | meer dan 2,5 ha | 1 | | B | M2 | A
2° | in andere gebieden, opslagplaatsen met een capaciteit van meer dan 20 ton en met een oppervlakte van:
a) | maximaal 10 ha | 2 | | | | O
b) | meer dan 10 ha | 1 | | B | M2 | A
6.3. | [...]
6.4. | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:
| 1° | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | 3
| 2° | meer dan 50.000 l tot en met 5.000.000 l | 2 | | | | A*
| 3° | meer dan 5.000.000 l | 1 | | B | M2 | B*
6.5. | brandstofverdeelinstallaties voor motorvoertuigen, namelijk installaties voor het vullen van brandstoftanks van motorvoertuigen met vloeibare koolwaterstoffen, bestemd voor de voeding van de erop geïnstalleerde motor(en):
1° | inrichtingen met maximaal 2 verdeelslangen | 3
2° | overige inrichtingen | 2 | | B | | B
7. | Chemicaliën (zie ook rubriek 17)
7.1. | Inrichtingen of activiteiten die niet elders ingedeeld zijn voor de productie of behandeling van organische of anorganische chemicaliën, waarbij gebruikgemaakt wordt van:· · distillatie · extractie · solvatie · menging met een jaarcapaciteit:
1° | tot en met 1000 ton | 3 | | | | B
2° | van meer dan 1000 ton tot en met 10.000 ton | 2 | G | | | B
3° | van meer dan 10.000 ton | 1 | G,M | A | M2 | B
7.2. | [...]
7.3. | [...]
```

### flemish-vlarem-ii-1995 p-38541cd67662003d455be2d0 (context by lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
7.4. | [...]
7.5. | [...]
7.6. | [...]
7.7. | [...]
7.8. | [...]
7.9. | [...]
7.10. | [...]
7.11. | De fabricage van: (Er kan een overlapping zijn met de deelrubrieken van rubriek 7, 13 en 38. Onder fabricage in de zin van deze rubriek wordt verstaan de fabricage van de stoffen of groepen van stoffen, vermeld in deze rubriek, op industriële schaal door chemische of biologische omzetting.)
1° | organisch-chemische producten, zoals:
| a) | eenvoudige koolwaterstoffen (lineaire of cyclische, verzadigde of onverzadigde, alifatische of aromatische) | 1 | G,M,X | A | M1 | B,S
| b) | zuurstofhoudende koolwaterstoffen, zoals alcoholen, aldehyden, ketonen, carbonzuren, esters en mengsels van esters, acetaten, ethers, peroxiden, epoxyharsen | 1 | G,M,X | A | M1 | B,S
| c) | zwavelhoudende koolwaterstoffen | 1 | G,M,X | A | M1 | B,S
| d) | stikstofhoudende koolwaterstoffen, zoals aminen, amiden, nitroso-, nitro- en nitraatverbindingen, nitrillen, cyanaten, isocyanaten | 1 | G,M,X | A | M1 | B,S
| e) | fosforhoudende koolwaterstoffen | 1 | G,M,X | A | M1 | B,S
| f) | halogeenhoudende koolwaterstoffen | 1 | G,M,X | A | M1 | B,S
| g) | Organometaalverbindingen | 1 | G,M,X | A | M1 | B,S
| h) | kunststofmaterialen (polymeren, kunstvezels, cellulosevezels) | 1 | G,M,X | A | M1 | B,S
| i) | synthetische rubber | 1 | G,M,X | A | M1 | B,S
| j) | kleurstoffen en pigmenten | 1 | G,M,X | A | M1 | B,S
| k) | tensioactieve stoffen en tensiden | 1 | G,M,X | A | M1 | B,S
```

### flemish-vlarem-ii-1995 p-1b0bd9ce08a897a0098c7b03 (context by lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77, lk-4cd47314-13d8-4643-877e-f1afcc2f9432)

```text
ART. 5.6.1.3.18. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-0ff62a3fd331e5eebcc43b26 (cited by lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77, lk-4cd47314-13d8-4643-877e-f1afcc2f9432)

```text
§1. Voor bovengrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden, alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing.
Aan de overige bepalingen van deze afdeling wordt voldaan uiterlijk op 1 juni 2016 indien gelegen binnen waterwingebied of beschermingszones en, 1 juni 2018 indien gelegen buiten waterwingebied of beschermingszones.
Het algemeen onderzoek, vermeld in artikel 5.6.1.3.14, §2, wordt, voorzover technisch mogelijk, een eerste maal uitgevoerd uiterlijk op 1 juni 2016 voor houders gelegen binnen waterwingebied of beschermingszones en op 1 juni 2018 voor houders gelegen buiten waterwingebied of beschermingszones.
In afwachting van dit algemeen onderzoek mogen de houders in gebruik worden gehouden. Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd conform artikel 5.6.1.3.14 en 5.6.1.3.15.
```

### flemish-vlarem-ii-1995 p-0ecec0351acc30204b3b3fd4 (cited by lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77, lk-4cd47314-13d8-4643-877e-f1afcc2f9432)

```text
§2. Bij vervanging van de houders, vermeld in paragraaf 1, voldoen de nieuwe houders aan alle voorschriften van deze afdeling, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-0f953bc9c6a25f629f47bff2 (context by lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77, lk-4cd47314-13d8-4643-877e-f1afcc2f9432)

```text
§3. De houders, vermeld in paragraaf 1, worden bij de hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit geacht bestaande houders te zijn, zoals vermeld in artikel 5.6.1.3.17, §1, tweede lid.
```

### flemish-vlarem-ii-1995 p-5d2ef5fe76f7d45d0855075e (cited by lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
§1. Als bestaande houders voor de opslag van brandbare vloeistoffen worden beschouwd:
1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid;
2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijke, ongezonde of hinderlijke inrichting waren ingedeeld;
3° houders waarvoor vóór 1 juli 1993 de melding werd gedaan overeenkomstig titel I van het VLAREM.
Deze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-e1961126c2102ffaadb4764c (cited by lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt gelden niet voor bestaande houders.
```

### flemish-vlarem-ii-1995 p-14bb781225c6837ce1709d66 (context by lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
§3. Het algemeen onderzoek, vermeld in artikel 5.6.1.3.14, §2, wordt, voorzover technisch mogelijk, een eerste maal uitgevoerd uiterlijk op de data, vermeld in onderstaande tabel, afhankelijk van de ligging.
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | binnen | buiten
brandbare vloeistoffen | 1, 2, 3 | 1 augustus 1998 | 1 augustus 2000
Vanaf de datum van het eerste algemene onderzoek worden de periodieke onderzoeken uitgevoerd conform artikel 5.6.1.3.14 en 5.6.1.3.15.
```

### flemish-vlarem-ii-1995 p-ccc2a32aaa60b4b0a82f8207 (context by lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
§4. Met behoud van de toepassing van de bijzondere voorwaarden die zijn opgelegd in de milieuvergunning, voldoen de bestaande houders uiterlijk op de data vermeld in onderstaande tabel aan dit hoofdstuk, met uitzondering van de voorschriften inzake:
1° de constructie en de plaatsing van de houders en van de leidingen mits evenwel voldaan wordt aan paragraaf 3;
2° de bouw en de vloeistofdichtheid van de inkuiping van tankenparken.
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | binnen | buiten
Brandbare vloeistoffen | 1, 2, 3 | 1 augustus 1999 | 1 augustus 2001
```

### flemish-vlarem-ii-1995 p-8a8d08413bff1aae8efb638f (cited by lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
§5. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-030301d4f9e9ab5b88e93c49 (context by lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
§6. In afwijking van paragraaf 4, voldoen bestaande houders, die geen deel uitmaken van een tankenpark, uiterlijk op 1 januari 2003 aan artikel 5.6.1.3.6, 5.6.1.3.7 en 5.6.1.3.8.
```

### flemish-vlarem-ii-1995 p-4618df812c03922a2eee3461 (context by lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
ART. 5.6.1.3.17. (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-8a40a1b7bbd188ce192e4be8 (context by lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77, lk-4cd47314-13d8-4643-877e-f1afcc2f9432)

```text
§2. De niet-toegankelijke leidingen worden aangelegd in een met fijnkorrelig inert materiaal aangevulde greppel. Deze greppel is vloeistofdicht en helt af naar een vloeistofdichte opvangput.
Dit systeem mag vervangen worden door een alternatief systeem dat naar voorkoming van bodem- of grondwaterverontreiniging dezelfde waarborgen biedt als dit systeem. Het alternatief systeem dient te worden aanvaard door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen. Een attest van deze aanvaarding wordt opgesteld en ondertekend door de voormelde milieudeskundige. Dit attest wordt ter inzage gehouden van de toezichthouder. Een kopie van het attest wordt door de exploitant bezorgd aan de afdeling Milieu, bevoegd voor de omgevingsvergunning.
```

### flemish-vlarem-ii-1995 p-14ba36fcaf5dffc883f50f19 (cited by lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77, lk-4cd47314-13d8-4643-877e-f1afcc2f9432)

```text
ART. 5.6.1.1.4. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-de7c8eefa9398b2695673cf0 (context by lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77, lk-4cd47314-13d8-4643-877e-f1afcc2f9432)

```text
§1. Met behoud van de toepassing van verdere bepalingen, worden de nodige voorzorgsmaatregelen getroffen om te vermijden dat producten met elkaar in contact komen waarbij:
1° gevaarlijke chemische reacties kunnen plaatsvinden;
2° producten met elkaar kunnen reageren onder vorming van schadelijke of gevaarlijke gassen en dampen;
3° producten samen ontploffingen of branden kunnen veroorzaken.
```

### flemish-permit-government-decree-2015 p-c8ff80427fa4ace6830337e0 (context by lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
In artikel 5.6.1.1.3, § 2, tweede lid, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt de zinsnede "afdeling, bevoegd voor milieuvergunningen" vervangen door de zinsnede "afdeling Milieu, bevoegd voor de omgevingsvergunning".
```

### flemish-permit-government-decree-2015 p-a5848d25454a6dd101e7b01e (cited by lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
In artikel 5.6.1.1.4, § 5 en § 6, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord "milieuvergunning" vervangen door de woorden "omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit".
```

### flemish-permit-government-decree-2015 p-e36e1bf75c307948286d4b35 (context by lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
In artikel 5.6.1.2.4, § 1, 4°, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt de zinsnede "afdeling, bevoegd voor milieuvergunningen" vervangen door de zinsnede "afdeling Milieu, bevoegd voor de omgevingsvergunning".
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-16a0a11837f179418d37d9da (context by lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
§5. In de milieuvergunning kan worden afgeweken van voormelde minimale scheidingsafstanden tussen brandbare vloeistoffen en gevaarlijke producten onderling:
1° ofwel door toepassing van een code van goede praktijk aangaande scheidingsafstanden tussen gevaarlijke producten;
2° ofwel en inzonderheid steunend op de resultaten van het veiligheidsrapport of op basis van een risicoanalyse opgesteld door een VR-deskundige.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-f1c618143b89764e5c83b844 (cited by lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
§6. Tenzij anders vermeld in de milieuvergunning zijn de scheidingsafstanden niet van toepassing op:
1° de producten opgeslagen in laboratoria;
2° de producten waarvan de totale opslagcapaciteit per opslagplaats lager is dan de ondergrens vermeld in rubriek 6.4.1;
3° opslagplaatsen voor maximaal 5000 liter brandbare vloeistoffen in verpakkingen met een inhoudsvermogen van maximaal 30 liter binnen de inrichting.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-d2e47b6f0cd164b40fd48b87 (context by lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
§7. In de opslagplaatsen en in de zones die begrensd zijn door de scheidingsafstanden of veiligheidsschermen, vermeld in bijlage 5.6.1, is het verboden enige fabricatie- of andere behandelingsoperatie uit te voeren die geen betrekking heeft op de opslag en overslag van de producten.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-f5edbf4cf09c958bc445c900 (context by lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77, lk-4cd47314-13d8-4643-877e-f1afcc2f9432)

```text
| 1. | voor de behandeling van ander huishoudelijk afvalwater dan huishoudelijk afvalwater dat afkomstig is van woongelegenheden, met een debiet van meer dan 600 m³/jaar | 3
| 2. | […]
| 3. | voor de behandeling van bedrijfsafvalwater dat al of niet een of meer van de gevaarlijke stoffen, vermeld in bijlage 2C, bevat in hogere concentraties dan de indelingscriteria, vermeld in de kolom “indelingscriterium GS (gevaarlijke stoffen)” van artikel 3 van bijlage 2.3.1 bij dit besluit, met uitzondering van de inrichtingen die in rubriek 3.6.5 ingedeeld zijn, met een effluent. Opmerking: Als het indelingscriterium GS voor een lozingsparameter lager ligt dan de rapportagegrens, vermeld in artikel 4 van bijlage 4.2.5.2 bij dit besluit, wordt voor deze parameter de rapportagegrens gehanteerd.
| | 1° | tot en met 5 m3/h:
| | a) | als het effluentwater geen hogere concentratie van gevaarlijke stoffen dan de voormelde concentraties bevat | 3
| | b) | als het effluentwater een of meer gevaarlijke stoffen in een hogere concentratie dan de voormelde concentraties bevat | 2 | M,T
| | 2° | van meer dan 5 m3/h tot en met 50 m3/h | 2 | M,T | | | A
| | 3° | van meer dan 50 m3/h | 1 | M | A | M2 | B
| 4. | voor de behandeling van afvalwater, aangevoerd via openbare riolen of collectoren met een zuiveringscapaciteit:
| | 1° | […]
| | 2° | van meer dan 20 tot 500 inwonerequivalenten | 2 | M,T
| | 3° | met een capaciteit van 500 tot 100.000 inwonerequivalenten | 1 | M | A | M2 | O
| | 4° | met een capaciteit van 100.000 inwonerequivalenten of meer | 1 | M | A | M1 | A
| 5. | voor de behandeling van kwikhoudend afvalwater, afkomstig van tandartspraktijken (amalgaamafscheiders) | 3
| 6. 7. | […] een zelfstandige, geëxploiteerde behandeling, met uitzondering van de behandelingen inzake stedelijk afvalwater, van afvalwater ten dienste van een of meer van de activiteiten, aangeduid met een “X” in de vierde kolom van deze lijst | 1 | M,X | A | M1 | A,S
”;
44° in rubriek 4.1, 3°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;
45° in rubriek 4.3, a), 3°, b), 3°, en c), 3°, wordt in kolom 6 de letter “P” opgeheven;
46° in rubriek 4.6, a) en b), wordt in kolom 6 de letter “P” vervangen door de code “M1”;
47° rubriek 5.1 wordt vervangen door wat volgt:
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-77f544353ce16e665b9a8413 (cited by lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77, lk-4cd47314-13d8-4643-877e-f1afcc2f9432)

```text
“
5.1. | inrichtingen voor het bereiden of het formuleren van pesticiden | 1 | G,M | A | M2 | B
”;
48° rubriek 5.4 wordt opgeheven;
49° in rubriek 5.5 wordt in kolom 6 de letter “P” vervangen door de code “M1”;
50° in rubriek 6.1, 3°, a) en b), wordt aan kolom 6 de code “M2” toegevoegd;
51° in rubriek 6.2, 1°, b) en 2°, b), wordt aan kolom 6 de code “M2” toegevoegd;
52° rubriek 6.3 wordt opgeheven;
53° in rubriek 6.4, 3°, wordt aan kolom 6 de code “M2” toegevoegd;
54° in de titel van rubriek 7 wordt de zinsnede “en 20.4” opgeheven;
55° rubriek 7.1 wordt vervangen door wat volgt:
“
7.1. | inrichtingen of activiteiten die niet elders ingedeeld zijn voor de productie of behandeling van organische of anorganische chemicaliën, waarbij gebruikgemaakt wordt van: distillatie extractie solvatie menging met een jaarcapaciteit:
| 1° | tot en met 1000 ton | 3 | | | | B
| 2° | van meer dan 1000 ton tot en met 10.000 ton | 2 | G | | | B
| 3° | van meer dan 10.000 ton | 1 | G,M | A | M2 | B
”;
56° rubriek 7.2 tot en met 7.10 worden opgeheven;
57° in rubriek 7.11 wordt in kolom 6 de letter “P” telkens vervangen door de code “M1”;
58° rubriek 7.12 wordt opgeheven;
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-808ae771f55caffc4c0af464 (context by lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77, lk-4cd47314-13d8-4643-877e-f1afcc2f9432)

```text
59° in rubriek 7.13, 1° tot en met 4°, wordt aan kolom 6 de code “M1” toegevoegd;
60° in rubriek 7.14 wordt aan kolom 6 de code “M1” toegevoegd;
61° in rubriek 9.1, 1. wordt aan kolom 6 de code “M2” toegevoegd;
62° in rubriek 9.3, 1, d), wordt in kolom 5 de letter “N” opgeheven;
63° in rubriek 9.4, 1, d), 1° en 2°, wordt in kolom 5 de letter “N” opgeheven;
64° in rubriek 9.5, d) 1° tot en met 3°, wordt in kolom 5 de letter “N” opgeheven;
65° in rubriek 10.1, 3°, a) en b), wordt in kolom 6 de letter “E” opgeheven;
66° in rubriek 10.2, 3°, a) en b), wordt in kolom 6 de letter “E” opgeheven;
67° rubriek 10.3 wordt opgeheven;
68° in rubriek 11.1, 3°, a) en b), wordt aan kolom 6 de code “M2” toegevoegd;
69° in rubriek 12.1.1, 3°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;
70° in rubriek 12.1.2, 3°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;
71° in rubriek 12.4, 3°, a) en b), wordt in kolom 6 de letter “E” vervangen door de code “M2”;
72° er wordt een rubriek 12.6 toegevoegd, die luidt als volgt:
“
12.6. | de fabricage van batterijen, met uitzondering van uitsluitend assemblage, met een productiecapaciteit van:
| 1° 1000 tot 5000 ton batterijcellen per jaar (kathode, anode, elektrolyt, separator, omhulsel) | 2
| 2° 5000 tot 15.000 ton batterijcellen per jaar (kathode, anode, elektrolyt, separator, omhulsel) | 1 | | B | M2 | O
| 3° 15.000 ton of meer batterijcellen per jaar (kathode, anode, elektrolyt, separator, omhulsel) | 1 | M,X | A | M1 | O,S
”;
```

### flemish-vlarem-ii-annex-5-6-1-2015-06-01 p-57b2da3e437b926776f51365 (cited by lk-4cd47314-13d8-4643-877e-f1afcc2f9432)

```text
Bijlage 5.6.1. Scheidingsafstanden voor de bovengrondse opslag van brandbare vloeistoffen
Werkwijze ter bepaling van de onderlinge scheidingsafstanden voor de opslag van brandbare vloeistoffen
Scheid producten die onderling gevaarlijk kunnen reageren
Voor het bepalen van de scheidingsafstand tussen brandbare vloeistoffen en gevaarlijke producten vormen de gevarenpictogrammen waardoor gevaarlijke producten gekenmerkt worden de basis. Hierbij is in elk geval met het volgende rekening te houden:
a) de opslag van ontploffingsgevaarlijke vloeistoffen en vaste stoffen gekenmerkt door het gevarenpictogram GHS01 moet gescheiden worden van brandbare vloeistoffen. Deze scheiding betekent een afzonderlijk lokaal tenzij op basis van een code van goede praktijk voor vloeistoffen en vaste stoffen gekenmerkt door het gevarenpictogram GHS01 andere situaties kunnen toegelaten worden;
b) als de scheidingsafstand gelijk is aan 0 m, mogen de betrokken producten samen in één compartiment opgeslagen worden;
c) bepaal van de betrokken gevaarlijke producten het gevarenpictogram dat voorrang heeft aan de hand van het etiket:
(pictogram: niet opgenomen)
d) Bepaal de scheidingsafstanden volgens onderstaande tabel aan de hand van het gevarenpictogram dat voorrang heeft
De opslag van brandbare vloeistoffen respecteert de scheidingsafstanden (uitgedrukt in meter) in onderstaande tabel:
Gevaarlijk product gekenmerkt door gevarenpictogram | Brandbare vloeistoffen
GHS03 | 5
GHS02 | 0
GHS06 | 2
GHS05 | 0
GHS08 | 2
GHS07 | 0
GHS09 | 0
Tank vloeibare inerte gassen (bv. N2, Ar, ...) | 3
Tank vloeibare zuurstof | 3
```

### flemish-vlarem-ii-annex-5-6-1-2015-06-01 p-ffabfb94dc3c853aa7b52606 (cited by lk-4cd47314-13d8-4643-877e-f1afcc2f9432)

```text
Opslag van meer dan 3.000 l H2 in een batterij | 3
Limieten eigendom | 3
```

### flemish-vlarem-ii-1995 p-e2241d167f93a8b2a551daca (context by lk-ca835b0c-ce69-4a9d-bce8-0c6db48a93b6)

```text
2° | meer dan 100 ton | 1 | O,T | B | M2 | B
c) | niet-gevaarlijk schroot, met een opslagcapaciteit van:
1° | maximaal 10 ton | 3 | | | | O
2° | meer dan 10 ton tot en met 100 ton | 2 | O,T | | | A
3° | meer dan 100 ton tot en met 500 ton | 2 | O,T | B | | B
| 4° | meer dan 500 ton | 1 | O,T | B | M2 | B
d) | voertuigwrakken met een opslagcapaciteit van:
| uitzonderingen:
1° | ...
2° | In afwijking van de algemeen geldende uitzondering, vermeld in rubriekstitel 2, is het demonteren, klieven, knippen, persen of zagen van voertuigwrakken op de plaats van de productie ingedeeld in deze rubriek 2.2.2.d).
1° | a)maximaal 25 ton voertuigwrakken die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten "(afgedankte voertuigen die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten, zijn alleen afkomstig van erkende centra voor depollutie, ontmanteling en vernietiging van afgedankte voertuigen); | 3 | | | | O
b) maximaal 5 ton voertuigwrakken of afgedankte voertuigen die wel nog vloeistoffen of andere gevaarlijke onderdelen kunnen bevatten. | 3 | | | | O
2° | a) meer dan 25 ton tot maximaal 100 ton voertuigwrakken die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten "(afgedankte voertuigen die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten, zijn alleen afkomstig van erkende centra voor depollutie, ontmanteling en vernietiging van afgedankte voertuigen); | 2 | O,T | | | A
b) meer dan 5 ton tot maximaal 100 ton voertuigwrakken die wel nog vloeistoffen of andere gevaarlijke onderdelen kunnen bevatten. | 2 | O,T | | | A
3° | meer dan 100 ton voertuigwrakken die al dan niet vloeistoffen of andere gevaarlijke onderdelen bevatten (afgedankte voertuigen die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten zijn alleen afkomstig van erkende centra voor depollutie, demontage en vernietiging van afgedankte voertuigen. | 1 | O,T | B | M2 | B
e) | scheepssloperijen en andere sloperijen dan de sloperijen, vermeld in c) en d) | 1 | O,T | B | M2 | B
f) | andere niet-gevaarlijke afvalstoffen met een opslagcapaciteit van:
1° | maximaal 100 ton | 2 | O,T | | | A
2° | meer dan 100 ton | 1 | O,T | B | M2 | A
g) | andere gevaarlijke afvalstoffen, met een opslagcapaciteit van:
```

### flemish-vlarem-ii-1995 p-e3c10cc98e4a645217a341a4 (context by lk-27646243-d5eb-4155-8b0f-4cd90d9c5791, lk-33c517bf-b7f5-48bc-90d9-55b274939d26, lk-9c90e34e-76a2-4cab-befa-2a3105314825)

```text
De plaats van de peilputten alsook de kenmerken ervan (diepte, aard van de bodem enzovoort) worden vermeld op een plan dat ter beschikking blijft in de inrichting. Het lekdetectietoestel met kwantitatieve registratie moet in principe het verschil tussen het toevallige morsen van het opgeslagen product (afnemende concentratie na een piek) en een lek in de houder (stijgende concentratie) kunnen aanduiden. Om de herkomst van een lek zo goed mogelijk te kunnen lokaliseren, moeten de peilputten oordeelkundig rond elke houder worden aangebracht.
5.2. Lekdetectie in het grondwater
Als de grondwaterstand ongeveer gelijk is aan of hoger is dan de bodem van de uitgraving, zullen eventuele lekken van het opgeslagen product opgespoord kunnen worden aan de oppervlakte van de grondwatertafel.
Het grondwaterlekdetectiesysteem bestaat uit een peilbuis en een lekdetectiesysteem. De diameter van de peilbuis varieert van 50 tot 100 millimeter en de diepte in de laagste grondwatertafel bedraagt enkele tientallen centimeters.
Het zeefgedeelte van de peilbuis reikt van de bodem tot enkele tientallen centimeters boven de grondwatertafel.
Eventuele lekken van het product dat in de houder aanwezig is, zullen zich op de grondwatertafel verzamelen en afdrijven naar de peilbuis. Een lek dat in de peilbuis aanwezig is, kan automatisch of manueel worden gedetecteerd. Alleen een automatische detectie voldoet.
Het ontwerp, de constructie en het plaatsen van een grondwaterlekdetectiesysteem kan herleid worden tot de volgende zes stappen:
1° het bodemonderzoek van de opslagplaats;
2° de keuze van het monitorsysteem;
3° het ontwerp van het monitornetwerk;
4° de bouw en het plaatsen van de peilbuis;
5° de werking en het onderhoud van het monitorsysteem;
6° de interpretatie van de monitorgegevens.
Bij het verloop van die stappen moet rekening worden gehouden met de volgende opmerkingen:
1° het grondwaterlekdetectiesysteem is aangewezen als de grondwatertafel minstens de uitgraving evenaart. De peilbuis wordt geplaatst in de aanvulzone van de uitgraving. Het systeem is minder geschikt bij een te diepe grondwatertafel wegens het risico op een te grote lekverspreiding en een te lange detectietijd. Een te hoge stand van de grondwatertafel kan anderzijds het indringen in de peilbuis verhinderen. Het indringen van verontreinigingen in de peilbuis kan verhinderd worden door het afsluiten met een schroefdeksel. De hydraulische geleidbaarheid van het opvulmateriaal tussen de houder en de peilbuis moet groter zijn dan 0,01 centimeter/seconde (EPA) zodat een eventueel lek zo snel mogelijk de peilbuis bereikt. Peilbuizen worden bij voorkeur aangebracht in de richting van de grondwaterstroming. Als de stromingsrichting niet bekend is, worden peilbuizen aangebracht aan de vier zijden van de opslaghouder;
2° keuze van de sensor: de sensor wordt aangepast aan het opgeslagen product. De volgende principes (EPA) kunnen toegepast worden in het meetsysteem:
a) meetsystemen die steunen op het verschil in dichtheid tussen het grondwater en de lekvloeistof;
b) meetsystemen met een element waarvan de eigenschappen (bijvoorbeeld weerstand) veranderen door het lek;
c) systemen die het verschil meten in thermische geleidbaarheid;
3° omvang van het netwerk: het aantal peilputten wordt bepaald op basis van de hydrogeologische gegevens van de opslagplaats en van het aantal houders. Er moet rekening worden gehouden met vreemde bronnen en met bestaande ingegraven leidingen die een gemakkelijke weg kunnen vormen voor lekken;
```

### flemish-vlarem-ii-1995 p-54ff44ac08f26944db24fb6e (cited by lk-27646243-d5eb-4155-8b0f-4cd90d9c5791, lk-33c517bf-b7f5-48bc-90d9-55b274939d26, lk-9c90e34e-76a2-4cab-befa-2a3105314825)

```text
4° constructie en plaatsing: de meest geschikte materialen voor een peilbuis zijn roestvast staal of PVC (EPA). De binnendiameter varieert tussen 50 en 100 millimeter.
De afmetingen van de filteropeningen moeten gekozen worden op basis van het opvulmateriaal (0,2 - 3,0 millimeter). De lengte van de filter wordt bepaald op basis van de hoogste en de laagste stand van de grondwatertafel. De filterbuis wordt omringd door aangepast proper poreus materiaal;
5° boven de filter wordt een dichte ringvormige stop aangebracht tussen de wand van de boorholte en de peilbuis. Voor die stop komen bentoniet of cement in aanmerking. De ruimte boven de ringvormige stop wordt verder tot aan de grondoppervlakte aangevuld met bentoniet. Bovenaan kan nog een beschermd deksel uit staal of pvc aangebracht worden om mechanische beschadiging te voorkomen;
6° werking en onderhoud: een regelmatig onderhoud van het monitorsysteem is noodzakelijk om vals alarm of gebrekkige werking te voorkomen. De ijking moet verricht worden door de constructeur in aanwezigheid van de erkende milieudeskundige;
7° interpretatie van de meetresultaten: vals alarm kan veroorzaakt worden door defecten in het netwerk, door verontreiniging die afkomstig is van het morsen bij overslag, door vroegere lekken of door lekken die afkomstig zijn van andere opslagplaatsen.
6. Overgangsbepalingen en uitzonderingen
Deze bijlage is van toepassing op lekdetectiesystemen die gebouwd zijn vanaf 1 januari 2025.
Behoudens andersluidende bepalingen voldoen lekdetectiesystemen die vóór 1 januari 2025 gebouwd zijn, met uitzondering van de bepalingen rond het akoestische of visuele signaal, aan de bepalingen van bijlage 5.17.3, zoals van toepassing vóór 1 januari 2025.
Lekdetectiesystemen die gebouwd zijn vóór 1 januari 2025, die alleen een akoestisch of alleen een visueel signaal geven, mogen verder ingezet worden tot en met 31 december 2027. Uiterlijk 1 januari 2028 zijn die lekdetectiesystemen vervangen door een permanent lekdetectiesysteem met een akoestisch en een visueel signaal, conform deze bijlage.
In afwijking van het vorige lid mogen lekdetectiesystemen bij particuliere stookolietanks met een inhoud van minder dan 5000 kilogram die alleen een akoestisch of alleen een visueel signaal geven verder ingezet worden tot en met 31 december 2035. Uiterlijk 1 januari 2036 zijn die lekdetectiesystemen vervangen door een permanent lekdetectiesysteem met een akoestisch én een visueel signaal, conform deze bijlage.
Deze bijlage is van toepassing op nieuwe prototypekeuringen die uitgevoerd worden vanaf 1 januari 2025. Lopende prototypekeuringen worden aangepast conform de eisen van deze bijlage uiterlijk op 1 januari 2026.
BIJLAGE 5.17.7. (vanaf 2025-01-01)
Bijlage 5.17.7. Bouw en controle van een systeem om overvulling te voorkomen; KWS-afscheiders en andere opvangsystemen
1. Algemeen
Veel verontreinigingen door gevaarlijke vloeistoffen of brandbare vloeistoffen worden veroorzaakt door morsen bij het vullen van houders. Om dat te voorkomen, bevat de reglementering algemene voorzorgsmaatregelen, zoals de verplichting dat de vuloperatie moet gebeuren onder het toezicht van de exploitant of zijn aangestelde.
Bij het vullen van houders kan verontreiniging ontstaan ten gevolge van onder andere:
1° een foutieve of onzorgvuldige aansluiting van de bevoorradende leiding, met morsen van gevaarlijke vloeistoffen of brandbare vloeistoffen als gevolg;
2° de overvulling van de houder;
3° het lekken van pompen of aansluitingen;
4° het falen van pompen of leidingen.
```

### flemish-vlarem-ii-1995 p-4f8b3198ac9d0c083b26ed41 (cited by lk-27646243-d5eb-4155-8b0f-4cd90d9c5791, lk-33c517bf-b7f5-48bc-90d9-55b274939d26, lk-9c90e34e-76a2-4cab-befa-2a3105314825)

```text
Door een geschikt systeem tegen overvulling aan te brengen op een houder, zal de vuloperatie tijdig gestopt kunnen worden, zodat het overvullen uitgesloten wordt. Er wordt benadrukt dat het systeem tegen overvulling een noodsysteem is dat menselijke fouten beperkt. Het systeem tegen overvulling mag geen systeem zijn om maximale vulling van de houder te verkrijgen. Bijgevolg zal bij een correcte vuloperatie het systeem tegen overvulling niet geactiveerd worden.
Als in deze bijlage wordt verwezen naar een deskundige, wordt hier specifiek bedoeld een bevoegde deskundige of een milieudeskundige in de discipline houders voor gassen en gevaarlijke stoffen, erkend in de toepasselijke (deel)domeinen.
De bouw en de controle op de bouw van alle systemen tegen overvulling voor de opslag van brandbare vloeistoffen en gevaarlijke vloeistoffen moeten gebeuren overeenkomstig de geldende Belgische of Europese normen of een andere code van goede praktijk, aanvaard door een deskundige.
Voor de codes van goede praktijk die van toepassing zijn, moet voor deze bijlage gebruikgemaakt worden van bijlage 5.17.2 en de volgorde die daarin vermeld wordt.
Het verkrijgen van een prototypekeuring ontslaat niet van andere wettelijke verplichtingen.
De bovenvermelde systemen moeten zodanig ontworpen en afgestemd worden dat een controle van de goede werking van de installatie mogelijk is vóór het starten van de vuloperatie.
Gezien het brand- en ontploffingsgevaar moet het systeem tegen overvulling voldoen aan de bepalingen van het Algemeen Reglement op de Elektrische Installaties (AREI).
De maximale vullingsgraad (dat is de nuttige inhoud) van de houder wordt bepaald door de constructiecode die van toepassing is of die opgegeven is in de verklaring van conformiteit van de in serie gebouwde houder of in het verslag van de deskundige van het onderzoek van de afzonderlijk gebouwde houder.
Om overvulling te voorkomen, voorziet de reglementering in de plaatsing van een systeem tegen overvulling dat ingesteld moet worden op maximaal 95% van het nominale waterinhoudsvermogen als het gaat om een waarschuwingssysteem dat een akoestisch signaal geeft, of op maximaal 98% van het nominale waterinhoudsvermogen als het gaat om een beveiligingssysteem dat automatisch de vloeistoftoevoer zal afsluiten, als de houder de maximale vullingsgraad bereikt heeft.
Het nominale waterinhoudsvermogen van een houder is de berekende theoretische totale inhoud. Als het gaat om een houder met een conisch of bol dak, mag de inhoud van het dak niet meegerekend worden voor de bepaling van het nominale waterinhoudsvermogen tegenover dewelke de nuttige inhoud berekend moet worden.
Daarnaast moet rekening gehouden worden met het feit dat de nuttige inhoud of het nominale waterinhoudsvermogen om constructieredenen of normvereisten gelimiteerd kan zijn, onder andere om de volgende redenen:
1° de hoogte van de lekdetectieruimte bij dubbelwandige houders: in sommige gevallen is de hoogte van de buitenwand lager dan de hoogte van de binnenwand en is de houder dus niet volledig dubbelwandig;
2° de houder is voorzien van een overloop;
3° de norm laat maar een maximale vullingsgraad van 95% toe;
4° de sterkteberekening laat maar een lagere vulling toe.
Er moet ook rekening gehouden worden met de maximaal vergunde hoeveelheden en het nominale waterinhoudsvermogen, zoals opgenomen en toegestaan in de omgevingsvergunning.
Voor het vullen mag beginnen, moet de maximaal toegelaten toe te voegen hoeveelheid vloeistof van een houder voorafgaandelijk bepaald worden aan de hand van een geschikt niveaumetingssysteem en de eventueel bijbehorende peiltabel. Bijgevolg moet het vloeistofniveau in de houder beschikbaar zijn ter hoogte van de vulzone.
Een systeem tegen overvulling en een peilmeting zijn twee aparte, van elkaar onafhankelijke systemen.
De goede werking van het systeem tegen overvulling wordt jaarlijks getest door de exploitant of zijn aangestelde.
De controle van de goede werking van het systeem tegen overvulling maakt deel uit van het periodieke onderzoek door de erkende milieudeskundige, de bevoegde deskundige of de erkende technicus.
```

### flemish-vlarem-ii-1995 p-ff39ed8846f1a9ed094d5f6e (context by lk-27646243-d5eb-4155-8b0f-4cd90d9c5791, lk-33c517bf-b7f5-48bc-90d9-55b274939d26, lk-9c90e34e-76a2-4cab-befa-2a3105314825)

```text
2. Overvulbeveiligings- en overvulwaarschuwingssystemen
2.1. Het overvulwaarschuwingssysteem
Het doel van het overvulwaarschuwingssysteem is de toezichter (exploitant of zijn aangestelde) van de vuloperatie op de hoogte te brengen zodra de te vullen houder voor maximaal 95% van het nominale waterinhoudsvermogen is gevuld (zoals beschreven onder punt 1).
Om in voldoende mate de aandacht van de toezichter (exploitant of zijn aangestelde) te hebben, wordt gekozen voor een akoestisch signaal. De meting van het alarmniveau van de vloeistof kan op verschillende manieren, zoals mechanisch met vlotter, hydrostatisch, elektrisch, akoestisch, optisch, elektromagnetisch, radiometrisch of met trilvorken gebeuren. Dat geldt ook voor de overbrenging van het meetsignaal naar het akoestische signaal. Het afstellen van het waarschuwingssysteem op een vullingsgraad van maximaal 95% geeft aan de toezichter (exploitant of zijn aangestelde) de nodige tijd om de vuloperatie stil te zetten vóór overvulling kan ontstaan.
Het systeem wordt zo ingesteld dat een waarschuwingssignaal hoorbaar (≥ 70 dB) is op de vulplaats als de inhoud van het compartiment of de houder het alarmniveau bereikt.
Het audiosignaal kan gecombineerd worden met een visueel signaal. Het visuele signaal mag pas doven als het volume in de houder daalt onder de vullingsgraad van maximaal 95% van het nominale waterinhoudsvermogen.
Bij langeafstandsvulling is het noodzakelijk rekening te houden met de inhoud van de houder, de vulleiding en de vulslang van de vrachtwagen. Daarvoor moet het peilmetingssysteem voorzien zijn van een systeem om de vuloperatie tijdig te kunnen stoppen.
Het gebruik van een alarmfluit als waarschuwingssysteem is niet afdoende. Bijkomende voorzieningen om het signaal over te brengen zijn dus vereist in de gevallen waar de vulopening relatief ver verwijderd is van de ontluchtingsleiding.
Bij opstelling van een houder in een zone waar geen elektriciteitsvoorziening voorhanden is, kan gebruikgemaakt worden van systemen met batterijen. In een dergelijk geval zal het systeem tegen overvulling uitgerust moeten zijn met een auditief alarm als de batterijen niet meer voldoende spanning aanleveren (low battery).
2.2. Het beveiligingssysteem
Het doel van het beveiligingssysteem is de automatische onderbreking bij overvulling van de vuloperatie zonder tussenkomst van de toezichter (exploitant of zijn aangestelde). Het onderbreken van de vuloperatie moet ingaan als de houder voor maximaal 98% van het nominale waterinhoudsvermogen is gevuld (zoals beschreven onder punt 1).
De meting van het alarmniveau van de vloeistof kan zoals vermeld onder punt 2.1. Het overbrengen van het alarmsignaal naar een afsluitkraan bij gravitaire vulling of naar een vulpomp kan ook mechanisch of elektrisch. Aangezien de afsluitkraan of de vulpomp alsook een signaalversterker in de praktijk opgesteld zijn op de bevoorradende tankwagen, moet de meetsonde of de grenswaardeschakelaar verenigbaar zijn met de installatie op de bevoorradende tankwagen.
Elke houder die voorzien is van een grenswaardeschakelaar moet afzonderlijk kunnen worden aangesloten op de signaalversterker.
Bij toestellen die de voeding rechtstreeks onderbreken in de vulpijp (mechanische kleppen) op de houder, moeten de nodige voorzieningen getroffen worden om een gevaarlijke overdruk door de vulpomp in de vulslang te voorkomen.
De bemerkingen voor langeafstandsvulling, zoals vermeld onder punt 2.1, over het lager instellen van het alarmsignaal gelden ook voor het automatische beveiligingssysteem.
2.3. De controle op de bouw van een systeem tegen overvulling
2.3.1. Controle op de bouw van een afzonderlijk gebouwd systeem tegen overvulling
2.3.1.1. Voorafgaand onderzoek van het uitvoeringsdossier van een afzonderlijk gebouwd systeem tegen overvulling
Het uitvoeringsdossier bevat ten minste:
1° de naam en het adres van de constructielocatie;
```

### flemish-vlarem-ii-1995 p-a2300d3a73ff4ef366d18961 (context by lk-27646243-d5eb-4155-8b0f-4cd90d9c5791, lk-33c517bf-b7f5-48bc-90d9-55b274939d26, lk-9c90e34e-76a2-4cab-befa-2a3105314825)

```text
§1. De exploitant staat in voor het toezicht op de laad- en losactiviteiten van kunststof granulaat op de ingedeelde inrichting of activiteit en zorgt ervoor dat bij het verlaten van de ingedeelde inrichting of activiteit:
1° de laadruimte van de container of trailer van het voertuig veegschoon is na het lossen;
2° het laadcompartiment van het voertuig goed afgesloten is om verliezen te voorkomen;
3° de buitenkant van het voertuig vrij is van kunststof granulaat.
De exploitant verzamelt de restladingen kunststof granulaat en het veegvuil in een recipiënt dat daarvoor is bestemd. Als dat mogelijk is, worden de restladingen kunststof granulaat en het veegvuil opnieuw ingezet als grondstof. Als de restladingen kunststof granulaat en het veegvuil niet opnieuw als grondstof kunnen worden ingezet, worden ze opgehaald en afgevoerd conform de regelgeving over afvalstoffen.
```

### flemish-vlarem-ii-1995 p-a4f55eb337eb0996be2c044a (cited by lk-27646243-d5eb-4155-8b0f-4cd90d9c5791, lk-33c517bf-b7f5-48bc-90d9-55b274939d26, lk-9c90e34e-76a2-4cab-befa-2a3105314825)

```text
ART. 5.6.1.1.10. (vanaf 2025-01-01)
Met betrekking tot het vullen van de vaste houders en tankwagens gelden de volgende regels:
1° de nodige maatregelen worden getroffen om het morsen van brandbare vloeistoffen en verontreiniging van de bodem, het grond- en oppervlaktewater te voorkomen;
2° de soepele slang, die dient voor het bevoorraden, wordt door een toestel met schroefkoppeling of een gelijkwaardig systeem met de opening van de houder of van de kanalisatie verbonden;
3° elke vulverrichting gebeurt onder het toezicht van de exploitant of zijn aangestelde; dit toezicht wordt zo georganiseerd dat de vuloperatie kan gecontroleerd worden en in geval van een incident onverwijld kan worden ingegrepen;
4° om overvulling te voorkomen, wordt bij de vaste houders in een van de volgende systemen tegen overvulling voorzien conform bijlage 5.17.7, die bij dit besluit is gevoegd:
a) een overvulwaarschuwingssysteem met een akoestisch signaal dat verwittigt zodra de te vullen houder voor 95% is gevuld, en dat hoorbaar is voor de leverancier. Het voormelde systeem kan mechanisch of elektronisch zijn. Een houder die is geplaatst voor 1 januari 2025, met alleen een alarmfluit als waarschuwingssysteem is maar afdoende tot en met 31 december 2027 om te voldoen aan deze bepaling;
b) een overvulbeveiligingssysteem waarbij de vloeistoftoevoer automatisch wordt afgesloten zodra de te vullen houder voor maximaal 98% is gevuld. Het voormelde systeem kan mechanisch of elektronisch zijn;
5° elke houder wordt voorzien van een mogelijkheid tot peilmeting;
6° de standplaats van de tankwagen of -wagon, de zones waar de vul- en lospunten van de vaste houders gegroepeerd zijn, en de vulzones bij de verdeelinstallatie bevinden zich altijd op het terrein van de inrichting, zijn voldoende draagkrachtig en bestand tegen de vloeistoffen die er verladen worden. Om gelekte vloeistoffen te kunnen opvangen en afvoeren, en brandverspreiding tegen te gaan, zijn de voormelde zones op de volgende wijze uitgerust:
a) de standplaats van de tankwagen of -wagon voor het vullen van de vaste houders is uitgerust met een vaste vloeistofdichte zone van minimaal 8 m² waarboven de pompen van de tankwagen of -wagon en de aansluitingen tussen de tankwagen of -wagon en de leidingen naar de vul- en lospunten zich moeten bevinden. De voormelde vaste vloeistofdichte zone wordt duidelijk en onuitwisbaar gemarkeerd, behalve als de volledige standplaats van de tankwagen of -wagon vloeistofdicht is ingericht. De voormelde vaste vloeistofdichte zone is voorzien van de nodige hellingen en eventueel opstaande randen, zodat alle gelekte vloeistoffen afvloeien naar een opvangsysteem, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;
b) de volledige standplaats van de tankwagen of -wagon voor het vullen van de tankwagen of -wagon is uitgerust met een vaste vloeistofdichte zone. De voormelde vaste vloeistofdichte zone is voorzien van de nodige hellingen en eventueel opstaande randen, zodat alle gelekte vloeistoffen afvloeien naar een opvangsysteem, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;
c) als de vul- en lospunten van de vaste houders zich buiten de inkuiping en buiten de vaste vloeistofdichte zone bevinden, is die zone rond de vul- en lospunten voorzien van een vaste vloeistofdichte voorziening;
d) eventuele koppelingen van leidingen tussen de tankwagen of -wagon en de vul- en lospunten zijn voorzien van een vloeistofdichte voorziening, wanneer deze zich buiten de inkuiping en buiten de vaste vloeistofdichte zone bevinden;
e) de vulzones bij de verdeelinstallatie zijn vloeistofdicht uitgevoerd;
f) de opgevangen vloeistoffen worden verwijderd conform de reglementaire bepalingen, met name over de verwijdering van afvalstoffen;
g) naargelang de eigenschappen van de opgeslagen producten en de manier en frequentie van verladen bepaalt de exploitant de capaciteit en inrichting van het opvangsysteem, en treft de exploitant de nodige bijkomende maatregelen ter bescherming van mens en milieu, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;
7° afdoende maatregelen worden getroffen voor het handhaven van de opslag bij atmosferische druk;
Het ondergronds verluchtings- en dampterugvoerleidingwerk voldoet aan dezelfde eisen als het overige leidingwerk; het bovengronds geïnstalleerd verluchtingsleidingwerk is bovendien mechanisch voldoende sterk;
8° een houder kan niet gevuld worden met een andere vloeistof dan de vloeistof waarvoor de houder is ontworpen, tenzij na een onderzoek conform bijlage 5.17.2, die bij dit besluit is gevoegd, door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, of door een bevoegd deskundige is bewezen dat die houder geschikt is en dat de installatie voldoet aan de voorschriften, vermeld in dit besluit.
```

### flemish-vlarem-ii-1995 p-58194de3c671807a6bd4c83c (context by lk-27646243-d5eb-4155-8b0f-4cd90d9c5791, lk-33c517bf-b7f5-48bc-90d9-55b274939d26, lk-9c90e34e-76a2-4cab-befa-2a3105314825)

```text
In afwijking van het eerste lid, 6°, kunnen gelijkwaardige voorzieningen of maatregelen in de omgevingsvergunning worden toegelaten.
Het eerste lid, 6°, is niet van toepassing op:
1° opslagplaatsen die uitsluitend bestemd zijn voor de verwarming van gebouwen;
2° opslagplaatsen van brandbare vloeistoffen die in klasse 3 zijn ingedeeld.
```

### flemish-vlarem-ii-1995 p-0f774482b41e248fe316019b (context by lk-27646243-d5eb-4155-8b0f-4cd90d9c5791, lk-33c517bf-b7f5-48bc-90d9-55b274939d26, lk-9c90e34e-76a2-4cab-befa-2a3105314825)

```text
ART. 6.5.1.1. (vanaf 2025-01-01)
De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg. Met opslaginstallatie wordt bedoeld het geheel van vaste houder(s), het systeem tegen overvulling, leidingen, in voorkomend geval inkuiping en lekdetectiesysteem en alle toebehoren tot aan de verbrandingsinstallatie en dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt.
De opslaginstallaties en hun onderdelen dienen gebouwd, getransporteerd, geplaatst en aangesloten volgens bijlage 5.17.2 en de toepasselijke codes van goede praktijk.
```

### flemish-vlarem-ii-1995 p-28bbdbf39532d9e4451d2714 (cited by lk-27646243-d5eb-4155-8b0f-4cd90d9c5791, lk-33c517bf-b7f5-48bc-90d9-55b274939d26, lk-9c90e34e-76a2-4cab-befa-2a3105314825)

```text
ART. 6.5.1.3. (vanaf 2025-01-01)
De houder is uitgerust met:
1° een van de volgende systemen conform bijlage 5.17.7:
a) een overvulwaarschuwingssysteem met een akoestisch signaal dat verwittigt zodra de te vullen houder voor 95% is gevuld, en dat hoorbaar is voor de leverancier. Het voormelde systeem kan mechanisch of elektronisch zijn. Een houder die geplaatst is voor 1 januari 2025, met alleen een alarmfluit als waarschuwingssysteem is maar afdoende tot en met 31 december 2035;
b) een overvulbeveiligingssysteem waarbij de vloeistoftoevoer automatisch wordt afgesloten zodra de te vullen houder voor maximaal 98% is gevuld. Het voormelde systeem kan mechanisch of elektronisch zijn;
2° een ontluchtingssysteem dat uitmondt op een plaats waar de mogelijke hinder voor de buurt zo beperkt mogelijk is. Alle nodige maatregelen worden getroffen om waterinfiltratie via het ontluchtingssysteem te voorkomen;
3° een mogelijkheid tot peilmeting.
```

### flemish-vlarem-ii-1995 p-c2725fe15e6d8116eaf96dcb (context by lk-27646243-d5eb-4155-8b0f-4cd90d9c5791, lk-33c517bf-b7f5-48bc-90d9-55b274939d26, lk-9c90e34e-76a2-4cab-befa-2a3105314825)

```text
ART. 6.5.1.5. (vanaf 2025-01-01)
De houder mag alleen gevuld zijn met die brandstoffen waarvoor hij gebouwd is. De nodige maatregelen dienen genomen om het morsen van brandstof tijdens het vullen te voorkomen. Elke vulverrichting gebeurt onder het toezicht van de persoon, rechtspersoon of zijn aangestelde die instaat voor het gebruik of het in stand houden van de houder.
Een houder met een rode merkplaat of een houder waarvan de merkplaat ontbreekt, kan niet worden gevuld. Vóór de levering wordt op verzoek van de brandstofleverancier het attest van de installatie of het attest van de laatste periodieke controle voorgelegd.
```

### flemish-vlarem-ii-1995 p-76d913b130a59cad16b0a94c (context by lk-27646243-d5eb-4155-8b0f-4cd90d9c5791, lk-33c517bf-b7f5-48bc-90d9-55b274939d26, lk-9c90e34e-76a2-4cab-befa-2a3105314825)

```text
ordernummer:
2. Opdrachtgever
ordernummer:
andere informatie:
3. Gegevens van het systeem tegen overvulling
model / type:
fabricagenummer toestel:
fabricagedatum (maand/jaar):
gebruikte constructiecode:
constructielocatie:
geldigheidsgebied:
chemische resistentie onderdelen:
gebruikstemperaturen (min/max in °C):
toegestane drukken (in bar of kPa):
verwachte levensduur (in jaar):
inzetbaarheid (waarschuwings- of beveiligingssysteem):
materialen uitvoering (delen in contact met vloeistof/dampen):
prestatieverklaring CE aanwezig (Declaration of Performance):
4. Dit systeem tegen overvulling is geproduceerd conform het prototypekeuringsverslag met nummer: ……………., afgeleverd door de bevoegde deskundige of milieudeskundige in de discipline houders voor gassen en gevaarlijke stoffen (naam en erkenningsnummer en eventueel naam controleorgaan)
originele aanvangsdatum prototypekeuring:
```

### flemish-vlarem-ii-1995 p-9f032c885f5f4c0eaf3a4c3f (cited by lk-27646243-d5eb-4155-8b0f-4cd90d9c5791, lk-33c517bf-b7f5-48bc-90d9-55b274939d26, lk-9c90e34e-76a2-4cab-befa-2a3105314825)

```text
originele einddatum prototypekeuring:
5. Wijzigingen/verlengingen/uitbreidingen van het geldigheidsgebied:
datum verlenging: van … tot …
geldigheidsgebied verlenging:
datum uitbreiding: van … tot …
geldigheidsgebied uitbreiding:
datum wijziging: van … tot …
geldigheidsgebied wijziging:
6. Met deze verklaring van conformiteit wordt bevestigd dat het systeem tegen overvulling, gebouwd en onderzocht in de werkplaats in … (adres), conform is met de volgende bepalingen van titel II van het VLAREM*:
- hoofdstuk 5.6;
- hoofdstuk 5.17;
- hoofdstuk 6.5;
- bijlage 5.17.7.
( *Schrap wat niet van toepassing is.)
De constructeur (met titel ondergetekende) De deskundige (handtekening)
Bijlagen: gebruikshandleiding met inbouw-, gebruiks- en onderhoudsaanwijzingen.
2.6. Overgangsbepalingen en uitzonderingen
Deze bijlage is van toepassing op systemen om overvulling te voorkomen, die gebouwd zijn vanaf 1 januari 2025.
Behoudens andersluidende bepalingen voldoen systemen om overvulling te voorkomen die vóór 1 januari 2025 gebouwd zijn, aan de bepalingen van bijlage 5.17.7, zoals van toepassing vóór 1 januari 2025.
Houders die gebouwd zijn vóór 1 januari 2025, met alleen een alarmfluit als systeem tegen overvulling, mogen verder ingezet worden tot en met 31 december 2027. Uiterlijk 1 januari 2028 is de alarmfluit vervangen door een systeem tegen overvulling conform deze bijlage.
```

### flemish-vlarem-ii-1995 p-9ed01e47fe7b27bb9dc23111 (context by lk-27646243-d5eb-4155-8b0f-4cd90d9c5791, lk-33c517bf-b7f5-48bc-90d9-55b274939d26, lk-9c90e34e-76a2-4cab-befa-2a3105314825)

```text
In afwijking van het vorige lid mogen particuliere stookolietanks met een inhoud van minder dan 5000 kilogram die gebouwd zijn vóór 1 januari 2025 verder gebruikmaken van louter een alarmfluit tot en met 31 december 2035.
Deze bijlage is van toepassing op nieuwe prototypekeuringen die uitgevoerd worden vanaf 1 januari 2025. Lopende prototypekeuringen worden aangepast conform de eisen van deze bijlage uiterlijk op 1 januari 2026.
3. KWS-afscheiders en andere opvangsystemen
3.1. Algemeen
Omdat zelfs met al die voorzorgsmaatregelen lekincidenten niet uit te sluiten zijn, voorziet de reglementering in specifieke maatregelen om eventuele lekken zo goed mogelijk op te vangen en te verzamelen. Het meest geschikte middel daarvoor is al de verlaadoperaties (vullen van de houders, vullen van de tankwagens en bevoorrading bij de verdeelpompen) alleen te laten plaatsvinden op een vloeistofdichte standplaats. De vloeistofdichtheid kan verkregen worden door een kunststoffolie, een kleilaag of een evenwaardige afdichting onder de rijvloer aan te brengen. Een evenwaardige afdichting kan ook verwezenlijkt worden door de voegen tussen de tegels van de rijvloer vloeistofdicht te maken of door gebruik te maken van vloeistofdichte beton, vloeistofdichte asfalt of vloeistofdichte resistente coating. In beide gevallen moet in de nodige hellingen of greppels worden voorzien, zodat alle gemorste vloeistoffen afvloeien naar een opvangsysteem.
De opgevangen vloeistoffen worden verwijderd overeenkomstig de reglementaire bepalingen, inzonderheid inzake de verwijdering van afvalstoffen.
Hemelwater dat op de vloeistofdichte vloeren terechtkomt, wordt via een koolwaterstofafscheider of een ander geschikt opvangsysteem geleid en gecontroleerd afgevoerd. Tijdens de verlading worden rechtstreekse verbindingen met de openbare riolering voor afvoer van hemelwater of met oppervlaktewater afgesloten. Een koolwaterstofafscheider kan daarbij ook beschouwd worden als een ‘opvangsysteem’, met doorgaans voldoende capaciteit bij zones met beperkt risico. Bij grotere risico’s (bijvoorbeeld vullen van de tankwagen) is een uitgebreider opvangsysteem aangewezen, zoals een calamiteitenopvang. Een koolwaterstofafscheider is ook niet geschikt in combinatie met schuimblussing. Daarvoor is een calamiteitenopvang aangewezen.
Een calamiteitenopvang kan de volledige tankinhoud van de tankwagen of -wagon (tijdelijk) opvangen, hetzij in een afgelegen opvangvoorziening die zich niet in de vul- en loszone bevindt, hetzij door de vul- en loszone zelf in te richten als voldoende grote vloeistofdichte opvangvoorziening.
De afgelegen opvangvoorziening is zo gedimensioneerd dat er geen overloop van vloeistof mogelijk is bij eventuele aankomst in de voorziening. De aanleg en de helling van de grond rondom de tankwagen of -wagon is zo dat lekkages van gevaarlijke of brandbare vloeistoffen alleen in de richting van de afgelegen opvangvoorziening geleid worden. Het traject van de accidentele stroom tussen de tankwagen of -wagon en de afgelegen opvangvoorziening kruist niet met een zone met open vuur en onderbreekt de toegangswegen tot de tanks niet.
Een andere manier om vloeistoffen op te vangen bij calamiteiten zoals een fatale tankbreuk is de vul- en loszone zelf in te richten als voldoende grote vloeistofdichte opvangvoorziening. Dat kan door rond de los- of laadplaats in de nodige hellingen te voorzien of door een put aan te brengen onder de verlaadplaats van de tankwagen. Dat systeem bespaart plaats en kan om die reden interessanter zijn dan de afgelegen opvangvoorziening. Daarbij moet er wel bijzondere aandacht zijn voor het brandrisico en het risico op ongewenste chemische reacties.
In beide gevallen van calamiteitenopvang moeten het ruimtebeslag en de kostprijs afgewogen worden tegen het risico dat de volledige inhoud van de tankwagen vrijkomt. Het risico kan worden beperkt door onder andere preventieve maatregelen. In bepaalde gevallen waarbij zeer frequent grote hoeveelheden verladen worden (bijvoorbeeld installaties voor het vullen van tankwagens of - wagons bij op- en overslagbedrijven), en afhankelijk van de gevaareigenschappen van het product, kan het nodig zijn in een calamiteitenopvang voor de volledige inhoud van de tankwagen of -wagon te voorzien.
Bij overdekte vul- en loszones, waar geen hemelwater op de vloeistofdichte pistes kan komen, kan de capaciteit van het opvangsysteem beperkt worden.
3.2. KWS-afscheiders
Met behoud van de toepassing van de bepalingen die opgenomen zijn in artikel 4.2.3.bis van dit besluit over de werking en het onderhoud van een koolwaterstofafscheider, en de bepalingen die opgenomen zijn in punt 52 of punt 53 van bijlage 5.3.2 bij dit besluit, gelden de onderstaande bepalingen voor KWS- afscheiders.
Een KWS-afscheider is vereist om te beletten dat met koolwaterstoffen verontreinigd hemelwater afgevoerd wordt. Bij lozing op oppervlaktewater is de koolwaterstofafscheider bovendien uitgerust met een coalescentiefilter of een gelijkwaardig systeem.
De KWS-afscheider voldoet aan de geldende Europese normen, onder andere qua nominale afmeting en inspecties. Alleen KWS-afscheiders die voorzien zijn van CE- markering, zijn toegelaten.
3.2.1 Nominale afmeting van een KWS-afscheider
Om de goede werking van de KWS-afscheider te kunnen garanderen, wordt die aangepast aan de situatie waarin de KWS-afscheider gebruikt wordt. Als die te klein wordt gebouwd, zal er een risico op vervuiling van oppervlaktewateren of de riolering bestaan. Om die reden wordt rekening gehouden met een aantal parameters bij de berekening van de noodzakelijke nominale afmeting, zoals de hoeveelheid regen, het debiet van het effluent, de densiteit van de koolwaterstoffen en de aanwezigheid van substanties die de afscheiding kunnen vertragen (bijvoorbeeld detergent van een carwash).
Een correcte berekening van de nominale afmeting en de klasse van de KWS- afscheider is vóór de installatie ervan beschikbaar.
3.2.2. Installatie van een KWS-afscheider
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-a950e93601835f29e927ff57 (context by lk-9c90e34e-76a2-4cab-befa-2a3105314825)

```text
ART 69. (vanaf 2025-01-01)
Bijlage 5.17.3 bij hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 19 januari 1999 en gewijzigd bij het besluit van de Vlaamse Regering van 18 maart 2016, wordt vervangen door de bijlage die als bijlage 2 bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-256b709a51b33a30e8f1e701 (cited by lk-9c90e34e-76a2-4cab-befa-2a3105314825)

```text
ART 70. (vanaf 2025-01-01)
Bijlage 5.17.7 bij hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 19 januari 1999 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 18 maart 2016, wordt vervangen door de bijlage die als bijlage 3 bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-a75eb364186f783cfa3ba105 (context by lk-9c90e34e-76a2-4cab-befa-2a3105314825)

```text
ART 71. (vanaf 2024-12-31)
In artikel 90 van het besluit van de Vlaamse Regering van 24 juni 2022 tot wijziging van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu, het besluit van de Vlaamse Regering van 19 juli 2013 tot regeling van de informatie-, preventie-, inperkings- en herstelplicht inzake milieuschade, het verzoek om maatregelen en de beroepsprocedure, het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, het besluit van de Vlaamse Regering van 3 mei 2019 tot wijziging van diverse besluiten inzake leefmilieu en landbouw wordt het jaartal “2025” vervangen door het jaartal “2027”.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-9277940993c007a797e02c9a (cited by lk-9c90e34e-76a2-4cab-befa-2a3105314825)

```text
ART 72. (vanaf 2025-01-01)
Dit besluit treedt in werking op 1 januari 2025, met uitzondering van artikel 71, dat in werking treedt op 31 december 2024.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-9c6e9421f3b3d5a7d74a6f7e (context by lk-9c90e34e-76a2-4cab-befa-2a3105314825)

```text
ART 73. (vanaf 2025-01-01)
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
BIJLAGE 1 (vanaf 2025-01-01)
Vervanging van bijlage 5.17.2 bij het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne
Bijlage 5.17.2. Bouw en controle van vaste houders
1. Algemeen
Als in deze bijlage wordt verwezen naar een deskundige, wordt hier specifiek bedoeld een bevoegde deskundige of een milieudeskundige in de discipline houders voor gassen en gevaarlijke stoffen die erkend is in de toepasselijke (deel)domeinen.
De controle op de bouw van in serie gebouwde houders mag beperkt worden tot één prototype per model.
Afzonderlijk gebouwde houders worden individueel gecontroleerd op de bouw. Dit betreft een ‘stukkeuring’.
De bouw en de controle op de bouw of prototypekeuring van alle vaste houders voor opslag van brandbare vloeistoffen en gevaarlijke vloeistoffen moeten gebeuren overeenkomstig de geldende Belgische of Europese normen of een andere code van goede praktijk, aanvaard door een deskundige.
De volgende bepalingen worden in elk geval beschouwd als code van goede praktijk in deze bijlage:
1° de toepasselijke bepalingen in de Belgische wetten, decreten en besluiten;
2° de geharmoniseerde Europese normen, uitgegeven door het CEN op verzoek van de Europese Commissie, die in België in NBN-normen omgezet zijn;
3° de Europese normen, uitgegeven door het CEN, die in België in NBN-normen omgezet zijn;
4° de door de ISO uitgegeven standaarden;
5° de Belgische normen, uitgegeven door het NBN;
6° de (technische) richtlijnen, uitgegeven door de Vlaamse Instelling voor Technologische Onderzoek (VITO);
7° de internationale codes van goede praktijk van Europese lidstaten (onder meer DIN en NF);
8° de internationale codes van goede praktijk van niet-Europese lidstaten (API, ASME);
9° de technische voorschriften, uitgegeven in het kader van productcertificatie (onder meer Benor, KIWA, DIBt);
```

