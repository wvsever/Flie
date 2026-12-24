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
  "seconds": 10.0,
  "detail": "run by the remote factory executor at de9231dbdf0260bed10435ca1b1c6ae1a1c9d3c1"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.4,
  "detail": "run by the remote factory executor at de9231dbdf0260bed10435ca1b1c6ae1a1c9d3c1"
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

## lk-25faa330-b355-4bd4-ba1d-5d5eaacee39b

- inputSha256: `0884a890fda36666f1a5a82dab863a0abf549e68ff9e329de1bfd51feda465ce`
- dependencyDigests: `{}`
- passages: working-time-definitions-royal-decree-2001/p-9ca659de096cfdfe95754c5d (context), working-time-definitions-royal-decree-2001/p-552098d552bba887c88bed4a (cited), working-time-definitions-royal-decree-2001/p-a909060b424871d0979ccf92 (context), working-time-definitions-royal-decree-2001/p-58507b0d92d4972d5cb7cae8 (cited), working-time-definitions-royal-decree-2001/p-0a65b2d00d68638a4ec1e2ac (context), working-time-definitions-royal-decree-2001/p-3d7e94dbbc22c8ec3682e51b (context), working-time-definitions-royal-decree-2001/p-dbe47cd5b70a99de4907cc79 (cited), working-time-definitions-royal-decree-2001/p-7d34726c0c99748eabbf6b6f (context), royal-decree-1974-04-18/p-1a3a0aea0b02f5cc1199aad9 (context), royal-decree-1974-04-18/p-eaa5a941b4d0181223921aff (cited), royal-decree-1974-04-18/p-8644b7f4f5d8ce5d4fd1e20e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-25faa330-b355-4bd4-ba1d-5d5eaacee39b","kind":"definition","title":"Royal decree of 10 June 2001 art. 20: public holiday during the employment contract (paid absence under the Public Holidays Act) and public holiday after the contract ends (wage due under art. 14 of the royal decree of 18 April 1974)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-552098d552bba887c88bed4a","quote":"\"de feestdag tijdens de arbeidsovereenkomst\" : de afwezigheid op het werk overeenkomstig de bepalingen van de wet van 4 januari 1974 betreffende de feestdagen, met behoud van het normaal loon"},{"id":"e2","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-552098d552bba887c88bed4a","quote":"aan de werknemer loon verschuldigd is in toepassing van artikel 14 van het koninklijk besluit van 18 april 1974"},{"id":"e3","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-552098d552bba887c88bed4a","quote":"met uitzondering van de feestdag bedoeld in artikel 22;"},{"id":"e4","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-58507b0d92d4972d5cb7cae8","quote":"die gelegen is in een periode van tijdelijke werkloosheid en waarvoor de werkgever loon verschuldigd is in toepassing van artikel 13"},{"id":"e5","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-dbe47cd5b70a99de4907cc79","quote":"In de voormelde artikelen worden een viertal soorten feestdagen onderscheiden"},{"id":"e6","sourceId":"royal-decree-1974-04-18","passageId":"p-eaa5a941b4d0181223921aff","quote":"feestdagen die vallen in de periode van dertig dagen die volgt op het einde van de arbeidsovereenkomst of van de verrichting van de arbeid"},{"id":"e7","sourceId":"royal-decree-1974-04-18","passageId":"p-eaa5a941b4d0181223921aff","quote":"in de periode van veertien dagen die volgt op het einde van de arbeidsovereenkomst of van de verrichting van de arbeid"},{"id":"e8","sourceId":"royal-decree-1974-04-18","passageId":"p-eaa5a941b4d0181223921aff","quote":"is de bepaling van het eerste lid niet van toepassing wanneer de werknemer de arbeidsovereenkomst"},{"id":"e9","sourceId":"royal-decree-1974-04-18","passageId":"p-eaa5a941b4d0181223921aff","quote":"De verplichting tot betaling van het loon houdt in elk geval op zodra de werknemer begint te arbeiden voor een"},{"id":"e10","sourceId":"royal-decree-1974-04-18","passageId":"p-eaa5a941b4d0181223921aff","quote":"zonder onderbreking die aan hem is toe te schrijven"},{"id":"e11","sourceId":"royal-decree-1974-04-18","passageId":"p-eaa5a941b4d0181223921aff","quote":"Gelden niet als onderbreking van de in het eerste lid bedoelde perioden van tewerkstelling, de dagen waarop gewoonlijk niet wordt gewerkt. Deze dagen worden mee in aanmerking genomen voor de bepaling van de duur van de periode van tewerkstelling."},{"id":"e12","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-58507b0d92d4972d5cb7cae8","quote":"artikel 13, § 2, van het koninklijk besluit van 18 april 1974"},{"id":"e13","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-552098d552bba887c88bed4a","quote":"met behoud van het normaal loon in toepassing van de artikelen 9, 11, 12 en 13, § 1, van het koninklijk besluit van 18 april 1974"}],"actor":{"text":"Employers declaring public holidays for social security.","evidenceIds":["e1"]},"action":{"text":"Declare a public holiday during the contract as an absence under the Public Holidays Act of 4 January 1974 with the normal wage, and a public holiday after the end of the contract as a day for which the employer owes wage under art. 14 of the royal decree of 18 April 1974.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The Report distinguishes four kinds: public holiday during the contract, replacement day (art. 21), public holiday or replacement day during temporary unemployment (art. 22) and public holiday after the end of the contract.","evidenceIds":["e5"]},{"text":"Art. 14 of the royal decree of 18 April 1974: the employer still owes the wage for one public holiday falling in the fourteen days after the end of the contract where the worker stayed in service, without interruption attributable to the worker, for fifteen days to one month, and for the public holidays falling in the thirty days after the end where the worker stayed in service, without such interruption, for more than one month. Days on which work is usually not done do not interrupt these periods and count towards their length.","evidenceIds":["e7","e6","e10","e11"]}],"exceptions":[{"text":"A public holiday or replacement day falling in a period of temporary unemployment for which the employer owes wage under art. 13, § 2 of the royal decree of 18 April 1974 is defined separately (art. 22); art. 20, 1° covers the absence with normal wage under arts. 9, 11, 12 and 13, § 1 of that decree.","evidenceIds":["e3","e4","e12","e13"]},{"text":"Art. 14 does not apply where the worker ends the contract without urgent reason or the employer ends it for urgent reason (except an end following a strike), and the duty stops as soon as the worker starts working for a new employer.","evidenceIds":["e8","e9"]}],"quantities":[{"text":"One public holiday within fourteen days after the end (service of fifteen days to one month); all public holidays within thirty days after the end (service of more than one month).","evidenceIds":["e7","e6"]}],"limitations":["Research package rq-8d33ec191640bdf194a54664130a5145 (p-552098d552bba887c88bed4a, p-dbe47cd5b70a99de4907cc79). Art. 22 (p-58507b0d92d4972d5cb7cae8) lies outside the package and is cited as context.","Archived Justel consolidated text of the royal decree of 10 June 2001 on uniform definitions of working-time data for social security (working-time-definitions-royal-decree-2001, LEGISLATION, registry VERIFIED; Justel header: published 31 July 2001, in force 1 January 2003, text updated to 9 March 2022).","The decree defines working-time data for the employee social-security schemes (art. 1); it does not by itself create a right to leave or wage or a duty on the employer. The laws it cites were not read here unless stated.","The Report to the King (Verslag aan de Koning) is published with the decree on the Justel page; it explains the 2001 text and is not itself a normative provision. Its article references follow the original 2001 numbering (for example art. 24, the waiting day, repealed in 2016, and paternity leave cited as art. 34).","9 December 2026 follow-up: art. 14 of the royal decree of 18 April 1974 (royal-decree-1974-04-18) was read and is now in the claims. The Public Holidays Act itself (public-holidays-act-1974) was not re-read for the wage during the contract; the amount of the holiday wage is not set out here.","9 December 2026, archived texts: according to docs/texts-to-download.md, Justel's page of the royal decree of 10 June 2001 was retrieved again on 9 December 2026 and is still updated only to 9 March 2022, so the archived copy is Justel's latest consolidated version; an amendment that Justel has not yet consolidated cannot be excluded.","For Flie: public holidays and holidays falling in temporary unemployment could be separate calendar or absence types in exports; Flie must not compute holiday pay.","LR5 improvement 2026-12-11: the art. 14 condition now states the uninterrupted-service requirement and the counting of days usually not worked, and the art. 22 exception names art. 13, § 2 (art. 20, 1° covers art. 13, § 1).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from working-time-definitions-royal-decree-2001 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: wording about the record's editing history was shortened; no legal content changed."]}
```

## lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd

- inputSha256: `a8e63ffae31e94adf8788e9d32f5f40b12e006fdf12fcccb792418fffca5a19e`
- dependencyDigests: `{}`
- passages: sunday-work-distribution-royal-decree-1987-12-03/p-9d33aedcb62812ea4d5bc82a (context), sunday-work-distribution-royal-decree-1987-12-03/p-bd3fc185309b11d252f44ad5 (cited), sunday-work-distribution-royal-decree-1987-12-03/p-dec4166fdf5f1ab63c6d56b9 (cited), sunday-work-distribution-royal-decree-1987-12-03/p-585fae5eb234cf519fc00fac (context), sunday-work-distribution-royal-decree-1987-12-03/p-6248f754dc1d1100fc7dcdc9 (context), sunday-work-distribution-royal-decree-1987-12-03/p-0fbcf171193685f95218915b (cited), sunday-work-distribution-royal-decree-1987-12-03/p-8762642ded1f0d5e368f3131 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd","kind":"exception","title":"Royal decree of 3 December 1987 on Sunday work in the distribution sector, art. 2: workers may work the whole Sunday in listed shops, such as butchers, bakeries and food shops with fewer than five workers","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-bd3fc185309b11d252f44ad5","quote":"Artikel 1. Dit belsuit is van toepassing op de werkgevers en de werknemers die onder de volgende paritaire comités ressorteren :\n- het Paritair Comité voor de handel in voedingswaren, met uitsluiting van de werknemers die zijn tewerkgesteld aan activiteiten van de groothandel in voedingswaren;\n- het Paritair Comité voor de zelfstandige kleinhandel;\n- het Paritair Comité voor de levensmiddelenbedrijven met talrijke bijhuizen;\n- het Paritair Comité voor de grote kleinhandelszaken;\n- het Paritair Comité voor de warenhuizen."},{"id":"e2","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-dec4166fdf5f1ab63c6d56b9","quote":"Art. 2. De werknemers kunnen de ganse zondag worden tewerkgesteld in :\n- de beenhouwerijen, de bakkerijen en de banketbakkerijen;\n- de voedingswinkels die minder dan vijf werknemers per winkel in dienst hebben op het ogenblik waarop van de afwijking gebruik wordt gemaakt; worden als werknemers beschouwd de personen die normaal worden tewerkgesteld in de winkel en die ingeschreven moeten zijn in het personeelsregister van de onderneming die haar activiteit in de winkel uitoefent;\n- de salons, tentoonstellingen, musea, jaarbeurzen, nijverheids- en landbouwtentoonstellingen, markten, optochten en sportmanifestaties, voorzover die tewerkstelling gebeurt buiten de lokalen van de onderneming en de aanhorigheden, zoals parking, opslagplaatsen voor goederen.\n(- de dagbladondernemingen;\n- ondernemingen die brandstof of olie voor autovoertuigen in 't klein verkopen, doch enkel wat de werknemers betreft, die met de verkoop zijn belast;\n- de winkels van genees- en heelkundige toestellen;\n- de tabakswinkels;\n- de winkels van natuurlijke bloemen.) <KB 1989-05-18/31, art. 1, 002; Inwerkingtreding : 1989-06-11>"},{"id":"e3","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-0fbcf171193685f95218915b","quote":"Art. 5. Dit besluit treedt in werking op 15 december 1987."},{"id":"e4","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-dec4166fdf5f1ab63c6d56b9","quote":"<KB 1989-05-18/31, art. 1, 002; Inwerkingtreding : 1989-06-11>"}],"actor":{"text":"Employers under the five joint committees listed in art. 1.","evidenceIds":["e1"]},"action":{"text":"May employ workers the whole Sunday in the shops and activities listed in art. 2.","evidenceIds":["e2"]},"conditions":[{"text":"The decree applies to employers and workers of five joint committees: food trade (except workers in food wholesale), independent retail, food chains with many branches, large retail businesses, and department stores.","evidenceIds":["e1"]},{"text":"Listed: butchers, bakeries and pastry shops; food shops employing fewer than five workers per shop when the derogation is used; fairs, exhibitions, museums, markets, parades and sports events, if the work is done outside the premises of the undertaking and their annexes; newspaper undertakings; retailers of motor fuel or oil, only for sales staff; shops for medical and surgical devices; tobacco shops; and shops for natural flowers.","evidenceIds":["e2"]}],"timing":[{"text":"The decree is in force from 15 December 1987.","evidenceIds":["e3"]},{"text":"The items from newspaper undertakings to flower shops were added by the royal decree of 18 May 1989, in force 11 June 1989.","evidenceIds":["e4"]}],"limitations":["The archived Justel consolidation of the royal decree of 3 December 1987 runs only to 11 December 2007; later amendments or a repeal are unknown. Whether a building-materials shop run by a construction company falls under one of the five joint committees, rather than PC 124 or another committee, is not shown in the archive; for a PC 124 company the decree does not apply.","The preamble cites Labour Act arts. 13 and 14, § 1 together without saying which article each provision implements.","Not relevant to construction sites; relevant only to a building-materials shop, which is retail only if it sells to the public (not verified).","Split on 23 December 2026 from lk-24edc851-3593-404e-9177-f4367515f921; this record states only whole-Sunday work in the listed shops (royal decree of 3 December 1987, art. 2).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-24edc851-3593-404e-9177-f4367515f921","evidenceIds":["e2"],"note":"Atomic successor: whole-Sunday work in the listed shops (royal decree of 3 December 1987, art. 2)."}]}
```

