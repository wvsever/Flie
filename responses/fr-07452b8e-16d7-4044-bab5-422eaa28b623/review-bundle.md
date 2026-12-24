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
  "seconds": 13.1,
  "detail": "run by the remote factory executor at 5a72f4bb713551d65060a460020d11c81f8ea6be"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.6,
  "detail": "run by the remote factory executor at 5a72f4bb713551d65060a460020d11c81f8ea6be"
 }
]
```

## lk-034ea728-5bcc-4e8b-836b-9f943effe097

- inputSha256: `e63ec18c3714672ff2e907f75c2190edbac8233ec654d656edcc372e51b08230`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-051d7c6f27c4f5134aa12dda (context), labour-act-1971/p-d2468476d92d8240d8cc36be (cited), labour-act-1971/p-fdd7b7d5a130a168f1ee3102 (cited), labour-act-1971/p-68390c1a6cd21b2ae1e8f0d2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-034ea728-5bcc-4e8b-836b-9f943effe097","kind":"financial","title":"Labour Act art. 35, § 3: in the distribution and related sectors the premium for work between 23:00 and 06:00 is at least the hourly compensation of art. 2, § 1, of collective agreement no. 49","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"Het bedrag van de premie voor de arbeidsprestaties verricht tussen 23 uur en 6 uur in de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, bedraagt minimaal het bedrag van de financiële vergoeding per uur zoals bepaald in artikel 2, § 1, van de collectieve arbeidsovereenkomst nr. 49 van 21 mei 1991 betreffende de waarborg van een specifieke financiële vergoeding ten gunste van de werknemers die zijn tewerkgesteld in het kader van ploegenarbeid met nachtprestaties of andere vormen van arbeid met nachtprestaties."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"de ondernemingen die, cumulatief:"},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-fdd7b7d5a130a168f1ee3102","quote":"2° al naargelang het geval, een van de volgende activiteiten uitoefenen:"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-fdd7b7d5a130a168f1ee3102","quote":"a) bpost."},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-fdd7b7d5a130a168f1ee3102","quote":"(1)<W 2026-05-18/10, art. 12, 050; Inwerkingtreding : 01-06-2026>"}],"actor":{"text":"Employers in the distribution sector and related sectors, including e-commerce.","evidenceIds":["e1"]},"action":{"text":"Pay a premium for work between 23:00 and 06:00 of at least the hourly financial compensation set by art. 2, § 1, of collective labour agreement no. 49 of 21 May 1991.","evidenceIds":["e1"]},"conditions":[{"text":"The distribution sector and related sectors, including e-commerce, are the undertakings that cumulatively fall under one of the joint committees listed in § 5, 2° and carry on retail, wholesale, third-party logistics or e-commerce as defined there, and bpost.","evidenceIds":["e2","e3","e4"]}],"timing":[{"text":"In force from 1 June 2026 (Act of 18 May 2026, art. 12).","evidenceIds":["e5"]}],"quantities":[{"text":"Minimum: the hourly compensation of art. 2, § 1, of collective agreement no. 49; the amount is not stated in art. 35.","evidenceIds":["e1"]}],"limitations":["Research package rq-6c131cd231e8e49d1aa64435be367f3c. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","The construction joint committee (PC 124) is not among the listed joint committees; the joint subcommittee for electricians (installation and distribution) is. The committee and activities of the undertaking decide.","The King may change the definition of the distribution sector after an evaluation report or advice in 2027 (§ 6); no such decree is archived.","The current amount under collective agreement no. 49 was not read here and is UNKNOWN in this record.","Split on 23 December 2026 from lk-44888d9b-3f70-4bc1-8e53-dfbdb0a2e770; this record states only the minimum premium between 23:00 and 06:00 (art. 35, § 3).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-44888d9b-3f70-4bc1-8e53-dfbdb0a2e770","evidenceIds":["e1"],"note":"Atomic successor: the minimum premium between 23:00 and 06:00 (art. 35, § 3)."}]}
```

## lk-03c0d229-8028-4ecc-8fed-83acfc4b1190

- inputSha256: `6d40d671fd01043fa4413cafe67cdd60d96f9b1c75e0243389b899d428affaff`
- dependencyDigests: `{}`
- passages: joint-subcommittees-royal-decree-1985-03-13/p-bb3918a86ed5971323250df1 (context), joint-subcommittees-royal-decree-1985-03-13/p-9972530511d59e4ff1b0966e (cited), joint-subcommittees-royal-decree-1985-03-13/p-8965a4b8e62645e9a98440ca (context), joint-subcommittees-royal-decree-1985-03-13/p-e367f87c55232d5dc054bf74 (context), joint-subcommittees-royal-decree-1985-03-13/p-ce33cd4db86655bbf47faecd (cited), joint-subcommittees-royal-decree-1985-03-13/p-2021504232c8b42fe26d2d76 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-03c0d229-8028-4ecc-8fed-83acfc4b1190","kind":"definition","title":"Joint sub-committee for electricians (installation and distribution): manual workers of electrical installation firms not under PC 111 or PC 124","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-9972530511d59e4ff1b0966e","quote":"bevoegd voor de werknemers die hoofdzakelijk handarbeid verrichten en hun werkgevers."},{"id":"e2","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-9972530511d59e4ff1b0966e","quote":"met uitsluiting van die welke ressorteren onder het Paritair Comité voor de metaal-, machine- en elektrische bouw, het Paritair Comité voor het bouwbedrijf, het Paritair Comité voor het garagebedrijf, het Paritair Comité voor de warenhuizen of het Paritair Comité voor de grote kleinhandelszaken"},{"id":"e3","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-9972530511d59e4ff1b0966e","quote":"a) de uitsluitende of hoofdzakelijke uitvoering van elektrische en elektronische montage- en installatiewerken, ook op voertuigen en schepen, met huishoudelijke, commerciële, industriële of wetenschappelijke bestemming in de volgende voornaamste gebieden : verlichting, drijfkracht, verwarming, produktiematerieel, overbrenging en omvorming van stroom op lage, hoge en zeer hoge spanning, telefonie en signalisatie, explosiemotoren, radio, zwakstroom, telefonie en telegrafie;"},{"id":"e4","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-9972530511d59e4ff1b0966e","quote":"d) het plaatsen en/of het herstellen van geluids-, beeld-, signalisatie- en belichtingsinstallaties;"},{"id":"e5","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-9972530511d59e4ff1b0966e","quote":"e) de installatie van veiligheidsapparaten."},{"id":"e6","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-ce33cd4db86655bbf47faecd","quote":"Inwerkingtreding : 26 april 1985"},{"id":"e7","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-9972530511d59e4ff1b0966e","quote":"c) de radio- en teledistributie;"},{"id":"e8","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-9972530511d59e4ff1b0966e","quote":"b) de groothandel (met inbegrip van de import-export) of kleinhandel in elektrische en elektronische toestellen, zelfs indien zij die toestellen bewerken, afwerken, onderhouden, herstellen of plaatsen, uitgezonderd deze toestellen welke specifiek bestemd zijn voor al dan niet gemotoriseerde wegvoertuigen, de elektrische en de elektronische kantoormachines;"},{"id":"e9","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-9972530511d59e4ff1b0966e","quote":"Het paritair subcomité is niet bevoegd voor de ondernemingen gelijkgesteld met ondernemingen die voor rekening van derden uitsluitend logistieke activiteiten uitoefenen zoals bepaald in het bevoegdheidsgebied van het Paritair Comité voor het vervoer en de logistiek, behalve als deze activiteiten een onlosmakelijk onderdeel vormen van een handelsactiviteit."}],"actor":{"text":"Joint Sub-committee for electricians: installation and distribution (Paritair Subcomité voor de elektriciens : installatie en distributie).","evidenceIds":["e1"]},"action":{"text":"Is competent for manual workers and their employers in undertakings that mainly carry out, exclusively or mainly, electrical and electronic assembly and installation work (lighting, power, heating, current transmission at low to very high voltage, telephony, signalling and others), wholesale or retail of electrical and electronic appliances (except those specifically for road vehicles and electrical or electronic office machines), radio and cable distribution, fitting or repair of sound, image, signalling and lighting installations, and installation of security devices.","evidenceIds":["e1","e3","e4","e5","e7","e8"]},"exceptions":[{"text":"Excluded: undertakings under the joint committees for metal, machine and electrical construction, construction, garages, department stores or large retail; and undertakings assimilated to undertakings carrying out only logistics for third parties, unless those activities are an inseparable part of a trading activity.","evidenceIds":["e2","e9"]}],"timing":[{"text":"Decree in force 26 April 1985.","evidenceIds":["e6"]}],"limitations":["Research package rq-10b7fb97448270846311042ef37c0929; reading of the royal decree of 13 March 1985 setting up joint sub-committees for sectors related to metal, machine and electrical construction (Gazette 16 April 1985, numac 1985012194), Justel consolidated text updated to 13 December 2012.","Archived metadata: entry into force 26 April 1985; latest amendment shown in force 23 December 2012. Later changes not verified; current applicability is unverified. Sub-committee numbers (such as 149.01) do not appear in the text.","Joint-committee scope texts decide which committee's agreements bind an employer; Flie records the committee as the company's social secretariat gives it (ADR 0050) and decides none. Membership follows the undertaking's main activity and worker category, which this text alone cannot establish for a given company.","Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions.","Change 2026-12-10: e2 now quotes the whole list of excluded joint committees, e3 the whole of point a), and e8 (point b, wholesale and retail) and e9 (the logistics exclusion, inserted by the royal decree of 24 October 2012, in force 23 December 2012) were added; the exclusion text now states the exception for logistics that is an inseparable part of trade.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from joint-subcommittees-royal-decree-1985-03-13 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: wording about the record's editing history was shortened; no legal content changed."]}
```

## lk-084cef52-cd06-4d45-a845-96b61f7d4a94

- inputSha256: `068cd98d331ab4dd7b59b0216bdd0b1efe0d287e8ea2d71759a563ce3ad3b2cc`
- dependencyDigests: `{"lk-93f9a781-c4fd-4afe-a204-10c0b8a4ce01": "6059bc474f9873b4968d77d691b9d17301a98959cb64b59e34255d2f266659f5"}`
- passages: labour-act-1971/p-051d7c6f27c4f5134aa12dda (context), labour-act-1971/p-d2468476d92d8240d8cc36be (cited), labour-act-1971/p-fdd7b7d5a130a168f1ee3102 (cited), labour-act-1971/p-68390c1a6cd21b2ae1e8f0d2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-084cef52-cd06-4d45-a845-96b61f7d4a94","kind":"financial","title":"Labour Act art. 35, § 4: in the distribution and related sectors, workers who started before 1 June 2026 keep the premiums for work between 20:00 and 06:00 in force on 1 June 2026","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"Voor de werknemers die vóór 1 juni 2026 in dienst zijn getreden bij een werkgever in de distributiesector of in de aanverwante sectoren, met inbegrip van de elektronische handel, blijven de premies en voordelen voor de arbeidsprestaties verricht tussen 20 en 6 uur, zoals vastgesteld bij de conventionele of reglementaire bepalingen of bij het arbeidsreglement van kracht op 1 juni 2026, onverkort van toepassing."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"de ondernemingen die, cumulatief:"},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-fdd7b7d5a130a168f1ee3102","quote":"2° al naargelang het geval, een van de volgende activiteiten uitoefenen:"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-fdd7b7d5a130a168f1ee3102","quote":"a) bpost."},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-fdd7b7d5a130a168f1ee3102","quote":"(1)<W 2026-05-18/10, art. 12, 050; Inwerkingtreding : 01-06-2026>"}],"actor":{"text":"Employers in the distribution sector and related sectors, including e-commerce, and their workers who entered service before 1 June 2026.","evidenceIds":["e1"]},"action":{"text":"The premiums and benefits for work between 20:00 and 06:00, as set by agreements, regulations or the work rules in force on 1 June 2026, continue to apply in full.","evidenceIds":["e1"]},"conditions":[{"text":"The distribution sector and related sectors, including e-commerce, are the undertakings that cumulatively fall under one of the joint committees listed in § 5, 2° and carry on retail, wholesale, third-party logistics or e-commerce as defined there, and bpost.","evidenceIds":["e2","e3","e4"]}],"timing":[{"text":"In force from 1 June 2026 (Act of 18 May 2026, art. 12).","evidenceIds":["e5"]}],"limitations":["Research package rq-6c131cd231e8e49d1aa64435be367f3c. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","The construction joint committee (PC 124) is not among the listed joint committees; the joint subcommittee for electricians (installation and distribution) is. The committee and activities of the undertaking decide.","The King may change the definition of the distribution sector after an evaluation report or advice in 2027 (§ 6); no such decree is archived.","Split on 23 December 2026 from lk-44888d9b-3f70-4bc1-8e53-dfbdb0a2e770; this record states only existing premiums of workers who started before 1 June 2026 (art. 35, § 4, first sentence).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-44888d9b-3f70-4bc1-8e53-dfbdb0a2e770","evidenceIds":["e1"],"note":"Atomic successor: existing premiums of workers who started before 1 June 2026 (art. 35, § 4, first sentence)."},{"type":"DEPENDS_ON","target":"lk-93f9a781-c4fd-4afe-a204-10c0b8a4ce01","evidenceIds":["e1"],"note":"Uses the definition of the sector."}]}
```

## lk-09806f46-470f-4bb7-a006-ce4ceb6e07c5

