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
  "seconds": 12.8,
  "detail": "run by the remote factory executor at dd2fc10262920b7fcb78ae78549dd58ea8fb5b23"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.7,
  "detail": "run by the remote factory executor at dd2fc10262920b7fcb78ae78549dd58ea8fb5b23"
 }
]
```

## lk-15dbf51a-9b06-43b8-809e-5c39be5b0916

- inputSha256: `36a9827a41966a5d7bfc9613248510bffd189c06d8b53121862f804b107ca89c`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-73b71d22e5786f312ac47f5b (context), fps-employment-posting-sheet-pc124-en/p-b32d54becb6ec94b15037052 (cited), fps-employment-posting-sheet-pc124-en/p-534c6f8dde347c1aa9361eed (cited), fps-employment-posting-sheet-pc124-fr/p-1717f8aa7ed5e577ebda13dd (context), fps-employment-posting-sheet-pc124-fr/p-5d0869da185ecb95fbb67f2c (cited), fps-employment-posting-sheet-pc124-fr/p-fd9ff3f7b8a7be2851dc4f47 (cited), fps-employment-posting-sheet-pc124-en/p-e5329d98c176b1761ba1f84a (cited), fps-employment-posting-sheet-pc124-fr/p-4819fc22911347f3652fb298 (context), pc124-travel-cao-2019-binding-2020-09-06/p-64c733c503a868bb4f127292 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-954001785c527da755c820e5 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-d7f0a0db5d684e3ca911dec5 (cited), fps-employment-posting-sheet-pc124-en/p-46c8763cc0c3b461962e8f6d (cited), pc124-travel-cao-2019-binding-2020-09-06/p-e44829585be2fbef060941d4 (context), pc124-travel-cao-2019-binding-2020-09-06/p-49dfe9b21cff230147645817 (context), pc124-travel-cao-2019-binding-2020-09-06/p-f225974f6fee2172acb7043b (cited), pc124-travel-cao-2019-binding-2020-09-06/p-f0ca026f5264d89acb617943 (context), pc124-travel-cao-2019-binding-2020-09-06/p-8aa3cbef3ac35284d294b7b9 (context), pc124-travel-cao-2019-binding-2020-09-06/p-b89727b6d49ff2e7e3191202 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-07202676326dc00d245a7580 (context), fps-employment-posting-sheet-pc124-en/p-7ebbe87a3f17046b8c70091a (context), pc124-travel-cao-2019-binding-2020-09-06/p-4aea565dda6372420894a8dd (cited), pc124-travel-cao-2019-binding-2020-09-06/p-c40548867028329640005dea (cited), pc124-travel-cao-2019-binding-2020-09-06/p-cced9b5fcab7ed9996a0ea7d (cited), pc124-travel-cao-binding-2024-09-01/p-6891b8ffff0f71a68f016629 (context), pc124-travel-cao-binding-2024-09-01/p-c9161992e2d90cd627b15edb (cited), pc124-travel-cao-binding-2024-09-01/p-764f2e088b03c8b93b717d9d (context), pc124-travel-cao-2019-binding-2020-09-06/p-85a59317d3973ab6969be3e4 (context), pc124-travel-cao-binding-2024-09-01/p-ec08af7588c73f51f927e13e (cited), pc124-travel-cao-binding-2024-09-01/p-c35d901a488c4c48d9861cb4 (context), pc124-travel-cao-2019-binding-2020-09-06/p-b2e31b08ac953248532881dc (cited), pc124-travel-cao-2019-binding-2020-09-06/p-2ea7b7bdf00ece43f5a51340 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-a53255fc3d1bd0c39471a5c5 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-travel-cao-2019-binding-2020-09-06/p-395fa474b54ce7bd07c581f1 (context), pc124-travel-cao-binding-2024-09-01/p-bf5a564835d225cf78d2f020 (cited), pc124-travel-cao-binding-2024-09-01/p-e48e5738f9a37663b00c4bf9 (context), pc124-travel-cao-2019-binding-2020-09-06/p-8f1e22026bff8b2811e48e85 (context), pc124-travel-cao-2019-binding-2020-09-06/p-e039303bf87e4359f6a75525 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-15dbf51a-9b06-43b8-809e-5c39be5b0916","kind":"financial","title":"PC 124 mobility allowance (travel CLA 156421 art. 5 §§ 1-3): due for all kilometres if the actual daily total is at least 10 km; EUR 0.0870 per train-map km for train users; per-km table by daily distance for other means (EUR 0.0619 to 0.0868), from 1 December 2019","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-b32d54becb6ec94b15037052","quote":"§1. Provided that the actual total distance travelled per day is at least 10 km, the mobility"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-5d0869da185ecb95fbb67f2c","quote":"Art. 5. § 1er. Pour autant que la distance totale réelle parcourue par jour est d'au moins 10 kilomètres,"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-534c6f8dde347c1aa9361eed","quote":"0.0870 multiplied by the number of kilometres mentioned on the train map or on the SNCB website."},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-fd9ff3f7b8a7be2851dc4f47","quote":"égal à 0,0870 EUR multiplié par le nombre de kilomètres mentionné sur la carte-train ou sur le site web"},{"id":"e5","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-954001785c527da755c820e5","quote":"is het dagbedrag van de mobiliteitsvergoeding gelijk aan 0,0870 EUR vermenigvuldigd met het aantal kilometers vermeld op de treinkaart of op de website van de NMBS."},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e5329d98c176b1761ba1f84a","quote":"0 -59 km 0.0619 EUR"},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e5329d98c176b1761ba1f84a","quote":"260 km and + 0.0868 EUR"},{"id":"e8","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-d7f0a0db5d684e3ca911dec5","quote":"0 tot 59 km 0,0619 EUR"},{"id":"e9","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-d7f0a0db5d684e3ca911dec5","quote":"260 km en meer 0,0868 EUR"},{"id":"e10","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f225974f6fee2172acb7043b","quote":"Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019"},{"id":"e11","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-b89727b6d49ff2e7e3191202","quote":"Ze wordt aangevuld met een mobiliteitsvergoeding die de arbeider eveneens geniet wanneer hij zich verplaatst met een voertuig dat de werkgever ter beschikking stelt."},{"id":"e12","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-b89727b6d49ff2e7e3191202","quote":"genieten de arbeiders van een terugbetaling van de reiskosten zoals hierna bepaald voor de eventuele verplaatsing tussen hun woonplaats en de opstapplaats en van de mobiliteitsvergoeding over het ganse traject."},{"id":"e13","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-46c8763cc0c3b461962e8f6d","quote":"§4. By way of derogation from §3, the basic amounts of the mobility allowance for workers who, at the"},{"id":"e14","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-4aea565dda6372420894a8dd","quote":"In afwijking op §§ 3 en 4 heeft de arbeider die personeel naar en van de werkplaats vervoert, buiten de werkuren met een voertuig ter beschikking gesteld door de werkgever, gelet op de afstanden die moeten worden afgelegd en de bijzondere onkosten eigen aan de werkgever, recht ten titel van forfaitaire compensatie op een gecorrigeerde mobiliteitsvergoeding. Deze is gelijk aan 0,1579 EUR per werkelijk afgelegde kilometer vanaf de eerste kilometer. Bestaande onkostenvergoedingen die minstens gelijkwaardig zijn blijven van kracht."},{"id":"e15","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-c40548867028329640005dea","quote":"§ 6. De bestuurder die geen personeel vervoert en niet voldoet aan de voorwaarden bepaald in § 4, ontvangt de mobiliteitsvergoeding \"passagier\" zoals bepaald in § 3."},{"id":"e16","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-c9161992e2d90cd627b15edb","quote":"\"Art. 6. De arbeider die zich met de fiets verplaatst, ontvangt een fietsvergoeding in plaats van de terugbetaling van de reiskosten en de mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 van deze collectieve arbeidsovereenkomst."},{"id":"e17","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-64c733c503a868bb4f127292","quote":"Art. 5. § 1. Voor zover de werkelijke totale afstand die per dag wordt afgelegd minstens 10 kilometers bedraagt, is de mobiliteitsvergoeding verschuldigd voor alle werkelijk afgelegde kilometers."},{"id":"e18","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-ec08af7588c73f51f927e13e","quote":"Art. 6. Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2023."},{"id":"e19","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f225974f6fee2172acb7043b","quote":"Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019 en wordt gesloten voor onbepaalde duur, met dien verstande dat deze ten allen tijde kan worden aangepast aan de bepalingen van andere collectieve arbeidsovereenkomsten gesloten in het Paritair Comité voor het bouwbedrijf."},{"id":"e20","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-2ea7b7bdf00ece43f5a51340","quote":"6 SEPTEMBER 2020. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 30 september 2019, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de tegemoetkoming in de reiskosten"},{"id":"e21","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-b2e31b08ac953248532881dc","quote":"Inhoudstafel van 7 oktober 2020"},{"id":"e22","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e24","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-cced9b5fcab7ed9996a0ea7d","quote":"Art. 6. De arbeider die zich met de fiets verplaatst, ontvangt een fietsvergoeding in plaats van de terugbetaling van de reiskosten en de mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 van deze collectieve arbeidsovereenkomst."},{"id":"e25","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-bf5a564835d225cf78d2f020","quote":"Inhoudstafel van 7 januari 2025"},{"id":"e26","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-e039303bf87e4359f6a75525","quote":"De bepalingen van deze collectieve arbeidsovereenkomst betreffende de toekenning van een mobiliteitsvergoeding zijn eveneens van toepassing op de jongeren tewerkgesteld met een overeenkomst in een stelsel van duaal leren."}],"actor":{"text":"Employer of PC 124 manual workers, or of young people employed under a contract in a dual learning scheme (art. 1 of the agreement), travelling between home and work.","evidenceIds":["e1","e2","e17","e26"]},"action":{"text":"Must pay the mobility allowance for all kilometres actually travelled provided the actual total daily distance is at least 10 km.","evidenceIds":["e1","e2","e17"]},"conditions":[{"text":"The mobility allowance is also due when the worker travels in a vehicle the employer provides; in that case it is due over the whole journey (art. 2 § 2 of the 2019 agreement).","evidenceIds":["e11","e12"]},{"text":"The provisions on the mobility allowance also apply to young people employed under a contract in a dual learning scheme (art. 1, third paragraph, of the 2019 agreement). The text extends only the mobility allowance to them, not the reimbursement of travel costs.","evidenceIds":["e26"]}],"exceptions":[{"text":"Workers who at the employer's request travel alone to the site in a commercial vehicle and for whom collective transport is not possible (art. 5 § 4) get a separate, higher table instead of the § 3 table; recorded in lk-856f12eb-9588-4e49-8f52-cd65598edd15.","evidenceIds":["e13"]},{"text":"A worker who drives staff to and from the workplace outside working hours in an employer vehicle (art. 5 § 5, derogating from §§ 3 and 4) gets a corrected mobility allowance per kilometre from the first kilometre instead; its amount and effective date are recorded in lk-5c6e3d64-05e7-47b7-a494-1af97f74784c, lk-4da50b71-aa03-4c62-a61d-d3dfbc2ae778 and lk-4c0758e1-a6d5-407f-b86e-24cff272902b.","evidenceIds":["e14"]},{"text":"A driver who carries no staff and does not meet the § 4 conditions receives the 'passenger' allowance of § 3 (art. 5 § 6).","evidenceIds":["e15"]},{"text":"A worker who travels by bicycle receives a bicycle allowance instead of the travel-cost reimbursement and the mobility allowance of arts. 4 and 5 (art. 6 of the 2019 agreement; the same in art. 6 as replaced from 1 September 2023 by the agreement of 26 June 2023, 181686/CO/124, made binding by royal decree of 1 September 2024, Gazette of 7 January 2025, so generally binding from 7 January 2024); the bicycle amount is recorded in lk-1983b488-67dc-458e-af80-61a4e74a59df.","evidenceIds":["e16","e24","e18","e25","e22","e23"]}],"timing":[{"text":"The train rate (EUR 0.0870) and the § 3 table (EUR 0.0619-0.0868) come from the agreement of 30 September 2019 (156421/CO/124), in force 1 December 2019 and made binding by royal decree of 6 September 2020.","evidenceIds":["e10","e8","e9","e5"]},{"text":"Binding force: under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication. The royal decree of 6 September 2020 was published in the Gazette of 7 October 2020 and the agreement starts on 1 December 2019, less than a year earlier, so art. 5 §§ 1-3 binds all PC 124 employers and workers from 1 December 2019.","evidenceIds":["e20","e21","e10","e22","e23"]}],"quantities":[{"text":"Train: EUR 0.0870 x train-map kilometres per day.","evidenceIds":["e3","e4","e5"]},{"text":"Other means: per-km basic amount by total daily round-trip distance, from EUR 0.0619 (0-59 km) to EUR 0.0868 (260 km and more), multiplied by all kilometres.","evidenceIds":["e6","e7","e8","e9"]}],"limitations":["Split successor of lk-21f41c43-76ff-4ee5-8a24-c0c1b420383d (LR5 improvement 2026-12-11), keeping its art. 5 §§ 1-3 and art. 2 § 2 claims and their evidence; the binding text of art. 5 § 1 (royal decree of 6 September 2020, p-64c733c503a868bb4f127292) is added.","Sources: the binding text of the travel agreement of 30 September 2019 (royal decree of 6 September 2020) and the FPS Employment posting information sheet for joint committee 124 (EN and FR, latest modification 13/10/2026; official guidance, not law).","The same art. 5 §§ 1-3 rule is also recorded from the deposited agreement in lk-110377b1-8485-4e3d-a7bd-856be708a419; the two records are duplicate candidates for a later merge.","The agreement of 5 February 2026 (198496, binding force requested, not a binding instrument in the archive) does not amend art. 5; its values are not the default. Its deposited text (pc124-cao-2026-02-05-travel, arts. 3 and 6) adds to art. 1 that, from 1 January 2026, journeys to and from the place where planned winter training is given also give rise to the travel interventions, including this mobility allowance (see lk-3d1e5e0a-e48b-4dbd-bf2b-07c8f33c3a47); it also replaces art. 6 and the first paragraph of art. 10. Amounts may be replaced by later agreements; check the current text.","Current applicability is unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-21f41c43-76ff-4ee5-8a24-c0c1b420383d","evidenceIds":["e1","e8"],"note":"Atomic successor: art. 5 §§ 1-3 (10 km threshold, train rate, § 3 table) and the art. 2 § 2 employer-vehicle condition of the compound original."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-12-01","evidenceIds":["e10","e19"],"note":"Start date set by art. 12 § 1 of the agreement for art. 5 §§ 1-3 and art. 2; the archived agreement of 26 June 2023 changes only arts. 5 § 4, 6 and 10, from 1 September 2023, which concerns only the exceptions of this record."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2999ef4b-ec18-43e4-9771-f22ab0ab85e4

- inputSha256: `39769840c16b36cb2875d2a31c03b2933c4f12c89715eb77c7dfe1cd620208fc`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-d3080e58279770367262458f (context), employment-contracts-act-1978/p-1b253d1764db47c90e70bbce (cited), employment-contracts-act-1978/p-1480a7883b2375ca735b67a7 (context), employment-contracts-act-1978/p-9de24ea6979143c8b227761a (cited), employment-contracts-act-1978/p-d9c9e135144d2300a0293d37 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2999ef4b-ec18-43e4-9771-f22ab0ab85e4","kind":"financial","title":"Supplement on top of unemployment benefit for technical, weather and economic suspension: at least EUR 2 per day, paid by the employer unless a generally binding agreement charges the subsistence-security fund (a doubling without a training plan is enacted but not in force)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-1b253d1764db47c90e70bbce","quote":"De werkman heeft recht op een supplement bovenop de werkloosheidsuitkeringen wegens schorsing van de uitvoering van zijn overeenkomst"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-1b253d1764db47c90e70bbce","quote":"Het minimumbedrag van het supplement wordt bepaald op 2 euro per dag waarop hij niet heeft gewerkt in toepassing van dit artikel."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-1b253d1764db47c90e70bbce","quote":"De werkgever is ertoe gehouden dit supplement te betalen, tenzij de betaling daarvan door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst ten laste wordt gelegd van het Fonds voor Bestaanszekerheid."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-1b253d1764db47c90e70bbce","quote":"Dit supplement is eveneens verschuldigd in geval van toepassing van artikel 49 en artikel 50."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-1b253d1764db47c90e70bbce","quote":"De werkgever moet aan de werkman minstens het dubbele betalen van het minimumbedrag"},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-1b253d1764db47c90e70bbce","quote":"(4)<W 2012-12-27/06, art. 47, 077; Inwerkingtreding : onbepaald >"},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-1b253d1764db47c90e70bbce","quote":"(1)<W 2011-04-12/05, art. 9, 071; Inwerkingtreding : 01-01-2012>"},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-9de24ea6979143c8b227761a","quote":"(1)<Ingevoegd bij W 2012-12-27/06, art. 48, 077; Inwerkingtreding : onbepaald >"},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-1b253d1764db47c90e70bbce","quote":"De Koning kan, bij een in Ministerraad overlegd besluit, het minimumbedrag van het supplement bedoeld in het tweede lid verhogen."}],"actor":{"text":"Employer of manual workers suspended under arts. 49, 50 or 51.","evidenceIds":["e1","e4"]},"action":{"text":"Must pay a supplement per unworked day on top of unemployment benefit, unless a generally binding agreement charges the subsistence-security fund.","evidenceIds":["e1","e3","e4"]},"quantities":[{"text":"Minimum EUR 2 per day (the King may raise it).","evidenceIds":["e2","e9"]}],"limitations":["Research package rq-c40633f1c74f5c00fb08d289bf0d25dd; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","Art. 29, first paragraph (p-eca1716041c4fb19970a9bd4, context) grants the EUR 5 allowance per day covered by a temporary-unemployment benefit (index-linked, in force 1 January 2024) \"onverminderd\" the statutory or conventional supplements of art. 51, § 8, so both can be due for the same day (see lk-82b067c1-a315-410e-8251-29fd9f09288d). The art. 29 allowance has its own conditions, which do not apply to the supplement of art. 51, § 8: it is due from the first day only to a worker whose monthly wage does not exceed EUR 4,000 (an amount that art. 131 adjusts yearly, p-64839e5c2bc0c718cd0ff6dd); above that amount it is due only from the 27th day of temporary unemployment in the same year with the same employer, days of force majeure not counted; it is not due for force majeure. The employer does not pay it where a generally binding agreement charges it to the subsistence-security fund, or where a collective agreement guarantees the worker a percentage of the wage that is worth at least as much. For PC 124 the collective agreement of 5 February 2026 (199120/CO/124; in force 1 October 2025 to 30 September 2027; declared generally binding by the royal decree of 22 October 2026, archived as pc124-supplementary-unemployment-cao-binding-2026-10-22) arts. 13-14 has the payment bodies of Constructiv pay the art. 51 § 8 supplement (\"wettelijke vergoeding\"), included in the frost or construction allowance for card holders and for other workers up to 60 days per service year for economic, weather or technical unemployment; the employer pays it only for days for which Constructiv pays neither it nor a frost or construction allowance (art. 14 c; lk-9f43e14c-0c87-4a61-b94c-bbe1cb3eb8c7), and art. 15 lets Constructiv recover it from the employer above set thresholds (lk-4b347b4e-7760-4daf-8164-6a42cb0ef0c6). That royal decree was published in the Belgian Official Gazette of 12 November 2026, more than a year after 1 October 2025, so under art. 32 of the Act of 5 December 1968 the agreement is generally binding only from 12 November 2025 (see lk-829a947b-1d97-4472-94db-ac9edd53818f).","No executable rule; empty collections do not imply absence.","LR5 improvement 2026-12-10: the doubling of the supplement without a training plan is not law in force. That paragraph (Act of 27 December 2012, art. 47) and art. 51ter carry \"Inwerkingtreding : onbepaald\" in the consolidated text (e6, e8); the doubling was removed from the title and the exceptions and is recorded under legalValidity.transitional as enacted but not in force, entry into force unknown. The entry into force of 1 January 2012 of the EUR 2 rule was added with its footnote (e7). The open limitation on art. 29 and PC 124 was replaced with what the archived texts say."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2012-01-01","evidenceIds":["e7"],"note":"Art. 51 § 8, first to fifth paragraphs, inserted by the Act of 12 April 2011, art. 9 (footnote 1 of the consolidated text)."},"transitional":[{"text":"Enacted but not in force: the sixth paragraph of § 8 (Act of 27 December 2012, art. 47) would require the employer to pay at least double the minimum supplement for each unemployment day under arts. 49, 50 or 51 on which the worker had no right, from the employer, to the training of art. 51ter, second paragraph. Its entry into force is undetermined, as is that of art. 51ter itself (art. 48 of the same Act); entry into force is unknown and the doubling is not applicable law.","evidenceIds":["e5","e6","e8"]}],"verifiedOn":"2026-12-10"}}
```

## lk-2cdf4ec4-be1e-4497-9e14-5b5df6c1d955

- inputSha256: `d302b41b04eff3bf1e58287377a887d5126dd5bee4a59743ba765fafd4f77695`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-32c9c58e199dddc19d845599 (context), employment-contracts-act-1978/p-9a274f2adab4901f1697823c (cited), employment-contracts-act-1978/p-5790a50c273391848dfa73b1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2cdf4ec4-be1e-4497-9e14-5b5df6c1d955","kind":"obligation","title":"Leave for compelling reasons (at least ten working days a year) and care leave of up to five days for serious medical reasons","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-9a274f2adab4901f1697823c","quote":"De werknemer heeft het recht om van het werk afwezig te zijn om dwingende redenen."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-9a274f2adab4901f1697823c","quote":"De aldus vastgestelde duur van de afwezigheid bedraagt minstens tien arbeidsdagen per kalenderjaar."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-9a274f2adab4901f1697823c","quote":"gedurende maximaal vijf, al dan niet aaneensluitende, dagen per kalenderjaar"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-9a274f2adab4901f1697823c","quote":"Dit attest mag de medische reden zelf niet vermelden."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-9a274f2adab4901f1697823c","quote":"wordt aangerekend op het verlof om dwingende redenen bedoeld in paragraaf 1."},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-9a274f2adab4901f1697823c","quote":"en eindigt een maand na de opname ervan"},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-9a274f2adab4901f1697823c","quote":"stelt zijn werkgever hier vooraf van in kennis."},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-9a274f2adab4901f1697823c","quote":"De werknemer bezorgt de werkgever ter staving van zijn afwezigheid zo spoedig mogelijk een attest"},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-9a274f2adab4901f1697823c","quote":"<W 2022-10-07/08, art. 7, 104; Inwerkingtreding : 10-11-2022>"},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-9a274f2adab4901f1697823c","quote":"gedurende een periode die ingaat op het ogenblik van de kennisgeving aan de werkgever, en uiterlijk op de dag van de opname van dit zorgverlof, en eindigt een maand na de opname ervan, behalve om redenen die vreemd zijn aan de opname van het zorgverlof."},{"id":"e11","sourceId":"employment-contracts-act-1978","passageId":"p-9a274f2adab4901f1697823c","quote":"elke handeling van de werkgever na afloop van deze periode die ertoe strekt eenzijdig een einde te maken aan de arbeidsovereenkomst van de werknemer en waarvoor tijdens deze periode enige voorbereiding werd getroffen. Onder het treffen van enige voorbereiding wordt eveneens begrepen, het nemen van de ontslagbeslissing."},{"id":"e12","sourceId":"employment-contracts-act-1978","passageId":"p-9a274f2adab4901f1697823c","quote":"De werkgever dient te bewijzen dat zulke redenen voorhanden zijn. Op verzoek van de werknemer stelt de werkgever hem er schriftelijk van in kennis."},{"id":"e13","sourceId":"employment-contracts-act-1978","passageId":"p-9a274f2adab4901f1697823c","quote":"betaalt de werkgever aan de werknemer een forfaitaire vergoeding gelijk aan het brutoloon voor zes maanden, onverminderd de vergoedingen verschuldigd in geval van verbreking van de arbeidsovereenkomst."},{"id":"e14","sourceId":"employment-contracts-act-1978","passageId":"p-9a274f2adab4901f1697823c","quote":"elke persoon die samenwoont met de werknemer;"},{"id":"e15","sourceId":"employment-contracts-act-1978","passageId":"p-9a274f2adab4901f1697823c","quote":"de echtgenoot van de werknemer of de persoon met wie de werknemer wettelijk samenwoont"},{"id":"e16","sourceId":"employment-contracts-act-1978","passageId":"p-9a274f2adab4901f1697823c","quote":"alsook de bloedverwanten tot de eerste graad van de werknemer;"},{"id":"e17","sourceId":"employment-contracts-act-1978","passageId":"p-9a274f2adab4901f1697823c","quote":"dat in het kalenderjaar waarin het zorgverlof wordt opgenomen door de behandelend arts van het betrokken gezinslid of familielid is afgeleverd"}],"actor":{"text":"Employee.","evidenceIds":["e1"]},"action":{"text":"May be absent for compelling reasons as set by NAR agreement or royal decree; within that, up to five days a year of care leave for a household or family member with a serious medical reason, supported by a doctor's certificate that must not state the medical reason. During the protected period of care leave the employer may not act to end the contract unilaterally, except for reasons unrelated to the leave, which the employer must prove and, at the worker's request, state in writing.","evidenceIds":["e1","e3","e4","e5","e10","e12"]},"conditions":[{"text":"Care leave: prior notice to the employer and, as soon as possible, a certificate issued in the calendar year of the leave by the treating doctor of the person cared for.","evidenceIds":["e4","e7","e8","e17"]},{"text":"For care leave a household member is anyone living with the worker; a family member is the spouse or legally cohabiting partner, or a blood relative in the first degree.","evidenceIds":["e14","e15","e16"]}],"timing":[{"text":"Protection against dismissal for care leave from the notification to the employer, and at the latest from the day the leave is taken, until one month after it was taken. Ending the contract after that period counts as dismissal within it if any preparation, including the decision to dismiss, was made during it.","evidenceIds":["e6","e10","e11"]}],"quantities":[{"text":"At least 10 working days per year for compelling reasons; care leave max 5 days, counted against them.","evidenceIds":["e2","e3","e5"]},{"text":"Protection lump sum for care leave: six months' gross pay if there is no reason or the reason is not unrelated to the leave, on top of the indemnities for ending the contract.","evidenceIds":["e13","e10"]}],"limitations":["Research package rq-5a14abf0831c6c1f48774f3c820fd756; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","Pay during compelling-reason leave is set elsewhere (NAR CAO no. 45, not read). For Flie: store only the fact of a certificate, never a medical reason.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-10","evidenceIds":["e9"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 30bis. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-2faf3176-51fd-49de-aea1-860f1411fcf1

- inputSha256: `f164876f69f6a5b3f23d191d2a521cf54b459c057b464784eb446d162a9bc6af`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-9a274f2adab4901f1697823c (context), employment-contracts-act-1978/p-5790a50c273391848dfa73b1 (cited), employment-contracts-act-1978/p-2c0fc8ccebccaa5327cf0782 (cited), employment-contracts-act-1978/p-feb3ba863fa5dda3151d40d2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2faf3176-51fd-49de-aea1-860f1411fcf1","kind":"obligation","title":"Adoption leave: six weeks plus additional weeks phased in to 2027, written notice one month ahead, protection against dismissal","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"recht op een adoptieverlof gedurende een aaneengesloten periode van maximum zes weken"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"met vijf weken vanaf 1 januari 2027."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"moet dit verlof een aanvang nemen binnen twee maanden volgend op de inschrijving van het kind"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"dient zijn werkgever ten minste ��n maand v��r de opname van het verlof hiervan schriftelijk op de hoogte te brengen."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-2c0fc8ccebccaa5327cf0782","quote":"gedurende een periode die ingaat twee maanden v��r de opname van dit verlof en eindigt ��n maand na het einde ervan"},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-2c0fc8ccebccaa5327cf0782","quote":"wordt deze niet-hernieuwing geacht verband te houden met de opname van het adoptieverlof."},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"De maximumduur van het adoptieverlof wordt verdubbeld wanneer het kind getroffen is door een lichamelijke of geestelijke ongeschiktheid van ten minste 66 pct"},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"De maximumduur van het adoptieverlof wordt met twee weken per adoptieouder verlengd bij de gelijktijdige adoptie van meerdere minderjarige kinderen."},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-2c0fc8ccebccaa5327cf0782","quote":"zal de werkgever aan de werknemer een forfaitaire vergoeding betalen die gelijk is aan het brutoloon voor drie maanden."},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"Tijdens het adoptieverlof geniet de werknemer een uitkering, waarvan het bedrag wordt bepaald door de Koning, en die de werknemer wordt uitbetaald in het raam van de verzekering voor geneeskundige verzorging en uitkeringen."},{"id":"e11","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"Niettemin, in geval van een interlandelijke adoptie, kan het adoptieverlof al een aanvang nemen vanaf de dag na de goedkeuring van de beslissing door de bevoegde centrale autoriteit van de gemeenschap om het kind aan de adoptant toe te vertrouwen"},{"id":"e12","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"teneinde het kind op te halen in de Staat van herkomst met het oog op zijn daadwerkelijke onthaal in het gezin."},{"id":"e13","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"Het adoptieverlof van zes weken per adoptieouder wordt als volgt opgetrokken voor de adoptieouder of voor beide adoptieouders samen :\n1� met ��n week vanaf 1 januari 2019;\n2� met twee weken vanaf 1 januari 2021;\n3� met drie weken vanaf 1 januari 2023;\n4� met vier weken vanaf 1 januari 2025;\n5� met vijf weken vanaf 1 januari 2027."},{"id":"e14","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"Het tweede lid is enkel van toepassing op aanvragen gebeurd overeenkomstig paragraaf 3 vanaf de inwerkingtreding van de betrokken optrekking en voor zover het adoptieverlof ten vroegste aanvangt vanaf diezelfde datum van inwerkingtreding."},{"id":"e15","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"De Koning kan een vroegere datum van inwerkingtreding vastleggen voor het recht op de bijkomende weken"},{"id":"e16","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"Deze termijn kan in overeenstemming tussen de werkgever en de werknemer worden ingekort."},{"id":"e17","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"De Koning kan evenwel bepalen dat de werknemer voor een gedeelte van het adoptieverlof zijn recht op loon blijft behouden ten laste van de werkgever."},{"id":"e18","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"Indien de werknemer ervoor kiest om niet het toegestane maximum aantal weken adoptieverlof op te nemen, dient het verlof ten minste een week of een veelvoud van een week te bedragen."},{"id":"e19","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"De kennisgeving gebeurt door middel van een aangetekend schrijven of door overhandiging van een geschrift, waarvan het duplicaat voor ontvangst wordt ondertekend door de werkgever. De kennisgeving dient de begin- en einddatum van het adoptieverlof te vermelden."},{"id":"e20","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"dient uiterlijk op het ogenblik waarop het adoptieverlof ingaat, aan de werkgever de documenten te verstrekken ter staving van de gebeurtenis die het recht op adoptieverlof doet ontstaan."},{"id":"e21","sourceId":"employment-contracts-act-1978","passageId":"p-2c0fc8ccebccaa5327cf0782","quote":"moet de werkgever aan de werknemer een forfaitaire vergoeding betalen gelijk aan het [6 brutoloon voor zes maanden]6"},{"id":"e22","sourceId":"employment-contracts-act-1978","passageId":"p-2c0fc8ccebccaa5327cf0782","quote":"De werkgever dient te bewijzen dat de niet-hernieuwing van de betrokken arbeidsovereenkomst vreemd is aan de opname van het adoptieverlof."},{"id":"e23","sourceId":"employment-contracts-act-1978","passageId":"p-2c0fc8ccebccaa5327cf0782","quote":"behalve om redenen die vreemd zijn aan de opname van het adoptieverlof.\nDe werkgever dient te bewijzen dat zulke redenen voorhanden zijn."},{"id":"e24","sourceId":"employment-contracts-act-1978","passageId":"p-2c0fc8ccebccaa5327cf0782","quote":"Op verzoek van de werknemer stelt de werkgever hem schriftelijk in kennis van de redenen voor de niet-hernieuwing."},{"id":"e25","sourceId":"employment-contracts-act-1978","passageId":"p-2c0fc8ccebccaa5327cf0782","quote":"Voor de toepassing van deze paragraaf wordt de gebruiker van een uitzendkracht beschouwd als de werkgever."},{"id":"e26","sourceId":"employment-contracts-act-1978","passageId":"p-2c0fc8ccebccaa5327cf0782","quote":"onverminderd de vergoedingen verschuldigd in geval van verbreking van de arbeidsovereenkomst.\nDeze vergoeding mag evenwel niet worden samen genoten met andere vergoedingen die zijn bepaald in het kader van een bijzondere beschermingsprocedure tegen ontslag."}],"actor":{"text":"Employee welcoming a minor child through adoption.","evidenceIds":["e1"]},"action":{"text":"May take continuous adoption leave, notifying the employer in writing at least one month ahead (employer and employee may agree on a shorter period) with start and end dates. During the leave the worker receives a health-insurance benefit, except for any part for which the King keeps the right to wages at the employer's expense (art. 30ter, § 2; see the exception and the limitations). During the protected period the employer may not act to end the contract unilaterally, except for reasons unrelated to the leave, which the employer must prove.","evidenceIds":["e1","e4","e5","e10","e16","e17","e19","e23"]},"conditions":[{"text":"The notice is given by registered letter or by handing over a document whose duplicate the employer signs for receipt; at the latest when the leave starts, the worker gives the employer the documents proving the event that gives the right to the leave (art. 30ter, § 3).","evidenceIds":["e19","e20"]}],"exceptions":[{"text":"Non-renewal of a fixed-term or agency contract after notice is presumed linked to the leave; unless the employer proves that it is unrelated, the employer pays a lump sum of three months' gross pay, and the employer states the reasons in writing at the worker's request. For an agency worker the user undertaking counts as the employer for this rule (art. 30ter, § 5).","evidenceIds":["e6","e9","e22","e24","e25"]},{"text":"The benefit does not necessarily cover the whole leave: the King may decide that the worker keeps the right to wages for part of the leave at the employer's expense (art. 30ter, § 2, second paragraph).","evidenceIds":["e17"]}],"timing":[{"text":"Start within two months after the child's registration in the population or aliens register as part of the employee's family; protection from two months before until one month after the leave.","evidenceIds":["e3","e5"]},{"text":"Intercountry adoption: the leave may already start from the day after the competent central authority of the community approves the decision to entrust the child to the adopter, in order to collect the child in the State of origin.","evidenceIds":["e11","e12"]}],"quantities":[{"text":"Six weeks per adoptive parent, plus extra weeks for the adoptive parent or for both together (shared between them): one from 1 January 2019, two from 1 January 2021, three from 1 January 2023, four from 1 January 2025 and five from 1 January 2027; the maximum is doubled for a disabled child; +2 weeks per adoptive parent for the simultaneous adoption of several minor children.","evidenceIds":["e1","e2","e7","e8","e13"]},{"text":"Each increase applies only to requests made from its start date and only to leave that starts on or after that date; the fifth extra week therefore needs both a request and a start on or after 1 January 2027. The King may set an earlier start date for the second to fifth extra week.","evidenceIds":["e14","e15","e13"]},{"text":"A worker who does not take the maximum number of weeks takes at least one week or a multiple of a week.","evidenceIds":["e18"]},{"text":"Dismissal during the protected period without a reason unrelated to the leave: a lump sum of six months' gross pay, on top of the indemnities for ending the contract but not combined with those of another special dismissal protection (art. 30ter, § 4).","evidenceIds":["e21","e26"]}],"limitations":["Research package rq-5a14abf0831c6c1f48774f3c820fd756; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","Wages paid by the employer during the leave: reported by secondary sources, not verified in the archive: the FOD WASO page on adoption leave (read on its website on 24 December 2026) states that the worker keeps the normal wage at the employer's expense during the first three calendar days and that a health-insurance benefit is paid for the rest; it lists a royal decree of 21 September 2004 on that wage. That royal decree is not archived and was not read. An employer must therefore check this duty before treating the whole leave as paid by health insurance.","No executable rule; empty collections do not imply absence.","The doubling also applies on the medico-social scale criteria (at least 4 points in pillar 1 or 9 points in all three pillars), not only at 66% incapacity.","Whether a royal decree set an earlier start date for one of the extra weeks was not checked."]}
```

## lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455

- inputSha256: `5439980cffd69a015ed3e4c9b5871c156fc4321046a40eeb7b55257a608bc24f`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-e1017e5ec3e182a13291f2a7 (context), fps-employment-posting-sheet-pc124-en/p-afc637afbf97262feb9da9a2 (cited), fps-employment-posting-sheet-pc124-en/p-090af73db45f2aab30209eb4 (cited), fps-employment-posting-sheet-pc124-en/p-0c1e7e265e534f349cc5da8d (context), pc124-cao-2014-06-12-working-time-organisation/p-4b41ac51315f844bc06b6c5e (context), pc124-cao-2014-06-12-working-time-organisation/p-5bedb022b48629b69219fe68 (cited), pc124-cao-2014-06-12-working-time-organisation/p-3ba6f49fd6a07bba27b9ac7d (cited), pc124-cao-2014-06-12-working-time-organisation/p-d447cf6b7daa9813f1402742 (context), pc124-cao-2014-06-12-working-time-organisation/p-62e7e8e2ccfe2933185c0027 (context), pc124-cao-2014-06-12-working-time-organisation/p-8f9a966615213d70d76ebe81 (cited), pc124-cao-2014-06-12-working-time-organisation/p-049878b4abf79434a42911b9 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-fdecc95ae80dc6e03d970048 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-ad8134cffde1053909ca2b1b (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-c5fa099f2a7970b464f2ce6b (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-cf7e33d11324c9a35fd44088 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-5149cec3fcd17412981dd2ce (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-3550dab3ca1ccd0acbd60be7 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-f193eaf0f2bf28465df842aa (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-78c6857f57648896d8929002 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-7608da496ba98b97c7b804da (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-901c244c7e09e0ba09998904 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-591fc85f3c2105a6185b3e34 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), labour-act-1971/p-e680b244339027f674172ea0 (context), labour-act-1971/p-121770d601780853e9c32a7a (cited), labour-act-1971/p-b1b2620b0375fa0dd3c87764 (context), royal-decree-213-1983/p-14076ff1293f4eedae72d238 (context), royal-decree-213-1983/p-20dca576856104e5d0c74265 (cited), royal-decree-213-1983/p-e9fbc1d0454f447ff2b0bcef (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455","kind":"exception","title":"PC 124 overtime opt-out quota (CLA 123050 art. 5 § 2): hours worked under art. 7 of royal decree no. 213 are outside the 91-hour (143 with accession) quota of hours the worker may choose not to recover; if the worker also exceeds the limits under Labour Act art. 25 or 26 § 1, 3°, the opt-out maximum is 180 hours a year; the worker chooses freely","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-afc637afbf97262feb9da9a2","quote":"and / or the number of hours for which the worker may choose to opt out of compensatory rest from"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-090af73db45f2aab30209eb4","quote":"worker may choose to opt out of compensatory rest, the hours based on Art. 7 of the R.D.No. 213 of"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-090af73db45f2aab30209eb4","quote":"or hours for which the blue collar worker may choose to opt out of compensatory rest amounts to a"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-090af73db45f2aab30209eb4","quote":"The worker is free to opt out or not for these hours."},{"id":"e5","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-5bedb022b48629b69219fe68","quote":"§ 2. Ne sont pas comprises dans ce maximum de"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-5bedb022b48629b69219fe68","quote":"récupérer, les heures fondées sur l'article 7 de"},{"id":"e7","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-5bedb022b48629b69219fe68","quote":"récupérer est égal à 180 heures maximum par"},{"id":"e8","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-5bedb022b48629b69219fe68","quote":"L'ouvrier garde la liberté du choix pour la récupéra"},{"id":"e9","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-5bedb022b48629b69219fe68","quote":"La délégation syndicale a la compétence"},{"id":"e10","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-3ba6f49fd6a07bba27b9ac7d","quote":"choix de l'ouvrier n'est pas respectée."},{"id":"e11","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-8f9a966615213d70d76ebe81","quote":"onbepaalde duur. Ze treedt in werking op 1 januari durée indéterminée. Elle entre en vigueur le\n2014. Zij kan door één der partijen worden 1er janvier 2014. Elle peut être dénoncée par l'une"},{"id":"e12","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-ad8134cffde1053909ca2b1b","quote":"§ 2. Zijn niet begrepen in dit maximum van 91 uur (143 uur in geval van toetreding) per jaar waarvoor de arbeider kan kiezen om af te zien van inhaalrust, de uren gebaseerd op artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983."},{"id":"e13","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-ad8134cffde1053909ca2b1b","quote":"bedraagt het aantal uren waarvoor de arbeider kan kiezen om af te zien van inhaalrust maximaal 180 uur per jaar."},{"id":"e14","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-5149cec3fcd17412981dd2ce","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014"},{"id":"e15","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-3550dab3ca1ccd0acbd60be7","quote":"Gegeven te Brussel, 10 april 2015."},{"id":"e16","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-3550dab3ca1ccd0acbd60be7","quote":"(Overeenkomst geregistreerd op 19 augustus 2014 onder het nummer 123050/CO/124)"},{"id":"e17","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-7608da496ba98b97c7b804da","quote":"Ze treedt in werking op 1 januari 2014."},{"id":"e18","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-591fc85f3c2105a6185b3e34","quote":"Inhoudstafel van 6 mei 2015"},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e21","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"De werknemer moet deze vraag gesteld hebben nog voor de betaalperiode gedurende welke de prestaties werden verricht, verlopen is."},{"id":"e22","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"Naar keuze van de arbeider voor het einde van de betaalperiode waarin deze uren worden gepresteerd, kunnen inhaalrustdagen toegekend worden of kan een loontoeslag van 20 % per bijkomend uur toegekend worden."},{"id":"e23","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"Bij ontstentenis van de in het vorige lid bedoelde keuze vóór het einde van de betaalperiode, worden inhaalrustdagen toegekend."},{"id":"e24","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"Naar keuze van de arbeider voor het einde van de betaalperiode waarin deze uren op zaterdag werden gepresteerd, kunnen inhaalrustdagen toegekend worden."}],"actor":{"text":"PC 124 employers and their manual workers who work overtime.","evidenceIds":["e1","e5"]},"action":{"text":"Hours worked under art. 7 of royal decree no. 213 of 26 September 1983 are not counted in the maximum of 91 hours (143 hours with accession) a year for which the worker may choose not to take compensatory rest; where the company uses art. 7 of royal decree no. 213 and the worker also exceeds the normal working-time limits under Labour Act art. 25 and/or 26 § 1, 3°, the number of hours for which the worker may choose not to take compensatory rest is at most 180 a year.","evidenceIds":["e2","e3","e5","e6","e7","e12","e13"]},"conditions":[{"text":"The worker keeps the free choice whether or not to recover these hours, but must make the choice in time (see the next condition); the union delegation may intervene with the employer if that free choice is not respected.","evidenceIds":["e4","e8","e9","e10","e21","e22","e23"]},{"text":"Time limit of the choice: for overtime under Labour Act art. 25 or 26 § 1, 3° the worker must have asked not to recover the hours before the end of the pay period in which they were worked (art. 26bis § 2bis, second paragraph). For hours under art. 7 § 1 of royal decree no. 213 the worker chooses between catch-up rest days and a pay supplement of 20% per hour before the end of the pay period in which the hours were worked; without a choice in time, catch-up rest days are granted. For Saturday hours under art. 7 § 2 the choice for catch-up rest days is also made before the end of the pay period.","evidenceIds":["e21","e22","e23","e24"]}],"timing":[{"text":"Binding force: the agreement (123050/CO/124) is in force from 1 January 2014 and was made generally binding by the royal decree of 10 April 2015 (Gazette of 6 May 2015), whose annex reproduces art. 5 § 2. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication, so the agreement is generally binding from 6 May 2014.","evidenceIds":["e14","e15","e16","e12","e13","e17","e18","e19","e20"]}],"quantities":[{"text":"Opt-out quota 91 hours a year (143 with accession); combined maximum 180 hours a year.","evidenceIds":["e1","e3","e5","e7","e12","e13"]}],"limitations":["Sources: deposited bilingual CLA of 12 June 2014 (123050/CO/124, pc124-cao-2014-06-12-working-time-organisation, in force 1 January 2014 per its art. 14 § 1), the royal decree of 10 April 2015 declaring it generally binding (pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10, Gazette of 6 May 2015, with the agreement as annex) and the FPS Employment posting sheet for joint committee 124, English version (guidance, INSTRUCTION). Later amendments to arts. 5 and 6 were not found in the archived PC 124 texts but are not certified absent.","The same rule is also recorded from the deposited CLA in lk-6c05e5c3-b61b-4f1a-b156-03d38f59fb8d; the raising from 91 to 143 hours through accession is covered by lk-0a960278-e03e-40bf-b1be-f538ef987416 and lk-980fb672-e4d9-44be-a863-e2d8476f7a6a. The other conditions of royal decree no. 213 art. 7 (such as the 180-hour ceiling, the limit per day, the agreement of the union delegation and the Saturday rules) are not set out here. The statutory quota of Labour Act art. 26bis § 2bis is recorded in lk-55db2d4e-9368-4791-8cbd-e0f22d61e444.","LR5 improvement 2026-12-11: split from the compound record lk-4d22b522-2a7a-45d4-8a9f-dbdce2109910, which joined this rule (art. 5 § 2) with the one-year catch-up period of art. 6 (now lk-f3badd61-a25b-4f29-967c-11da79a2c61d). The catch-up period is the reference period for recovering exceedances, not a timing element of this exception. The deposited CLA 123050 is cited, including the union delegation's competence to intervene (art. 5 § 2, last sentence).","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4d22b522-2a7a-45d4-8a9f-dbdce2109910","evidenceIds":["e5"],"note":"Atomic successor: CLA 123050 art. 5 § 2 (hours under royal decree no. 213 art. 7 outside the opt-out quota; 180-hour combined maximum)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e11"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 26."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4d60d02c-ea56-4d10-9be1-272747582804

- inputSha256: `f084aa539c5a77f32a2502e495739acd5544febc27cae167a4f11332ee5e70cc`
- dependencyDigests: `{}`
- passages: circular-2018-c-73-withholding-exemption-construction-shift-work/p-e3caac336d74bbadc9ab94ee (context), circular-2018-c-73-withholding-exemption-construction-shift-work/p-d113a8a680a544027efd127c (cited), circular-2018-c-73-withholding-exemption-construction-shift-work/p-32c278e0d843876193942920 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-ce097341ea082053a3bf2941 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-02e85e75801debc8b585ae98 (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-b67d898f4f815b63f2a0f7e1 (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-1e99ee0d9dc452a2e83c011f (context), vat-code-art-19/p-39f9713f2bfdd74a3d68b41c (context), vat-code-art-19/p-d540ce2de54f8ddd36a33007 (cited), vat-code-art-19/p-9a19d8caee7feac6d57601db (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4d60d02c-ea56-4d10-9be1-272747582804","kind":"definition","title":"Works in immovable property for the construction team-work withholding exemption","actor":{"text":"Employer assessing whether a team's activity qualifies.","evidenceIds":["e3"]},"action":{"text":"Works in immovable property are the works in article 20, para. 2, of VAT Royal Decree no. 1: building, converting, finishing, fitting out, repairing, maintaining, cleaning and demolishing immovable property by nature (and incorporating movable goods so they become immovable), certain supply-and-fix operations (central heating or air conditioning, sanitary installations, electrical installations except lighting appliances and lamps, bell, alarm and house-telephone systems, kitchen and bathroom fittings, external shutters, wall and floor coverings) and related works, plus making staff available for such works.","evidenceIds":["e1","e2","e3","e6","e7","e8","e9","e10"]},"conditions":[{"text":"Per circular 2020/C/38, the notion is the same as in article 400, first paragraph, 1°, a, WIB 92 (withholding on invoices / registered contractors context), with administrative commentary 400/5 to 19 and 400/22 to 26.","evidenceIds":["e4"]}],"exceptions":[{"text":"Per circular 2020/C/38, FAQ 6 (guidance, not law): intellectual study and control work (architect, surveyor, engineer, estimator, safety coordinator, site or project leader) preparing or coordinating works is not works in immovable property.","evidenceIds":["e5"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","FOD Financien circulars 2018/C/73 (11.06.2018) and 2020/C/38 (02.03.2020) are administrative guidance (FisconetPlus), not law; they bind the administration's interpretation only and do not bind courts. The operative rule is article 275/5 WIB 92 (extracted as 'Artikel 2755'), as inserted by article 74 of the law of 26.03.2018 and amended by article 5 of the law of 28.04.2019; Cross-check 2026-12-08: FisconetPlus consolidated versions of art. 275/5 for income 2026 and income 2027 are now archived (income-tax-code-art-275-5-income-2026, income-tax-code-art-275-5-income-2027; see the consolidated-text cross-check below); the authentic Belgian Official Gazette texts of the 2018 and 2019 amending acts are still not archived.","Cross-check 2026-12-08: vat-royal-decree-1-art-20 (FisconetPlus, current text from 1 January 2024), § 2 (p-832fa2b5680f41fcc33433a2), refers to all work in immovable property within art. 19, § 2, of the VAT Code and lists the assimilated supply-and-fix operations (heating or air conditioning, sanitary, electrical except lighting appliances and lamps, bell, fire and burglar alarm and intercom, kitchen and bathroom fittings, external shutters, wall and floor coverings, their attaching, repair, maintenance and cleaning) and the provision of staff for such work, consistent with the circulars. Art. 19, § 2, VAT Code is archived (vat-code-art-19, p-d540ce2de54f8ddd36a33007) and gives the same definition; art. 400 WIB 92 is not archived. Current force not certified.","Exclusion of site and project leaders affects whether supervisors count as team members performing works; verify with the authentic sources.","Cross-check 2026-12-08: consolidated art. 275/5 WIB 92 is now archived in two FisconetPlus versions (administrative publication, not the authentic Gazette text): income-tax-code-art-275-5-income-2026 (indexed amounts for income 2026; § 5 at p-8e67ee0e9ea68f8ac2f18d59) and income-tax-code-art-275-5-income-2027 (version with the paragraphs in force from 1 January 2027; § 5 at p-42491392f68060728172f5e4). In both, § 5 treats as undertakings where shift work is performed those that owe the withholding tax under art. 270, first paragraph, 1°, withhold it in full, work in one or more teams of at least two persons (students under title VII of the Act of 3 July 1978 and alternating-training learners not counted) doing the same or complementary work in content and extent, carry out works within art. 20, § 2, of VAT royal decree no. 1 that, where art. 30bis of the Act of 27 June 1969 applies, were declared to RSZ, and pay the team members a gross hourly wage, before personal social security contribution, of at least the § 5 amount, which is deemed a shift premium. The exemption is 18 pct. of the total taxable remuneration of the workers concerned, applies only to remuneration of workers doing team works in immovable property on location, and only where those workers spend at least one third of their working time in the month on such work; it cannot be granted where another art. 275/5 exemption is applied to the same remuneration. The hourly amount reads EUR 17.64 (indexed amount) in the income 2026 version and EUR 13.75 (base amount) in the income 2027 version; it is linked to the smoothed health index of September 2017 (103.42) and adjusted each 1 January, and the King may raise it by at most 10 pct. at a time, subject to confirmation by law. The circulars' EUR 13.75 (2018), 13.99 (2019) and 14.19 (2020) and their 18 pct. match this base amount and percentage; the indexed amount for income 2027 is not in the archive. The income 2027 version adds (Programme Act 2026 arts. 24 and 33) that the amount not paid over, which may in no case exceed the withholding tax withheld on the remuneration of the workers concerned, is reduced in proportion to the correction factor of art. 275/0/2. The Act of 21 December 2022 is now archived: various-fiscal-provisions-act-2022-12-21 art. 30, 4° (p-ccf12a835df92647c7290ca6) only requires agencies to obtain the user's agreement 'in the manner set by the King' and does not change the § 5 percentage or amount. Current force not certified.","Cross-check 2026-12-08: fisconet-commentary-art-275-5-cit92 (p-69b9488db2595cacb49b38c4) lists Constitutional Court judgment 74/2026 of 18.06.2026, now archived as constitutional-court-2026-074: on a preliminary question from the Antwerp Court of Appeal about art. 275/5, § 2, 1°, as applicable for assessment year 2018 (classic shift work), it holds that requiring successive teams to follow each other in the course of the day does not breach arts. 10, 11 and 172 of the Constitution (dictum, p-db0e40337a33c3a3feff89d4). Searches of the judgment for 'onroerende staat' and 'bouw' found nothing on § 5 construction team work, which in the consolidated text speaks of 'one or more teams' and has no succession requirement. The Antwerp Court of Appeal judgments of 06.05.2025 (2023/AR/1570, 1572 and 1573) on the exemption for works in immovable property remain not archived; their effect on the administrative reading is not established.","Cross-check 2026-12-08: consolidated § 5 (income-tax-code-art-275-5-income-2026, p-8e67ee0e9ea68f8ac2f18d59; same in the income 2027 version) refers to works within art. 20, § 2, of VAT royal decree no. 1 and adds that, where art. 30bis of the Act of 27 June 1969 applies, the works must have been declared to RSZ under that article. Whether a given site was declared is a fact for the employer; Flie's site records do not establish it. Current force not certified.","Cross-check 2026-12-08 (guidance, not law): fin-overtime-immovable-works-page (FOD Financiën FAQ on the overtime withholding exemption for employers carrying out works in immovable property, undated) defines works in immovable property for that overtime measure in the same terms as the circulars and VAT royal decree no. 1, art. 20, § 2 (building, converting, finishing, fitting out, repairing, maintaining, cleaning and demolishing, plus the assimilated supply-and-fix operations), adds that in a broad sense landscaping, forestry, laying and cleaning sewers, road building and chimney sweeping count, and refers to the VAT rules for a fuller list (p-381566e7501ccbc7225ed527). It concerns the overtime exemption (130 plus 50 hours), not art. 275/5, § 5, and does not mention team work. Current force not certified.","Cross-check 2026-12-09: the declaration condition in the consolidated § 5 noted above was added by labour-charges-reduction-act-2022-03-28 (Act of 28 March 2022 lowering charges on labour, archived Justel text) art. 10, 7° (p-8ee59ea2849ecd2a10535bf0), applicable to remuneration paid or granted from 1 April 2022 (art. 11, p-2f063f58156e46bcdaf8b45b); the act does not change the reference to art. 20, § 2, of VAT royal decree no. 1. Current force not certified.","Cross-check 2026-12-09: this answers in part the statement above that the 2018 and 2019 amending acts are not archived: both are now archived as Justel texts (consolidated database, text updated by Justel); the authentic Gazette images are still not archived. economic-growth-social-cohesion-act-2018-03-26 (Act of 26 March 2018, published 30 March 2018, p-6b5533515547a569f75a1064) art. 74, 4° (p-2a1735492197e926af86c112) added § 5 to art. 275/5 WIB 92 in its first form: undertakings working in one or more teams of at least two persons doing the same or complementary work in content and extent, for works within art. 20, § 2, of VAT royal decree no. 1; a gross hourly wage of at least EUR 13.75 assimilated to a shift premium, indexed yearly under art. 178, § 4; an exemption of 3 pct. of the total taxable remuneration of all workers concerned, 6 pct. from 1 January 2019 and 18 pct. from 1 January 2020; only for the taxable remuneration of workers doing team works in immovable property on location, determined under art. 31, second paragraph, 1° and 2°, shift premiums included but premiums, holiday pay, end-of-year bonus and arrears excluded; and recognised temporary work agencies assimilated to the user undertakings without further condition. Its art. 75 (p-3e5318dd317914cb8317a67e) applies that chapter to remuneration paid or granted from 1 January 2018. various-tax-provisions-act-2019-04-28 (Act of 28 April 2019, published 6 May 2019, p-2931da5a3843555110e48b38) art. 5, 6° to 11° (p-4fad49bc37918d611a6e22f7, p-0c953f93306c3908c6670e80) leaves students and alternating-training learners out of the team count, adds the indent requiring a gross hourly wage, before personal social security contribution, of at least EUR 13.75, rewrites the second paragraph on the deemed shift premium, links the amount to the smoothed health index of September 2017 (103.42) adjusted each 1 January, and lets the King raise it by at most 10 pct. at a time, the decree lapsing if not confirmed by law within twelve months; its art. 7 (p-95f24975b37324cb2eb091f1, p-7b184f43cf9283808e2336ab) applies art. 5, 5° to 9°, to remuneration paid or granted from 1 January 2018 (and art. 4 and art. 5, 1° to 4°, which concern art. 275/1 and § 2 of art. 275/5, from 1 January 2017; art. 7 gives no earlier date for art. 5, 10° and 11°, the King's power to raise the amount). Neither act contains the RSZ-declaration condition, the agency proof and user's-agreement conditions or the bar on applying another art. 275/5 exemption to the same remuneration, and neither puts a one-third norm of its own in § 5; these appear only in later versions. The 2018 § 5 does set 'de vrijstelling bedoeld in paragraaf 1' at 3 pct., and art. 74, 3° amends § 1, fourth paragraph ('wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die'), the paragraph that holds the one-third norm in the 2022 replacement of § 1 (labour-charges-reduction-act-2022-03-28, p-943f579cb25197a054d3a7a0). The version of § 1 for remuneration from 1 January 2018 (income-tax-code-art-275-5-historical, FisconetPlus administrative publication, p-de48088fafd7c76cc789f292, p-c4950aafd65aada4a1129a34) already holds the norm in its fourth paragraph ('tenminste een derde van hun arbeidstijd in ploegen- of nachtarbeid'). That is consistent with the circulars' reading that the § 1 norm applied to construction team work from 2018. The one-third paragraph of § 5 itself was inserted by art. 50, 4° of the Act of 20 November 2022 (tax-financial-provisions-act-2022-11-20, p-0aa0eaf49c8a3796dbdc04f4), published on 30 November 2022 and in force on 10 December 2022 (Justel header, p-5fc6eecc39d4fc0066e4fe66; the FisconetPlus note gives the same date, income-tax-code-art-275-5-income-2022, p-b6a18067a114c33bf0161af8). The archived Act of 28 March 2022 (art. 10, 7° to 9°) accounts for the other three items. Before 10 December 2022 circular 2021/C/99 applied the norm to § 5 on the basis of circular 2020/C/38 (guidance). The 'wet van 2 mei 2019' that the Act of 28 March 2022 names as the last amendment of art. 275/5 is a different act: various-tax-provisions-act-2019-05-02 (published 15 May 2019, p-d129f24acb3f24d0fe739ce5) art. 16 (p-f03f8dc0b5c26ac55cb7b962) only replaces 'règlement de travail' by 'régime de travail' in the French text of § 2, 2°, and does not touch § 5. Current force not certified.","Register entries: 'Employment, PC 124 and mobility' applies because this is a payroll withholding-tax measure that depends on wages and hours worked on site; the entry 'Invoice withholding and joint liability' concerns withholding on payments to contractors, a different mechanism.","LR5 improvement 2026-12-10: the exclusion of intellectual study and control work is labelled as circular guidance (FAQ 6); it is not in art. 20, § 2, of VAT royal decree no. 1 as quoted."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"circular-2018-c-73-withholding-exemption-construction-shift-work","passageId":"p-d113a8a680a544027efd127c","quote":"het bouwen, het verbouwen, het afwerken, het inrichten, het herstellen, het onderhouden, het reinigen en het afbreken, geheel of ten dele, van een uit zijn aard onroerend goed"},{"id":"e2","sourceId":"circular-2018-c-73-withholding-exemption-construction-shift-work","passageId":"p-d113a8a680a544027efd127c","quote":"Wordt eveneens beoogd, de terbeschikkingstelling van personeel met het oog op het verrichten van werken in onroerende staat of van handelingen bedoeld in a., b. of c. hierboven."},{"id":"e3","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-02e85e75801debc8b585ae98","quote":"Dit zijn de werken bedoeld in artikel 20, § 2, van het koninklijk besluit nr. 1 van 29.12.1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde, zijnde:"},{"id":"e4","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-02e85e75801debc8b585ae98","quote":"Het begrip 'werken in onroerende staat' zoals opgenomen in artikel 2755, § 5, WIB 92, is hetzelfde als het begrip opgenomen in artikel 400, eerste lid, 1°, a, WIB 92."},{"id":"e5","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-b67d898f4f815b63f2a0f7e1","quote":"De studie- en controlewerkzaamheden uitgeoefend door, bijvoorbeeld, een architect, een landmeter, een ingenieur, een calculator, een veiligheidscoördinator, een werf- of projectleider … met het oog op de voorbereiding of de coördinatie van werken in onroerende staat zijn geen 'werken in onroerende staat'."},{"id":"e6","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-02e85e75801debc8b585ae98","quote":"a. iedere handeling die tot voorwerp heeft zowel de levering als de aanhechting aan een gebouw:"},{"id":"e7","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-02e85e75801debc8b585ae98","quote":"een elektrische installatie van een gebouw, met uitzondering van toestellen voor de verlichting en van lampen;"},{"id":"e8","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-02e85e75801debc8b585ae98","quote":"van een elektrische belinstallatie, van brandalarmtoestellen, van alarmtoestellen tegen diefstal en van een huistelefoon;"},{"id":"e9","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-02e85e75801debc8b585ae98","quote":"een installatie voor centrale verwarming of airconditioning"},{"id":"e10","sourceId":"vat-code-art-19","passageId":"p-d540ce2de54f8ddd36a33007","quote":"Voor de toepassing van dit Wetboek wordt verstaan onder werk in onroerende staat het bouwen, het verbouwen, het afwerken, het inrichten, het herstellen, het onderhouden, het reinigen en het afbreken, geheel of ten dele, van een uit zijn aard onroerend goed, en de handeling die erin bestaat een roerend goed te leveren en het meteen op zodanige wijze aan te brengen aan een onroerend goed dat het onroerend uit zijn aard wordt."}]}
```

## lk-6b343ada-a1a7-4358-a523-7771fcde12ce

- inputSha256: `9d7522e77c6b3bf8bee608b93609d64cb50233821b2d6f6462e37ddec0d99050`
- dependencyDigests: `{}`
- passages: fps-employment-basic-safety-training-faq/p-ec4e8b4b30131682289aa920 (context), fps-employment-basic-safety-training-faq/p-223d637d5d15c786492c3bd4 (cited), fps-employment-basic-safety-training-faq/p-e9d7c3fb6bc2bdf89ba641e1 (cited), fps-employment-basic-safety-training-faq/p-f4083470bc92a996ea21bec1 (cited), fps-employment-basic-safety-training-faq/p-f9c63edca8bf0522ed2c58ea (context), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-919cede66e6cf5a677f21423 (cited), royal-decree-2001-01-25/p-c991d05c6ff8dd53b9f60246 (context), royal-decree-2001-01-25/p-7d9f59110285e28a51b491d7 (context), royal-decree-2001-01-25/p-17981b81b30bf843149fd866 (cited), royal-decree-2001-01-25/p-33cb258f1f8e074dfe7b2d65 (context), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-224633bbed8d3ab9f5692e2f (context), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-5564e5bcf0aaf1a7edf03b8c (cited), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-19d76d8d6c7e89ed79ec3554 (cited), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-2508c7e43975513fcf6270e4 (context), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-9afaa515fc4c689bd0e3cc7a (cited), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-4ff111a395ef8108b12423c4 (context), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-2041d9f2eef38fbfa6259bbb (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6b343ada-a1a7-4358-a523-7771fcde12ce","kind":"obligation","title":"Basic safety training FAQ (guidance, not law): job students are workers and must follow the training (in PC 124, students employed on Saturday within 5 working days); a school VCA training or a curriculum meeting the objectives can exempt them","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-223d637d5d15c786492c3bd4","quote":"Jobstudenten zijn werknemers, aangezien zij tewerkgesteld worden met een arbeidsovereenkomst."},{"id":"e2","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-223d637d5d15c786492c3bd4","quote":"Zij moeten dus de basisveiligheidsopleiding volgen."},{"id":"e3","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-223d637d5d15c786492c3bd4","quote":"ligt van zijn professionele opleiding kan er een vrijstelling zijn van de basisveiligheidsopleiding, indien"},{"id":"e4","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-e9d7c3fb6bc2bdf89ba641e1","quote":"de doelstellingen van de basisveiligheidsopleiding uit het KB TMB, dan is deze leerling-stagiair of"},{"id":"e5","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-e9d7c3fb6bc2bdf89ba641e1","quote":"De opleiding moet in principe gevolgd worden voor de aanvang van de tewerkstelling op de bouwplaats"},{"id":"e6","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-e9d7c3fb6bc2bdf89ba641e1","quote":"en uiterlijk binnen een maand na het begin van die tewerkstelling."},{"id":"e7","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-f4083470bc92a996ea21bec1","quote":"steeds de informatie ontvangen over de specifieke risico’s en preventiemaatregelen eigen aan de"},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-919cede66e6cf5a677f21423","quote":"§ 2. De werknemers die werkzaamheden uitvoeren op een tijdelijke of mobiele bouwplaats worden vermoed te\nbeschikken over de in dit artikel bedoelde basisveiligheidsopleiding, indien één van de volgende voorwaarden is\nvervuld:\n1° ofwel beschikken zij over een attest waaruit blijkt dat zij de kennis bedoeld in § 1 hebben verworven door het\nvolgen van een andere opleiding;\n2° ofwel kunnen zij aantonen dat zij in de afgelopen tien jaar tenminste vijf jaar ervaring hebben verworven"},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-919cede66e6cf5a677f21423","quote":"door het uitvoeren van werkzaamheden op een tijdelijke of mobiele bouwplaats."},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-17981b81b30bf843149fd866","quote":"De bepaling van artikel 50bis doet geen afbreuk aan de strengere regels of praktijken die van\ntoepassing zijn:\n1° in een bepaalde sector of onderneming;"},{"id":"e11","sourceId":"pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25","passageId":"p-5564e5bcf0aaf1a7edf03b8c","quote":"Voor de studenten die op zaterdag worden tewerkgesteld conform de regels bepaald door artikel 53bis van de collectieve arbeidsovereenkomst van 22 december 2005 - Arbeidstijdorganisatie, moet de basisveiligheidsopleiding gevolgd worden binnen de 5 werkdagen zoals door bepaald door het arbeidsregime van deze student, onverminderd de bepalingen van het koninklijk besluit van 7 april 2023"},{"id":"e12","sourceId":"pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25","passageId":"p-9afaa515fc4c689bd0e3cc7a","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten in het Paritair Comité voor het bouwbedrijf"},{"id":"e13","sourceId":"pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25","passageId":"p-19d76d8d6c7e89ed79ec3554","quote":"Ze treedt in werking op 1 juli 2023."},{"id":"e14","sourceId":"pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25","passageId":"p-2041d9f2eef38fbfa6259bbb","quote":"Beeld van het Belgisch Staatsblad (pdf) van 23 januari 2024"},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"Contractors who employ job students on a temporary or mobile site.","evidenceIds":["e1","e2"]},"action":{"text":"Job students are workers because they have an employment contract, so they must follow the basic safety training.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"A job student doing work in line with their professional training can be exempted if they successfully followed a VCA training at school; the FAQ's timing answer also exempts a job student whose school training demonstrably meets the objectives of the basic safety training.","evidenceIds":["e3","e4"]},{"text":"Law, royal decree of 25 January 2001, art. 50bis, § 2: a worker is presumed to have the basic safety training with a certificate showing that the knowledge was acquired through another training, or on showing at least five years of experience in the last ten years from work on a temporary or mobile site. Stricter rules or practices of a sector or undertaking remain applicable (art. 50ter).","evidenceIds":["e8","e9","e10"]}],"timing":[{"text":"In principle before starting work on the site and at the latest within one month after starting (shorter in PC 124 for students employed on Saturday, see the next entry); an exempted job student must still receive the site-specific risk information.","evidenceIds":["e5","e6","e7","e11"]},{"text":"Law, PC 124 only: students employed on Saturday under art. 53bis of the agreement of 22 December 2005 must follow the basic safety training within 5 working days as determined by the student's work schedule, without prejudice to the royal decree of 7 April 2023 (art. 8bis of the agreement of 12 May 2022, inserted by art. 7 of the agreement of 26 June 2023, 181723/CO/124; see lk-fafd84eb-d939-435e-84af-d1551e2fb517). The article does not say from which event the five days run. That agreement is in force from 1 July 2023 and was made generally binding by the royal decree of 25 December 2023 (Gazette of 23 January 2024). Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication, so the shorter term is generally binding from 1 July 2023.","evidenceIds":["e11","e12","e13","e14","e15","e16"]}],"limitations":["Source: FOD WASO 'Vragen en antwoorden in verband met het KB basisveiligheidsopleiding', version of 2 June 2026 (archived PDF). This is guidance by the federal public service, not law and not a legal duty in itself; it interprets arts. 50bis to 50septies of the royal decree of 25 January 2001 (inserted by the royal decree of 7 April 2023, in force 15 April 2023). Current force on 8 December 2026 not certified.","The FAQ says specific rules on the employment of young people also apply; they were not read.","The presumption of art. 50bis, § 2 is cited from royal-decree-2001-01-25 (Justel text consolidated to 18 April 2023); later amendments of the decree were not checked.","LR5 improvement 2026-12-10: split from lk-d9a1ce9e-c46f-4c04-8790-ca62ef18ec41, which joined interns, job students and agency workers of two different kinds with different actors and sources. Research proposition, not validated; not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions. For Flie: the exemption is the company's own entry; Flie never blocks a worker on it."],"relationships":[{"type":"SPLIT_FROM","target":"lk-d9a1ce9e-c46f-4c04-8790-ca62ef18ec41","evidenceIds":["e1","e3"],"note":"Atomic successor of the compound record."}]}
```

## lk-80446ba7-47fb-4f5b-8dea-d57a375f5a8e

- inputSha256: `9f8032ad9fa817b643e0847870ef4860d3265a31884e526f873242570865438b`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-714fdb1e8832d7c4d0ae4e2b (context), fps-employment-posting-sheet-pc124-en/p-d3e6aa8505422bb9cbdec621 (cited), fps-employment-posting-sheet-pc124-en/p-477c493de4364d36d50e2b60 (context), fps-employment-posting-sheet-pc124-fr/p-d5cc1292d12090ac7c9a2b58 (context), fps-employment-posting-sheet-pc124-fr/p-caed7390d27660204b112ef4 (cited), fps-employment-posting-sheet-pc124-fr/p-9465024ee3ca76d85f4b172c (context), joint-committee-pc124-royal-decree-1975/p-16d4ad7389f19fed11c98005 (context), joint-committee-pc124-royal-decree-1975/p-5091a6aa3e0cc6d2116837ba (cited), joint-committee-pc124-royal-decree-1975/p-8db58eaaf91773b388b60d71 (context), joint-committee-pc124-royal-decree-1975/p-c5ed7ba1b23ee2969a6c8b21 (context), joint-committee-pc124-royal-decree-1975/p-129ba479b0bc458ff2ed14b8 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-80446ba7-47fb-4f5b-8dea-d57a375f5a8e","kind":"definition","title":"PC 124 scope, for workers who mainly do manual work (posting sheet summary): wooden products becoming immovable, and occasional builders for sale limited to the duration of the works; seagoing dredging staff excluded","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-d3e6aa8505422bb9cbdec621","quote":"b) Enterprises whose activity is the manufacture and installation or the installation only of all"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-d3e6aa8505422bb9cbdec621","quote":"occasionally carry out construction works for their own account, by appealing to construction workers"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-d3e6aa8505422bb9cbdec621","quote":"joint committee is restricted to the duration of the works and to the aforementioned workers."},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-d3e6aa8505422bb9cbdec621","quote":"This joint committee is not responsible for the seagoing personnel of enterprises performing activities"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-caed7390d27660204b112ef4","quote":"b. les entreprises dont l'activité est la fabrication ainsi que le placement ou uniquement le placement"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-caed7390d27660204b112ef4","quote":"personnes physiques ou morales, ou les particuliers, qui normalement n'exercent pas d'activités dans"},{"id":"e7","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"[1 Het paritair comité is niet bevoegd voor het varend personeel van de ondernemingen die baggerwerken op zee uitvoeren.]1"},{"id":"e8","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"(1)<KB 2014-08-04/09, art. 1, 007; Inwerkingtreding : 01-07-2014>"},{"id":"e9","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"<KB 1987-10-01/31, art. 1, 002; Inwerkingtreding : 26-10-1987>"},{"id":"e10","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"bevoegd is voor de werknemers die hoofdzakelijk handarbeid verrichten en hun werkgevers, te weten :"}],"actor":{"text":"Joint committee 124 (construction).","evidenceIds":["e1","e5"]},"action":{"text":"Also covers, for workers who mainly do manual work and their employers, enterprises manufacturing and installing, or only installing, wooden objects and products meant to become immovable by destination, and persons who normally are not in construction but occasionally build for their own account with specially hired construction workers in order to sell the building.","evidenceIds":["e1","e2","e5","e6","e10"]},"conditions":[{"text":"The committee is competent only for workers who mainly do manual work and for their employers (art. 1 of the royal decree of 4 March 1975, opening words); it is not the committee of the white-collar staff of these undertakings.","evidenceIds":["e10"]},{"text":"For occasional builders, competence is limited to the duration of the works and to the workers hired for them.","evidenceIds":["e3"]}],"exceptions":[{"text":"Seagoing personnel of enterprises performing dredging at sea are excluded.","evidenceIds":["e4"]}],"limitations":["Research package rq-7ced6afe4056f7cb5631b0145eae8fc5 (batch P1-034). Passages cited as surrounding context or as the parallel language version, outside these packages: p-d3e6aa8505422bb9cbdec621.","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","EN passage p-d3e6aa8505422bb9cbdec621 is outside the assigned packages and cited as context for the FR assigned passage p-caed7390d27660204b112ef4.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-07-01","evidenceIds":["e7","e8","e9"],"note":"Latest start among the parts of art. 1 of the royal decree of 4 March 1975 that this record summarises: the exclusion of seagoing dredging staff applies from 1 July 2014. The paragraph on occasional builders is older (26 October 1987), and the part on wooden products carries no amendment marker."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-90c1b646-8b68-4bd7-acd9-5011f1ee2bef

- inputSha256: `258e7f4a160342e43a45703e0e51ba35848707f21964884788f8d9aff3615b14`
- dependencyDigests: `{}`
- passages: fod-withholding-summary/p-39168b501d50d68e112c51c8 (context), fod-withholding-summary/p-59fec9d82d85eaa7892ee225 (cited), fod-withholding-summary/p-b369cdfc92fec052536787f2 (cited), fod-withholding-summary/p-e68feaa3cde47573efd4cb06 (context), income-tax-code-art-393/p-5f13b20ad18091899bc5c935 (cited), income-tax-code-art-393/p-b55a2e2c2d639a2d1ab69421 (context), income-tax-code-art-393/p-356c3025394cc8e9456234bb (cited), recovery-code-art-54/p-1f5aee173bfe0139abf7b3ce (context), recovery-code-art-54/p-aa3280b3d544dc879473d44f (cited), recovery-code-art-54/p-8b1b19126d574efa3707e54d (cited), recovery-code-art-54/p-5998899fe58a59894274c8f7 (context), recovery-code-art-55/p-ca666b97bb201a4a20e8cb9b (context), recovery-code-art-55/p-bb3b7b39b51fa15c5cb201df (cited), recovery-code-art-55/p-2bba2ae34f1f7d38f95a79c2 (context), recovery-code-art-54/p-ee3900eb7aca95b2eaf67fd9 (context), recovery-code-art-54/p-2972ee5f2782dd611601d0cd (cited), recovery-code-art-54/p-db38d9a6a5ee242177fc6071 (context), recovery-code-art-58/p-82386ce7af8b966824855dbc (context), recovery-code-art-58/p-54dfe4105857b24085801843 (cited), recovery-code-art-53/p-d6e0acba46cb3ad2b05c47d9 (context), recovery-code-art-53/p-8bce7cf4f3abf43d13f95723 (cited), income-tax-decree-art-210/p-5517aa0011f42106a332a01e (cited), recovery-code-art-54/p-1155ca601a8191ea7a48d4f6 (context), recovery-code-art-54/p-f0ba965b5ddf336a82b0af03 (cited), recovery-code-art-54/p-d22328da3ac76e998785adc9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-90c1b646-8b68-4bd7-acd9-5011f1ee2bef","kind":"financial","title":"Tax withholding non-compliance: administrative fine equal to double the amount that should have been withheld, and joint liability for the co-contractor's tax debts","actor":{"text":"Principals, contractors and subcontractors who fail to comply with the tax withholding obligation.","evidenceIds":["e1"]},"action":{"text":"Risk an administrative fine equal to twice the amount that should have been withheld and paid, and being held jointly liable (to a certain extent) for the co-contractor's tax and non-tax debts.","evidenceIds":["e1","e2","e3","e4"]},"exceptions":[{"text":"The joint liability is not applied where the withholding and payment were correctly made at each payment to a co-contractor that had tax or non-tax debts at the moment of that payment (Recovery Code art. 55 § 4).","evidenceIds":["e9"]},{"text":"The tax joint liability of the principal or contractor does not apply where the social joint liability of art. 30bis § 3 or art. 30ter § 2 of the Act of 27 June 1969 has already been applied to the same principal or contractor (Recovery Code art. 54 § 7).","evidenceIds":["e10"]},{"text":"Recovery Code arts. 54 and 55 (joint liability and withholding, and so the fine for not paying over) do not apply to a principal who is a natural person, to the extent that this person has the works carried out purely for private purposes (Recovery Code art. 58).","evidenceIds":["e11"]},{"text":"Sums under a correctly observed instalment plan, and debts in the suspension during the suspension period of a judicial reorganisation (Code of Economic Law, book XX, title V), do not count as debts for the joint liability and the withholding (Recovery Code art. 53, second paragraph).","evidenceIds":["e12"]}],"quantities":[{"text":"Fine = 2 x the amount that should have been withheld and paid.","evidenceIds":["e1"]},{"text":"Reduced fine (art. 210 of the royal decree implementing the ITC 1992, in force 1 January 2020): for at most three infringements the fine is reduced to one eighth (first), one quarter (second) or one half (third), on condition that the contractor engaged had no tax or non-tax debts when the contract was concluded and that, when the infringement is established, that contractor either no longer has such debts, or still has them and the party that did not pay over has, at the administration's request, made the required payment within the period it set and proof of the payment is submitted.","evidenceIds":["e13","e14","e15"]},{"text":"Joint liability capped at 35% of the total price of the works excl. VAT (Recovery Code art. 54 § 4).","evidenceIds":["e16"]},{"text":"Where the withholding and payment were not correctly made at each payment, any amounts paid over are deducted from the amount for which the principal or contractor is held jointly liable (Recovery Code art. 55 § 4, second paragraph).","evidenceIds":["e17"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","FOD Financiën web page: administrative guidance, not law. The underlying law is arts. 53 to 55 of the Recovery Code (WMGI) of 13 April 2019, art. 393 of the Income Tax Code 1992 and the royal decree of 27 December 2007; read those texts, archived as recovery-code-art-53 to recovery-code-art-55, income-tax-code-art-393 (version 'inkomsten 2027') and royal-decree-2007-12-27.","Cross-check 2026-12-08: income-tax-code-art-393 § 2 (p-356c3025394cc8e9456234bb, version 'inkomsten 2027') doubles the amount due where the art. 55 WMGI payments were not made and assesses it as an administrative fine on the offender, consistent with the page; recovery-code-art-54 § 4 and § 7 (p-f0ba965b5ddf336a82b0af03, p-2972ee5f2782dd611601d0cd) cap joint liability at 35 percent of the price excluding VAT and exclude it where social joint liability was already applied. Current force not certified.","The reduction of the fine for a first to third breach is in art. 210 of the royal decree executing the Income Tax Code 1992 (income-tax-decree-art-210, p-5517aa0011f42106a332a01e, in force 1 January 2020 under arts. 38 and 44 of the royal decree of 9 December 2019), not in the royal decree of 20 December 2019: royal-decree-2019-12-20 contains no such reduction (its art. 11 is the separate recovery-code fine scale). The earlier version of art. 210 (for art. 404 WIB 92) is in royal-decree-2007-12-27 art. 27 (p-efce68638d8b2517ee5cf7e4, p-ffbb68dc8202299e1a1a0c14)."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"fod-withholding-summary","passageId":"p-59fec9d82d85eaa7892ee225","quote":"een administratieve geldboete gelijk aan het dubbel van het bedrag dat had moeten worden ingehouden en doorgestort5,"},{"id":"e2","sourceId":"fod-withholding-summary","passageId":"p-59fec9d82d85eaa7892ee225","quote":"hoofdelijk aansprakelijk gesteld te worden (in zekere mate) voor de betaling van de fiscale en niet-fiscale schulden van hun medecontractant6."},{"id":"e3","sourceId":"fod-withholding-summary","passageId":"p-b369cdfc92fec052536787f2","quote":"5 Artikel 393, §1 en 2 WIB 92 en/of artikel 404 WIB 92, oud."},{"id":"e4","sourceId":"fod-withholding-summary","passageId":"p-b369cdfc92fec052536787f2","quote":"6 Artikel 54 WMGI en/of artikel 402 WIB 92, oud."},{"id":"e5","sourceId":"income-tax-code-art-393","passageId":"p-5f13b20ad18091899bc5c935","quote":"Art. 393 treedt in werking op 01.01.2020"},{"id":"e6","sourceId":"income-tax-code-art-393","passageId":"p-356c3025394cc8e9456234bb","quote":"wordt het verschuldigde bedrag verdubbeld"},{"id":"e7","sourceId":"recovery-code-art-54","passageId":"p-aa3280b3d544dc879473d44f","quote":"Art. 54 treedt in werking op 01.01.2020"},{"id":"e8","sourceId":"recovery-code-art-54","passageId":"p-8b1b19126d574efa3707e54d","quote":"Inwerkingtreding: 09.03.2026"},{"id":"e9","sourceId":"recovery-code-art-55","passageId":"p-bb3b7b39b51fa15c5cb201df","quote":"Wanneer de in de paragrafen 1 en 2 bedoelde inhouding en storting correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs van de werken aan een aannemer of onderaannemer die op het ogenblik van de betaling fiscale en niet-fiscale schulden heeft, wordt de in artikel 54, §§ 1 en 2, bedoelde hoofdelijke aansprakelijkheid niet toegepast."},{"id":"e10","sourceId":"recovery-code-art-54","passageId":"p-2972ee5f2782dd611601d0cd","quote":"De in dit artikel bedoelde hoofdelijke aansprakelijkheid in hoofde van de opdrachtgever of aannemer is niet van toepassing wanneer de in artikel 30bis, § 3, of in artikel 30ter, § 2, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, bedoelde hoofdelijke aansprakelijkheid reeds is toegepast in hoofde van dezelfde opdrachtgever of aannemer."},{"id":"e11","sourceId":"recovery-code-art-58","passageId":"p-54dfe4105857b24085801843","quote":"De artikelen 54 en 55 zijn niet van toepassing op de opdrachtgever-natuurlijke persoon in de mate dat hij voor louter privédoeleinden de in artikel 53, eerste lid, 1°, vermelde werken laat uitvoeren."},{"id":"e12","sourceId":"recovery-code-art-53","passageId":"p-8bce7cf4f3abf43d13f95723","quote":"De sommen waarvoor een correct nageleefd afbetalingsplan bestaat en de schulden in de opschorting tijdens de periode van opschorting die wordt bedoeld in het Wetboek van economisch recht, boek XX, titel V, met betrekking tot de gerechtelijke reorganisatie, worden niet beschouwd als schulden in de zin van de artikelen 54 tot 59."},{"id":"e13","sourceId":"income-tax-decree-art-210","passageId":"p-5517aa0011f42106a332a01e","quote":"voor ten hoogste drie overtredingen, verminderd tot een achtste, een vierde of de helft van die boete naargelang het respectievelijk een eerste, een tweede of een derde overtreding betreft, op voorwaarde dat degene die de storting niet heeft verricht, een overeenkomst had afgesloten met een aannemer die op het ogenblik van het afsluiten ervan geen fiscale en niet-fiscale schulden had"},{"id":"e14","sourceId":"income-tax-decree-art-210","passageId":"p-5517aa0011f42106a332a01e","quote":"1° ofwel, geen fiscale en niet-fiscale schulden meer heeft;\n2° ofwel, nog steeds fiscale en niet-fiscale schulden heeft en degene die de storting niet heeft verricht, op verzoek van de administratie alsnog de vereiste storting heeft uitgevoerd binnen de door haar opgelegde termijn en het bewijs van storting wordt overgelegd."},{"id":"e15","sourceId":"income-tax-decree-art-210","passageId":"p-5517aa0011f42106a332a01e","quote":"Art. 210 treedt in werking op 01.01.2020"},{"id":"e16","sourceId":"recovery-code-art-54","passageId":"p-f0ba965b5ddf336a82b0af03","quote":"De hoofdelijke aansprakelijkheid wordt beperkt tot 35 percent van de totale prijs van de werken toevertrouwd aan de aannemer of onderaannemer, exclusief belasting over de toegevoegde waarde."},{"id":"e17","sourceId":"recovery-code-art-55","passageId":"p-bb3b7b39b51fa15c5cb201df","quote":"worden bij de toepassing van de in artikel 54, §§ 1 en 2, bedoelde hoofdelijke aansprakelijkheid de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-09","evidenceIds":["e5","e6","e7","e8"],"note":"The page is guidance and has no start of its own; the date comes from the articles it cites. Art. 393 of the Income Tax Code 1992 (double amount as a fine) and art. 54 of the Recovery Code (joint liability) both start on 1 January 2020. Art. 54 was last changed on 9 March 2026; that change only replaced the references to the Civil Code in § 3, so the rule in this record very probably applied in the same way from 1 January 2020. The later date is used to be safe. Earlier cases fall under the old arts. 402 and 404 of the Income Tax Code 1992."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-96069362-7d1c-4c7a-9d15-ae70c24b5855

- inputSha256: `7f48263b27eb3b5fd62119725dc7114cfcaff1254e8f64b8d90ef7b94cdc098f`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-04da8b3d83423cf8d15a45d4 (context), fps-employment-posting-sheet-pc124-en/p-47c957955013400e8f33dcfa (cited), fps-employment-posting-sheet-pc124-en/p-2b16c88961bad4436d0d111c (cited), fps-employment-posting-sheet-pc124-en/p-9ec4478a6156c0dbeff9c03f (cited), fps-employment-posting-sheet-pc124-en/p-714fdb1e8832d7c4d0ae4e2b (cited), fps-employment-posting-sheet-pc124-en/p-d3e6aa8505422bb9cbdec621 (context), fps-employment-posting-sheet-pc124-fr/p-b1a28a8a2ad714e296ad38d7 (context), fps-employment-posting-sheet-pc124-fr/p-dff8a330b9fe75ac23da43ba (cited), fps-employment-posting-sheet-pc124-fr/p-cbc2ebb03757a58b682b095e (cited), fps-employment-posting-sheet-pc124-fr/p-830578ca4e5ccb6833532ecc (cited), fps-employment-posting-sheet-pc124-fr/p-d5cc1292d12090ac7c9a2b58 (cited), fps-employment-posting-sheet-pc124-fr/p-caed7390d27660204b112ef4 (cited), fps-employment-posting-sheet-pc124-fr/p-9465024ee3ca76d85f4b172c (context), joint-committee-pc124-royal-decree-1975/p-16d4ad7389f19fed11c98005 (cited), joint-committee-pc124-royal-decree-1975/p-5091a6aa3e0cc6d2116837ba (cited), joint-committee-pc124-royal-decree-1975/p-8db58eaaf91773b388b60d71 (context), joint-committee-pc124-royal-decree-1975/p-129ba479b0bc458ff2ed14b8 (cited), joint-committee-pc124-royal-decree-1975/p-c5ed7ba1b23ee2969a6c8b21 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-96069362-7d1c-4c7a-9d15-ae70c24b5855","kind":"definition","title":"PC 124 scope, for workers who mainly do manual work (posting sheet summary): works classed as or assimilated to construction, with the chemical-product, wood, steel-structure, horticulture and quarrying carve-outs","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-47c957955013400e8f33dcfa","quote":"The following activities are classified among the works carried out by these enterprises or assimilated"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-47c957955013400e8f33dcfa","quote":"• Excavation and/or earth-moving works, including drilling, boring, well sinking, drainage,"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-2b16c88961bad4436d0d111c","quote":"• Demolition and levelling works, including demolition and/or withdrawal of asbestos or"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-2b16c88961bad4436d0d111c","quote":"• Tiles and mosaic laying and all kinds of floor and wall covering works except with wood;"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-2b16c88961bad4436d0d111c","quote":"• Carpentry works, except the assembly of steel structures;"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-9ec4478a6156c0dbeff9c03f","quote":"• Heating, ventilation and air-conditioning installation works;"},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-9ec4478a6156c0dbeff9c03f","quote":"• Sanitary works, including the installation of water purification plants;"},{"id":"e8","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-9ec4478a6156c0dbeff9c03f","quote":"• Adaptation works in order to lay out sport and recreation grounds, parks, gardens, except"},{"id":"e9","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-9ec4478a6156c0dbeff9c03f","quote":"• Concrete making in plants specially equipped to that end and/or delivery of concrete to users;"},{"id":"e10","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-9ec4478a6156c0dbeff9c03f","quote":"• Stone cutting works, except those falling within the scope of the Joint committee for the"},{"id":"e11","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-714fdb1e8832d7c4d0ae4e2b","quote":"• Real estate companies;"},{"id":"e12","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-714fdb1e8832d7c4d0ae4e2b","quote":"• Use of chemical products during the construction process and/or the upkeep and restoration"},{"id":"e13","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-714fdb1e8832d7c4d0ae4e2b","quote":"application provided that the application of these products requires a particular knowledge of"},{"id":"e14","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-dff8a330b9fe75ac23da43ba","quote":"Sont rangés parmi les travaux effectués par ces entreprises ou assimilés à de pareils travaux :"},{"id":"e15","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-830578ca4e5ccb6833532ecc","quote":"• les travaux d'installation de chauffage, de ventilation et de conditionnement d’air ;"},{"id":"e16","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-caed7390d27660204b112ef4","quote":"• les travaux d'assainissement du sol, pour lesquels ne sont pas utilisés des procédés"},{"id":"e17","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-caed7390d27660204b112ef4","quote":"• le traitement de déchets inertes et non-dangereux dans des installations servant"},{"id":"e18","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-cbc2ebb03757a58b682b095e","quote":"• les travaux de couverture de constructions ;"},{"id":"e19","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-d5cc1292d12090ac7c9a2b58","quote":"• les entreprises immobilières ;"},{"id":"e20","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"<KB 2001-02-13/30, art. 1, 005; Inwerkingtreding : 16-03-2001>"},{"id":"e21","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-16d4ad7389f19fed11c98005","quote":"<KB 1995-03-16/32, art. 1, 004; Inwerkingtreding : 29-03-1995>"},{"id":"e22","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"bevoegd is voor de werknemers die hoofdzakelijk handarbeid verrichten en hun werkgevers, te weten :"},{"id":"e23","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"Het paritair comité is niet bevoegd voor het varend personeel van de ondernemingen die baggerwerken op zee uitvoeren."},{"id":"e24","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"(1)<KB 2014-08-04/09, art. 1, 007; Inwerkingtreding : 01-07-2014>"},{"id":"e25","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"Het paritair comité is niet bevoegd voor de ondernemingen gelijkgesteld met ondernemingen die voor rekening van derden uitsluitend logistieke activiteiten uitoefenen zoals bepaald in het bevoegdheidsgebied van het Paritair Comité voor het vervoer en de logistiek, behalve als deze activiteiten een onlosmakelijk onderdeel vormen van een handelsactiviteit;"}],"actor":{"text":"Joint committee 124 (construction).","evidenceIds":["e1","e14"]},"action":{"text":"For workers who mainly do manual work and their employers, classes as construction works, among others: maritime, river and dredging works; excavation and earth-moving; foundations; roads, runways and cycle lanes; masonry and concrete; prefabricated elements; façade restoration and cleaning; demolition including asbestos removal; asphalting; tiling and floor/wall covering; plastering, repointing, stucco; insulation; roofing; carpentry; glazing; painting and wallpapering; marble; HVAC installation; sanitary works; railway works; scaffolding; laying out sports grounds, parks and gardens; underground pipes and cables; ready-mixed concrete and road asphalt plants; ornamental mantelpieces; fences; stone cutting; real estate companies; formwork; swimming pools; façade injections; joints; concrete repair; waterproofing; soil remediation without specific chemical processes; treatment of inert and non-hazardous construction waste.","evidenceIds":["e1","e2","e3","e5","e6","e7","e9","e10","e11","e14","e15","e16","e17","e18","e19","e22"]},"conditions":[{"text":"The committee is competent only for workers who mainly do manual work and for their employers (art. 1 of the royal decree of 4 March 1975, opening words); it is not the committee of the white-collar staff of these undertakings.","evidenceIds":["e22"]}],"exceptions":[{"text":"Several items (insulation, façade injections, joints on bridges and roads, concrete repair, use of chemical products, waterproofing) exclude the preparation and subsequent application of chemical products where that application requires particular knowledge of chemical processes or techniques.","evidenceIds":["e12","e13"]},{"text":"Floor and wall covering with wood, assembly of steel structures, landscaping that is an ancillary activity of a horticultural enterprise, and stone cutting within the quarrying committee are excluded.","evidenceIds":["e4","e5","e8","e10"]},{"text":"The committee is not competent for the seagoing staff of undertakings that carry out dredging works at sea (art. 1, last paragraph, since 1 July 2014).","evidenceIds":["e23","e24"]},{"text":"The committee is not competent for undertakings treated as undertakings that carry out only logistics activities for third parties within the scope of the joint committee for transport and logistics, unless those activities are an inseparable part of a trading activity (since 10 June 2007).","evidenceIds":["e25"]}],"limitations":["Research packages rq-71b508a05695838280846127844d2d4f, rq-7ced6afe4056f7cb5631b0145eae8fc5 (batch P1-034).","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Summary of a long list; the full wording, including passages p-2b16c88961bad4436d0d111c, p-9ec4478a6156c0dbeff9c03f and p-714fdb1e8832d7c4d0ae4e2b (EN) and p-dff8a330b9fe75ac23da43ba, p-cbc2ebb03757a58b682b095e, p-830578ca4e5ccb6833532ecc, p-d5cc1292d12090ac7c9a2b58 (FR), was read and is consistent between the language versions. Electricians, metal joinery and woodworking may fall under other committees: check the scope decree.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-03-16","evidenceIds":["e20","e21"],"note":"Latest start among the listed works in art. 1, a) of the royal decree of 4 March 1975: the royal decree of 13 February 2001 changed or added several of them (among others excavation, insulation, ready-mixed concrete, asphalt plants, formwork, façade injections, waterproofing, soil remediation and treatment of inert waste). Most other works in the list are older; asbestos removal dates from 29 March 1995. Two exclusions started later: logistics companies on 10 June 2007 and seagoing dredging staff on 1 July 2014."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-970173de-ea33-4718-b95c-5d23cc163107

- inputSha256: `1726dc0a13360493e89d335c7116634ff9c2f00e626cb657eaf87d3f9b92e5d4`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-718edcabec4814b69722f975 (context), employment-contracts-act-1978/p-db703b76cc69f2200175d284 (cited), employment-contracts-act-1978/p-ea7c083b2db29a66dfed7fe5 (cited), employment-contracts-act-1978/p-20783b362f9a378287671cab (context), employment-rate-outplacement-act-2001-09-05/p-03e067aba38e9b3847fa601a (context), employment-rate-outplacement-act-2001-09-05/p-26d8645c61a151589361c500 (cited), employment-rate-outplacement-act-2001-09-05/p-fe8540e0ece8047cbe237769 (context), employment-rate-outplacement-act-2001-09-05/p-b08c3b1dcc0fffa547e2832e (context), employment-rate-outplacement-act-2001-09-05/p-aaef2275c60296e22f49ac95 (cited), employment-rate-outplacement-act-2001-09-05/p-65a429e50035bee20b69e3bb (context), employment-rate-outplacement-act-2001-09-05/p-bcd2d6fe8347000098f5db8b (context), employment-rate-outplacement-act-2001-09-05/p-49c0fc2ba7aa4c3e9d107e20 (cited), employment-rate-outplacement-act-2001-09-05/p-4635cb65472e233388b7025b (context), employment-rate-outplacement-act-2001-09-05/p-ea64daa6cc8e1070b359d99f (cited), employment-rate-outplacement-act-2001-09-05/p-aa4475c9832f0fbd3fce6841 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-970173de-ea33-4718-b95c-5d23cc163107","kind":"financial","title":"Indemnity in lieu of notice equals current pay and benefits for the notice period, with variable pay averaged over the last twelve months or, if shorter, the part of them in service","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-db703b76cc69f2200175d284","quote":"gehouden de andere partij een vergoeding te betalen die gelijk is aan het lopend loon dat overeenstemt hetzij met de duur van de opzeggingstermijn, hetzij met het resterende gedeelte van die termijn."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-db703b76cc69f2200175d284","quote":"De opzeggingsvergoeding behelst niet alleen het lopende loon, maar ook de voordelen verworven krachtens de overeenkomst."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-db703b76cc69f2200175d284","quote":"wordt voor het veranderlijke gedeelte het gemiddelde genomen van de twaalf voorafgaande maanden"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-db703b76cc69f2200175d284","quote":"het loon waarop de werknemer recht zou hebben gehad op basis van zijn arbeidsovereenkomst indien hij zijn arbeidsprestaties, met akkoord van de werkgever, niet had aangepast."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-ea7c083b2db29a66dfed7fe5","quote":"De werkgever kan de bij artikel 39, � 1, bedoelde opzeggingsvergoeding in maandtermijnen betalen, wanneer het ontslag wordt gegeven door een onderneming in moeilijkheden"},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-ea7c083b2db29a66dfed7fe5","quote":"is gebonden aan de evolutie van het indexcijfer van de consumptieprijzen"},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-db703b76cc69f2200175d284","quote":"het loon waarop de werknemer op basis van zijn arbeidsovereenkomst recht zou hebben gehad indien hij zijn arbeidsprestaties niet had verminderd."},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-db703b76cc69f2200175d284","quote":"zonder dringende reden of zonder inachtneming van de opzeggingstermijn vastgesteld in de artikelen"},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-db703b76cc69f2200175d284","quote":"De vergoeding is nochtans steeds gelijk aan het lopend loon dat overeenstemt met de duur van de opzeggingstermijn, wanneer de opzegging uitgaat van de werkgever en met miskenning van het bepaalde"},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-db703b76cc69f2200175d284","quote":"in artikel 40 van de arbeidswet van 16 maart 1971"},{"id":"e11","sourceId":"employment-contracts-act-1978","passageId":"p-db703b76cc69f2200175d284","quote":"wordt het weekloon dat nodig is om de opzeggingsvergoeding te berekenen, verkregen door het maandloon te vermenigvuldigen met drie en te delen door dertien."},{"id":"e12","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-26d8645c61a151589361c500","quote":"met een vergoeding die berekend wordt op het lopend loon dat overeenstemt hetzij met de duur van een opzeggingstermijn van minstens 30 weken, hetzij met het resterende gedeelte van die termijn, heeft de werknemer recht op een ontslagpakket bestaande uit"},{"id":"e13","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-26d8645c61a151589361c500","quote":"De outplacementbegeleiding wordt gewaardeerd op 4 weken loon"},{"id":"e14","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-26d8645c61a151589361c500","quote":"waarop vier weken worden aangerekend voor de waarde van de outplacementbegeleiding"},{"id":"e15","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-26d8645c61a151589361c500","quote":"In dat geval mag de werkgever geen vier weken aanrekenen op de in"},{"id":"e16","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-26d8645c61a151589361c500","quote":"(1)<Ingevoegd bij W 2013-12-26/08, art. 81, 011; Inwerkingtreding : 01-01-2014>"},{"id":"e17","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-aaef2275c60296e22f49ac95","quote":"Deze afdeling is evenwel niet van toepassing op werknemers die vallen onder het toepassingsgebied van hoofdstuk V van titel IV van de wet van 23 december 2005 betreffende het generatiepact."},{"id":"e18","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-49c0fc2ba7aa4c3e9d107e20","quote":"herwint het recht op een opzeggingsvergoeding die gelijk is aan het lopend loon dat overeenstemt hetzij met de duur van een opzeggingstermijn, hetzij met het resterende gedeelte van die termijn"},{"id":"e19","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-ea64daa6cc8e1070b359d99f","quote":"schriftelijk een geldig outplacementaanbod aan de werknemer"},{"id":"e20","sourceId":"employment-contracts-act-1978","passageId":"p-ea7c083b2db29a66dfed7fe5","quote":"of die uitzonderlijk ongunstige economische omstandigheden kent."},{"id":"e21","sourceId":"employment-contracts-act-1978","passageId":"p-ea7c083b2db29a66dfed7fe5","quote":"De Koning bepaalt bij in Ministerraad overlegd besluit, na advies van de Nationale Arbeidsraad, wat moet worden verstaan onder onderneming in moeilijkheden of die uitzonderlijk ongunstige economische omstandigheden kent."},{"id":"e22","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-26d8645c61a151589361c500","quote":"(2)<W 2018-01-15/02, art. 52, 020; Inwerkingtreding : 15-02-2018>"},{"id":"e23","sourceId":"employment-contracts-act-1978","passageId":"p-db703b76cc69f2200175d284","quote":"het gemiddelde genomen van de twaalf voorafgaande maanden of, in voorkomend, geval het gedeelte van die twaalf maanden tijdens hetwelk de werknemer in dienst was."},{"id":"e24","sourceId":"employment-contracts-act-1978","passageId":"p-db703b76cc69f2200175d284","quote":"in het kader van hoofdstuk IV, afdeling 5, van de herstelwet van 22 januari 1985 houdende sociale bepalingen en voor zover deze wijziging van de arbeidsvoorwaarden niet voor onbepaalde tijd werd gesloten"}],"actor":{"text":"Party ending an open-ended contract without urgent reason or without observing the notice period set in arts. 37/2, 37/5, 37/6 and 37/11.","evidenceIds":["e1","e8"]},"action":{"text":"Must pay the other party an indemnity equal to current pay for the notice period (or its remainder), including contractual benefits; variable parts averaged over the previous twelve months or, where the worker was not in service for all of them, over the part of those twelve months in which the worker was in service.","evidenceIds":["e1","e2","e3","e23"]},"conditions":[{"text":"During adapted work (art. 31/1), or during a reduction of working time under chapter IV, section 5, of the Recovery Act of 22 January 1985 that was not agreed for an indefinite period, current pay is the pay without the adaptation or reduction (art. 39, §§ 2 and 2/1).","evidenceIds":["e4","e7","e24"]},{"text":"When the employer gives notice in breach of art. 40 of the Labour Act of 16 March 1971 (pregnancy protection), the indemnity always equals current pay for the full notice period, never only the remainder; the art. 40 protection indemnity is due on top (art. 39, § 3).","evidenceIds":["e9","e10"]},{"text":"For flat-rate-paid workers, the weekly pay used to compute the indemnity is the monthly pay multiplied by three and divided by thirteen.","evidenceIds":["e11"]}],"exceptions":[{"text":"When the dismissal is given by an undertaking in difficulty or one facing exceptionally unfavourable economic circumstances (both as defined by royal decree), the employer may pay the indemnity in index-linked monthly instalments (art. 39bis).","evidenceIds":["e5","e6","e20","e21"]},{"text":"Outplacement set-off (Act of 5 September 2001, arts. 11/1, 11/5, 11/7, 11/11; in force 1 January 2014, except art. 11/5, § 4: 15 February 2018): when the employer ends the contract with an indemnity based on a notice period of at least 30 weeks (or its remainder), the worker is entitled to a dismissal package of 60 hours of outplacement valued at 4 weeks' pay plus an indemnity on which four weeks are set off for that value. The employer must make a valid written outplacement offer within fifteen days after the contract ends; if he offers none after the art. 11/7 procedure, offers a non-compliant one or does not actually provide it, the worker regains the full indemnity (art. 11/11). No set-off when the worker proves within seven days, by medical certificates, that he is medically unfit for outplacement (art. 11/5, § 4). The section does not apply to workers under chapter V of title IV of the Generation Pact Act of 23 December 2005.","evidenceIds":["e12","e13","e14","e15","e16","e17","e18","e19","e22"]}],"limitations":["Research package rq-c40633f1c74f5c00fb08d289bf0d25dd; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","For Flie: payroll export data (variable pay history) may feed such calculations, but Flie does not compute indemnities.","No executable rule; empty collections do not imply absence.","The archived Dutch text of art. 39 § 1 reads 'zonder dringende reden of zonder inachtneming van de opzeggingstermijn' ('or'); the actor text follows it. The royal decree defining the undertakings of art. 39bis was not read for this record.","LR5 improvement 2026-12-11: added the outplacement set-off of the Act of 5 September 2001 (archived employment-rate-outplacement-act-2001-09-05, arts. 11/1, 11/5, 11/7, 11/11) as an exception, the art. 39, § 1 rules on notice in breach of art. 40 of the Labour Act and on flat-rate weekly pay as conditions. No existing proposition records the art. 11/5 package, so no DEPENDS_ON edge is added; the outplacement rules (60 hours, minimum and maximum value, phases) are summarised only as far as they change the indemnity. Sector agreements (e.g. construction) and the art. 39ter employability budget, financed by contributions on part of the indemnity, are not covered here."]}
```

## lk-a152829a-8c45-46fc-bb89-cc7000f202b0

- inputSha256: `20fc00fb11f043df3484a345ef5517dca501af48f07511f762399f0ac15802f2`
- dependencyDigests: `{}`
- passages: constructiv-statutes-cao-2016/p-f0ac010e995acf3a9139700e (context), constructiv-statutes-cao-2016/p-ffd5b64ded0b67d5c52ca873 (cited), constructiv-statutes-cao-2016/p-4b23c9f0177075da41d696ab (cited), constructiv-statutes-cao-2016/p-5294988411f1501e59beb78a (cited), constructiv-statutes-cao-2016/p-f08b538c951fd7ea03bb2605 (context), constructiv-statutes-cao-2016/p-9038edb5d8182f1d4d83f28b (context), constructiv-statutes-cao-2016/p-2fdfba92833b0ebbe21c9624 (cited), constructiv-statutes-cao-2016/p-4f97826d90cc980fe9736584 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-6ee9b98ca4e33f7e140a7fb4 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-ad41b42967da3c1081679444 (cited), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-dbcd90176cb96568fdda19c1 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-709f2f04ea5fa5326245041c (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-47214855143fd3676d202ff0 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-b6560837f44889b97e619711 (cited), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-4e7c30784d3b74ed24b6d0ab (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-513fbebe137d3401f59a5072 (cited), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-6b5a167b51b51c7924a42bb4 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-8ff9d35300c0a405aa66fdd8 (cited), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-bcd089dfdbbc01f8287841ea (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-90e1cd85c384c02939c518f5 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-e1b32dab4b0c2f889f679ca8 (cited), pc124-cao-2026-10-15-flexi-jobs/p-634b20584378e56a2efb9a54 (context), pc124-cao-2026-10-15-flexi-jobs/p-e14c380063eee24b2bc23893 (cited), pc124-cao-2026-10-15-flexi-jobs/p-2e2a59ea9e9e8f7313ec3eae (context), pc124-cao-2026-10-15-flexi-jobs/p-7fba6b603f381e55e7e74f7c (context), pc124-cao-2026-10-15-flexi-jobs/p-aa28c3572e19e38f7dad0588 (cited), pc124-cao-2026-10-15-flexi-jobs/p-81adee40570179287ab541c3 (cited), pc124-cao-2026-10-15-flexi-jobs/p-b8fbfff853629a0e54116226 (context), pc124-cao-2026-10-15-flexi-jobs/p-43803c41e23c3814476710f5 (cited), pc124-cao-2026-10-15-flexi-jobs/p-f1240f4a203a0decb3b246ad (context), pc124-cao-2026-10-15-flexi-jobs/p-e94e3231a2fd2049aec1685c (cited), pc124-cao-2026-07-16-flexi-jobs/p-21bf352c5b2fae000b3f8bb1 (context), pc124-cao-2026-07-16-flexi-jobs/p-d0887930aeafcb8e61b6de9f (cited), pc124-cao-2026-07-16-flexi-jobs/p-a039de929563cba248f2d3cd (context), rsz-fbz-table-2027-1/p-e5faa90d231c9c411bc0b653 (context), rsz-fbz-table-2027-1/p-e193ee9a801d2969ed8c7dda (cited), rsz-fbz-table-2027-1/p-b23d576641723cb8ce5c2895 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a152829a-8c45-46fc-bb89-cc7000f202b0","kind":"obligation","title":"PC 124 employers must pay Constructiv contributions for their manual workers according to their category (flexi-job workers excepted from 1 July 2026 to 30 June 2027, see the exceptions)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"constructiv-statutes-cao-2016","passageId":"p-ffd5b64ded0b67d5c52ca873","quote":"Artikel 27 § 1. De werkgevers, die conform het"},{"id":"e2","sourceId":"constructiv-statutes-cao-2016","passageId":"p-ffd5b64ded0b67d5c52ca873","quote":"Koninklijk besluit van 4 maart 1975 houdende"},{"id":"e3","sourceId":"constructiv-statutes-cao-2016","passageId":"p-ffd5b64ded0b67d5c52ca873","quote":"de arbeiders die ze tewerkstellen, de bijdragen te"},{"id":"e4","sourceId":"constructiv-statutes-cao-2016","passageId":"p-ffd5b64ded0b67d5c52ca873","quote":"waarin ze zijn gerangschikt, volgens de aard van"},{"id":"e5","sourceId":"constructiv-statutes-cao-2016","passageId":"p-ffd5b64ded0b67d5c52ca873","quote":"hun activiteit en het aantal tewerkgestelde"},{"id":"e6","sourceId":"constructiv-statutes-cao-2016","passageId":"p-5294988411f1501e59beb78a","quote":"Artikel 28 § 1. Het is deze werkgevers niet"},{"id":"e7","sourceId":"constructiv-statutes-cao-2016","passageId":"p-5294988411f1501e59beb78a","quote":"arbeidsovereenkomst in te roepen om de"},{"id":"e8","sourceId":"constructiv-statutes-cao-2016","passageId":"p-2fdfba92833b0ebbe21c9624","quote":"treedt in werking op 1 oktober 2016 en wordt entre en vigueur le 1er octobre 2016 et est conclue"},{"id":"e9","sourceId":"constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11","passageId":"p-ad41b42967da3c1081679444","quote":"Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage\ndu 30 juin 2016, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 30 juni 2016,\nparitaire de la construction, relative à la modification et la coordination gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de\ndes statuts du ″Fonds de sécurité d’existence des ouvriers de la wijziging en de coördinatie van de statuten van het ″Fonds voor\nconstruction - fbz-fse Constructiv″ dans le cadre de l’intégration des bestaanszekerheid van de werklieden uit het bouwbedrijf - fbz-fse\nfonds sectoriels. Constructiv″ in het kader van de integratie van de sectorfondsen."},{"id":"e10","sourceId":"constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11","passageId":"p-709f2f04ea5fa5326245041c","quote":"MONITEUR BELGE — 07.09.2017 — BELGISCH STAATSBLAD 82473"},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e12","sourceId":"constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03","passageId":"p-b6560837f44889b97e619711","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de statuten van het fonds voor bestaanszekerheid \"Constructiv\"."},{"id":"e13","sourceId":"constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03","passageId":"p-513fbebe137d3401f59a5072","quote":"Inhoudstafel van 18 december 2026"},{"id":"e14","sourceId":"constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03","passageId":"p-8ff9d35300c0a405aa66fdd8","quote":"Artikel 4, § 1 van de statuten van Constructiv wordt aangevuld met een punt 16° dat als volgt luidt :\n\"16° een aanvullende vergoeding ten voordele van de arbeiders in een landingsbaan.\""},{"id":"e15","sourceId":"constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03","passageId":"p-e1b32dab4b0c2f889f679ca8","quote":"De als bijlage opgenomen wijziging treedt in werking op 1 januari 2026."},{"sourceId":"constructiv-statutes-cao-2016","passageId":"p-4b23c9f0177075da41d696ab","quote":"juli 1987 betreffende de tijdelijke arbeid, oe du 24 juillet 1987 sur le travail temporaire, le travail\nuitzendarbeid en het ter beschikking stellen van intérimaire et la mise de travailleurs à disposition\nwerknemers ten behoeve van gebruikers, zijn de d'utilisateurs, les agences d'intérim agréées qui\nerkende uitzendkantoren die uitzendkrachten ter mettent des intérimaires à la disposition\nbeschikking stellen van bouwbedrijven ertoe d'entreprises de construction sont tenues, pour les\ngehouden voor de arbeiders die zij ter beschikking ouvriers qu'elles mettent à disposition, de payer les\nstellen, de bijdragen te betalen die geldig zijn voor cotisations s'appliquant à ces entreprises de\ndie bouwbedrijven, overeenkomstig de regel","id":"e16"},{"id":"e17","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-e14c380063eee24b2bc23893","quote":"voor het Bouwbedrijf ressorteren en op de paritaire de la Construction et aux ouvriers qu'ils"},{"id":"e18","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-aa28c3572e19e38f7dad0588","quote":"Artikel 6. Voor de arbeiders tewerkgesteld met Article 6. Pour les ouvriers occupés sous\neen flexi-job overeenkomst door een contrat flexi-job par une entreprise visée à\nonderneming bedoeld in artikel 1 zijn de l'article 1er, les cotisations sectorielles de\nsectorale bestaanszekerheidsbijdragen, sécurité d'existence, y compris les cotisations\ninclusief de bijdragen voor getrouwheidszegels pour les timbres fidélité et les timbres\nen weerverletzegels, niet verschuldigd. intempéries, ne sont pas dues."},{"id":"e19","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-81adee40570179287ab541c3","quote":"artikel 1 zijn bijgevolg uitgesloten van alle conséquent exclus de tous les avantages\nsectorale bestaanszekerheidsvoordelen. sectoriels de sécurité d'existence."},{"id":"e20","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-43803c41e23c3814476710f5","quote":"Ze treedt in werking op 1juli 2026 en verstrijkt op entre en vigueur le 1er juillet 2026 et expire le 30\n30juni 2027. juin 2027."},{"id":"e21","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-e94e3231a2fd2049aec1685c","quote":"komst van 16juli 2026 betreffende de flexi-jobs travail du 16 juillet 2026 relative aux flexi-jobs"},{"id":"e22","sourceId":"pc124-cao-2026-07-16-flexi-jobs","passageId":"p-d0887930aeafcb8e61b6de9f","quote":"inclusief de bijdragen voor getrouwheidszegels pour les timbres fidélité et les timbres"},{"id":"e23","sourceId":"rsz-fbz-table-2027-1","passageId":"p-e193ee9a801d2969ed8c7dda","quote":"De forfaitaire en procentuele bestaanszekerheidsbijdragen worden niet geïnd voor de flexi werknemers. (CAO van 16 juli 2026)"}],"actor":{"text":"Employers falling under PC 124 under the royal decree of 4 March 1975 establishing the joint committee, as amended.","evidenceIds":["e1","e2"]},"action":{"text":"Must pay, for the manual workers they employ, the contributions fixed for the category in which they are classified according to the nature of their activity and number of employees. For workers under a flexi-job contract see the exception that applies from 1 July 2026.","evidenceIds":["e3","e4","e5"]},"conditions":[{"text":"For manual workers whom a recognised temporary-work agency places with construction firms, the agency, not the construction firm, pays the contributions that apply to those firms, under the rule of § 1 (art. 27, § 2, which refers to art. 12 of the Act of 24 July 1987; recorded with its conditions in lk-042f87eb-a061-40cf-b0d0-143c00d0d6e0).","evidenceIds":["e16"]}],"exceptions":[{"text":"They may not invoke nullity of the employment contract (e.g. through breach of labour police rules) to avoid art. 27 (art. 28, § 1).","evidenceIds":["e6","e7"]},{"text":"Manual workers employed by a PC 124 undertaking under a flexi-job contract: the sectoral subsistence-security contributions, including those for fidelity and bad-weather stamps, are not due for them, and they are excluded from all sectoral subsistence-security benefits (art. 6 of the PC 124 agreement of 15 October 2026 on flexi-jobs, 202768/CO/124, in force from 1 July 2026 to 30 June 2027 under its art. 8; it replaces the agreement of 16 July 2026, 201194/CO/124, which had the same clause). The RSZ table for the first quarter of 2027 (instruction, not law) says that neither the flat-rate nor the percentage contributions are collected for flexi-job workers. On the binding force of the agreement, see the limitations.","evidenceIds":["e17","e18","e19","e20","e21","e22","e23"]}],"timing":[{"text":"The agreement is generally binding under the royal decree of 11 August 2017 (Gazette 7 September 2017), with effect from 1 October 2016: under art. 32 of the Act of 5 December 1968 such a decree takes effect on the day the agreement enters into force, but never more than one year before its publication.","evidenceIds":["e9","e10","e11","e8"]},{"text":"The agreement of 19 March 2026, made generally binding by the royal decree of 3 December 2026 (Gazette 18 December 2026), only adds point 16° (a supplementary allowance for workers in an end-of-career job) to art. 4, § 1, of the statutes from 1 January 2026; it does not change the rule recorded here.","evidenceIds":["e12","e13","e14","e15"]}],"limitations":["Research package rq-e929ab12b9da432196f0751d6e640ea5; reading of the deposited PC 124 collective agreement of 30 June 2016 (134501/CO/124, deposited 6 July 2016, registered 10 August 2016) amending and coordinating the statutes of the subsistence-security fund fbz-fse Constructiv (CAO text with annexes; bilingual two-column PDF, Dutch quoted).","The agreement entered into force on 1 October 2016 for an indefinite period and is generally binding from that date (royal decree of 11 August 2017, archived as constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11). The agreement of 19 March 2026 (199672/CO/124, archived as constructiv-statutes-cao-2026) states in its art. 2 that the statutes were last amended by the agreement of 30 June 2016; amendments after 19 March 2026 were not checked.","Two-column extraction interleaves Dutch and French on each line and has OCR errors (e.g. '9°' rendered as 'go', '1°' as 't,'); quotes keep the extracted characters.","Contribution rates are set in separate generally binding agreements (art. 29) and are not in this text. Passage p-5294988411f1501e59beb78a (art. 28) read as neighbouring context.","Flexi-job workers: no royal decree making agreement 202768/CO/124 or 201194/CO/124 generally binding was found in the archive, so whether art. 6 binds employers that are not members of a signatory organisation is not settled here; the RSZ table makes no distinction between employers.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-10-01","evidenceIds":["e8"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 27, Art. 28."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; the agreement of 19 March 2026 does not change the quoted parts of the statutes; other later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45

- inputSha256: `63bc2197ba3f45f23b83fd53d4179fbda6959c1b8e46bbace550be8c0c9f2976`
- dependencyDigests: `{}`
- passages: constructiv-statutes-cao-2016/p-cb8c96eaf2c2fdf5a73fa4d2 (context), constructiv-statutes-cao-2016/p-fd789a0d37a62ef7fddcb624 (cited), constructiv-statutes-cao-2016/p-2a871ff6d1e2bc50489419c8 (cited), constructiv-statutes-cao-2016/p-a87b4e59f736235def3aa39f (context), pc124-cao-2026-05-07-subsistence-fund-quarterly-contribution/p-bd6e71ea3892b096e1166bd2 (cited), pc124-cao-2026-05-07-subsistence-fund-quarterly-contribution/p-47fd283ef72a6d1286e832cb (cited), pc124-cao-2026-05-07-subsistence-fund-quarterly-contribution/p-e6e090a2fe34a6d408c84186 (cited), pc124-cao-2026-05-07-subsistence-fund-quarterly-contribution/p-18c4f2daec81123e2e6acfac (cited), pc124-cao-2026-05-07-subsistence-fund-quarterly-contribution/p-61ed627d52f6cd5d0651970d (cited), constructiv-statutes-cao-2016/p-684397030b681d19795b0ccb (context), constructiv-statutes-cao-2016/p-e5a147b874f611703a4082a7 (cited), constructiv-statutes-cao-2016/p-6a63f2ab013b8268ceac5ef5 (context), constructiv-statutes-cao-2016/p-9038edb5d8182f1d4d83f28b (context), constructiv-statutes-cao-2016/p-2fdfba92833b0ebbe21c9624 (cited), constructiv-statutes-cao-2016/p-4f97826d90cc980fe9736584 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-6ee9b98ca4e33f7e140a7fb4 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-ad41b42967da3c1081679444 (cited), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-dbcd90176cb96568fdda19c1 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-709f2f04ea5fa5326245041c (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-47214855143fd3676d202ff0 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-b6560837f44889b97e619711 (cited), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-4e7c30784d3b74ed24b6d0ab (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-513fbebe137d3401f59a5072 (cited), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-6b5a167b51b51c7924a42bb4 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-8ff9d35300c0a405aa66fdd8 (cited), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-bcd089dfdbbc01f8287841ea (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-90e1cd85c384c02939c518f5 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-e1b32dab4b0c2f889f679ca8 (cited), pc124-cao-2026-07-02-constructiv-quarterly-contribution/p-d40e8a15300180b0b00efc1b (cited), pc124-cao-2026-07-02-constructiv-quarterly-contribution/p-a356c9a92c141a3ac4a71af0 (cited), pc124-cao-2026-07-02-constructiv-quarterly-contribution/p-9ff6ca824a03ef8812c10586 (cited), pc124-cao-2026-07-02-constructiv-quarterly-contribution/p-10a9a851e82505ae44d8c3c3 (cited), pc124-cao-2026-07-02-constructiv-quarterly-contribution/p-6068a94df33a27ffa5b1bbd4 (cited), pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment/p-38a56466fc65fbb00296653d (context), pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment/p-0233d0f860b963e638b68827 (cited), pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment/p-997f6c83a77691569a1ea9dd (context), pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment/p-605b714affdd3ccb5f8e105a (context), pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment/p-372f921645dd7555416b39d1 (cited), pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment-binding-royal-decree-2018-06-27/p-4b9072ab2add3a4118dd8be5 (context), pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment-binding-royal-decree-2018-06-27/p-3888a896ddacec7966480d4b (cited), pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment-binding-royal-decree-2018-06-27/p-6387241a269c4787a409ddcc (context), pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05/p-1c03b2465496a3f867e6b7fd (context), pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05/p-54a45c9dc22841b49021946f (cited), pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05/p-afa9a84d7aecffce3f4adb75 (cited), pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05/p-73028e25d3470d107b9f827f (cited), pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05/p-9a01d73c435a55d7399d46ee (context), pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05/p-3298a2af99686c98c6c4200a (context), pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05/p-8206f6ad6663c1d3fcea4358 (cited), pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05/p-91bac9621be7294ddc7e3267 (context), pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05/p-f6bf56e29a45eb6bc72129e8 (context), pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05/p-276cbb6470dfe3c3ab7bc5dc (cited), pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05/p-fb5620e5abe2f0012dcc7640 (context), pc124-cao-2006-02-09-fbz-contribution/p-a62aae002e3b01b86450b873 (context), pc124-cao-2006-02-09-fbz-contribution/p-e2ae9596a79c95bbe4ce20b7 (cited), pc124-cao-2006-02-09-fbz-contribution/p-4d18492c68a21af2dc5df3ff (context), pc124-cao-2016-06-30-constructiv-safety-contribution/p-658393c52a655724b3ef3091 (context), pc124-cao-2016-06-30-constructiv-safety-contribution/p-e5838106bfbd8fb683759b34 (cited), pc124-cao-2016-06-30-constructiv-safety-contribution/p-acf4ef56f163ec57aaf8c09c (cited), pc124-cao-2016-06-30-constructiv-safety-contribution/p-8effa67031887c851425994d (context), pc124-cao-2016-06-30-constructiv-safety-contribution/p-13426106ac224b727c8a9f15 (cited), pc124-cao-2026-10-15-flexi-jobs/p-634b20584378e56a2efb9a54 (context), pc124-cao-2026-10-15-flexi-jobs/p-e14c380063eee24b2bc23893 (cited), pc124-cao-2026-10-15-flexi-jobs/p-2e2a59ea9e9e8f7313ec3eae (context), pc124-cao-2026-10-15-flexi-jobs/p-7fba6b603f381e55e7e74f7c (context), pc124-cao-2026-10-15-flexi-jobs/p-aa28c3572e19e38f7dad0588 (cited), pc124-cao-2026-10-15-flexi-jobs/p-81adee40570179287ab541c3 (cited), pc124-cao-2026-10-15-flexi-jobs/p-b8fbfff853629a0e54116226 (context), pc124-cao-2026-10-15-flexi-jobs/p-43803c41e23c3814476710f5 (cited), pc124-cao-2026-10-15-flexi-jobs/p-f1240f4a203a0decb3b246ad (context), pc124-cao-2026-10-15-flexi-jobs/p-e94e3231a2fd2049aec1685c (cited), pc124-cao-2026-07-16-flexi-jobs/p-21bf352c5b2fae000b3f8bb1 (context), pc124-cao-2026-07-16-flexi-jobs/p-d0887930aeafcb8e61b6de9f (cited), pc124-cao-2026-07-16-flexi-jobs/p-a039de929563cba248f2d3cd (context), rsz-fbz-table-2027-1/p-e5faa90d231c9c411bc0b653 (context), rsz-fbz-table-2027-1/p-e193ee9a801d2969ed8c7dda (cited), rsz-fbz-table-2027-1/p-b23d576641723cb8ce5c2895 (context), rsz-fbz-table-2026-4/p-538837d561018694f038b57d (context), rsz-fbz-table-2026-4/p-f62dfb786e1af6068d8b30cb (cited), rsz-fbz-table-2026-4/p-45637ade82040cee111335d9 (context), rsz-fbz-table-2027-1/p-dfed7e1544efde0d449a6201 (context), rsz-fbz-table-2027-1/p-38f4bc3f882cf86bc8b4c4f1 (cited), rsz-fbz-table-2027-1/p-344628f79df41f2dd359507d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45","kind":"financial","title":"Constructiv contribution amounts are set by generally binding agreements and fund listed benefits","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"constructiv-statutes-cao-2016","passageId":"p-fd789a0d37a62ef7fddcb624","quote":"koninklijk besluit algemeen verbindend verklaarde"},{"id":"e2","sourceId":"constructiv-statutes-cao-2016","passageId":"p-fd789a0d37a62ef7fddcb624","quote":"Het gaat om het bedrag van:"},{"id":"e3","sourceId":"constructiv-statutes-cao-2016","passageId":"p-2a871ff6d1e2bc50489419c8","quote":"4a de bijdrage ter financiering van de bij artikel 4 § 4 des cotisations servant au financement de"},{"id":"e4","sourceId":"constructiv-statutes-cao-2016","passageId":"p-2a871ff6d1e2bc50489419c8","quote":"50 de bijdrage ter financiering van het bij artikel 4 § 50 des cotisations servant au financement des"},{"id":"e5","sourceId":"constructiv-statutes-cao-2016","passageId":"p-2a871ff6d1e2bc50489419c8","quote":"6 de forfaitaire bijdrage ter financiering van de"},{"id":"e6","sourceId":"pc124-cao-2026-05-07-subsistence-fund-quarterly-contribution","passageId":"p-bd6e71ea3892b096e1166bd2","quote":"Neerlegging-Dépôt: 20/05/2026\n' Regist.-Enregistr.: 11/06/2026\nN°: 200169/CO/124"},{"id":"e7","sourceId":"pc124-cao-2026-05-07-subsistence-fund-quarterly-contribution","passageId":"p-47fd283ef72a6d1286e832cb","quote":"Ze stelt, in uitvoering van artikel 4 van de Elle fixe, en exécution de l’article 4 de la\ncollectieve arbeidsovereenkomst van 3 juni convention collective de travail du 3 juin 2004\n2004 tôt vaststelling van de forfaitaire bijdrage fixant la cotisation forfaitaire due au fonds de\naan het fonds voor bestaanszekerheid Con­ sécurité d'existence Constructiv (numéro\nstructiv (registratienummer: 72150/CO/124), d’enregistrement: 72150/CO/124), le montant\nhet kwartaalbedrag vast van de forfaitaire trimestriel de la cotisation forfaitaire pour le 3ième\nbijdrage voor het 3e kwartaal van 2026."},{"id":"e8","sourceId":"pc124-cao-2026-05-07-subsistence-fund-quarterly-contribution","passageId":"p-e6e090a2fe34a6d408c84186","quote":"Artikel 2. Het kwartaalbedrag van de forfaitaire Article 2. Le montant trimestriel de la cotisation\nbijdrage is voor het 3e kwartaal van 2026 forfaitaire pour le 3ième trimestre de 2026 est fixé\nvastgesteld op: à:\nCategorie A B C D Catégorie\nKengetal-bouw 024 / 224 054 / 254 044 / 244 026 / 226 Indice-construction\n644,00 633,00 633,00 553,00\n3e kwartaal 2026 3ième trimestre 2026\nEUR EUR EUR EUR"},{"id":"e9","sourceId":"pc124-cao-2026-05-07-subsistence-fund-quarterly-contribution","passageId":"p-18c4f2daec81123e2e6acfac","quote":"Artikel 3. In afwijking op artikel 2 gelden de Article 3. Par dérogation à l'article 2, les\nvolgende bedragen voor de arbeiders die na 30 montants suivants sont d'application pour les\njuni 2007 in dienst getreden zijn en die op het ouvriers engagés après le 30 juin 2007 et qui, au\nogenblik van de eerste indiensttreding bij de moment du premier engagement chez\nbetrokken werkgever de leeftijd van 25 jaar nog l'employeur concerné, n'ont pas encore atteint\nniet hebben bereikt: l'âge de 25 ans:\nCategorie A B C D Catégorie\nKengetal-bouw 024 / 224 054 / 254 044 / 244 026 / 226 Indice-construction\n444,00 433,00 433,00 353,00\n3e kwartaal 2026 3ième trimestre 2026\nEUR EUR EUR EUR\nDe bedragen vermeld in dit artikel zijn enkel van Les montants mentionnés au présent article\ntoepassing in het kwartaal van de eerste sont uniquement d'application pour le trimestre\nindiensttreding bij de betrokken werkgever en de du premier engagement chez l'employeur\ndaaropvolgende 7 kwartalen. Daarna gelden de concerné et les 7 trimestres qui suivent. Ensuite\nbedragen vermeld in artikel 2. les montants mentionnés à l'article 2 sont\nd'application."},{"id":"e10","sourceId":"pc124-cao-2026-05-07-subsistence-fund-quarterly-contribution","passageId":"p-61ed627d52f6cd5d0651970d","quote":"Artikel 4. Deze collectieve arbeidsovereen- Article 4. La présente convention collective de\nkomst is gesloten voor een bepaalde duur. Ze travail est conclue pour une durée déterminée.\ntreedt in werking op 1 juli 2026 en houdt op van Elle entre en vigueur le 1er juillet 2026 et expire le\nkracht te zijn op 30 september 2026. 30 septembre 2026."},{"id":"e11","sourceId":"constructiv-statutes-cao-2016","passageId":"p-e5a147b874f611703a4082a7","quote":"§ 2. De inning en de invordering van de bijdrage § 2. La perception et le recouvrement de la\nbedoeld in artikel 29, 6 wordt verricht volgens de\n0\ncotisation visée à l'article 29, 6 est effectuée selon\n0\nmodaliteiten vastgesteld bij een bij koninklijk besluit les modalités fixées par une convention collective\nalgemeen verbindend verklaarde collectieve de travail rendue obligatoire par arrêté royal fixant\narbeidsovereenkomst tot vaststelling van de la cotisation forfaitaire due au Fonds de sécurité"},{"sourceId":"constructiv-statutes-cao-2016","passageId":"p-2fdfba92833b0ebbe21c9624","quote":"treedt in werking op 1 oktober 2016 en wordt entre en vigueur le 1er octobre 2016 et est conclue","id":"e12"},{"id":"e13","sourceId":"constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11","passageId":"p-ad41b42967da3c1081679444","quote":"Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage\ndu 30 juin 2016, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 30 juni 2016,\nparitaire de la construction, relative à la modification et la coordination gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de\ndes statuts du ″Fonds de sécurité d’existence des ouvriers de la wijziging en de coördinatie van de statuten van het ″Fonds voor\nconstruction - fbz-fse Constructiv″ dans le cadre de l’intégration des bestaanszekerheid van de werklieden uit het bouwbedrijf - fbz-fse\nfonds sectoriels. Constructiv″ in het kader van de integratie van de sectorfondsen."},{"id":"e14","sourceId":"constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11","passageId":"p-709f2f04ea5fa5326245041c","quote":"MONITEUR BELGE — 07.09.2017 — BELGISCH STAATSBLAD 82473"},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e16","sourceId":"constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03","passageId":"p-b6560837f44889b97e619711","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de statuten van het fonds voor bestaanszekerheid \"Constructiv\"."},{"id":"e17","sourceId":"constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03","passageId":"p-513fbebe137d3401f59a5072","quote":"Inhoudstafel van 18 december 2026"},{"id":"e18","sourceId":"constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03","passageId":"p-8ff9d35300c0a405aa66fdd8","quote":"Artikel 4, § 1 van de statuten van Constructiv wordt aangevuld met een punt 16° dat als volgt luidt :\n\"16° een aanvullende vergoeding ten voordele van de arbeiders in een landingsbaan.\""},{"id":"e19","sourceId":"constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03","passageId":"p-e1b32dab4b0c2f889f679ca8","quote":"De als bijlage opgenomen wijziging treedt in werking op 1 januari 2026."},{"sourceId":"pc124-cao-2026-07-02-constructiv-quarterly-contribution","passageId":"p-d40e8a15300180b0b00efc1b","quote":"Neerlegging-Dépôt: 09/07/2026\nRegist-Enregistr.: 16/07/2026\nN°: 200905/CO/124","id":"e20"},{"sourceId":"pc124-cao-2026-07-02-constructiv-quarterly-contribution","passageId":"p-9ff6ca824a03ef8812c10586","quote":"Artikel 2. Het kwartaalbedrag van de forfaitaire Article 2. Le montant trimestriel de la cotisation\nbijdrage is voor het 4e kwartaal van 2026 forfaitaire pour le 4ième trimestre de 2026 est fixé\nvastgesteld op: à:\nCategorie A B C D Catégorie\nKengetal-bouw 024 / 224 054 / 254 044 / 244 026 / 226 Indice-construction\n644,00 633,00 633,00 553,00\n4e kwartaal 2026 4ième trimestre 2026\nEUR EUR EUR EUR","id":"e21"},{"sourceId":"pc124-cao-2026-07-02-constructiv-quarterly-contribution","passageId":"p-10a9a851e82505ae44d8c3c3","quote":"Artikel 3. In afwijking op artikel 2 gelden de Article 3. Par dérogation à l'article 2, les\nvolgende bedragen voor de arbeiders die na 30 montants suivants sont d'application pour les\njuni 2007 in dienst getreden zijn en die op het ouvriers engagés après le 30 juin 2007 et qui, au\nogenblik van de eerste indiensttreding bij de moment du premier engagement chez\nbetrokken werkgever de leeftijd van 25 jaar nog l'employeur concerné, n'ont pas encore atteint\nniet hebben bereikt: l'âge de 25 ans:\nCategorie A B C D Catégorie\nKengetal-bouw 024 / 224 054 / 254 044 / 244 026 / 226 Indice-construction\n444,00 433,00 433,00 353,00\n4e kwartaal 2026 4ième trimestre 2026\nEUR EUR EUR EUR\nDe bedragen vermeld in dit artikel zijn enkel van Les montants mentionnés au présent article\ntoepassing in het kwartaal van de eerste sont uniquement d'application pour le trimestre\nindiensttreding bij de betrokken werkgever en de du premier engagement chez l'employeur\ndaaropvolgende 7 kwartalen. Daarna gelden de concerné et les 7 trimestres qui suivent. Ensuite\nbedragen vermeld in artikel 2. les montants mentionnés à l'article 2 sont\nd'application.","id":"e22"},{"sourceId":"pc124-cao-2026-07-02-constructiv-quarterly-contribution","passageId":"p-6068a94df33a27ffa5b1bbd4","quote":"Artikel 4. Deze collectieve arbeidsovereen- Article 4. La présente convention collective de\nkomst is gesloten voor een bepaalde duur. Ze travail est conclue pour une durée déterminée.\ntreedt in werking op 1 oktober 2026 en houdt op Elle entre en vigueur le 1er octobre 2026 et expire\nvan kracht te zijn op 31 december 2026. Le 31 décembre 2026.","id":"e23"},{"sourceId":"pc124-cao-2026-07-02-constructiv-quarterly-contribution","passageId":"p-a356c9a92c141a3ac4a71af0","quote":"en op de paritaire de la Construction et aux ouvriers qu'ils\narbeiders die zij tewerkstellen, alsook op de occupent, ainsi qu'aux agences d'intérim pour\nuitzendkantoren voor de arbeiders die zij ter les ouvriers qu’elles mettent à la disposition des\nbeschikking stellen van de werkgevers die onder employeurs qui ressortissent à la Commission\nhet Paritair Comité voor het Bouwbedrijf paritaire de la Construction.\nressorteren.","id":"e24"},{"sourceId":"pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment","passageId":"p-0233d0f860b963e638b68827","quote":"2003, worden voor de berekening van de forfaitaire formules pour le calcul de la fraction des\nbijdrage de formules voor de berekening van de prestations IJ sont, pour le calcul de la cotisation\nprestatiebreuk IJ als volgt aangepast: forfaitaire, adaptées comme suit:\nVoor de tewerkstellingen die uitsluitend in Pour les occupations qui sont exclusivement\ndagen worden aangegeven, wordt de factor 'X' déclarées en jours, le facteur 'X' de la formule\nin de formule voor de berekening van de pour le calcul de la fraction des prestations IJ,\nprestatiebreuk IJ verhoogd met alle andere est augmenté de tous les autres jours déclarés\ndagen aangegeven als prestatiegegeven in de comme données relatives aux prestations dans\nDmfA, met inbegrip van de dagen gedekt door","id":"e25"},{"sourceId":"pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment","passageId":"p-372f921645dd7555416b39d1","quote":"Artikel 5. Met uitzondering van de bepalingen van Article 5. A l'exception des dispositions du\nhoofdstuk 3, wordt deze cao gesloten voor een chapitre 3, la présente CCT est conclue pour une\nonbepaalde duur en treedt in werking op 1 januari . durée indéterminée et entre en vigueur le t'\"\n2017. Ze heeft dezelfde opzeggingsmodaliteiten janvier 2017. Elle a des modalités de préavis\nals de cao die ze wijzigt. identiques à la CCT qu'elle modifie.","id":"e26"},{"sourceId":"pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment-binding-royal-decree-2018-06-27","passageId":"p-3888a896ddacec7966480d4b","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bij- Article 1er. Est rendue obligatoire la convention collective de travail\nlage overgenomen collectieve arbeidsovereenkomst van 12 okto- du 12 octobre 2017, reprise en annexe, conclue au sein de la\nber 2017, gesloten in het Paritair Comité voor het bouwbedrijf, tot Commission paritaire de la construction, fixant la cotisation forfaitaire\nvaststelling van de forfaitaire bijdrage aan het ″Fonds voor bestaans- due au ″Fonds de sécurité d’existence des ouvriers de la construction″\nzekerheid van de werklieden uit het bouwbedrijf″ en tot vaststelling et fixant le montant trimestriel de cette cotisation forfaitaire.\nvan het kwartaalbedrag van die forfaitaire bijdrage.\nBELGISCH STAATSBLAD — 27.07.2018 — MONITEUR BELGE 59507","id":"e27"},{"id":"e28","sourceId":"pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05","passageId":"p-54a45c9dc22841b49021946f","quote":"gelijk is aan 024, 026, 044, 054, 224, 226, 244 of 254 en met uitzondering pour lesquelles la caractéristique ″type de contrat d’apprentissage″\nvan de tewerkstellingen waarvoor het kenmerk ″type leercontract″ is est mentionnée, comme suit :\naangeduid, als volgt berekend :\nF x u (c) F x u (c)"},{"id":"e29","sourceId":"pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05","passageId":"p-afa9a84d7aecffce3f4adb75","quote":"- u (c) = de som, per werkgeverscategorie, van alle tewerkstellingen - u (c) = la somme, par catégorie d’employeur, de toutes les\nbedoeld in dit artikel u (c) kan niet groter zijn dan 1. occupations visées au présent article, u (c) ne peut être supérieure à 1."},{"id":"e30","sourceId":"pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05","passageId":"p-73028e25d3470d107b9f827f","quote":"Per arbeider mag de som van de resultaten van de per werkgevers- Par ouvrier, la somme des résultats de la formule visée au 1er alinéa\ncategorie toegepaste formule bedoeld in het 1e lid, niet hoger zijn dan et appliquée par catégorie d’employeur, ne peut être supérieure au\nhet hoogste kwartaalbedrag dat voor het kwartaal van toepassing is montant trimestriel le plus élevé qui est d’application pour le trimestre"},{"id":"e31","sourceId":"pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05","passageId":"p-8206f6ad6663c1d3fcea4358","quote":"overgenomen collectieve arbeidsovereenkomst van 9 februari 2006, du 9 février 2006, reprise en annexe, conclue au sein de la Commission"},{"id":"e32","sourceId":"pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05","passageId":"p-8206f6ad6663c1d3fcea4358","quote":"BELGISCH STAATSBLAD — 18.09.2006 − Ed. 2 — MONITEUR BELGE 47393"},{"id":"e33","sourceId":"pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05","passageId":"p-276cbb6470dfe3c3ab7bc5dc","quote":"wijzigt, treedt in werking op 1 april 2006 en heeft dezelfde geldigheids- construction″, entre en vigueur le 1er avril 2006 et a une durée et des"},{"id":"e34","sourceId":"pc124-cao-2006-02-09-fbz-contribution","passageId":"p-e2ae9596a79c95bbe4ce20b7","quote":"226, 244 of 254 en met uitzondering van de caractéristique 'type de contrat d'apprentissage'\ntewerkstellingen waarvoor het kenmerk 'type est mentionnée, comme suit :\nleerovereenkomst' is aangeduid, als volgt"},{"id":"e35","sourceId":"pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment","passageId":"p-0233d0f860b963e638b68827","quote":"Artikel 2. Artikel 3, 2e lid, van de voormelde cao Article 2. L'article 3, alinéa 2 de la CCT du 3 juin\nvan 3 juni 2004 wordt vervangen door de volgende 2004 précitée, est remplacé par la disposition\nbepaling: suivante:"},{"id":"e36","sourceId":"pc124-cao-2016-06-30-constructiv-safety-contribution","passageId":"p-e5838106bfbd8fb683759b34","quote":"a) 10,27% van het bedrag van het loon, a) 10,27% du montant du salaire, tel que fixé\nvastgesteld zoals in artikel 7, ter à l'article 7, pour financer une partie du\nfinanciering van een deel van het wettelijk pécule de vacances légal\nvakantiegeld\nb) 0,40% van het bedrag van het loon, b) 0,40% du montant du salaire tel que fixé à\nvastgesteld zoals in artikel 7, ter l'article 7, pour financer des missions dans"},{"id":"e37","sourceId":"pc124-cao-2016-06-30-constructiv-safety-contribution","passageId":"p-acf4ef56f163ec57aaf8c09c","quote":"Artikel 9. De in artikel 8 vastgestelde bedragen Article 9. Les taux fixés à l'article 8 sont majorés\nworden met 1,5% vermeerderd voor de de 1,5% pour les employeurs occupant moins de\nwerkgevers die minder dan twintig werknemers vingt travailleurs.\ntewerkstellen."},{"id":"e38","sourceId":"pc124-cao-2016-06-30-constructiv-safety-contribution","passageId":"p-13426106ac224b727c8a9f15","quote":"Artikel 11. Deze cao treedt in werking op 1 Article 11. La présente CCT entre en vigueur le\noktober 2016. 1er octobre 2016."},{"id":"e39","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-e14c380063eee24b2bc23893","quote":"voor het Bouwbedrijf ressorteren en op de paritaire de la Construction et aux ouvriers qu'ils"},{"id":"e40","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-aa28c3572e19e38f7dad0588","quote":"Artikel 6. Voor de arbeiders tewerkgesteld met Article 6. Pour les ouvriers occupés sous\neen flexi-job overeenkomst door een contrat flexi-job par une entreprise visée à\nonderneming bedoeld in artikel 1 zijn de l'article 1er, les cotisations sectorielles de\nsectorale bestaanszekerheidsbijdragen, sécurité d'existence, y compris les cotisations\ninclusief de bijdragen voor getrouwheidszegels pour les timbres fidélité et les timbres\nen weerverletzegels, niet verschuldigd. intempéries, ne sont pas dues."},{"id":"e41","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-81adee40570179287ab541c3","quote":"artikel 1 zijn bijgevolg uitgesloten van alle conséquent exclus de tous les avantages\nsectorale bestaanszekerheidsvoordelen. sectoriels de sécurité d'existence."},{"id":"e42","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-43803c41e23c3814476710f5","quote":"Ze treedt in werking op 1juli 2026 en verstrijkt op entre en vigueur le 1er juillet 2026 et expire le 30\n30juni 2027. juin 2027."},{"id":"e43","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-e94e3231a2fd2049aec1685c","quote":"komst van 16juli 2026 betreffende de flexi-jobs travail du 16 juillet 2026 relative aux flexi-jobs"},{"id":"e44","sourceId":"pc124-cao-2026-07-16-flexi-jobs","passageId":"p-d0887930aeafcb8e61b6de9f","quote":"inclusief de bijdragen voor getrouwheidszegels pour les timbres fidélité et les timbres"},{"id":"e45","sourceId":"rsz-fbz-table-2027-1","passageId":"p-e193ee9a801d2969ed8c7dda","quote":"De forfaitaire en procentuele bestaanszekerheidsbijdragen worden niet geïnd voor de flexi werknemers. (CAO van 16 juli 2026)"},{"id":"e46","sourceId":"pc124-cao-2016-06-30-constructiv-safety-contribution","passageId":"p-acf4ef56f163ec57aaf8c09c","quote":"De bijkomende bijdrage van 1,5% is eveneens La cotisation complémentaire d'1,5% est\nverschuldigd door de erkende uitzendkantoren également due par les agences d'intérim agréées\nvoor de arbeiders die zij ter beschikking stellen van pour les ouvriers qu'elles mettent à la disposition\nbouwbedrijven die minder dan twintig werknemers d'entreprises de construction qui occupent moins\ntewerkstellen. de vingt travailleurs."},{"id":"e47","sourceId":"rsz-fbz-table-2026-4","passageId":"p-f62dfb786e1af6068d8b30cb","quote":"- 20 en meer | - 20 et plus | 13.27 | S.F./F.S.\n- minder dan 20 | - moins de 20 | 14.77 | S.F./F.S."},{"id":"e48","sourceId":"rsz-fbz-table-2027-1","passageId":"p-38f4bc3f882cf86bc8b4c4f1","quote":"- 20 en meer | - 20 et plus | 13.27 | S.F./F.S.\n- minder dan 20 | - moins de 20 | 14.77 | S.F./F.S."},{"id":"e49","sourceId":"rsz-fbz-table-2027-1","passageId":"p-38f4bc3f882cf86bc8b4c4f1","quote":"024 | forfaitaire bijdrage Bouw | cotisation forfaitaire Construction\n- Algemeen | - Général | µ(c) x 644,00 EUR | -\n- Forfaitaire bijdrage werknemers -25 | - Cotisation forfaitaire travailleurs -25 | µ(c) x 444,00 EUR\n- Forfaitaire bijdrage nieuwe werknemer | - Cotisation forfaitaire nouveau travailleur | µ(c) x 384,00 EUR"},{"id":"e50","sourceId":"rsz-fbz-table-2027-1","passageId":"p-38f4bc3f882cf86bc8b4c4f1","quote":"026 | forfaitaire bijdrage Bouw | cotisation forfaitaire Construction\n- Algemeen | - Général | µ(c) x 553,00 EUR | -\n- Forfaitaire bijdrage werknemers -25 | - cotisation forfaitaire travailleur -25 | µ(c) x 353,00 EUR\n- Forfaitaire bijdrage nieuwe werknemer | - Cotisation forfaitaire nouveau travailleur | µ(c) x 293,00 EUR"},{"id":"e51","sourceId":"rsz-fbz-table-2027-1","passageId":"p-38f4bc3f882cf86bc8b4c4f1","quote":"044 en 054 | forfaitaire bijdrage Bouw | cotisation forfaitaire Construction\n- Algemeen | - Général | µ(c) x 633,00 EUR | -\n- Forfaitaire bijdrage werknemers -25 | - cotisation forfaitaire travailleurs -25 | µ(c) x 433,00 EUR\n- Forfaitaire bijdrage nieuwe werknemer | - Cotisation forfaitaire nouveau travailleur | µ(c) x 373,00 EUR"},{"id":"e52","sourceId":"rsz-fbz-table-2027-1","passageId":"p-e193ee9a801d2969ed8c7dda","quote":"Deze verlaagde forfaitaire bijdrage is van toepassing voor arbeiders die na 31 december 2026 in dienst getreden zijn en die in de 12 maanden voorafgaand aan de eerste indiensttreding bij de betrokken werkgever niet tewerkgesteld waren als arbeider ressorterend onder PC 124."},{"id":"e53","sourceId":"rsz-fbz-table-2027-1","passageId":"p-e193ee9a801d2969ed8c7dda","quote":"De verlaagde forfaitaire bijdrage is van toepassing in het kwartaal van de eerste indiensttreding bij de betrokken werkgever en in de 4 daaropvolgende kwartalen. Deze bijdrage is enkel van toepassing op tewerkstellingen binnen de werkgeverscategorieën 024, 026, 044 en 054 en niet op tewerkstellingen binnen de werkgeverscategorieën 224, 226, 244 en 254 van de uitzendsector."},{"id":"e54","sourceId":"rsz-fbz-table-2027-1","passageId":"p-e193ee9a801d2969ed8c7dda","quote":"Deze bijdrage geldt uitsluitend nog voor indiensttredingen tot uiterlijk 31 december 2026 en dit voor het kwartaal van indiensttreding bij de betrokken werkgever en de 7 daaropvolgende kwartalen."},{"id":"e55","sourceId":"rsz-fbz-table-2027-1","passageId":"p-e193ee9a801d2969ed8c7dda","quote":"De nieuwe verlaagde forfaitaire bijdrage wordt niet geïnd voor leerlingen met werknemerskengetal 035, noch voor leerlingen die vanaf 1 januari van het jaar waarin ze 19 worden, aangegeven worden onder het werknemerskengetal 015 (met vermelding van type leerling)."}],"actor":{"text":"Employers referred to in art. 27 (PC 124 employers) owing contributions to Constructiv.","evidenceIds":["e1"]},"action":{"text":"The amount of contributions due is fixed by collective agreements made generally binding by royal decree; art. 29 lists separate numbered contributions, each financing benefits referred to in art. 4, and a flat-rate contribution financing the other art. 4 benefits.","evidenceIds":["e1","e2","e3","e4","e5"]},"exceptions":[{"text":"Employments for which the DmfA characteristic 'type of apprenticeship contract' ('type leercontract' in the binding annex, 'type leerovereenkomst' in the deposited agreement) is indicated are left out of the flat-rate contribution: art. 3, first paragraph, of the agreement of 3 June 2004, as replaced by art. 2 of the agreement of 9 February 2006 (78902/CO/124).","evidenceIds":["e28","e34"]},{"text":"Manual workers employed by a PC 124 undertaking under a flexi-job contract: the sectoral subsistence-security contributions, including those for fidelity and bad-weather stamps, are not due for them, and they are excluded from all sectoral subsistence-security benefits (art. 6 of the PC 124 agreement of 15 October 2026 on flexi-jobs, 202768/CO/124, in force from 1 July 2026 to 30 June 2027 under its art. 8; it replaces the agreement of 16 July 2026, 201194/CO/124, which had the same clause). The RSZ table for the first quarter of 2027 (instruction, not law) says that neither the flat-rate nor the percentage contributions are collected for flexi-job workers. On the binding force of the agreement, see the limitations.","evidenceIds":["e39","e40","e41","e42","e43","e44","e45"]}],"timing":[{"text":"The agreement is generally binding under the royal decree of 11 August 2017 (Gazette 7 September 2017), with effect from 1 October 2016: under art. 32 of the Act of 5 December 1968 such a decree takes effect on the day the agreement enters into force, but never more than one year before its publication.","evidenceIds":["e13","e14","e15","e12"]},{"text":"The agreement of 19 March 2026, made generally binding by the royal decree of 3 December 2026 (Gazette 18 December 2026), only adds point 16° (a supplementary allowance for workers in an end-of-career job) to art. 4, § 1, of the statutes from 1 January 2026; it does not change art. 29.","evidenceIds":["e16","e17","e18","e19"]}],"quantities":[{"text":"Example rate (third quarter of 2026 only): agreement 200169/CO/124 of 7 May 2026 (deposited 20 May 2026, registered 11 June 2026), implementing art. 4 of the agreement of 3 June 2004 fixing the flat-rate contribution to Constructiv (72150/CO/124), sets the quarterly flat-rate contribution at EUR 644.00, 633.00, 633.00 and 553.00 for categories A, B, C and D (construction index codes 024/224, 054/254, 044/244 and 026/226); for workers hired after 30 June 2007 who were under 25 at their first hiring by the employer, EUR 444.00, 433.00, 433.00 and 353.00 in the quarter of first hiring and the 7 following quarters. It applies to PC 124 employers and to temporary-work agencies for workers placed with them, from 1 July to 30 September 2026. Art. 32, § 2 of the statutes refers the collection of the art. 29, 6° contribution to a binding agreement fixing the flat-rate contribution.","evidenceIds":["e6","e7","e8","e9","e10","e11"]},{"text":"Fourth quarter of 2026: agreement 200905/CO/124 of 2 July 2026 (deposited 9 July 2026, registered 16 July 2026) sets the same amounts, in force from 1 October to 31 December 2026: EUR 644.00, 633.00, 633.00 and 553.00 for categories A, B, C and D, and EUR 444.00, 433.00, 433.00 and 353.00 for workers hired after 30 June 2007 who were under 25 at their first hiring by the employer, in the quarter of first hiring and the 7 following quarters. It too covers PC 124 employers and temporary-work agencies for workers placed with them.","evidenceIds":["e20","e21","e22","e23","e24"]},{"text":"First quarter of 2027, from the RSZ table (instruction, not law; the underlying agreement is not archived): the full amounts stay EUR 644.00, 633.00, 633.00 and 553.00 for categories A, B, C and D. The reduced amounts for workers under 25 (EUR 444.00, 433.00, 433.00 and 353.00) apply only to workers hired up to 31 December 2026, for the quarter of hiring and the 7 following quarters. A new reduced contribution of EUR 384.00 (A), 373.00 (B and C) and 293.00 (D) applies to workers hired after 31 December 2026 who were not employed as PC 124 manual workers in the 12 months before their first hiring by the employer, for the quarter of first hiring and the 4 following quarters; it does not apply to temporary-work agencies, and it is not collected for the apprentices the table names.","evidenceIds":["e49","e50","e51","e52","e53","e54","e55"]},{"text":"Calculation of the quarterly flat-rate contribution (art. 3 of the agreement of 3 June 2004, as replaced by art. 2 of the agreement of 9 February 2006): per employer category it is F x μ(c), where F is the quarterly amount and μ(c) the sum of the performance fractions (prestatiebreuk) of the worker's employments in that category, at most 1. Per worker, the sum over the categories may not exceed the highest quarterly amount that applies for the quarter; where needed the highest result is reduced to that end. The fraction is based on the days or hours declared for the worker in the DmfA, so the amount due for a worker can be lower than the full quarterly amount; its formulas, in the second paragraph of that art. 3, were last replaced in the archived texts by art. 2 of the agreement of 12 October 2017 (142822/CO/124), for an indefinite period. Binding force: the agreement of 9 February 2006 is generally binding under the royal decree of 5 August 2006 (Gazette 18 September 2006), art. 2 from its entry into force on 1 April 2006; that of 12 October 2017 under the royal decree of 27 June 2018 (Gazette 27 July 2018), where art. 32 of the Act of 5 December 1968 limits the retroactive effect to one year before publication, so from 27 July 2017.","evidenceIds":["e28","e29","e30","e35","e25","e26","e31","e32","e33","e27","e15"]},{"text":"Wage-based contributions, next to the flat-rate one: agreement 134503/CO/124 of 30 June 2016 (from 1 October 2016, indefinite), art. 8, set 10.27% of the wage to finance part of the statutory holiday pay and 0.40% for tasks in competence management, career guidance, inflow and well-being at work; art. 9 adds a further contribution of 1.5% ('met 1,5% vermeerderd'; 'bijkomende bijdrage van 1,5%') for employers with fewer than twenty workers, also owed by recognised temporary-work agencies for manual workers placed with construction firms of that size. These are not the whole percentage collected: the RSZ tables for the fourth quarter of 2026 and the first quarter of 2027 (instruction, not law) show a percentage contribution of 13.27% for construction employers with twenty or more workers and 14.77% for smaller ones, so the 1.5 is added as percentage points of the wage.","evidenceIds":["e36","e37","e38","e46","e47","e48"]}],"limitations":["Research package rq-e929ab12b9da432196f0751d6e640ea5; reading of the deposited PC 124 collective agreement of 30 June 2016 (134501/CO/124, deposited 6 July 2016, registered 10 August 2016) amending and coordinating the statutes of the subsistence-security fund fbz-fse Constructiv (CAO text with annexes; bilingual two-column PDF, Dutch quoted).","The agreement entered into force on 1 October 2016 for an indefinite period and is generally binding from that date (royal decree of 11 August 2017, archived as constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11). The agreement of 19 March 2026 (199672/CO/124, archived as constructiv-statutes-cao-2026) states in its art. 2 that the statutes were last amended by the agreement of 30 June 2016; amendments after 19 March 2026 were not checked.","Two-column extraction interleaves Dutch and French on each line and has OCR errors (e.g. '9°' rendered as 'go', '1°' as 't,'); quotes keep the extracted characters.","Art. 29 passage p-2a871ff6d1e2bc50489419c8 is badly extracted (numbering split over lines, OCR '4a', '50' for 4°, 5°); the mapping of each contribution to an art. 4 item is read from fragments and must be checked against the original PDF. Passage p-fd789a0d37a62ef7fddcb624 read as neighbouring context. Flat-rate amounts: only those for the third and fourth quarters of 2026 and the first quarter of 2027 are stated.","Rates: evidence e6-e11 are agreement 200169/CO/124 of 7 May 2026 (pc124-cao-2026-05-07-subsistence-fund-quarterly-contribution, bilingual FOD WASO PDF) for the third quarter of 2026; that rate expired on 30 September 2026. Agreement 200905/CO/124 of 2 July 2026 (pc124-cao-2026-07-02-constructiv-quarterly-contribution) covers the fourth quarter and expires on 31 December 2026; the amounts for the first quarter of 2027 are known here only from the RSZ table (rsz-fbz-table-2027-1), because the agreement that sets them is not archived. Not archived: a royal decree making 200169 or 200905 generally binding, and the original agreement of 3 June 2004 (72150/CO/124) they implement. Its calculation rule (art. 3) is archived as replaced by the agreement of 9 February 2006 (pc124-cao-2006-02-09-fbz-contribution) and amended by that of 12 October 2017. The activities of categories A (index 24), B (54), C (44) and D (26) are listed, not exhaustively ('onder meer'), in art. 6 of agreement 134503/CO/124 of 30 June 2016 (pc124-cao-2016-06-30-constructiv-safety-contribution, p-a47b22687a78f24f2fc904b6, p-7dd61f137c45625004635435, p-4d4d4aca91b26b8b74889527, p-be9067242cae9414e4c1d12f); that the flat-rate agreements use the same categories is read from the matching letters and index codes. That this flat-rate contribution is the art. 29, 6° contribution is read from the matching wording in art. 32, § 2, not stated in either text.","Wage-based contributions: no royal decree making agreement 134503/CO/124 generally binding was found in the archive, so its general binding force is not established here. Later agreements of the sector still refer to its 0.40% contribution (pc124-training-financing-cao-binding-2024-01-08); no later agreement changing the rates was searched. The difference between the 13.27% of the RSZ tables and 10.27% + 0.40% is 2.60 points. It equals the 2.6% contribution for the pay of the construction rest days in art. 6 of royal decree no. 213 of 26 September 1983 (p-14076ff1293f4eedae72d238; lk-77b1d2b0-fd0b-4430-ad48-62972250ecde), which RSZ also collects for the fund; that match is an inference, because the table gives no breakdown.","Flexi-job workers: no royal decree making agreement 202768/CO/124 or 201194/CO/124 generally binding was found in the archive, so whether art. 6 binds employers that are not members of a signatory organisation is not settled here; the RSZ table makes no distinction between employers.","No executable rule; empty collections do not imply absence."]}
```

## lk-b18f1288-1abf-4994-9411-b8616a268719

- inputSha256: `f1687f8ad43f30f8a605b2b56bee05f50f1b0352f9d94109db6b21e2685f6b77`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-0f3516436078da9655d7fa8a (cited), fps-employment-posting-sheet-pc124-en/p-8f994aea36f0b3fb7f786498 (cited), fps-employment-posting-sheet-pc124-en/p-da3dbf7067a2ca7d7b5ae579 (cited), fps-employment-posting-sheet-pc124-en/p-9f688e26c6ad8890ce8c5ea4 (context), fps-employment-posting-sheet-pc124-en/p-b44440f33bf8ec0b7fe32e8f (cited), fps-employment-posting-sheet-pc124-en/p-719be04aa876464aca2df40d (cited), fps-employment-posting-sheet-pc124-en/p-aa030808effcd61b2fe65905 (context), fps-employment-posting-sheet-pc124-en/p-dac06528176c6ee3041c7ed8 (context), pc124-cao-2005-12-22-working-time/p-8afbcd50ed5009305b0cc396 (cited), pc124-cao-2005-12-22-working-time/p-cf2f751f43d0143cd8c7a445 (cited), pc124-cao-2005-12-22-working-time/p-754ec217d2a1f4ba5a2c3ba9 (context), pc124-cao-2005-12-22-working-time/p-b0d2593af847ed46c9083ad6 (context), pc124-cao-2005-12-22-working-time/p-d5ababe5f83bce3283636483 (cited), pc124-cao-2005-12-22-working-time/p-8c773676840b4835506e28fe (context), pc124-cao-2005-12-22-working-time/p-d4115ea9d46aa56f7158a392 (context), pc124-cao-2005-12-22-working-time/p-a69b4039acd31f4d4a276269 (cited), pc124-cao-2005-12-22-working-time/p-a3dc2c4bcb7313d4faed831d (cited), pc124-cao-2005-12-22-working-time/p-b329a3d546e3e5d554a6434c (context), pc124-cao-2005-12-22-working-time/p-c9193ac3896d8796b5a6f5c2 (cited), pc124-cao-2005-12-22-working-time/p-13557efdf521117ee6a05f38 (context), pc124-cao-2005-12-22-working-time/p-8f4ee4c3eddcd42a66f77c33 (context), pc124-cao-2005-12-22-working-time/p-63d3123d63bc90c984f5ded3 (cited), pc124-cao-2005-12-22-working-time/p-48b823c28ee12ee5dd86147b (cited), pc124-cao-2005-12-22-working-time/p-491c64f5ab751b917871e70c (context), pc124-cao-2005-12-22-working-time/p-a20fc9ad7ae77bdaffa6e630 (cited), pc124-cao-2005-12-22-working-time/p-80a71aaa840cbd68dfb3dad1 (context), pc124-cao-2005-12-22-working-time/p-b86231c5b42aec4efa9d70cb (context), pc124-cao-2005-12-22-working-time/p-914ef690f303c9b0135d8c17 (cited), pc124-cao-2005-12-22-working-time/p-27762598926a4a6086a1fe8e (cited), pc124-cao-2005-12-22-working-time/p-e5361f062f926b56d3ab0dac (cited), pc124-cao-2005-12-22-working-time/p-ac96c6fd42bc4b2bc5562810 (cited), pc124-cao-2005-12-22-working-time/p-ff4fab2d9dc9040a3b4f4f8e (cited), pc124-cao-2005-12-22-working-time/p-7926c6e52eb96b8d735a488d (cited), pc124-cao-2005-12-22-working-time/p-b699af3c3138ed6b484961c7 (cited), pc124-cao-2005-12-22-working-time/p-e6c928bee848122efab82903 (cited), pc124-cao-2005-12-22-working-time/p-f9067ba0ac580f4270931905 (cited), fps-employment-posting-sheet-pc124-en/p-3f38561865cc3f8c9e2292f7 (context), pc124-cao-2005-12-22-working-time/p-c32737637b3f1b2b4519b300 (cited), pc124-cao-2005-12-22-working-time/p-5c90e93e41e1fa77bf18743b (cited), pc124-cao-2005-12-22-working-time/p-e5d66ea11cd43200b45c0dd7 (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-b705527a45529e9b8f0c366d (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-9d7b8f1f72cfec6d4f68f80c (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-87feb53f60354fd0b4c92e82 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-cfa653571ac8d1b9138c018e (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-2005-12-22-working-time/p-15d624a7b82bc7bb327799d3 (context), pc124-cao-2005-12-22-working-time/p-f434cf5c2271793cda31e142 (context), pc124-cao-2005-12-22-working-time/p-4cbccd595557cf3aa1728443 (cited), pc124-cao-2005-12-22-working-time/p-fae96c201b46df57eaa899fc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b18f1288-1abf-4994-9411-b8616a268719","kind":"exception","title":"PC 124 sectoral flexible week (CLA 78810 arts. 14-20 and 36-50): after accession and approval, the employer may raise the 40-hour week by up to 5 hours to meet production needs, at most 1 extra hour a day Monday to Friday; the 40-hour average over 12 months is kept by full paid rest days (one per 8 extra hours, granted as art. 17 prescribes); extra hours are paid at the normal rate when the rest days are granted","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-8f994aea36f0b3fb7f786498","quote":"Art. 16. By applying the sectorial regulation of the flexible working week, the employer may adjust the"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-8f994aea36f0b3fb7f786498","quote":"increase up to 5 hours."},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-8f994aea36f0b3fb7f786498","quote":"to Friday, extending the working hours up to 1 hour per day as compared to the daily working hours"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-da3dbf7067a2ca7d7b5ae579","quote":"Art. 17. § 1. Compliance with the weekly duration referred to in Article 8 shall be done by granting full"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-719be04aa876464aca2df40d","quote":"Art. 49. The additional hours of the week credit referred to in Art.16 or Art.30 shall be paid at the"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-719be04aa876464aca2df40d","quote":"The wage for these additional hours will be paid at the moment the full rest days are granted."},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-0f3516436078da9655d7fa8a","quote":"Art. 14. The sectorial regulation of flexible working week is an alternative to the scheme organized by"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-cf2f751f43d0143cd8c7a445","quote":"visées à l'article 1 e r , après que l'employeur ait"},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-cf2f751f43d0143cd8c7a445","quote":"adhéré au régime sectoriel conformément aux"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-d5ababe5f83bce3283636483","quote":"§ 4. L'employeur joint à son formulaire d'adhésion"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a69b4039acd31f4d4a276269","quote":"est considéré comme ayant été approuvé."},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a69b4039acd31f4d4a276269","quote":"En cas de refus motivé d'approbation dans le délai"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c9193ac3896d8796b5a6f5c2","quote":"dans un délai de six semaines à"},{"id":"e14","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-63d3123d63bc90c984f5ded3","quote":"semaine de travail flexible entraîne renonciation,"},{"id":"e15","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-63d3123d63bc90c984f5ded3","quote":"régime général visé à l'article 12."},{"id":"e16","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a20fc9ad7ae77bdaffa6e630","quote":"d'un contrat de travail à durée indéterminée ou"},{"id":"e17","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a20fc9ad7ae77bdaffa6e630","quote":"d'un contrat de travail pour un travail nettement"},{"id":"e18","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-914ef690f303c9b0135d8c17","quote":"s'engage à maintenir le niveau de l'emploi dans"},{"id":"e19","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a3dc2c4bcb7313d4faed831d","quote":"Article 47. § 1 e r . L'employeur joint les horaires de"},{"id":"e20","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-e5361f062f926b56d3ab0dac","quote":"§ 2. Les ouvriers sont préalablement informés, par"},{"id":"e21","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-e5361f062f926b56d3ab0dac","quote":"la voie d'affichage dans les locaux de l'entreprise"},{"id":"e22","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7926c6e52eb96b8d735a488d","quote":"§ 2. La compensation s'opère à raison d'un jour de"},{"id":"e23","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7926c6e52eb96b8d735a488d","quote":"repos par tranche de 8 heures complémentaires"},{"id":"e24","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7926c6e52eb96b8d735a488d","quote":"mois visée à l'article 48 dès que survient:"},{"id":"e25","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7926c6e52eb96b8d735a488d","quote":"• une ou plusieurs journées d'intempéries qui, à"},{"id":"e26","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7926c6e52eb96b8d735a488d","quote":"• une période de manque de travail pour causes"},{"id":"e27","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-b699af3c3138ed6b484961c7","quote":"§ 3. Le repos ne peut être octroyé à d'autres"},{"id":"e28","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-b699af3c3138ed6b484961c7","quote":"• la limite interne de 65 heures visée à l'article"},{"id":"e29","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-b699af3c3138ed6b484961c7","quote":"le solde d'heures complémentaires avant la fin"},{"id":"e30","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-e6c928bee848122efab82903","quote":"17 doit coïncider avec un jour durant lequel"},{"id":"e31","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-b44440f33bf8ec0b7fe32e8f","quote":"Art. 48. The average working week of 40 hours shall be observed over a continuous period of 12"},{"id":"e32","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-b44440f33bf8ec0b7fe32e8f","quote":"so, the period is determined from 1 April to 31 March of the following year."},{"id":"e33","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-ac96c6fd42bc4b2bc5562810","quote":"période est fixée du 1 e r avril au 31 mars de l'année"},{"id":"e34","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5c90e93e41e1fa77bf18743b","quote":"être payée au plus tard au premier jour de paie qui"},{"id":"e35","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-48b823c28ee12ee5dd86147b","quote":"concurrence d'un nombre maximum de 5 heures."},{"id":"e36","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-48b823c28ee12ee5dd86147b","quote":"du lundi au vendredi à raison d'une heure par jour"},{"id":"e37","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c32737637b3f1b2b4519b300","quote":"rémunérées au taux normal du salaire horaire de"},{"id":"e38","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-48b823c28ee12ee5dd86147b","quote":"semaine de travail flexible permet à l'employeur"},{"id":"e39","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-48b823c28ee12ee5dd86147b","quote":"l'article 8 aux besoins de la production, en"},{"id":"e40","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-ff4fab2d9dc9040a3b4f4f8e","quote":"de jours complets de repos rémunérés."},{"id":"e41","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"},{"id":"e42","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail\novergenomen collectieve arbeidsovereenkomst van 22 december 2005, du 22 décembre 2005, reprise en annexe, conclue au sein de la\ngesloten in het Paritair Comité voor het bouwbedrijf, betreffende de Commission paritaire de la construction, relative à l’organisation du\narbeidstijdorganisatie. temps de travail."},{"id":"e43","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"72200 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE"},{"id":"e44","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e45","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-f9067ba0ac580f4270931905","quote":"porte pas préjudice à l'application de la limite"},{"id":"e46","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-f9067ba0ac580f4270931905","quote":"interne des 130 heures déterminée par l'article 3"},{"id":"e47","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-8afbcd50ed5009305b0cc396","quote":"de la convention collective de travail du 29"},{"id":"e48","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-8afbcd50ed5009305b0cc396","quote":"septembre 2005 portant exécution de l'article 26bis"},{"id":"e49","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-27762598926a4a6086a1fe8e","quote":"comportant au minimum une période d'application"},{"id":"e50","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-27762598926a4a6086a1fe8e","quote":"et au maximum deux périodes d'application"},{"id":"e51","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-27762598926a4a6086a1fe8e","quote":"période ininterrompue de 12 mois visée à l'article"},{"id":"e52","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"Artikel 5. De bepalingen van deze overeenkomst"},{"id":"e53","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"zijn van toepassing op de in artikel 1 bedoelde"},{"id":"e54","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"werknemers die voltijds zijn tewerkgesteld."}],"actor":{"text":"PC 124 employer applying the sectoral flexible working week (alternative to Labour Act article 20bis) to manual workers who are employed full-time (art. 5 of the CLA of 22 December 2005).","evidenceIds":["e1","e7","e52","e53","e54"]},"action":{"text":"May adapt the 40-hour week of art. 8 to the needs of production by raising it by up to 5 hours; the week credit is used Monday to Friday, at most 1 hour a day above the daily hours in the work rules. Compliance with the art. 8 weekly duration is achieved by granting full paid rest days.","evidenceIds":["e1","e2","e3","e4","e35","e36","e38","e39","e40"]},"conditions":[{"text":"The regime applies only after the employer has acceded to it under the procedures of chapter 6 (art. 20): act of accession or joint accession agreement, with a document listing the schedules that may be applied (art. 40 § 4), approved by the Restricted Committee, which decides within six weeks of the complete file (extendable by two); without a decision in time the accession is deemed approved, after a reasoned refusal it does not count as made under the CLA (arts. 45-46). The accession is temporary: it covers at least one and at most two application periods, each the uninterrupted 12-month period of art. 48 (art. 39).","evidenceIds":["e8","e9","e10","e11","e12","e13","e49","e50","e51"]},{"text":"Using the sectoral flexible week means waiving, during the application period, the general flexible-week regime of Labour Act art. 20bis (arts. 14-15).","evidenceIds":["e7","e14","e15"]},{"text":"The provisions of the agreement apply only to the workers referred to in art. 1 (PC 124 blue-collar workers) who are employed full-time (art. 5); it gives no basis to use this regime for part-time workers.","evidenceIds":["e52","e53","e54"]},{"text":"The workers concerned must be employed under an open-ended contract or a contract for clearly defined work (art. 36), and the firm undertakes to maintain its level of employment during the application period (art. 38).","evidenceIds":["e16","e17","e18"]},{"text":"The schedules are added to the work rules, which amends them for the application period, and the workers are informed beforehand, by posting in the firm's premises or on the sites, of the weekly schedule resulting from the use of the credit (art. 47).","evidenceIds":["e19","e20","e21"]}],"timing":[{"text":"One rest day per 8 extra hours worked, granted during the uninterrupted 12-month period of art. 48 as soon as one or more bad-weather days, or a period of lack of work for economic reasons, occur that would otherwise have justified temporary unemployment of these workers (art. 17 § 2).","evidenceIds":["e22","e23","e24","e25","e26"]},{"text":"Rest may be granted at other moments only if the internal limit of 65 hours referred to in Labour Act art. 26bis is reached, or the days of § 2 are insufficient to clear the balance of extra hours before the end of the 12-month period (art. 17 § 3). Art. 19: this does not affect the internal limit of 130 hours set by art. 3 of the collective agreement of 29 September 2005 that implements Labour Act art. 26bis.","evidenceIds":["e27","e28","e29","e45","e46","e47","e48"]},{"text":"The rest day must fall on a day on which the worker would normally have worked (art. 18).","evidenceIds":["e30"]},{"text":"The 40-hour average is respected over an uninterrupted period of 12 months whose start and end the employer sets in the application deed; failing that, 1 April to 31 March of the following year (art. 48).","evidenceIds":["e31","e32","e33"]},{"text":"If the rest cannot be granted before the employment contract ends, the extra hours are paid at the latest on the first pay day after the contract ends (art. 50).","evidenceIds":["e34"]}],"quantities":[{"text":"Up to 5 extra hours a week, at most 1 extra hour a day, Monday to Friday.","evidenceIds":["e2","e3","e35","e36"]},{"text":"Extra week-credit hours are paid at the normal hourly rate when the rest days are granted (art. 49).","evidenceIds":["e5","e6","e37"]}],"limitations":["Research packages rq-5b9b1c7013e48234863d6b173d10278e, rq-835b074f5a2367847f413d16aacefef8 (batch P1-034). Passages cited as surrounding context or as the parallel language version, outside these packages: p-0f3516436078da9655d7fa8a.","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Working-time organisation CLA of 22 December 2005 (78810), amended by CLAs of 8 October 2009 (96322) and 26 June 2023 (181723), as summarised on the sheet.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","LR5 improvement 2026-12-11: the kind is now 'exception' (the regime permits a derogation from the art. 8 weekly duration; the schema has no permission kind); the employer's duties are the rest days and payment. The conditions and timing of arts. 15, 17 §§ 2-3, 18, 20, 36, 38, 40 § 4, 45-48 and 50 are added from the deposited CLA of 22 December 2005 (78810/CO/124, pc124-cao-2005-12-22-working-time), and art. 16 now reads 'needs of production' instead of 'increased production'. The internal limits of 65 hours (art. 17 § 3) and 130 hours (art. 19) are quoted as written; whether the later changes to Labour Act art. 26bis and CLA 123050 (91/143 hours) change those limits for this regime was not settled here. The monthly statements, Fund control and the employer's specific advantage (arts. 21-28, 51-52) are not part of this record; related records: lk-dc71afc9-dcf8-4124-b83e-682be982db41, lk-b7a81ce9-b803-4ec7-89cb-c9a7734d14ce, lk-f7267aaa-4d51-433a-84a9-945468ee851d, lk-e9907407-788a-417b-97f1-497f36eb6fc8, lk-f8b1b9f3-0d86-4149-8c3e-6e973bd02356, lk-6dc16ad6-c5c1-43bb-b00c-89ec1a9dfb09. The royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006) declares CLA 78810 generally binding, with effect from 1 January 2006 (art. 32 of the Act of 5 December 1968)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e41","e42","e43","e44"],"note":"Start date that the CLA of 22 December 2005 sets for itself. The royal decree of 24 September 2006 makes the CLA generally binding from the same date: it was published on 15 December 2006, less than one year after 1 January 2006 (art. 32 of the Act of 5 December 1968). The archived amending CLAs of 8 October 2009, 1 July 2011, 12 June 2014 and 26 June 2023 do not change the articles quoted here."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-bfd5e17d-99e7-4816-8556-21715c483ad5

- inputSha256: `c5b4790a0172e1d6671cd7a9be972d136dcf4fe27bc23b33e42869b944de33d1`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-9de24ea6979143c8b227761a (context), employment-contracts-act-1978/p-d9c9e135144d2300a0293d37 (cited), employment-contracts-act-1978/p-e40b69505aba3fa2f9381171 (cited), unified-status-act-2013-12-26/p-b07e30b8233be9c6a62b4aab (context), unified-status-act-2013-12-26/p-39453a5761f30f3617bcca5e (cited), unified-status-act-2013-12-26/p-ad9551d7c9561edf69b8a703 (context), unified-status-act-2013-12-26/p-955b6564183c728412e0fa48 (context), unified-status-act-2013-12-26/p-d8c8d363a8c0105844ccae22 (cited), unified-status-act-2013-12-26/p-edf99391c00c44c565054b5d (context), unified-status-act-2013-12-26/p-5c4a9b47f4d1d138bbea1eca (cited), unified-status-act-2013-12-26/p-47141779587a13949be5ac3f (context), unified-status-act-2013-12-26/p-65d9b56f6dc2b2be00d7981b (context), unified-status-act-2013-12-26/p-f5e34955c0e9819572ebb8f1 (cited), unified-status-act-2013-12-26/p-4ef8889d83f31b15ca96d75d (context), employment-contracts-act-1978/p-45afdad22fd4bd8305d241e2 (context), employment-contracts-act-1978/p-7624e41109c28d34f01f6afb (cited), employment-contracts-act-1978/p-f347f80fa509adfc5c59ed7e (context), employment-contracts-act-1978/p-69fcc97c862d58a29ee90970 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bfd5e17d-99e7-4816-8556-21715c483ad5","kind":"financial","title":"Blue-collar guaranteed wage for non-occupational sickness or accident: seven days normal wage, then seven days at 60% of the capped wage","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-d9c9e135144d2300a0293d37","quote":"heeft de werkman ten laste van zijn werkgever recht op zijn normaal loon gedurende een periode van zeven dagen (en op 60 pct. van het gedeelte van dat loon dat de loongrens die in aanmerking komt voor de berekening van de uitkeringen van de ziekte- en invaliditeitsverzekering niet overschrijdt, gedurende de zeven daaropvolgende dagen)"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-d9c9e135144d2300a0293d37","quote":"Het recht op loon gaat in wanneer de werkman zonder onderbreking gedurende ten minste ��n maand in dienst van dezelfde onderneming is gebleven."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-d9c9e135144d2300a0293d37","quote":"kan hij op het eerste lid bedoelde loon aanspraak maken voor de overblijvende dagen"},{"id":"e4","sourceId":"unified-status-act-2013-12-26","passageId":"p-39453a5761f30f3617bcca5e","quote":"worden het tweede, het derde en het vierde lid opgeheven."},{"id":"e5","sourceId":"unified-status-act-2013-12-26","passageId":"p-d8c8d363a8c0105844ccae22","quote":"HOOFDSTUK 3. - Wijzigingen met het oog op de afschaffing van de carenzdag"},{"id":"e6","sourceId":"unified-status-act-2013-12-26","passageId":"p-5c4a9b47f4d1d138bbea1eca","quote":"Deze wet treedt in werking op 1 januari 2014, met uitzondering van artikel 96"},{"id":"e7","sourceId":"unified-status-act-2013-12-26","passageId":"p-f5e34955c0e9819572ebb8f1","quote":"Inwerkingtreding : 1 januari 2014"},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-7624e41109c28d34f01f6afb","quote":"Inwerkingtreding : 1 september 1978"},{"sourceId":"employment-contracts-act-1978","passageId":"p-d9c9e135144d2300a0293d37","quote":"bedoelde loon is niet opnieuw verschuldigd, wanneer zich een nieuwe arbeidsongeschiktheid voordoet binnen de eerste [7 acht weken]7 die volgen op het einde van de periode van arbeidsongeschiktheid","id":"e9"},{"sourceId":"employment-contracts-act-1978","passageId":"p-d9c9e135144d2300a0293d37","quote":"voor het nog te lopen gedeelte van de periode van (veertien) dagen","id":"e10"},{"sourceId":"employment-contracts-act-1978","passageId":"p-d9c9e135144d2300a0293d37","quote":"wanneer de werkman door middel van een geneeskundig getuigschrift bewijst dat deze nieuwe arbeidsongeschiktheid te wijten is aan een andere ziekte of aan een ander ongeval.","id":"e11"},{"sourceId":"employment-contracts-act-1978","passageId":"p-e40b69505aba3fa2f9381171","quote":"(7)<W 2025-12-19/20, art. 37, 118; Inwerkingtreding : 01-01-2026>","id":"e12"},{"sourceId":"employment-contracts-act-1978","passageId":"p-d9c9e135144d2300a0293d37","quote":"die een ongeval heeft opgelopen naar aanleiding van een lichaamsoefening uitgevoerd tijdens een sportcompetitie of -exhibitie waarvoor de inrichter toegangsgeld ontvangt en waarvoor de deelnemers in om het even welke vorm een loon ontvangen;","id":"e13"},{"sourceId":"employment-contracts-act-1978","passageId":"p-d9c9e135144d2300a0293d37","quote":"wiens arbeidsongeschiktheid voortspruit uit een door hem gepleegde zware fout.","id":"e14"},{"sourceId":"employment-contracts-act-1978","passageId":"p-d9c9e135144d2300a0293d37","quote":"van een aangepast of ander werk met toepassing van artikel 100, � 2, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, geco�rdineerd op 14 juli 1994, geen loon ten laste van de werkgever in geval van arbeidsongeschiktheid wegens een ziekte, andere dan een beroepsziekte, die is opgetreden tijdens deze periode, of wegens een ongeval dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, dat is opgetreden tijdens dezelfde periode.","id":"e15"},{"sourceId":"employment-contracts-act-1978","passageId":"p-d9c9e135144d2300a0293d37","quote":"heeft de werkman die wordt tewerkgesteld in toepassing van artikel 17, � 1, eerste lid, 1� en 3� tot 7�, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en met naleving van alle voorwaarden bepaald in artikel 17 van voormeld koninklijk besluit van 28 november 1969, geen recht op loon verschuldigd in geval van arbeidsongeschiktheid wegens een ziekte, andere dan een beroepsziekte, of wegens een ongeval, dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, tenzij dit loon wordt voorzien door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.","id":"e16"},{"sourceId":"employment-contracts-act-1978","passageId":"p-e40b69505aba3fa2f9381171","quote":"(4)<W 2022-03-17/11, art. 5, 102; Inwerkingtreding : 01-01-2022>","id":"e17"},{"id":"e18","sourceId":"employment-contracts-act-1978","passageId":"p-d9c9e135144d2300a0293d37","quote":"In geval de arbeidsongeschiktheid aansluit op de afwezigheid wegens het overlijden van de echtgenoot of echtgenote of samenwonende partner, van een kind van de werknemer of van zijn echtgeno(o)t(e) of samenwonende partner, worden de dagen van afwezigheid"},{"id":"e19","sourceId":"employment-contracts-act-1978","passageId":"p-d9c9e135144d2300a0293d37","quote":"vanaf de vierde dag aangerekend op de periode van het gewaarborgd loon zoals bepaald in dit artikel, op voorwaarde dat deze vierde dag aansluit op een derde dag afwezigheid toegestaan"},{"id":"e20","sourceId":"employment-contracts-act-1978","passageId":"p-d9c9e135144d2300a0293d37","quote":"bepaalt de Koning de aanrekening op de periode van het gewaarborgd loon"},{"id":"e21","sourceId":"employment-contracts-act-1978","passageId":"p-e40b69505aba3fa2f9381171","quote":"(3)<W 2021-06-27/18, art. 6, 100; Inwerkingtreding : 25-07-2021>"}],"actor":{"text":"Employer of a manual worker (werkman).","evidenceIds":["e1"]},"action":{"text":"Owes the worker the normal wage for the first seven days of incapacity for work caused by illness other than an occupational disease or by an accident other than a work or commuting accident, and 60% of the part of that wage under the sickness-insurance wage ceiling for the next seven days.","evidenceIds":["e1"]},"conditions":[{"text":"Incapacity caused by non-occupational illness or by an accident that is not a work accident or commuting accident.","evidenceIds":["e1"]},{"text":"The text as archived makes the right start after at least one month of uninterrupted service with the same undertaking; a worker who reaches that seniority during the guaranteed-wage period is paid for the remaining days.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"Relapse: not owed again for a new incapacity that starts within the first eight weeks after the end of an incapacity for which this wage was paid, except for the days left of the fourteen-day period, or where the worker proves by medical certificate that the new incapacity is due to another illness or accident (art. 52, § 2; eight weeks since 1 January 2026; see lk-1a1f621d-3936-4d87-bfbd-9c18ed0e2049).","evidenceIds":["e9","e10","e11","e12"]},{"text":"Not owed for an accident during a sports competition or exhibition for which the organiser charges admission and the participants are paid, or for incapacity caused by the worker's own serious fault (art. 52, § 3; see lk-692207fa-08c8-4c5a-810c-3b04242065c2).","evidenceIds":["e13","e14"]},{"text":"Not owed for a non-occupational illness or accident that arises while the worker performs adapted or other work under art. 100, § 2, of the health insurance law (art. 52, § 5; see lk-4e5334ab-3fe6-4d9b-9f5a-209252f9260a).","evidenceIds":["e15"]},{"text":"Not owed to workers employed under art. 17, § 1, first subparagraph, 1° and 3° to 7°, of the royal decree of 28 November 1969 in compliance with all its conditions, unless a generally binding collective agreement provides this wage (art. 52, § 7, in force 1 January 2022; see lk-692207fa-08c8-4c5a-810c-3b04242065c2).","evidenceIds":["e16","e17"]},{"text":"Bereavement leave: where the incapacity directly follows absence for the death of the spouse or cohabiting partner, or of a child of the worker or of the spouse or partner, the days of that absence granted under art. 2, 5°, of the royal decree of 28 August 1963 count against the guaranteed-wage period from the fourth day, provided that the fourth day directly follows a third day of that absence; the seven days at normal wage and the seven days at 60% are then used up in part by those days. For workers outside that decree the King sets the counting (art. 52, § 6, in force 25 July 2021; see lk-ac46c8cb-a732-4f71-bf22-404980f5a7ac).","evidenceIds":["e18","e19","e20","e21"]}],"timing":[{"text":"Days 1-7 at normal wage; days 8-14 at 60% of the capped part.","evidenceIds":["e1"]},{"text":"Since 1 January 2014 there is no waiting day: art. 62 of the Act of 26 December 2013, in its chapter 3 on the abolition of the waiting day ('carenzdag'), repealed the second, third and fourth paragraphs of art. 52 § 1; the Act entered into force on 1 January 2014. The seven days at normal wage therefore start on the first day of incapacity.","evidenceIds":["e4","e5","e6"]}],"quantities":[{"text":"100% normal wage for 7 days; 60% of the wage up to the sickness and invalidity insurance ceiling for the following 7 days.","evidenceIds":["e1"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION). The extractor renders legacy-encoded characters as U+FFFD; quotes keep the extracted characters. Read the original with its declared encoding before independent review.","Article 52, paragraph 1; its paragraphs 2, 3, 5, 6 and 7 are stated only as exceptions; paragraph 4 (the employer's claim against a third party liable for the accident) is not covered. The second to fourth subparagraphs of paragraph 1 are marked repealed (Act of 26 December 2013, in force 1 January 2014). The complementary payment for later days under national collective agreement no. 12bis/13bis is not in this source and was not read; the 60% figure is only the employer's direct share under this article.","The one-month seniority condition is printed as in force in the archived consolidated text, updated to 15 June 2026; later amendments were not checked.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Update 2026-12-09: the Act of 26 December 2013 is now archived (unified-status-act-2013-12-26) and was read. It settles what the repeal marker in art. 52 § 1 is: art. 62 repeals only the second to fourth paragraphs (the waiting day), from 1 January 2014; a timing entry with quotes was added. The Act does not touch the first paragraph (seven days at normal wage, seven days at 60%) or the one-month seniority condition, so that condition was not removed in 2013 and is printed as in force in the consolidated text updated to 15 June 2026. Related and not described here: art. 61 of the same Act inserted art. 31 § 3/1, under which a worker who fails to notify the employer at once, to hand in the medical certificate in time or to submit to the medical check can be refused the guaranteed wage for the days before the notice, certificate or check. Still open: the complementary payment under national collective agreements nos. 12bis and 13bis was not read."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e7","e8"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 62, Art. 60, Art. 110, Art. 52, § 1. The exceptions taken from Art. 52, §§ 2, 5, 6 and 7 have later start dates or wording: § 6 from 25 July 2021 (its second paragraph from 1 March 2023), § 7 from 1 January 2022, the eight weeks of § 2 and the current wording of § 5 from 1 January 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-cb7b792b-8b19-403b-86ea-b9e0d5297994

- inputSha256: `682476b7a28ea876b8e83a90762edd0208db74cffb3f4b5f9699b54e1f843f8f`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-978a5b95cc3e44127acf5126 (context), employment-contracts-act-1978/p-b7f0f1e0981122290032a7cc (cited), employment-contracts-act-1978/p-13374d765bda058856fcebb7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cb7b792b-8b19-403b-86ea-b9e0d5297994","kind":"obligation","title":"Medical force majeure ends a contract only after six months of incapacity and the well-being code procedure","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-b7f0f1e0981122290032a7cc","quote":"kan slechts een einde maken aan de arbeidsovereenkomst wegens overmacht nadat de procedure bepaald in paragraaf 2 gevolgd werd."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-b7f0f1e0981122290032a7cc","quote":"maanden ononderbroken arbeidsongeschikt is, en voor zover voor de werknemer geen re-integratietraject bedoeld in de codex over het welzijn op het werk lopende is."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-b7f0f1e0981122290032a7cc","quote":"door middel van een aangetekende zending, kennis van de intentie"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-b7f0f1e0981122290032a7cc","quote":"(2)<W 2025-12-19/20, art. 35, 118; Inwerkingtreding : 01-01-2026>"},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-b7f0f1e0981122290032a7cc","quote":"De maximale bewaartermijn van deze persoonsgegevens is vijf jaar na het einde van de arbeidsovereenkomst."},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-b7f0f1e0981122290032a7cc","quote":"<W 2025-12-19/20, art. 35, 118; Inwerkingtreding : 01-01-2026>"},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-b7f0f1e0981122290032a7cc","quote":"maanden wordt onderbroken wanneer de werknemer effectief het werk hervat, tenzij de werknemer binnen de eerste veertien dagen van deze werkhervatting opnieuw arbeidsongeschikt wordt, in welk geval deze termijn wordt geacht niet onderbroken te zijn"},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-b7f0f1e0981122290032a7cc","quote":"De kennisgeving die uitgaat van de werkgever maakt melding van het recht van de werknemer om, overeenkomstig deze bijzondere procedure opgenomen in de codex over het welzijn op het werk, aan de preventieadviseur-arbeidsarts te vragen dat de mogelijkheden voor aangepast of ander werk onderzocht worden"},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-b7f0f1e0981122290032a7cc","quote":"De kennisgeving die uitgaat van de werkgever maakt tevens melding van het recht van de werknemer om zich tijdens deze procedure te laten bijstaan door de vakbondsafvaardiging van de onderneming"},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-b7f0f1e0981122290032a7cc","quote":"uit de vaststelling van de preventieadviseur-arbeidsarts waartegen geen beroep meer mogelijk is, of uit het resultaat van de beroepsprocedure opgenomen in de codex over het welzijn op het werk, blijkt dat het voor de werknemer definitief onmogelijk is om het overeengekomen werk te verrichten, en:"},{"id":"e11","sourceId":"employment-contracts-act-1978","passageId":"p-b7f0f1e0981122290032a7cc","quote":"het gemotiveerd verslag waarin hij toelicht waarom het opmaken van een plan voor aangepast of ander werk technisch of objectief onmogelijk is of om gegronde redenen redelijkerwijze niet kan worden ge"},{"id":"e12","sourceId":"employment-contracts-act-1978","passageId":"p-b7f0f1e0981122290032a7cc","quote":"het plan voor aangepast of ander werk dat door de werknemer geweigerd is, heeft bezorgd aan de werknemer en aan de preventieadviseur-arbeidsarts."},{"id":"e13","sourceId":"employment-contracts-act-1978","passageId":"p-b7f0f1e0981122290032a7cc","quote":"de werknemer niet gevraagd heeft de mogelijkheden voor aangepast of ander werk te onderzoeken"},{"id":"e14","sourceId":"employment-contracts-act-1978","passageId":"p-b7f0f1e0981122290032a7cc","quote":"niet blijkt dat het voor de werknemer definitief onmogelijk is om het overeengekomen werk te verrichten, eindigt deze procedure zonder gevolg."},{"id":"e15","sourceId":"employment-contracts-act-1978","passageId":"p-b7f0f1e0981122290032a7cc","quote":"maanden ononderbroken arbeidsongeschikt is, zoals bepaald in het eerste lid, te rekenen vanaf de dag na de ontvangst van de vaststelling van de preventieadviseur-arbeidsarts, hetzij, indien de werknemer beroep heeft ingediend tegen deze vaststelling, vanaf de dag na de ontvangst het resultaat van de beroepsprocedure."},{"id":"e16","sourceId":"employment-contracts-act-1978","passageId":"p-b7f0f1e0981122290032a7cc","quote":"indigen mits een opzeggingstermijn wordt nageleefd of een vergoeding wordt betaald overeenkomstig de bepalingen van deze wet."}],"actor":{"text":"Employer or employee wishing to end the contract for definitive medical inability.","evidenceIds":["e1"]},"action":{"text":"Must notify the other party and the occupational physician by registered mail and follow the special well-being code procedure; a notification by the employer must mention the worker's right to ask the occupational physician to examine adapted or other work and the right to be assisted by the undertaking's union delegation during the procedure; termination for medical force majeure only if a finding of the occupational physician that can no longer be appealed, or the outcome of the appeal procedure, shows that the worker is definitively unable to do the agreed work, and the worker did not ask for adapted or other work to be examined, or the employer gave the worker and the occupational physician either a reasoned report on why no plan for such work can be made or the plan that the worker refused.","evidenceIds":["e1","e3","e8","e9","e10","e11","e12","e13"]},"conditions":[{"text":"At least six months of uninterrupted incapacity and no reintegration path running. An effective return to work interrupts the six months, unless the worker becomes incapacitated again within the first fourteen days of that return.","evidenceIds":["e2","e7"]},{"text":"If definitive inability is not shown, the procedure ends without effect. It can be started again only after the worker has again been incapacitated without interruption for at least six months, counted from the day after receipt of the finding or, if the worker appealed, of the outcome of the appeal (art. 34, § 2).","evidenceIds":["e14","e15","e4"]}],"exceptions":[{"text":"Art. 34 does not affect the right to end the contract with a notice period or an indemnity under the Act (art. 34, § 4).","evidenceIds":["e16"]}],"timing":[{"text":"Six-month period (as amended from 1 January 2026).","evidenceIds":["e2","e4"]}],"quantities":[{"text":"Occupational physician keeps related personal data at most five years after the contract ends.","evidenceIds":["e5"]}],"limitations":["Research package rq-5a14abf0831c6c1f48774f3c820fd756; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","The figure 'zes' replaced an earlier period by the Act of 19 December 2025, in force 1 January 2026.","An employer that ends the contract for medical force majeure must also notify the health-insurance institute and pay a contribution; that duty is recorded in lk-08bec99c-f91c-4f0d-8c1c-3bae8bc5648c. The term and form of the appeal against the finding stand in the codex on well-being at work and are not stated here.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e6"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 34. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-d1d917fc-3001-4f3d-a944-fd0f66d54f2a

- inputSha256: `15d2239dc7a3c13fb0d1b445ad861b37a1569e783a68251c7159f9d0eea9ea6c`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-eca1716041c4fb19970a9bd4 (context), employment-contracts-act-1978/p-2b10fc13a6f64d1d363ca44e (cited), employment-contracts-act-1978/p-32c9c58e199dddc19d845599 (cited), employment-contracts-act-1978/p-9a274f2adab4901f1697823c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d1d917fc-3001-4f3d-a944-fd0f66d54f2a","kind":"obligation","title":"Birth leave: twenty days within four months, first three paid by the employer, with dismissal protection","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-2b10fc13a6f64d1d363ca44e","quote":"gedurende vijftien dagen, door hem te kiezen binnen vier maanden te rekenen vanaf de dag van de bevalling."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-2b10fc13a6f64d1d363ca44e","quote":"wordt opgetrokken tot twintig dagen voor de geboortes die plaatsvinden vanaf 1 januari 2023."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-2b10fc13a6f64d1d363ca44e","quote":"Gedurende de eerste drie dagen afwezigheid geniet de werknemer het behoud van zijn loon."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-2b10fc13a6f64d1d363ca44e","quote":"stelt zijn werkgever hier vooraf van in kennis."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-32c9c58e199dddc19d845599","quote":"betaalt de werkgever aan de werknemer een forfaitaire vergoeding gelijk aan het"},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-2b10fc13a6f64d1d363ca44e","quote":"eindigt vijf maanden te rekenen vanaf de dag van de bevalling"},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-32c9c58e199dddc19d845599","quote":"wordt deze niet-hernieuwing geacht verband te houden met de geboorte van het kind."},{"sourceId":"employment-contracts-act-1978","passageId":"p-2b10fc13a6f64d1d363ca44e","quote":"Het recht op moederschapsverlof, zoals bedoeld in artikel 39 van de arbeidswet van 16 maart 1971, sluit, in voorkomend geval, voor een zelfde ouder het recht op [4 geboorteverlof]4 uit","id":"e8"},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-2b10fc13a6f64d1d363ca44e","quote":"van de kennisgeving aan de werkgever en uiterlijk op de eerste dag van het geboorteverlof en eindigt vijf maanden te rekenen vanaf de dag van de bevalling"},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-2b10fc13a6f64d1d363ca44e","quote":"behalve om redenen die vreemd zijn aan de opname van het"},{"id":"e11","sourceId":"employment-contracts-act-1978","passageId":"p-2b10fc13a6f64d1d363ca44e","quote":"De werkgever levert het bewijs dat zulke redenen voorhanden zijn. [4 Op verzoek van de werknemer stelt de werkgever hem er schriftelijk van in kennis.]4"},{"id":"e12","sourceId":"employment-contracts-act-1978","passageId":"p-32c9c58e199dddc19d845599","quote":"elke handeling van de werkgever na afloop van deze periode die ertoe strekt eenzijdig een einde te maken aan de arbeidsovereenkomst van de werknemer en waarvoor tijdens deze periode enige voorbereiding werd getroffen. Onder het treffen van enige voorbereiding wordt eveneens begrepen, het nemen van de ontslagbeslissing."},{"id":"e13","sourceId":"employment-contracts-act-1978","passageId":"p-32c9c58e199dddc19d845599","quote":"zal de werkgever aan de werknemer een forfaitaire vergoeding betalen die gelijk is aan het brutoloon voor drie maanden.\nVoor de toepassing van deze paragraaf wordt de gebruiker van een uitzendkracht beschouwd als de werkgever."},{"id":"e14","sourceId":"employment-contracts-act-1978","passageId":"p-32c9c58e199dddc19d845599","quote":"Op verzoek van de werknemer stelt de werkgever hem schriftelijk in kennis van de redenen voor de niet-hernieuwing."},{"id":"e15","sourceId":"employment-contracts-act-1978","passageId":"p-32c9c58e199dddc19d845599","quote":"brutoloon voor zes maanden]4, onverminderd de vergoedingen verschuldigd in geval van verbreking van de arbeidsovereenkomst.\nDeze vergoeding wordt evenwel niet samen genoten met andere vergoedingen die zijn bepaald in het kader van een bijzondere beschermingsprocedure tegen ontslag."},{"id":"e16","sourceId":"employment-contracts-act-1978","passageId":"p-2b10fc13a6f64d1d363ca44e","quote":"in mindering gebracht van het recht op adoptieverlof, zoals bedoeld in artikel 30ter."}],"actor":{"text":"Employee whose parentage of the child is established (or, failing such a person, a qualifying co-parent).","evidenceIds":["e1"]},"action":{"text":"May take birth leave; the employer pays the first three days and the rest is paid by health insurance; during the protected period the employer may not act to end the contract unilaterally, except for reasons unrelated to the leave, which the employer must prove and, at the worker's request, state in writing.","evidenceIds":["e1","e3","e5","e9","e10","e11"]},"conditions":[{"text":"Prior notice to the employer.","evidenceIds":["e4"]}],"exceptions":[{"text":"Non-renewal of a fixed-term or agency contract after the employer knows of the birth is presumed linked to it; lump sum of three months' gross pay unless the employer proves otherwise, and the employer states the reasons in writing at the worker's request. For an agency worker the user undertaking counts as the employer for this rule (art. 30, § 5).","evidenceIds":["e7","e13","e14"]},{"text":"The right to maternity leave under art. 39 of the Labour Act of 16 March 1971 excludes, for the same parent, the right to birth leave (art. 30, § 2).","evidenceIds":["e8"]},{"text":"Birth leave granted to a qualifying co-parent is deducted from that worker's right to adoption leave under art. 30ter (art. 30, § 2).","evidenceIds":["e16"]}],"timing":[{"text":"Within four months from birth; protection against dismissal from the notification to the employer, and at the latest from the first day of the leave, until five months after the birth. Ending the contract after that period counts as dismissal within it if any preparation, including the decision to dismiss, was made during it.","evidenceIds":["e1","e6","e9","e12"]}],"quantities":[{"text":"20 days for births from 1 January 2023 (15 before); 3 days paid by employer; protection lump sum six months' gross pay if there is no reason or the reason is not unrelated to the leave, on top of the indemnities for ending the contract but not combined with those of another special dismissal protection.","evidenceIds":["e2","e3","e5","e15"]}],"limitations":["Research package rq-5a14abf0831c6c1f48774f3c820fd756; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","Later increases planned by other laws, if any, are not in the archive. For Flie: leave types and paid/unpaid split are payroll mapping inputs, not computed rules.","No executable rule; empty collections do not imply absence."]}
```

## lk-ee080b26-0863-4af3-a6da-350cefcdcb2e

- inputSha256: `5f7a8c24c4603aa5e37b08e7197a9eee785591a5e992a81540fa4c1f0819be47`
- dependencyDigests: `{}`
- passages: fod-withholding-construction/p-5574daed2074f05c43013a45 (context), fod-withholding-construction/p-2ad4eac7dcf887bbf6461f93 (cited), fod-withholding-construction/p-11888a82e6a9b897b06b6ec7 (cited), fod-withholding-construction/p-e0c1b28c18a66f88b05c86ad (cited), fod-withholding-construction/p-b1800c19d5adeb126d66bbae (cited), fod-withholding-construction/p-6119e51a772330e0caabeabf (context), fod-withholding-construction/p-d7d838e7c02ce790e2544281 (context), fod-withholding-construction/p-0b50ed69d921c8af6751f898 (cited), recovery-code-art-58/p-82386ce7af8b966824855dbc (context), recovery-code-art-58/p-54dfe4105857b24085801843 (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-ee080b26-0863-4af3-a6da-350cefcdcb2e","kind":"definition","title":"FOD Financiën: works covered by tax withholding in construction are art. 20 § 2 VAT royal decree no. 1 works plus ready-mix concrete delivery, with listed agriculture, horticulture and forestry activities excluded","actor":{"text":"Principals and contractors of works subject to tax withholding and joint liability (arts. 54 and 55 WMGI).","evidenceIds":["e1","e9"]},"action":{"text":"Covered works: all works in immovable property within art. 19 § 2 VAT Code (building, renovating, finishing, fitting out, repairing, maintaining, cleaning or demolishing immovable property by nature, and supplying a movable good and at once fixing it to immovable property so that it becomes immovable by nature), in so far as they are not already such works, the listed supply-and-install operations (heating, air conditioning, sanitary, electrical except lighting appliances and lamps, alarm, kitchen and bathroom fittings, exterior shutters, wall and floor coverings) and their attachment, repair, maintenance and cleaning, the provision of staff for such works, and the delivery of ready-mix concrete.","evidenceIds":["e1","e2","e3","e4","e5","e10","e12","e13","e14"]},"exceptions":[{"text":"Listed agriculture, horticulture and forestry activities (crop growing, nurseries, support activities, forestry, landscaping services, etc.) are excluded under art. 53 § 1, a WMGI according to the page.","evidenceIds":["e7","e8"]},{"text":"Arts. 54 and 55 WMGI do not apply to a natural-person principal in so far as he has the works of art. 53, first paragraph, 1°, carried out for purely private purposes (art. 58 WMGI; the page says the same).","evidenceIds":["e11","e9"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","FOD Financiën web page: administrative guidance, not law. The underlying law is arts. 53 to 55 and 58 of the Recovery Code (WMGI) of 13 April 2019, art. 393 of the Income Tax Code 1992 and the royal decree of 27 December 2007; read those texts, archived as recovery-code-art-53 to recovery-code-art-55 and recovery-code-art-58, income-tax-code-art-393 (version 'inkomsten 2027') and royal-decree-2007-12-27.","Cross-check 2026-12-08: art. 20 § 2 of VAT royal decree no. 1 is archived as vat-royal-decree-1-art-20 (current text from 01.01.2024, p-832fa2b5680f41fcc33433a2); it refers to art. 19 § 2 of the VAT Code, archived as vat-code-art-19 (p-d540ce2de54f8ddd36a33007), whose definition is the one the page quotes. The legal basis of the exclusion list is recovery-code-art-53, first paragraph, 1°, a (p-8e32324d6420a081a27645cc, p-d6e0acba46cb3ad2b05c47d9), which lists the 33 excluded activities ending with '33) landschapsverzorging' (art. 53 as amended by the Act of 20.12.2021, in force 07.01.2022); royal-decree-2019-12-20 contains no exclusion list. Whether landscaping ('Landschapsverzorging') work by a Flie user is excluded must still be checked case by case.","Ready-mix concrete: the page's own definition of covered works names only 'de levering van stortklaar beton bedoeld in art. 1, a, vierde lid, achtentwintigste gedachtestreepje' (fod-withholding-construction p-0b50ed69d921c8af6751f898, e10), as does the statute ('alsook de levering van stortklaar beton', recovery-code-art-53 p-8e32324d6420a081a27645cc). The words 'de vervaardiging van beton in speciaal daartoe uitgeruste centrales en/of de levering van beton aan de gebruikers' (p-e0c1b28c18a66f88b05c86ad) are the page's citation of the referenced provision of the royal decree of 4 March 1975 on the construction joint committee, not the tax definition; the manufacture of concrete is therefore not named as a covered work."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"fod-withholding-construction","passageId":"p-2ad4eac7dcf887bbf6461f93","quote":"Wordt bedoeld alle werk in onroerende staat in de zin van artikel 19, § 2, van het Wetboek"},{"id":"e2","sourceId":"fod-withholding-construction","passageId":"p-2ad4eac7dcf887bbf6461f93","quote":"iedere handeling die tot voorwerp heeft zowel de levering van wandbekleding of vloerbedekking als de plaatsing ervan in een gebouw"},{"id":"e3","sourceId":"fod-withholding-construction","passageId":"p-2ad4eac7dcf887bbf6461f93","quote":"ieder werk dat bestaat in het aanhechten, het plaatsen, het herstellen, het onderhouden en het reinigen van goederen bedoeld in 1° of 2° hierboven."},{"id":"e4","sourceId":"fod-withholding-construction","passageId":"p-2ad4eac7dcf887bbf6461f93","quote":"Wordt ook bedoeld de terbeschikkingstelling van personeel met het oog op het verrichten van een werk in onroerende staat"},{"id":"e5","sourceId":"fod-withholding-construction","passageId":"p-11888a82e6a9b897b06b6ec7","quote":"het bouwen, het verbouwen, het afwerken, het inrichten, het herstellen, het onderhouden, het reinigen en het afbreken, geheel of ten dele, van een uit zijn aard onroerend goed"},{"id":"e7","sourceId":"fod-withholding-construction","passageId":"p-e0c1b28c18a66f88b05c86ad","quote":"In de praktijk zijn de volgende activiteiten uitgesloten van de inhoudingsplicht, overeenkomstig artikel 53, §1, a, van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen (WIGV):"},{"id":"e8","sourceId":"fod-withholding-construction","passageId":"p-b1800c19d5adeb126d66bbae","quote":"Landschapsverzorging/ diensten inzake landschapsaanleg"},{"id":"e9","sourceId":"fod-withholding-construction","passageId":"p-0b50ed69d921c8af6751f898","quote":"de opdrachtgever natuurlijke persoon die werken laat uitvoeren voor louter privédoeleinden niet bedoeld wordt"},{"id":"e10","sourceId":"fod-withholding-construction","passageId":"p-0b50ed69d921c8af6751f898","quote":"evenals de levering van stortklaar beton bedoeld in art. 1, a, vierde lid, achtentwintigste gedachtestreepje"},{"id":"e11","sourceId":"recovery-code-art-58","passageId":"p-54dfe4105857b24085801843","quote":"De artikelen 54 en 55 zijn niet van toepassing op de opdrachtgever-natuurlijke persoon in de mate dat hij voor louter privédoeleinden de in artikel 53, eerste lid, 1°, vermelde werken laat uitvoeren."},{"id":"e12","sourceId":"fod-withholding-construction","passageId":"p-2ad4eac7dcf887bbf6461f93","quote":"van een elektrische installatie van een gebouw, met uitzondering van toestellen voor de verlichting en van lampen"},{"id":"e13","sourceId":"fod-withholding-construction","passageId":"p-2ad4eac7dcf887bbf6461f93","quote":"Worden eveneens bedoeld, in de mate dat zij geen werk in onroerende staat zijn:"},{"id":"e14","sourceId":"fod-withholding-construction","passageId":"p-11888a82e6a9b897b06b6ec7","quote":"de handeling die erin bestaat een roerend goed te leveren en het meteen op zodanige wijze aan te brengen aan een onroerend goed dat het onroerend uit zijn aard wordt"}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### fps-employment-posting-sheet-pc124-en p-73b71d22e5786f312ac47f5b (context by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916)

```text
Art. 4. The reimbursement of travel expenses is effective from the first kilometre.
For manual workers who travel by train, the amount of the reimbursement of travel expenses is set out
in scale A. This scale determines the weekly amount due for the distance in kilometres mentioned on
the train card or on the SNCB website.
For manual workers who use a means of transport other than rail, the travel expense reimbursement
amount is taken from pay scale B. This scale determines the weekly amount due for the total distance
actually travelled per day.
The amount of the reimbursement of travel expenses mentioned in scales A and B shall be adjusted
each time the railway fares are changed. The new scales shall each time be the subject of a document
which, with the agreement of the signatory parties to this agreement, shall be deposited at the
Registry of the Administration of Collective Labour Relations of the Federal Public Service
Employment, Labour and Social Dialogue.
If the manual worker uses several means of transport (train, bus, private vehicle, etc.) for their journey,
the contribution must be calculated separately for the journey for which the worker uses the train
(scale A) and for the journey for which they use other means of transport (scale B), and the amounts
thus obtained are then added together.
```

### fps-employment-posting-sheet-pc124-en p-b32d54becb6ec94b15037052 (cited by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916)

```text
Art. 5. §1. Provided that the actual total distance travelled per day is at least 10 km, the mobility
allowance is due for all kilometres actually travelled.
```

### fps-employment-posting-sheet-pc124-en p-534c6f8dde347c1aa9361eed (cited by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916)

```text
§2. For manual workers travelling by train, the daily amount of the mobility allowance is equal to EUR
0.0870 multiplied by the number of kilometres mentioned on the train map or on the SNCB website.
```

### fps-employment-posting-sheet-pc124-fr p-1717f8aa7ed5e577ebda13dd (context by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916)

```text
Art. 4. Le remboursement des frais de déplacement est effectif dès le premier kilomètre.
Pour les ouvriers qui se déplacent en train, le montant du remboursement des frais de déplacement
est repris dans le barème A. Ce barème détermine le montant hebdomadaire dû pour la distance en
kilomètres mentionnée sur la carte-train ou sur le site web de la SNCB.
Pour les ouvriers qui utilisent un autre moyen de transport que le train, le montant du remboursement
des frais de déplacement est repris dans le barème B. Ce barème détermine le montant hebdomadaire
dû pour la distance totale réellement parcourue par jour.
A chaque modification des tarifs des chemins de fer, le montant du remboursement des frais de
déplacement mentionné dans les barèmes A et B est adapté. Les nouveaux barèmes feront à chaque
fois l'objet d'un document qui, après accord des parties signataires de cette convention collective de
travail, est déposé au Greffe de l'Administration des Relations collectives de travail du Service Public
Fédéral Emploi, Travail et Concertation sociale.
CP 124 26
Dernière adaptation: 13/10/2026
Dans le cas où l'ouvrier utilise plusieurs moyens de transport (train, autobus, véhicule personnel, etc.)
pour son déplacement, l'intervention doit être calculée séparément pour le trajet pour lequel l'ouvrier
utilise le train (barème A) et pour le trajet pour lequel il utilise d’autres moyens de transport (barème
B), et les montants ainsi obtenus sont ensuite additionnés.
```

### fps-employment-posting-sheet-pc124-fr p-5d0869da185ecb95fbb67f2c (cited by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916)

```text
Art. 5. § 1er. Pour autant que la distance totale réelle parcourue par jour est d'au moins 10 kilomètres,
l'indemnité de mobilité est due pour tous les kilomètres réellement parcourus.
```

### fps-employment-posting-sheet-pc124-fr p-fd9ff3f7b8a7be2851dc4f47 (cited by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916)

```text
§ 2. Pour les ouvriers qui se déplacent en train, le montant journalier de l'indemnité de mobilité est
égal à 0,0870 EUR multiplié par le nombre de kilomètres mentionné sur la carte-train ou sur le site web
de la SNCB.
```

### fps-employment-posting-sheet-pc124-en p-e5329d98c176b1761ba1f84a (cited by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916)

```text
§3. For manual workers using a means of transport other than rail, the amount of the mobility
allowance varies according to the total distance actually travelled per day, as shown in the table
below. The daily amount of the mobility allowance is obtained by multiplying the basic amount by the
total number of kilometres actually travelled.
Total distance actually Mobility allowance per km
travelled per day round trip
0 -59 km 0.0619 EUR
60 - 77 km 0.0676 EUR
78 - 103 km 0.0700 EUR
104 -129 km 0.0724 EUR
130 -155 km 0.0773 EUR
156 - 207 km 0.0818 EUR
208 -259 km 0.0844 EUR
260 km and + 0.0868 EUR
```

### fps-employment-posting-sheet-pc124-fr p-4819fc22911347f3652fb298 (context by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916)

```text
§ 3. Pour les ouvriers qui utilisent un autre moyen de transport que le train, le montant de base de
l'indemnité de mobilité varie en fonction de la distance totale réellement parcourue par jour,
conformément au tableau ci-après. Le montant journalier de l'indemnité de mobilité est obtenu en
multipliant le montant de base par le nombre total de kilomètres réellement parcourus.
Distance totale réellement Indemnité de mobilité par
parcourue par jour km aller et retour
0 - 59 km 0,0619 EUR
60 -77 km 0,0676 EUR
78 -103 km 0,0700 EUR
104 -129 km 0,0724 EUR
130 -155 km 0,0773 EUR
156 -207 km 0,0818 EUR
208 - 259 km 0,0844 EUR
260 km et plus 0,0868 EUR
```

### pc124-travel-cao-2019-binding-2020-09-06 p-64c733c503a868bb4f127292 (cited by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916)

```text
Art. 5. § 1. Voor zover de werkelijke totale afstand die per dag wordt afgelegd minstens 10 kilometers bedraagt, is de mobiliteitsvergoeding verschuldigd voor alle werkelijk afgelegde kilometers.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-954001785c527da755c820e5 (cited by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916)

```text
§ 2. Voor de arbeiders die zich met de trein verplaatsen, is het dagbedrag van de mobiliteitsvergoeding gelijk aan 0,0870 EUR vermenigvuldigd met het aantal kilometers vermeld op de treinkaart of op de website van de NMBS.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-d7f0a0db5d684e3ca911dec5 (cited by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916)

```text
§ 3. Voor de arbeiders die zich op eigen kracht met een ander vervoermiddel dan de trein verplaatsen, is het basisbedrag van de mobiliteitsvergoeding vastgesteld in functie van de werkelijke totale afstand die per dag wordt afgelegd, overeenkomstig de hieronder vermelde tabel. Het per dag verschuldigde bedrag van de mobiliteitsvergoeding wordt bekomen door het basisbedrag te vermenigvuldigen met het totaal aantal werkelijk afgelegde kilometers.
Werkelijke totale afgelegde afstand per dag Mobiliteitsvergoeding per km heen en terug Distance totale réellement parcourue par jour Indemnité de mobilité par km aller et retour
0 tot 59 km 0,0619 EUR 0 à 59 km 0,0619 EUR
60 tot 77 km 0,0676 EUR 60 à 77 km 0,0676 EUR
78 tot 103 km 0,0700 EUR 78 à 103 km 0,0700 EUR
104 tot 129 km 0,0724 EUR 104 à 129 km 0,0724 EUR
130 tot 155 km 0,0773 EUR 130 à 155 km 0,0773 EUR
156 tot 207 km 0,0818 EUR 156 à 207 km 0,0818 EUR
208 tot 259 km 0,0844 EUR 208 à 259 km 0,0844 EUR
260 km en meer 0,0868 EUR 260 km et plus 0,0868 EUR
```

### fps-employment-posting-sheet-pc124-en p-46c8763cc0c3b461962e8f6d (cited by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916)

```text
§4. By way of derogation from §3, the basic amounts of the mobility allowance for workers who, at the
request of the employer, travel to the place of work alone in a commercial vehicle and for whom
collective transport is not possible, are fixed as follows:
JC 124 25
Latest modification: 13/10/2026
Total distance actually Mobility allowance per km
travelled per day round trip
0 - 59 km 0.1000EUR
60 - 77 km 0.1060 EUR
78 - 103 km 0.1085 EUR
104 - 129 km 0.1110 EUR
130 - 155 km 0.1162 EUR
156 - 207 km 0.1209 EUR
208 - 259 km 0.1236 EUR
260 km and + 0.1261 EUR
```

### pc124-travel-cao-2019-binding-2020-09-06 p-e44829585be2fbef060941d4 (context by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916)

```text
§ 4. In afwijking op § 3 zijn de basisbedragen van de mobiliteitsvergoeding voor de arbeiders die op vraag van de werkgever met een bedrijfsvoertuig zich alleen verplaatsen naar de werf en voor wie geen collectief vervoer mogelijk is, als volgt vastgesteld :
Werkelijke totale afgelegde afstand per dag Mobiliteitsvergoeding per km heen en terug Distance totale réellement parcourue par jour Indemnité de mobilité par km aller et retour
0 tot 59 km 0,0650 EUR 0 à 59 km 0,0650 EUR
60 tot 77 km 0,0710 EUR 60 à 77 km 0,0710 EUR
78 tot 103 km 0,0735 EUR 78 à 103 km 0,0735 EUR
104 tot 129 km 0,0760 EUR 104 à 129 km 0,0760 EUR
130 tot 155 km 0,0812 EUR 130 à 155 km 0,0812 EUR
156 tot 207 km 0,0859 EUR 156 à 207 km 0,0859 EUR
208 tot 259 km 0,0886 EUR 208 à 259 km 0,0886 EUR
260 km en meer 0,0911 EUR 260 km et plus 0,0911 EUR
```

### pc124-travel-cao-2019-binding-2020-09-06 p-49dfe9b21cff230147645817 (context by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916)

```text
Art. 11. De ondernemingen werken op bedrijfsniveau een mobiliteitsplan uit in overleg met de syndicale delegatie en de werknemers.
De werkgever zal de principes opstellen voor het vervoer van de arbeiders naar de bouwplaatsen, waarbij zal rekening gehouden worden met volgende elementen : de plaats van de bouwplaats, de woonplaats van de arbeiders en de competenties nodig op de bouwplaats.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-f225974f6fee2172acb7043b (cited by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916)

```text
Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019 en wordt gesloten voor onbepaalde duur, met dien verstande dat deze ten allen tijde kan worden aangepast aan de bepalingen van andere collectieve arbeidsovereenkomsten gesloten in het Paritair Comité voor het bouwbedrijf.
Zij kan door één der ondertekenende partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-f0ca026f5264d89acb617943 (context by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916)

```text
§ 2. Deze collectieve arbeidsovereenkomst vervangt de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de tegemoetkoming in de reiskosten (registratienummer : 123377/CO/124).
```

### pc124-travel-cao-2019-binding-2020-09-06 p-8aa3cbef3ac35284d294b7b9 (context by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916)

```text
Art. 2. § 1. De verplaatsingen die de arbeiders moeten doen tussen hun woonplaats en de sociale zetel of de plaats van tewerkstelling, dienen te gebeuren op eigen kracht, uitgezonderd indien de werkgever voor deze verplaatsingen een voertuig ter beschikking stelt.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-b89727b6d49ff2e7e3191202 (cited by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916)

```text
§ 2. De werkgever moet tussenkomen in de kosten die de arbeider daarvoor maakt. Deze tussenkomst omvat een terugbetaling van de reiskosten berekend op basis van de tarieven van het spoorwegvervoer wanneer de arbeider zich op eigen kracht verplaatst. Ze wordt aangevuld met een mobiliteitsvergoeding die de arbeider eveneens geniet wanneer hij zich verplaatst met een voertuig dat de werkgever ter beschikking stelt.
De arbeider die zich met de fiets verplaatst, ontvangt een fietsvergoeding in plaats van een terugbetaling van de reiskosten en de mobiliteitsvergoeding.
Wanneer de werkgever voor de verplaatsingen een voertuig ter beschikking stelt, genieten de arbeiders van een terugbetaling van de reiskosten zoals hierna bepaald voor de eventuele verplaatsing tussen hun woonplaats en de opstapplaats en van de mobiliteitsvergoeding over het ganse traject. Onder "opstapplaat"s wordt verstaan : de op ondernemingsniveau afgesproken plaats van waaruit en tot waar de arbeider gebruik maakt van het voertuig dat de werkgever ter beschikking stelt.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-07202676326dc00d245a7580 (context by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916)

```text
Art. 3. Het bedrag van de tussenkomsten van de werkgever wordt bepaald op basis van het aantal werkelijk afgelegde kilometers. De wijze en de modaliteiten van de berekening van de werkelijk afgelegde afstand worden in overleg op ondernemingsniveau vastgesteld. Voor verplaatsingen met de trein geldt als werkelijk afgelegde afstand steeds het aantal kilometer vermeld op de treinkaart of op de website van de NMBS (afstand te raadplegen via de module "Welk biljet of abonnement past bij mij?" onder "Biljetten en abonnementen" op www.belgiantrain.be).
Indien de berekeningswijze niet is vastgelegd op ondernemingsniveau of bij betwisting, wordt het aantal te vergoeden kilometers bepaald met toepassing van de routeplanner Google Maps beschikbaar op het internet (https://www.google.be/maps). Bij het gebruik van deze routeplanner moet rekening gehouden worden met het reëel afgelegde traject.
```

### fps-employment-posting-sheet-pc124-en p-7ebbe87a3f17046b8c70091a (context by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916)

```text
§5. By way of derogation from §3 and §4, a manual worker who drives staff to and from the place of
work outside working hours with a vehicle provided by the employer shall be entitled, having regard to
the distances to be covered and the special costs incurred on behalf of the employer, to a mobility
allowance as lump-sum compensation. That allowance is equal to EUR 0,1579 per kilometre actually
driven from the first kilometre. Existing expenses, which are at least equivalent, shall continue to
apply.
If the travel time per trip exceeds 2 hours, there must be two drivers.
A driver who, at the employer's request, drives staff to the workplace and/or back with an employer's
vehicle shall receive the mobility allowance for driver for the entire journey, i.e. also for the journey
they make alone.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-4aea565dda6372420894a8dd (cited by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916)

```text
§ 5. In afwijking op §§ 3 en 4 heeft de arbeider die personeel naar en van de werkplaats vervoert, buiten de werkuren met een voertuig ter beschikking gesteld door de werkgever, gelet op de afstanden die moeten worden afgelegd en de bijzondere onkosten eigen aan de werkgever, recht ten titel van forfaitaire compensatie op een gecorrigeerde mobiliteitsvergoeding. Deze is gelijk aan 0,1579 EUR per werkelijk afgelegde kilometer vanaf de eerste kilometer. Bestaande onkostenvergoedingen die minstens gelijkwaardig zijn blijven van kracht.
Indien de reistijd per rit de 2 uur overschrijdt, zijn er twee chauffeurs.
De chauffeur die in opdracht van de werkgever personeel naar de plaats van tewerkstelling vervoert en/of terug met een voertuig van de werkgever, ontvangt de mobiliteitsvergoeding "chauffeur" voor de volledige rit, dus ook voor het traject dat hij alleen rijdt.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-c40548867028329640005dea (cited by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916)

```text
§ 6. De bestuurder die geen personeel vervoert en niet voldoet aan de voorwaarden bepaald in § 4, ontvangt de mobiliteitsvergoeding "passagier" zoals bepaald in § 3.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-cced9b5fcab7ed9996a0ea7d (cited by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916)

```text
Art. 6. De arbeider die zich met de fiets verplaatst, ontvangt een fietsvergoeding in plaats van de terugbetaling van de reiskosten en de mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 van deze collectieve arbeidsovereenkomst. De fietsvergoeding bedraagt 0,24 EUR per werkelijk afgelegde kilometer.
```

### pc124-travel-cao-binding-2024-09-01 p-6891b8ffff0f71a68f016629 (context by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916)

```text
Art. 3. In artikel 5, § 4 van de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten, wordt de tabel met de basisbedragen van de mobiliteitsvergoeding voor de arbeider die op vraag van de werkgever met een bedrijfsvoertuig zich alleen verplaatst naar de werf en voor wie geen collectief vervoer mogelijk is, vervangen door de volgende tabel :
Werkelijke totale afgelegde afstand per dag/
Distance totale réellement parcourue par jour Mobiliteitsvergoeding per km heen en terug/
Indemnité de mobilité par km aller et retour
0 tot/à 59 km 0,1000 EUR
60 tot/à 77 km 0,1060 EUR
78 tot/à 103 km 0,1085 EUR
104 tot/à 129 km 0,1110 EUR
130 tot/à 155 km 0,1162 EUR
156 tot/à 207 km 0,1209 EUR
208 tot/à 259 km 0,1236 EUR
260 km en meer/et plus 0,1261 EUR
```

### pc124-travel-cao-binding-2024-09-01 p-c9161992e2d90cd627b15edb (cited by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916)

```text
Art. 4. Artikel 6 van de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten, wordt vervangen door de volgende bepaling :
"Art. 6. De arbeider die zich met de fiets verplaatst, ontvangt een fietsvergoeding in plaats van de terugbetaling van de reiskosten en de mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 van deze collectieve arbeidsovereenkomst. Het bedrag van de fietsvergoeding per werkelijk afgelegde kilometer is gelijk aan het bedrag per kilometer bepaald overeenkomstig artikel 6 van de collectieve arbeidsovereenkomst nr. 164 betreffende de tegemoetkoming van de werkgever voor de verplaatsingen per fiets van de werknemer tussen zijn woonplaats en zijn plaats van tewerkstelling, gesloten op 24 januari 2023 in de Nationale Arbeidsraad.".
```

### pc124-travel-cao-binding-2024-09-01 p-764f2e088b03c8b93b717d9d (context by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916)

```text
Art. 5. Artikel 10, 1ste lid van de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten, wordt vervangen door de volgende bepaling :
"De arbeider die op jaarbasis (januari-december) een mobiliteitsvergoeding ontvangt voor in totaal 30 000 km of meer, heeft recht op een "mobiliteitsdag", op te nemen in onderling akkoord met de werkgever.".
HOOFDSTUK III. - Geldigheidsduur
```

### pc124-travel-cao-2019-binding-2020-09-06 p-85a59317d3973ab6969be3e4 (context by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916)

```text
Art. 4. De terugbetaling van de reiskosten gebeurt vanaf de eerste kilometer.
Voor de arbeiders die zich met de trein verplaatsten, is het bedrag van de terugbetaling van de reiskosten opgenomen in barema A. Dit barema bepaalt het wekelijks verschuldigd bedrag per afstand in kilometer, zoals vermeld op de treinkaart of op de website van de NMBS.
Voor de arbeiders die zich op eigen kracht met een ander vervoermiddel dan de trein verplaatsen, is het bedrag van de terugbetaling van de reiskosten opgenomen in barema B. Dit barema bepaalt het wekelijks verschuldigd bedrag voor de werkelijke totale afstand die per dag wordt afgelegd.
Bij elke wijziging van de tarieven van het spoorwegvervoer wordt het bedrag van de terugbetaling van de reiskosten vermeld in de barema's A en B aangepast. De nieuwe barema's maken telkens het voorwerp uit van een document dat, na akkoord van de ondertekenende partijen van deze collectieve arbeidsovereenkomst, wordt neergelegd op de Griffie van de Administratie van de Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
Ingeval de arbeider voor zijn verplaatsing gebruik maakt van meerdere vervoermiddelen (trein, autobus, persoonlijk vervoermiddel, enz.), moet de tegemoetkoming afzonderlijk berekend worden voor het traject dat de arbeider per trein aflegt (barema A) en voor het traject dat hij met andere vervoermiddelen aflegt (barema B), en worden de aldus bekomen bedragen opgeteld.
```

### pc124-travel-cao-binding-2024-09-01 p-ec08af7588c73f51f927e13e (cited by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916)

```text
Art. 6. Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2023.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten die zij wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van 1 september 2024.
De Minister van Werk,
P.-Y. DERMAGNE
```

### pc124-travel-cao-binding-2024-09-01 p-c35d901a488c4c48d9861cb4 (context by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2025-01-07&lg_txt=n&numac_search=2024007948 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 7 januari 2025
Naar boven
Algemene informatie
Gebruiksvoorwaarden
Nuttige links
FOD Justitie
Openbaar Ministerie
Rechtbanken en Hoven
Hof van Cassatie
Copyright © 2024 Belgische Federale Overheidsdiensten
```

### pc124-travel-cao-2019-binding-2020-09-06 p-b2e31b08ac953248532881dc (cited by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Belgisch Staatsblad
Inhoudstafel van 7 oktober 2020
Numac : 2020042670
2020042670
```

### pc124-travel-cao-2019-binding-2020-09-06 p-2ea7b7bdf00ece43f5a51340 (cited by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
6 SEPTEMBER 2020. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 30 september 2019, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de tegemoetkoming in de reiskosten (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-travel-cao-2019-binding-2020-09-06 p-a53255fc3d1bd0c39471a5c5 (context by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 30 september 2019, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de tegemoetkoming in de reiskosten.
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916, lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455, lk-6b343ada-a1a7-4358-a523-7771fcde12ce, lk-a152829a-8c45-46fc-bb89-cc7000f202b0, lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45, lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916, lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455, lk-6b343ada-a1a7-4358-a523-7771fcde12ce, lk-a152829a-8c45-46fc-bb89-cc7000f202b0, lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45, lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916, lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455, lk-6b343ada-a1a7-4358-a523-7771fcde12ce, lk-a152829a-8c45-46fc-bb89-cc7000f202b0, lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45, lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-395fa474b54ce7bd07c581f1 (context by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916)

```text
Art. 7. De patronale tussenkomst wordt, voor wat betreft zijn berekeningswijze, in twee delen gesplitst. Het eerste deel betreft de normale verplaatsing tussen de woonplaats en de sociale zetel of de opstapplaats. Het tweede deel betreft de ex-sedentaire verplaatsing tot aan de werf.
```

### pc124-travel-cao-binding-2024-09-01 p-bf5a564835d225cf78d2f020 (cited by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Belgisch Staatsblad
Inhoudstafel van 7 januari 2025
Numac : 2024007948
2024007948
```

### pc124-travel-cao-binding-2024-09-01 p-e48e5738f9a37663b00c4bf9 (context by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
1 SEPTEMBER 2024. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 26 juni 2023, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-travel-cao-2019-binding-2020-09-06 p-8f1e22026bff8b2811e48e85 (context by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 6 september 2020.
FILIP
Van Koningswege :
De Minister van Werk,
N. MUYLLE
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 30 september 2019
Tegemoetkoming in de reiskosten
(Overeenkomst geregistreerd op 16 januari 2020 onder het nummer 156421/CO/124)
```

### pc124-travel-cao-2019-binding-2020-09-06 p-e039303bf87e4359f6a75525 (cited by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" verstaat men : de arbeiders en arbeidsters tewerkgesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
De bepalingen van deze collectieve arbeidsovereenkomst betreffende de toekenning van een mobiliteitsvergoeding zijn eveneens van toepassing op de jongeren tewerkgesteld met een overeenkomst in een stelsel van duaal leren.
```

### employment-contracts-act-1978 p-d3080e58279770367262458f (context by lk-2999ef4b-ec18-43e4-9771-f22ab0ab85e4; excerpt; retrieve the complete passage with source.passages)

```text
[6 4� De verbintenis van de werkgever om de bepalingen van artikel 30quinquies, tweede lid, na te leven.]6
De aanplakking kan worden vervangen door een geschreven kennisgeving aan ieder werkloos gestelde werknemer, ten minste zeven dagen vooraf, de dag van de kennisgeving niet inbegrepen. Die kennisgeving moet de in het derde lid, 2� [6 , 3� en 4�]6, bedoelde vermeldingen aangeven.
[2 Mededeling van de aanplakking of van de individuele kennisgeving wordt de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever op elektronische wijze overgemaakt aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regelen betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief, verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]2) <W 2001-12-30/30, art. 71, 050; Inwerkingtreding : 18-11-2002>
(In deze mededeling vermeldt de werkgever daarenboven de economische redenen die de volledige schorsing van de uitvoering van de overeenkomst of het instellen van een regeling van gedeeltelijke arbeid rechtvaardigen.) <W 2001-12-30/30, art. 71, 050; Inwerkingtreding : 18-11-2002>
(� 2bis. Dezelfde dag van de bij � 1, tweede lid, 1�, en van de bij � 2, tweede lid, voorziene kennisgeving, moet de werkgever aan de ondernemingsraad of, bij ontstentenis van een ondernemingsraad, aan de vakbondsafvaardiging de economische redenen mededelen die de volledige schorsing van de uitvoering van de overeenkomst of het instellen van een stelsel van gedeeltelijke arbeid rechtvaardigen.) <KB254 1983-12-31/49, art. 2, D, 007>
� 3. De in �� 1 en 2 bedoelde regeling van gedeeltelijke arbeid kan worden ingevoerd voor een duur van ten hoogste drie maanden, indien zij minder dan drie arbeidsdagen per week of minder dan ��n arbeidsweek per twee weken omvat. Wanneer de regeling van gedeeltelijke arbeid de maximumduur van drie maanden heeft bereikt, moet de werkgever gedurende een volledige arbeidsweek de regeling van volledige arbeid opnieuw invoeren, alvorens een volledige schorsing of een nieuwe regeling van gedeeltelijke arbeid kan ingaan. De Koning kan, na advies van het bevoegde paritair comit� of van de Nationale Arbeidsraad, van deze bepaling afwijken, wanneer wegens uitzonderlijke omstandigheden de regeling van gedeeltelijke arbeid onvermijdelijk voor een langere duur dan drie maanden moet worden ingevoerd.
(Wanneer de regeling van gedeeltelijke arbeid minder dan ��n arbeidsweek per twee weken omvat, moet de week waarin er gewerkt wordt, ten minste twee arbeidsdagen omvatten. Bij ontstentenis hiervan, wordt de duur van de regeling van gedeeltelijke arbeid geregeld door de bepalingen van � 2 die van toepassing zijn op de volledige schorsing van de uitvoering van de arbeidsovereenkomst. Dit is eveneens het geval wanneer de regeling wordt beheerst door een koninklijk besluit genomen met toepassing van � 1.) ((De Koning kan, na advies van het Beheerscomit� van het Fonds tot vergoeding van de ingeval van sluiting van ondernemingen ontslagen werknemers en van de Nationale Arbeidsraad, een maximumtermijn vastleggen voor deze regeling van gedeeltelijke arbeid.)) <W 1990-12-29/30, art. 147, 021; Inwerkingtreding : 1991-01-19> <W 1992-06-26/30, art. 99, 028; Inwerkingtreding : 10-07-1992>
Wanneer de in �� 1 en 2 bedoelde regeling van gedeeltelijke arbeid ten minste drie arbeidsdagen per week of ��n arbeidsweek per twee weken omvat, kan zij worden ingevoerd voor een duur die drie maanden kan overschrijden.
(� 3bis. De Koning kan bepalen wat voor de toepassing van dit artikel en de uitvoeringsbesluiten ervan onder het opnieuw invoeren gedurende een volledige arbeidsweek van de regeling van volledige arbeid, wordt verstaan.) <W 1989-12-22/31, art. 151, 019; Inwerkingtreding : 09-01-1990>
(� 3ter. Na advies van het Beheerscomit� van het Fonds tot vergoeding van de ingeval van sluiting van ondernemingen ontslagen werknemers en van de Nationale Arbeidsraad, kan de Koning, per jaar, de duur beperken van de periodes van volledige schorsing van de uitvoering van de arbeidsovereenkomst en van de regelingen van gedeeltelijke arbeid, geregeld door of krachtens dit artikel.) <W 1992-06-26/30, art. 99, 028; Inwerkingtreding : 10-07-1992>
(� 3quater. [3 De werkgever is verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regels betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief of door een faxbericht verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]3
[4 De werkgever duidt in deze mededeling aan of hij al dan niet over een opleidingsplan bedoeld in artikel 51ter beschikt.]4
De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing [3 van artikel 49, � 2, eerste lid, of]3 van artikel 50, derde lid.) <W 1999-03-26/30, art. 125, 042; Inwerkingtreding : 01-01-1999>
� 4. [5 ...]5
� 5. Telkens als de werkgever het oorspronkelijk voorziene aantal werkloosheidsdagen verhoogt of van een regeling van gedeeltelijke arbeid overgaat naar een volledige schorsing van de uitvoering van de overeenkomst, is hij verplicht de bepalingen van �� 1 of 2 van dit artikel na te leven.
� 5bis. [2 ...]2.
� 6. Voor de berekening van de duur van de volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, wordt er rekening gehouden met de duur welke door de werkgever in zijn kennisgeving wordt aange
[... 1343 more characters]
```

### employment-contracts-act-1978 p-1b253d1764db47c90e70bbce (cited by lk-2999ef4b-ec18-43e4-9771-f22ab0ab85e4)

```text
(De werkgever die zich niet gedraagt naar de bepalingen van � 3quater is verplicht aan de werkman zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is. Leeft de werkgever de in � 3quater bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling. Voor de toepassing van dit lid bepaalt de Koning wat dient te worden verstaan onder normaal loon.
De werkgever die zich niet gedraagt naar de in het eerste en het derde lid bedoelde bepalingen, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst; hij is tevens gehouden aan de werkman, in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is, een normaal loon te betalen waarvan de Koning het bedrag bepaalt. Leeft de werkgever de in het derde lid bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling.) <W 1999-03-26/30, art. 125, 042; Inwerkingtreding : 01-01-1999>
[1 � 8. De werkman heeft recht op een supplement bovenop de werkloosheidsuitkeringen wegens schorsing van de uitvoering van zijn overeenkomst, voor elke dag waarop hij niet heeft gewerkt in toepassing van dit artikel.
Het minimumbedrag van het supplement wordt bepaald op 2 euro per dag waarop hij niet heeft gewerkt in toepassing van dit artikel.
De werkgever is ertoe gehouden dit supplement te betalen, tenzij de betaling daarvan door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst ten laste wordt gelegd van het Fonds voor Bestaanszekerheid.
De Koning kan, bij een in Ministerraad overlegd besluit, het minimumbedrag van het supplement bedoeld in het tweede lid verhogen.
Dit supplement is eveneens verschuldigd in geval van toepassing van artikel 49 en artikel 50.]1
[4De werkgever moet aan de werkman minstens het dubbele betalen van het minimumbedrag van het supplement bedoeld in het tweede en het vijfde lid voor elke werkloosheidsdag in toepassing van de artikelen 49, 50 of dit artikel tijdens de welke de werkman geen recht heeft gehad uit hoofde van de werkgever op de in artikel 51ter, tweede lid, bedoelde opleiding]4
----------
(1)<W 2011-04-12/05, art. 9, 071; Inwerkingtreding : 01-01-2012>
(2)<W 2011-07-04/03, art. 7, 073; Inwerkingtreding : 01-10-2011>
(3)<W 2012-06-22/02, art. 12, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1�)>
(4)<W 2012-12-27/06, art. 47, 077; Inwerkingtreding : onbepaald >
(5)<W 2013-12-26/08, art. 30, 080; Inwerkingtreding : 01-01-2014>
(6)<W 2018-01-15/02, art. 9, 086; Inwerkingtreding : 15-02-2018>
```

### employment-contracts-act-1978 p-1480a7883b2375ca735b67a7 (context by lk-2999ef4b-ec18-43e4-9771-f22ab0ab85e4)

```text
Art. 51bis. <KB225 1983-12-07/32, art. 16, 005> De uitvoering van de arbeidsovereenkomst kan bij toepassing van de artikelen 49, 50 en 51 maar worden geschorst, wanneer de werknemer al zijn volledige dagen inhaalrust waarop hij recht heeft ingevolge de artikelen 16 en 26bis van de Arbeidswet van 16 maart 1971 (, de artikelen 7, � 3 en 8, � 3 van de wet van 14 december 2000 tot vaststelling van sommige aspecten van de organisatie van de arbeidstijd in de openbare sector) en artikel 11 van de wet van 4 januari 1974 betreffende de feestdagen reeds heeft toegekend gekregen. <W 2003-04-22/40, art. 3, 056; Inwerkingtreding : 13-05-2003>
(De in het eerste lid bedoelde schorsing moet eveneens worden verdaagd zolang, in geval van toepassing van artikel 20bis van de arbeidswet van 16 maart 1971, de prestaties van de werknemer de gemiddelde wekelijkse arbeidsduur over de periode die de schorsing van de uitvoering van de arbeidsovereenkomst voorafgaat, overschrijden.
De werkgever mag volledige rustdagen toekennen om deze gemiddelde wekelijkse arbeidsduur na te leven.) <W 1985-01-22/30, art. 61, 009>
```

### employment-contracts-act-1978 p-9de24ea6979143c8b227761a (cited by lk-2999ef4b-ec18-43e4-9771-f22ab0ab85e4, lk-bfd5e17d-99e7-4816-8556-21715c483ad5)

```text
Art. 51ter. [1 De Koning bepaalt de vorm en de inhoud van het opleidingsplan bedoeld in de artikelen 49, � 2, tweede lid, 50, vierde lid, en 51, � 3quater, tweede lid, evenals de nadere regelen van de bewaring of de verzending ervan aan de Rijksdienst voor Arbeidsvoorziening.
De Koning bepaalt het type van opleidingen die moeten verleend worden in uitvoering van het opleidingsplan.]1
----------
(1)<Ingevoegd bij W 2012-12-27/06, art. 48, 077; Inwerkingtreding : onbepaald >
```

### employment-contracts-act-1978 p-d9c9e135144d2300a0293d37 (cited by lk-2999ef4b-ec18-43e4-9771-f22ab0ab85e4, lk-bfd5e17d-99e7-4816-8556-21715c483ad5)

```text
Art. 52.� 1. (In geval van arbeidsongeschiktheid wegens ziekte, andere dan een beroepsziekte, of wegens ongeval, ander dan een arbeidsongeval of een ongeval op de weg naar of van het werk, heeft de werkman ten laste van zijn werkgever recht op zijn normaal loon gedurende een periode van zeven dagen (en op 60 pct. van het gedeelte van dat loon dat de loongrens die in aanmerking komt voor de berekening van de uitkeringen van de ziekte- en invaliditeitsverzekering niet overschrijdt, gedurende de zeven daaropvolgende dagen). <KB465 1986-10-01/30, art. 1, a, 013> <nota: de bepalingen van dit besluit zijn enkel van toepassing op de werknemers die na de inwerkingtreding arbeidsongeschikt zijn geworden : 01-11-1986>
[1 lid 2 opgeheven]1
[1 lid 3 opgeheven]1
[1 lid 4 opgeheven, met oude lid 4 al opgeheven]1
Het recht op loon gaat in wanneer de werkman zonder onderbreking gedurende ten minste ��n maand in dienst van dezelfde onderneming is gebleven.
Wanneer de werkman die anci�nniteit bereikt tijdens (de periode van gewaarborgd loon), kan hij op het eerste lid bedoelde loon aanspraak maken voor de overblijvende dagen. <KB465 1986-10-01/30, art. 1, c, 013> <nota : de bepalingen van dit besluit zijn enkel van toepassing op de werknemers die na de inwerkingtreding arbeidsongeschikt zijn geworden : 01-11-1986>
� 2. Het in � 1 bedoelde loon is niet opnieuw verschuldigd, wanneer zich een nieuwe arbeidsongeschiktheid voordoet binnen de eerste [7 acht weken]7 die volgen op het einde van de periode van arbeidsongeschiktheid welke aanleiding heeft gegeven tot de uitbetaling van het bij � 1 voorgeschreven loon.
Het in � 1 bedoelde loon is echter verschuldigd:
1� voor het nog te lopen gedeelte van de periode van (veertien) dagen, indien de eerste periode van arbeidsongeschiktheid geen aanleiding heeft gegeven tot de uitbetaling van het bij � 1 voorgeschreven loon gedurende een periode van (veertien) dagen; <KB465 1986-10-01/30, art. 1, d, 013> <nota : de bepalingen van dit besluit zijn enkel van toepassing op de werknemers die na de inwerkingtreding arbeidsongeschikt zijn geworden : 01-11-1986>
2� wanneer de werkman door middel van een geneeskundig getuigschrift bewijst dat deze nieuwe arbeidsongeschiktheid te wijten is aan een andere ziekte of aan een ander ongeval.
� 3. Het in � 1 bedoelde loon is niet verschuldigd aan de werkman :
1� die een ongeval heeft opgelopen naar aanleiding van een lichaamsoefening uitgevoerd tijdens een sportcompetitie of -exhibitie waarvoor de inrichter toegangsgeld ontvangt en waarvoor de deelnemers in om het even welke vorm een loon ontvangen;
2� wiens arbeidsongeschiktheid voortspruit uit een door hem gepleegde zware fout.
� 4. De werkgever kan tegen derden die aansprakelijk zijn voor het in � 1 bedoelde ongeval, een rechtsvordering instellen tot terugbetaling van het loon dat aan het slachtoffer werd betaald en van de sociale bijdragen waartoe de werkgever door de wet of door een individuele of collectieve arbeidsovereenkomst is gehouden.
[2 � 5. In afwijking van de voorgaande paragrafen, is [8 tijdens de periode van uitvoering]8 van een aangepast of ander werk met toepassing van artikel 100, � 2, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, geco�rdineerd op 14 juli 1994, geen loon ten laste van de werkgever in geval van arbeidsongeschiktheid wegens een ziekte, andere dan een beroepsziekte, die is opgetreden tijdens deze periode, of wegens een ongeval dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, dat is opgetreden tijdens dezelfde periode.]2
[3 � 6. In geval de arbeidsongeschiktheid aansluit op de afwezigheid wegens het overlijden van de echtgenoot of echtgenote of samenwonende partner, van een kind van de werknemer of van zijn echtgeno(o)t(e) of samenwonende partner, worden de dagen van afwezigheid die op grond van artikel 2, 5�, van het koninklijk besluit van 28 augustus 1963 betreffende het behoud van het normaal loon van werknemers voor afwezigheidsdagen ter gelegenheid van familiegebeurtenissen of voor de vervulling van staatsburgerlijke verplichtingen of van burgerlijke opdrachten worden toegekend, vanaf de vierde dag aangerekend op de periode van het gewaarborgd loon zoals bepaald in dit artikel, op voorwaarde dat deze vierde dag aansluit op een derde dag afwezigheid toegestaan op grond van artikel 2, 5�, van het voormelde koninklijk besluit.]3
[6 Met betrekking tot de werknemers die niet onder het toepassingsgebied vallen van het voormelde koninklijk besluit, bepaalt de Koning de aanrekening op de periode van het gewaarborgd loon, alsook de nadere regelen van de betrokken aanrekening. De aanrekening mag niet minder voordelig zijn dan deze bedoeld in het eerste lid.]6
[4 � 7. In afwijking van de voorgaande paragrafen heeft de werkman die wordt tewerkgesteld in toepassing van artikel 17, � 1, eerste lid, 1� en 3� tot 7�, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en met naleving van alle voorwaarden bepaald in artikel 17 van voormeld koninklijk besluit van 28 november 1969, geen recht op loon verschuldigd in geval van arbeidsongeschiktheid wegens een ziekte, andere dan een beroepsziekte, of wegens een ongeval, dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, tenzij dit loon wordt voorzien door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.]4
----------
(1)<W 2013-12-26/08, art. 62, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-32c9c58e199dddc19d845599 (cited by lk-2cdf4ec4-be1e-4497-9e14-5b5df6c1d955, lk-d1d917fc-3001-4f3d-a944-fd0f66d54f2a)

```text
Zo de ingeroepen reden tot staving van het ontslag niet beantwoordt aan het bepaalde in het eerste lid of bij ontstentenis van reden, betaalt de werkgever aan de werknemer een forfaitaire vergoeding gelijk aan het [4 brutoloon voor zes maanden]4, onverminderd de vergoedingen verschuldigd in geval van verbreking van de arbeidsovereenkomst.
Deze vergoeding wordt evenwel niet samen genoten met andere vergoedingen die zijn bepaald in het kader van een bijzondere beschermingsprocedure tegen ontslag.]2
[4 Voor de toepassing van deze paragraaf wordt gelijkgesteld met een ontslag door de werkgever tijdens de periode van bescherming zoals bedoeld in het eerste lid, elke handeling van de werkgever na afloop van deze periode die ertoe strekt eenzijdig een einde te maken aan de arbeidsovereenkomst van de werknemer en waarvoor tijdens deze periode enige voorbereiding werd getroffen. Onder het treffen van enige voorbereiding wordt eveneens begrepen, het nemen van de ontslagbeslissing.]4
[4 � 5. Wanneer de werknemer wiens werkgever op de hoogte is van de geboorte van een kind voor wie de werknemer gerechtigd is op geboorteverlof als bedoeld in paragraaf 2, zijn arbeidsovereenkomst voor uitvoering van tijdelijke arbeid of zijn arbeidsovereenkomst voor een bepaalde tijd niet hernieuwd ziet, wordt deze niet-hernieuwing geacht verband te houden met de geboorte van het kind.
Op verzoek van de werknemer stelt de werkgever hem schriftelijk in kennis van de redenen voor de niet-hernieuwing. De werkgever dient te bewijzen dat de niet-hernieuwing van de betrokken arbeidsovereenkomst vreemd is aan de geboorte van het kind.
Zo de ingeroepen reden tot staving van de niet-hernieuwing van de betrokken arbeidsovereenkomst niet vreemd is aan de geboorte van het kind, of bij ontstentenis van reden, zal de werkgever aan de werknemer een forfaitaire vergoeding betalen die gelijk is aan het brutoloon voor drie maanden.
Voor de toepassing van deze paragraaf wordt de gebruiker van een uitzendkracht beschouwd als de werkgever.]4
----------
(1)<W 2011-04-13/09, art. 5, 072; Inwerkingtreding : 20-05-2011>
(2)<W 2011-06-11/17, art. 2, 074; Inwerkingtreding : 30-07-2011>
(3)<W 2020-12-20/09, art. 63, 098; Inwerkingtreding : 01-01-2021>
(4)<W 2022-10-07/08, art. 6, 104; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978 p-9a274f2adab4901f1697823c (cited by lk-2cdf4ec4-be1e-4497-9e14-5b5df6c1d955, lk-2faf3176-51fd-49de-aea1-860f1411fcf1, lk-d1d917fc-3001-4f3d-a944-fd0f66d54f2a)

```text
Art. 30bis.<Ingevoegd bij W 1991-05-29/31, art. 1, 023; Inwerkingtreding : 20-07-1991> [1 � 1.]1 De werknemer heeft het recht om van het werk afwezig te zijn om dwingende redenen.
De nadere regelen voor de uitoefening van dat recht en inzonderheid de duur van de afwezigheid, de ervoor in aanmerking komende gebeurtenissen en gebeurlijk het aantal dagen van die afwezigheid worden vastgesteld bij een collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad en, wat de werknemers betreft waarop voornoemde collectieve arbeidsovereenkomst niet van toepassing is door de Koning. [1 De aldus vastgestelde duur van de afwezigheid bedraagt minstens tien arbeidsdagen per kalenderjaar.]1
Onverminderd gunstiger bepalingen kan de Koning voor de werknemers die niet worden bedoeld door de collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad het aantal dagen vaststellen gedurende welke de werknemer van het werk mag wegblijven met behoud van loon.
[1 � 2. De werknemer heeft het recht om, in het kader van paragraaf 1, van het werk afwezig te zijn gedurende maximaal vijf, al dan niet aaneensluitende, dagen per kalenderjaar, met het oog op het verlenen van persoonlijke zorg of steun aan een gezinslid of een familielid dat om een ernstige medische reden behoefte heeft aan aanzienlijke zorg of steun, volgens de voorwaarden en regels waarin deze paragraaf voorziet.
Voor de toepassing van deze paragraaf wordt verstaan onder:
1� gezinslid: elke persoon die samenwoont met de werknemer;
2� familielid: de echtgenoot van de werknemer of de persoon met wie de werknemer wettelijk samenwoont, zoals geregeld door de artikelen 1475 en volgende van het oud Burgerlijk Wetboek, alsook de bloedverwanten tot de eerste graad van de werknemer;
3� een ernstige medische reden als gevolg waarvan men behoefte heeft aan aanzienlijke zorg of steun: elke gezondheidstoestand, al dan niet het gevolg van een ziekte of medische ingreep, die door de behandelende arts als dusdanig wordt beschouwd en waarbij de arts oordeelt dat er behoefte is aan aanzienlijke zorg of steun;
4� zorg of steun: elke vorm van sociale, familiale of emotionele bijstand of verzorging.
De werknemer die gebruik wenst te maken van het recht op zorgverlof, zoals bedoeld in deze paragraaf, stelt zijn werkgever hier vooraf van in kennis.
De werknemer bezorgt de werkgever ter staving van zijn afwezigheid zo spoedig mogelijk een attest dat in het kalenderjaar waarin het zorgverlof wordt opgenomen door de behandelend arts van het betrokken gezinslid of familielid is afgeleverd en waaruit blijkt dat dit gezinslid of familielid om een ernstige medische reden behoefte heeft aan aanzienlijke zorg of steun. Dit attest mag de medische reden zelf niet vermelden.
Het recht op zorgverlof dat op basis van deze paragraaf wordt opgenomen, wordt aangerekend op het verlof om dwingende redenen bedoeld in paragraaf 1.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, een uitkering toekennen voor elke dag zorgverlof, als bedoeld in deze paragraaf, waarvoor de werknemer niet gerechtigd is op loon in het kader van paragraaf 1, het bedrag van deze uitkering bepalen, alsmede de nadere voorwaarden en regelen tot toekenning ervan.
De werkgever stelt geen handelingen die ertoe strekken eenzijdig een einde te maken aan de arbeidsovereenkomst van de werknemer die gebruik maakt van zijn recht op zorgverlof, zoals bedoeld in deze paragraaf, gedurende een periode die ingaat op het ogenblik van de kennisgeving aan de werkgever, en uiterlijk op de dag van de opname van dit zorgverlof, en eindigt een maand na de opname ervan, behalve om redenen die vreemd zijn aan de opname van het zorgverlof.
De werkgever dient te bewijzen dat zulke redenen voorhanden zijn. Op verzoek van de werknemer stelt de werkgever hem er schriftelijk van in kennis.
Zo de ingeroepen reden tot staving van het ontslag niet beantwoordt aan het bepaalde in het zevende lid, of bij ontstentenis van reden, betaalt de werkgever aan de werknemer een forfaitaire vergoeding gelijk aan het brutoloon voor zes maanden, onverminderd de vergoedingen verschuldigd in geval van verbreking van de arbeidsovereenkomst.
Voor de toepassing van het zevende tot en met het negende lid wordt gelijkgesteld met een ontslag door de werkgever tijdens de periode van bescherming zoals bedoeld in het zevende lid, elke handeling van de werkgever na afloop van deze periode die ertoe strekt eenzijdig een einde te maken aan de arbeidsovereenkomst van de werknemer en waarvoor tijdens deze periode enige voorbereiding werd getroffen. Onder het treffen van enige voorbereiding wordt eveneens begrepen, het nemen van de ontslagbeslissing.]1
----------
(1)<W 2022-10-07/08, art. 7, 104; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978 p-5790a50c273391848dfa73b1 (cited by lk-2cdf4ec4-be1e-4497-9e14-5b5df6c1d955, lk-2faf3176-51fd-49de-aea1-860f1411fcf1)

```text
Art. 30ter.<Ingevoegd bij W 2004-07-09/30, art. 293; Inwerkingtreding : 25-07-2004> � 1. De werknemer die in het kader van een adoptie een [3 minderjarig]3 kind in zijn gezin onthaalt, heeft, met het oog op de zorg voor dit kind, recht op een adoptieverlof gedurende een aaneengesloten periode van maximum zes weken [3 ...]3. Indien de werknemer ervoor kiest om niet het toegestane maximum aantal weken adoptieverlof op te nemen, dient het verlof ten minste een week of een veelvoud van een week te bedragen.
[3 Het adoptieverlof van zes weken per adoptieouder wordt als volgt opgetrokken voor de adoptieouder of voor beide adoptieouders samen :
1� met ��n week vanaf 1 januari 2019;
2� met twee weken vanaf 1 januari 2021;
3� met drie weken vanaf 1 januari 2023;
4� met vier weken vanaf 1 januari 2025;
5� met vijf weken vanaf 1 januari 2027.]3
[3 De Koning kan een vroegere datum van inwerkingtreding vastleggen voor het recht op de bijkomende weken als bedoeld in het tweede lid, 2� tot en met 5�.
Het tweede lid is enkel van toepassing op aanvragen gebeurd overeenkomstig paragraaf 3 vanaf de inwerkingtreding van de betrokken optrekking en voor zover het adoptieverlof ten vroegste aanvangt vanaf diezelfde datum van inwerkingtreding.
In geval van twee adoptieouders worden de bijkomende weken bedoeld in het tweede lid onderling tussen hen verdeeld, waarbij er, in voorkomend geval, rekening wordt gehouden met het recht op adoptieverlof van de andere adoptieouder bedoeld in artikel 18bis, � 2, van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen. De Koning kan bepalen op welke wijze de werknemer hiervan het bewijs levert.]3
De maximumduur van het adoptieverlof wordt verdubbeld wanneer het kind getroffen is door een lichamelijke of geestelijke ongeschiktheid van ten minste 66 pct of een aandoening heeft die tot gevolg heeft dat ten minste 4 punten toegekend worden in pijler 1 van de medisch-sociale schaal in de zin van de regelgeving betreffende de kinderbijslag [4 of dat ten minste 9 punten toegekend worden in alle drie de pijlers samen van de medisch-sociale schaal in de zin van de regelgeving betreffende de kinderbijslag]4.
[3 De maximumduur van het adoptieverlof wordt met twee weken per adoptieouder verlengd bij de gelijktijdige adoptie van meerdere minderjarige kinderen.]3
[5 � 1/1. Om het recht op adoptieverlof te kunnen uitoefenen, moet dit verlof een aanvang nemen binnen twee maanden volgend op de inschrijving van het kind als deel uitmakend van het gezin van de werknemer in het bevolkingsregister of in het vreemdelingenregister van de gemeente waar hij zijn verblijfplaats heeft.
Niettemin, in geval van een interlandelijke adoptie, kan het adoptieverlof al een aanvang nemen vanaf de dag na de goedkeuring van de beslissing door de bevoegde centrale autoriteit van de gemeenschap om het kind aan de adoptant toe te vertrouwen overeenkomstig artikel 361-3, 5� of artikel 361-5, 4� van het Burgerlijk Wetboek, teneinde het kind op te halen in de Staat van herkomst met het oog op zijn daadwerkelijke onthaal in het gezin.
Met betrekking tot de interlandelijke adoptie kan de Koning bepalen in welke gevallen en onder welke voorwaarden en nadere regels er kan worden afgeweken van het aaneengesloten karakter van het adoptieverlof zoals bepaald bij � 1, eerste lid.]5
� 2. Tijdens het adoptieverlof geniet de werknemer een uitkering, waarvan het bedrag wordt bepaald door de Koning, en die de werknemer wordt uitbetaald in het raam van de verzekering voor geneeskundige verzorging en uitkeringen.
De Koning kan evenwel bepalen dat de werknemer voor een gedeelte van het adoptieverlof zijn recht op loon blijft behouden ten laste van de werkgever.
� 3. De werknemer die gebruik wenst te maken van het recht op adoptieverlof dient zijn werkgever ten minste ��n maand v��r de opname van het verlof hiervan schriftelijk op de hoogte te brengen. [5 Deze termijn kan in overeenstemming tussen de werkgever en de werknemer worden ingekort.]5
De kennisgeving gebeurt door middel van een aangetekend schrijven of door overhandiging van een geschrift, waarvan het duplicaat voor ontvangst wordt ondertekend door de werkgever. De kennisgeving dient de begin- en einddatum van het adoptieverlof te vermelden.
De werknemer dient uiterlijk op het ogenblik waarop het adoptieverlof ingaat, aan de werkgever de documenten te verstrekken ter staving van de gebeurtenis die het recht op adoptieverlof doet ontstaan.
```

### employment-contracts-act-1978 p-2c0fc8ccebccaa5327cf0782 (cited by lk-2faf3176-51fd-49de-aea1-860f1411fcf1)

```text
� 4. De werkgever mag geen handeling stellen die tot ertoe strekt eenzijdig een einde te maken aan de arbeidsovereenkomst van de werknemer die gebruik maakt van zijn recht op adoptieverlof, gedurende een periode die ingaat twee maanden v��r de opname van dit verlof en eindigt ��n maand na het einde ervan, behalve om redenen die vreemd zijn aan de opname van het adoptieverlof.
De werkgever dient te bewijzen dat zulke redenen voorhanden zijn.
Zo de ingeroepen reden tot staving van het ontslag niet beantwoordt aan het bepaalde in het eerste lid of bij ontstentenis van reden, moet de werkgever aan de werknemer een forfaitaire vergoeding betalen gelijk aan het [6 brutoloon voor zes maanden]6, onverminderd de vergoedingen verschuldigd in geval van verbreking van de arbeidsovereenkomst.
Deze vergoeding mag evenwel niet worden samen genoten met andere vergoedingen die zijn bepaald in het kader van een bijzondere beschermingsprocedure tegen ontslag.
[6 � 5. Wanneer de werknemer die zijn werkgever overeenkomstig paragraaf 3, eerste en tweede lid, op de hoogte heeft gebracht van de opname van het adoptieverlof, zijn arbeidsovereenkomst voor uitvoering van tijdelijke arbeid of zijn arbeidsovereenkomst voor een bepaalde tijd niet hernieuwd ziet, wordt deze niet-hernieuwing geacht verband te houden met de opname van het adoptieverlof.
Op verzoek van de werknemer stelt de werkgever hem schriftelijk in kennis van de redenen voor de niet-hernieuwing. De werkgever dient te bewijzen dat de niet-hernieuwing van de betrokken arbeidsovereenkomst vreemd is aan de opname van het adoptieverlof.
Zo de ingeroepen reden tot staving van de niet-hernieuwing van de betrokken arbeidsovereenkomst niet vreemd is aan de opname van het adoptieverlof, of bij ontstentenis van reden, zal de werkgever aan de werknemer een forfaitaire vergoeding betalen die gelijk is aan het brutoloon voor drie maanden.
Voor de toepassing van deze paragraaf wordt de gebruiker van een uitzendkracht beschouwd als de werkgever.]6
----------
(3)<W 2018-09-06/12, art. 2, 092; Inwerkingtreding : 01-01-2019>
(4)<W 2018-12-14/02, art. 2, 093; Inwerkingtreding : 31-12-2018>
(5)<W 2018-09-06/12, art. 2/1, 092; Inwerkingtreding : 01-01-2019>
(6)<W 2022-10-07/08, art. 8, 104; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978 p-feb3ba863fa5dda3151d40d2 (context by lk-2faf3176-51fd-49de-aea1-860f1411fcf1)

```text
Art. 30quater.<Ingevoegd bij W 2007-04-27/35, art. 57, Inwerkingtreding : 08-05-2007> � 1. De werknemer die is aangesteld als pleegouder door de rechtbank, door een door de gemeenschap erkende dienst voor pleegzorg, door de diensten van l'Aide � la Jeunesse of door het Comit� Bijzondere Jeugdbijstand heeft het recht om van het werk afwezig te zijn voor de vervulling van verplichtingen en opdrachten of om het hoofd te bieden aan situaties die voortvloeien uit de plaatsing in zijn gezin van ��n of meerdere personen die in het kader van die pleegzorg aan hem zijn toevertrouwd. De duur van de afwezigheid mag 5 dagen per jaar niet overschrijden. Indien het pleeggezin bestaat uit twee werknemers, die beiden zijn aangesteld als pleegouder, dienen deze dagen onder hen te worden verdeeld.
� 2. Onverminderd gunstiger regelingen kan de Koning, na advies van de Nationale Arbeidsraad, op algemene wijze, het aantal dagen, bedoeld in � 1, verhogen.
Vanaf 1 januari 2008 verhoogt de Koning, na advies van de Nationale Arbeidsraad, het aantal dagen, bedoeld in � 1, tot maximum 10 per kalenderjaar en per gezin.
De Koning bepaalt tevens, na advies van de Nationale Arbeidsraad, wat moet worden begrepen onder pleegouder en pleeggezin en stelt de nadere regelen vast voor de uitoefening van het recht op afwezigheid van het werk, inzonderheid de soort plaatsing, de soort verplichtingen, opdrachten en situaties die voortvloeien uit de plaatsing in zijn gezin en de wijze en het tijdstip waarop de werkgever moet verwittigd worden. De Koning kan eveneens het in � 1 bedoelde aantal dagen aanpassen ten aanzien van sommige categorie�n van werknemers.
```

### fps-employment-posting-sheet-pc124-en p-e1017e5ec3e182a13291f2a7 (context by lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455)

```text
Art. 4. The procedure of the act of accession or of the agreements of accession, which is determined
by the Articles 7 and following of this Collective Labour Agreement, shall be observed in order to raise
JC 124 30
Latest modification: 13/10/2026
the internal limit from 91 hours to 143 hours maximum per year, pursuant to Article 26bis, § 1bis of
the Labour Act of 16 March 1971.
```

### fps-employment-posting-sheet-pc124-en p-afc637afbf97262feb9da9a2 (cited by lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455)

```text
Art. 5. § 1. For the overtime based on Art.25 (extraordinary increase in work) or on Art.26, § 1, 3 °
(work required because of unforeseen circumstances) of the Labour Act of 16 March 1971, shall be
observed the procedure of the act of accession or of the accession agreements, which is determined
by the Articles 7 and following of this Collective Labour Agreement in order to raise the internal limit
and / or the number of hours for which the worker may choose to opt out of compensatory rest from
91 hours to 143 hours maximum per year, pursuant article 26bis § 2bis of the same Act .
```

### fps-employment-posting-sheet-pc124-en p-090af73db45f2aab30209eb4 (cited by lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455)

```text
§ 2. Are not included in this limit of 91 hours (143 hours in case of accession) per year- for which the
worker may choose to opt out of compensatory rest, the hours based on Art. 7 of the R.D.No. 213 of
26 September 1983.
Nevertheless, when the company uses Art. 7 of the aforementioned R.D.No. 213, and the blue collar
worker, in addition to the application of this work regime, also exceeds the normal working hours
limits in application of Articles 25 and / or 26, § 1, 3 ° of the Labour Act of 16 March 1971, the number
or hours for which the blue collar worker may choose to opt out of compensatory rest amounts to a
maximum of 180 hours per year.
The worker is free to opt out or not for these hours.
```

### fps-employment-posting-sheet-pc124-en p-0c1e7e265e534f349cc5da8d (context by lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455)

```text
Art. 6. § 1. Pursuant to Article 26 bis of the Labour Code of March 16, 1971, the catch-up period for
exceedances of the working hours is established at one year.
The catch-up period of one year is set from 1 April to 31 March.
```

### pc124-cao-2014-06-12-working-time-organisation p-4b41ac51315f844bc06b6c5e (context by lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455)

```text
artikel 26, § 1, 3° (arbeid die door een onvoorziene extraordinaire de travail) ou sur l'article 26, § 1', 3°
noodzakelijkheid wordt vereist) van de arbeidswet (travaux commandés par une nécessité imprévue)
van 16 maart 1971, dan moet de procedure van de de la loi du 16 mars 1971 sur le travail, la
toetredingsakte of van de toetredingsovereen- procédure des actes ou des OCT d'adhésion
komsten die door de artikelen 7 en volgende van déterminée par les articles 7 et suivants de cette
deze cao wordt bepaald nageleefd worden om de OCT doit être suivie pour porter de 91 heures à
interne grens en/of het aantal uren waarvoor de 143 heures maximum par année la limite interne
arbeider kan kiezen om niet te recupereren bij et/ou le nombre d'heures pour lesquelles l'ouvrier
toepassing van artikel 26bis, §2bis, van dezelfde peut choisir de ne pas récupérer en application de
wet van 91 uur tot 143 uur maximum per jaar te l'article 26bis, §2bis, de la même loi.»
verhogen.'
```

### pc124-cao-2014-06-12-working-time-organisation p-5bedb022b48629b69219fe68 (cited by lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455)

```text
§ 2. Zijn niet begrepen in dit maximum van 91 uur § 2. Ne sont pas comprises dans ce maximum de
(143 uur in geval van toetreding) per jaar waarvoor 91 heures (143 heures en cas d'adhésion) par
de arbeider kan kiezen om af te zien van année que l'ouvrier peut choisir de ne pas
inhaalrust, de uren gebaseerd op artikel 7 van het récupérer, les heures fondées sur l'article 7 de
KB nr. 213 van 26 september 1983. l'arrêté royal n° 213 du 26 septembre 1983.
Niettemin, wanneer de onderneming gebruik maakt Néanmoins, lorsque l'entreprise utilise l'article 7 de
van artikel 7 van het voormelde KB nr. 213, en de l'AR n° 213 précité et que l'ouvrier, outre
arbeider, naast de toepassing van deze l'application de ce régime de travail, dépasse
arbeidsregeling, ook overschrijdingen kent van de également les limites normales du temps de travail
normale arbeidsduurgrenzen in toepassing van de en application des articles 25 et/ou 26, §1 er, 3° de
artikelen 25 en/of 26, §1, 3° van de Arbeidswet van la loi du 16 mars 1971 sur le travail, le nombre
16 maart 1971, bedraagt het aantal uren waarvoor d'heures que l'ouvrier peut choisir de ne pas
de arbeider kan kiezen om af te zien van inhaalrust récupérer est égal à 180 heures maximum par
maximaal 180 uur per jaar. année.
Arbeidstijdorganisatie - CAO - 12/06/2014 - CCT - Organisation du temps de travail -2
mgeeveugagragreed, eV/ ,e.weeige2.r., /7.e/ .."/ „fgraffleSeffly/zize,y ././. y4
t
Het blijft de vrije keuze van de arbeider om al dan L'ouvrier garde la liberté du choix pour la récupéra-
niet af te zien van inhaalrust voor deze uren. tion ou non de ces heures
De syndicale delegatie heeft de bevoegdheid om La délégation syndicale a la compétence
```

### pc124-cao-2014-06-12-working-time-organisation p-3ba6f49fd6a07bba27b9ac7d (cited by lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455)

```text
wanneer de vrije keuze van de arbeider niet wordt d'intervenir auprès de l'employeur si la liberté de
gerespecteerd, bij de werkgever tussen te komen. choix de l'ouvrier n'est pas respectée.
```

### pc124-cao-2014-06-12-working-time-organisation p-d447cf6b7daa9813f1402742 (context by lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455)

```text
Artikel 6 § 1. In uitvoering van artikel 26bis van de Article 6 § ler. En exécution de l'article 26bis de la
arbeidswet van 16 maart 1971, wordt de inhaalpe- loi du 16 mars 1971 sur le travail, la période de
riode voor de overschrijdingen van de arbeidsduur récupération des dépassements de la durée du
op één jaar gebracht. travail est portée à une année.
De inhaalperiode van één jaar wordt vastgesteld La période annuelle de récupération est fixée du
van 1 april tot 31 maart. 1 er avril au 31 mars.
```

### pc124-cao-2014-06-12-working-time-organisation p-62e7e8e2ccfe2933185c0027 (context by lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455)

```text
Artikel 13. ln het 2de lid van artikel 4 van de cao Article 13. Au 2ème alinéa de l'article 4 de la CCT
van 27 november 2008 worden de termen du 27 novembre 2008, les termes «arrêté royal du
`koninklijk besluit van 12 augustus 2008' vervangen 12 août 2008» sont remplacés par «arrêté royal du
door `koninklijk besluit van 12 juli 2009'. Deze 12 juillet 2009». Cette modification entre en vigueur
wijziging treedt in werking op de datum waarop het à la date d'entrée en vigueur de l'arrêté royal du 12
koninklijk besluit van 12 juli 2009 van kracht wordt. juillet 2009.
Hoofdstuk 6 — Geldigheidsduur Chapitre 6 — Durée de validité
```

### pc124-cao-2014-06-12-working-time-organisation p-8f9a966615213d70d76ebe81 (cited by lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455)

```text
Artikel 14. § 1. Deze CAO is gesloten voor een Article 14. § 1. Cette CCT est conclue pour une
onbepaalde duur. Ze treedt in werking op 1 januari durée indéterminée. Elle entre en vigueur le
2014. Zij kan door één der partijen worden 1er janvier 2014. Elle peut être dénoncée par l'une
opgezegd met in achtneming van een des parties, moyennant un préavis de six mois,
qpzeggingstermijn van zes maanden. De signifié par lettre recommandée au Président de la
opzegging wordt betekend bij aangetekend Commission paritaire de la construction.
schrijven, gericht aan de Voorzitter van het Paritair
Comité voor het Bouwbedrijf.
```

### pc124-cao-2014-06-12-working-time-organisation p-049878b4abf79434a42911b9 (context by lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455)

```text
§ 2. Artikel 12 van deze CAO treedt in werking op § 2. L'article 12 de cette CCT entre en vigueur en
hetzelfde ogenblik ais de CAO over de même temps que la CCT relative aux règles de
procedureregels en de bijzondere voorwaarden procédure et aux modalités particulières
voor de tewerkstelling op zaterdag van studenten d'occupation le samedi des étudiants qui suivent
die bouwonderwijs volgen. un enseignement construction.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-fdecc95ae80dc6e03d970048 (context by lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455)

```text
Art. 5. § 1. Zijn de overuren gebaseerd op artikel 25 (buitengewone vermeerdering van werk) of artikel 26, § 1, 3° (arbeid die door een onvoorziene noodzakelijkheid wordt vereist) van de arbeidswet van 16 maart 1971, dan moet de procedure van de toetredingsakte of van de toetredingsovereenkomsten die door de artikelen 7 en volgende van deze collectieve arbeidsovereenkomst wordt bepaald nageleefd worden om de interne grens en/of het aantal uren waarvoor de arbeider kan kiezen om niet te recupereren bij toepassing van artikel 26bis, § 2bis van dezelfde wet van 91 uur tot 143 uur maximum per jaar te verhogen.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-ad8134cffde1053909ca2b1b (cited by lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455)

```text
§ 2. Zijn niet begrepen in dit maximum van 91 uur (143 uur in geval van toetreding) per jaar waarvoor de arbeider kan kiezen om af te zien van inhaalrust, de uren gebaseerd op artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983.
Niettemin, wanneer de onderneming gebruik maakt van artikel 7 van het voormelde koninklijk besluit nr. 213, en de arbeider, naast de toepassing van deze arbeidsregeling, ook overschrijdingen kent van de normale arbeidsduurgrenzen in toepassing van de artikelen 25 en/of 26, § 1, 3° van de Arbeidswet van 16 maart 1971, bedraagt het aantal uren waarvoor de arbeider kan kiezen om af te zien van inhaalrust maximaal 180 uur per jaar.
Het blijft de vrije keuze van de arbeider om al dan niet af te zien van inhaalrust voor deze uren.
De syndicale delegatie heeft de bevoegdheid om wanneer de vrije keuze van de arbeider niet wordt gerespecteerd, bij de werkgever tussen te komen.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-c5fa099f2a7970b464f2ce6b (context by lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455)

```text
Art. 6. § 1. In uitvoering van artikel 26bis van de arbeidswet van 16 maart 1971, wordt de inhaalperiode voor de overschrijdingen van de arbeidsduur op één jaar gebracht.
De inhaalperiode van één jaar wordt vastgesteld van 1 april tot 31 maart.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-cf7e33d11324c9a35fd44088 (context by lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
10 APRIL 2015. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de modernisering van het arbeidsrecht en wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-5149cec3fcd17412981dd2ce (cited by lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de modernisering van het arbeidsrecht en wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-3550dab3ca1ccd0acbd60be7 (cited by lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 10 april 2015.
FILIP
Van Koningswege :
De Minister van Werk,
K. PEETERS
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 12 juni 2014
Modernisering van het arbeidsrecht en wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf
(Overeenkomst geregistreerd op 19 augustus 2014 onder het nummer 123050/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-f193eaf0f2bf28465df842aa (context by lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op werkgevers van de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" wordt verstaan : de arbeiders en de arbeidsters.
HOOFDSTUK II. - Doel van de collectieve arbeidsovereenkomst
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-78c6857f57648896d8929002 (context by lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455)

```text
Art. 13. In het 2de lid van artikel 4 van de collectieve arbeidsovereenkomst van 27 november 2008 worden de termen "koninklijk besluit van 12 augustus 2008" vervangen door "koninklijk besluit van 12 juli 2009". Deze wijziging treedt in werking op de datum waarop het koninklijk besluit van 12 juli 2009 van kracht wordt.
HOOFDSTUK VI. - Geldigheidsduur
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-7608da496ba98b97c7b804da (cited by lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455)

```text
Art. 14. § 1. Deze collectieve arbeidsovereenkomst is gesloten voor een onbepaalde duur. Ze treedt in werking op 1 januari 2014. Zij kan door één der partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-901c244c7e09e0ba09998904 (context by lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455)

```text
§ 2. Artikel 12 van deze collectieve arbeidsovereenkomst treedt in werking op hetzelfde ogenblik als de collectieve arbeidsovereenkomst over de procedureregels en de bijzondere voorwaarden voor de tewerkstelling op zaterdag van studenten die bouwonderwijs volgen.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-591fc85f3c2105a6185b3e34 (cited by lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Belgisch Staatsblad
Inhoudstafel van 6 mei 2015
Numac : 2015012066
2015012066
```

### labour-act-1971 p-e680b244339027f674172ea0 (context by lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455)

```text
Art. 26. <KBN225 07-12-1983,art. 5> § 1. De grenzen vastgesteld bij of krachtens de bepalingen van deze afdeling mogen door de werknemers van de onderneming overschreden worden voor het verrichten van :
1° arbeid om het hoofd te bieden aan een voorgekomen of dreigend ongeval;
2° dringende arbeid aan machines of materieel voor zover de uitvoering ervan buiten de arbeidsuren onontbeerlijk is om een ernstige belemmering van de normale werking van het bedrijf te voorkomen;
3° arbeid die door een onvoorziene noodzakelijkheid wordt vereist mits het voorafgaande akkoord van de vakbondsafvaardiging van de onderneming of indien men in de onmogelijkheid is om het akkoord te vragen, mits mededeling achteraf; de door de Koning aangewezen ambtenaar wordt in beide gevallen op de hoogte gebracht.
§ 2. De grenzen vastgesteld bij of krachtens de bepalingen van deze afdeling mogen worden overschreden voor de uitvoering voor rekening van een derde van :
1° arbeid om het hoofd te bieden aan een voorgekomen of dreigend ongeval;
2° dringende arbeid aan machines of materieel.
§ 3. De bepalingen van dit artikel doen geen afbreuk aan die van de artikelen 76 en 77 van de wetten op de mijnen, groeven en graverijen, gecoördineerd bij koninklijk besluit van 15 september 1919.
```

### labour-act-1971 p-121770d601780853e9c32a7a (cited by lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455)

```text
Art. 26bis.<KBN 07-12-1983, art. 6> (§ 1. De overschrijdingen bedoeld in de artikelen 22, 1° en 2°, 23, 24, 25, en 26, § 1, 3°, en § 2, zijn enkel toegelaten op voorwaarde dat gedurende een periode van een trimester, gemiddeld niet langer dan 40 uren per week wordt gewerkt.
Die bepaling is eveneens van toepassing op de overschrijdingen begaan in strijd met de bepalingen van deze wet of van andere wetsbepalingen.
De referteperiode van een trimester kan worden verlengd tot ten hoogste een jaar :
- door de Koning;
- door een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
- of bij ontstentenis, door het arbeidsreglement (....) <W 1996-07-26/32, art. 38, 015; Inwerkingtreding : onbepaald >
(Ze kan echter enkel worden verlengd door de Koning of door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst indien ze toepasselijk is op nachtarbeiders. Voor de toepassing van dit lid dient onder nachtarbeider te worden verstaan, diegene die gewoonlijk tewerkgesteld wordt in een arbeidsregeling bedoeld in artikel 38, § 4.) <W 1998-12-04/31, art. 5, 1°, 019; Inwerkingtreding : 27-12-1998>
In geval van toepassing van de door artikel 20bis bepaalde afwijking, is de periode bedoeld in het eerste lid, voor de toepassing van de artikelen 25 en 26, dezelfde als de periode vastgesteld door de collectieve arbeidsovereenkomst of het arbeidsreglement.
Om dit gemiddelde te berekenen, wordt geen rekening gehouden met de overschrijdingen van de in de artikelen 19 en 20 vastgestelde grenzen die voortvloeien uit de toepassing [2 van de artikelen 25bis en]2 26, § 1, 1° en 2°.
De rustdagen bepaald bij de wet van 4 januari 1974 betreffende de feestdagen, alsmede door of krachtens een collectieve arbeidsovereenkomst, de periodes van schorsing van de uitvoering van de arbeidsovereenkomst bepaald in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en de rustdagen toegekend met toepassing van artikel 29, § 4, van deze wet, gelden als arbeidsduur voor de berekening van de gemiddelde arbeidsduur, bedoeld in het eerste lid.
[1 Achtste lid opgeheven.]1
Onder trimester in de zin van dit artikel wordt verstaan de periode gedekt door de uitbetalingen waarvan de sluitingsdag in eenzelfde kalenderkwartaal is gelegen.) <W 1994-12-21/31, art. 79, 011; Inwerkingtreding : 02-01-1995>
[1 § 1bis. [2 In de loop van de in paragraaf 1 bedoelde referteperiode mag op geen enkel ogenblik de totale duur van de verrichte arbeid de toegelaten gemiddelde arbeidsduur over dezelfde referteperiode, vermenigvuldigd met het aantal weken of delen van een week die reeds in deze referteperiode verlopen zijn, overschrijden met meer dan 143 uren.
Een collectieve arbeidsovereenkomst die door de Koning algemeen verbindend verklaard is, kan die grens van 143 uren verhogen.
[3 ...]3.]2]1
§ 2. De bij artikel 22, 3°, bedoelde overschrijdingen zijn enkel toegelaten op voorwaarde dat de inhaalrust die overeenstemt met de overschrijdingen van de bij artikel 19 vastgestelde grens van de wekelijkse arbeidsduur, toegekend worden binnen dertien weken die volgen op die overschrijdingen.
§ 2bis. [1 Op vraag van de werknemer worden 91 uren per kalenderjaar, gepresteerd overeenkomstig artikel 25 of artikel 26, § 1, 3°, niet aangerekend bij de berekening van het gemiddelde bedoeld in paragraaf 1 en niet in aanmerking genomen voor de naleving van de grens bedoeld bij paragraaf 1bis.
De werknemer moet deze vraag gesteld hebben nog voor de betaalperiode gedurende welke de prestaties werden verricht, verlopen is.
Deze 91 uren kunnen worden verhoogd tot 130 uren of tot 143 uren volgens de procedures vastgesteld door de Koning. In het kader van deze procedures kan de Koning toelaten om af te wijken van de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen. Bij de toepassing van deze procedures, zal bijzondere aandacht besteed worden aan de werkgelegenheid, de gezondheid en veiligheid van de werknemers en de kwaliteit van de arbeid.]1
§ 3. (In geval van toepassing van de artikelen 25 en 26, § 2, en voor zover er niet gelijktijdig gebruik wordt gemaakt van de afwijking bedoeld bij artikel 20bis, mag het gemiddelde over de bij paragraaf 1 bepaalde periode overschreden worden ten belope van 65 uren of met een bij de Koning vastgesteld hoger aantal uren, op voorwaarde dat de inhaalrust toegekend wordt binnen drie maanden of binnen een door de Koning vastgestelde langere periode, volgend op de bij § 1 bedoelde periode waarin de overschrijding is gebeurd). <W 1985-01-22/30, art. 80, 002>
```

### labour-act-1971 p-b1b2620b0375fa0dd3c87764 (context by lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455)

```text
[1 Ingeval een hoger maximum dan 65 uren werd vastgesteld op grond van het vorige lid, kan de Koning de grens vastgesteld in paragraaf 1bis verhogen.]1
De inhaalrust moet worden toegekend naar rata van een volledige rustdag per overschrijding die de bij artikel 19 vastgestelde dagelijkse arbeidsduur bereikt. Zij moet samenvallen met een dag waarop de werknemer normaal zou hebben gewerkt indien hij in toepassing van dit artikel geen inhaalrust had genoten en telt als arbeidstijd voor de berekening van het bij § 1 bedoelde gemiddelde.
In de gevallen waarin zij niet binnen de bij het eerste lid bedoelde periode kan worden toegekend (wegens het bepaalde in het derde lid), wordt de inhaalrust toegekend binnen drie maanden die volgen op het einde van de periode waarin de inhaalrust niet kon worden toegekend. Indien de duur van deze laatste periode evenwel zes maanden overschrijdt, wordt de inhaalrust niet meer toegekend. <W 2005-07-03/46, art. 16, 024; Inwerkingtreding : 19-07-2005>
----------
(1)<W 2013-08-17/26, art. 3, 035; Inwerkingtreding : 01-10-2013 (zie KB 2013-09-11/02, art. 8). Overgangsbepalingen: art. 4>
(2)<W 2017-03-05/03, art. 5, 038; Inwerkingtreding : 01-02-2017>
(3)<W 2026-05-18/09, art. 3, 051; Inwerkingtreding : 01-04-2026>
```

### royal-decree-213-1983 p-14076ff1293f4eedae72d238 (context by lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455; excerpt; retrieve the complete passage with source.passages)

```text
Art. 6. Het loon van de inhaalverlofdagen wordt gefinancierd door een bijdrage aan het Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf, waarvan de inning en invordering geschieden door de Rijksdienst voor sociale zekerheid.
Voor het jaar 1983 is de bijdrage gelijk aan 2,5 pct. van het op 108 pct. gebrachte bedrag van alle lonen over het jaar 1982, zoals dat bedrag blijkt uit de aangiften welke met betrekking tot de in artikel 1 bedoelde werklieden aan de Rijksdienst zijn gedaan door de werkgevers die gedurende één van de eerste drie kwartalen van 1983 werklieden in dienst zullen hebben gehad.
Het bedrag van de bijdrage maakt het voorwerp uit van een debetbericht, verzonden aan de werkgevers door de Rijksdienst in de loop van de maand september 1983 en opgesteld door voornoemde Dienst op basis van de loongegevens in zijn bezit op dat ogenblik. De bijdrage is verschuldigd op 30 september 1983 en dient te worden betaald aan de Rijksdienst ten laatste op 31 oktober 1983.
Voor het jaar 1984 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebracht bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden respectievelijk voor het vierde kwartaal van 1983, het eerste, het tweede en het derde kwartaal van 1984. De bijdrage wordt per kwartaal, samen met de sociale zekerheidsbijdragen geind.
(Voor het jaar 1985 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en dit respectievelijk voor het vierde kwartaal van 1984, en voor het eerste, tweede en derde kwartaal van 1985. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geind.
Voor het jaar 1986 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden, en dit respectievelijk voor het vierde kwartaal van 1985, en voor het eerste, tweede en derde kwartaal van 1986. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geind.
Deze bepalingen zullen niet van toepassing zijn indien het paritair comité voor het bouwbedrijf de overeenkomst sluit, bedoeld in artikel 23, § 3.) <W 1985-01-22/30, art. 40, 002>
(Voor het jaar 1987 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct, gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden, en dit respectievelijk voor het vierde kwartaal van 1987. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geïnd.
Voor het jaar 1988 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden, en dit respectievelijk voor het vierde kwartaal van 1987 en voor het eerste, tweede en derde kwartaal van 1988. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geïnd.) <KB492 1986-12-31/39, art. 2, § 1, 003>
(Voor het jaar 1989 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en dit respectievelijk voor het vierde kwartaal van 1988 en voor het eerste, tweede en derde kwartaal van 1989. Deze bijdrage wordt per kwartaal, samen met de sociale zekerheidsbijdragen, geïnd.
Voor het jaar 1990 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden, en dit respectievelijk voor het vierde kwartaal van 1989, en voor het eerste, tweede en derde kwartaal van 1990. Deze bijdrage wordt per kwartaal, samen met de sociale zekerheidsbijdragen, geïnd.) <W 1988-12-30/31, art. 107, 004; Inwerkingtreding : 1989-01-01>
(Voor het jaar 1991 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en dit respectievelijk voor het vierde kwartaal van 1990 en voor het eerste, tweede en derde kwartaal van 1991. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geïnd.
Voor het jaar 1992 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en dit respectievelijk voor het vierde kwartaal van 1991 en voor het eerste, tweede en derde kwartaal van 1992. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geïnd.) <W 1991-07-20/31, art. 97, 007; Inwerkingtreding : 1991-08-11>
(Wanneer de Koning, op grond van artikel 2, derde lid, het recht op een aantal rustdagen vaststelt voor de jaren na 1992, (tot 2000) bepaalt Hij eveneens, bij in een Ministerraad overlegd besluit, de bijdrage alsmede de berekeningsbasis ervan. De bijdrage wordt per kwartaal samen met de sociale-zekerheidsbijdragen geïnd.) <W 1990-12-29/30, art. 167, 006; Inwerkingtreding : 1991-01-01> <W 2000-08-12/62, art. 170, 1°, 008; Inwerkingtreding : 10-09-2000>
(Voor de jaren na 2000 is de bijdrage gelijk aan 2,6 % van het op 108 % gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en respectievelijk voor het vierde kwartaal van het voorafgaande jaar, en voor het eerste, tweede en derde kwartaal van het betrokken jaar. Deze bijdrage wordt per kwartaal, samen met de sociale zekerheidsbijdragen, geïnd.) <W 2000-08-12/62, art. 170, 2°, 008; Inwerkingtreding : 10-09-2000>
De opbrengst van de bij dit besluit vastgestelde bijdrage, verminderd met de inningskosten, wordt door de Rijksdienst aan het Fonds voor bestaanszekerheid voor de arbeiders van de bouwnijverheid overge
[... 412 more characters]
```

### royal-decree-213-1983 p-20dca576856104e5d0c74265 (cited by lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455)

```text
Art. 7.<W 2008-06-08/31, art. 63, 011; Inwerkingtreding : 26-06-2008> § 1. In de ondernemingen bedoeld in artikel 1, kunnen de grenzen van de arbeidsduur, vastgesteld bij artikel 19 van de arbeidswet van 16 maart 1971, overschreden worden [1 met 180 uren]1 per kalenderjaar gedurende de zomerperiode of een periode van intense activiteit, [3 naar rato van maximum één uur en dertig minuten per dag]3, bezoldigd tegen het normale loon.
Naar keuze van de arbeider voor het einde van de betaalperiode waarin deze uren worden gepresteerd, kunnen inhaalrustdagen toegekend worden of kan een loontoeslag van 20 % per bijkomend uur toegekend worden.
Bij ontstentenis van de in het vorige lid bedoelde keuze vóór het einde van de betaalperiode, worden inhaalrustdagen toegekend.
De toekenning van inhaalrustdagen gebeurt in onderling overleg [3 binnen de twaalf maanden]3 volgend op de periode waarin deze grenzen werden overschreden, naar rato van één rustdag per acht bijkomend gepresteerde uren. In geval er inhaalrustdagen worden toegekend, worden de bijkomend gepresteerde uren, in afwijking van de bepalingen van artikel 9 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, betaald op het ogenblik dat de inhaalrust wordt toegekend.
[1 Voor de eerste 130 uren van de in het eerste lid bedoelde overschrijding van de grenzen van de arbeidsduur dient de werkgever vooraf het akkoord van de meerderheid van de vakbondsafvaardiging te verkrijgen. Bij ontstentenis van een vakbondsafvaardiging wordt de voorzitter van het paritair comité geïnformeerd.]1
[1 Voor de 50 uren die bovenop de eerste 130 uren bedoeld in het vorig lid gepresteerd worden, dienen de bepalingen van paragraaf 2, vierde tot zesde lid, te worden nageleefd.]1
§ 2. In afwijking van het verbod op zaterdagwerk bedoeld in artikel 4, 2°, van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken en onverminderd andere bepalingen genomen krachtens een wet, die zaterdagwerk mogelijk maken, kan er in de ondernemingen bedoeld in artikel 1, op zaterdag gewerkt worden [2 gedurende 96 uren]2 per kalenderjaar per arbeider.
Naar keuze van de arbeider voor het einde van de betaalperiode waarin deze uren op zaterdag werden gepresteerd, kunnen inhaalrustdagen toegekend worden. Er wordt een loontoeslag van 50 % toegekend per uur gepresteerd op zaterdag, ongeacht of er gekozen wordt voor de toekenning van inhaalrustdagen of niet. Indien de arbeider voor de toekenning van inhaalrustdagen kiest wordt deze loontoeslag betaald op het ogenblik van het verrichten der prestaties en het normale loon, in afwijking van de bepalingen van artikel 9 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, op het ogenblik van het nemen van de inhaalrust. Het aantal uren gepresteerd op zaterdag komt in mindering van het aantal uren bepaald in § 1, eerste lid.
De gevallen waarin op zaterdag kan gewerkt worden, zijn :
1° de werken die op geen enkel ander ogenblik kunnen uitgevoerd worden;
2° de werken waarbij de gelijktijdige uitvoering van bouwactiviteiten en andere activiteiten op dezelfde plaats risico's inhoudt voor de veiligheid en/of gezondheid van de werknemers of derden;
3° de werken die om technische redenen niet combineerbaar zijn met andere activiteiten.
Voor het werken op zaterdag is het akkoord vereist van de meerderheid van de vakbondsafvaardiging. Bij ontstentenis van een vakbondsafvaardiging, kan er op zaterdag gewerkt worden mits de werkgever een protocol van toetreding tot de regeling ondertekent samen met minstens één arbeider. Dit protocol moet medeondertekend worden door de gewestelijke vakbondssecretarissen indien aanwezig in het gewest, van wie de handtekening rechtstreeks of na tussenkomst van de lokale beroepsorganisatie wordt bekomen. De gewestelijke vakbondssecretarissen beschikken over een termijn van veertien dagen om het protocol te ondertekenen dan wel hun weigering kenbaar te maken.
In geval van weigering wordt via plaatselijk overleg getracht een verzoening te bereiken. Bij het uitblijven van een oplossing na uitputting van het plaatselijk overleg, maakt de meest gerede partij het geschil aanhangig bij het verzoeningsbureau van het paritair comité.
Het protocol van toetreding tot de regeling is geldig voor de duur van één jaar en wordt behoudens protest stilzwijgend hernieuwd.
Het werken op zaterdag gebeurt steeds op vrijwillige basis. De vrijwilligheid van de arbeider moet vastgesteld worden in een schriftelijk akkoord uiterlijk op het tijdstip van de aanvang der werkzaamheden, ondertekend door de arbeider en de werkgever. Dit schriftelijk akkoord wordt bewaard op de bouwplaats.
----------
(1)<W 2010-04-28/01, art. 113, 012; Inwerkingtreding : 20-05-2010>
(2)<W 2015-04-23/01, art. 18, 014; Inwerkingtreding : 27-04-2015>
(3)<W 2021-12-12/11, art. 2, 015; Inwerkingtreding : 20-01-2022>
```

### royal-decree-213-1983 p-e9fbc1d0454f447ff2b0bcef (context by lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455)

```text
Art. 8.
<Opgeheven bij W 2010-04-28/01, art. 114, 012; Inwerkingtreding : 20-05-2010>
HOOFDSTUK 5. _ Bijzondere bepalingen.
```

### circular-2018-c-73-withholding-exemption-construction-shift-work p-e3caac336d74bbadc9ab94ee (context by lk-4d60d02c-ea56-4d10-9be1-272747582804)

```text
3. Wat betekent een 'onderneming waar ploegenarbeid verricht wordt' wanneer het gaat om werken in onroerende staat?
De definitie van dit begrip voor ondernemingen waarvan werknemers werken in onroerende staat verrichten verschilt van die voor andere activiteiten en is minder restrictief. Zo is de voorwaarde dat de ploegen elkaar niet mogen overlappen ter zake niet van toepassing.
Voor wat werken in onroerende staat betreft, zijn 'ondernemingen waar ploegenarbeid wordt verricht' ondernemingen waar:
- het werk wordt verricht in één of meerdere ploegen;
- de ploegen minstens twee personen omvatten;
- de ploegen hetzelfde of complementair werk doen zowel qua inhoud als qua omvang;
- de ploegen het werk verrichten op locatie, d.w.z. op de werf;
- de ploegen werk in onroerende staat verrichten zoals bedoeld in punt 4.
De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van die ondernemingen, zijn voor wat betreft de vrijstelling van doorstorting van bedrijfsvoorheffing voor ploegenarbeid op de belastbare bezoldigingen van deze uitzendkrachten gelijkgesteld met die ondernemingen.
```

### circular-2018-c-73-withholding-exemption-construction-shift-work p-d113a8a680a544027efd127c (cited by lk-4d60d02c-ea56-4d10-9be1-272747582804)

```text
4. Wat zijn werken in onroerende staat?
Dit zijn werken zoals beoogd in art. 20, § 2, van het KB nr. 1 van 29.12.1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde, zijnde:
1. in hoofdzaak de werken in onroerende staat in de zin van artikel 19, § 2, tweede lid van het Btw-Wetboek, zijnde het bouwen, het verbouwen, het afwerken, het inrichten, het herstellen, het onderhouden, het reinigen en het afbreken, geheel of ten dele, van een uit zijn aard onroerend goed, en de handeling die erin bestaat een roerend goed te leveren en het op zodanige wijze aan te brengen aan een onroerend goed dat het onroerend uit zijn aard wordt;
2. de andere handelingen, opgesomd in art. 20, § 2 van voormeld KB nr. 1, zijnde:
a. iedere handeling die tot voorwerp heeft zowel de levering als de aanhechting aan een gebouw:
- van de bestanddelen of een gedeelte van de bestanddelen van een installatie voor centrale verwarming of airconditioning, daaronder begrepen de branders, de reservoirs en de regel- en controletoestellen verbonden aan de ketels of aan de radiatoren;
- van de bestanddelen of een gedeelte van de bestanddelen van een sanitaire installatie van een gebouw en, meer algemeen, van alle vaste toestellen voor sanitair of hygiënisch gebruik aangesloten op een waterleiding of een riool;
- van de bestanddelen of een gedeelte van de bestanddelen van een elektrische installatie van een gebouw, met uitzondering van toestellen voor de verlichting en van lampen;
- van de bestanddelen of een gedeelte van de bestanddelen van een elektrische belinstallatie, van brandalarmtoestellen, van alarmtoestellen tegen diefstal en van een huistelefoon;
- van opbergkasten, gootstenen, gootsteenkasten en meubels met ingebouwde gootsteen, wastafels en meubels met ingebouwde wasbak, zuigkappen, ventilators en luchtverversers waarmee een keuken of badkamer is uitgerust;
- van luiken, rolluiken en rolgordijnen die aan de buitenkant van het gebouw geplaatst worden;
b. iedere handeling die tot voorwerp heeft zowel de levering van wandbekleding of vloerbedekking als de plaatsing ervan in een gebouw, ongeacht of die bekleding of bedekking aan het gebouw wordt vastgehecht of eenvoudig ter plaatse op maat wordt gesneden volgens de afmetingen van de te bedekken oppervlakte;
c. ieder werk dat bestaat in het aanhechten, het plaatsen, het herstellen, het onderhouden en het reinigen van goederen bedoeld in a. of b. hierboven.
Wordt eveneens beoogd, de terbeschikkingstelling van personeel met het oog op het verrichten van werken in onroerende staat of van handelingen bedoeld in a., b. of c. hierboven.
```

### circular-2018-c-73-withholding-exemption-construction-shift-work p-32c278e0d843876193942920 (context by lk-4d60d02c-ea56-4d10-9be1-272747582804)

```text
5. Wat is de berekeningsgrondslag van de gedeeltelijke vrijstelling van doorstorting van de bedrijfsvoorheffing?
De berekeningsgrondslag bestaat uit de belastbare bezoldigingen van de werknemers, inclusief ploegenpremies, beoogd in art. 31, tweede lid, 1° en 2°, WIB 92, met uitzondering van:
- premies, andere dan de ploegenpremie;
- het vakantiegeld;
- de eindejaarspremie en
- achterstallige bezoldigingen.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-ce097341ea082053a3bf2941 (context by lk-4d60d02c-ea56-4d10-9be1-272747582804)

```text
4. Kan een ploeg bestaan uit een zelfstandige en diens werknemer?
Ja. De definitie van het begrip 'onderneming waar ploegenarbeid wordt verricht' stelt dat een ploeg bestaat uit minstens twee personen. Bijgevolg kan een ploeg bestaan uit een zelfstandige die in teamverband werkt met zijn werknemer.
De vrijstelling wordt evenwel enkel berekend op de bezoldigingen van de werknemer (zie FAQ 9 en 18).
```

### circular-2020-c-38-withholding-exemption-construction-teams p-02e85e75801debc8b585ae98 (cited by lk-4d60d02c-ea56-4d10-9be1-272747582804)

```text
5. Wat wordt er verstaan onder het begrip 'werken in onroerende staat'?
Dit zijn de werken bedoeld in artikel 20, § 2, van het koninklijk besluit nr. 1 van 29.12.1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde, zijnde:
1. in hoofdzaak de werken in onroerende staat in de zin van artikel 19, § 2, tweede lid van het Btw-Wetboek, zijnde het bouwen, het verbouwen, het afwerken, het inrichten, het herstellen, het onderhouden, het reinigen en het afbreken, geheel of ten dele, van een uit zijn aard onroerend goed, en de handeling die erin bestaat een roerend goed te leveren en het meteen op zodanige wijze aan te brengen aan een onroerend goed dat het onroerend uit zijn aard wordt
2. de andere handelingen, opgesomd in art. 20, § 2 van voormeld koninklijk besluit nr. 1, zijnde:
a. iedere handeling die tot voorwerp heeft zowel de levering als de aanhechting aan een gebouw:
- van de bestanddelen of een gedeelte van de bestanddelen van een installatie voor centrale verwarming of airconditioning, daaronder begrepen de branders, de reservoirs en de regel- en controletoestellen verbonden aan de ketels of aan de radiatoren;
- van de bestanddelen of een gedeelte van de bestanddelen van een sanitaire installatie van een gebouw en, meer algemeen, van alle vaste toestellen voor sanitair of hygiënisch gebruik aangesloten op een waterleiding of een riool;
- van de bestanddelen of een gedeelte van de bestanddelen van een elektrische installatie van een gebouw, met uitzondering van toestellen voor de verlichting en van lampen;
- van de bestanddelen of een gedeelte van de bestanddelen van een elektrische belinstallatie, van brandalarmtoestellen, van alarmtoestellen tegen diefstal en van een huistelefoon;
- van opbergkasten, gootstenen, gootsteenkasten en meubels met ingebouwde gootsteen, wastafels en meubels met ingebouwde wasbak, zuigkappen, ventilators en luchtverversers waarmee een keuken of badkamer is uitgerust;
- van luiken, rolluiken en rolgordijnen die aan de buitenkant van het gebouw geplaatst worden.
b. iedere handeling die tot voorwerp heeft zowel de levering van wandbekleding of vloerbedekking als de plaatsing ervan in een gebouw, ongeacht of die bekleding of bedekking aan het gebouw wordt vastgehecht of eenvoudig ter plaatse op maat wordt gesneden volgens de afmetingen van de te bedekken oppervlakte
c. ieder werk dat bestaat in het aanhechten, het plaatsen, het herstellen, het onderhouden en het reinigen van goederen bedoeld in a. of b. hierboven.
Wordt eveneens beoogd, de terbeschikkingstelling van personeel met het oog op het verrichten van een werk in onroerende staat of van handelingen bedoeld in a., b. of c. hierboven.
Het gaat dus om alle werken in onroerende staat, zijnde alle werken die betrekking hebben op het bouwen, het verbouwen, het afwerken, het inrichten, het herstellen, het onderhouden, het reinigen en het afbreken, geheel of ten dele, van een uit zijn aard onroerend goed alsmede elke handeling die erin bestaat een roerend goed te leveren en het meteen op zodanige wijze aan te brengen aan een onroerend goed dat het onroerend uit zijn aard wordt.
Het begrip 'werken in onroerende staat' zoals opgenomen in artikel 2755, § 5, WIB 92, is hetzelfde als het begrip opgenomen in artikel 400, eerste lid, 1°, a, WIB 92. De administratieve commentaar bij dit artikel (nummers 400/5 tot 19 en 400/22 tot 26) verduidelijkt dit begrip.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-b67d898f4f815b63f2a0f7e1 (cited by lk-4d60d02c-ea56-4d10-9be1-272747582804)

```text
6. Worden werkzaamheden van intellectuele aard betreffende werken in onroerende staat beschouwd als 'werken in onroerende staat'?
Neen. De studie- en controlewerkzaamheden uitgeoefend door, bijvoorbeeld, een architect, een landmeter, een ingenieur, een calculator, een veiligheidscoördinator, een werf- of projectleider … met het oog op de voorbereiding of de coördinatie van werken in onroerende staat zijn geen 'werken in onroerende staat'.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-1e99ee0d9dc452a2e83c011f (context by lk-4d60d02c-ea56-4d10-9be1-272747582804)

```text
7. Wat wordt er verstaan onder het begrip 'bruto-uurloon'?
Hieronder wordt verstaan het bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdragen.
Hierbij wordt geen rekening gehouden met de eventuele premies en toeslagen die de werkgever zou betalen of toekennen. Ook met de eventuele betaling of toekenning van een overloon wordt geen rekening gehouden voor de bepaling van het bruto-uurloon.
Het bruto-uurloon is een absoluut bedrag en moet niet in relatie gebracht worden tot een weekstelsel.
```

### vat-code-art-19 p-39f9713f2bfdd74a3d68b41c (context by lk-4d60d02c-ea56-4d10-9be1-272747582804)

```text
§ 1. Met een dienst verricht onder bezwarende titel wordt gelijkgesteld het gebruiken van een tot het bedrijf behorend goed ander dan dat bedoeld in artikel 45, § 1quinquies, voor privé-doeleinden van de belastingplichtige of van zijn personeel of, meer algemeen, voor andere doeleinden dan deze van de economische activiteit van de belastingplichtige, wanneer voor dat goed recht op volledige of gedeeltelijke aftrek van de belasting is ontstaan.
```

### vat-code-art-19 p-d540ce2de54f8ddd36a33007 (cited by lk-4d60d02c-ea56-4d10-9be1-272747582804)

```text
§ 2. Met een dienst verricht onder bezwarende titel wordt eveneens gelijkgesteld de uitvoering door een belastingplichtige van een werk in onroerende staat:
1° voor de doeleinden van zijn economische activiteit, wanneer, ingeval dergelijk werk wordt verricht door een andere belastingplichtige, hij geen volledig recht op aftrek van de belasting zou hebben;
2° om niet, voor zijn privédoeleinden of deze van zijn personeel of, meer in het algemeen, voor andere doeleinden dan deze van zijn economische activiteit.
In afwijking van het eerste lid, 1°, worden het werk dat bestaat in de oprichting van een gebouw door een in artikel 12, § 2, bedoelde belastingplichtige, alsook het herstellings-, onderhouds- en reinigingswerk niet gelijkgesteld met een dienst verricht onder bezwarende titel.
Voor de toepassing van dit Wetboek wordt verstaan onder werk in onroerende staat het bouwen, het verbouwen, het afwerken, het inrichten, het herstellen, het onderhouden, het reinigen en het afbreken, geheel of ten dele, van een uit zijn aard onroerend goed, en de handeling die erin bestaat een roerend goed te leveren en het meteen op zodanige wijze aan te brengen aan een onroerend goed dat het onroerend uit zijn aard wordt.
```

### vat-code-art-19 p-9a19d8caee7feac6d57601db (context by lk-4d60d02c-ea56-4d10-9be1-272747582804)

```text
§ 3. Teneinde ernstige ongelijkheden in de concurrentieverhoudingen te voorkomen, kan de Koning, in de gevallen en volgens de regelen die Hij bepaalt, de uitvoering door een belastingplichtige, voor de doeleinden van zijn economische activiteit, van andere handelingen dan deze bedoeld in §§ 1 en 2, aan de belasting onderwerpen, wanneer de belastingplichtige, ingeval een dergelijke handeling door een andere belastingplichtige zou zijn verricht, geen recht zou hebben op volledige aftrek van de belasting.
[Top]
Historiek van de wijzigingen
```

### fps-employment-basic-safety-training-faq p-ec4e8b4b30131682289aa920 (context by lk-6b343ada-a1a7-4358-a523-7771fcde12ce)

```text
moeten de personen die deze activiteiten verrichten deze basisveiligheidsopleiding niet volgen.
Het verband tussen de voorbereidende studiewerken, sonderingen of boringen enerzijds en de
realisatie van het bouwwerk moet wel onderzocht worden in het kader van de veiligheidscoördinatie
in het kader van het ontwerp van het bouwwerk. Indien blijkt dat er een interactie bestaat tussen
deze voorafgaande werken en de realisatie van het bouwwerk, waardoor er risico’s kunnen
Pagina 3 van 10
Versie 2/6/2026
gecreëerd worden in de ene of de andere fase, moeten ook de personen die deze voorbereidende
werkzaamheden uitvoeren geïnformeerd worden over de risico’s en preventiemaatregelen op de
bouwplaats
Moeten personen die de bouwplaats opruimen en schoonmaken voor oplevering ook de
basisveiligheidsopleiding volgen?
Het opruimen en schoonmaken van een bouwplaats voor oplevering is de laatste activiteit in de
realisatie van het bouwwerk. Vaak zal hiermee al begonnen worden, terwijl er nog andere
aannemers aan het werk zijn, zodat er een interactie kan zijn met deze aannemers. Dit impliceert dat
ook personen die de bouwplaats opruimen en schoonmaken voor oplevering de
basisveiligheidsopleiding moeten volgen.
TOEPASSING OP STAGIAIRS, JONGEREN EN UITZENDKRACHTEN
Moeten de verschillende soorten stagiairs en leerlingen uit het Duaal Leren ook de opleiding
gevolgd hebben?
```

### fps-employment-basic-safety-training-faq p-223d637d5d15c786492c3bd4 (cited by lk-6b343ada-a1a7-4358-a523-7771fcde12ce)

```text
Stagiairs e.d. worden inderdaad gelijkgesteld met werknemers en de verplichting tot het volgen van
de basisveiligheidsopleiding is van tel, behalve als de stagiair tijdens zijn opleiding op school bv. reeds
een VCA opleiding heeft gevolgd, welke geleid heeft tot een VCA attest. Dit is iets dat vele technische
scholen aanbieden aan hun leerlingen. Zij kunnen ook vrijgesteld worden van de opleiding indien zij
in toepassing van het leerplan van de school een opleiding hebben genoten die aantoonbaar voldoet
aan de doelstellingen van de basisveiligheidsopleiding uit het KB TMB. Wanneer het gaat om zgn.
“kijkstages” waarbij de stagiair een bezoek brengt aan een bouwplaats, verrichten deze stagiairs
geen bouwactiviteiten en is de basisveiligheidsopleiding vanuit strikt juridisch oogpunt niet vereist.
Desalniettemin is het absoluut aan te raden dat deze stagiairs toch deze opleiding gevolgd hebben
omdat zij jong zijn en onervaren. In elk geval moeten zij wel op de hoogte gebracht worden van de
risico’s en preventiemaatregelen van toepassing op een tijdelijke of mobiele bouwplaats.
Moeten jobstudenten de basisveiligheidsopleiding gevolgd hebben?
Jobstudenten zijn werknemers, aangezien zij tewerkgesteld worden met een arbeidsovereenkomst.
Zij moeten dus de basisveiligheidsopleiding volgen. Indien de jobstudent arbeid uitvoert die in de lijn
ligt van zijn professionele opleiding kan er een vrijstelling zijn van de basisveiligheidsopleiding, indien
deze jobstudent tijdens zijn opleiding op school bv. reeds met succes een VCA-opleiding heeft
gevolgd. Daarnaast moet ook rekening gehouden worden met de specifieke regels die van toepassing
zijn op de tewerkstelling van jongeren.
Moeten uitzendkrachten de basisveiligheidsopleiding gevolgd hebben?
Uitzendkrachten zijn werknemers, aangezien zij tewerkgesteld worden met een
```

### fps-employment-basic-safety-training-faq p-e9d7c3fb6bc2bdf89ba641e1 (cited by lk-6b343ada-a1a7-4358-a523-7771fcde12ce)

```text
arbeidsovereenkomst voor uitzendarbeid.
Wanneer een aannemer die niet valt onder het ressort van het paritair comité voor het bouwbedrijf
een beroep doet op een uitzendkracht, zorgt deze gebruiker ervoor dat de uitzendkracht de
basisveiligheidsopleiding beschreven in de regelgeving over tijdelijke of mobiele bouwplaatsen heeft
gevolgd.
Pagina 4 van 10
Versie 2/6/2026
Wanneer een aannemer die valt onder het ressort van het paritair comité voor het bouwbedrijf een
beroep doet op een uitzendkracht, dient deze uitzendkracht de veiligheidsopleiding van 16 uur
gevolgd te hebben, zoals dit is bepaald in de collectieve arbeidsovereenkomst van 4 december 2014
tot vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het Bouwbedrijf,
algemeen verbindend verklaard bij koninklijk besluit van 26 oktober 2015 (B.S. 24 november 2015).
INHOUD, VORM, ORGANISATIE EN OGENBLIK VAN DE OPLEIDING
Wanneer moet de opleiding gevolgd worden? En hoe kan men deze termijn respecteren voor
stagiairs en personen met contracten van korte duur, zoals jobstudenten?
De opleiding moet in principe gevolgd worden voor de aanvang van de tewerkstelling op de bouwplaats
en uiterlijk binnen een maand na het begin van die tewerkstelling. Indien de leerling-stagiair of
jobstudent tijdens zijn schoolse opleiding een opleiding genoten heeft die aantoonbaar voldoet aan
de doelstellingen van de basisveiligheidsopleiding uit het KB TMB, dan is deze leerling-stagiair of
jobstudent vrijgesteld van het volgen van de basisveiligheidsopleiding. Uiteraard moet hij wel nog
```

### fps-employment-basic-safety-training-faq p-f4083470bc92a996ea21bec1 (cited by lk-6b343ada-a1a7-4358-a523-7771fcde12ce)

```text
steeds de informatie ontvangen over de specifieke risico’s en preventiemaatregelen eigen aan de
bouwplaats waar hij wordt tewerkgesteld.
Kan de opleiding online gegeven worden en is zelfstudie mogelijk?
```

### fps-employment-basic-safety-training-faq p-f9c63edca8bf0522ed2c58ea (context by lk-6b343ada-a1a7-4358-a523-7771fcde12ce)

```text
Art. 50quater van het KB TMB bepaalt dat de aannemers ervoor zorgen dat de
basisveiligheidsopleiding wordt gevolgd bij organisatoren die een kwaliteitsborgingssysteem
toepassen.
In het PC 124 wordt geëist dat het gaat om een fysieke opleiding. Dit is verkieslijk, omdat een fysieke
opleiding beter kan inspelen op de specifieke behoeften van de deelnemers. Het is echter wel
mogelijk om de opleiding online te volgen, voor zover een deel van de opleiding bestaat uit fysieke
contacturen.
Moet het opleidingsprogramma dat via een CAO in andere paritaire comités wordt vastgelegd
gelijk zijn aan het opleidingsprogramma vastgesteld in het paritair comité 124?
Elk paritair comité kan door middel van een CAO vorm geven aan het concrete opleidingsprogramma.
Het is immers mogelijk dat in een ander paritair comité andere accenten moeten worden gelegd en
andere risico’s en preventiemaatregelen moeten aan bod komen dan deze vastgesteld in de CAO van
het PC 124. Wel moet dit programma beantwoorden aan de vijf doelstellingen die werden
opgenomen in artikel 50bis van het KB TMB en moet de opleiding tenminste 8 uur omvatten.
Hoe kan de basisveiligheidsopleiding gevolgd worden door werknemers die een vreemde taal
spreken bv. Russisch, Albanees, Chinees etc…?
De bouwdirectie belast met de uitvoering of de aannemer moeten erover waken dat de werknemers
van (buitenlandse) aannemers wel degelijk over de kennis beschikken die voorzien is in de
basisveiligheidsopleiding. Indien dat niet het geval is moeten zij de (buitenlandse) aannemer weren.
Het is de verantwoordelijkheid van elke aannemer om ervoor te zorgen dat zijn werknemers over de
```

### royal-decree-2001-01-25 p-e5fae1dd03b7a050504d5ff7 (context by lk-6b343ada-a1a7-4358-a523-7771fcde12ce)

```text
Art. 50bis. [1 § 1. Om op een tijdelijke of mobiele bouwplaats werkzaamheden uit te voeren met betrekking tot
het realiseren van het bouwwerk, is elke aannemer ertoe gehouden aan zijn werknemers een
basisveiligheidsopleiding met betrekking tot tijdelijke of mobiele bouwplaatsen te verstrekken.
Deze basisveiligheidsopleiding heeft tot doel de werknemers bewust te maken van de risico's die aanwezig
kunnen zijn op een tijdelijke of mobiele bouwplaats, ongeacht of deze risico's voortvloeien uit hun eigen
activiteiten of uit de activiteiten van andere aannemers die aanwezig zijn of zullen zijn op de bouwplaats.
Zonder afbreuk te doen aan de eventuele wettelijke verplichting tot het volgen van een specifieke opleiding,
beoogt deze basisveiligheidsopleiding ten minste de volgende doelstellingen:
1° beschikken over een basiskennis van de rol en de taken van de actoren betrokken bij tijdelijke of mobiele
bouwplaatsen;
2° beschikken over een basiskennis betreffende de organisatie van een efficiënte samenwerking op een
tijdelijke of mobiele bouwplaats, met het oog op de veiligheid en gezondheid op de bouwplaats en het welzijn op
het werk;
3° beschikken over een basiskennis van de algemene preventiebeginselen bedoeld in artikel 5 van de wet;
4° kennis hebben van de toepassing van de passende preventiemaatregelen;
5° inzicht hebben in en toepassen van veilig en gezond gedrag op een tijdelijke of mobiele bouwplaats.
De aannemer moet op elk ogenblik kunnen aantonen dat de basisveiligheidsopleiding die zijn werknemers
hebben gevolgd, beantwoordt aan de in het derde lid beoogde doelstellingen.
Deze opleiding heeft een totale duur van tenminste acht uur.
```

### royal-decree-2001-01-25 p-919cede66e6cf5a677f21423 (cited by lk-6b343ada-a1a7-4358-a523-7771fcde12ce)

```text
§ 2. De werknemers die werkzaamheden uitvoeren op een tijdelijke of mobiele bouwplaats worden vermoed te
beschikken over de in dit artikel bedoelde basisveiligheidsopleiding, indien één van de volgende voorwaarden is
vervuld:
1° ofwel beschikken zij over een attest waaruit blijkt dat zij de kennis bedoeld in § 1 hebben verworven door het
volgen van een andere opleiding;
2° ofwel kunnen zij aantonen dat zij in de afgelopen tien jaar tenminste vijf jaar ervaring hebben verworven
Pagina 16 van 37 Copyright Belgisch S taatsblad 18-04-2023
door het uitvoeren van werkzaamheden op een tijdelijke of mobiele bouwplaats.
```

### royal-decree-2001-01-25 p-c991d05c6ff8dd53b9f60246 (context by lk-6b343ada-a1a7-4358-a523-7771fcde12ce)

```text
§ 3. De in § 1 bedoelde opleiding wordt aan de werknemer verstrekt, indien mogelijk vooraleer de
werkzaamheden op de tijdelijke of mobiele bouwplaats aan te vatten, en in elk geval, binnen een termijn van één
maand nadat deze werknemer de werkzaamheden heeft aangevat.
De basisveiligheidsopleiding wordt op regelmatige tijdstippen herhaald, tenzij de werkgever kan aantonen dat de
kennis van de werknemers actueel blijft, door middel van regelmatige of continue opleiding en
informatieverstrekking, en door praktijkervaring.
```

### royal-decree-2001-01-25 p-7d9f59110285e28a51b491d7 (context by lk-6b343ada-a1a7-4358-a523-7771fcde12ce)

```text
§ 4. In elk geval zorgt de werkgever ervoor dat de werknemers, voorafgaand aan de tewerkstelling op de
bouwplaats, de nodige informatie over de risico's en preventiemaatregelen verbonden aan het werken op een
tijdelijke of mobiele bouwplaats hebben ontvangen en kan hij aantonen dat de werknemers deze informatie wel
degelijk hebben ontvangen en begrepen.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### royal-decree-2001-01-25 p-17981b81b30bf843149fd866 (cited by lk-6b343ada-a1a7-4358-a523-7771fcde12ce)

```text
Art. 50ter. [1 De bepaling van artikel 50bis doet geen afbreuk aan de strengere regels of praktijken die van
toepassing zijn:
1° in een bepaalde sector of onderneming;
2° op de werknemers van een opdrachtgever die werkzaamheden verrichten op een tijdelijke of mobiele
bouwplaats die zich bevindt in de inrichting van de opdrachtgever.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### royal-decree-2001-01-25 p-33cb258f1f8e074dfe7b2d65 (context by lk-6b343ada-a1a7-4358-a523-7771fcde12ce)

```text
Art. 50quater. [1 De aannemers zorgen ervoor dat de basisveiligheidsopleiding wordt gevolgd bij organisatoren
die een kwaliteitsborgingssysteem toepassen.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-224633bbed8d3ab9f5692e2f (context by lk-6b343ada-a1a7-4358-a523-7771fcde12ce)

```text
Art. 6. Een artikel 8bis wordt op het einde van hoofdstuk IV (Veiligheidsregels) van de collectieve arbeidsovereenkomst van 11 september 2014 - Studentenarbeid op zaterdag in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf ingevoegd. Dit artikel luidt als volgt :
"Art. 8bis. De bepalingen van dit hoofdstuk doen geen afbreuk aan de bepalingen over de basisveiligheidsopleidingen bepaald door de collectieve arbeidsovereenkomst van 12 mei 2022 en door het koninklijk besluit van 7 april 2023 (opleiding basisveiligheid tijdelijke en mobiele bouwplaatsen).".
HOOFDSTUK V. - Wijziging aan de collectieve arbeidsovereenkomst van 12 mei 2022
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-5564e5bcf0aaf1a7edf03b8c (cited by lk-6b343ada-a1a7-4358-a523-7771fcde12ce)

```text
Art. 7. Een artikel 8bis wordt in hoofdstuk III (Specifieke bepalingen voor sectorintreders) van de collectieve arbeidsovereenkomst van 12 mei 2022 - Basisveiligheidsopleidingen toegevoegd. Dit artikel luidt als volgt :
"Art. 8bis. Voor de studenten die op zaterdag worden tewerkgesteld conform de regels bepaald door artikel 53bis van de collectieve arbeidsovereenkomst van 22 december 2005 - Arbeidstijdorganisatie, moet de basisveiligheidsopleiding gevolgd worden binnen de 5 werkdagen zoals door bepaald door het arbeidsregime van deze student, onverminderd de bepalingen van het koninklijk besluit van 7 april 2023 (opleiding basisveiligheid tijdelijke en mobiele bouwplaatsen).".
HOOFDSTUK VI. - Geldigheidsduur
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-19d76d8d6c7e89ed79ec3554 (cited by lk-6b343ada-a1a7-4358-a523-7771fcde12ce)

```text
Art. 8. Deze collectieve arbeidsovereenkomst is gesloten voor een onbepaalde duur. Ze treedt in werking op 1 juli 2023. Zij kan door één der partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
Gezien om te worden gevoegd bij het koninklijk besluit van 25 december 2023.
De Minister van Werk,
P.-Y. DERMAGNE
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-2508c7e43975513fcf6270e4 (context by lk-6b343ada-a1a7-4358-a523-7771fcde12ce)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
25 DECEMBER 2023. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 26 juni 2023, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-9afaa515fc4c689bd0e3cc7a (cited by lk-6b343ada-a1a7-4358-a523-7771fcde12ce)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf.
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-4ff111a395ef8108b12423c4 (context by lk-6b343ada-a1a7-4358-a523-7771fcde12ce)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 25 december 2023.
FILIP
Van Koningswege :
De Minister van Werk,
P.-Y. DERMAGNE
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 26 juni 2023
Wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf (Overeenkomst geregistreerd op 21 augustus 2023 onder het nummer 181723/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-2041d9f2eef38fbfa6259bbb (cited by lk-6b343ada-a1a7-4358-a523-7771fcde12ce)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2024-01-23&lg_txt=n&numac_search=2023206413 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 23 januari 2024
Naar boven
Algemene informatie
Gebruiksvoorwaarden
Nuttige links
FOD Justitie
Openbaar Ministerie
Rechtbanken en Hoven
Hof van Cassatie
Copyright © 2024 Belgische Federale Overheidsdiensten
```

### fps-employment-posting-sheet-pc124-en p-714fdb1e8832d7c4d0ae4e2b (cited by lk-80446ba7-47fb-4f5b-8dea-d57a375f5a8e, lk-96069362-7d1c-4c7a-9d15-ae70c24b5855)

```text
another joint committee;
• Real estate companies;
• Production of asphalt to be used only for the construction of roads, in plants specially
equipped to that end;
• Formwork and/or concrete release works;
• Swimming pools installation;
• Injections in façades and/or walls, except the preparation of the necessary chemical products
and their subsequent application provided that the application of these products requires a
particular knowledge of chemical processes or techniques;
• Pointing works on bridges and/or roads, except the preparation of the necessary chemical
products and their subsequent application provided that the application of these products
requires a particular knowledge of chemical processes or techniques;
• Concrete and/or concrete resin repair works, except the preparation of the necessary
chemical products and their subsequent application provided that the application of these
products requires a particular knowledge of chemical processes or techniques;
• Use of chemical products during the construction process and/or the upkeep and restoration
of buildings, except the preparation of the necessary chemical products and their subsequent
application provided that the application of these products requires a particular knowledge of
chemical processes or techniques;
• Covering and/or watertight making of buildings and structures, except the preparation of the
```

### fps-employment-posting-sheet-pc124-en p-d3e6aa8505422bb9cbdec621 (cited by lk-80446ba7-47fb-4f5b-8dea-d57a375f5a8e, lk-96069362-7d1c-4c7a-9d15-ae70c24b5855)

```text
necessary chemical products and their subsequent application provided that the application
of these products requires a particular knowledge of chemical processes or techniques;
• Soil remediation works, which do not imply the use of specific chemical processes, including
ex situ and in situ cleaning, the storage and/or treatment of the removed and transported
earth;
• Treatment of inert and non-hazardous waste in plants especially used for the treatment of
waste resulting from construction works;
b) Enterprises whose activity is the manufacture and installation or the installation only of all
kinds of wooden objects and products meant to become immovable by their intended use.
Also fall within the scope of this joint committee: the enterprises (in other words, natural or legal
persons or individuals) which usually do not perform any activity in the construction sector but
occasionally carry out construction works for their own account, by appealing to construction workers
specially hired for that purpose, in order to sell the building, in full or in part. The competence of the
joint committee is restricted to the duration of the works and to the aforementioned workers.
This joint committee is not responsible for the seagoing personnel of enterprises performing activities
of dredging at sea.
JC 124 6
Latest modification: 13/10/2026
2 Remuneration
2.1 Wage scale (gross)
```

### fps-employment-posting-sheet-pc124-en p-477c493de4364d36d50e2b60 (context by lk-80446ba7-47fb-4f5b-8dea-d57a375f5a8e)

```text
January 2026: indexation%: 0.2185875
For companies where the payment periods do not begin to run on the first day of the month, the rule is
that wage adjustments resulting from the linking to the index apply with effect from the next payment
period onwards after the change.
CLA of 12 June 2014 (123 027) (R.D. 10/04/2015 – B.O.G. 06/05/2015)
This CLA comes into effect on 1 July 2014 for an indefinite period.
CLA of 1 December 2021 (170263) R.D. 26/06/2022 – B.O.G. 23/11/2022
This CLA comes into effect on 1 December 2021 for an indefinite period
2.1.1 Adults
Hourly schedule (on weekly basis) 40 hours/week – (Last update: 01/10/2026)
Category Hourly wage
Cat. I 18,747 €
Cat. IA (Cat. I + 5%) 19,680 €
Cat. II 19,985 €
Cat. IIA (Cat. II + 5%) 20,984 €
Cat. III 21,254 €
Cat. IV 22,561 €
Head of team (III) (Cat. III + 10%) 23,379 €
Head of team (IV) (Cat. IV + 10%) 24,790 €
Foreman (Cat. IV + 20%) 27,003 €
```

### fps-employment-posting-sheet-pc124-fr p-d5cc1292d12090ac7c9a2b58 (cited by lk-80446ba7-47fb-4f5b-8dea-d57a375f5a8e, lk-96069362-7d1c-4c7a-9d15-ae70c24b5855)

```text
• la pose de clôtures ;
• les travaux de taille de pierre, à l'exclusion de ceux relevant de la Commission paritaire de
l'industrie des carrières ;
• le transport par eau éventuellement effectué par une des entreprises visées ci-dessus pour la
réalisation de l'objet normal de cette entreprise ;
• les entreprises d'investigation marine et fluviale, pour autant que celles-ci ne relèvent pas
d'une autre commission paritaire ;
• les entreprises immobilières ;
• la préparation d'asphalte exclusivement pour la construction de routes dans des centrales
spécialement équipées à cette fin ;
• les travaux de coffrage et/ou de décoffrage ;
• les travaux d'installation de piscines ;
• l'injection de façades et/ou de parois, à l'exception de la préparation des produits chimiques y
nécessaires et leur application subséquente pour autant que l'application de ces produits
nécessite une connaissance particulière de procédés ou de techniques chimiques ;
• la confection de joints à des ponts et/ou des routes, à l'exception de la préparation des
produits chimiques y nécessaires et leur application subséquente pour autant que
l'application de ces produits nécessite une connaissance particulière de procédés ou de
techniques chimiques ;
• la réparation du béton et/ou de résine de béton, à l'exception de la préparation des produits
```

### fps-employment-posting-sheet-pc124-fr p-caed7390d27660204b112ef4 (cited by lk-80446ba7-47fb-4f5b-8dea-d57a375f5a8e, lk-96069362-7d1c-4c7a-9d15-ae70c24b5855)

```text
chimiques y nécessaires et leur application subséquente pour autant que l'application de ces
produits nécessite une connaissance particulière de procédés ou de techniques chimiques ;
• la mise en œuvre de produits chimiques dans le procédé de construction et/ou dans
l'entretien ou la restauration de bâtiments, à l'exception de la préparation des produits
chimiques y nécessaires et leur application subséquente pour autant que l'application de ces
produits nécessite une connaissance particulière de procédés ou de techniques chimiques ;
• la couverture et/ou l'étanchéité à l'eau de constructions et d'ouvrages d'art, à l'exception de la
préparation des produits chimiques y nécessaires et leur application subséquente pour autant
que l'application de ces produits nécessite une connaissance particulière de procédés ou de
techniques chimiques ;
• les travaux d'assainissement du sol, pour lesquels ne sont pas utilisés des procédés
chimiques spécifiques, y compris le nettoyage ex situ et in situ, le stockage et/ou le traitement
de terre enlevée et transportée ;
• le traitement de déchets inertes et non-dangereux dans des installations servant
particulièrement aux déchets provenant de travaux de construction ;
b. les entreprises dont l'activité est la fabrication ainsi que le placement ou uniquement le placement
de tous objets et produits en bois destinés à devenir immeubles par destination.
Relèvent également de la compétence de la commission paritaire, les entreprises à savoir les
personnes physiques ou morales, ou les particuliers, qui normalement n'exercent pas d'activités dans
le secteur de la construction, mais qui exécutent occasionnellement des travaux de construction pour
```

### fps-employment-posting-sheet-pc124-fr p-9465024ee3ca76d85f4b172c (context by lk-80446ba7-47fb-4f5b-8dea-d57a375f5a8e, lk-96069362-7d1c-4c7a-9d15-ae70c24b5855)

```text
leur propre compte avec des ouvriers du bâtiment spécialement engagés à cet effet et en vue de
CP 124 6
Dernière adaptation: 13/10/2026
vendre cette construction en tout ou en partie. La compétence de la commission paritaire se limite à
la durée de ces travaux de construction et aux ouvriers précités.
La commission paritaire n’est pas compétente pour le personnel navigant des entreprises qui
effectuent des travaux de dragage sur mer.
2 Rémunération
2.1 Barème salarial (brut)
Pour les entreprises où les périodes de paiement ne prennent pas cours le premier jour du mois, les
adaptations salariales découlant de la liaison à l’index prennent cours à la première période de
paiement suivant la modification.
CCT du 12 juin 2014 (123027) (A.R. 10/04/2015 – M.B. 06/05/2015)
Cette CCT entre en vigueur le 1er juillet 2014 pour une durée indéterminée.
CCT du 1er décembre 2021 (170263) (A.R. 26/06/2022 – M.B. 23/11/2022)
Cette CCT entre en vigueur le 1er décembre 2021 pour une durée indéterminée
2.1.1 Majeurs
Régime (sur base hebdomadaire) 40 heures/semaine – (Dernière indexation : 01/10/2026)
Catégorie Salaire horaire
Cat. I 18,747 €
```

### joint-committee-pc124-royal-decree-1975 p-16d4ad7389f19fed11c98005 (cited by lk-80446ba7-47fb-4f5b-8dea-d57a375f5a8e, lk-96069362-7d1c-4c7a-9d15-ae70c24b5855)

```text
- het restaureren, reinigen en wassen van gevels en monumenten;
- (slopings- en slechtingswerken met inbegrip van de afbraak en/of de verwijdering van asbest of van asbesthoudende materialen); <KB 1995-03-16/32, art. 1, 004; Inwerkingtreding : 29-03-1995>
- asfalteren en bitumeren;
- tegel- en mozaiekwerk en elke andere muur- en grondbekleding, met uitzondering van hout;
- stukadoors- en pleisterwerk;
- voegwerk;
- stuc- en staffwerk;
- (thermische en/of akoestische isoleringen, met uitzondering van de aanmaak van de scheikundige producten hiervoor nodig en de aanvullende toepassing ervan voor zover de toepassing van deze producten een bijzondere kennis vereist van scheikundige processen of technieken); <KB 2001-02-13/30, art. 1, 005; Inwerkingtreding : 16-03-2001>
- dakbedekkingen;
- timmerwerk, met uitzondering van het monteren van metalen gebinten;
- glas-, spiegel- en glas-in-loodwerk en het verwerken van alle doorschijnende of doorzichtige materialen (benevens het inzetten van vensterglas, veiligheidsglas, spiegels, glas in lood en alle andere doorschijnende of doorzichtige materialen, het bouwen van wanden en daken van glasbeton, het voorbereidend en bijkomend werk dat voor de uitvoering ervan nodig is);
- schilderen, stofferen en behangen;
- marmerwerk;
- aanleggen van installaties voor verwarming, luchtverversing en klimaatregeling;
- aanleggen van sanitaire installaties, met inbegrip van waterzuiveringsinstallaties;
- aanleggen en onderhoud van spoorwegen;
- oprichten van steigers;
- het geschikt maken voor de aanleg van speelpleinen, sportterreinen, parken, tuinen, tenzij zulks de bijkomstige activiteit is van een onderneming die onder het Paritair Comité voor het tuinbouwbedrijf ressorteert;
- aanleggen van allerlei ondergrondse leidingen, zoals watervoorziening, elektrische kabels;
- (...) <KB 2001-02-13/30, art. 1, 005; Inwerkingtreding : 16-03-2001>
```

### joint-committee-pc124-royal-decree-1975 p-5091a6aa3e0cc6d2116837ba (cited by lk-80446ba7-47fb-4f5b-8dea-d57a375f5a8e, lk-96069362-7d1c-4c7a-9d15-ae70c24b5855)

```text
- (de betonbereiding in daartoe speciaal uitgeruste centrales en/of de levering van beton aan de verbruikers); <KB 2001-02-13/30, art. 1, 005; Inwerkingtreding : 16-03-2001>
- het maken en/of het plaatsen van sierschoorstenen;
- het plaatsen van afsluitingen;
- steenhouwersarbeid, met uitzondering van die arbeid welke onder het Paritair Comité voor het groefbedrijf ressorteert;
- het vervoer te water eventueel door een der hiervoren genoemde ondernemingen ter uitvoering van de gewone activiteit van deze onderneming;
(- aanmaak van asfalt uitsluitend voor wegenbouw in daartoe speciaal uitgeruste centrales;
- bekistings- en/of ontkistingswerkzaamheden;
- aanleggen van zwembaden;
- injecteren van gevels en/of wanden, met uitzondering van de aanmaak van de scheikundige producten hiervoor nodig en de aanvullende toepassing ervan voor zover de toepassing van deze producten een bijzondere kennis vereist van scheikundige processen of technieken;
- aanbrengen van voegen aan bruggen en/of wegen, met uitzondering van de aanmaak van de scheikundige producten hiervoor nodig en de aanvullende toepassing ervan voor zover de toepassing van deze producten een bijzondere kennis vereist van scheikundige processen of technieken;
- betonherstelling en/of betonhars, met uitzondering van de aanmaak van de scheikundige producten hiervoor nodig en de aanvullende toepassing ervan voor zover de toepassing van deze producten een bijzondere kennis vereist van scheikundige processen of technieken;
- verwerking van scheikundige producten in het bouwproces en/of in het onderhoud of restauratie van gebouwen, met uitzondering van de aanmaak van de scheikundige producten hiervoor nodig en de aanvullende toepassing ervan voor zover de toepassing van deze producten een bijzondere kennis vereist van scheikundige processen of technieken;
- bedekken en/of waterdichtmaken van bouwwerken en kunstwerken, met uitzondering van de aanmaak van de scheikundige producten hiervoor nodig en de aanvullende toepassing ervan voor zover de toepassing van deze producten een bijzondere kennis vereist van scheikundige processen of technieken;
- bodemsaneringswerken, waarvoor geen specifieke chemische procédés worden gebruikt, met inbegrip van ex situ en in situ reiniging, opslaan en/of behandelen van uitgegraven en getransporteerde grond;
- de verwerking van inerte en niet-gevaarlijke afvalstoffen in installaties die overwegend dienen voor afvalstoffen afkomstig van bouwwerken;) <KB 2001-02-13/30, art. 1, 005; Inwerkingtreding : 16-03-2001>
b) de ondernemingen die zich bezighouden met de fabricage en tevens het plaatsen van alle houten voorwerpen en produkten, die door bestemming onroerend worden, of enkel en alleen met het plaatsen ervan.
(Tot de bevoegdheid van het paritair comité behoren eveneens, de ondernemingen, met name de natuurlijke personen of de rechtspersonen, of de particulieren, die normaal geen activiteiten in de bouwsector uitoefenen maar occasioneel toch bouwwerken in eigen beheer uitvoeren met daartoe speciaal in dienst genomen werklieden uit de bouwsector en met de bedoeling het gebouwde geheel of gedeeltelijk te verkopen. De bevoegdheid van het paritair comité is beperkt tot de duur van die bouwwerken en tot voormelde werklieden.) <KB 1987-10-01/31, art. 1, 002; Inwerkingtreding : 26-10-1987>
[1 Het paritair comité is niet bevoegd voor het varend personeel van de ondernemingen die baggerwerken op zee uitvoeren.]1
----------
(1)<KB 2014-08-04/09, art. 1, 007; Inwerkingtreding : 01-07-2014>
```

### joint-committee-pc124-royal-decree-1975 p-8db58eaaf91773b388b60d71 (context by lk-80446ba7-47fb-4f5b-8dea-d57a375f5a8e, lk-96069362-7d1c-4c7a-9d15-ae70c24b5855)

```text
Art. 2. Het Paritair Comité voor het bouwbedrijf bestaat uit (vierendertig) gewone en (vierendertig) plaatsvervangende leden. <KB 07-05-1975>
```

### joint-committee-pc124-royal-decree-1975 p-c5ed7ba1b23ee2969a6c8b21 (context by lk-80446ba7-47fb-4f5b-8dea-d57a375f5a8e, lk-96069362-7d1c-4c7a-9d15-ae70c24b5855)

```text
Tekst
```

### joint-committee-pc124-royal-decree-1975 p-129ba479b0bc458ff2ed14b8 (cited by lk-80446ba7-47fb-4f5b-8dea-d57a375f5a8e, lk-96069362-7d1c-4c7a-9d15-ae70c24b5855)

```text
Artikel 1.Er wordt een paritair comité opgericht, genaamd "Paritair Comité voor het bouwbedrijf", dat bevoegd is voor de werknemers die hoofdzakelijk handarbeid verrichten en hun werkgevers, te weten :
a) de ondernemingen waarvan de gewone activiteiten bestaan in de opbouw, de verbouwing, de afbouw, het onderhoud, de herstelling of het slopen van bouwwerken :
- de ondernemingen en de particulieren, die geregeld gebouwen optrekken voor eigen rekening of voor de verkoop ervan;
- de ondernemingen waarvan de gewone activiteiten bestaan in het verhuren van materieel aan de voornoemde ondernemingen;
(- de ondernemingen voor zee- en stroomonderzoek , voor zover zij van geen ander paritair comité afhangen; (Het paritair comité is niet bevoegd voor de ondernemingen gelijkgesteld met ondernemingen die voor rekening van derden uitsluitend logistieke activiteiten uitoefenen zoals bepaald in het bevoegdheidsgebied van het Paritair Comité voor het vervoer en de logistiek, behalve als deze activiteiten een onlosmakelijk onderdeel vormen van een handelsactiviteit;) <KB 2007-05-07/46, art. 1, 006; Inwerkingtreding : 10-06-2007>
- de ondernemingen in onroerende goederen). <KB 15-10-1982>
(- de ondernemingen waarvan de gewone activiteiten bestaan in de groothandel in nieuwe en/of gerecupereerde bouwmaterialen, met uitzondering van die ondernemingen waarvan de aldaar tewerkgestelde arbeiders omwille van de specifieke aard van de verhandelde bouwmaterialen onder een ander Paritair Comité ressorteren.
Onder groothandel in bouwmaterialen wordt verstaan : aankopen, verkopen, vervoeren, op voorraad houden, verpakken en alle andere activiteiten die met handeldrijven in bouwmaterialen verband houden.
Onder bouwmaterialen wordt verstaan : de grondstoffen, afgewerkte materialen, benodigdheden voor het optrekken, onderhouden of herstellen van bouwwerken;
- de ondernemingen waarvan de gewone activiteiten bestaan in het behandelen, opslaan, sorteren en verwerken van afvalstoffen, andere reststoffen en grond die bij deze bouwwerken vrijkomen; en dit ongeacht de gebruikte technieken en ongeacht de gebruikte producten, met uitzondering van de terugwinning en/of de verwerking van afval van kunststoffen of andere scheikundige producten alsook de exploitatie, de industriële behandeling en terugwinning van afvalstoffen, nevenproducten en bezinksels door fysico-chemische en/of chemische procédés;
- de studiebureaus voor grondonderzoek en stabiliteitsstudies;) <KB 2001-02-13/30, art. 1, 005; Inwerkingtreding : 16-03-2001>
Onder de door deze ondernemingen uitgevoerde of daarmee gelijkgestelde werken vallen :
- zee- en rivierwerken, met inbegrip van het vlot trekken van boten en schepen, alsmede het opruimen van wrakken;
- baggerwerken;
- (grondwerk en/of graafwerk, met inbegrip van boren, diepboren, uitgraven van putten, draineren en verlagen van de grondwaterstand, reinigen van het grondwater dat ontstaat naar aanleiding van grond- en/of graafwerken); <KB 2001-02-13/30, art. 1, 005; Inwerkingtreding : 16-03-2001>
- funderingswerken, met inbegrip van heipalen, paalplanken en grondverbeteringswerken door welk systeem ook;
- werk aan wegen, vliegveldbanen, fietspaden, voegwerk, straatwerk en wegbebakening;
- metsel- en betonwerk, het metselen van ketels, nijverheidsovens en ander dergelijk werk, alsook het leggen van riolen en het bouwen van fabrieksschoorstenen;
- de fabricage en tevens het plaatsen van prefabelementen, zo deze activiteiten hoofdzakelijk door de onderneming worden uitgevoerd;
- het plaatsen van prefabelementen;
```

### fod-withholding-summary p-39168b501d50d68e112c51c8 (context by lk-90c1b646-8b68-4bd7-acd9-5011f1ee2bef)

```text
Hoe schulden nagaan?
Ga na of de aannemer of de onderaannemer fiscale of niet-fiscale (of sociale) schulden heeft via checkinhoudingsplicht.be(externe link).
Voor meer informatie over deze dienst en over het doorstorten van de inhouding kunt u terecht in de FAQ onder deze samenvatting.
```

### fod-withholding-summary p-59fec9d82d85eaa7892ee225 (cited by lk-90c1b646-8b68-4bd7-acd9-5011f1ee2bef)

```text
Wat gebeurt er bij het niet naleven van de inhoudingsplicht?
De opdrachtgevers, aannemers en onderaannemers riskeren:
een administratieve geldboete gelijk aan het dubbel van het bedrag dat had moeten worden ingehouden en doorgestort5,
hoofdelijk aansprakelijk gesteld te worden (in zekere mate) voor de betaling van de fiscale en niet-fiscale schulden van hun medecontractant6.
Voor meer informatie: MyMinfin(externe link) (pagina 'Interactievediensten').
```

### fod-withholding-summary p-b369cdfc92fec052536787f2 (cited by lk-90c1b646-8b68-4bd7-acd9-5011f1ee2bef)

```text
Voetnoten
1 Artikel 20, §2 van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de btw.
2 Artikel 1 van het koninklijk besluit van 27 december 2007 tot uitvoering van artikel 53 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen, hierna WMGI, en/of de artikelen 400, 403, 404 en 406 van het Wetboek van de inkomstenbelastingen 1992, hierna WIB 92, oud, en van de artikelen 12, 30bis en 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, zoals gewijzigd bij het koninklijk besluit van 20.12.2019 tot uitvoering van het WMGI, en van artikel 6ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk.
3 Artikel 2 van het voornoemde koninklijk besluit van 27 december 2007.
4 Artikel 55 WMGI en/of het artikel 403 WIB 92, oud.
5 Artikel 393, §1 en 2 WIB 92 en/of artikel 404 WIB 92, oud.
6 Artikel 54 WMGI en/of artikel 402 WIB 92, oud.
```

### fod-withholding-summary p-e68feaa3cde47573efd4cb06 (context by lk-90c1b646-8b68-4bd7-acd9-5011f1ee2bef)

```text
Bouwsector
Lees Meer
```

### income-tax-code-art-393 p-5f13b20ad18091899bc5c935 (cited by lk-90c1b646-8b68-4bd7-acd9-5011f1ee2bef)

```text
Art. 393 treedt in werking op 01.01.2020 (art. 46 en 139, 1ste lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)
[De Koning kan voor iedere categorie van schuldvordering een vroegere datum van inwerkingtreding bepalen (art. 139, 2de lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)]
```

### income-tax-code-art-393 p-b55a2e2c2d639a2d1ab69421 (context by lk-90c1b646-8b68-4bd7-acd9-5011f1ee2bef)

```text
§ 1. De ambtenaren van de administratie van de Federale Overheidsdienst Financiën belast met de vestiging van de inkomstenbelastingen gaan na of de inhoudings- en stortingsplicht bedoeld in artikel 55 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen wordt nageleefd door de opdrachtgever en de aannemer.
```

### income-tax-code-art-393 p-356c3025394cc8e9456234bb (cited by lk-90c1b646-8b68-4bd7-acd9-5011f1ee2bef)

```text
§ 2. Wanneer de stortingen bedoeld in artikel 55 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen niet werden verricht, wordt het verschuldigde bedrag verdubbeld en binnen de in artikel 354 bedoelde termijn als administratieve geldboete ingekohierd lastens de overtreder.
De Koning kan bepalen onder welke voorwaarden de geldboete kan worden verminderd.
```

### recovery-code-art-54 p-1f5aee173bfe0139abf7b3ce (context by lk-90c1b646-8b68-4bd7-acd9-5011f1ee2bef)

```text
Artikel 54, Wetboek Invordering
```

### recovery-code-art-54 p-aa3280b3d544dc879473d44f (cited by lk-90c1b646-8b68-4bd7-acd9-5011f1ee2bef)

```text
Art. 54 treedt in werking op 01.01.2020 (art. 2 en 139, 1ste lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)
[De Koning kan voor iedere categorie van schuldvordering een vroegere datum van inwerkingtreding bepalen (art. 139, 2de lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)]
```

### recovery-code-art-54 p-8b1b19126d574efa3707e54d (cited by lk-90c1b646-8b68-4bd7-acd9-5011f1ee2bef)

```text
Artikel 54 gewijzigd door artikel 35 van de wet d.d. 10.02.2026 (B.S.: 27.02.2026; Numac: 2026001286). Inwerkingtreding: 09.03.2026
```

### recovery-code-art-54 p-5998899fe58a59894274c8f7 (context by lk-90c1b646-8b68-4bd7-acd9-5011f1ee2bef)

```text
§ 1. De opdrachtgever die, voor de in artikel 53, eerste lid, 1°, vermelde werken een beroep doet op een aannemer die fiscale en niet-fiscale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de schulden van zijn medecontractant.
```

### recovery-code-art-55 p-ca666b97bb201a4a20e8cb9b (context by lk-90c1b646-8b68-4bd7-acd9-5011f1ee2bef)

```text
§ 3. De in dit artikel bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling.
```

### recovery-code-art-55 p-bb3b7b39b51fa15c5cb201df (cited by lk-90c1b646-8b68-4bd7-acd9-5011f1ee2bef)

```text
§ 4. Wanneer de in de paragrafen 1 en 2 bedoelde inhouding en storting correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs van de werken aan een aannemer of onderaannemer die op het ogenblik van de betaling fiscale en niet-fiscale schulden heeft, wordt de in artikel 54, §§ 1 en 2, bedoelde hoofdelijke aansprakelijkheid niet toegepast.
Wanneer de in paragrafen 1 en 2 bedoelde inhouding en storting niet correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs van de werken aan een aannemer of onderaannemer die op het ogenblik van de betaling fiscale en niet-fiscale schulden heeft, worden bij de toepassing van de in artikel 54, §§ 1 en 2, bedoelde hoofdelijke aansprakelijkheid de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld.
```

### recovery-code-art-55 p-2bba2ae34f1f7d38f95a79c2 (context by lk-90c1b646-8b68-4bd7-acd9-5011f1ee2bef)

```text
§ 5. Teneinde het bestaan van fiscale en niet-fiscale schulden in hoofde van de medecontractant te kunnen vaststellen, stelt de Federale Overheidsdienst Financiën een gegevensbank ter beschikking van het publiek die bewijskracht heeft voor de toepassing van de artikelen 54 en 55.
Wanneer de opdrachtgever of aannemer met behulp van die gegevensbank vaststelt dat hij de in de paragrafen 1 en 2 vermelde inhoudingen moet doen, en wanneer het bedrag van de factuur die hem is voorgelegd hoger is dan of gelijk aan 7.143 euro, nodigt hij zijn medecontractant uit om hem een attest over te leggen dat het bedrag van de schuld weergeeft. Dit attest houdt rekening met de schuld op de dag waarop het is opgesteld. De Koning bepaalt de geldigheidstermijn van dit attest. Indien zijn medecontractant bevestigt dat de fiscale en niet-fiscale schulden hoger zijn dan de te verrichten inhoudingen of wanneer hij het attest niet binnen de maand na de aanvraag overlegt, is de opdrachtgever of de aannemer ertoe gehouden 15 percent van het door hem verschuldigde bedrag, exclusief belasting over de toegevoegde waarde, in te houden en te storten.
```

### recovery-code-art-54 p-ee3900eb7aca95b2eaf67fd9 (context by lk-90c1b646-8b68-4bd7-acd9-5011f1ee2bef)

```text
§ 6. De hoofdelijke aansprakelijkheid bedoeld in dit artikel is eveneens van toepassing op de fiscale en niet-fiscale schulden van de aannemer of onderaannemer die ontstaan in de loop van de uitvoering van de overeenkomst.
```

### recovery-code-art-54 p-2972ee5f2782dd611601d0cd (cited by lk-90c1b646-8b68-4bd7-acd9-5011f1ee2bef)

```text
§ 7. De in dit artikel bedoelde hoofdelijke aansprakelijkheid in hoofde van de opdrachtgever of aannemer is niet van toepassing wanneer de in artikel 30bis, § 3, of in artikel 30ter, § 2, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, bedoelde hoofdelijke aansprakelijkheid reeds is toegepast in hoofde van dezelfde opdrachtgever of aannemer.
```

### recovery-code-art-54 p-db38d9a6a5ee242177fc6071 (context by lk-90c1b646-8b68-4bd7-acd9-5011f1ee2bef)

```text
§ 8. Wanneer de betaling van de sommen die van een onderaannemer worden gevorderd bij toepassing van de hoofdelijke aansprakelijkheid bedoeld in de paragrafen 1 en 2, niet of niet volledig werd verricht, zullen de opdrachtgever die de opdracht geeft om tegen een prijs de in artikel 53, eerste lid, 1°, a, bedoelde werken uit te voeren of te laten uitvoeren, de aannemer bedoeld in artikel 53, eerste lid, 3°, a, alsook iedere tussenkomende onderaannemer, hiervoor hoofdelijk aansprakelijk zijn.
De in het eerste lid vermelde aansprakelijkheid wordt in de eerste plaats toegepast in hoofde van de aannemer die een beroep heeft gedaan op de onderaannemer die de sommen die van hem in toepassing van de paragrafen 1 en 2 worden gevorderd, niet of niet volledig heeft betaald.
Ze wordt in getrapte volgorde toegepast ten opzichte van de in een voorafgaand stadium tussenkomende aannemers, en in de laatste plaats ten opzichte van de in het eerste lid bedoelde opdrachtgever, wanneer de in het tweede lid vermelde aannemer nagelaten heeft de van hem gevorderde sommen binnen dertig dagen na de betekening van een dwangbevel te vereffenen.
```

### recovery-code-art-58 p-82386ce7af8b966824855dbc (context by lk-90c1b646-8b68-4bd7-acd9-5011f1ee2bef, lk-ee080b26-0863-4af3-a6da-350cefcdcb2e)

```text
<span id="ms-rterangecursor-start" RteNodeId="1"></span><span id="ms-rterangecursor-end"></span>Artikel 58, Wetboek Invordering
```

### recovery-code-art-58 p-54dfe4105857b24085801843 (cited by lk-90c1b646-8b68-4bd7-acd9-5011f1ee2bef, lk-ee080b26-0863-4af3-a6da-350cefcdcb2e)

```text
Art. 58 treedt in werking op 01.01.2020 (art. 2 en 139, 1ste lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)
[De Koning kan voor iedere categorie van schuldvordering een vroegere datum van inwerkingtreding bepalen (art. 139, 2de lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)]
De artikelen 54 en 55 zijn niet van toepassing op de opdrachtgever-natuurlijke persoon in de mate dat hij voor louter privédoeleinden de in artikel 53, eerste lid, 1°, vermelde werken laat uitvoeren.
```

### recovery-code-art-53 p-d6e0acba46cb3ad2b05c47d9 (context by lk-90c1b646-8b68-4bd7-acd9-5011f1ee2bef)

```text
17) teelt van andere meerjarige gewassen;
18) boomkwekerijen, met uitzondering van bosboomkwekerijen;
19) overige plantenvermeerdering;
20) ondersteunende activiteiten in verband met de teelt van gewassen;
21) voorbereiden van landbouwvelden;
22) opzetten van een teelt;
23) besproeien van gewassen ook vanuit de lucht;
24) snoeien van fruitbomen en van wijnstokken;
25) overplanten van rijst en uitdunnen van bieten;
26) verhuur van landbouwmachines en -werktuigen met bedieningspersoneel;
27) ongediertebestrijding (ook konijnen) met betrekking tot de landbouw;
28) exploitatie van irrigatiesystemen voor de landbouw;
29) bosbouw en andere bosbouwactiviteiten;
30) exploitatie van bossen;
31) verzamelen van in het wild groeiende producten met uitzondering van hout;
32) ondersteunende diensten in verband met de bosbouw;
33) landschapsverzorging.
b) de door de Koning bepaalde activiteiten of werkzaamheden;
2° ‘opdrachtgever’: eenieder die de opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;
3° ‘aannemer’:
```

### recovery-code-art-53 p-8bce7cf4f3abf43d13f95723 (cited by lk-90c1b646-8b68-4bd7-acd9-5011f1ee2bef)

```text
a) eenieder die zich er toe verbindt om tegen een prijs voor een opdrachtgever werken uit te voeren of te laten uitvoeren;
b) iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
c) wanneer de Koning gebruik heeft gemaakt van de delegatie die hem is gegeven in het derde lid, de aannemer die gelijkgesteld wordt met de opdrachtgever.
4° ‘onderaannemer’: eenieder die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium ook, tegen een prijs het aan de aannemer toevertrouwde werk of een onderdeel ervan uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen;
5° ‘fiscale en niet-fiscale schulden’:
a) de sommen verschuldigd uit hoofde van fiscale en niet-fiscale schuldvorderingen, met inbegrip van de niet-betaalde bedragen in het kader van de hoofdelijke aansprakelijkheid bedoeld in artikel 54;
b) de sommen verschuldigd uit hoofde van buitenlandse fiscale schuldvorderingen waarvoor invorderingsbijstand is gevraagd in het kader van internationale en communautaire rechtsinstrumenten.
De sommen waarvoor een correct nageleefd afbetalingsplan bestaat en de schulden in de opschorting tijdens de periode van opschorting die wordt bedoeld in het Wetboek van economisch recht, boek XX, titel V, met betrekking tot de gerechtelijke reorganisatie, worden niet beschouwd als schulden in de zin van de artikelen 54 tot 59.
De Koning kan, voor de in het eerste lid, 1°, b, bedoelde activiteiten of werkzaamheden, na het eenparig advies van de bevoegde paritaire comités of subcomités, de aannemer gelijkstellen met de opdrachtgever. In dat geval neemt de aannemer alle rechten en verplichtingen van de opdrachtgever bedoeld in de artikelen 54 tot 59 over.
```

### income-tax-decree-art-210 p-5517aa0011f42106a332a01e (cited by lk-90c1b646-8b68-4bd7-acd9-5011f1ee2bef)

```text
Art. 210 treedt in werking op 01.01.2020 (art. 38 en 44, KB 09.12.2019 - B.S. 16.12.2019; Numac: 2019042701​)
Wanneer de in artikel 55 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen opgelegde storting niet is verricht, wordt de in artikel 393 van het Wetboek van de inkomstenbelastingen 1992 bedoelde administratieve boete, voor ten hoogste drie overtredingen, verminderd tot een achtste, een vierde of de helft van die boete naargelang het respectievelijk een eerste, een tweede of een derde overtreding betreft, op voorwaarde dat degene die de storting niet heeft verricht, een overeenkomst had afgesloten met een aannemer die op het ogenblik van het afsluiten ervan geen fiscale en niet-fiscale schulden had, en dat die aannemer op het ogenblik van de vaststelling van de overtreding:
1° ofwel, geen fiscale en niet-fiscale schulden meer heeft;
2° ofwel, nog steeds fiscale en niet-fiscale schulden heeft en degene die de storting niet heeft verricht, op verzoek van de administratie alsnog de vereiste storting heeft uitgevoerd binnen de door haar opgelegde termijn en het bewijs van storting wordt overgelegd.​
```

### recovery-code-art-54 p-1155ca601a8191ea7a48d4f6 (context by lk-90c1b646-8b68-4bd7-acd9-5011f1ee2bef)

```text
§ 3. De artikelen 5.160 tot en met 5.164 van het Burgerlijk Wetboek zijn toepasselijk op de in de paragrafen 1 en 2 bedoelde hoofdelijke aansprakelijkheid.
```

### recovery-code-art-54 p-f0ba965b5ddf336a82b0af03 (cited by lk-90c1b646-8b68-4bd7-acd9-5011f1ee2bef)

```text
§ 4. De hoofdelijke aansprakelijkheid wordt beperkt tot 35 percent van de totale prijs van de werken toevertrouwd aan de aannemer of onderaannemer, exclusief belasting over de toegevoegde waarde.
Zij kan worden aangewend voor de betaling van de fiscale en niet-fiscale schulden die bestaan op het ogenblik van het afsluiten van de overeenkomst, ongeacht hun datum van vestiging.
```

### recovery-code-art-54 p-d22328da3ac76e998785adc9 (context by lk-90c1b646-8b68-4bd7-acd9-5011f1ee2bef)

```text
§ 5. De in dit artikel vermelde hoofdelijke aansprakelijkheid geldt ook voor de fiscale en niet-fiscale schulden van de vennoten van een vennootschap zonder rechtspersoonlijkheid die optreedt als aannemer of onderaannemer.
```

### fps-employment-posting-sheet-pc124-en p-04da8b3d83423cf8d15a45d4 (context by lk-96069362-7d1c-4c7a-9d15-ae70c24b5855)

```text
Article 1. The joint committee is responsible for the workers whose occupation is mostly of a manual
nature and for their employers, and this for:
a) Enterprises whose normal purpose is to execute construction, alteration, completion, upkeep,
repairing and demolition works of buildings;
• Enterprises and individuals constructing buildings repeatedly for their own account or in order
to sell these buildings;
• Enterprises whose normal purpose is to hire equipment to the aforementioned enterprises;
• Enterprises whose normal purpose is the wholesale trade of new or recycled building
materials, except the enterprises whose workers fall within the remit of another joint
committee because of the specific nature of the sold equipment.
• “Wholesale trade of building materials” shall refer to the purchase, sale, transport, storage,
packaging and all the other activities related to the trade of building materials.
• “Building materials” shall refer to the raw materials, finished materials and the material used
for the construction, upkeep or repair of buildings.
The joint committee is not responsible for the enterprises classified in the same category as
enterprises performing exclusively logistics activities on behalf of third parties as defined in the scope
of the Joint committee for Transport and Logistics, except if these activities are an integral part of a
trading activity;
• Enterprises whose normal purpose is to treat, store, sort and transform the waste, other debris
and earth resulting from these activities during the works, whatever the used techniques and
```

### fps-employment-posting-sheet-pc124-en p-47c957955013400e8f33dcfa (cited by lk-96069362-7d1c-4c7a-9d15-ae70c24b5855)

```text
products are, except the recycling or/and transformation of synthetic or chemical products
waste, as well as the industrial exploitation, treatment and recycling of waste, by-products and
remnants through physics-chemical and/or chemical processes;
• Consultancy offices for soil analysis and stability studies.
The following activities are classified among the works carried out by these enterprises or assimilated
to such works:
• Maritime and fluvial works, including the refloating of ships and boats and wrecks removal;
• Dredging works;
JC 124 4
Latest modification: 13/10/2026
• Excavation and/or earth-moving works, including drilling, boring, well sinking, drainage,
groundwater level lowering, groundwater purification resulting from excavating and
earthmoving works;
• Foundation works, including piles, sheet piling and ground consolidation works through all
kinds of systems;
• Works related to roads, airplane runways, bicycle lanes; pointing, cobbling and installation of
roadsigns and markings;
• Masonry and concrete works, boiler masonry, industrial furnaces and similar structures, as
well as factory chimneys and sewers construction;
• Production and installation of prefabricated products when these activities are performed by
```

### fps-employment-posting-sheet-pc124-en p-2b16c88961bad4436d0d111c (cited by lk-96069362-7d1c-4c7a-9d15-ae70c24b5855)

```text
the enterprise as a main activity;
• Installation of prefabricated products;
• Restoration, cleaning and washing of façades and monuments;
• Demolition and levelling works, including demolition and/or withdrawal of asbestos or
asbestos-containing materials;
• Asphalting and tarring works;
• Tiles and mosaic laying and all kinds of floor and wall covering works except with wood;
• Plastering and coating works;
• Repointing works;
• Stucco and staff works;
• Thermal and/or sound insulation work, except the preparation of the necessary chemical
products and their subsequent application provided that the application of these products
requires a particular knowledge of chemical processes or techniques;
• Roofing works;
• Carpentry works, except the assembly of steel structures;
• Glazing, mirror and stained-glass windows works and implementation of all kinds of
transparent or translucent materials (including, besides the fixing of window panes, glass,
mirrors, stained-glass windows and all kinds of transparent or translucent materials and the
construction of transparent concrete walls and coating, the preparatory and ancillary works
for the execution of these activities);
```

### fps-employment-posting-sheet-pc124-en p-9ec4478a6156c0dbeff9c03f (cited by lk-96069362-7d1c-4c7a-9d15-ae70c24b5855)

```text
• Painting, decoration and wallpapers works;
• Marble works;
• Heating, ventilation and air-conditioning installation works;
• Sanitary works, including the installation of water purification plants;
• Railways construction and maintenance;
• Scaffolding installation works;
• Adaptation works in order to lay out sport and recreation grounds, parks, gardens, except
when these works constitute the ancillary activity of an enterprise falling within the remit of
the Joint committee for horticultural enterprises;
• Laying of various types of underground pipes, such as water supply system or electric cables;
• Concrete making in plants specially equipped to that end and/or delivery of concrete to users;
JC 124 5
Latest modification: 13/10/2026
• Manufacture and installation of ornamental mantelpieces;
• Fences installation;
• Stone cutting works, except those falling within the scope of the Joint committee for the
quarrying industry;
• Waterborne transport, carried out if necessary by one of the aforementioned enterprises in
order to achieve the normal purpose of this enterprise;
• River and sea investigation enterprises, provided that they do not fall within the scope of
```

### fps-employment-posting-sheet-pc124-fr p-b1a28a8a2ad714e296ad38d7 (context by lk-96069362-7d1c-4c7a-9d15-ae70c24b5855)

```text
Article 1er compétente pour les travailleurs dont l'occupation est de caractère principalement manuel
et leurs employeurs, et ce pour :
a. les entreprises qui ont pour objet normal l'exécution de travaux d'édification, de transformation,
d'achèvement, d'entretien, de réparation ou de démolition de constructions :
• les entreprises et particuliers qui construisent de façon répétée des bâtiments pour leur
propre compte ou en vue de la vente de ces bâtiments ;
• les entreprises qui ont pour objet normal la location aux entreprises mentionnées ci-avant de
matériel ;
• les entreprises qui ont pour objet normal le commerce de gros de matériaux de construction
neufs ou de récupération, à l'exception des entreprises dont les ouvriers qui, de par la nature
spécifique des matériaux vendus, ressortissent sous une autre commission paritaire.
Par commerce de gros de matériaux de construction, on entend : l'achat, la vente, le transport, le
stockage, l'emballage et toutes les autres activités qui sont liées au commerce de matériaux de
construction.
On entend par matériaux de construction : les matières premières, les matériaux finis et le matériel
pour l'édification, l'entretien ou la réparation de constructions.
La commission paritaire n'est pas compétente pour les entreprises assimilées aux entreprises qui
exercent pour le compte de tiers exclusivement des activités logistiques tel que défini dans le champ
de compétence de la Commission paritaire du transport et de la logistique, sauf si ces activités
constituent un élément indissociable d'une activité de commerce :
```

### fps-employment-posting-sheet-pc124-fr p-dff8a330b9fe75ac23da43ba (cited by lk-96069362-7d1c-4c7a-9d15-ae70c24b5855)

```text
• les entreprises qui ont pour objet normal le traitement, le stockage, le triage et la
transformation de déchets, d'autres résidus et de terre qui en résultent pendant ces travaux,
quels que soient les techniques et produits appliqués, à l'exception de la récupération et/ou
de la transformation de déchets de produits synthétiques ou autres produits chimiques, ainsi
que l'exploitation, le traitement et la récupération industriels de déchets, sous-produits et
résidus par des procédés physico-chimiques et/ou chimiques;
• les bureaux d'étude pour l'analyse du sol et les études de stabilité.
Sont rangés parmi les travaux effectués par ces entreprises ou assimilés à de pareils travaux :
• les travaux maritimes et fluviaux, y compris le renflouage de bateaux et navires ainsi que
l'enlèvement d’épaves ;
• les travaux de dragage ;
• les travaux de terrassements et/ou de déblai, y compris les travaux de forage, de sondage, de
fonçage de puits, de drainage et de rabattement de la nappe aquifère et d'épuration des eaux
souterraines résultant des travaux de terrassement et/ou de fouille ;
CP 124 4
Dernière adaptation: 13/10/2026
• les travaux de fondation, y compris pieux, palplanches et travaux de consolidation du sol par
tous systèmes ;
• les travaux de route, de piste d'aviation, de pistes cyclables, de jointoyage, de pavage et
d'installation de signalisation routière ;
```

### fps-employment-posting-sheet-pc124-fr p-cbc2ebb03757a58b682b095e (cited by lk-96069362-7d1c-4c7a-9d15-ae70c24b5855)

```text
• les travaux de maçonnerie et de béton, ainsi que les maçonneries de chaudières, fours
industriels et autres ouvrages analogues et la construction d'égouts et de cheminées d’usines;
• la fabrication ainsi que le placement d'éléments préfabriqués lorsque ces activités sont
exercées en ordre principal par l’entreprise ;
• le placement d'éléments préfabriqués ;
• les travaux de restauration, de nettoyage et de lavage des façades et monuments ;
• les travaux de démolition et d'arasement y compris la démolition et/ou le retrait d'asbeste ou
de matériaux contenant de l’asbeste ;
• les travaux d'asphaltage et de bitumage ;
• les travaux de carrelage et de mosaïque et tous autres travaux de revêtement des murs et du
sol, le bois excepté ;
• les travaux de plafonnage et d’enduits ;
• les travaux de rejointoyage ;
• les travaux de stuc et de staff ;
• les travaux d'isolation thermique et/ou acoustique, à l'exception de la préparation des produits
chimiques y nécessaires et leur application subséquente pour autant que l'application de ces
produits nécessite une connaissance particulière de procédés ou de techniques chimiques ;
• les travaux de couverture de constructions ;
• les travaux de charpenterie, à l'exception du montage de charpentes métalliques ;
• les travaux de vitrerie, de miroiterie, de vitraux et la mise en œuvre de tous les matériaux
```

### fps-employment-posting-sheet-pc124-fr p-830578ca4e5ccb6833532ecc (cited by lk-96069362-7d1c-4c7a-9d15-ae70c24b5855)

```text
translucides ou transparents (comprennent outre les travaux de pose de vitrerie, de glace, de
miroiterie, de vitraux, de toutes autres matières translucides ou transparentes et la
construction de parois et couvertures en béton transparent, les travaux préparatoires et
accessoires à leur exécution);
• les travaux de peinture, décors et tapissage ;
• les travaux de marbrerie ;
• les travaux d'installation de chauffage, de ventilation et de conditionnement d’air ;
• les travaux d'installations sanitaires y compris les installations d'épuration des eaux ;
• les travaux d'installation et d'entretien de voies ferrées ;
• les travaux d'installation d’échafaudages ;
• les travaux d'appropriation en vue de la création de plaines de jeux, de sports, de parcs et de
jardins, sauf lorsque ces travaux constituent l'activité accessoire d'une entreprise
ressortissant à la Commission paritaire pour les entreprises horticoles ;
• les travaux de pose de canalisations souterraines diverses, telles que distribution d'eau,
câbles électriques ;
CP 124 5
Dernière adaptation: 13/10/2026
• la confection du béton dans des centrales spécialement équipées à cette fin et/ou la livraison
de béton aux utilisateurs ;
• la fabrication et/ou le placement de cheminées ornementales ;
```

### employment-contracts-act-1978 p-718edcabec4814b69722f975 (context by lk-970173de-ea33-4718-b95c-5d23cc163107)

```text
Art. 38bis. <KB225 1983-12-07/32, art. 15, 005> Bij opzegging door de werkgever, loopt de opzeggingstermijn niet gedurende de dagen inhaalrust die bij toepassing van artikel 26bis van de Arbeidswet van 16 maart 1971 (en van artikel 8, � 3, van de wet van 14 december 2000 tot vaststelling van sommige aspecten van de organisatie van de arbeidstijd in de openbare sector) worden toegekend. <W 2003-04-22/40, art. 2, 056; Inwerkingtreding : 13-05-2003>
```

### employment-contracts-act-1978 p-db703b76cc69f2200175d284 (cited by lk-970173de-ea33-4718-b95c-5d23cc163107)

```text
Art. 39.� 1. Is de overeenkomst voor onbepaalde tijd gesloten, dan is de partij die de overeenkomst be�indigt zonder dringende reden of zonder inachtneming van de opzeggingstermijn vastgesteld in de artikelen [1 37/2, 37/5, 37/6 en 37/11]1, gehouden de andere partij een vergoeding te betalen die gelijk is aan het lopend loon dat overeenstemt hetzij met de duur van de opzeggingstermijn, hetzij met het resterende gedeelte van die termijn. De vergoeding is nochtans steeds gelijk aan het lopend loon dat overeenstemt met de duur van de opzeggingstermijn, wanneer de opzegging uitgaat van de werkgever en met miskenning van het bepaalde [2 ...]2 in artikel 40 van de arbeidswet van 16 maart 1971.
De opzeggingsvergoeding behelst niet alleen het lopende loon, maar ook de voordelen verworven krachtens de overeenkomst.
[1 Wanneer het lopend loon of de voordelen verworven krachtens de overeenkomst geheel of gedeeltelijk veranderlijk zijn, wordt voor het veranderlijke gedeelte het gemiddelde genomen van de twaalf voorafgaande maanden of, in voorkomend, geval het gedeelte van die twaalf maanden tijdens hetwelk de werknemer in dienst was.
Voor de werknemers die forfaitair worden betaald, wordt het weekloon dat nodig is om de opzeggingsvergoeding te berekenen, verkregen door het maandloon te vermenigvuldigen met drie en te delen door dertien.]1
� 2. [3 Wanneer een einde wordt gemaakt aan de arbeidsovereenkomst tijdens een periode van uitvoering van een aangepast of ander werk bedoeld in artikel 31/1, wordt begrepen onder "lopend loon" in de zin van paragraaf 1, het loon waarop de werknemer recht zou hebben gehad op basis van zijn arbeidsovereenkomst indien hij zijn arbeidsprestaties, met akkoord van de werkgever, niet had aangepast.]3
[4 � 2/1. Wanneer een einde wordt gemaakt aan de arbeidsovereenkomst tijdens een periode van vermindering van de arbeidsprestaties in het kader van hoofdstuk IV, afdeling 5, van de herstelwet van 22 januari 1985 houdende sociale bepalingen en voor zover deze wijziging van de arbeidsvoorwaarden niet voor onbepaalde tijd werd gesloten, wordt begrepen onder "lopend loon" in de zin van paragraaf 1, het loon waarop de werknemer op basis van zijn arbeidsovereenkomst recht zou hebben gehad indien hij zijn arbeidsprestaties niet had verminderd.]4
� 3. Onverminderd het bepaalde in �1, betaalt de werkgever die het bepaalde in artikel 40 van de arbeidswet van 16 maart 1971 niet in acht neemt, de in het derde lid van voormeld artikel 40 voorziene vergoeding.
----------
(1)<W 2013-12-26/08, art. 14, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2013-12-26/08, art. 27, 080; Inwerkingtreding : 01-01-2014>
(3)<W 2016-12-20/03, art. 3, 084; Inwerkingtreding : 09-01-2017>
(4)<W 2022-10-07/08, art. 10, 104; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978 p-ea7c083b2db29a66dfed7fe5 (cited by lk-970173de-ea33-4718-b95c-5d23cc163107)

```text
Art. 39bis. <W 1985-01-22/30, art. 60, 009> � 1. De werkgever kan de bij artikel 39, � 1, bedoelde opzeggingsvergoeding in maandtermijnen betalen, wanneer het ontslag wordt gegeven door een onderneming in moeilijkheden of die uitzonderlijk ongunstige economische omstandigheden kent.
De Koning bepaalt bij in Ministerraad overlegd besluit, na advies van de Nationale Arbeidsraad, wat moet worden verstaan onder onderneming in moeilijkheden of die uitzonderlijk ongunstige economische omstandigheden kent.
� 2. De opzeggingsvergoeding die in maandtermijnen wordt betaald, is gebonden aan de evolutie van het indexcijfer van de consumptieprijzen volgens dezelfde modaliteiten als die welke van toepassing waren op het loon van de werknemer wiens overeenkomst een einde heeft genomen.
```

### employment-contracts-act-1978 p-20783b362f9a378287671cab (context by lk-970173de-ea33-4718-b95c-5d23cc163107)

```text
Art. 39ter.[1 � 1. Wanneer een werknemer bij ontslag gegeven door de werkgever recht heeft op een opzeggingstermijn die, berekend overeenkomstig de bepalingen van deze wet, theoretisch minstens 30 weken bedraagt op het ogenblik van het door de werkgever gegeven ontslag, heeft hij recht op een eenmalig forfaitair budget van 1.800 euro met het oog op het volgen en bekostigen van inzetbaarheidsbevorderende maatregelen.
Onder inzetbaarheidsbevorderende maatregelen verstaat men elke maatregel, inzonderheid de opleiding en de begeleiding waaraan de werknemer deelneemt, die wordt verstrekt door een professionele dienstverlener en die bedoeld is om de werknemer in staat te stellen zelf binnen een zo kort mogelijke termijn een betrekking bij een nieuwe werkgever te vinden of een beroepsbezigheid als zelfstandige te ontplooien. Tot die maatregelen behoren met name doch niet uitsluitend: bijkomend outplacement bovenop het outplacement waarop de werknemer reeds recht heeft op grond van de bepalingen van de wet van 5 september 2001 tot verbetering van de werkgelegenheidsgraad van de werknemers, een door de bevoegde overheden erkende opleiding of omscholing, loopbaancoaching of -begeleiding.
De Koning kan bij een besluit, vastgesteld na overleg in de Ministerraad, het bedrag van het in het eerste lid bedoelde budget verhogen of verlagen.
� 2. Het in dit artikel bedoelde budget wordt gefinancierd door middel van de werkgeversbijdragen die verschuldigd zijn op het theoretische gedeelte van de opzeggingstermijn dat meer bedraagt dan twee derden van de opzeggingstermijn, met een minimum evenwel van 26 weken, of op de met dat gedeelte overeenstemmende opzeggingsvergoeding. De Rijksdienst voor Sociale Zekerheid houdt deze werkgeversbijdragen in en stort deze door naar de Rijksdienst voor Arbeidsvoorziening overeenkomstig artikel 38, � 3vicies bis van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers.
In geval een opzeggingstermijn wordt toegepast, worden de werkgeversbijdragen die overeenstemmen met het theoretische gedeelte van de opzeggingstermijn dat meer bedraagt dan twee derden van de opzeggingstermijn, met een minimum evenwel van 26 weken, vanaf het begin van de lopende opzeggingstermijn ingehouden [2 ...]2.
� 3. De werknemer die het budget wil opnemen waarop hij overeenkomstig dit artikel recht heeft, dient daartoe een aanvraag in bij de Rijksdienst voor Arbeidsvoorziening overeenkomstig de door de Koning vastgestelde modaliteiten.
Wanneer de werknemer is ontslagen met toepassing van een opzeggingstermijn heeft hij vanaf het begin van de opzeggingstermijn het recht om, met behoud van loon, van het werk afwezig te zijn om de inzetbaarheidsverhogende maatregelen te volgen waarop hij overeenkomstig dit artikel recht heeft.
In afwijking van het tweede lid, heeft de werknemer die in toepassing van artikel 37/13 een transitietraject volgt, tijdens de duurtijd van dit transitietraject niet het recht om met behoud van loon van het werk afwezig te zijn om inzetbaarheidsbevorderende maatregelen te volgen.
Wanneer de werknemer is ontslagen met toepassing van een opzeggingsvergoeding, dient hij zich beschikbaar te houden om de inzetbaarheidsbevorderende maatregelen te volgen die hem worden voorgesteld. Deze verplichting voor de werknemer vervalt van zodra de werknemer een nieuwe arbeidsrelatie aangaat of een zelfstandige beroepsbezigheid ontplooit.
� 4. De bepalingen van dit artikel zijn niet van toepassing op de werknemers die worden ontslagen in het kader van een herstructurering, bedoeld bij artikel 31 van de wet van 23 december 2005 betreffende het generatiepact.
� 5. De bepalingen van dit artikel maken het voorwerp uit van een evaluatie door de Nationale Arbeidsraad en door het Beheerscomit� van de Rijksdienst voor Arbeidsvoorziening [2 voor 1 juni 2026]2.]1
----------
(1)<W 2024-05-15/19, art. 139, 116; Inwerkingtreding : 01-04-2025>
(2)<W 2026-05-18/10, art. 10, 119; Inwerkingtreding : 11-06-2026>
```

### employment-rate-outplacement-act-2001-09-05 p-03e067aba38e9b3847fa601a (context by lk-970173de-ea33-4718-b95c-5d23cc163107)

```text
b) de nagestreefde doelstellingen met inbegrip van de specifiekere of gepersonaliseerde aspecten die zijn aangepast aan de leeftijd en het kwalificatieniveau van de werknemers;
c) de begeleidingsmethodes die concreet worden beoogd;
d) de datum van het begin van de outplacementbegeleiding;
e) het soort van outplacement dat wordt beoogd : individueel en/of groepsoutplacement;
f) het programma van de werknemer tijdens de outplacementbegeleiding via een document dat aan de werknemer overhandigd wordt ter verduidelijking van de te volgen stappen, de training en de opvolging;
g) de vermoedelijke plaats(en) waar de outplacementbegeleiding wordt ingericht;
5° de afstand tussen de woon- of werkplaats van de werknemer en de plaats waar de outplacementbegeleiding wordt ingericht, moet redelijk zijn; ter beoordeling hiervan dient uit het outplacementaanbod te blijken dat de dienstverlener blijk geeft van geografische beschikbaarheid en moet er rekening worden gehouden met de verplaatsingsmogelijkheden van de werknemer, met inbegrip van de kostprijs, alsook met de aard en het niveau van zijn kwalificatie.
§ 3. De in paragraaf 2 opgesomde criteria kunnen door de Koning worden aangevuld of vervangen.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 80, 011; Inwerkingtreding : 01-01-2014>
```

### employment-rate-outplacement-act-2001-09-05 p-26d8645c61a151589361c500 (cited by lk-970173de-ea33-4718-b95c-5d23cc163107)

```text
Art. 11/5.[1 § 1. Wanneer de arbeidsovereenkomst door de werkgever wordt beëindigd met een vergoeding die berekend wordt op het lopend loon dat overeenstemt hetzij met de duur van een opzeggingstermijn van minstens 30 weken, hetzij met het resterende gedeelte van die termijn, heeft de werknemer recht op een ontslagpakket bestaande uit :
1° een outplacementbegeleiding van 60 uren ter waarde van één twaalfde van het jaarloon van het kalenderjaar die het ontslag voorafgaat, met een minimumwaarde van 1.800 euro en een maximumwaarde van 5.500 euro. Ingeval de arbeidsregeling van de werknemer deeltijds is, wordt deze minimum- en maximumvork herleid aan de hand van de tewerkstellingsbreuk. De outplacementbegeleiding wordt gewaardeerd op 4 weken loon;
2° een opzeggingsvergoeding die overeenstemt hetzij met de duur van een opzeggingstermijn van minstens 30 weken, hetzij met het resterende gedeelte van die termijn, waarop vier weken worden aangerekend voor de waarde van de outplacementbegeleiding.
§ 2. De bij § 1 bedoelde werknemer heeft recht op een outplacementbegeleiding gedurende een maximumperiode van twaalf maanden onder de navolgende voorwaarden en nadere regels :
1° gedurende een termijn van maximum twee maanden, te rekenen vanaf de aanvangsdatum van het outplacementprogramma, krijgt de werknemer, in totaal, twintig uren begeleiding behalve wanneer hij de werkgever verwittigd heeft dat hij een betrekking bij een nieuwe werkgever heeft of een beroepsbezigheid als zelfstandige en dat hij die begeleiding niet wenst aan te vatten;
2° de begeleiding wordt voortgezet gedurende een daaropvolgende termijn van maximum vier maanden ten belope van, in totaal, twintig uren behalve wanneer de werknemer de werkgever verwittigd heeft dat hij een betrekking bij een nieuwe werkgever heeft of een beroepsbezigheid als zelfstandige en dat hij de begeleiding niet wenst voort te zetten;
3° de begeleiding wordt nogmaals voortgezet gedurende een daaropvolgende termijn van maximum zes maanden ten belope van, in totaal, twintig uren behalve wanneer de werknemer de werkgever verwittigd heeft dat hij een betrekking bij een nieuwe werkgever of een beroepsbezigheid als zelfstandige heeft en dat hij de begeleiding niet wenst voort te zetten;
4° de bij het tweede en derde lid bedoelde verwittiging onderbreekt de outplacementbegeleiding.
§ 3. Wanneer de werknemer, die de werkgever verwittigd heeft dat hij een betrekking bij een nieuwe werkgever heeft, deze betrekking verliest binnen drie maanden na de indiensttreding, wordt op zijn verzoek de outplacementbegeleiding aangevat of hervat. In geval van hervatting, vangt deze aan in de fase waarin het outplacementprogramma werd onderbroken en voor de nog overblijvende uren. De begeleiding neemt in elk geval een einde bij het verstrijken van de periode van twaalf maanden nadat zij werd aangevat.]1
[2 § 4. In afwijking van paragraaf 1 heeft de werknemer die, aan de hand van geneeskundige getuigschriften van zijn behandelende arts, alsook, indien de werkgever daartoe het initiatief neemt, van een tweede arts die door de werkgever wordt aangesteld, binnen de zeven dagen vanaf de dag waarop hij kennis heeft genomen van zijn ontslag aantoont dat hij medisch ongeschikt is om een outplacementbegeleiding te volgen, geen recht op de in § 1, 1°, bedoelde outplacementbegeleiding. In dat geval mag de werkgever geen vier weken aanrekenen op de in § 1, 2°, bedoelde opzeggingsvergoeding.]2
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 81, 011; Inwerkingtreding : 01-01-2014>
(2)<W 2018-01-15/02, art. 52, 020; Inwerkingtreding : 15-02-2018>
```

### employment-rate-outplacement-act-2001-09-05 p-fe8540e0ece8047cbe237769 (context by lk-970173de-ea33-4718-b95c-5d23cc163107)

```text
Art. 11/6. [1 § 1. Wanneer een arbeidsovereenkomst door de werkgever wordt beëindigd met inachtneming van een opzeggingstermijn, berekend overeenkomstig de bepalingen van voormelde wet van 3 juli 1978 en de artikelen 67 tot 69, van minstens 30 weken, heeft de werknemer recht op een ontslagpakket bestaande uit :
1° een outplacementbegeleiding van 60 uren. De tijd die wordt besteed aan deze outplacementbegeleiding wordt aangerekend op de tijd gedurende dewelke de werknemer met behoud van loon van het werk mag wegblijven om een nieuwe dienstbetrekking te zoeken krachtens artikel 41 van voormelde wet van 3 juli 1978;
2° een opzeggingstermijn, overeenkomstig de bepalingen van de wet van 3 juli 1978 en de artikelen 67 tot 69, van minstens 30 weken.
§ 2. Wanneer de werknemer, die de werkgever verwittigd heeft dat hij een betrekking bij een nieuwe werkgever heeft, deze betrekking verliest binnen drie maanden na de indiensttreding, wordt op zijn verzoek de outplacementbegeleiding aangevat of hervat. In geval van hervatting, vangt het outplacementprogramma aan voor de nog overblijvende uren. De begeleiding neemt in elk geval een einde bij het verstrijken van de periode van twaalf maanden nadat zij werd aangevat.
§ 3. De werknemer die, tijdens de opzeggingstermijn, aan de arbeidsovereenkomst een einde maakt met een verkorte opzeggingstermijn wanneer hij een andere betrekking heeft gevonden, behoudt het recht op een outplacementbegeleiding tot drie maanden nadat de arbeidsovereenkomst bij zijn vorige werkgever een einde heeft genomen. Indien de begeleiding reeds was aangevat, vangt de hervatting aan voor de nog overblijvende uren. De begeleiding neemt in elk geval een einde bij het verstrijken van de periode van twaalf maanden nadat zij werd aangevat.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 82, 011; Inwerkingtreding : 01-01-2014>
```

### employment-rate-outplacement-act-2001-09-05 p-b08c3b1dcc0fffa547e2832e (context by lk-970173de-ea33-4718-b95c-5d23cc163107)

```text
Art. 11. Artikel 35, § 1, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers, vervangen bij de wet van 26 maart 1999 en gewijzigd door de wetten van 24 december 1999 en 12 augustus 2000, wordt aangevuld als volgt :
" 7° De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de voorwaarden en de regels bepalen volgens welke de vermindering van de bijdragen bedoeld in 2° en 3° verhoogd kan worden voor de werknemers die deel uitmaken van categorie 1 of van categorie 3, die, op de laatste dag van het trimester, ten minste 58 jaar oud zijn. Het bedrag van deze bijkomende bijdragevermindering kan schommelen afhankelijk van de leeftijd van de werknemer, zonder evenwel het kwartaalbedrag te kunnen overschrijden van de bijdragevermindering bedoeld in 2° en 3°. ".
HOOFDSTUK V. - Outplacement.
Afdeling 1. [1 - Algemene regeling van outplacement]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 76, 011; Inwerkingtreding : 01-01-2014>
```

### employment-rate-outplacement-act-2001-09-05 p-aaef2275c60296e22f49ac95 (cited by lk-970173de-ea33-4718-b95c-5d23cc163107)

```text
Art. 11/1. [1 Deze afdeling is van toepassing op de werknemer wiens arbeidsovereenkomst door de werkgever wordt beëindigd door middel van een opzeggingstermijn, verkregen overeenkomstig de bepalingen van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en de artikelen 67 tot 69, van minstens 30 weken of een vergoeding die gelijk is aan het lopend loon dat overeenstemt hetzij met de duur van een opzeggingstermijn van minstens 30 weken, hetzij met het resterende gedeelte van die termijn.
Deze afdeling is evenwel niet van toepassing op werknemers die vallen onder het toepassingsgebied van hoofdstuk V van titel IV van de wet van 23 december 2005 betreffende het generatiepact.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 77, 011; Inwerkingtreding : 01-01-2014>
```

### employment-rate-outplacement-act-2001-09-05 p-65a429e50035bee20b69e3bb (context by lk-970173de-ea33-4718-b95c-5d23cc163107)

```text
Art. 11/2. [1 Voor de toepassing van deze afdeling moet onder "outplacementbegeleiding" worden verstaan, een geheel van begeleidende diensten en adviezen die, in opdracht van een werkgever, door een derde, hierna genoemd dienstverlener, individueel of in groep worden verleend, om een werknemer in staat te stellen zelf binnen een zo kort mogelijke termijn een betrekking bij een nieuwe werkgever te vinden of een beroepsbezigheid als zelfstandige te ontplooien.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 78, 011; Inwerkingtreding : 01-01-2014>
```

### employment-rate-outplacement-act-2001-09-05 p-bcd2d6fe8347000098f5db8b (context by lk-970173de-ea33-4718-b95c-5d23cc163107)

```text
Art. 11/10. [1 Het verzoek om een outplacementbegeleiding aan te vatten of te hervatten, de ingebrekestelling, de instemming met de begeleiding of de eventuele weigering ervan, het verzoek tot verdaging van de aanvangsdatum alsook de verwittiging betreffende een nieuwe betrekking of een zelfstandige activiteit gebeuren door middel van een aangetekend schrijven of de overhandiging van een geschrift waarvan het duplicaat door de werkgever voor ontvangst wordt getekend.
Het outplacementaanbod van de werkgever, de eventuele weigering van een verzoek tot begeleiding, de instemming met of de weigering tot verdaging van de aanvangsdatum gebeuren door middel van een ter post aangetekend schrijven.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 86, 011; Inwerkingtreding : 01-01-2014>
```

### employment-rate-outplacement-act-2001-09-05 p-49c0fc2ba7aa4c3e9d107e20 (cited by lk-970173de-ea33-4718-b95c-5d23cc163107)

```text
Art. 11/11. [1 De werknemer bedoeld bij artikel 11/5 herwint het recht op een opzeggingsvergoeding die gelijk is aan het lopend loon dat overeenstemt hetzij met de duur van een opzeggingstermijn, hetzij met het resterende gedeelte van die termijn, verkregen overeenkomstig de bepalingen van de voornoemde wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en de artikelen 67 tot 69, als de werkgever :
- hem geen enkele outplacementbegeleiding aanbiedt na de procedure bepaald bij artikel 11/7 te hebben gevolgd;
- hem een aanbod voorstelt dat niet in overeenstemming is met de voorwaarden en nadere regels vastgesteld bij of krachtens deze afdeling;
- hoewel hij een outplacementbegeleiding heeft aangeboden overeenkomstig de voorwaarden en nadere regels vastgesteld in of krachtens deze afdeling, de voormelde begeleiding niet daadwerkelijk uitvoert.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 87, 011; Inwerkingtreding : 01-01-2014>
```

### employment-rate-outplacement-act-2001-09-05 p-4635cb65472e233388b7025b (context by lk-970173de-ea33-4718-b95c-5d23cc163107)

```text
Art. 11/12. [1 Tot en met 31 december 2015, heeft de werknemer wiens arbeidsovereenkomst is verbroken mits betaling van een opzeggingsvergoeding, recht op een opzeggingsvergoeding die gelijk is aan het lopend loon dat overeenstemt hetzij met de duur van een opzeggingstermijn, hetzij met het resterende gedeelte van die termijn, verkregen overeenkomstig de bepalingen van de voornoemde wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en de artikelen 67 tot 69, behalve als hij een outplacementaanbod, in overeenstemming met de voorwaarden en nadere regels bepaald bij of krachtens deze afdeling, aanvaardt dat daadwerkelijk wordt uitgevoerd door de werkgever. In dat geval zijn de bepalingen van artikel 11/5 op hem van toepassing.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 88, 011; Inwerkingtreding : 01-01-2014>
Afdeling 2. [1 - Bijzondere regeling van outplacement voor de werknemers van minstens 45 jaar]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 76, 011; Inwerkingtreding : 01-01-2014>
```

### employment-rate-outplacement-act-2001-09-05 p-ea64daa6cc8e1070b359d99f (cited by lk-970173de-ea33-4718-b95c-5d23cc163107)

```text
Art. 11/7. [1 § 1. Wanneer de arbeidsovereenkomst door de werkgever wordt beëindigd met een vergoeding die overeenstemt hetzij met de duur van een opzeggingstermijn van minstens 30 weken, hetzij met het resterende gedeelte van die termijn, doet de werkgever binnen een termijn van vijftien dagen nadat de arbeidsovereenkomst een einde heeft genomen, schriftelijk een geldig outplacementaanbod aan de werknemer.
§ 2. Indien de werkgever binnen de voormelde termijn van vijftien dagen geen outplacementbegeleiding aan de werknemer aanbiedt, stelt deze laatste de werkgever binnen 39 weken na het verstrijken van die termijn schriftelijk in gebreke.
§ 3. De werkgever doet binnen een termijn van vier weken na het tijdstip van de ingebrekestelling aan de werknemer schriftelijk een geldig outplacementaanbod.
§ 4. De werknemer beschikt over een termijn van vier weken, te rekenen vanaf het tijdstip van het aanbod door de werkgever, om al dan niet zijn schriftelijke instemming met dit aanbod te geven.
§ 5. De werknemer mag ten vroegste op het ogenblik waarop de opzegging wordt gegeven zijn instemming geven om de outplacementbegeleiding aan te vatten.
Het geschrift, waarbij de werknemer zijn instemming geeft, mag enkel betrekking hebben op outplacement als zodanig.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 83, 011; Inwerkingtreding : 01-01-2014>
```

### employment-rate-outplacement-act-2001-09-05 p-aa4475c9832f0fbd3fce6841 (context by lk-970173de-ea33-4718-b95c-5d23cc163107)

```text
Art. 11/8. [1 § 1. Wanneer een arbeidsovereenkomst door de werkgever wordt beëindigd door middel van een opzeggingstermijn, verkregen overeenkomstig de bepalingen van voormelde wet van 3 juli 1978 en de artikelen 67 tot 69, van minstens 30 weken, doet de werkgever uiterlijk vier weken na de aanvang van de opzeggingstermijn een outplacementaanbod.
Indien de werkgever binnen de voormelde termijn van vier weken geen outplacementbegeleiding aan de werknemer aanbiedt, stelt deze laatste de werkgever binnen een termijn van vier weken na het verstrijken van die termijn schriftelijk in gebreke.
De werkgever doet binnen een termijn van vier weken na het tijdstip van de ingebrekestelling aan de werknemer schriftelijk een geldig outplacementaanbod.
De werknemer beschikt over een termijn van vier weken, te rekenen vanaf het tijdstip van het aanbod door de werkgever, om al dan niet zijn schriftelijke instemming met dit aanbod te geven.
§ 2. De werknemer mag ten vroegste na de betekening van de opzeggingstermijn van de arbeidsovereenkomst zijn instemming geven om de outplacementbegeleiding aan te vatten.
Het geschrift, waarbij de werknemer zijn instemming geeft, mag enkel betrekking hebben op outplacement als zodanig.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 84, 011; Inwerkingtreding : 01-01-2014>
```

### constructiv-statutes-cao-2016 p-f0ac010e995acf3a9139700e (context by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
Artikel 26. De raad van bestuur duidt twee Article 26. Le conseil d'administration désigne deux
directeurs-generaal aan die gelast worden met de directeurs généraux qui sont chargés de l'exécution
uitvoering van de handelingen van dagelijks bestuur des actes de gestion journalière qui concernent
die specifiek één van de twee operationele spécifiquement une des deux structures
structuren voorzien in artikel 3 aanbelangen. opérationnelles visées à l'article 3.
Deze handelingen van dagelijks bestuur worden Ces actes de gestion journalière sont décrits dans
beschreven in het huishoudelijk reglement beoogd le règlement d'ordre intérieur visé à l'article 19 § 4.
onder artikel 19 § 4.
TitellV - Financiering Titre IV - Financement
```

### constructiv-statutes-cao-2016 p-ffd5b64ded0b67d5c52ca873 (cited by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
Artikel 27 § 1. De werkgevers, die conform het Article 27 § 1. Les employeurs relevant de la
Koninklijk besluit van 4 maart 1975 houdende compétence de la Commission paritaire de la
oprichting, benaming en bevoegdheid van het construction, conformément à l'arrêté royal
Paritair Comité voor het bouwbedrijf, zoals het later du 4 mars 1975 portant institution, dénomination et
werd gewijzigd, onder het Paritair Comité voor het compétence de la Commission paritaire de la
bouwbedrijf ressorteren, zijn ertoe gehouden voor construction tel qu'il a été modifié ultérieurement,
de arbeiders die ze tewerkstellen, de bijdragen te sont tenus de payer pour les ouvriers qu'ils
betalen die zijn vastgesteld voor de categorie occupent les cotisations fixées pour la catégorie
waarin ze zijn gerangschikt, volgens de aard van dans laquelle ils sont classés, suivant la nature de
hun activiteit en het aantal tewerkgestelde leur activité et le nombre de travailleurs occupés.
werknemers.
```

### constructiv-statutes-cao-2016 p-4b23c9f0177075da41d696ab (cited by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
§ 2. Overeenkomstig artikel 12 van de wet van 24 § 2. Conformément à l'article 12 de la loi
juli 1987 betreffende de tijdelijke arbeid, oe du 24 juillet 1987 sur le travail temporaire, le travail
uitzendarbeid en het ter beschikking stellen van intérimaire et la mise de travailleurs à disposition
werknemers ten behoeve van gebruikers, zijn de d'utilisateurs, les agences d'intérim agréées qui
erkende uitzendkantoren die uitzendkrachten ter mettent des intérimaires à la disposition
beschikking stellen van bouwbedrijven ertoe d'entreprises de construction sont tenues, pour les
gehouden voor de arbeiders die zij ter beschikking ouvriers qu'elles mettent à disposition, de payer les
stellen, de bijdragen te betalen die geldig zijn voor cotisations s'appliquant à ces entreprises de
die bouwbedrijven, overeenkomstig de regel construction, conformément à la règle fixée au § t",
vastgesteld onder § 1.
```

### constructiv-statutes-cao-2016 p-5294988411f1501e59beb78a (cited by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
Artikel 28 § 1. Het is deze werkgevers niet Article 28 § 1. Ces employeurs ne peuvent, en vue
toegestaan de nietigheid van de d'écarter l'application de l'article 27, se prévaloir de
arbeidsovereenkomst in te roepen om de la nullité du contrat de travail, notamment lorsque
toepassing van artikel 27 te omzeilen, meer bepaald cette nullité provient de la violation, même
wanneer deze nietigheid is ontstaan omdat ze, zelfs involontaire dans leur chef, des lois et des arrêtés
onvrijwillig, de wetten en besluiten betreffende de relatifs à la police et à la réglementation du travail.
arbeidspolitie en -reglementering hebben
overtreden.
```

### constructiv-statutes-cao-2016 p-f08b538c951fd7ea03bb2605 (context by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
§ 2. Constructiv kan evenzeer voor de § 2. Constructiv peut aussi bénéficier de
verwezenlijking van zijn doelstelling voorzien in subventions et libéralités qui lui sont accordées
artikelen 14 en 15, verleende subsidies en giften pour la réalisation de son objet visé aux articles 14
aanvaarden. et 15.
Constructiv _ statuten_ 30.06.2016 Constructiv_statuts_30.06.2016 20/23
Titel V - Bedrag en inning van de Titre V - Montant et perception
bijdragen des cotisations
```

### constructiv-statutes-cao-2016 p-9038edb5d8182f1d4d83f28b (context by lk-a152829a-8c45-46fc-bb89-cc7000f202b0, lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 4. De statuten van het fonds voor Article 4. Les statuts du fonds de sécurité
bestaanszekerheid, "Fonds voor bestaanszekerheid d'existence, dénommé «Fonds de sécurité
van de werklieden uit het bouwbedrijf - fbz-fse d'existence des ouvriers de la construction - fbz-fse
Constructiv" genaamd, opgericht bij beslissing van Constructiv», institué par décision du 29 septembre
29 september 1960 van het Paritair Comité voor het 1960 de la Commission paritaire de la construction,
bouwbedrijf, algemeen verbindend verklaard bij rendue obligatoire par arrêté royal du 25 octobre
koninklijk besluit van 25 oktober 1960, zoals 1960, telle que modifiée par des décisions et
gewijzigd bij latere algemeen verbindend verklaarde conventions collectives de travail rendues obligatoires
beslissingen en collectieve arbeidsovereenkomsten, ultérieurement, sont modifiés et coordonnés tels qu'ils
worden gewijzigd en gecoördineerd zoals figurent à l'annexe 2 de la présente convention
opgenomen in bijlage 2 bij deze collectieve collective de travail.
arbeidsovereenkomst.
```

### constructiv-statutes-cao-2016 p-2fdfba92833b0ebbe21c9624 (cited by lk-a152829a-8c45-46fc-bb89-cc7000f202b0, lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 5. Deze collectieve arbeidsovereenkomst Article 5. La présente convention collective de travail
treedt in werking op 1 oktober 2016 en wordt entre en vigueur le 1er octobre 2016 et est conclue
gesloten voor onbepaalde duur. pour une durée indéterminée.
```

### constructiv-statutes-cao-2016 p-4f97826d90cc980fe9736584 (context by lk-a152829a-8c45-46fc-bb89-cc7000f202b0, lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 6. Deze collectieve arbeidsovereenkomst Article 6. La présente convention collective de travail
kan slechts opgezegd worden volgens de ne peut être dénoncée que selon les modalités
Constructiv _statuten_ 30.06.2016 Constructiv_statuts_30.06.2016 2/23
,,/
modaliteiten voorzien bij de initiële beslissing tot prévues par la décision initiale d'institution du fonds
oprichting van het fonds voor bestaanszekerheid de sécurité d'existence dénommé {( Fonds de
genaamd "Fonds voor bestaanszekerheid van de sécurité d'existence des ouvriers de la construction ».
werklieden uit het bouwbedrijf'.
***** *****
Constructiv_statuten_30.06.2016 Constructiv_statuts_30.06.2016 3/23
Bijlage 1 bij de CAO van 30 juni Annexe 1 à la CCT du 30 juin 2016
2016 houdende wijziging en portant modification et
coördinatie van de statuten van coordination des statuts du Fonds
het Fonds voor bestaanszekerheid de sécurité d'existence des
van de werklieden uit het ouvriers de la construction - fbz-
bouwbedrijf - fbz-fse Constructiv fse Constructiv dans Ie cadre de
in het kader van de integratie van l'intégration des fonds sectoriels
de sectorfondsen
```

### constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11 p-6ee9b98ca4e33f7e140a7fb4 (context by lk-a152829a-8c45-46fc-bb89-cc7000f202b0, lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
```

### constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11 p-ad41b42967da3c1081679444 (cited by lk-a152829a-8c45-46fc-bb89-cc7000f202b0, lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 30 juin 2016, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 30 juni 2016,
paritaire de la construction, relative à la modification et la coordination gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de
des statuts du ″Fonds de sécurité d’existence des ouvriers de la wijziging en de coördinatie van de statuten van het ″Fonds voor
construction - fbz-fse Constructiv″ dans le cadre de l’intégration des bestaanszekerheid van de werklieden uit het bouwbedrijf - fbz-fse
fonds sectoriels. Constructiv″ in het kader van de integratie van de sectorfondsen.
```

### constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11 p-dbcd90176cb96568fdda19c1 (context by lk-a152829a-8c45-46fc-bb89-cc7000f202b0, lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de Art. 2. De minister bevoegd voor Werk is belast met de uitvoering
l’exécution du présent arrêté. van dit besluit.
Donné à Bruxelles, le 11 août 2017. Gegeven te Brussel, 11 augustus 2017.
PHILIPPE FILIP
Par le Roi : Van Koningswege :
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
Note Nota
(1) Référence au Moniteur belge : (1) Verwijzing naar het Belgisch Staatsblad :
Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969. Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Annexe Bijlage
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
Convention collective de travail du 30 juin 2016 Collectieve arbeidsovereenkomst van 30 juni 2016
Modification et coordination des statuts du ″Fonds de sécurité d’exis- Wijziging en coördinatie van de statuten van het ″Fonds voor
tence des ouvriers de la construction - fbz-fse Constructiv″ dans le bestaanszekerheid van de werklieden uit het bouwbedrijf -
cadre de l’intégration des fonds sectoriels (Convention enregistrée le fbz-fse Constructiv″ in het kader van de integratie van de
10 août 2016 sous le numéro 134501/CO/124) sectorfondsen (Overeenkomst geregistreerd op 10 augustus 2016
onder het nummer 134501/CO/124)
```

### constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11 p-709f2f04ea5fa5326245041c (cited by lk-a152829a-8c45-46fc-bb89-cc7000f202b0, lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
MONITEUR BELGE — 07.09.2017 — BELGISCH STAATSBLAD 82473
SERVICE PUBLIC FEDERAL EMPLOI, FEDERALE OVERHEIDSDIENST WERKGELEGENHEID,
TRAVAIL ET CONCERTATION SOCIALE ARBEID EN SOCIAAL OVERLEG
[2017/200915] [2017/200915]
11 AOUT 2017. — Arrêté royal rendant obligatoire la convention 11 AUGUSTUS 2017. — Koninklijk besluit waarbij algemeen verbin-
collective de travail du 30 juin 2016, conclue au sein de la dend wordt verklaard de collectieve arbeidsovereenkomst van
Commission paritaire de la construction, relative à la modification 30 juni 2016, gesloten in het Paritair Comité voor het bouwbedrijf,
et la coordination des statuts du ″Fonds de sécurité d’existence des betreffende de wijziging en de coördinatie van de statuten van het
ouvriers de la construction - fbz-fse Constructiv″ dans le cadre de ″Fonds voor bestaanszekerheid van de werklieden uit het bouw-
l’intégration des fonds sectoriels (1) bedrijf - fbz-fse Constructiv″ in het kader van de integratie van de
sectorfondsen (1)
PHILIPPE, Roi des Belges, FILIP, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03 p-47214855143fd3676d202ff0 (context by lk-a152829a-8c45-46fc-bb89-cc7000f202b0, lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
3 DECEMBER 2026. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de statuten van het fonds voor bestaanszekerheid "Constructiv" (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03 p-b6560837f44889b97e619711 (cited by lk-a152829a-8c45-46fc-bb89-cc7000f202b0, lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de statuten van het fonds voor bestaanszekerheid "Constructiv".
```

### constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03 p-4e7c30784d3b74ed24b6d0ab (context by lk-a152829a-8c45-46fc-bb89-cc7000f202b0, lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 3 december 2026.
FILIP
Van Koningswege :
De Minister van Werk,
D. CLARINVAL
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 19 maart 2026
Wijziging van de statuten van het fonds voor bestaanszekerheid "Constructiv" (Overeenkomst geregistreerd op 8 mei 2026 onder het nummer 199672/CO/124)
```

### constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03 p-513fbebe137d3401f59a5072 (cited by lk-a152829a-8c45-46fc-bb89-cc7000f202b0, lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Belgisch Staatsblad
Inhoudstafel van 18 december 2026
Numac : 2026202652
2026202652
```

### constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03 p-6b5a167b51b51c7924a42bb4 (context by lk-a152829a-8c45-46fc-bb89-cc7000f202b0, lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2026 en wordt gesloten voor onbepaalde duur en kan slechts opgezegd worden volgens de modaliteiten voorzien bij de initiële beslissing tot oprichting van het fonds voor bestaanszekerheid.
Gezien om te worden gevoegd bij het koninklijk besluit van 3 december 2026.
De Minister van Werk,
D. CLARINVAL
Bijlage aan de collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de statuten van het fonds voor bestaanszekerheid "Constructiv"
```

### constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03 p-8ff9d35300c0a405aa66fdd8 (cited by lk-a152829a-8c45-46fc-bb89-cc7000f202b0, lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 1. Artikel 4, § 1 van de statuten van Constructiv wordt aangevuld met een punt 16° dat als volgt luidt :
"16° een aanvullende vergoeding ten voordele van de arbeiders in een landingsbaan."
Gezien om te worden gevoegd bij het koninklijk besluit van 3 december 2026.
De Minister van Werk,
D. CLARINVAL
```

### constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03 p-bcd089dfdbbc01f8287841ea (context by lk-a152829a-8c45-46fc-bb89-cc7000f202b0, lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2026-12-18&lg_txt=n&numac_search=2026202652 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 18 december 2026
Naar boven
Algemene informatie
Gebruiksvoorwaarden
Nuttige links
FOD Justitie
Openbaar Ministerie
Rechtbanken en Hoven
Hof van Cassatie
Copyright © 2024 Belgische Federale Overheidsdiensten
```

### constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03 p-90e1cd85c384c02939c518f5 (context by lk-a152829a-8c45-46fc-bb89-cc7000f202b0, lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel de statuten te wijzigen van het fonds voor bestaanszekerheid "Constructiv". Het voornoemde fonds voor bestaanszekerheid werd opgericht bij beslissing van 29 september 1960 van het Nationaal Paritair Comité voor het bouwbedrijf, algemeen verbindend verklaard bij koninklijk besluit van 25 oktober 1960. Zijn statuten werden het laatst gewijzigd en gecoördineerd bij de collectieve arbeidsovereenkomst van 30 juni 2016 tot wijziging en coördinatie van de statuten van het "Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf - fbz-fse Constructiv" in het kader van de integratie van de sectorfondsen (registratienummer : 134501/CO/124). Deze statuten worden nu gewijzigd zoals opgenomen als bijlage tot deze collectieve arbeidsovereenkomst.
```

### constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03 p-e1b32dab4b0c2f889f679ca8 (cited by lk-a152829a-8c45-46fc-bb89-cc7000f202b0, lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Art. 3. De als bijlage opgenomen wijziging treedt in werking op 1 januari 2026.
```

### pc124-cao-2026-10-15-flexi-jobs p-634b20584378e56a2efb9a54 (context by lk-a152829a-8c45-46fc-bb89-cc7000f202b0, lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Neerlegging-Dépôt: 15/10/2026
Regist.-Enregistr.: 05/11/2026
N°: 202768/CO/124
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
Collectieve arbeidsovereenkomst Convention collective de travail du
van 15 oktober 2026 15 octobre 2026
Flexi-jobs Flexi-jobs
Hoofdstuk 1 -Toepassingsgebied Chapitre 1er- Champ d'application
```

### pc124-cao-2026-10-15-flexi-jobs p-e14c380063eee24b2bc23893 (cited by lk-a152829a-8c45-46fc-bb89-cc7000f202b0, lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 1. Deze collectieve arbeidsovereen­ Article 1er. La présente convention collective de
komst is van toepassing op de werkgevers van de travail s'applique aux employeurs des
ondernemingen die onder het Paritair Comité entreprises ressortissant à la Commission
voor het Bouwbedrijf ressorteren en op de paritaire de la Construction et aux ouvriers qu'ils
arbeiders die zij tewerkstellen. occupent.
In deze collectieve arbeidsovereenkomst Dans cette convention collective de travail, on
verstaat men onder arbeiders: de arbeiders en entend par ouvrier : les ouvriers et les ouvrières.
arbeidsters.
Deze collectieve arbeidsovereenkomst is Cette convention collective de travail s'applique
eveneens van toepassing op de uitzendkrachten également aux intérimaires occupés chez une
tewerkgesteld bij een onderneming bedoeld in entreprise visée à l'alinéa 1er, et aux agences
het 1e lid, en op het uitzendkantoor dat hen ter d'intérim qui les mettent à disposition.
beschikking stelt.
```

### pc124-cao-2026-10-15-flexi-jobs p-2e2a59ea9e9e8f7313ec3eae (context by lk-a152829a-8c45-46fc-bb89-cc7000f202b0, lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 2. Deze collectieve arbeidsovereen­ Article 2. La présente convention collective de
komst heeft tot doel om de flexi-job travail a pour objectif de limiter l'occupation
tewerkstelling te beperken voor de dans le cadre de flexi-jobs pour les entreprises
ondernemingen die ressorteren onder het ressortissant à la Commission paritaire de la
Paritair Comité voor het Bouwbedrijf en stelt Construction et fixe à cet effet des critères
daartoe criteria van gedeeltelijke uitsluiting vast. d'exclusion partielle.
In overeenstemming met artikel2 van de wet van Conformément à l'article 2 de la loi du 16
16 november 2015 houdende diverse novembre 2015 portant des dispositions
bepalingen inzake sociale zaken, zoals gewijzigd diverses en matière sociale, telle que modifiée
door de wet van 28juni 2026 houdende diverse par la loi du 28 juin 2026 portant des dispositions
bepalingen inzake flexi-jobs, wordt een diverses en matière de flexi-jobs, une exclusion
(gedeeltelijke) uitsluiting in principe opgenomen (partielle) est en principe reprise dans un arrêté
in een koninklijk besluit. royal.
Indien, om welke reden ook, de in deze Si, pour quelque raison que ce soit, les critères
overeenkomst bepaalde criteria niet zouden prévus par la présente convention ne
voldoen om de gedeeltelijke uitsluiting op te permettaient pas de prévoir l'exclusion partielle
nemen in een in het vorig lid bedoeld koninklijk dans un arrêté royal visé à l'alinéa précédent,
besluit, belet dit niet dat de beperkingen cela n'empêcherait pas que les limitations
bepaald in deze overeenkomst van toepassing prévues par la présente convention soient
zijn en kunnen afgedwongen worden door de applicables et puissent être imposées par la
```

### pc124-cao-2026-10-15-flexi-jobs p-7fba6b603f381e55e7e74f7c (context by lk-a152829a-8c45-46fc-bb89-cc7000f202b0, lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 5. De arbeiders tewerkgesteld met een Article 5. Les ouvriers occupés sous contrat
flexi-job overeenkomst door een onderneming flexi-job par une entreprise visée à l'article 1er
bedoeld in artikel 1 zijn uitgesloten van de sont exclus de l'octroi de chèques-repas tel que
toekenning van maaltijdcheques zoals bepaald prévu dans la convention collective de travail du
in de collectieve arbeidsovereenkomst van 19 19 mars 2026 relative à l'octroi de chèques-
maart 2026 betreffende de toekenning van repas et à la suppression des écochèques
maaltijdcheques en de opheffing van sectorale sectoriels (numéro d'enregistrement : 199088/
ecocheques (registratienummer: 199088/00/ CO/1240000).
1240000).
```

### pc124-cao-2026-10-15-flexi-jobs p-aa28c3572e19e38f7dad0588 (cited by lk-a152829a-8c45-46fc-bb89-cc7000f202b0, lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 6. Voor de arbeiders tewerkgesteld met Article 6. Pour les ouvriers occupés sous
een flexi-job overeenkomst door een contrat flexi-job par une entreprise visée à
onderneming bedoeld in artikel 1 zijn de l'article 1er, les cotisations sectorielles de
sectorale bestaanszekerheidsbijdragen, sécurité d'existence, y compris les cotisations
inclusief de bijdragen voor getrouwheidszegels pour les timbres fidélité et les timbres
en weerverletzegels, niet verschuldigd. intempéries, ne sont pas dues.
De arbeiders tewerkgesteld met een flexi-job Les ouvriers occupés sous contrat flexi-job par
overeenkomst door een onderneming bedoeld in une entreprise visée à l'article 1er sont par
```

### pc124-cao-2026-10-15-flexi-jobs p-81adee40570179287ab541c3 (cited by lk-a152829a-8c45-46fc-bb89-cc7000f202b0, lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
artikel 1 zijn bijgevolg uitgesloten van alle conséquent exclus de tous les avantages
sectorale bestaanszekerheidsvoordelen. sectoriels de sécurité d'existence.
CAO flexi-jobs -15/10/2026 — CCT flexi-jobs - 4
```

### pc124-cao-2026-10-15-flexi-jobs p-b8fbfff853629a0e54116226 (context by lk-a152829a-8c45-46fc-bb89-cc7000f202b0, lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 7. In de ondernemingen met een Article 7. Dans les entreprises disposant d'une
syndicale afvaardiging, wordt deze afvaardiging délégation syndicale, cette délégation est
geïnformeerd over het inzetten van flexi-jobs in informée du recours aux flexi-jobs dans
de onderneming. l'entreprise.
Hoofdstuk 4 - Geldigheidsduur Chapitre 4- Durée de validité
```

### pc124-cao-2026-10-15-flexi-jobs p-43803c41e23c3814476710f5 (cited by lk-a152829a-8c45-46fc-bb89-cc7000f202b0, lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 8. Deze collectieve arbeidsovereen­ Article 8. Cette convention collective de travail
komst wordt gesloten voor een bepaalde duur. est conclue pour une durée déterminée. Elle
Ze treedt in werking op 1juli 2026 en verstrijkt op entre en vigueur le 1er juillet 2026 et expire le 30
30juni 2027. juin 2027.
Zij kan voor het verstrijken van de Elle peut toutefois être dénoncée par l'une des
geldigheidsduur evenwel door één der partijen parties avant l'expiration de sa durée de validité,
worden opgezegd met in achtneming van een moyennant le respect d'un délai de préavis d'un
opzeggingstermijn van één maand. De opzegging mois. La dénonciation est notifiée par lettre
wordt betekend bij aangetekend schrijven, recommandée adressée au Président de la
gericht aan de Voorzitter van het Paritair Comité Commission paritaire de la Construction.
voor het Bouwbedrijf.
De ondertekenende partijen evalueren uiterlijk Les parties signataires évaluent au plus tard au
in de maand mei 2027 de toepassing van deze cours du mois de mai 2027 l'application de cette
collectieve arbeidsovereenkomst met het oog convention collective de travail en vue de
op het sluiten van een nieuwe collectieve conclure une nouvelle convention collective de
arbeidsovereenkomst ten einde de in deze travail afin de confirmer, d'adapter ou de
overeenkomst bepaalde uitsluitingen te supprimer les exclusions prévues par la
bevestigen, aan te passen of op te heffen. présente convention.
Bij gebrek aan een nieuwe collectieve À défaut d'une nouvelle convention collective de
arbeidsovereenkomst komen de in deze travail, les exclusions prévues par la présente
```

### pc124-cao-2026-10-15-flexi-jobs p-f1240f4a203a0decb3b246ad (context by lk-a152829a-8c45-46fc-bb89-cc7000f202b0, lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
overeenkomst bepaalde uitsluitingen in elk convention cessent en tout état de cause de
gevalte vervallen. produire leurs effets.
```

### pc124-cao-2026-10-15-flexi-jobs p-e94e3231a2fd2049aec1685c (cited by lk-a152829a-8c45-46fc-bb89-cc7000f202b0, lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 9. Deze collectieve arbeidsovereen­ Article 9. La présente convention collective de
komst vervangt de collectieve arbeidsovereen­ travail remplace la convention collective de
komst van 16juli 2026 betreffende de flexi-jobs travail du 16 juillet 2026 relative aux flexi-jobs
(registratienummer: 201194/CO/1240000). (numéro d'enregistrement : 201194/CO/
1240000).
CAO flexi-jobs -15/10/2026 — CCT flexi-jobs - 5
```

### pc124-cao-2026-07-16-flexi-jobs p-21bf352c5b2fae000b3f8bb1 (context by lk-a152829a-8c45-46fc-bb89-cc7000f202b0, lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 5. De arbeiders tewerkgesteld met een Article 5. Les ouvriers occupés sous contrat
flexi-job overeenkomst door een onderneming flexi-job par une entreprise visée à l'article 1er
bedoeld in artikel 1 zijn uitgesloten van de sont exclus de l'octroi de chèques-repas tel que
toekenning van maaltijdcheques zoals bepaald prévu dans la convention collective de travail du
in de collectieve arbeidsovereenkomst van 19 19 mars 2026 relative à l'octroi de chèques-
maart 2026 betreffende de toekenning van repas et à la suppression des écochèques
maaltijdcheques en de opheffing van sectorale sectoriels (numéro d'enregistrement : 199088/
ecocheques (registratienummer: 199088/CO/ CO/1240000).
1240000).
```

### pc124-cao-2026-07-16-flexi-jobs p-d0887930aeafcb8e61b6de9f (cited by lk-a152829a-8c45-46fc-bb89-cc7000f202b0, lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 6. Voor de arbeiders tewerkgesteld met Article 6. Pour les ouvriers occupés sous
een flexi-job overeenkomst door een contrat flexi-job par une entreprise visée à
onderneming bedoeld in artikel 1 zijn de l'article 1er, les cotisations sectorielles de
sectorale bestaanszekerheidsbijdragen, sécurité d'existence, y compris les cotisations
inclusief de bijdragen voor getrouwheidszegels pour les timbres fidélité et les timbres
en weerverletzegels, niet verschuldigd. intempéries, ne sont pas dues.
CAO flexi-jobs -16/07/2026 - CCT flexi-jobs - 4
De arbeiders tewerkgesteld met een flexi-job Les ouvriers occupés sous contrat flexi-job par
overeenkomstdooreen ondernemingbedoeld in une entreprise visée à l'article 1er sont par
```

### pc124-cao-2026-07-16-flexi-jobs p-a039de929563cba248f2d3cd (context by lk-a152829a-8c45-46fc-bb89-cc7000f202b0, lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
artikel 1 zijn bijgevolg uitgesloten van aile conséquent exclus de tous les avantages
sectorale bestaanszekerheidsvoordelen. sectoriels de sécurité d'existence.
```

### rsz-fbz-table-2027-1 p-e5faa90d231c9c411bc0b653 (context by lk-a152829a-8c45-46fc-bb89-cc7000f202b0, lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
423 | Audiovisuele sector | Secteur audiovisuel | F.V./F.F. | 0.14000000000000001
430 | Dentaaltechniek | Technique dentaire | 0.5 | 0.5
Notariaat | Notaires | F.V. / F.F. | 2.48
434 - 435 | +
Sectoraal aanvullend pensioen | Pension sectorielle complémentaire | - | 6.5
530 | Makelarij en verzekeringsagentschappen | Entreprises de courtage et agences d'assurances | 0.62 | 0.62
561 | Sociaal Fonds podiumkunsten | Fonds social des arts scéniques | 0.2 | 0.2
Vlaamse Gemeenschap - commerciële werkgevers | Communauté flamande - employeurs commerciaux | + | +
Sectoraal aanvullend pensioen volledige bijdrage | Pension sectorielle complémentaire cotisation complète | 1, 50 | 1, 50
562 | Sociaal Fonds podiumkunsten | Fonds social des arts scéniques | 0.1 | 0.1
Vlaamse Gemeenschap | Communauté flamande | + | +
Sectoraal aanvullend pensioen volledige bijdrage | Pension sectorielle complémentaire cotisation complète | 1, 50 | 1, 50
597 | Ondernemingen voor buurtwerken of -diensten | Services ou travaux de proximité | 6.99 | 6.99
632 | Vlaamse huisvestingsmaatschappijen | Sociétés de logement social agréées de la Région Flamande | 0.16 | 0.16
662 | Podiumkunsten Franse Gemeenschap | Arts scéniques Communauté française | 0.1 | 0.1
NIEUW DIT KWARTAAL | TERUG | NOUVEAU CE TRIMESTRE | RETOUR
VOLGENDE | SUIVANT
FORFAITAIRE BIJDRAGE – BOUW | COTISATION FORFAITAIRE – CONSTRUCTION
WERKGEVERSCATEGORIEËN 024-026-044-054 | CATÉGORIE EMPLOYEURS 024-026-044-054
Het Paritair Comité voor de bouwsector (PC 124) voert vanaf het eerste kwartaal 2027 een nieuwe verlaagde forfaitaire bijdrage in. | La commission paritaire du secteur de la construction (CP 124) instaure une nouvelle cotisation forfaitaire réduite à partir du premier trimestre 2027.
```

### rsz-fbz-table-2027-1 p-e193ee9a801d2969ed8c7dda (cited by lk-a152829a-8c45-46fc-bb89-cc7000f202b0, lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45; excerpt; retrieve the complete passage with source.passages)

```text
Deze verlaagde forfaitaire bijdrage is van toepassing voor arbeiders die na 31 december 2026 in dienst getreden zijn en die in de 12 maanden voorafgaand aan de eerste indiensttreding bij de betrokken werkgever niet tewerkgesteld waren als arbeider ressorterend onder PC 124. | Cette cotisation forfaitaire réduite s'applique aux ouvriers entrés en service après le 31/12/2026 qui n'étaient pas occupés en tant qu'ouvriers relevant de la CP 124 dans les douze mois précédent la première entrée en service auprès de l'employeur concerné.
Om deze voorwaarde te controleren is een nieuwe controle tussen Dimona en DmfA ontwikkeld. Voor meer informatie hierover verwijzen we naar het tussentijds bericht in onze administratieve instructies | Une nouvelle mesure de contrôle a été développée entre la Dimona et la DmfA en vue de vérifier cette condition. Pour plus de renseignements à ce sujet, nous vous renvoyons à la communication intermédiaire de nos instructions administratives.
https://www.socialsecurity.be/employer/instructions/dmfa/nl/2026-3/intermediates#nieuwe-verlaagde-forfaitaire-bijdrage-bouwsector-20-10-2026 | https://www.socialsecurity.be/employer/instructions/dmfa/fr/2026-3/intermediates#nouvelle-cotisation-forfaitaire-reduite-dans-le-secteur-de-la-construction-20-10-2026
De verlaagde forfaitaire bijdrage is van toepassing in het kwartaal van de eerste indiensttreding bij de betrokken werkgever en in de 4 daaropvolgende kwartalen. Deze bijdrage is enkel van toepassing op tewerkstellingen binnen de werkgeverscategorieën 024, 026, 044 en 054 en niet op tewerkstellingen binnen de werkgeverscategorieën 224, 226, 244 en 254 van de uitzendsector. | La cotisation forfaitaire réduite s'applique au trimestre de la première entrée en service auprès de l’employeur concerné et au cours des 4 trimestres suivants. Cette cotisation s’applique exclusivement aux occupations relevant des catégories d’employeur 024, 026, 044 et 054, et pas aux occupations sous les catégories d’employeur 224, 226, 244 et 254 du secteur intérimaire.
In de DmfA wordt vanaf 2027/1 onder de bijdragecode 826 een type 3 voorzien. De nieuwe verlaagde forfaitaire bijdrage wordt niet geïnd voor leerlingen met werknemerskengetal 035, noch voor leerlingen die vanaf 1 januari van het jaar waarin ze 19 worden, aangegeven worden onder het werknemerskengetal 015 (met vermelding van type leerling). Deze forfaitaire bijdrage wordt niet geïnd voor de flexi werknemers. | À partir du 1er trimestre 2027, un type 3 sera prévu en DmfA sous le code cotisation 826. La nouvelle cotisation forfaitaire réduite n’est pas perçue pour les apprentis déclarés avec l’indice travailleur 035 ni pour les apprentis qui sont déclarés sous l’indice travailleur 015 à partir du 1er janvier de l’année au cours de laquelle ils atteignent 19 ans (avec indication du type d'apprenti). Cette cotisation forfaitaire n'est pas perçue pour les flexi-travailleurs.
De bestaande verlaagde forfaitaire bijdrage voor arbeiders -25 jaar die na 30 juni 2007 in dienst zijn getreden, wordt in alle werkgeverscategorieën (024/224/026/226/044/054/244/254) geleidelijk uitgefaseerd. Deze bijdrage geldt uitsluitend nog voor indiensttredingen tot uiterlijk 31 december 2026 en dit voor het kwartaal van indiensttreding bij de betrokken werkgever en de 7 daaropvolgende kwartalen. | La cotisation forfaitaire réduite existante pour les ouvriers de moins de 25 ans entrés en service après le 30/06/2007 est progressivement supprimée dans toutes les catégories d'employeurs (024/224/026/226/044/054/244/254). Cette cotisation ne reste valable que pour les entrées en service jusqu'au 31/12/2026, ce pour le trimestre d'entrée en service auprès de l'employeur concerné et au cours des 7 trimestres suivants.
De forfaitaire en procentuele bestaanszekerheidsbijdragen worden niet geïnd voor de flexi werknemers. (CAO van 16 juli 2026) | Les cotisations de sécurité d'existence forfaitaires et exprimées en pourcentage ne sont pas perçues pour les flexi-travailleurs (CCT du 16 juillet 2026).
BIJDRAGE BESTAANSZEKERHEID – COMMERCIËLE NEDERLANDSTALIGE WERKGEVERS PODIUMKUNSTEN | COTISATION DE SÉCURITÉ D'EXISTENCE – EMPLOYEURS COMMERCIAUX NEÉRLANDOPHONE
WERKGEVERSCATEGORIE 561 | CATÉGORIE EMPLOYEUR 561
Vanaf het eerste kwartaal 2027 wordt de RSZ belast met een extra inning voor de Nederlandstalige commerciële werkgevers van de podiumkunsten (PC 304). Deze bijdrage komt bovenop de reeds bestaande bijdragen binnen de sector. | À partir du premier trimestre 2027, l'ONSS sera chargé d'assurer une perception supplémentaire à l'encontre des employeurs commerciaux néerlandophones des arts de la scène (CP 304). Cette cotisation s'ajoute aux cotisations existantes dans le secteur.
Om de commerciële werkgevers van de podiumkunsten te kunnen onderscheiden van de andere werkgevers binnen de sector is een nieuwe werkgeverscategorie “561” gecreëerd. Het sociaal Fonds voor de Podiumkunsten van de Vlaamse Gemeenschap is de authentieke bron om de lijst van werkgevers samen te stellen. | Une nouvelle catégorie d'employeurs « 561 » a été créée afin de distinguer les employeurs commerciaux des arts de la scène des autres employeurs du secteur. Le sociaal Fonds voor de Podiumkunsten van de Vlaamse Gemeenschap fait office de source authentique en vue de constituer la liste des employeurs.
In de DmfA worden vanaf het eerste kwartaal 20
[... 2333 characters after]
```

### rsz-fbz-table-2027-1 p-b23d576641723cb8ce5c2895 (context by lk-a152829a-8c45-46fc-bb89-cc7000f202b0, lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Vanaf 1 juli 2026 is het systeem van flexi-jobs uitgebreid naar de gehele private en publieke sector, rekening houdend met de regels voor de toegang tot beschermde beroepen (Wet van 28 juni 2026 houdende diverse bepalingen inzake flexi-jobs BS 2 juli 2026). | À partir du premier juillet 2026, le système des flexi-jobs sera étendu à l'ensemble des secteurs privé et public, en tenant compte des règles pour l'accès aux professions protégées (loi du 28 juin 2026 portant dispositions diverses concernant les flexi-jobs MB 2 juillet 2026).
De RSZ zal op vraag van de sector papier- en kartonbewerking (PC 136 en PC 222) vanaf het eerste kwartaal 2027 de bestaanszekerheidsbijdrage innen voor de flexi werknemers. | À la demande du secteur de la transformation du papier et du carton (CP 136 et CP 222), l'ONSS percevra, à partir du premier trimestre 2027, la cotisation de sécurité d'existence pour les travailleurs flexi.
Op de DmfA zal voor het werknemerskengetal 050 (arbeiders) de bestaanszekerheidsbijdrage onder bijdragecode “820” en voor het werknemerskengetal 450 (bedienden) de bestaanszekerheidsbijdrage onder de bijdragecode “830” verschuldigd zijn. | Dans le DmfA, la cotisation de sécurité d'existence sera due sous le code de cotisation « 820 » pour le code de travailleur 050 (ouvriers) et sous le code de cotisation « 830 » pour le code de travailleur 450 (employés).
De bijdrage voor de flexi werknemers zal berekend worden op alle brutolonen aan 100% aangegeven onder de looncodes 22 en 23. | La cotisation pour les travailleurs flexi sera calculée sur tous les salaires brut déclarés à 100% sous les codes de rémunération 22 et 23.
GEWIJZIGDE BIJDRAGEN | TERUG | COTISATIONS MODIFIEES | RETOUR
Met onderstaande tabel worden enkel de werkgeverscategorieën weergegeven waarvoor wijzigingen optreden. Onder de werkgeverscategorie bevindt zich een cijfer dat aangeeft of de bijdragen van toepassing zijn op handarbeiders (1), bedienden (2) of beiden (3). | Le tableau ci-dessous reprend uniquement les catégories d'employeurs pour lesquelles des modifications ont été apportées. Sous la catégorie employeur se trouve un chiffre qui indique si les cotisations sont d'application pour: les ouvriers (1), les employés (2) ou les deux (3).
S.F. = Sociaal Fonds van het Aanvullend Nationaal Paritair Comité voor de bedienden (PC 200) | F.S. = Fonds Social de la Commission paritaire nationale auxilliaire pour les employés (CP 200)
S.F. 201 = Sociaal Fonds voor de Zelfstandige Kleinhandel (PC 201) | F.S. 201 = Fonds Social pour le Commerce de détail indépendant (CP 201)
F.V. ARB. = Fonds voor de vorming van de arbeiders in het aanvullend paritair comité van de werklieden (PC 100) | F.F. OUV = Fonds pour la formation des ouvriers dans la commission paritaire auxilliaire des ouvriers (CP 100)
Werkgeverscategorie | 024 | Catégorie employeur | 024
Arbeiders/Bedienden | Ouvriers/Employés
ff x µ (c) | Basis 20+ | Basis 20- | ff x µ (c) nw intreder | ff x µ (c) [-25] | ff x µ (c) | Base 20+ | Base 20- | ff x µ (c) nouv entrée | ff x µ (c) [-25]
S.F. / S.F. 201 | F.S. / F.S. 201
F.V. | F.F.
vierde kwartaal 2026 | 644 | 0.13270000000000001 | 0.1477 | - | 444 | 4° trimestre 2026 | 644 | 0.13270000000000001 | 0.1477 | - | 444
eerste kwartaal 2027 | 644 | 0.13270000000000001 | 0.1477 | 384 | 444 | 1° trimestre 2027 | 644 | 0.13270000000000001 | 0.1477 | 384 | 444
Werkgeverscategorie | 026 | Catégorie employeur | 026
Arbeiders/Bedienden | Ouvriers/Employés
ff x µ (c) | Basis 20+ | Basis 20- | ff x µ (c) nw intreder | ff x µ (c) [-25] | ff x µ (c) | Base 20+ | Base 20- | ff x µ (c) nouv entrée | ff x µ (c) [-25]
S.F. / S.F. 201 | F.S. / F.S. 201
```

### constructiv-statutes-cao-2016 p-cb8c96eaf2c2fdf5a73fa4d2 (context by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 29. Het bedrag van de bijdragen die de bij Article 29. Le montant des cotisations dues à
```

### constructiv-statutes-cao-2016 p-fd789a0d37a62ef7fddcb624 (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
artikel 27 beoogde werkgevers aan Constructiv Constructiv par les employeurs visés à l'article 14,
verschuldigd zijn, wordt vastgesteld bij een bij est fixé par convention collective de travail, rendue
koninklijk besluit algemeen verbindend verklaarde obligatoire par arrêté royal.
collectieve arbeidsovereenkomsten. II s'agit du montant:
Het gaat om het bedrag van:
iade bijdrage ter financiering van de bij artikel 4 § iOdes cotisations servant au financement des
t, 9 bedoelde voordelen;
0
avantages visés à l'article 4 § t, 9 0
;
2 de bijdragen ter financiering van het bij artikel 4
0
2 des cotisations servant au financement de
0
§ t, 8 bedoelde voordeel;
0
l'avantage visé à l'article 4 § t, 8 0
;
3 de bijdrage ter financiering van het bij artikel 4 §
0
```

### constructiv-statutes-cao-2016 p-2a871ff6d1e2bc50489419c8 (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
3 des cotisations servant au financement de
0
i, 10 bedoelde voordeel;
0
l'avantage visé à l'article 4 § 'l, 10 0
;
4a de bijdrage ter financiering van de bij artikel 4 § 4 des cotisations servant au financement de
0
t, 15 bedoelde voordelen;
0
l'intervention visée à l'article 4 § t, 15 0
;
50 de bijdrage ter financiering van het bij artikel 4 § 50 des cotisations servant au financement des
3, 3 bedoelde tegemoetkoming;
0
avantages visés à l'article 4 § 3, 3 0
;
6 de forfaitaire bijdrage ter financiering van de
0
6 de la cotisation forfaitaire servant au
```

### constructiv-statutes-cao-2016 p-a87b4e59f736235def3aa39f (context by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
0
andere bij artikel 4 § i, § 2 en § 3 bedoelde financement des autres avantages et
voordelen en tegemoetkomingen. interventions visés à l'article 4 § t, § 2 en § 3.
```

### pc124-cao-2026-05-07-subsistence-fund-quarterly-contribution p-bd6e71ea3892b096e1166bd2 (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Neerlegging-Dépôt: 20/05/2026
' Regist.-Enregistr.: 11/06/2026
N°: 200169/CO/124
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
Collectieve arbeidsovereenkomst Convention collective de travail
van 7 mei 2026 du 7 mai 2026
Vaststelling van het Fixation du montant trimestriel de
kwartaalbedragvan de forfaitaire la cotisation forfaitaire due au
bijdrage aan het fonds voor fonds de sécurité d’existence
bestaanszekerheid Constructiv Constructiv
Hoofdstukl -Toepassingsgebied Chapitre 1er-Champ d'application
```

### pc124-cao-2026-05-07-subsistence-fund-quarterly-contribution p-47fd283ef72a6d1286e832cb (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 1. Deze collectieve arbeidsovereen­ Article 1er. La présente convention collective de
komst is van toepassing op de werkgevers van de travail est applicable aux employeurs des
ondernemingen die onder het Paritair Comité entreprises ressortissant à la Commission
voor het Bouwbedrijf ressorteren en op de paritaire de la Construction et aux ouvriers qu'ils
arbeiders die zij tewerkstellen, alsook op de occupent, ainsi qu'aux agences d'intérim pour
uitzendkantoren voor de arbeiders die zij ter les ouvriers qu’elles mettent à la disposition des
beschikking stellen van de werkgevers die onder employeurs qui ressortissent à la Commission
het Paritair Comité voor het Bouwbedrijf paritaire de la Construction.
ressorteren.
Onder “arbeiders’ wordt verstaan de arbeiders L'on entend par "ouvriers", les ouvriers et les
en de arbeidsters. ouvrières.
Ze stelt, in uitvoering van artikel 4 van de Elle fixe, en exécution de l’article 4 de la
collectieve arbeidsovereenkomst van 3 juni convention collective de travail du 3 juin 2004
2004 tôt vaststelling van de forfaitaire bijdrage fixant la cotisation forfaitaire due au fonds de
aan het fonds voor bestaanszekerheid Con­ sécurité d'existence Constructiv (numéro
structiv (registratienummer: 72150/CO/124), d’enregistrement: 72150/CO/124), le montant
het kwartaalbedrag vast van de forfaitaire trimestriel de la cotisation forfaitaire pour le 3ième
bijdrage voor het 3e kwartaal van 2026. trimestre de 2026.
Hoofdstuk 2 - Vaststelling bedrag Chapitre 2 - Fixation du taux de la
forfaitaire bijdrage cotisation forfaitaire
```

### pc124-cao-2026-05-07-subsistence-fund-quarterly-contribution p-e6e090a2fe34a6d408c84186 (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 2. Het kwartaalbedrag van de forfaitaire Article 2. Le montant trimestriel de la cotisation
bijdrage is voor het 3e kwartaal van 2026 forfaitaire pour le 3ième trimestre de 2026 est fixé
vastgesteld op: à:
Categorie A B C D Catégorie
Kengetal-bouw 024 / 224 054 / 254 044 / 244 026 / 226 Indice-construction
644,00 633,00 633,00 553,00
3e kwartaal 2026 3ième trimestre 2026
EUR EUR EUR EUR
Forfaitaire bijdrage trim 3 2026- CAO - 07.05.2026 - CCT - Cotisation forfaitaire trim. 3 2026 -1
```

### pc124-cao-2026-05-07-subsistence-fund-quarterly-contribution p-18c4f2daec81123e2e6acfac (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 3. In afwijking op artikel 2 gelden de Article 3. Par dérogation à l'article 2, les
volgende bedragen voor de arbeiders die na 30 montants suivants sont d'application pour les
juni 2007 in dienst getreden zijn en die op het ouvriers engagés après le 30 juin 2007 et qui, au
ogenblik van de eerste indiensttreding bij de moment du premier engagement chez
betrokken werkgever de leeftijd van 25 jaar nog l'employeur concerné, n'ont pas encore atteint
niet hebben bereikt: l'âge de 25 ans:
Categorie A B C D Catégorie
Kengetal-bouw 024 / 224 054 / 254 044 / 244 026 / 226 Indice-construction
444,00 433,00 433,00 353,00
3e kwartaal 2026 3ième trimestre 2026
EUR EUR EUR EUR
De bedragen vermeld in dit artikel zijn enkel van Les montants mentionnés au présent article
toepassing in het kwartaal van de eerste sont uniquement d'application pour le trimestre
indiensttreding bij de betrokken werkgever en de du premier engagement chez l'employeur
daaropvolgende 7 kwartalen. Daarna gelden de concerné et les 7 trimestres qui suivent. Ensuite
bedragen vermeld in artikel 2. les montants mentionnés à l'article 2 sont
d'application.
Hoofdstuk 3 - Geldigheidsduur Chapitre 3 - Durée de validité
```

### pc124-cao-2026-05-07-subsistence-fund-quarterly-contribution p-61ed627d52f6cd5d0651970d (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 4. Deze collectieve arbeidsovereen- Article 4. La présente convention collective de
komst is gesloten voor een bepaalde duur. Ze travail est conclue pour une durée déterminée.
treedt in werking op 1 juli 2026 en houdt op van Elle entre en vigueur le 1er juillet 2026 et expire le
kracht te zijn op 30 september 2026. 30 septembre 2026.
Forfaitaire bijdrage trim 3 2026- CAO - 07.05.2026 - CCT - Cotisation forfaitaire trim. 3 2026 - 2
```

### constructiv-statutes-cao-2016 p-684397030b681d19795b0ccb (context by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
vakantiegeld van de arbeiders, conform de wetten conformément aux lois relatives aux vacances
in verband met de jaarlijkse vakantie van de annuelles des travailleurs salariés.
loontrekkenden.
```

### constructiv-statutes-cao-2016 p-e5a147b874f611703a4082a7 (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
§ 2. De inning en de invordering van de bijdrage § 2. La perception et le recouvrement de la
bedoeld in artikel 29, 6 wordt verricht volgens de
0
cotisation visée à l'article 29, 6 est effectuée selon
0
modaliteiten vastgesteld bij een bij koninklijk besluit les modalités fixées par une convention collective
algemeen verbindend verklaarde collectieve de travail rendue obligatoire par arrêté royal fixant
arbeidsovereenkomst tot vaststelling van de la cotisation forfaitaire due au Fonds de sécurité
Constructiv _ statuten_ 30.06.2016 Constructiv_statuts_30.06.2016 21/23
forfaitaire bijdrage aan het Fonds voor d'existence des ouvriers de la construction.
bestaanszekerheid van de werklieden uit het
bouwbedrijf.
```

### constructiv-statutes-cao-2016 p-6a63f2ab013b8268ceac5ef5 (context by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 33. De inning en de invordering van de Article 33. La perception et le recouvrement des
bijdragen bedoeld in artikel 29, 1 worden door de
0
cotisations visées à l'article 29, 1 sont effectuées
0
bij artikel 12 beoogde instelling verricht voor par l'organisme visé à l'article 12 pour le compte de
rekening van Constructiv, volgens de modaliteiten Constructiv, selon les modalités fixées par une
vastgesteld bij een afzonderlijke, bij koninklijk convention collective de travail, rendue obligatoire
besluit algemeen verbindend verklaarde collectieve par arrêté royal.
arbeidsovereenkomst.
```

### pc124-cao-2026-07-02-constructiv-quarterly-contribution p-d40e8a15300180b0b00efc1b (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Neerlegging-Dépôt: 09/07/2026
Regist-Enregistr.: 16/07/2026
N°: 200905/CO/124
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
Collectieve arbeidsovereenkomst Convention collective de travail
van 2 juli 2026 du 2 juillet 2026
Vaststelling van het Fixation du montant trimestriel de
kwartaalbedrag van de forfaitaire la cotisation forfaitaire due au
bijdrage aan het fonds voor fonds de sécurité d’existence
bestaanszekerheid Constructiv Constructiv
Hoofdstuk 1 - Toepassingsgebied Chapitre 1er- Champ d'application
```

### pc124-cao-2026-07-02-constructiv-quarterly-contribution p-a356c9a92c141a3ac4a71af0 (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 1. Deze collectieve arbeidsovereen­ Article 1er. La présente convention collective de
komst is van toepassing op de werkgevers van de travail est applicable aux employeurs des
ondernemingen die onder het Paritair Comité entreprises ressortissant à la Commission
voor het Bouwbedrijf ressorteren en op de paritaire de la Construction et aux ouvriers qu'ils
arbeiders die zij tewerkstellen, alsook op de occupent, ainsi qu'aux agences d'intérim pour
uitzendkantoren voor de arbeiders die zij ter les ouvriers qu’elles mettent à la disposition des
beschikking stellen van de werkgevers die onder employeurs qui ressortissent à la Commission
het Paritair Comité voor het Bouwbedrijf paritaire de la Construction.
ressorteren.
Onder “arbeiders’ wordt verstaan de arbeiders L'on entend par "ouvriers", les ouvriers et les
en de arbeidsters. ouvrières.
Ze stelt, in uitvoering van artikel 4 van de Elle fixe, en exécution de l’article 4 de la
collectieve arbeidsovereenkomst van 3 juni convention collective de travail du 3 juin 2004
2004 tôt vaststelling van de forfaitaire bijdrage fixant la cotisation forfaitaire due au fonds de
aan het fonds voor bestaanszekerheid Con­ sécurité d'existence Constructiv (numéro
structiv (registratienummer: 72150/CO/124), d’enregistrement: 72150/CO/124), le montant
het kwartaalbedrag vast van de forfaitaire trimestriel de la cotisation forfaitaire pour le 4ième
bijdrage voor het 4e kwartaal van 2026. trimestre de 2026.
Hoofdstuk 2 - Vaststelling bedrag Chapitre 2 - Fixation du taux de la
forfaitaire bijdrage cotisation forfaitaire
```

### pc124-cao-2026-07-02-constructiv-quarterly-contribution p-9ff6ca824a03ef8812c10586 (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 2. Het kwartaalbedrag van de forfaitaire Article 2. Le montant trimestriel de la cotisation
bijdrage is voor het 4e kwartaal van 2026 forfaitaire pour le 4ième trimestre de 2026 est fixé
vastgesteld op: à:
Categorie A B C D Catégorie
Kengetal-bouw 024 / 224 054 / 254 044 / 244 026 / 226 Indice-construction
644,00 633,00 633,00 553,00
4e kwartaal 2026 4ième trimestre 2026
EUR EUR EUR EUR
Forfaitaire bijdrage trim 4 2026- CAO - 02.07.2026 - CCT - Cotisation forfaitaire trim. 4 2026 -1
```

### pc124-cao-2026-07-02-constructiv-quarterly-contribution p-10a9a851e82505ae44d8c3c3 (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 3. In afwijking op artikel 2 gelden de Article 3. Par dérogation à l'article 2, les
volgende bedragen voor de arbeiders die na 30 montants suivants sont d'application pour les
juni 2007 in dienst getreden zijn en die op het ouvriers engagés après le 30 juin 2007 et qui, au
ogenblik van de eerste indiensttreding bij de moment du premier engagement chez
betrokken werkgever de leeftijd van 25 jaar nog l'employeur concerné, n'ont pas encore atteint
niet hebben bereikt: l'âge de 25 ans:
Categorie A B C D Catégorie
Kengetal-bouw 024 / 224 054 / 254 044 / 244 026 / 226 Indice-construction
444,00 433,00 433,00 353,00
4e kwartaal 2026 4ième trimestre 2026
EUR EUR EUR EUR
De bedragen vermeld in dit artikel zijn enkel van Les montants mentionnés au présent article
toepassing in het kwartaal van de eerste sont uniquement d'application pour le trimestre
indiensttreding bij de betrokken werkgever en de du premier engagement chez l'employeur
daaropvolgende 7 kwartalen. Daarna gelden de concerné et les 7 trimestres qui suivent. Ensuite
bedragen vermeld in artikel 2. les montants mentionnés à l'article 2 sont
d'application.
Hoofdstuk 3 - Geldigheidsduur Chapitre 3 - Durée de validité
```

### pc124-cao-2026-07-02-constructiv-quarterly-contribution p-6068a94df33a27ffa5b1bbd4 (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 4. Deze collectieve arbeidsovereen- Article 4. La présente convention collective de
komst is gesloten voor een bepaalde duur. Ze travail est conclue pour une durée déterminée.
treedt in werking op 1 oktober 2026 en houdt op Elle entre en vigueur le 1er octobre 2026 et expire
van kracht te zijn op 31 december 2026. Le 31 décembre 2026.
Forfaitaire bijdrage trim 4 2026- CAO - 02.07.2026 - CCT - Cotisation forfaitaire trim. 4 2026 - 2
```

### pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment p-38a56466fc65fbb00296653d (context by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
van 2018. trimestres de 2018.
Hoofdstuk 2 - Wijziging basiscao forfait Chapitre 2 - Modification de la CGT de
van 3 juni 2004 base du forfait du 3 juin 2004
```

### pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment p-0233d0f860b963e638b68827 (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 2. Artikel 3, 2e lid, van de voormelde cao Article 2. L'article 3, alinéa 2 de la CCT du 3 juin
van 3 juni 2004 wordt vervangen door de volgende 2004 précitée, est remplacé par la disposition
bepaling: suivante:
"In afwijking echter op de bepalingen van het "Toutefois, par dérogation aux dispositions de
Forfaitaire bijdrage Constructiv- CAO -12/10/2017 - CCT - Cotisation forfaitaire Constructiv-1
voormelde artikel 2, 2° van het KB van 16 mei l'article 2, 2° de l'AR du 16 mai 2003 précité, les
2003, worden voor de berekening van de forfaitaire formules pour le calcul de la fraction des
bijdrage de formules voor de berekening van de prestations IJ sont, pour le calcul de la cotisation
prestatiebreuk IJ als volgt aangepast: forfaitaire, adaptées comme suit:
Voor de tewerkstellingen die uitsluitend in Pour les occupations qui sont exclusivement
dagen worden aangegeven, wordt de factor 'X' déclarées en jours, le facteur 'X' de la formule
in de formule voor de berekening van de pour le calcul de la fraction des prestations IJ,
prestatiebreuk IJ verhoogd met alle andere est augmenté de tous les autres jours déclarés
dagen aangegeven als prestatiegegeven in de comme données relatives aux prestations dans
DmfA, met inbegrip van de dagen gedekt door la DmfA, y compris les jours couverts par une
een verbrekingsvergoeding, maar met indemnité de rupture, mais à l'exception des
uitzondering van de dagen die in jours déclarés, conformément à la codification
overeenstemming met de codificatie van de des données de temps de travail, sous les
arbeidstijdgegevens worden aangegeven codes 10 \
(rémunération garantie 2e semaine
```

### pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment p-997f6c83a77691569a1ea9dd (context by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
onder de codes 10 (gewaarborgd loon 2e week et autres), 11 (incapacité de travail avec
e.a.), 11 (arbeidsongeschiktheid met aanvul- complément ou avance conformément à la
ling of voorschot overeenkomstig de CAO CCT 12bis/13bis), 50 (maladie), 51 (protection
. 12bis/13bis), 50 (ziekte), 51 (moederschaps- de la maternité), 53 (congé prophylactique), 60
bescherming), 5.3 (profylactisch verlof), 60 (accident du travail) et 61 (maladie
(arbeidsongeval) en 61 (beroepsziekte); professionnelle);
Voor de tewerkstellingen die in dagen en uren Pour les occupations qui sont déclarées en
worden aangegeven, wordt de factor 'Z' in de jours et en heures, le facteur 'Z' de la formule
formule voor de berekening van de pour le calcul de la fraction des prestations IJ,
prestatiebreuk IJ verhoogd met alle andere est augmenté de toutes les autres heures
uren aangegeven als prestatiegegeven in de déclarées comme données relatives aux
DmfA, met inbegrip van de uren gedekt door prestations dans la DmfA, y compris les
een verbrekingsvergoeding, maar met heures couvertes par une indemnité de
uitzondering van de uren die in rupture, mais à l'exception des heures
overeenstemming met de codificatie van de déclarées, conformément à la codification des
arbeidstijdgegevens worden aangegeven données de temps de travail, sous les codes
onder de codes 10 (gewaarborgd loon 2e week 10 (rémunération garantie 2e semaine et
e.a.), 11 (arbeidsongeschiktheid met aanvul- autres), 11 (incapacité de travail avec
ling of voorschot overeenkomstig de CAO complément ou avance conformément à la
12bis/13bis), 50 (ziekte), 51 (moederschaps- CCT 12bis/13bis), 50 (maladie), 51 (protection
```

### pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment p-605b714affdd3ccb5f8e105a (context by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Hoofdstuk 4 - Geldigheidsduur Chapitre 4 - Durée de validité
```

### pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment p-372f921645dd7555416b39d1 (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 5. Met uitzondering van de bepalingen van Article 5. A l'exception des dispositions du
hoofdstuk 3, wordt deze cao gesloten voor een chapitre 3, la présente CCT est conclue pour une
onbepaalde duur en treedt in werking op 1 januari . durée indéterminée et entre en vigueur le t'"
2017. Ze heeft dezelfde opzeggingsmodaliteiten janvier 2017. Elle a des modalités de préavis
als de cao die ze wijzigt. identiques à la CCT qu'elle modifie.
De bepalingen van hoofdstuk 3 treden in werking Les dispositions du chapitre 3 entrent en vigueur le
op 1 januari 2018 en houden op van kracht te zijn t" janvier 2018 et expirent le 31 décembre 2018.
op 31 december 2018.
Forfaitaire bijdrage Constructiv - CAO -12/10/2017 - CCT - Cotisation forfaitaire Constructiv- 3
```

### pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment-binding-royal-decree-2018-06-27 p-4b9072ab2add3a4118dd8be5 (context by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van de Minister van Werk, Sur la proposition du Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment-binding-royal-decree-2018-06-27 p-3888a896ddacec7966480d4b (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bij- Article 1er. Est rendue obligatoire la convention collective de travail
lage overgenomen collectieve arbeidsovereenkomst van 12 okto- du 12 octobre 2017, reprise en annexe, conclue au sein de la
ber 2017, gesloten in het Paritair Comité voor het bouwbedrijf, tot Commission paritaire de la construction, fixant la cotisation forfaitaire
vaststelling van de forfaitaire bijdrage aan het ″Fonds voor bestaans- due au ″Fonds de sécurité d’existence des ouvriers de la construction″
zekerheid van de werklieden uit het bouwbedrijf″ en tot vaststelling et fixant le montant trimestriel de cette cotisation forfaitaire.
van het kwartaalbedrag van die forfaitaire bijdrage.
BELGISCH STAATSBLAD — 27.07.2018 — MONITEUR BELGE 59507
```

### pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment-binding-royal-decree-2018-06-27 p-6387241a269c4787a409ddcc (context by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de
van dit besluit. l’exécution du présent arrêté.
Gegeven te Brussel, 27 juni 2018. Donné à Bruxelles, le 27 juin 2018.
FILIP PHILIPPE
Van Koningswege : Par le Roi :
De Minister van Werk, Le Ministre de l’Emploi,
K. PEETERS K. PEETERS
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 12 oktober 2017 Convention collective de travail du 12 octobre 2017
Vaststelling van de forfaitaire bijdrage aan het ″Fonds voor bestaans- Fixation de la cotisation forfaitaire due au ″Fonds de sécurité d’exis-
zekerheid van de werklieden uit het bouwbedrijf″ en vaststelling van tence des ouvriers de la construction″ et fixation du montant
het kwartaalbedrag van die forfaitaire bijdrage (Overeenkomst trimestriel de cette cotisation forfaitaire (Convention enregistrée le
geregistreerd op 24 november 2017 onder het nummer 24 novembre 2017 sous le numéro 142822/CO/124)
142822/CO/124)
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
er
```

### pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05 p-1c03b2465496a3f867e6b7fd (context by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op Article 1er. La présente convention collective de travail est applicable
de ondernemingen die onder het Paritair Comité voor het bouwbedrijf aux employeurs des entreprises ressortissant à la Commission paritaire
ressorteren en op de arbeiders die zij tewerkstellen, alsook op de de la construction et aux ouvriers qu’ils occupent, ainsi qu’aux agences
uitzendkantoren voor de arbeiders die zij ter beschikking stellen van de d’intérim qui mettent des intérimaires à la disposition des entreprises
bouwbedrijven. de construction.
Ze heeft tot doel de berekeningswijze van de forfaitaire bijdrage, Elle a pour but de modifier le mode de calcul de la cotisation
bepaald in artikel 3 van de collectieve arbeidsovereenkomst van forfaitaire, défini par l’article 3 de la convention collective de travail du
3 juni 2004 tot vaststelling van de forfaitaire bijdrage aan het ″Fonds 3 juin 2004 fixant la cotisation forfaitaire due au ″Fonds de sécurité
voor bestaanszekerheid van de werklieden uit het bouwbedrijf″ te d’existence des ouvriers de la construction″.
wijzigen.
Ze stelt eveneens in uitvoering van artikel 4 van vermelde collectieve Elle fixe également, en exécution de l’article 4 de la convention
arbeidsovereenkomst van 3 juni 2004, het kwartaalbedrag vast van de collective de travail du 3 juin 2004 précitée, le montant trimestriel de la
forfaitaire bijdrage aan het ″Fonds voor bestaanszekerheid van de cotisation forfaitaire due au ″Fonds de sécurité d’existence des ouvriers
werklieden uit het bouwbedrijf″ voor het 2e, 3e, en 4e kwartaal de la construction″ pour les 2e, 3e et 4e trimestres de 2006.
van 2006.
```

### pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05 p-54a45c9dc22841b49021946f (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Art. 2. Artikel 3 van de collectieve arbeidsovereenkomst van Art. 2. L’article 3 de la convention collective de travail du 3 juin 2004
3 juni 2004 tot vaststelling van de forfaitaire bijdrage aan het ″Fonds fixant la cotisation forfaitaire due au ″Fonds de sécurité d’existence des
voor bestaanszekerheid van de werklieden uit het bouwbedrijf″ wordt ouvriers de la construction″ est remplacé par les dispositions suivantes :
vervangen door de volgende bepalingen :
″De verschuldigde bijdrage wordt voor het geheel van de tewerk- ″La cotisation due est calculée pour l’ensemble des occupations, au
stellingen, in de zin van artikel 2, 1o, van het koninklijk besluit van sens de l’article 2, 1o, de l’arrêté royal du 16 mai 2003 pris en exécution
16 mei 2003 tot uitvoering van hoofdstuk VII van titel IV van de du chapitre VII du titre IV de la loi-programme du 24 décembre 2002 (I),
programmawet van 24 november 2002 (I), betreffende de harmonise- visant à harmoniser et à simplifier les régimes de réductions de
ring en vereenvoudiging van de regelingen inzake verminderingen van cotisations de sécurité sociale, dont la catégorie d’employeur est égale
de sociale zekerheidsbijdragen, waarvoor de werkgeverscategorie à 024, 026, 044, 054, 224, 226, 244 ou 254 et à l’exception des occupations
gelijk is aan 024, 026, 044, 054, 224, 226, 244 of 254 en met uitzondering pour lesquelles la caractéristique ″type de contrat d’apprentissage″
van de tewerkstellingen waarvoor het kenmerk ″type leercontract″ is est mentionnée, comme suit :
aangeduid, als volgt berekend :
F x u (c) F x u (c)
waarbij : dont :
- F = het kwartaalbedrag van de forfaitaire bijdrage bedoeld in - F = le montant trimestriel de la cotisation forfaitaire, visé à l’article 4
```

### pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05 p-afa9a84d7aecffce3f4adb75 (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
artikel 4 van deze overeenkomst; de la présente convention;
- u = de prestatiebreuk bedoeld in artikel 2, 2o, van het koninklijk - u = la fraction des prestations visée à l’article 2, 2o, de l’arrêté royal
besluit van 16 mei 2003 tot uitvoering van hoofdstuk VII van titel IV du 16 mai 2003 pris en exécution du chapitre VII du titre IV de la
van de programmawet van 24 december 2002 (I), betreffende de loi-programme du 24 décembre 2002 (I), visant à harmoniser et à
harmonisering en vereenvoudiging van de regelingen inzake vermin- simplifier les régimes de réductions de cotisations de sécurité sociale;
deringen van de sociale zekerheidsbijdragen;
- u (c) = de som, per werkgeverscategorie, van alle tewerkstellingen - u (c) = la somme, par catégorie d’employeur, de toutes les
bedoeld in dit artikel u (c) kan niet groter zijn dan 1. occupations visées au présent article, u (c) ne peut être supérieure à 1.
In afwijking echter op de bepalingen van voormeld artikel 2, 2o, van Toutefois, par dérogation aux dispositions de l’article 2, 2o, de l’arrêté
het koninklijk besluit van 16 mei 2003, worden voor de berekening van royal du 16 mai 2003 précité, les formules pour le calcul de la fraction
de forfaitaire bijdrage de formules voor de berekening van de des prestations ″u″ sont, pour le calcul de la cotisation forfaitaire,
prestatiebreuk ″u″ als volgt aangepast : adaptées comme suit :
- voor de tewerkstellingen die uitsluitend in dagen worden aange- - pour les occupations qui sont exclusivement déclarées en jours, le
geven, wordt de factor ″X″ in de formule voor de berekening van de facteur ″X″ de la formule pour le calcul de la fraction des prestations
prestatiebreuk ″u″ verhoogd met alle andere dagen aangegeven als ″u″, est augmenté de tous les autres jours déclarés comme données
prestatiegegeven in de DmfA, met inbegrip van de dagen gedekt door relatives aux prestations dans la DmfA, y compris les jours couverts par
een verbrekingsvergoeding, maar met uitzondering van de dagen die une indemnité de rupture, mais à l’exception des jours déclarés,
in overeenstemming met de codificatie van de arbeidstijdgegevens conformément à la codification des données de temps de travail sous
worden aangegeven onder de codes 10 (gewaarborgd loon 2e week en les codes 10 (rémunération garantie 2e semaine et autres), 11 (incapacité
47394 BELGISCH STAATSBLAD — 18.09.2006 − Ed. 2 — MONITEUR BELGE
```

### pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05 p-73028e25d3470d107b9f827f (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
andere), 11 (arbeidsongeschiktheid met aanvulling of voorschot over- de travail avec complément ou avance conformément à la convention
eenkomstig de collectieve arbeidsovereenkomst 12bis/13bis), 50 (ziek- collective de travail 12bis/13bis), 50 (maladie), 51 (protection de la
te), 51 (moederschapsbescherming), 60 (arbeidsongeval) en 61 (beroeps- maternité), 60 (accident du travail) et 61 (maladie professionnelle);
ziekte);
- voor de tewerkstellingen die in dagen en uren worden aangegeven, - pour les occupations qui sont déclarées en jours et en heures, le
wordt de factor ″Z″ in de formule van de berekening van de facteur ″Z″ de la formule pour le calcul de la fraction des prestations
prestatiebreuk ″u″ verhoogd met alle andere uren aangegeven als ″u″, est augmenté de toutes les autres heures déclarées comme données
prestatiegegeven in de DmfA, met inbegrip van de uren gedekt door relatives aux prestations dans la DmfA, y compris les heures couvertes
een verbrekingsvergoeding, maar met uitzondering van de uren die in par une indemnité de rupture, mais à l’exception des heures déclarées,
overeenstemming met de codificatie van de arbeidstijdgegevens wor- conformément à la codification des données de temps de travail, sous
den aangegeven onder de codes 10 (gewaarborgd loon 2e week en les codes 10 (rémunération garantie 2e semaine et autres), 11 (incapacité
andere), 11 (arbeidsongeschiktheid met aanvulling of voorschot over- de travail avec complément ou avance conformément à la convention
eenkomstig de collectieve arbeidsovereenkomst 12bis/13bis), 50 (ziek- collective de travail 12bis/13bis), 50 (maladie), 51 (protection de la
te), 51 (moederschapsbescherming), 60 (arbeidsongeval) en 61 beroeps- maternité), 60 (accident du travail) et 61 (maladie professionnelle).
ziekte).
Per arbeider mag de som van de resultaten van de per werkgevers- Par ouvrier, la somme des résultats de la formule visée au 1er alinéa
categorie toegepaste formule bedoeld in het 1e lid, niet hoger zijn dan et appliquée par catégorie d’employeur, ne peut être supérieure au
het hoogste kwartaalbedrag dat voor het kwartaal van toepassing is montant trimestriel le plus élevé qui est d’application pour le trimestre
overeenkomstig artikel 4 van deze overeenkomst. In voorkomend conformément à l’article 4 de la présente convention. Le cas échéant,
geval, wordt het hoogste bekomen resultaat zodanig gereduceerd dat le plus élevé des résultats obtenus est réduit afin que la somme visée
```

### pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05 p-9a01d73c435a55d7399d46ee (context by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
de bedoelde som gelijk wordt aan het hoogste van toepassing zijnde devienne égale au montant le plus élevé d’application pour le
kwartaalbedrag. ». trimestre. ».
```

### pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05 p-3298a2af99686c98c6c4200a (context by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van Onze Minister van Werk, Sur la proposition de Notre Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05 p-8206f6ad6663c1d3fcea4358 (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 9 februari 2006, du 9 février 2006, reprise en annexe, conclue au sein de la Commission
gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van paritaire de la construction, modifiant la convention collective de
de collectieve arbeidsovereenkomst van 3 juni 2004 tot vaststelling van travail du 3 juin 2004 fixant la cotisation forfaitaire due au ″Fonds
de forfaitaire bijdrage aan het ″Fonds voor bestaanszekerheid van de de sécurité d’existence des ouvriers de la construction″.
werklieden uit het bouwbedrijf″.
BELGISCH STAATSBLAD — 18.09.2006 − Ed. 2 — MONITEUR BELGE 47393
```

### pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05 p-91bac9621be7294ddc7e3267 (context by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Art. 2. Onze Minister van Werk is belast met de uitvoering van dit Art. 2. Notre Ministre de l’Emploi est chargé de l’exécution du
besluit. présent arrêté.
Gegeven te Brussel, 5 augustus 2006. Donné à Bruxelles, le 5 août 2006.
ALBERT ALBERT
Van Koningswege : Par le Roi :
De Minister van Werk, Le Ministre de l’Emploi,
P. VANVELTHOVEN P. VANVELTHOVEN
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 9 februari 2006 Convention collective de travail du 9 février 2006
Wijziging van de collectieve arbeidsovereenkomst van 3 juni 2004 tot Modification de la convention collective de travail du 3 juin 2004 fixant
vaststelling van de forfaitaire bijdrage aan het ″Fonds voor bestaans- la cotisation forfaitaire due au ″Fonds de sécurité d’existence des
zekerheid van de werklieden uit het bouwbedrijf″ (Overeenkomst ouvriers de la construction″ (Convention enregistrée le 7 mars 2006
geregistreerd op 7 maart 2006 onder het nummer 78902/CO/124) sous le numéro 78902/CO/124)
```

### pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05 p-f6bf56e29a45eb6bc72129e8 (context by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Art. 4. Deze collectieve arbeidsovereenkomst wordt gesloten voor Art. 4. La présente convention collective de travail est conclue pour
een bepaalde duur, met uitzondering van artikel 2. Ze houdt op une durée déterminée, à l’exception de l’article 2. Elle entre en vigueur
uitwerking te hebben op 31 december 2006. le 1er avril 2006 et expire le 31 décembre 2006.
```

### pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05 p-276cbb6470dfe3c3ab7bc5dc (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 2 van deze overeenkomst dat de collectieve arbeidsovereen- L’article 2 de la présente convention collective qui modifie la
komst van 3 juni 2004 tot vaststelling van de forfaitaire bijdrage aan het convention collective de travail du 3 juin 2004 fixant la cotisation
″Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf″ forfaitaire due au ″Fonds de sécurité d’existence des ouvriers de la
wijzigt, treedt in werking op 1 april 2006 en heeft dezelfde geldigheids- construction″, entre en vigueur le 1er avril 2006 et a une durée et des
duur en opzeggingsmodaliteiten als de collectieve arbeidsovereen- modalités de préavis identiques à la convention collective de travail
komst dat het wijzigt. qu’il modifie.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 5 août 2006.
5 augustus 2006.
De Minister van Werk, Le Ministre de l’Emploi,
P. VANVELTHOVEN P. VANVELTHOVEN
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
N. 2006 — 3631 [2006/202435] F. 2006 — 3631 [2006/202435]
5 AUGUSTUS 2006. — Koninklijk besluit waarbij algemeen verbin- 5 AOUT 2006. — Arrêté royal rendant obligatoire la convention
dend wordt verklaard de collectieve arbeidsovereenkomst van collective de travail du 6 octobre 2005, conclue au sein de la
6 oktober 2005, gesloten in het Paritair Comité voor het bouwbe- Commission paritaire de la construction, prolongeant la conven-
drijf, tot verlenging van de collectieve arbeidsovereenkomst van tion collective de travail du 18 avril 2002 relative à la mise en
18 april 2002 betreffende de uitwerking van nieuwe arbeidsrege- œuvre de nouveaux régimes de travail dans certaines entreprises
lingen voor bepaalde ondernemingen die ressorteren onder het ressortissant à la Commission paritaire de la construction (1)
```

### pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05 p-fb5620e5abe2f0012dcc7640 (context by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Paritair Comité voor het bouwbedrijf (1)
ALBERT II, Koning der Belgen, ALBERT II, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de
arbeidsovereenkomsten en de paritaire comités, inzonderheid op travail et les commissions paritaires, notamment l’article 28;
```

### pc124-cao-2006-02-09-fbz-contribution p-a62aae002e3b01b86450b873 (context by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 1. Deze CAO is van toepassing op de Article 1 e r . La présente CCT est applicable aux
werkgevers van de ondernemingen die onder het employeurs des entreprises ressortissant à la
Paritair Comité voor het Bouwbedrijf ressorteren Commission paritaire de la construction et aux
en op de arbeiders die zij tewerkstellen, alsook op ouvriers qu'ils occupent, ainsi qu'aux agences
de uitzendkantoren voor de arbeiders die zij ter d'intérim qui mettent des intérimaires à la
beschikking stellen van bouwbedrijven. disposition des entreprises de construction.
Ze heeft tôt doel de berekeningswijze van de Elle a pour but de modifier le mode de calcul de la
forfaitaire bijdrage, bepaald in artikel 3 van de CAO cotisation forfaitaire, défini par l'article 3 de la CCT
van 3 juni 2004 tôt vaststelling van de forfaitaire du 3 juin 2004 fixant la cotisation forfaitaire due au
bijdrage aan het Fonds voor bestaanszekerheid Fonds de sécurité d'existence des ouvriers de la
van de werklieden uit het bouwbedrijf, te wijzigen. construction.
Ze stelt tevens, in uitvoering van artikel 4 van de Elle fixe également, en exécution de l'article 4 de
voormelde CAO van 3 juni 2004, het la CCT du 3 juin 2004 précitée, le montant
kwartaalbedrag vast van de forfaitaire bijdrage aan trimestriel de la cotisation forfaitaire due au Fonds
het Fonds voor bestaanszekerheid van de de sécurité d'existence des ouvriers de la
werklieden uit het bouwbedrijf voor het 2 e , 3e en 4e construction pour les 2e, 3e et 4e trimestres de
kwartaal van 2006. 2006.
```

### pc124-cao-2006-02-09-fbz-contribution p-e2ae9596a79c95bbe4ce20b7 (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 2. Artikel 3 van de CAO van 3 juni 2004 tôt Article 2. L'article 3 de la CCT du 3 juin 2004
vaststelling van de forfaitaire bijdrage aan het fixant la cotisation forfaitaire au Fonds de sécurité
Fonds voor bestaanszekerheid van de werklieden d'existence des ouvriers de la construction est
uit het bouwbedrijf wordt vervangen door de remplacé par les dispositions suivantes:
volgende bepalingen:
"De verschuldigde bijdrage wordt voor het geheel "La cotisation due est calculée pour l'ensemble des
van de tewerkstellingen, in de zin van artikel 2, 1° occupations, au sens de l'article 2, 1° de l'AR du
van het KB van 16 mei 2003 tôt uitvoering van 16 mai 2003 pris en exécution du Chapitre 7 du
hoofdstuk 7 van titel IV van de programmawet van Titre IV de la loi-programme du 24 décembre 2002
24 december 2002 (I), betreffende de (I), visant à harmoniser et à simplifier les régimes
harmonisering en vereenvoudiging van de de réductions de cotisations de sécurité sociale,
regelingen inzake verminderingen van de sociale dont la catégorie d'employeur est égale à 024,
zekerheidsbijdragen, waarvoor de werkgevers- 026, 044, 054, 224, 226, 244 ou 254 et à
categorie gelijk is aan 024, 026, 044, 054, 224, l'exception des occupations pour lesquelles la
226, 244 of 254 en met uitzondering van de caractéristique 'type de contrat d'apprentissage'
tewerkstellingen waarvoor het kenmerk 'type est mentionnée, comme suit :
leerovereenkomst' is aangeduid, als volgt
BEGISTR.-ENREGiSTR.
CAO 09/02/2006
Forfaitaire bijdrage FBZ
```

### pc124-cao-2006-02-09-fbz-contribution p-4d18492c68a21af2dc5df3ff (context by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
0 7 -03- 2006 CCT 09/02/2006
otisation forfaitaire FSE
1 3 -02- 200$, N°
berekend:
F x u (c) F x |J
Waarbij: Dont:
F = net kwartaalbedrag van de forfaitaire F = le montant trimestriel de la cotisation
bijdrage bedoeld in artikel 4 van deze forfaitaire, visé à l'article 4 de la présente
overeenkomst; convention;
|j = de prestatiebreuk bedoeld in artikel 2, 2° u = la fraction des prestations visée à l'article
van het KB van 16 mei 2003 tôt uitvoering van 2, 2° de l'AR du 16 mai 2003 pris en exécution
hoofdstuk 7 van titel IV van de programmawet du Chapitre 7 du Titre IV de la loi-programme
van 24 december 2002 (I), betreffende de du 24 décembre 2002 (I), visant à harmoniser
harmonisering en vereenvoudiging van de et à simplifier les régimes de réductions de
regelingen inzake verminderingen van de cotisations de sécurité sociale;
sociale zekerheidsbijdragen;
u (C) = de som, per werkgeverscategorie, van u (c) = la somme, par catégorie d'employeur, de
aile tewerkstellingen bedoeld in dit artikel. |j (c) toutes les occupations visées au présent
kan nietgroterzijn dan 1. article, u (C) ne peut être supérieur à 1.
In afwijking echter op de bepalingen van het Toutefois, par dérogation aux dispositions de
```

### pc124-cao-2016-06-30-constructiv-safety-contribution p-658393c52a655724b3ef3091 (context by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 7. De bijdragen die door de in artikel 2 Article 7. Les cotisations dues à Constructiv par
bedoelde werkgevers verschuldigd zijn aan les employeurs visés à l'article 2 sont calculées sur
Constructiv worden berekend op basis van het la base de la rémunération des ouvriers prise en
loon der werklieden, dat in aanmerking genomen considération pour le calcul de la cotisation
wordt voor de berekening van de bijdrage ter destinée à la constitution du pécule de vacances
financiering van het vakantiegeld van de des ouvriers conformément aux lois relatives aux
werklieden overeenkomstig de wetten betreffende vacances annuelles des travailleurs salariés,
de jaarlijkse vakantie van de werknemers, coordonnées le 28 juin 1971.
gecoördineerd op 28 juni 1971.
```

### pc124-cao-2016-06-30-constructiv-safety-contribution p-e5838106bfbd8fb683759b34 (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 8. Het bedrag van de bijdrage wordt Article 8. Le taux de la cotisation est fixé à :
vastgesteld op :
a) 10,27% van het bedrag van het loon, a) 10,27% du montant du salaire, tel que fixé
vastgesteld zoals in artikel 7, ter à l'article 7, pour financer une partie du
financiering van een deel van het wettelijk pécule de vacances légal
vakantiegeld
b) 0,40% van het bedrag van het loon, b) 0,40% du montant du salaire tel que fixé à
vastgesteld zoals in artikel 7, ter l'article 7, pour financer des missions dans
financiering van opdrachten in het kader le cadre de la gestion de compétences,
van competentiebeheer, loopbaan- soutien de la carrière, insertion et bien-être
begeleiding, instroom, en welzijn op het au travail
werk
```

### pc124-cao-2016-06-30-constructiv-safety-contribution p-acf4ef56f163ec57aaf8c09c (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 9. De in artikel 8 vastgestelde bedragen Article 9. Les taux fixés à l'article 8 sont majorés
worden met 1,5% vermeerderd voor de de 1,5% pour les employeurs occupant moins de
werkgevers die minder dan twintig werknemers vingt travailleurs.
tewerkstellen.
De bijkomende bijdrage van 1,5% is eveneens La cotisation complémentaire d'1,5% est
verschuldigd door de erkende uitzendkantoren également due par les agences d'intérim agréées
voor de arbeiders die zij ter beschikking stellen van pour les ouvriers qu'elles mettent à la disposition
bouwbedrijven die minder dan twintig werknemers d'entreprises de construction qui occupent moins
tewerkstellen. de vingt travailleurs.
Het aantal tewerkgestelde werknemers wordt Le nombre de travailleurs occupés est fixé de la
bepaald op dezelfde wijze als voorzien in artikel même manière que prévue à l'article 38, § 3, 9°, de
38, § 3,9°, van de wet van 29 juni 1981 houdende la loi du 29 juin 1981 établissant les principes
de algemene beginselen van sociale zekerheid généraux de la sécurité sociale des travailleurs
voor werknemers. salariés.
```

### pc124-cao-2016-06-30-constructiv-safety-contribution p-8effa67031887c851425994d (context by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 10. Deze cao vervangt de cao van 9 Article 10. La présente CCT remplace la CCT du 9
februari 2012 tot vaststelling van het bedrag van février 2012 fixant le taux de la cotisation au Fonds
de bijdrage aan het Fonds voor Bestaanszekerheid de sécurité d'existence des ouvriers de la
voor de arbeiders van de bouwnijverheid - fbz-fse construction fbz-fse Constructiv (n°
Constructiv (registratienummer: 108938/CO/124). d'enregistrement: 108938/CO/124).
```

### pc124-cao-2016-06-30-constructiv-safety-contribution p-13426106ac224b727c8a9f15 (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 11. Deze cao treedt in werking op 1 Article 11. La présente CCT entre en vigueur le
oktober 2016. 1er octobre 2016.
Ze wordt gesloten voor een onbepaalde tijd, met Elle est conclue pour une durée indéterminée,
dien verstande dat ze ten allen tijde in overeen- étant entendu qu'elle peut, en tout temps, être
stemming mag worden gebracht met de bepa- mise en concordance avec les dispositions
lingen van andere door het Paritair Comité voor het d'autres CCT conclues au sein de la Commission
Bouwbedrijf gesloten cao's. paritaire de la Construction.
Mits eenparig akkoord van de partijen mag ze Elle peut être dénoncée de l'accord unanime des
Vaststelling bijdrage Constructiv - CAO - 30/06/2016 - CCT - Fixation de la cotisation à Constructiv - 8
cl
worden opgezegd mits een opzeggingstermijn van parties, moyennant un préavis de six mois, signifié
zes maanden, bij een ter post aangetekende brief par lettre recommandée au Président de la
aan de Voorzitter van het Paritair Comité voor het Commission paritaire de la Construction.
Bouwbedrijf.
Vaststelling bijdrage Constructiv - CAO - 30/06/2016 - CCT - Fixation de la cotisation à Constructiv - 9
```

### rsz-fbz-table-2026-4 p-538837d561018694f038b57d (context by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Kwartaal 04/2026 Trimestre 04/2026
Tabel Fondsen voor Bestaanszekerheid
Tableau Fonds de Sécurité d'existence
Nieuw dit kwartaal
Nouveau ce trimestre
Gewijzigde bijdragen
Cotisations modifiées
Vanaf 1/2016 is dit een tweetalig document
A partir de 1/2016 ce document est bilingue
BIJDRAGEN VOOR BESTAANSZEKERHEID | TERUG | VOLGENDE
COTISATIONS DESTINÉES AU FONDS DE SÉCURITÉ D'EXISTENCE | RETOUR | SUIVANT
De RSZ int de werkgeversbijdragen voor fondsen voor bestaanszekerheid.
L'O.N.S.S. perçoit des cotisations patronales destinées aux fonds de sécurité d'existence.
De volgende tabel geeft een overzicht van deze fondsen (toestand op 1 oktober 2026) met vermelding van het kengetal van de werkgeverscategorie.
Le tableau suivant donne un aperçu de ces fonds (situation au 1er octobre 2026) avec mention de l'indice de catégorie des employeurs.
Kolom A bevat de toepasselijke bijdragevoeten of de forfaitaire bedragen voor de arbeiders, kolom B deze voor bedienden. De categorieën met een (1) zijn voor sommige bedienden niet bijdrageplichtig.
La colonne A reprend les taux applicables ou les cotisations forfaitaires pour les ouvriers, la colonne B reprend les taux applicables pour les employés. Les catégories suivies de (1) ne sont pas redevables de cette cotisation pour certains employés.
Categorie | Benaming | Dénomination | onbegrensde lonen
Rémunérations non limitées
A | B
```

### rsz-fbz-table-2026-4 p-f62dfb786e1af6068d8b30cb (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
024,026,044 en 054 | procentuele bijdrage Bouw | cotisation en pourcentage Construction
- 20 en meer | - 20 et plus | 13.27 | S.F./F.S.
- minder dan 20 | - moins de 20 | 14.77 | S.F./F.S.
Aanvullend pensioen | Pension sectorielle | - | 2.31
224,226,244 en 254 | procentuele bijdrage Bouw - Interim | cotisation en pourcentage Construction-Interim
- 20 en meer | - 20 et plus | 13.27 | -
- minder dan 20 | - moins de 20 | 14.77
- Sociaal Fonds Uitzendkrachten | - Fonds social intérimaires | 0
024 | forfaitaire bijdrage Bouw | cotisation forfaitaire Construction
- Algemeen | - Général | µ(c) x 644,00 EUR | -
- Forfaitaire bijdrage werknemers -25 | - Cotisation forfaitaire travailleurs -25 | µ(c) x 444,00 EUR
026 | forfaitaire bijdrage Bouw | cotisation forfaitaire Construction
- Algemeen | - Général | µ(c) x 553,00 EUR | -
- Forfaitaire bijdrage werknemers -25 | - cotisation forfaitaire travailleur -25 | µ(c) x 353,00 EUR
044 en 054 | forfaitaire bijdrage Bouw | cotisation forfaitaire Construction
- Algemeen | - Général | µ(c) x 633,00 EUR | -
- Forfaitaire bijdrage werknemers -25 | - cotisation forfaitaire travailleurs -25 | µ(c) x 433,00 EUR
224 | forfaitaire bijdrage Bouw - Interim | cotisation forfaitaire Construction - Interim
- Algemeen | - Général | µ(c) x 644,00 EUR | -
- Forfaitaire bijdrage werknemers -25 | - Cotisation forfaitaire travailleurs -25 | µ(c) x 444,00 EUR
```

### rsz-fbz-table-2026-4 p-45637ade82040cee111335d9 (context by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
226 | forfaitaire bijdrage Bouw - Interim | cotisation forfaitaire Construction - Interim
- Algemeen | - Général | µ(c) x 553,00 EUR | -
- Forfaitaire bijdrage werknemers -25 | - Cotisation forfaitaire travailleurs -25 | µ(c) x 353,00 EUR
244 en 254 | forfaitaire bijdrage Bouw - Interim | cotisation forfaitaire Construction - Interim
- Algemeen | - Général | µ(c) x 633,00 EUR | -
- Forfaitaire bijdrage werknemers -25 | - Cotisation forfaitaire travailleurs -25 | µ(c) x 433,00 EUR
002 | Fond voor de vorming van de arbeiders in het aanvullend paritair comité van de werklieden (F.V.) | Fonds pour la formation des ouvriers en complément de la commission paritaire auxilliaire pour ouvriers (F.F.) | 0.15 | -
012 | Fond voor de vorming van de arbeiders in het aanvullend paritair comité van de werklieden | Fonds pour la formation des ouvriers en complément de la commission paritaire auxilliaire pour ouvriers | F.V. / F.F. | S.F./F.S.
210 | Fond voor de vorming van de arbeiders in het aanvullend paritair comité van de werklieden (F.V.) | Fonds pour la formation des ouvriers en complément de la commission paritaire auxilliaire pour ouvriers (F.F.) | 0.15 | S.F./F.S.
007 | Bank- en beleggingsdiensten | Services bancaires et d'investissement | 0.75 | 0.75
008 | Dienstverlening aan en de ondersteuning van het bedrijfsleven en de zelfstandigen | Prestation de services et de soutine aux entreprises et aux indépendants | 0.1 | 0.1
010,013(1),029, 059 | Sociaal Fonds der Bedienden (S.F.) | Fonds social des Employés (F.S.) | - | 0.23
017 en 417 | Horeca | Horeca
Sectoraal aanvullend pensioen volledige bijdrage | Fonds sectoriel de pension cotisation complète | 1.1000000000000001 | 1.1000000000000001
017, 317 en 417 | Horeca | Horeca
50 en meer werknemers | - 50 travailleurs et plus | 1.45 | 1.45
minder dan 50 werknemers | - moins de 50 travailleurs | 1.4 | 1.4
019 | Zeevisserij | Pêche maritime | 4.7 | S.F. / F.S.
022 | Franstalige en Duitstalige welzijns- en gezondheidssector (kinderopvang) | Secteur francophone et germanophone de l'aide sociale et des soins de santé (accueil de l'enfance) | 0.15 | 0.15
122 en 322 | Vlaamse welzijns- en gezondheidssector | Aide sociale et soins de santé de la Communauté flamande | 0.1 | 0.1
```

### rsz-fbz-table-2027-1 p-dfed7e1544efde0d449a6201 (context by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Kwartaal 01/2027 Trimestre 01/2027
Tabel Fondsen voor Bestaanszekerheid
Tableau Fonds de Sécurité d'existence
Nieuw dit kwartaal
Nouveau ce trimestre
Gewijzigde bijdragen
Cotisations modifiées
Vanaf 1/2016 is dit een tweetalig document
A partir de 1/2016 ce document est bilingue
BIJDRAGEN VOOR BESTAANSZEKERHEID | TERUG | VOLGENDE
COTISATIONS DESTINÉES AU FONDS DE SÉCURITÉ D'EXISTENCE | RETOUR | SUIVANT
De RSZ int de werkgeversbijdragen voor fondsen voor bestaanszekerheid.
L'O.N.S.S. perçoit des cotisations patronales destinées aux fonds de sécurité d'existence.
De volgende tabel geeft een overzicht van deze fondsen (toestand op 1 januari 2027) met vermelding van het kengetal van de werkgeverscategorie.
Le tableau suivant donne un aperçu de ces fonds (situation au 1er janvier 2027) avec mention de l'indice de catégorie des employeurs.
Kolom A bevat de toepasselijke bijdragevoeten of de forfaitaire bedragen voor de arbeiders, kolom B deze voor bedienden. De categorieën met een (1) zijn voor sommige bedienden niet bijdrageplichtig.
La colonne A reprend les taux applicables ou les cotisations forfaitaires pour les ouvriers, la colonne B reprend les taux applicables pour les employés. Les catégories suivies de (1) ne sont pas redevables de cette cotisation pour certains employés.
Categorie | Benaming | Dénomination | onbegrensde lonen
Rémunérations non limitées
A | B
```

### rsz-fbz-table-2027-1 p-38f4bc3f882cf86bc8b4c4f1 (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
024,026,044 en 054 | procentuele bijdrage Bouw | cotisation en pourcentage Construction
- 20 en meer | - 20 et plus | 13.27 | S.F./F.S.
- minder dan 20 | - moins de 20 | 14.77 | S.F./F.S.
Aanvullend pensioen | Pension sectorielle | - | 2.31
224,226,244 en 254 | procentuele bijdrage Bouw - Interim | cotisation en pourcentage Construction-Interim
- 20 en meer | - 20 et plus | 13.27 | -
- minder dan 20 | - moins de 20 | 14.77
- Sociaal Fonds Uitzendkrachten | - Fonds social intérimaires | 0
024 | forfaitaire bijdrage Bouw | cotisation forfaitaire Construction
- Algemeen | - Général | µ(c) x 644,00 EUR | -
- Forfaitaire bijdrage werknemers -25 | - Cotisation forfaitaire travailleurs -25 | µ(c) x 444,00 EUR
- Forfaitaire bijdrage nieuwe werknemer | - Cotisation forfaitaire nouveau travailleur | µ(c) x 384,00 EUR
026 | forfaitaire bijdrage Bouw | cotisation forfaitaire Construction
- Algemeen | - Général | µ(c) x 553,00 EUR | -
- Forfaitaire bijdrage werknemers -25 | - cotisation forfaitaire travailleur -25 | µ(c) x 353,00 EUR
- Forfaitaire bijdrage nieuwe werknemer | - Cotisation forfaitaire nouveau travailleur | µ(c) x 293,00 EUR
044 en 054 | forfaitaire bijdrage Bouw | cotisation forfaitaire Construction
- Algemeen | - Général | µ(c) x 633,00 EUR | -
- Forfaitaire bijdrage werknemers -25 | - cotisation forfaitaire travailleurs -25 | µ(c) x 433,00 EUR
- Forfaitaire bijdrage nieuwe werknemer | - Cotisation forfaitaire nouveau travailleur | µ(c) x 373,00 EUR
```

### rsz-fbz-table-2027-1 p-344628f79df41f2dd359507d (context by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
224 | forfaitaire bijdrage Bouw - Interim | cotisation forfaitaire Construction - Interim
- Algemeen | - Général | µ(c) x 644,00 EUR | -
- Forfaitaire bijdrage werknemers -25 | - Cotisation forfaitaire travailleurs -25 | µ(c) x 444,00 EUR
226 | forfaitaire bijdrage Bouw - Interim | cotisation forfaitaire Construction - Interim
- Algemeen | - Général | µ(c) x 553,00 EUR | -
- Forfaitaire bijdrage werknemers -25 | - Cotisation forfaitaire travailleurs -25 | µ(c) x 353,00 EUR
244 en 254 | forfaitaire bijdrage Bouw - Interim | cotisation forfaitaire Construction - Interim
- Algemeen | - Général | µ(c) x 633,00 EUR | -
- Forfaitaire bijdrage werknemers -25 | - Cotisation forfaitaire travailleurs -25 | µ(c) x 433,00 EUR
002 | Fond voor de vorming van de arbeiders in het aanvullend paritair comité van de werklieden (F.V.) | Fonds pour la formation des ouvriers en complément de la commission paritaire auxilliaire pour ouvriers (F.F.) | 0.15 | -
012 | Fond voor de vorming van de arbeiders in het aanvullend paritair comité van de werklieden | Fonds pour la formation des ouvriers en complément de la commission paritaire auxilliaire pour ouvriers | F.V. / F.F. | S.F./F.S.
210 | Fond voor de vorming van de arbeiders in het aanvullend paritair comité van de werklieden (F.V.) | Fonds pour la formation des ouvriers en complément de la commission paritaire auxilliaire pour ouvriers (F.F.) | 0.15 | S.F./F.S.
007 | Bank- en beleggingsdiensten | Services bancaires et d'investissement | 0.75 | 0.75
008 | Dienstverlening aan en de ondersteuning van het bedrijfsleven en de zelfstandigen | Prestation de services et de soutine aux entreprises et aux indépendants | 0.1 | 0.1
010,013(1),029, 059 | Sociaal Fonds der Bedienden (S.F.) | Fonds social des Employés (F.S.) | - | 0.23
017 en 417 | Horeca | Horeca
Sectoraal aanvullend pensioen volledige bijdrage | Fonds sectoriel de pension cotisation complète | 1.1000000000000001 | 1.1000000000000001
017, 317 en 417 | Horeca | Horeca
50 en meer werknemers | - 50 travailleurs et plus | 1.45 | 1.45
minder dan 50 werknemers | - moins de 50 travailleurs | 1.4 | 1.4
```

### fps-employment-posting-sheet-pc124-en p-0f3516436078da9655d7fa8a (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 14. The sectorial regulation of flexible working week is an alternative to the scheme organized by
Art.20bis of the labour Act of 16 March 1971.
4.4.4.2.2 Subsection 2. Additional hours
```

### fps-employment-posting-sheet-pc124-en p-8f994aea36f0b3fb7f786498 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 16. By applying the sectorial regulation of the flexible working week, the employer may adjust the
working week as referred to in Article 8, to the needs of the increasing production by a weekly duration
increase up to 5 hours.
JC 124 28
Latest modification: 13/10/2026
The week credit of additional hours referred to in paragraph 1 shall be used in the course of Monday
to Friday, extending the working hours up to 1 hour per day as compared to the daily working hours
provided for in the work rules.
```

### fps-employment-posting-sheet-pc124-en p-da3dbf7067a2ca7d7b5ae579 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 17. § 1. Compliance with the weekly duration referred to in Article 8 shall be done by granting full
paid rest days.
4.4.5 10 hours a day
4.4.5.1 Principles
```

### fps-employment-posting-sheet-pc124-en p-9f688e26c6ad8890ce8c5ea4 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 29. By applying the sectorial regulation of 10 hours per day, the employer may adjust the working
week referred to in Article 8 to the needs of production by increasing or reducing the maximum weekly
working time by 10 hours.
4.4.5.2 The additional hours.
```

### fps-employment-posting-sheet-pc124-en p-b44440f33bf8ec0b7fe32e8f (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 48. The average working week of 40 hours shall be observed over a continuous period of 12
months.
The employer determines the beginning and end of this period in his application deed, if he fails to do
so, the period is determined from 1 April to 31 March of the following year.
```

### fps-employment-posting-sheet-pc124-en p-719be04aa876464aca2df40d (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 49. The additional hours of the week credit referred to in Art.16 or Art.30 shall be paid at the
normal rate of the hourly wage of the worker concerned.
The wage for these additional hours will be paid at the moment the full rest days are granted.
4.4.7 Other work regimes
```

### fps-employment-posting-sheet-pc124-en p-aa030808effcd61b2fe65905 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 53. The weekly working hours specified in Article 8 should be spread over the 6 days of the week
according to an agreement between the employer and the Trade Union delegation in the following
cases:
• Work undergoing the influence of the tides;
• Work which, because of its special nature, is subject to interruptions of varying duration;
JC 124 29
Latest modification: 13/10/2026
• Work carried out by specialized teams for the maintenance and repair of company equipment.
In the absence of a Trade Union delegation, the spreading referred to in paragraph 1 shall be done
according to an agreement between the employer and the blue collar worker.
```

### fps-employment-posting-sheet-pc124-en p-dac06528176c6ee3041c7ed8 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 12. This Agreement does not change the free choice of the companies to apply the general regime
of the flexible working week, as organized by the provisions of art.20bis of the Labour Act of 16 March
1971.
4.4.4.2 Sectorial regulation
4.4.4.2.1 Subsection 1. Principle
```

### pc124-cao-2005-12-22-working-time p-8afbcd50ed5009305b0cc396 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
artikel 3 van de collectieve arbeidsovereenkomst de la convention collective de travail du 29
van 29 september 2005 ter uitvoering van artikel septembre 2005 portant exécution de l'article 26bis
26bis van de arbeidswet van 16 maart 1971. de la loi du 16 mars 1971 sur le travail.
CAO 22/12/2005 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
Onderafdelinci 3. ToepassinQsvoorwaarden Sous-section 3. Conditions d'application du régime
```

### pc124-cao-2005-12-22-working-time p-cf2f751f43d0143cd8c7a445 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 20. Het sectoraal stelsel van de flexibele Article 20. Le régime sectoriel de la semaine de
werkweek is van toepassing in de ondernemingen travail flexible est applicable dans les entreprises
bedoeld in artikel 1, nadat de werkgever tôt de visées à l'article 1 e r , après que l'employeur ait
sectorale regeling is toegetreden volgens de pro- adhéré au régime sectoriel conformément aux
cédures en regels van hoofdstuk 6. procédures et modalités déterminées par le
chapitre 6.
```

### pc124-cao-2005-12-22-working-time p-754ec217d2a1f4ba5a2c3ba9 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 21. De toetreding tôt de sectorale regeling Article 21. L'adhésion du régime sectoriel de la
van de flexibele arbeidsweek houdt in dat de semaine de travail flexible comporte l'engagement
werkgever er zich toe verbindt de contrôle- de l'employeur de respecter les procédures de
procédures op de compensatie van het bij artikel contrôle de la compensation du crédit d'heures
16 bedoelde urenkrediet en de toekenning van het visé à l'article 16 et de l'octroi de l'avantage
bij artikel 24 bedoelde specifiek voordeel, na te spécifique visé à l'article 24.
leven.
Onderafdelinq 4. Regels voor het toezicht op de Sous-section 4. Modalités de contrôle de la
compensatie van de biikomende uren compensation des heures complémentaires
```

### pc124-cao-2005-12-22-working-time p-b0d2593af847ed46c9083ad6 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
§ 3. De andere ondernemingen gebruiken het ad § 3. Les autres entreprises utilisent le formulaire
hoc-toetredingsformulier met het opschrift "collec- d'adhésion ad hoc intitulé "convention collective
tieve toetredingsovereenkomst" d'adhésion
```

### pc124-cao-2005-12-22-working-time p-d5ababe5f83bce3283636483 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
§ 4. De werkgever voegt bij zijn toetredings- § 4. L'employeur joint à son formulaire d'adhésion
formulier een document dat de verschillende uur- un document comportant les différents horaires de
roosters bevat die in toepassing van de sectorale travail susceptibles d'être appliqués dans
regeling van de flexibele arbeidsweek in de onder- l'entreprise.
neming kunnen worden toegepast.
```

### pc124-cao-2005-12-22-working-time p-8c773676840b4835506e28fe (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 42. § 1. In de ondernemingen bedoeld bij Article 42. § 1 e r . Pour les entreprises visées à
```

### pc124-cao-2005-12-22-working-time p-d4115ea9d46aa56f7158a392 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
§ 3. De bevoegdheid van het Beperkt Comité is § 3. La compétence du Comité restreint est
strikt beperkt tôt het nazicht van de conformiteit strictement limitée à la vérification de la conformité
van de toetredingsovereenkomsten en -akten met des actes et des conventions d'adhésion aux
de bepalingen van deze overeenkomst. dispositions de cette convention.
```

### pc124-cao-2005-12-22-working-time p-a69b4039acd31f4d4a276269 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 46. De Voorzitter van het Paritair comité Article 46. Le président de la Commission paritaire
brengt de werkgever binnen 8 dagen op de hoogte informe l'employeur dans les 8 jours de la décision
van de beslissing van het beperkt comité. arrêtée par le Comité restreint.
Indien binnen de in artikel 45 bedoelde termijn A défaut d'une décision dans le délai visé à l'article
geen beslissing wordt genomen, wordt de toetre- 45, la convention d'adhésion ou l'acte d'adhésion
dingsovereenkomst of -akte als goedgekeurd be- est considéré comme ayant été approuvé.
schouwd.
In geval van een gemotiveerde weigering tôt goed- En cas de refus motivé d'approbation dans le délai
keuring binnen de in artikel 45 bedoelde termijn, visé à l'article 45, la convention ou l'acte d'adhé-
kan de toetredingsovereenkomst of -akte niet wor- sion ne peuvent être considérés comme ayant été
den beschouwd als opgesteld in uitvoering van établis en exécution de cette convention.
huidige overeenkomst.
Onderafdelina 3 Uitvoehna Sous-section 3. Mise en oeuvre
```

### pc124-cao-2005-12-22-working-time p-a3dc2c4bcb7313d4faed831d (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 47 § 1. De werkgever voegt de uurroosters Article 47. § 1 e r . L'employeur joint les horaires de
bij zijn arbeidsreglement. Die toevoeging brengt, travail à son règlement de travail. Cet ajout
tijdens de toepassingsduur, van rechtswege de entraîne de plein droit modification du règlement
wijziging van het arbeidsreglement mee. de travail pendant la période d'application.
```

### pc124-cao-2005-12-22-working-time p-b329a3d546e3e5d554a6434c (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 44. Het bestaan van het Beperkt Comité, Article 44. L'existence du Comité restreint, institué
bij artikel 56 van de collectieve arbeidsovereen- au sein de la Commission paritaire de la
komst van *11 mei 1995 betreffende de bevordering construction par l'article 56 de la convention
van de tewerkstelling in 1995-1996 opgericht bin- collective de travail du 11 mai 1995 relative à la
nen het Paritair Comité voor het Bouwbedrijf, wordt promotion de l'emploi en 1995 et 1996, est
voor de geldigheidsduur van deze collectieve ar- prolongée pour la durée de validité de cette
beidsovereenkomst verlengd. Dit Comité beslist convention collective. Ce Comité se prononce sur
over de aanvragen tôt goedkeuring van de toetre- les demandes d'approbation des actes et
dingsakten en -overeenkomsten tôt de sectorale conventions d'adhésion aux régimes sectoriels.
regelingen.
CAO 22/12/2005 12 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
```

### pc124-cao-2005-12-22-working-time p-c9193ac3896d8796b5a6f5c2 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 45. § 1. Het Beperkt Comité spreekt zich uit Article 45. § 1 e r . Le Comité restreint se prononce
bij gemotiveerde beslissing. par décision motivée.
Deze beslissing wordt genomen bij eenparigheid Cette décision est prise, à l'unanimité des mem-
van de aanwezige leden, binnen een termijn van bres présents, dans un délai de six semaines à
zes weken vanaf de datum waarop de Voorzitter dater du jour de la réception, par le Président de la
van het Paritair comité het volledige dossier heeft Commission paritaire, du dossier complet tel que
ontvangen, zoals omschreven in paragraaf 2. défini au paragraphe 2.
Op gemotiveerd verzoek van een lid van het Be- Sur demande motivée d'un membre du Comité
perkt Comité, kan de bij lid 1 bedoelde termijn van restreint, le délai de six semaines visé à l'alinéa 1 e '
zes weken met twee weken worden verlengd. De peut être prolongé d'une période de deux semai-
Voorzitter van het Paritair comité brengt de werk- nes. Le Président de la Commission paritaire in-
gever op de hoogte van de verlenging van de ter- forme l'employeur de la prolongation du délai.
mijn.
```

### pc124-cao-2005-12-22-working-time p-13557efdf521117ee6a05f38 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
§ 2. Het dossier is volledig wanneer het aile in § 2. Le dossier est complet lorsqu'il comporte tous
deze overeenkomst vastgestelde documenten en les documents et éléments déterminés par la
elementen bevat. présente convention.
```

### pc124-cao-2005-12-22-working-time p-8f4ee4c3eddcd42a66f77c33 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 14. De sectorale regeling van de flexibele Article 14. Le régime sectoriel de la semaine de
arbeidsweek is een alternatief voor de regeling die travail flexible est une alternative au régime
door artikel 20bis van de arbeidswet van 16 maart organisé par l'article 20bis de la loi du 16 mars
1971 wordt georganiseerd. 1971 sur le travail.
```

### pc124-cao-2005-12-22-working-time p-63d3123d63bc90c984f5ded3 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 15. De toepassing van de sectorale Article 15. L'utilisation du régime sectoriel de la
regeling van de flexibele arbeidsweek impliceert semaine de travail flexible entraîne renonciation,
dat gedurende de toepassingsperiode afstand durant la période d'application, à l'application du
wordt gedaan van de toepassing van de in artikel régime général visé à l'article 12.
12 bedoelde algemene regeling.
Onderafdeling 2 Biikomende uren Sous-section 2. Les heures complémentaires
```

### pc124-cao-2005-12-22-working-time p-48b823c28ee12ee5dd86147b (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 16. Door de toepassing van de sectorale Article 16. L'application du régime sectoriel de la
regeling van de flexibele arbeidsweek mag de semaine de travail flexible permet à l'employeur
werkgever de bij artikel 8 bedoelde wekelijkse d'adapter la durée hebdomadaire de travail visée à
arbeidsduur aanpassen aan de behoeften van de l'article 8 aux besoins de la production, en
productie door deze wekelijkse duur met maximum augmentant cette durée hebdomadaire à
5 uur te verhogen concurrence d'un nombre maximum de 5 heures.
Het in lid 1 bedoelde weekkrediet aan bijkomende Le crédit hebdomadaire d'heures complémentaires
uren wordt gebruikt in de loop van maandag tôt visé à l'alinéa 1 e r est utilisé au cours des journées
vrijdag, ten beloop van maximaal 1 uur per dag ten du lundi au vendredi à raison d'une heure par jour
opzichte van de in het arbeidsreglement voorziene au maximum par rapport à la durée journalière de
dagelijkse arbeidsduur. travail inscrite dans le règlement de travail.
CAO 22/12/2005 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
```

### pc124-cao-2005-12-22-working-time p-491c64f5ab751b917871e70c (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 35. Het sectoraal stelsel van de 10 uren Article 35. Le régime sectoriel des 10 heures par
per dag is van toepassing in de ondernemingen jour est applicable dans les entreprises visées à
bedoeld in artikel 1, nadat de werkgever tôt de l'article 1 e r , après que l'employeur ait adhéré au
sectorale regeling is toegetreden volgens de régime sectoriel conformément aux procédures et
procédures en regels van hoofdstuk 6. modalités déterminées par le chapitre 6.
CAO 22/12/2005 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
t
Hoofdstuk 6 - Gemeenschappelijke bepa- Chapitre 6 - Dispositions communes aux
lingen voor de flexibele arbeidsregelingen régimes de travail flexibles
Afdeling 1. Beainselen Section 1. Principes
```

### pc124-cao-2005-12-22-working-time p-a20fc9ad7ae77bdaffa6e630 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 36. De arbeiders die betrokken zijn bij de Article 36. Les ouvriers concernés par l'application
toepassing van een in hoofdstuk 4, afdeling 2, of d'un régime de travail visé au chapitre 4, section 2
hoofdstuk 5 bedoelde arbeidsregeling, moeten ou chapitre 5 doivent être occupés dans le cadre
worden tewerkgesteld met een arbeidsovereen- d'un contrat de travail à durée indéterminée ou
komst voor onbepaalde tijd of een arbeidsovereen- d'un contrat de travail pour un travail nettement
komst voor een duidelijk omschreven werk. défini.
```

### pc124-cao-2005-12-22-working-time p-80a71aaa840cbd68dfb3dad1 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 37. § 1. Bij schorsing van de uitvoering van Article 37. § 1 e r . En cas de suspension de
de arbeidsovereenkomst wegens arbeidsonge- l'exécution du contrat de travail pour cause
schiktheid, is het gewaarborgd loon ten laste van d'incapacité de travail, la rémunération garantie
de werkgever gelijk aan een vijfde van het loon due à charge de l'employeur est égale à un
voor de in artikel 8 bedoelde wekelijkse arbeids- cinquième de la rémunération afférente à la durée
duur. de travail hebdomadaire visée à l'art. 8.
```

### pc124-cao-2005-12-22-working-time p-b86231c5b42aec4efa9d70cb (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
§ 2 De in §1 voorgeschreven regel, geldt onder § 2 La règle définie au § 1 e r s'applique notamment
meer voor: à:
• het loon verloren wegens de carensdag zoals • la rémunération perdue en raison du jour de
bepaald in artikel 52, §1, tweede lid van de wet carence prévu à l'article 52, § 1 e r , deuxième
van 3 juli 1978 betreffende de arbeidsovereen- alinéa, de la loi du 3 juillet 1978 relative aux
komsten; contrats de travail;
• het loon verschuldigd voor een afwezigheids- • la rémunération due pour un jour d'absence
dag bedoeld bij artikel 30 van voornoemde wet visé à l'article 30 de la loi du 3 juillet 1978
van 3 juli 1978 (kort verzuim); précitée (petits chômages);
• het loon verschuldigd voor een feestdag over- • la rémunération due pour un jour férié en
eenkomstig artikel 14 van de wet van 4 januari application de l'article 14 de la loi du 4 janvier
1974 betreffende de feestdagen. 1974 relative aux jours fériés.
```

### pc124-cao-2005-12-22-working-time p-914ef690f303c9b0135d8c17 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 38. Tijdens de toepassing van een in Article 38. Pendant la durée d'application d'un
hoofdstuk 4, afdeling 2, of hoofdstuk 5 bedoelde régime de travail visé au chapitre 4, section 2 ou
arbeidsregeling, moet de in artikel 1 bedoelde on- au chapitre 5, l'entreprise visée à l'article 1 e r
dememing zich ertoe verbinden het tewerkstel- s'engage à maintenir le niveau de l'emploi dans
lingspeil in de onderneming te behouden geduren- l'entreprise durant la période d'application.
de de toepassingsperiode.
Afdelina 2 Toetredinqsprocedure Section 2. Procédure d'adhésion
Onderafdelinq 1. ToetredinQsmodaliteiten Sous-section 1. Modalités d'adhésion
```

### pc124-cao-2005-12-22-working-time p-27762598926a4a6086a1fe8e (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 39. De toetreding gebeurt voor een période Article 39. L'adhésion s'opère pour une durée
die minimum 1 en maximum 2 toepassingsperio- comportant au minimum une période d'application
den bevat. Onder toepassingsperiode van de rege- et au maximum deux périodes d'application Par
ling, verstaat men de bij artikel 48 bedoelde onon- période d'application du régime, on entend la
derbroken période van 12 maanden. période ininterrompue de 12 mois visée à l'article
48.
CAO 22/12/2005 10 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
```

### pc124-cao-2005-12-22-working-time p-e5361f062f926b56d3ab0dac (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
§ 2. De arbeiders worden voorafgaandelijk, via § 2. Les ouvriers sont préalablement informés, par
aanplakking in de gebouwen van de onderneming la voie d'affichage dans les locaux de l'entreprise
of op de bouwplaatsen, ingelicht over het ou sur les chantiers, de l'horaire hebdomadaire de
wekelijkse uurrooster dat voortvloeit uit het gebruik travail résultant de l'utilisation du crédit visé à
van het bij artikel 16 of 30 bedoelde krediet. l'article 16 ou à l'article 30.
CAO 22/12/2005 13 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
Afdeling 3. Naleving van de gemiddelde Section 3. Respect de la durée moyenne de travail
arbeidsduur
```

### pc124-cao-2005-12-22-working-time p-ac96c6fd42bc4b2bc5562810 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 48. De gemiddelde wekelijkse arbeidsduur Article 48. La durée hebdomadaire moyenne de
van 40 uur moet worden nageleefd over een travail de 40 heures doit être respectée sur une
ononderbroken période van 12 maanden. période ininterrompue de 12 mois.
De werkgever bepaalt begin en einde van deze L'employeur détermine le début et la fin de cette
période in zijn toepassingsakte; indien hij dit période dans son acte d'application; à défaut, la
nalaat, wordt de période vastgesteld van 1 april tôt période est fixée du 1 e r avril au 31 mars de l'année
31 maart van het volgende jaar. suivante.
```

### pc124-cao-2005-12-22-working-time p-ff4fab2d9dc9040a3b4f4f8e (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 17. § 1. De naleving van de bij artikel 8 Article 17. § 1 e r . Le respect de la durée
bedoelde wekelijkse duur gebeurt door de hebdomadaire fixée à l'article 8 s'opère par l'octroi
toekenning van volledige betaalde rustdagen. de jours complets de repos rémunérés.
```

### pc124-cao-2005-12-22-working-time p-7926c6e52eb96b8d735a488d (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
§ 2. De compensatie gebeurt door één inhaalrust- § 2. La compensation s'opère à raison d'un jour de
dag per 8 bijkomende uren die werden gepres- repos par tranche de 8 heures complémentaires
teerd. Zij moet aan de betrokken arbeiders worden prestées. Elle doit être octroyée aux ouvriers
toegekend tijdens de ononderbroken période van concernés durant la période ininterrompue de 12
12 maanden, bedoeld in artikel 48, zodra: mois visée à l'article 48 dès que survient:
• één of meerdere dagen slecht weer voor- • une ou plusieurs journées d'intempéries qui, à
komen die, indien er geen rustdagen waren défaut de repos, auraient justifié la mise en
geweest, de tijdelijke werkloosheid van deze chômage temporaire de ces ouvriers;
arbeiders zouden gerechtvaardigd hebben;
• zich een période van gebrek aan werk om • une période de manque de travail pour causes
economische redenen aandient die, indien er économiques qui, à défaut de repos, aurait
geen rustdagen waren geweest, de tijdelijke justifié la mise en chômage temporaire de ces
werkloosheid van deze arbeiders zou ouvriers.
gerechtvaardigd hebben.
```

### pc124-cao-2005-12-22-working-time p-b699af3c3138ed6b484961c7 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
§ 3. De rust mag slechts op andere ogenblikken § 3. Le repos ne peut être octroyé à d'autres
dan bedoeld in paragraaf 2 worden toegekend moments que ceux visés au paragraphe 2 que
wanneer: dans les cas où:
• de interne limiet van 65 uren, bedoeld in artikel • la limite interne de 65 heures visée à l'article
26bis van de arbeidswet van 16 maart 1971, 26bis de la loi du 16 mars 1971 sur le travail
werd bereikt; est atteinte;
• de dagen of périodes die in paragraaf 2 wor- • les journées ou périodes déterminées par le
den bepaald, onvoldoende zijn om het saldo paragraphe 2 sont insuffisantes pour résorber
van bijkomende uren weg te werken vôôr het le solde d'heures complémentaires avant la fin
einde van de ononderbroken période van 12 de la période ininterrompue de 12 mois visée à
maanden, bedoeld in artikel 48. l'article 48.
```

### pc124-cao-2005-12-22-working-time p-e6c928bee848122efab82903 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 18. De bij artikel 17 bedoelde inhaalrust Article 18. Le repos compensatoire visé à l'article
moet samenvallen met een dag waarop de 17 doit coïncider avec un jour durant lequel
arbeider normaal zou hebben gewerkt indien deze l'ouvrier aurait normalement travaillé si cet ouvrier
arbeider geen inhaalrust overeenkomstig de n'avait pas bénéficié du repos compensatoire
bepalingen van dit artikel 17 had genoten. conformément aux dispositions de cet article 17.
```

### pc124-cao-2005-12-22-working-time p-f9067ba0ac580f4270931905 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 19. De bepaling van artikel 17, § 3 doet Article 19. La disposition de l'article 17, § 3 ne
geen afbreuk aan de toepassing van de regel van porte pas préjudice à l'application de la limite
de interne grens van 130 uren, vastgesteld bij interne des 130 heures déterminée par l'article 3
```

### fps-employment-posting-sheet-pc124-en p-3f38561865cc3f8c9e2292f7 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 36. The blue collar workers involved in the application of labour legislation referred to in Chapter
IV, Section 2, or Chapter V, shall be employed with a permanent employment contract or an
employment contract for a specific project.
4.4.6.2 Compliance with the average working hours
```

### pc124-cao-2005-12-22-working-time p-c32737637b3f1b2b4519b300 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 49. De bijkomende uren van het bij artikel Article 49. Les heures complémentaires du crédit
16 of bij artikel 30 bedoelde weekkrediet worden hebdomadaire visé aux articles 16 ou 30 sont
betaald aan het normale tarief van het uurloon van rémunérées au taux normal du salaire horaire de
de betrokken arbeider. l'ouvrier concerné.
Het loon voor deze bijkomende uren wordt betaald La rémunération de ces heures complémentaires
op het ogenblik dat de in artikel 17 of 32, § 2 en 3 est payée au moment de l'octroi des jours com-
bedoelde volledige rustdagen worden toegekend. plets de repos visés aux articles 17 ou 32, § 2 et 3.
```

### pc124-cao-2005-12-22-working-time p-5c90e93e41e1fa77bf18743b (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 50. Indien de inhaalrust niet kan worden Article 50. Lorsque le repos compensatoire ne
toegekend vôôr het einde van de arbeids- peut être octroyé avant la fin du contrat de travail,
overeenkomst moet het loon voor de bijkomende la rémunération des heures complémentaires doit
uren worden betaald, uiterlijk op de eerste être payée au plus tard au premier jour de paie qui
betaaldag die volgt op de datum waarop de suit la date à laquelle le contrat de travail a pris fin.
arbeidsovereenkomst eindigt.
Afdeling 4. Loondocumenten Section 4. Documents de paie
```

### pc124-cao-2005-12-22-working-time p-e5d66ea11cd43200b45c0dd7 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 51. Bij elke definitieve betaling van het Article 51. Lors de chaque règlement définitif de la
maandloon: rémunération du mois, l'employeur:
• vermeldt de werkgever in de afrekening voor • mentionne dans le décompte remis à l'ouvrier
de arbeider het aantal bijkomende uren waar- le nombre d'heures complémentaires pour
voor de betaling is uitgesteld overeenkomstig lequel la rémunération est différée
```

### pc124-cao-2005-12-22-working-time p-f1b48c3367ead4ddac11371f (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 57. De collectieve arbeidsovereenkomst Article 57. La convention collective de travail du 5
van 5 juli 2001 betreffende de organisatie van de juillet 2001 portant organisation du régime sectoriel
sectorale regeling van de flexibele arbeidsweek, de la semaine flexible, prolongée pour une durée
verlengd voor een jaar van 1 juli 2005 tôt 30 juni d'un an du 1 e r juillet 2005 au 30 juin 2006, par la
2006 door de collectieve arbeidsovereenkomst van convention collective de travail du 24 juin 2005 est
24 juni 2005, wordt opgeheven op de datum van abrogée à la date d'entrée en vigueur de la cette
inwerkingtreding van deze collectieve arbeidsover- convention collective de travail.
eenkomst.
Zij blijft evenwel van toepassing tijdens de geldig- Elle reste toutefois d'application pendant la durée
heidsduur tôt 31 december 2007 voor aile goedge- de validité jusqu'au 31 décembre 2007 pour toutes
keurde toetredingen die vôôr 2 december 2005 les adhésions approuvées qui ont été introduites
werden ingediend. avant le 2 décembre 2005.
Het verlengen van een toetredingsakte of collectie- La prolongation d'un acte ou d'une convention
ve toetredingsovereenkomst gebeurt overeenkom- collective d'adhésion s'effectue conformément aux
stig de bepalingen van deze collectieve arbeids- dispositions de cette convention collective de
overeenkomst. travail.
```

### pc124-cao-2005-12-22-working-time p-58aaff95c440fed03e42dc72 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 58. Deze collectieve arbeidsovereenkomst Article 58. La présente convention collective de
treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est
gesloten voor een onbepaalde tijd. conclue pour une durée indéterminée.
Zij kan worden opgezegd door één der partijen met Elle peut être dénoncée par chacune des parties
een opzegtermijn van zes maanden betekend bij moyennant un préavis de six mois notifié par lettre
een ter post aangetekende brief gericht aan de recommandée adressée au Président de la
Voorzitter van het Paritair Comité voor het Commission paritaire de la construction.
Bouwbedrijf.
CAO 22/12/2005 17 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
PARITAIR COMITÉ VOOR HET BOUWBEDRIJF
COLLECTIEVE TOETREDINGSOVEREENKOMST TOT DE
SECTORALE REGELING VAN DE 10 UREN PER DAG1
2
Collectieve toetredingsovereenkomst van van
de onderneming
Deze toetredingsovereenkomst moet behoorlijk ingevuld, gedateerd en ondertekend, in
dubbel exemplaar (origineel en een door de werkgever voor eensluidend verkiaarde kopie),
voor goedkeuring door het Beperkt Comité van het Paritair Comité voor het Bouwbedrijf
worden verstuurd naar:
```

### pc124-cao-2005-12-22-working-time p-a0583a6602a169e2ac122523 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
De Voorzitter van het Paritair Comité voor het Bouwbedrijf
Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf
Koningstraat 132 bus 1
1000 Brussel
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-b705527a45529e9b8f0c366d (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van Onze Minister van Werk, Sur la proposition de Notre Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-9d7b8f1f72cfec6d4f68f80c (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 22 december 2005, du 22 décembre 2005, reprise en annexe, conclue au sein de la
gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de Commission paritaire de la construction, relative à l’organisation du
arbeidstijdorganisatie. temps de travail.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-87feb53f60354fd0b4c92e82 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 2. Onze Minister van Werk is belast met de uitvoering van dit Art. 2. Notre Ministre de l’Emploi est chargé de l’exécution du
besluit. présent arrêté.
Gegeven te Brussel, 24 september 2006. Donné à Bruxelles, le 24 septembre 2006.
ALBERT ALBERT
Van Koningswege : Par le Roi :
De Minister van Werk, Le Ministre de l’Emploi,
P. VANVELTHOVEN P. VANVELTHOVEN
Nota’s Notes
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 22 december 2005 Convention collective de travail du 22 décembre 2005
Arbeidstijdorganisatie (Overeenkomst geregistreerd Organisation du temps de travail (Convention enregistrée
op 23 februari 2006 onder het nummer 78810/CO/124) le 23 février 2006 sous le numéro 78810/CO/124)
HOOFDSTUK I. — Algemene beginselen CHAPITRE Ier. — Principes généraux
er
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-cfa653571ac8d1b9138c018e (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
72200 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
N. 2006 — 5091 [C − 2006/12428] F. 2006 — 5091 [C − 2006/12428]
24 SEPTEMBER 2006. — Koninklijk besluit waarbij algemeen 24 SEPTEMBRE 2006. — Arrêté royal rendant obligatoire la conven-
verbindend wordt verklaard de collectieve arbeidsovereenkomst tion collective de travail du 22 décembre 2005, conclue au sein de la
van 22 december 2005, gesloten in het Paritair Comité voor het Commission paritaire de la construction, relative à l’organisation
bouwbedrijf, betreffende de arbeidstijdorganisatie (1) du temps de travail (1)
ALBERT II, Koning der Belgen, ALBERT II, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-cao-2005-12-22-working-time p-15d624a7b82bc7bb327799d3 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 40. § 1. De werkgever die tôt de sectorale Article 40. § 1 e r . L'employeur qui adhère au
regeling toetreedt gebruikt, afhankelijk van het régime sectoriel utilise, selon le cas, le formulaire
geval, het toetredingsformulier met als opschrift d'adhésion intitulé "acte d'adhésion" ou
"toetredingsakte" of "collectieve toetredings- "convention collective d'adhésion", dont les
overeenkomst" waarvan de modellen bij deze modèles sont joints en annexe à la présente
overeenkomst zijn gevoegd. convention.
```

### pc124-cao-2005-12-22-working-time p-f434cf5c2271793cda31e142 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 4. De bepalingen van deze collectieve Article 4. Les dispositions de cette convention
overeenkomst doen geen afbreuk aan de beschik- collective ne portent pas préjudice au temps de
baarheidstijd zoals vastgesteld door het koninklijk disponibilité tel que défini par l'arrêté royal du 10
besluit van 10 augustus 2005. août 2005.
```

### pc124-cao-2005-12-22-working-time p-4cbccd595557cf3aa1728443 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 5. De bepalingen van deze overeenkomst Article 5. Les dispositions de cette convention
zijn van toepassing op de in artikel 1 bedoelde s'appliquent aux travailleurs visés à l'article 1 e r qui
werknemers die voltijds zijn tewerkgesteld. sont occupés dans un régime de travail à temps
plein.
```

### pc124-cao-2005-12-22-working-time p-fae96c201b46df57eaa899fc (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 6. Mits naleving van de toepasselijke pro- Article 6. Dans le respect des procédures
cédures kan de werkgever de productietijd, de applicables, l'employeur peut adapter le temps de
werktijd en de in de onderneming toegepaste uur- production, la durée du travail et les horaires de
regelingen aanpassen aan de schommelingen in travail appliqués dans l'entreprise en fonction des
de activiteit van de onderneming. variations dans l'activité de l'entreprise.
```

### employment-contracts-act-1978 p-e40b69505aba3fa2f9381171 (cited by lk-bfd5e17d-99e7-4816-8556-21715c483ad5)

```text
(2)<W 2016-12-20/03, art. 4, 084; Inwerkingtreding : 09-01-2017>
(3)<W 2021-06-27/18, art. 6, 100; Inwerkingtreding : 25-07-2021>
(4)<W 2022-03-17/11, art. 5, 102; Inwerkingtreding : 01-01-2022>
(5)<W 2022-10-30/03, art. 4, 107; Inwerkingtreding : 28-11-2022>
(6)<W 2022-11-28/01, art. 1, 109; Inwerkingtreding : 01-03-2023>
(7)<W 2025-12-19/20, art. 37, 118; Inwerkingtreding : 01-01-2026>
(8)<W 2025-12-19/20, art. 40, 118; Inwerkingtreding : 01-01-2026>
```

### unified-status-act-2013-12-26 p-b07e30b8233be9c6a62b4aab (context by lk-bfd5e17d-99e7-4816-8556-21715c483ad5)

```text
Art. 61. In artikel 31 van dezelfde wet, gewijzigd bij de wet van 13 juni 1999, worden de volgende wijzigingen aangebracht :
1° de tweede zin van het derde lid van paragraaf 2 wordt opgeheven;
2° tussen de paragrafen 3 en 4 wordt een paragraaf 3/1 ingevoegd, luidende :
" § 3/1. De werknemer die :
- in strijd met paragraaf 2, eerste lid, behoudens overmacht, nalaat zijn werkgever onmiddellijk op de hoogte te brengen van zijn arbeidsongeschiktheid of;
- in strijd met paragraaf 2, derde lid, nalaat om het geneeskundig getuigschrift binnen de voorgeschreven termijn voor te leggen of;
- in strijd met paragraaf 3, behoudens wettige reden, zich aan de controle onttrekt,
kan het recht worden ontzegd op het in de artikelen 52, 70, 71 en 112 bedoelde loon voor de dagen van ongeschiktheid die de dag van deze verwittiging, voorlegging of controle voorafgaan.";
3° in paragraaf 3 wordt tussen het eerste en het tweede lid een lid ingevoegd, luidende :
"Een collectieve arbeidsovereenkomst gesloten hetzij in een paritair comité of subcomité, hetzij buiten een paritair orgaan, of het arbeidsreglement kan een dagdeel bepalen van maximum 4 aaneengesloten uren die zich tussen 7 uur en 20 uur bevinden, gedurende hetwelk de werknemer zich in zijn woonplaats of een aan de werkgever meegedeelde verblijfplaats ter beschikking houdt voor een bezoek van een controlearts.".
```

### unified-status-act-2013-12-26 p-39453a5761f30f3617bcca5e (cited by lk-bfd5e17d-99e7-4816-8556-21715c483ad5)

```text
Art. 62. In artikel 52, § 1, van dezelfde wet, gewijzigd bij de wet van 23 juni 1981 en het koninklijk besluit nr. 465 van 1 oktober 1986, worden het tweede, het derde en het vierde lid opgeheven.
```

### unified-status-act-2013-12-26 p-ad9551d7c9561edf69b8a703 (context by lk-bfd5e17d-99e7-4816-8556-21715c483ad5)

```text
Art. 63. In artikel 119.10 van dezelfde wet, ingevoegd bij de wet van 6 december 1996, worden de volgende wijzigingen aangebracht :
1° paragraaf 1 wordt opgeheven;
2° in paragraaf 2 worden de woorden " § 2." opgeheven.
```

### unified-status-act-2013-12-26 p-955b6564183c728412e0fa48 (context by lk-bfd5e17d-99e7-4816-8556-21715c483ad5)

```text
Art. 59. In artikel 124 van dezelfde wet, gewijzigd bij de wet van 21 maart 1995, wordt de bepaling onder 9° opgeheven.
```

### unified-status-act-2013-12-26 p-d8c8d363a8c0105844ccae22 (cited by lk-bfd5e17d-99e7-4816-8556-21715c483ad5)

```text
Art. 60. In artikel 130 van dezelfde wet wordt het vierde lid opgeheven.
HOOFDSTUK 3. - Wijzigingen met het oog op de afschaffing van de carenzdag
Afdeling 1. - Wet van 3 juli 1978 betreffende de arbeidsovereenkomsten
```

### unified-status-act-2013-12-26 p-edf99391c00c44c565054b5d (context by lk-bfd5e17d-99e7-4816-8556-21715c483ad5)

```text
Art. 109. Artikel 103, § 1, 3°, van dezelfde wet, gewijzigd bij het koninklijk besluit van 5 november 2002, wordt aangevuld met de woorden ", of op een ontslagcompensatievergoeding bedoeld in artikel 7, § 1, derde lid, zf), van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.".
HOOFDSTUK 6. - Inwerkingtreding en slotbepalingen
```

### unified-status-act-2013-12-26 p-5c4a9b47f4d1d138bbea1eca (cited by lk-bfd5e17d-99e7-4816-8556-21715c483ad5)

```text
Art. 110.Deze wet treedt in werking op 1 januari 2014, met uitzondering van artikel 96, dat in werking treedt op een datum bepaald door de Koning.
(NOTA : Inwerkingtreding van art. 96 vastgesteld op 01-01-2016 door KB 2014-04-24/47, art. 6, 1°)
```

### unified-status-act-2013-12-26 p-47141779587a13949be5ac3f (context by lk-bfd5e17d-99e7-4816-8556-21715c483ad5)

```text
Art. 111. De opzeggingen betekend vóór de inwerkingtreding van deze wet blijven al hun gevolgen behouden.
```

### unified-status-act-2013-12-26 p-65d9b56f6dc2b2be00d7981b (context by lk-bfd5e17d-99e7-4816-8556-21715c483ad5)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Justel databank
Dossiernummer : 2013122608
Naar boven
Naar boven
```

### unified-status-act-2013-12-26 p-f5e34955c0e9819572ebb8f1 (cited by lk-bfd5e17d-99e7-4816-8556-21715c483ad5)

```text
Titel
2013012289
26 DECEMBER 2013. - Wet betreffende de invoering van een eenheidsstatuut tussen arbeiders en bedienden inzake de opzeggingstermijnen en de carenzdag en begeleidende maatregelen(NOTA : Raadpleging van vroegere versies vanaf 31-12-2013 en tekstbijwerking tot 23-11-2023)
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 31 december 2013
Nummer: 2013012289
bladzijde: 104147
Dossiernummer: 2013-12-26/08
Inwerkingtreding : 1 januari 2014
Erratum :Publicatie van 4 april 2014, nummer 2014201788, bladzijde 29283 beeld van de officiële publicatie
Deze tekst heeft de volgende teksten gewijzigd:
2011012030 2009021138 2001012802 2005021175 1971062850 1985021108 1981001048 1987012264 1987012597 1996012650 1944122850 1978070303 1969062710
3 gearchiveerde versies
2 uitvoeringbesluiten
```

### unified-status-act-2013-12-26 p-4ef8889d83f31b15ca96d75d (context by lk-bfd5e17d-99e7-4816-8556-21715c483ad5)

```text
Inhoudstafel
HOOFDSTUK 1. - Algemene bepaling
```

### employment-contracts-act-1978 p-45afdad22fd4bd8305d241e2 (context by lk-bfd5e17d-99e7-4816-8556-21715c483ad5)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Justel databank
Dossiernummer : 1978070301
Naar boven
Naar boven
```

### employment-contracts-act-1978 p-7624e41109c28d34f01f6afb (cited by lk-bfd5e17d-99e7-4816-8556-21715c483ad5)

```text
Titel
1978070303
3 JULI 1978. - Wet betreffende de arbeidsovereenkomsten. (NOTA : art. 3bis-3ter gewijzigd met ingang op een onbepaalde datum bij W 2018-01-15/02, art. 11 en 18; Inwerkingtreding : onbepaald )(NOTA : Raadpleging van vroegere versies vanaf 28-04-1981 en tekstbijwerking tot 15-06-2026)
Publicatie: 22 augustus 1978
Nummer: 1978070303
bladzijde: 9277
Dossiernummer: 1978-07-03/01
Inwerkingtreding : 1 september 1978
119 gearchiveerde versies
1786 uitvoeringbesluiten
```

### employment-contracts-act-1978 p-f347f80fa509adfc5c59ed7e (context by lk-bfd5e17d-99e7-4816-8556-21715c483ad5)

```text
Inhoudstafel
TITEL I. _ DE ARBEIDSOVEREENKOMST IN HET ALGEMEEN.
HOOFDSTUK I. _ Algemene bepalingen.
```

### employment-contracts-act-1978 p-69fcc97c862d58a29ee90970 (context by lk-bfd5e17d-99e7-4816-8556-21715c483ad5)

```text
Art. 53. De Koning kan, na advies van het bevoegde paritair comit� en bij een in Ministerraad overlegd besluit :
1� de anci�nniteit, bepaald bij artikel 52, � 1, laatste lid, wijzigen;
2� de voorwaarde van anci�nniteit in de onderneming door andere voorwaarden vervangen;
3� bijkomende voorwaarden buiten die gesteld in de artikelen 31 en 52 opleggen.
Het paritair comit� deelt zijn advies mede binnen twee maanden na verzoek daartoe; na het verstrijken van deze termijn mag een beslissing worden genomen.
```

### employment-contracts-act-1978 p-978a5b95cc3e44127acf5126 (context by lk-cb7b792b-8b19-403b-86ea-b9e0d5297994)

```text
Art. 33. Het overlijden van de werkgever maakt geen einde aan de overeenkomst. Indien dit overlijden het einde tot gevolg heeft van de activiteit waarvoor de werknemer in dienst is genomen of als de overeenkomst is gesloten met het oog op de persoonlijke medewerking, oordeelt de rechter naar billijkheid of grond tot vergoeding bestaat en bepaalt hij het bedrag ervan.
```

### employment-contracts-act-1978 p-b7f0f1e0981122290032a7cc (cited by lk-cb7b792b-8b19-403b-86ea-b9e0d5297994)

```text
Art. 34.[1 � 1. De arbeidsongeschiktheid ten gevolge van ziekte of ongeval, waardoor het voor de werknemer definitief onmogelijk wordt om het overeengekomen werk te verrichten, kan slechts een einde maken aan de arbeidsovereenkomst wegens overmacht nadat de procedure bepaald in paragraaf 2 gevolgd werd.
De procedure bepaald in paragraaf 2 kan slechts worden opgestart wanneer de werknemer gedurende een termijn van ten minste [2 zes]2 maanden ononderbroken arbeidsongeschikt is, en voor zover voor de werknemer geen re-integratietraject bedoeld in de codex over het welzijn op het werk lopende is. Deze termijn van [2 zes]2 maanden wordt onderbroken wanneer de werknemer effectief het werk hervat, tenzij de werknemer binnen de eerste veertien dagen van deze werkhervatting opnieuw arbeidsongeschikt wordt, in welk geval deze termijn wordt geacht niet onderbroken te zijn.
� 2. De werknemer of de werkgever geeft aan de andere partij, evenals aan de preventieadviseur-arbeidsarts van de onderneming, door middel van een aangetekende zending, kennis van de intentie om na te gaan of het voor de werknemer definitief onmogelijk is om het overeengekomen werk te verrichten overeenkomstig de bijzondere procedure in boek I, titel 4, hoofdstuk VI, afdeling 3, van de codex over het welzijn op het werk. De kennisgeving die uitgaat van de werkgever maakt melding van het recht van de werknemer om, overeenkomstig deze bijzondere procedure opgenomen in de codex over het welzijn op het werk, aan de preventieadviseur-arbeidsarts te vragen dat de mogelijkheden voor aangepast of ander werk onderzocht worden, indien wordt vastgesteld dat het voor hem onmogelijk is het overeengekomen werk te verrichten. De kennisgeving die uitgaat van de werkgever maakt tevens melding van het recht van de werknemer om zich tijdens deze procedure te laten bijstaan door de vakbondsafvaardiging van de onderneming, overeenkomstig de bepalingen van de collectieve arbeidsovereenkomst nr. 5 van 24 mei 1971 betreffende het statuut van de syndicale afvaardigingen van het personeel der ondernemingen.
Na ontvangst van de kennisgeving bedoeld in het eerste lid, doorloopt de preventieadviseur-arbeidsarts de bijzondere procedure zoals bepaald in boek I, titel 4, hoofdstuk VI, afdeling 3, van de codex over het welzijn op het werk.
De arbeidsovereenkomst kan slechts be�indigd worden wegens medische overmacht wanneer uit de vaststelling van de preventieadviseur-arbeidsarts waartegen geen beroep meer mogelijk is, of uit het resultaat van de beroepsprocedure opgenomen in de codex over het welzijn op het werk, blijkt dat het voor de werknemer definitief onmogelijk is om het overeengekomen werk te verrichten, en:
1� de werknemer niet gevraagd heeft de mogelijkheden voor aangepast of ander werk te onderzoeken overeenkomstig de bijzondere procedure in boek I, titel 4, hoofdstuk VI, afdeling 3, van de codex over het welzijn op het werk, hetzij,
2� de werknemer gevraagd heeft de mogelijkheden voor aangepast of ander werk te onderzoeken en de werkgever, overeenkomstig de bijzondere procedure in boek I, titel 4, hoofdstuk VI, afdeling 3, van de codex over het welzijn op het werk, het gemotiveerd verslag waarin hij toelicht waarom het opmaken van een plan voor aangepast of ander werk technisch of objectief onmogelijk is of om gegronde redenen redelijkerwijze niet kan worden ge�ist, heeft bezorgd aan de werknemer en aan de preventieadviseur-arbeidsarts, hetzij,
3� de werknemer gevraagd heeft de mogelijkheden voor aangepast of ander werk te onderzoeken en de werkgever, overeenkomstig de bijzondere procedure in boek I, titel 4, hoofdstuk VI, afdeling 3, van de codex over het welzijn op het werk, het plan voor aangepast of ander werk dat door de werknemer geweigerd is, heeft bezorgd aan de werknemer en aan de preventieadviseur-arbeidsarts.
Indien uit de vaststelling van de preventieadviseur-arbeidsarts, of uit het resultaat van de beroepsprocedure opgenomen in de codex over het welzijn op het werk, niet blijkt dat het voor de werknemer definitief onmogelijk is om het overeengekomen werk te verrichten, eindigt deze procedure zonder gevolg. De meest gerede partij kan de procedure bedoeld in deze paragraaf slechts opnieuw opstarten wanneer de werknemer opnieuw gedurende een termijn van ten minste [2 zes]2 maanden ononderbroken arbeidsongeschikt is, zoals bepaald in het eerste lid, te rekenen vanaf de dag na de ontvangst van de vaststelling van de preventieadviseur-arbeidsarts, hetzij, indien de werknemer beroep heeft ingediend tegen deze vaststelling, vanaf de dag na de ontvangst het resultaat van de beroepsprocedure.
� 3. De preventieadviseur-arbeidsarts kan de persoonsgegevens, met inbegrip van gegevens betreffende de gezondheid van de werknemer, die noodzakelijk zijn voor de vaststellingen en aanbevelingen bedoeld in het kader van de bijzondere procedure opgenomen in boek I, titel 4, hoofdstuk VI, afdeling 3, van de codex over het welzijn op het werk opvragen en verwerken. Hij kan deze gegevens mits toestemming van de werknemer uitwisselen met andere binnen het kader van deze procedure betrokken artsen en derden, zoals bepaald in artikel I.4-73.- � 3 van de codex over het welzijn op het werk, en met de arts-sociaal inspecteur, met respect voor het medisch beroepsgeheim en de vertrouwelijkheid van de gegevens. De preventieadviseur-arbeidsarts is de verwerkingsverantwoordelijke in de zin van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG. De maximale bewaartermijn van deze persoonsgegevens is vijf jaar na het einde van de arbeidsovereenkomst.
� 4. Dit artikel doet geen afbreuk aan het recht om de arbeidsovereenkomst te be�indigen mits een opzeggingstermijn wordt nageleefd of een vergoeding wordt betaald overeenkomstig de bepalingen van deze wet.]1
----------
(1)<W 2022-10-30/03, art. 3, 107; Inwerkingtreding : 28-11-2022>
(2)<W 2025-12-19/20, art. 35, 118; Inwerkingtreding : 01-01-2026>
```

### employment-contracts-act-1978 p-13374d765bda058856fcebb7 (context by lk-cb7b792b-8b19-403b-86ea-b9e0d5297994)

```text
Art. 35. Elke partij kan de overeenkomst zonder opzegging of v��r het verstrijken van de termijn be�indigen om een dringende reden die aan het oordeel van de rechter wordt overgelaten en onverminderd alle eventuele schadeloosstellingen.
Onder dringende reden wordt verstaan de ernstige tekortkoming die elke professionele samenwerking tussen de werkgever en de werknemer onmiddellijk en definitief onmogelijk maakt.
Ontslag om een dringende reden mag niet meer zonder opzegging of v��r het verstrijken van de termijn worden gegeven, wanneer het feit ter rechtvaardiging ervan sedert ten minste drie werkdagen bekend is aan de partij die zich hierop beroept.
(Alleen de dringende reden waarvan kennis is gegeven binnen drie werkdagen na het ontslag kan worden aangevoerd ter rechtvaardiging van het ontslag zonder opzegging of v��r het verstrijken van de termijn.
Op straffe van nietigheid, geschiedt de kennisgeving van de dringende reden hetzij bij een ter post aangetekende brief, hetzij bij gerechtsdeurwaardersexploot.
Deze kennisgeving kan ook geschieden door afgifte van een geschrift aan de andere partij.
De handtekening van deze partij op het duplicaat van dit geschrift geldt enkel als bericht van ontvangst van de kennisgeving.
De partij die een dringende reden inroept, dient hiervan het bewijs te leveren; bovendien moet zij bewijzen dat zij de termijnen voorzien in het derde en vierde lid ge�erbiedigd heeft.) <W 1985-07-18/33, art. 7, 011>
```

### employment-contracts-act-1978 p-eca1716041c4fb19970a9bd4 (context by lk-d1d917fc-3001-4f3d-a944-fd0f66d54f2a)

```text
Art. 29.[1 In alle gevallen waarin de uitvoering van de arbeidsovereenkomst wordt geschorst en de werknemer recht heeft op uitkeringen wegens tijdelijke werkloosheid, met uitzondering van de schorsing van de uitvoering van de arbeidsovereenkomst wegens overmacht, heeft de werknemer waarvan het maandloon niet hoger is dan 4.000 euro, voor iedere dag die wordt gedekt door een tijdelijke werkloosheidsuitkering, recht op een toeslag van 5 euro, dit onverminderd de wettelijke of conventionele supplementen bedoeld in artikel 51, � 8, en artikel 77/4, � 7. De werknemer waarvan het maandloon hoger is dan 4.000 euro heeft recht op die toeslag van zodra hij in hetzelfde jaar bij dezelfde werkgever meer dan 26 dagen tijdelijke werkloosheid telt, [2 en dit voor elke dag gedekt door een tijdelijke werkloosheidsuitkering vanaf de 27e dag]2, de dagen tijdelijke werkloosheid wegens overmacht buiten beschouwing gelaten.
Het bedrag van de in het eerste lid bedoelde toeslag is gekoppeld aan de spilindex geldend op 1 januari 2024 en wordt verhoogd of verminderd overeenkomstig de bepalingen van de wet van 2 augustus 1971 houdende inrichting van een stelsel waarbij de wedden, lonen, pensioenen, toelagen en tegemoetkomingen ten laste van de openbare schatkist, sommige sociale uitkeringen, de bezoldigingsgrenzen waarmee rekening dient gehouden bij de berekening van sommige bijdragen van de sociale zekerheid der arbeiders, alsmede de verplichtingen op sociaal gebied opgelegd aan de zelfstandigen, aan het indexcijfer van de consumptieprijzen worden gekoppeld.
De werkgever is ertoe gehouden deze toeslag te betalen, tenzij de betaling daarvan door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst ten laste wordt gelegd van het Fonds voor Bestaanszekerheid.
[3 De werkgever is er niet toe gehouden deze toeslag te betalen indien de werknemer de toepassing geniet van een collectieve arbeidsovereenkomst die hem, in geval van tijdelijke werkloosheid, de betaling van een percentage van zijn loon waarborgt en alleen voor zover dit percentage de werknemer een bedrag waarborgt dat ten minste gelijkwaardig is aan datgene waarop hij krachtens het eerste lid recht zou hebben.]3]1
----------
(1)<W 2023-11-05/04, art. 21, 113; Inwerkingtreding : 01-01-2024>
(2)<W 2023-12-22/06, art. 100, 112; Inwerkingtreding : 01-01-2024>
(3)<W 2023-12-22/06, art. 101, 112; Inwerkingtreding : 01-01-2024>
```

### employment-contracts-act-1978 p-2b10fc13a6f64d1d363ca44e (cited by lk-d1d917fc-3001-4f3d-a944-fd0f66d54f2a)

```text
Art. 30.(� 1.) De werknemer heeft het recht om van het werk afwezig te zijn, met behoud van zijn normaal loon, ter gelegenheid van familiegebeurtenissen, voor de vervulling van staatsburgerlijke verplichtingen of van burgerlijke opdrachten en in geval van (verschijning voor het gerecht). <W 1985-07-18/33, art. 6, 011> <W 2001-08-10/59, art. 27, 047; Inwerkingtreding : 01-07-2002>
Om gerechtigd te zijn op het loon moet de werknemer de werkgever vooraf verwittigen; indien dit hem niet mogelijk is, moet hij de werkgever zo spoedig mogelijk verwittigen; hij moet het verlof gebruiken voor het doel waarvoor het is toegestaan.
Onverminderd gunstiger bepalingen van individuele of collectieve arbeidsovereenkomsten, bepaalt de Koning, na advies van de Nationale Arbeidsraad welke familiegebeurtenissen, staatsburgerlijke verplichtingen en burgerlijke opdrachten alsmede welke verschijningen voor het gerecht in aanmerking komen voor de toepassing van het eerste lid. Onder dezelfde voorwaarden stelt de Koning voor alle werknemers het aantal dagen vast gedurende welke de werknemer van het werk mag wegblijven met behoud van loon. Daarenboven kan Hij de vereisten inzake de regelmatige aanwezigheid vaststellen.
[� 2. [4 De werknemer heeft het recht om van het werk afwezig te zijn, ter gelegenheid van de geboorte van een kind waarvan de afstamming langs zijn zijde vaststaat, gedurende vijftien dagen, door hem te kiezen binnen vier maanden te rekenen vanaf de dag van de bevalling.
Het recht op vijftien dagen geboorteverlof, zoals bedoeld in het eerste lid, wordt opgetrokken tot twintig dagen voor de geboortes die plaatsvinden vanaf 1 januari 2023.]4
[1 Bij ontstentenis van een werknemer bedoeld in het [3 eerste lid]3, komt datzelfde recht toe aan de werknemer die op het ogenblik van geboorte :
1� [4 ...]4
2� wettelijk samenwoont met diegene ten aanzien van wie de afstamming vaststaat en bij wie het kind zijn hoofdverblijfplaats heeft, en niet is verbonden door een band van bloedverwantschap die leidt tot een huwelijksverbod waarvoor de Koning geen ontheffing kan verlenen;
3� sedert een onafgebroken periode van drie jaar voorafgaand aan de geboorte op permanente en affectieve wijze samenwoont met diegene ten aanzien van wie de afstamming vaststaat en bij wie het kind zijn hoofdverblijfplaats heeft, en niet is verbonden door een band van bloedverwantschap die leidt tot een huwelijksverbod waarvoor de Koning geen ontheffing kan verlenen. Het bewijs van samenwoning en hoofdverblijf wordt geleverd aan de hand van een uittreksel uit het bevolkingsregister. [4 De voorwaarde onder 2� en 3� inzake de hoofdverblijfplaats van het kind is niet van toepassing wanneer het kind levenloos wordt geboren.]4
Slechts ��n werknemer heeft het recht op [4 geboorteverlof]4, zoals bedoeld in het vorige lid, ter gelegenheid van de geboorte van eenzelfde kind. De werknemers, die recht op [4 geboorteverlof]4 openen door het [3 derde lid]3 respectievelijk [4 ...]4 2� en 3�, hebben achtereenvolgens voorrang op elkaar.
Het recht op moederschapsverlof, zoals bedoeld in artikel 39 van de arbeidswet van 16 maart 1971, sluit, in voorkomend geval, voor een zelfde ouder het recht op [4 geboorteverlof]4 uit, dat wordt geopend door de vorige leden.
Het recht op [4 geboorteverlof]4, dat wordt geopend door het [3 derde lid]3, wordt, in voorkomend geval, in mindering gebracht van het recht op adoptieverlof, zoals bedoeld in artikel 30ter. Het brengt in voorkomend geval, evenmin andere burgerlijke, sociale of economische rechten met zich mee.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels inzake de toekenning van [4 geboorteverlof]4, bij voldoen aan de voorwaarden zoals omschreven in het [3 derde lid]3.]1
Gedurende de eerste drie dagen afwezigheid geniet de werknemer het behoud van zijn loon. <W 2008-12-22/32, art. 131, 069; Inwerkingtreding : 01-04-2009; zie ook art. 135>
Gedurende de volgende [4 twaalf dagen]4 [3 en de bijkomende dagen als bedoeld in het tweede lid, [4 ...]4]3 geniet de werknemer een uitkering waarvan het bedrag wordt bepaald door de Koning en die hem wordt uitbetaald in het raam van de verzekering voor geneeskundige verzorging en uitkeringen.] <W 2001-08-10/59, art. 27, 047; Inwerkingtreding : 01-07-2002>
� 3. (oude � 3) (...) <W 2004-07-09/30, art. 292, 058; Inwerkingtreding : 25-07-2004>
(� 3. (oude � 4) De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, (nadere regels vastleggen) inzake toepassing van het in (� 2) bedoelde recht ten aanzien van bepaalde werknemers die niet worden tewerkgesteld in een arbeidsregeling gespreid over 5 dagen per week. In dit geval kan de Koning de bepaling van artikel 4, � 2 van de wet van 17 maart 1987 betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen niet toepasselijk verklaren. <Erratum, zie B.St. 04.10.2002, p. 45091>) <W 2002-08-02/45, art. 95, 054 Inwerkingtreding : 29-08-2002> <W 2004-07-09/30, art. 292, 058; Inwerkingtreding : 25-07-2004>
[4 � 3/1. De werknemer die gebruik wenst te maken van het recht op geboorteverlof, zoals bedoeld in paragraaf 2, stelt zijn werkgever hier vooraf van in kennis.]4
[2 � 4. De werkgever stelt geen handelingen die ertoe strekken eenzijdig een einde te maken aan de arbeidsovereenkomst van de werknemer die gebruik maakt van zijn recht op [4 geboorteverlof]4, gedurende een periode die ingaat op het ogenblik [4 van de kennisgeving aan de werkgever en uiterlijk op de eerste dag van het geboorteverlof en eindigt vijf maanden te rekenen vanaf de dag van de bevalling]4, behalve om redenen die vreemd zijn aan de opname van het [4 geboorteverlof]4.
De werkgever levert het bewijs dat zulke redenen voorhanden zijn. [4 Op verzoek van de werknemer stelt de werkgever hem er schriftelijk van in kennis.]4
```

### fod-withholding-construction p-5574daed2074f05c43013a45 (context by lk-ee080b26-0863-4af3-a6da-350cefcdcb2e)

```text
Bedoelde werken
```

### fod-withholding-construction p-2ad4eac7dcf887bbf6461f93 (cited by lk-ee080b26-0863-4af3-a6da-350cefcdcb2e)

```text
Artikel 20, § 2 van het Koninklijk Besluit nr. 1 van 29 december 1992 m.b.t. de te nemen maatregelen om de betaling van de BTW te verzekeren, vermeldt dat: ”Wordt bedoeld alle werk in onroerende staat in de zin van artikel 19, § 2, van het Wetboek [zie hierna]. Worden eveneens bedoeld, in de mate dat zij geen werk in onroerende staat zijn:
1° iedere handeling die tot voorwerp heeft zowel de levering als de aanhechting aan een gebouw: - van de bestanddelen of een gedeelte van de bestanddelen van een installatie voor centrale verwarming of airconditioning, daaronder begrepen de branders, de reservoirs en de regel- en controletoestellen verbonden aan de ketels of aan de radiatoren;
- van de bestanddelen of een gedeelte van de bestanddelen van een sanitaire installatie van een gebouw en, meer algemeen, van alle vaste toestellen voor sanitair of hygiënisch gebruik aangesloten op een waterleiding of een riool;
- van de bestanddelen of een gedeelte van de bestanddelen van een elektrische installatie van een gebouw, met uitzondering van toestellen voor de verlichting en van lampen; - van de bestanddelen of een gedeelte van de bestanddelen van een elektrische belinstallatie, van brandalarmtoestellen, van alarmtoestellen tegen diefstal en van een huistelefoon;
- van opbergkasten, gootstenen, gootsteenkasten en meubels met ingebouwde gootsteen, wastafels en meubels met ingebouwde wasbak, zuigkappen, ventilators en luchtverversers waarmee een keuken of badkamer is uitgerust; - van luiken, rolluiken en rolgordijn en die aan de buitenkant van het gebouw worden geplaatst;
2° iedere handeling die tot voorwerp heeft zowel de levering van wandbekleding of vloerbedekking als de plaatsing ervan in een gebouw, ongeacht of die bekleding of bedekking aan het gebouw wordt vastgehecht of eenvoudig ter plaatse op maat wordt gesneden volgens de afmetingen van de te bedekken oppervlakte;
3° ieder werk dat bestaat in het aanhechten, het plaatsen, het herstellen, het onderhouden en het reinigen van goederen bedoeld in 1° of 2° hierboven.
Wordt ook bedoeld de terbeschikkingstelling van personeel met het oog op het verrichten van een werk in onroerende staat of van een onder 1°, 2° of 3°, hierboven bedoelde handelingen. “
```

### fod-withholding-construction p-11888a82e6a9b897b06b6ec7 (cited by lk-ee080b26-0863-4af3-a6da-350cefcdcb2e)

```text
Artikel 19, § 2, van het BTW wetboek formuleert dat: “Voor de toepassing van dit Wetboek wordt verstaan onder werk in onroerende staat het bouwen, het verbouwen, het afwerken, het inrichten, het herstellen, het onderhouden, het reinigen en het afbreken, geheel of ten dele, van een uit zijn aard onroerend goed, en de handeling die erin bestaat een roerend goed te leveren en het meteen op zodanige wijze aan te brengen aan een onroerend goed dat het onroerend uit zijn aard wordt.”.
```

### fod-withholding-construction p-e0c1b28c18a66f88b05c86ad (cited by lk-ee080b26-0863-4af3-a6da-350cefcdcb2e)

```text
Artikel 1, a), vierde lid, achtentwintigste gedachtestreepje, van het koninklijk besluit van 4 maart 1975 tot oprichting van het Paritair Comité voor het Bouwbedrijf en tot vaststelling van zijn benaming, bevoegdheid en het aantal leden bepaalt dat:
"(...) de vervaardiging van beton in speciaal daartoe uitgeruste centrales en/of de levering van beton aan de gebruikers".
In de praktijk zijn de volgende activiteiten uitgesloten van de inhoudingsplicht, overeenkomstig artikel 53, §1, a, van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen (WIGV):
Teelt van granen (met uitzondering van rijst), van peulvruchten en van oliehoudende zaden
Rijstteelt
Teelt van groenten, meloenen, wortel- en knolgewassen
Teelt van suikerriet
Teelt van tabak
Teelt van vezelgewassen
Bloementeelt
Andere niet-duurzame teelten
Wijngaarden/ teelt van druiven
Teelt van tropische en subtropische vruchten
Teelt van citrusvruchten
Teelt van pit- en steenvruchten
Teelt van andere fruitsoorten, struik- en notenbomen
Teelt van oliehoudende vruchten
Teelt van planten bestemd voor de productie van dranken
Teelt van specerijen, aromatische, medicinale en farmaceutische planten
Andere permanente teelten
```

### fod-withholding-construction p-b1800c19d5adeb126d66bbae (cited by lk-ee080b26-0863-4af3-a6da-350cefcdcb2e)

```text
Uitbating van kwekerijen, met uitzondering van boskwekerijen
Andere plantreproductie
Ondersteunende activiteiten voor de teelt
Bodemvoorbereiding
Aanleg van teelten
Besproeiing/spuiten van gewassen, inclusief vanuit de lucht
Snoeien van fruitbomen en wijnstokken
Verplanten van rijst en dunnen van suikerbieten
Verhuur van landbouwmachines en -uitrusting met operator
Bestrijding van schadelijke dieren (inclusief konijnen) in verband met landbouw
Uitbating van irrigatiesystemen voor de landbouw
Bosbouw en andere bosbouwactiviteiten
Bosbouwexploitatie
Inzameling van niet-houtachtige bosproducten uit de natuur
Ondersteunende diensten voor de bosbouw
Landschapsverzorging/ diensten inzake landschapsaanleg
```

### fod-withholding-construction p-6119e51a772330e0caabeabf (context by lk-ee080b26-0863-4af3-a6da-350cefcdcb2e)

```text
Subsidiaire hoofdelijke aansprakelijkheid
De opdrachtgever of de aannemer die voor de bedoelde werken beroep doet op een aannemer of een onderaannemer die fiscale en niet-fiscale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de schulden van zijn medecontractant.
De hoofdelijke aansprakelijkheid wordt beperkt tot 35 % van de totale prijs van de werken of activiteiten, exclusief belasting over de toegevoegde waarde, die aan de aannemer of aan de onderaannemer werden toevertrouwd. Zij kan worden aangewend voor de betaling in hoofdsom, met inbegrip van opcentiemen, opdeciemen, verhogingen, administratieve of fiscale boetes, kosten en interesten, ongeacht hun datum van vestiging, van de volgende schulden die bestaan op het ogenblik van het afsluiten van de overeenkomst:
1° alle fiscale en niet-fiscale schuldvorderingen;
2° de buitenlandse belastingschuldvorderingen waarvoor in het kader van internationale of communautaire rechtsinstrumenten de invorderingsbijstand is gevraagd;
3° de niet betaalde bedragen in het kader van de hoofdelijke aansprakelijkheid zoals bedoeld in artikel 54 WMGI2.
Sommen voor dewelke een behoorlijk gerespecteerd afbetalingsplan bestaat en schulden in de opschorting gedurende de periode van opschorting zoals bedoeld in het Wetboek van economisch recht, boek XX, titel V over de gerechtelijke reorganisatie, worden niet als schulden beschouwd.
De hoofdelijke aansprakelijkheid geldt ook voor de fiscale en niet-fiscale schulden van de vennoten een vennootschap zonder rechtspersoonlijkheid, die optreedt als aannemer of onderaannemer.
Ze geldt ook voor de fiscale en niet-fiscale schulden van de aannemer of van de onderaannemer die ontstaan in de loop van de uitvoering van de overeenkomst.
De hoofdelijke aansprakelijkheid in hoofde van de opdrachtgever of de aannemer geldt niet als de bij artikel 30bis, § 3 van de wet van 27 juni 1969 (ter herziening van de besluitwet van 28 december 1944 m.b.t. de maatschappelijke zekerheid der arbeiders) bedoelde hoofdelijke aansprakelijkheid reeds wordt toegepast in hoofde van dezelfde opdrachtgever of aannemer.
De hoofdelijke aansprakelijkheid wordt niet toegepast wanneer de hierna bedoelde inhouding en storting correct zijn gebeurd bij elke betaling van de gehele of gedeeltelijke prijs van de werken aan een aannemer of een onderaannemer die op het ogenblik van de betaling fiscale en niet-fiscale schulden heeft.
Indien de hierna bedoelde inhouding en storting niet correct zijn gebeurd bij elke betaling van de gehele of gedeeltelijke prijs van de werken aan een aannemer of een onderaannemer die op het ogenblik van de betaling fiscale en niet-fiscale schulden heeft, worden de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer verantwoordelijk is gesteld bij het toepassen van de hoofdelijke aansprakelijkheid.
De programmawet van 29 maart 2012 heeft de subsidiaire ketenaansprakelijkheid (her)ingevoerd die van toepassing is wanneer de volgende drie voorwaarden vervuld zijn:
1° op het ogenblik van het afsluiten van het contract heeft de onderaannemer fiscale en niet-fiscale schulden (m.a.w. is onderworpen aan inhoudingsplicht);
2° ook op het ogenblik van de betaling van de factuur door de medecontractant heeft de onderaannemer fiscale en niet-fiscale schulden (m.a.w. is onderworpen aan inhoudingsplicht);
3° de medecontractant laat na om de inhouding toe te passen op de factuur en deze te storten op de rekening van de FOD Financiën, Inningscentrum, dienst Inhoudingen.
IBAN BE63 6792 0036 4008
BIC PCHQBEBB
Praktisch gezien wordt eerst de rechtstreekse hoofdelijke aansprakelijkheid tussen de twee medecontractanten toegepast.
De subsidiaire aansprakelijkheid bestaat erin dat indien het gevorderde bedrag van de hoofdelijke aansprakelijkheid niet betaald wordt, de aannemer, alsook iedere tussenkomende onderaannemer, hiervoor hoofdelijk aansprakelijk zullen zijn. De aansprakelijkheid wordt in chronologische volgorde toegepast ten opzichte van de in een voorafgaand stadium tussenkomende aannemers, wanneer de aannemer - opdrachtgever nagelaten heeft de bij hem gevorderde sommen binnen dertig dagen na de betekening van een dwangbevel te vereffenen.
```

### fod-withholding-construction p-d7d838e7c02ce790e2544281 (context by lk-ee080b26-0863-4af3-a6da-350cefcdcb2e)

```text
Inleiding
De bepalingen van de artikelen 402 en 403 van het Wetboek van de Inkomstenbelastingen 1992 (hierna: WIB 92) werden gewijzigd door de programmawet van 27 april 2007 en door de programmawet (I) van 29 maart 2012. De artikels 54 en 55 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen (hierna het WMGI) zijn van toepassing op fiscale en niet-fiscale schuldvorderingen die ontstaan vanaf 1 januari 2020.
De wettelijke bepalingen inzake inhouding en hoofdelijke aansprakelijkheid, die hierna worden verduidelijkt, zijn van kracht geworden op 1.1.2009 voor wat betreft de ondernemingen uit de bouwsector.
```

### fod-withholding-construction p-0b50ed69d921c8af6751f898 (cited by lk-ee080b26-0863-4af3-a6da-350cefcdcb2e)

```text
Terminologie
Hoe deze woorden te interpreteren:
1° Werken: de bij artikel 20, § 2, van het Koninklijk Besluit nr. 1 van 29 december 1992 bedoelde werkzaamheden m.b.t. de te nemen maatregelen om de betaling van de BTW te verzekeren, evenals de levering van stortklaar beton bedoeld in art. 1, a, vierde lid, achtentwintigste gedachtestreepje, van het koninklijk besluit van 4 maart 1975 tot oprichting van het Paritair Comité voor het Bouwbedrijf en tot vaststelling van zijn benaming, bevoegdheid en het aantal leden; bepaalde activiteiten in de landbouw-, tuinbouw- en bosbouwsector zijn uitgesloten;
2° Opdrachtgever: eenieder die de opdracht geeft om werken uit te voeren of te laten uitvoeren tegen een prijs; er valt op te merken dat de opdrachtgever natuurlijke persoon die werken laat uitvoeren voor louter privédoeleinden niet bedoeld wordt door de bepalingen van de artikelen 54 en 55 van het WMGI1;
3° Aannemer:
eenieder die zich tegen betaling er toe verbindt om werken uit te voeren of laten uit te voeren voor rekening van een opdrachtgever;
elke onderaannemer in verhouding tot alle volgende tussenkomende onderaannemers.
4° Onderaannemer: eenieder die zich rechtstreeks of onrechtstreeks tegen betaling, in welk stadium dan ook, er toe verbindt de werkzaamheden of een gedeelte ervan die aan de aannemer werden toevertrouwd, uit te voeren of te laten uitvoeren of met het oog hierop arbeiders ter beschikking te stellen.
```