## lk-47edbfc0-1d51-4b51-b3fe-927e7eb56f46

- inputSha256: `33730ab9a9846431512941d7fde18e45a759389887c6e145365984916ad6fec3`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-a6d7aa774c8c5d647972f888 (context), labour-act-1971/p-8a5e742519652ba0b24b6d24 (cited), labour-act-1971/p-8dd885806e7bf645e3bb084c (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (context), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (context), flexi-job-act-2015-11-16/p-38a6af6c8693b61a41b3aedb (context), flexi-job-act-2015-11-16/p-aed1b12aafaf41b8b5c4a8df (cited), flexi-job-act-2015-11-16/p-4ae4f9f693d3bea39d1ed126 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-47edbfc0-1d51-4b51-b3fe-927e7eb56f46","kind":"prohibition","title":"Labour Act art. 38bis: no work outside the working hours in the work rules (or notice, alternating-week agreement, core and flexible time) for workers covered by chapter III, section V, subject to the article's eight exceptions and other statutory exclusions","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-8a5e742519652ba0b24b6d24","quote":"Het is verboden arbeid te doen of te laten verrichten buiten de arbeidstijd vastgesteld in het arbeidsreglement of in het bericht bedoeld in artikel 14, 1°, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen bij toepassing van artikel 25 van deze wet"},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-8a5e742519652ba0b24b6d24","quote":"of in de overeenkomst bedoeld in artikel 20quater, van deze wet]3 [2 of buiten de stamtijd en glijtijd in geval van toepassing van artikel 20ter]2."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-8a5e742519652ba0b24b6d24","quote":"in geval van arbeid om het hoofd te bieden aan een voorgekomen of dreigend ongeval;"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-8a5e742519652ba0b24b6d24","quote":"in geval van dringende arbeid aan machines of materieel voor zover de uitvoering ervan buiten de normale arbeidsuren onontbeerlijk is;"},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-8a5e742519652ba0b24b6d24","quote":"in geval van arbeid die door een onvoorziene noodzakelijkheid wordt vereist, mits de bij artikel 26"},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-8a5e742519652ba0b24b6d24","quote":"voor het uitvoeren van werken van inventarissen en balansen op voorwaarde dat er per werknemer en per kalenderjaar niet meer dan zeven dagen wordt gewerkt;"},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-8a5e742519652ba0b24b6d24","quote":"voor het uitvoeren van werken van vervoer, laden en lossen;"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-8a5e742519652ba0b24b6d24","quote":"in geval van de overschrijding van de grenzen van de arbeidsduur in toepassing van artikel 25bis."},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-8a5e742519652ba0b24b6d24","quote":"in ondernemingen voor scheepsherstellingen en -onderhoud;"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-8a5e742519652ba0b24b6d24","quote":"in geval van toepassing van de afwijking bedoeld bij artikel 24"},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen tewerkgesteld door het Rijk"},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op:"},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;"},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;"},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de handelsvertegenwoordigers."},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"zijn niet van toepassing op de huisarbeiders."},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding"},{"id":"e21","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e22","sourceId":"flexi-job-act-2015-11-16","passageId":"p-aed1b12aafaf41b8b5c4a8df","quote":"In geval van een variabel werkrooster, zijn"},{"id":"e23","sourceId":"flexi-job-act-2015-11-16","passageId":"p-aed1b12aafaf41b8b5c4a8df","quote":"en artikel 38bis van de arbeidswet van 16 maart 1971 niet van toepassing."}],"actor":{"text":"Employer (and anyone having work performed) of workers covered by Labour Act chapter III, section V; workers excluded from that section by arts. 3, 3bis, 3ter or 3quater are outside the prohibition (see exceptions).","evidenceIds":["e1","e11","e15"]},"action":{"text":"It is prohibited to perform or have work performed outside the working hours set in the work rules, the art. 14 notice (art. 25 cases), the art. 20quater agreement, or the core and flexible time of an art. 20ter schedule.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Not applicable to: work for an actual or imminent accident; urgent work on machines or equipment; unforeseen necessity under the art. 26, § 1, 3° procedure; inventories and balance sheets (max seven days per worker per year); ship repair; transport, loading and unloading; art. 24, § 2 derogations; voluntary overtime under art. 25bis.","evidenceIds":["e3","e4","e5","e6","e7","e8","e9","e10"]},{"text":"Scope exclusions: chapter III, sections 1, 2 and 4 to 7 (section 5 holds art. 38bis) do not apply to staff of the State, provinces, municipalities and their public bodies (art. 3, § 1, 1°, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care), family undertakings where usually only blood relatives, relatives by marriage or foster children work under the sole authority of the father, the mother or the guardian (art. 3, § 1, 3°), fishing-vessel crews (art. 3, § 1, 5°), homeworkers (art. 3bis), physicians, veterinarians, dentists, specialists in training and their student trainees (art. 3ter) and air-transport flying crew (art. 3quater); sections 2 and 4 to 7 also do not apply to workers in a managerial or confidential post designated by the King, domestic workers and commercial representatives (art. 3, § 3). The King may extend the provisions to homeworkers and flying crew; see records lk-a7056964-5c7d-41c6-a4cc-2e73456f8eba and lk-72064e21-63f7-4e94-a74c-ea15809960af. The royal decree designating managerial and confidential posts was not read.","evidenceIds":["e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21"]},{"text":"Flexi-job contracts: art. 38bis does not apply to a flexi-job employment contract with a variable work schedule (Act of 16 November 2015, art. 11, last amended by the Act of 7 October 2022, in force 10 November 2022). Which sectors may use flexi-jobs is set by that Act and was not checked here; no separate record on art. 11 exists yet.","evidenceIds":["e22","e23"]}],"quantities":[{"text":"Inventory work at most seven days per worker per calendar year.","evidenceIds":["e6"]}],"limitations":["Research package rq-6c131cd231e8e49d1aa64435be367f3c. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","Relevant to comparing recorded attendance with the schedule in the work rules: a check-in outside scheduled hours may signal a breach or an exception; Flie cannot decide which exception applies. Change 2026-12-10: e1 now carries the art. 25 reference of the notice, and e9 (ship repair) and e10 (art. 24, § 2) were added for exceptions the text named without a quote.","No executable rule; empty collections do not imply absence. Not legal advice.","LR5 improvement 2026-12-12: narrowed the actor and title to workers covered by chapter III, section V, and added as exceptions the scope exclusions of arts. 3 (§§ 1 and 3), 3bis, 3ter and 3quater (e11 to e21) and the flexi-job exclusion for variable schedules in art. 11 of the Act of 16 November 2015 (e22, e23); the title no longer suggests the article's own list is complete. Negative scenario: a commercial representative, a designated manager or a flexi-job worker on a variable schedule who works outside the work-rules hours is not caught by art. 38bis; a check-in outside scheduled hours stays a warning, never a block.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from labour-act-1971 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: an outdated remark was removed and the family-undertaking exclusion is complete."]}
```

## lk-486ae3d4-ff65-45b0-969e-d76bc17de046

- inputSha256: `446fefd2a95daf21d6d5bff75524ebc76690ae6521011926e8f4cf89cfa91705`
- dependencyDigests: `{}`
- passages: working-time-definitions-royal-decree-2001/p-02c9c0178dd6473ace0dd9b4 (context), working-time-definitions-royal-decree-2001/p-05cd652aaa4b3a4292c36500 (cited), working-time-definitions-royal-decree-2001/p-ba2aad478cc481ede5624fe7 (cited), working-time-definitions-royal-decree-2001/p-847b83319552133cb977c80f (context), working-time-definitions-royal-decree-2001/p-9ab7cc90974acad637eb8c05 (cited), working-time-definitions-royal-decree-2001/p-3d7e94dbbc22c8ec3682e51b (cited), working-time-definitions-royal-decree-2001/p-dbe47cd5b70a99de4907cc79 (context), working-time-definitions-royal-decree-2001/p-2d14446d5496aa26a5d2f123 (context), working-time-definitions-royal-decree-2001/p-332ed8e7de355e7016f93c8a (cited), working-time-definitions-royal-decree-2001/p-bcf6620a77a44ab2732e4f4b (context), working-time-definitions-royal-decree-2001/p-8863390b3ad52f16fd46a5b0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-486ae3d4-ff65-45b0-969e-d76bc17de046","kind":"definition","title":"Royal decree of 10 June 2001 art. 2: working-time data in hours, days and/or periods; a continuous shift across two calendar days counts as one day; the Report expects full-time work in days and part-time work in hours and days","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-05cd652aaa4b3a4292c36500","quote":"De arbeidstijdgegevens kunnen in uren en/of in dagen en/of in periodes worden vastgesteld."},{"id":"e2","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-05cd652aaa4b3a4292c36500","quote":"indien de aaneensluitende arbeidsprestatie gespreid is over twee kalenderdagen, de op elkaar aansluitende daggedeelten van beide kalenderdagen;"},{"id":"e3","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-9ab7cc90974acad637eb8c05","quote":"Dit artikel bepaalt de wijze waarop arbeidstijd uitgedrukt wordt"},{"id":"e4","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-9ab7cc90974acad637eb8c05","quote":"Aangezien voor de voltijdse werknemers de arbeidstijd in dagen zal vermeld worden"},{"id":"e5","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-9ab7cc90974acad637eb8c05","quote":"[Voor de deeltijdse werknemers zal de arbeidstijd in uren en dagen vermeld worden]."},{"id":"e6","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-9ab7cc90974acad637eb8c05","quote":"de datum waarop de arbeidsrelatie aanvangt ongeacht de datum waarop de overeenkomst gesloten wordt."},{"id":"e7","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-3d7e94dbbc22c8ec3682e51b","quote":"Over hoeveel dagen en over welke dagen van de week deze uren gespreid zijn, wordt aangeduid in het in artikel 8 gedefinieerde werkrooster."},{"id":"e8","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-3d7e94dbbc22c8ec3682e51b","quote":"De werkgever dient deze tijdelijke wijziging van de gemiddelde wekelijkse arbeidsduur niet aan te geven; zij zal niettemin blijken uit de opgave van het werkrooster voor een bepaalde tijdseenheid."},{"id":"e9","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-3d7e94dbbc22c8ec3682e51b","quote":"wordt verstaan de werknemer wiens normale contractuele arbeidsduur overeenstemt met de maximale arbeidsduur die in de onderneming geldt krachtens wet."},{"id":"e10","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-05cd652aaa4b3a4292c36500","quote":"de tijdsspanne gelijk aan één vierentwintigste van een dag en/of de vergelijkbare tijdsspanne die in de betrokken onderneming of bedrijfstak als tijdseenheid wordt aangewend;"},{"id":"e11","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-05cd652aaa4b3a4292c36500","quote":"het ononderbroken tijdvak begrensd door een begin- en einddatum waarbinnen een bepaalde gebeurtenis zich voordoet."},{"id":"e12","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-332ed8e7de355e7016f93c8a","quote":"Onder \" voltijdse werknemer \" wordt verstaan :"},{"id":"e13","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-332ed8e7de355e7016f93c8a","quote":"de werknemer die tewerkgesteld is krachtens een arbeidsregeling in toepassing van het koninklijk besluit nr. 179 van 30 december 1982 betreffende de experimenten voor aanpassing van de arbeidstijd in de ondernemingen met het oog op een herverdeling van de beschikbare arbeid of in toepassing van de wet van 17 maart 1987 betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen en de collectieve arbeidsovereenkomst nr. 42 van 2 juni 1987 betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen en die recht heeft op een loon dat overeenstemt met het loon van de maatpersoon;"},{"id":"e14","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-332ed8e7de355e7016f93c8a","quote":"de leerkracht tewerkgesteld in een onderwijsinstelling, opgericht of gesubsidieerd door een Gemeenschap of door een orgaan waaraan de Gemeenschap haar bevoegdheden als inrichtende macht heeft opgedragen, krachtens een arbeidsregeling die normaal gemiddeld per week een aantal uren omvat dat gelijk is aan dat van een volledig lesrooster."},{"id":"e15","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-ba2aad478cc481ede5624fe7","quote":"Onder \" begindatum van de arbeidsovereenkomst \" wordt verstaan de datum waarop de arbeidsovereenkomst in werking treedt."}],"actor":{"text":"Employers declaring working-time data for employees in the social-security schemes.","evidenceIds":["e3"]},"action":{"text":"Working-time data can be established in hours and/or days and/or periods (art. 2 permits these units; it is not an instruction). For that purpose an hour is one twenty-fourth of a day and/or the comparable time unit used in the company or sector; a day is the calendar day or, for a continuous shift spread over two calendar days, the adjoining parts of both days; a period is the uninterrupted span between a start and an end date within which an event occurs.","evidenceIds":["e1","e2","e10","e11"]},"conditions":[{"text":"According to the Report, working time of full-time workers is stated in days and that of part-time workers in hours and days; the work schedule (art. 8) shows over which days of the week the hours are spread.","evidenceIds":["e4","e5","e7"]},{"text":"Art. 9 defines a full-time worker as (1°) the worker whose normal contractual working time equals the maximum legal working time applicable in the company, (2°) a worker employed under a work scheme under royal decree no. 179 of 30 December 1982 or the Act of 17 March 1987 and CAO no. 42 who is entitled to the reference person's wage, or (3°) certain teachers with a full timetable. The Report on art. 9 restates only 1°.","evidenceIds":["e12","e9","e13","e14"]},{"text":"Art. 3: the start date of the employment contract is the date the contract takes effect; the Report on art. 3 explains this as the date the working relationship begins, whatever the date the contract was concluded.","evidenceIds":["e15","e6"]}],"exceptions":[{"text":"According to the Report, a temporary change in the average weekly working time compensated by catch-up rest days in the schedule is not declared as such; it appears from the schedule declared for the period.","evidenceIds":["e8"]}],"limitations":["Research package rq-8d33ec191640bdf194a54664130a5145 (p-9ab7cc90974acad637eb8c05, p-3d7e94dbbc22c8ec3682e51b, report on arts. 2 to 11). Art. 2 (p-05cd652aaa4b3a4292c36500) lies outside the package and is cited as context.","Archived Justel consolidated text of the royal decree of 10 June 2001 on uniform definitions of working-time data for social security (working-time-definitions-royal-decree-2001, LEGISLATION, registry VERIFIED; Justel header: published 31 July 2001, in force 1 January 2003, text updated to 9 March 2022).","The decree defines working-time data for the employee social-security schemes (art. 1); it does not by itself create a right to leave or wage or a duty on the employer. The laws it cites were not read here unless stated.","The Report to the King (Verslag aan de Koning) is published with the decree on the Justel page; it explains the 2001 text and is not itself a normative provision. Its article references follow the original 2001 numbering (for example art. 24, the waiting day, repealed in 2016, and paternity leave cited as art. 34).","9 December 2026, archived texts: according to docs/texts-to-download.md, Justel's page of the royal decree of 10 June 2001 was retrieved again on 9 December 2026 and is still updated only to 9 March 2022, so the archived copy is Justel's latest consolidated version; an amendment that Justel has not yet consolidated cannot be excluded.","For Flie: a time record that crosses midnight would be one day under this definition for social-security reporting; how Flie groups night shifts for payroll exports is a design choice that the payroll provider must confirm.","LR5 improvement 2026-12-11: the action now states art. 2 as permissive with its hour, day and period definitions; the full-time and start-date conditions now cite operative arts. 9 (p-332ed8e7de355e7016f93c8a) and 3 (p-ba2aad478cc481ede5624fe7), which lie outside the research package and are cited as context, instead of the Report alone.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from working-time-definitions-royal-decree-2001 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: wording about the record's editing history was shortened; no legal content changed."]}
```

## lk-4d056a14-e2c0-4a51-8a80-0464d1e6c23b

- inputSha256: `14483bdc0d97f0eeecf7009f312d542603613e6d71c15733905028c76f33b304`
- dependencyDigests: `{}`
- passages: working-time-definitions-royal-decree-2001/p-7075ec7f0a738456d2069621 (context), working-time-definitions-royal-decree-2001/p-8f8c9cd6ff9171d075425776 (cited), working-time-definitions-royal-decree-2001/p-0e66122979d603b3a634418c (context), working-time-definitions-royal-decree-2001/p-c2141e9ee0b1ee7942b44545 (context), working-time-definitions-royal-decree-2001/p-02c9c0178dd6473ace0dd9b4 (cited), working-time-definitions-royal-decree-2001/p-05cd652aaa4b3a4292c36500 (context), working-time-definitions-royal-decree-2001/p-7969b13e5276744cd56138c7 (context), working-time-definitions-royal-decree-2001/p-847b83319552133cb977c80f (cited), working-time-definitions-royal-decree-2001/p-9ab7cc90974acad637eb8c05 (context), working-time-definitions-royal-decree-2001/p-1b994f21f1c9887cb802b504 (cited), working-time-definitions-royal-decree-2001/p-35f3e7f1003edaec5652d066 (cited), working-time-definitions-royal-decree-2001/p-21c7c44e016d185fa760d358 (context), working-time-definitions-royal-decree-2001/p-c0522192dfb581fabeba0be0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4d056a14-e2c0-4a51-8a80-0464d1e6c23b","kind":"definition","title":"Royal decree of 10 June 2001: uniform working-time definitions for the employee social-security schemes and contribution collection, applicable to employers and employees under the Act of 27 June 1969, in force 1 January 2003 (arts. 1 and 70)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-8f8c9cd6ff9171d075425776","quote":"Inwerkingtreding : 1 januari 2003"},{"id":"e2","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-8f8c9cd6ff9171d075425776","quote":"Publicatie: 31 juli 2001"},{"id":"e3","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-8f8c9cd6ff9171d075425776","quote":"tekstbijwerking tot 09-03-2022"},{"id":"e4","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-02c9c0178dd6473ace0dd9b4","quote":"Dit besluit is van toepassing in de volgende regelingen van sociale zekerheid"},{"id":"e5","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-02c9c0178dd6473ace0dd9b4","quote":"Dit besluit vindt toepassing op de werknemers en werkgevers."},{"id":"e6","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-847b83319552133cb977c80f","quote":"de zeven takken van het algemene werknemersstelsel (arbeidsongevallen, beroepsziekten, gezinsbijslagen, jaarlijkse vakantie, rust- en overlevingspensioenen, werkloosheid en verplichte verzekering voor geneeskundige verzorging en uitkeringen)."},{"id":"e7","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-847b83319552133cb977c80f","quote":"het stelsel der zelfstandigen;"},{"id":"e8","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-847b83319552133cb977c80f","quote":"De eenvormige definiëring strekt zich niet uit tot voormelde regelingen."},{"id":"e9","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-847b83319552133cb977c80f","quote":"Ratione personae strekt onderstaand besluit zich uit tot de werknemers die door een arbeidsovereenkomst verbonden zijn en op wie de wet van 27 juni 1969 toepassing vindt."},{"id":"e10","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-35f3e7f1003edaec5652d066","quote":"Inwerkingtreding vastgesteld op 01-01-2003 door KB 2002-11-05/41, art. 1"},{"id":"e13","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-1b994f21f1c9887cb802b504","quote":"De definities inzake arbeidstijdgegevens die voorkomen in de regelingen opgesomd in artikel 1 en niet overeenstemmen met de in dit besluit opgenomen definities, worden met ingang van de inwerkingtreding van dit besluit van rechtswege vervangen door deze definities."},{"id":"e14","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-1b994f21f1c9887cb802b504","quote":"De Koning kan afwijkingen bepalen op de in dit besluit genomen definities."},{"id":"e15","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-1b994f21f1c9887cb802b504","quote":"Afwijkingen op de in dit besluit genomen definities zijn slechts toegelaten na het met redenen omkleed advies van het Algemeen Coördinatiecomité bij de Kruispuntbank van de sociale zekerheid en van de Nationale Arbeidsraad."},{"id":"e16","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-02c9c0178dd6473ace0dd9b4","quote":"alsook de derde die in de plaats treedt van de werkgever voor de verplichtingen betreffende de inschrijving, aangifte en betaling van de bijdragen wanneer een gedeelte van het loon door tussenkomst van een derde wordt betaald aan de onder 1° vermelde personen."},{"id":"e17","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-02c9c0178dd6473ace0dd9b4","quote":"Worden voor de toepassing van dit besluit geacht werknemers of werkgevers te zijn en partij te zijn bij een arbeidsovereenkomst, de personen waarvan de onderwerping aan het stelsel van de sociale zekerheid der werknemers volgt uit artikel 1, § 1, tweede lid, van de wet van 27 juni 1969"}],"actor":{"text":"Employers and employees bound by an employment contract to whom the Act of 27 June 1969 on employee social security applies. Also treated as employer: the third party that takes over the registration, declaration and payment duties when part of the wage is paid through it. Also treated as employees or employers bound by an employment contract: persons made subject to the scheme by art. 1, § 1, second paragraph, of that Act (art. 1, § 2).","evidenceIds":["e5","e9","e16","e17"]},"action":{"text":"Working-time data used in the employee social-security schemes and in the levying and collection of their contributions are expressed with the uniform definitions of the decree.","evidenceIds":["e4","e6"]},"exceptions":[{"text":"According to the Report to the King, the self-employed scheme (and overseas social security and social assistance) are outside the uniform definitions.","evidenceIds":["e7","e8"]},{"text":"Art. 69: definitions of working-time data in the schemes listed in art. 1 that do not match the decree's are replaced by operation of law from its entry into force; the King may set derogations from the decree's definitions, only after the reasoned advice of the General Coordination Committee at the Crossroads Bank for Social Security and of the National Labour Council. Whether any such derogation exists was not checked.","evidenceIds":["e13","e14","e15"]}],"timing":[{"text":"Published 31 July 2001; in force 1 January 2003 (date set by royal decree of 5 November 2002); archived text updated to 9 March 2022.","evidenceIds":["e1","e2","e3","e10"]}],"limitations":["Research package rq-8d33ec191640bdf194a54664130a5145 (p-8f8c9cd6ff9171d075425776 title, p-847b83319552133cb977c80f report on art. 1). Art. 1 (p-02c9c0178dd6473ace0dd9b4) and art. 70 (p-35f3e7f1003edaec5652d066) lie outside the package and are cited as context.","Archived Justel consolidated text of the royal decree of 10 June 2001 on uniform definitions of working-time data for social security (working-time-definitions-royal-decree-2001, LEGISLATION, registry VERIFIED; Justel header: published 31 July 2001, in force 1 January 2003, text updated to 9 March 2022).","The decree defines working-time data for the employee social-security schemes (art. 1); it does not by itself create a right to leave or wage or a duty on the employer. The laws it cites were not read here unless stated.","RSZ guidance, not a condition of the decree (DmfA instructions 2026/4, source rsz-dmfa-working-time-codification, passage p-d5e68ef6): for the quarterly declaration the working-time data are grouped into codes, the components of a code are added together, and a day or period is declared under one code only.","The Report to the King (Verslag aan de Koning) is published with the decree on the Justel page; it explains the 2001 text and is not itself a normative provision. Its article references follow the original 2001 numbering (for example art. 24, the waiting day, repealed in 2016, and paternity leave cited as art. 34).","9 December 2026 follow-up: the RSZ instructions on the codification of working-time data are archived as rsz-dmfa-working-time-codification (instructions 2026/4, guidance, not law) and were read. For Flie: absence and time categories exported to a payroll provider could be labelled with these definitions, but the DmfA codes group several definitions (code 1 alone covers normal work, guaranteed-wage absences, public holidays and paid technical breakdown), so a one-to-one mapping from a Flie category to a code does not exist and the payroll provider decides the declaration.","9 December 2026, archived texts: according to docs/texts-to-download.md, Justel's page of the royal decree of 10 June 2001 was retrieved again on 9 December 2026 and is still updated only to 9 March 2022, so the archived copy is Justel's latest consolidated version; an amendment that Justel has not yet consolidated cannot be excluded.","LR5 improvement 2026-12-11: art. 69 (p-1b994f21f1c9887cb802b504, outside the research package, cited as context) was added as an exception.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from working-time-definitions-royal-decree-2001 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the assimilated persons of art. 1, § 2, were added, a quotation was completed and guidance was moved out of the conditions."]}
```

## lk-4d4df839-871a-46bc-9d47-8934e505843d

- inputSha256: `44747bd16454913d959373bae4b0aa048cfd476f7c95122c36156e92139401c3`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-a78e32927b256e29166ba5f4 (context), labour-act-1971/p-fc1c4325b62d3bf7b7bdc380 (cited), labour-act-1971/p-a6e78a280b8b4f7b594cffef (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4d4df839-871a-46bc-9d47-8934e505843d","kind":"exception","title":"Labour Act art. 14, § 2: in seaside resorts, health resorts and tourist centres workers may work on Sunday in retail shops and hairdressing salons, at most 39 Sundays per calendar year per worker","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-fc1c4325b62d3bf7b7bdc380","quote":"In badplaatsen, luchtkuuroorden en toeristische centra mogen de werknemers 's zondags tewerkgesteld worden in kleinhandelszaken en kapperssalons, op voorwaarde dat de tewerkstelling op zondag in toepassing van deze paragraaf voor elke individuele werknemer wordt beperkt tot 39 zondagen per kalenderjaar."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-fc1c4325b62d3bf7b7bdc380","quote":"De Koning bepaalt wat moet worden verstaan onder badplaatsen, luchtkuuroorden en toeristische centra, met inbegrip van de voorwaarden en de procedure voor erkenning van badplaatsen, luchtkuuroorden en toeristische centra.]1"},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-fc1c4325b62d3bf7b7bdc380","quote":"(1)<W 2018-10-11/19, art. 2, 041; Inwerkingtreding : 10-11-2018>"}],"actor":{"text":"Employers of retail shops and hairdressing salons in seaside resorts, health resorts and tourist centres.","evidenceIds":["e1"]},"action":{"text":"May employ workers on Sunday.","evidenceIds":["e1"]},"conditions":[{"text":"Sunday work under this paragraph is limited to 39 Sundays per calendar year for each individual worker.","evidenceIds":["e1"]},{"text":"The King determines what counts as a seaside resort, health resort or tourist centre, including the conditions and procedure for recognition.","evidenceIds":["e2"]}],"timing":[{"text":"In this wording in force from 10 November 2018 (Act of 11 October 2018, art. 2).","evidenceIds":["e3"]}],"quantities":[{"text":"39 Sundays per calendar year per worker.","evidenceIds":["e1"]}],"limitations":["Research package rq-20e643e5175f2231c924e4357ca54307; reading of the Labour Act of 16 March 1971 (numac 1971031602), Justel consolidated text updated to 1 June 2026 (archived copy saved from Chrome).","The consolidation is dated 1 June 2026; amendments after that date (for example any further changes by the Act of 18 May 2026 or later acts) were not checked. The effective date of each quoted wording is only as shown in the inline Justel amendment notes; current applicability is unverified.","Not relevant to construction sites; relevant only to a building-materials shop, which is retail only if it sells to the public (not verified).","The royal decrees on recognition were not read.","Split on 23 December 2026 from lk-24edc851-3593-404e-9177-f4367515f921; this record states only the scheme for seaside resorts, health resorts and tourist centres (Labour Act art. 14, § 2).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-24edc851-3593-404e-9177-f4367515f921","evidenceIds":["e1"],"note":"Atomic successor: the scheme for seaside resorts, health resorts and tourist centres (Labour Act art. 14, § 2)."}]}
```

## lk-67be3567-b749-4481-b104-157b6a8b0aef

- inputSha256: `b863a2a3cff731a246893cb1acc8b65577225d1224c4b1e0d60f1ff986237743`
- dependencyDigests: `{}`
- passages: sunday-work-distribution-royal-decree-1987-12-03/p-9d33aedcb62812ea4d5bc82a (context), sunday-work-distribution-royal-decree-1987-12-03/p-bd3fc185309b11d252f44ad5 (cited), sunday-work-distribution-royal-decree-1987-12-03/p-dec4166fdf5f1ab63c6d56b9 (context), sunday-work-distribution-royal-decree-1987-12-03/p-585fae5eb234cf519fc00fac (cited), sunday-work-distribution-royal-decree-1987-12-03/p-6248f754dc1d1100fc7dcdc9 (context), sunday-work-distribution-royal-decree-1987-12-03/p-0fbcf171193685f95218915b (cited), sunday-work-distribution-royal-decree-1987-12-03/p-8762642ded1f0d5e368f3131 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-67be3567-b749-4481-b104-157b6a8b0aef","kind":"exception","title":"Royal decree of 3 December 1987 on Sunday work in the distribution sector, art. 3: for special and passing circumstances or an event, whole-day work on three Sundays a year and on three more under pay agreements, for volunteers only","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-bd3fc185309b11d252f44ad5","quote":"Artikel 1. Dit belsuit is van toepassing op de werkgevers en de werknemers die onder de volgende paritaire comités ressorteren :\n- het Paritair Comité voor de handel in voedingswaren, met uitsluiting van de werknemers die zijn tewerkgesteld aan activiteiten van de groothandel in voedingswaren;\n- het Paritair Comité voor de zelfstandige kleinhandel;\n- het Paritair Comité voor de levensmiddelenbedrijven met talrijke bijhuizen;\n- het Paritair Comité voor de grote kleinhandelszaken;\n- het Paritair Comité voor de warenhuizen."},{"id":"e2","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-585fae5eb234cf519fc00fac","quote":"Art. 3. (Omwille van bijzondere en voorbijgaande omstandigheden of ter gelegenheid van om het even welke manifestatie of van een braderij, kunnen de werknemers de ganse dag worden tewerkgesteld gedurende :\n- drie zondagen per kalenderjaar, vrij te kiezen door de werkgever,"},{"id":"e3","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-585fae5eb234cf519fc00fac","quote":"- drie bijkomende zondagen per kalenderjaar, vrij te kiezen door de werkgever, voor zover hij gebonden is door een collectieve arbeidsovereenkomst, afgesloten binnen het bevoegde paritaire orgaan waaronder hij ressorteert, welke de loon- en arbeidsvoorwaarden regelt voor de bijkomende zondagsprestaties in toepassing van dit punt; bij gebreke aan dergelijke collectieve arbeidsovereenkomst, afgesloten binnen het bevoegde paritaire orgaan, en voor zover een ondernemingsraad of een syndicale afvaardiging is ingesteld in de betrokken onderneming, moet de werkgever, om werknemers tijdens de drie bijkomende zondagen tewerk te stellen, een collectieve arbeidsovereenkomst afsluiten, overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, welke de loon- en arbeidsvoorwaarden regelt voor de bijkomende zondagsprestaties in toepassing van dit punt; bij gebreke aan dergelijke collectieve arbeidsovereenkomst, afgesloten binnen de onderneming, en voor zover een ondernemingsraad of een syndicale afvaardiging is ingesteld in de betrokken onderneming, moet de werkgever, om werknemers tijdens de drie bijkomende zondagen tewerk te stellen, een individuele regeling afsluiten waarbij de bijkomende zondagsprestaties in toepassing van dit punt moeten vergoed worden aan een loon verhoogd met minstens 100 % in vergelijking met het loon verschuldigd voor de prestaties geleverd tijdens de week."},{"id":"e4","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-585fae5eb234cf519fc00fac","quote":"een individuele regeling afsluiten waarbij de bijkomende zondagsprestaties in toepassing van dit punt moeten vergoed worden aan een loon verhoogd met minstens 100 % in vergelijking met het loon verschuldigd voor de prestaties geleverd tijdens de week."},{"id":"e5","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-585fae5eb234cf519fc00fac","quote":"Deze werknemers kunnen enkel op zondag worden tewerkgesteld voorzover :\n- zij vrijwilligers zijn;"},{"id":"e6","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-585fae5eb234cf519fc00fac","quote":"- zij gewoonlijk worden tewerkgesteld in de winkel die overeenkomstig de wet van 22 juni 1960 tot invoering van een wekelijkse rustdag in handel en ambacht open mag zijn;\n- zij ingeschreven zijn in het personeelsregister van de onderneming die haar activiteit in de winkel uitvoert."},{"id":"e7","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-585fae5eb234cf519fc00fac","quote":"brengt de werkgever, die gebruik wenst te maken van de bij dit artikel voorziene afwijking, ten minste vierentwintig uren vooraf de inspecteur-districtshoofd van de Inspectie van de sociale wetten, bevoegd voor de plaats waar de winkel gelegen is, en de vakbondsafvaardiging op de hoogte."},{"id":"e8","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-0fbcf171193685f95218915b","quote":"Art. 5. Dit besluit treedt in werking op 15 december 1987."},{"id":"e9","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-585fae5eb234cf519fc00fac","quote":"<KB 2007-11-27/30, art. 1, 003"}],"actor":{"text":"Employers under the five joint committees listed in art. 1.","evidenceIds":["e1"]},"action":{"text":"May employ workers the whole day on three Sundays per calendar year of their own choice, and on three additional Sundays under the conditions below.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The decree applies to employers and workers of five joint committees: food trade (except workers in food wholesale), independent retail, food chains with many branches, large retail businesses, and department stores.","evidenceIds":["e1"]},{"text":"Trigger: special and passing circumstances, or any event or braderie.","evidenceIds":["e2"]},{"text":"Three additional Sundays: the employer is bound by a collective agreement of its competent joint body that regulates pay and conditions for them. Failing that, and where a works council or union delegation exists in the undertaking, it must conclude a company collective agreement; failing that, and again where such a body exists, an individual arrangement that pays these Sundays at least 100% more than the wage for weekday work.","evidenceIds":["e3","e4"]},{"text":"The workers are volunteers, usually work in the shop that may be open under the Act of 22 June 1960 and are on the staff register of the undertaking that operates the shop.","evidenceIds":["e5","e6"]}],"timing":[{"text":"At least twenty-four hours ahead the employer informs the district head of the social-law inspection competent for the shop and the union delegation.","evidenceIds":["e7"]},{"text":"The decree is in force from 15 December 1987; the first paragraph of art. 3 was replaced by the royal decree of 27 November 2007.","evidenceIds":["e8","e9"]}],"quantities":[{"text":"Three Sundays, plus three additional Sundays, per calendar year; at least 100% more pay under an individual arrangement.","evidenceIds":["e2","e3","e4"]}],"limitations":["The archived Justel consolidation of the royal decree of 3 December 1987 runs only to 11 December 2007; later amendments or a repeal are unknown. Whether a building-materials shop run by a construction company falls under one of the five joint committees, rather than PC 124 or another committee, is not shown in the archive; for a PC 124 company the decree does not apply.","What applies to the three additional Sundays in an undertaking without a joint-body agreement and without a works council or union delegation is not stated in the text and stays unknown.","Not relevant to construction sites; relevant only to a building-materials shop, which is retail only if it sells to the public (not verified).","Split on 23 December 2026 from lk-24edc851-3593-404e-9177-f4367515f921; this record states only three plus three Sundays a year (royal decree of 3 December 1987, art. 3).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-24edc851-3593-404e-9177-f4367515f921","evidenceIds":["e2"],"note":"Atomic successor: three plus three Sundays a year (royal decree of 3 December 1987, art. 3)."}]}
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

### labour-act-1971 p-d0b525ae0915dfbbda2ec0e4 (context by lk-09806f46-470f-4bb7-a006-ce4ceb6e07c5, lk-47edbfc0-1d51-4b51-b3fe-927e7eb56f46)

```text
Art. 2. <W 1992-08-05/42, art. 6, 008; Inwerkingtreding : 01-02-1993> Voor de toepassing van deze wet wordt verstaan onder " jeugdige werknemers " : minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht.
De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar.
```

### labour-act-1971 p-a4d828ee38eeebc38b66f114 (cited by lk-09806f46-470f-4bb7-a006-ce4ceb6e07c5, lk-47edbfc0-1d51-4b51-b3fe-927e7eb56f46)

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

### labour-act-1971 p-652c3ddbd48a1e971a078a4a (cited by lk-09806f46-470f-4bb7-a006-ce4ceb6e07c5, lk-47edbfc0-1d51-4b51-b3fe-927e7eb56f46)

```text
Art. 3bis. <Ingevoegd bij W 1996-12-06/30, art. 6; Inwerkingtreding : 03-01-1997> De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders. <W 1998-12-04/31, art. 3, 019; Inwerkingtreding : 27-12-1998>
De Koning kan, op voorstel van het bevoegd paritair orgaan, en onder de door Hem bepaalde voorwaarden en modaliteiten, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders.
Bij ontstentenis van het in het tweede lid bedoeld voorstel en na advies van de Nationale Arbeidsraad, kan de Koning, onder de door Hem bepaalde voorwaarden en modaliteiten, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders.
```

### labour-act-1971 p-f7e82da32a5c0b51abd959f6 (cited by lk-09806f46-470f-4bb7-a006-ce4ceb6e07c5, lk-47edbfc0-1d51-4b51-b3fe-927e7eb56f46)

```text
Art. 3ter.<W 2002-08-02/45, art. 93, 022 Inwerkingtreding : 29-08-2002> De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts.
[1 ...]1
----------
(1)<W 2010-12-12/05, art. 12, 031; Inwerkingtreding : 01-02-2011>
```

### labour-act-1971 p-f1b8c62efd02123abf4c32cf (cited by lk-09806f46-470f-4bb7-a006-ce4ceb6e07c5, lk-47edbfc0-1d51-4b51-b3fe-927e7eb56f46)

```text
Art. 3quater. <Ingevoegd bij W 2006-07-20/39, art. 250; Inwerkingtreding : 07-08-2006> De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, en volgens de voorwaarden en nadere regelen die Hij bepaalt, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht. De Koning kan eveneens specifieke bepalingen voor deze categorie van werknemers invoeren.
```

### labour-act-1971 p-0a57ed0212a3f3bb5ba3e222 (context by lk-09806f46-470f-4bb7-a006-ce4ceb6e07c5, lk-47edbfc0-1d51-4b51-b3fe-927e7eb56f46)

```text
Art. 4. De Koning kan op voorstel van de bevoegde paritaire comités en na advies van de Nationale Arbeidsraad, de in artikel 3 genoemde bepalingen zo nodig onder door Hem te stellen voorwaarden, geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen.
Wanneer de Nationale Arbeidsraad de functie vervult die door het eerste lid aan de paritaire comités is opgedragen, beraadslaagt en beslist hij alleen dan geldig wanneer ten minste de helft van de leden die de werkgevers vertegenwoordigen en de helft van de leden die de werknemers vertegenwoordigen aanwezig zijn. Alleen de vertegenwoordigers van de werkgevers en de vertegenwoordigers van de werknemers hebben beslissende stem. Het voorstel moet bovendien worden genomen met eenparigheid van stemmen.
```

### working-time-definitions-royal-decree-2001 p-9ca659de096cfdfe95754c5d (context by lk-25faa330-b355-4bd4-ba1d-5d5eaacee39b)

```text
Art. 19quater. [1 Onder "aanvullende vakantie" wordt verstaan de afwezigheid van het werk ingevolge schorsing van de uitvoering van de arbeidsovereenkomst wegens jaarlijkse vakantie bedoeld in artikel 17bis van de wetten betreffende de jaarlijkse vakantie van de werknemers gecoördineerd op 28 juni 1971.]1
----------
(1)<Ingevoegd bij W 2014-04-25/77, art. 32, 005; Inwerkingtreding : 01-04-2012>
```

### working-time-definitions-royal-decree-2001 p-552098d552bba887c88bed4a (cited by lk-25faa330-b355-4bd4-ba1d-5d5eaacee39b)

```text
Art. 20. Onder " feestdag " wordt verstaan :
1° "de feestdag tijdens de arbeidsovereenkomst" : de afwezigheid op het werk overeenkomstig de bepalingen van de wet van 4 januari 1974 betreffende de feestdagen, met behoud van het normaal loon in toepassing van de artikelen 9, 11, 12 en 13, § 1, van het koninklijk besluit van 18 april 1974 tot bepaling van de algemene wijze van uitvoering van de wet van 4 januari 1974 betreffende de feestdagen, met uitzondering van de feestdag bedoeld in artikel 22;
2° "de feestdag na beëindiging van de arbeidsovereenkomst" : de dag waarvoor de werkgever na beëindiging van de arbeidsovereenkomst aan de werknemer loon verschuldigd is in toepassing van artikel 14 van het koninklijk besluit van 18 april 1974 tot bepaling van de algemene wijze van uitvoering van de wet van 4 januari 1974 betreffende de feestdagen.
```

### working-time-definitions-royal-decree-2001 p-a909060b424871d0979ccf92 (context by lk-25faa330-b355-4bd4-ba1d-5d5eaacee39b)

```text
Art. 21. Onder " vervangingsdag van een feestdag " wordt verstaan de afwezigheid op het werk ingevolge vervanging van een feestdag die samenvalt met een zondag of een gewone inactiviteitsdag, overeenkomstig de bepalingen van afdeling 2, hoofdstuk II van de wet van 4 januari 1974 betreffende de feestdagen, met uitzondering van de vervangingsdag bedoeld in artikel 22.
```

### working-time-definitions-royal-decree-2001 p-58507b0d92d4972d5cb7cae8 (cited by lk-25faa330-b355-4bd4-ba1d-5d5eaacee39b)

```text
Art. 22. Onder " feestdag of vervangingsdag tijdens een periode van tijdelijke werkloosheid " wordt verstaan de in de artikelen 20, 1°, en 21 bedoelde dag die gelegen is in een periode van tijdelijke werkloosheid en waarvoor de werkgever loon verschuldigd is in toepassing van artikel 13, § 2, van het koninklijk besluit van 18 april 1974 tot bepaling van de algemene wijze van uitvoering van de wet van 4 januari 1974 betreffende de feestdagen.
```

### working-time-definitions-royal-decree-2001 p-0a65b2d00d68638a4ec1e2ac (context by lk-25faa330-b355-4bd4-ba1d-5d5eaacee39b)

```text
Art. 23. Onder " afwezigheid met gewaarborgd dagloon " wordt verstaan :
1° "afwezigheid met gewaarborgd dagloon wegens arbeidsongeschiktheid" : de afwezigheid op het werk wegens onmogelijkheid voor de werknemer om zijn werk te verrichten ten gevolge van ziekte of ongeval, waarvoor aan de werknemer in toepassing van artikel 27 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, het loon wordt betaald dat hem zou toegekomen zijn, indien hij zijn dagtaak normaal had kunnen volbrengen;
2° "afwezigheid met gewaarborgd dagloon wegens een andere reden dan arbeidsongeschiktheid" : de afwezigheid op het werk wegens het niet of niet tijdig aanvatten of voortzetten van het werk om een andere reden dan de in de 1° bedoelde, en waarvoor aan de werknemer in toepassing van artikel 27 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten het loon wordt betaald dat hem zou toegekomen zijn, indien hij zijn dagtaak normaal had kunnen volbrengen;
3° "afwezigheid eerste dag wegens slecht weer bouwbedrijf" : de afwezigheid op het werk waarvoor aan de werknemer, in afwijking van artikel 27 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en in toepassing van artikel 2 van het koninklijk besluit van 16 december 1981 betreffende het loon van de werklieden uit het bouwbedrijf voor de ingevolge slecht weder verloren arbeidsuren, de helft van het normaal loon wordt betaald, indien hij het werk waaraan hij bezig was niet kan verder zetten.
```

### working-time-definitions-royal-decree-2001 p-3d7e94dbbc22c8ec3682e51b (cited by lk-25faa330-b355-4bd4-ba1d-5d5eaacee39b, lk-486ae3d4-ff65-45b0-969e-d76bc17de046)

```text
Over hoeveel dagen en over welke dagen van de week deze uren gespreid zijn, wordt aangeduid in het in artikel 8 gedefinieerde werkrooster.
De hoeveelheid te presteren arbeid zoals aangeduid in het werkrooster voor een bepaald tijdvak stemt niet noodzakelijk overeen met het " normaal gemiddeld aantal uren per week ". Het werkrooster kan zodanig opgesteld zijn dat gedurende een bepaald tijdvak gemiddeld 40 uren per week gearbeid wordt terwijl het " normaal gemiddeld aantal uren per week " slechts 38 bedraagt. Door toekenning van inhaalrustdagen voorzien in het werkrooster blijft de gemiddelde wekelijkse arbeidsduur gehandhaafd. De werkgever dient deze tijdelijke wijziging van de gemiddelde wekelijkse arbeidsduur niet aan te geven; zij zal niettemin blijken uit de opgave van het werkrooster voor een bepaalde tijdseenheid.
De artikelen 9 en 10 definiëren wat begrepen wordt onder voltijdse en deeltijdse werknemer.
Onder " voltijdse werknemer " wordt verstaan de werknemer wiens normale contractuele arbeidsduur overeenstemt met de maximale arbeidsduur die in de onderneming geldt krachtens wet.
De maximale wettelijke arbeidsduur kan worden ingekort bij al dan niet algemeen verbindend verklaarde sectoriële cao, bij cao op het niveau van de onderneming, bij andere akkoorden of bij arbeidsreglement. In ondernemingen waar geen arbeidsreglement kan worden opgelegd kan de maximale wettelijke arbeidsduur worden ingekort voor een groep werknemers bij individuele overeenkomsten.
Onder " deeltijdse werknemer " wordt verstaan de werknemer wiens normale contractuele arbeidsduur gemiddeld lager is dan de arbeidsduur van de maatpersoon.
Tenslotte wordt in artikel 11 ten behoeve van een aantal sectoren de notie vaste arbeidsregeling gedefinieerd. De aangifte ervan is cruciaal om de sectoren toe te laten de nodige conversies te doen naar het totaal in aanmerking te nemen dagen.
Artikelen 12 tot 15
In deze artikelen worden een viertal soorten arbeidsprestaties gedefinieerd : " normale werkelijke arbeid " (artikel 12), " meerprestaties zonder inhaalrust " (artikel 13), " meerprestaties mits inhaalrust " (artikel 14) en " andere meerprestaties mits inhaalrust " (artikel 15).
Met " normale werkelijke arbeid " wordt bedoeld : prestaties die geen aanleiding geven tot overloon, noch tot inhaalrust.
Meerprestaties daarentegen worden hier gedefinieerd als zijnde de prestaties die aanleiding geven tot overloon en/of inhaalrust.
Binnen de meerprestaties die recht geven op overloon wordt een onderscheid gemaakt tussen " meerprestaties zonder inhaalrust " (b.v. dringende arbeid aan machines, arbeid om het hoofd te bieden aan een voorgekomen of dreigend ongeval), en " meerprestaties mits inhaalrust " (b.v. werken aan inventarissen en balansen, voorbereidend werk of nawerk,...).
Tenslotte zijn er de " andere meerprestaties mits inhaalrust " waarvoor geen overloon verschuldigd is omdat deze deel uitmaken van een regeling van de arbeid, maar wél aanleiding geven tot inhaalrust (b.v. in het kader van ploegenarbeid).
De aangifte van de inhaalrust veronderstelt dat de in de artikelen 14 en 15 bedoelde meerprestaties onbetaald zijn en in principe niet aangegeven worden.
Niettemin wordt voorgesteld dat de werkgever in dit geval toch aangifte doet van deze meerprestaties en wel om de hierna vermelde reden.
Op het moment van het risico moeten de betrokken sectoren kunnen nagaan voor hoeveel arbeidstijd de betrokkene nog ten laste is van de werkgever.
```

### working-time-definitions-royal-decree-2001 p-dbe47cd5b70a99de4907cc79 (cited by lk-25faa330-b355-4bd4-ba1d-5d5eaacee39b, lk-486ae3d4-ff65-45b0-969e-d76bc17de046)

```text
Artikel 16
De eerste bepaling van dit artikel definieert wat moet worden begrepen onder inhaalrust. Hierbij wordt geen onderscheid gemaakt naargelang deze inhaalrust toegekend wordt ingevolge de prestaties bedoeld in artikel 14, of ingevolge prestaties bedoeld in artikel 15.
Ten behoeve van de sociale zekerheid is het irrelevant onderscheid te maken binnen de inhaalrust naargelang de aard van de prestaties : in beide gevallen betreft het immers arbeidstijd, overeenstemmende met de in artikel 14 en/of 15 omschreven prestaties, die bezoldigd is en niet ten laste kan worden genomen door de sociale zekerheid.
De inhaalrustdagen waarop de werknemer recht heeft in het kader van een vermindering van de arbeidsduur (artikel 16, 3°), worden afzonderlijk gedefinieerd aangezien zij voor de vaststelling van het loon en voor de toekenning van sociale prestaties op een specifieke wijze behandeld worden. Anders dan de in artikel 16, 2° bedoelde inhaalrust zijn zij niet sowieso bezoldigd.
De afwezigheidsdagen die toegekend worden in de bouwsector op grond van het koninklijk besluit nr. 213 van 26 september 1983 of bij een binnen het paritair comité voor het bouwbedrijf afgesloten C.A.O. - in de huidige praktijk niet zelden verkeerdelijk als " vakantiedagen " gekwalificeerd - worden voortaan gedefinieerd als " inhaalrust bouwbedrijf " (artikel 16, 2°). Zij worden toegekend in het kader van een regeling van arbeidsduurvermindering.
In haar advies over het koninklijk besluit tot het in overeenstemming brengen van sommige koninklijke besluiten merkt de Raad van State op dat de wijzigingen ingevolge de eenvormige definiëring geen voldoende rechtsgrond vinden in artikel 39 van de wet van 26 juli 1996.
Nochtans heeft de Ministerraad met het oog op vereenvoudiging en harmonisering eertijds geopteerd de bestaande regeling inzake vrijstelling van sociale zekerheidsbijdragen te behouden, met dien verstande dat zowel de inhaalrustdagen-K.B. als de inhaalrustdagen-C.A.O. beschouwd worden als gelijkgestelde dagen.
Dit impliceert niet alleen dat bedoelde dagen eenvormig gedefinieerd worden; maar dat zij tevens in de bestaande reglementeringen gelijkgesteld worden.
Artikelen 17, 18 en 19
Voormelde artikelen definiëren wat begrepen wordt onder afwezigheid op het werk wegens jaarlijkse vakantie. Er wordt een onderscheid gemaakt tussen " wettelijke vakantie " (artikel 17), " vakantie krachtens algemeen verbindend verklaarde C.A.O. " (artikel 18) en " bijkomende vakantie " (artikel 19).
De wettelijke vakantie wordt als dusdanig gedefinieerd omwille van de verschillende betalingsbron naargelang het gaat om een arbeider of een bediende (vakantiekassen of werkgever).
Bovendien kunnen de wettelijke vakantiedagen - anders dan de aanvullende of bijkomende vakantie - in de onderscheiden reglementeringen niet beschouwd worden als een loutere afwezigheid met behoud van loon.
Zo bijvoorbeeld gelden specifieke regels wat betreft de uitputting ervan alvorens ten laste te vallen van de sociale zekerheid.
De vakantiedagen toegekend bij algemeen verbindend verklaarde C.A.O. o.b.v. van artikel 6 van de gecoördineerde wetten op de jaarlijkse vakantie worden afzonderlijk gedefinieerd in artikel 18.
Aangezien de kwalificatie van de Vacantex-vakantiedagen als conventioneel aanvullende vakantiedagen een loonkostenverhoging van ongeveer 1 % zou betekenen, werd eertijds geopteerd de bestaande regeling te behouden.
De in artikel 19 gedefinieerde vakantie wordt aangeduid met de notie " bijkomende vakantie " om verwarring te vermijden met de notie " aanvullende vakantie voor jeugdige werknemers " zoals omschreven in de gecoördineerde wetten op de jaarlijkse vakantie. Er wordt geen onderscheid gemaakt naargelang deze vakantie toegekend wordt bij C.A.O. al dan niet afgesloten in een paritair orgaan.
Artikelen 20, 21 en 22
In de voormelde artikelen worden een viertal soorten feestdagen onderscheiden : " de feestdag tijdens de arbeidsovereenkomst " (artikel 20, 1°), " de vervangingsdag van een feestdag " (artikel 21), " de feestdag of vervangingsdag tijdens een periode van tijdelijke werkloosheid " (artikel 22) en " de feestdag na beëindiging van de arbeidsovereenkomst " (artikel 20, 2°).
De vervangingsdag van een feestdag wordt afzonderlijk gedefinieerd aangezien de werkgever ertoe gehouden is het loon verder te betalen voor vervangingsdagen die zich situeren in de periode van dertig dagen die volgt op de aanvang van de schorsing van de arbeidsovereenkomst ingevolge ziekte of ongeval van gemeen recht, arbeidsongeval of beroepsziekte, of bevallingsrust. Voor deze dagen worden geen uitkeringen toegekend.
De " feestdag na beëindiging van de arbeidsovereenkomst " en de " feestdag of vervangingsdag tijdens een periode van tijdelijke werkloosheid " betreffen twee bijzondere types van dagen die ten behoeve van de sociale zekerheid onderscheiden worden van overige feestdagen en vervangingsdagen.
```

### working-time-definitions-royal-decree-2001 p-7d34726c0c99748eabbf6b6f (context by lk-25faa330-b355-4bd4-ba1d-5d5eaacee39b)

```text
Ofschoon deze dagen zich situeren in een periode waarin betrokkene in principe ten laste is van de sociale zekerheid worden voor deze dagen geen uitkeringen toegekend aangezien de werkgever verplicht is loon te betalen voor deze dagen.
De sector werkloosheid en de sector geneeskundige verzorging en uitkeringen brengen deze wel in rekening voor de berekening van de wachttijd.
```

### royal-decree-1974-04-18 p-1a3a0aea0b02f5cc1199aad9 (context by lk-25faa330-b355-4bd4-ba1d-5d5eaacee39b)

```text
Art. 13. <KB 1984-01-06/30, art. 1, 003> � 1. Onverminderd de toepassing van de bepalingen van dit hoofdstuk, blijft de werkgever ertoe gehouden het loon te betalen van de feestdag die samenvalt met een werkloosheidsdag en die valt tijdens een regeling van gedeeltelijke werkloosheid bij toepassing van de artikelen 49 tot 51 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
� 2. (In afwijking op � 1, is het loon verschuldigd door de werkgever beperkt tot het brutoloon van de feestdag, verminderd met de sociale zekerheidsbijdragen bedoeld in artikel 38, � 2, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid der werknemers voor ��n, twee, drie, vier, vijf, zes, zeven, acht, negen feestdagen die met een werkloosheidsdag samenvallen vanaf respectievelijk de 26e, 51e, 76e, 101e, 126e, 151e, 176e, 201e en 226e dag gedeeltelijke werkloosheid gedurende hetzelfde kalenderjaar of vanaf respectievelijk de 31e, 61e, 91e, 121e, 151e, 181e, 211e, 241e, 271e dag gedeeltelijke werkloosheid gedurende hetzelfde kalenderjaar wanneer het een arbeidsregeling van zes dagen per week betreft.) <KB 1989-03-23/30, art. 1, 004; Inwerkingtreding : 1989-01-01>
� 3. (opgeheven) <KB 1989-03-23/30, art. 2, 004; Inwerkingtreding : 1989-01-01>
```

### royal-decree-1974-04-18 p-eaa5a941b4d0181223921aff (cited by lk-25faa330-b355-4bd4-ba1d-5d5eaacee39b)

```text
Art. 14. <KB 1989-03-23/30, art. 3, 004; Inwerkingtreding : 1989-01-01> (De werkgever blijft gehouden tot betaling van :
1� het loon voor ��n feestdag die valt in de periode van veertien dagen die volgt op het einde van de arbeidsovereenkomst of van de verrichting van de arbeid, voor zover de werknemer, zonder onderbreking die aan hem is toe te schrijven, gedurende een periode van vijftien dagen tot ��n maand in dienst van de onderneming is gebleven;
2� het loon voor de feestdagen die vallen in de periode van dertig dagen die volgt op het einde van de arbeidsovereenkomst of van de verrichting van de arbeid, voor zover de werknemer, zonder onderbreking die aan hem is toe te schrijven, gedurende een periode van meer dan ��n maand in dienst van de onderneming is gebleven.
Gelden niet als onderbreking van de in het eerste lid bedoelde perioden van tewerkstelling, de dagen waarop gewoonlijk niet wordt gewerkt. Deze dagen worden mee in aanmerking genomen voor de bepaling van de duur van de periode van tewerkstelling.) <KB 1999-05-25/48, art. 1, 005; Inwerkingtreding : 29-06-1999>
Behalve in het geval waarin de arbeidsovereenkomst zou be�indigd worden ten gevolge van een staking, is de bepaling van het eerste lid niet van toepassing wanneer de werknemer de arbeidsovereenkomst be�indigt zonder een dringende reden of wanneer de werkgever ze om een dringende reden be�indigt.
De verplichting tot betaling van het loon houdt in elk geval op zodra de werknemer begint te arbeiden voor een nieuwe werkgever.
```

### royal-decree-1974-04-18 p-8644b7f4f5d8ce5d4fd1e20e (context by lk-25faa330-b355-4bd4-ba1d-5d5eaacee39b)

```text
Art. 15. De werknemer die voor een feestdag een vergoeding ontvangt op grond van de wetgeving betreffende de arbeidsongevallen of van die inzake de beroepsziekten, heeft alleen maar recht op het verschil tussen het loon, berekend overeenkomstig de bepalingen van hoofdstuk II, en de vergoeding die ter uitvoering van de voornoemde wetgevingen wordt betaald.
HOOFDSTUK IV. _ Slotbepalingen.
```

### sunday-work-distribution-royal-decree-1987-12-03 p-9d33aedcb62812ea4d5bc82a (context by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Tekst
```

### sunday-work-distribution-royal-decree-1987-12-03 p-bd3fc185309b11d252f44ad5 (cited by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Artikel 1. Dit belsuit is van toepassing op de werkgevers en de werknemers die onder de volgende paritaire comités ressorteren :
- het Paritair Comité voor de handel in voedingswaren, met uitsluiting van de werknemers die zijn tewerkgesteld aan activiteiten van de groothandel in voedingswaren;
- het Paritair Comité voor de zelfstandige kleinhandel;
- het Paritair Comité voor de levensmiddelenbedrijven met talrijke bijhuizen;
- het Paritair Comité voor de grote kleinhandelszaken;
- het Paritair Comité voor de warenhuizen.
```

### sunday-work-distribution-royal-decree-1987-12-03 p-dec4166fdf5f1ab63c6d56b9 (cited by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 2. De werknemers kunnen de ganse zondag worden tewerkgesteld in :
- de beenhouwerijen, de bakkerijen en de banketbakkerijen;
- de voedingswinkels die minder dan vijf werknemers per winkel in dienst hebben op het ogenblik waarop van de afwijking gebruik wordt gemaakt; worden als werknemers beschouwd de personen die normaal worden tewerkgesteld in de winkel en die ingeschreven moeten zijn in het personeelsregister van de onderneming die haar activiteit in de winkel uitoefent;
- de salons, tentoonstellingen, musea, jaarbeurzen, nijverheids- en landbouwtentoonstellingen, markten, optochten en sportmanifestaties, voorzover die tewerkstelling gebeurt buiten de lokalen van de onderneming en de aanhorigheden, zoals parking, opslagplaatsen voor goederen.
(- de dagbladondernemingen;
- ondernemingen die brandstof of olie voor autovoertuigen in 't klein verkopen, doch enkel wat de werknemers betreft, die met de verkoop zijn belast;
- de winkels van genees- en heelkundige toestellen;
- de tabakswinkels;
- de winkels van natuurlijke bloemen.) <KB 1989-05-18/31, art. 1, 002; Inwerkingtreding : 1989-06-11>
```

### sunday-work-distribution-royal-decree-1987-12-03 p-585fae5eb234cf519fc00fac (cited by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 3. (Omwille van bijzondere en voorbijgaande omstandigheden of ter gelegenheid van om het even welke manifestatie of van een braderij, kunnen de werknemers de ganse dag worden tewerkgesteld gedurende :
- drie zondagen per kalenderjaar, vrij te kiezen door de werkgever,
- drie bijkomende zondagen per kalenderjaar, vrij te kiezen door de werkgever, voor zover hij gebonden is door een collectieve arbeidsovereenkomst, afgesloten binnen het bevoegde paritaire orgaan waaronder hij ressorteert, welke de loon- en arbeidsvoorwaarden regelt voor de bijkomende zondagsprestaties in toepassing van dit punt; bij gebreke aan dergelijke collectieve arbeidsovereenkomst, afgesloten binnen het bevoegde paritaire orgaan, en voor zover een ondernemingsraad of een syndicale afvaardiging is ingesteld in de betrokken onderneming, moet de werkgever, om werknemers tijdens de drie bijkomende zondagen tewerk te stellen, een collectieve arbeidsovereenkomst afsluiten, overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, welke de loon- en arbeidsvoorwaarden regelt voor de bijkomende zondagsprestaties in toepassing van dit punt; bij gebreke aan dergelijke collectieve arbeidsovereenkomst, afgesloten binnen de onderneming, en voor zover een ondernemingsraad of een syndicale afvaardiging is ingesteld in de betrokken onderneming, moet de werkgever, om werknemers tijdens de drie bijkomende zondagen tewerk te stellen, een individuele regeling afsluiten waarbij de bijkomende zondagsprestaties in toepassing van dit punt moeten vergoed worden aan een loon verhoogd met minstens 100 % in vergelijking met het loon verschuldigd voor de prestaties geleverd tijdens de week.) <KB 2007-11-27/30, art. 1, 003; Inwerkingtreding : 21-12-2007>
Deze werknemers kunnen enkel op zondag worden tewerkgesteld voorzover :
- zij vrijwilligers zijn;
- zij gewoonlijk worden tewerkgesteld in de winkel die overeenkomstig de wet van 22 juni 1960 tot invoering van een wekelijkse rustdag in handel en ambacht open mag zijn;
- zij ingeschreven zijn in het personeelsregister van de onderneming die haar activiteit in de winkel uitvoert.
Onverminderd de bepalingen van de wet van 22 juni 1960, brengt de werkgever, die gebruik wenst te maken van de bij dit artikel voorziene afwijking, ten minste vierentwintig uren vooraf de inspecteur-districtshoofd van de Inspectie van de sociale wetten, bevoegd voor de plaats waar de winkel gelegen is, en de vakbondsafvaardiging op de hoogte.
```

### sunday-work-distribution-royal-decree-1987-12-03 p-6248f754dc1d1100fc7dcdc9 (context by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 4. Het koninklijk besluit van 30 december 1920 waarbij de aan winkeliers en haarkappers verleende toelating, om hun personeel 's zondagsmorgens voor de arbeid te mogen gebruiken, wordt ingetrokken voor de gemeenten Anderlecht, Oudergem, Brussel, Elsene, Etterbeek, Koekelberg, Laeken, Schaarbeek, Sint-Gillis, Sint-Jans-Molenbeek, Sint-Joost-ten-Node, Sint-Lambrechts-Woluwe, Sint-Pieters-Jette, Ukkel, Vorst en Watermaal-Bosvoorde en het koninklijk besluit van 9 oktober 1922 houdende verbod, voor haarkappers en winkeliers der steden Gent, Luik en voorsteden alsmede voor winkeliers der stad Antwerpen en voorsteden, om hun personeel voortaan 's zondagsmorgens voor de arbeid te gebruiken worden opgeheven.
```

### sunday-work-distribution-royal-decree-1987-12-03 p-0fbcf171193685f95218915b (cited by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 5. Dit besluit treedt in werking op 15 december 1987.
```

### sunday-work-distribution-royal-decree-1987-12-03 p-8762642ded1f0d5e368f3131 (context by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 6. Onze Minister van Tewerkstelling en Arbeid is belast met de uitvoering van dit besluit.
```

### labour-act-1971 p-a6d7aa774c8c5d647972f888 (context by lk-47edbfc0-1d51-4b51-b3fe-927e7eb56f46)

```text
Art. 38.[2 § 1. Een arbeidsregeling met nachtprestaties wordt ingevoerd hetzij door een collectieve arbeidsovereenkomst in de zin van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités gesloten tussen de werkgever en alle organisaties die vertegenwoordigd zijn in de vakbondsafvaardiging in de onderneming, hetzij volgens de bepalingen van de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.
In afwijking van de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen worden de bepalingen van de collectieve arbeidsovereenkomst bedoeld in het eerste lid en die het arbeidsreglement wijzigen, in dit arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene directie van de Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal overleg.
§ 2. In afwijking van paragraaf 1, kan in de ondernemingen uit de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, als bedoeld in artikel 35, paragraaf 2, een arbeidsregeling met nachtprestaties worden ingevoerd hetzij door het sluiten van een collectieve arbeidsovereenkomst in de zin van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, hetzij volgens de bepalingen van de artikelen 11 en 12 van de voormelde wet van 8 april 1965.
In afwijking van de artikelen 11 en 12 van de voormelde wet van 8 april 1965 worden de bepalingen van de collectieve arbeidsovereenkomst bedoeld in het eerste lid en die het arbeidsreglement wijzigen, in dit arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene directie van de Collectieve Arbeidsbetrekkingen binnen de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal overleg.
Indien een arbeidsregeling met nachtprestaties overeenkomstig het eerste lid wordt ingevoerd volgens de bepalingen van de artikelen 11 en 12 van de voormelde wet van 8 april 1965, en de ambtenaar bij zijn poging tot verzoening, als bedoeld in artikel 11, zesde lid, en artikel 12, zevende lid, vaststelt dat het een wettige arbeidsregeling betreft, stelt hij de werkgever en, in voorkomend geval, de voorzitter van de ondernemingsraad hiervan in kennis. Het arbeidsreglement treedt dan in werking de achtste dag na deze kennisgeving.
In de ondernemingen die niet vallen onder de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, kan, voor het uitvoeren van alle logistieke en ondersteunende diensten verbonden aan de elektronische handel, een arbeids-regeling met nachtprestaties in de onderneming worden ingevoerd door het sluiten van een collectieve arbeidsovereenkomst in de zin van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités. In afwijking van de artikelen 11 en 12 van de voormelde wet van 8 april 1965 worden de bepalingen van deze collectieve arbeidsovereenkomst, die het arbeidsreglement wijzigen, in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de FOD Werkgelegenheid, Arbeid en Sociaal Overleg.]2.
§ 3. Alvorens de procedures te beginnen bepaald in de §§ 1 en 2, is de werkgever ertoe gehouden de werknemersvertegenwoordigers te raadplegen betreffende de noodzakelijke aanpassingen van de arbeidsvoorwaarden van de werknemers tewerkgesteld in arbeidsregelingen bedoeld in § 4.
De Koning bepaalt over welke onderwerpen deze raadplegingen tenminste moeten gaan.
Deze raadplegingen gebeuren in de ondernemingsraad, of bij ontstentenis daarvan, met de vakbondsafvaardiging. Bij ontstentenis van ondernemingsraad en van vakbondsafvaardiging, hebben zij plaats met het personeel.
[2 ...]2.
§ 4. De Koning bepaalt wat moet worden verstaan onder een arbeidsregeling met nachtprestaties.
§ 5. Een arbeidsregeling met nachtprestaties, ingevoerd overeenkomstig de [2 bepalingen van de paragrafen 1 en 2]2 kan maar worden toegepast indien de werkgever de bepalingen respecteert van de collectieve arbeidsovereenkomsten, gesloten in de Nationale Arbeidsraad, betreffende de begeleidingsmaatregelen voor ploegenarbeid met nachtprestaties alsook voor andere vormen van arbeid met nachtprestaties en van de collectieve arbeidsovereenkomsten die in uitvoering van deze overeenkomsten zijn gesloten.
§ 6. De Koning kan een andere procedure vastleggen voor de werkgevers die niet vallen onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités. Deze procedure laat toe de vermeldingen die zijn opgenomen in het arbeidsreglement te wijzigen zo deze werkgevers onderworpen zijn aan de bepalingen van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.
Hij kan voor de werkgevers die niet vallen onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités eveneens voorwaarden vastleggen die gelijkwaardig zijn aan deze die zijn vastgelegd door de bepalingen van de in de Nationale Arbeidsraad gesloten collectieve arbeidsovereenkomsten betreffende de begeleidingsmaatregelen voor ploegenarbeid met nachtprestaties alsook voor andere vormen van arbeid met nachtprestaties.
----------
(1)<W 2017-12-25/01, art. 55, 039; Inwerkingtreding : 01-01-2018>
(2)<W 2026-05-18/10, art. 16, 050; Inwerkingtreding : 01-06-2026>
Afdeling V. - <Ingevoegd bij W 1997-02-17/47, art. 3; Inwerkingtreding : 08-04-1998> Het naleven van de uurroosters
```

### labour-act-1971 p-8a5e742519652ba0b24b6d24 (cited by lk-47edbfc0-1d51-4b51-b3fe-927e7eb56f46)

```text
Art. 38bis.<Ingevoegd bij W 1997-02-17/47, art. 3, 017; Inwerkingtreding : 08-04-1998> Het is verboden arbeid te doen of te laten verrichten buiten de arbeidstijd vastgesteld in het arbeidsreglement of in het bericht bedoeld in artikel 14, 1°, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen bij toepassing van artikel 25 van deze wet [3 of in de overeenkomst bedoeld in artikel 20quater, van deze wet]3 [2 of buiten de stamtijd en glijtijd in geval van toepassing van artikel 20ter]2.
Het eerste lid is niet van toepassing :
1° in geval van arbeid om het hoofd te bieden aan een voorgekomen of dreigend ongeval;
2° in geval van dringende arbeid aan machines of materieel voor zover de uitvoering ervan buiten de normale arbeidsuren onontbeerlijk is;
3° in geval van arbeid die door een onvoorziene noodzakelijkheid wordt vereist, mits de bij artikel 26, § 1, 3°, bedoelde procedure wordt gerespecteerd;
4° voor het uitvoeren van werken van inventarissen en balansen op voorwaarde dat er per werknemer en per kalenderjaar niet meer dan zeven dagen wordt gewerkt;
5° in ondernemingen voor scheepsherstellingen en -onderhoud;
6° voor het uitvoeren van werken van vervoer, laden en lossen;
7° in geval van toepassing van de afwijking bedoeld bij artikel 24, § 2, van deze wet;
[1 8° in geval van de overschrijding van de grenzen van de arbeidsduur in toepassing van artikel 25bis.]1
----------
(1)<W 2017-03-05/03, art. 7, 038; Inwerkingtreding : 01-02-2017>
(2)<W 2017-03-05/03, art. 70, 038; Inwerkingtreding : 01-02-2017>
(3)<W 2022-10-03/06, art. 7, 047; Inwerkingtreding : 20-11-2022>
Afdeling VI. - <Ingevoegd bij W 1997-02-17/47, art. 6; Inwerkingtreding : 08-04-1998> Rusttijden.
```

### labour-act-1971 p-8dd885806e7bf645e3bb084c (context by lk-47edbfc0-1d51-4b51-b3fe-927e7eb56f46)

```text
Art. 38ter. <Ingevoegd bij W 1997-02-17/47, art. 6; Inwerkingtreding : 08-04-1998> § 1. De werknemers (...) hebben in elk tijdvak van vierentwintig uur tussen de beëindiging en de hervatting van de arbeid recht op ten minste elf opeenvolgende uren rust. <W 1998-12-04/31, art. 8, 1°, 019; Inwerkingtreding : 27-12-1998>
§ 2. Van het in § 1 bepaalde recht kan worden afgeweken :
1° in de gevallen bedoeld bij artikel 26;
2° voor werkzaamheden die gekenmerkt worden door opgesplitste werkperiodes;
3° in geval van continu-arbeid of van arbeid in opeenvolgende ploegen en uitsluitend in het geval van wisseling van ploegen; het is evenwel verboden om een werknemer in twee opeenvolgende ploegen tewerk te stellen;
4° in de gevallen bedoeld bij een bij koninklijk besluit algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
(§ 3. De duur van de rusttijd toegekend krachtens § 1 komt bovenop de zondagsrust bedoeld in artikel 11 of bovenop de inhaalrust bedoeld in artikel 16 zodanig dat de werknemer geniet van een werkonderbreking van vijfendertig opeenvolgende uren.
Er kan worden afgeweken van hetgeen bepaald is door het eerste lid, in de gevallen bedoeld in § 2.
In afwijking van het eerste lid kunnen de werknemers tewerkgesteld aan werken van vervoer, hetzij een werkonderbreking overeenkomstig het eerste lid, hetzij een werkonderbreking van zeventig opeenvolgende uren gedurende een periode van twee weken genieten. Deze periode van twee weken kan bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst worden verlengd, op voorwaarde dat de werkonderbreking in dezelfde verhouding wordt verlengd.) <W 1998-12-04/31, art. 8, 2°, 019; Inwerkingtreding : 27-12-1998>
Afdeling 7. - (Pauzes). <Ingevoegd bij W 1998-12-04/31, art. 9; Inwerkingtreding : 27-12-1998>
```

### flexi-job-act-2015-11-16 p-38a6af6c8693b61a41b3aedb (context by lk-47edbfc0-1d51-4b51-b3fe-927e7eb56f46)

```text
Art. 10. De flexi-jobarbeidsovereenkomst kan schriftelijk of mondeling worden gesloten.
```

### flexi-job-act-2015-11-16 p-aed1b12aafaf41b8b5c4a8df (cited by lk-47edbfc0-1d51-4b51-b3fe-927e7eb56f46)

```text
Art. 11.In geval van een variabel werkrooster, zijn [1 ...]1 onderafdeling 2 van afdeling 2 van hoofdstuk 4 van titel II van de programmawet van 22 december 1989 en artikel 38bis van de arbeidswet van 16 maart 1971 niet van toepassing.
----------
(1)<W 2022-10-07/09, art. 29, 010; Inwerkingtreding : 10-11-2022>
Onderafdeling 3. - Gemeenschappelijke bepalingen
```

### flexi-job-act-2015-11-16 p-4ae4f9f693d3bea39d1ed126 (context by lk-47edbfc0-1d51-4b51-b3fe-927e7eb56f46)

```text
Art. 12. De werkgever houdt de raamovereenkomst en de flexi-jobarbeidsovereenkomst bij op de plaats van de tewerkstelling van de flexi-jobwerknemer.
Afdeling 3/1. [1 - Overleg over de toepassing van de flexi-jobs]1
----------
(1)<Ingevoegd bij W 2023-12-22/06, art. 185, 014; Inwerkingtreding : 01-01-2024>
```

### working-time-definitions-royal-decree-2001 p-02c9c0178dd6473ace0dd9b4 (cited by lk-486ae3d4-ff65-45b0-969e-d76bc17de046, lk-4d056a14-e2c0-4a51-8a80-0464d1e6c23b)

```text
Artikel 1. § 1. Dit besluit is van toepassing in de volgende regelingen van sociale zekerheid :
1° alle regelingen opgesomd in artikel 21, § 1, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers;
2° alle regelingen betreffende de heffing en de inning van de bijdragen en andere inkomsten die tot de financiering van voormelde regelingen bijdragen.
§ 2. Dit besluit vindt toepassing op de werknemers en werkgevers. Voor die toepassing wordt verstaan onder :
1° " werknemer " : de persoon die door een arbeidsovereenkomst met een werkgever verbonden is en op wie de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders toepassing vindt;
2° " werkgever " : de natuurlijke persoon of rechtspersoon die de onder 1° vermelde personen tewerkstelt, alsook de derde die in de plaats treedt van de werkgever voor de verplichtingen betreffende de inschrijving, aangifte en betaling van de bijdragen wanneer een gedeelte van het loon door tussenkomst van een derde wordt betaald aan de onder 1° vermelde personen.
Worden voor de toepassing van dit besluit geacht werknemers of werkgevers te zijn en partij te zijn bij een arbeidsovereenkomst, de personen waarvan de onderwerping aan het stelsel van de sociale zekerheid der werknemers volgt uit artikel 1, § 1, tweede lid, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de sociale zekerheid der arbeiders.
HOOFDSTUK II. - Algemene bepalingen.
```

### working-time-definitions-royal-decree-2001 p-05cd652aaa4b3a4292c36500 (cited by lk-486ae3d4-ff65-45b0-969e-d76bc17de046, lk-4d056a14-e2c0-4a51-8a80-0464d1e6c23b)

```text
Art. 2. De arbeidstijdgegevens kunnen in uren en/of in dagen en/of in periodes worden vastgesteld.
Voor de toepassing van het eerste lid wordt verstaan onder :
1° " uur " : de tijdsspanne gelijk aan één vierentwintigste van een dag en/of de vergelijkbare tijdsspanne die in de betrokken onderneming of bedrijfstak als tijdseenheid wordt aangewend;
2° " dag " : de kalenderdag of, indien de aaneensluitende arbeidsprestatie gespreid is over twee kalenderdagen, de op elkaar aansluitende daggedeelten van beide kalenderdagen;
3° " periode " : het ononderbroken tijdvak begrensd door een begin- en einddatum waarbinnen een bepaalde gebeurtenis zich voordoet.
```

### working-time-definitions-royal-decree-2001 p-ba2aad478cc481ede5624fe7 (cited by lk-486ae3d4-ff65-45b0-969e-d76bc17de046)

```text
Art. 3. Onder " begindatum van de arbeidsovereenkomst " wordt verstaan de datum waarop de arbeidsovereenkomst in werking treedt.
```

### working-time-definitions-royal-decree-2001 p-847b83319552133cb977c80f (cited by lk-486ae3d4-ff65-45b0-969e-d76bc17de046, lk-4d056a14-e2c0-4a51-8a80-0464d1e6c23b)

```text
Artikel 1
Dit artikel bepaalt het materieel toepassingsgebied van het besluit, meer bepaald ten behoeve van welke sociale zekerheidsregelingen arbeidstijdgegevens eenvormig gedefinieerd worden.
De notie " sociale zekerheid " wordt hier beperkt opgevat en bevat :
- de regeling betreffende de heffing en de inning van de bijdragen;
- de zeven takken van het algemene werknemersstelsel (arbeidsongevallen, beroepsziekten, gezinsbijslagen, jaarlijkse vakantie, rust- en overlevingspensioenen, werkloosheid en verplichte verzekering voor geneeskundige verzorging en uitkeringen).
De wijziging van deze regelingen in functie van deze eenvormige definiëring maakt het voorwerp uit van twee afzonderlijke koninklijke besluiten en een ministerieel besluit tot het in overeenstemming brengen van de sociale zekerheid.
Behoren geenszins tot de " sociale zekerheid " bedoeld in artikel 1 :
- het stelsel der zelfstandigen;
- de overzeese sociale zekerheid;
- de sociale bijstandsregelingen.
De eenvormige definiëring strekt zich niet uit tot voormelde regelingen.
De Raad van State wijst op de rechtsonzekerheid die de toepassing van dit besluit kan meebrengen gelet op het materieel toepassingsgebied. Dit lijkt ons nochtans voldoende afgebakend aangezien het aansluit bij de regelingen bedoeld in artikel 2, eerste lid, 1°, a) en g) van de Kruispuntbankwet.
Ratione personae strekt onderstaand besluit zich uit tot de werknemers die door een arbeidsovereenkomst verbonden zijn en op wie de wet van 27 juni 1969 toepassing vindt.
Voor de toepassing van onderstaand besluit worden de personen waarvan de onderwerping aan het stelsel van de sociale zekerheid der werknemers volgt uit artikel 1, § 1, tweede lid, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de sociale zekerheid der arbeiders, geacht werknemers of werkgevers te zijn en geacht partij te zijn bij een arbeidsovereenkomst.
Deze bepaling heeft in de eerste plaats tot gevolg dat het personeel toepassingsgebied van onderstaand besluit volledig afgestemd wordt op het personeel toepassingsgebied van de wet van 27 juni 1969. Bovendien wordt zo vermeden dat in elk artikel moet worden verwezen naar de specifieke modaliteiten en regelgeving voor de personen waartoe de wet van 27 juni 1969 wordt uitgebreid.
```

### working-time-definitions-royal-decree-2001 p-9ab7cc90974acad637eb8c05 (cited by lk-486ae3d4-ff65-45b0-969e-d76bc17de046, lk-4d056a14-e2c0-4a51-8a80-0464d1e6c23b)

```text
Artikel 2
Dit artikel bepaalt de wijze waarop arbeidstijd uitgedrukt wordt : niet alleen in " dagen ", maar ook in " uren " en " periodes ".
In de huidige reglementeringen zijn een aantal rekenregels voorzien voor de berekening van het aantal in aanmerking te nemen dagen.
Probleem hierbij is dat deze regels geconcipieerd zijn vanuit de optiek van een voltijdse tewerkstelling in een vijfdagenweek, terwijl een dergelijke tewerkstelling niet meer als regel kan beschouwd worden.
In de sectoriële reglementeringen worden een aantal rekenregels ingeschreven voor de vaststelling van het aantal in aanmerking te nemen dagen.
Aangezien voor de voltijdse werknemers de arbeidstijd in dagen zal vermeld worden, gebeurt de vaststelling van het in aanmerking te nemen dagen in functie van het aantal dagen van tewerkstelling voorzien in de arbeidsregeling (artikel 11), of indien het geen vast aantal dagen per week betreft, in functie van het aantal dagen van tewerkstelling van de maatpersoon (artikel 7, 2°).
[Voor de deeltijdse werknemers zal de arbeidstijd in uren en dagen vermeld worden].
Op het tekstvoorstel van de Raad van State tot aanpassing van artikel 2 wordt niet ingegaan aangezien het probleem van terminologische volledigheid in functie van het soort arbeidsverhouding zich eveneens stelt ten aanzien van andere begrippen en artikelen.
De voorgestelde wijze van aanpassing komt niet tegemoet aan de terminologische verscheidenheid in de huidige sectoriële reglementeringen.
Aangezien het onmogelijk is op dit punt exhaustief te zijn, alsook met het oog op de leesbaarheid van de bepalingen, werd geopteerd voor een algemene bepaling in artikel 1, § 2. Deze bepaling impliceert dat de gebruikte terminologie ruim geïnterpreteerd moet worden in functie van het soort arbeidsverhouding.
Op deze wijze wordt vermeden dat in elke artikel moet worden verwezen naar de specifieke modaliteiten voor de personen waartoe de wet van 27 juni 1969 wordt uitgebreid.
Artikelen 3 tot 11
Deze artikelen definiëren een aantal arbeidstijdgegevens die slechts éénmalig moeten aangegeven worden : de werkgever dient deze gegevens in principe niet opnieuw te herhalen bij een volgende periodieke aangifte.
Met " begindatum van de arbeidsovereenkomst " wordt bedoeld : de datum waarop de arbeidsrelatie aanvangt ongeacht de datum waarop de overeenkomst gesloten wordt.
De datum van het einde van de arbeidsovereenkomst zoals gedefinieerd in artikel 4 kan slechts worden opgegeven wanneer de arbeidsovereenkomst effectief beëindigd wordt.
De voorziene datum van het einde van de arbeidsovereenkomst zoals gedefinieerd in artikel 5 kan slechts worden opgegeven in geval van een arbeidsovereenkomst van bepaalde duur, of in geval van opzegging van een arbeidsovereenkomst van onbepaalde duur waarvan de opzeggingstermijn nog niet beëindigd is.
De artikelen 6 en 7 bepalen wat begrepen wordt onder gemiddelde wekelijkse arbeidsduur van respectievelijk de werknemer en de maatwerknemer.
Het betreft hier het gemiddeld aantal uren dat de betrokkene geacht wordt arbeid te verrichten, los van eventuele schorsingen van de arbeidsovereenkomst.
Voor voltijdse tewerkstellingen met een niet-vast aantal dagen per week, wordt de maatpersoon gedefinieerd als zijnde het aantal dagen waarop de werknemer geacht wordt arbeid te verrichten. De aangifte ervan is cruciaal om de sectoren toe te laten de nodige conversies te doen naar het totaal aantal in aanmerking te nemen dagen.
[Volledigheidshalve wordt opgemerkt dat voor de deeltijdse werknemers de arbeidstijdgegevens in uren en dagen worden aangegeven].
```

### working-time-definitions-royal-decree-2001 p-2d14446d5496aa26a5d2f123 (context by lk-486ae3d4-ff65-45b0-969e-d76bc17de046)

```text
Art. 8. Onder " normaal werkrooster van de betrokken werknemer " wordt verstaan een rooster waarin aangeduid worden de dagen en uren waarop de betrokken werknemer normaal geacht wordt arbeid te verrichten en te rusten.
```

### working-time-definitions-royal-decree-2001 p-332ed8e7de355e7016f93c8a (cited by lk-486ae3d4-ff65-45b0-969e-d76bc17de046)

```text
Art. 9. Onder " voltijdse werknemer " wordt verstaan :
1° de werknemer wiens normale contractuele arbeidsduur overeenstemt met de maximale arbeidsduur die in de onderneming geldt krachtens wet;
2° de werknemer die tewerkgesteld is krachtens een arbeidsregeling in toepassing van het koninklijk besluit nr. 179 van 30 december 1982 betreffende de experimenten voor aanpassing van de arbeidstijd in de ondernemingen met het oog op een herverdeling van de beschikbare arbeid of in toepassing van de wet van 17 maart 1987 betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen en de collectieve arbeidsovereenkomst nr. 42 van 2 juni 1987 betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen en die recht heeft op een loon dat overeenstemt met het loon van de maatpersoon;
3° de leerkracht tewerkgesteld in een onderwijsinstelling, opgericht of gesubsidieerd door een Gemeenschap of door een orgaan waaraan de Gemeenschap haar bevoegdheden als inrichtende macht heeft opgedragen, krachtens een arbeidsregeling die normaal gemiddeld per week een aantal uren omvat dat gelijk is aan dat van een volledig lesrooster.
```

### working-time-definitions-royal-decree-2001 p-bcf6620a77a44ab2732e4f4b (context by lk-486ae3d4-ff65-45b0-969e-d76bc17de046)

```text
Art. 10. Onverminderd artikel 9, 2°, wordt onder " deeltijdse werknemer " verstaan de werknemer wiens normale contractuele arbeidsduur gemiddeld lager is dan de arbeidsduur van de maatpersoon.
```

### working-time-definitions-royal-decree-2001 p-8863390b3ad52f16fd46a5b0 (context by lk-486ae3d4-ff65-45b0-969e-d76bc17de046)

```text
Art. 4. Onder " einddatum van de arbeidsovereenkomst " wordt verstaan de datum waarop de arbeidsovereenkomst ophoudt te bestaan.
```

### working-time-definitions-royal-decree-2001 p-7075ec7f0a738456d2069621 (context by lk-4d056a14-e2c0-4a51-8a80-0464d1e6c23b)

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
Dossiernummer : 2001061057
Naar boven
Naar boven
```