- inputSha256: `5f78bdd8b6959b5925d4a575e277aabaef131443ef81e346b76d169f3556fff2`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-0eee8e198ce7f5e34d6a54a9 (context), labour-act-1971/p-1457fc4996abf1e76d9c1b92 (cited), labour-act-1971/p-fdb0b025ce4eb15762f41169 (context), labour-act-1971/p-aed6f064a130d2550d5d5ae8 (context), labour-act-1971/p-51ce779de9f4a93954cf8def (cited), labour-act-1971/p-e680b244339027f674172ea0 (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (context), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-09806f46-470f-4bb7-a006-ce4ceb6e07c5","kind":"financial","title":"Labour Act art. 29 §§ 1-2: overtime paid at least 50% above normal pay (100% on Sundays and public-holiday rest days); overtime is work above 9 h a day or 40 h a week or lower agreed limits","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-1457fc4996abf1e76d9c1b92","quote":"Overwerk wordt betaald tegen een bedrag dat ten minste 50 pct. hoger is dan het gewone loon. Deze vermeerdering bedraagt 100 pct. voor overwerk op zondag of op de rustdagen toegekend krachtens de wetgeving op de betaalde feestdagen."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-1457fc4996abf1e76d9c1b92","quote":"Voor de toepassing van dit artikel wordt als overwerk aangemerkt, arbeid verricht boven 9 uren per dag of 40 uren per week of boven de lagere grenzen vastgesteld overeenkomstig artikel 28."},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-1457fc4996abf1e76d9c1b92","quote":"De Koning kan sommige prestaties van deeltijds tewerkgestelde werknemers, die de bij de vorige paragraaf vastgestelde grenzen niet bereiken, met overwerk gelijkstellen."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-51ce779de9f4a93954cf8def","quote":"is niet van toepassing op 240 uren van de 360 uren bedoeld in paragraaf 1."},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"3° de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"5° het varend personeel van de visserijbedrijven"},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op:"},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;\n2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;\n3° de handelsvertegenwoordigers."},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"zijn niet van toepassing op de huisarbeiders."},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-1457fc4996abf1e76d9c1b92","quote":"kan toelaten dat de krachtens § 1 verschuldigde toeslag in bijkomende inhaalrust wordt omgezet."},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-1457fc4996abf1e76d9c1b92","quote":"In afwijking van het eerste lid wordt de arbeid verricht met naleving van de voorwaarden en de grenzen die van toepassing zijn op een arbeidsregeling bedoeld bij de artikelen 20, [2 20bis, 20bis/1, 20ter, 20quater,]2 22, 1° en 2°, en 23, niet als overwerk aangemerkt."}],"actor":{"text":"Employer that has an employee perform overtime, where chapter III, section 2 of the Labour Act applies to that employee (see the exceptions).","evidenceIds":["e1"]},"action":{"text":"Pays overtime at least 50% above the normal wage, and 100% above it for overtime on Sundays or on rest days granted under the public holidays legislation.","evidenceIds":["e1"]},"conditions":[{"text":"Overtime is work above 9 hours a day or 40 hours a week, or above lower limits set under art. 28.","evidenceIds":["e2"]}],"exceptions":[{"text":"Work within the conditions and limits of a regime under arts. 20, 20bis, 20bis/1, 20ter, 20quater, 22, 1° and 2° and 23 is not overtime.","evidenceIds":["e17"]},{"text":"Under art. 25bis, § 3 the overtime pay of art. 29, § 1 does not apply to 240 of the 360 voluntary overtime hours per calendar year (wording of the Act of 18 May 2026, in force 1 April 2026 per the Justel annotation).","evidenceIds":["e6"]},{"text":"The King may treat some part-time work below these limits as overtime.","evidenceIds":["e5"]},{"text":"Excluded by art. 3, § 1: persons employed by the State, provinces, municipalities, the public bodies under them and institutions of public interest (except those with an industrial or commercial activity or giving medical, prophylactic or hygienic care); persons in a family business where usually only relatives, in-laws or foster children work under the sole authority of the father, mother or guardian; and seagoing staff of fishing businesses.","evidenceIds":["e7","e8","e9","e10"]},{"text":"Excluded by art. 3, § 3: employees designated by the King who hold a managerial position or a position of trust, employees under a domestic-service contract, and commercial representatives.","evidenceIds":["e11","e12"]},{"text":"Excluded by arts. 3bis, 3ter and 3quater: home workers; doctors, veterinarians, dentists, specialists in training and student trainees for those professions; and flying staff in air transport. For home workers and flying staff the King may declare the rules applicable.","evidenceIds":["e13","e14","e15"]},{"text":"A collective agreement may allow the supplement to be converted into additional catch-up rest (art. 29, § 4; recorded in lk-87c586d0-25f8-400c-b930-b7d4cfa1e6e3).","evidenceIds":["e16"]}],"quantities":[{"text":"+50%; +100% on Sundays and public-holiday rest days; thresholds 9 h/day and 40 h/week.","evidenceIds":["e1","e2"]}],"limitations":["Research package rq-d10b393bac42c9a3d738159922fdc88e. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","Which employees hold a managerial position or a position of trust is set by royal decree, which was not read for this record.","Flie computes no pay; this is relevant to flagging hours above daily/weekly thresholds for the payroll provider.","For PC 124 construction workers, sector collective agreements and royal decree no. 213 (construction) may set specific working-time, overtime and catch-up-rest rules; those texts are not cited here and must be checked separately. No executable rule; empty collections do not imply absence.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from labour-act-1971 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the exclusions of arts. 3 to 3quater and the conversion into rest are now stated, and the quotation of § 2 is one whole sentence."]}
```

## lk-18b4daa6-c8b1-4170-92cf-d43b20e1da37

- inputSha256: `c7e26b00e866603c2e0f4550a0cdcd06d6b1ff398f2a192e5ff359dbe2aa39f7`
- dependencyDigests: `{}`
- passages: flemish-enforcement-framework-decree-2023/p-a52a327e2e055e740903b4bb (context), flemish-enforcement-framework-decree-2023/p-4afd6041582b60248bdea64e (cited), flemish-enforcement-framework-decree-2023/p-f744e31c03d8860b622c3226 (context), flemish-enforcement-framework-decree-2023/p-3ef2416e7e6f31b79f75d3f7 (context), flemish-enforcement-framework-decree-2023/p-0684d32fe3afaa69f10edd69 (cited), flemish-enforcement-framework-decree-2023/p-c1c60852399454e8235df631 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-18b4daa6-c8b1-4170-92cf-d43b20e1da37","kind":"obligation","title":"Flemish enforcement decree art. 85 § 4: on a transfer of a real right the notary records in a separate deed that final public restoration measures rest on the property, as long as no certificate of cancellation is registered; the transferor pays","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-4afd6041582b60248bdea64e","quote":"moet de instrumenterende ambtenaar naar aanleiding van een authentieke akte die strekt tot de overdracht van een zakelijk recht, in een afzonderlijke akte er melding van maken dat er definitieve publieke herstelmaatregelen rusten op het over te dragen goed of recht."},{"id":"e2","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-4afd6041582b60248bdea64e","quote":"De instrumenterende ambtenaar stuurt een afschrift van die akte naar de bevoegde herstelinstantie"},{"id":"e3","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-0684d32fe3afaa69f10edd69","quote":"Dit decreet is volledig of gedeeltelijk van toepassing op Vlaamse regelgeving als dat bij decreet wordt bepaald en conform de voorwaarden die bepaald zijn in dat voormelde decreet."},{"id":"e4","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-4afd6041582b60248bdea64e","quote":"Zolang geen attest van doorhaling als vermeld in paragraaf 3, is ingeschreven"},{"id":"e5","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-4afd6041582b60248bdea64e","quote":"Wanneer, in toepassing van het eerste lid, het in het maatregelenregister opgenomen document niet wordt overgeschreven, blijft de instrumenterende ambtenaar verplicht de afzonderlijke akte, vermeld in paragraaf 4, te verlijden, zolang het attest van doorhaling, vermeld in paragraaf 3, niet is opgenomen in het maatregelenregister."},{"id":"e6","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-4afd6041582b60248bdea64e","quote":"De kosten die verbonden zijn aan de afzonderlijke akte, vermeld in het eerste lid, vallen altijd ten laste van de overdrager van het zakelijk recht."}],"actor":{"text":"The officer who draws up the authentic deed ('instrumenterende ambtenaar', such as a notary).","evidenceIds":["e1"]},"action":{"text":"Records in a separate deed, on the occasion of an authentic deed transferring a real right, that final public restoration measures rest on the property or right to be transferred; sends a copy to the competent restoration authority.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The decree applies to a body of Flemish regulation only where another decree says so, in full or in part and under the conditions of that decree (art. 3).","evidenceIds":["e3"]},{"text":"No certificate of cancellation has been registered under the registration of the final decision.","evidenceIds":["e4"]},{"text":"Where the document is in the register of measures and was therefore not transcribed, the duty remains until the certificate of cancellation is in that register (§ 5, third paragraph).","evidenceIds":["e5"]}],"quantities":[{"text":"The costs of the separate deed are always borne by the transferor of the real right.","evidenceIds":["e6"]}],"limitations":["Research package(s) rq-d64a1211036631394c2001701637275f. Sources: archived Justel consolidated Dutch text of the Flemish framework decree of 14 July 2023 on the enforcement of Flemish regulation (Kaderdecreet Vlaamse Handhaving; decree, LEGISLATION; title block: published 29 August 2023, in force 8 September 2023, text updated to 12 June 2026) and, where cited, the Codex Vlaanderen consolidated JSON of the same decree (publisher article-version IDs and dates are metadata, not verified). Passages headed 'TOEKOMSTIG RECHT' in Justel carry the amendments of the decree of 5 June 2026 with entry into force 8 September 2026 per their footnotes.","Current applicability and effective period are unverified beyond the archived footnotes and Codex version dates; check the authentic publication, the implementing decrees and the sectoral decree that declares this framework applicable. No executable rule; empty collections do not imply absence.","The records on Flemish rules that have been brought under this decree were not checked (environment, spatial planning, soil, waste, energy, heritage).","The deed gives the restoration authority the right to carry out the measures in place of the new holder and at its cost, under the conditions of § 4; that effect is not worked out here.","Split on 23 December 2026 from lk-5e79b77f-b0c8-4b2a-9e26-6427841de80f; this record states only the notary's separate deed on a transfer (art. 85 § 4).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-5e79b77f-b0c8-4b2a-9e26-6427841de80f","evidenceIds":["e1"],"note":"Atomic successor: the notary's separate deed on a transfer (art. 85 § 4)."}]}
```

## lk-19c45514-4f95-44f9-9623-12566348beed

- inputSha256: `59ab69ee94bd3ee3bd752b95465e993f1db9e7d41e2d3aa480827e76c4101c97`
- dependencyDigests: `{}`
- passages: flemish-enforcement-framework-decree-2023/p-e570d89e0b52a657cfb5da18 (context), flemish-enforcement-framework-decree-2023/p-cdbf79913782c39f7e1094a7 (cited), flemish-enforcement-framework-decree-2023/p-7f1f87e79c4e28b5046e569c (context), flemish-enforcement-framework-decree-2023/p-3ef2416e7e6f31b79f75d3f7 (context), flemish-enforcement-framework-decree-2023/p-0684d32fe3afaa69f10edd69 (cited), flemish-enforcement-framework-decree-2023/p-c1c60852399454e8235df631 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-19c45514-4f95-44f9-9623-12566348beed","kind":"exception","title":"Flemish enforcement decree art. 51: administratively imposed public restoration measures may be lifted or changed; once final, only if ineffective, no longer current or needing adaptation to changed circumstances","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-cdbf79913782c39f7e1094a7","quote":"Bestuurlijk opgelegde publieke herstelmaatregelen kunnen worden opgeheven of gewijzigd door een bevoegde herstelinstantie van hetzelfde bestuursniveau als de herstelinstantie die de maatregel heeft opgelegd."},{"id":"e2","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-0684d32fe3afaa69f10edd69","quote":"Dit decreet is volledig of gedeeltelijk van toepassing op Vlaamse regelgeving als dat bij decreet wordt bepaald en conform de voorwaarden die bepaald zijn in dat voormelde decreet."},{"id":"e3","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-cdbf79913782c39f7e1094a7","quote":"Wanneer de maatregelen, vermeld in het eerste lid, zijn opgenomen in een beslissing die niet meer vatbaar is voor een georganiseerd administratief beroep of een jurisdictioneel beroep, kunnen de maatregelen enkel nog worden opgeheven of gewijzigd in een van de volgende omstandigheden:"},{"id":"e4","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-cdbf79913782c39f7e1094a7","quote":"1° de maatregel blijkt niet werkzaam;"},{"id":"e5","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-cdbf79913782c39f7e1094a7","quote":"2° de maatregel is niet langer actueel;"},{"id":"e6","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-cdbf79913782c39f7e1094a7","quote":"3° de maatregel moet worden aangepast aan gewijzigde omstandigheden."}],"actor":{"text":"A competent restoration authority of the same administrative level as the authority that imposed the measure.","evidenceIds":["e1"]},"action":{"text":"May lift or change administratively imposed public restoration measures.","evidenceIds":["e1"]},"conditions":[{"text":"The decree applies to a body of Flemish regulation only where another decree says so, in full or in part and under the conditions of that decree (art. 3).","evidenceIds":["e2"]},{"text":"If the measures are in a decision that is no longer open to an organised administrative appeal or a judicial appeal, they may be lifted or changed only if the measure proves ineffective, is no longer current, or must be adapted to changed circumstances.","evidenceIds":["e3","e4","e5","e6"]}],"limitations":["Research package(s) rq-04c89736bd9f1c398f1b09faaf38d46d, rq-6bbccecc1b253002cb5175f4b72d7b49, rq-bd59536a23915fc452b179c4719fec67. Sources: archived Justel consolidated Dutch text of the Flemish framework decree of 14 July 2023 on the enforcement of Flemish regulation (Kaderdecreet Vlaamse Handhaving; decree, LEGISLATION; title block: published 29 August 2023, in force 8 September 2023, text updated to 12 June 2026) and, where cited, the Codex Vlaanderen consolidated JSON of the same decree (publisher article-version IDs and dates are metadata, not verified). Passages headed 'TOEKOMSTIG RECHT' in Justel carry the amendments of the decree of 5 June 2026 with entry into force 8 September 2026 per their footnotes.","Current applicability and effective period are unverified beyond the archived footnotes and Codex version dates; check the authentic publication, the implementing decrees and the sectoral decree that declares this framework applicable. No executable rule; empty collections do not imply absence.","The records on Flemish rules that have been brought under this decree were not checked (environment, spatial planning, soil, waste, energy, heritage).","Split on 23 December 2026 from lk-54c4cbd5-6d6e-4f8f-96f2-c5cbed3e26c9; this record states only lifting or changing an administrative restoration measure (art. 51).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-54c4cbd5-6d6e-4f8f-96f2-c5cbed3e26c9","evidenceIds":["e1"],"note":"Atomic successor: lifting or changing an administrative restoration measure (art. 51)."}]}
```

## lk-2c646927-3d97-4588-bb72-4c4d832e8508

- inputSha256: `bff70a22e43fc496e65775ab2f0f2f58c495cfd2c5ffb85ab2488986d282b1d4`
- dependencyDigests: `{}`
- passages: flemish-enforcement-framework-decree-2023/p-e05b88dc9164b3bf1f964522 (context), flemish-enforcement-framework-decree-2023/p-e6c5e12176069f9491049034 (cited), flemish-enforcement-framework-decree-2023/p-0c0612d99b277d19ae818b93 (context), flemish-enforcement-framework-decree-2023/p-3ef2416e7e6f31b79f75d3f7 (context), flemish-enforcement-framework-decree-2023/p-0684d32fe3afaa69f10edd69 (cited), flemish-enforcement-framework-decree-2023/p-c1c60852399454e8235df631 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2c646927-3d97-4588-bb72-4c4d832e8508","kind":"financial","title":"Flemish enforcement decree art. 28 (version before 8 September 2026): range of the alternative administrative fine for offences: up to EUR 1,000 per month of maximum imprisonment, or half of the criminal fine for offences that carry only a fine","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-e6c5e12176069f9491049034","quote":"1° van maximaal 1000 euro vermenigvuldigd met het getal van de maanden van de maximumvrijheidsstraf, maar niet lager dan de strafrechtelijke maximumgeldboete die geldt voor het feit, vermeerderd met de opdeciemen."},{"id":"e2","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-e6c5e12176069f9491049034","quote":"2° van minimaal 250 euro vermenigvuldigd met het getal van de maanden van de minimumvrijheidsstraf"},{"id":"e3","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-e6c5e12176069f9491049034","quote":"Als de vrijheidsstraf, vermeld in het eerste lid, lager is dan één maand, wordt het basisbedrag van respectievelijk 1000 en 250 euro niet vermenigvuldigd."},{"id":"e4","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-e6c5e12176069f9491049034","quote":"Behalve in de gevallen waar de Vlaamse regelgeving zelf de minima en maxima voor alternatieve bestuurlijke geldboetes vaststelt"},{"id":"e5","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-0684d32fe3afaa69f10edd69","quote":"Dit decreet is volledig of gedeeltelijk van toepassing op Vlaamse regelgeving als dat bij decreet wordt bepaald en conform de voorwaarden die bepaald zijn in dat voormelde decreet."},{"id":"e6","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-e6c5e12176069f9491049034","quote":"Als de Vlaamse regelgeving op het feit alleen een strafrechtelijke geldboete stelt, wordt de helft van het maximum van de strafrechtelijke geldboete genomen, vermeerderd met de opdeciemen;"},{"id":"e7","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-e6c5e12176069f9491049034","quote":"maar niet lager dan de helft van de strafrechtelijke minimumgeldboete die geldt voor het feit, vermeerderd met de opdeciemen."},{"id":"e8","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-e6c5e12176069f9491049034","quote":"Als de Vlaamse regelgeving op het feit alleen een strafrechtelijke geldboete stelt, of toelaat dat alleen die straf wordt opgelegd, wordt de helft van het minimum van de strafrechtelijke geldboete genomen, vermeerderd met de opdeciemen."},{"id":"e9","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-e6c5e12176069f9491049034","quote":"Bij het bepalen van de maximumgeldboete conform het eerste lid gelden de bepalingen van artikel 69 van het Strafwetboek, behalve voor de Vlaamse regelgeving waar de toepassing van dat artikel wordt uitgesloten."},{"id":"e10","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-e6c5e12176069f9491049034","quote":"Als de Vlaamse regelgeving bij de vaststelling van verzwarende omstandigheden voorziet in een verhoging van het minimum of het maximum van de vrijheidsstraf of de strafrechtelijke geldboete, wordt met die verhoging rekening gehouden bij het bepalen van het minimum en het maximum van de alternatieve bestuurlijke geldboete conform het eerste lid."}],"actor":{"text":"Fining authority sanctioning an offence administratively.","evidenceIds":["e1"]},"action":{"text":"Imposes an alternative administrative fine within the range derived from the criminal penalties.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The decree applies to a body of Flemish regulation only where another decree says so, in full or in part and under the conditions of that decree (art. 3).","evidenceIds":["e5"]},{"text":"For the maximum, art. 69 of the Criminal Code applies, except for Flemish regulation that excludes that article.","evidenceIds":["e9"]},{"text":"Where Flemish regulation raises the minimum or maximum imprisonment or criminal fine for aggravating circumstances, that increase counts for the minimum and maximum of the administrative fine.","evidenceIds":["e10"]}],"exceptions":[{"text":"Unless the sectoral Flemish regulation itself sets the minima and maxima.","evidenceIds":["e4"]}],"timing":[{"text":"Justel's current version (not 'TOEKOMSTIG RECHT'); replaced from 8 September 2026 (separate proposition).","evidenceIds":["e1"]}],"quantities":[{"text":"Offence with imprisonment, maximum: EUR 1,000 x the number of months of the maximum imprisonment, but not lower than the criminal maximum fine for the offence, plus the surcharge decimes.","evidenceIds":["e1"]},{"text":"Offence that carries only a criminal fine, maximum: half of the maximum criminal fine, plus the surcharge decimes.","evidenceIds":["e6"]},{"text":"Offence with imprisonment, minimum: EUR 250 x the number of months of the minimum imprisonment, but not lower than half of the criminal minimum fine, plus the surcharge decimes.","evidenceIds":["e2","e7"]},{"text":"Offence that carries only a criminal fine, or for which that penalty alone may be imposed, minimum: half of the minimum criminal fine, plus the surcharge decimes.","evidenceIds":["e8"]},{"text":"If the imprisonment is shorter than one month, the basic amounts of EUR 1,000 and EUR 250 are not multiplied.","evidenceIds":["e3"]}],"limitations":["Research package(s) rq-04c89736bd9f1c398f1b09faaf38d46d. Sources: archived Justel consolidated Dutch text of the Flemish framework decree of 14 July 2023 on the enforcement of Flemish regulation (Kaderdecreet Vlaamse Handhaving; decree, LEGISLATION; title block: published 29 August 2023, in force 8 September 2023, text updated to 12 June 2026) and, where cited, the Codex Vlaanderen consolidated JSON of the same decree (publisher article-version IDs and dates are metadata, not verified). Passages headed 'TOEKOMSTIG RECHT' in Justel carry the amendments of the decree of 5 June 2026 with entry into force 8 September 2026 per their footnotes.","Scope: under article 3 the decree applies to a body of Flemish regulation only where a decree declares it applicable (arts. 25, 26 and 84 apply to all Flemish regulation; arts. 4, 6 and 77-83 when the Flemish Government so decides). Which Flemish rules relevant to construction companies (environment, spatial planning, soil, waste, energy, heritage) have been brought under it was not checked.","The text of art. 69 of the Criminal Code to which art. 28 refers was not read.","Article 28, version before the decree of 5 June 2026. For facts before 8 September 2026 the transitional rules (and the criminal-law principle of the milder law) need checking.","Current applicability and effective period are unverified beyond the archived footnotes and Codex version dates; check the authentic publication, the implementing decrees and the sectoral decree that declares this framework applicable. No executable rule; empty collections do not imply absence.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-enforcement-framework-decree-2023 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the separate calculation for offences that carry only a fine, art. 69 of the Criminal Code, aggravating circumstances and the scope rule of art. 3 are now stated."]}
```

