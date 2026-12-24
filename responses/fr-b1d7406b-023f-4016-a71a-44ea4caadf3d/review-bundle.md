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
  "seconds": 14.9,
  "detail": "run by the remote factory executor at e4f69b63a14bf006486ea00c1441caf0509f4e4f"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.4,
  "detail": "run by the remote factory executor at e4f69b63a14bf006486ea00c1441caf0509f4e4f"
 }
]
```

## lk-042bdc67-3661-43d1-91a6-9181240af3f3

- inputSha256: `b4119d4bc62cde04b27931e8ed8a937fe65ba728f093cf29ad1466ce56e741df`
- dependencyDigests: `{}`
- passages: fps-employment-basic-safety-training-faq/p-ec4e8b4b30131682289aa920 (context), fps-employment-basic-safety-training-faq/p-223d637d5d15c786492c3bd4 (cited), fps-employment-basic-safety-training-faq/p-e9d7c3fb6bc2bdf89ba641e1 (cited), fps-employment-basic-safety-training-faq/p-f4083470bc92a996ea21bec1 (cited), fps-employment-basic-safety-training-faq/p-f9c63edca8bf0522ed2c58ea (context), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-919cede66e6cf5a677f21423 (cited), royal-decree-2001-01-25/p-c991d05c6ff8dd53b9f60246 (context), royal-decree-2001-01-25/p-7d9f59110285e28a51b491d7 (context), royal-decree-2001-01-25/p-17981b81b30bf843149fd866 (cited), royal-decree-2001-01-25/p-33cb258f1f8e074dfe7b2d65 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-042bdc67-3661-43d1-91a6-9181240af3f3","kind":"obligation","title":"Basic safety training FAQ (guidance, not law): interns and dual-learning pupils are assimilated to workers and must follow the training; a school VCA certificate or a curriculum meeting the objectives can exempt them; observation-only interns need no training but must be informed","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-223d637d5d15c786492c3bd4","quote":"Stagiairs e.d. worden inderdaad gelijkgesteld met werknemers en de verplichting tot het volgen van"},{"id":"e2","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-223d637d5d15c786492c3bd4","quote":"Zij moeten dus de basisveiligheidsopleiding volgen."},{"id":"e3","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-223d637d5d15c786492c3bd4","quote":"een VCA opleiding heeft gevolgd, welke geleid heeft tot een VCA attest."},{"id":"e4","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-223d637d5d15c786492c3bd4","quote":"in toepassing van het leerplan van de school een opleiding hebben genoten die aantoonbaar voldoet"},{"id":"e5","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-223d637d5d15c786492c3bd4","quote":"geen bouwactiviteiten en is de basisveiligheidsopleiding vanuit strikt juridisch oogpunt niet vereist."},{"id":"e6","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-223d637d5d15c786492c3bd4","quote":"risico’s en preventiemaatregelen van toepassing op een tijdelijke of mobiele bouwplaats."},{"id":"e7","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-e9d7c3fb6bc2bdf89ba641e1","quote":"De opleiding moet in principe gevolgd worden voor de aanvang van de tewerkstelling op de bouwplaats"},{"id":"e8","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-e9d7c3fb6bc2bdf89ba641e1","quote":"en uiterlijk binnen een maand na het begin van die tewerkstelling."},{"id":"e9","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-f4083470bc92a996ea21bec1","quote":"steeds de informatie ontvangen over de specifieke risico’s en preventiemaatregelen eigen aan de"},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-919cede66e6cf5a677f21423","quote":"§ 2. De werknemers die werkzaamheden uitvoeren op een tijdelijke of mobiele bouwplaats worden vermoed te\nbeschikken over de in dit artikel bedoelde basisveiligheidsopleiding, indien één van de volgende voorwaarden is\nvervuld:\n1° ofwel beschikken zij over een attest waaruit blijkt dat zij de kennis bedoeld in § 1 hebben verworven door het\nvolgen van een andere opleiding;\n2° ofwel kunnen zij aantonen dat zij in de afgelopen tien jaar tenminste vijf jaar ervaring hebben verworven"},{"id":"e11","sourceId":"royal-decree-2001-01-25","passageId":"p-919cede66e6cf5a677f21423","quote":"door het uitvoeren van werkzaamheden op een tijdelijke of mobiele bouwplaats."},{"id":"e12","sourceId":"royal-decree-2001-01-25","passageId":"p-17981b81b30bf843149fd866","quote":"De bepaling van artikel 50bis doet geen afbreuk aan de strengere regels of praktijken die van\ntoepassing zijn:\n1° in een bepaalde sector of onderneming;"}],"actor":{"text":"Contractors who take interns or dual-learning pupils on a temporary or mobile site.","evidenceIds":["e1","e2"]},"action":{"text":"Interns are assimilated to workers, so the basic safety training must have been followed.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"An intern with a VCA certificate obtained at school, or whose school curriculum demonstrably met the objectives of the basic safety training, can be exempted.","evidenceIds":["e3","e4"]},{"text":"Observation-only interns visiting a site do not perform construction activities, so the training is not legally required (though strongly advised); they must still be informed of the site risks and measures.","evidenceIds":["e5","e6"]},{"text":"Law, royal decree of 25 January 2001, art. 50bis, § 2: a worker is presumed to have the basic safety training with a certificate showing that the knowledge was acquired through another training, or on showing at least five years of experience in the last ten years from work on a temporary or mobile site. Stricter rules or practices of a sector or undertaking remain applicable (art. 50ter).","evidenceIds":["e10","e11","e12"]}],"timing":[{"text":"In principle before starting work on the site and at the latest within one month after starting; an exempted intern must still receive the site-specific risk information.","evidenceIds":["e7","e8","e9"]}],"limitations":["Source: FOD WASO 'Vragen en antwoorden in verband met het KB basisveiligheidsopleiding', version of 2 June 2026 (archived PDF). This is guidance by the federal public service, not law and not a legal duty in itself; it interprets arts. 50bis to 50septies of the royal decree of 25 January 2001 (inserted by the royal decree of 7 April 2023, in force 15 April 2023). Current force on 8 December 2026 not certified.","The FAQ also says specific rules on young workers apply; they were not read.","The presumption of art. 50bis, § 2 is cited from royal-decree-2001-01-25 (Justel text consolidated to 18 April 2023); later amendments of the decree were not checked.","LR5 improvement 2026-12-10: split from lk-d9a1ce9e-c46f-4c04-8790-ca62ef18ec41, which joined interns, job students and agency workers of two different kinds with different actors and sources. Research proposition, not validated; not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions. For Flie: the exemption is the company's own entry; Flie never blocks a worker on it."],"relationships":[{"type":"SPLIT_FROM","target":"lk-d9a1ce9e-c46f-4c04-8790-ca62ef18ec41","evidenceIds":["e1","e3"],"note":"Atomic successor of the compound record."}]}
```

## lk-15dbf51a-9b06-43b8-809e-5c39be5b0916

- inputSha256: `8a42eeb42bd03cb5eb2d6acbb311d480b7dc4aaaedd939cc3fae4f0837dfaf67`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-73b71d22e5786f312ac47f5b (context), fps-employment-posting-sheet-pc124-en/p-b32d54becb6ec94b15037052 (cited), fps-employment-posting-sheet-pc124-en/p-534c6f8dde347c1aa9361eed (cited), fps-employment-posting-sheet-pc124-fr/p-1717f8aa7ed5e577ebda13dd (context), fps-employment-posting-sheet-pc124-fr/p-5d0869da185ecb95fbb67f2c (cited), fps-employment-posting-sheet-pc124-fr/p-fd9ff3f7b8a7be2851dc4f47 (cited), fps-employment-posting-sheet-pc124-en/p-e5329d98c176b1761ba1f84a (cited), fps-employment-posting-sheet-pc124-fr/p-4819fc22911347f3652fb298 (context), pc124-travel-cao-2019-binding-2020-09-06/p-64c733c503a868bb4f127292 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-954001785c527da755c820e5 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-d7f0a0db5d684e3ca911dec5 (cited), fps-employment-posting-sheet-pc124-en/p-46c8763cc0c3b461962e8f6d (cited), pc124-travel-cao-2019-binding-2020-09-06/p-e44829585be2fbef060941d4 (context), pc124-travel-cao-2019-binding-2020-09-06/p-49dfe9b21cff230147645817 (context), pc124-travel-cao-2019-binding-2020-09-06/p-f225974f6fee2172acb7043b (cited), pc124-travel-cao-2019-binding-2020-09-06/p-f0ca026f5264d89acb617943 (context), pc124-travel-cao-2019-binding-2020-09-06/p-8aa3cbef3ac35284d294b7b9 (context), pc124-travel-cao-2019-binding-2020-09-06/p-b89727b6d49ff2e7e3191202 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-07202676326dc00d245a7580 (context), fps-employment-posting-sheet-pc124-en/p-7ebbe87a3f17046b8c70091a (context), pc124-travel-cao-2019-binding-2020-09-06/p-4aea565dda6372420894a8dd (cited), pc124-travel-cao-2019-binding-2020-09-06/p-c40548867028329640005dea (cited), pc124-travel-cao-2019-binding-2020-09-06/p-cced9b5fcab7ed9996a0ea7d (cited), pc124-travel-cao-binding-2024-09-01/p-6891b8ffff0f71a68f016629 (context), pc124-travel-cao-binding-2024-09-01/p-c9161992e2d90cd627b15edb (cited), pc124-travel-cao-binding-2024-09-01/p-764f2e088b03c8b93b717d9d (context), pc124-travel-cao-2019-binding-2020-09-06/p-85a59317d3973ab6969be3e4 (context), pc124-travel-cao-binding-2024-09-01/p-ec08af7588c73f51f927e13e (cited), pc124-travel-cao-binding-2024-09-01/p-c35d901a488c4c48d9861cb4 (context), pc124-travel-cao-2019-binding-2020-09-06/p-b2e31b08ac953248532881dc (cited), pc124-travel-cao-2019-binding-2020-09-06/p-2ea7b7bdf00ece43f5a51340 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-a53255fc3d1bd0c39471a5c5 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-travel-cao-2019-binding-2020-09-06/p-395fa474b54ce7bd07c581f1 (context), pc124-travel-cao-binding-2024-09-01/p-bf5a564835d225cf78d2f020 (cited), pc124-travel-cao-binding-2024-09-01/p-e48e5738f9a37663b00c4bf9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-15dbf51a-9b06-43b8-809e-5c39be5b0916","kind":"financial","title":"PC 124 mobility allowance (travel CLA 156421 art. 5 §§ 1-3): due for all kilometres if the actual daily total is at least 10 km; EUR 0.0870 per train-map km for train users; per-km table by daily distance for other means (EUR 0.0619 to 0.0868), from 1 December 2019","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-b32d54becb6ec94b15037052","quote":"§1. Provided that the actual total distance travelled per day is at least 10 km, the mobility"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-5d0869da185ecb95fbb67f2c","quote":"Art. 5. § 1er. Pour autant que la distance totale réelle parcourue par jour est d'au moins 10 kilomètres,"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-534c6f8dde347c1aa9361eed","quote":"0.0870 multiplied by the number of kilometres mentioned on the train map or on the SNCB website."},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-fd9ff3f7b8a7be2851dc4f47","quote":"égal à 0,0870 EUR multiplié par le nombre de kilomètres mentionné sur la carte-train ou sur le site web"},{"id":"e5","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-954001785c527da755c820e5","quote":"is het dagbedrag van de mobiliteitsvergoeding gelijk aan 0,0870 EUR vermenigvuldigd met het aantal kilometers vermeld op de treinkaart of op de website van de NMBS."},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e5329d98c176b1761ba1f84a","quote":"0 -59 km 0.0619 EUR"},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e5329d98c176b1761ba1f84a","quote":"260 km and + 0.0868 EUR"},{"id":"e8","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-d7f0a0db5d684e3ca911dec5","quote":"0 tot 59 km 0,0619 EUR"},{"id":"e9","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-d7f0a0db5d684e3ca911dec5","quote":"260 km en meer 0,0868 EUR"},{"id":"e10","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f225974f6fee2172acb7043b","quote":"Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019"},{"id":"e11","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-b89727b6d49ff2e7e3191202","quote":"Ze wordt aangevuld met een mobiliteitsvergoeding die de arbeider eveneens geniet wanneer hij zich verplaatst met een voertuig dat de werkgever ter beschikking stelt."},{"id":"e12","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-b89727b6d49ff2e7e3191202","quote":"genieten de arbeiders van een terugbetaling van de reiskosten zoals hierna bepaald voor de eventuele verplaatsing tussen hun woonplaats en de opstapplaats en van de mobiliteitsvergoeding over het ganse traject."},{"id":"e13","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-46c8763cc0c3b461962e8f6d","quote":"§4. By way of derogation from §3, the basic amounts of the mobility allowance for workers who, at the"},{"id":"e14","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-4aea565dda6372420894a8dd","quote":"In afwijking op §§ 3 en 4 heeft de arbeider die personeel naar en van de werkplaats vervoert, buiten de werkuren met een voertuig ter beschikking gesteld door de werkgever, gelet op de afstanden die moeten worden afgelegd en de bijzondere onkosten eigen aan de werkgever, recht ten titel van forfaitaire compensatie op een gecorrigeerde mobiliteitsvergoeding. Deze is gelijk aan 0,1579 EUR per werkelijk afgelegde kilometer vanaf de eerste kilometer. Bestaande onkostenvergoedingen die minstens gelijkwaardig zijn blijven van kracht."},{"id":"e15","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-c40548867028329640005dea","quote":"§ 6. De bestuurder die geen personeel vervoert en niet voldoet aan de voorwaarden bepaald in § 4, ontvangt de mobiliteitsvergoeding \"passagier\" zoals bepaald in § 3."},{"id":"e16","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-c9161992e2d90cd627b15edb","quote":"\"Art. 6. De arbeider die zich met de fiets verplaatst, ontvangt een fietsvergoeding in plaats van de terugbetaling van de reiskosten en de mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 van deze collectieve arbeidsovereenkomst."},{"id":"e17","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-64c733c503a868bb4f127292","quote":"Art. 5. § 1. Voor zover de werkelijke totale afstand die per dag wordt afgelegd minstens 10 kilometers bedraagt, is de mobiliteitsvergoeding verschuldigd voor alle werkelijk afgelegde kilometers."},{"id":"e18","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-ec08af7588c73f51f927e13e","quote":"Art. 6. Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2023."},{"id":"e19","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f225974f6fee2172acb7043b","quote":"Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019 en wordt gesloten voor onbepaalde duur, met dien verstande dat deze ten allen tijde kan worden aangepast aan de bepalingen van andere collectieve arbeidsovereenkomsten gesloten in het Paritair Comité voor het bouwbedrijf."},{"id":"e20","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-2ea7b7bdf00ece43f5a51340","quote":"6 SEPTEMBER 2020. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 30 september 2019, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de tegemoetkoming in de reiskosten"},{"id":"e21","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-b2e31b08ac953248532881dc","quote":"Inhoudstafel van 7 oktober 2020"},{"id":"e22","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e24","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-cced9b5fcab7ed9996a0ea7d","quote":"Art. 6. De arbeider die zich met de fiets verplaatst, ontvangt een fietsvergoeding in plaats van de terugbetaling van de reiskosten en de mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 van deze collectieve arbeidsovereenkomst."},{"id":"e25","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-bf5a564835d225cf78d2f020","quote":"Inhoudstafel van 7 januari 2025"}],"actor":{"text":"Employer of PC 124 manual workers travelling between home and work.","evidenceIds":["e1","e2","e17"]},"action":{"text":"Must pay the mobility allowance for all kilometres actually travelled provided the actual total daily distance is at least 10 km.","evidenceIds":["e1","e2","e17"]},"conditions":[{"text":"The mobility allowance is also due when the worker travels in a vehicle the employer provides; in that case it is due over the whole journey (art. 2 § 2 of the 2019 agreement).","evidenceIds":["e11","e12"]}],"exceptions":[{"text":"Workers who at the employer's request travel alone to the site in a commercial vehicle and for whom collective transport is not possible (art. 5 § 4) get a separate, higher table instead of the § 3 table; recorded in lk-856f12eb-9588-4e49-8f52-cd65598edd15.","evidenceIds":["e13"]},{"text":"A worker who drives staff to and from the workplace outside working hours in an employer vehicle (art. 5 § 5, derogating from §§ 3 and 4) gets a corrected mobility allowance per kilometre from the first kilometre instead; its amount and effective date are recorded in lk-5c6e3d64-05e7-47b7-a494-1af97f74784c, lk-4da50b71-aa03-4c62-a61d-d3dfbc2ae778 and lk-4c0758e1-a6d5-407f-b86e-24cff272902b.","evidenceIds":["e14"]},{"text":"A driver who carries no staff and does not meet the § 4 conditions receives the 'passenger' allowance of § 3 (art. 5 § 6).","evidenceIds":["e15"]},{"text":"A worker who travels by bicycle receives a bicycle allowance instead of the travel-cost reimbursement and the mobility allowance of arts. 4 and 5 (art. 6 of the 2019 agreement; the same in art. 6 as replaced from 1 September 2023 by the agreement of 26 June 2023, 181686/CO/124, made binding by royal decree of 1 September 2024, Gazette of 7 January 2025, so generally binding from 7 January 2024); the bicycle amount is recorded in lk-1983b488-67dc-458e-af80-61a4e74a59df.","evidenceIds":["e16","e24","e18","e25","e22","e23"]}],"timing":[{"text":"The train rate (EUR 0.0870) and the § 3 table (EUR 0.0619-0.0868) come from the agreement of 30 September 2019 (156421/CO/124), in force 1 December 2019 and made binding by royal decree of 6 September 2020.","evidenceIds":["e10","e8","e9","e5"]},{"text":"Binding force: under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication. The royal decree of 6 September 2020 was published in the Gazette of 7 October 2020 and the agreement starts on 1 December 2019, less than a year earlier, so art. 5 §§ 1-3 binds all PC 124 employers and workers from 1 December 2019.","evidenceIds":["e20","e21","e10","e22","e23"]}],"quantities":[{"text":"Train: EUR 0.0870 x train-map kilometres per day.","evidenceIds":["e3","e4","e5"]},{"text":"Other means: per-km basic amount by total daily round-trip distance, from EUR 0.0619 (0-59 km) to EUR 0.0868 (260 km and more), multiplied by all kilometres.","evidenceIds":["e6","e7","e8","e9"]}],"limitations":["Split successor of lk-21f41c43-76ff-4ee5-8a24-c0c1b420383d (LR5 improvement 2026-12-11), keeping its art. 5 §§ 1-3 and art. 2 § 2 claims and their evidence; the binding text of art. 5 § 1 (royal decree of 6 September 2020, p-64c733c503a868bb4f127292) is added.","Sources: the binding text of the travel agreement of 30 September 2019 (royal decree of 6 September 2020) and the FPS Employment posting information sheet for joint committee 124 (EN and FR, latest modification 13/10/2026; official guidance, not law).","The same art. 5 §§ 1-3 rule is also recorded from the deposited agreement in lk-110377b1-8485-4e3d-a7bd-856be708a419; the two records are duplicate candidates for a later merge.","The agreement of 5 February 2026 (198496, binding force requested, not a binding instrument in the archive) amends arts. 1, 6 and 10 per the posting sheet, not art. 5; its values are not the default. Amounts may be replaced by later agreements; check the current text.","Current applicability is unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-21f41c43-76ff-4ee5-8a24-c0c1b420383d","evidenceIds":["e1","e8"],"note":"Atomic successor: art. 5 §§ 1-3 (10 km threshold, train rate, § 3 table) and the art. 2 § 2 employer-vehicle condition of the compound original."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-12-01","evidenceIds":["e10","e19"],"note":"Start date set by art. 12 § 1 of the agreement for art. 5 §§ 1-3 and art. 2; the archived agreement of 26 June 2023 changes only arts. 5 § 4, 6 and 10, from 1 September 2023, which concerns only the exceptions of this record."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2375598e-871e-4bff-9d72-627d3a613591

- inputSha256: `3f9fdf08946822d9e3932091fdd75be15118f75715b8c158496af0bc20f8c9e7`
- dependencyDigests: `{}`
- passages: fod-withholding-summary/p-7d275ac1bae4cd3b1dfdf15d (context), fod-withholding-summary/p-bb3016ab7e89cad74bd79a03 (cited), fod-withholding-summary/p-2fbf3cbd2e44a7e37db5de97 (cited), fod-withholding-summary/p-39168b501d50d68e112c51c8 (cited), fod-withholding-summary/p-59fec9d82d85eaa7892ee225 (context), fod-withholding-summary/p-b369cdfc92fec052536787f2 (cited), fod-withholding-summary/p-e68feaa3cde47573efd4cb06 (context), recovery-code-art-58/p-82386ce7af8b966824855dbc (context), recovery-code-art-58/p-54dfe4105857b24085801843 (cited), recovery-code-art-55/p-09cd636441a49a7fcd17daae (context), recovery-code-art-55/p-0092b24d6492a5a0f04cfbbd (cited), recovery-code-art-55/p-0efd8e5d3aecc5d521db4e14 (cited), recovery-code-art-55/p-bb3b7b39b51fa15c5cb201df (context), recovery-code-art-55/p-2bba2ae34f1f7d38f95a79c2 (cited), recovery-code-art-55/p-ca666b97bb201a4a20e8cb9b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2375598e-871e-4bff-9d72-627d3a613591","kind":"obligation","title":"Tax withholding (FOD Financiën): principals and contractors in construction (incl. ready-mix concrete), security and meat sectors check tax debts of contractors and withhold and pay a percentage of the invoice","actor":{"text":"Principals, contractors and subcontractors who carry out or have carried out activities in construction (including delivery of ready-mix concrete), security/surveillance services or the meat sector.","evidenceIds":["e1","e2"]},"action":{"text":"Per the FOD Financiën page (guidance): check whether their contractors or subcontractors have tax and non-tax debts (via checkinhoudingsplicht.be) and, if so, withhold a percentage of the invoice amount and pay it to FOD Financiën. The statute (art. 55 WMGI) imposes the withholding where the co-contractor has debts at the moment of payment and makes the FOD Financiën public database evidential for arts. 54 and 55; it does not itself state a separate duty to check. The page notes that a separate social security withholding obligation also exists.","evidenceIds":["e3","e4","e5","e6","e7","e9","e10"]},"conditions":[{"text":"The contractor or subcontractor has tax or non-tax debts at the moment of payment (art. 55, § 1, WMGI; the page does not state the moment).","evidenceIds":["e4","e9"]}],"exceptions":[{"text":"Per the FOD Financiën page (guidance): certain agriculture, horticulture and forestry activities are excluded from the construction scope. The page gives no legal basis here; the scope of the works is set by art. 53, first paragraph, 1°, WMGI (see limitations).","evidenceIds":["e1"]},{"text":"Arts. 54 and 55 WMGI do not apply to a natural-person principal in so far as he has the works of art. 53, first paragraph, 1°, carried out for purely private purposes (art. 58 WMGI).","evidenceIds":["e8"]}],"quantities":[{"text":"Law (art. 55, §§ 1 and 2, WMGI): 15 percent of the amount owed, excluding VAT. Where the invoice presented is equal to or above EUR 7,143, § 5 has the payer who finds through the FOD Financiën database that he must withhold invite the co-contractor to produce a certificate showing the amount of the debt, which can limit the withholding to the debt; if the co-contractor confirms that the debts are higher than the withholding, or does not produce the certificate within one month of the request, the payer must withhold and pay the 15 percent (see lk-a720aeae-8271-4660-a27d-9f77632bcf5e). The page itself speaks only of 'een bepaald percentage van het factuurbedrag'.","evidenceIds":["e11","e12","e13","e4","e14"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","FOD Financiën web page: administrative guidance, not law. The underlying law is arts. 53 to 55 of the Recovery Code (WMGI) of 13 April 2019, art. 393 of the Income Tax Code 1992 and the royal decree of 27 December 2007; read those texts, archived as recovery-code-art-53 to recovery-code-art-55, income-tax-code-art-393 (version 'inkomsten 2027') and royal-decree-2007-12-27.","The page does not state the rate; the 15% rate is in recovery-code-art-55 § 1 and § 2 (p-0092b24d6492a5a0f04cfbbd, p-0efd8e5d3aecc5d521db4e14). A separate social security withholding exists (RSZ, RSVZ); the footnote cites art. 55 WMGI and former art. 403 WIB 92.","Cross-check 2026-12-08: the social 35 percent withholding is in social-security-act-1969 art. 30bis § 4 (p-07a31f6a647d23be01194a45). The sectors on the page match recovery-code-art-53 (works under art. 20 § 2 of VAT royal decree no. 1 and ready-mix concrete, p-8e32324d6420a081a27645cc) and royal-decree-2007-12-27 arts. 1 and 2 (security and meat sectors, p-e66fe06fdaeab2b70c6c0a6d, p-01d0268de2b5560e05ca3ee9). Current force not certified.","Cross-check 2026-12-08: check-inhoudingsplicht-service (p-da377294603a9bb0e83d0da3, p-cdd7d06a747d6d00ebdd8a10), the FOD Financiën and RSZ check-service page (not law, undated), gives the same three areas (works in immovable property, guarding and surveillance services, certain meat-sector activities) and says the tax withholding covers non-fiscal debts whose collection is entrusted by law to FOD Financiën.","Cross-check 2026-12-08: dlpa-withholding-self-employed-2026-10-01 (private-sector commentary, not law and not an official RSVZ, RSZ or FOD Financiën position; it carries less weight than their guidance and none against the law text; p-a1c29d4f3fec3af9eb3cc400, p-234261845802ecc2b5a7d0f5) confirms that the RSVZ withholding comes on top of the existing tax and RSZ withholding, that an enterprise designated for both RSZ and tax debts is not also designated for RSVZ debts, and that total withholding across all regimes never exceeds 50% of the invoice excluding VAT; its table of combined percentages is an image not in the archived text, so it gives no tax percentage. securex-withholding-construction-cleaning-faq covers only the RSVZ part. Neither settles a point of the tax regime; the tax rate remains as in recovery-code-art-55.","LR5 improvement 2026-12-10: Art. 58 WMGI exclusion of a natural-person principal acting for purely private purposes added as an exception; the checking step labelled as the page's practical instruction and the condition tied to the moment of payment (art. 55, §§ 1 and 5, WMGI).","LR5 improvement 2026-12-10 (round 26): the 15% rate of art. 55, §§ 1 and 2, WMGI (e11, e12) and the EUR 7,143 certificate route of § 5 (e13) moved from the limitations into a quantity; the agriculture, horticulture and forestry exclusion labelled as the page's statement."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"fod-withholding-summary","passageId":"p-bb3016ab7e89cad74bd79a03","quote":"in de bouwsector, met inbegrip van de levering van stortklaar beton1"},{"id":"e2","sourceId":"fod-withholding-summary","passageId":"p-bb3016ab7e89cad74bd79a03","quote":"in de sector van de bewakings- en/of toezichtsdiensten2,"},{"id":"e3","sourceId":"fod-withholding-summary","passageId":"p-2fbf3cbd2e44a7e37db5de97","quote":"Die opdrachtgevers, aannemers en onderaannemers moeten nagaan of hun aannemers of onderaannemers fiscale en niet-fiscale schulden hebben."},{"id":"e4","sourceId":"fod-withholding-summary","passageId":"p-2fbf3cbd2e44a7e37db5de97","quote":"Als dat het geval is, moeten zij een bepaald percentage van het factuurbedrag inhouden en doorstorten aan de FOD Financiën4."},{"id":"e5","sourceId":"fod-withholding-summary","passageId":"p-2fbf3cbd2e44a7e37db5de97","quote":"Opgelet: ook voor de Sociale Zekerheid bestaat er een inhoudingsplicht."},{"id":"e6","sourceId":"fod-withholding-summary","passageId":"p-39168b501d50d68e112c51c8","quote":"Ga na of de aannemer of de onderaannemer fiscale of niet-fiscale (of sociale) schulden heeft via checkinhoudingsplicht.be(externe link)."},{"id":"e7","sourceId":"fod-withholding-summary","passageId":"p-b369cdfc92fec052536787f2","quote":"4 Artikel 55 WMGI en/of het artikel 403 WIB 92, oud."},{"id":"e8","sourceId":"recovery-code-art-58","passageId":"p-54dfe4105857b24085801843","quote":"De artikelen 54 en 55 zijn niet van toepassing op de opdrachtgever-natuurlijke persoon in de mate dat hij voor louter privédoeleinden"},{"id":"e9","sourceId":"recovery-code-art-55","passageId":"p-0092b24d6492a5a0f04cfbbd","quote":"een aannemer die op het ogenblik van de betaling fiscale en niet-fiscale schulden heeft"},{"id":"e10","sourceId":"recovery-code-art-55","passageId":"p-2bba2ae34f1f7d38f95a79c2","quote":"een gegevensbank ter beschikking van het publiek die bewijskracht heeft voor de toepassing van de artikelen 54 en 55"},{"id":"e11","sourceId":"recovery-code-art-55","passageId":"p-0092b24d6492a5a0f04cfbbd","quote":"is verplicht bij die betaling 15 percent van het door hem verschuldigde bedrag, exclusief belasting over de toegevoegde waarde"},{"id":"e12","sourceId":"recovery-code-art-55","passageId":"p-0efd8e5d3aecc5d521db4e14","quote":"is verplicht bij die betaling 15 percent van het door hem verschuldigde bedrag, exclusief belasting over de toegevoegde waarde"},{"id":"e13","sourceId":"recovery-code-art-55","passageId":"p-2bba2ae34f1f7d38f95a79c2","quote":"wanneer het bedrag van de factuur die hem is voorgelegd hoger is dan of gelijk aan 7.143 euro, nodigt hij zijn medecontractant uit om hem een attest over te leggen dat het bedrag van de schuld weergeeft"},{"id":"e14","sourceId":"recovery-code-art-55","passageId":"p-2bba2ae34f1f7d38f95a79c2","quote":"Indien zijn medecontractant bevestigt dat de fiscale en niet-fiscale schulden hoger zijn dan de te verrichten inhoudingen of wanneer hij het attest niet binnen de maand na de aanvraag overlegt, is de opdrachtgever of de aannemer ertoe gehouden 15 percent van het door hem verschuldigde bedrag, exclusief belasting over de toegevoegde waarde, in te houden en te storten."}]}
```

## lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe

- inputSha256: `06a47691f3707b2e06193a0645c0aff91ec293527f2c63a129a0b90485e4d8cd`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-218ce7c8a39657b788575a02 (context), fps-employment-posting-sheet-pc124-en/p-60c430b8dc87572d80e72ae3 (cited), fps-employment-posting-sheet-pc124-en/p-6db550060d42657aa20adf7f (context), fps-employment-posting-sheet-pc124-en/p-5ae3f9f9a390be9435344e29 (cited), fps-employment-posting-sheet-pc124-en/p-5fa258ca2f8430313c06eef5 (cited), fps-employment-posting-sheet-pc124-en/p-14733e0436cc99b12374fb3f (context), pc124-cao-2014-06-12-working-time-organisation/p-acc7bbf57f64b7e2fda1c1e9 (context), pc124-cao-2014-06-12-working-time-organisation/p-202bad0f8f3bc0762923070d (cited), pc124-cao-2014-06-12-working-time-organisation/p-e531cf2d67ec3bc7c84428b0 (context), pc124-cao-2014-06-12-working-time-organisation/p-fe7437c7a5d96fc606e52fd4 (context), pc124-cao-2014-06-12-working-time-organisation/p-22bff2fb6029b164e38a19ea (cited), pc124-cao-2014-06-12-working-time-organisation/p-36d2b6d503811a773a397f8c (cited), pc124-cao-2014-06-12-working-time-organisation/p-d5ae952339f1b1ba10a2f6fa (context), pc124-cao-2014-06-12-working-time-organisation/p-9df649aa6ff5733ce7b86891 (context), pc124-cao-2014-06-12-working-time-organisation/p-6a4e6bb684fc0f9040f26060 (cited), pc124-cao-2014-06-12-working-time-organisation/p-1a3a759d24ed8328955d1db2 (context), pc124-cao-2014-06-12-working-time-organisation/p-bd70deb8bff18c17a1f207f3 (context), pc124-cao-2014-06-12-working-time-organisation/p-39e6e5878da28573cb26b6a5 (cited), pc124-cao-2014-06-12-working-time-organisation/p-c8b8171120786a44943da725 (context), pc124-cao-2014-06-12-working-time-organisation/p-d2ca8b9298e38a1feaddaa38 (context), pc124-cao-2014-06-12-working-time-organisation/p-2a7cc5943fd7a93f7153881a (cited), pc124-cao-2014-06-12-working-time-organisation/p-119962e3159f3a08032b7d52 (context), pc124-cao-2014-06-12-working-time-organisation/p-62e7e8e2ccfe2933185c0027 (context), pc124-cao-2014-06-12-working-time-organisation/p-8f9a966615213d70d76ebe81 (cited), pc124-cao-2014-06-12-working-time-organisation/p-049878b4abf79434a42911b9 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-ab8615fd4416b25fc96d91dc (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-6442d2d923f0d57f30303013 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-517c42a425be637afa1fc0a3 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-2152f9d41a99f2823e3b345a (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-d55051bbb9ecf633eea8ec85 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-bd0ab8e30e9b7d33f0c5658b (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-cf7e33d11324c9a35fd44088 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-5149cec3fcd17412981dd2ce (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-3550dab3ca1ccd0acbd60be7 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-f193eaf0f2bf28465df842aa (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-78c6857f57648896d8929002 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-7608da496ba98b97c7b804da (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-901c244c7e09e0ba09998904 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-591fc85f3c2105a6185b3e34 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe","kind":"obligation","title":"PC 124 joint accession agreement (CLA 123050 arts. 7 § 3 and 9): other firms give the union delegation a copy of the completed agreement, have it signed by the employer and union representatives, and send it in duplicate to the chairman of Joint Committee 124 for approval","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-60c430b8dc87572d80e72ae3","quote":"§ 3. The other companies shall use the ad hoc accession form labelled \"joint accession agreement\"."},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-5ae3f9f9a390be9435344e29","quote":"Art. 9.§ 1. For the companies referred to in Article 7, paragraph 3, the employer shall provide a copy of"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-5ae3f9f9a390be9435344e29","quote":"The joint accession agreement is signed by the employer and a representative of each of the unions"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-5ae3f9f9a390be9435344e29","quote":"In the absence of a trade union delegation in the company, the agreement referred to in paragraph 1"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-5fa258ca2f8430313c06eef5","quote":"§ 2. The employer sends the signed joint accession agreement, in accordance with the provisions of"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-202bad0f8f3bc0762923070d","quote":"§ 3. Les autres entreprises utilisent le formulaire"},{"id":"e7","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-22bff2fb6029b164e38a19ea","quote":"l'article 7, paragraphe 3, l'employeur remet à la"},{"id":"e8","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-22bff2fb6029b164e38a19ea","quote":"La convention collective d'adhésion est signée par"},{"id":"e9","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-22bff2fb6029b164e38a19ea","quote":"l'employeur et par un représentant de chacune des"},{"id":"e10","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-22bff2fb6029b164e38a19ea","quote":"A défaut de délégation syndicale dans l'entreprise,"},{"id":"e11","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-22bff2fb6029b164e38a19ea","quote":"l'employeur et par un représentant d'au moins deux"},{"id":"e12","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-36d2b6d503811a773a397f8c","quote":"§ 2. L'employeur communique au Président de la"},{"id":"e13","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-36d2b6d503811a773a397f8c","quote":"en double exemplaire, la copie étant certifiée"},{"id":"e14","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-6a4e6bb684fc0f9040f26060","quote":"verzonden, ter goedkeuring, naar het Beperkt Comité van het Paritair Comité voor"},{"id":"e15","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-39e6e5878da28573cb26b6a5","quote":"dans un délai de six semaines"},{"id":"e16","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-39e6e5878da28573cb26b6a5","quote":"peut être prolongé d'une période de deux"},{"id":"e17","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-2a7cc5943fd7a93f7153881a","quote":"est considéré comme ayant été approuvé."},{"id":"e18","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-2a7cc5943fd7a93f7153881a","quote":"En cas de refus motivé d'approbation dans le délai"},{"id":"e19","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-8f9a966615213d70d76ebe81","quote":"onbepaalde duur. Ze treedt in werking op 1 januari durée indéterminée. Elle entre en vigueur le\n2014. Zij kan door één der partijen worden 1er janvier 2014. Elle peut être dénoncée par l'une"},{"id":"e20","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-6442d2d923f0d57f30303013","quote":"§ 3. De andere ondernemingen gebruiken het ad hoc-toetredingsformulier met het opschrift \"collectieve toetredingsovereenkomst\"."},{"id":"e21","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-2152f9d41a99f2823e3b345a","quote":"De collectieve toetredingsovereenkomst wordt getekend door de werkgever en een vertegenwoordiger van elk van de vakorganisaties die zitting hebben in het Paritair Comité voor het bouwbedrijf en die vertegenwoordigd zijn in de vakbondsafvaardiging van de onderneming."},{"id":"e22","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-d55051bbb9ecf633eea8ec85","quote":"§ 2. De werkgever stuurt de overeenkomstig de bepalingen van lid 1 en 2 van paragraaf 1 ondertekende collectieve toetredingsovereenkomst naar de voorzitter van het Paritair Comité voor het bouwbedrijf."},{"id":"e23","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-5149cec3fcd17412981dd2ce","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014"},{"id":"e24","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-3550dab3ca1ccd0acbd60be7","quote":"Gegeven te Brussel, 10 april 2015."},{"id":"e25","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-3550dab3ca1ccd0acbd60be7","quote":"(Overeenkomst geregistreerd op 19 augustus 2014 onder het nummer 123050/CO/124)"},{"id":"e26","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-7608da496ba98b97c7b804da","quote":"Ze treedt in werking op 1 januari 2014."},{"id":"e27","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-591fc85f3c2105a6185b3e34","quote":"Inhoudstafel van 6 mei 2015"},{"id":"e28","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e29","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"PC 124 employer acceding to the 143-hour regime that uses the 'joint accession agreement' form.","evidenceIds":["e2","e7"]},"action":{"text":"Must give the union delegation a copy of the duly completed joint accession agreement; the agreement is signed by the employer and a representative of each union that sits on Joint Committee 124 and is represented in the firm's union delegation (without a union delegation, by the employer and a representative of at least two unions sitting on the Joint Committee that are most representative of the firm's manual workers); the employer then sends the signed agreement to the chairman of Joint Committee 124 in duplicate, the copy certified true.","evidenceIds":["e2","e3","e4","e5","e7","e8","e9","e10","e11","e12","e13"]},"conditions":[{"text":"Applies to the firms not covered by art. 7 § 2, that is firms with a union delegation or with 50 or more RSZ/ONSS-declared workers on 30 June of the year before accession (art. 7 § 3).","evidenceIds":["e1","e6"]}],"timing":[{"text":"The agreement is sent for approval by the Restricted Committee of Joint Committee 124. After dispatch, the Restricted Committee decides by reasoned decision within six weeks of the chairman's receipt of the complete file, extendable by two weeks on a member's reasoned request; without a decision in time the document is deemed approved; after a reasoned refusal it cannot be considered made in execution of the CLA (arts. 10-11).","evidenceIds":["e14","e15","e16","e17","e18"]},{"text":"Binding force: the agreement (123050/CO/124) is in force from 1 January 2014 and was made generally binding by the royal decree of 10 April 2015 (Gazette of 6 May 2015), whose annex reproduces arts. 7 to 11. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication, so the agreement is generally binding from 6 May 2014.","evidenceIds":["e23","e24","e25","e20","e21","e22","e26","e27","e28","e29"]}],"limitations":["Sources: deposited bilingual CLA of 12 June 2014 (123050/CO/124, pc124-cao-2014-06-12-working-time-organisation, arts. 7 to 11 and the annexed specimen forms), the royal decree of 10 April 2015 declaring it generally binding (pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10, Gazette of 6 May 2015, with the agreement as annex) and the FPS Employment posting sheets for joint committee 124 (guidance, INSTRUCTION).","The art. 7 § 3 scope is the complement of art. 7 § 2 ('the other companies'); the reading 'with a union delegation or with 50 or more workers' follows from that and is not a separate quotation. The alternative act-of-accession procedure is recorded in lk-7e8dda2f-9dca-40fd-b1d5-af1691495977. The signatories are also recorded in lk-61a7956c-991d-45d2-91b6-ec2778742ca5 and the dispatch for approval in lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e.","LR5 improvement 2026-12-11: split from the compound record lk-861765ba-dbb9-4dc0-b7be-3bb51ffb5079, where this procedure was recorded as a condition of the act-of-accession obligation. The two procedures are alternatives with different actors, chosen by art. 7 §§ 2-3. The deposited CLA 123050 and its specimen form are cited, with the approval step (arts. 10-11).","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-861765ba-dbb9-4dc0-b7be-3bb51ffb5079","evidenceIds":["e7"],"note":"Atomic successor: the joint-accession-agreement procedure of CLA 123050 art. 9 for firms under art. 7 § 3."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e19"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 7, Art. 14, Art. 10, Art. 11."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455

- inputSha256: `520631648f44b7e6d94c160812716ce7d9a34768986048be989f8979695d0a24`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-e1017e5ec3e182a13291f2a7 (context), fps-employment-posting-sheet-pc124-en/p-afc637afbf97262feb9da9a2 (cited), fps-employment-posting-sheet-pc124-en/p-090af73db45f2aab30209eb4 (cited), fps-employment-posting-sheet-pc124-en/p-0c1e7e265e534f349cc5da8d (context), pc124-cao-2014-06-12-working-time-organisation/p-4b41ac51315f844bc06b6c5e (context), pc124-cao-2014-06-12-working-time-organisation/p-5bedb022b48629b69219fe68 (cited), pc124-cao-2014-06-12-working-time-organisation/p-3ba6f49fd6a07bba27b9ac7d (cited), pc124-cao-2014-06-12-working-time-organisation/p-d447cf6b7daa9813f1402742 (context), pc124-cao-2014-06-12-working-time-organisation/p-62e7e8e2ccfe2933185c0027 (context), pc124-cao-2014-06-12-working-time-organisation/p-8f9a966615213d70d76ebe81 (cited), pc124-cao-2014-06-12-working-time-organisation/p-049878b4abf79434a42911b9 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-fdecc95ae80dc6e03d970048 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-ad8134cffde1053909ca2b1b (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-c5fa099f2a7970b464f2ce6b (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-cf7e33d11324c9a35fd44088 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-5149cec3fcd17412981dd2ce (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-3550dab3ca1ccd0acbd60be7 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-f193eaf0f2bf28465df842aa (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-78c6857f57648896d8929002 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-7608da496ba98b97c7b804da (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-901c244c7e09e0ba09998904 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-591fc85f3c2105a6185b3e34 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455","kind":"exception","title":"PC 124 overtime opt-out quota (CLA 123050 art. 5 § 2): hours worked under art. 7 of royal decree no. 213 are outside the 91-hour (143 with accession) quota of hours the worker may choose not to recover; if the worker also exceeds the limits under Labour Act art. 25 or 26 § 1, 3°, the opt-out maximum is 180 hours a year; the worker chooses freely","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-afc637afbf97262feb9da9a2","quote":"and / or the number of hours for which the worker may choose to opt out of compensatory rest from"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-090af73db45f2aab30209eb4","quote":"worker may choose to opt out of compensatory rest, the hours based on Art. 7 of the R.D.No. 213 of"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-090af73db45f2aab30209eb4","quote":"or hours for which the blue collar worker may choose to opt out of compensatory rest amounts to a"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-090af73db45f2aab30209eb4","quote":"The worker is free to opt out or not for these hours."},{"id":"e5","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-5bedb022b48629b69219fe68","quote":"§ 2. Ne sont pas comprises dans ce maximum de"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-5bedb022b48629b69219fe68","quote":"récupérer, les heures fondées sur l'article 7 de"},{"id":"e7","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-5bedb022b48629b69219fe68","quote":"récupérer est égal à 180 heures maximum par"},{"id":"e8","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-5bedb022b48629b69219fe68","quote":"L'ouvrier garde la liberté du choix pour la récupéra"},{"id":"e9","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-5bedb022b48629b69219fe68","quote":"La délégation syndicale a la compétence"},{"id":"e10","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-3ba6f49fd6a07bba27b9ac7d","quote":"choix de l'ouvrier n'est pas respectée."},{"id":"e11","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-8f9a966615213d70d76ebe81","quote":"onbepaalde duur. Ze treedt in werking op 1 januari durée indéterminée. Elle entre en vigueur le\n2014. Zij kan door één der partijen worden 1er janvier 2014. Elle peut être dénoncée par l'une"},{"id":"e12","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-ad8134cffde1053909ca2b1b","quote":"§ 2. Zijn niet begrepen in dit maximum van 91 uur (143 uur in geval van toetreding) per jaar waarvoor de arbeider kan kiezen om af te zien van inhaalrust, de uren gebaseerd op artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983."},{"id":"e13","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-ad8134cffde1053909ca2b1b","quote":"bedraagt het aantal uren waarvoor de arbeider kan kiezen om af te zien van inhaalrust maximaal 180 uur per jaar."},{"id":"e14","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-5149cec3fcd17412981dd2ce","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014"},{"id":"e15","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-3550dab3ca1ccd0acbd60be7","quote":"Gegeven te Brussel, 10 april 2015."},{"id":"e16","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-3550dab3ca1ccd0acbd60be7","quote":"(Overeenkomst geregistreerd op 19 augustus 2014 onder het nummer 123050/CO/124)"},{"id":"e17","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-7608da496ba98b97c7b804da","quote":"Ze treedt in werking op 1 januari 2014."},{"id":"e18","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-591fc85f3c2105a6185b3e34","quote":"Inhoudstafel van 6 mei 2015"},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"PC 124 employers and their manual workers who work overtime.","evidenceIds":["e1","e5"]},"action":{"text":"Hours worked under art. 7 of royal decree no. 213 of 26 September 1983 are not counted in the maximum of 91 hours (143 hours with accession) a year for which the worker may choose not to take compensatory rest; where the company uses art. 7 of royal decree no. 213 and the worker also exceeds the normal working-time limits under Labour Act art. 25 and/or 26 § 1, 3°, the number of hours for which the worker may choose not to take compensatory rest is at most 180 a year.","evidenceIds":["e2","e3","e5","e6","e7","e12","e13"]},"conditions":[{"text":"The worker keeps the free choice whether or not to recover these hours; the union delegation may intervene with the employer if that free choice is not respected.","evidenceIds":["e4","e8","e9","e10"]}],"timing":[{"text":"Binding force: the agreement (123050/CO/124) is in force from 1 January 2014 and was made generally binding by the royal decree of 10 April 2015 (Gazette of 6 May 2015), whose annex reproduces art. 5 § 2. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication, so the agreement is generally binding from 6 May 2014.","evidenceIds":["e14","e15","e16","e12","e13","e17","e18","e19","e20"]}],"quantities":[{"text":"Opt-out quota 91 hours a year (143 with accession); combined maximum 180 hours a year.","evidenceIds":["e1","e3","e5","e7","e12","e13"]}],"limitations":["Sources: deposited bilingual CLA of 12 June 2014 (123050/CO/124, pc124-cao-2014-06-12-working-time-organisation, in force 1 January 2014 per its art. 14 § 1), the royal decree of 10 April 2015 declaring it generally binding (pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10, Gazette of 6 May 2015, with the agreement as annex) and the FPS Employment posting sheet for joint committee 124, English version (guidance, INSTRUCTION). Later amendments to arts. 5 and 6 were not found in the archived PC 124 texts but are not certified absent.","The same rule is also recorded from the deposited CLA in lk-6c05e5c3-b61b-4f1a-b156-03d38f59fb8d; the raising from 91 to 143 hours through accession is covered by lk-0a960278-e03e-40bf-b1be-f538ef987416 and lk-980fb672-e4d9-44be-a863-e2d8476f7a6a. Royal decree no. 213 art. 7 and Labour Act art. 26bis § 2bis were not read in full for this record.","LR5 improvement 2026-12-11: split from the compound record lk-4d22b522-2a7a-45d4-8a9f-dbdce2109910, which joined this rule (art. 5 § 2) with the one-year catch-up period of art. 6 (now lk-f3badd61-a25b-4f29-967c-11da79a2c61d). The catch-up period is the reference period for recovering exceedances, not a timing element of this exception. The deposited CLA 123050 is cited, including the union delegation's competence to intervene (art. 5 § 2, last sentence).","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4d22b522-2a7a-45d4-8a9f-dbdce2109910","evidenceIds":["e5"],"note":"Atomic successor: CLA 123050 art. 5 § 2 (hours under royal decree no. 213 art. 7 outside the opt-out quota; 180-hour combined maximum)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e11"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 26."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-510c865b-c1e9-480f-b076-0cf8d9f5900f

- inputSha256: `427f65f556ecd367bb41e4470a178458681fb0b623feb0802e530a98971826d8`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-477c493de4364d36d50e2b60 (cited), fps-employment-posting-sheet-pc124-en/p-b42c5c5e1624312c1f06590e (cited), fps-employment-posting-sheet-pc124-en/p-5667e278739321fae39d34b3 (context), fps-employment-posting-sheet-pc124-en/p-d3e6aa8505422bb9cbdec621 (context), fps-employment-posting-sheet-pc124-fr/p-9465024ee3ca76d85f4b172c (context), fps-employment-posting-sheet-pc124-fr/p-96fb8e07d1421538dc84a3f1 (cited), fps-employment-posting-sheet-pc124-fr/p-a870c1b45e7d3a0799c769cc (context), fps-employment-posting-sheet-pc124-en/p-f7e1aa2f4aacb1961feeb337 (context), fps-employment-posting-sheet-pc124-en/p-0f121f79560c13055d43ef34 (cited), fps-employment-posting-sheet-pc124-en/p-5de34b6f9f8ab9ab550d87ac (context), pc124-cao-2014-06-12-worker-categories/p-4450e199c96195c8fbfb7918 (cited), pc124-cao-2014-06-12-worker-categories/p-217e707b42c30b48cca0c5cc (cited), pc124-cao-2014-06-12-worker-categories/p-eb71579dab24306c596eab3f (context), pc124-cao-2014-06-12-worker-categories/p-f7c24ccf32523a0794b6c081 (context), pc124-cao-2014-06-12-worker-categories/p-0b3f3f55c4cf977d0fece055 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-56365ba80b77603adfd856eb (context), pc124-worker-categories-cao-binding-2015-04-10/p-643781e84eff6d4a22698310 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-11b8609f9cb61900f1cfb7d0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-f027bc07e4321f64ce4aee15 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d2909e4e07183525c5114f89 (context), pc124-worker-categories-cao-binding-2015-04-10/p-efaeb3e59ae2406a53feeb19 (context), pc124-worker-categories-cao-binding-2015-04-10/p-e0e0d220b057ce1e1d426af6 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d5a322884fb004722f7e3360 (context), pc124-worker-categories-cao-binding-2015-04-10/p-84506925f001df52996d2eb0 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-24e406a644ff851ff24c1896 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-4962b864d41cbe12267d8ccc (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), fps-employment-posting-sheet-pc124-nl/p-f8c1742789f3c973337305d5 (context), fps-employment-posting-sheet-pc124-nl/p-c3ae467862c992d21a3236fe (cited), fps-employment-posting-sheet-pc124-nl/p-7887b7561a443442f336a316 (context), pc124-worker-categories-cao-binding-2015-04-10/p-0fc211e347dba439be36ab2a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-510c865b-c1e9-480f-b076-0cf8d9f5900f","kind":"financial","title":"PC 124 team leader pay: at least 10% above the wage of his own category (or of the highest-qualified team member); the posting sheet's euro amounts are guidance and its team leader (IV) amount is below that minimum","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-b42c5c5e1624312c1f06590e","quote":"The hourly wage of the Head of a team has to be at least 10% higher than the wage."},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-b42c5c5e1624312c1f06590e","quote":"wage paid to the head of a team may not be inferior to the conventional wage of the blue collar"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-b42c5c5e1624312c1f06590e","quote":"This CLA comes into effect on 1 July 2014 for an indefinite period"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-477c493de4364d36d50e2b60","quote":"Hourly schedule (on weekly basis) 40 hours/week – (Last update: 01/10/2026)"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-96fb8e07d1421538dc84a3f1","quote":"Le chef d'équipe a droit à un salaire horaire dépassant d'au moins 10% celui correspondant à sa"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-96fb8e07d1421538dc84a3f1","quote":"Cette CCT entre en vigueur le 1er janvier 2009 pour une durée indéterminée."},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-96fb8e07d1421538dc84a3f1","quote":"Cat. IA (Cat. I + 5%) 19,680 €"},{"id":"e8","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-96fb8e07d1421538dc84a3f1","quote":"Chef d'équipe (III) (Cat. III + 10%) 23,379 €"},{"id":"e9","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-96fb8e07d1421538dc84a3f1","quote":"Contremaître (Cat. IV + 20%) 27,003 €"},{"id":"e10","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-96fb8e07d1421538dc84a3f1","quote":"Cat. IV 22,561 €"},{"id":"e11","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-0f121f79560c13055d43ef34","quote":"Art. 14.. Under “team-leader” is to be understood: the blue-collar worker who is assisted by various"},{"id":"e12","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-217e707b42c30b48cca0c5cc","quote":"Artikel 15. Deze CAO treedt in werking op 1 juli 2014"},{"id":"e13","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-217e707b42c30b48cca0c5cc","quote":"l er juillet 2014 et remplace les chapitres 3, 4 et 9 de"},{"id":"e14","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-4450e199c96195c8fbfb7918","quote":"professionnelle la plus élevée, majoré de 10%."},{"id":"e15","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-4450e199c96195c8fbfb7918","quote":"Le chef d'équipe est celui qui est aidé de plusieurs"},{"id":"e16","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-0b3f3f55c4cf977d0fece055","quote":"op een uurloon dat ten minste 20% hoger ligt dan het"},{"id":"e17","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e18","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e19","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-f027bc07e4321f64ce4aee15","quote":"MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD"},{"id":"e20","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e0e0d220b057ce1e1d426af6","quote":"onder het nummer 123570/CO/124)"},{"id":"e21","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-24e406a644ff851ff24c1896","quote":"1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve"},{"id":"e22","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-84506925f001df52996d2eb0","quote":"De ploegbaas heeft recht op een uurloon dat ten minste 10 pct. hoger"},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e24","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e25","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-4450e199c96195c8fbfb7918","quote":"ouvriers et qui surveille un travail requérant sa parti-"},{"id":"e26","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-4450e199c96195c8fbfb7918","quote":"handenarbeid pleegt te verrichten."},{"id":"e27","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-c3ae467862c992d21a3236fe","quote":"Deze CAO treedt in werking op 1 juli 2014 voor een onbepaalde duur"},{"id":"e28","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-c3ae467862c992d21a3236fe","quote":"De Ploegbaas heeft recht op een uurloon dat ten minste 10% hoger ligt dan datgene wat overeenkomt"},{"id":"e29","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-96fb8e07d1421538dc84a3f1","quote":"Cat. III 21,254 €"},{"id":"e30","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-96fb8e07d1421538dc84a3f1","quote":"Chef d'équipe (IV) (Cat. IV + 10%) 24,790 €"},{"id":"e31","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-4962b864d41cbe12267d8ccc","quote":"moins 20 p.c. le salaire de l’ouvrier de la catégorie IV. 20 pct. hoger ligt dan het loon van de arbeider van de categorie IV."}],"actor":{"text":"Employer of a PC 124 manual worker acting as team leader (\"chef d'équipe\").","evidenceIds":["e1","e5","e11"]},"action":{"text":"Must pay the team leader an hourly wage at least 10% above the wage of his own qualification; for a team of workers with different qualifications, at least the conventional wage of the highest-qualified worker plus 10%.","evidenceIds":["e1","e2","e5","e14","e28"]},"conditions":[{"text":"A team leader is a manual worker who is assisted by several workers and supervises work in which he himself takes part manually (FR: 'requérant sa participation manuelle'; NL: 'waarbij hij handenarbeid pleegt te verrichten').","evidenceIds":["e11","e15","e25","e26"]}],"timing":[{"text":"Agreement 123570 of 12 June 2014 enters into force on 1 July 2014 (art. 15) and replaces chapters 3, 4 and 9 of the agreement of 13 October 2011 on working conditions (106851); the EN and NL sheets give the same date. The FR sheet gives 1 January 2009 for the same CLA reference, which the agreement does not support.","evidenceIds":["e3","e6","e12","e13","e27"]},{"text":"Binding force: agreement 123570/CO/124 was made generally binding by the royal decree of 10 April 2015 (Gazette of 29 April 2015), which reproduces the agreement as annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement starts on 1 July 2014, less than a year before 29 April 2015, so it binds all PC 124 employers and workers from 1 July 2014.","evidenceIds":["e17","e18","e19","e20","e21","e22","e23","e24"]}],"quantities":[{"text":"Binding minimum (art. 14 of agreement 123570): the team leader's hourly wage is at least 1.10 x the wage of his own category, and in a team of workers with different qualifications at least 1.10 x the conventional wage of the highest-qualified worker. The category wages in force (for example after the indexation of 1 October 2026) are not set by an archived binding instrument, so the minimum in euro is unknown here.","evidenceIds":["e1","e2","e5","e14","e22","e28"]},{"text":"Guidance only (FPS posting sheet, 40-hour week, last update 01/10/2026; it never sets the value): cat. IA EUR 19.680, cat. III EUR 21.254, cat. IV EUR 22.561, team leader (III) EUR 23.379 (= 1.10 x 21.254), team leader (IV) EUR 24.790. On the sheet's own cat. IV figure, art. 14 requires at least 1.10 x 22.561 = EUR 24.817, so the sheet's team leader (IV) amount is EUR 0.027 below the binding minimum and conflicts with it; the binding percentage rule prevails; recorded as documentation only in Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d row 65.","evidenceIds":["e4","e7","e8","e10","e29","e30"]},{"text":"Context, a separate rule (foreman, art. 13, recorded in lk-97bd6450-8ae7-420f-bd35-e9bff2754e74 and not part of this proposition): at least 20% above the category IV wage. The sheet's foreman amount EUR 27.003 is below 1.20 x 22.561 = EUR 27.073 on the sheet's own cat. IV figure and conflicts with art. 13 in the same way (same register row 65).","evidenceIds":["e9","e10","e16","e31"]}],"limitations":["Research packages rq-71b508a05695838280846127844d2d4f, rq-7ced6afe4056f7cb5631b0145eae8fc5 (batch P1-034). Passages cited as surrounding context or as the parallel language version, outside these packages: p-477c493de4364d36d50e2b60.","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Sheet error: EN p-b42c5c5e1624312c1f06590e says the CLA of 12 June 2014 (123570) \"comes into effect on 1 July 2014\"; FR p-96fb8e07d1421538dc84a3f1 says \"entre en vigueur le 1er janvier 2009\" for the same CLA. Art. 15 of the agreement says 1 July 2014 in Dutch and French, so the French sheet is wrong on this point. Hourly amounts are indexed (index January 2026 noted on the sheet) and change; read the current wage-scale CLA and indexation rather than these figures. EN wage table passage p-477c493de4364d36d50e2b60 is context outside the packages.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","Text update 2026-12-08: checked against the deposited text of agreement 123570/CO/124 (pc124-cao-2014-06-12-worker-categories). Art. 15 settles the start date (1 July 2014); art. 14 confirms the team-leader definition and the two 10% rules, and art. 13 the foreman's 20% above category IV. The royal decree declaring 123570 binding is archived separately (see the update of 9 December). The archived 2019 amendment (pc124-cao-2019-09-30-worker-categories-amendment) changes art. 5 only; for the 2020 and 2022 amendments see the second text update. The hourly amounts come from the sheet only.","Text update 2026-12-08 (second): the 2020 and 2022 amending agreements are now archived and were read. Neither touches the subject of this proposition: The agreement of 9 January 2020 (157427/CO/124, pc124-cao-2020-01-09-worker-categories-amendment) replaces only the last indent of art. 5 (category IA, workers hired after an individual vocational training), and the agreement of 20 January 2022 (172483/CO/124, pc124-cao-2022-01-20-worker-categories-amendment) replaces only the asbestos indent of art. 6 and adds art. 11bis. Arts. 13, 14 and 15 of 123570 are unchanged by the 2019, 2020 and 2022 amendments; no claim changed. The binding royal decrees are archived separately (see the update of 9 December).","Update 2026-12-09: the royal decree of 10 April 2015 is now archived as pc124-worker-categories-cao-binding-2015-04-10 (Gazette of 29 April 2015, Dutch and French in two columns) and was read. Agreement 123570 is generally binding from 1 July 2014, and the Gazette annex contains art. 14 (team leader, 10%) and art. 13 (foreman, 20% above category IV) as read here. A timing entry with quotes from the decree and art. 32 of the Act of 5 December 1968 was added. The effective dates follow from applying art. 32 to the dates in the decrees; the decrees do not state them. The decrees binding the amendments of 9 January 2020 and 20 January 2022 are archived as pc124-worker-categories-amendment-cao-binding-2020-06-22 and pc124-worker-categories-amendment-cao-binding-2022-10-14; neither amendment touches the subject of this proposition. The royal decree of 6 March 2020 (Gazette of 13 May 2020) binding the amendment of 30 September 2019 (155214/CO/124) is archived as pc124-cao-binding-2020-03-06-worker-categories-155214; its art. 3 only adds an indent to art. 5 (category IA) and does not touch arts. 13 to 15. Amendments after 2022 were not searched for.","Update 2026-12-10: the Dutch posting sheet (fps-employment-posting-sheet-pc124-nl, passage p-c3ae467862c992d21a3236fe) is now archived and was read. Under the heading 'CAO van 12 juni 2014 (123570) K.B. 10/04/2015 - B.S. 29/04/2015' it says 'Deze CAO treedt in werking op 1 juli 2014', as the English sheet and art. 15 of the agreement do, which confirms that the French sheet's 1 January 2009 is an error of that version only; the team-leader rules and the hourly amounts read the same.","LR5 improvement 2026-12-11: quantities restated: the binding art. 14 percentage rule is the value, the posting-sheet amounts are guidance only; on the sheet's own cat. IV figure (EUR 22.561) its team leader (IV) amount (EUR 24.790 < 24.817) and foreman amount (EUR 27.003 < 27.073) fall below the binding minima of arts. 14 and 13, which prevail; the category wage in force stays unknown (no archived binding wage instrument). The foreman rule was removed from the title and kept only as context, since it is recorded in lk-97bd6450.","LR5 improvement 2026-12-11 (second): the conflict between the posting sheet's team leader (IV) and foreman amounts and the binding percentages of arts. 14 and 13 of agreement 123570 is now recorded once, as documentation only, in Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d row 65 (docs/open-questions-details.md), under D-047877e9-2593-41f5-8123-bc55b8264a28; the binding percentage governs and guidance never sets the value. No claim changed.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-692207fa-08c8-4c5a-810c-3b04242065c2

- inputSha256: `76b29f9a593d4faf4c58c8b70ddec5bc2b4cc058945440ad7b6d4babaf685181`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-9de24ea6979143c8b227761a (context), employment-contracts-act-1978/p-d9c9e135144d2300a0293d37 (cited), employment-contracts-act-1978/p-e40b69505aba3fa2f9381171 (cited), employment-contracts-act-1978/p-69fcc97c862d58a29ee90970 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-692207fa-08c8-4c5a-810c-3b04242065c2","kind":"exception","title":"Blue-collar guaranteed wage excluded for paid-sport accidents, serious fault and certain occasional workers","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-d9c9e135144d2300a0293d37","quote":"1� die een ongeval heeft opgelopen naar aanleiding van een lichaamsoefening uitgevoerd tijdens een sportcompetitie of -exhibitie waarvoor de inrichter toegangsgeld ontvangt en waarvoor de deelnemers in om het even welke vorm een loon ontvangen;"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-d9c9e135144d2300a0293d37","quote":"2� wiens arbeidsongeschiktheid voortspruit uit een door hem gepleegde zware fout."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-d9c9e135144d2300a0293d37","quote":"geen recht op loon verschuldigd in geval van arbeidsongeschiktheid wegens een ziekte, andere dan een beroepsziekte, of wegens een ongeval, dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, tenzij dit loon wordt voorzien door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-d9c9e135144d2300a0293d37","quote":"die wordt tewerkgesteld in toepassing van artikel 17, � 1, eerste lid, 1� en 3� tot 7�, van het koninklijk besluit van 28 november 1969"},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-e40b69505aba3fa2f9381171","quote":"<W 2022-03-17/11, art. 5, 102; Inwerkingtreding : 01-01-2022>"}],"actor":{"text":"Employer of a manual worker.","evidenceIds":["e1"]},"action":{"text":"Does not owe the article 52 guaranteed wage in the excluded cases.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Accident during a sports competition or exhibition where the organiser charges admission and participants are paid.","evidenceIds":["e1"]},{"text":"Incapacity resulting from the worker's own serious fault.","evidenceIds":["e2"]},{"text":"Worker employed under article 17, paragraph 1, first subparagraph, 1° and 3° to 7°, of the royal decree of 28 November 1969 in compliance with all its conditions, unless a collective agreement made binding by royal decree provides the wage.","evidenceIds":["e3","e4"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION). The extractor renders legacy-encoded characters as U+FFFD; quotes keep the extracted characters. Read the original with its declared encoding before independent review.","Article 52, paragraphs 3 and 7. Article 17, § 1, first subparagraph, 1° and 3° to 7°, of the royal decree of 28 November 1969 (archived as rsz-royal-decree-1969, passage p-eead89272e228e6c6b0d3644) covers, within yearly and quarterly limits on hours and after prior declaration, certain occasional work for public authorities, holiday camps, playgrounds and sports camps, recognised socio-cultural, sports and amateur-arts organisations, school organisers, and organisers of sports or socio-cultural events. Work under a student contract has its own rule in article 17bis of that decree (passage p-e7ec5903e267bdeccab0c18c), which paragraph 7 does not mention; a student can also work under article 17 (article 17bis, § 2). Paragraph 7 was inserted by the Act of 17 March 2022 (footnote 4, in force 1 January 2022).","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","REG-f8914123-76ae-408a-ad42-755998d8c635 (Employment, PC 124 and mobility) applies because the guaranteed wage of manual workers is part of the employment and payroll scope of that entry, as for the other propositions on this Act."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-01-01","evidenceIds":["e5"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 52. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-7e8dda2f-9dca-40fd-b1d5-af1691495977

- inputSha256: `b80e5ee3a6687eaa8166b4debb49cdc8cc103ac4c8def78a3eae01beaf59573f`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-60c430b8dc87572d80e72ae3 (context), fps-employment-posting-sheet-pc124-en/p-6db550060d42657aa20adf7f (cited), fps-employment-posting-sheet-pc124-en/p-5ae3f9f9a390be9435344e29 (context), pc124-cao-2014-06-12-working-time-organisation/p-45152e490aad215039e3c6a2 (context), pc124-cao-2014-06-12-working-time-organisation/p-acc7bbf57f64b7e2fda1c1e9 (cited), pc124-cao-2014-06-12-working-time-organisation/p-202bad0f8f3bc0762923070d (context), pc124-cao-2014-06-12-working-time-organisation/p-e531cf2d67ec3bc7c84428b0 (cited), pc124-cao-2014-06-12-working-time-organisation/p-d8adf89176f884dcb1eed993 (cited), pc124-cao-2014-06-12-working-time-organisation/p-fe7437c7a5d96fc606e52fd4 (context), pc124-cao-2014-06-12-working-time-organisation/p-e90d85483f36adb78f2e2c2a (context), pc124-cao-2014-06-12-working-time-organisation/p-c71a18cc05c3e7fcdd88258d (cited), pc124-cao-2014-06-12-working-time-organisation/p-1182da4cc16037ac6cd8124c (context), pc124-cao-2014-06-12-working-time-organisation/p-bd70deb8bff18c17a1f207f3 (context), pc124-cao-2014-06-12-working-time-organisation/p-39e6e5878da28573cb26b6a5 (cited), pc124-cao-2014-06-12-working-time-organisation/p-c8b8171120786a44943da725 (context), pc124-cao-2014-06-12-working-time-organisation/p-d2ca8b9298e38a1feaddaa38 (context), pc124-cao-2014-06-12-working-time-organisation/p-2a7cc5943fd7a93f7153881a (cited), pc124-cao-2014-06-12-working-time-organisation/p-119962e3159f3a08032b7d52 (context), pc124-cao-2014-06-12-working-time-organisation/p-62e7e8e2ccfe2933185c0027 (context), pc124-cao-2014-06-12-working-time-organisation/p-8f9a966615213d70d76ebe81 (cited), pc124-cao-2014-06-12-working-time-organisation/p-049878b4abf79434a42911b9 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-a036e4cc44a00f6da7e820a4 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-ab8615fd4416b25fc96d91dc (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-6442d2d923f0d57f30303013 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-517c42a425be637afa1fc0a3 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-2152f9d41a99f2823e3b345a (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-cf7e33d11324c9a35fd44088 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-5149cec3fcd17412981dd2ce (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-3550dab3ca1ccd0acbd60be7 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-f193eaf0f2bf28465df842aa (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-78c6857f57648896d8929002 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-7608da496ba98b97c7b804da (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-901c244c7e09e0ba09998904 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-591fc85f3c2105a6185b3e34 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7e8dda2f-9dca-40fd-b1d5-af1691495977","kind":"obligation","title":"PC 124 act of accession (CLA 123050 arts. 7 § 2 and 8): a firm without union delegation and with fewer than 50 RSZ-declared workers gives each worker a copy of the completed act, keeps an observations register available for 8 days, then signs and dates the act and sends it with the register in duplicate to the chairman of Joint Committee 124 for approval","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-6db550060d42657aa20adf7f","quote":"Art. 8.In the companies referred to in Article 7, paragraph 2, the employer shall hand each worker a"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-6db550060d42657aa20adf7f","quote":"During 8 days from the presentation referred to in paragraph 1, the employer shall keep a register at"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-6db550060d42657aa20adf7f","quote":"• the employer signs and dates the act of accession;"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-6db550060d42657aa20adf7f","quote":"The documents referred to in paragraph 1 shall be sent in duplicate, in which the copy shall be"},{"id":"e5","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-acc7bbf57f64b7e2fda1c1e9","quote":"§ 2. Les entreprises qui n'ont pas de délégation"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-acc7bbf57f64b7e2fda1c1e9","quote":"syndicale et qui occupent moins de 50 travailleurs,"},{"id":"e7","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-acc7bbf57f64b7e2fda1c1e9","quote":"déclarés à l'O.N.S.S. au 30 juin de l'année qui"},{"id":"e8","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-e531cf2d67ec3bc7c84428b0","quote":"paragraphe 2, l'employeur communique à chacun"},{"id":"e9","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-e531cf2d67ec3bc7c84428b0","quote":"Pendant 8 jours à dater de la communication visée"},{"id":"e10","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-e531cf2d67ec3bc7c84428b0","quote":"• signe et date l'acte d'adhésion;"},{"id":"e11","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-d8adf89176f884dcb1eed993","quote":"• communique cet acte d'adhésion ainsi que le"},{"id":"e12","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-d8adf89176f884dcb1eed993","quote":"1 er se fait en double exemplaire, la copie étant"},{"id":"e13","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-c71a18cc05c3e7fcdd88258d","quote":"pour approbation par le Comité restreint"},{"id":"e14","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-39e6e5878da28573cb26b6a5","quote":"dans un délai de six semaines"},{"id":"e15","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-39e6e5878da28573cb26b6a5","quote":"peut être prolongé d'une période de deux"},{"id":"e16","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-2a7cc5943fd7a93f7153881a","quote":"est considéré comme ayant été approuvé."},{"id":"e17","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-2a7cc5943fd7a93f7153881a","quote":"En cas de refus motivé d'approbation dans le délai"},{"id":"e18","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-8f9a966615213d70d76ebe81","quote":"onbepaalde duur. Ze treedt in werking op 1 januari durée indéterminée. Elle entre en vigueur le\n2014. Zij kan door één der partijen worden 1er janvier 2014. Elle peut être dénoncée par l'une"},{"id":"e19","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-ab8615fd4416b25fc96d91dc","quote":"§ 2. De ondernemingen die geen vakbondsafvaardiging hebben en op 30 juni van het aan de toetreding voorafgaande jaar minder dan 50 aan de R.S.Z. aangegeven werknemers tewerkstellen, gebruiken het ad hoc-toetredingsformulier met het opschrift \"toetredingsakte\"."},{"id":"e20","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-517c42a425be637afa1fc0a3","quote":"Art. 8. In de ondernemingen bedoeld bij artikel 7, paragraaf 2, overhandigt de werkgever elke arbeider een kopie van de behoorlijk ingevulde toetredingsakte.\nGedurende 8 dagen vanaf de bij lid 1 bedoelde overhandiging, houdt de werkgever een register ter beschikking van de arbeiders waarin ze hun opmerkingen kunnen optekenen."},{"id":"e21","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-5149cec3fcd17412981dd2ce","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014"},{"id":"e22","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-3550dab3ca1ccd0acbd60be7","quote":"Gegeven te Brussel, 10 april 2015."},{"id":"e23","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-3550dab3ca1ccd0acbd60be7","quote":"(Overeenkomst geregistreerd op 19 augustus 2014 onder het nummer 123050/CO/124)"},{"id":"e24","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-7608da496ba98b97c7b804da","quote":"Ze treedt in werking op 1 januari 2014."},{"id":"e25","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-591fc85f3c2105a6185b3e34","quote":"Inhoudstafel van 6 mei 2015"},{"id":"e26","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e27","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"PC 124 employer acceding to the 143-hour regime that uses the 'act of accession' form.","evidenceIds":["e1","e8"]},"action":{"text":"Must hand each manual worker a copy of the duly completed act of accession; for 8 days from that handover keep a register available in which the workers can record their observations; after the 8 days sign and date the act and send it, with the observations register, to the chairman of Joint Committee 124, in duplicate with the copy certified true by the employer.","evidenceIds":["e1","e2","e3","e4","e8","e9","e10","e11","e12"]},"conditions":[{"text":"Applies to firms that have no union delegation and employed fewer than 50 workers declared to the RSZ/ONSS on 30 June of the year before the accession (art. 7 § 2); other firms use the joint accession agreement instead.","evidenceIds":["e5","e6","e7"]}],"timing":[{"text":"Observation period of 8 days from the handover of the copy; signature and dispatch only after it ends.","evidenceIds":["e2","e9","e10"]},{"text":"The act is sent for approval by the Restricted Committee of Joint Committee 124. After dispatch, the Restricted Committee decides by reasoned decision within six weeks of the chairman's receipt of the complete file, extendable by two weeks on a member's reasoned request; without a decision in time the document is deemed approved; after a reasoned refusal it cannot be considered made in execution of the CLA (arts. 10-11).","evidenceIds":["e13","e14","e15","e16","e17"]},{"text":"Binding force: the agreement (123050/CO/124) is in force from 1 January 2014 and was made generally binding by the royal decree of 10 April 2015 (Gazette of 6 May 2015), whose annex reproduces arts. 7 to 11. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication, so the agreement is generally binding from 6 May 2014.","evidenceIds":["e21","e22","e23","e19","e20","e24","e25","e26","e27"]}],"limitations":["Sources: deposited bilingual CLA of 12 June 2014 (123050/CO/124, pc124-cao-2014-06-12-working-time-organisation, arts. 7 to 11 and the annexed specimen forms), the royal decree of 10 April 2015 declaring it generally binding (pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10, Gazette of 6 May 2015, with the agreement as annex) and the FPS Employment posting sheets for joint committee 124 (guidance, INSTRUCTION).","Worker observations to the Social Law Inspection during the 8 days are recorded separately in lk-8e2f3c9f-817c-40c0-b600-7a73bbea178c; the alternative procedure for other firms (joint accession agreement, art. 9) in lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe. The same procedure is also recorded in lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6, and the approval step in lk-caec6365-8166-4c80-b551-83772d65952b and lk-cda80e0d-c449-44a2-8530-05d4cb8c3912.","The specimen act of accession also has the employer declare that the consultation procedure was followed and undertake to add the approved act to the work rules; these form statements are not recorded as separate claims here.","LR5 improvement 2026-12-11: split from the compound record lk-861765ba-dbb9-4dc0-b7be-3bb51ffb5079, which joined this procedure with the alternative joint accession agreement (art. 9) recorded as a condition and with the worker's right to write to the inspectorate. The two procedures are alternatives, chosen by art. 7 §§ 2-3. The deposited CLA 123050 and its specimen form are cited, with the approval step (arts. 10-11).","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-861765ba-dbb9-4dc0-b7be-3bb51ffb5079","evidenceIds":["e8"],"note":"Atomic successor: the act-of-accession procedure of CLA 123050 art. 8 for firms under art. 7 § 2."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e18"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 7, Art. 8, Art. 14, Art. 10, Art. 11."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-856f12eb-9588-4e49-8f52-cd65598edd15

- inputSha256: `c34b44db4fcf9cafde7802dca46f3d732e92d7684db46a4005dfef73db614c38`
- dependencyDigests: `{"lk-15dbf51a-9b06-43b8-809e-5c39be5b0916": "8a42eeb42bd03cb5eb2d6acbb311d480b7dc4aaaedd939cc3fae4f0837dfaf67"}`
- passages: fps-employment-posting-sheet-pc124-en/p-e5329d98c176b1761ba1f84a (context), fps-employment-posting-sheet-pc124-en/p-46c8763cc0c3b461962e8f6d (cited), fps-employment-posting-sheet-pc124-en/p-7ebbe87a3f17046b8c70091a (context), pc124-travel-cao-2019-binding-2020-09-06/p-d7f0a0db5d684e3ca911dec5 (context), pc124-travel-cao-2019-binding-2020-09-06/p-e44829585be2fbef060941d4 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-4aea565dda6372420894a8dd (cited), pc124-travel-cao-2019-binding-2020-09-06/p-49dfe9b21cff230147645817 (context), pc124-travel-cao-2019-binding-2020-09-06/p-f225974f6fee2172acb7043b (cited), pc124-travel-cao-2019-binding-2020-09-06/p-f0ca026f5264d89acb617943 (context), pc124-travel-cao-binding-2024-09-01/p-f10d37be0057b8e753a4cd24 (context), pc124-travel-cao-binding-2024-09-01/p-6891b8ffff0f71a68f016629 (cited), pc124-travel-cao-binding-2024-09-01/p-c9161992e2d90cd627b15edb (context), pc124-travel-cao-binding-2024-09-01/p-764f2e088b03c8b93b717d9d (context), pc124-travel-cao-binding-2024-09-01/p-ec08af7588c73f51f927e13e (cited), pc124-travel-cao-binding-2024-09-01/p-c35d901a488c4c48d9861cb4 (context), pc124-travel-cao-2019-binding-2020-09-06/p-c40548867028329640005dea (context), pc124-travel-cao-2019-binding-2020-09-06/p-85a59317d3973ab6969be3e4 (context), pc124-travel-cao-2019-binding-2020-09-06/p-64c733c503a868bb4f127292 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-954001785c527da755c820e5 (context), pc124-travel-cao-2019-binding-2020-09-06/p-b2e31b08ac953248532881dc (cited), pc124-travel-cao-2019-binding-2020-09-06/p-2ea7b7bdf00ece43f5a51340 (context), pc124-travel-cao-binding-2024-09-01/p-bf5a564835d225cf78d2f020 (cited), pc124-travel-cao-binding-2024-09-01/p-e48e5738f9a37663b00c4bf9 (context), pc124-travel-cao-binding-2024-09-01/p-e2546be1be955c0f2a6e3c91 (cited), pc124-travel-cao-binding-2024-09-01/p-48f90d63dc4170dea69a6f19 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), collective-agreements-act-1968/p-7e368a41bca44b22b1a24544 (context), collective-agreements-act-1968/p-a697d61c3b1144682431b98f (cited), collective-agreements-act-1968/p-37886b99f618efb80ac3e3f7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-856f12eb-9588-4e49-8f52-cd65598edd15","kind":"financial","title":"PC 124 mobility allowance for workers who at the employer's request travel alone to the site in a commercial vehicle without possible collective transport (travel CLA 156421 art. 5 § 4): EUR 0.0650 to 0.0911 per km from 1 December 2019, EUR 0.1000 to 0.1261 per km from 1 September 2023","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-46c8763cc0c3b461962e8f6d","quote":"§4. By way of derogation from §3, the basic amounts of the mobility allowance for workers who, at the"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-46c8763cc0c3b461962e8f6d","quote":"request of the employer, travel to the place of work alone in a commercial vehicle and for whom"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-46c8763cc0c3b461962e8f6d","quote":"0 - 59 km 0.1000EUR"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-46c8763cc0c3b461962e8f6d","quote":"260 km and + 0.1261 EUR"},{"id":"e5","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-e44829585be2fbef060941d4","quote":"260 km en meer 0,0911 EUR"},{"id":"e6","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f225974f6fee2172acb7043b","quote":"Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019"},{"id":"e7","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-6891b8ffff0f71a68f016629","quote":"In artikel 5, § 4 van de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten, wordt de tabel met de basisbedragen van de mobiliteitsvergoeding"},{"id":"e8","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-6891b8ffff0f71a68f016629","quote":"260 km en meer/et plus 0,1261 EUR"},{"id":"e9","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-ec08af7588c73f51f927e13e","quote":"Art. 6. Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2023."},{"id":"e10","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-4aea565dda6372420894a8dd","quote":"In afwijking op §§ 3 en 4 heeft de arbeider die personeel naar en van de werkplaats vervoert, buiten de werkuren met een voertuig ter beschikking gesteld door de werkgever, gelet op de afstanden die moeten worden afgelegd en de bijzondere onkosten eigen aan de werkgever, recht ten titel van forfaitaire compensatie op een gecorrigeerde mobiliteitsvergoeding. Deze is gelijk aan 0,1579 EUR per werkelijk afgelegde kilometer vanaf de eerste kilometer. Bestaande onkostenvergoedingen die minstens gelijkwaardig zijn blijven van kracht."},{"id":"e11","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-e44829585be2fbef060941d4","quote":"In afwijking op § 3 zijn de basisbedragen van de mobiliteitsvergoeding voor de arbeiders die op vraag van de werkgever met een bedrijfsvoertuig zich alleen verplaatsen naar de werf en voor wie geen collectief vervoer mogelijk is, als volgt vastgesteld :"},{"id":"e12","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-e44829585be2fbef060941d4","quote":"0 tot 59 km 0,0650 EUR"},{"id":"e13","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-64c733c503a868bb4f127292","quote":"Art. 5. § 1. Voor zover de werkelijke totale afstand die per dag wordt afgelegd minstens 10 kilometers bedraagt, is de mobiliteitsvergoeding verschuldigd voor alle werkelijk afgelegde kilometers."},{"id":"e14","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-ec08af7588c73f51f927e13e","quote":"Art. 6. Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2023."},{"id":"e15","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f225974f6fee2172acb7043b","quote":"Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019 en wordt gesloten voor onbepaalde duur, met dien verstande dat deze ten allen tijde kan worden aangepast aan de bepalingen van andere collectieve arbeidsovereenkomsten gesloten in het Paritair Comité voor het bouwbedrijf."},{"id":"e16","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-b2e31b08ac953248532881dc","quote":"Inhoudstafel van 7 oktober 2020"},{"id":"e17","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-bf5a564835d225cf78d2f020","quote":"Inhoudstafel van 7 januari 2025"},{"id":"e18","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-e2546be1be955c0f2a6e3c91","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 26 juni 2023"},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e21","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e22","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"tenzij in de individuele arbeidsovereenkomst schriftelijk een met de overeenkomst strijdig beding is opgenomen."},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"Deze bepaling is van toepassing vijftien dagen na de bekendmaking bedoeld in artikel 25, eerste lid."}],"actor":{"text":"Employer of a PC 124 manual worker who, at the employer's request, travels alone to the site in a commercial vehicle and for whom collective transport is not possible.","evidenceIds":["e1","e2","e11"]},"action":{"text":"Must pay the mobility allowance using the § 4 table of basic amounts instead of the § 3 table, multiplied by the kilometres actually travelled.","evidenceIds":["e1","e2","e11"]},"conditions":[{"text":"As for all mobility allowances, it is due only if the actual total distance travelled per day is at least 10 km, and then for all kilometres actually travelled (art. 5 § 1).","evidenceIds":["e13"]}],"exceptions":[{"text":"A worker who drives staff to and from the workplace outside working hours in an employer vehicle gets the corrected staff-driver allowance of art. 5 § 5 instead (derogating from §§ 3 and 4); recorded in lk-5c6e3d64-05e7-47b7-a494-1af97f74784c.","evidenceIds":["e10"]}],"timing":[{"text":"From 1 December 2019 to 31 August 2023 the binding § 4 table of the agreement of 30 September 2019 (156421/CO/124, made binding by royal decree of 6 September 2020, Gazette of 7 October 2020) applied; from 1 September 2023 the table replaced by the agreement of 26 June 2023 (181686/CO/124, arts. 3 and 6, made binding by royal decree of 1 September 2024, Gazette of 7 January 2025) applies. The general binding force of the 2023 table starts later, see the next entry.","evidenceIds":["e6","e5","e7","e9","e12","e16","e17"]},{"text":"General binding force of the 2023 table: under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication. The royal decree of 1 September 2024 was published on 7 January 2025, so it makes the table generally binding from 7 January 2024. From 1 September 2023 to 6 January 2024 the table bound the signatory organisations and the employers that are members of them (art. 19 of the Act). Other PC 124 employers could be bound in that period only under art. 26, which leaves room for a written clause to the contrary in the individual contract and applies from fifteen days after the publication of the notice of deposit (art. 25); that notice is not archived, so their position in that period is unknown.","evidenceIds":["e18","e17","e9","e19","e20","e21","e22","e23"]}],"quantities":[{"text":"From 1 December 2019 to 31 August 2023: EUR 0.0650 (0-59 km) to EUR 0.0911 (260 km and more) per km.","evidenceIds":["e5","e12"]},{"text":"From 1 September 2023: EUR 0.1000 (0-59 km) to EUR 0.1261 (260 km and more) per km.","evidenceIds":["e3","e4","e7","e8"]}],"limitations":["Split successor of lk-21f41c43-76ff-4ee5-8a24-c0c1b420383d (LR5 improvement 2026-12-11), keeping its art. 5 § 4 claims and evidence; the 2019 binding table's first band and the § 4 and § 1 binding wording (p-e44829585be2fbef060941d4, p-64c733c503a868bb4f127292) are added. Only the end bands are quoted; the intermediate bands are in the cited passages.","Sources: the binding texts of the travel agreement of 30 September 2019 (royal decree of 6 September 2020) and of the amending agreement of 26 June 2023 (royal decree of 1 September 2024, generally binding from 7 January 2024), and the FPS Employment posting information sheet for joint committee 124 (EN, latest modification 13/10/2026; official guidance, not law).","The 2023 table is also recorded from the deposited 2023 agreement in lk-626f9514-9255-4ffa-bcc1-726b7479ea6b; the two records are duplicate candidates for the period from 1 September 2023; they are recorded as overlapping, not merged.","Current applicability is unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-21f41c43-76ff-4ee5-8a24-c0c1b420383d","evidenceIds":["e1","e7"],"note":"Atomic successor: the art. 5 § 4 commercial-vehicle table of the compound original, with both periods."},{"type":"EXCEPTION_TO","target":"lk-15dbf51a-9b06-43b8-809e-5c39be5b0916","evidenceIds":["e11"],"note":"Art. 5 § 4 sets its table 'in afwijking op § 3', replacing the § 3 table recorded in the target for these workers."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-09-01","evidenceIds":["e14","e15"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 3, Art. 6, Art. 5, Art. 12."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-86e7ed96-8772-4be4-99ed-9d2acf2f20a6

- inputSha256: `f66f942b028eb38321d2c371b94365c558ec7a35207b4b27a7c73e0279bab39e`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-1d0dee33366a42aeb74f36e9 (context), employment-contracts-act-1978/p-072283fca7ba285c0ad65af6 (cited), employment-contracts-act-1978/p-97304b50e9d72a9b5122165e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-86e7ed96-8772-4be4-99ed-9d2acf2f20a6","kind":"definition","title":"Profit-sharing distributions under the Act of 22 May 2001 are not wage for this Act","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-072283fca7ba285c0ad65af6","quote":"Voor de toepassing van deze wet, moeten niet als loon worden beschouwd"},{"sourceId":"employment-contracts-act-1978","passageId":"p-072283fca7ba285c0ad65af6","quote":"de uitkeringen in speci�n of in aandelen, of deelbewijzen die aan de werknemers, overeenkomstig de toepassing van de wet van 22 mei 2001","id":"e2"},{"sourceId":"employment-contracts-act-1978","passageId":"p-072283fca7ba285c0ad65af6","quote":"betreffende de werknemersparticipatie in het kapitaal van de vennootschappen en tot instelling van een winstpremie voor de werknemers","id":"e3"}],"actor":{"text":"Employers granting employee participation or profit premiums under the Act of 22 May 2001.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Such distributions in cash, shares or participation certificates are not wage for the application of this Act.","evidenceIds":["e1","e2"]},"limitations":["Research package rq-db5a08697a82ca50b51bb98d1b9cf0a0; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","Payroll treatment for social security/tax is outside this text.","No executable rule; empty collections do not imply absence.","REG-f8914123-76ae-408a-ad42-755998d8c635 (Employment, PC 124 and mobility) applies because what counts as wage under the Act is part of the employment and payroll scope of that entry, as for the other propositions on this Act."]}
```

## lk-9dfdd19f-4997-4ef3-bb3c-a36c482b7cda

- inputSha256: `058e20d89c06df372afae7c7babe7a1ad60ba55bddcead3ed8a97537826abc23`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-28515294c67895ae608f94b3 (context), fps-employment-posting-sheet-pc124-en/p-da8e1e632877f43541dca2b3 (cited), fps-employment-posting-sheet-pc124-en/p-b641a094bbf258fd4fb1f27c (cited), fps-employment-posting-sheet-pc124-en/p-4881192e1ddfe08b6ea02b3c (context), fps-employment-posting-sheet-pc124-fr/p-dc807e46c9af2adbd467f22a (context), fps-employment-posting-sheet-pc124-fr/p-e72561bcb6bb98560d00da61 (cited), fps-employment-posting-sheet-pc124-fr/p-8ae13b3f96f9d3f73b50f4b6 (cited), fps-employment-posting-sheet-pc124-fr/p-85356479ee31cc32260bbe37 (context), pc124-stamps-cao-binding-2019-06-23/p-2ecbccdeb1170620c0bd7927 (context), pc124-stamps-cao-binding-2019-06-23/p-ab1a72d8fbd8ce333f618f10 (cited), pc124-stamps-cao-binding-2019-06-23/p-257c643c8b6e1dc4a214595e (context), pc124-stamps-cao-binding-2019-06-23/p-63c2236f55a7abc8e29c95ce (cited), pc124-stamps-cao-binding-2019-06-23/p-12025d501fb8151fe7cfe714 (cited), pc124-stamps-cao-binding-2019-06-23/p-c2837441aa5b614180ada3f4 (context), pc124-stamps-cao-binding-2019-06-23/p-817354f82bc777940b4e16b2 (cited), pc124-stamps-cao-binding-2019-06-23/p-0471cc1b388e8664578b6ceb (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9dfdd19f-4997-4ef3-bb3c-a36c482b7cda","kind":"definition","title":"Posting in PC 124 (fidelity stamps CLA art. 1 § 2): fidelity and bad-weather stamps belong to the posting conditions; a \"comparable arrangement\" means a home-country yearly bonus of about one month's pay, not holiday or secondment allowances; bad-weather stamp contributions do not apply to foreign employers","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-da8e1e632877f43541dca2b3","quote":"stamps referred to in this agreement are part of the salary and working conditions to be complied with"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-da8e1e632877f43541dca2b3","quote":"valuation of the fidelity stamps, however, do not apply to foreign employers located in one of the"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-da8e1e632877f43541dca2b3","quote":"A similar arrangement to the fidelity stamps implies that the employer, pursuant to the rules he is"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-da8e1e632877f43541dca2b3","quote":"Christmas bonus or 13th month). Usually this bonus is granted every year and the amount"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-da8e1e632877f43541dca2b3","quote":"the workers' annual holidays, nor secondment allowances. The provisions of this agreement"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-b641a094bbf258fd4fb1f27c","quote":"stamps do not apply to foreign employers, nor to the workers they temporarily post to Belgium."},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-e72561bcb6bb98560d00da61","quote":"et les timbres intempéries visés par la présente convention appartiennent aux conditions de travail et"},{"id":"e8","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-e72561bcb6bb98560d00da61","quote":"des Etats membres de l'Union européenne et aux ouvriers qu'il occupe temporairement en Belgique,"},{"id":"e9","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-e72561bcb6bb98560d00da61","quote":"vacances annuelles des travailleurs et les indemnités de détachement ne sont pas visées."},{"id":"e10","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-e72561bcb6bb98560d00da61","quote":"Les dispositions de la présente convention concernant le paiement des cotisations et l'émission et la"},{"id":"e11","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-e72561bcb6bb98560d00da61","quote":"L'employeur étranger reste tenu de respecter les"},{"id":"e12","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-8ae13b3f96f9d3f73b50f4b6","quote":"dispositions légales générales belges qui assurent l'octroi d'un salaire journalier garanti de manière\ncomplète en cas d'interruption d'une journée de travail suite à des intempéries."},{"id":"e13","sourceId":"pc124-stamps-cao-binding-2019-06-23","passageId":"p-ab1a72d8fbd8ce333f618f10","quote":"De buitenlandse werkgever blijft wel gehouden de algemene Belgische wettelijke bepalingen die de toekenning van een volledig gewaarborgd dagloon garanderen bij onderbreking van de arbeidsdag wegens weerverlet te respecteren."},{"id":"e14","sourceId":"pc124-stamps-cao-binding-2019-06-23","passageId":"p-ab1a72d8fbd8ce333f618f10","quote":"Artikel 1, § 2 van de voormelde collectieve arbeidsovereenkomst van 12 september 2013 wordt vervangen door de volgende bepalingen :"},{"id":"e15","sourceId":"pc124-stamps-cao-binding-2019-06-23","passageId":"p-12025d501fb8151fe7cfe714","quote":"23 JUNI 2019. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 14 februari 2019, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 12 september 2013"},{"id":"e16","sourceId":"pc124-stamps-cao-binding-2019-06-23","passageId":"p-817354f82bc777940b4e16b2","quote":"Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2019."},{"id":"e17","sourceId":"pc124-stamps-cao-binding-2019-06-23","passageId":"p-63c2236f55a7abc8e29c95ce","quote":"Inhoudstafel van 11 juli 2019"},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"A foreign employer posting workers to Belgium whose activity falls within joint committee 124.","evidenceIds":["e1","e7"]},"action":{"text":"Must respect the fidelity stamps and bad-weather stamps as part of the wage and working conditions, with reference to article 5 of the Act of 5 March 2002.","evidenceIds":["e1","e7"]},"conditions":[{"text":"A comparable arrangement (which lets an EU-established employer escape the fidelity-stamp contribution, allocation and valuation provisions) means a bonus on top of normal pay required by the home-country rules: end-of-year bonus, Christmas bonus or 13th month, usually yearly and about one month's salary.","evidenceIds":["e2","e3","e4","e8"]}],"exceptions":[{"text":"Allowances for annual holidays and secondment allowances do not count as a comparable arrangement.","evidenceIds":["e5","e9"]},{"text":"The contribution, allocation and valuation provisions for bad-weather stamps do not apply to foreign employers and their temporarily posted workers; the foreign employer remains bound by the general Belgian legal provisions that ensure full guaranteed daily pay when a working day is interrupted by bad weather.","evidenceIds":["e6","e10","e11","e12","e13"]}],"timing":[{"text":"This wording of art. 1 § 2 was inserted by the agreement of 14 February 2019 (151099/CO/124), in force 1 January 2019 and made generally binding by the royal decree of 23 June 2019 (Gazette of 11 July 2019). Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication, so it is generally binding from 1 January 2019.","evidenceIds":["e14","e15","e16","e17","e18","e19"]}],"limitations":["Research packages rq-71b508a05695838280846127844d2d4f, rq-7ced6afe4056f7cb5631b0145eae8fc5 (batch P1-034). Passages cited as surrounding context or as the parallel language version, outside these packages: p-b641a094bbf258fd4fb1f27c.","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Fidelity stamps CLA of 12 September 2013 (117345), amended by CLA of 14 February 2019 (151099), as summarised on the sheet; the binding text of the 2019 amendment is archived as pc124-stamps-cao-binding-2019-06-23. The collecting body of article 6 is OPOC/PDOK.","Related propositions by batch P1-035 on the French section 5 summary: lk-1de2e5d6-d16b-4247-a0f5-96386f64244c (9.12% contribution owed by foreign employers unless exempted) and lk-75e58ef1-3028-45d7-bb64-027aa2724768 (registration with OPOC through Limosa, EU equivalence exemption); those claims are not repeated here.","The archived binding text in force from 1 January 2019 still provides for the bad-weather stamps; amendments after 2019 were not checked.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions."]}
```

## lk-b1388be4-9947-404f-a859-d782b12fab45

- inputSha256: `4ce0c3eb670605191ff3e37fb2936f129e2a586504cda9a0a7b99223690538e3`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-4c15880ec25e279d52c8e44e (context), employment-contracts-act-1978/p-8408803fc5dd9e64775541e5 (cited), employment-contracts-act-1978/p-b2ba37cc7b9cb002d54603b0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b1388be4-9947-404f-a859-d782b12fab45","kind":"reference","title":"Wages of a minor are validly paid to the minor unless a parent or guardian has objected","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-8408803fc5dd9e64775541e5","quote":"stelt de minderjarige op geldige wijze zijn loon ter hand, tenzij verzet is betekend door de vader, de moeder of de voogd van de minderjarige"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-8408803fc5dd9e64775541e5","quote":"<W 1995-03-21/32, art. 13, 034; Inwerkingtreding : 01-05-1995>"}],"actor":{"text":"Employer or third party owing wages to a minor.","evidenceIds":["e1"]},"action":{"text":"Pays the minor validly unless the father, mother or guardian has served an objection.","evidenceIds":["e1"]},"limitations":["Research package rq-c40633f1c74f5c00fb08d289bf0d25dd; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","Relevant for every worker under 18: apprentices, students and also young workers under an ordinary employment contract (art. 2 of the Labour Act of 16 March 1971 recognises minor workers aged 15 or over who are no longer subject to full-time compulsory schooling; labour-act-1971, passage p-d0b525ae0915dfbbda2ec0e4).","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1995-05-01","evidenceIds":["e2"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 44. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-b142ce78-f8e2-4431-973e-53baa9fdfe83

- inputSha256: `3c7ae2abab300848c111e10919fdae7df7d3e06add159a760d4dce42f29c737a`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-48db36317e5d7756c02bcdec (context), employment-contracts-act-1978/p-39beb5ef41a41f434b5ce2b0 (cited), employment-contracts-act-1978/p-e61844f8077ddb2905fab5e4 (context), employment-contracts-act-1978/p-856f01a076de808c8f0e307c (context), employment-contracts-act-1978/p-204db68025dc91e7fa88a320 (cited), employment-contracts-act-1978/p-b9dd265bc52b4f2290a72384 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b142ce78-f8e2-4431-973e-53baa9fdfe83","kind":"exception","title":"Shortened notice periods: seven days for employee notice in reemployment programmes; at least 26 weeks for SWT in undertakings in difficulty","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-39beb5ef41a41f434b5ce2b0","quote":"De opzeggingstermijn die de werknemer moet naleven, wordt verkort tot zeven dagen in het kader van wedertewerkstellingsprogramma"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-204db68025dc91e7fa88a320","quote":"kunnen de opzeggingstermijnen worden verkort tot minimaal 26 weken als de onderneming erkend is als onderneming in moeilijkheden of in herstructurering"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-39beb5ef41a41f434b5ce2b0","quote":"<Ingevoegd bij W 2013-12-26/08, art. 6, 080; Inwerkingtreding : 01-01-2014>"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-204db68025dc91e7fa88a320","quote":"<Ingevoegd bij W 2013-12-26/08, art. 12, 080; Inwerkingtreding : 01-01-2014>"},{"sourceId":"employment-contracts-act-1978","passageId":"p-204db68025dc91e7fa88a320","quote":"In geval van opzegging door de werkgever met het oog op een stelsel van werkloosheid met bedrijfstoeslag","id":"e5"},{"sourceId":"employment-contracts-act-1978","passageId":"p-204db68025dc91e7fa88a320","quote":"overeenkomstig hoofdstuk VII van het koninklijk besluit van 3 mei 2007 tot regeling van het stelsel van werkloosheid met bedrijfstoeslag.","id":"e6"},{"sourceId":"employment-contracts-act-1978","passageId":"p-204db68025dc91e7fa88a320","quote":"De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels en voorwaarden van deze mogelijkheid.","id":"e7"}],"actor":{"text":"Employees in regional reemployment programmes; employers dismissing with a view to unemployment with company supplement (SWT).","evidenceIds":["e1","e2"]},"action":{"text":"Employee notice is cut to seven days in reemployment programmes; employer notice given with a view to SWT may be cut to at least 26 weeks for undertakings recognised in difficulty or restructuring.","evidenceIds":["e1","e2","e5"]},"conditions":[{"text":"The shortening to at least 26 weeks exists only for notice given with a view to an SWT scheme, by an undertaking recognised as in difficulty or restructuring under chapter VII of the royal decree of 3 May 2007 on SWT, and under the further rules and conditions set by the King (art. 37/11).","evidenceIds":["e2","e5","e6","e7"]}],"quantities":[{"text":"7 days; minimum 26 weeks.","evidenceIds":["e1","e2"]}],"limitations":["Research package rq-c40633f1c74f5c00fb08d289bf0d25dd; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","The royal decree of 3 May 2007 on SWT and the further rules set by the King are not archived and were not read, so this record does not show whether an SWT scheme is still open to a given worker. Reported by secondary sources, not verified in the archive: a royal decree of 5 September 2025 (Gazette 15 September 2025) closed the SWT scheme for undertakings in difficulty or restructuring, except where the recognition dates from before 1 May 2025. Art. 37/11 is still printed in the consolidation, but do not use the 26-week shortening for a newly recognised undertaking without checking that decree.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e3","e4"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 37/5, Art. 37/11. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3

- inputSha256: `3fc99cfabbc6de98602146654c743d09a1188942351c835fd92729242de926fd`
- dependencyDigests: `{}`
- passages: fin-overtime-immovable-works-page/p-b36aaa47aea0a5d474855dda (cited), fin-overtime-immovable-works-page/p-9bc4512cc320f1ecef0b991e (context), fin-overtime-immovable-works-page/p-8fc56c2d4632a9cabd5da48f (context), fin-overtime-immovable-works-page/p-05f37d00ace24f299db3e7ed (cited), fin-overtime-immovable-works-page/p-655e2ee3d4fe417a3224b0ed (context), fin-overtime-immovable-works-page/p-6c6316fc57e1164af723150e (context), fin-overtime-immovable-works-page/p-fa9de019f89d3f1fb77d21ee (cited), fin-overtime-immovable-works-page/p-2d62a36f754d2aabe5ce5161 (context), fin-overtime-immovable-works-page/p-4f9183293d5896f9a4b57c65 (context), fin-overtime-immovable-works-page/p-b992be0994d592688fa8c107 (cited), fin-overtime-immovable-works-page/p-135c8b9f9b35237a7197fc1c (context), fin-overtime-immovable-works-page/p-5d6b3b3716d71cb1b0d4a142 (context), fin-overtime-immovable-works-page/p-dceaefc2d5de6a0ee74fc554 (cited), personal-income-tax-reform-act-2026-07-15/p-d8667bfabf2ab633b8052b27 (context), personal-income-tax-reform-act-2026-07-15/p-6e409bb31c9deec5af3084c8 (cited), personal-income-tax-reform-act-2026-07-15/p-37e6893031054149d376ced9 (cited), personal-income-tax-reform-act-2026-07-15/p-7a782c83d8bbe0f03aaf18e5 (context), income-tax-code-art-275-1-historical/p-b1ca695592cb0ae9d1e9a940 (context), income-tax-code-art-275-1-historical/p-0550529dd339d4094583f07d (cited), income-tax-code-art-275-1-historical/p-328394a86a3ae9478b4af5b5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3","kind":"threshold","title":"Guidance (undated FOD Financien page on overtime for works in immovable property, written for the rule from 1 April 2014), for overtime performed before 1 January 2026: hours 131 to 180 qualified only for sites and periods where the employer used an electronic presence registration system (EARS) and the presence was registered","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fin-overtime-immovable-works-page","passageId":"p-b36aaa47aea0a5d474855dda","quote":"vanaf 1 april 2014 wordt uitgebreid tot 180 overuren"},{"id":"e2","sourceId":"fin-overtime-immovable-works-page","passageId":"p-05f37d00ace24f299db3e7ed","quote":"Indien de werkgever daarentegen slechts een EARS gebruikt voor sommige bouwplaatsen waarop hij actief is dan komen enkel de overuren die effectief op die specifieke bouwplaatsen worden gepresteerd in het kader van een geregistreerde aanwezigheid in aanmerking voor de verhoging."},{"id":"e3","sourceId":"fin-overtime-immovable-works-page","passageId":"p-fa9de019f89d3f1fb77d21ee","quote":"moet de schuldenaar van de bedrijfsvoorheffing bovendien aantonen dat hij een EARS heeft gebruikt voor de bouwplaatsen waar en in de periode waarin de 50 overuren werden gepresteerd"},{"id":"e4","sourceId":"fin-overtime-immovable-works-page","passageId":"p-b992be0994d592688fa8c107","quote":"Individuele werkgevers kunnen op dergelijke bouwplaatsen toch vrijwillig gebruik maken van een EARS"},{"id":"e5","sourceId":"fin-overtime-immovable-works-page","passageId":"p-dceaefc2d5de6a0ee74fc554","quote":"indien deze werden gepresteerd in een periode voorafgaand aan het effectieve gebruik van een EARS"},{"sourceId":"personal-income-tax-reform-act-2026-07-15","passageId":"p-6e409bb31c9deec5af3084c8","quote":"in het zesde lid worden de woorden \"eerste 130 uren\" vervangen door de woorden \"eerste 180 uren\"","id":"e6"},{"sourceId":"personal-income-tax-reform-act-2026-07-15","passageId":"p-6e409bb31c9deec5af3084c8","quote":"het achtste lid, dat het zevende lid wordt, wordt vervangen als volgt:\n\"Het in het zesde lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 280 uren overwerk:\n- voor de werkgevers die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of `s nachts te werken, op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem","id":"e7"},{"sourceId":"personal-income-tax-reform-act-2026-07-15","passageId":"p-37e6893031054149d376ced9","quote":"Dit hoofdstuk heeft uitwerking op 1 januari 2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd.","id":"e8"},{"sourceId":"income-tax-code-art-275-1-historical","passageId":"p-0550529dd339d4094583f07d","quote":"wordt opgetrokken tot 180 uren voor de bezoldigingen die vanaf 1 januari 2019 tot en met 31 december 2020 en vanaf 1 januari 2022 tot en met 31 december 2025 worden betaald of toegekend.","id":"e9"}],"actor":{"text":"Withholding-tax debtors (employers) doing work on immovable property that claim, for overtime performed before 1 January 2026, the extra 50 overtime hours above the first 130 (the 180-hour construction ceiling).","evidenceIds":["e1","e3"]},"action":{"text":"Guidance on the rule for overtime performed before 1 January 2026: only overtime worked on construction sites where the employer used an EARS, within a registered presence, counted towards hours 131 to 180 under the ceiling for works in immovable property; the employer had to show that it used an EARS for the sites where and the period in which those hours were worked.","evidenceIds":["e2","e3"]},"conditions":[{"text":"If the employer used an EARS on only some of its sites, only the hours worked on those sites within a registered presence counted.","evidenceIds":["e2"]},{"text":"Hours above 130 worked in a period before the employer effectively used an EARS for the sites concerned did not count.","evidenceIds":["e5"]},{"text":"An employer could use an EARS voluntarily on sites where it was not compulsory, and then qualified for the extra hours worked there within a registered presence.","evidenceIds":["e4"]}],"timing":[{"text":"The page describes the rule as extending the 130 hours to 180 for employers doing work on immovable property from 1 April 2014; it is undated and does not reflect the 2024 and 2026 changes to the ceilings.","evidenceIds":["e1"]},{"text":"For overtime performed from 1 January 2026 the condition no longer applies: the exemption covers the first 180 hours for every eligible employer without an EARS condition, and the use of an EARS matters only for the 280-hour ceiling for road and rail works (Act of 15 July 2026, arts. 48 and 49; see lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7).","evidenceIds":["e6","e7","e8"]},{"text":"Before that, a temporary paragraph of art. 275/1 WIB 92 also raised the ceiling to 180 hours in general, without an EARS condition, for remuneration paid or granted from 1 January 2019 to 31 December 2020 and from 1 January 2022 to 31 December 2025 (see lk-dce3d43b-2196-4423-9978-b7db8309f0fb); the page does not mention it.","evidenceIds":["e9"]}],"quantities":[{"text":"50 extra hours above the first 130 per worker per calendar year (overtime performed before 1 January 2026).","evidenceIds":["e3"]}],"limitations":["LR5 improvement 2026-12-10: split from the compound record lk-e927961f-d556-4427-b16d-c83243629466 (report to the King on the 180- and 280-hour overtime ceilings), which bundled rules from several instruments and periods and left out the statutory exclusion of laying underground pipes and cables. The original keeps its text, evidence and history.","The page is guidance (INSTRUCTION), not law; only the timing entries on the 2026 change and on the temporary paragraph rest on legislation. The page does not say which systems count as an EARS. Whether the administration still applies it to overtime under the 2024 text (the 2024 rule, lk-22fcf66f-7d6f-4b7c-9b3a-be728e04d9db) is not stated; for overtime performed from 1 January 2026 the separate immovable-works ceiling no longer exists because the general ceiling is itself 180 hours, so hours 131 to 180 are not lost (lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7). How overtime performed in 2025 but paid in 2026 is treated is not settled by the archived texts (same record).","Research proposition, not validated, not legal advice and not an executable rule; empty claim arrays do not establish the absence of conditions or exceptions."],"authorityType":"MIXED","legalValidity":{"applicationFrom":{"status":"UNKNOWN","note":"Undated guidance; it describes the rule as applying from 1 April 2014, but the page itself carries no validity date."},"applicationUntil":{"status":"UNKNOWN","note":"Not stated by the page; the legal ceiling it explains ends for overtime performed from 1 January 2026."},"verifiedOn":"2026-12-10"},"relationships":[{"type":"SPLIT_FROM","target":"lk-e927961f-d556-4427-b16d-c83243629466","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Atomic successor: the guidance of the FOD Financien page on per-site counting, which the original recorded as a condition."}]}
```

## lk-bfd5e17d-99e7-4816-8556-21715c483ad5

- inputSha256: `86b44b8f857653eb9b556e2cd32ff907e83ea70eaa00ec1d34d4f9ae025ee963`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-9de24ea6979143c8b227761a (context), employment-contracts-act-1978/p-d9c9e135144d2300a0293d37 (cited), employment-contracts-act-1978/p-e40b69505aba3fa2f9381171 (cited), unified-status-act-2013-12-26/p-b07e30b8233be9c6a62b4aab (context), unified-status-act-2013-12-26/p-39453a5761f30f3617bcca5e (cited), unified-status-act-2013-12-26/p-ad9551d7c9561edf69b8a703 (context), unified-status-act-2013-12-26/p-955b6564183c728412e0fa48 (context), unified-status-act-2013-12-26/p-d8c8d363a8c0105844ccae22 (cited), unified-status-act-2013-12-26/p-edf99391c00c44c565054b5d (context), unified-status-act-2013-12-26/p-5c4a9b47f4d1d138bbea1eca (cited), unified-status-act-2013-12-26/p-47141779587a13949be5ac3f (context), unified-status-act-2013-12-26/p-65d9b56f6dc2b2be00d7981b (context), unified-status-act-2013-12-26/p-f5e34955c0e9819572ebb8f1 (cited), unified-status-act-2013-12-26/p-4ef8889d83f31b15ca96d75d (context), employment-contracts-act-1978/p-45afdad22fd4bd8305d241e2 (context), employment-contracts-act-1978/p-7624e41109c28d34f01f6afb (cited), employment-contracts-act-1978/p-f347f80fa509adfc5c59ed7e (context), employment-contracts-act-1978/p-69fcc97c862d58a29ee90970 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bfd5e17d-99e7-4816-8556-21715c483ad5","kind":"financial","title":"Blue-collar guaranteed wage for non-occupational sickness or accident: seven days normal wage, then seven days at 60% of the capped wage","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-d9c9e135144d2300a0293d37","quote":"heeft de werkman ten laste van zijn werkgever recht op zijn normaal loon gedurende een periode van zeven dagen (en op 60 pct. van het gedeelte van dat loon dat de loongrens die in aanmerking komt voor de berekening van de uitkeringen van de ziekte- en invaliditeitsverzekering niet overschrijdt, gedurende de zeven daaropvolgende dagen)"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-d9c9e135144d2300a0293d37","quote":"Het recht op loon gaat in wanneer de werkman zonder onderbreking gedurende ten minste ��n maand in dienst van dezelfde onderneming is gebleven."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-d9c9e135144d2300a0293d37","quote":"kan hij op het eerste lid bedoelde loon aanspraak maken voor de overblijvende dagen"},{"id":"e4","sourceId":"unified-status-act-2013-12-26","passageId":"p-39453a5761f30f3617bcca5e","quote":"worden het tweede, het derde en het vierde lid opgeheven."},{"id":"e5","sourceId":"unified-status-act-2013-12-26","passageId":"p-d8c8d363a8c0105844ccae22","quote":"HOOFDSTUK 3. - Wijzigingen met het oog op de afschaffing van de carenzdag"},{"id":"e6","sourceId":"unified-status-act-2013-12-26","passageId":"p-5c4a9b47f4d1d138bbea1eca","quote":"Deze wet treedt in werking op 1 januari 2014, met uitzondering van artikel 96"},{"id":"e7","sourceId":"unified-status-act-2013-12-26","passageId":"p-f5e34955c0e9819572ebb8f1","quote":"Inwerkingtreding : 1 januari 2014"},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-7624e41109c28d34f01f6afb","quote":"Inwerkingtreding : 1 september 1978"},{"sourceId":"employment-contracts-act-1978","passageId":"p-d9c9e135144d2300a0293d37","quote":"bedoelde loon is niet opnieuw verschuldigd, wanneer zich een nieuwe arbeidsongeschiktheid voordoet binnen de eerste [7 acht weken]7 die volgen op het einde van de periode van arbeidsongeschiktheid","id":"e9"},{"sourceId":"employment-contracts-act-1978","passageId":"p-d9c9e135144d2300a0293d37","quote":"voor het nog te lopen gedeelte van de periode van (veertien) dagen","id":"e10"},{"sourceId":"employment-contracts-act-1978","passageId":"p-d9c9e135144d2300a0293d37","quote":"wanneer de werkman door middel van een geneeskundig getuigschrift bewijst dat deze nieuwe arbeidsongeschiktheid te wijten is aan een andere ziekte of aan een ander ongeval.","id":"e11"},{"sourceId":"employment-contracts-act-1978","passageId":"p-e40b69505aba3fa2f9381171","quote":"(7)<W 2025-12-19/20, art. 37, 118; Inwerkingtreding : 01-01-2026>","id":"e12"},{"sourceId":"employment-contracts-act-1978","passageId":"p-d9c9e135144d2300a0293d37","quote":"die een ongeval heeft opgelopen naar aanleiding van een lichaamsoefening uitgevoerd tijdens een sportcompetitie of -exhibitie waarvoor de inrichter toegangsgeld ontvangt en waarvoor de deelnemers in om het even welke vorm een loon ontvangen;","id":"e13"},{"sourceId":"employment-contracts-act-1978","passageId":"p-d9c9e135144d2300a0293d37","quote":"wiens arbeidsongeschiktheid voortspruit uit een door hem gepleegde zware fout.","id":"e14"},{"sourceId":"employment-contracts-act-1978","passageId":"p-d9c9e135144d2300a0293d37","quote":"van een aangepast of ander werk met toepassing van artikel 100, � 2, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, geco�rdineerd op 14 juli 1994, geen loon ten laste van de werkgever in geval van arbeidsongeschiktheid wegens een ziekte, andere dan een beroepsziekte, die is opgetreden tijdens deze periode, of wegens een ongeval dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, dat is opgetreden tijdens dezelfde periode.","id":"e15"},{"sourceId":"employment-contracts-act-1978","passageId":"p-d9c9e135144d2300a0293d37","quote":"heeft de werkman die wordt tewerkgesteld in toepassing van artikel 17, � 1, eerste lid, 1� en 3� tot 7�, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en met naleving van alle voorwaarden bepaald in artikel 17 van voormeld koninklijk besluit van 28 november 1969, geen recht op loon verschuldigd in geval van arbeidsongeschiktheid wegens een ziekte, andere dan een beroepsziekte, of wegens een ongeval, dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, tenzij dit loon wordt voorzien door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.","id":"e16"},{"sourceId":"employment-contracts-act-1978","passageId":"p-e40b69505aba3fa2f9381171","quote":"(4)<W 2022-03-17/11, art. 5, 102; Inwerkingtreding : 01-01-2022>","id":"e17"}],"actor":{"text":"Employer of a manual worker (werkman).","evidenceIds":["e1"]},"action":{"text":"Owes the worker the normal wage for the first seven days of incapacity for work caused by illness other than an occupational disease or by an accident other than a work or commuting accident, and 60% of the part of that wage under the sickness-insurance wage ceiling for the next seven days.","evidenceIds":["e1"]},"conditions":[{"text":"Incapacity caused by non-occupational illness or by an accident that is not a work accident or commuting accident.","evidenceIds":["e1"]},{"text":"The text as archived makes the right start after at least one month of uninterrupted service with the same undertaking; a worker who reaches that seniority during the guaranteed-wage period is paid for the remaining days.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"Relapse: not owed again for a new incapacity that starts within the first eight weeks after the end of an incapacity for which this wage was paid, except for the days left of the fourteen-day period, or where the worker proves by medical certificate that the new incapacity is due to another illness or accident (art. 52, § 2; eight weeks since 1 January 2026; see lk-1a1f621d-3936-4d87-bfbd-9c18ed0e2049).","evidenceIds":["e9","e10","e11","e12"]},{"text":"Not owed for an accident during a sports competition or exhibition for which the organiser charges admission and the participants are paid, or for incapacity caused by the worker's own serious fault (art. 52, § 3; see lk-692207fa-08c8-4c5a-810c-3b04242065c2).","evidenceIds":["e13","e14"]},{"text":"Not owed for a non-occupational illness or accident that arises while the worker performs adapted or other work under art. 100, § 2, of the health insurance law (art. 52, § 5; see lk-4e5334ab-3fe6-4d9b-9f5a-209252f9260a).","evidenceIds":["e15"]},{"text":"Not owed to workers employed under art. 17, § 1, first subparagraph, 1° and 3° to 7°, of the royal decree of 28 November 1969 in compliance with all its conditions, unless a generally binding collective agreement provides this wage (art. 52, § 7, in force 1 January 2022; see lk-692207fa-08c8-4c5a-810c-3b04242065c2).","evidenceIds":["e16","e17"]}],"timing":[{"text":"Days 1-7 at normal wage; days 8-14 at 60% of the capped part.","evidenceIds":["e1"]},{"text":"Since 1 January 2014 there is no waiting day: art. 62 of the Act of 26 December 2013, in its chapter 3 on the abolition of the waiting day ('carenzdag'), repealed the second, third and fourth paragraphs of art. 52 § 1; the Act entered into force on 1 January 2014. The seven days at normal wage therefore start on the first day of incapacity.","evidenceIds":["e4","e5","e6"]}],"quantities":[{"text":"100% normal wage for 7 days; 60% of the wage up to the sickness and invalidity insurance ceiling for the following 7 days.","evidenceIds":["e1"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION). The extractor renders legacy-encoded characters as U+FFFD; quotes keep the extracted characters. Read the original with its declared encoding before independent review.","Article 52, paragraph 1; its paragraphs 2, 3, 5 and 7 are stated only as exceptions. The second to fourth subparagraphs of paragraph 1 are marked repealed (Act of 26 December 2013, in force 1 January 2014). The complementary payment for later days under national collective agreement no. 12bis/13bis is not in this source and was not read; the 60% figure is only the employer's direct share under this article.","Check whether the one-month seniority condition is still in force: it is printed unbracketed in the archived text, but later laws may have changed it; verify against the current Justel version before relying on it.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Update 2026-12-09: the Act of 26 December 2013 is now archived (unified-status-act-2013-12-26) and was read. It settles what the repeal marker in art. 52 § 1 is: art. 62 repeals only the second to fourth paragraphs (the waiting day), from 1 January 2014; a timing entry with quotes was added. The Act does not touch the first paragraph (seven days at normal wage, seven days at 60%) or the one-month seniority condition, so that condition was not removed in 2013 and is printed as in force in the consolidated text updated to 15 June 2026. Related and not described here: art. 61 of the same Act inserted art. 31 § 3/1, under which a worker who fails to notify the employer at once, to hand in the medical certificate in time or to submit to the medical check can be refused the guaranteed wage for the days before the notice, certificate or check. Still open: the complementary payment under national collective agreements nos. 12bis and 13bis was not read."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e7","e8"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 62, Art. 60, Art. 110, Art. 52, § 1. The exceptions taken from Art. 52, §§ 2, 5 and 7 have later start dates or wording: § 7 from 1 January 2022, the eight weeks of § 2 and the current wording of § 5 from 1 January 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-c864a32d-4bb8-4d51-abe8-40c7b63222b1

- inputSha256: `339c6a1a86cf9621834e962dd8aabe5151777395638b6f0ed1012c4aeb81b367`
- dependencyDigests: `{"lk-f7cb768c-bbd0-4c04-a624-bc6afec56219": "c6080623cf2a6dbb9160245fd6c0c64445c1675e56cc331c37685deef1bd1cd8"}`
- passages: employment-contracts-act-1978/p-8be670a9a4bfd16086a6af7f (context), employment-contracts-act-1978/p-14098c14dd502a9c0e98ccc2 (cited), employment-contracts-act-1978/p-00f7f97073566f20f03da580 (context), employment-contracts-act-1978/p-1b253d1764db47c90e70bbce (context), employment-contracts-act-1978/p-1480a7883b2375ca735b67a7 (cited), employment-contracts-act-1978/p-9de24ea6979143c8b227761a (context), employment-contracts-act-1978/p-107ace6e3c66c1f716109fd1 (context), employment-contracts-act-1978/p-c07aba28dc0d33e9d4439f3f (cited), employment-contracts-act-1978/p-93573d772f2e6fac88e0339b (context), employment-contracts-act-1978/p-13de1ec00a8c82ac093a302b (cited), employment-contracts-act-1978/p-1d0dee33366a42aeb74f36e9 (cited), employment-contracts-act-1978/p-072283fca7ba285c0ad65af6 (context), employment-contracts-act-1978/p-48eab8d35c32d2956da2dc21 (context), rva-infoblad-e29-construction-bad-weather/p-5ee73e4e6a6b4cb7f9a309bb (context), rva-infoblad-e29-construction-bad-weather/p-b4db2647c73d9e8a612fd5f7 (cited), rva-infoblad-e29-construction-bad-weather/p-47f8b176d38b7634e7e44e4f (context), association-work-act-2020-12-24/p-3945f685b62929a9bd8a72cf (context), association-work-act-2020-12-24/p-e54550060ba14eee90adb94c (cited), association-work-act-2020-12-24/p-dfb0d78a200c88573eedf6fe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c864a32d-4bb8-4d51-abe8-40c7b63222b1","kind":"definition","title":"Bad weather suspends a manual worker's contract insofar as the work becomes impossible and on condition that the worker was warned not to present himself, once all compensatory rest days due have been granted (Employment Contracts Act art. 50, first and second paragraphs; art. 51bis)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-14098c14dd502a9c0e98ccc2","quote":"Het slechte weder schorst de uitvoering van de overeenkomst, voor zover het werk onmogelijk wordt en op voorwaarde dat de werkman werd verwittigd dat hij zich niet moet aanbieden."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-14098c14dd502a9c0e98ccc2","quote":"Voor de toepassing van dit artikel kan de Koning, na advies van het Beheerscomit"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-14098c14dd502a9c0e98ccc2","quote":"bepalen wat moet worden verstaan onder het slechte weer dat het werk onmogelijk maakt."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-14098c14dd502a9c0e98ccc2","quote":"<W 1992-06-26/30, art. 98, 028; Inwerkingtreding : 10-07-1992>"},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-1480a7883b2375ca735b67a7","quote":"De uitvoering van de arbeidsovereenkomst kan bij toepassing van de artikelen 49, 50 en 51 maar worden geschorst, wanneer de werknemer al zijn volledige dagen inhaalrust waarop hij recht heeft"},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-1480a7883b2375ca735b67a7","quote":"moet eveneens worden verdaagd zolang"},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-c07aba28dc0d33e9d4439f3f","quote":"De bepalingen van deze titel gelden voor de arbeidsovereenkomst voor werklieden."},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-1d0dee33366a42aeb74f36e9","quote":"De arbeidsovereenkomst voor werklieden is de overeenkomst waarbij een werknemer, de werkman, zich verbindt, tegen loon, onder gezag"},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-13de1ec00a8c82ac093a302b","quote":"Zij is niet van toepassing op de personen die onder de toepassing vallen van de wet van 24 december 2020 betreffende het verenigingswerk"},{"id":"e10","sourceId":"rva-infoblad-e29-construction-bad-weather","passageId":"p-b4db2647c73d9e8a612fd5f7","quote":"Onder slecht weer worden de weersomstandigheden verstaan waarvan u in uw mededeling aan de RVA aantoont dat ze, gezien de aard van het werk, de uitvoering onmogelijk maken."},{"id":"e11","sourceId":"rva-infoblad-e29-construction-bad-weather","passageId":"p-b4db2647c73d9e8a612fd5f7","quote":"Er moet een rechtstreeks oorzakelijk verband bestaan tussen het slechte weer en de werken die worden uitgevoerd."},{"id":"e12","sourceId":"rva-infoblad-e29-construction-bad-weather","passageId":"p-b4db2647c73d9e8a612fd5f7","quote":"Vorst of hevige regenval, waardoor metselwerken of ruwbouwwerken onmogelijk worden."},{"id":"e13","sourceId":"rva-infoblad-e29-construction-bad-weather","passageId":"p-b4db2647c73d9e8a612fd5f7","quote":"Wanneer slecht weer een indirecte oorzaak is waardoor er niet kan worden gewerkt, kunt u eventueel een andere vorm van tijdelijke werkloosheid aanvragen, zoals overmacht."},{"id":"e14","sourceId":"rva-infoblad-e29-construction-bad-weather","passageId":"p-b4db2647c73d9e8a612fd5f7","quote":"Als door het slechte weer bepaalde grondstoffen niet tijdig kunnen worden geleverd, kunnen de arbeiders die daardoor zonder werk vallen, tijdelijk werkloos gesteld worden wegens overmacht."},{"sourceId":"association-work-act-2020-12-24","passageId":"p-e54550060ba14eee90adb94c","quote":"Deze wet treedt in werking op 1 januari 2021 en treedt buiten werking op 31 december 2021.","id":"e15"}],"actor":{"text":"Employer of a manual worker whose work is prevented by bad weather.","evidenceIds":["e1","e7"]},"action":{"text":"Bad weather suspends the performance of the contract insofar as the work becomes impossible and on condition that the worker was warned that he need not present himself (art. 50, first paragraph).","evidenceIds":["e1"]},"conditions":[{"text":"Scope: art. 50 belongs to the title of the Act whose provisions apply to the employment contract for manual workers (art. 47); that contract is one by which a worker undertakes, for wages and under an employer's authority, to perform mainly manual work (art. 2). Art. 1, third paragraph, still excludes persons under the Act of 24 December 2020 on association work, where the conditions of its article 42 are met; that Act ceased to have effect on 31 December 2021 (its art. 72), so the exclusion has no practical effect for work after that date.","evidenceIds":["e7","e8","e9","e15"]},{"text":"The King may, after advice of the management committee of the fund for workers dismissed on closure of undertakings and of the National Labour Council, define the bad weather that makes work impossible (art. 50, second paragraph, inserted by the Act of 26 June 1992, in force 10 July 1992).","evidenceIds":["e2","e3","e4"]},{"text":"Art. 51bis (cumulative): a suspension under art. 50 is possible only once the worker has been granted all the full days of compensatory rest due, and, where art. 20bis of the Labour Act of 16 March 1971 applies, must also be postponed as long as the worker's hours exceed the average weekly working time over the period before the suspension (record lk-f7cb768c-bbd0-4c04-a624-bc6afec56219).","evidenceIds":["e5","e6"]},{"text":"RVA guidance (leaflet E29, INSTRUCTION, not law), written for temporary unemployment because of bad weather rather than for art. 50 itself: bad weather means the weather conditions that the employer shows in its communication to the RVA make performance impossible, given the nature of the work; a direct causal link must exist between the bad weather and the work being performed (example given: frost or heavy rain making masonry or shell construction impossible).","evidenceIds":["e10","e11","e12"]}],"exceptions":[{"text":"RVA guidance (leaflet E29, INSTRUCTION, not law): where bad weather is only an indirect cause of the work stopping (example given: raw materials not delivered in time because of the weather), the RVA points to another form of temporary unemployment, such as force majeure, instead of bad weather.","evidenceIds":["e13","e14"]}],"limitations":["Text read in the archived Justel consolidation of the Employment Contracts Act of 3 July 1978 (employment-contracts-act-1978, Dutch; text updates to 15 June 2026); force on 16 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section and degree signs and some accented letters with U+FFFD, so quotes stop before them.","The first paragraph carries no amendment footnote in the consolidation; its original entry into force was not read. Whether the King has used the second-paragraph power, and the royal decree on the proof of bad weather (art. 50, third paragraph), were not read for this record and stay unknown.","The monthly first-day communication (records lk-f17070ca-a6af-4c75-80d4-8355a94c6d34 and lk-e3751165-e778-47a2-9358-f6c71dd9d46f; content lk-56619d5f-c887-43d4-827d-4817ea504a58), the normal-wage sanction for a missing or late communication (lk-676e6a33-8214-49d1-9862-c32ffbc7903c; definition lk-a63db3cc-dbc8-4edc-ac6d-055db10894d4) and the duty to warn the worker when work resumes (lk-52e54d13-5186-4829-b12f-bd72434efa10) are separate records. Record lk-3e3adc46-6620-4f99-834e-9c46680aa274 stated the same first and second paragraphs and was merged into this record on 16 December 2026.","For Flie: weather data may support, never decide, a suspension; the RVA filing is an official act outside Flie.","LR5 improvement 2026-12-16: split from the compound record lk-c158fddb-cc9f-4ff8-8615-b082d706c479, which joined several independently amendable rules of the same article. This successor states only the suspensive effect of bad weather and its conditions.","RVA information sheet E29 (rva-infoblad-e29-construction-bad-weather, update of 16 June 2026) is administrative guidance (INSTRUCTION): it is cited only for the RVA's practice and examples in the condition and exception marked as guidance, never as law; the binding texts cited lead and prevail. The leaflet's examples are illustrations, not an exhaustive test; Flie must not infer bad weather or a suspension from weather data.","LR5 improvement 2026-12-16: lk-3e3adc46-6620-4f99-834e-9c46680aa274 duplicated this record (same art. 50 rule and quotation) and was merged into it; its E29 guidance (e10 to e14, passage p-b4db2647c73d9e8a612fd5f7) is carried over as a labelled guidance condition and exception. E29 speaks of temporary unemployment for bad weather, not of the art. 50 suspension as such.","Research proposition, not validated; not legal advice and not an executable rule; empty collections mean not recorded, not that none exist."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-c158fddb-cc9f-4ff8-8615-b082d706c479","evidenceIds":["e1"],"note":"Atomic successor: art. 50, first and second paragraphs, with the art. 51bis prerequisite."},{"type":"DEPENDS_ON","target":"lk-f7cb768c-bbd0-4c04-a624-bc6afec56219","evidenceIds":["e5"],"note":"Art. 51bis: a suspension under art. 50 is possible only after all full compensatory rest days due have been granted (target record)."},{"type":"MERGED_FROM","target":"lk-3e3adc46-6620-4f99-834e-9c46680aa274","evidenceIds":["e1","e10"],"note":"The merged record stated the same art. 50, first and second paragraphs (same quotation e1), without the art. 51bis prerequisite; its E29 guidance on the meaning of bad weather, the direct causal link and the indirect-cause/force-majeure example is carried over here as labelled guidance."}]}
```

## lk-d1d917fc-3001-4f3d-a944-fd0f66d54f2a

- inputSha256: `ff312aa11d84b84020d40636f7c73176fe4bfc22ef236075026ca619cc40f8bc`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-eca1716041c4fb19970a9bd4 (context), employment-contracts-act-1978/p-2b10fc13a6f64d1d363ca44e (cited), employment-contracts-act-1978/p-32c9c58e199dddc19d845599 (cited), employment-contracts-act-1978/p-9a274f2adab4901f1697823c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d1d917fc-3001-4f3d-a944-fd0f66d54f2a","kind":"obligation","title":"Birth leave: twenty days within four months, first three paid by the employer, with dismissal protection","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-2b10fc13a6f64d1d363ca44e","quote":"gedurende vijftien dagen, door hem te kiezen binnen vier maanden te rekenen vanaf de dag van de bevalling."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-2b10fc13a6f64d1d363ca44e","quote":"wordt opgetrokken tot twintig dagen voor de geboortes die plaatsvinden vanaf 1 januari 2023."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-2b10fc13a6f64d1d363ca44e","quote":"Gedurende de eerste drie dagen afwezigheid geniet de werknemer het behoud van zijn loon."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-2b10fc13a6f64d1d363ca44e","quote":"stelt zijn werkgever hier vooraf van in kennis."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-32c9c58e199dddc19d845599","quote":"betaalt de werkgever aan de werknemer een forfaitaire vergoeding gelijk aan het"},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-2b10fc13a6f64d1d363ca44e","quote":"eindigt vijf maanden te rekenen vanaf de dag van de bevalling"},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-32c9c58e199dddc19d845599","quote":"wordt deze niet-hernieuwing geacht verband te houden met de geboorte van het kind."},{"sourceId":"employment-contracts-act-1978","passageId":"p-2b10fc13a6f64d1d363ca44e","quote":"Het recht op moederschapsverlof, zoals bedoeld in artikel 39 van de arbeidswet van 16 maart 1971, sluit, in voorkomend geval, voor een zelfde ouder het recht op [4 geboorteverlof]4 uit","id":"e8"}],"actor":{"text":"Employee whose parentage of the child is established (or, failing such a person, a qualifying co-parent).","evidenceIds":["e1"]},"action":{"text":"May take birth leave; the employer pays the first three days and the rest is paid by health insurance; the employer may not dismiss for reasons linked to the leave.","evidenceIds":["e1","e3","e5"]},"conditions":[{"text":"Prior notice to the employer.","evidenceIds":["e4"]}],"exceptions":[{"text":"Non-renewal of a fixed-term or agency contract after the employer knows of the birth is presumed linked to it; lump sum of three months' gross pay unless the employer proves otherwise.","evidenceIds":["e7"]},{"text":"The right to maternity leave under art. 39 of the Labour Act of 16 March 1971 excludes, for the same parent, the right to birth leave (art. 30, § 2).","evidenceIds":["e8"]}],"timing":[{"text":"Within four months from birth; protection from notification until five months after birth.","evidenceIds":["e1","e6"]}],"quantities":[{"text":"20 days for births from 1 January 2023 (15 before); 3 days paid by employer; protection lump sum six months' gross pay.","evidenceIds":["e2","e3","e5"]}],"limitations":["Research package rq-5a14abf0831c6c1f48774f3c820fd756; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","Later increases planned by other laws, if any, are not in the archive. For Flie: leave types and paid/unpaid split are payroll mapping inputs, not computed rules.","No executable rule; empty collections do not imply absence."]}
```

## lk-d79e60a6-03ac-4260-92d3-dea8e7652dbf

- inputSha256: `f6d7d489feb0d92d5c7779bb52d30665142b754a8ecb57e4d6de71efd9ec4f6a`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-9a819e40f529c201ac6f7242 (context), employment-contracts-act-1978/p-585a254d135010a63e42cefa (cited), employment-contracts-act-1978/p-b8f90bb5e16cc97e4971b681 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d79e60a6-03ac-4260-92d3-dea8e7652dbf","kind":"obligation","title":"Notice of termination of an open-ended contract: start and duration stated; employer notice only by registered letter (effective third working day) or bailiff","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-585a254d135010a63e42cefa","quote":"Op straffe van nietigheid dient de kennisgeving van de opzegging het begin en de duur van de opzeggingstermijn te vermelden."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-585a254d135010a63e42cefa","quote":"kan de kennisgeving van de opzegging, op straffe van nietigheid enkel geschieden hetzij bij een ter post aangetekende brief die uitwerking heeft de derde werkdag na de datum van verzending, hetzij bij gerechtsdeurwaardersexploot"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-585a254d135010a63e42cefa","quote":"Indien de opzegging uitgaat van de werknemer, geschiedt de kennisgeving van de opzegging, op straffe van nietigheid, door afgifte aan de werkgever van een geschrift."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-585a254d135010a63e42cefa","quote":"1� 14 dagen wat de werknemer betreft die minder dan zes maanden anci�nniteit telt;"},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-585a254d135010a63e42cefa","quote":"<W 2022-03-17/11, art. 4, 102; Inwerkingtreding : 01-01-2022>"},{"sourceId":"employment-contracts-act-1978","passageId":"p-585a254d135010a63e42cefa","quote":"dan wordt de opzeggingstermijn in geval van opzegging door de werkgever of de werknemer bepaald in de overeenkomst en bedraagt deze minstens:","id":"e6"},{"sourceId":"employment-contracts-act-1978","passageId":"p-585a254d135010a63e42cefa","quote":"een maand wat de werknemer betreft die minstens zes maanden anci�nniteit telt.","id":"e7"},{"sourceId":"employment-contracts-act-1978","passageId":"p-585a254d135010a63e42cefa","quote":"14 dagen indien de overeenkomst is gesloten voor een duur van minder dan zes maanden;","id":"e8"},{"sourceId":"employment-contracts-act-1978","passageId":"p-585a254d135010a63e42cefa","quote":"een maand indien de overeenkomst is gesloten voor een duur van minstens zes maanden.","id":"e9"},{"sourceId":"employment-contracts-act-1978","passageId":"p-585a254d135010a63e42cefa","quote":"kan worden afgeweken door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.","id":"e10"},{"sourceId":"employment-contracts-act-1978","passageId":"p-585a254d135010a63e42cefa","quote":"voor de binnenscheepvaart ressorteren de kennisgeving van de opzegging door de werkgever evenwel ook geschieden door afgifte aan de werknemer van een geschrift.","id":"e11"}],"actor":{"text":"Party terminating an open-ended contract by notice.","evidenceIds":["e1"]},"action":{"text":"Must state the start and duration of the notice period on pain of nullity; employer: by registered letter (effective the third working day after sending) or bailiff's writ; employee: also by handing over a writing.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Contracts under art. 17, § 1, first subparagraph, 1° and 3° to 7°, of the royal decree of 28 November 1969, in compliance with all its conditions (art. 37, §§ 3 and 4): for notice by either party the notice period is the one set in the contract, and it is at least 14 days below six months and at least one month from six months (measured by seniority for an open-ended contract and by the agreed duration for a fixed-term contract). A collective agreement made generally binding by royal decree may deviate from these minimums.","evidenceIds":["e4","e6","e7","e8","e9","e10"]},{"text":"In undertakings under the joint committee for inland navigation the employer may also give notice by handing a writing to the worker.","evidenceIds":["e11"]}],"limitations":["Research package rq-c40633f1c74f5c00fb08d289bf0d25dd; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","For Flie: notice letters are outside scope; do not generate termination notices.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-01-01","evidenceIds":["e5"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 37. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-de593022-dac8-4286-97ca-44c8d7b64efb

- inputSha256: `e5d8a7a98143a61cbea113a5de6a9b47b0e7a5eb2fd962c2838a0899c51f6064`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-b5b566e37a26b625bfd37818 (context), employment-contracts-act-1978/p-07d92cd5d30ad2ceba99e8f4 (cited), employment-contracts-act-1978/p-de9dc74577365114457ab1a0 (cited), employment-contracts-act-1978/p-c275dc6a28bdc368696469ea (context)

```json
{"schemaVersion":"1.1.0","id":"lk-de593022-dac8-4286-97ca-44c8d7b64efb","kind":"deadline","title":"Student contract copy to the designated official within seven days unless the data were declared to social security; consequences of a missing contract","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-07d92cd5d30ad2ceba99e8f4","quote":"wordt binnen zeven dagen, volgend op het begin van de uitvoering van de overeenkomst, door de werkgever meegedeeld aan de door de Koning aangewezen ambtenaar"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-07d92cd5d30ad2ceba99e8f4","quote":"is vrijgesteld van de verplichting tot het meedelen aan de overeenkomstig het eerste lid door de Koning aangewezen ambtenaar van de afschriften bedoeld in hetzelfde lid."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-de9dc74577365114457ab1a0","quote":"dan kunnen de overeenkomsten voor een tewerkstelling welke bij deze wet is bedoeld, door de studenten te allen tijde worden be�indigd zonder naleving van een opzeggingstermijn en zonder vergoeding."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-de9dc74577365114457ab1a0","quote":"dan gelden voor de werkgever inzake deze overeenkomst dezelfde voorwaarden als voor de arbeidsovereenkomst voor onbepaalde tijd."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-de9dc74577365114457ab1a0","quote":"Het vorige lid is niet van toepassing wanneer de werkgever kan bewijzen dat het ontbreken van de vermelding van het werkrooster of van de verwijzing naar het toepasselijk werkrooster in het arbeidsreglement de student geen enkele schade berokkent."},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-de9dc74577365114457ab1a0","quote":"<W 2002-02-21/39, art. 4, 052; Inwerkingtreding : onbepaald >"},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-07d92cd5d30ad2ceba99e8f4","quote":"samen met het afschrift van het bewijsschrift van ontvangst door de student van het arbeidsreglement"},{"sourceId":"employment-contracts-act-1978","passageId":"p-de9dc74577365114457ab1a0","quote":"Wanneer er geen geschrift is overeenkomstig de bepalingen van de artikelen 123 en 124, of geen mededeling van de gegevens zoals door de Koning bepaald krachtens artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, aan de instelling, die belast is met de inning van de sociale zekerheidsbijdragen, overeenkomstig de door de Koning bepaalde nadere regelen,","id":"e8"}],"actor":{"text":"Employer of a student.","evidenceIds":["e1"]},"action":{"text":"Sends a copy of the contract and the receipt for the work rules to the official designated by the King within seven days after work starts.","evidenceIds":["e1","e7"]},"exceptions":[{"text":"Exempt if the employer communicated the data set by the King under art. 38 of the Act of 26 July 1996 to the social-security collecting institution.","evidenceIds":["e2"]}],"timing":[{"text":"Within seven days after the start of the contract.","evidenceIds":["e1"]}],"quantities":[{"text":"No written contract, or missing start/end dates or working schedule: the employer is bound as under an indefinite contract, unless it proves the missing schedule caused no harm.","evidenceIds":["e4","e5"]},{"text":"Version of the first paragraph of article 126 tied to the social-security declaration: where there is no writing under articles 123 and 124, or the data set by the King were not communicated to the social-security collecting institution, the student may end the contract at any time without notice or indemnity; this version's entry into force is marked 'onbepaald'.","evidenceIds":["e3","e6","e8"]}],"limitations":["Research package rq-2c7ae41437f72dc1f2aca14bba1af72c. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION). The extractor renders legacy-encoded characters as U+FFFD; quotes keep the extracted characters. Read the original with its declared encoding before independent review.","Articles 125 and 126. Which data the King set under art. 38 of the 1996 Act (Dimona) was not read; the archived first paragraph of art. 126 has an undetermined entry into force.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","The duty to send the copy of the receipt for the work rules together with the contract is quoted separately (e7)."]}
```

## lk-ee080b26-0863-4af3-a6da-350cefcdcb2e

- inputSha256: `fc7e234e35caabaf5d3b8f904517d67bbf71fbdcc45a84974cf4a8caf050efdc`
- dependencyDigests: `{}`
- passages: fod-withholding-construction/p-5574daed2074f05c43013a45 (context), fod-withholding-construction/p-2ad4eac7dcf887bbf6461f93 (cited), fod-withholding-construction/p-11888a82e6a9b897b06b6ec7 (cited), fod-withholding-construction/p-e0c1b28c18a66f88b05c86ad (cited), fod-withholding-construction/p-b1800c19d5adeb126d66bbae (cited), fod-withholding-construction/p-6119e51a772330e0caabeabf (context), fod-withholding-construction/p-d7d838e7c02ce790e2544281 (context), fod-withholding-construction/p-0b50ed69d921c8af6751f898 (cited), recovery-code-art-58/p-82386ce7af8b966824855dbc (context), recovery-code-art-58/p-54dfe4105857b24085801843 (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-ee080b26-0863-4af3-a6da-350cefcdcb2e","kind":"definition","title":"FOD Financiën: works covered by tax withholding in construction are art. 20 § 2 VAT royal decree no. 1 works plus ready-mix concrete delivery, with listed agriculture, horticulture and forestry activities excluded","actor":{"text":"Principals and contractors of works subject to tax withholding and joint liability (arts. 54 and 55 WMGI).","evidenceIds":["e1","e9"]},"action":{"text":"Covered works: all works in immovable property within art. 19 § 2 VAT Code (building, renovating, finishing, fitting out, repairing, maintaining, cleaning, demolishing), in so far as they are not already such works, the listed supply-and-install operations (heating, air conditioning, sanitary, electrical except lighting appliances and lamps, alarm, kitchen and bathroom fittings, exterior shutters, wall and floor coverings) and their attachment, repair, maintenance and cleaning, the provision of staff for such works, and the delivery of ready-mix concrete.","evidenceIds":["e1","e2","e3","e4","e5","e10","e12","e13"]},"exceptions":[{"text":"Listed agriculture, horticulture and forestry activities (crop growing, nurseries, support activities, forestry, landscaping services, etc.) are excluded under art. 53 § 1, a WMGI according to the page.","evidenceIds":["e7","e8"]},{"text":"Arts. 54 and 55 WMGI do not apply to a natural-person principal in so far as he has the works of art. 53, first paragraph, 1°, carried out for purely private purposes (art. 58 WMGI; the page says the same).","evidenceIds":["e11","e9"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","FOD Financiën web page: administrative guidance, not law. The underlying law is arts. 53 to 55 and 58 of the Recovery Code (WMGI) of 13 April 2019, art. 393 of the Income Tax Code 1992 and the royal decree of 27 December 2007; read those texts, archived as recovery-code-art-53 to recovery-code-art-55 and recovery-code-art-58, income-tax-code-art-393 (version 'inkomsten 2027') and royal-decree-2007-12-27.","Cross-check 2026-12-08: art. 20 § 2 of VAT royal decree no. 1 is archived as vat-royal-decree-1-art-20 (current text from 01.01.2024, p-832fa2b5680f41fcc33433a2); it refers to art. 19 § 2 of the VAT Code, which is not archived as a separate article. The legal basis of the exclusion list is recovery-code-art-53, first paragraph, 1°, a (p-8e32324d6420a081a27645cc, p-d6e0acba46cb3ad2b05c47d9), which lists the 33 excluded activities ending with '33) landschapsverzorging' (art. 53 as amended by the Act of 20.12.2021, in force 07.01.2022); royal-decree-2019-12-20 contains no exclusion list. Whether landscaping ('Landschapsverzorging') work by a Flie user is excluded must still be checked case by case.","Ready-mix concrete: the page's own definition of covered works names only 'de levering van stortklaar beton bedoeld in art. 1, a, vierde lid, achtentwintigste gedachtestreepje' (fod-withholding-construction p-0b50ed69d921c8af6751f898, e10), as does the statute ('alsook de levering van stortklaar beton', recovery-code-art-53 p-8e32324d6420a081a27645cc). The words 'de vervaardiging van beton in speciaal daartoe uitgeruste centrales en/of de levering van beton aan de gebruikers' (p-e0c1b28c18a66f88b05c86ad) are the page's citation of the referenced provision of the royal decree of 4 March 1975 on the construction joint committee, not the tax definition; the manufacture of concrete is therefore not named as a covered work."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"fod-withholding-construction","passageId":"p-2ad4eac7dcf887bbf6461f93","quote":"Wordt bedoeld alle werk in onroerende staat in de zin van artikel 19, § 2, van het Wetboek"},{"id":"e2","sourceId":"fod-withholding-construction","passageId":"p-2ad4eac7dcf887bbf6461f93","quote":"iedere handeling die tot voorwerp heeft zowel de levering van wandbekleding of vloerbedekking als de plaatsing ervan in een gebouw"},{"id":"e3","sourceId":"fod-withholding-construction","passageId":"p-2ad4eac7dcf887bbf6461f93","quote":"ieder werk dat bestaat in het aanhechten, het plaatsen, het herstellen, het onderhouden en het reinigen van goederen bedoeld in 1° of 2° hierboven."},{"id":"e4","sourceId":"fod-withholding-construction","passageId":"p-2ad4eac7dcf887bbf6461f93","quote":"Wordt ook bedoeld de terbeschikkingstelling van personeel met het oog op het verrichten van een werk in onroerende staat"},{"id":"e5","sourceId":"fod-withholding-construction","passageId":"p-11888a82e6a9b897b06b6ec7","quote":"het bouwen, het verbouwen, het afwerken, het inrichten, het herstellen, het onderhouden, het reinigen en het afbreken, geheel of ten dele, van een uit zijn aard onroerend goed"},{"id":"e7","sourceId":"fod-withholding-construction","passageId":"p-e0c1b28c18a66f88b05c86ad","quote":"In de praktijk zijn de volgende activiteiten uitgesloten van de inhoudingsplicht, overeenkomstig artikel 53, §1, a, van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen (WIGV):"},{"id":"e8","sourceId":"fod-withholding-construction","passageId":"p-b1800c19d5adeb126d66bbae","quote":"Landschapsverzorging/ diensten inzake landschapsaanleg"},{"id":"e9","sourceId":"fod-withholding-construction","passageId":"p-0b50ed69d921c8af6751f898","quote":"de opdrachtgever natuurlijke persoon die werken laat uitvoeren voor louter privédoeleinden niet bedoeld wordt"},{"id":"e10","sourceId":"fod-withholding-construction","passageId":"p-0b50ed69d921c8af6751f898","quote":"evenals de levering van stortklaar beton bedoeld in art. 1, a, vierde lid, achtentwintigste gedachtestreepje"},{"id":"e11","sourceId":"recovery-code-art-58","passageId":"p-54dfe4105857b24085801843","quote":"De artikelen 54 en 55 zijn niet van toepassing op de opdrachtgever-natuurlijke persoon in de mate dat hij voor louter privédoeleinden de in artikel 53, eerste lid, 1°, vermelde werken laat uitvoeren."},{"id":"e12","sourceId":"fod-withholding-construction","passageId":"p-2ad4eac7dcf887bbf6461f93","quote":"van een elektrische installatie van een gebouw, met uitzondering van toestellen voor de verlichting en van lampen"},{"id":"e13","sourceId":"fod-withholding-construction","passageId":"p-2ad4eac7dcf887bbf6461f93","quote":"Worden eveneens bedoeld, in de mate dat zij geen werk in onroerende staat zijn:"}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### fps-employment-basic-safety-training-faq p-ec4e8b4b30131682289aa920 (context by lk-042bdc67-3661-43d1-91a6-9181240af3f3)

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

### fps-employment-basic-safety-training-faq p-223d637d5d15c786492c3bd4 (cited by lk-042bdc67-3661-43d1-91a6-9181240af3f3)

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

### fps-employment-basic-safety-training-faq p-e9d7c3fb6bc2bdf89ba641e1 (cited by lk-042bdc67-3661-43d1-91a6-9181240af3f3)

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

### fps-employment-basic-safety-training-faq p-f4083470bc92a996ea21bec1 (cited by lk-042bdc67-3661-43d1-91a6-9181240af3f3)

```text
steeds de informatie ontvangen over de specifieke risico’s en preventiemaatregelen eigen aan de
bouwplaats waar hij wordt tewerkgesteld.
Kan de opleiding online gegeven worden en is zelfstudie mogelijk?
```

### fps-employment-basic-safety-training-faq p-f9c63edca8bf0522ed2c58ea (context by lk-042bdc67-3661-43d1-91a6-9181240af3f3)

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

### royal-decree-2001-01-25 p-e5fae1dd03b7a050504d5ff7 (context by lk-042bdc67-3661-43d1-91a6-9181240af3f3)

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

### royal-decree-2001-01-25 p-919cede66e6cf5a677f21423 (cited by lk-042bdc67-3661-43d1-91a6-9181240af3f3)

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

### royal-decree-2001-01-25 p-c991d05c6ff8dd53b9f60246 (context by lk-042bdc67-3661-43d1-91a6-9181240af3f3)

```text
§ 3. De in § 1 bedoelde opleiding wordt aan de werknemer verstrekt, indien mogelijk vooraleer de
werkzaamheden op de tijdelijke of mobiele bouwplaats aan te vatten, en in elk geval, binnen een termijn van één
maand nadat deze werknemer de werkzaamheden heeft aangevat.
De basisveiligheidsopleiding wordt op regelmatige tijdstippen herhaald, tenzij de werkgever kan aantonen dat de
kennis van de werknemers actueel blijft, door middel van regelmatige of continue opleiding en
informatieverstrekking, en door praktijkervaring.
```

### royal-decree-2001-01-25 p-7d9f59110285e28a51b491d7 (context by lk-042bdc67-3661-43d1-91a6-9181240af3f3)

```text
§ 4. In elk geval zorgt de werkgever ervoor dat de werknemers, voorafgaand aan de tewerkstelling op de
bouwplaats, de nodige informatie over de risico's en preventiemaatregelen verbonden aan het werken op een
tijdelijke of mobiele bouwplaats hebben ontvangen en kan hij aantonen dat de werknemers deze informatie wel
degelijk hebben ontvangen en begrepen.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### royal-decree-2001-01-25 p-17981b81b30bf843149fd866 (cited by lk-042bdc67-3661-43d1-91a6-9181240af3f3)

```text
Art. 50ter. [1 De bepaling van artikel 50bis doet geen afbreuk aan de strengere regels of praktijken die van
toepassing zijn:
1° in een bepaalde sector of onderneming;
2° op de werknemers van een opdrachtgever die werkzaamheden verrichten op een tijdelijke of mobiele
bouwplaats die zich bevindt in de inrichting van de opdrachtgever.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### royal-decree-2001-01-25 p-33cb258f1f8e074dfe7b2d65 (context by lk-042bdc67-3661-43d1-91a6-9181240af3f3)

```text
Art. 50quater. [1 De aannemers zorgen ervoor dat de basisveiligheidsopleiding wordt gevolgd bij organisatoren
die een kwaliteitsborgingssysteem toepassen.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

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

### fps-employment-posting-sheet-pc124-en p-e5329d98c176b1761ba1f84a (cited by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916, lk-856f12eb-9588-4e49-8f52-cd65598edd15)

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

### pc124-travel-cao-2019-binding-2020-09-06 p-64c733c503a868bb4f127292 (cited by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916, lk-856f12eb-9588-4e49-8f52-cd65598edd15)

```text
Art. 5. § 1. Voor zover de werkelijke totale afstand die per dag wordt afgelegd minstens 10 kilometers bedraagt, is de mobiliteitsvergoeding verschuldigd voor alle werkelijk afgelegde kilometers.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-954001785c527da755c820e5 (cited by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916, lk-856f12eb-9588-4e49-8f52-cd65598edd15)

```text
§ 2. Voor de arbeiders die zich met de trein verplaatsen, is het dagbedrag van de mobiliteitsvergoeding gelijk aan 0,0870 EUR vermenigvuldigd met het aantal kilometers vermeld op de treinkaart of op de website van de NMBS.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-d7f0a0db5d684e3ca911dec5 (cited by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916, lk-856f12eb-9588-4e49-8f52-cd65598edd15)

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

### fps-employment-posting-sheet-pc124-en p-46c8763cc0c3b461962e8f6d (cited by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916, lk-856f12eb-9588-4e49-8f52-cd65598edd15)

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

### pc124-travel-cao-2019-binding-2020-09-06 p-e44829585be2fbef060941d4 (cited by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916, lk-856f12eb-9588-4e49-8f52-cd65598edd15)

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

### pc124-travel-cao-2019-binding-2020-09-06 p-49dfe9b21cff230147645817 (context by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916, lk-856f12eb-9588-4e49-8f52-cd65598edd15)

```text
Art. 11. De ondernemingen werken op bedrijfsniveau een mobiliteitsplan uit in overleg met de syndicale delegatie en de werknemers.
De werkgever zal de principes opstellen voor het vervoer van de arbeiders naar de bouwplaatsen, waarbij zal rekening gehouden worden met volgende elementen : de plaats van de bouwplaats, de woonplaats van de arbeiders en de competenties nodig op de bouwplaats.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-f225974f6fee2172acb7043b (cited by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916, lk-856f12eb-9588-4e49-8f52-cd65598edd15)

```text
Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019 en wordt gesloten voor onbepaalde duur, met dien verstande dat deze ten allen tijde kan worden aangepast aan de bepalingen van andere collectieve arbeidsovereenkomsten gesloten in het Paritair Comité voor het bouwbedrijf.
Zij kan door één der ondertekenende partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-f0ca026f5264d89acb617943 (context by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916, lk-856f12eb-9588-4e49-8f52-cd65598edd15)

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

### fps-employment-posting-sheet-pc124-en p-7ebbe87a3f17046b8c70091a (context by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916, lk-856f12eb-9588-4e49-8f52-cd65598edd15)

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

### pc124-travel-cao-2019-binding-2020-09-06 p-4aea565dda6372420894a8dd (cited by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916, lk-856f12eb-9588-4e49-8f52-cd65598edd15)

```text
§ 5. In afwijking op §§ 3 en 4 heeft de arbeider die personeel naar en van de werkplaats vervoert, buiten de werkuren met een voertuig ter beschikking gesteld door de werkgever, gelet op de afstanden die moeten worden afgelegd en de bijzondere onkosten eigen aan de werkgever, recht ten titel van forfaitaire compensatie op een gecorrigeerde mobiliteitsvergoeding. Deze is gelijk aan 0,1579 EUR per werkelijk afgelegde kilometer vanaf de eerste kilometer. Bestaande onkostenvergoedingen die minstens gelijkwaardig zijn blijven van kracht.
Indien de reistijd per rit de 2 uur overschrijdt, zijn er twee chauffeurs.
De chauffeur die in opdracht van de werkgever personeel naar de plaats van tewerkstelling vervoert en/of terug met een voertuig van de werkgever, ontvangt de mobiliteitsvergoeding "chauffeur" voor de volledige rit, dus ook voor het traject dat hij alleen rijdt.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-c40548867028329640005dea (cited by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916, lk-856f12eb-9588-4e49-8f52-cd65598edd15)

```text
§ 6. De bestuurder die geen personeel vervoert en niet voldoet aan de voorwaarden bepaald in § 4, ontvangt de mobiliteitsvergoeding "passagier" zoals bepaald in § 3.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-cced9b5fcab7ed9996a0ea7d (cited by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916)

```text
Art. 6. De arbeider die zich met de fiets verplaatst, ontvangt een fietsvergoeding in plaats van de terugbetaling van de reiskosten en de mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 van deze collectieve arbeidsovereenkomst. De fietsvergoeding bedraagt 0,24 EUR per werkelijk afgelegde kilometer.
```

### pc124-travel-cao-binding-2024-09-01 p-6891b8ffff0f71a68f016629 (cited by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916, lk-856f12eb-9588-4e49-8f52-cd65598edd15)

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

### pc124-travel-cao-binding-2024-09-01 p-c9161992e2d90cd627b15edb (cited by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916, lk-856f12eb-9588-4e49-8f52-cd65598edd15)

```text
Art. 4. Artikel 6 van de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten, wordt vervangen door de volgende bepaling :
"Art. 6. De arbeider die zich met de fiets verplaatst, ontvangt een fietsvergoeding in plaats van de terugbetaling van de reiskosten en de mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 van deze collectieve arbeidsovereenkomst. Het bedrag van de fietsvergoeding per werkelijk afgelegde kilometer is gelijk aan het bedrag per kilometer bepaald overeenkomstig artikel 6 van de collectieve arbeidsovereenkomst nr. 164 betreffende de tegemoetkoming van de werkgever voor de verplaatsingen per fiets van de werknemer tussen zijn woonplaats en zijn plaats van tewerkstelling, gesloten op 24 januari 2023 in de Nationale Arbeidsraad.".
```

### pc124-travel-cao-binding-2024-09-01 p-764f2e088b03c8b93b717d9d (context by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916, lk-856f12eb-9588-4e49-8f52-cd65598edd15)

```text
Art. 5. Artikel 10, 1ste lid van de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten, wordt vervangen door de volgende bepaling :
"De arbeider die op jaarbasis (januari-december) een mobiliteitsvergoeding ontvangt voor in totaal 30 000 km of meer, heeft recht op een "mobiliteitsdag", op te nemen in onderling akkoord met de werkgever.".
HOOFDSTUK III. - Geldigheidsduur
```

### pc124-travel-cao-2019-binding-2020-09-06 p-85a59317d3973ab6969be3e4 (context by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916, lk-856f12eb-9588-4e49-8f52-cd65598edd15)

```text
Art. 4. De terugbetaling van de reiskosten gebeurt vanaf de eerste kilometer.
Voor de arbeiders die zich met de trein verplaatsten, is het bedrag van de terugbetaling van de reiskosten opgenomen in barema A. Dit barema bepaalt het wekelijks verschuldigd bedrag per afstand in kilometer, zoals vermeld op de treinkaart of op de website van de NMBS.
Voor de arbeiders die zich op eigen kracht met een ander vervoermiddel dan de trein verplaatsen, is het bedrag van de terugbetaling van de reiskosten opgenomen in barema B. Dit barema bepaalt het wekelijks verschuldigd bedrag voor de werkelijke totale afstand die per dag wordt afgelegd.
Bij elke wijziging van de tarieven van het spoorwegvervoer wordt het bedrag van de terugbetaling van de reiskosten vermeld in de barema's A en B aangepast. De nieuwe barema's maken telkens het voorwerp uit van een document dat, na akkoord van de ondertekenende partijen van deze collectieve arbeidsovereenkomst, wordt neergelegd op de Griffie van de Administratie van de Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
Ingeval de arbeider voor zijn verplaatsing gebruik maakt van meerdere vervoermiddelen (trein, autobus, persoonlijk vervoermiddel, enz.), moet de tegemoetkoming afzonderlijk berekend worden voor het traject dat de arbeider per trein aflegt (barema A) en voor het traject dat hij met andere vervoermiddelen aflegt (barema B), en worden de aldus bekomen bedragen opgeteld.
```

### pc124-travel-cao-binding-2024-09-01 p-ec08af7588c73f51f927e13e (cited by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916, lk-856f12eb-9588-4e49-8f52-cd65598edd15)

```text
Art. 6. Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2023.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten die zij wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van 1 september 2024.
De Minister van Werk,
P.-Y. DERMAGNE
```

### pc124-travel-cao-binding-2024-09-01 p-c35d901a488c4c48d9861cb4 (context by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916, lk-856f12eb-9588-4e49-8f52-cd65598edd15)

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

### pc124-travel-cao-2019-binding-2020-09-06 p-b2e31b08ac953248532881dc (cited by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916, lk-856f12eb-9588-4e49-8f52-cd65598edd15)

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

### pc124-travel-cao-2019-binding-2020-09-06 p-2ea7b7bdf00ece43f5a51340 (cited by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916, lk-856f12eb-9588-4e49-8f52-cd65598edd15)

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

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916, lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe, lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455, lk-510c865b-c1e9-480f-b076-0cf8d9f5900f, lk-7e8dda2f-9dca-40fd-b1d5-af1691495977, lk-856f12eb-9588-4e49-8f52-cd65598edd15, lk-9dfdd19f-4997-4ef3-bb3c-a36c482b7cda)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916, lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe, lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455, lk-510c865b-c1e9-480f-b076-0cf8d9f5900f, lk-7e8dda2f-9dca-40fd-b1d5-af1691495977, lk-856f12eb-9588-4e49-8f52-cd65598edd15, lk-9dfdd19f-4997-4ef3-bb3c-a36c482b7cda)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916, lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe, lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455, lk-510c865b-c1e9-480f-b076-0cf8d9f5900f, lk-7e8dda2f-9dca-40fd-b1d5-af1691495977, lk-856f12eb-9588-4e49-8f52-cd65598edd15, lk-9dfdd19f-4997-4ef3-bb3c-a36c482b7cda)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-395fa474b54ce7bd07c581f1 (context by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916)

```text
Art. 7. De patronale tussenkomst wordt, voor wat betreft zijn berekeningswijze, in twee delen gesplitst. Het eerste deel betreft de normale verplaatsing tussen de woonplaats en de sociale zetel of de opstapplaats. Het tweede deel betreft de ex-sedentaire verplaatsing tot aan de werf.
```

### pc124-travel-cao-binding-2024-09-01 p-bf5a564835d225cf78d2f020 (cited by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916, lk-856f12eb-9588-4e49-8f52-cd65598edd15)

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

### pc124-travel-cao-binding-2024-09-01 p-e48e5738f9a37663b00c4bf9 (context by lk-15dbf51a-9b06-43b8-809e-5c39be5b0916, lk-856f12eb-9588-4e49-8f52-cd65598edd15)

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

### fod-withholding-summary p-7d275ac1bae4cd3b1dfdf15d (context by lk-2375598e-871e-4bff-9d72-627d3a613591)

```text
Samenvatting inhoudingsplicht voor FOD Financiën
```

### fod-withholding-summary p-bb3016ab7e89cad74bd79a03 (cited by lk-2375598e-871e-4bff-9d72-627d3a613591)

```text
Wie is betrokken?
De opdrachtgevers, ondernemers en onderaaannemers die bepaalde activiteiten uitvoeren (of laten uitvoeren):
in de bouwsector, met inbegrip van de levering van stortklaar beton1 (let op: bepaalde activiteiten in de landbouw-, tuinbouw- en bosbouwsector zijn uitgesloten (This hyperlink opens a new window)),
in de sector van de bewakings- en/of toezichtsdiensten2,
in de vleessector3.
Voor meer informatie over de bedoelde activiteiten: MyMinfin(externe link) (pagina 'Interactieve diensten').
```

### fod-withholding-summary p-2fbf3cbd2e44a7e37db5de97 (cited by lk-2375598e-871e-4bff-9d72-627d3a613591)

```text
Wat moet men doen?
Die opdrachtgevers, aannemers en onderaannemers moeten nagaan of hun aannemers of onderaannemers fiscale en niet-fiscale schulden hebben.
Als dat het geval is, moeten zij een bepaald percentage van het factuurbedrag inhouden en doorstorten aan de FOD Financiën4.
Opgelet: ook voor de Sociale Zekerheid bestaat er een inhoudingsplicht. Voor meer informatie: socialsecurity.be(externe link) (Onderneming > Inhoudingsplicht ).
```

### fod-withholding-summary p-39168b501d50d68e112c51c8 (cited by lk-2375598e-871e-4bff-9d72-627d3a613591)

```text
Hoe schulden nagaan?
Ga na of de aannemer of de onderaannemer fiscale of niet-fiscale (of sociale) schulden heeft via checkinhoudingsplicht.be(externe link).
Voor meer informatie over deze dienst en over het doorstorten van de inhouding kunt u terecht in de FAQ onder deze samenvatting.
```

### fod-withholding-summary p-59fec9d82d85eaa7892ee225 (context by lk-2375598e-871e-4bff-9d72-627d3a613591)

```text
Wat gebeurt er bij het niet naleven van de inhoudingsplicht?
De opdrachtgevers, aannemers en onderaannemers riskeren:
een administratieve geldboete gelijk aan het dubbel van het bedrag dat had moeten worden ingehouden en doorgestort5,
hoofdelijk aansprakelijk gesteld te worden (in zekere mate) voor de betaling van de fiscale en niet-fiscale schulden van hun medecontractant6.
Voor meer informatie: MyMinfin(externe link) (pagina 'Interactievediensten').
```

### fod-withholding-summary p-b369cdfc92fec052536787f2 (cited by lk-2375598e-871e-4bff-9d72-627d3a613591)

```text
Voetnoten
1 Artikel 20, §2 van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de btw.
2 Artikel 1 van het koninklijk besluit van 27 december 2007 tot uitvoering van artikel 53 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen, hierna WMGI, en/of de artikelen 400, 403, 404 en 406 van het Wetboek van de inkomstenbelastingen 1992, hierna WIB 92, oud, en van de artikelen 12, 30bis en 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, zoals gewijzigd bij het koninklijk besluit van 20.12.2019 tot uitvoering van het WMGI, en van artikel 6ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk.
3 Artikel 2 van het voornoemde koninklijk besluit van 27 december 2007.
4 Artikel 55 WMGI en/of het artikel 403 WIB 92, oud.
5 Artikel 393, §1 en 2 WIB 92 en/of artikel 404 WIB 92, oud.
6 Artikel 54 WMGI en/of artikel 402 WIB 92, oud.
```

### fod-withholding-summary p-e68feaa3cde47573efd4cb06 (context by lk-2375598e-871e-4bff-9d72-627d3a613591)

```text
Bouwsector
Lees Meer
```

### recovery-code-art-58 p-82386ce7af8b966824855dbc (context by lk-2375598e-871e-4bff-9d72-627d3a613591, lk-ee080b26-0863-4af3-a6da-350cefcdcb2e)

```text
<span id="ms-rterangecursor-start" RteNodeId="1"></span><span id="ms-rterangecursor-end"></span>Artikel 58, Wetboek Invordering
```

### recovery-code-art-58 p-54dfe4105857b24085801843 (cited by lk-2375598e-871e-4bff-9d72-627d3a613591, lk-ee080b26-0863-4af3-a6da-350cefcdcb2e)

```text
Art. 58 treedt in werking op 01.01.2020 (art. 2 en 139, 1ste lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)
[De Koning kan voor iedere categorie van schuldvordering een vroegere datum van inwerkingtreding bepalen (art. 139, 2de lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)]
De artikelen 54 en 55 zijn niet van toepassing op de opdrachtgever-natuurlijke persoon in de mate dat hij voor louter privédoeleinden de in artikel 53, eerste lid, 1°, vermelde werken laat uitvoeren.
```

### recovery-code-art-55 p-09cd636441a49a7fcd17daae (context by lk-2375598e-871e-4bff-9d72-627d3a613591)

```text
Art. 55 treedt in werking op 01.01.2020 (art. 2 en 139, 1ste lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)
[De Koning kan voor iedere categorie van schuldvordering een vroegere datum van inwerkingtreding bepalen (art. 139, 2de lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)]
```

### recovery-code-art-55 p-0092b24d6492a5a0f04cfbbd (cited by lk-2375598e-871e-4bff-9d72-627d3a613591)

```text
§ 1. De opdrachtgever die voor de in artikel 53, eerste lid, 1°, vermelde werken, een deel of het geheel van de prijs betaalt aan een aannemer die op het ogenblik van de betaling fiscale en niet-fiscale schulden heeft, is verplicht bij die betaling 15 percent van het door hem verschuldigde bedrag, exclusief belasting over de toegevoegde waarde, in te houden en te storten aan de door de Koning aangewezen ambtenaar volgens de door Hem bepaalde modaliteiten.
```

### recovery-code-art-55 p-0efd8e5d3aecc5d521db4e14 (cited by lk-2375598e-871e-4bff-9d72-627d3a613591)

```text
§ 2. De aannemer die voor de in artikel 53, eerste lid, 1°, vermelde werken, een deel of het geheel van de prijs betaalt aan een onderaannemer die op het ogenblik van de betaling fiscale en niet-fiscale schulden heeft, is verplicht bij die betaling 15 percent van het door hem verschuldigde bedrag, exclusief belasting over de toegevoegde waarde, in te houden en te storten aan de door de Koning aangewezen ambtenaar volgens de door Hem bepaalde modaliteiten.
```

### recovery-code-art-55 p-bb3b7b39b51fa15c5cb201df (context by lk-2375598e-871e-4bff-9d72-627d3a613591)

```text
§ 4. Wanneer de in de paragrafen 1 en 2 bedoelde inhouding en storting correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs van de werken aan een aannemer of onderaannemer die op het ogenblik van de betaling fiscale en niet-fiscale schulden heeft, wordt de in artikel 54, §§ 1 en 2, bedoelde hoofdelijke aansprakelijkheid niet toegepast.
Wanneer de in paragrafen 1 en 2 bedoelde inhouding en storting niet correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs van de werken aan een aannemer of onderaannemer die op het ogenblik van de betaling fiscale en niet-fiscale schulden heeft, worden bij de toepassing van de in artikel 54, §§ 1 en 2, bedoelde hoofdelijke aansprakelijkheid de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld.
```

### recovery-code-art-55 p-2bba2ae34f1f7d38f95a79c2 (cited by lk-2375598e-871e-4bff-9d72-627d3a613591)

```text
§ 5. Teneinde het bestaan van fiscale en niet-fiscale schulden in hoofde van de medecontractant te kunnen vaststellen, stelt de Federale Overheidsdienst Financiën een gegevensbank ter beschikking van het publiek die bewijskracht heeft voor de toepassing van de artikelen 54 en 55.
Wanneer de opdrachtgever of aannemer met behulp van die gegevensbank vaststelt dat hij de in de paragrafen 1 en 2 vermelde inhoudingen moet doen, en wanneer het bedrag van de factuur die hem is voorgelegd hoger is dan of gelijk aan 7.143 euro, nodigt hij zijn medecontractant uit om hem een attest over te leggen dat het bedrag van de schuld weergeeft. Dit attest houdt rekening met de schuld op de dag waarop het is opgesteld. De Koning bepaalt de geldigheidstermijn van dit attest. Indien zijn medecontractant bevestigt dat de fiscale en niet-fiscale schulden hoger zijn dan de te verrichten inhoudingen of wanneer hij het attest niet binnen de maand na de aanvraag overlegt, is de opdrachtgever of de aannemer ertoe gehouden 15 percent van het door hem verschuldigde bedrag, exclusief belasting over de toegevoegde waarde, in te houden en te storten.
```

### recovery-code-art-55 p-ca666b97bb201a4a20e8cb9b (context by lk-2375598e-871e-4bff-9d72-627d3a613591)

```text
§ 3. De in dit artikel bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling.
```

### fps-employment-posting-sheet-pc124-en p-218ce7c8a39657b788575a02 (context by lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe)

```text
§ 2. The companies that have no union representation and that, on June 30 th of the year preceding
their accession, occupy less than 50 workers registered with the National Social Security Office, shall
use the ad hoc accession form bearing the heading "act of accession".
```

### fps-employment-posting-sheet-pc124-en p-60c430b8dc87572d80e72ae3 (cited by lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe, lk-7e8dda2f-9dca-40fd-b1d5-af1691495977)

```text
§ 3. The other companies shall use the ad hoc accession form labelled "joint accession agreement".
```

### fps-employment-posting-sheet-pc124-en p-6db550060d42657aa20adf7f (cited by lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe, lk-7e8dda2f-9dca-40fd-b1d5-af1691495977)

```text
Art. 8.In the companies referred to in Article 7, paragraph 2, the employer shall hand each worker a
copy of the duly completed act of accession.
During 8 days from the presentation referred to in paragraph 1, the employer shall keep a register at
the disposal of the workers in which they can record their observations.
During this period of 8 days, the worker or his representative shall also communicate his observations
to the District Head of the Social Legislation Inspectorate of the place where the company is located.
The worker’s name may not be communicated or divulged.
After the period of 8 days specified in paragraph 2:
• the employer signs and dates the act of accession;
JC 124 31
Latest modification: 13/10/2026
• the employer sends this act of accession as well as the list referred to in the same paragraph
with comments to the Chairman of the Joint Committee for the construction industry.
The documents referred to in paragraph 1 shall be sent in duplicate, in which the copy shall be
certified by the employer certified with the original.
```

### fps-employment-posting-sheet-pc124-en p-5ae3f9f9a390be9435344e29 (cited by lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe, lk-7e8dda2f-9dca-40fd-b1d5-af1691495977)

```text
Art. 9.§ 1. For the companies referred to in Article 7, paragraph 3, the employer shall provide a copy of
the duly completed joint accession agreement to the union delegation.
The joint accession agreement is signed by the employer and a representative of each of the unions
sitting on the Joint Committee for the construction industry and which are represented in the trade
union delegation of the company.
In the absence of a trade union delegation in the company, the agreement referred to in paragraph 1
shall be signed by the employer and a representative of at least two trade unions sitting on the Joint
Committee for construction, and which are most representative of the blue collar workers of the
company.
```

### fps-employment-posting-sheet-pc124-en p-5fa258ca2f8430313c06eef5 (cited by lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe)

```text
§ 2. The employer sends the signed joint accession agreement, in accordance with the provisions of
the paragraphs 1 and 2 of section 1, to the Chairman of the Joint Committee for the construction
industry. This agreement shall be sent in duplicate, in which the copy is certified by the employer
certified with the original.
```

### fps-employment-posting-sheet-pc124-en p-14733e0436cc99b12374fb3f (context by lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe)

```text
§ 3. The organizations that have signed the Collective Labour Agreement, explicitly agree:
• on the principle not to oppose the increase in the internal limit (article 26bis, § 1bis) or the
quota overtime (Article 26bis, § 2bis) to a maximum of 143 hours per year;
• not to negotiate additional benefits accompanying the increase of the internal limit (article
26bis, § 1bis) or of the quota of overtime (Article 26bis, § 2bis) to a maximum of 143 hours
per year
4.4.11.2 Section 2. Approval procedure
```

### pc124-cao-2014-06-12-working-time-organisation p-acc7bbf57f64b7e2fda1c1e9 (cited by lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe, lk-7e8dda2f-9dca-40fd-b1d5-af1691495977)

```text
§ 2. De ondernemingen die geen § 2. Les entreprises qui n'ont pas de délégation
vakbondsafvaardiging hebben en op 30 juni van syndicale et qui occupent moins de 50 travailleurs,
het aan de toetreding voorafgaande jaar minder déclarés à l'O.N.S.S. au 30 juin de l'année qui
dan 50 aan de R.S.Z. aangegeven werknemers précède celle de l'adhésion, utilisent le formulaire
fewerkstellen, gebruiken het ad hoc- d'adhésion ad hoc intitulé "acte d'adhésion".
toetredingsformulier met het opsc h rift
"toetredingsakte".
```

### pc124-cao-2014-06-12-working-time-organisation p-202bad0f8f3bc0762923070d (cited by lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe, lk-7e8dda2f-9dca-40fd-b1d5-af1691495977)

```text
§ 3. De andere ondernemingen gebruiken het ad § 3. Les autres entreprises utilisent le formulaire
hoc-toetredingsformulier met het opschrift d'adhésion ad hoc intitulé "convention collective
"collectieve toetredingsovereenkomst". d'adhésion".
```

### pc124-cao-2014-06-12-working-time-organisation p-e531cf2d67ec3bc7c84428b0 (cited by lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe, lk-7e8dda2f-9dca-40fd-b1d5-af1691495977)

```text
Artikel 8. In de ondernemingen bedoeld bij artikel Article 8. Pour les entreprises visées à l'article 7,
7, paragraaf 2, overhandigt de werkgever elke paragraphe 2, l'employeur communique à chacun
arbeider een kopie van de behoorlijk ingevulde de ses ouvriers une copie de l'acte d'adhésion
toetredingsakte. dûment complété.
Gedurende 8 dagen vanaf de bij lid 1 bedoelde Pendant 8 jours à dater de la communication visée
overhandiging, houdt de werkgever een register ter à l'alinéa 1, l'employeur tient à la disposition des
beschikking van de arbeiders waarin ze hun ouvriers un registre où ceux-ci peuvent consigner
opmerkingen kunnen optekenen. leurs observations.
Gedurende deze termijn van 8 dagen kan de Pendant ce même délai de 8 jours, l'ouvrier ou son
Arbeidstijdorganisatie — CAO — 12/06/2014— CCT — Organisation du temps de travail —3
d.*:‹ • ey //.." /e /ffleekewe; /A: Fee.afeeigeeelMV"
arbeider of zijn vertegenwoordiger eveneens zijn représentant peut également communiquer les
opmerkingen meedelen aan het districtshoofd van observations au chef de district de l'Inspection des
de lnspectie der Sociale Wetten van de plaats lois sociales du lieu d'établissement de l'entreprise.
waar de onderneming gevestigd is. De naam van Le nom de l'ouvrier ne peut être ni communiqué, ni
de arbeider mag niet meegedeeld of ruchtbaar divulgué.
gemaakt worden.
Na afloop van de bij paragraaf 2 bedoelde termijn Au terme du délai de 8 jours visé au paragraphe 2,
van 8 dagen: l'employeur:
• tekent en dagtekent de werkgever de • signe et date l'acte d'adhésion;
```

### pc124-cao-2014-06-12-working-time-organisation p-fe7437c7a5d96fc606e52fd4 (context by lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe, lk-7e8dda2f-9dca-40fd-b1d5-af1691495977)

```text
Artikel 9. § 1. Voor de ondernemingen bedoeld in Article 9. § ler. Pour les entreprises visées à
```

### pc124-cao-2014-06-12-working-time-organisation p-22bff2fb6029b164e38a19ea (cited by lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe)

```text
artikel 7, paragraaf 3, bezorgt de werkgever een l'article 7, paragraphe 3, l'employeur remet à la
kopie van de behoorlijk ingevulde collectieve délégation syndicale une copie de la convention
toetredingsovereenkomst aan de vakbondsaf- collective d'adhésion dûment complétée.
vaardiging.
De collectieve toetredingsovereenkomst wordt La convention collective d'adhésion est signée par
getekend door de werkgever en een l'employeur et par un représentant de chacune des
vertegenwoordiger van elk van de vakorganisaties organisations syndicales siégeant au sein de la
die zitting hebben in het Paritair Comité voor het Commission paritaire de la construction et
Bouwbedrijf en die vertegenwoordigd zijn in de représentées au sein de la délégation syndicale de
vakbondsafvaardiging van de onderneming. l'entreprise.
Bij ontstentenis van een vakbondsafvaardiging in A défaut de délégation syndicale dans l'entreprise,
de onderneming, wordt de bij lid 1 bedoelde la convention visée à l'alinéa 1 er est signée par
overeenkomst getekend door de werkgever en een l'employeur et par un représentant d'au moins deux
vertegenwoordiger van minstens twee organisations syndicales qui siègent au sein de la
vakorganisaties die zitting hebben in het Paritair Commission paritaire de la construction et qui sont
Comité voor het Bouwbedrijf en die het meest les plus représentatives du personnel ouvrier de
representatief zijn voor het arbeiderspersoneel van l'entreprise.
de onderneming.
```

### pc124-cao-2014-06-12-working-time-organisation p-36d2b6d503811a773a397f8c (cited by lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe)

```text
§ 2. De werkgever stuurt de overeenkomstig de § 2. L'employeur communique au Président de la
bepalingen van lid 1 en 2 van paragraaf 1 Commission paritaire de la construction la
ondertekende collectieve toetredingsovereenkomst convention collective d'adhésion signée confor-
naar de Voorzitter van het Paritair Comité voor het mément aux dispositions des alinéas 2 et 3 du
Bouwbedrijf. Deze overeenkomst wordt in twee paragraphe 1 er. Cette convention est communiquée
exemplaren opgestuurd, waarbij de kopie door de en double exemplaire, la copie étant certifiée
werkgever voor eensluidend met het origineel is conforme à l'original par l'employeur.
verklaard.
```

### pc124-cao-2014-06-12-working-time-organisation p-d5ae952339f1b1ba10a2f6fa (context by lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe)

```text
§ 3. De organisaties die deze CAO hebben § 3. Les organisations signataires de cette CCT
ondertekend, verbinden zich uitdrukkelijk: s'engagent expressément:
• zich principieel niet te verzetten tegen de • à ne pas s'opposer par principe à
verhoging van de interne grens (artikel 26bis, l'augmentation à 143 heures maximum par
Arbeidstijdorganisatie — CAO — 12/06/2014— CCT — Organisation du temps de travail —4
eff2YeEr
eMENrer.4fflexe",020ffle/ //
```

### pc124-cao-2014-06-12-working-time-organisation p-9df649aa6ff5733ce7b86891 (context by lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe)

```text
... 1 I/ /7 //I" /.. /L I/// wee.
récupérer en application de l'article 26bis, § 2bis, de la même loi est porté à 143
heures maximum par année.
4. Durée de validité de l'acte d'adhésion3
Cet acte d'adhésion est valable
D pour une durée indéterminée. Il peut être dénoncé par lettre recommandée
adressée à l'employeur au plus tard 6 mois avant la fin de chaque période de
référence d'un an définie par l'article 6 de la CCT du 12 juin 2014.
D pour une durée déterminée de 2 ans. Il est reconduit tacitement sauf
opposition exprimée par lettre recommandée adressée à l'employeur au plus
tard 6 mois avant la fin de chaque période de référence d'un an définie par
l'article 6 de la CCT du 12 juin 2014.
D pour une durée limitée à 2 ans sans tacite reconduction. Dans ce cas, un
nouvel acte d'adhésion est nécessaire pour remettre en oeuvre l'article 26 bis
de la loi du 16 mars 1971 dans l'entreprise.
Cet acte est établi sous réserve de son approbation par le Comité restreint de la
Commission paritaire de la construction. Il entre en vigueur le
5. Déclarations de l'employeur
Le soussigné atteste qu'il n'y a pas de délégation syndicale dans l'entreprise et que la
procédure de consultation des ouvriers de l'entreprise a été appliquée conformément
```

### pc124-cao-2014-06-12-working-time-organisation p-6a4e6bb684fc0f9040f26060 (cited by lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe)

```text
aux dispositions de l'article 7 de la CCT du 12 juin 2014.
Le soussigné s'engage à joindre au règlement de travail de l'entreprise, l'acte
d'adhésion approuvé par le Comité restreint de la Commission paritaire de la
construction.
6. Annexes
Le soussigné joint le registre d'observations mis à la disposition des ouvriers durant
la procédure de consultation organisée par l'article 7 de la CCT du 12 juin 2014.
J'affirme sur l'honneur que la présente déclaration est sincère et complète.
Fait à , le
(signature et identité de l'employeur ou de son délégué)
3
La durée de validité de l'acte d'adhésion doit être précisée en noircissant la case qui convient.
"e#M1 OWM ed rd:Tee/m.:aiméom, e /ee
PARITAIR COMITÉ VOOR HET BOUWBEDRIJF
Toetredingsovereenkomst van ...m 1
van de onderneming
Deze behoorlijk ingevulde, gedateerde en ondertekende toetredingsakte moet in
tweevoud (origineel en door de werkgever eensluidend verklaarde kopie) worden
verzonden, ter goedkeuring, naar het Beperkt Comité van het Paritair Comité voor
het Bouwbedrijf, ter attentie van:
```

### pc124-cao-2014-06-12-working-time-organisation p-1a3a759d24ed8328955d1db2 (context by lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe)

```text
de Voorzitter van het Paritair Comité voor het Bouwbedrijf
Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf
Koningsstraat 132 bus 1
1000 Brussel
```

### pc124-cao-2014-06-12-working-time-organisation p-bd70deb8bff18c17a1f207f3 (context by lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe, lk-7e8dda2f-9dca-40fd-b1d5-af1691495977)

```text
§1 bis) of van het quotum overuren (artikel années de la limite interne (article 26bis,
26bis, §2bis) tot maximum 143 uur per jaar, §1erbis) ou du quota d'heures supplémentaires
(article 26bis, §2bis),
• niet te onderhandelen over bijkomende • à ne pas négocier d'avantages
voordelen bij de verhoging van de interne supplémentaires lors de l'augmentation à 143
grens (artikel 26bis, §1 bis) of van het quotum heures maximum par année de la limite interne
overuren (artikel 26bis, §2bis) tot maximum (article 26bis, §1erbis) ou du quota d'heures
143 per uur.jaar. supplémentaires (article 26bis, §2bis).
Afdeling 2. Goedkeurinasprocedure Section 2. Procédure d'approbation
```

### pc124-cao-2014-06-12-working-time-organisation p-39e6e5878da28573cb26b6a5 (cited by lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe, lk-7e8dda2f-9dca-40fd-b1d5-af1691495977)

```text
Artikel 10. § 1. Het Beperkt Comité (artikel 44 van Article 10. § 1". Le Comité restreint (article 44 de
de CAC van 22 december 2005) spreekt zich uit bij la CCT du 22 décembre 2005) se prononce par
gemotiveerde beslissing. décision motivée.
Deze beslissing wordt genomen bij eenparigheid Cette décision est prise, à l'unanimité des
van de aanwezige leden, binnen een termijn van membres présents, dans un délai de six semaines
zes weken vanaf de datum waarop de Voorzitter à dater du jour de la réception, par le Président de
van het Paritair comité het volledige dossier heeft la Commission paritaire, du dossier complet tel que
ontvangen, zoals omschreven in paragraaf 2. défini au paragraphe 2.
Op gemotiveerd verzoek van een lid van het Sur demande motivée d'un membre du Comité
Beperkt Comité, kan de bij lid 1 bedoelde termijn restreint, le délai de six semaines visé à l'alinéa 1er
van zes weken met twee weken worden verlengd. peut être prolongé d'une période de deux
De Voorzitter van het Paritair comité brengt de semaines. Le Président de la Commission paritaire
werkgever op de hoogte van de verlenging van de informe l'employeur de la prolongation du délai.
termijn.
```

### pc124-cao-2014-06-12-working-time-organisation p-c8b8171120786a44943da725 (context by lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe, lk-7e8dda2f-9dca-40fd-b1d5-af1691495977)

```text
§ 2. Het dossier is volledig wanneer het aile in § 2. Le dossier est complet lorsqu'il comporte tous
deze overeenkomst vastgestelde documenten en les documents et éléments déterminés par cette
elementen bevat. convention.
```

### pc124-cao-2014-06-12-working-time-organisation p-d2ca8b9298e38a1feaddaa38 (context by lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe, lk-7e8dda2f-9dca-40fd-b1d5-af1691495977)

```text
§ 3. De bevoegdheid van het Beperkt Comité is § 3. La compétence du Comité restreint est
strikt beperkt tot het nazicht van de conformiteit strictement limitée à la vérification de la conformité
van de toetredingsovereenkomsten en -akten met des actes et des conventions d'adhésion aux
de bepalingen van deze overeenkomst. dispositions de cette convention.
```

### pc124-cao-2014-06-12-working-time-organisation p-2a7cc5943fd7a93f7153881a (cited by lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe, lk-7e8dda2f-9dca-40fd-b1d5-af1691495977)

```text
Artikel 11. De Voorzitter van het Paritair comité Article 11. Le président de la Commission paritaire
brengt de werkgever binnen 8 dagen op de hoogte informe l'employeur dans les 8 jours de la décision
van de beslissing van het beperkt comité. arrêtée par le Comité restreint.
Indien binnen de in artikel 10 bedoelde termijn A défaut d'une décision dans le délai visé à l'article
geen beslissing wordt genomen, wordt de 10, la convention d'adhésion ou l'acte d'adhésion
toetredingsovereenkomst of -akte ais goedgekeurd est considéré comme ayant été approuvé.
beschouwd.
In geval van een gemotiveerde weigering tot En cas de refus motivé d'approbation dans le délai
goedkeuring binnen de in artikel 10 bedoelde visé à l'article 10, la convention ou l'acte
termijn, kan de toetredingsovereenkomst of -akte d'adhésion ne peuvent être considérés comme
niet worden beschouwd ais opgesteld in uitvoering ayant été établis en exécution de cette convention.
van deze overeenkomst.
Arbeidstijdorganisatie - CAO - 12/06/2014 - CCT - Organisation du temps de travail -5
Areme 7 4t 41/ .1e/A eeid:
Hoofdstuk 4 — Wijziging van de CAO van 22 Chapitre 4— Modification à la CCT du 22
december 2005 décembre 2005
```

### pc124-cao-2014-06-12-working-time-organisation p-119962e3159f3a08032b7d52 (context by lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe, lk-7e8dda2f-9dca-40fd-b1d5-af1691495977)

```text
Artikel 12. Er wordt een artikel 53b1s toegevoegd Article 12. Un article 53bis est ajouté dans le
in Hoofdstuk 7 (Andere arbeidsregelingen) van de Chapitre 7 (Autres régimes de travail) de la CCT du
CAO van 22 december 2005. Dit artikel luidt ais 22 décembre 2005. Cet article est libellé comme
volgt: suit:
"Artikel 53bis. § 1. Bi] afwijking van artikel 4,2° van "Article 53bis. § 1 er. Par dérogation à l'article 4, 2°
de wet van 6 april 1960 betreffende de uitvoering de la loi du 6 avril 1960 concernant l'exécution de
van bouvvwerken, is het toegestaan om in de travaux de construction, il est permis dans les
ondernemingen zoals bedoeld in artikel 1 op entreprises visées à l'article 1 er d'occuper le
zaterdag studenten te werk te stellen die samedi des étudiants qui suivent un enseignement
bouwonderwijs volgen. Deze tewerkstelling heeft construction. Cette occupation s'effectue
plaats overeenkomstig de regels betreffende de conformément aux règles relatives à l'occupation
tewerkstelling van studenten, meer bepaald met des étudiants, notamment en ce qui concerne la
betrekking tot de veiligheidsreglementering. Een réglementation de la sécurité. Une CCT distincte
afzonderlijke CAO regelt de procedureregels en de détermine les règles de procédure et les modalités
bijzondere voorwaarden voor deze tewerkstelling." particulières relatives à cette occupation."
Hoofdstuk 5— Wijziging van de CAO van 27 Chapitre 5— Modification à la CCT du 27
november 2008 novembre 2008
```

### pc124-cao-2014-06-12-working-time-organisation p-62e7e8e2ccfe2933185c0027 (context by lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe, lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455, lk-7e8dda2f-9dca-40fd-b1d5-af1691495977)

```text
Artikel 13. ln het 2de lid van artikel 4 van de cao Article 13. Au 2ème alinéa de l'article 4 de la CCT
van 27 november 2008 worden de termen du 27 novembre 2008, les termes «arrêté royal du
`koninklijk besluit van 12 augustus 2008' vervangen 12 août 2008» sont remplacés par «arrêté royal du
door `koninklijk besluit van 12 juli 2009'. Deze 12 juillet 2009». Cette modification entre en vigueur
wijziging treedt in werking op de datum waarop het à la date d'entrée en vigueur de l'arrêté royal du 12
koninklijk besluit van 12 juli 2009 van kracht wordt. juillet 2009.
Hoofdstuk 6 — Geldigheidsduur Chapitre 6 — Durée de validité
```

### pc124-cao-2014-06-12-working-time-organisation p-8f9a966615213d70d76ebe81 (cited by lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe, lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455, lk-7e8dda2f-9dca-40fd-b1d5-af1691495977)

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

### pc124-cao-2014-06-12-working-time-organisation p-049878b4abf79434a42911b9 (context by lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe, lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455, lk-7e8dda2f-9dca-40fd-b1d5-af1691495977)

```text
§ 2. Artikel 12 van deze CAO treedt in werking op § 2. L'article 12 de cette CCT entre en vigueur en
hetzelfde ogenblik ais de CAO over de même temps que la CCT relative aux règles de
procedureregels en de bijzondere voorwaarden procédure et aux modalités particulières
voor de tewerkstelling op zaterdag van studenten d'occupation le samedi des étudiants qui suivent
die bouwonderwijs volgen. un enseignement construction.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-ab8615fd4416b25fc96d91dc (cited by lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe, lk-7e8dda2f-9dca-40fd-b1d5-af1691495977)

```text
§ 2. De ondernemingen die geen vakbondsafvaardiging hebben en op 30 juni van het aan de toetreding voorafgaande jaar minder dan 50 aan de R.S.Z. aangegeven werknemers tewerkstellen, gebruiken het ad hoc-toetredingsformulier met het opschrift "toetredingsakte".
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-6442d2d923f0d57f30303013 (cited by lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe, lk-7e8dda2f-9dca-40fd-b1d5-af1691495977)

```text
§ 3. De andere ondernemingen gebruiken het ad hoc-toetredingsformulier met het opschrift "collectieve toetredingsovereenkomst".
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-517c42a425be637afa1fc0a3 (cited by lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe, lk-7e8dda2f-9dca-40fd-b1d5-af1691495977)

```text
Art. 8. In de ondernemingen bedoeld bij artikel 7, paragraaf 2, overhandigt de werkgever elke arbeider een kopie van de behoorlijk ingevulde toetredingsakte.
Gedurende 8 dagen vanaf de bij lid 1 bedoelde overhandiging, houdt de werkgever een register ter beschikking van de arbeiders waarin ze hun opmerkingen kunnen optekenen.
Gedurende deze termijn van 8 dagen kan de arbeider of zijn vertegenwoordiger eveneens zijn opmerkingen meedelen aan het districtshoofd van de Inspectie der Sociale Wetten van de plaats waar de onderneming gevestigd is. De naam van de arbeider mag niet meegedeeld of ruchtbaar gemaakt worden.
Na afloop van de bij paragraaf 2 bedoelde termijn van 8 dagen :
- tekent en dagtekent de werkgever de toetredingsakte;
- stuurt de werkgever deze toetredingsakte evenals het bij hetzelfde lid bedoelde register met opmerkingen naar de voorzitter van het Paritair Comité voor het bouwbedrijf.
De bij lid 1 bedoelde documenten worden in twee exemplaren verstuurd waarbij de kopie door de werkgever voor eensluidend met het origineel is verklaard.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-2152f9d41a99f2823e3b345a (cited by lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe, lk-7e8dda2f-9dca-40fd-b1d5-af1691495977)

```text
Art. 9. § 1. Voor de ondernemingen bedoeld in artikel 7, paragraaf 3, bezorgt de werkgever een kopie van de behoorlijk ingevulde collectieve toetredingsovereenkomst aan de vakbondsafvaardiging.
De collectieve toetredingsovereenkomst wordt getekend door de werkgever en een vertegenwoordiger van elk van de vakorganisaties die zitting hebben in het Paritair Comité voor het bouwbedrijf en die vertegenwoordigd zijn in de vakbondsafvaardiging van de onderneming.
Bij ontstentenis van een vakbondsafvaardiging in de onderneming, wordt de bij lid 1 bedoelde overeenkomst getekend door de werkgever en een vertegenwoordiger van minstens twee vakorganisaties die zitting hebben in het Paritair Comité voor het bouwbedrijf en die het meest representatief zijn voor het arbeiderspersoneel van de onderneming.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-d55051bbb9ecf633eea8ec85 (cited by lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe)

```text
§ 2. De werkgever stuurt de overeenkomstig de bepalingen van lid 1 en 2 van paragraaf 1 ondertekende collectieve toetredingsovereenkomst naar de voorzitter van het Paritair Comité voor het bouwbedrijf. Deze overeenkomst wordt in twee exemplaren opgestuurd, waarbij de kopie door de werkgever voor eensluidend met het origineel is verklaard.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-bd0ab8e30e9b7d33f0c5658b (context by lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe)

```text
§ 3. De organisaties die deze collectieve arbeidsovereenkomst hebben ondertekend, verbinden zich uitdrukkelijk :
- zich principieel niet te verzetten tegen de verhoging van de interne grens (artikel 26bis, § 1bis) of van het quotum overuren (artikel 26bis, § 2bis) tot maximum 143 uur per jaar;
- niet te onderhandelen over bijkomende voordelen bij de verhoging van de interne grens (artikel 26bis, § 1bis) of van het quotum overuren (artikel 26bis, § 2bis) tot maximum 143 uur per jaar.
Afdeling 2. - Goedkeuringsprocedure
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-cf7e33d11324c9a35fd44088 (context by lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe, lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455, lk-7e8dda2f-9dca-40fd-b1d5-af1691495977)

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

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-5149cec3fcd17412981dd2ce (cited by lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe, lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455, lk-7e8dda2f-9dca-40fd-b1d5-af1691495977)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de modernisering van het arbeidsrecht en wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-3550dab3ca1ccd0acbd60be7 (cited by lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe, lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455, lk-7e8dda2f-9dca-40fd-b1d5-af1691495977)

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

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-f193eaf0f2bf28465df842aa (context by lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe, lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455, lk-7e8dda2f-9dca-40fd-b1d5-af1691495977)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op werkgevers van de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" wordt verstaan : de arbeiders en de arbeidsters.
HOOFDSTUK II. - Doel van de collectieve arbeidsovereenkomst
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-78c6857f57648896d8929002 (context by lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe, lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455, lk-7e8dda2f-9dca-40fd-b1d5-af1691495977)

```text
Art. 13. In het 2de lid van artikel 4 van de collectieve arbeidsovereenkomst van 27 november 2008 worden de termen "koninklijk besluit van 12 augustus 2008" vervangen door "koninklijk besluit van 12 juli 2009". Deze wijziging treedt in werking op de datum waarop het koninklijk besluit van 12 juli 2009 van kracht wordt.
HOOFDSTUK VI. - Geldigheidsduur
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-7608da496ba98b97c7b804da (cited by lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe, lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455, lk-7e8dda2f-9dca-40fd-b1d5-af1691495977)

```text
Art. 14. § 1. Deze collectieve arbeidsovereenkomst is gesloten voor een onbepaalde duur. Ze treedt in werking op 1 januari 2014. Zij kan door één der partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-901c244c7e09e0ba09998904 (context by lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe, lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455, lk-7e8dda2f-9dca-40fd-b1d5-af1691495977)

```text
§ 2. Artikel 12 van deze collectieve arbeidsovereenkomst treedt in werking op hetzelfde ogenblik als de collectieve arbeidsovereenkomst over de procedureregels en de bijzondere voorwaarden voor de tewerkstelling op zaterdag van studenten die bouwonderwijs volgen.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-591fc85f3c2105a6185b3e34 (cited by lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe, lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455, lk-7e8dda2f-9dca-40fd-b1d5-af1691495977)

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

### fps-employment-posting-sheet-pc124-en p-477c493de4364d36d50e2b60 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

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

### fps-employment-posting-sheet-pc124-en p-b42c5c5e1624312c1f06590e (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
The hourly wage of the Head of a team has to be at least 10% higher than the wage.
For the head of a team consisting of blue collar workers with different professional qualifications, the
wage paid to the head of a team may not be inferior to the conventional wage of the blue collar
workers with the highest professional qualifications, plus 10 %.
CLA of 12 June 2014 (123570) (R.D. 10/04/2015 – B.O.G. 29/04/2015)
This CLA comes into effect on 1 July 2014 for an indefinite period
The seniority of a manual worker who, after a fixed-term contract or a replacement contract, is hired
by the same employer with an open-ended contract, is taken into account for the determination of the
salary scale and the notice period.
No new probationary period can be agreed upon if, after several fixed-term or replacement contracts
of at least 6 months, a manual worker is hired for the same job with an open-ended contract.
CLA of 13 September 2007 (85650) R.D. 18/05/2008 – B.O.G. 03/07/2008
This CLA comes into effect on 1 November 2007 for an indefinite period.
JC 124 7
Latest modification: 13/10/2026
2.1.2 Job classification
CLA of 12 June 2014 (123570) (R.D. 10/04/2015 - B.O.G.29/04/2015)
amended by CLA of 30 September 2019 (155 214) (R.D. 06/03/2020 - B.O.G.13/05/2020)
amended by CLA of 9 January 2020 (157.427) (R.D. 22/06/2020 - B.O.G.03/08/2020)
amended by CLA of 20 January 2022 (172.483) (R.D.14/10/2022 - B.O.G.22/12/2022)
```

### fps-employment-posting-sheet-pc124-en p-5667e278739321fae39d34b3 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
art.5 is amended by CLA 155214 et CLA 157427
Art.6, 3rd paragraph, 3rd indent is amended by CLA 172483
Art.11bis added by CLA 172483
2.1.2.1 Scope
```

### fps-employment-posting-sheet-pc124-en p-d3e6aa8505422bb9cbdec621 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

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

### fps-employment-posting-sheet-pc124-fr p-9465024ee3ca76d85f4b172c (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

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

### fps-employment-posting-sheet-pc124-fr p-96fb8e07d1421538dc84a3f1 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Cat. IA (Cat. I + 5%) 19,680 €
Cat. II 19,985 €
Cat. IIA (Cat. II + 5%) 20,984 €
Cat. III 21,254 €
Cat. IV 22,561 €
Chef d'équipe (III) (Cat. III + 10%) 23,379 €
Chef d'équipe (IV) (Cat. IV + 10%) 24,790 €
Contremaître (Cat. IV + 20%) 27,003 €
Le chef d'équipe a droit à un salaire horaire dépassant d'au moins 10% celui correspondant à sa
propre qualification professionnelle.
Dans le cas du chef d'une équipe composée d'ouvriers de qualifications professionnelles différentes,
le salaire dû à ce chef d'équipe ne peut être inférieur au salaire conventionnel de l'ouvrier de la
qualification professionnelle la plus élevée, majoré de 10%.
CCT du 12 juin 2014 (123570) (A.R. 10/04/2015 – M.B. 29/04/2015)
Cette CCT entre en vigueur le 1er janvier 2009 pour une durée indéterminée.
CP 124 7
Dernière adaptation: 13/10/2026
L'ancienneté d'un ouvrier qui, à l'issue d'un contrat à durée déterminée ou d'un contrat de
remplacement, est engagé chez le même employeur dans le cadre d'un contrat à durée indéterminée,
est prise en considération pour la fixation du barème salarial et du délai de préavis.
```

### fps-employment-posting-sheet-pc124-fr p-a870c1b45e7d3a0799c769cc (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Une nouvelle période d'essai ne peut être convenue, si à l'issue de plusieurs contrats à durée
déterminée ou de remplacement de 6 mois au moins, un ouvrier est engagé pour la même fonction
avec un contrat à durée indéterminée.
CCT du 13 septembre 2007 (85650) (A.R. 18/05/2008 – M.B. 03/07/2008)
Cette CCT entre en vigueur le 1er novembre 2007 pour une durée indéterminée
2.1.2 Classification des fonctions
CCT du 12 juin 2014 (123570) (A.R. 10/04/2015 - M.B. 29/04/2015)
modifiée par la CCT du 30 septembre 2019 (155214) (A.R. 06/03/2020 - M.B. 13/05/2020)
modifiée par la CCT du 9 janvier 2020 (157427) (A.R 22/06/2020 – M.B. 03/08/2020)
modifiée par la CCT du 20 janvier 2022 (172483) (A.R.14/10/2022 – M.B. 22/12/2022)
```

### fps-employment-posting-sheet-pc124-en p-f7e1aa2f4aacb1961feeb337 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 13. The blue collar worker demonstrating his competence and executing his function as a
foreman.
This competence will be assessed in the light of the qualities that may normally be expected of a
worker who has been designated as a "foreman", in particular:
• technical and practical knowledge necessary for organizing, conducting and co-ordinating the
activities of various working teams;
• taking into account the guidelines received from his superior and being capable to solve
personally the thereof resulting implementation difficulties;
• taking the responsibility for the appropriate execution of the work carried out by the personnel
under his authority.
2.1.4.2 The team-leaders
```

### fps-employment-posting-sheet-pc124-en p-0f121f79560c13055d43ef34 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 14.. Under “team-leader” is to be understood: the blue-collar worker who is assisted by various
workers and who supervises the activities, which normally shall be pursued manually.
2.1.5 Validity
Art.15. This CLA comes into effect on 1 July 2014 and is concluded for an indefinite period.
2.2 Bonuses/Allocations
2.2.1 Fidelity stamps
CLA of 12 September 2013 (117345), (R.D.28/04/2014 - B.O.G.19/08/2014)
amended by the CLA of 14 February 2019 (151099) (R.D.23/06/2019 – B.O.G.11/07/2019)
Art.1§2 is amended by CLA 151099
```

### fps-employment-posting-sheet-pc124-en p-5de34b6f9f8ab9ab550d87ac (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
art 1§3 is added by CLA 151099
2.2.1.1 Scope of application
```

### pc124-cao-2014-06-12-worker-categories p-4450e199c96195c8fbfb7918 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Artikel 14. De ploegbazen Article 14. Les chefs d'équipe
Onder ploegbaas wordt verstaan de arbeider die ge- Le chef d'équipe est celui qui est aidé de plusieurs
holpen wordt door verschillende arbeiders en die toe- ouvriers et qui surveille un travail requérant sa parti-
zicht houdt op de uit te voeren werken waarbij hij cipation manuelle.
handenarbeid pleegt te verrichten.
De ploegbaas heeft recht op een uurloon dat ten Le chef d'équipe a droit à un salaire horaire dépas-
minste 10% hoger Iigt dan datgene wat overeenkomt sant d'au moins 10% celui correspondant à sa propre
met zijn eigen beroepsbekwaamheid. qualification professionnelle.
Wanneer het een ploegbaas betreft die aan het hoofd Dans le cas du chef d'une équipe composée d'ou-
staat van een ploeg bestaande uit arbeiders met ver- vriers de qualifications professionnelles différentes, le
schillende beroepsbekwaamheden dan mag het aan salaire dû à ce chef d'équipe ne peut être inférieur au
deze ploegbaas verschuldigde bon niet lager liggen salaire conventionnel de l'ouvrier de la qualification
dan het regelingsloon van de arbeider met de hoog- professionnelle la plus élevée, majoré de 10%.
ste beroepsbekwaamheid, verhoogd met 10%.
Hoofdstuk 5 - Geldigheidsduur Chapitre 5 — Durée de validité
```

### pc124-cao-2014-06-12-worker-categories p-217e707b42c30b48cca0c5cc (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Artikel 15. Deze CAO treedt in werking op 1 juli 2014 Article 15 La présente CCT entre en vigueur le
.
en vervangt de hoofdstukken 3, 4 en 9 van de CAO l er juillet 2014 et remplace les chapitres 3, 4 et 9 de
van 13 oktober 2011 betreffende de la CCT du 13 octobre 2011 relative aux conditions de
arbeidsvoorwaarden (registratienummer: 106851/C0/ travail (numéro d'enregistrement :
1240000). 106851/C0/1240000).
Zij wordt gesloten voor een onbepaalde tijd met dien Elle est conclue pour une durée indéterminée, étant
verstande dat ze te allen tijde kan worden aangepast entendu qu'elle peut, en tout temps, être mise en
aan bepalingen van andere in het Paritair Comité concordance avec les dispositions d'autres CCT
voor het Bouwbedrijf gesloten CAO's. conclues au sein de la Commission Paritaire de la
Construction.
Zij kan door één der partijen worden opgezegd met in Elle peut être dénoncée par une des parties, moyen-
achtneming van een opzeggingstermijn van zes nant un préavis de six mois. La dénonciation est si-
maanden. De opzegging wordt betekend bij gnifiée par lettre recommandée, adressée au Prési-
aarigetekend schrijven, gericht aan de Voorzitter van dent de la Commission Paritaire de la Construction.
het Pàritair Comité voor het Bouwbedrijf.
Arbeiderscategorien - CAO - 12/06/2014 - CCT - Catégories d'ouvriers -10
```

### pc124-cao-2014-06-12-worker-categories p-eb71579dab24306c596eab3f (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Arbeiderscategorieên — CAO — 12/06/2014 — CCT — Catégories d'ouvriers —9
...feede/e" ..efeilier.e.e.OEMffeeffffeeleMeNgWeee,
SY ./.4.ffeeffle Me:Z.7 /Are
```

### pc124-cao-2014-06-12-worker-categories p-f7c24ccf32523a0794b6c081 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Artikel 12. Alleen de werkgever oordeelt de graad Article 12. Il appartient au seul employeur d'appré-
van beroepsbekwaamheid van ieder bij hem in dienst cier le degré de qualification professionnelle de cha-
zijnde arbeider. De werkgever bepaalt ook het hier- que ouvrier qu'il occupe. C'est également l'employeur
mee overeenstemmende loon op grond van de qui fixe la rémunération correspondante d'après les
schaal der regelingslonen. taux du barème conventionnel.
Hoofdstuk 4- Lager leidinggevend Chapitre 4- Personnel subalterne de
personeel maîtrise
```

### pc124-cao-2014-06-12-worker-categories p-0b3f3f55c4cf977d0fece055 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Artikel 13. De meestergasten Article 13. Les contremaîtres
De arbeider die blijk geeft van zijn vakbekwaamheid L'ouvrier qui justifie de sa capacité professionnelle et
en de functie van meestergast uitoefent, heeft recht exerce la fonction de contremaître a droit à un salaire
op een uurloon dat ten minste 20% hoger ligt dan het horaire dépassant d'au moins 20% le salaire de l'ou-
loon van de arbeider van de categorie IV. vrier de la catégorie IV.
Deze vakbekwaamheid wordt beoordeeld in het licht Cette capacité professionnelle est appréciée par ré-
van de kwaliteiten die normaliter van een ais "mees- férence aux qualités pouvant être normalement at-
tergast" aangeduide arbeider mogen yen/vacht wor- tendues de l'ouvrier dénommé "contremaître", et no-
den, inzonderheid: tamment:
- technische en praktische kennis nodig voor het - connaissances techniques et pratiques nécessai-
organiseren, het leiden en coôrdineren van het res pour organiser, diriger et coordonner le travail
werk van verschillende arbeidersploegen; de plusieurs équipes d'ouvriers;
rekening houdend met de vanwege zijn chef ont- compte tenu des directives reçues de son supé-
vangen richtlijnen in staat zijn om persoonlijk de rieur, être en mesure de résoudre personnelle-
daaruit voortvloeiende uitvoeringsmoeilijkheden ment les difficultés d'exécution qui en résultent;
op te lossen;
de verantwoordelijkheid op zich nemen voor de assumer la responsabilité de la bonne exécution
goede uitvoering van de werken die door het on- des ouvrages réalisés par le personnel placé sous
der zijn gezag gestelde personeel worden ver- son autorité.
richt.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-56365ba80b77603adfd856eb (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 8. La présente convention collective de travail entre en vigueur Art. 8. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er juillet 2014 et remplace les chapitres XI, XIV, XVI et XVII de la 1 juli 2014 en vervangt de hoofdstukken XI, XIV, XVI en XVII van de
convention collective de travail du 13 octobre 2011 relative aux collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de
conditions de travail (numéro d’enregistrement : 106851/CO/124). arbeidsvoorwaarden (registratienummer : 106851/CO/124).
Elle est conclue pour une durée indéterminée, étant entendu qu’elle Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat
peut, en tout temps, être mise en concordance avec les dispositions ze te allen tijde kan worden aangepast aan bepalingen van andere in het
d’autres conventions collectives de travail conclues au sein de la Paritair Comité voor het bouwbedrijf gesloten collectieve arbeids-
Commission paritaire de la construction. overeenkomsten.
Elle peut être dénoncée par une des parties, moyennant un préavis de Zij kan door één der partijen worden opgezegd met in achtneming
six mois. La dénonciation est signifiée par lettre recommandée, adressée van een opzeggingstermijn van zes maanden. De opzegging wordt
au président de la Commission paritaire de la construction. betekend bij aangetekend schrijven, gericht aan de voorzitter van het
Paritair Comité voor het bouwbedrijf.
Vu pour être annexé à l’arrêté royal du 10 avril 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
10 april 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
*
SERVICE PUBLIC FEDERAL EMPLOI, FEDERALE OVERHEIDSDIENST WERKGELEGENHEID,
TRAVAIL ET CONCERTATION SOCIALE ARBEID EN SOCIAAL OVERLEG
[2015/201228] [2015/201228]
```

### pc124-worker-categories-cao-binding-2015-04-10 p-643781e84eff6d4a22698310 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
10 AVRIL 2015. — Arrêté royal rendant obligatoire la convention 10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend
collective de travail du 12 juin 2014, conclue au sein de la wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,
Commission paritaire de la construction, relative aux catégories gesloten in het Paritair Comité voor het bouwbedrijf, betreffende
d’ouvriers (1) de arbeiderscategorieën (1)
PHILIPPE, Roi des Belges, FILIP, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### pc124-worker-categories-cao-binding-2015-04-10 p-11b8609f9cb61900f1cfb7d0 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
```

### pc124-worker-categories-cao-binding-2015-04-10 p-f027bc07e4321f64ce4aee15 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
23728 MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD
```

### pc124-worker-categories-cao-binding-2015-04-10 p-d2909e4e07183525c5114f89 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 7. L’employeur prend à sa charge les frais liés à la carte Art. 7. De werkgever neemt de kosten op zich die verbonden zijn
personnelle pour l’utilisation du tachygraphe. Si l’ouvrier concerné aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de
quitte volontairement l’entreprise ou est licencié pour motif grave dans betrokken arbeider binnen de 5 jaar de onderneming verlaat of
les 5 ans, il doit alors rembourser une partie de ces frais à l’employeur ontslagen wordt om dringende redenen, dan dient hij een deel van deze
(proportionnellement au temps écoulé). kost (pro rata temporis) terug te betalen.
CHAPITRE VI. — Durée de validité HOOFDSTUK VI. — Geldigheidsduur
```

### pc124-worker-categories-cao-binding-2015-04-10 p-efaeb3e59ae2406a53feeb19 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, geslo-
paritaire de la construction, relative aux catégories d’ouvriers. ten in het Paritair Comité voor het bouwbedrijf, betreffende de
arbeiderscategorieën.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-e0e0d220b057ce1e1d426af6 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de Art. 2. De minister bevoegd voor Werk is belast met de uitvoering
l’exécution du présent arrêté. van dit besluit.
Donné à Bruxelles, le 10 avril 2015. Gegeven te Brussel, 10 april 2015.
PHILIPPE FILIP
Par le Roi : Van Koningswege :
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
Note Nota
(1) Référence au Moniteur belge : (1) Verwijzing naar het Belgisch Staatsblad :
Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969. Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD 23729
Annexe Bijlage
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
Convention collective de travail du 12 juin 2014 Collectieve arbeidsovereenkomst van 12 juni 2014
Catégories d’ouvriers Arbeiderscategorieën
(Convention enregistrée le 25 septembre 2014 (Overeenkomst geregistreerd op 25 september 2014
sous le numéro 123570/CO/124) onder het nummer 123570/CO/124)
CHAPITRE Ier. — Champ d’application HOOFDSTUK I. — Toepassingsgebied
```

### pc124-worker-categories-cao-binding-2015-04-10 p-d5a322884fb004722f7e3360 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Article 1er. La présente convention collective de travail s’applique Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing
aux employeurs des entreprises ressortissant à la Commission paritaire op de werkgevers van de ondernemingen die ressorteren onder het
de la construction et aux ouvriers qu’ils occupent. Paritair Comité voor het bouwbedrijf en op de arbeiders die zij
tewerkstellen.
On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters tewerk-
vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi du gesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld
3 juillet 1978 relative aux contrats de travail. in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereen-
komsten.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-84506925f001df52996d2eb0 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 14. Les chefs d’équipe. Art. 14. De ploegbazen.
Le chef d’équipe est celui qui est aidé de plusieurs ouvriers et qui Onder ″ploegbaas″ wordt verstaan : de arbeider die geholpen wordt
surveille un travail requérant sa participation manuelle. door verschillende arbeiders en die toezicht houdt op de uit te voeren
werken waarbij hij handenarbeid pleegt te verrichten.
Le chef d’équipe a droit à un salaire horaire dépassant d’au moins De ploegbaas heeft recht op een uurloon dat ten minste 10 pct. hoger
10 p.c. celui correspondant à sa propre qualification professionnelle. ligt dan datgene wat overeenkomt met zijn eigen beroepsbekwaam-
heid.
Dans le cas du chef d’une équipe composée d’ouvriers de qualifica- Wanneer het een ploegbaas betreft die aan het hoofd staat van een
tions professionnelles différentes, le salaire dû à ce chef d’équipe ne ploeg bestaande uit arbeiders met verschillende beroepsbekwaamhe-
peut être inférieur au salaire conventionnel de l’ouvrier de la qualifi- den dan mag het aan deze ploegbaas verschuldigde loon niet lager
cation professionnelle la plus élevée, majoré de 10 p.c. liggen dan het regelingsloon van de arbeider met de hoogste beroeps-
bekwaamheid, verhoogd met 10 pct.
CHAPITRE V. — Durée de validité HOOFDSTUK V. — Geldigheidsduur
```

### pc124-worker-categories-cao-binding-2015-04-10 p-24e406a644ff851ff24c1896 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 15. La présente convention collective de travail entre en vigueur Art. 15. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er juillet 2014 et remplace les chapitres III, IV et IX de la convention 1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve
collective de travail du 13 octobre 2011 relative aux conditions de travail arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoor-
(numéro d’enregistrement : 106851/CO/124). waarden (registratienummer : 106851/CO/124).
Elle est conclue pour une durée indéterminée, étant entendu qu’elle Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat
peut, en tout temps, être mise en concordance avec les dispositions ze te allen tijde kan worden aangepast aan bepalingen van andere in het
d’autres conventions collectives de travail conclues au sein de la Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsover-
Commission paritaire de la construction. eenkomsten.
Elle peut être dénoncée par une des parties, moyennant un préavis de Zij kan door één der partijen worden opgezegd met in achtneming
six mois. La dénonciation est signifiée par lettre recommandée, adressée van een opzeggingstermijn van zes maanden. De opzegging wordt
au président de la Commission paritaire de la construction. betekend bij aangetekend schrijven, gericht aan de voorzitter van het
van het Paritair Comité voor het bouwbedrijf.
Vu pour être annexé à l’arrêté royal du 10 avril 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
10 april 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
```

### pc124-worker-categories-cao-binding-2015-04-10 p-4962b864d41cbe12267d8ccc (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 13. Les contremaîtres. Art. 13. De meestergasten.
L’ouvrier qui justifie de sa capacité professionnelle et exerce la De arbeider die blijk geeft van zijn vakbekwaamheid en de functie
fonction de contremaître a droit à un salaire horaire dépassant d’au van meestergast uitoefent, heeft recht op een uurloon dat ten minste
moins 20 p.c. le salaire de l’ouvrier de la catégorie IV. 20 pct. hoger ligt dan het loon van de arbeider van de categorie IV.
Cette capacité professionnelle est appréciée par référence aux Deze vakbekwaamheid wordt beoordeeld in het licht van de
qualités pouvant être normalement attendues de l’ouvrier dénommé kwaliteiten die normaliter van een als ″meestergast″ aangeduide
″contremaître″, et notamment : arbeider mogen verwacht worden, inzonderheid :
- connaissances techniques et pratiques nécessaires pour organiser, - technische en praktische kennis nodig voor het organiseren, het
diriger et coordonner le travail de plusieurs équipes d’ouvriers; leiden en coördineren van het werk van verschillende arbeiders-
ploegen;
- compte tenu des directives reçues de son supérieur, être en mesure - rekening houdend met de vanwege zijn chef ontvangen richtlijnen
de résoudre personnellement les difficultés d’exécution qui en résultent; in staat zijn om persoonlijk de daaruit voortvloeiende uitvoeringsmoei-
lijkheden op te lossen;
- assumer la responsabilité de la bonne exécution des ouvrages - de verantwoordelijkheid op zich nemen voor de goede uitvoering
réalisés par le personnel placé sous son autorité. van de werken die door het onder zijn gezag gestelde personeel worden
verricht.
```

### fps-employment-posting-sheet-pc124-nl p-f8c1742789f3c973337305d5 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
PC 124 6
Laatste aanpassing: 13/10/2026
of gedeeltelijk te verkopen. De bevoegdheid van het paritair comité is beperkt tot de duur van die
bouwwerken en tot voormelde werklieden.
Het paritair comité is niet bevoegd voor het varend personeel van de ondernemingen die
baggerwerken op zee uitvoeren.
2 Beloning
2.1 Loonbarema (bruto)
Voor de ondernemingen waar de betaalperioden niet op de eerste dag van de maand beginnen te
lopen, geldt de regel dat de loonaanpassingen ten gevolge van de koppeling aan het indexcijfer van
kracht worden met ingang van de eerstkomende betaalperiode na de wijziging.
CAO van 12 juni 2014 (123027) (K.B. 10/04/2015 – B.S. 06/05/2015)
Deze CAO treedt in werking op 1 juli 2014 voor onbepaalde duur.
CAO van 1 december 2021 (170263) (K.B. 26/06/2022 – B.S. 23/11/2022)
Deze CAO treedt in werking op 1 december 2021 voor onbepaalde duur.
2.1.1 Meerderjarigen
Uurstelsel (op weekbasis) 40 uur/week (Laatste indexering: 01/10/2026)
Categorie Uurloon
Cat. I 18,747 €
Cat. IA (Cat. I + 5%) 19,680 €
```

### fps-employment-posting-sheet-pc124-nl p-c3ae467862c992d21a3236fe (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Cat. II 19,985 €
Cat. IIA (Cat. II + 5%) 20,984 €
Cat. III 21,254 €
Cat. IV 22,561 €
Ploegbaas (III) (Cat. III + 10%) 23,379 €
Ploegbaas (IV) (Cat. IV + 10%) 24,790 €
Meestergast (Cat. IV + 20%) 27,003 €
De Ploegbaas heeft recht op een uurloon dat ten minste 10% hoger ligt dan datgene wat overeenkomt
met zijn eigen beroepsbekwaamheid.
Wanneer het een ploegbaas betreft die aan het hoofd staat van een ploeg bestaande uit arbeiders met
verschillende beroepsbekwaamheden, dan mag het aan deze ploegbaas verschuldigde loon niet lager
liggen dan het conventioneel loon van de arbeider met de hoogste beroepsbekwaamheid, verhoogd
met 10%.
CAO van 12 juni 2014 (123570) K.B. 10/04/2015 - B.S. 29/04/2015
Deze CAO treedt in werking op 1 juli 2014 voor een onbepaalde duur
PC 124 7
Laatste aanpassing: 13/10/2026
De anciënniteit van een arbeider die bij eenzelfde werkgever, na afloop van een contract van bepaalde
duur of een vervangingsovereenkomst, wordt aangeworven met een contract van onbepaalde duur,
wordt mee in rekening genomen voor de vaststelling van het loonbarema.
```

### fps-employment-posting-sheet-pc124-nl p-7887b7561a443442f336a316 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Er kan geen nieuwe proefperiode worden overeengekomen indien een arbeider na afloop van
opeenvolgende contracten van bepaalde duur of vervangingsovereenkomsten van telkens minstens 6
maanden, voor dezelfde functie wordt aangeworven in een contract van onbepaalde duur.
CAO van 13 september 2007 (85650) (K.B. 18/05/2008 - B.S. 03/07/2008)
Deze CAO treedt in werking op 1 november 2007 voor een onbepaalde duur
2.1.2 Functieclassificatie
CAO van 12 juni 2014 (123570) (K.B. 10/04/2015 - B.S. 29/04/2015)
gewijzigd door CAO van 30 september 2019 (155.214) (K.B. 06/03/2020 - B.S 13/05/2020)
gewijzigd door CAO van 9 januari 2020 (157.427) (K.B. 22/06/2020 - B.S. 03/08/2020)
gewijzigd door CAO van 20 januari 2022 (172.483) (K.B.14/10/2022 - B.S 22/12/2022)
Art.5. is gewijzigd door CAO 155214 en door CAO 157427
Art.6 3de lid 3de streepje is gewijzigd door CAO 172483
```

### pc124-worker-categories-cao-binding-2015-04-10 p-0fc211e347dba439be36ab2a (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 12. Il appartient au seul employeur d’apprécier le degré de Art. 12. Alleen de werkgever oordeelt de graad van beroepsbekwaam-
qualification professionnelle de chaque ouvrier qu’il occupe. C’est éga- heid van ieder bij hem in dienst zijnde arbeider. De werkgever bepaalt
lement l’employeur qui fixe la rémunération correspondante d’après les ook het hier- mee overeenstemmende loon op grond van de schaal der
taux du barème conventionnel. regelingslonen.
CHAPITRE IV. — Personnel subalterne de maîtrise HOOFDSTUK IV. — Lager leidinggevend personeel
```

### employment-contracts-act-1978 p-9de24ea6979143c8b227761a (context by lk-692207fa-08c8-4c5a-810c-3b04242065c2, lk-bfd5e17d-99e7-4816-8556-21715c483ad5, lk-c864a32d-4bb8-4d51-abe8-40c7b63222b1)

```text
Art. 51ter. [1 De Koning bepaalt de vorm en de inhoud van het opleidingsplan bedoeld in de artikelen 49, � 2, tweede lid, 50, vierde lid, en 51, � 3quater, tweede lid, evenals de nadere regelen van de bewaring of de verzending ervan aan de Rijksdienst voor Arbeidsvoorziening.
De Koning bepaalt het type van opleidingen die moeten verleend worden in uitvoering van het opleidingsplan.]1
----------
(1)<Ingevoegd bij W 2012-12-27/06, art. 48, 077; Inwerkingtreding : onbepaald >
```

### employment-contracts-act-1978 p-d9c9e135144d2300a0293d37 (cited by lk-692207fa-08c8-4c5a-810c-3b04242065c2, lk-bfd5e17d-99e7-4816-8556-21715c483ad5)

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

### employment-contracts-act-1978 p-e40b69505aba3fa2f9381171 (cited by lk-692207fa-08c8-4c5a-810c-3b04242065c2, lk-bfd5e17d-99e7-4816-8556-21715c483ad5)

```text
(2)<W 2016-12-20/03, art. 4, 084; Inwerkingtreding : 09-01-2017>
(3)<W 2021-06-27/18, art. 6, 100; Inwerkingtreding : 25-07-2021>
(4)<W 2022-03-17/11, art. 5, 102; Inwerkingtreding : 01-01-2022>
(5)<W 2022-10-30/03, art. 4, 107; Inwerkingtreding : 28-11-2022>
(6)<W 2022-11-28/01, art. 1, 109; Inwerkingtreding : 01-03-2023>
(7)<W 2025-12-19/20, art. 37, 118; Inwerkingtreding : 01-01-2026>
(8)<W 2025-12-19/20, art. 40, 118; Inwerkingtreding : 01-01-2026>
```

### employment-contracts-act-1978 p-69fcc97c862d58a29ee90970 (context by lk-692207fa-08c8-4c5a-810c-3b04242065c2, lk-bfd5e17d-99e7-4816-8556-21715c483ad5)

```text
Art. 53. De Koning kan, na advies van het bevoegde paritair comit� en bij een in Ministerraad overlegd besluit :
1� de anci�nniteit, bepaald bij artikel 52, � 1, laatste lid, wijzigen;
2� de voorwaarde van anci�nniteit in de onderneming door andere voorwaarden vervangen;
3� bijkomende voorwaarden buiten die gesteld in de artikelen 31 en 52 opleggen.
Het paritair comit� deelt zijn advies mede binnen twee maanden na verzoek daartoe; na het verstrijken van deze termijn mag een beslissing worden genomen.
```

### pc124-cao-2014-06-12-working-time-organisation p-45152e490aad215039e3c6a2 (context by lk-7e8dda2f-9dca-40fd-b1d5-af1691495977)

```text
Artikel 7. § 1. De werkgever gebruikt, afhankelijk Article 7. § 1'. L'employeur utilise, selon le cas, le
van het geval, het toetredingsformulier met ais formulaire d'adhésion intitulé "acte d'adhésion" ou
opschrift "toetredingsakte" of "collectieve "convention collective d'adhésion", dont les
toetredingsovereenkomst" waarvan de modellen bij modèles sont joints en annexe à cette CCT.
deze overeenkomst zijn gevoegd
```

### pc124-cao-2014-06-12-working-time-organisation p-d8adf89176f884dcb1eed993 (cited by lk-7e8dda2f-9dca-40fd-b1d5-af1691495977)

```text
toetredingsakte;
• stuurt de werkgever deze toetredingsakte • communique cet acte d'adhésion ainsi que le
evenals het bij hetzelfde lid bedoelde register registre d'observations, visé au même alinéa,
met opmerkingen naar de Voorzitter van het au Président de la Commission paritaire de la
Paritair Comité voor het Bouwbedrijf. construction.
De bij lid 1 bedoelde documenten worden in twee La communication des documents visés à l'alinéa
exemplaren verstuurd waarbij de kopie door de 1 er se fait en double exemplaire, la copie étant
werkgever voor eensluidend met het origineel is certifiée conforme à l'original par l'employeur.
verklaard.
```

### pc124-cao-2014-06-12-working-time-organisation p-e90d85483f36adb78f2e2c2a (context by lk-7e8dda2f-9dca-40fd-b1d5-af1691495977)

```text
van de cao van 12 juni 2014, naar de werkgever wordt verzonden.
D voor een duur beperkt tot 2 iaar zonder stilzwiigende verlenging. In dit geval is
een nieuwe toetredingsakte vereist om artikel 26bis van de wet van 16 maart
1971 opnieuw te doen uitvoeren binnen de onderneming.
Deze akte wordt opgemaakt onder voorbehoud van zijn goedkeuring door het Beperkt
Comité van het Paritair Comité voor het Bouwbedrijf. De akte treedt in werking op
5. Verklarinqen van de werkqever
Ondergetekende bevestigt dat er geen vakbondsdelegatie is in de onderneming en
dat de procedure van raadpleging van de arbeiders van de onderneming werd
toegepast overeenkomstig de bepalingen van artikel 7 van de cao van 12 juni 2014.
Ondergetekende verbindt zich ertoe om de toetredingsakte, goedgekeurd door het
Beperkt Comité van het Paritair Comité voor het Bouwbedrijf, bij het arbeidsreglement
te voegen.
6. Bijlaqen
Ondergetekende voegt hierbij het register van opmerkingen dat ter beschikking van
de arbeiders werd gesteld tijdens de raadplegingsprocedure die werd georganiseerd
bij toepassing van artikel 7 van de cao van 12 juni 2014.
lk verklaar op mijn erewoord dat deze verklaring oprecht en volledig is.
Opgemaakt op , te
(handtekening en identiteit van de werkgever of zijn gedelegeerde)
```

### pc124-cao-2014-06-12-working-time-organisation p-c71a18cc05c3e7fcdd88258d (cited by lk-7e8dda2f-9dca-40fd-b1d5-af1691495977)

```text
3 De geldigheidsduur van de toetredingsakte moet worden aangegeven door het juiste vakje zwart te maken.
geeef .
COMMISSION PARITAIRE DE LA CONSTRUCTION
Acte d'adhésion du 1 de l'entreprise
Cet acte d'adhésion dûment complété, daté et signé doit être envoyé en double exemplaire
(original et copie certifiée conforme par l'employeur), pour approbation par le Comité restreint
de la Commission paritaire de la construction, au :
Président de la Commission paritaire de la construction
Fonds de Sécurité d'Existence des Ouvriers de la Construction
Rue Royale 132 bte 1
1000 BRUXELLES
1: Identification de l'employeur
Nom et prénom ou raison sociale:
Domicile ou siège social: Rue
n°.
Code postal: Commune:
Téléphone"
Identité de l'employeur 2'
Fonction:
Numéro d'immatriculation à l'O.N.S.S •
```

### pc124-cao-2014-06-12-working-time-organisation p-1182da4cc16037ac6cd8124c (context by lk-7e8dda2f-9dca-40fd-b1d5-af1691495977)

```text
Nombre de travailleurs (ouvriers et employés) déclarés à l'O.N.S.S. (au 30 juin de
l'année précédant celle de l'adhésion)"
2. Mise en œuvre de l'article 26bis, §1erbis de la loi du 16 mars 1971 sur le travail
(augmentation de la limite interne)
En exécution de l'article 26bis, §ebis de la loi du 16 mars 1971 sur le travail, la limite
interne est portée de 91 heures à 143 heures maximum sur base annuelle.
3. Mise en oeuvre de l'article 26bis, § 2bis de la loi du 16 mars 1971 sur le travail
(augmentation du quota d'heures supplémentaires)
En exécution de l'article 26bis, § 2bis de la loi du 16 mars 1971 sur le travail, la limite
interne de 91 heures est portée à 143 heures pour autant que les heures
supplémentaires soient fondées sur l'article 25 (surcroît extraordinaire de travail) ou
sur l'article 26, § er, 3° (travaux commandés par une nécessité imprévue) de la loi du
16 mars 1971 sur le travail.
Le nombre d'heures supplémentaires fondées sur l'article 25 (surcroît extraordinaire
de travail) ou sur l'article 26, § 1 eI, 3° (travaux commandés par une nécessité
imprévue) de la loi du 16 mars 1971 sur le travail que l'ouvrier peut choisir de ne pas
1 Date de la signature de l'acte d'adhésion dans l'entreprise.
2 Ou de son délégué. L'identité mentionnée ici doit correspondre à celle du signataire figurant à la fin du
formulaire.
zeeeze/ ....... ........
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-a036e4cc44a00f6da7e820a4 (context by lk-7e8dda2f-9dca-40fd-b1d5-af1691495977)

```text
Art. 7. § 1. De werkgever gebruikt, afhankelijk van het geval, het toetredingsformulier met als opschrift "toetredingsakte" of "collectieve toetredingsovereenkomst" waarvan de modellen bij deze overeenkomst zijn gevoegd.
```

### pc124-travel-cao-binding-2024-09-01 p-f10d37be0057b8e753a4cd24 (context by lk-856f12eb-9588-4e49-8f52-cd65598edd15)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel de collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten (registratienummer : 156421/CO/124) te wijzigen.
HOOFDSTUK II. - Wijzigende bepalingen
```

### pc124-travel-cao-binding-2024-09-01 p-e2546be1be955c0f2a6e3c91 (cited by lk-856f12eb-9588-4e49-8f52-cd65598edd15)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten.
```

### pc124-travel-cao-binding-2024-09-01 p-48f90d63dc4170dea69a6f19 (context by lk-856f12eb-9588-4e49-8f52-cd65598edd15)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 1 september 2024.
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
Wijziging van de collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten (Overeenkomst geregistreerd op 21 augustus 2023 onder het nummer 181686/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (context by lk-856f12eb-9588-4e49-8f52-cd65598edd15)

```text
Art. 18.[1 § 1. De overeenkomst, de toetreding van een organisatie of een werkgever tot de overeenkomst en de opzegging van een overeenkomst voor onbepaalde tijd of van een overeenkomst voor bepaalde tijd met verlengingsbeding, worden neergelegd bij de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
De neerlegging van een overeenkomst, toetreding of opzegging, op papier opgemaakt en ondertekend met de handgeschreven handtekening, moet gebeuren bij de Griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen, via post of aanbieding ter Griffie.
De neerlegging van een overeenkomst, toetreding of opzegging die werd ondertekend met de elektronische handtekening, zoals bepaald in artikel 2, § 1, tweede lid, punt 6, moet gebeuren op elektronische wijze op de door de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg op haar website gepreciseerde manier.
§ 2. De neerlegging wordt geweigerd, wanneer de overeenkomst niet voldoet aan het bepaalde in de artikelen 13, 14 en 16.
§ 3. De Koning regelt alle nadere modaliteiten van de neerlegging.]1
----------
(1)<KB 37 2020-06-24/10, art. 2, 030; Inwerkingtreding : 01-03-2020>
AFDELING III. _ BINDING.
```

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (cited by lk-856f12eb-9588-4e49-8f52-cd65598edd15)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-f7af872a5b2e30a00d83a99b (context by lk-856f12eb-9588-4e49-8f52-cd65598edd15)

```text
Art. 20. Wanneer een onderneming geheel of gedeeltelijk wordt overgedragen, moet de nieuwe werkgever de overeenkomst die de vroegere werkgever bond, eerbiedigen totdat zij ophoudt uitwerking te hebben.
```

### collective-agreements-act-1968 p-7e368a41bca44b22b1a24544 (context by lk-856f12eb-9588-4e49-8f52-cd65598edd15)

```text
Art. 25. Van een in een paritair orgaan gesloten overeenkomst wordt het onderwerp, de datum, de duur, de werkingssfeer en de plaats van neerlegging bekendgemaakt door een bericht in het Belgisch Staatsblad.
Wordt eveneens door een bericht in het Belgisch Staatsblad bekendgemaakt, de opzegging van een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding.
```

### collective-agreements-act-1968 p-a697d61c3b1144682431b98f (cited by lk-856f12eb-9588-4e49-8f52-cd65598edd15)

```text
Art. 26. Van een in een paritair orgaan gesloten overeenkomst zijn de bedingen die verband houden met de individuele betrekkingen tussen werkgever en werknemer, bindend voor alle andere werkgevers en werknemers dan de bij artikel 19 bedoelde die behoren tot het ressort van het paritair orgaan en voor zover zijvallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald, tenzij in de individuele arbeidsovereenkomst schriftelijk een met de overeenkomst strijdig beding is opgenomen.
Deze bepaling is van toepassing vijftien dagen na de bekendmaking bedoeld in artikel 25, eerste lid.
(De in het paritair orgaan gesloten overeenkomst is niet vatbaar voor vernietiging door de Raad van State, afdeling administratie, als bedoeld in artikel 14, eerste lid, van de op 12 januari 1973 gecoördineerde wetten op de Raad van State.) <W 1991-07-20/31, art. 107, 004; Inwerkingtreding : 1991-08-11>
```

### collective-agreements-act-1968 p-37886b99f618efb80ac3e3f7 (context by lk-856f12eb-9588-4e49-8f52-cd65598edd15)

```text
Art. 27.[1 Bij overgang van een paritair comité of subcomité naar een ander paritair comité of subcomité ingevolge een koninklijk besluit in de zin van de artikelen 35 en 37 blijven de daarin gesloten overeenkomsten bindend voor de werkgevers en werknemers die vóór die overgang eronder vielen, totdat het paritair comité of subcomité waaronder zij na die overgang ressorteren, de toepassing van de in zijn schoot geldende overeenkomsten op die werkgevers en werknemers heeft geregeld.
Voor de toepassing van het eerste lid wordt bedoeld met:
"overgang van een paritair comité of subcomité naar een ander paritair comité of subcomité ingevolge een koninklijk besluit in de zin van de artikelen 35 en 37": de overgang naar een ander paritair comité of subcomité ingevolge de wijziging van de werkingssfeer van een paritair comité of subcomité of ingevolge de oprichting of de opheffing van een paritair comité of subcomité.
Het eerste lid is eveneens van toepassing op de werkgevers en de werknemers waarvan de overgang van een paritair comité of van een paritair subcomité naar een ander paritair comité of paritair subcomité heeft plaatsgevonden tussen 15 februari 2018 en 31 december 2022.]1
----------
(1)<W 2022-12-26/27, art. 4, 034; Inwerkingtreding : 01-01-2023>
AFDELING V. _ ALGEMEEN VERBINDEND VERKLARING.
```

### employment-contracts-act-1978 p-1d0dee33366a42aeb74f36e9 (cited by lk-86e7ed96-8772-4be4-99ed-9d2acf2f20a6, lk-c864a32d-4bb8-4d51-abe8-40c7b63222b1)

```text
Art. 2. De arbeidsovereenkomst voor werklieden is de overeenkomst waarbij een werknemer, de werkman, zich verbindt, tegen loon, onder gezag (...) van een werkgever in hoofdzaak handarbeid te verrichten. <W 1985-07-17/41, art. 1, 010>
```

### employment-contracts-act-1978 p-072283fca7ba285c0ad65af6 (cited by lk-86e7ed96-8772-4be4-99ed-9d2acf2f20a6, lk-c864a32d-4bb8-4d51-abe8-40c7b63222b1)

```text
Art. 2bis.<Ingevoegd bij W 2001-05-22/33, art. 34; Inwerkingtreding : 29-12-2001, met dien verstande dat de eerste verdeelbare winst deze is van het boekjaar met afsluitdatum ten vroegste op 31 december 2001> Voor de toepassing van deze wet, moeten niet als loon worden beschouwd : de uitkeringen in speci�n of in aandelen, of deelbewijzen die aan de werknemers, overeenkomstig de toepassing van de wet van 22 mei 2001 [1 betreffende de werknemersparticipatie in het kapitaal van de vennootschappen en tot instelling van een winstpremie voor de werknemers]1, worden toegekend.
----------
(1)<W 2018-12-14/02, art. 11, 093; Inwerkingtreding : 01-01-2018>
```

### employment-contracts-act-1978 p-97304b50e9d72a9b5122165e (context by lk-86e7ed96-8772-4be4-99ed-9d2acf2f20a6)

```text
Art. 3. De arbeidsovereenkomst voor bedienden is de overeenkomst waarbij een werknemer, de bediende, zich verbindt, tegen loon, onder gezag, (...) van een werkgever in hoofdzaak hoofdarbeid te verrichten. <W 1985-07-17/41, art. 1, 010>
```

### fps-employment-posting-sheet-pc124-en p-28515294c67895ae608f94b3 (context by lk-9dfdd19f-4997-4ef3-bb3c-a36c482b7cda)

```text
Article 1. § 1. This CLA also applies to temporary workers employed by a company referred to in
paragraph 1 and to the temporary work agencies supplying them.
In accordance with the provision of Article12 of the Act of 24 July 1987 on temporary employment and
the supply of workers for a user, this agreement also applies to temporary workers employed by a
company referred to in paragraph 1 and to the temporary work agencies supplying them.
This CLA is not applicable to people employed with a student employment contract.
```

### fps-employment-posting-sheet-pc124-en p-da8e1e632877f43541dca2b3 (cited by lk-9dfdd19f-4997-4ef3-bb3c-a36c482b7cda)

```text
§ 2. In accordance with Article 5 of the Act of 5 March 2002 implementing Directive 96/71/EC of the
European Parliament and of the Council of 16 December 1996 concerning the posting of workers in
JC 124 11
Latest modification: 13/10/2026
the framework of the provision of services and establishing a simplified system of social
documentation for undertakings posting workers to Belgium, the fidelity stamps and bad-weather
stamps referred to in this agreement are part of the salary and working conditions to be complied with
by any foreign employer posting workers to Belgium and whose activity falls within the competence of
the Joint Committee for the construction sector
The provisions of this agreement concerning the payment of the contributions and the allocation and
valuation of the fidelity stamps, however, do not apply to foreign employers located in one of the
Member States of the European Union, nor to the workers they temporarily post to Belgium if these
workers are already receiving benefits for their period of employment in Belgium, which are
comparable to the fidelity stamps.
A similar arrangement to the fidelity stamps implies that the employer, pursuant to the rules he is
subject to in his/her country, is obliged to pay a bonus on top of the normal wage (end-of-year bonus,
Christmas bonus or 13th month). Usually this bonus is granted every year and the amount
corresponds approximately to one month's salary. This does not concern allowances with regard to
the workers' annual holidays, nor secondment allowances. The provisions of this agreement
concerning the payment of the contributions and the allocation and valuation of the bad-weather
```

### fps-employment-posting-sheet-pc124-en p-b641a094bbf258fd4fb1f27c (cited by lk-9dfdd19f-4997-4ef3-bb3c-a36c482b7cda)

```text
stamps do not apply to foreign employers, nor to the workers they temporarily post to Belgium.
```

### fps-employment-posting-sheet-pc124-en p-4881192e1ddfe08b6ea02b3c (context by lk-9dfdd19f-4997-4ef3-bb3c-a36c482b7cda)

```text
§3. Foreign employers are required to register with the collecting body defined in Article 6. Foreign
employers automatically satisfy the aforementioned obligation by submitting the Limosa declaration,
pursuant to Chapter 8 of Title IV of the Programme act (I) of 27 December 2006, which refers to
'construction' as the nature of the services provided as part of the secondment in Belgium and
answers the question whether the worker is paid a bonus comparable to the fidelity stamp benefit
referred to in this collective labour agreement.
When the foreign employer invokes a similar arrangement, the aforementioned collecting body will
assess whether or not this arrangement is comparable in accordance with the previous paragraph and
will report its findings to the foreign employer. If necessary, the foreign employer will provide the
aforementioned collecting body with all necessary information at the latter's request. The finding of
the aforementioned collecting body that the provisions of this agreement on the payment of the
contributions and the allocation and valuation of the fidelity stamps do not apply to a foreign
employer, is only valid provided the Inspection unit ‘Control of Social Legislation’ finds no evidence
that shows that this foreign employer does not pay a comparable bonus after all.
2.2.1.2 Contributions intended to allocate the stamps
Art.2. The companies which are competent under Article 1 and the temporary work agencies must pay
to the Welfare Fund for the Construction Workers a global contribution of 9.12 %, 9 % of which is
intended to allocate the fidelity stamps to their workers while the remaining 0.12 % is intended to
cover the management costs.
```

### fps-employment-posting-sheet-pc124-fr p-dc807e46c9af2adbd467f22a (context by lk-9dfdd19f-4997-4ef3-bb3c-a36c482b7cda)

```text
Article 1er. § 1. La présente convention s'applique également aux intérimaires occupés chez une
entreprise visée à l'alinéa1er, et aux agences d'intérim qui les mettent à disposition.
Conformément à la disposition de l'article 12 de la loi du 24 juillet 1987 sur le travail temporaire, le
travail intérimaire et la mise de travailleurs à la disposition d'utilisateurs, cette convention s'applique
également aux intérimaires occupés chez une entreprise visée à l'alinéa 1, et aux agences d'intérim
qui les mettent à disposition.
La présente convention collective de travail ne s'applique pas aux occupations des personnes avec un
contrat d'occupation d'étudiants, visé au Titre VII de la loi du 3 juillet 1978 relative aux contrats de
travail.
```

### fps-employment-posting-sheet-pc124-fr p-e72561bcb6bb98560d00da61 (cited by lk-9dfdd19f-4997-4ef3-bb3c-a36c482b7cda)

```text
§ 2. Conformément à l'article 5 de la loi du 5 mars 2002 transposant la directive 96/71/CE du
Parlement européen et du Conseil du 16 décembre 1996 concernant le détachement de travailleurs
effectué dans le cadre d'une prestation de services et instaurant un régime simplifié pour la tenue de
documents sociaux par les entreprises qui détachent des travailleurs en Belgique, les timbres fidélité
et les timbres intempéries visés par la présente convention appartiennent aux conditions de travail et
de salaire que doit respecter un employeur étranger qui occupe des travailleurs étrangers en Belgique
et dont l'activité relève de la compétence de la Commission paritaire de la construction.
Les dispositions de la présente convention concernant le paiement des cotisations et l'émission et la
valorisation des timbres fidélité ne s'appliquent toutefois pas à l'employeur étranger établi dans l'un
des Etats membres de l'Union européenne et aux ouvriers qu'il occupe temporairement en Belgique,
lorsque ces ouvriers bénéficient déjà, pour la période de leur occupation, d'avantages comparables
aux timbres fidélité.
Un régime comparable aux timbres fidélité implique que l'employeur est tenu, en application des
régimes en vigueur dans son pays, de payer en plus du salaire normal, une prime (prime de fin
d'année, prime de Noël ou 13ème mois). En général, il s'agit d'une prime qui est octroyée chaque
année et dont le montant correspond environ à un mois de salaire. Les indemnités relatives aux
vacances annuelles des travailleurs et les indemnités de détachement ne sont pas visées.
Les dispositions de la présente convention concernant le paiement des cotisations et l'émission et la
valorisation des timbres intempéries ne s'appliquent pas aux employeurs étrangers et aux ouvriers
qu'ils occupent temporairement en Belgique. L'employeur étranger reste tenu de respecter les
```

### fps-employment-posting-sheet-pc124-fr p-8ae13b3f96f9d3f73b50f4b6 (cited by lk-9dfdd19f-4997-4ef3-bb3c-a36c482b7cda)

```text
dispositions légales générales belges qui assurent l'octroi d'un salaire journalier garanti de manière
complète en cas d'interruption d'une journée de travail suite à des intempéries.
```

### fps-employment-posting-sheet-pc124-fr p-85356479ee31cc32260bbe37 (context by lk-9dfdd19f-4997-4ef3-bb3c-a36c482b7cda)

```text
§3. Un employeur étranger est tenu de s'inscrire auprès de l'organisme de perception visé à l'article 6.
Un employeur étranger satisfait à l'obligation précitée par le biais de la déclaration Limosa, en
application du chapitre 8 du titre IV de la loi-programme (I) du 27 décembre 2006, dans laquelle il
indique que la "construction" est la nature des services effectués dans le cadre du détachement en
Belgique et dans laquelle il répond également à la question de savoir si une prime comparable à
l'avantage du timbre fidélité visé par la présente convention collective de travail est versée à l'ouvrier.
CP 124 12
Dernière adaptation: 13/10/2026
Lorsque un employeur étranger invoque un régime comparable, l'organisme de perception
susmentionné juge si le régime est équivalent ou non conformément à l'alinéa précédent, et
communique ses constatations à l'employeur étranger. Le cas échéant, l'employeur étranger fournit
des informations nécessaires complémentaires à l'organisme de perception susmentionné, à la
demande de ce dernier.
La constatation de l'organisme de perception susmentionné que les dispositions de la présente
convention concernant le paiement des cotisations et l'émission et la valorisation des timbres fidélité
ne s'appliquent pas à un employeur étranger, vaut sous réserve que l'Inspection pour le Contrôle des
Lois Sociales n'émette pas de constatations selon lesquelles cet employeur étranger ne verse malgré
tout pas de prime comparable.
2.2.1.2 Cotisations destinées à l'octroi des timbres
```

### pc124-stamps-cao-binding-2019-06-23 p-2ecbccdeb1170620c0bd7927 (context by lk-9dfdd19f-4997-4ef3-bb3c-a36c482b7cda)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers en de arbeiders van de ondernemingen die behoren tot het Paritair Comité voor het bouwbedrijf.
Onder "arbeiders" wordt verstaan : de arbeiders en de arbeidsters.
Deze collectieve arbeidsovereenkomst heeft tot doel de collectieve arbeidsovereenkomst van 12 september 2013 betreffende de toekenning van getrouwheidszegels en weerverletzegels (registratienummer : 117345/CO/124) te wijzigen ten einde te bepalen dat buitenlandse werkgevers door het verrichten van de Limosa-aangifte automatisch voldoen aan hun inschrijvingsplicht bij PDOK.
HOOFDSTUK II. - Wijzigende bepaling
```

### pc124-stamps-cao-binding-2019-06-23 p-ab1a72d8fbd8ce333f618f10 (cited by lk-9dfdd19f-4997-4ef3-bb3c-a36c482b7cda)

```text
Art. 2. Artikel 1, § 2 van de voormelde collectieve arbeidsovereenkomst van 12 september 2013 wordt vervangen door de volgende bepalingen :
" § 2. In overeenstemming met artikel 5 van de wet van 5 maart 2002 tot omzetting van de richtlijn 96/71/EG van het Europees Parlement en de Raad van 16 december 1996 betreffende de terbeschikkingstelling van werknemers met het oog op het verrichten van diensten en tot invoering van een vereenvoudigd stelsel betreffende het bijhouden van sociale documenten door ondernemingen die in België werknemers ter beschikking stellen, maken de getrouwheidszegels en weerverletzegels bedoeld bij deze overeenkomst deel uit van de arbeids- en loonvoorwaarden na te leven door een buitenlandse werkgever die in België gedetacheerde werknemers tewerkstelt en wiens activiteit onder de bevoegdheid van het Paritair Comité voor het bouwbedrijf ressorteert.
De bepalingen van deze overeenkomst over de betaling van de bijdragen en de uitgifte en de valorisatie van de getrouwheidszegels zijn evenwel niet van toepassing op de buitenlandse werkgever gevestigd in één van de Lidstaten van de Europese Unie en op de arbeiders die zij tijdelijk in België tewerkstellen, wanneer deze arbeiders, voor de periode van tewerkstelling in België, reeds voordelen genieten, die vergelijkbaar zijn met de getrouwheidszegels.
Een vergelijkbare regeling aan de getrouwheidszegels houdt in dat de werkgever, in toepassing van de regelingen van kracht in zijn land, verplicht is om bovenop het normale loon een premie te betalen (eindejaarspremie, kerstpremie of 13de maand). Gewoonlijk gaat het om een premie die jaarlijks wordt toegekend en waarvan het bedrag ongeveer overeenstemt met een maandwedde. Niet bedoeld zijn vergoedingen met betrekking tot de jaarlijkse vakantie van de werknemer en detacheringsvergoedingen.
De bepalingen van deze overeenkomst over de betaling van de bijdragen en de uitgifte en de valorisatie van de weerverletzegels zijn niet van toepassing op buitenlandse werkgevers en op de arbeiders die zij tijdelijk in België tewerkstellen. De buitenlandse werkgever blijft wel gehouden de algemene Belgische wettelijke bepalingen die de toekenning van een volledig gewaarborgd dagloon garanderen bij onderbreking van de arbeidsdag wegens weerverlet te respecteren.".
```

### pc124-stamps-cao-binding-2019-06-23 p-257c643c8b6e1dc4a214595e (context by lk-9dfdd19f-4997-4ef3-bb3c-a36c482b7cda)

```text
Art. 3. Artikel 1 van de voormelde collectieve arbeidsovereenkomst van 12 september 2013 wordt aangevuld met een § 3 die als volgt luidt :
"Een buitenlandse werkgever is gehouden zich in te schrijven bij het in artikel 6 bedoelde inningsorganisme.
Een buitenlandse werkgever voldoet automatisch aan voormelde verplichting door het verrichten van de Limosa-aangifte, in toepassing van hoofdstuk 8 van titel IV van de programmawet (I) van 27 december 2006, waarin "bouw" is aangeduid als aard van de diensten verricht in het kader van de detachering in België en de vraag beantwoord is of aan de arbeider een premie betaald wordt die vergelijkbaar is met het in deze collectieve arbeidsovereenkomst bedoelde voordeel van de getrouwheidszegel.
Wanneer een buitenlandse werkgever een vergelijkbare regeling inroept, beoordeelt het voormelde inningsorganisme of die regeling al dan niet vergelijkbaar is overeenkomstig het voorgaande lid en deelt zijn bevindingen mee aan de buitenlandse werkgever. In voorkomend geval bezorgt de buitenlandse werkgever aan het voormelde inningsorganisme, op verzoek van deze laatste, de nodige bijkomende inlichtingen.
De bevinding van het voormelde inningsorganisme dat de bepalingen van deze overeenkomst over de betaling van de bijdragen en de uitgifte en de valorisatie van de getrouwheidszegels niet van toepassing zijn op een buitenlandse werkgever, geldt slechts onder voorbehoud dat de Inspectie Toezicht Sociale Wetten geen vaststellingen doet waaruit zou blijken dat die buitenlandse werkgever toch geen vergelijkbare premie betaalt.".
HOOFDSTUK III. - Geldigheidsduur
```

### pc124-stamps-cao-binding-2019-06-23 p-63c2236f55a7abc8e29c95ce (cited by lk-9dfdd19f-4997-4ef3-bb3c-a36c482b7cda)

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
Inhoudstafel van 11 juli 2019
Numac : 2019202458
2019202458
```

### pc124-stamps-cao-binding-2019-06-23 p-12025d501fb8151fe7cfe714 (cited by lk-9dfdd19f-4997-4ef3-bb3c-a36c482b7cda)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
23 JUNI 2019. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 14 februari 2019, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 12 september 2013 betreffende de toekenning van getrouwheidszegels en weerverletzegels (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-stamps-cao-binding-2019-06-23 p-c2837441aa5b614180ada3f4 (context by lk-9dfdd19f-4997-4ef3-bb3c-a36c482b7cda)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 14 februari 2019, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 12 september 2013 betreffende de toekenning van getrouwheidszegels en weerverletzegels.
```

### pc124-stamps-cao-binding-2019-06-23 p-817354f82bc777940b4e16b2 (cited by lk-9dfdd19f-4997-4ef3-bb3c-a36c482b7cda)

```text
Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2019.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de voormelde collectieve arbeidsovereenkomst van 12 september 2013 die zij wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van 23 juni 2019.
De Minister van Werk,
K. PEETERS
```

### pc124-stamps-cao-binding-2019-06-23 p-0471cc1b388e8664578b6ceb (context by lk-9dfdd19f-4997-4ef3-bb3c-a36c482b7cda)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2019-07-11&lg_txt=n&numac_search=2019202458 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 11 juli 2019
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

### employment-contracts-act-1978 p-4c15880ec25e279d52c8e44e (context by lk-b1388be4-9947-404f-a859-d782b12fab45)

```text
Art. 43. (eerste lid opgeheven) <W 1995-03-21/32, art. 12, 034; Inwerkingtreding : 01-05-1995>
De minderjarige werknemer (...), is, met uitdrukkelijke of stilzwijgende machtiging van zijn vader of zijn moeder of van zijn voogd, rechtsbekwaam een arbeidsovereenkomst te sluiten (en te be�indigen.) Bij ontstentenis van die machtiging kan de jeugdrechtbank die verlenen op verzoek van het openbaar ministerie of van een familielid. De vader, de moeder of de voogd worden vooraf gehoord of opgeroepen. <W 1981-03-30/06, art. 1, 002> <W 1995-03-21/32, art. 12, 034; Inwerkingtreding : 01-05-1995>
```

### employment-contracts-act-1978 p-8408803fc5dd9e64775541e5 (cited by lk-b1388be4-9947-404f-a859-d782b12fab45)

```text
Art. 44. De werkgever of de derde die het loon eventueel is verschuldigd, stelt de minderjarige op geldige wijze zijn loon ter hand, tenzij verzet is betekend door de vader, de moeder of de voogd van de minderjarige, (...). <W 1995-03-21/32, art. 13, 034; Inwerkingtreding : 01-05-1995>
```

### employment-contracts-act-1978 p-b2ba37cc7b9cb002d54603b0 (context by lk-b1388be4-9947-404f-a859-d782b12fab45)

```text
Art. 45. Indien het belang van de minderjarige dit vordert, kan de jeugdrechtbank op verzoek van het openbaar ministerie of een lid van de familie, de minderjarige machtigen het loon van zijn arbeid te ontvangen en er geheel of gedeeltelijk over te beschikken of voor hem een te allen tijde afzetbare bijzondere voogd aanstellen, gelast over dit loon te beschikken voor de behoeften van de onmondige. De vader, de moeder of de voogd worden vooraf gehoord of opgeroepen.
```

### employment-contracts-act-1978 p-48db36317e5d7756c02bcdec (context by lk-b142ce78-f8e2-4431-973e-53baa9fdfe83)

```text
Art. 37/4. [1 De opzeggingstermijnen worden berekend met inachtneming van de verworven anci�nniteit op het ogenblik dat de opzeggingstermijn ingaat.
Onder anci�nniteit wordt verstaan de periode gedurende dewelke de werknemer ononderbroken in dienst is gebleven van dezelfde onderneming.
Wanneer de opzegging wordt gegeven door de werkgever, komt bovendien de vroegere periode van tewerkstelling, die een werknemer als uitzendkracht heeft verricht bij de werkgever in de hoedanigheid van gebruiker, in aanmerking voor de berekening van de anci�nniteit met een maximum van ��n jaar, voor zover de aanwerving volgt op de periode van uitzendarbeid en de functie uitgeoefend bij de werkgever identiek is aan deze die als uitzendkracht werd uitgeoefend. Elke periode van inactiviteit van zeven dagen of minder geldt als een periode van tewerkstelling als uitzendkracht.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 5, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-39beb5ef41a41f434b5ce2b0 (cited by lk-b142ce78-f8e2-4431-973e-53baa9fdfe83)

```text
Art. 37/5. [1 De opzeggingstermijn die de werknemer moet naleven, wordt verkort tot zeven dagen in het kader van wedertewerkstellingsprogramma's bedoeld in artikel 6, � 1, IX, 2�, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 6, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-e61844f8077ddb2905fab5e4 (context by lk-b142ce78-f8e2-4431-973e-53baa9fdfe83)

```text
Art. 37/6. [1 Indien het ontslag gegeven wordt om aan de voor onbepaalde tijd gesloten arbeidsovereenkomst een einde te maken vanaf de eerste dag van de maand volgend op de maand waarin de werknemer de wettelijke pensioenleeftijd bereikt, bedraagt de opzeggingstermijn maximaal zesentwintig weken wanneer het ontslag van de werkgever uitgaat.
Wanneer de opzegging wordt gegeven aan de werknemer bedoeld in het eerste lid, geniet deze het voordeel van het bepaalde in artikel 41.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 7, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-856f01a076de808c8f0e307c (context by lk-b142ce78-f8e2-4431-973e-53baa9fdfe83)

```text
Art. 37/10. [1 Indien de arbeidsongeschiktheid ten gevolge van ziekte of ongeval van de werknemer aangeworven voor een bepaalde tijd van ten minste drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van ten minste drie maanden vergt, zes maanden overtreft en indien de bij de overeenkomst vastgestelde tijd niet is verstreken of indien het werk dat het voorwerp van de overeenkomst uitmaakt niet werd verwezenlijkt, dan kan de werkgever te allen tijde aan de overeenkomst een einde maken mits vergoeding. Deze is gelijk aan het loon dat nog moest worden uitbetaald tijdens de overeengekomen tijd of tijdens de termijn die nog nodig is voor de verwezenlijking van het werk waarvoor de werknemer werd aangeworven met een maximum van drie maanden loon en onder aftrek van hetgeen betaald werd sedert het begin van de arbeidsongeschiktheid.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 11, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-204db68025dc91e7fa88a320 (cited by lk-b142ce78-f8e2-4431-973e-53baa9fdfe83)

```text
Art. 37/11. [1 In geval van opzegging door de werkgever met het oog op een stelsel van werkloosheid met bedrijfstoeslag, kunnen de opzeggingstermijnen worden verkort tot minimaal 26 weken als de onderneming erkend is als onderneming in moeilijkheden of in herstructurering overeenkomstig hoofdstuk VII van het koninklijk besluit van 3 mei 2007 tot regeling van het stelsel van werkloosheid met bedrijfstoeslag.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels en voorwaarden van deze mogelijkheid.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 12, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-b9dd265bc52b4f2290a72384 (context by lk-b142ce78-f8e2-4431-973e-53baa9fdfe83)

```text
Art. 37/12. [1 Wanneer de werkgever in onderling akkoord met de werknemer deze laatste vrijstelt van het verrichten van arbeidsprestaties tijdens de opzeggingstermijn, is de werkgever verplicht om de werknemer schriftelijk op de hoogte te brengen van het feit dat de werknemer zich, binnen de maand nadat de vrijstelling is toegekend, moet inschrijven bij de gewestelijke arbeidsbemiddelingsdienst van het gewest waar hij zijn woonplaats heeft.]1
----------
(1)<Ingevoegd bij W 2019-04-07/06, art. 12, 094; Inwerkingtreding : 29-04-2019>
```

### fin-overtime-immovable-works-page p-b36aaa47aea0a5d474855dda (cited by lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3)

```text
Overwerk - werken in onroerende staat
Het relanceplan 2013 van de Regering voorziet verschillende maatregelen ten voordele van de werkgevers die werken in onroerende staat uitvoeren.
Zo ook onder meer een gedeeltelijke vrijstelling van doorstorting van bedrijfsvoorheffing voor overwerk waarbij de bestaande maatregel die geldt voor de eerste 130 overuren, voor de werkgevers die werken in onroerende staat uitvoeren vanaf 1 april 2014 wordt uitgebreid tot 180 overuren.
```

### fin-overtime-immovable-works-page p-9bc4512cc320f1ecef0b991e (context by lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3)

```text
Gedeeltelijke vrijstelling van doorstorting van bedrijfsvoorheffing – werkgevers die werken in onroerende staat uitvoeren
```

### fin-overtime-immovable-works-page p-8fc56c2d4632a9cabd5da48f (context by lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3)

```text
Welke overuren komen in aanmerking voor de gedeeltelijke vrijstelling van doorstorting van bedrijfsvoorheffing (Algemene maatregel – eerste 130 overuren)?
Het betreft overuren waarop een wettelijke overwerktoeslag van 20%, 50% of 100% van toepassing is. Deze overuren moeten effectief worden gepresteerd door de werknemers waarvoor de vrijstelling wordt ingeroepen.
Overuren die niet werden uitbetaald, maar die werden omgezet in inhaalrust komen eveneens in aanmerking voor de bepaling van de berekeningsgrondslag voor de gedeeltelijke vrijstelling van doorstorting van bedrijfsvoorheffing.
Indien de werkgever geen EARS heeft gebruikt voor de bouwplaatsen waar de overuren worden gepresteerd waarvoor een vrijstelling van doorstorting van bedrijfsvoorheffing wordt gevraagd, komen enkel de eerste 130 overuren, die per werknemer in één jaar worden gepresteerd in aanmerking voor de berekening van de vrijstelling van doorstorting van bedrijfsvoorheffing.
```

### fin-overtime-immovable-works-page p-05f37d00ace24f299db3e7ed (cited by lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3)

```text
Welke overuren komen in aanmerking voor de verhoging van 130 tot 180 overuren inzake de gedeeltelijk vrijstelling van doorstorting van bedrijfsvoorheffing?
Indien de werkgever aantoont dat hij een EARS gebruikt voor al de bouwplaatsen waarop hij actief is dan komen al de overuren die op die bouwplaatsen zijn gepresteerd in het kader van een geregistreerde aanwezigheid in aanmerking voor de verhoging.
Indien de werkgever daarentegen slechts een EARS gebruikt voor sommige bouwplaatsen waarop hij actief is dan komen enkel de overuren die effectief op die specifieke bouwplaatsen worden gepresteerd in het kader van een geregistreerde aanwezigheid in aanmerking voor de verhoging.
De overuren moeten gepresteerd worden op een bouwplaats waar werken in onroerende staat worden verricht. Overuren gepresteerd op de hoofdzetel van een werkgever of op een andere administratieve locatie waar geen werken in onroerende staat worden verricht, zijn uitgesloten.
```

### fin-overtime-immovable-works-page p-655e2ee3d4fe417a3224b0ed (context by lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3)

```text
Hoe wordt de berekeningsgrondslag voor de gedeeltelijke vrijstelling van doorstorting van bedrijfsvoorheffing vastgesteld?
Die berekeningsgrondslag bestaat uit de bezoldigingen met betrekking tot de werkelijk gepresteerde overuren die recht geven op een wettelijke overwerktoeslag van 20, 50 of 100%, ongeacht of deze effectief werden uitbetaald, dan wel omgezet in inhaalrust.
Het betreft bruto bezoldigingen, dus voor de inhouding van de sociale bijdragen.
```

### fin-overtime-immovable-works-page p-6c6316fc57e1164af723150e (context by lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3)

```text
Hoe moet deze gedeeltelijke vrijstelling van doorstorting worden verwerkt in de aangifte bedrijfsvoorheffing?
Er moeten twee aangiftes BV worden opgesteld:
1steaangifte In de eerste aangifte die betrekking heeft op alle werknemers komt in de rubriek "Belastbare inkomsten" het bruto belastbaar inkomen en in de rubriek “Verschuldigde BV”, de aanvankelijk verschuldigde BV.
2de aangifte De tweede aangifte heeft betrekking op de werknemers waarvoor vrijstelling gevraagd wordt. In de rubriek "belastbare inkomsten" komt de berekeningsgrondslag die heeft gediend voor de berekening van de overwerktoeslag van de werkelijk gepresteerde overuren in die periode.
In de rubriek "verschuldigde BV" komt een negatief bedrag, gelijk aan 32,19 of 41,25% van het bruto bedrag van de bezoldigingen, dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag.
Naargelang de situatie varieert de te gebruiken code in de rubriek “aard inkomen”.
Voor de vrijstelling m.b.t. tot de eerste 130 overuren, komt in deze rubriek de code 45 (overwerktoeslag 20%) of de code 44 (overwerktoeslag 50% of 100%). Het bedrag in de rubriek "belastbare inkomsten" moet worden beperkt tot de bezoldigingen m.b.t. de eerste 130 overuren.
Voor de vrijstelling m.b.t. de bijkomende 50 overuren, komt in deze rubriek, de code 52 (overwerktoeslag 20%) of de code 51 (overwerktoeslag 50% of 100%). In dit geval zal de rubriek “belastbare inkomsten” worden beperkt tot maximaal 50 bijkomende overuren.
Wanneer de werkgever voldoet aan de gestelde voorwaarden voor de toepassing van de verhoging van 130 uur naar 180 uur in dezelfde aangifteperiode waarin het contingent van de eerste 130 uren wordt opgebruikt, zullen er dus drie aangiftes in de bedrijfsvoorheffing worden ingediend voor die periode. De tweede aangifte zal dan de code 45 of 44 dragen naargelang de overwerktoeslag 20, dan wel 50 of 100% bedraagt en betrekking hebben op de eerste 130 overuren, terwijl de derde aangifte de code 52 of 51 zal dragen naargelang de overwerktoeslag 20, dan wel 50 of 100% bedraagt en betrekking hebben op de uren bovenop de eerste 130 met een maximum van 50.
Vanaf de daaropvolgende aangifteperiode zal de tweede aangifte enkel de codes 52 of 51 bevatten tot het contingent van de 50 bijkomende overuren is opgebruikt.
```

### fin-overtime-immovable-works-page p-fa9de019f89d3f1fb77d21ee (cited by lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3)

```text
Welke bewijzen moet de schuldenaar van de bedrijfsvoorheffing voorleggen om toepassing te mogen maken van de gedeeltelijke vrijstelling van doorstorting van bedrijfsvoorheffing voor overwerk?
De schuldenaar van de bedrijfsvoorheffing moet een nominatieve lijst ter beschikking van de administratie houden met daarin, voor elke werknemer, de volledige identiteit, het aantal uren overwerk, de berekeningsgrondslag van de overwerktoeslag en de periode van het jaar gedurende dewelke die werknemer overwerk heeft gepresteerd.
Wat de 50 overuren betreft bovenop de eerste 130 gepresteerde overuren per werknemer per kalenderjaar, moet de schuldenaar van de bedrijfsvoorheffing bovendien aantonen dat hij een EARS heeft gebruikt voor de bouwplaatsen waar en in de periode waarin de 50 overuren werden gepresteerd in het kader van een geregistreerde aanwezigheid.
```

### fin-overtime-immovable-works-page p-2d62a36f754d2aabe5ce5161 (context by lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3)

```text
Kan de schuldenaar van de bedrijfsvoorheffing nog gebruik maken van de gedeeltelijke vrijstelling van doorstorting van bedrijfsvoorheffing nadat hij reeds de totaliteit van de bedrijfsvoorheffing heeft doorgestort?
Wanneer de schuldenaar van de bedrijfsvoorheffing de volledige bedrijfsvoorheffing reeds heeft gestort terwijl hij in de voorwaarde verkeerde om aanspraak te maken op een gedeeltelijke vrijstelling van doorstorting van bedrijfsvoorheffing, kan hij tot 31 augustus van het jaar volgend op het inkomstenjaar deze situatie nog steeds rechtzetten via het indienen van een tweede (negatieve) aangifte bedrijfsvoorheffing.
Vanaf 1 september van het jaar volgend op het inkomstenjaar is een regularisatie enkel mogelijk via een bezwaarschrift in te dienen bij de bevoegde directeur der belastingen en wel binnen de 3 jaar te rekenen vanaf 1 januari van het jaar vanaf wanneer de bedrijfsvoorheffing verschuldigd is.
```

### fin-overtime-immovable-works-page p-4f9183293d5896f9a4b57c65 (context by lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3)

```text
Op welke manier moeten de overuren toegerekend worden ingeval een werknemer gedurende het jaar op verschillende bouwplaatsen werkt waarvan voor sommige wel en voor andere geen gebruik wordt gemaakt van een EARS?
Voor de eerste 130 overuren moet steeds worden gebruik gemaakt van de codes 44 of 45, ongeacht of een werknemer deze overuren presteert op bouwplaatsen waarvoor al dan niet gebruik wordt gemaakt van een EARS.
Het is pas nadat deze eerste 130 uren zijn ‘opgebruikt’, dat bijkomend 50 overuren in aanmerking mogen worden genomen vooropgesteld dat die gepresteerd worden op bouwplaatsen waarvoor een EARS gebruikt wordt en in het kader van een geregistreerde aanwezigheid.
Het is dus belangrijk om te noteren dat er geen sprake is van twee contingenten van overuren, die door elkaar kunnen worden gebruikt naargelang de voorwaarden inzake het gebruik van een EARS al dan niet vervuld zijn.
Voorbeeld 1 Een werknemer presteert in de maanden januari en februari telkens 40 overuren op een bouwplaats waarvoor een EARS wordt gebruikt en waar zijn aanwezigheid is geregistreerd (verder "met EARS"). In de maand maart presteert hij 30 overuren en in april 20 overuren telkens op bouwplaatsen zonder EARS. In mei presteert hij 20 overuren op een bouwplaats met EARS. In juni presteert hij 30 uur op een bouwplaats zonder EARS en 10 uur op een bouwplaats met EARS. In september presteert hij 30 overuren op een bouwplaats met EARS.
De overuren van de maanden januari (40), februari (40), maart (30) en april (20) zullen in een code 44 of 45 moeten worden vermeld aangezien deze binnen de eerste 130 overuren vallen. De 20 overuren van de maand mei komen in aanmerking voor de bijkomende 50 uren en mogen dus in de code 51 of 52 worden vermeld. De 30 uren in juni, gepresteerd op een bouwplaats zonder EARS komen niet meer in aanmerking, want voldoen niet aan de voorwaarden voor de bijkomende 50 uren en vallen buiten de eerste 130 uren. De 10 uren op de bouwplaats met EARS komen wel in aanmerking, evenals 20 van de 30 uur van september (het saldo van 10 uren komt niet meer in aanmerking aangezien het contingent van 50 uren is opgebruikt).
Voorbeeld 2 Een werknemer presteert in de maanden januari, februari en maart telkens 40 overuren op een bouwplaats waarvoor een EARS wordt gebruikt. In de maand april presteert hij 30 overuren op bouwplaatsen zonder EARS. In mei presteert hij 20 overuren op een bouwplaats met EARS. Voor de rest van het jaar presteert hij enkel nog overuren op bouwplaatsen zonder EARS.
De overuren van januari (40), februari (40) en maart (40) komen in een code 44 of 45, aangezien zij nog steeds behoren tot de eerste 130 uren. Van de 30 overuren van april komen er nog 10 in aanmerking voor de eerste 130 overuren. De overuren van mei mogen worden vermeld in de code 51 of 52 aangezien zij voldoen aan de voorwaarden voor de bijkomende 50 uren. Alle andere overuren van dat jaar voldoen evenwel niet aan de voorwaarden voor de bijkomende overuren en vallen ook buiten het contingent van de eerste 130 overuren.
```

### fin-overtime-immovable-works-page p-b992be0994d592688fa8c107 (cited by lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3)

```text
Beoogt de fiscale maatregel enkel het verplichte gebruik van een EARS of kan een werkgever ook vrijwillig een EARS gebruiken enkel en alleen met het oog op de toepassing van het belastingvoordeel voor 50 bijkomende uren overwerk?
Ingevolge de sociale wetgeving is het gebruik van een EARS verplicht voor bouwplaatsen waar werken worden uitgevoerd voor een bedrag vanaf 800.000,- euro exclusief BTW. In dergelijke gevallen zal de bouwdirectie alle op de bouwplaats aanwezige werkgevers daarvan op de hoogte brengen.
Voor bouwplaatsen waar werken worden uitgevoerd onder die grens is een EARS principieel niet verplicht. Individuele werkgevers kunnen op dergelijke bouwplaatsen toch vrijwillig gebruik maken van een EARS voor hun werknemers die op die bouwplaats tewerkgesteld zijn. In dergelijk geval hebben zij fiscaal recht op de gedeeltelijke vrijstelling van doorstorting van bedrijfsvoorheffing voor de bijkomende 50 overuren die op die bouwplaats gepresteerd worden in het kader van een geregistreerde aanwezigheid.
```

### fin-overtime-immovable-works-page p-135c8b9f9b35237a7197fc1c (context by lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3)

```text
Kan de werknemer die overuren presteert ook zelf aanspraak maken op een belastingvoordeel?
Aan de werknemer wordt inderdaad een belastingvermindering verleend voor de overuren waarvoor bij de werkgever de gedeeltelijke vrijstelling van doorstorting van bedrijfsvoorheffing geldt.
Die belastingvermindering wordt ook in de bedrijfsvoorheffing toegepast. Dat betekent dat een werknemer in principe netto meer zal ontvangen in de maand waarin hij het betreffende overwerk heeft gepresteerd omdat er voor die maand minder bedrijfsvoorheffing op zijn loon zal worden ingehouden.
Regels om de verschuldigde bedrijfsvoorheffing vast te stellen
```

### fin-overtime-immovable-works-page p-5d6b3b3716d71cb1b0d4a142 (context by lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3)

```text
Op welke bedrijfsvoorheffing mag de gedeeltelijke vrijstelling van doorstorting worden toegepast?
De gedeeltelijke vrijstelling van doorstorting mag worden toegepast op de bedrijfsvoorheffing die verschuldigd is op de belastbare bezoldigingen waarin de bezoldigingen zijn begrepen die betrekking hebben op het gepresteerde overwerk op voorwaarde dat die bedrijfsvoorheffing volledig op de bezoldigingen wordt ingehouden.
Het bedrag van de niet te storten bedrijfsvoorheffing moet dus niet worden beperkt tot de bedrijfsvoorheffing op de bezoldigingen die daadwerkelijk betrekking hebben op het door de werknemer gepresteerde overwerk, maar kan ook worden aangerekend op de andere (gewone) bezoldigingen van de werknemer die in dezelfde aangifte-bedrijfsvoorheffing is opgenomen.
```

### fin-overtime-immovable-works-page p-dceaefc2d5de6a0ee74fc554 (cited by lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3)

```text
Vanaf wanneer heeft een schuldenaar van de bedrijfsvoorheffing recht op de gedeeltelijke vrijstelling van doorstorting van bedrijfsvoorheffing voor de 50 bijkomende overuren bovenop de 130 eerste overuren?
Vanaf 1 april 2014 en vanaf het ogenblik dat de werkgever voor de betrokken bouwplaats een EARS gebruikt voor de periode waarin de 50 bijkomende overuren worden gepresteerd, kunnen de schuldenaars van de bedrijfsvoorheffing aanspraak maken op een gedeeltelijke vrijstelling van doorstorting van bedrijfsvoorheffing voor 50 bijkomende overuren bovenop de eerste 130 overuren.
Dit betekent dat geen enkele vrijstelling van doorstorting van bedrijfsvoorheffing kan worden verleend voor de overuren die boven de 130 eerste overuren worden gepresteerd indien deze werden gepresteerd in een periode voorafgaand aan het effectieve gebruik van een EARS door de betrokken werkgever voor de bouwplaatsen waar de overuren werden gepresteerd.
```

### personal-income-tax-reform-act-2026-07-15 p-d8667bfabf2ab633b8052b27 (context by lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3)

```text
Art. 47. In artikel 154bis van hetzelfde Wetboek, ingevoegd bij de wet van 3 juli 2005 en laatstelijk gewijzigd bij artikel 44 van deze wet, worden de volgende wijzigingen aangebracht:
1° het eerste lid wordt aangevuld met een streepje, luidende:
"- hetzij als uitzendkrachten tewerkgesteld zijn en ter beschikking worden gesteld van de in het eerste streepje bedoelde werkgevers.";
2° in het tweede lid worden de woorden "130 uren" telkens vervangen door de woorden "180 uren";
3° het derde lid wordt opgeheven;
4° het vierde lid, dat het derde lid wordt, wordt vervangen als volgt:
"Het in het tweede lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 280 uren voor de werknemers en de uitzendkrachten die respectievelijk tewerkgesteld zijn bij of ter beschikking gesteld zijn van werkgevers die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren en waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of `s nachts te werken, op voorwaarde dat die werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en in de mate dat die werknemers en uitzendkrachten daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd tijdens de overuren die voor die werkgevers worden gepresteerd. De Koning kan de nadere regels bepalen voor de toepassing van dit lid.";
5° in het vijfde lid, dat het vierde lid wordt, worden de woorden "130 uren" vervangen door de woorden "180 uren" en worden de woorden "voor de werknemers tewerkgesteld bij werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het paritair comité voor het hotelbedrijf" vervangen door de woorden "voor de werknemers en de uitzendkrachten die respectievelijk tewerkgesteld zijn bij of ter beschikking gesteld zijn van werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf".
```

### personal-income-tax-reform-act-2026-07-15 p-6e409bb31c9deec5af3084c8 (cited by lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3)

```text
Art. 48. In artikel 2751, van hetzelfde Wetboek, ingevoegd bij de wet van 3 juli 2005 en laatstelijk gewijzigd bij artikel 45 van deze wet, worden de volgende wijzigingen aangebracht:
1° in het zesde lid worden de woorden "eerste 130 uren" vervangen door de woorden "eerste 180 uren";
2° het zevende lid wordt opgeheven;
3° het achtste lid, dat het zevende lid wordt, wordt vervangen als volgt:
"Het in het zesde lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 280 uren overwerk:
- voor de werkgevers die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of `s nachts te werken, op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de werknemers die daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd;
- voor de ondernemingen die erkend zijn voor uitzendarbeid op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de uitzendkrachten die ter beschikking zijn gesteld van de in het eerste streepje bedoelde werkgevers en die daadwerkelijk de in het eerste streepje bedoelde wegenwerken of spoorwegwerken, hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd.";
4° in het negende lid, dat het achtste lid wordt, worden de woorden "maximum van 130 uren overwerk" vervangen door de woorden "maximum van 180 uren overwerk" en worden de woorden "of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het paritair comité voor het hotelbedrijf" vervangen door de woorden "en voor de ondernemingen die erkend zijn voor uitzendarbeid voor de uitzendkrachten die ter beschikking gesteld zijn aan de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf";
5° het tiende lid, dat het negende lid wordt, wordt aangevuld met de zin "De Koning kan eveneens de nadere modaliteiten bepalen voor de toepassing van het zevende lid."
```

### personal-income-tax-reform-act-2026-07-15 p-37e6893031054149d376ced9 (cited by lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3)

```text
Art. 49. Dit hoofdstuk heeft uitwerking op 1 januari 2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd.
TITEL 8. - BEZOLDIGINGEN VAN JONGE SPORTERS
```

### personal-income-tax-reform-act-2026-07-15 p-7a782c83d8bbe0f03aaf18e5 (context by lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3)

```text
Art. 50. In artikel 171, 4°, j), van hetzelfde Wetboek, ingevoegd bij de wet van 4 mei 2007 en laatstelijk gewijzigd bij de programmawet van 27 december 2021, worden de woorden "16 jaar" vervangen door de woorden "15 jaar".
```

### income-tax-code-art-275-1-historical p-b1ca695592cb0ae9d1e9a940 (context by lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3)

```text
Art. 2751, zesde lid, en zevende lid (opgeheven), en achtste lid, dat zevende lid wordt (vervangen), en negende lid, dat achtste lid wordt, en tiende lid, dat negende lid wordt, heeft uitwerking op 01.01.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd (art. 48 en 49, W 15.07.2026 - B.S. 29.07.2026; Numac: 2026005724)
De in het tweede lid omschreven werkgevers die bezoldigingen betalen of toekennen die betrekking hebben op door de werknemer gepresteerd overwerk, en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die bezoldigingen, worden ervan vrijgesteld een deel van de bedrijfsvoorheffing die verschuldigd is op de belastbare bezoldigingen waarin de bezoldigingen zijn begrepen die betrekking hebben op door de werknemer gepresteerd overwerk dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een wettelijke overwerktoeslag, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen wordt ingehouden.
De bepalingen van dit artikel zijn van toepassing op:
- werkgevers onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités wat de werknemers betreft die zijn onderworpen aan de arbeidswet van 16 maart 1971 en die vallen onder categorie 1 zoals bedoeld in artikel 330 van de programmawet van 24 december 2002;
- de ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van in het eerste streepje bedoelde ondernemingen voorzover de uitzendkrachten worden tewerkgesteld in de functie van een werknemer van categorie 1 en voorzover zij overwerk presteren;
- de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus en de naamloze vennootschap van publiek recht bpost;
- de naamloze vennootschap van publiek recht HR Rail met uitzondering van het door haar ter beschikking gesteld personeel aan de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel in het kader van hun activiteiten van openbare dienstverlening.
De niet te storten bedrijfsvoorheffing bedraagt 24,75 % van het bruto bedrag van de bezoldigingen dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het derde lid bedoelde percentage verhogen tot maximaal:
- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een wetsontwerp indienen tot bekrachtiging van de in uitvoering van het vorige lid genomen besluiten. Deze besluiten worden geacht geen uitwerking te hebben gehad indien ze niet bij wet zijn bekrachtigd binnen de 12 maanden na de datum van hun bekendmaking in het Belgisch Staatsblad.
De vrijstelling geldt per jaar en per werknemer slechts voor de eerste 180 uren die hij als overwerk presteert.
(...)
Het in het zesde lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 280 uren overwerk:
- voor de werkgevers die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de werknemers die daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd;
- voor de ondernemingen die erkend zijn voor uitzendarbeid op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de uitzendkrachten die ter beschikking zijn gesteld van de in het eerste streepje bedoelde werkgevers en die daadwerkelijk de in het eerste streepje bedoelde wegenwerken of spoorwegwerken, hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd.
Het in het zesde lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 360 uren voor de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf en voor de ondernemingen die erkend zijn voor uitzendarbeid voor de uitzendkrachten die ter beschikking gesteld zijn aan de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf.
Om de in het eerste lid bedoelde vrijstelling van storting van de bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers in hoofde van wie de vrijstelling wordt gevraagd overwerk hebben gepresteerd dat overeenkomstig het eerste lid recht geeft op een wettelijke overwerktoeslag tijdens de periode waarop die aangifte betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs. De Koning kan eveneens de nadere modaliteiten bepalen voor de toepassing van het zevende lid.
De vrijstelling van doorstorting van de bedrijfsvoorheffing is niet van toepassing op het overwerk dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 30°.
```

### income-tax-code-art-275-1-historical p-0550529dd339d4094583f07d (cited by lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3; excerpt; retrieve the complete passage with source.passages)

```text
[... 1743 characters before]
iek recht Proximus en de naamloze vennootschap van publiek recht bpost;
- de naamloze vennootschap van publiek recht HR Rail met uitzondering van het door haar ter beschikking gesteld personeel aan de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel in het kader van hun activiteiten van openbare dienstverlening.
De niet te storten bedrijfsvoorheffing bedraagt 24,75 % van het bruto bedrag van de bezoldigingen dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het derde lid bedoelde percentage verhogen tot maximaal:
- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een wetsontwerp indienen tot bekrachtiging van de in uitvoering van het vorige lid genomen besluiten. Deze besluiten worden geacht geen uitwerking te hebben gehad indien ze niet bij wet zijn bekrachtigd binnen de 12 maanden na de datum van hun bekendmaking in het Belgisch Staatsblad.
De vrijstelling geldt per jaar en per werknemer slechts voor de eerste 130 uren die hij als overwerk presteert.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de bezoldigingen die vanaf 1 januari 2019 tot en met 31 december 2020 en vanaf 1 januari 2022 tot en met 31 december 2025 worden betaald of toegekend. Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt eveneens opgetrokken tot 180 uren voor de bezoldigingen die in 2021 worden betaald of toegekend voor zover dat die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 juli 2021 tot en met 31 december 2021 (...). Om te bepalen of het om de eerste 180 uren gaat die als overwerk worden gepresteerd in 2021, worden voor de uren overwerk gepresteerd in de periode van 1 januari 2021 tot 30 juni 2021 voor maximum 130 uren in rekening gebracht.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot:
- 180 uren voor de werkgevers die werken in onroerende staat verrichten op voorwaarde dat deze werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem;
- 280 uren voor de werkgevers die hoofdzakelijk wegenwerken uitvoeren, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken en voor wie de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de werknemers die daadwerkelijk w
[... 1266 characters after]
```

### income-tax-code-art-275-1-historical p-328394a86a3ae9478b4af5b5 (context by lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3; excerpt; retrieve the complete passage with source.passages)

```text
Art. 2751, achtste lid (vervangen), treedt in werking op de eerste dag van de maand die volgt op de maand waarin de wet in het Belgisch Staatsblad wordt bekendgemaakt en is van toepassing op het overwerk dat vanaf die datum wordt gepresteerd (01.06.2024) (art. 66 en 67, W 12.05.2024 - B.S. 29.05.2024; Numac: 2024004641)
De in het tweede lid omschreven werkgevers die bezoldigingen betalen of toekennen die betrekking hebben op door de werknemer gepresteerd overwerk, en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die bezoldigingen, worden ervan vrijgesteld een deel van de bedrijfsvoorheffing die verschuldigd is op de belastbare bezoldigingen waarin de bezoldigingen zijn begrepen die betrekking hebben op door de werknemer gepresteerd overwerk dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een wettelijke overwerktoeslag, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen wordt ingehouden.
De bepalingen van dit artikel zijn van toepassing op:
- werkgevers onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités wat de werknemers betreft die zijn onderworpen aan de arbeidswet van 16 maart 1971 en die vallen onder categorie 1 zoals bedoeld in artikel 330 van de programmawet van 24 december 2002;
- de ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van in het eerste streepje bedoelde ondernemingen voorzover de uitzendkrachten worden tewerkgesteld in de functie van een werknemer van categorie 1 en voorzover zij overwerk presteren;
- de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus en de naamloze vennootschap van publiek recht bpost;
- de naamloze vennootschap van publiek recht HR Rail met uitzondering van het door haar ter beschikking gesteld personeel aan de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel in het kader van hun activiteiten van openbare dienstverlening.
De niet te storten bedrijfsvoorheffing bedraagt 24,75 % van het bruto bedrag van de bezoldigingen dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het derde lid bedoelde percentage verhogen tot maximaal:
- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een wetsontwerp indienen tot bekrachtiging van de in uitvoering van het vorige lid genomen besluiten. Deze besluiten worden geacht geen uitwerking te hebben gehad indien ze niet bij wet zijn bekrachtigd binnen de 12 maanden na de datum van hun bekendmaking in het Belgisch Staatsblad.
De vrijstelling geldt per jaar en per werknemer slechts voor de eerste 130 uren die hij als overwerk presteert.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de bezoldigingen die vanaf 1 januari 2019 tot en met 31 december 2020 en vanaf 1 januari 2022 tot en met 31 december 2024 worden betaald of toegekend. Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt eveneens opgetrokken tot 180 uren voor de bezoldigingen die in 2021 worden betaald of toegekend voor zover dat die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 juli 2021 tot en met 31 december 2021 en voor de bezoldigingen die in 2025 worden betaald of toegekend, voor zover dat zowel het basiscontingent van 130 uren als die bijkomende 50 uren overwerk in de periode van 1 januari 2025 tot en met 30 juni 2025 worden gepresteerd. Om te bepalen of het om de eerste 180 uren gaat die als overwerk worden gepresteerd in 2021, worden voor de uren overwerk gepresteerd in de periode van 1 januari 2021 tot 30 juni 2021 voor maximum 130 uren in rekening gebracht.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot:
- 180 uren voor de werkgevers die werken in onroerende staat verrichten op voorwaarde dat deze werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem;
- 280 uren voor de werkgevers die hoofdzakelijk wegenwerken uitvoeren, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken en voor wie de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de werknemers die daadwerkelijk wegenwerken of spoorwegwerken waarvoor de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken, hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd De Koning kan de nadere modaliteiten bepalen voor de toepassing van dit streepje.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 360 uren voor de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het paritair comité voor het hotelbedrijf.
Om de in het eerste lid bedoelde vrijstelling van storting van de bedr
[... 614 more characters]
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

### employment-contracts-act-1978 p-8be670a9a4bfd16086a6af7f (context by lk-c864a32d-4bb8-4d51-abe8-40c7b63222b1)

```text
Art. 49.[2 � 1.]2 In geval van technische stoornis in de onderneming wordt de uitvoering van de overeenkomst geschorst. Tijdens een periode van zeven dagen te rekenen vanaf de datum van deze technische stoornis, behoudt de werkman zijn recht op het normale loon.
De arbeidsdag die onderbroken werd wegens deze technische stoornis en die aan de werkman betaald wordt ingevolge het bepaalde in artikel 27, moet beschouwd worden als de eerste dag van de periode van zeven dagen.
De werkman verliest zijn recht op het bij het eerste lid vastgestelde loon, wanneer hij weigert elk vervangingswerk te aanvaarden dat overeenstemt met zijn lichamelijke en verstandelijke geschiktheden en verenigbaar is met zijn beroepskwalificatie. Nochtans is die weigering op zichzelf geen dringende reden die de be�indiging van de overeenkomst rechtvaardigt.
(([1 Uiterlijk de eerste werkdag na de dag van de technische stoornis deelt de werkgever op elektronische wijze, overeenkomstig de nadere regelen die door de Koning worden bepaald, het volgende mee aan de Rijksdienst voor Arbeidsvoorziening :
1� de datum en de aard van de technische stoornis;
2� de datum van het begin van de schorsing van de uitvoering van de arbeidsovereenkomst.
Binnen zes dagen na de dag van de technische stoornis deelt de werkgever op elektronische wijze, overeenkomstig de nadere regelen die door de Koning worden bepaald, aan de Rijksdienst voor Arbeidsvoorziening een lijst mee met de naam, de voornamen en het identificatienummer van de sociale zekerheid van de werklieden van wie de arbeidsovereenkomst in haar uitvoering is geschorst.]1
De directeur van het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is betekent, binnen de door de Koning vastgestelde voorwaarden en nadere regelen, zijn weigering tot erkenning van de ingeroepen omstandigheden die een technische stoornis vormen in de zin van deze wet.) <W 2001-12-30/30, art. 69, 050; Inwerkingtreding : 18-11-2002>
In dat geval blijft het loon van de werknemer ten laste van de werkgever voor de volledige duur van de schorsing van de uitvoering van de arbeidsovereenkomst.) <W 1992-06-26/30, art. 97, 028; Inwerkingtreding : 10-07-1992>
(De werkgever die zich niet gedraagt naar de bepalingen van het vierde en het vijfde lid betreffende de formaliteiten van mededeling of die er zich te laat naar gedraagt, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zes dagen die aanvangt de eerste dag van het werkloos stellen.) <W 1992-06-26/30, art. 97, 028; Inwerkingtreding : 10-07-1992>
Uiterlijk de vierde dag die de datum van de technische stoornis volgt, deelt de werkgever aan de ondernemingsraad of, bij onstentenis van een ondernemingsraad aan de vakbondsafvaardiging de aard van de technische stoornis mee die deze periode van werkloosheid rechtvaardigt.) <KB254 1983-12-31/49, art. 1, 007>
[1 De Koning bepaalt de voorwaarden waaronder de elektronische mededeling, bedoeld in het vierde en het vijfde lid, vervangen kan worden door een mededeling bij een ter post aangetekende brief die verzonden wordt aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]1
[2 � 2. De werkgever is eveneens verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regels betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief of door een faxbericht verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.
[3 De werkgever duidt in deze mededeling aan of hij al dan niet over een opleidingsplan bedoeld in artikel 51ter beschikt.]3
De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing van artikel 50, derde lid, of artikel 51, � 3quater, eerste lid.
Als de werkgever zich niet naar de bepalingen van het eerste lid gedraagt of er zich te laat naar gedraagt, zijn de bepalingen van � 1, zevende lid, van toepassing.]2
----------
(1)<W 2011-07-04/03, art. 5, 073; Inwerkingtreding : 01-10-2011>
(2)<W 2012-06-22/02, art. 10, 076; Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1�)>
(3)<W 2012-12-27/06, art. 45, 077; Inwerkingtreding : onbepaald >
```

### employment-contracts-act-1978 p-14098c14dd502a9c0e98ccc2 (cited by lk-c864a32d-4bb8-4d51-abe8-40c7b63222b1)

```text
Art. 50.Het slechte weder schorst de uitvoering van de overeenkomst, voor zover het werk onmogelijk wordt en op voorwaarde dat de werkman werd verwittigd dat hij zich niet moet aanbieden.
(Voor de toepassing van dit artikel kan de Koning, na advies van het Beheerscomit� van het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers, opgericht bij artikel [4 27 van de wet van 26 juni 2002 betreffende de sluiting van ondernemingen]4, en van de Nationale Arbeidsraad, bepalen wat moet worden verstaan onder het slechte weer dat het werk onmogelijk maakt.) <W 1992-06-26/30, art. 98, 028; Inwerkingtreding : 10-07-1992>
([1 De werkgever is verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mede te delen aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regelen betreffende het bewijs van het slechte weder en betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief of door een faxbericht verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]1
[3 De werkgever duidt in deze mededeling aan of hij al dan niet over een opleidingsplan bedoeld in artikel 51ter beschikt.]3
De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing [2 van artikel 49, � 2, eerste lid, of]2 van artikel 51, � 3quater, eerste lid.) <W 1999-03-26/30, art. 124, 042; Inwerkingtreding : 01-01-1999>
Maakt het weder het werk opnieuw mogelijk, dan moet de werkman verwittigd worden dat het werk wordt hervat.
[5 ...]5
(De werkgever die zich niet gedraagt naar de bepalingen van het derde lid is verplicht aan de werkman zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst ingevolge het eerste lid werkelijk geschorst is. Leeft de werkgever de in het derde lid bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling. Voor de toepassing van dit lid bepaalt de Koning wat dient te worden verstaan onder normaal loon.) <W 1999-03-26/30, art. 124, 042; Inwerkingtreding : 01-01-1999>
----------
(1)<W 2011-07-04/03, art. 6, 073; Inwerkingtreding : 01-10-2011>
(2)<W 2012-06-22/02, art. 11, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1�)>
(3)<W 2012-12-27/06, art. 46, 077; Inwerkingtreding : onbepaald >
(4)<W 2013-12-26/08, art. 17, 080; Inwerkingtreding : 01-01-2014>
(5)<W 2013-12-26/08, art. 29, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-00f7f97073566f20f03da580 (context by lk-c864a32d-4bb8-4d51-abe8-40c7b63222b1)

```text
Art. 51.� 1. (Op advies van het paritair comit� of van de Nationale Arbeidsraad, kan de Koning de voorwaarden bepalen waaronder bij gebrek aan werk wegens economische oorzaken, de uitvoering van de overeenkomst geheel wordt geschorst of een regeling van gedeeltelijke arbeid wordt ingevoerd.
Het koninklijk besluit vermeldt :
1� de wijze waarop en de termijn waarbinnen de nieuwe arbeidsregeling wordt ter kennis gebracht;
2� de duur van de nieuwe regeling;
3� het maximum aantal werkloosheidsdagen.
[2 Mededeling van de aanplakking of van de individuele kennisgeving moet de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever op elektronische wijze worden meegedeeld aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regelen betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief, verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]2.
De Koning kan, na advies van het Beheerscomit� van het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers en de Nationale Arbeidsraad, de minimale termijn bepalen waarbinnen de nieuwe arbeidsregeling wordt ter kennis gebracht.
[2 De in het tweede lid, 1�, bedoelde kennisgeving en de in het derde lid bedoelde mededeling vermelden :
1� de datum waarop de volledige schorsing van de uitvoering van de overeenkomst of de regeling van gedeeltelijke arbeid zal ingaan en de datum waarop die schorsing of die regeling een einde zal nemen;
2� de data waarop de werklieden werkloos zullen zijn. De in het derde lid bedoelde mededeling aan de Rijksdienst voor Arbeidsvoorziening bevat evenwel slechts de voorziene regeling inzake schorsing van de uitvoering van de arbeidsovereenkomst.]2
[2 De in het derde lid bedoelde mededeling vermeldt daarenboven :
1� de economische redenen die de volledige schorsing van de uitvoering van de overeenkomst of het instellen van een regeling van gedeeltelijke arbeid rechtvaardigen;
2� hetzij de naam, de voornamen en het identificatienummer van de sociale zekerheid van de werkloos gestelde werklieden, hetzij de afdeling(en) van de onderneming waar de arbeid wordt geschorst;]2) <W 2001-12-30/30, art. 71, 050; Inwerkingtreding : 18-11-2002>
[6 3� De verbintenis van de werkgever om de bepalingen van artikel 30quinquies, tweede lid, na te leven.]6
� 2. Bij ontstentenis van de bij � 1 getroffen regeling kan bij gebrek aan werk wegens economische oorzaken de uitvoering van de overeenkomst ten hoogste vier weken geheel worden geschorst of kan een regeling van gedeeltelijke arbeid worden ingevoerd. Wanneer de volledige schorsing van de uitvoering van de overeenkomst de maximumduur van vier weken heeft bereikt, moet de werkgever gedurende een volledige arbeidsweek de regeling van volledige arbeid opnieuw invoeren, alvorens een nieuwe volledige schorsing of een regeling van gedeeltelijke arbeid kan ingaan.
Van de in het eerste lid geboden mogelijkheid mag enkel gebruik worden gemaakt, mits kennisgeving wordt gedaan door aanplakking op een goed zichtbare plaats in de lokalen van de onderneming, ten minste zeven dagen vooraf, de dag van aanplakking niet inbegrepen.
[2 De kennisgeving moet vermelden :
1� hetzij de naam, de voornamen en het identificatienummer van de sociale zekerheid van de werkloos gestelde werklieden, hetzij de afdeling(en) van de onderneming waar de arbeid wordt geschorst;
2� het aantal werkloosheidsdagen en de data waarop elke werkman werkloos zal zijn; de in het vijfde lid bedoelde mededeling aan de Rijksdienst voor Arbeidsvoorziening bevat evenwel slechts de voorziene regeling inzake schorsing van de uitvoering van de arbeidsovereenkomst;
3� de datum waarop de volledige schorsing van de uitvoering van de overeenkomst of de regeling van gedeeltelijke arbeid zal ingaan, en de datum waarop die schorsing of die regeling een einde zal nemen;]2
```

### employment-contracts-act-1978 p-1b253d1764db47c90e70bbce (context by lk-c864a32d-4bb8-4d51-abe8-40c7b63222b1)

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

### employment-contracts-act-1978 p-1480a7883b2375ca735b67a7 (cited by lk-c864a32d-4bb8-4d51-abe8-40c7b63222b1)

```text
Art. 51bis. <KB225 1983-12-07/32, art. 16, 005> De uitvoering van de arbeidsovereenkomst kan bij toepassing van de artikelen 49, 50 en 51 maar worden geschorst, wanneer de werknemer al zijn volledige dagen inhaalrust waarop hij recht heeft ingevolge de artikelen 16 en 26bis van de Arbeidswet van 16 maart 1971 (, de artikelen 7, � 3 en 8, � 3 van de wet van 14 december 2000 tot vaststelling van sommige aspecten van de organisatie van de arbeidstijd in de openbare sector) en artikel 11 van de wet van 4 januari 1974 betreffende de feestdagen reeds heeft toegekend gekregen. <W 2003-04-22/40, art. 3, 056; Inwerkingtreding : 13-05-2003>
(De in het eerste lid bedoelde schorsing moet eveneens worden verdaagd zolang, in geval van toepassing van artikel 20bis van de arbeidswet van 16 maart 1971, de prestaties van de werknemer de gemiddelde wekelijkse arbeidsduur over de periode die de schorsing van de uitvoering van de arbeidsovereenkomst voorafgaat, overschrijden.
De werkgever mag volledige rustdagen toekennen om deze gemiddelde wekelijkse arbeidsduur na te leven.) <W 1985-01-22/30, art. 61, 009>
```

### employment-contracts-act-1978 p-107ace6e3c66c1f716109fd1 (context by lk-c864a32d-4bb8-4d51-abe8-40c7b63222b1)

```text
Art. 46bis. <W 1985-07-17/41, art. 8, 010> De bepalingen van dit hoofdstuk zijn ook toepasselijk op de andere minderjarige werknemers dan die welke in deze wet beoogd zijn.
TITEL II. _ DE ARBEIDSOVEREENKOMST VOOR WERKLIEDEN.
HOOFDSTUK I. _ Algemene bepalingen.
```

### employment-contracts-act-1978 p-c07aba28dc0d33e9d4439f3f (cited by lk-c864a32d-4bb8-4d51-abe8-40c7b63222b1)

```text
Art. 47. De bepalingen van deze titel gelden voor de arbeidsovereenkomst voor werklieden.
```

### employment-contracts-act-1978 p-93573d772f2e6fac88e0339b (context by lk-c864a32d-4bb8-4d51-abe8-40c7b63222b1)

```text
Art. 48.
<Opgeheven bij W 2013-12-26/08, art. 28, 080; Inwerkingtreding : 01-01-2014>
HOOFDSTUK II. _ Loonregeling bij schorsing van de uitvoering van de overeenkomst.
```

### employment-contracts-act-1978 p-13de1ec00a8c82ac093a302b (cited by lk-c864a32d-4bb8-4d51-abe8-40c7b63222b1)

```text
Artikel 1.Deze wet regelt de arbeidsovereenkomsten voor werklieden, bedienden, handelsvertegenwoordigers en dienstboden.
Zij is ook van toepassing op de bij het eerste lid bedoelde werknemers, tewerkgesteld door het Rijk, de provincies, de agglomeraties, de federaties van gemeenten, de gemeenten, de openbare instellingen welke eronder ressorteren, de instellingen van openbaar nut en de door het Rijk gesubsidieerde inrichtingen van het vrij onderwijs, en wier toestand niet statutair geregeld is.
[2 Zij is niet van toepassing op de personen die onder de toepassing vallen van de wet van 24 december 2020 betreffende het verenigingswerk, voor zover is voldaan aan de voorwaarden van artikel 42 van voormelde wet.]2
----------
(1)<W 2018-07-18/03, art. 28, 088; Inwerkingtreding : 20-02-2018>
(2)<W 2020-12-24/08, art. 44, 099; Inwerkingtreding : 01-01-2021>
```

### employment-contracts-act-1978 p-48eab8d35c32d2956da2dc21 (context by lk-c864a32d-4bb8-4d51-abe8-40c7b63222b1)

```text
Tekst
TITEL I. _ DE ARBEIDSOVEREENKOMST IN HET ALGEMEEN.
HOOFDSTUK I. _ Algemene bepalingen.
```

### rva-infoblad-e29-construction-bad-weather p-5ee73e4e6a6b4cb7f9a309bb (context by lk-c864a32d-4bb8-4d51-abe8-40c7b63222b1)

```text
Welke werknemers?
Tijdelijke werkloosheid wegens slecht weer kan worden toegepast op:
arbeiders;
uitzendkrachten (aangeworven ter vervanging van arbeiders die arbeidsongeschikt zijn of als gevolg van een tijdelijke verhoging van de werklast);
leerlingen-arbeiders die een alternerende opleiding volgen (volgens artikel 1bis van het KB van 28.11.1969 tot uitvoering van de wet van 27.06.1969 tot herziening van de besluitwet van 28.12.1944 betreffende de maatschappelijke zekerheid der arbeiders). Het gaat dan over leerlingen met een overeenkomst van alternerende opleiding in de Vlaamse Gemeenschap en met een alternerende overeenkomst in de Franse Gemeenschap.
Studenten kunnen niet tijdelijk werkloos worden gesteld zolang ze studies met volledig leerplan volgen (behalve tijdens de maanden juli, augustus en september die volgen op het einde van hun studies, als ze nog verbonden zijn door een studentenovereenkomst).
```

### rva-infoblad-e29-construction-bad-weather p-b4db2647c73d9e8a612fd5f7 (cited by lk-c864a32d-4bb8-4d51-abe8-40c7b63222b1)

```text
Wanneer kunt u een beroep doen op tijdelijke werkloosheid?
Wanneer de arbeiders door slecht weer niet meer kunnen werken, kunt u hen tijdelijk werkloos stellen wegens slecht weer, op voorwaarde dat u de nodige formaliteiten naleeft.
Onder slecht weer worden de weersomstandigheden verstaan waarvan u in uw mededeling aan de RVA aantoont dat ze, gezien de aard van het werk, de uitvoering onmogelijk maken.
Voorbeelden:
Vorst of hevige regenval, waardoor metselwerken of ruwbouwwerken onmogelijk worden.
Er moet een rechtstreeks oorzakelijk verband bestaan tussen het slechte weer en de werken die worden uitgevoerd.
Wanneer slecht weer een indirecte oorzaak is waardoor er niet kan worden gewerkt, kunt u eventueel een andere vorm van tijdelijke werkloosheid aanvragen, zoals overmacht.
Voorbeeld:
Als door het slechte weer bepaalde grondstoffen niet tijdig kunnen worden geleverd, kunnen de arbeiders die daardoor zonder werk vallen, tijdelijk werkloos gesteld worden wegens overmacht.
```

### rva-infoblad-e29-construction-bad-weather p-47f8b176d38b7634e7e44e4f (context by lk-c864a32d-4bb8-4d51-abe8-40c7b63222b1)

```text
In welke gevallen heeft de werknemer recht op loon?
De werknemer heeft recht op het gewone loon als die het werk heeft kunnen aanvatten, maar in de loop van de dag moest stopzetten door het slechte weer.
Voor de niet-gepresteerde uren mag u een verminderd loon betalen.
De werknemer mag die dag niet meer tijdelijk werkloos worden gesteld wegens slecht weer.
De arbeider heeft daarentegen geen recht op loon wanneer die bij aankomst op de werf vaststelt dat die door het slechte weer niet kan werken.
De werknemer hoeft die dag niet aan te geven als arbeidsdag op de controlekaart eC3.2. U kunt de werknemer voor die dag nog tijdelijk werkloos stellen wegens slecht weer.
De mobiliteitspremie die de werknemer eventueel nog kan krijgen voor die dag wordt niet als loon beschouwd en mag worden gecumuleerd met uitkeringen tijdelijke werkloosheid.
Die specifieke regeling bestaat enkel voor de werknemers uit de bouwsector.
```

### association-work-act-2020-12-24 p-3945f685b62929a9bd8a72cf (context by lk-c864a32d-4bb8-4d51-abe8-40c7b63222b1)

```text
Art. 71. De regelgeving in deze wet valt onder de toepassing van de de-minimissteun zoals vervat in Verordening (EU) 1407/2013 van de Europese Commissie van 18 december 2013 betreffende de toepassing van de artikelen 107 en 108 van het verdrag betreffende de werking van de Europese Unie op de-minimissteun en de eventuele latere wijzigingen van deze verordening.
De toekenning van de regeling als bedoeld in deze wet is verbonden aan de voorwaarde dat de organisatie de verbintenis aangaat dat ze het plafond vermeld in de Verordening (EU) 1407/2013 van de Commissie van 18 december 2013 betreffende de toepassing van de artikelen 107 en 108 van het verdrag betreffende de werking van de Europese Unie op de de-minimissteun, niet zal overschrijden.
```

### association-work-act-2020-12-24 p-e54550060ba14eee90adb94c (cited by lk-c864a32d-4bb8-4d51-abe8-40c7b63222b1)

```text
Art. 72.Deze wet treedt in werking op 1 januari 2021 en treedt buiten werking op 31 december 2021.
[1 In afwijking van het eerste lid, treden de artikelen 60 tot 66 in werking op 1 januari 2021 en zijn ze]1 van toepassing op de vanaf 1 januari 2021 behaalde of verkregen inkomsten.
[1 In afwijking van het eerste lid, treden de artikelen 67 en 68 in werking op 1 januari 2021.]1
In afwijking van het eerste en tweede lid :
- heeft artikel 64, 1°, uitwerking op de vanaf 1 juli 2016 betaalde of toegekende inkomsten;
- heeft artikel 64, 2°, uitwerking op de inkomsten die zijn verkregen of behaald vanaf 1 januari 2018.
----------
(1)<W 2022-01-21/03, art. 128, 003; Inwerkingtreding : 28-01-2022>
```

### association-work-act-2020-12-24 p-dfb0d78a200c88573eedf6fe (context by lk-c864a32d-4bb8-4d51-abe8-40c7b63222b1)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 55-1433. Integraal Verslag : 17 december 2020.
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

### employment-contracts-act-1978 p-32c9c58e199dddc19d845599 (cited by lk-d1d917fc-3001-4f3d-a944-fd0f66d54f2a)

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

### employment-contracts-act-1978 p-9a274f2adab4901f1697823c (context by lk-d1d917fc-3001-4f3d-a944-fd0f66d54f2a)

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

### employment-contracts-act-1978 p-9a819e40f529c201ac6f7242 (context by lk-d79e60a6-03ac-4260-92d3-dea8e7652dbf)

```text
Art. 36bis. <ingevoegd bij W 1991-06-12/30, art. 112, Inwerkingtreding : onbepaald , uiterlijk op 09-07-1992> Nietig zijn alle bedingen van de arbeidsovereenkomst waarbij de werkgever ertoe wordt gemachtigd de arbeidsovereenkomst zonder opzegging of v��r het verstrijken van de termijn te be�indigen wanneer beslag gelegd is op het loon van de werknemer ten gevolge van een kredietovereenkomst bepaald door de wet van 12 juni 1991 op het consumentenkrediet.
```

### employment-contracts-act-1978 p-585a254d135010a63e42cefa (cited by lk-d79e60a6-03ac-4260-92d3-dea8e7652dbf)

```text
Art. 37.(� 1.) Is de overeenkomst voor onbepaalde tijd gesloten, dan heeft ieder der partijen het recht om die te be�indigen door opzegging aan de andere.
(Op straffe van nietigheid dient de kennisgeving van de opzegging het begin en de duur van de opzeggingstermijn te vermelden.
Indien de opzegging uitgaat van de werknemer, geschiedt de kennisgeving van de opzegging, op straffe van nietigheid, door afgifte aan de werkgever van een geschrift. De handtekening van de werkgever op het duplicaat van dit geschrift geldt enkel als bericht van ontvangst van de kennisgeving. De kennisgeving kan ook geschieden hetzij bij een ter post aangetekende brief die uitwerking heeft de derde werkdag na de datum van verzending, hetzij bij gerechtsdeurwaardersexploot.
Indien de opzegging uitgaat van de werkgever, kan de kennisgeving van de opzegging, op straffe van nietigheid enkel geschieden hetzij bij een ter post aangetekende brief die uitwerking heeft de derde werkdag na de datum van verzending, hetzij bij gerechtsdeurwaardersexploot, met dien verstande dat de werknemer die nietigheid niet kan dekken en dat ze door de rechter van ambtswege wordt vastgesteld.) <W 1987-11-07/30, art. 73, 015; Inwerkingtreding : 01-01-1988>
[1 In afwijking van het vorige lid kan in de ondernemingen die onder het Paritair Comit� voor de binnenscheepvaart ressorteren de kennisgeving van de opzegging door de werkgever evenwel ook geschieden door afgifte aan de werknemer van een geschrift. De handtekening van de werknemer op het duplicaat van dit geschrift geldt enkel als bericht van ontvangst van de kennisgeving.]1
(� 2. Is de overeenkomst voor bepaalde tijd gesloten in het kader van wedertewerkstellingsprogramma's, bedoeld in artikel 6, � 1, IX, 2�, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen, dan heeft de werknemer het recht om die op te zeggen. De vermeldingen die in die opzegging moeten voorkomen en de kennisgevingsmodaliteiten ervan, zijn in overeenstemming met � 1.) <W 1991-07-20/31, art. 115, 025; Inwerkingtreding : 1991-09-01>
[2 � 3. Is de overeenkomst voor onbepaalde tijd gesloten in toepassing van artikel 17, � 1, eerste lid, 1� en 3� tot 7�, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en met naleving van alle voorwaarden bepaald in artikel 17 van voormeld koninklijk besluit van 28 november 1969 dan wordt de opzeggingstermijn in geval van opzegging door de werkgever of de werknemer bepaald in de overeenkomst en bedraagt deze minstens:
1� 14 dagen wat de werknemer betreft die minder dan zes maanden anci�nniteit telt;
2� een maand wat de werknemer betreft die minstens zes maanden anci�nniteit telt.
Van de opzeggingstermijnen bepaald in het eerste lid, 1� en 2�, kan worden afgeweken door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
� 4. Is de overeenkomst voor bepaalde tijd gesloten in toepassing van op artikel 17, � 1, eerste lid, 1� en 3� tot 7�, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en met naleving van alle voorwaarden bepaald in artikel 17 van voormeld koninklijk besluit van 28 november 1969 dan wordt de opzeggingstermijn in geval van opzegging door de werkgever of de werknemer bepaald in de overeenkomst en bedraagt deze minstens:
1� 14 dagen indien de overeenkomst is gesloten voor een duur van minder dan zes maanden;
2� een maand indien de overeenkomst is gesloten voor een duur van minstens zes maanden.
Van de opzeggingstermijnen bepaald in het eerste lid, 1� en 2�, kan worden afgeweken door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.]2
----------
(1)<W 2013-07-30/01, art. 6, 078; Inwerkingtreding : 11-08-2013>
(2)<W 2022-03-17/11, art. 4, 102; Inwerkingtreding : 01-01-2022>
```

### employment-contracts-act-1978 p-b8f90bb5e16cc97e4971b681 (context by lk-d79e60a6-03ac-4260-92d3-dea8e7652dbf)

```text
Art. 37/1.[1 De bij artikel 37 bepaalde opzeggingstermijn gaat in de maandag volgend op de week waarin de opzeggingstermijn ter kennis werd gegeven.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 2, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-b5b566e37a26b625bfd37818 (context by lk-de593022-dac8-4286-97ca-44c8d7b64efb)

```text
[3 20� de duur en de nadere regels betreffende de proeftijd.]3
Wanneer de in de nummers 12� tot 19� bedoelde vermeldingen voorkomen in het arbeidsreglement, volstaat het in het in artikel 123 bedoelde geschrift uitdrukkelijk daarnaar te verwijzen.) <W 1995-03-21/32, art. 1, 034; Inwerkingtreding : 01-05-1995>
----------
(1)<W 2013-12-26/08, art. 21, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2013-12-26/08, art. 59, 080; Inwerkingtreding : 01-01-2014>
(3)<W 2022-10-07/09, art. 10, 105; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978 p-07d92cd5d30ad2ceba99e8f4 (cited by lk-de593022-dac8-4286-97ca-44c8d7b64efb)

```text
Art. 125. (Een afschrift van de in artikel 123 bedoelde overeenkomst wordt binnen zeven dagen, volgend op het begin van de uitvoering van de overeenkomst, door de werkgever meegedeeld aan de door de Koning aangewezen ambtenaar, samen met het afschrift van het bewijsschrift van ontvangst door de student van het arbeidsreglement bedoeld in artikel 15 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.) <W 1995-03-21/32, art. 2, 034; Inwerkingtreding : 01-05-1995>
Na advies van het bevoegde paritair comit� kan de Koning bijzondere modaliteiten vaststellen voor de mededeling van het afschrift van de overeenkomst.
(De werkgever die de gegevens zoals door de Koning bepaald krachtens artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, heeft medegedeeld aan de instelling, die belast is met de inning van de sociale zekerheidsbijdragen, overeenkomstig de door de Koning bepaalde nadere regelen, is vrijgesteld van de verplichting tot het meedelen aan de overeenkomstig het eerste lid door de Koning aangewezen ambtenaar van de afschriften bedoeld in hetzelfde lid.) <W 2002-02-21/39, art. 2, 051; Inwerkingtreding : 01-10-2001>
```

### employment-contracts-act-1978 p-de9dc74577365114457ab1a0 (cited by lk-de593022-dac8-4286-97ca-44c8d7b64efb)

```text
Art. 126. <W 1995-03-21/32, art. 3, 034; Inwerkingtreding : 01-05-1995> (Wanneer er geen geschrift is overeenkomstig de bepalingen van de artikelen 123 en 124, of geen mededeling van de gegevens zoals door de Koning bepaald krachtens artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, aan de instelling, die belast is met de inning van de sociale zekerheidsbijdragen, overeenkomstig de door de Koning bepaalde nadere regelen, dan kunnen de overeenkomsten voor een tewerkstelling welke bij deze wet is bedoeld, door de studenten te allen tijde worden be�indigd zonder naleving van een opzeggingstermijn en zonder vergoeding.) <W 2002-02-21/39, art. 4, 052; Inwerkingtreding : onbepaald >
Wanneer er geen geschrift is overeenkomstig de bepalingen van artikel 123, of wanneer in het opgestelde geschrift de vermeldingen ontbreken inzake de datum van het begin en van het einde van de uitvoering van de overeenkomst, het werkrooster of inzake de verwijzing naar het toepasselijke werkrooster in het arbeidsreglement, dan gelden voor de werkgever inzake deze overeenkomst dezelfde voorwaarden als voor de arbeidsovereenkomst voor onbepaalde tijd.
Het vorige lid is niet van toepassing wanneer de werkgever kan bewijzen dat het ontbreken van de vermelding van het werkrooster of van de verwijzing naar het toepasselijk werkrooster in het arbeidsreglement de student geen enkele schade berokkent.
```

### employment-contracts-act-1978 p-c275dc6a28bdc368696469ea (context by lk-de593022-dac8-4286-97ca-44c8d7b64efb)

```text
Art. 127.[1 De eerste drie arbeidsdagen worden als proeftijd beschouwd. Tot bij het verstrijken van die tijdsduur mag ieder van de partijen de overeenkomst be�indigen, zonder opzegging noch vergoeding.]1
[2 Wanneer een student via opeenvolgende arbeidsovereenkomsten voor tewerkstelling van studenten in dezelfde functie wordt tewerkgesteld, zijn opeenvolgende proefperiodes verboden.]2
----------
(1)<W 2013-12-26/08, art. 22, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2022-10-07/09, art. 25, 105; Inwerkingtreding : 10-11-2022>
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