### working-time-definitions-royal-decree-2001 p-8f8c9cd6ff9171d075425776 (cited by lk-4d056a14-e2c0-4a51-8a80-0464d1e6c23b)

```text
Titel
2001022461
10 JUNI 2001. - Koninklijk besluit tot eenvormige definiëring van begrippen met betrekking tot arbeidstijdgegevens ten behoeve van de sociale zekerheid, met toepassing van artikel 39 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels. (NOTA : Raadpleging van vroegere versies vanaf 31-07-2001 en tekstbijwerking tot 09-03-2022)
Bron: Sociale Zaken - Volksgezondheid en Leefmilieu - Tewerkstelling en Arbeid
Publicatie: 31 juli 2001
Nummer: 2001022461
bladzijde: 25794
Dossiernummer: 2001-06-10/57
Inwerkingtreding : 1 januari 2003 (ART. (1))
Erratum :Publicatie van 14 september 2001, nummer 2001022638, bladzijde 30818, Errata beeld van de officiële publicatie
7 gearchiveerde versies
12 uitvoeringbesluiten
```

### working-time-definitions-royal-decree-2001 p-0e66122979d603b3a634418c (context by lk-4d056a14-e2c0-4a51-8a80-0464d1e6c23b)

```text
Inhoudstafel
HOOFDSTUK I. - Toepassingsgebied.
```