## lk-40f2c2a3-e1df-4b4b-9828-8d8350c9f022

- inputSha256: `f8afdb5d8a922b773657557d584540f67a3add65236a3e998fb482efc60135a7`
- dependencyDigests: `{}`
- passages: joint-committees-royal-decree-1978-07-05/p-13e62444c095453b7a842f99 (context), joint-committees-royal-decree-1978-07-05/p-64d886f52bb30a8074e1d8a5 (cited), joint-committees-royal-decree-1978-07-05/p-7ff9f68555b0c56ba9b7fc67 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-40f2c2a3-e1df-4b4b-9828-8d8350c9f022","kind":"threshold","title":"Royal decree of 5 July 1978, art. 2: the joint committees for metal, machine and electrical construction, for the chemical industry, and for the white-collar staff of both industries each have twenty-two full and twenty-two substitute members","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-64d886f52bb30a8074e1d8a5","quote":"Het aantal leden van de hierna opgesomde paritaire comités wordt als volgt vastgesteld :"},{"id":"e2","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-64d886f52bb30a8074e1d8a5","quote":"1. [1 Het Paritair Comité voor de metaal-, machine- en elektrische bouw bestaat uit tweeëntwintig gewone en tweeëntwintig plaatsvervangende leden.]1"},{"id":"e3","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-64d886f52bb30a8074e1d8a5","quote":"2. Het Paritair Comité voor de scheikundige nijverheid bestaat uit tweeëntwintig gewone en tweeëntwintig plaatsvervangende leden."},{"id":"e4","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-64d886f52bb30a8074e1d8a5","quote":"3. Het Paritair Comité voor de bedienden der metaalfabrikaten-nijverheid bestaat uit tweeëntwintig gewone en tweeëntwintig plaatsvervangende leden."},{"id":"e5","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-64d886f52bb30a8074e1d8a5","quote":"4. Het Paritair Comité voor de bedienden uit de scheikundige nijverheid bestaat uit tweeëntwintig gewone en tweeëntwintig plaatsvervangende leden."},{"id":"e6","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-64d886f52bb30a8074e1d8a5","quote":"(1)<KB 2005-07-04/35, art. 1, 009; Inwerkingtreding : 06-12-2005>"}],"actor":{"text":"The four joint committees set up by the royal decree of 5 July 1978.","evidenceIds":["e1"]},"action":{"text":"Each consist of twenty-two full and twenty-two substitute members.","evidenceIds":["e2","e3","e4","e5"]},"timing":[{"text":"Point 1 (metal, machine and electrical construction) was replaced by the royal decree of 4 July 2005, in force 6 December 2005.","evidenceIds":["e2","e6"]}],"quantities":[{"text":"Twenty-two full members and twenty-two substitute members per committee.","evidenceIds":["e2","e3","e4","e5"]}],"limitations":["Research package rq-adbc522a470c8578829b5f68f15146aa; reading of the royal decree of 5 July 1978 setting up certain joint committees (Gazette 28 July 1978, numac 1978070501), Justel consolidated text updated to 17 March 2015.","Archived metadata: entry into force 7 August 1978; latest amendment shown in force 15 August 2014. Amendments after the archived consolidation (updated to 17 March 2015) are not verified, so current applicability is unverified. Committee numbers do not appear in the text.","This number has no effect on an employer; Flie does not use it.","Split on 23 December 2026 from lk-1cc7d8c6-2a62-42dd-9002-17da462ae31d; this record states only the number of members of four joint committees (art. 2).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-1cc7d8c6-2a62-42dd-9002-17da462ae31d","evidenceIds":["e2"],"note":"Atomic successor: the number of members of four joint committees (art. 2)."}]}
```

## lk-6142f52c-9acf-487e-9a35-3f3a34b086ee

- inputSha256: `ee6e48ead3936b10292f96f28f969cbe894a95631dd97125eb358a198d849be8`
- dependencyDigests: `{}`
- passages: flemish-enforcement-framework-decree-2023/p-dec71f1242d7485d1a35855b (context), flemish-enforcement-framework-decree-2023/p-125400aaff108ac588310d42 (cited), flemish-enforcement-framework-decree-2023/p-bec001bd0351034ff2d3ed40 (cited), flemish-enforcement-framework-decree-2023/p-3ef2416e7e6f31b79f75d3f7 (context), flemish-enforcement-framework-decree-2023/p-0684d32fe3afaa69f10edd69 (cited), flemish-enforcement-framework-decree-2023/p-c1c60852399454e8235df631 (context), flemish-enforcement-framework-decree-2023/p-fa7723ef1ea9db8565432c76 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6142f52c-9acf-487e-9a35-3f3a34b086ee","kind":"prohibition","title":"Flemish enforcement decree art. 103: persons who obtain information through their powers under the decree must keep it strictly confidential; a deliberate breach is punishable (new penalty from 8 September 2026)","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-125400aaff108ac588310d42","quote":"zijn alle personen die informatie verkrijgen op grond van de uitoefening van de aan hen door dit decreet toegekende bevoegdheden, verplicht tot de strikte geheimhouding ervan."},{"id":"e2","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-125400aaff108ac588310d42","quote":"verplicht tot de strikte geheimhouding ervan"},{"id":"e3","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-125400aaff108ac588310d42","quote":"Als die geheimhoudingsplicht bewust wordt genegeerd"},{"id":"e4","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-0684d32fe3afaa69f10edd69","quote":"Dit decreet is volledig of gedeeltelijk van toepassing op Vlaamse regelgeving als dat bij decreet wordt bepaald en conform de voorwaarden die bepaald zijn in dat voormelde decreet."},{"id":"e5","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-125400aaff108ac588310d42","quote":"Met behoud van de toepassing van de afwijkende bepalingen, vermeld in dit decreet en andere Vlaamse regelgeving"},{"id":"e6","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-125400aaff108ac588310d42","quote":"In afwijking van het eerste lid kunnen de beboetingsinstanties de verkregen informatie delen met het openbaar ministerie, de hiërarchisch bevoegde minister of andere beboetingsinstanties, als dat noodzakelijk is voor de uitoefening van de bevoegdheden van opsporing en vervolging van die beboetinginstanties."},{"id":"e7","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-bec001bd0351034ff2d3ed40","quote":"(1)<DVR 2026-06-05/07, art. 85, 006; Inwerkingtreding : 08-09-2026>"},{"id":"e8","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-125400aaff108ac588310d42","quote":"gestraft met een gevangenisstraf van een jaar tot drie jaar en een geldboete van 100 euro tot 1000 euro of met een van die straffen alleen."},{"id":"e9","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-bec001bd0351034ff2d3ed40","quote":"straf van niveau 2. In afwijking van artikel 52 van het Strafwetboek bedraagt de maximale geldboete 8000 euro]1."}],"actor":{"text":"All persons who obtain information by exercising the powers the decree gives them.","evidenceIds":["e1"]},"action":{"text":"Must keep that information strictly confidential; deliberately disregarding this duty is punishable.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The decree applies to a body of Flemish regulation only where another decree says so, in full or in part and under the conditions of that decree (art. 3).","evidenceIds":["e4"]},{"text":"The duty of confidentiality is deliberately disregarded ('bewust wordt genegeerd').","evidenceIds":["e3"]},{"text":"Different provisions of this decree and other Flemish regulation remain applicable.","evidenceIds":["e5"]}],"exceptions":[{"text":"Fining authorities may share the information with the public prosecutor, the minister who is their hierarchical superior or other fining authorities, where that is necessary for exercising the powers of investigation and prosecution of those fining authorities.","evidenceIds":["e6"]}],"timing":[{"text":"The new penalty applies from 8 September 2026 (decree of 5 June 2026, art. 85).","evidenceIds":["e7"]}],"quantities":[{"text":"Before 8 September 2026: imprisonment of one to three years and a fine of EUR 100 to 1,000, or one of these penalties alone.","evidenceIds":["e8"]},{"text":"From 8 September 2026: a level 2 penalty; by way of derogation from art. 52 of the Criminal Code the maximum fine is EUR 8,000.","evidenceIds":["e9"]}],"limitations":["Research package(s) rq-d64a1211036631394c2001701637275f. Sources: archived Justel consolidated Dutch text of the Flemish framework decree of 14 July 2023 on the enforcement of Flemish regulation (Kaderdecreet Vlaamse Handhaving; decree, LEGISLATION; title block: published 29 August 2023, in force 8 September 2023, text updated to 12 June 2026) and, where cited, the Codex Vlaanderen consolidated JSON of the same decree (publisher article-version IDs and dates are metadata, not verified). Passages headed 'TOEKOMSTIG RECHT' in Justel carry the amendments of the decree of 5 June 2026 with entry into force 8 September 2026 per their footnotes.","Current applicability and effective period are unverified beyond the archived footnotes and Codex version dates; check the authentic publication, the implementing decrees and the sectoral decree that declares this framework applicable. No executable rule; empty collections do not imply absence.","The records on Flemish rules that have been brought under this decree were not checked (environment, spatial planning, soil, waste, energy, heritage).","The new Criminal Code's level 2 penalties and art. 52 were not read; fines may be subject to surcharge decimes.","Split on 23 December 2026 from lk-346b55f3-7e10-4449-9834-6ef55c25bb11; this record states only breach of confidentiality (art. 103).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-346b55f3-7e10-4449-9834-6ef55c25bb11","evidenceIds":["e1"],"note":"Atomic successor: breach of confidentiality (art. 103)."}]}
```

## lk-7aa80136-dffc-48cd-929e-284ce2efa039