### working-time-definitions-royal-decree-2001 p-c2141e9ee0b1ee7942b44545 (context by lk-4d056a14-e2c0-4a51-8a80-0464d1e6c23b)

```text
Tekst
HOOFDSTUK I. - Toepassingsgebied.
```

### working-time-definitions-royal-decree-2001 p-7969b13e5276744cd56138c7 (context by lk-4d056a14-e2c0-4a51-8a80-0464d1e6c23b)

```text
Voor voormelde soorten arbeidstijdgegevens wordt de werkgever beschouwd als zijnde de authentieke bron van informatie.
Daarnaast bestaat eveneens behoefte aan gegevens die geen betrekking hebben op de uitvoering, schorsing of beëindiging van de arbeidsovereenkomst en die ter beschikking zijn van een sociale zekerheidsinstelling (b.v. dagen gecontroleerde werkloosheid, dagen gedekt door een ZIV-uitkering,...) of een andere overheidsinstelling (b.v. afwezigheden wegens oproeping, wederoproeping, dienst gewetensbezwaarde,...).
Voor deze gegevens wordt de werkgever niet geacht de bron van informatie te zijn. Zij zijn niet opgenomen in onderstaand besluit.
Er dient te worden opgemerkt dat het aantal gedefinieerde arbeidstijdgegevens niet overeenstemt met het aantal codes voorzien in de aangifte - hetzij de trimestriële, hetzij bij wijze van bijlage bij de aangifte van een sociaal risico. Sommige definities zijn bedoeld met het oog op de aangifte ervan bij middel van bijlage bij de aangifte van een sociaal risico, niettegenstaande voor de trimestriële RSZ-aangifte geen aparte codes noodzakelijk zijn. Zo bijvoorbeeld worden verschillende soorten arbeidstijd gedekt door loon gedefinieerd (kort verzuim, dwingende reden, gewaarborgd dagloon, technische stoornis en sluiting leefmilieu), niettegenstaande deze onder één code aangegeven kunnen worden.
4. Onderzoek van de artikelen
```