- inputSha256: `f6235942b1a86fac2f138ecf88741e58d61775263ddcf0c4f986cd693e3817e6`
- dependencyDigests: `{}`
- passages: joint-committees-royal-decree-1978-07-05/p-c93f1bff823d20c04497c800 (context), joint-committees-royal-decree-1978-07-05/p-33c70f62a610c81af3733292 (cited), joint-committees-royal-decree-1978-07-05/p-2155914f90f631dbfe8fa142 (context), joint-committees-royal-decree-1978-07-05/p-2d256f3b52ab01cb9aee596a (cited), joint-committees-royal-decree-1978-07-05/p-7261c85e9c68e6560900f98c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7aa80136-dffc-48cd-929e-284ce2efa039","kind":"definition","title":"Joint Committee for white-collar staff of the metal manufacturing industry (royal decree of 5 July 1978, art. 1, § 2, 1): undertakings that mainly make or work metal and similar materials with the techniques of metal, machine and electrical construction, and lifting undertakings","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-33c70f62a610c81af3733292","quote":"2. Voor de werknemers die hoofdzakelijk hoofdarbeid verrichten en hun werkgevers."},{"id":"e2","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-33c70f62a610c81af3733292","quote":"de ondernemingen welke hoofdzakelijk elementen in ijzerhoudend en non-ferrometaal, edelmetaal, thermoplastisch en thermoverhardende kunststoffen of hieruit samengestelde materialen en in elke andere vervangingsstof fabriceren, verwerken, bewerken, ineenzetten of slechts één dezer verrichtingen uitvoeren wanneer de aanwending van deze materialen technieken of kennis vereist eigen aan de metaal-, machine- en elektrische bouw, alsook de studiebureaus die hiermee verband houden"},{"id":"e3","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-2d256f3b52ab01cb9aee596a","quote":"(de ondernemingen, met uitzondering van die waarvan de arbeiders ressorteren onder het Paritair Comité voor het bouwbedrijf, waarvan de hoofdactiviteit bestaat uit :\n_ het verhuren van diensten en/of matrieel voor het uitvoeren van allerlei hijswerken;\n_ het uitvoeren van allerlei hijswerken.)"},{"id":"e4","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-33c70f62a610c81af3733292","quote":"De volgende bedrijfssectors worden bij wijze van voorbeeld geacht aan deze definitie te beantwoorden:"},{"id":"e5","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-33c70f62a610c81af3733292","quote":"_ de fabricage en tevens het plaatsen van metalen schrijnwerk, met uitzondering van de ondernemingen die met eigen personeel de plaatsing van meer dan de helft van hun jaarlijkse productie verrichten en op voorwaarde dat die plaatsing op de werven meer dan 35 pct. van de door het geheel van de werklieden van de onderneming gewerkte uren vereist;"},{"id":"e6","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-33c70f62a610c81af3733292","quote":"_ bouw, montage en controle van bruggen, gebinten en liften;"},{"id":"e7","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-33c70f62a610c81af3733292","quote":"exclusief de personen en organismen die ressorteren onder het Paritair Comité voor de erkende controleorganismen."},{"id":"e8","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-2d256f3b52ab01cb9aee596a","quote":"<KB 1987-03-23/30, art. 1, 004; Inwerkingtreding : 25-04-1987>"},{"id":"e9","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-2d256f3b52ab01cb9aee596a","quote":"<KB 1992-01-08/34, art. 1, 006; Inwerkingtreding : 31-01-1992>"}],"actor":{"text":"Employees who mainly do intellectual work, and their employers.","evidenceIds":["e1"]},"action":{"text":"Fall under this committee where the undertaking mainly makes, processes, works or assembles elements in ferrous and non-ferrous metal, precious metal, thermoplastic and thermosetting plastics, composites of these or any other substitute material, or carries out only one of these operations, when using these materials needs techniques or knowledge proper to metal, machine and electrical construction; related design offices are included.","evidenceIds":["e2"]},"conditions":[{"text":"Also covered: undertakings whose main activity is hiring out services or equipment for lifting work or carrying out lifting work.","evidenceIds":["e3"]},{"text":"The text lists sectors as examples, among them metal joinery for making and fitting, and building, assembling and inspecting bridges, trusses and lifts.","evidenceIds":["e4","e5","e6"]}],"exceptions":[{"text":"Persons and bodies under the Joint Committee for approved inspection bodies.","evidenceIds":["e7"]},{"text":"Lifting undertakings whose manual workers fall under the Joint Committee for construction.","evidenceIds":["e3"]},{"text":"Making and fitting metal joinery: undertakings whose own staff fit more than half of the yearly production, where fitting on sites takes more than 35% of the hours worked by all manual workers of the undertaking.","evidenceIds":["e5"]}],"timing":[{"text":"The definition and example list carry the marker of the royal decree of 23 March 1987, in force 25 April 1987; the lifting clause that of the royal decree of 8 January 1992, in force 31 January 1992.","evidenceIds":["e8","e9"]}],"limitations":["Research package rq-adbc522a470c8578829b5f68f15146aa; reading of the royal decree of 5 July 1978 setting up certain joint committees (Gazette 28 July 1978, numac 1978070501), Justel consolidated text updated to 17 March 2015.","Archived metadata: entry into force 7 August 1978; latest amendment shown in force 15 August 2014. Amendments after the archived consolidation (updated to 17 March 2015) are not verified, so current applicability is unverified. Committee numbers do not appear in the text.","Joint-committee scope texts decide which committee's agreements bind an employer; Flie records the committee as the company's social secretariat gives it (ADR 0050) and decides none. Membership follows the undertaking's main activity and worker category, which this text alone cannot establish for a given company.","The example list is long (p-33c70f62a610c81af3733292, p-2155914f90f631dbfe8fa142, p-2d256f3b52ab01cb9aee596a); only construction-adjacent items are stated.","Unlike the manual-worker committee (art. 1, § 1, 1), this text has no extension to storage and distribution undertakings and no express exclusion of port-committee undertakings, metal traders or chemical distributors.","Split on 23 December 2026 from lk-1cc7d8c6-2a62-42dd-9002-17da462ae31d; this record states only the scope of the committee for white-collar staff of metal manufacturing.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-1cc7d8c6-2a62-42dd-9002-17da462ae31d","evidenceIds":["e2"],"note":"Atomic successor: the scope of the committee for white-collar staff of metal manufacturing."}]}
```

## lk-7cc670dd-4345-4c12-a648-dbfe6bfbdaf0

- inputSha256: `51b9d70828786d11a2ba25b8d0ed49cd2fd41a9a5533d8a983980ef66f5fe813`
- dependencyDigests: `{}`
- passages: flemish-enforcement-framework-decree-2023/p-1d3f4089f3b7895d549a4867 (context), flemish-enforcement-framework-decree-2023/p-a16c32852eed0d0c7bb4d2af (cited), flemish-enforcement-framework-decree-2023/p-fa2b8a9d6214ac207c3e5925 (context), flemish-enforcement-framework-decree-2023/p-3ef2416e7e6f31b79f75d3f7 (context), flemish-enforcement-framework-decree-2023/p-0684d32fe3afaa69f10edd69 (cited), flemish-enforcement-framework-decree-2023/p-c1c60852399454e8235df631 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7cc670dd-4345-4c12-a648-dbfe6bfbdaf0","kind":"obligation","title":"Flemish enforcement decree art. 59 § 1: where a claim to restore private damage is incompatible with the required public restoration, the court sets the compatible measures it reasonably finds appropriate","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-a16c32852eed0d0c7bb4d2af","quote":"Als een vordering die gericht is op het herstel van schade aan private belangen die veroorzaakt zijn door een misdrijf, inbreuk of normschending, niet verenigbaar is met het herstel van publieke schade dat conform artikel 48 is vereist"},{"id":"e2","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-a16c32852eed0d0c7bb4d2af","quote":"bepaalt de rechter de verenigbare maatregelen die hij redelijkerwijze passend acht."},{"id":"e3","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-0684d32fe3afaa69f10edd69","quote":"Dit decreet is volledig of gedeeltelijk van toepassing op Vlaamse regelgeving als dat bij decreet wordt bepaald en conform de voorwaarden die bepaald zijn in dat voormelde decreet."},{"id":"e4","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-a16c32852eed0d0c7bb4d2af","quote":"Voor de toepassing van deze paragraaf wordt het herstel door een terugkeer naar de referentietoestand die is aangepast aan de wettelijke verplichtingen die er rechtstreeks op van toepassing zijn, altijd als verenigbaar beschouwd met het herstel van publieke schade dat vereist is conform artikel 48."}],"actor":{"text":"The court.","evidenceIds":["e1"]},"action":{"text":"Sets the compatible measures it reasonably finds appropriate.","evidenceIds":["e2"]},"conditions":[{"text":"The decree applies to a body of Flemish regulation only where another decree says so, in full or in part and under the conditions of that decree (art. 3).","evidenceIds":["e3"]},{"text":"A claim for the restoration of damage to private interests caused by an offence, infringement or breach of a standard is not compatible with the restoration of public damage required under art. 48.","evidenceIds":["e1"]}],"exceptions":[{"text":"Restoration by a return to the reference state, adapted to the legal obligations that apply directly to it, is always regarded as compatible with the restoration of public damage required under art. 48.","evidenceIds":["e4"]}],"limitations":["Research package(s) rq-04c89736bd9f1c398f1b09faaf38d46d, rq-6bbccecc1b253002cb5175f4b72d7b49, rq-bd59536a23915fc452b179c4719fec67. Sources: archived Justel consolidated Dutch text of the Flemish framework decree of 14 July 2023 on the enforcement of Flemish regulation (Kaderdecreet Vlaamse Handhaving; decree, LEGISLATION; title block: published 29 August 2023, in force 8 September 2023, text updated to 12 June 2026) and, where cited, the Codex Vlaanderen consolidated JSON of the same decree (publisher article-version IDs and dates are metadata, not verified). Passages headed 'TOEKOMSTIG RECHT' in Justel carry the amendments of the decree of 5 June 2026 with entry into force 8 September 2026 per their footnotes.","Current applicability and effective period are unverified beyond the archived footnotes and Codex version dates; check the authentic publication, the implementing decrees and the sectoral decree that declares this framework applicable. No executable rule; empty collections do not imply absence.","The records on Flemish rules that have been brought under this decree were not checked (environment, spatial planning, soil, waste, energy, heritage).","Split on 23 December 2026 from lk-54c4cbd5-6d6e-4f8f-96f2-c5cbed3e26c9; this record states only claims for private damage (art. 59 § 1).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-54c4cbd5-6d6e-4f8f-96f2-c5cbed3e26c9","evidenceIds":["e2"],"note":"Atomic successor: claims for private damage (art. 59 § 1)."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### labour-act-1971 p-051d7c6f27c4f5134aa12dda (context by lk-034ea728-5bcc-4e8b-836b-9f943effe097, lk-084cef52-cd06-4d45-a845-96b61f7d4a94)

```text
Art. 34ter. <Ingevoegd bij W 1997-02-17/47, art. 5; Inwerkingtreding : 08-04-1998> De tijd tussen de beëindiging en de hervatting van de arbeid moet uit ten minste twaalf opeenvolgende uren rust bestaan.
Afdeling 4. - <W 1997-02-17/47, art. 2, 017; Inwerkingtreding : 08-04-1998> Nachtarbeid.
Onderafdeling 1. [1 Definitie van nachtarbeid]1
----------
(1)<W 2026-05-18/10, art. 11, 050; Inwerkingtreding : 01-06-2026>
```

### labour-act-1971 p-d2468476d92d8240d8cc36be (cited by lk-034ea728-5bcc-4e8b-836b-9f943effe097, lk-084cef52-cd06-4d45-a845-96b61f7d4a94)

```text
Art. 35.[1 § 1. Onder nachtarbeid wordt verstaan de arbeid verricht tussen 20 en 6 uur.
§ 2. In afwijking van paragraaf 1 wordt, voor de ondernemingen uit de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, onder nachtarbeid verstaan de arbeid verricht tussen 23 uur en 6 uur. Voor de nieuwe werknemers die vanaf 1 juni 2026 in dienst treden bij een werkgever in de distributiesector of in de aanverwante sectoren, met inbegrip van de elektronische handel, zullen de premies en voordelen verbonden aan de uren tussen 20 en 6 uur, die worden voorzien door conventionele of reglementaire bepalingen of door het arbeidsreglement, uitsluitend gelden voor de arbeidsprestaties die worden verricht tussen 23 uur en 6 uur. Van het voorgaande kan worden afgeweken door conventionele of reglementaire bepalingen of door het arbeidsreglement, voor zover die afwijking in voege treedt na 1 juni 2026.
§ 3. Het bedrag van de premie voor de arbeidsprestaties verricht tussen 23 uur en 6 uur in de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, bedraagt minimaal het bedrag van de financiële vergoeding per uur zoals bepaald in artikel 2, § 1, van de collectieve arbeidsovereenkomst nr. 49 van 21 mei 1991 betreffende de waarborg van een specifieke financiële vergoeding ten gunste van de werknemers die zijn tewerkgesteld in het kader van ploegenarbeid met nachtprestaties of andere vormen van arbeid met nachtprestaties.
§ 4. Voor de werknemers die vóór 1 juni 2026 in dienst zijn getreden bij een werkgever in de distributiesector of in de aanverwante sectoren, met inbegrip van de elektronische handel, blijven de premies en voordelen voor de arbeidsprestaties verricht tussen 20 en 6 uur, zoals vastgesteld bij de conventionele of reglementaire bepalingen of bij het arbeidsreglement van kracht op 1 juni 2026, onverkort van toepassing. De werkgever uit de distributiesector of uit de aanverwante sectoren, met inbegrip van de elektronische handel, die om economische redenen het voornemen heeft wijzigingen aan te brengen aan deze bestaande premies en voordelen, vat het paritair comité zodat het comité de voorgenomen wijzigingen kan toetsen aan de sectorale afspraken en aanbevelingen kan formuleren ter ondersteuning van het sociaal overleg op het niveau van de onderneming.
§ 5. Voor de toepassing van dit artikel, wordt begrepen onder:
1° werknemers die vanaf 1 juni 2026 in dienst treden: de personen die op basis van een dienstbetrekking waarvan de uitvoering aanvangt vanaf 1 juni 2026, worden tewerkgesteld bij de werkgever bedoeld in paragraaf 2. Werknemers die gedurende een deel of het geheel van de periode van 1 juni 2025 tot 31 mei 2026 tewerkgesteld waren als werknemer of uitzendkracht op basis van een andere dienstbetrekking bij deze werkgever, worden evenwel niet beschouwd als werknemers die vanaf 1 juni 2026 in dienst treden;
2° distributiesector en aanverwante sectoren, met inbegrip van de elektronische handel:
a) de ondernemingen die, cumulatief:
1° al naargelang het geval, onder de bevoegdheid vallen van:
- het aanvullend paritair comité voor de werklieden;
- het paritair comité voor de handel in voedingswaren;
- het paritair subcomité voor de houthandel;
- het paritair comité voor de handel in brandstoffen;
- het paritair subcomité voor het wegvervoer en de logistiek voor rekening van derden;
- het paritair subcomité voor de elektriciens: installatie en distributie;
- het paritair subcomité voor de metaalhandel;
- het aanvullend paritair comité voor de bedienden;
- het paritair comité voor de zelfstandige kleinhandel;
- het paritair comité voor de bedienden uit de kleinhandel in voedingswaren;
- het paritair subcomité voor de middelgrote levens- middelenbedrijven;
```

### labour-act-1971 p-fdd7b7d5a130a168f1ee3102 (cited by lk-034ea728-5bcc-4e8b-836b-9f943effe097, lk-084cef52-cd06-4d45-a845-96b61f7d4a94)

```text
- het paritair comité voor de bedienden uit de internationale handel, het vervoer en de logistiek;
- het paritair comité voor de grote kleinhandelszaken;
- het paritair comité voor de warenhuizen, en die
2° al naargelang het geval, een van de volgende activiteiten uitoefenen:
- de kleinhandel.
Onder kleinhandel wordt verstaan: het gewoonlijk produceren of aankopen en doorverkopen van goederen onder eigen naam en voor eigen rekening aan consumenten, aan particulieren en, behalve voor wat de dagbladhandelaars, nachtwinkels en winkels in tankstations betreft, op voorwaarde dat dit geheel of gedeeltelijk online gebeurt;
- de groothandel.
Onder groothandel wordt verstaan: de aankoop en de verkoop van goederen, hetzij aan handelaars die de goederen op hun beurt gaan doorverkopen, hetzij aan beroepsgebruikers, zijnde aan natuurlijke personen of rechtspersonen die deze goederen gaan gebruiken in het kader van hun beroep, voor de uitoefening van hun activiteit;
- de logistieke activiteiten voor rekening van derden.
Onder logistieke activiteiten wordt verstaan: ontvangst, opslag, weging, verpakking, etikettering, voorbereiding van bestellingen, beheer van voorraden of verzending van grondstoffen, goederen of producten in de verschillende stadia van hun economische cyclus, zonder dat er nieuwe halfafgewerkte of afgewerkte grondstoffen, goederen of producten worden voortgebracht;
- de elektronische handel.
Onder elektronische handel wordt verstaan: de handel die behoort tot de klein- en groothandel en die verloopt via het internet;
a) bpost.
§ 6. Vanaf 1 april 2027, maar uiterlijk op 30 september 2027, bezorgen de Centrale Raad voor het Bedrijfsleven en de Nationale Arbeidsraad op eigen initiatief een evaluatierapport aan de minister van Werk over de definitie van de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, bedoeld in paragraaf 5, 2°. Na ontvangst van een dergelijk evaluatierapport kan de Koning, bij besluit vastgesteld na overleg in de Ministerraad, deze definitie wijzigen.
Onverminderd het eerste lid, kan de Koning, bij besluit vastgesteld na overleg in de Ministerraad, vanaf 1 oktober 2027, de definitie van de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, bedoeld in paragraaf 5, 2°, eveneens wijzigen na het advies van de Centrale Raad voor het Bedrijfsleven en de Nationale Arbeidsraad te hebben ingewonnen. De Centrale Raad voor het Bedrijfsleven en de Nationale Arbeidsraad bezorgen hun advies binnen de twee maanden na het verzoek, bij gebreke waarvan er niettemin zal worden doorgegaan]1.
----------
(1)<W 2026-05-18/10, art. 12, 050; Inwerkingtreding : 01-06-2026>
Onderafdeling 2. [1 Arbeidsregeling met prestaties tussen 20 en 6 uur maar die geen arbeidsregeling met nachtprestaties is in de zin van artikel 38, § 4.]1
----------
(1)<W 2026-05-18/10, art. 13, 050; Inwerkingtreding : 01-06-2026>
```

### labour-act-1971 p-68390c1a6cd21b2ae1e8f0d2 (context by lk-034ea728-5bcc-4e8b-836b-9f943effe097, lk-084cef52-cd06-4d45-a845-96b61f7d4a94)

```text
Art. 36.[1 Ingeval van een arbeidsregeling met prestaties tussen 20 uur en 6 uur die geen arbeidsregeling met nachtprestaties inhoudt in de zin van artikel 38, worden deze prestaties en het uurrooster vastgesteld door een beroep te doen op de bepalingen bedoeld in de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.
Indien een arbeidsregeling als bedoeld in het eerste lid wordt ingevoerd en de ambtenaar bij zijn poging tot verzoening, als bedoeld in artikel 11, zesde lid, en artikel 12, zevende lid, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen, vaststelt dat het een wettige arbeidsregeling betreft, stelt hij de werkgever en, in voorkomend geval, de voorzitter van de ondernemingsraad hiervan in kennis. Het arbeidsreglement treedt dan in werking de achtste dag na deze kennisgeving.
Onverminderd het eerste en het tweede lid, kan, voor het uitvoeren van alle logistieke en ondersteunende diensten verbonden aan de elektronische handel van roerende goederen, arbeid tussen 20 uur en 6 uur, die geen arbeidsregeling met nachtprestaties in de zin van artikel 38 inhoudt, in de onderneming worden ingevoerd door het sluiten van een collectieve arbeidsovereenkomst in de zin van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités. In afwijking van de artikelen 11 en 12 van de voormelde wet van 8 april 1965 worden de bepalingen van deze collectieve arbeidsovereenkomst, die het arbeidsreglement wijzigen, in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de FOD Werkgelegenheid, Arbeid en Sociaal Overleg.]1
----------
(1)<W 2026-05-18/10, art. 14, 050; Inwerkingtreding : 01-06-2026>
```

### joint-subcommittees-royal-decree-1985-03-13 p-bb3918a86ed5971323250df1 (context by lk-03c0d229-8028-4ecc-8fed-83acfc4b1190)

```text
Tekst
```

### joint-subcommittees-royal-decree-1985-03-13 p-9972530511d59e4ff1b0966e (cited by lk-03c0d229-8028-4ecc-8fed-83acfc4b1190)

```text
Artikel 1.De hiernavolgende paritaire subcomités worden opgericht, bevoegd voor de werknemers die hoofdzakelijk handarbeid verrichten en hun werkgevers.
1. Paritair Subcomité voor de elektriciens : installatie en distributie, te weten, de ondernemingen die, met uitsluiting van die welke ressorteren onder het Paritair Comité voor de metaal-, machine- en elektrische bouw, het Paritair Comité voor het bouwbedrijf, het Paritair Comité voor het garagebedrijf, het Paritair Comité voor de warenhuizen of het Paritair Comité voor de grote kleinhandelszaken, zich hoofdzakelijk bezighouden met :
a) de uitsluitende of hoofdzakelijke uitvoering van elektrische en elektronische montage- en installatiewerken, ook op voertuigen en schepen, met huishoudelijke, commerciële, industriële of wetenschappelijke bestemming in de volgende voornaamste gebieden : verlichting, drijfkracht, verwarming, produktiematerieel, overbrenging en omvorming van stroom op lage, hoge en zeer hoge spanning, telefonie en signalisatie, explosiemotoren, radio, zwakstroom, telefonie en telegrafie;
b) de groothandel (met inbegrip van de import-export) of kleinhandel in elektrische en elektronische toestellen, zelfs indien zij die toestellen bewerken, afwerken, onderhouden, herstellen of plaatsen, uitgezonderd deze toestellen welke specifiek bestemd zijn voor al dan niet gemotoriseerde wegvoertuigen, de elektrische en de elektronische kantoormachines;
c) de radio- en teledistributie;
d) het plaatsen en/of het herstellen van geluids-, beeld-, signalisatie- en belichtingsinstallaties;
e) de installatie van veiligheidsapparaten.
[1 Het paritair subcomité is niet bevoegd voor de ondernemingen gelijkgesteld met ondernemingen die voor rekening van derden uitsluitend logistieke activiteiten uitoefenen zoals bepaald in het bevoegdheidsgebied van het Paritair Comité voor het vervoer en de logistiek, behalve als deze activiteiten een onlosmakelijk onderdeel vormen van een handelsactiviteit.]1
2. Paritair Subcomité voor het koetswerk, te weten, de ondernemingen die, met uitsluiting van die welke ressorteren onder het Paritair Comité voor de metaal-, machine- en elektrische bouw of het Paritair Comité voor het garagebedrijf, zich hoofdzakelijk bezighouden met :
a) de herstelling van plaatwerk en spuitwerk van het koetswerk van motorvoertuigen;
b) de ombouw, de herstelling of het rechten van chassis van al dan niet gemotoriseerde wegvoertuigen;
c) de constructie en de ombouw, in beperkte serie en buiten serie, van het koetswerk van al dan niet gemotoriseerde wegvoertuigen, van cabines, aanhangwagens en opleggers; onder beperkte serie en buiten serie moet begrepen worden de vervaardiging op niet-industriële basis.
[1 Het paritair subcomité is niet bevoegd voor de ondernemingen gelijkgesteld met ondernemingen die voor rekening van derden uitsluitend logistieke activiteiten uitoefenen zoals bepaald in het bevoegdheidsgebied van het Paritair Comité voor het vervoer en de logistiek, behalve als deze activiteiten een onlosmakelijk onderdeel vormen van een handelsactiviteit.]1
3. Paritair Subcomité voor de edele metalen, te weten, de ondernemingen die, met uitsluiting van die welke ressorteren onder het Paritair Comité voor de metaal-, machine- en elektrische bouw, zich hoofdzakelijk bezighouden met :
a) de fabricage van en de herstelling, onderhoud en/of handel (invoer, uitvoer, groot- en/of kleinhandel) van alle horlogerieartikelen, juwelen, goud- en/of zilverwerk;
b) het vergulden, verzilveren, rhodiëren van alle horlogerieartikelen, juwelen, goud- en/of zilverwerk;
c) het polijsten van horlogerieartikelen, juwelen, goud- en/of zilverwerk;
d) de fabricage en de herstelling van de medailles in alle metalen;
e) het graveren op edele metalen;
f) het zetten van edelstenen.
```

### joint-subcommittees-royal-decree-1985-03-13 p-8965a4b8e62645e9a98440ca (context by lk-03c0d229-8028-4ecc-8fed-83acfc4b1190)

```text
4. Paritair Subcomité voor de metaalhandel, te weten, de ondernemingen die, met uitsluiting van die welke ressorteren onder het Paritair Comité voor de metaal-, machine- en elektrische bouw, het Paritair Comité voor het garagebedrijf, het Paritair Comité voor de warenhuizen of het Paritair Comité voor de grote kleinhandelszaken, zich hoofdzakelijk bezighouden met :
a) de groothandel (met inbegrip van de import-export) of de kleinhandel in de hieronder vermelde ontwerpen, zelfs indien zij deze voorwerpen en/of toestellen gewoonlijk bewerken, afwerken, onderhouden, herstellen of plaatsen, voor zover deze ondernemingen niet ressorteren onder het Paritair Subcomité voor de elektriciens : installatie en distributie of onder het Paritair Subcomité voor de edele metalen :
1° materieel voor de burgerlijke bouwkunde en/of voor intern transport,
2° fietsen,
3° landbouwmateriaal, met inbegrip van de landbouwtractoren,
4° elektrische en elektronische toestellen en materieel die specifiek bestemd zijn voor al dan niet gemotoriseerde wegvoertuigen,
5° mechanische, elektrische of elektronische kantoormachines,
6° evenals elk ander voorwerp in metaal en/of mechanisch toestel;
b) de handel in kroonluchters;
c) de handel in sanitair en centrale verwarming zonder plaatsing;
d) de exploitatie, met inbegrip van de herstelling of het onderhoud van verkoopautomaten, biljarten en andere elektrische of elektronische spelen.
e) [1 het verrichten van één of meerdere handelingen met betrekking tot de behandeling of distributie van goederen voor ondernemingen die vallen onder de bevoegdheid van het Paritair Subcomité voor de metaalhandel of voor in het buitenland gevestigde ondernemingen, die een zelfde activiteit uitoefenen zoals bepaald in dit punt, op voorwaarde dat deze activiteiten een onlosmakelijk onderdeel vormen van een handelsactiviteit. Onder het verrichten van één of meerdere handelingen met betrekking tot de behandeling of distributie van goederen wordt verstaan : het opslaan, het stouwen, het verzenden, het verpakken of herverpakken in kleinere eenheden, het merken of alle andere activiteiten gericht op de bewaring, de verkoop of de levering van goederen. Het paritair subcomité is niet bevoegd wanneer de onderneming hoofdzakelijk het vervoer voor rekening van derden verricht of wanneer zij valt onder de bevoegdheid van het Paritair Comité voor het havenbedrijf.]1
[1 Het paritair subcomité is niet bevoegd voor de ondernemingen gelijkgesteld met ondernemingen die voor rekening van derden uitsluitend logistieke activiteiten uitoefenen zoals bepaald in het bevoegdheidsgebied van het Paritair Comité voor het vervoer en de logistiek, behalve als deze activiteiten een onlosmakelijk onderdeel vormen van een handelsactiviteit.]1
----------
(1)<KB 2012-10-24/12, art. 1, 008; Inwerkingtreding : 23-12-2012>
```

### joint-subcommittees-royal-decree-1985-03-13 p-e367f87c55232d5dc054bf74 (context by lk-03c0d229-8028-4ecc-8fed-83acfc4b1190)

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
Dossiernummer : 1985031335
Naar boven
Naar boven
```