### working-time-definitions-royal-decree-2001 p-1b994f21f1c9887cb802b504 (cited by lk-4d056a14-e2c0-4a51-8a80-0464d1e6c23b)

```text
Art. 69. De definities inzake arbeidstijdgegevens die voorkomen in de regelingen opgesomd in artikel 1 en niet overeenstemmen met de in dit besluit opgenomen definities, worden met ingang van de inwerkingtreding van dit besluit van rechtswege vervangen door deze definities. De Koning kan afwijkingen bepalen op de in dit besluit genomen definities.
Afwijkingen op de in dit besluit genomen definities zijn slechts toegelaten na het met redenen omkleed advies van het Algemeen Coördinatiecomité bij de Kruispuntbank van de sociale zekerheid en van de Nationale Arbeidsraad.
```

### working-time-definitions-royal-decree-2001 p-35f3e7f1003edaec5652d066 (cited by lk-4d056a14-e2c0-4a51-8a80-0464d1e6c23b)

```text
Art. 70. Dit besluit treedt in werking op een door de Koning te bepalen datum.
(Nota : Inwerkingtreding vastgesteld op 01-01-2003 door KB 2002-11-05/41, art. 1)
```

### working-time-definitions-royal-decree-2001 p-21c7c44e016d185fa760d358 (context by lk-4d056a14-e2c0-4a51-8a80-0464d1e6c23b)