### joint-subcommittees-royal-decree-1985-03-13 p-ce33cd4db86655bbf47faecd (cited by lk-03c0d229-8028-4ecc-8fed-83acfc4b1190)

```text
Titel
1985012194
13 MAART 1985. - Koninklijk besluit tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van paritaire subcomités voor de sectors die aan de metaal-, machine- en elektrische bouw verwant zijn en tot vaststelling van het aantal leden ervan. (NOTA : Raadpleging van vroegere versies vanaf 05-10-1985 en tekstbijwerking tot 13-12-2012)
Bron: Tewerkstelling en Arbeid
Publicatie: 16 april 1985
Nummer: 1985012194
bladzijde: 5207
Dossiernummer: 1985-03-13/35
Inwerkingtreding : 26 april 1985
7 gearchiveerde versies
5 uitvoeringbesluiten
```

### joint-subcommittees-royal-decree-1985-03-13 p-2021504232c8b42fe26d2d76 (context by lk-03c0d229-8028-4ecc-8fed-83acfc4b1190)

```text
Inhoudstafel
```

### labour-act-1971 p-0eee8e198ce7f5e34d6a54a9 (context by lk-09806f46-470f-4bb7-a006-ce4ceb6e07c5)

```text
Art. 28. § 1. De maximumgrenzen van de arbeidsduur bepaald door of krachtens de bepalingen van deze afdeling, mogen worden ingekort ingevolge een algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
§ 2. In de bedrijven of bedrijfstakken waar ongezonde, gevaarlijke of lastige arbeid wordt verricht, kan de Koning de arbeidsduur, zo nodig geleidelijk, onder bepaalde voorwaarden of voor bepaalde categorieën van werknemers, tot (minder dan 40 uren) per week verminderen. <W 20-07-1978, art. 1>
§ 3. De verkortingen van de arbeidsduur die uit de toepassing van deze wet voortvloeien, mogen in geen geval loonsverlaging tot gevolg hebben.
(§ 4. Voor de toepassing van de artikelen 26bis en 29 wordt rekening gehouden met de arbeidsduur zoals vastgesteld bij de collectieve arbeidsovereenkomst (gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités) die in de onderneming van toepassing is zelfs indien deze niet bij koninklijk besluit algemeen verbindend werd verklaard.) <KBN225 7-12-1983, art. 8> <W 1985-01-22/30, art. 82, 002>
```

### labour-act-1971 p-1457fc4996abf1e76d9c1b92 (cited by lk-09806f46-470f-4bb7-a006-ce4ceb6e07c5)

```text
Art. 29.<KBN225 07-12-1983, art. 9> § 1. Overwerk wordt betaald tegen een bedrag dat ten minste 50 pct. hoger is dan het gewone loon. Deze vermeerdering bedraagt 100 pct. voor overwerk op zondag of op de rustdagen toegekend krachtens de wetgeving op de betaalde feestdagen.
§ 2. (Voor de toepassing van dit artikel wordt als overwerk aangemerkt, arbeid verricht boven 9 uren per dag of 40 uren per week of boven de lagere grenzen vastgesteld overeenkomstig artikel 28.
In afwijking van het eerste lid wordt de arbeid verricht met naleving van de voorwaarden en de grenzen die van toepassing zijn op een arbeidsregeling bedoeld bij de artikelen 20, [2 20bis, 20bis/1, 20ter, 20quater,]2 22, 1° en 2°, en 23, niet als overwerk aangemerkt.) <W 1985-01-22/30,art. 83, 002>
(§ 3. De Koning kan sommige prestaties van deeltijds tewerkgestelde werknemers, die de bij de vorige paragraaf vastgestelde grenzen niet bereiken, met overwerk gelijkstellen.) <W 1989-12-22/31, art. 183, 006; Inwerkingtreding : 09-01-1990>
(§ 4. Een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités kan toelaten dat de krachtens § 1 verschuldigde toeslag in bijkomende inhaalrust wordt omgezet.
In het kader van dergelijke overeenkomst geeft elk uur overwerk, dat met een toeslag van 50 % moet worden betaald, recht op ten minste een half uur inhaalrust, terwijl elk uur overwerk, dat met een toeslag van 100 % wordt betaald, recht geeft op ten minste één uur inhaalrust.) <W 1993-06-10/32, art. 12, 009; Inwerkingtreding : 10-07-1993>
----------
(1)<W 2017-03-05/03, art. 69, 038; Inwerkingtreding : 01-02-2017>
(2)<W 2022-10-03/06, art. 9, 047; Inwerkingtreding : 20-11-2022>
Afdeling 3. - Arbeidstijdregeling voor jeugdige werknemers.
```

### labour-act-1971 p-fdb0b025ce4eb15762f41169 (context by lk-09806f46-470f-4bb7-a006-ce4ceb6e07c5)

```text
Art. 30. Voor de toepassing van deze afdeling wordt verstaan onder :
1° feestdagen : de feestdagen vastgesteld met toepassing van de wetgeving op de betaalde feestdagen;
2° overwerk : arbeid verricht boven het aantal arbeidsuren bepaald door of krachtens artikel 31, alsmede de arbeid die als overwerk wordt aangemerkt overeenkomstig artikel 29, § 2, ongeacht of de jeugdige werknemer al dan niet onder de toepassing van afdeling II valt.
(3° Arbeidsduur : de tijd gedurende welke de jeugdige werknemer ter beschikking is van één of meer werkgevers.) <W 1995-03-21/32, art. 6, 012; Inwerkingtreding : 01-05-1995>
```

### labour-act-1971 p-aed6f064a130d2550d5d5ae8 (context by lk-09806f46-470f-4bb7-a006-ce4ceb6e07c5)

```text
Art. 25. <KBN225 07-12-1983, art. 4> Om het hoofd te bieden aan een buitengewone vermeerdering van werk mogen de grenzen, vastgesteld bij of krachtens de bepalingen van deze afdeling, overschreden worden ingevolge een toelating verleend door de door de Koning aangewezen ambtenaar, mits akkoord van de vakbondsafvaardiging van de onderneming wanneer er een bestaat.
```

### labour-act-1971 p-51ce779de9f4a93954cf8def (cited by lk-09806f46-470f-4bb7-a006-ce4ceb6e07c5)

```text
Art. 25bis.[1 § 1. Op initiatief van de werknemer en met zijn akkoord kunnen de grenzen vastgesteld door of krachtens deze afdeling worden overschreden met maximum [2 360 uren]2 per kalenderjaar. Deze overschrijding is slechts mogelijk in de mate dat de werkgever deze uren wenst te laten presteren.
[2 ...]2.
§ 2. [2 Het akkoord van de werknemer wordt uitdrukkelijk, voorafgaand, schriftelijk en voor een bepaalde duur van een jaar vastgesteld. Het akkoord wordt telkens stilzwijgend verlengd voor een nieuwe periode van een jaar. Het akkoord kan te allen tijde door elke partij schriftelijk worden opgezegd mits naleving van een opzeggingstermijn van een maand die ingaat de dag na de opzegging.
De werkgever kan de werknemer niet verplichten dergelijk akkoord te aanvaarden noch hem onderwerpen aan een nadelige behandeling omwille van zijn weigering om dergelijk akkoord te aanvaarden]2.]1
[2 § 3. Het overloon bepaald bij artikel 29, § 1, is niet van toepassing op 240 uren van de 360 uren bedoeld in paragraaf 1.
§ 4. Dit artikel is niet van toepassing op de werknemers die hun arbeidsprestaties verminderen in het kader van hoofdstuk IV, afdeling 5, van de herstelwet van 22 januari 1985 houdende sociale bepalingen.
Een deeltijdse werknemer, buiten het kader van hoofdstuk IV, afdeling 5, van de voormelde herstelwet van 22 januari 1985, kan slechts toepassing maken van dit artikel wanneer zich een tijdelijke vermeerdering van werk voordoet en op voorwaarde dat hij al minstens drie jaar werkt op basis van een deeltijdse arbeidsovereenkomst als bedoeld in artikel 11bis van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
Het tweede lid geldt niet voor deeltijdse werknemers die op de datum van bekendmaking in het Belgisch Staatsblad van de wet van 18 mei 2026 houdende wijzigingen met betrekking tot de regeling van de vrijwillige overuren en van het Sociaal Strafwetboek verbonden waren door een akkoord als bedoeld in dit artikel met de desbetreffende werkgever.]2
----------
(1)<Ingevoegd bij W 2017-03-05/03, art. 4, 038; Inwerkingtreding : 01-02-2017>
(2)<W 2026-05-18/09, art. 2, 051; Inwerkingtreding : 01-04-2026>
```

### labour-act-1971 p-e680b244339027f674172ea0 (context by lk-09806f46-470f-4bb7-a006-ce4ceb6e07c5)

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

### labour-act-1971 p-d0b525ae0915dfbbda2ec0e4 (context by lk-09806f46-470f-4bb7-a006-ce4ceb6e07c5)

```text
Art. 2. <W 1992-08-05/42, art. 6, 008; Inwerkingtreding : 01-02-1993> Voor de toepassing van deze wet wordt verstaan onder " jeugdige werknemers " : minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht.
De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar.
```

### labour-act-1971 p-a4d828ee38eeebc38b66f114 (cited by lk-09806f46-470f-4bb7-a006-ce4ceb6e07c5)

```text
Art. 3. § 1. De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op: <W 1998-12-04/31, art. 2, 1°, 019; Inwerkingtreding : 27-12-1998>
1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;
2° (Opgeheven) <W 1996-12-06/30, art. 5, 016; Inwerkingtreding : 03-01-1997>;
3° de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;
4° (...); <W 2005-07-20/41, art. 93, 025; Inwerkingtreding : 01-10-2005>
5° het varend personeel van de visserijbedrijven (...); <W 2006-07-20/39, art. 249, 026; Inwerkingtreding : 07-08-2006>
6° (...) <W 2002-08-02/45, art. 92, 022 Inwerkingtreding : 29-08-2002>
§ 2. De bepalingen van hoofdstuk III, afdeling 1, die de zondagsrust betreffen, zijn bovendien niet van toepassing op:
1° het varend personeel tewerkgesteld aan werken van vervoer te water, met uitzondering van de werknemers die verbonden zijn door een arbeidsovereenkomst voor binnenschippers;
2° de werknemers tewerkgesteld in onderwijsinstellingen.
§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op: <W 1998-12-04/31, art. 2, 2°, 019; Inwerkingtreding : 27-12-1998>
1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;
2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;
3° de handelsvertegenwoordigers.
```

### labour-act-1971 p-652c3ddbd48a1e971a078a4a (cited by lk-09806f46-470f-4bb7-a006-ce4ceb6e07c5)

```text
Art. 3bis. <Ingevoegd bij W 1996-12-06/30, art. 6; Inwerkingtreding : 03-01-1997> De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders. <W 1998-12-04/31, art. 3, 019; Inwerkingtreding : 27-12-1998>
De Koning kan, op voorstel van het bevoegd paritair orgaan, en onder de door Hem bepaalde voorwaarden en modaliteiten, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders.
Bij ontstentenis van het in het tweede lid bedoeld voorstel en na advies van de Nationale Arbeidsraad, kan de Koning, onder de door Hem bepaalde voorwaarden en modaliteiten, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders.
```

### labour-act-1971 p-f7e82da32a5c0b51abd959f6 (cited by lk-09806f46-470f-4bb7-a006-ce4ceb6e07c5)

```text
Art. 3ter.<W 2002-08-02/45, art. 93, 022 Inwerkingtreding : 29-08-2002> De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts.
[1 ...]1
----------
(1)<W 2010-12-12/05, art. 12, 031; Inwerkingtreding : 01-02-2011>
```

### labour-act-1971 p-f1b8c62efd02123abf4c32cf (cited by lk-09806f46-470f-4bb7-a006-ce4ceb6e07c5)

```text
Art. 3quater. <Ingevoegd bij W 2006-07-20/39, art. 250; Inwerkingtreding : 07-08-2006> De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, en volgens de voorwaarden en nadere regelen die Hij bepaalt, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht. De Koning kan eveneens specifieke bepalingen voor deze categorie van werknemers invoeren.
```

### labour-act-1971 p-0a57ed0212a3f3bb5ba3e222 (context by lk-09806f46-470f-4bb7-a006-ce4ceb6e07c5)

```text
Art. 4. De Koning kan op voorstel van de bevoegde paritaire comités en na advies van de Nationale Arbeidsraad, de in artikel 3 genoemde bepalingen zo nodig onder door Hem te stellen voorwaarden, geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen.
Wanneer de Nationale Arbeidsraad de functie vervult die door het eerste lid aan de paritaire comités is opgedragen, beraadslaagt en beslist hij alleen dan geldig wanneer ten minste de helft van de leden die de werkgevers vertegenwoordigen en de helft van de leden die de werknemers vertegenwoordigen aanwezig zijn. Alleen de vertegenwoordigers van de werkgevers en de vertegenwoordigers van de werknemers hebben beslissende stem. Het voorstel moet bovendien worden genomen met eenparigheid van stemmen.
```

### flemish-enforcement-framework-decree-2023 p-a52a327e2e055e740903b4bb (context by lk-18b4daa6-c8b1-4170-92cf-d43b20e1da37)

```text
Art. 84. § 1. De entiteit die bevoegd is voor het beleidsveld Justitie en Handhaving neemt alle rechtspraak over de handhaving van Vlaamse regelgeving, met inbegrip van de beslissingen die het met toepassing van paragraaf 2 heeft ontvangen, op in een elektronische databank, die via het internet vrij raadpleegbaar is. De entiteit die bevoegd is voor het beleidsveld Justitie en Handhaving is voor deze databank de verwerkingsverantwoordelijke in de zin van artikel 4, 7), van de algemene verordening gegevensbescherming.
De arrestendatabank biedt een inzicht in de rechterlijke beoordeling van concrete acties van toezicht, opsporing, vervolging, sanctionering, beveiliging en herstel op grond van Vlaamse regelgeving, zowel voor het verleden als het heden.
De beslissingen, vermeld in het eerste lid, kunnen persoonsgegevens bevatten met betrekking tot vervolgde personen, getuigen, magistraten, deskundigen, toezichthouders of andere vaststellers, beboetingsinstanties, herstelinstanties, houders van zakelijke rechten en burgerlijke of tussenkomende partijen.
De beslissingen, vermeld in het eerste lid, worden bekendgemaakt volgens de regels die van toepassing zijn op het rechtscollege dat ze heeft gewezen. Als de voormelde regels ontbreken, worden de beslissingen, vermeld in het eerste lid geanonimiseerd, tenzij hierdoor het doel, vermeld in het tweede lid, niet kan worden bereikt. In dat laatste geval worden gepseudonimiseerde gegevens gebruikt, of, wanneer ook dit niet volstaat, niet-gepseudonimiseerde gegevens.
§ 2. De griffies van de hoven en rechtbanken bezorgen alle beslissingen op strafgebied die gegrond zijn op strafbaarstellingen in Vlaamse regelgeving aan de entiteit, vermeld in paragraaf 1.
De entiteit, vermeld in paragraaf 1, bezorgt de ontvangen beslissingen onmiddellijk aan de bevoegde administratie, die oordeelt of er burgerlijke of administratieve gevolgen aan moeten worden verbonden.
De entiteit, vermeld in paragraaf 1, houdt alleen de volgende gegevens bij over de ontvangen beslissingen:
1° de datum van ontvangst;
2° het rolnummer;
3° de datum van de beslissing;
4° de naam van het rechtscollege;
5° de datum waarop de eindbeslissing is bezorgd aan de bevoegde administratie.
Afdeling 4. - Publiciteitsverplichtingen
```

### flemish-enforcement-framework-decree-2023 p-4afd6041582b60248bdea64e (cited by lk-18b4daa6-c8b1-4170-92cf-d43b20e1da37)

```text
Art. 85. § 1. Dagvaardingen en andere gedinginleidende akten die als doel hebben om publieke herstelmaatregelen op te leggen met rechtstreekse impact op specifieke onroerende goederen of de zakelijke rechten die daaraan verbonden zijn, worden op straffe van onontvankelijkheid overgeschreven conform artikel 84 van de hypotheekwet van 16 december 1851.
Als ze een rechtstreekse impact hebben op specifieke onroerende goederen of de zakelijke rechten die daaraan verbonden zijn, worden de volgende zaken overgeschreven binnen zestig dagen na hun dagtekening:
1° kennisgevingen als vermeld in artikel 53 en 57;
2° herstelschikkingen.
Van rechtstreekse impact als vermeld in het eerste en tweede lid, is sprake als de beoogde of opgelegde herstelmaatregelen:
1° verplichten om werkzaamheden uit te voeren die principieel door Vlaamse regelgeving aan een vergunning of toelating zijn onderworpen;
2° verplichten om een activiteit te staken of te wijzigen die aan het onroerend goed verbonden is en principieel door Vlaamse regelgeving aan een vergunning of toelating is onderworpen.
§ 2. Elke bestuurlijke of gerechtelijke eindbeslissing die in de zaak gewezen is, wordt op de kant van de overschrijving, vermeld in paragraaf 1, ingeschreven. Als een overschrijving ontbreekt, wordt de eindbeslissing ingeschreven op de kant van de overschrijving van de titel van verkrijging.
§ 3. De bevoegde herstelinstantie levert, ambtshalve of op vraag van een belanghebbende of een instrumenterende ambtenaar, een attest van doorhaling af, wanneer de in een bestuurlijke of gerechtelijke eindbeslissing oplegde publieke herstelmaatregelen uitgevoerd, ingetrokken of niet langer uitvoerbaar zijn. Dat attest kan worden ingeschreven onder de kantmelding, vermeld in paragraaf 2.
Voor de toepassing van het eerste lid wordt het attest van uitvoering, vermeld in artikel 72, gelijkgesteld met een attest van doorhaling.
§ 4. Zolang geen attest van doorhaling als vermeld in paragraaf 3, is ingeschreven onder de inschrijving van de bestuurlijke of gerechtelijke eindbeslissing, moet de instrumenterende ambtenaar naar aanleiding van een authentieke akte die strekt tot de overdracht van een zakelijk recht, in een afzonderlijke akte er melding van maken dat er definitieve publieke herstelmaatregelen rusten op het over te dragen goed of recht. De akte verleent de bevoegde herstelinstantie het recht om de publieke herstelmaatregelen in de plaats en op kosten van de nieuwe titularis uit te voeren, onverminderd de verplichtingen van de personen ten aanzien van wie die maatregelen zijn bevolen, en op voorwaarde dat de titel tegen die laatsten nog altijd uitvoerbaar is.
De kosten die verbonden zijn aan de afzonderlijke akte, vermeld in het eerste lid, vallen altijd ten laste van de overdrager van het zakelijk recht. De instrumenterende ambtenaar stuurt een afschrift van die akte naar de bevoegde herstelinstantie, en is ertoe gehouden de grosse op verzoek van de bevoegde herstelinstantie af te leveren.
§ 5. De overschrijving, vermeld in paragraaf 1, is niet langer verplicht als het over te schrijven document al is opgenomen in het maatregelenregister, vermeld in artikel 81.
Zodra een overschrijving als vermeld in paragraaf 1, heeft plaatsgevonden, blijven de navolgende kantmeldingen, vermeld in paragraaf 2 en 3, verplicht, ook al zijn de te kantmelden documenten opgenomen in het maatregelenregister, vermeld in artikel 81.
Wanneer, in toepassing van het eerste lid, het in het maatregelenregister opgenomen document niet wordt overgeschreven, blijft de instrumenterende ambtenaar verplicht de afzonderlijke akte, vermeld in paragraaf 4, te verlijden, zolang het attest van doorhaling, vermeld in paragraaf 3, niet is opgenomen in het maatregelenregister.
```

### flemish-enforcement-framework-decree-2023 p-f744e31c03d8860b622c3226 (context by lk-18b4daa6-c8b1-4170-92cf-d43b20e1da37)

```text
Art. 85 TOEKOMSTIG RECHT.
§ 1. Dagvaardingen en andere gedinginleidende akten die als doel hebben om publieke herstelmaatregelen op te leggen met rechtstreekse impact op specifieke onroerende goederen of de zakelijke rechten die daaraan verbonden zijn, worden op straffe van onontvankelijkheid overgeschreven conform artikel 84 van de hypotheekwet van 16 december 1851.
Als ze een rechtstreekse impact hebben op specifieke onroerende goederen of de zakelijke rechten die daaraan verbonden zijn, worden de volgende zaken overgeschreven binnen zestig dagen na hun dagtekening:
1° kennisgevingen als vermeld in artikel 53 en 57;
2° herstelschikkingen.
Van rechtstreekse impact als vermeld in het eerste en tweede lid, is sprake als de beoogde of opgelegde herstelmaatregelen:
1° verplichten om werkzaamheden uit te voeren die principieel door Vlaamse regelgeving aan een vergunning of toelating zijn onderworpen;
2° verplichten om een activiteit te staken of te wijzigen die aan het onroerend goed verbonden is en principieel door Vlaamse regelgeving aan een vergunning of toelating is onderworpen;
[1 3° leiden tot het gedogen van een aan een onroerend goed verbonden onregelmatigheid in de zin van artikel 70, § 7]1.
§ 2. Elke bestuurlijke of gerechtelijke eindbeslissing die in de zaak gewezen is, wordt op de kant van de overschrijving, vermeld in paragraaf 1, ingeschreven. Als een overschrijving ontbreekt, wordt de eindbeslissing ingeschreven op de kant van de overschrijving van de titel van verkrijging.
§ 3. De bevoegde herstelinstantie levert, ambtshalve of op vraag van een belanghebbende of een instrumenterende ambtenaar, een attest van doorhaling af, wanneer de in een bestuurlijke of gerechtelijke eindbeslissing oplegde publieke herstelmaatregelen uitgevoerd, ingetrokken of niet langer uitvoerbaar zijn. Dat attest kan worden ingeschreven onder de kantmelding, vermeld in paragraaf 2.
Voor de toepassing van het eerste lid wordt het attest van uitvoering, vermeld in artikel 72, gelijkgesteld met een attest van doorhaling.
§ 4. Zolang geen attest van doorhaling als vermeld in paragraaf 3, is ingeschreven onder de inschrijving van de bestuurlijke of gerechtelijke eindbeslissing, moet de instrumenterende ambtenaar naar aanleiding van een authentieke akte die strekt tot de overdracht van een zakelijk recht, in een afzonderlijke akte er melding van maken dat er definitieve publieke herstelmaatregelen rusten op het over te dragen goed of recht. De akte verleent de bevoegde herstelinstantie het recht om de publieke herstelmaatregelen in de plaats en op kosten van de nieuwe titularis uit te voeren, onverminderd de verplichtingen van de personen ten aanzien van wie die maatregelen zijn bevolen, en op voorwaarde dat de titel tegen die laatsten nog altijd uitvoerbaar is.
De kosten die verbonden zijn aan de afzonderlijke akte, vermeld in het eerste lid, vallen altijd ten laste van de overdrager van het zakelijk recht. De instrumenterende ambtenaar stuurt een afschrift van die akte naar de bevoegde herstelinstantie, en is ertoe gehouden de grosse op verzoek van de bevoegde herstelinstantie af te leveren.
§ 5. De overschrijving, vermeld in paragraaf 1, is niet langer verplicht als het over te schrijven document al is opgenomen in het maatregelenregister, vermeld in artikel 81.
Zodra een overschrijving als vermeld in paragraaf 1, heeft plaatsgevonden, blijven de navolgende kantmeldingen, vermeld in paragraaf 2 en 3, verplicht, ook al zijn de te kantmelden documenten opgenomen in het maatregelenregister, vermeld in artikel 81.
Wanneer, in toepassing van het eerste lid, het in het maatregelenregister opgenomen document niet wordt overgeschreven, blijft de instrumenterende ambtenaar verplicht de afzonderlijke akte, vermeld in paragraaf 4, te verlijden, zolang het attest van doorhaling, vermeld in paragraaf 3, niet is opgenomen in het maatregelenregister.
----------
(1)<DVR 2026-06-05/07, art. 83, 006; Inwerkingtreding : 08-09-2026>
HOOFDSTUK 10. - Aanvullende bepalingen
```

### flemish-enforcement-framework-decree-2023 p-3ef2416e7e6f31b79f75d3f7 (context by lk-18b4daa6-c8b1-4170-92cf-d43b20e1da37, lk-19c45514-4f95-44f9-9623-12566348beed, lk-2c646927-3d97-4588-bb72-4c4d832e8508, lk-6142f52c-9acf-487e-9a35-3f3a34b086ee, lk-7cc670dd-4345-4c12-a648-dbfe6bfbdaf0)

```text
33° Vlaamse regelgeving: de normen die rechtstreeks op de rechtsonderhorige van toepassing zijn en die een aangelegenheid regelen waarvoor het Vlaamse Gewest of de Vlaamse Gemeenschap bevoegd is;
34° Vlaamse Toezichtcommissie voor de verwerking van persoonsgegevens: de Vlaamse Toezichtcommissie voor de verwerking van persoonsgegevens, vermeld in artikel 10/1 van het decreet van 18 juli 2008 betreffende het elektronische bestuurlijke gegevensverkeer.
----------
(1)<DVR 2026-06-05/07, art. 68, 006; Inwerkingtreding : 08-09-2026>
```

### flemish-enforcement-framework-decree-2023 p-0684d32fe3afaa69f10edd69 (cited by lk-18b4daa6-c8b1-4170-92cf-d43b20e1da37, lk-19c45514-4f95-44f9-9623-12566348beed, lk-2c646927-3d97-4588-bb72-4c4d832e8508, lk-6142f52c-9acf-487e-9a35-3f3a34b086ee, lk-7cc670dd-4345-4c12-a648-dbfe6bfbdaf0)

```text
Art. 3. Dit decreet is volledig of gedeeltelijk van toepassing op Vlaamse regelgeving als dat bij decreet wordt bepaald en conform de voorwaarden die bepaald zijn in dat voormelde decreet.
In afwijking van het eerste lid zijn artikel 25, 26 en 84 van toepassing op alle Vlaamse regelgeving.
In afwijking van het eerste lid zijn artikel 4, 6 en 77 tot en met 83 van toepassing op Vlaamse regelgeving als de Vlaamse Regering dat bepaalt conform de voorwaarden die de Vlaamse Regering bepaalt.
Dit decreet is niet van toepassing bij de uitoefening van het administratief toezicht, vermeld in artikel 7 van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen.
```

### flemish-enforcement-framework-decree-2023 p-c1c60852399454e8235df631 (context by lk-18b4daa6-c8b1-4170-92cf-d43b20e1da37, lk-19c45514-4f95-44f9-9623-12566348beed, lk-2c646927-3d97-4588-bb72-4c4d832e8508, lk-6142f52c-9acf-487e-9a35-3f3a34b086ee, lk-7cc670dd-4345-4c12-a648-dbfe6bfbdaf0)

```text
Art. 4. § 1. Met behoud van de mogelijkheid om afschriften op analoge informatiedragers af te leveren, en behoudens technische onmogelijkheid, worden de volgende bestuursdocumenten, die worden opgesteld door de Vlaamse overheid, uitsluitend opgemaakt in elektronische vorm, en voorzien van een gekwalificeerde elektronische handtekening als vermeld in artikel 3, punt 12, van de verordening (EU) nr. 910/2014 van het Europees Parlement en de Raad van 23 juli 2014 betreffende elektronische identificatie en vertrouwensdiensten voor elektronische transacties in de interne markt en tot intrekking van Richtlijn 1999/93/EG:
1° de schriftelijke raadgevingen en de waarschuwingen, vermeld in artikel 10;
2° de processen-verbaal, de verslagen van vaststelling, de controleverslagen, vermeld in artikel 9, § 2, van dit decreet, en de administratieve verslagen, vermeld in artikel 9, § 3, van dit decreet;
3° de beslissingen en de kennisgevingen van de beboetingsinstanties, vermeld in artikel 38, § 2, eerste lid, artikel 39 tot en met 41, en artikel 44, 89 en 90 van dit decreet;
4° de geïntegreerde beslissingen, vermeld in artikel 57 van dit decreet, als de beboetingsinstantie en de herstelinstantie die de voormelde beslissingen hebben genomen, tot de Vlaamse overheid behoren;
5° de bestuursdocumenten, vermeld in artikel 82, eerste lid, 4°, van dit decreet, met uitzondering van herstelschikkingen die in een authentieke akte zijn opgenomen.
De Vlaamse Regering kan bijkomende voorwaarden opleggen voor de bestuursdocumenten, vermeld in het eerste lid, en categorieën van bestuursdocumenten uitsluiten voor bepaalde Vlaamse regelgeving. Zij bepaalt welke bestuursdocumenten, opgesteld op basis van Vlaamse regelgeving waarop dit decreet niet van toepassing is, overeenkomen met de in het eerste lid vermelde categorieën.
De in het eerste lid vermelde bestuursdocumenten worden bewaard in een digitaal klassement dat door de Vlaamse Regering ter beschikking wordt gesteld. Het digitaal klassement wordt beheerd door de entiteit die bevoegd is voor het beleidsveld Justitie en Handhaving.
Het digitaal klassement garandeert gedurende de volledige levenscyclus van de bestuursdocumenten dat:
1° er geen informatieverlies optreedt;
2° de leesbaarheid op lange termijn gegarandeerd blijft;
3° er geen wijzigingen doorgevoerd kunnen worden;
4° de vertrouwelijkheid van de persoonsgegevens gegarandeerd blijft;
5° elke actie die impact kan hebben op de integriteit en de authenticiteit van het bestuursdocument, wordt geregistreerd, met inbegrip van de gegevens die het mogelijk maken de identiteit van de dader of daders vast te stellen.
§ 2. De volgende bestuursdocumenten worden ook opgenomen in het digitaal klassement, vermeld in paragraaf 1, derde lid:
1° andere bestuursdocumenten dan de bestuursdocumenten, vermeld in paragraaf 1, die door de beboetingsinstantie of de herstelinstantie worden toegevoegd aan respectievelijk het bestuurlijk sanctiedossier of het hersteldossier;
2° de beslissingen die genomen zijn naar aanleiding van een administratief of jurisdictioneel beroep tegen de beslissingen, vermeld in paragraaf 1, eerste lid.
§ 3. Behoudens technische onmogelijkheid worden de toegankelijkheid en kennisgeving van de bestuursdocumenten, vermeld in paragraaf 1 en 2, voor bestuurlijke overheden en het openbaar ministerie, verzekerd op elektronische wijze, via een beveiligd portaal.
In de mate waarin deze registers toegang verlenen tot de bestuursdocumenten, vermeld in paragraaf 1 en 2, worden ook het bestuurlijk sanctieregister, vermeld in artikel 77, en het maatregelenregister, vermeld in artikel 81, beschouwd als een beveiligd portaal als vermeld in het eerste lid.
De overheidsinstantie die bevoegd is voor de kennisgeving of om de digitale toegang te verlenen, verifieert het recht om de bestuursdocumenten via het beveiligd portaal, vermeld in het eerste lid, te raadplegen. De voormelde verificatie gebeurt met een techniek of procedure die het gebruiksrecht van de persoon waarborgt op een aantoonbare wijze, die aan de omstandigheden is aangepast. De overheidsinstantie stelt die techniek of procedure en de daarbij geraadpleegde informatiebronnen vast.
```

### flemish-enforcement-framework-decree-2023 p-e570d89e0b52a657cfb5da18 (context by lk-19c45514-4f95-44f9-9623-12566348beed)

```text
Art. 50. § 1. Behalve als de Vlaamse regelgeving zelf verjaringstermijnen bepaalt, verjaart het recht om publieke herstelmaatregelen op te leggen of te doen leggen na vijf jaar vanaf de dag waarop de herstelinstantie via een proces-verbaal of verslag van vaststelling kennis heeft gekregen van de publieke schade of van de verzwaring ervan en de identiteit van de overtreder, vermeld in artikel 47.
Het recht, vermeld in het eerste lid, verjaart in ieder geval twintig jaar nadat het misdrijf, de inbreuk of de normschending is gepleegd.
De gemeenrechtelijke schorsings- en stuitingsgronden van burgerlijke rechtsvorderingen uit onrechtmatige daad zijn van toepassing op de verjaringstermijnen, vermeld in het eerste en tweede lid.
De verjaring van het recht om publieke herstelmaatregelen op te leggen of te doen opleggen blijft geschorst:
1° voor de publieke herstelvordering: zodra ze tijdig en regelmatig aanhangig is gemaakt bij de rechter totdat een in kracht van gewijsde gegane beslissing het geding heeft beëindigd;
2° voor bestuurlijke publieke herstelmaatregelen: gedurende de termijn waarin de bestuurlijke maatregelen het voorwerp uitmaken van een administratief of jurisdictioneel beroep;
3° gedurende de termijn, verleend voor de vrijwillige uitvoering van publieke herstelmaatregelen;
4° gedurende de termijn, bedoeld in artikel 49, tweede lid.
§ 2. In afwijking van paragraaf 1 kan het recht om publieke herstelmaatregelen op te leggen nooit verjaren voor het verval van de strafvordering of de mogelijkheid om een bestuurlijke sanctie op te leggen.
§ 3. De overschrijding van de redelijke termijn wordt in de beslissing van de rechter of de bestuurlijke herstelbeslissing vastgesteld. Waar dat nodig is, kan rechtsherstel als vermeld in artikel 41 van het Europees Verdrag tot Bescherming van de Rechten van de Mens en de Fundamentele Vrijheden geboden worden door in de beslissing te voorzien in een evenredige tussenkomst van de overheid waartoe de herstelinstantie behoort, in de kosten die verbonden zijn aan het bepalen en de uitvoering van de publieke herstelmaatregel, of door een vermindering van het te betalen bedrag, vermeld in artikel 48, § 3, van dit decreet. Hierbij wordt rekening gehouden met het rechtsherstel dat in relatie tot de vastgestelde overschrijding eventueel al is verleend door de rechter of door de beboetingsinstantie, met toepassing van artikel 33 van dit decreet of artikel 21ter van de wet van 17 april 1878 houdende de voorafgaande titel van het Wetboek van Strafvordering.
```