```text
Art. 71. Onze Minister van Werkgelegenheid, Onze Minister van Sociale Zaken en Pensioenen, zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### working-time-definitions-royal-decree-2001 p-c0522192dfb581fabeba0be0 (context by lk-4d056a14-e2c0-4a51-8a80-0464d1e6c23b)

```text
Art. 68. Onder " eenzijdige beëindiging van de arbeidsovereenkomst voor syndicale afgevaardigden " wordt verstaan het beëindigen van de arbeidsovereenkomst waarvoor de werkgever aan de werknemer een vergoeding verschuldigd is in toepassing van artikel 20 van de collectieve arbeidsovereenkomst nr. 5 van 24 mei 1971 betreffende het statuut van de syndicale afvaardiging van het personeel der ondernemingen.
```

### labour-act-1971 p-a78e32927b256e29166ba5f4 (context by lk-4d4df839-871a-46bc-9d47-8934e505843d)

```text
Art. 13. De werknemers mogen 's zondags tewerkgesteld worden in de bedrijven of voor het uitvoeren van werken aangewezen door de Koning.
```

### labour-act-1971 p-fc1c4325b62d3bf7b7bdc380 (cited by lk-4d4df839-871a-46bc-9d47-8934e505843d)

```text
Art. 14.§ 1.In de andere kleinhandelszaken dan die waarin de zondagsarbeid toegelaten werd in uitvoering van artikel 13, mogen de werknemers 's zondags van 8 uur 's morgens tot 's middags worden tewerkgesteld.
Nochtans kan de Koning in bepaalde gemeenten :
1° deze tewerkstelling op zondag verbieden of de duur ervan beperken;
2° deze tewerkstelling op zondag gedurende ten hoogste zes weken per jaar toelaten op andere uren of gedurende een groter aantal uren dan bepaald in het eerste lid, wanneer bijzondere omstandigheden dit vorderen.
§ 2. [1 In badplaatsen, luchtkuuroorden en toeristische centra mogen de werknemers 's zondags tewerkgesteld worden in kleinhandelszaken en kapperssalons, op voorwaarde dat de tewerkstelling op zondag in toepassing van deze paragraaf voor elke individuele werknemer wordt beperkt tot 39 zondagen per kalenderjaar.
De Koning bepaalt wat moet worden verstaan onder badplaatsen, luchtkuuroorden en toeristische centra, met inbegrip van de voorwaarden en de procedure voor erkenning van badplaatsen, luchtkuuroorden en toeristische centra.]1
----------
(1)<W 2018-10-11/19, art. 2, 041; Inwerkingtreding : 10-11-2018>
```

### labour-act-1971 p-a6e78a280b8b4f7b594cffef (context by lk-4d4df839-871a-46bc-9d47-8934e505843d)

```text
Art. 15. De Koning kan toestaan dat de werknemers twaalf maal per jaar 's zondags tewerkgesteld worden, zonder dat evenwel meer dan vier opeenvolgende weken van dit recht mag gebruik worden gemaakt :
1° in bedrijven die gedurende slechts een gedeelte van het jaar werken of waarin gedurende zekere seizoenen van het jaar intenser wordt gewerkt;
2° in bedrijven die in openlucht worden uitgeoefend en waarin de arbeid kan worden belemmerd door ongunstig weder.
De werkgever die zondagsarbeid met toepassing van het eerste lid doet verrichten, brengt dit binnen vierentwintig uur ter kennis van de door de Koning aangewezen ambtenaar.
```