### flemish-enforcement-framework-decree-2023 p-cdbf79913782c39f7e1094a7 (cited by lk-19c45514-4f95-44f9-9623-12566348beed)

```text
Art. 51. Bestuurlijk opgelegde publieke herstelmaatregelen kunnen worden opgeheven of gewijzigd door een bevoegde herstelinstantie van hetzelfde bestuursniveau als de herstelinstantie die de maatregel heeft opgelegd.
Wanneer de maatregelen, vermeld in het eerste lid, zijn opgenomen in een beslissing die niet meer vatbaar is voor een georganiseerd administratief beroep of een jurisdictioneel beroep, kunnen de maatregelen enkel nog worden opgeheven of gewijzigd in een van de volgende omstandigheden:
1° de maatregel blijkt niet werkzaam;
2° de maatregel is niet langer actueel;
3° de maatregel moet worden aangepast aan gewijzigde omstandigheden.
Afdeling 2. - Bestuurlijke herstelprocedure
```

### flemish-enforcement-framework-decree-2023 p-7f1f87e79c4e28b5046e569c (context by lk-19c45514-4f95-44f9-9623-12566348beed)

```text
Art. 52. De herstelinstantie kan aan overtreders met een herstelplicht publieke herstelmaatregelen opleggen, zo nodig aangevuld met inperkende maatregelen en de betaling van kosten om de vereiste maatregelen te bepalen. Dat gebeurt via een bestuurlijke herstelbeslissing in de vorm van bestuursdwang of een bestuurlijk herstelbevel.
Bestuursdwang laat de herstelinstantie toe om onmiddellijk tot de ambtshalve uitvoering van de publieke herstelmaatregel over te gaan, in de plaats en op kosten van de overtreder. Tot bestuursdwang wordt buiten de context van een bestuurlijk herstelbevel alleen besloten als het herstel van de publieke schade, door de urgentie die er mee gepaard gaat of de specifieke aard daarvan, niet kan worden overgelaten aan de herstelplichtige, en alleen door de herstelinstantie zelf kan worden gerealiseerd.
In een bestuurlijk herstelbevel wordt aan de overtreder een hersteltermijn toegekend om de opgelegde publieke herstelmaatregel zelf uit te voeren en om daarvan het bewijs te leveren. De overschrijding van de voormelde termijn geeft aanleiding tot het verbeuren van een dwangsom of de toepassing van bestuursdwang.
Een bestuurlijk herstelbevel waarin tot een dwangsom wordt beslist als vermeld in het derde lid, vermeldt het bedrag van de dwangsom, en of de dwangsom hetzij op een bedrag ineens, hetzij op een bedrag per tijdseenheid of per overtreding wordt vastgesteld. De dwangsom kan worden verbonden aan het geheel van de oplegde maatregelen of aan elke maatregel afzonderlijk, zonder dat ze betrekking kan hebben op de betaling van geldsommen.
```

### flemish-enforcement-framework-decree-2023 p-e05b88dc9164b3bf1f964522 (context by lk-2c646927-3d97-4588-bb72-4c4d832e8508)

```text
Art. 27 TOEKOMSTIG RECHT.
§ 1. De bestuurlijke sanctie kan worden opgelegd aan personen die het misdrijf of de inbreuk hebben uitgevoerd, er opdracht toe hebben gegeven of er hun medewerking aan hebben verleend.
§ 2. Een bestuurlijke sanctie kan worden opgelegd aan rechtspersonen voor misdrijven en inbreuken die hetzij een intrinsiek verband hebben met de verwezenlijking van hun doel of de waarneming van hun belangen, of die, naar blijkt uit de concrete omstandigheden, voor hun rekening zijn gepleegd. Als een bestuurlijke sanctie wordt opgelegd aan rechtspersonen, sluit dat niet uit dat een bestuurlijke sanctie wordt opgelegd aan natuurlijke personen voor dezelfde feiten.
Met rechtspersonen als vermeld in het eerste lid worden gelijkgesteld:
1° maatschappen;
2° vennootschappen in oprichting.
§ 3. Ondernemingen zijn burgerrechtelijk aansprakelijk voor de bestuurlijke sancties die opgelegd worden aan hun organen en aan de personen voor wie ze aansprakelijk zijn conform artikel [1 6.15]1 van het Burgerlijk Wetboek.
§ 4. Behalve na tegenbewijs worden natuurlijke personen die houder zijn van de kentekenplaat van een [1 vervoermiddel]1 dat dienstig was voor het plegen van een misdrijf of een inbreuk, geacht de bestuurder te zijn van dat [1 vervoermiddel]1. Hetzelfde geldt voor gebruikelijke bestuurders van [1 vervoermiddelen]1 die geregistreerd staan op naam van een rechtspersoon.
§ 5. Aan personen die op het ogenblik van de feiten de volle leeftijd van achttien jaar nog niet hebben bereikt, kan alleen een bestuurlijke sanctie worden opgelegd als de Vlaamse regelgeving, waarin het misdrijf of de inbreuk wordt bepaald, daarin uitdrukkelijk voorziet.
§ 6. Voor de doeleinden van bestuurlijke sanctionering kan de beboetingsinstantie toegang vragen tot het Centraal Strafregister, vermeld in artikel 589 van het Wetboek van Strafvordering. Hetzelfde geldt voor de toezichthouder voor het bepalen van het bedrag van de bestuurlijke geldboete conform artikel 87, § 2, van dit decreet.
----------
(1)<DVR 2026-06-05/07, art. 73, 006; Inwerkingtreding : 08-09-2026>
```

### flemish-enforcement-framework-decree-2023 p-e6c5e12176069f9491049034 (cited by lk-2c646927-3d97-4588-bb72-4c4d832e8508)

```text
Art. 28. Behalve in de gevallen waar de Vlaamse regelgeving zelf de minima en maxima voor alternatieve bestuurlijke geldboetes vaststelt, worden bestuurlijk vervolgde misdrijven gesanctioneerd met een alternatieve bestuurlijke geldboete:
1° van maximaal 1000 euro vermenigvuldigd met het getal van de maanden van de maximumvrijheidsstraf, maar niet lager dan de strafrechtelijke maximumgeldboete die geldt voor het feit, vermeerderd met de opdeciemen. Als de Vlaamse regelgeving op het feit alleen een strafrechtelijke geldboete stelt, wordt de helft van het maximum van de strafrechtelijke geldboete genomen, vermeerderd met de opdeciemen;
2° van minimaal 250 euro vermenigvuldigd met het getal van de maanden van de minimumvrijheidsstraf, maar niet lager dan de helft van de strafrechtelijke minimumgeldboete die geldt voor het feit, vermeerderd met de opdeciemen. Als de Vlaamse regelgeving op het feit alleen een strafrechtelijke geldboete stelt, of toelaat dat alleen die straf wordt opgelegd, wordt de helft van het minimum van de strafrechtelijke geldboete genomen, vermeerderd met de opdeciemen.
Bij het bepalen van de maximumgeldboete conform het eerste lid gelden de bepalingen van artikel 69 van het Strafwetboek, behalve voor de Vlaamse regelgeving waar de toepassing van dat artikel wordt uitgesloten. Als de vrijheidsstraf, vermeld in het eerste lid, lager is dan één maand, wordt het basisbedrag van respectievelijk 1000 en 250 euro niet vermenigvuldigd.
Als de Vlaamse regelgeving bij de vaststelling van verzwarende omstandigheden voorziet in een verhoging van het minimum of het maximum van de vrijheidsstraf of de strafrechtelijke geldboete, wordt met die verhoging rekening gehouden bij het bepalen van het minimum en het maximum van de alternatieve bestuurlijke geldboete conform het eerste lid.
```

### flemish-enforcement-framework-decree-2023 p-0c0612d99b277d19ae818b93 (context by lk-2c646927-3d97-4588-bb72-4c4d832e8508)

```text
Art. 28 TOEKOMSTIG RECHT.
[1 Behalve in de gevallen waarin de Vlaamse regelgeving zelf de minima en maxima voor alternatieve bestuurlijke geldboetes vaststelt, worden bestuurlijk vervolgde misdrijven gesanctioneerd met een alternatieve bestuurlijke geldboete, waarvan het minimum en het maximum gelijk zijn aan de helft van respectievelijk het minimum en het maximum van de strafrechtelijke geldboete die voor het misdrijf kan worden opgelegd.
In afwijking van het eerste lid zijn het minimum en maximum van de alternatieve geldboete die kan worden opgelegd aan natuurlijke personen, gelijk aan drie vierde van respectievelijk het minimum en het maximum van de strafrechtelijke geldboete die voor het misdrijf kan worden opgelegd als dat misdrijf ook met een gevangenisstraf bestraft kan worden, maar niet lager dan het minimum en maximum, vermeld in artikel 36, negende lid, 1°, van het Strafwetboek.]1
----------
(1)<DVR 2026-06-05/07, art. 74, 006; Inwerkingtreding : 08-09-2026>
```

### joint-committees-royal-decree-1978-07-05 p-13e62444c095453b7a842f99 (context by lk-40f2c2a3-e1df-4b4b-9828-8d8350c9f022)

```text
_ samengeperste, vloeibaar gemaakte en opgeloste gassen, met uitzondering van petroleumprodukten;
_ kantoorprodukten en -benodigdheden;
_ extractie van plantaardige en dierlijke derivaten;
_ fabricage van minerale oliën en vetten, met uitzondering van de bedrijven welke onder de bevoegdheid van het Paritair Comité voor de petroleumnijverheid en -handel ressorteren;
_ laboratoria voor industriële analyse van produkten, van de hinder en van de verontreiniging;
_ de studiebureaus die materies behandelen welke verband houden met de scheikundige nijverheid;
_ alle toepassingen en afgeleide produkten van de kernnijverheid, de centrales die energie voortbrengen uitgezonderd;
_ scheikundige technologie;
_ exploitatie, industriële behandeling en terugwinning van afvalstoffen, nevenprodukten en bezinksels door fysico-scheikundige en/of scheikundige procédés;
_ verpakking in aërosols van produkten die niet voor de voeding bestemd zijn;
_ verwerking en/of bewerking van kunstmatige en synthetische plastische stoffen, met inbegrip van de fabricage, in hoofdzaak, van kunstbloemen in plastiek;
_ reinigen van opslagtanks door fysico-scheikundige en/of scheikundige procédés;
_ latexeren, voor zover deze activiteit niet vermeld is onder een ander paritair comité, het Aanvullend Paritair Comité voor de werklieden uitgezonderd.) <KB 1981-06-05/02, art. 4, 002>
----------
(1)<KB 2014-07-21/07, art. 1, 012; Inwerkingtreding : 15-08-2014>
(2)<KB 2015-02-26/16, art. 1, 013; Inwerkingtreding : 15-08-2014>
```

### joint-committees-royal-decree-1978-07-05 p-64d886f52bb30a8074e1d8a5 (cited by lk-40f2c2a3-e1df-4b4b-9828-8d8350c9f022)

```text
Art. 2.Het aantal leden van de hierna opgesomde paritaire comités wordt als volgt vastgesteld :
1. [1 Het Paritair Comité voor de metaal-, machine- en elektrische bouw bestaat uit tweeëntwintig gewone en tweeëntwintig plaatsvervangende leden.]1
2. Het Paritair Comité voor de scheikundige nijverheid bestaat uit tweeëntwintig gewone en tweeëntwintig plaatsvervangende leden.
3. Het Paritair Comité voor de bedienden der metaalfabrikaten-nijverheid bestaat uit tweeëntwintig gewone en tweeëntwintig plaatsvervangende leden.
4. Het Paritair Comité voor de bedienden uit de scheikundige nijverheid bestaat uit tweeëntwintig gewone en tweeëntwintig plaatsvervangende leden.
----------
(1)<KB 2005-07-04/35, art. 1, 009; Inwerkingtreding : 06-12-2005>
```

### joint-committees-royal-decree-1978-07-05 p-7ff9f68555b0c56ba9b7fc67 (context by lk-40f2c2a3-e1df-4b4b-9828-8d8350c9f022)

```text
Art. 3. <Opheffingsbepaling>
```

### flemish-enforcement-framework-decree-2023 p-dec71f1242d7485d1a35855b (context by lk-6142f52c-9acf-487e-9a35-3f3a34b086ee)

```text
Art. 102/2. [1 In afwijking van artikel 55, 68 en 74 oordeelt het Handhavingscollege met volle rechtsmacht over de beroepen tegen de beslissingen, vermeld in die artikelen.
De betrokkene stelt het beroep bij het Handhavingscollege tegen de administratieve eindbeslissing over het bestuurlijk herstel in binnen een vervaltermijn van vijfenveertig dagen vanaf de kennisgeving van de beslissing.
Elke belanghebbende stelt het beroep bij het Handhavingscollege tegen de bestuurlijke beveiligingsbeslissing in binnen een vervaltermijn van vijfenveertig dagen vanaf de kennisgeving van de bestuurlijke beveiligingsbeslissing, of vanaf de kennisgeving van de bekrachtigingsbeslissing, vermeld in artikel 67, § 2.
Derden die in hun rechtmatige belangen worden geschaad door bestuurlijke herstelbeslissingen, bestuurlijke beveiligingsbeslissingen of herstelschikkingen, kunnen daartegen een beroep instellen bij het Handhavingscollege binnen een vervaltermijn van vijfenveertig dagen nadat ze er kennis van hebben kunnen nemen.
Voor de behandeling van de beroepen, vermeld in het eerste lid, heeft het Handhavingscollege toegang tot het bestuurlijk sanctieregister, vermeld in artikel 77. ]1
----------
(1)<Ingevoegd bij DVR 2025-12-12/26, art. 14, 004; Inwerkingtreding : 25-01-2026>
HOOFDSTUK 11. - Aan dit decreet eigen straffen en sancties
```

### flemish-enforcement-framework-decree-2023 p-125400aaff108ac588310d42 (cited by lk-6142f52c-9acf-487e-9a35-3f3a34b086ee)

```text
Art. 103. Met behoud van de toepassing van de afwijkende bepalingen, vermeld in dit decreet en andere Vlaamse regelgeving, zijn alle personen die informatie verkrijgen op grond van de uitoefening van de aan hen door dit decreet toegekende bevoegdheden, verplicht tot de strikte geheimhouding ervan. Als die geheimhoudingsplicht bewust wordt genegeerd, wordt dat gestraft met een gevangenisstraf van een jaar tot drie jaar en een geldboete van 100 euro tot 1000 euro of met een van die straffen alleen.
In afwijking van het eerste lid kunnen de beboetingsinstanties de verkregen informatie delen met het openbaar ministerie, de hiërarchisch bevoegde minister of andere beboetingsinstanties, als dat noodzakelijk is voor de uitoefening van de bevoegdheden van opsporing en vervolging van die beboetinginstanties.
```

### flemish-enforcement-framework-decree-2023 p-bec001bd0351034ff2d3ed40 (cited by lk-6142f52c-9acf-487e-9a35-3f3a34b086ee)

```text
Art. 103 TOEKOMSTIG RECHT.
Met behoud van de toepassing van de afwijkende bepalingen, vermeld in dit decreet en andere Vlaamse regelgeving, zijn alle personen die informatie verkrijgen op grond van de uitoefening van de aan hen door dit decreet toegekende bevoegdheden, verplicht tot de strikte geheimhouding ervan. Als die geheimhoudingsplicht bewust wordt genegeerd, wordt dat gestraft met een [1 straf van niveau 2. In afwijking van artikel 52 van het Strafwetboek bedraagt de maximale geldboete 8000 euro]1.
In afwijking van het eerste lid kunnen de beboetingsinstanties de verkregen informatie delen met het openbaar ministerie, de hiërarchisch bevoegde minister of andere beboetingsinstanties, als dat noodzakelijk is voor de uitoefening van de bevoegdheden van opsporing en vervolging van die beboetinginstanties.
----------
(1)<DVR 2026-06-05/07, art. 85, 006; Inwerkingtreding : 08-09-2026>
```

### flemish-enforcement-framework-decree-2023 p-fa7723ef1ea9db8565432c76 (context by lk-6142f52c-9acf-487e-9a35-3f3a34b086ee)

```text
Art. 104. Het verhinderen van de regelmatige inzet van toezichtrechten door toezichthouders wordt gestraft met een geldboete van 250 tot 250.000 euro.
De personen die een verzegeling als vermeld in artikel 63, § 4, van dit decreet, doorbreken of de voorwaarden, verbonden aan de opheffing ervan, schenden, worden gestraft met de straffen, vermeld in artikel 284 tot en met 288 van het Strafwetboek.
De personen, vermeld in artikel 65, § 4, tweede lid, worden gesanctioneerd met een bestuurlijke geldboete van 100 tot 10.000 euro.
```

### joint-committees-royal-decree-1978-07-05 p-c93f1bff823d20c04497c800 (context by lk-7aa80136-dffc-48cd-929e-284ce2efa039)

```text
_ produktie van pesticiden, met inbegrip van de produktie tegen maakloon en van de verpakking;
_ kleurstoffen, pigmenten, verglaasde brandverf;
_ verf, vernis, email, plamuur, stopverf, drukinkt, afdichtingsmassa's, produkten voor de bescherming van hout en van metalen, produkten voor het bouwbedrijf;
_ vluchtige oliën, extracten, aromaten, essences, additieprodukten voor de menselijke voeding en voor het veevoeder, voor zover zij het aanwenden van een scheikundig procédé noodzaken;
_ reukwerk, extracten van toiletwater, kosmetische produkten, produkten voor de hygiëne en toiletprodukten, met inbegrip van de produktie tegen maakloon en van de verpakking;
_ zeep, tensioactieva, reinigingsmiddelen, logen, huishoud- en onderhoudsprodukten;
_ lijm, gelatine, hechtingsmiddelen, kleefmiddelen;
_ kruit, springstoffen, vuurwerk, met inbegrip van de bijbenodigdheden, lucifers;
_ fotografische produkten en produkten voor films, lichtgevoelige oppervlakten, beeld- en klankdragers;
_ produktie van kunstmatige en synthetische plastische stoffen, met inbegrip van de cellulosederivaten, doch met uitzondering van kunstmatige en synthetische vezels;
_ produktie van synthetische rubber, de vulkanisatie en het verzolen van autobanden, zo deze activiteiten niet geintegreerd zijn in een garagebedrijf;
_ verwerking en bewerking van natuurlijk en synthetisch rubber en van de verbindingen ervan met de plastische stoffen;
_ distillatie van hout;
_ distillatie van steenkolenteer en van de derivaten van de carbonisatie van steenkolen;
_ verwerking van vetstoffen, andere dan voedingsstoffen;
_ samengeperste, vloeibaar gemaakte en opgeloste gassen, met uitzondering van petroleumprodukten;
_ kantoorprodukten en -benodigdheden;
_ extractie van plantaardige en dierlijke derivaten;
_ fabricage van minerale oliën en vetten, met uitzondering van de bedrijven welke onder de bevoegdheid van het Paritair Comité voor de petroleumnijverheid en -handel ressorteren;
_ laboratoria voor industriële analyse van produkten, van de hinder en de verontreiniging;
```

### joint-committees-royal-decree-1978-07-05 p-33c70f62a610c81af3733292 (cited by lk-7aa80136-dffc-48cd-929e-284ce2efa039)

```text
_ de studiebureaus die materies behandelen welke verband houden met de chemische nijverheid;
_ alle toepassingen en afgeleide produkten van de kernnijverheid, exclusief de centrales die energie voortbrengen;
_ chemische technologie;
_ exploitatie, industriële behandeling en terugwinning van afvalstoffen, nevenprodukten en bezinksels door fysico-chemische en/of chemische procédés;
_ verpakking in aërosols van produkten die niet voor de voeding bestemd zijn;
(_ verwerking en/of bewerking van kunstmatige en synthetische plastische stoffen, met inbegrip van de fabricage in hoofdzaak , van kunstbloemen in plastiek;) <KB 1981-06-05/02, art. 2, 002>
_ reinigen van opslagtanks door fysico-chemische en/of chemische procédés.
(_ latexeren, voor zover deze activiteit niet vermeld is onder een ander paritair comité, het Aanvullend Paritair Comité voor de werklieden uitgezonderd.) <KB 1981-06-05/02, art. 3, 002>
§ 2. Voor de werknemers die hoofdzakelijk hoofdarbeid verrichten en hun werkgevers.
1. (Paritair Comité voor de bedienden der metaalfabrikatennijverheid, te weten: de ondernemingen welke hoofdzakelijk elementen in ijzerhoudend en non-ferrometaal, edelmetaal, thermoplastisch en thermoverhardende kunststoffen of hieruit samengestelde materialen en in elke andere vervangingsstof fabriceren, verwerken, bewerken, ineenzetten of slechts één dezer verrichtingen uitvoeren wanneer de aanwending van deze materialen technieken of kennis vereist eigen aan de metaal-, machine- en elektrische bouw, alsook de studiebureaus die hiermee verband houden, exclusief de personen en organismen die ressorteren onder het Paritair Comité voor de erkende controleorganismen.
De volgende bedrijfssectors worden bij wijze van voorbeeld geacht aan deze definitie te beantwoorden:
_ ijzer- en staalvormgieterijen;
_ draadtrekkerij, metaaltrekkerij, koudwalsen, profileren, kalanderen en de technieken die eraan verwant zijn;
_ smeden, persen, indrijven van grote stukken, vormgeving na verwarming, en aanverwante bedrijven waaronder profielijzers, kettingen en buizen, de ongelaste stalen buizen uitgezonderd;
_ plaatijzerbewerking en verschillende fabricages, zoals lichte en zware verpakkingen, plaatijzeren artikelen met industriële of niet-industriële bestemming, huishoudelijke toestellen, onderdelen voor het bouwbedrijf, metalen schrijnwerk, metalen meubelen, bedden, metalen ondermatrassen en matrassen;
_ de fabricage en tevens het plaatsen van metalen schrijnwerk, met uitzondering van de ondernemingen die met eigen personeel de plaatsing van meer dan de helft van hun jaarlijkse productie verrichten en op voorwaarde dat die plaatsing op de werven meer dan 35 pct. van de door het geheel van de werklieden van de onderneming gewerkte uren vereist;
_ bouw, montage en controle van bruggen, gebinten en liften;
_ ketelmakerij en ketels;
_ bouw van schepen en boten en de herstelling van zee- en binnenschepen, (...) <KB 1995-09-19/32, art. 4, 007; Inwerkingtreding : 27-10-1995>
_ spoorweg- en trammaterieel;
```

### joint-committees-royal-decree-1978-07-05 p-2155914f90f631dbfe8fa142 (context by lk-7aa80136-dffc-48cd-929e-284ce2efa039)

```text
_ auto's, fietsen, vliegwezen en aanverwante bedrijven, waaronder de industriële fabricage van koetswerk, caravans, aanhangwagens en opleggers, alsmede de kinderwagens; de industriële fabricage veronderstelt de toepassing van industriële technieken zoals de produktie aan de lopende band of in serie, met uitsluiting van kleine series of buiten series, en in tegenstelling met de ambachtelijke technieken;
_ drijfkrachtmachines, pneumatische en hydraulische machines, compressors, pompen, ventilators, werktuigmachines, textielmachines, machines en werktuigen voor het vormen van thermoplastische en thermohardende kunststoffen of hieruit samengestelde materialen, diverse machines en al de onderdelen ervan, gereedschap;
_ diverse mechaniekconstructies zoals voor raderwerk, kranenmakerij, algemene mechaniek, bandwerk;
_ hef-, behandeling- en weegtoestellen;
_ machines, toestellen en installaties voor verschillende nijverheidstakken, lichte machinebouw;
_ materieel voor landbouw, tuinbouw en veeteelt;
_ (herstellen, onderhouden en controle van machines, apparaten, installaties en voertuigen voortgebracht door ondernemingen die afhangen van de metaal-, machine- en elektrische bouw, met uitzondering van die welke ressorteren onder het Paritair Comité voor het garagebedrijf of het Paritair Comité voor de handelsluchtvaart); <KB 2008-02-10/32, art. 2, 011; Inwerkingtreding : 28-02-2008>
_ werken voor verbetering;
_ revisie van benzine- en dieselmotoren;
_ messenmakerij;
_ kroonluchterfabricage;
_ fabricage van alle verlichtings- en signalisatieapparatuur, inclusief hun plaatsing wanneer de onderneming het materieel dat zij installeert zelf geheel of gedeeltelijk vervaardigt;
_ industrieel elektrische materieel, klein installatiematerieel, elektrische huishoudtoestellen, fabricage, zonder plaatsing van gloei-, fluor-, neon-, kwikdamp- en straallampen, lampbuizen en andere lampen;
_ het aanleggen van elektrische installaties, met inbegrip van de neonisten, wanneer de onderneming het materieel dat zij installeert zelf geheel of gedeeltelijk industrieel vervaardigt;
_ batterijen, accumulatoren;
_ telecommunicaties, elektronica voor industrieel of algemeen gebruik;
_ radio- en televisietoestellen en de onderdelen ervan;
_ meet- en laboratoriumtoestellen en soortgelijke toestellen;
_ optiektoestellen;
_ speciale medische uitrustingen, met uitzondering van die welke ressorteren onder het Paritair Comité voor de scheikundige nijverheid;
```

### joint-committees-royal-decree-1978-07-05 p-2d256f3b52ab01cb9aee596a (cited by lk-7aa80136-dffc-48cd-929e-284ce2efa039)

```text
_ ritssluitingen;
_ metalen speelgoed;
_ fabricage van muziekinstrumenten;
_ galvanisatie, vernikkelen, chromeren, polijsten, emailleren, schilderen van machines, metalen stukken of elementen, metaalkleuren, overschilderen en verlakken in de oven, bedekken van metaal door indompeling, omvlechten, plastificeren en de technieken die daarvan zijn afgeleid;
_ verwerking en/of bewerking van plastische stoffen en aanverwante materialen voor het vervaardigen van produkten voor de metaal-, machine en elektrische bouw volgens technieken eigen aan de metaalverwerking;
_ fabricage van gewapende plastiek;
_ fabricage van elementen voor verluchtings- en luchtbehandelingsinstallaties;
_ installaties voor waterbehandeling, inbegrepen de waterzuiveringsinstallaties (het elektromechanisch gedeelte);
_ installaties voor afvalbehandeling (het elektromechanisch gedeelte);
_ industriële uurwerkmakerij en goudsmederij;
_ [2 wapens en munitie]2;
_ studiebureaus betreffende voornoemde bedrijfssectoren). <KB 1987-03-23/30, art. 1, 004; Inwerkingtreding : 25-04-1987>
(de ondernemingen, met uitzondering van die waarvan de arbeiders ressorteren onder het Paritair Comité voor het bouwbedrijf, waarvan de hoofdactiviteit bestaat uit :
_ het verhuren van diensten en/of matrieel voor het uitvoeren van allerlei hijswerken;
_ het uitvoeren van allerlei hijswerken.) <KB 1992-01-08/34, art. 1, 006; Inwerkingtreding : 31-01-1992>
(2. Paritair Comité voor de bedienden uit de scheikundige nijverheid, te weten :
met uitzondering van de ondernemingen die ressorteren onder het Paritair Comité voor de grote kleinhandelszaken, het Paritair Comité voor de warenhuizen, of het Paritair Comité voor de levensmiddelenbedrijven met talrijke bijhuizen, de ondernemingen die voor eigen rekening of voor rekening van derden zich bezighouden met de produktie, de verwerking, de bewerking, de verpakking, de handel en de distributie van scheikundige produkten, geneesmiddelen voor mens of dier uitgesloten, alsmede met de produktie van synthetische produkten en de verwerking en bewerking van deze produkten wanneer geen aan een andere bedrijfstak eigen techniek of vakkundigheid noodzakelijk is, alsook de studiebureaus die hiermee verband houden.
De volgende bedrijfssectoren worden bij wijze van voorbeeld geacht aan deze definitie te beantwoorden;
_ fabricage, verwerking, bewerking, verpakking en opslaan van alle scheikundige produkten, inbegrepen deze bekomen door het vergassen;
_ anorganische scheikunde : elementen, zuren, zouten en basen, anorganische meststoffen, alkaliën en hun derivaten;
```

### joint-committees-royal-decree-1978-07-05 p-7261c85e9c68e6560900f98c (context by lk-7aa80136-dffc-48cd-929e-284ce2efa039)

```text
_ stikstofhoudende meststoffen en produkten evenals de ervan afgeleide produkten;
_ elektrochemie en elektrothermie;
_ organische scheikunde en petrochemie;
_ produktie, synthese, biosynthese en cultuur van werkende stoffen voor therapeutisch gebruik;
_ produktie van geneesmiddelen voor de mensen- en dierengeneeskunde met inbegrip van de produktie tegen maakloon en van de verpakking;
_ produktie van pesticiden met inbegrip van de produktie tegen maakloon en van de verpakking;
_ kleurstoffen, pigmenten en verglaasde brandverf;
_ verf, vernis, email, plamuur, stofverf, drukinkt, afdichtingsmassa's, produkten voor de bescherming van hout en van metalen en produkten voor het bouwbedrijf;
_ vluchtige oliën, extracten, aromaten, essences en additieprodukten voor de menselijke voeding en voor het veevoeder voor zover zij het aanwenden van een scheikundig procédé noodzaken;
_ reukwerk, extracten van toiletwaters, kosmetische produkten, produkten voor de hygiëne en toiletprodukten met inbegrip van de produktie tegen maakloon en van de verpakking;
_ zeep, tensioactieva, reinigingsmiddelen, waspoeders, huishoud- en onderhoudsprodukten;
_ lijm, gelatine, hechtingsmiddelen en kleefmiddelen;
_ kruit, springstoffen, vuurwerk met inbegrip van de bijbenodigdheden en lucifers;
_ fotografische produkten en produkten voor films, lichtgevoelige oppervlakten, beeld- en klankdragers;
_ produktie van kunstmatige en synthetische plastische stoffen met inbegrip van de cellulosederivaten, maar met uitzondering van kunstmatige en synthetische vezels;
_ produktie van synthetische rubber, de vulkanisatie en het verzolen van autobanden zo deze activiteiten niet geintegreerd zijn in een garagebedrijf;
_ verwerking en bewerking van natuurlijk en synthetisch rubber en van de verbindingen ervan met de plastische stoffen;
_ distillatie van hout;
_ distillatie van steenkolenteer en van de derivaten van de carbonisatie van steenkolen;
_ verwerking van vetstoffen, andere dan voedingsstoffen;
```

### flemish-enforcement-framework-decree-2023 p-1d3f4089f3b7895d549a4867 (context by lk-7cc670dd-4345-4c12-a648-dbfe6bfbdaf0)

```text
Art. 58. De herstelinstantie kan beslissen tot een gezamenlijke procedure tegen verschillende vermoedelijke overtreders met herstelplicht voor dezelfde publieke schade. De voormelde gezamenlijke procedure heeft al de volgende gevolgen:
1° het voornemen, vermeld in artikel 53, § 1, wordt op hetzelfde ogenblik bekendgemaakt aan alle betrokkenen;
2° de hoorzittingen, vermeld in artikel 53, § 2, eerste lid, 4°, worden gezamenlijk gehouden als dat mogelijk is;
3° over alle betrokkenen wordt beslist in één akte.
Afdeling 5. - Samenloop op het vlak van herstel
```

### flemish-enforcement-framework-decree-2023 p-a16c32852eed0d0c7bb4d2af (cited by lk-7cc670dd-4345-4c12-a648-dbfe6bfbdaf0)

```text
Art. 59. § 1. Als een vordering die gericht is op het herstel van schade aan private belangen die veroorzaakt zijn door een misdrijf, inbreuk of normschending, niet verenigbaar is met het herstel van publieke schade dat conform artikel 48 is vereist, bepaalt de rechter de verenigbare maatregelen die hij redelijkerwijze passend acht.
Voor de toepassing van deze paragraaf wordt het herstel door een terugkeer naar de referentietoestand die is aangepast aan de wettelijke verplichtingen die er rechtstreeks op van toepassing zijn, altijd als verenigbaar beschouwd met het herstel van publieke schade dat vereist is conform artikel 48.
§ 2. Een publieke herstelmaatregel die met toepassing van dit hoofdstuk in een definitieve beslissing is opgelegd, sluit het opleggen van een nieuwe publieke herstelmaatregel voor dezelfde publieke schade uit, tenzij de maatregel niet langer actueel is of is herroepen.
In het eerste lid wordt verstaan onder een definitieve beslissing: een beslissing die niet meer vatbaar is voor een georganiseerd administratief beroep of een jurisdictioneel beroep.
De regels in deze paragraaf verhinderen nooit dat dezelfde publieke herstelmaatregel die in een definitieve rechterlijke of bestuurlijke beslissing is opgelegd voor dezelfde schade, bijkomend wordt opgelegd aan andere overtreders die voorheen niet zijn vervolgd.
§ 3. Een publieke herstel- en beveiligingsmaatregel opleggen doet geen afbreuk aan de mogelijkheid die aan een bevoegde autoriteit geboden wordt door Vlaamse regelgeving om een bestuurlijke beslissing van schorsing of intrekking van een verleende toestemming, erkenning of vergunning te nemen.
Afdeling 6. - Herstelschikking
```

### flemish-enforcement-framework-decree-2023 p-fa2b8a9d6214ac207c3e5925 (context by lk-7cc670dd-4345-4c12-a648-dbfe6bfbdaf0)

```text
Art. 60. De herstelinstantie kan onder de volgende voorwaarden met overtreders of andere belanghebbenden een herstelschikking aangaan die gericht is op het vrijwillige herstel van publieke schade:
1° het afgesproken herstel is in overeenstemming met de bepalingen van artikel 48 en is hoofdelijk uit te voeren door de personen met wie de herstelschikking wordt gesloten, onverminderd artikel 61, eerste lid, 6° ;
2° de personen met wie de herstelschikking gesloten wordt, beschikken over de nodige zakelijke en andere rechten om het afgesproken herstel te kunnen uitvoeren;
3° de herstelschikking doet geen afbreuk aan het gezag van gewijsde van overeenkomstig dit decreet tussengekomen rechterlijke beslissingen;
4° de herstelschikking voorziet in een herstel- en betalingstermijn die gefaseerd is als dat nodig is;
5° de herstelschikking stelt een bij miskenning van de gemaakte afspraken te verbeuren dwangsom vast, hetzij op een bedrag ineens, hetzij op een bedrag per tijdseenheid of per overtreding. De dwangsom wordt verbonden aan het geheel van de oplegde maatregelen of aan elke maatregel afzonderlijk, zonder dat de dwangsom betrekking kan hebben op de betaling van geldsommen;
6° de herstelschikking voorziet in de mogelijkheid tot bestuursdwang bij miskenning van de gemaakte afspraken, tenzij dat niet mogelijk of zinvol is gelet op de te herstellen schade.
```

